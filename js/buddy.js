/* Desk Buddy on the home page.
   Phones and tablets: just the still picture that is already in the HTML.
   Computers: he turns to follow the mouse, waves on hover, and each click shows the
   next tip from `buddyTips` in js/config.js. The 3D part is only downloaded there.
   If 3D isn't available, or the visitor prefers reduced motion, the picture stays
   and clicking still shows the tips. */
const root = document.querySelector(".buddy");
const DESKTOP = "(min-width: 1000px) and (hover: hover) and (pointer: fine)"; // same as css/styles.css
const desktop = window.matchMedia(DESKTOP);
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const cfg = window.TANATSWA || {};
const tips = (Array.isArray(cfg.buddyTips) ? cfg.buddyTips : []).filter((t) => t && t.text);

if (root && tips.length) {
  if (desktop.matches) start();
  else desktop.addEventListener("change", (e) => { if (e.matches) start(); }, { once: true });
}

function start() {
  const button = root.querySelector(".buddy__button");
  const bubble = root.querySelector(".buddy__bubble");
  const text = bubble.querySelector("p");
  const link = bubble.querySelector("a");
  const canvas = root.querySelector("canvas");
  let live = null;
  let next = 0;

  function showTip() {
    const tip = tips[next];
    next = (next + 1) % tips.length;
    text.textContent = tip.text;
    const product = (cfg.products || []).find((p) => p.id === tip.product);
    link.hidden = !product;
    if (product) {
      link.href = "products.html#" + product.id;
      link.textContent = tip.link || product.name;
    }
  }
  showTip();
  bubble.hidden = false;
  button.hidden = false;
  button.addEventListener("click", () => {
    showTip();
    if (live) live.cheer();
  });

  if (still.matches) return;
  // Wait until the page itself has loaded, so Buddy never slows it down.
  const load = () => animate(button, canvas).then((l) => { live = l; }).catch(() => { root.classList.remove("is-live"); });
  if (document.readyState === "complete") load();
  else window.addEventListener("load", load, { once: true });
}

async function animate(button, canvas) {
  const v = new URL(import.meta.url).search;    // same version tag as this script's link
  const { createBuddy } = await import("./buddy-model.js" + v);
  const buddy = createBuddy(canvas);
  const pose = { lookX: 0, lookY: 0, wave: 0, hop: 0, talk: 0, blink: 0, time: 0 };
  const target = { x: 0, y: 0 };
  let hover = false, hopAt = -9, talkUntil = 0, blinkAt = 2.5;
  let visible = false, frame = 0, last = 0, lost = false;

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w && h) buddy.resize(w, h, Math.min(window.devicePixelRatio || 1, 2));
  };

  function draw(now) {
    frame = 0;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = (pose.time += dt);
    const ease = 1 - Math.exp(-dt * 7);
    pose.lookX += (target.x - pose.lookX) * ease;
    pose.lookY += (target.y - pose.lookY) * ease;
    pose.wave += ((hover || t < 2.6 ? 1 : 0) - pose.wave) * ease;   // also waves hello at first
    const h = (t - hopAt) / 0.5;
    pose.hop = h < 1 ? Math.sin(Math.PI * h) : 0;
    pose.talk = t < talkUntil ? Math.abs(Math.sin(t * 12)) : 0;
    if (t > blinkAt + 0.14) blinkAt = t + 2.5 + Math.random() * 3;
    pose.blink = t > blinkAt ? 1 : 0;
    buddy.render(pose);
    run();
  }
  // Only draw while he is on screen and the tab is open.
  function run() {
    if (!frame && visible && !document.hidden && !lost) frame = requestAnimationFrame(draw);
  }

  window.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    const clamp = (n) => Math.max(-1, Math.min(1, n));
    target.x = clamp((e.clientX - r.left - r.width / 2) / 420);
    target.y = clamp((e.clientY - r.top - r.height * 0.4) / 320);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { target.x = target.y = 0; });
  button.addEventListener("pointerenter", () => { hover = true; });
  button.addEventListener("pointerleave", () => { hover = false; });
  document.addEventListener("visibilitychange", run);
  canvas.addEventListener("webglcontextlost", () => { lost = true; root.classList.remove("is-live"); });
  new ResizeObserver(() => { resize(); run(); }).observe(canvas);
  new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    run();
  }).observe(canvas);

  resize();
  buddy.render(pose);
  root.classList.add("is-live");                // swaps the picture for the live one
  return { cheer() { hopAt = pose.time; talkUntil = pose.time + 1.1; } };
}

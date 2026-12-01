/* Home page 3D: draws with WebGPU (vgpu) on three kinds of canvas:
     - the hero eclipse, with its gold ring and blue rim (.hero__gpu)
     - the gold and blue orbs behind "Why Tanatswa" (.why__orbs)
     - the small product icons on the cards (.tile__icon, made by js/home.js)
   One GPU device and one draw loop serve them all, and only what is on screen is drawn.
   If WebGPU is missing or anything fails, the page looks as before: the CSS eclipse
   stays, and the orbs and icons simply don't appear. Nothing to edit here for normal use.
   Shader sources live in vgpu-lab/src/*.wgsl and are rebuilt into js/gpu/*.shader.json
   with `node build.mjs` in that folder. */
import { init, effect, surface, frameLoop, clock } from "vgpu";

// Same version tag as this script's own link in index.html, so the shaders refresh with it.
const V = new URL(import.meta.url).search;
const hero = document.querySelector(".hero");
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ICON_KIND = { sheet: 0, grid: 1, map: 2, chat: 3 };

// Pointer (laptops) or device tilt (phones), eased each frame. Shared by every view.
const target = [0, 0];
const tilt = [0, 0];
// Called once WebGPU is confirmed, so browsers without it don't run these at all.
function listenForTilt() {
  if (still) return;
  window.addEventListener("pointermove", (e) => {
    target[0] = (e.clientX / window.innerWidth) * 2 - 1;
    target[1] = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
  window.addEventListener("deviceorientation", (e) => {
    if (e.gamma == null || e.beta == null) return;
    target[0] = Math.max(-1, Math.min(1, e.gamma / 30));
    target[1] = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
  }, { passive: true });
}

async function loadShader(name) {
  const res = await fetch("js/gpu/" + name + ".shader.json" + V);
  if (!res.ok) throw new Error(name + " shader: HTTP " + res.status);
  return res.json();
}

/* Each view: { surf, fx, el, update(age), shown(), visible } */
function heroView(gpu, shader) {
  const canvas = document.querySelector(".hero__gpu");
  const disc = document.querySelector(".disc");
  if (!hero || !canvas || !disc) return null;
  const surf = surface(gpu, canvas, {
    dpr: [1, 1.25], alphaMode: "opaque"   /* soft light needs no extra sharpness; saves GPU work */, clearColor: [0.0196, 0.0196, 0.0275, 1],
  });
  // Where the CSS disc sits, in canvas pixels: the wordmark is laid out around it.
  function layout() {
    const c = canvas.getBoundingClientRect();
    const d = disc.getBoundingClientRect();
    const k = surf.dpr;
    return {
      res: [surf.size[0], surf.size[1]],
      center: [(d.left + d.width / 2 - c.left) * k, (d.top + d.height / 2 - c.top) * k],
      radius: (d.width / 2) * k,
    };
  }
  const fx = effect(gpu, shader, {
    set: { params: { ...layout(), tilt: [0, 0], time: 2.0, intro: still ? 1 : 0 } },
  });
  return {
    surf, fx, el: hero,
    update(age) {
      fx.set({ params: {
        ...layout(),
        tilt: still ? [0, 0] : [tilt[0], tilt[1]],
        time: still ? 2.0 : 2.0 + age,
        intro: still ? 1 : Math.min(1, age / 1.6),
      } });
    },
    shown() { hero.classList.add("gpu-on"); },   // hides the CSS eclipse layers
    hide() { hero.classList.remove("gpu-on"); },
  };
}

function orbsView(gpu, shader) {
  const canvas = document.querySelector(".why__orbs");
  if (!canvas) return null;
  const surf = surface(gpu, canvas, { dpr: [1, 1.5], alphaMode: "premultiplied", clearColor: [0, 0, 0, 0] });
  const fx = effect(gpu, shader, {
    set: { params: { res: [surf.size[0], surf.size[1]], tilt: [0, 0], time: 3.0, fade: 1 } },
  });
  return {
    surf, fx, el: canvas,
    update(age) {
      fx.set({ params: {
        res: [surf.size[0], surf.size[1]],
        tilt: still ? [0, 0] : [tilt[0], tilt[1]],
        time: still ? 3.0 : 3.0 + age,
        fade: 1,
      } });
    },
    // .orbs-on on the section turns the cards see-through, only while orbs are drawn.
    shown() { canvas.classList.add("is-on"); canvas.parentElement.classList.add("orbs-on"); },
    hide() { canvas.classList.remove("is-on"); canvas.parentElement.classList.remove("orbs-on"); },
  };
}

function iconView(gpu, shader, canvas, index) {
  const kind = ICON_KIND[canvas.getAttribute("data-icon")];
  if (kind === undefined) return null;
  const surf = surface(gpu, canvas, { dpr: [1, 2], alphaMode: "premultiplied", clearColor: [0, 0, 0, 0] });
  const card = canvas.closest(".tile") || canvas;
  const REST = 0.55;              // the resting angle: turned a little, so it reads as 3D
  let hoverTarget = 0, hover = 0, spin = REST, last = null;
  // Still until the card is hovered with a mouse or focused with the keyboard
  // (a tap on a phone shouldn't leave it spinning).
  card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hoverTarget = 1; });
  card.addEventListener("pointerleave", () => { hoverTarget = 0; });
  card.addEventListener("focusin", () => { hoverTarget = 1; });
  card.addEventListener("focusout", () => { hoverTarget = 0; });
  const fx = effect(gpu, shader, {
    set: { params: { res: [surf.size[0], surf.size[1]], spin: REST, time: 0, kind, hover: 0 } },
  });
  return {
    surf, fx, el: canvas,
    update() {
      const now = performance.now() / 1000;
      const dt = last === null ? 0 : Math.min(0.1, now - last);
      last = now;
      if (!still) {
        hover += (hoverTarget - hover) * 0.08;
        if (hoverTarget) {
          spin += dt * 2.2 * hover;                       // turns while hovered
        } else {
          const rest = REST + Math.round((spin - REST) / (2 * Math.PI)) * 2 * Math.PI;
          spin += (rest - spin) * 0.08;                   // then settles back to rest
        }
      }
      fx.set({ params: {
        res: [surf.size[0], surf.size[1]],
        spin: still ? REST : spin, time: 0, kind, hover,
      } });
    },
    shown() { canvas.classList.add("is-on"); },
    hide() { canvas.classList.remove("is-on"); },
  };
}

// Back to the plain page: CSS eclipse on, orbs and icons hidden.
function plainPage() {
  hero && hero.classList.remove("gpu-on");
  document.querySelectorAll(".why__orbs, .tile__icon").forEach((c) => c.classList.remove("is-on"));
  document.querySelectorAll(".orbs-on").forEach((s) => s.classList.remove("orbs-on"));
}

// Build one view; if its shader or canvas fails, skip just that view.
function tryView(make, ...args) {
  try { return make(...args); }
  catch (err) { console.info("3D: one part skipped.", err && err.message); return null; }
}

async function start() {
  if (!("gpu" in navigator)) return;
  // Each shader loads on its own, so one missing file only drops that part.
  const [eclipse, orbs, icons] = await Promise.all(
    ["eclipse", "orbs", "icons"].map((n) => loadShader(n).catch(() => null)));
  const gpu = await init({ powerPreference: "low-power" });

  const views = [
    eclipse && tryView(heroView, gpu, eclipse),
    orbs && tryView(orbsView, gpu, orbs),
  ];
  if (icons) {
    document.querySelectorAll(".tile__icon").forEach((c, i) => views.push(tryView(iconView, gpu, icons, c, i)));
  }
  const live = views.filter(Boolean);
  if (!live.length) return;
  listenForTilt();

  const time = clock(gpu);
  let t0 = null;
  let lastAge = 0;
  let stillFrames = 0;    // reduced motion: draw, show, then stop
  let handle = null;
  let dead = false;
  let io = null;
  let pending = [];       // views drawn in the last frame, waiting to be shown

  // Anything goes wrong: stop for good and show the plain page.
  function fallback(err) {
    if (dead) return;
    dead = true;
    if (handle) { try { handle.stop(); } catch (e) { /* already stopped */ } handle = null; }
    if (io) io.disconnect();
    document.removeEventListener("visibilitychange", sync);
    plainPage();
    if (err) console.info("3D: stopped, showing the plain version.", err && err.message);
  }

  function tick(frame) {
    try {
      // Canvases drawn last frame made it to the screen: show them now. (Showing them
      // before the frame is submitted could hide the CSS eclipse behind a blank canvas.)
      for (const v of pending) v.shown();
      pending = [];
      if (t0 === null) t0 = time.time;
      const age = time.time - t0;
      // Ease toward the pointer at the same speed whatever the frame rate.
      const ease = 1 - Math.exp(-Math.min(0.1, Math.max(0, age - lastAge)) * 3.7);
      lastAge = age;
      tilt[0] += (target[0] - tilt[0]) * ease;
      tilt[1] += (target[1] - tilt[1]) * ease;
      for (const v of live) {
        if (!v.visible) continue;
        v.update(age);
        frame.pass(v.surf, v.fx);
        if (!v.drawn) { v.drawn = true; pending.push(v); }
      }
      // Reduced motion: once the still frame is on screen, stop drawing.
      if (still && ++stillFrames >= 2 && !pending.length) setTimeout(pause, 0);
    } catch (err) {
      fallback(err);
      throw err;          // lets vgpu cancel this frame
    }
  }

  const anyVisible = () => live.some((v) => v.visible);
  function run() {
    if (dead || handle) return;
    stillFrames = 0;
    // 30 fps: the motion is slow, so this looks the same and halves the GPU work.
    try { handle = frameLoop(gpu, tick, { fps: still ? 4 : 30 }); } catch (err) { fallback(err); }
  }
  function pause() { if (handle) { handle.stop(); handle = null; } }
  function sync() { if (dead) return; anyVisible() && !document.hidden ? run() : pause(); }

  // Only draw what is on screen, and nothing while the tab is hidden.
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = live.find((x) => x.el === e.target);
      if (v) v.visible = e.isIntersecting;
    }
    sync();
  }, { rootMargin: "100px 0px" });
  live.forEach((v) => io.observe(v.el));
  document.addEventListener("visibilitychange", sync);
  // Reduced motion stops after one still frame, so redraw it when the size changes.
  if (still) window.addEventListener("resize", sync, { passive: true });

  // If the GPU goes away, fall back to the plain page.
  gpu.lost.then(() => fallback(new Error("GPU device lost")));
}

start().catch((err) => {
  plainPage();
  console.info("3D: WebGPU not used, showing the plain version.", err && err.message);
});

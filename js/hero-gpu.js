/* Home hero: draws the eclipse live with WebGPU (vgpu).
   If WebGPU is missing or anything fails, nothing changes: the CSS eclipse
   in index.html stays on screen. Nothing to edit here for normal use.
   The shader source lives in vgpu-lab/src/eclipse.wgsl and is rebuilt into
   js/gpu/eclipse.shader.json with `node build.mjs` in that folder. */
import { init, effect, surface, frameLoop, clock } from "vgpu";

const hero = document.querySelector(".hero");
const canvas = document.querySelector(".hero__gpu");
const disc = document.querySelector(".disc");

async function start() {
  if (!hero || !canvas || !disc || !("gpu" in navigator)) return;

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shader = await (await fetch("js/gpu/eclipse.shader.json")).json();
  const gpu = await init({ powerPreference: "low-power" });
  const surf = surface(gpu, canvas, {
    dpr: [1, 1.75],
    alphaMode: "opaque",
    clearColor: [0.0196, 0.0196, 0.0275, 1],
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

  // Pointer (laptops) or device tilt (phones) gently moves the disc.
  const target = [0, 0];
  const tilt = [0, 0];
  if (!still) {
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

  const time = clock(gpu);
  let shown = false;
  let handle = null;
  let t0 = null;

  function tick(frame) {
    if (t0 === null) t0 = time.time;
    const age = time.time - t0;
    tilt[0] += (target[0] - tilt[0]) * 0.06;
    tilt[1] += (target[1] - tilt[1]) * 0.06;
    fx.set({
      params: {
        ...layout(),
        tilt: still ? [0, 0] : [tilt[0], tilt[1]],
        time: still ? 2.0 : 2.0 + age,
        intro: still ? 1 : Math.min(1, age / 1.6),
      },
    });
    frame.pass(surf, fx);
    if (!shown) {
      shown = true;
      hero.classList.add("gpu-on");   // hides the CSS eclipse layers
    }
  }

  function run() { if (!handle) handle = frameLoop(gpu, tick, { fps: still ? 2 : 60 }); }
  function pause() { if (handle) { handle.stop(); handle = null; } }

  // Only draw while the hero is on screen and the tab is visible.
  let onScreen = true;
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    onScreen && !document.hidden ? run() : pause();
  }).observe(hero);
  document.addEventListener("visibilitychange", () => {
    onScreen && !document.hidden ? run() : pause();
  });

  // If the GPU goes away, fall back to the CSS eclipse.
  gpu.lost.then(() => { pause(); hero.classList.remove("gpu-on"); });
  run();
}

start().catch((err) => {
  hero && hero.classList.remove("gpu-on");
  console.info("Eclipse: WebGPU not used, showing the CSS version.", err && err.message);
});

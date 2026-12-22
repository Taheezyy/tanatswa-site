/* Twinkling stars behind both pages, with a slow drift, a little depth when you scroll
   and a shooting star now and then. Plain 2D canvas, 30 fps, paused while the tab is
   hidden. With "reduce motion" on, the stars stay still. Nothing to edit here. */
(function () {
  "use strict";
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var disc = document.querySelector(".disc");          // home page eclipse: no stars in front of it
  var eclipse = document.querySelector(".hero__gpu");
  var canvas = document.createElement("canvas");
  var g = canvas.getContext("2d");
  if (!g) return;
  canvas.className = "stars";
  canvas.setAttribute("aria-hidden", "true");
  // Home: in front of the (solid) 3D eclipse canvas but behind the logo and text.
  // Products page: behind everything.
  if (eclipse) eclipse.after(canvas);
  else { canvas.classList.add("stars--back"); document.body.prepend(canvas); }

  var COLOURS = ["#ffffff", "#ffffff", "#dfe6ff", "#a9c2ff", "#ffdca6"];   // white, with some blue and gold
  var stars = [], w = 0, h = 0, last = 0, time = 0, frame = 0;
  var shot = null, nextShot = 4;

  function resize() {
    var ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    g.setTransform(ratio, 0, 0, ratio, 0, 0);
    var count = Math.min(260, Math.round(w * h / 6500));
    while (stars.length < count) {
      var near = Math.pow(Math.random(), 3);            // most stars are small and far away
      stars.push({
        x: Math.random(), y: Math.random(), near: near,
        size: 0.5 + near * 1.1,
        light: 0.35 + Math.random() * 0.3 + near * 0.3,
        speed: 0.5 + Math.random() * 1.6,
        phase: Math.random() * 6.28,
        colour: COLOURS[Math.floor(Math.random() * COLOURS.length)]
      });
    }
    stars.length = count;
  }

  function dot(x, y, r, alpha) {
    g.globalAlpha = alpha;
    g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill();
  }

  function draw() {
    var scroll = still ? 0 : window.scrollY;
    g.clearRect(0, 0, w, h);
    stars.forEach(function (s) {
      var depth = 0.03 + s.near * 0.12;
      var x = (s.x * w + time * (0.6 + s.near * 2)) % w;
      var y = (((s.y * h - scroll * depth) % h) + h) % h;
      var twinkle = still ? 0.8 : 0.62 + 0.38 * Math.sin(time * s.speed + s.phase);
      g.fillStyle = s.colour;
      if (s.near > 0.45) dot(x, y, s.size * 3, s.light * twinkle * 0.13);   // soft glow on the big ones
      dot(x, y, s.size, s.light * twinkle);
    });
    if (shot) {
      var k = (time - shot.start) / 0.9;
      if (k >= 1) shot = null;
      else {
        var hx = shot.x + shot.dx * k, hy = shot.y + shot.dy * k;
        var tx = hx - shot.dx * 0.28, ty = hy - shot.dy * 0.28;
        var tail = g.createLinearGradient(hx, hy, tx, ty);
        tail.addColorStop(0, "#fff1d6"); tail.addColorStop(1, "rgba(255, 220, 166, 0)");
        g.globalAlpha = Math.sin(Math.PI * k) * 0.85;
        g.strokeStyle = tail; g.lineWidth = 1.6; g.lineCap = "round";
        g.beginPath(); g.moveTo(hx, hy); g.lineTo(tx, ty); g.stroke();
      }
    }
    // Wipe the dark disc clean, wherever it has scrolled to.
    if (disc) {
      var d = disc.getBoundingClientRect();
      if (d.bottom > 0 && d.width) {
        g.globalAlpha = 1;
        g.globalCompositeOperation = "destination-out";
        dot(d.left + d.width / 2, d.top + d.height / 2, d.width / 2 * 1.04, 1);
        g.globalCompositeOperation = "source-over";
      }
    }
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 31) return;
    time += Math.min((now - last) / 1000, 0.1);
    last = now;
    if (time > nextShot) {
      var len = 220 + Math.random() * 200, right = Math.random() < 0.5 ? 1 : -1;
      shot = { start: time, x: w * (0.2 + Math.random() * 0.6), y: h * Math.random() * 0.35, dx: len * right, dy: len * 0.42 };
      nextShot = time + 9 + Math.random() * 9;
    }
    draw();
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (still) draw();
    else if (!document.hidden) frame = requestAnimationFrame(tick);
  }

  resize();
  sync();
  new ResizeObserver(function () { resize(); draw(); }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  if (still) window.addEventListener("scroll", draw, { passive: true });   // keeps the disc clear
})();

/* The Home page eclipse ("Diamond Ring"): a slow, living total eclipse drawn with WebGL
   into .hero__gpu, lined up with the CSS disc the logo is laid out around.
   If WebGL isn't available or fails, the CSS eclipse in css/styles.css stays.
   With "reduce motion" on it draws one still picture. Nothing to edit here for normal use.
   The other three looks from the redesign are kept in eclipse-drafts/. */
(function () {
  "use strict";
  var hero = document.querySelector(".hero");
  var canvas = document.querySelector(".hero__gpu");
  var disc = document.querySelector(".disc");
  if (!hero || !canvas || !disc) return;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var VERTEX = "#version 300 es\nin vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
  var NOISE = `
float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float noise(vec3 p, float period) {            // repeats along z, so the texture tiles
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float z0 = mod(i.z, period), z1 = mod(i.z + 1.0, period);
  vec4 a = vec4(hash(vec3(i.xy, z0)), hash(vec3(i.xy + vec2(1, 0), z0)), hash(vec3(i.xy + vec2(0, 1), z0)), hash(vec3(i.xy + 1.0, z0)));
  vec4 b = vec4(hash(vec3(i.xy, z1)), hash(vec3(i.xy + vec2(1, 0), z1)), hash(vec3(i.xy + vec2(0, 1), z1)), hash(vec3(i.xy + 1.0, z1)));
  a = mix(a, b, f.z);
  return mix(mix(a.x, a.y, f.x), mix(a.z, a.w, f.x), f.y);
}
float fbm(vec3 p, float period) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p, period); p = p * 2.0 + vec3(1.7, 9.2, 4.0); a *= 0.5; period *= 2.0; }
  return v;
}`;

  // Drawn once at the start. All the heavy noise goes into two small textures, so each
  // frame only has to look them up.
  // 1) across = angle around the disc, up = distance/time. Red: wide streaks, green: fine streaks, blue: rays.
  var BAKE_STREAKS = "#version 300 es\nprecision highp float; out vec4 o;" + NOISE + `
void main() {
  float a = gl_FragCoord.x / 2048.0 * 6.2831853, z = gl_FragCoord.y / 512.0 * 8.0;
  vec2 n = vec2(cos(a), sin(a));
  o = vec4(fbm(vec3(n * 3.0, z), 8.0), fbm(vec3(n * 11.0, z), 8.0), pow(noise(vec3(n * 9.0, z), 8.0), 4.0), 1.0);
}`;
  // 2) the dark disc, with faint seas and craters
  var BAKE_MOON = "#version 300 es\nprecision highp float; out vec4 o;" + NOISE + `
void main() {
  vec2 d = (gl_FragCoord.xy / 512.0 * 2.0 - 1.0) * 1.02;
  float z = sqrt(max(0.0, 1.0 - dot(d, d)));
  vec3 n = vec3(d, z), q = n * 3.2 + 7.0;
  float a = fbm(q, 999.0), b = fbm(q + vec3(0.02, 0, 0), 999.0), c = fbm(q + vec3(0, 0.02, 0), 999.0);
  vec3 m = normalize(n - vec3(b - a, c - a, 0.0) * 5.4);
  float light = max(0.0, dot(m, normalize(vec3(-0.55, -0.35, 0.75))));
  float seas = smoothstep(0.38, 0.62, noise(n * 1.7 + 2.0, 999.0) * 0.6 + noise(n * 3.6 + 5.0, 999.0) * 0.4);
  // stored 6x brighter, because 8-bit colour is coarse this close to black
  o = vec4(vec3(0.125, 0.113, 0.108) * (0.25 + 0.75 * light) * (0.65 + 0.45 * seas) * mix(1.0, 0.35, 1.0 - z) * 6.0, 1.0);
}`;

  var FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 center;    // disc centre in canvas pixels, from the top left
uniform float R;        // disc radius in canvas pixels
uniform float H;        // canvas height
uniform float time;
uniform float intro;    // 0..1: the light comes up, then the diamond flashes
uniform vec2 tilt;      // -1..1, follows the mouse
uniform sampler2D streaks, moon;
out vec4 outColour;

const vec2 LIGHT = vec2(-0.917, -0.399);      // upper left, like the logo
const vec2 DIAMOND = vec2(-0.700, -0.714);    // on the rim, clear of the wordmark
const vec3 GOLD = vec3(1.0, 0.72, 0.38), PALE = vec3(1.0, 0.88, 0.66);
const vec3 AMBER = vec3(1.0, 0.42, 0.12), BLUE = vec3(0.30, 0.52, 1.0);

const float TURN = 6.2831853;
vec2 rot(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
float grain(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, H - gl_FragCoord.y);
  vec2 d = (px - center) / R;
  float r = length(d);
  vec2 n = d / max(r, 1e-4);
  float lit = max(dot(n, LIGHT), 0.0), away = max(dot(n, -LIGHT), 0.0), x = max(r - 1.0, 0.0);
  float glow = smoothstep(0.0, 0.7, intro);
  float flash = smoothstep(0.45, 0.8, intro) * (1.0 + 0.9 * exp(-pow((intro - 0.82) / 0.09, 2.0)));
  flash *= 1.0 + 0.07 * sin(time * 0.9) + 0.04 * sin(time * 2.3);
  float outside = smoothstep(-0.7, 0.7, (r - 1.0) * R);    // 1 outside the disc, soft edge

  // Background: near-black, a warm wash and a cool one
  vec2 g = d + tilt * 0.05;
  vec3 col = vec3(0.0196, 0.0196, 0.0275);
  float w = max(0.0, 1.0 - length(g - vec2(-0.58, -0.33)) / 3.0);
  col += mix(vec3(0.30, 0.13, 0.06), vec3(1.0, 0.66, 0.34), w * w) * w * w * w * 0.20 * glow;
  float s = max(0.0, 1.0 - length(g - vec2(1.1, 0.7)) / 2.1);
  col += vec3(0.10, 0.20, 0.44) * s * s * 0.30 * glow;

  // Corona: streaks flow slowly outward. Skipped where it is too faint to see.
  if (outside > 0.0 && r < 5.0) {
    float turn = atan(d.y, d.x), flow = (r * 0.55 - time * 0.035) / 8.0;
    float streak = texture(streaks, vec2((turn + 0.12 * x) / TURN, flow)).r * 0.6
                 + texture(streaks, vec2((turn + 0.05 * x) / TURN, flow)).g * 0.4;
    float corona = exp(-x * 4.2) * (0.35 + 1.3 * streak) * (0.35 + 0.65 * lit) + exp(-x * 1.25) * 0.20 * streak;
    col += mix(BLUE, GOLD, smoothstep(-0.75, 0.45, dot(n, LIGHT))) * corona * 0.9 * glow;
  }
  if (outside < 1.0) col = mix(texture(moon, d / 2.04 + 0.5).rgb / 6.0 * glow, col, outside);

  // The thin bright rim: gold on the lit side, blue on the other
  float e = abs(r - 1.0), rim = 0.0045 + 0.5 / R;
  col += mix(vec3(0.45, 0.68, 1.0), PALE, smoothstep(-0.5, 0.5, dot(n, LIGHT)))
       * exp(-pow(e / rim, 2.0)) * (0.35 + 0.9 * pow(lit, 0.7) + 0.45 * away) * glow;
  col += AMBER * exp(-e * 26.0) * (0.15 + 0.6 * lit) * glow;

  // The diamond: a point of sunlight with a glint and soft rays
  vec2 p = d - DIAMOND;
  float q = length(p);
  vec3 dia = vec3(1.0, 0.95, 0.86) * exp(-q * q * 420.0) * 3.5 + PALE * 0.020 / (q * q + 0.012) + GOLD * 0.09 / (q + 0.14) * exp(-q * 1.6);
  vec2 u = rot(p, 0.41 + 0.03 * sin(time * 0.25) + tilt.x * 0.05);
  dia += PALE * 0.85 * (exp(-abs(u.y) * 130.0) * exp(-abs(u.x) * 2.2) + exp(-abs(u.x) * 150.0) * exp(-abs(u.y) * 3.6));
  if (q < 3.0) dia += GOLD * texture(streaks, vec2(atan(p.y, p.x) / TURN, (3.0 + time * 0.12) / 8.0)).b * exp(-q * 2.6) * 0.7;
  col += dia * flash;

  // Faint lens ghosts opposite the diamond; they slide a little with the mouse
  for (int i = 0; i < 4; i++) {
    float k = float(i), size = 0.05 + 0.035 * k;
    vec2 o = d + DIAMOND * (1.35 + 0.42 * k) + tilt * (0.05 + 0.04 * k);
    col += mix(GOLD, BLUE, k / 3.0) * smoothstep(size, size - 0.012, length(o)) * 0.05 * min(flash, 1.0);
  }

  col = col / (1.0 + col * 0.35);                             // bright parts never clip harshly
  col += (grain(px + fract(time) * 61.0) - 0.5) / 255.0;      // fine grain, no banding
  float fade = 1.0 - smoothstep(0.78, 1.0, px.y / H);         // melts into the page at the bottom
  outColour = vec4(col * fade, fade);
}`;

  var gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  function build(fragment) {
    var program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, fragment]].forEach(function (part) {
      var shader = gl.createShader(part[0]);
      gl.shaderSource(shader, part[1]);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    });
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
    return program;
  }
  // Draws a shader once into a texture on the given slot.
  function bake(fragment, slot, w, h) {
    var texture = gl.createTexture(), target = gl.createFramebuffer(), program = build(fragment);
    gl.activeTexture(gl.TEXTURE0 + slot);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.viewport(0, 0, w, h);
    gl.useProgram(program);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(target);
    gl.deleteProgram(program);
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  var program;
  try {
    program = build(FRAGMENT);
    bake(BAKE_STREAKS, 0, 2048, 512);
    bake(BAKE_MOON, 1, 512, 512);
  } catch (err) {
    console.info("Eclipse: showing the plain version.", err && err.message);
    return;
  }
  gl.useProgram(program);
  gl.uniform1i(gl.getUniformLocation(program, "streaks"), 0);
  gl.uniform1i(gl.getUniformLocation(program, "moon"), 1);
  var at = {};
  ["center", "R", "H", "time", "intro", "tilt"].forEach(function (n) { at[n] = gl.getUniformLocation(program, n); });

  var detail = 1;                         // canvas pixels per CSS pixel: soft light needs no more; lowered on slow devices
  var time = 0, last = 0, frame = 0, visible = true, lost = false;
  var target = [0, 0], tilt = [0, 0];
  var slow = 0, frames = 0;

  function draw() {
    var box = canvas.getBoundingClientRect(), d = disc.getBoundingClientRect();
    var k = Math.min(window.devicePixelRatio || 1, detail);
    var w = Math.max(1, Math.round(box.width * k)), h = Math.max(1, Math.round(box.height * k));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
    gl.uniform2f(at.center, (d.left + d.width / 2 - box.left) * k, (d.top + d.height / 2 - box.top) * k);
    gl.uniform1f(at.R, d.width / 2 * k);
    gl.uniform1f(at.H, h);
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.intro, still ? 1 : Math.min(1, time / 2.2));
    gl.uniform2f(at.tilt, tilt[0], tilt[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function tick(now) {
    frame = requestAnimationFrame(tick);
    if (now - last < 31) return;          // 30 a second: the motion is slow, and it halves the work
    var gap = last ? now - last : 33;
    var dt = Math.min(gap / 1000, 0.1);
    last = now;
    time += dt;
    var ease = 1 - Math.exp(-dt * 3.7);
    tilt[0] += (target[0] - tilt[0]) * ease;
    tilt[1] += (target[1] - tilt[1]) * ease;
    draw();
    // Too slow for this device: use fewer pixels, and in the end hold a still picture.
    frames++;
    if (gap > 48) slow++;
    if (frames === 40) {
      if (slow > 20) {
        if (detail > 0.7) detail = 0.7;
        else if (time > 2.2) { still = true; draw(); sync(); }
      }
      frames = slow = 0;
    }
  }

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0; last = 0;
    if (!still && visible && !document.hidden && !lost) frame = requestAnimationFrame(tick);
  }

  draw();
  hero.classList.add("gpu-on");           // fades this in and hides the CSS eclipse

  window.addEventListener("pointermove", function (e) {
    target[0] = (e.clientX / window.innerWidth) * 2 - 1;
    target[1] = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
  new IntersectionObserver(function (entries) {
    visible = entries[entries.length - 1].isIntersecting;
    sync();
  }).observe(hero);
  new ResizeObserver(function () { if (!lost) draw(); }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", function () { lost = true; hero.classList.remove("gpu-on"); sync(); });
  sync();
})();

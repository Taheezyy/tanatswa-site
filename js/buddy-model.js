/* Desk Buddy in 3D (the rounded version from the Timmy & Buddy reels).
   Loaded by js/buddy.js on computers only. Nothing to edit here for normal use. */
import * as THREE from "./vendor/three/three-buddy.min.js";

const ORANGE = "#c24a18", BROWN = "#83381b", NAVY = "#24367a", SCREEN = "#1f3a40", GOLD = "#ffd15a";

function roundedRect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 24);
  const uv = g.attributes.uv, pos = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  return g;
}

function canvasTexture(w, h) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/* Returns { resize, render, dispose }. render() takes the pose:
   lookX/lookY -1..1, wave 0..1, hop 0..1, talk 0..1, blink 0..1, time in seconds. */
export function createBuddy(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 10);
  camera.position.set(0, 0.46, 2.45);
  camera.lookAt(0, 0.426, 0);   // puts his feet on the bottom edge of the canvas

  const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.72 });
  const add = (parent, geometry, material, x, y, z) => {
    const m = new THREE.Mesh(geometry, material);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };

  const buddy = new THREE.Group();
  scene.add(buddy);
  const orange = mat(ORANGE), brown = mat(BROWN), hand = mat("#f0955a");

  // Legs, body, badge, cape
  add(buddy, new THREE.CapsuleGeometry(0.026, 0.035, 8, 20), brown, -0.05, 0.045, 0);
  add(buddy, new THREE.CapsuleGeometry(0.026, 0.035, 8, 20), brown, 0.05, 0.045, 0);
  add(buddy, new THREE.RoundedBoxGeometry(0.24, 0.22, 0.17, 10, 0.08), orange, 0, 0.19, 0);

  const badge = canvasTexture(256, 256);
  const b = badge.image.getContext("2d");
  b.fillStyle = NAVY; b.fillRect(0, 0, 256, 256);
  b.fillStyle = "#f4f0e8"; b.font = "bold 168px sans-serif"; b.textAlign = "center"; b.fillText("t", 116, 184);
  b.fillStyle = "#f0742e"; b.beginPath(); b.arc(176, 172, 18, 0, 7); b.fill();
  add(buddy, new THREE.CircleGeometry(0.06, 48), new THREE.MeshBasicMaterial({ map: badge, toneMapped: false }), 0, 0.19, 0.0862);

  const capeShape = roundedRect(0.26, 0.26, 0.07);
  const cp = capeShape.attributes.position;
  for (let i = 0; i < cp.count; i++) cp.setZ(i, -Math.pow(cp.getX(i) / 0.12, 2) * 0.03);
  capeShape.computeVertexNormals();
  const capeMat = mat(NAVY);
  capeMat.side = THREE.DoubleSide;
  const cape = add(buddy, capeShape, capeMat, 0, 0.17, -0.09);
  cape.rotation.x = 0.12;

  // Head: turns on its own to follow the mouse
  const head = new THREE.Group();
  head.position.y = 0.45;
  buddy.add(head);
  add(head, new THREE.RoundedBoxGeometry(0.34, 0.27, 0.21, 12, 0.1), orange, 0, 0, 0);
  const face = canvasTexture(256, 180);
  add(head, roundedRect(0.265, 0.19, 0.055), new THREE.MeshBasicMaterial({ map: face, toneMapped: false }), 0, 0, 0.1065);
  add(head, new THREE.CapsuleGeometry(0.009, 0.1, 8, 16), brown, 0, 0.19, 0);
  add(head, new THREE.SphereGeometry(0.025, 24, 16), brown, 0, 0.135, 0).scale.y = 0.5;
  const bulb = add(head, new THREE.SphereGeometry(0.03, 32, 24), new THREE.MeshBasicMaterial({ color: "#ffe48a", toneMapped: false }), 0, 0.26, 0);
  const bulbLight = new THREE.PointLight("#ffd070", 0.5, 1.5, 2);
  bulbLight.position.set(0, 0.26, 0.05);
  head.add(bulbLight);

  // Arms
  const arm = (x) => {
    const g = new THREE.Group();
    g.position.set(x, 0.255, 0);
    buddy.add(g);
    add(g, new THREE.CapsuleGeometry(0.022, 0.13, 8, 20), orange, 0, -0.08, 0);
    add(g, new THREE.SphereGeometry(0.033, 24, 16), hand, 0, -0.18, 0);
    return g;
  };
  const armL = arm(-0.125), armR = arm(0.125);

  // Same light as the page's eclipse: warm from the upper left, a blue rim from the right
  scene.add(new THREE.HemisphereLight("#aab4e8", "#5a3020", 1.5));
  const key = new THREE.DirectionalLight("#ffc98a", 3.2);
  key.position.set(-1.6, 2.2, 2.4);
  scene.add(key);
  const rim = new THREE.DirectionalLight("#7f9cff", 3);
  rim.position.set(2.4, 0.8, -1.4);
  scene.add(rim);

  const f = face.image.getContext("2d", { willReadFrequently: true });   // kept in memory: quick to hand to the 3D view
  let drawn = "";
  function drawFace(dx, dy, blink, talk) {
    const key = [dx, dy, blink, talk].map((n) => n.toFixed(1)).join();
    if (key === drawn) return;          // skip the texture upload when nothing changed
    drawn = key;
    f.setTransform(0.5, 0, 0, 0.5, 0, 0);
    f.fillStyle = SCREEN; f.fillRect(0, 0, 512, 360);
    f.translate(+dx.toFixed(1) * 30, +dy.toFixed(1) * 20);
    f.strokeStyle = GOLD; f.lineWidth = 24; f.lineCap = "round";
    for (const x of [170, 342]) {
      f.beginPath();
      if (blink > 0.5) { f.moveTo(x - 40, 150); f.lineTo(x + 40, 150); }
      else f.arc(x, 170, 48, Math.PI * 1.15, Math.PI * 1.85);
      f.stroke();
    }
    f.beginPath();
    if (talk > 0.05) f.ellipse(256, 250, 50, 10 + talk * 28, 0, 0, 7);
    else f.arc(256, 200, 72, Math.PI * 0.2, Math.PI * 0.8);
    f.stroke();
    face.needsUpdate = true;
  }

  return {
    resize(width, height, ratio) {
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    },
    render({ lookX = 0, lookY = 0, wave = 0, hop = 0, talk = 0, blink = 0, time = 0 } = {}) {
      buddy.position.y = hop * 0.055;
      buddy.rotation.y = lookX * 0.22;
      head.rotation.set(lookY * 0.2, lookX * 0.38, Math.sin(time * 1.4) * 0.025);
      armL.rotation.z = -0.45 - wave * (2 + Math.sin(time * 11) * 0.28) - hop * 0.5;
      armR.rotation.z = 0.4 + Math.sin(time * 1.4) * 0.04 + hop * 0.9;
      cape.rotation.x = 0.12 + Math.sin(time * 1.8) * 0.04 + hop * 0.25;
      bulb.scale.setScalar(1 + hop * 0.25);
      bulbLight.intensity = 0.5 + hop;
      drawFace(lookX, lookY, blink, talk);
      renderer.render(scene, camera);
    },
    dispose() { renderer.dispose(); }
  };
}

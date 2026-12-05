import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

// Floating neon spheres labelled with skills. Springs + pointer repulsion,
// UnrealBloom for the glow. DPR capped; pauses offscreen; static frame when
// reduced motion is requested.

const COLORS = ['#7c4dff', '#2de2e6', '#a78bfa', '#67e8f9'];

function makeTexture(label, color) {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(s * 0.38, s * 0.34, s * 0.08, s / 2, s / 2, s / 2);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.25, color);
  grad.addColorStop(1, '#0a0a12');
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  g.font = '700 30px Cairo, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = 'rgba(6,6,10,0.85)';
  const words = label.split(' ');
  if (words.length > 1) {
    g.fillText(words[0], s / 2, s / 2 - 18);
    g.fillText(words.slice(1).join(' '), s / 2, s / 2 + 18);
  } else {
    g.fillText(label, s / 2, s / 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initToolkit(canvas, skills, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.z = 14;

  const group = new THREE.Group();
  scene.add(group);

  const spheres = [];
  const geo = new THREE.SphereGeometry(1, 48, 48);
  skills.forEach((label, i) => {
    const r = label.length > 9 ? 1.25 : 1.0;
    const mat = new THREE.MeshBasicMaterial({ map: makeTexture(label, COLORS[i % COLORS.length]) });
    const m = new THREE.Mesh(geo, mat);
    const col = i % 4;
    const row = Math.floor(i / 4);
    m.userData = {
      home: new THREE.Vector3((col - 1.5) * 3.1, (row - 1) * 3.0, (i % 3 - 1) * 1.4),
      vel: new THREE.Vector3(),
      phase: Math.random() * Math.PI * 2,
      r,
    };
    m.position.copy(m.userData.home);
    m.scale.setScalar(r);
    group.add(m);
    spheres.push(m);
  });

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 1.1, 0.55, 0.62);
  composer.addPass(bloom);

  const pointer = new THREE.Vector2(10, 10);
  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  };
  const onLeave = () => pointer.set(10, 10);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);

  let running = true;
  let raf = 0;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const clock = new THREE.Clock();

  function resize() {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setSize(w * dpr, h * dpr);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const spread = Math.max(0.55, Math.min(1, w / 1100));
    spheres.forEach((m) => { m.userData.spread = spread; });
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function tick() {
    const t = clock.getElapsedTime();
    ray.setFromCamera(pointer, camera);
    ray.ray.intersectPlane(plane, hit);
    spheres.forEach((m) => {
      const u = m.userData;
      const target = u.home.clone().multiplyScalar(u.spread || 1);
      target.y += Math.sin(t * 0.7 + u.phase) * 0.28;
      if (hit) {
        const d = m.position.clone().sub(hit);
        const len = d.length();
        if (len < 3.4) target.add(d.normalize().multiplyScalar((3.4 - len) * 1.1));
      }
      u.vel.add(target.sub(m.position).multiplyScalar(0.02));
      u.vel.multiplyScalar(0.9);
      m.position.add(u.vel);
      m.rotation.y += 0.002;
    });
    group.rotation.y = Math.sin(t * 0.1) * 0.06;
    composer.render();
    if (running) raf = requestAnimationFrame(tick);
  }

  const io = new IntersectionObserver(([e]) => {
    const vis = e.isIntersecting;
    if (vis && !running) { running = true; clock.getDelta(); raf = requestAnimationFrame(tick); }
    else if (!vis && running) { running = false; cancelAnimationFrame(raf); }
  }, { threshold: 0.05 });
  io.observe(canvas);

  if (reduced) {
    running = false;
    composer.render();
  } else {
    raf = requestAnimationFrame(tick);
  }

  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    spheres.forEach((m) => { m.material.map.dispose(); m.material.dispose(); });
    geo.dispose();
    renderer.dispose();
  };
}

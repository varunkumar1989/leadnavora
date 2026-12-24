import { Component, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// A drawn sample flat, built in code. No outside models or textures.
const PH = (id, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;
const PHOTO = { living: '1745429523617-0d837856ca35', balcony: '1776363116182-51694a04a1d5', kitchen: '1502005097973-6a7082348e28', bedroom: '1765862835193-3c37388a409e', bath: '1742134131017-44d377a611b1' };
const STOPS = [
  { id: 'living', name: 'Living room', pos: [2.2, 1.6, 1.6], yaw: -2.35, text: 'Double-height feel, full windows on two sides.' },
  { id: 'balcony', name: 'Balcony', pos: [9.1, 1.6, 3], yaw: -1.57, text: 'A wide balcony that looks over the city.' },
  { id: 'kitchen', name: 'Kitchen and dining', pos: [6.2, 1.6, 0.6], yaw: 0.35, text: 'Marble island, built-in cabinets and a six-seat dining table.' },
  { id: 'bedroom', name: 'Master bedroom', pos: [-1.1, 1.6, 1.6], yaw: 2.2, text: 'King bed, a gold-trim headboard and a walk-in wardrobe.' },
  { id: 'bath', name: 'Master bath', pos: [-1.5, 1.6, -1.3], yaw: 0.75, text: 'Twin vanity, a soaking tub and warm lighting.' },
];
const LINKS = { living: ['kitchen', 'balcony', 'bedroom'], kitchen: ['living'], balcony: ['living'], bedroom: ['living', 'bath'], bath: ['bedroom'] };
function route(a, b) {
  const q = [[a]]; const seen = new Set([a]);
  while (q.length) { const p = q.shift(); const l = p[p.length - 1]; if (l === b) return p; for (const n of LINKS[l]) if (!seen.has(n)) { seen.add(n); q.push([...p, n]); } }
  return [a, b];
}

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const marble = () => canvasTex(512, 512, (g, w, h) => {
  g.fillStyle = '#efebe4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(${120 + Math.random() * 40},${110 + Math.random() * 30},${100},${0.08 + Math.random() * 0.18})`; g.lineWidth = 0.6 + Math.random() * 2.2; g.beginPath(); let x = Math.random() * w, y = 0; g.moveTo(x, y); while (y < h) { x += (Math.random() - 0.5) * 60; y += 20 + Math.random() * 40; g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(201,164,92,.35)'; g.lineWidth = 2; g.strokeRect(0, 0, w, h);
}, [3, 3]);
const wood = () => canvasTex(512, 512, (g, w, h) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = `hsl(28,${35 + Math.random() * 10}%,${30 + Math.random() * 8}%)`; g.fillRect(0, (i * h) / 8, w, h / 8); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, (i * h) / 8, w, 2); }
  for (let i = 0; i < 120; i++) { g.strokeStyle = 'rgba(0,0,0,.08)'; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w / 3, y + 6, (2 * w) / 3, y - 6, w, y); g.stroke(); }
}, [2, 2]);
const skyline = () => canvasTex(2048, 512, (g, w, h) => {
  const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#1b2a4a'); s.addColorStop(0.55, '#e7a86b'); s.addColorStop(1, '#f6d6a0'); g.fillStyle = s; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w;) { const bw = 30 + Math.random() * 80, bh = 60 + Math.random() * 230; g.fillStyle = `rgba(30,32,45,${0.75 + Math.random() * 0.25})`; g.fillRect(x, h - bh, bw, bh); g.fillStyle = 'rgba(255,214,140,.7)'; for (let yy = h - bh + 8; yy < h - 6; yy += 12) for (let xx = x + 5; xx < x + bw - 6; xx += 10) if (Math.random() > 0.55) g.fillRect(xx, yy, 4, 5); x += bw + 4; }
});

function ModelScene({ onClose, title, onFail, onMode }) {
  const box = useRef(null);
  const api = useRef({});
  const [at, setAt] = useState('living');
  const [moving, setMoving] = useState(false);
  const [hint, setHint] = useState(true);

  useEffect(() => {
    const el = box.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (err) { onFail(); return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#0b0d12');
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    const camera = new THREE.PerspectiveCamera(72, el.clientWidth / el.clientHeight, 0.05, 80);

    const M = (o) => new THREE.MeshStandardMaterial(o);
    const mat = {
      marble: M({ map: marble(), roughness: 0.18, metalness: 0 }), wood: M({ map: wood(), roughness: 0.55 }),
      wall: M({ color: '#ece4d6', roughness: 0.9 }), ceil: M({ color: '#f5f0e7', roughness: 1 }),
      gold: M({ color: '#c9a45c', metalness: 1, roughness: 0.28 }), velvet: M({ color: '#1f3b38', roughness: 0.85 }),
      cream: M({ color: '#e9dcc6', roughness: 0.8 }), dark: M({ color: '#1c1a18', roughness: 0.5 }), walnut: M({ color: '#5a3a24', roughness: 0.5 }),
      glass: M({ color: '#bcd3dc', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.22 }),
      sky: new THREE.MeshBasicMaterial({ map: skyline(), toneMapped: false }), white: M({ color: '#fafaf7', roughness: 0.3 }),
      rug: M({ color: '#8c7a62', roughness: 1 }), plant: M({ color: '#2f5a34', roughness: 0.9 }), lamp: new THREE.MeshBasicMaterial({ color: '#ffe2a8' }),
    };
    const add = (w, h, d, m, x, y, z, ry = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.rotation.y = ry; o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
    const H = 3.2;
    // floors and ceiling
    add(14, 0.1, 11, mat.marble, 1, -0.05, 0.5); add(6, 0.02, 6, mat.wood, -3, 0.01, 3); add(2, 0.1, 6, mat.wood, 9, -0.05, 3);
    add(14, 0.1, 11, mat.ceil, 1, H + 0.05, 0.5).castShadow = false;
    // outer walls
    add(14, H, 0.2, mat.wall, 1, H / 2, -5); add(0.2, H, 11, mat.wall, -6, H / 2, 0.5);
    add(6, H, 0.2, mat.wall, -3, H / 2, 6);
    add(8, 0.6, 0.2, mat.wall, 4, 0.3, 6); add(8, 0.4, 0.2, mat.wall, 4, H - 0.2, 6); // living window wall frame
    add(8, H - 1, 0.02, mat.glass, 4, H / 2 + 0.1, 6);
    add(0.2, 0.4, 6, mat.wall, 8, H - 0.2, 3); add(0.04, H - 0.4, 6, mat.glass, 8, (H - 0.4) / 2, 3); // balcony glass door
    add(0.2, H, 5, mat.wall, 8, H / 2, -2.5);
    // balcony rail
    add(0.05, 1.05, 6, mat.glass, 10, 0.55, 3); add(0.08, 0.05, 6, mat.gold, 10, 1.08, 3);
    // sky backdrop
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(30, 30, 18, 48, 1, true), mat.sky); sky.material.side = THREE.BackSide; sky.position.set(2, 4, 0); scene.add(sky);
    add(80, 0.1, 80, M({ color: '#2b2f33' }), 2, -6, 0);
    // interior walls: bedroom | living (door z 1..2.2), bedroom | bath (door x -2..-1)
    add(0.15, H, 1, mat.wall, 0, H / 2, 0.5); add(0.15, H, 3.8, mat.wall, 0, H / 2, 4.1); add(0.15, H - 2.3, 1.2, mat.wall, 0, H - (H - 2.3) / 2, 1.6);
    add(4, H, 0.15, mat.wall, -4, H / 2, 0); add(1, H, 0.15, mat.wall, -0.5, H / 2, 0); add(1, H - 2.3, 0.15, mat.wall, -1.5, H - (H - 2.3) / 2, 0);
    add(0.15, H, 5, mat.wall, 0, H / 2, -2.5);
    // gold door frames and ceiling coves
    add(0.18, 2.3, 0.06, mat.gold, 0, 1.15, 0.98); add(0.18, 2.3, 0.06, mat.gold, 0, 1.15, 2.22); add(0.18, 0.06, 1.3, mat.gold, 0, 2.3, 1.6);
    add(8, 0.06, 0.06, mat.gold, 4, H - 0.4, 0); // beam between living and kitchen
    // LIVING
    add(9, 0.02, 4, mat.rug, 4, 0.02, 3.3).scale.set(0.5, 1, 1);
    add(4, 0.45, 1, mat.velvet, 4, 0.32, 5.1); add(4, 0.55, 0.25, mat.velvet, 4, 0.7, 5.55); add(0.25, 0.5, 1, mat.velvet, 1.9, 0.5, 5.1); add(0.25, 0.5, 1, mat.velvet, 6.1, 0.5, 5.1);
    add(1.6, 0.06, 0.9, mat.marble, 4, 0.45, 3.6); for (const [x, z] of [[3.3, 3.25], [4.7, 3.25], [3.3, 3.95], [4.7, 3.95]]) add(0.04, 0.42, 0.04, mat.gold, x, 0.21, z);
    for (const x of [1.6, 6.4]) { add(0.9, 0.42, 0.9, mat.cream, x, 0.3, 3.4); add(0.9, 0.5, 0.18, mat.cream, x, 0.65, 3.0); }
    add(3.2, 1.8, 0.08, mat.walnut, 4, 1.6, 0.12); add(2.2, 1.2, 0.04, mat.dark, 4, 1.7, 0.18); add(3.4, 0.04, 0.12, mat.gold, 4, 2.55, 0.14);
    add(0.04, 1.6, 0.04, mat.gold, 7.3, 0.8, 5.4); const shade = add(0.4, 0.3, 0.4, mat.lamp, 7.3, 1.7, 5.4); shade.castShadow = false;
    add(0.5, 0.6, 0.5, mat.walnut, 7.4, 0.3, 1.2); add(0.5, 1.0, 0.5, mat.plant, 7.4, 1.1, 1.2);
    // chandelier
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.03, 12, 48), mat.gold); ring.rotation.x = Math.PI / 2; ring.position.set(4, H - 0.7, 3); scene.add(ring);
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), mat.lamp); b.position.set(4 + Math.cos(a) * 0.6, H - 0.78, 3 + Math.sin(a) * 0.6); scene.add(b); }
    // KITCHEN
    add(7, 0.9, 0.65, mat.white, 4, 0.45, -4.6); add(7, 0.05, 0.7, mat.marble, 4, 0.92, -4.6); add(7, 0.8, 0.4, mat.walnut, 4, 2.2, -4.75); add(7, 0.03, 0.03, mat.gold, 4, 1.78, -4.55);
    add(3, 0.9, 1, mat.walnut, 3, 0.45, -2.2); add(3.2, 0.06, 1.2, mat.marble, 3, 0.93, -2.2);
    for (const x of [2.1, 3, 3.9]) { add(0.04, 0.75, 0.04, mat.gold, x, 0.38, -1.4); add(0.38, 0.06, 0.38, mat.dark, x, 0.78, -1.4); const p = add(0.25, 0.3, 0.25, mat.lamp, x, 2.4, -2.2); p.castShadow = false; add(0.01, 0.6, 0.01, mat.gold, x, 2.85, -2.2); }
    add(1.8, 0.05, 1.1, mat.marble, 6.6, 0.76, -2.2); add(0.12, 0.74, 0.12, mat.gold, 6.6, 0.37, -2.2);
    for (const [x, z] of [[6, -2.95], [7.2, -2.95], [6, -1.45], [7.2, -1.45]]) { add(0.45, 0.48, 0.45, mat.cream, x, 0.24, z); add(0.45, 0.5, 0.08, mat.cream, x, 0.7, z + (z < -2 ? -0.2 : 0.2)); }
    // BEDROOM
    add(2.2, 0.45, 2.3, mat.cream, -3.7, 0.3, 4.6); add(2.1, 0.12, 2.1, mat.white, -3.7, 0.58, 4.6); add(2.8, 1.5, 0.15, mat.velvet, -3.7, 1.0, 5.85); add(2.9, 0.05, 0.17, mat.gold, -3.7, 1.77, 5.85);
    for (const x of [-5.2, -2.2]) { add(0.55, 0.5, 0.45, mat.walnut, x, 0.25, 5.6); add(0.25, 0.35, 0.25, mat.lamp, x, 0.7, 5.6).castShadow = false; }
    add(0.6, 2.4, 2.4, mat.walnut, -5.65, 1.2, 1.6); add(0.62, 0.03, 2.4, mat.gold, -5.65, 2.42, 1.6);
    add(2.4, 0.02, 1.6, mat.rug, -3.7, 0.03, 2.8);
    // BATH
    add(2, 0.8, 0.55, mat.walnut, -4, 0.4, -4.65); add(2.1, 0.05, 0.6, mat.marble, -4, 0.82, -4.65); add(1.6, 1, 0.04, M({ color: '#d9e4ea', metalness: 1, roughness: 0.05 }), -4, 1.6, -4.88); add(1.7, 1.1, 0.03, mat.gold, -4, 1.6, -4.9);
    add(1.7, 0.6, 0.8, mat.white, -5.1, 0.3, -1.2); add(0.04, 2.1, 1.6, mat.glass, -1.2, 1.05, -3.9);
    add(5.8, H, 0.02, mat.marble, -3, H / 2, -4.92).material = mat.marble;
    // BALCONY
    for (const z of [2.2, 3.8]) add(0.6, 0.45, 0.6, mat.cream, 9.3, 0.25, z); add(0.5, 0.42, 0.5, mat.gold, 9.3, 0.21, 3);
    add(0.5, 0.7, 0.5, mat.dark, 9.6, 0.35, 0.6); add(0.6, 1.2, 0.6, mat.plant, 9.6, 1.1, 0.6);
    // lights
    scene.add(new THREE.HemisphereLight('#fff4e0', '#3a3026', 0.55));
    const sun = new THREE.DirectionalLight('#ffd9a8', 1.4); sun.position.set(14, 9, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -10, right: 12, top: 10, bottom: -10 }); scene.add(sun);
    for (const [x, z, i] of [[4, 3, 6], [4, -2.2, 5], [-3, 3, 4], [-3, -2.5, 3.5], [9, 3, 2]]) { const p = new THREE.PointLight('#ffd7a0', i, 9, 1.6); p.position.set(x, H - 0.5, z); scene.add(p); }
    // gold walk rings
    const rings = STOPS.map((s) => { const r = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.36, 40), new THREE.MeshBasicMaterial({ color: '#e9cf8f', transparent: true, opacity: 0.85, side: THREE.DoubleSide })); r.rotation.x = -Math.PI / 2; r.position.set(s.pos[0], 0.03, s.pos[2]); r.userData.id = s.id; scene.add(r); return r; });

    // camera state
    const cam = { x: STOPS[0].pos[0], z: STOPS[0].pos[2], yaw: STOPS[0].yaw, pitch: -0.05 };
    let tween = null; let cur = 'living';
    const go = (id) => {
      if (tween || id === cur) return;
      const path = route(cur, id).map((k) => STOPS.find((s) => s.id === k));
      const segs = []; for (let i = 1; i < path.length; i++) segs.push([path[i - 1], path[i]]);
      tween = { segs, i: 0, t: 0, yaw0: cam.yaw, target: path[path.length - 1] };
      setMoving(true); setHint(false);
    };
    api.current.go = go;
    // input
    let drag = null; const ray = new THREE.Raycaster(); const v2 = new THREE.Vector2();
    const down = (e) => { drag = { x: e.clientX, y: e.clientY, yaw: cam.yaw, pitch: cam.pitch, moved: false }; el.setPointerCapture(e.pointerId); };
    const move = (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 5) { drag.moved = true; setHint(false); } cam.yaw = drag.yaw + dx * 0.005; cam.pitch = Math.max(-0.9, Math.min(0.7, drag.pitch + dy * 0.004)); };
    const up = (e) => {
      if (drag && !drag.moved) { const r = el.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, camera); const hit = ray.intersectObjects(rings)[0]; if (hit) go(hit.object.userData.id); }
      drag = null;
    };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
    const key = (e) => { const s = STOPS.findIndex((x) => x.id === cur); if (e.key === 'ArrowRight') go(STOPS[(s + 1) % STOPS.length].id); if (e.key === 'ArrowLeft') go(STOPS[(s - 1 + STOPS.length) % STOPS.length].id); };
    document.addEventListener('keydown', key);
    const resize = () => { renderer.setSize(el.clientWidth, el.clientHeight); camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); };
    window.addEventListener('resize', resize);
    const clock = new THREE.Clock(); let raf;
    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      if (tween) {
        const [a, b] = tween.segs[tween.i]; tween.t += dt / 1.1; const k = Math.min(tween.t, 1); const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        cam.x = a.pos[0] + (b.pos[0] - a.pos[0]) * e; cam.z = a.pos[2] + (b.pos[2] - a.pos[2]) * e;
        const face = Math.atan2(-(b.pos[0] - a.pos[0]), -(b.pos[2] - a.pos[2]));
        const want = tween.i === tween.segs.length - 1 && k > 0.5 ? tween.target.yaw : face;
        let d = want - cam.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); cam.yaw += d * Math.min(1, dt * 4);
        if (k >= 1) { tween.i++; tween.t = 0; if (tween.i >= tween.segs.length) { cur = tween.target.id; setAt(cur); setMoving(false); tween = null; } }
      }
      camera.position.set(cam.x, 1.6, cam.z);
      camera.rotation.order = 'YXZ'; camera.rotation.y = cam.yaw; camera.rotation.x = cam.pitch;
      rings.forEach((r) => { r.visible = r.userData.id !== cur; r.material.opacity = 0.55 + Math.sin(clock.elapsedTime * 3) * 0.3; });
      renderer.render(scene, camera); raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf); document.removeEventListener('keydown', key); window.removeEventListener('resize', resize);
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
      pm.dispose(); renderer.dispose(); el.removeChild(renderer.domElement);
    };
  }, []);

  useEffect(() => { const k = (e) => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  const stop = STOPS.find((s) => s.id === at);
  return (
    <div className="f3d" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
      <div className="f3d-stage" ref={box} />
      <div className="f3d-top">
        <div><p className="kicker">Walk in 3D · {title}</p><h3>{stop.name}</h3><p className="f3d-text">{stop.text}</p></div>
        <div className="f3d-acts"><div className="f3d-mode" role="group" aria-label="View"><button onClick={() => onMode('photo')}>Real photos</button><button className="on">3D model</button></div><button className="close" onClick={onClose} aria-label="Close 3D view">×</button></div>
      </div>
      {hint && <p className="f3d-hint">Drag to look around. Tap a gold ring to walk.</p>}
      <div className="f3d-rooms" role="tablist" aria-label="Rooms">
        {STOPS.map((s) => <button key={s.id} role="tab" aria-selected={s.id === at} className={s.id === at ? 'on' : ''} disabled={moving} onClick={() => api.current.go?.(s.id)}>{s.name}</button>)}
      </div>
      <p className="f3d-fine">A drawn sample flat, built in code. Not this project's real layout.</p>
    </div>
  );
}

// Real furnished rooms: each photo is wrapped on a curved screen around you, so you can look left and right.
function PhotoScene({ onClose, title, onFail, onMode }) {
  const box = useRef(null);
  const api = useRef({});
  const [at, setAt] = useState('living');
  const [hint, setHint] = useState(true);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const el = box.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch (err) { onFail(); return undefined; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75)); renderer.setSize(el.clientWidth, el.clientHeight); renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#07080b');
    const camera = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 50);
    const R = 5, L = 2.2, Hh = (R * L * 9) / 16;
    const loader = new THREE.TextureLoader(); loader.setCrossOrigin('anonymous');
    const cache = {};
    const tex = (id) => cache[id] || (cache[id] = new Promise((res) => loader.load(PH(PHOTO[id]), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.anisotropy = 4; res(t); }, undefined, () => res(null))));
    const geo = new THREE.CylinderGeometry(R, R, Hh, 96, 1, true, Math.PI - L / 2, L);
    const frame = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.02, R + 0.02, Hh + 0.12, 96, 1, true, Math.PI - L / 2 - 0.012, L + 0.024), new THREE.MeshBasicMaterial({ color: '#c9a45c', side: THREE.BackSide }));
    scene.add(frame);
    const mk = () => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ side: THREE.BackSide, transparent: true, opacity: 0, color: '#ffffff', depthWrite: false })); scene.add(m); return m; };
    let cur = mk(), nxt = mk();
    const cam = { yaw: 0, pitch: 0, fov: 55 }; let fade = null; let idle = 0; let curId = 'living';
    const limits = () => { const hf = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * camera.aspect); const y = Math.max(0, (L - hf) / 2 - 0.02); const vf = THREE.MathUtils.degToRad(cam.fov); const p = Math.max(0, Math.atan(Hh / 2 / R) - vf / 2 - 0.01); return [y, p]; };
    const show = async (id, first) => {
      const t = await tex(id); setLoading(false);
      nxt.material.map = t; nxt.material.color.set(t ? '#ffffff' : '#2a2f38'); nxt.material.needsUpdate = true; nxt.material.opacity = 0; nxt.renderOrder = 2; cur.renderOrder = 1;
      fade = { t: 0, first }; curId = id;
      const i = STOPS.findIndex((s) => s.id === id); tex(STOPS[(i + 1) % STOPS.length].id);
    };
    show('living', true);
    api.current.go = (id) => { if (id === curId || fade) return; setAt(id); setHint(false); show(id); };
    let drag = null;
    const down = (e) => { drag = { x: e.clientX, y: e.clientY, yaw: cam.yaw, pitch: cam.pitch }; el.setPointerCapture(e.pointerId); idle = 0; };
    const move = (e) => { if (!drag) return; const [ly, lp] = limits(); cam.yaw = Math.max(-ly, Math.min(ly, drag.yaw + (e.clientX - drag.x) * 0.004)); cam.pitch = Math.max(-lp, Math.min(lp, drag.pitch + (e.clientY - drag.y) * 0.003)); if (Math.abs(e.clientX - drag.x) > 6) setHint(false); };
    const up = () => { drag = null; idle = 0; };
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up);
    const key = (e) => { const i = STOPS.findIndex((s) => s.id === curId); if (e.key === 'ArrowRight') api.current.go(STOPS[(i + 1) % STOPS.length].id); if (e.key === 'ArrowLeft') api.current.go(STOPS[(i - 1 + STOPS.length) % STOPS.length].id); };
    document.addEventListener('keydown', key);
    const resize = () => { renderer.setSize(el.clientWidth, el.clientHeight); camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); };
    window.addEventListener('resize', resize);
    const clock = new THREE.Clock(); let raf;
    const loop = () => {
      const dt = Math.min(clock.getDelta(), 0.05); idle += dt;
      if (fade) {
        fade.t += dt / (fade.first ? 0.6 : 0.9); const k = Math.min(fade.t, 1);
        nxt.material.opacity = k; cur.material.opacity = 1 - k; cam.fov = 55 - Math.sin(k * Math.PI) * 6;
        if (k >= 1) { const o = cur; cur = nxt; nxt = o; nxt.material.opacity = 0; fade = null; cam.fov = 55; }
      }
      const [ly] = limits();
      if (!drag && idle > 2.5 && ly > 0) cam.yaw = Math.sin(clock.elapsedTime * 0.12) * ly;
      camera.fov = cam.fov; camera.updateProjectionMatrix();
      camera.rotation.order = 'YXZ'; camera.rotation.y = cam.yaw; camera.rotation.x = cam.pitch;
      renderer.render(scene, camera); raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf); document.removeEventListener('keydown', key); window.removeEventListener('resize', resize);
      Object.values(cache).forEach((p) => p.then((t) => t && t.dispose()));
      geo.dispose(); frame.geometry.dispose(); frame.material.dispose(); cur.material.dispose(); nxt.material.dispose(); renderer.dispose(); el.removeChild(renderer.domElement);
    };
  }, []);
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  const stop = STOPS.find((s) => s.id === at);
  return (
    <div className="f3d" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
      <div className="f3d-stage" ref={box} />
      <div className="f3d-top">
        <div><p className="kicker">Walk in 3D · {title}</p><h3>{stop.name}</h3><p className="f3d-text">{stop.text}</p></div>
        <div className="f3d-acts"><div className="f3d-mode" role="group" aria-label="View"><button className="on">Real photos</button><button onClick={() => onMode('model')}>3D model</button></div><button className="close" onClick={onClose} aria-label="Close 3D view">×</button></div>
      </div>
      {loading && <p className="f3d-hint">Loading the room…</p>}
      {!loading && hint && <p className="f3d-hint">Drag to look around. Use the rooms below to walk through.</p>}
      <button className="f3d-arrow l" aria-label="Previous room" onClick={() => { const i = STOPS.findIndex((s) => s.id === at); api.current.go?.(STOPS[(i - 1 + STOPS.length) % STOPS.length].id); }}>‹</button>
      <button className="f3d-arrow r" aria-label="Next room" onClick={() => { const i = STOPS.findIndex((s) => s.id === at); api.current.go?.(STOPS[(i + 1) % STOPS.length].id); }}>›</button>
      <div className="f3d-rooms" role="tablist" aria-label="Rooms">
        {STOPS.map((s) => <button key={s.id} role="tab" aria-selected={s.id === at} className={s.id === at ? 'on' : ''} onClick={() => api.current.go?.(s.id)}>{s.name}</button>)}
      </div>
      <p className="f3d-fine">Representative photos of furnished homes, not this project.</p>
    </div>
  );
}

// Shown when the device has 3D graphics switched off, or the 3D view fails.
const PLAN = { living: [60, 0, 80, 60], balcony: [140, 0, 20, 60], kitchen: [60, 60, 80, 50], bedroom: [0, 0, 60, 60], bath: [0, 60, 60, 50] };
function PlanView({ onClose, title }) {
  const [at, setAt] = useState('living');
  useEffect(() => { const k = (e) => { if (e.key === 'Escape') onClose(); }; document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, [onClose]);
  const stop = STOPS.find((s) => s.id === at);
  return (
    <div className="f3d f3d-plan" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
      <div className="f3d-top">
        <div><p className="kicker">Floor plan · {title}</p><h3>{stop.name}</h3><p className="f3d-text">{stop.text}</p></div>
        <button className="close" onClick={onClose} aria-label="Close plan">×</button>
      </div>
      <div className="plan-wrap"><svg className="plan-svg" viewBox="-4 -14 168 132" role="group" aria-label="Flat plan. Tap a room.">
        <text x="80" y="-5" className="plan-n">City view ↑</text>
        {STOPS.map((s) => { const [x, y, w, h] = PLAN[s.id]; const on = s.id === at; return (
          <g key={s.id} className={`plan-room ${on ? 'on' : ''}`} role="button" tabIndex={0} aria-label={s.name} onClick={() => setAt(s.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setAt(s.id); }}>
            <rect x={x} y={y} width={w} height={h} rx="1.5" /><text x={x + w / 2} y={y + h / 2 + 2}>{s.name.replace(' and dining', '')}</text>
          </g>); })}
      </svg>
      <img className="plan-photo" key={at} src={PH(PHOTO[at], 1200)} alt={`Representative ${stop.name.toLowerCase()}, not this project`} /></div>
      <p className="f3d-note">Your device has 3D graphics turned off, so here is the plan with real room photos. On most phones and laptops this opens as a walk-through in 3D.</p>
      <div className="f3d-rooms" role="tablist" aria-label="Rooms">
        {STOPS.map((s) => <button key={s.id} role="tab" aria-selected={s.id === at} className={s.id === at ? 'on' : ''} onClick={() => setAt(s.id)}>{s.name}</button>)}
      </div>
      <p className="f3d-fine">A drawn sample layout. Not this project's real plan.</p>
    </div>
  );
}

function Scenes(props) {
  const [mode, setMode] = useState('photo');
  return mode === 'photo' ? <PhotoScene key="p" {...props} onMode={setMode} /> : <ModelScene key="m" {...props} onMode={setMode} />;
}
const canWebGL = () => { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch { return false; } };
class Guard extends Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}
export default function Flat3D({ onClose, title = 'Sample flat in 3D' }) {
  const [ok, setOk] = useState(canWebGL);
  const plan = <PlanView onClose={onClose} title={title} />;
  if (!ok) return plan;
  return <Guard fallback={plan}><Scenes onClose={onClose} title={title} onFail={() => setOk(false)} /></Guard>;
}

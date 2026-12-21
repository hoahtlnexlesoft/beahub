// BeaHub splash — a small 3D spa room on a glowing plinth (three.js from CDN)
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

export function start(canvas) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  { // soft studio environment for reflections (no addons needed)
    const env = new THREE.Scene(), box = new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: '#2A1630', side: THREE.BackSide }));
    env.add(box);
    for (const [c, x, y, z, w, h] of [['#FFE9D6', 0, 9, 0, 14, 1], ['#F7B6D6', -9, 3, 0, 1, 8], ['#C9B3FF', 9, 4, -3, 1, 6], ['#FFFFFF', 0, 4, 9, 8, 4]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w === 1 ? 6 : 2), new THREE.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); env.add(m);
    }
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, 0.04).texture; scene.environmentIntensity = 0.55; pm.dispose();
  }
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const target = new THREE.Vector3(0, 1.35, 0);

  // ---------- materials ----------
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0, ...o });
  const plinth = M('#E6D6E4', { roughness: 0.22, metalness: 0.05 });
  const wallLight = M('#E9DDF0', { emissive: '#E7D6F5', emissiveIntensity: 0.18, roughness: 0.12, metalness: 0.35 });
  const frame = M('#D9C7DD', { metalness: 0.6, roughness: 0.25 });
  const warm = M('#E8A07C', { emissive: '#C9714E', emissiveIntensity: 0.25, roughness: 0.7 });
  const velvet = M('#B8336C', { roughness: 0.8, sheen: 1 });
  const velvetDark = M('#9E2A5C', { roughness: 0.85 });
  const chrome = M('#E7E1EC', { metalness: 1, roughness: 0.18 });
  const brass = M('#D4AE77', { metalness: 0.9, roughness: 0.3 });
  const towel = M('#FBF6F3', { roughness: 0.95 });
  const stone = M('#3A3440', { roughness: 0.35, metalness: 0.1 });
  const leaf = M('#6E9A5E', { roughness: 0.7 });
  const terracotta = M('#C9785E', { roughness: 0.6 });
  const lilac = M('#B9A6E0', { roughness: 0.35 });
  const roseVase = M('#E7A2BE', { roughness: 0.35 });

  const room = new THREE.Group();
  scene.add(room);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = room) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };

  // ---------- plinth + glowing rim ----------
  add(new THREE.CylinderGeometry(3.1, 3.1, 0.32, 96), plinth, 0, 0.16, 0);
  add(new THREE.CylinderGeometry(3.15, 3.15, 0.06, 96), M('#F7D3E6', { emissive: '#F28DBE', emissiveIntensity: 1.6 }), 0, 0.02, 0);
  // halo under the plinth
  const halo = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const r = g.createRadialGradient(128, 128, 10, 128, 128, 128);
    r.addColorStop(0, 'rgba(255,170,215,.85)'); r.addColorStop(.45, 'rgba(214,90,170,.35)'); r.addColorStop(1, 'rgba(120,40,140,0)');
    g.fillStyle = r; g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const haloMesh = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  haloMesh.rotation.x = -Math.PI / 2; haloMesh.position.y = -0.05; room.add(haloMesh);

  // ---------- back walls: arched mirror + warm panel ----------
  const arch = (w, h) => {
    const s = new THREE.Shape(); const r = w / 2;
    s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(-r, 0);
    return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 48 });
  };
  const mirror = add(arch(1.7, 3.6), wallLight, -1.25, 0.32, -1.7); mirror.rotation.y = 0.32;
  const mf = add(arch(1.86, 3.76), frame, 0, -0.08, -0.06, mirror);
  const panel = add(new THREE.BoxGeometry(2.0, 3.1, 0.12), warm, 1.25, 0.32 + 1.55, -1.85); panel.rotation.y = -0.28;

  // ---------- floor lamp (arc + glowing shade) ----------
  const arc = new THREE.CatmullRomCurve3([new THREE.Vector3(0.2, 0.32, -1.25), new THREE.Vector3(0.25, 3.3, -1.3), new THREE.Vector3(-0.3, 4.05, -0.9), new THREE.Vector3(-0.95, 3.55, -0.55)]);
  add(new THREE.TubeGeometry(arc, 80, 0.025, 10), brass);
  add(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 32), brass, 0.2, 0.345, -1.25);
  const shade = add(new THREE.CylinderGeometry(0.2, 0.42, 0.42, 40, 1, true), M('#FFF6E6', { emissive: '#FFE3B8', emissiveIntensity: 2.4, side: THREE.DoubleSide }), -0.95, 3.35, -0.55);
  shade.castShadow = false;
  const lampLight = new THREE.PointLight('#FFD9A8', 9, 7, 1.6); lampLight.position.set(-0.95, 3.1, -0.5); lampLight.castShadow = true; lampLight.shadow.mapSize.set(1024, 1024); lampLight.shadow.radius = 6; room.add(lampLight);

  // ---------- salon chair ----------
  const rr = (w, h, d, r) => { // rounded box via extruded rounded rect
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * Math.min(r, d / 2 - 0.01), bevelEnabled: true, bevelThickness: Math.min(r, d / 2 - 0.01), bevelSize: r * 0.6, bevelSegments: 6, curveSegments: 12 });
    g.center(); return g;
  };
  const chair = new THREE.Group(); chair.position.set(-0.2, 0.32, 0.55); chair.rotation.y = 0.5; room.add(chair);
  add(new THREE.CylinderGeometry(0.55, 0.62, 0.06, 48), chrome, 0, 0.03, 0, chair);
  add(new THREE.CylinderGeometry(0.07, 0.09, 0.55, 24), chrome, 0, 0.33, 0, chair);
  const seat = add(rr(1.15, 0.28, 1.0, 0.12), velvet, 0, 0.72, 0, chair); seat.rotation.x = -Math.PI / 2; seat.rotation.z = 0;
  const back = add(rr(1.1, 1.05, 0.26, 0.12), velvet, 0, 1.28, -0.42, chair); back.rotation.x = -0.12;
  add(rr(0.6, 0.26, 0.2, 0.09), velvetDark, 0, 1.92, -0.5, chair).rotation.x = -0.12;
  for (const sx of [-0.62, 0.62]) { const a = add(rr(0.18, 0.2, 0.9, 0.08), velvetDark, sx, 0.98, 0.02, chair); a.rotation.x = -Math.PI / 2; }
  add(new THREE.CylinderGeometry(0.04, 0.04, 0.5, 12), chrome, 0, 0.42, 0.55, chair).rotation.x = Math.PI / 2.6;

  // ---------- side table with vases & flowers ----------
  const table = new THREE.Group(); table.position.set(1.35, 0.32, 0.15); room.add(table);
  add(new THREE.CylinderGeometry(0.5, 0.5, 0.05, 48), M('#F1E9F2', { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }), 0, 1.0, 0, table);
  for (const a of [0, 2.1, 4.2]) { const l = add(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 8), brass, Math.cos(a) * 0.32, 0.5, Math.sin(a) * 0.32, table); l.rotation.z = Math.cos(a) * 0.12; l.rotation.x = -Math.sin(a) * 0.12; }
  const vase = (pts, mat, x, z) => add(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 40), mat, x, 1.025, z, table);
  vase([[0, 0], [0.12, 0.02], [0.16, 0.15], [0.1, 0.32], [0.05, 0.42], [0.07, 0.48]], terracotta, -0.18, 0.05);
  vase([[0, 0], [0.09, 0.01], [0.11, 0.12], [0.06, 0.24], [0.08, 0.27]], roseVase, 0.17, -0.12);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.26, h = 0.45 + (i % 2) * 0.15, x = -0.18 + Math.cos(a) * 0.05, z = 0.05 + Math.sin(a) * 0.05;
    const st = add(new THREE.CylinderGeometry(0.006, 0.006, h, 6), leaf, x + Math.cos(a) * 0.06, 1.5 + h / 2 - 0.05, z + Math.sin(a) * 0.06, table); st.rotation.z = Math.cos(a) * 0.25; st.rotation.x = -Math.sin(a) * 0.25;
    add(new THREE.SphereGeometry(0.035, 12, 12), M(i % 2 ? '#F4B6CF' : '#FBE3EE', { emissive: '#F59CC0', emissiveIntensity: 0.15 }), x + Math.cos(a) * 0.13, 1.5 + h - 0.05, z + Math.sin(a) * 0.13, table);
  }

  // ---------- spa still life: rolled towels + hot stones ----------
  for (const [x, y, z] of [[0.95, 0.47, 1.45], [1.27, 0.47, 1.3], [1.11, 0.73, 1.38]]) {
    const t = add(new THREE.CylinderGeometry(0.15, 0.15, 0.62, 32), towel, x, y, z); t.rotation.z = Math.PI / 2; t.rotation.y = 0.5;
  }
  [[0.34, 0.09], [0.27, 0.08], [0.2, 0.07], [0.13, 0.06]].reduce((y, [r, h]) => { const s = add(new THREE.SphereGeometry(r, 32, 16), stone, -1.55, y + h, 1.1); s.scale.y = h / r; return y + h * 2 - 0.01; }, 0.32);
  add(new THREE.CylinderGeometry(0.42, 0.46, 0.04, 40), M('#D8C2B5', { roughness: 0.9 }), -1.55, 0.34, 1.1);

  // ---------- plant ----------
  const plant = new THREE.Group(); plant.position.set(-2.15, 0.32, -0.35); room.add(plant);
  add(new THREE.CylinderGeometry(0.28, 0.22, 0.55, 32), M('#EFE5EC', { roughness: 0.6 }), 0, 0.27, 0, plant);
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2, l = add(new THREE.SphereGeometry(0.2, 16, 12), leaf, Math.cos(a) * 0.18, 0.95 + (i % 3) * 0.12, Math.sin(a) * 0.18, plant);
    l.scale.set(0.35, 1.9, 0.12); l.rotation.z = Math.cos(a) * 0.5; l.rotation.x = -Math.sin(a) * 0.5;
  }
  lilac; // reserved accent

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight('#E9D8FF', '#3B1840', 1.1));
  const key = new THREE.DirectionalLight('#FFF1EA', 1.8); key.position.set(4, 7, 6); key.castShadow = true;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 8; key.shadow.bias = -0.0005; scene.add(key);
  const rim = new THREE.PointLight('#B98BFF', 18, 14, 1.5); rim.position.set(-3.5, 3, -3.5); scene.add(rim);
  const glow = new THREE.PointLight('#FF8FC4', 6, 6, 1.6); glow.position.set(0, 0.2, 2.6); scene.add(glow);

  // ---------- sizing ----------
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 42 : 30;
    camera.setViewOffset(w, h, 0, h * (w / h < 0.9 ? 0.1 : 0.15), w, h); narrow = w / h < 0.9; camera.updateProjectionMatrix();
  };
  let narrow = false;
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  // ---------- animate ----------
  const t0 = performance.now();
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  let raf;
  const frame_ = now => {
    if (!canvas.isConnected) { cancelAnimationFrame(raf); ro.disconnect(); renderer.dispose(); return; }
    const t = (now - t0) / 1000, k = reduce ? 1 : ease(t / 2.6);
    room.rotation.y = reduce ? -0.35 : -1.1 + 0.75 * k + Math.sin(t * 0.22) * 0.18 * k;
    room.position.y = reduce ? 0 : Math.sin(t * 0.9) * 0.05 - (1 - k) * 0.6;
    const dist = (narrow ? 23 : 20.5) - 2.6 * k;
    camera.position.set(0, 4.3 + (1 - k) * 1.5, dist); camera.lookAt(target);
    lampLight.intensity = 9 * (0.92 + Math.sin(t * 2.1) * 0.04) * (0.3 + 0.7 * k);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame_);
  };
  raf = requestAnimationFrame(frame_);
}

/* Optional 3D hero: a procedural glass skyline built with Three.js.
   Loads Three from vendor/three.module.min.js if present, otherwise from the jsDelivr CDN.
   If WebGL or the library is unavailable the hero simply keeps the video background. */
export async function init(canvas, colors = {}) {
  if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const probe = document.createElement('canvas'); if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) return;
  let THREE;
  for (const src of ['../../vendor/three.module.min.js', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js']) { try { THREE = await import(src); break; } catch (e) { } }
  if (!THREE) return;
  const accent = new THREE.Color(colors.accent || '#c9a46a'), cyan = new THREE.Color(colors.accent2 || '#7fd3e8');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(); scene.fog = new THREE.FogExp2(0x070b12, 0.045);
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 120);
  scene.add(new THREE.HemisphereLight(0x9fd8ff, 0x0b1020, 0.9));
  const sun = new THREE.DirectionalLight(0xffe0b0, 1.6); sun.position.set(8, 14, 6); scene.add(sun);
  const glow = new THREE.PointLight(cyan, 14, 30); glow.position.set(-4, 5, 4); scene.add(glow);
  const gold = new THREE.PointLight(accent, 10, 26); gold.position.set(5, 3, -3); scene.add(gold);

  // window texture (lit / unlit grid)
  function windowTex(cols, rows, seed) {
    const c = document.createElement('canvas'); c.width = cols * 8; c.height = rows * 8; const g = c.getContext('2d'); g.fillStyle = '#0a1426'; g.fillRect(0, 0, c.width, c.height);
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const lit = rnd(); g.fillStyle = lit > .62 ? (lit > .9 ? '#bfe9ff' : '#ffd79a') : '#13213a'; g.fillRect(x * 8 + 1, y * 8 + 1, 5, 6); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  const mats = [0, 1, 2].map(i => { const t = windowTex(8, 24 + i * 8, 7 + i * 13); return new THREE.MeshStandardMaterial({ color: 0x1b2a46, metalness: 0.65, roughness: 0.28, map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9 }); });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e5, metalness: 0.9, roughness: 0.2 });
  const group = new THREE.Group(); scene.add(group);
  let seed = 42; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function tower(x, z, w, h, d, m) { const g = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats[m]); g.position.set(x, h / 2, z); group.add(g); const r = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.06, d * 1.04), roofMat); r.position.set(x, h + 0.03, z); group.add(r); return g; }
  // hero tower with setbacks + spire
  tower(0, 0, 1.7, 5.6, 1.7, 2); tower(0, 0, 1.3, 7.4, 1.3, 2); tower(0, 0, .9, 8.6, .9, 1);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(.08, 1.8, 8), roofMat); spire.position.set(0, 9.5, 0); group.add(spire);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 12), new THREE.MeshBasicMaterial({ color: accent })); beacon.position.set(0, 10.45, 0); group.add(beacon);
  // surrounding district on a ring grid
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + rnd() * .3, r = 3.2 + rnd() * 4.2, h = 1 + rnd() * 3.6 * (1 - r / 12); tower(Math.cos(a) * r, Math.sin(a) * r, .7 + rnd() * .7, h, .7 + rnd() * .7, Math.floor(rnd() * 3)); }
  // ground disc + grid + orbit ring
  const ground = new THREE.Mesh(new THREE.CircleGeometry(16, 64), new THREE.MeshStandardMaterial({ color: 0x0a1424, metalness: .6, roughness: .5 })); ground.rotation.x = -Math.PI / 2; group.add(ground);
  const grid = new THREE.GridHelper(32, 40, cyan, 0x16304a); grid.material.transparent = true; grid.material.opacity = .28; grid.position.y = .01; group.add(grid);
  const ring = new THREE.Mesh(new THREE.RingGeometry(7.6, 7.66, 128), new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: .8, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = .03; group.add(ring);
  // floating particles
  const pn = 260, pa = new Float32Array(pn * 3); for (let i = 0; i < pn; i++) { pa[i * 3] = (rnd() - .5) * 26; pa[i * 3 + 1] = rnd() * 12; pa[i * 3 + 2] = (rnd() - .5) * 26; }
  const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pa, 3)); const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: cyan, size: .06, transparent: true, opacity: .7, depthWrite: false })); scene.add(pts);

  let mx = 0, my = 0, visible = true, w = 0, h = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true });
  function resize() { const r = canvas.getBoundingClientRect(); w = Math.max(1, r.width); h = Math.max(1, r.height); renderer.setSize(w, h, false); camera.aspect = w / h; const mobile = w < 760; group.position.set(mobile ? 0 : 3.4, mobile ? -.4 : -1.6, 0); group.scale.setScalar(mobile ? .62 : 1); camera.position.set(9, mobile ? 11 : 7.5, 14); camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  new IntersectionObserver(es => visible = es[0].isIntersecting).observe(canvas);
  const clock = new THREE.Clock();
  (function loop() {
    requestAnimationFrame(loop); if (!visible || document.hidden) return;
    const t = clock.getElapsedTime(), sc = Math.min(scrollY / innerHeight, 1.4);
    group.rotation.y = t * .09 + sc * 1.4 + mx * .35; camera.position.y += ((7.5 + my * -2.2) - camera.position.y) * .04; camera.lookAt(group.position.x * .6, 3.4, 0);
    pts.rotation.y = -t * .02; ring.rotation.z = t * .15; beacon.material.color.setScalar(.6 + Math.sin(t * 3) * .4).lerp(accent, .5);
    glow.intensity = 12 + Math.sin(t * .8) * 3; renderer.render(scene, camera);
  })();
  canvas.classList.add('on');
}

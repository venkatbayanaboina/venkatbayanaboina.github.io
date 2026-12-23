import { builders, filmCamera } from './sets';
import { THREE, box, ball, mat, ease, type Set3D } from './kit';
import { looks, order } from '../data/looks';

const calm = document.documentElement.classList.contains('calm');
const GAP = 30; // distance between sets along the rails

function makeRenderer(canvas: HTMLCanvasElement, small: boolean, keep = false) {
  const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: keep });
  r.toneMapping = THREE.NeutralToneMapping;
  r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;
  r.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
  return r;
}

function lights(scene: THREE.Scene, small: boolean) {
  const hemi = new THREE.HemisphereLight('#ffffff', '#ffd9c9', 1.5);
  const key = new THREE.DirectionalLight('#ffffff', 2.6);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 50 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.04;
  scene.add(hemi, key, key.target);
  const a = new THREE.Color(), b = new THREE.Color();
  return (i: number, j: number, f: number, x: number) => {
    const p = looks[order[i]], q = looks[order[j]];
    key.color.set(p.sun).lerp(a.set(q.sun), f).lerp(b.set('#ffffff'), 0.45);
    key.intensity = p.key + (q.key - p.key) * f;
    hemi.color.set(p.sky[1]).lerp(a.set(q.sky[1]), f).lerp(b.set('#ffffff'), 0.55);
    hemi.groundColor.set(p.sky[0]).lerp(a.set(q.sky[0]), f).lerp(b.set('#ffffff'), 0.35);
    hemi.intensity = 0.9 + key.intensity * 0.6;
    const sx = p.sunAt[0] + (q.sunAt[0] - p.sunAt[0]) * f;
    key.position.set(x + (sx - 50) * 0.2, 14, 11);
    key.target.position.set(x, 1, 0);
  };
}

const small = () => innerWidth < 820;

/** Home page: every set on one pair of rails, one continuous move driven by scroll. */
export function runFilm(canvas: HTMLCanvasElement) {
  const isSmall = small();
  const renderer = makeRenderer(canvas, isSmall);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.5, 160);
  const grade = lights(scene, isSmall);
  const sets: Set3D[] = order.map((id, i) => {
    const s = builders[id]();
    s.group.position.x = i * GAP;
    scene.add(s.group);
    return s;
  });

  // Rails and sleepers
  const length = GAP * (order.length - 1) + 60;
  const mid = (GAP * (order.length - 1)) / 2;
  for (const z of [7.1, 8.4]) scene.add(box(length, 0.12, 0.12, '#f4f6ff', mid, -0.2, z, 0.03));
  const n = Math.floor(length / 1.3);
  const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(0.3, 0.12, 2), mat('#c98a5a'), n);
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) ties.setMatrixAt(i, m4.makeTranslation(mid - length / 2 + i * 1.3, -0.32, 7.75));
  ties.receiveShadow = true;
  scene.add(ties);

  // Clouds
  const puff = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, transparent: true, opacity: 0.92 });
  const clouds = Array.from({ length: isSmall ? 10 : 18 }, (_, i) => {
    const c = new THREE.Group();
    [[0, 0, 1.3], [1.4, -0.2, 0.95], [-1.4, -0.25, 0.85], [0.6, 0.6, 0.9]].forEach(([x, y, r]) => {
      const b = ball(r, puff, x, y, 0);
      b.castShadow = b.receiveShadow = false;
      c.add(b);
    });
    c.position.set(-14 + (i * (length - 20)) / 17, [-5.5, 9.5, -7][i % 3] + ((i * 13) % 5) * 0.4, -13 - ((i * 7) % 5) * 2);
    c.scale.setScalar(0.8 + ((i * 11) % 5) * 0.18);
    scene.add(c);
    return c;
  });

  const rig = filmCamera();
  rig.group.scale.setScalar(0.9);
  scene.add(rig.group);

  const sky = document.querySelector<HTMLElement>('.sky')!;
  const sun = document.querySelector<HTMLElement>('.sun')!;
  const words = [...document.querySelectorAll<HTMLElement>('.word')];
  const shots = [...document.querySelectorAll<HTMLElement>('.shot')];
  const stops = [...document.querySelectorAll<HTMLElement>('.reel a')];
  const head = document.querySelector<HTMLElement>('.reel-head');
  const pins = [...document.querySelectorAll<HTMLElement>('.pin')].map((el) => ({ el, i: Number(el.dataset.shot), at: el.dataset.at! }));
  const notes = shots.map((s) => s.querySelector<HTMLElement>('.note')!);
  const last = order.length - 1;

  let w = 0, h = 0;
  const size = () => {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
  };
  size();
  addEventListener('resize', () => (size(), draw()));

  // Shots are taller than the screen, so the camera parks on a set, then travels to the next.
  const target = () => {
    const y = scrollY + innerHeight / 2;
    let p = 0;
    shots.forEach((s, i) => {
      const c = s.offsetTop + s.offsetHeight / 2;
      const next = shots[i + 1];
      if (y >= c) p = next ? i + Math.min(1, (y - c) / (next.offsetTop + next.offsetHeight / 2 - c)) : i;
    });
    return Math.min(last, Math.max(0, p));
  };
  let raw = target();
  let vx = 0, mx = 0, my = 0, lastX = 0;
  addEventListener('pointermove', (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = e.clientY / innerHeight - 0.5;
  });
  const v = new THREE.Vector3();
  const c1 = new THREE.Color(), c2 = new THREE.Color();
  const mix = (a: string, b: string, f: number) => `#${c1.set(a).lerp(c2.set(b), f).getHexString()}`;
  let t0 = performance.now(), T = 1.2;

  function draw() {
    const i = Math.min(last - 1, Math.floor(raw));
    const f = ease((raw - i - 0.22) / 0.56);
    const p = i + f;
    const j = i + 1;
    const x = p * GAP;
    const tall = w / h < 0.9;

    // Camera: pulls back and lifts mid-travel, settles low and close on each set.
    const lift = Math.sin(f * Math.PI);
    const dist = (tall ? Math.min(52, 21 / (w / h)) : 25.5) + lift * 9;
    const drift = (raw - i - f) * 1; // small push while parked
    const sx = vx * 2.4;
    cam.position.set(x + sx + drift * 5, 5.6 + lift * 3 - my * 1.2, dist);
    cam.lookAt(x + sx * 0.2, 2.35 + lift * 0.6, 0);
    if (tall) cam.setViewOffset(w, h, 0, h * 0.13, w, h);
    else {
      const side = (k: number) => (k % 2 || k === 0 || k === last ? -0.13 : 0.13);
      cam.setViewOffset(w, h, w * (side(i) + (side(j) - side(i)) * f), 0, w, h);
    }

    grade(i, j, f, x);
    const A = looks[order[i]], B = looks[order[j]];
    sky.style.background = `linear-gradient(${mix(A.sky[0], B.sky[0], f)}, ${mix(A.sky[1], B.sky[1], f)})`;
    sun.style.background = mix(A.sun, B.sun, f);
    sun.style.transform = `translate(${((A.sunAt[0] + (B.sunAt[0] - A.sunAt[0]) * f) / 100) * w}px, ${((A.sunAt[1] + (B.sunAt[1] - A.sunAt[1]) * f) / 100) * h}px) translate(-50%, -50%)`;

    // Toy camera rides just ahead of the frame and parks beside each set.
    const park = (k: number) => (k === 0 ? 0 : k === last ? last * GAP - 6.6 : k * GAP + (k % 2 ? -6.4 : 6.4));
    const rx = park(i) + (park(j) - park(i)) * ease((raw - i - 0.12) / 0.6);
    const dx = rx - lastX;
    lastX = rx;
    rig.group.position.x = rx;
    rig.group.visible = !tall || p < 0.6;
    rig.wheels.forEach((q) => (q.rotation.y -= dx / 0.2));
    rig.reels.forEach((q) => (q.rotation.z = -T * 0.9 - rx * 0.3));
    const face = (k: number) => (k === 0 ? 0.35 : k === last ? 0.75 : k % 2 ? 0.75 : 2.4);
    rig.head.rotation.y = face(i) + (face(j) - face(i)) * f + Math.sin(T * 0.5) * 0.06;
    rig.group.position.y = -0.14;
    rig.group.position.z = 7.75;

    sets.forEach((s, k) => {
      s.group.visible = Math.abs(k - p) < 1.3;
      if (Math.abs(k - p) < 0.75) s.tick(T);
      s.group.position.y = calm ? 0 : Math.sin(T * 0.6 + k) * 0.06;
    });
    clouds.forEach((c, k) => (c.position.y += Math.sin(T * 0.3 + k) * 0.0012));

    words.forEach((el, k) => {
      const d = k - p;
      el.style.opacity = String(Math.max(0, 1 - Math.abs(d) * 2.4));
      el.style.transform = `translate3d(${d * 42}vw,0,0)`;
      el.style.visibility = Math.abs(d) < 0.45 ? 'visible' : 'hidden';
    });
    notes.forEach((el, k) => (el.style.opacity = String(Math.min(1, Math.max(0, (0.46 - Math.abs(raw - k)) * 7)))));
    pins.forEach(({ el, i: k, at }) => {
      const on = Math.abs(raw - k) < 0.24;
      el.classList.toggle('on', on);
      if (Math.abs(raw - k) > 0.6) return;
      v.copy(sets[k].anchors[at]).add(sets[k].group.position).project(cam);
      el.style.transform = `translate(${((v.x + 1) / 2) * w}px, ${((1 - v.y) / 2) * h}px)`;
    });
    const near = Math.round(raw);
    document.body.style.setProperty('--ink', looks[order[near]].ink);
    stops.forEach((s, k) => (k === near ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current')));
    if (head) head.style.left = `${(raw / last) * 100}%`;
    renderer.render(scene, cam);
  }

  let slow = 0, frames = 0;
  function loop(now: number) {
    const dt = Math.min(0.05, (now - t0) / 1000);
    // If the device struggles, trade sharpness for smoothness once.
    if (++frames > 20 && frames < 90 && now - t0 > 34) slow++;
    if (frames === 90 && slow > 35) (renderer.setPixelRatio(1), size());
    t0 = now;
    T += dt;
    raw += (target() - raw) * Math.min(1, dt * 7);
    vx += (mx - vx) * Math.min(1, dt * 3);
    draw();
  }
  if (calm) {
    // Reduced motion: straight cuts between shots, nothing moves by itself.
    T = 2.6;
    let shown = -1;
    const cut = () => {
      const k = Math.round(target());
      if (k !== shown) ((shown = raw = k), draw());
    };
    cut();
    addEventListener('scroll', cut, { passive: true });
  } else renderer.setAnimationLoop(loop);
  document.fonts?.ready.then(() => calm && draw());
  canvas.classList.add('ready');
}

/** Project page: a single set you can turn by dragging. */
export function runSolo(canvas: HTMLCanvasElement, id: string) {
  const isSmall = small();
  const renderer = makeRenderer(canvas, isSmall);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(30, 1, 0.5, 90);
  const k = order.indexOf(id);
  lights(scene, isSmall)(k, k, 0, 0);
  const set = builders[id]();
  scene.add(set.group);
  let T = 2.6, spin = -0.18, want = -0.18, drag = false, px = 0, seen = true;
  const draw = () => {
    set.group.rotation.y = spin;
    set.tick(T);
    renderer.render(scene, cam);
  };
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.position.set(0, 6.4, Math.max(25, 21 / Math.min(1, cam.aspect)));
    cam.lookAt(0, 2.3, 0);
    if (w > 820 && w > innerWidth * 0.9) cam.setViewOffset(w, h, -w * 0.12, 0, w, h);
    else if (h > w) cam.setViewOffset(w, h, 0, h * 0.1, w, h);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    draw();
  };
  size();
  addEventListener('resize', size);
  canvas.addEventListener('pointerdown', (e) => ((drag = true), (px = e.clientX), canvas.setPointerCapture(e.pointerId)));
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    want = Math.max(-1.1, Math.min(1.1, want + (e.clientX - px) * 0.007));
    px = e.clientX;
    if (calm) ((spin = want), draw());
  });
  for (const ev of ['pointerup', 'pointercancel']) canvas.addEventListener(ev, () => (drag = false));
  new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(canvas);
  if (!calm) {
    let t0 = performance.now();
    renderer.setAnimationLoop((now) => {
      const dt = Math.min(0.05, (now - t0) / 1000);
      t0 = now;
      if (!seen) return;
      T += dt;
      spin += (want - spin) * Math.min(1, dt * 8);
      draw();
    });
  }
  canvas.classList.add('ready');
}

/** Projects page: photograph each set once, then release the GPU. */
export function shootStills(imgs: HTMLImageElement[]) {
  const canvas = document.createElement('canvas');
  const renderer = makeRenderer(canvas, true, true);
  renderer.setPixelRatio(1);
  renderer.setSize(1000, 680, false);
  const cam = new THREE.PerspectiveCamera(30, 1000 / 680, 0.5, 90);
  cam.position.set(0, 6.6, 25);
  cam.lookAt(0, 2.4, 0);
  for (const img of imgs) {
    const id = img.dataset.set!;
    const scene = new THREE.Scene();
    const k = order.indexOf(id);
    lights(scene, true)(k, k, 0, 0);
    const set = builders[id]();
    set.group.rotation.y = -0.2;
    set.tick(id === 'autoauth' ? 2.2 : 3);
    scene.add(set.group);
    renderer.render(scene, cam);
    img.src = canvas.toDataURL('image/webp', 0.9);
    img.classList.add('ready');
  }
  renderer.dispose();
  renderer.forceContextLoss();
}

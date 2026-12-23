import { THREE, ball, box, cyl, ease, glass, glow, mat, plinth, ring, type Set3D } from './kit';

/* The toy film camera that rides the rails from set to set. */
export function filmCamera() {
  const g = new THREE.Group();
  const body = '#23306b';
  const head = new THREE.Group();
  head.add(box(1.9, 1.25, 1, body, 0, 0, 0, 0.18), box(1.92, 0.22, 1.02, '#ff5c4d', 0, -0.2, 0, 0.05));
  const lens = cyl(0.4, 0.46, 0.75, '#141b45', 1.25, 0.05, 0);
  lens.rotation.z = Math.PI / 2;
  const hood = box(0.35, 0.95, 1.1, '#141b45', 1.75, 0.05, 0, 0.06);
  const eye = cyl(0.3, 0.3, 0.06, glow('#8fe3ff', 0.7), 1.94, 0.05, 0);
  eye.rotation.z = Math.PI / 2;
  head.add(lens, hood, eye);
  const reels = [-0.55, 0.62].map((x, i) => {
    const r = new THREE.Group();
    const size = i ? 0.62 : 0.74;
    const disc = cyl(size, size, 0.26, '#ffc83d');
    disc.rotation.x = Math.PI / 2;
    r.add(disc);
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      const hole = cyl(size * 0.2, size * 0.2, 0.3, body, Math.cos(a) * size * 0.58, Math.sin(a) * size * 0.58, 0);
      hole.rotation.x = Math.PI / 2;
      r.add(hole);
    }
    r.position.set(x, 0.62 + size, 0);
    head.add(r);
    return r;
  });
  head.position.y = 2.75;
  g.add(head, cyl(0.16, 0.16, 0.7, '#8d97c9', 0, 1.9, 0));
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2 + 0.5;
    const leg = cyl(0.07, 0.07, 1.5, '#8d97c9', Math.cos(a) * 0.4, 1.05, Math.sin(a) * 0.4);
    leg.rotation.set(Math.sin(a) * -0.5, 0, Math.cos(a) * 0.5);
    leg.rotation.order = 'ZXY';
    g.add(leg);
  }
  g.add(box(2.3, 0.22, 1.7, '#ff5c4d', 0, 0.36, 0, 0.08));
  const wheels = [-0.8, 0.8].flatMap((x) =>
    [-0.65, 0.65].map((z) => {
      const w = cyl(0.2, 0.2, 0.16, '#141b45', x, 0.16, z);
      w.rotation.x = Math.PI / 2;
      g.add(w);
      return w;
    }),
  );
  return { group: g, head, reels, wheels };
}

/* Opening: clapperboard, chair, light. */
function opening(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#ffe1d6', '#f58f86', 6.4));
  const clap = new THREE.Group();
  clap.add(box(3, 2, 0.16, '#23306b', 0, 1, 0, 0.08));
  [1.35, 0.95, 0.55].forEach((y, i) => clap.add(box(2.5 - i * 0.5, 0.09, 0.04, '#aebcff', -i * 0.25, y, 0.1, 0.02)));
  const stripes = (y: number) => {
    const arm = new THREE.Group();
    for (let i = 0; i < 6; i++) arm.add(box(0.5, 0.36, 0.2, i % 2 ? '#ffffff' : '#ff5c4d', 0.25 + i * 0.5, y, 0, 0.03));
    return arm;
  };
  const fixed = stripes(2.18);
  fixed.position.x = -1.5;
  const arm = stripes(0.18);
  arm.position.set(-1.5, 2.38, 0);
  clap.add(fixed, arm);
  clap.position.set(3.2, 0.02, 1.2);
  clap.rotation.set(-0.12, -0.42, 0);
  g.add(clap);

  const chair = new THREE.Group();
  const wood = '#d98a4b';
  for (const x of [-0.75, 0.75]) {
    for (const s of [-1, 1]) {
      const leg = box(0.12, 1.75, 0.12, wood, x, 0.8, 0);
      leg.rotation.x = s * 0.62;
      chair.add(leg);
    }
    chair.add(box(0.12, 1.7, 0.12, wood, x, 2.1, -0.55), box(0.16, 0.12, 1.2, wood, x, 2.05, 0));
  }
  chair.add(box(1.5, 0.12, 1.05, '#3d5bff', 0, 1.42, 0), box(1.5, 0.75, 0.08, '#3d5bff', 0, 2.62, -0.55));
  chair.position.set(-3.4, 0, -1.6);
  chair.rotation.y = 0.55;
  g.add(chair);

  const lamp = new THREE.Group();
  lamp.add(cyl(0.07, 0.07, 4.4, '#8d97c9', 0, 2.2, 0), cyl(0.7, 0.8, 0.12, '#8d97c9', 0, 0.06, 0));
  const can = cyl(0.62, 0.42, 1, '#23306b', 0, 4.4, 0);
  const face = cyl(0.55, 0.55, 0.05, glow('#fff0b8', 1.1), 0, 4.4, 0);
  const canG = new THREE.Group();
  can.position.set(0, 0, 0);
  face.position.set(0, 0.51, 0);
  canG.add(can, face);
  canG.position.y = 4.4;
  canG.rotation.set(1.1, 0, -0.9);
  lamp.add(canG);
  lamp.position.set(-0.4, 0, -3.8);
  g.add(lamp);
  return {
    group: g,
    anchors: {},
    tick(t) {
      const c = t % 5;
      arm.rotation.z = c < 0.9 ? 0.6 * ease(c / 0.9) : 0.6 * (1 - ease((c - 0.9) / 0.13));
    },
  };
}

/* OpsPilot: 11 servers = 11 fault scenarios. Five orange ones are the hard cases. */
function opspilot(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#d9fff3', '#26a69a'));
  const towers = Array.from({ length: 11 }, (_, i) => {
    const hard = i > 5;
    const a = Math.PI * (1.02 - (i / 10) * 1.04);
    const h = 2.5 + ((i * 7) % 5) * 0.24;
    const tw = new THREE.Group();
    tw.add(box(1.05, h, 0.95, hard ? '#ff8b3d' : '#0f8f8c', 0, h / 2, 0, 0.14));
    for (let k = 0; k < 4; k++) tw.add(box(0.72, 0.09, 0.05, hard ? '#ffd2ac' : '#8fe8dc', 0, 0.5 + k * 0.36, 0.48, 0.02));
    const lamp = ball(0.15, new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#30e39a', emissiveIntensity: 1 }), 0, h - 0.34, 0.45);
    tw.add(lamp);
    tw.position.set(Math.cos(a) * 4.7, 0, -Math.sin(a) * 3.7 + 0.7);
    tw.rotation.y = -(a - Math.PI / 2) * -0.62;
    g.add(tw);
    return { tw, lamp: lamp.material as THREE.MeshStandardMaterial, h, hard };
  });
  const bot = new THREE.Group();
  const visor = ball(0.55, mat('#17324d', 0.3), 0, 0.06, 0.38);
  visor.scale.set(1, 0.66, 0.8);
  bot.add(ball(0.72, '#ffffff'), visor);
  const eyes = [-0.22, 0.22].map((x) => {
    const e = ball(0.11, glow('#7dfff0', 1.2), x, 0.08, 0.77);
    bot.add(e);
    return e;
  });
  bot.add(cyl(0.03, 0.03, 0.4, '#17324d', 0, 0.85, 0), ball(0.1, '#ff5c4d', 0, 1.08, 0));
  const halo = ring(0.98, 0.07, '#26a69a');
  halo.rotation.x = Math.PI / 2;
  bot.add(halo);
  g.add(bot);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.5, 32, 1, true), glass('#7dfff0', 0.35));
  (beam.material as THREE.Material).side = THREE.DoubleSide;
  g.add(beam);
  const order = [1, 7, 4, 9, 2, 6, 5, 10, 0, 8, 3];
  const red = new THREE.Color('#ff2e4d'), green = new THREE.Color('#30e39a'), amber = new THREE.Color('#ffd23d');
  const at = (i: number) => {
    const w = towers[order[((i % 11) + 11) % 11]];
    return new THREE.Vector3(w.tw.position.x * 0.86, w.h + 1.35, w.tw.position.z + 1.1);
  };
  return {
    group: g,
    anchors: { known: new THREE.Vector3(-3.9, 3.7, -0.9), hard: new THREE.Vector3(4.3, 3.9, -0.9) },
    tick(t) {
      const step = 3.2, n = Math.floor(t / step), f = (t % step) / step;
      const now = order[n % 11];
      towers.forEach((w, i) => {
        w.lamp.emissive.copy(i !== now ? green : f < 0.62 ? red : w.hard ? amber : green);
        w.lamp.emissiveIntensity = i === now && f < 0.62 ? 1.2 + Math.sin(t * 14) : 1;
      });
      bot.position.lerpVectors(at(n - 1), at(n), ease(f / 0.4));
      bot.position.y += Math.sin(t * 2.2) * 0.1;
      bot.rotation.y = Math.sin(t * 0.8) * 0.25;
      beam.position.copy(bot.position).add(new THREE.Vector3(0, -1.2, 0));
      beam.visible = f > 0.4 && f < 0.64;
      eyes.forEach((e) => (e.scale.y = t % 4 < 0.12 ? 0.15 : 1));
    },
  };
}

/* JAVIN Share: one laptop, one phone, three ways across. */
function javin(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#e8f6ff', '#2f7df0'));
  const lap = new THREE.Group();
  lap.add(box(3, 0.18, 2.1, '#c9d6ea', 0, 0.12, 0, 0.09), box(2.6, 0.04, 1.1, '#8ea3c4', 0, 0.22, -0.25, 0.02));
  const lid = new THREE.Group();
  lid.add(box(3, 2, 0.14, '#c9d6ea', 0, 1, 0, 0.09), box(2.74, 1.74, 0.04, glow('#1f5ae0', 0.35), 0, 1, 0.08, 0.05));
  const bar = box(2, 0.2, 0.04, glow('#7dfff0', 0.8), 0, 0.72, 0.12, 0.05);
  lid.add(box(2, 0.2, 0.03, '#123a9c', 0, 0.72, 0.1, 0.05), bar, box(0.9, 0.55, 0.04, '#ffc83d', 0, 1.3, 0.11, 0.06));
  lid.position.set(0, 0.2, -1);
  lid.rotation.x = -0.22;
  lap.add(lid);
  lap.position.set(-3.5, 0, 0.7);
  lap.rotation.y = 0.45;
  g.add(lap);
  const ph = new THREE.Group();
  ph.add(box(1.5, 2.9, 0.2, '#ff5c7a', 0, 1.5, 0, 0.2), box(1.3, 2.6, 0.05, glow('#1f5ae0', 0.35), 0, 1.5, 0.1, 0.12), box(1.6, 0.2, 1, '#2f7df0', 0, 0.1, 0));
  const files = [0, 1, 2].map((i) => {
    const f = box(1, 0.5, 0.05, ['#ffc83d', '#7dfff0', '#ff9db0'][i], 0, 0.75 + i * 0.68, 0.15, 0.08);
    ph.add(f);
    return f;
  });
  ph.position.set(3.7, 0, 0.7);
  ph.rotation.y = -0.45;
  g.add(ph);
  const lanes = [
    { c: '#ffb21a', mid: new THREE.Vector3(0, 1.5, 2.3) },
    { c: '#12c2a9', mid: new THREE.Vector3(0, 4.9, -0.6) },
    { c: '#ff5c7a', mid: new THREE.Vector3(0, 2.6, -2.7) },
  ].map(({ c, mid }) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.9, 1.7, 0.4),
      new THREE.Vector3(-1.5, (mid.y + 1.9) / 2 + 0.35, mid.z * 0.72),
      mid,
      new THREE.Vector3(1.6, (mid.y + 1.9) / 2 + 0.35, mid.z * 0.72),
      new THREE.Vector3(3.3, 1.9, 0.5),
    ]);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 70, 0.07, 10), mat(c));
    tube.castShadow = true;
    g.add(tube);
    const packs = Array.from({ length: 6 }, () => {
      const p = box(0.36, 0.36, 0.36, c, 0, 0, 0, 0.08);
      g.add(p);
      return p;
    });
    return { curve, packs };
  });
  for (let i = 0; i < 3; i++) g.add(cyl(0.72, 0.72, 0.3, i % 2 ? '#ffd98a' : '#ffb21a', 0, 0.3 + i * 0.38, 2.3));
  g.add(box(1.2, 1.2, 1.2, glass('#ff5c7a', 0.35), 0, 2.6, -2.7, 0.14), cyl(0.09, 0.09, 2, '#ff9db0', 0, 1, -2.7));
  return {
    group: g,
    anchors: {
      disk: new THREE.Vector3(-1.5, 1.75, 1.7),
      stream: new THREE.Vector3(0, 5.2, -0.6),
      buffered: new THREE.Vector3(2.1, 3, -2),
    },
    tick(t) {
      lanes.forEach((l, i) =>
        l.packs.forEach((p, k) => {
          const u = (t * (0.1 + (i === 1 ? 0.07 : 0)) + k / 6) % 1;
          l.curve.getPointAt(u, p.position);
          p.rotation.set(t + k, t * 0.7, 0);
          p.scale.setScalar(ease(Math.min(u, 1 - u) * 10));
        }),
      );
      const u = (t * 0.14) % 1;
      bar.scale.x = Math.max(0.02, u);
      bar.position.x = -1 + u;
      files.forEach((f, i) => f.scale.setScalar(0.001 + ease((u - i * 0.28) * 5)));
    },
  };
}

/* Vanik: a vegetable stall that listens. */
function vanik(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#fff0c2', '#e4572e'));
  g.add(box(6.4, 1.5, 1.7, '#2f8f5b', 0, 0.75, 0, 0.1), box(6.7, 0.2, 2, '#c97a3a', 0, 1.58, 0));
  for (const x of [-3.1, 3.1]) g.add(cyl(0.1, 0.1, 5, '#c97a3a', x, 2.5, -0.9), cyl(0.08, 0.08, 4.2, '#c97a3a', x, 2.1, 1));
  const awn = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const c = i % 2 ? '#ffffff' : '#e4353f';
    awn.add(box(0.78, 0.14, 2.9, c, -3.12 + i * 0.78, 0, 0, 0.04));
    const lip = cyl(0.39, 0.39, 0.12, c, -3.12 + i * 0.78, -0.08, 1.45);
    lip.rotation.x = Math.PI / 2;
    awn.add(lip);
  }
  awn.position.set(0, 4.75, 0.2);
  awn.rotation.x = 0.24;
  g.add(awn);
  const crate = (x: number, fill: (i: number) => THREE.Object3D) => {
    const c = new THREE.Group();
    c.add(box(1.5, 0.12, 1.2, '#d99a55', 0, 0, 0));
    for (const z of [-0.58, 0.58]) c.add(box(1.5, 0.4, 0.08, '#d99a55', 0, 0.2, z));
    for (const s of [-0.72, 0.72]) c.add(box(0.08, 0.4, 1.2, '#d99a55', s, 0.2, 0));
    for (let i = 0; i < 14; i++) {
      const o = fill(i);
      const top = i > 9;
      const k = top ? i - 10 : i;
      o.position.set((top ? -0.22 : -0.52) + (k % (top ? 2 : 4)) * (top ? 0.44 : 0.35), top ? 0.58 : 0.32, (top ? -0.18 : -0.34) + Math.floor(k / (top ? 2 : 4)) * 0.34);
      c.add(o);
    }
    c.position.set(x, 1.75, 0.2);
    c.rotation.x = 0.16;
    g.add(c);
  };
  crate(-2.2, () => ball(0.23, '#f0312f'));
  crate(-0.5, () => {
    const o = ball(0.22, '#b0397d');
    o.scale.y = 0.86;
    return o;
  });
  crate(1.2, (i) => {
    const o = cyl(0.1, 0.02, 0.62, '#3fae3a');
    o.rotation.set(1.3, i * 0.9, 0.5);
    return o;
  });
  const phone = new THREE.Group();
  phone.add(box(0.62, 1.15, 0.1, '#23306b', 0, 0.6, 0, 0.1), box(0.52, 0.98, 0.03, glow('#ffc83d', 0.7), 0, 0.6, 0.06, 0.06));
  phone.position.set(2.65, 1.68, 0.4);
  phone.rotation.set(-0.15, -0.25, 0);
  g.add(phone);
  const waves = Array.from({ length: 4 }, () => {
    const w = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.035, 10, 48), new THREE.MeshBasicMaterial({ color: '#e4353f', transparent: true }));
    w.position.set(2.65, 2.3, 0.62);
    g.add(w);
    return w;
  });
  const bill = new THREE.Group();
  bill.add(box(1.15, 2.3, 0.04, '#ffffff', 0, -1.15, 0, 0.02));
  for (let i = 0; i < 4; i++) bill.add(box(i === 3 ? 0.8 : 0.5, 0.09, 0.02, i === 3 ? '#e4353f' : '#8d97c9', i === 3 ? 0 : -0.2, -0.4 - i * 0.46, 0.04, 0.01), ...(i < 3 ? [box(0.22, 0.09, 0.02, '#23306b', 0.36, -0.4 - i * 0.46, 0.04, 0.01)] : []));
  bill.position.set(1.7, 1.5, 1.08);
  g.add(bill);
  const sack = ball(0.95, '#e9c98f', -4.3, 0.75, 1.5);
  sack.scale.set(1, 0.95, 0.9);
  g.add(sack, cyl(0.5, 0.62, 0.35, '#e9c98f', -4.3, 1.6, 1.5), ball(0.48, '#fff8e6', -4.3, 1.68, 1.5));
  return {
    group: g,
    anchors: { say: new THREE.Vector3(3, 3.3, 0.6), bill: new THREE.Vector3(1.7, -0.1, 1.2) },
    tick(t) {
      waves.forEach((w, i) => {
        const u = (t * 0.45 + i / 4) % 1;
        w.scale.setScalar(0.5 + u * 2.6);
        (w.material as THREE.MeshBasicMaterial).opacity = (1 - u) * 0.75;
      });
      const c = t % 6;
      bill.scale.y = Math.max(0.03, ease(c / 1.6) * (1 - ease((c - 5.5) / 0.4)));
    },
  };
}

/* Research RAG: 60 pages for 60 test questions. 55 are lit, exactly as measured. */
export const MISSED = [8, 21, 34, 43, 57];
function rag(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#ffe3ef', '#a33bb5'));
  const pages = Array.from({ length: 60 }, (_, i) => {
    const col = i % 12, row = Math.floor(i / 12);
    const a = ((col - 5.5) / 11) * 1.75;
    const miss = MISSED.includes(i);
    const p = new THREE.Group();
    p.add(box(0.7, 0.9, 0.05, miss ? '#a98fb8' : '#fffdf6', 0, 0, 0, 0.03));
    for (let k = 0; k < 3; k++) p.add(box(k === 2 ? 0.28 : 0.48, 0.06, 0.02, miss ? '#8d749c' : ['#ff5c8a', '#7a4bd0', '#ffb21a'][(i + k) % 3], k === 2 ? -0.1 : 0, 0.22 - k * 0.2, 0.035, 0.01));
    p.position.set(Math.sin(a) * 5.2, 0.85 + row * 1.04, -Math.cos(a) * 5.2 + 2.6);
    p.rotation.y = -a;
    g.add(p);
    return { p, base: p.position.clone(), a, miss };
  });
  const lens = new THREE.Group();
  lens.add(ring(0.95, 0.13, '#ffc83d'));
  const lg = cyl(0.9, 0.9, 0.05, glass('#c9f4ff', 0.35));
  lg.rotation.x = Math.PI / 2;
  const handle = cyl(0.12, 0.15, 1.5, '#7a2a8f', 1.2, -1.2, 0);
  handle.rotation.z = Math.PI / 4;
  lens.add(lg, handle);
  g.add(lens);
  const books = ['#ff5c8a', '#ffc83d', '#4f7bff', '#12c2a9'];
  books.forEach((c, i) => {
    const b = box(2 - i * 0.14, 0.34, 1.4, c, 3.6, 0.19 + i * 0.36, 2.7, 0.06);
    b.rotation.y = i * 0.24 - 0.4;
    g.add(b);
  });
  return {
    group: g,
    anchors: { found: new THREE.Vector3(-3.9, 5.7, -0.6), missed: new THREE.Vector3(2.75, 3.3, -1.3) },
    tick(t) {
      const sweep = Math.sin(t * 0.45) * 0.8;
      const y = 2.9 + Math.sin(t * 0.7) * 1.4;
      lens.position.set(Math.sin(sweep) * 4.2, y, -Math.cos(sweep) * 4.2 + 3);
      lens.rotation.y = -sweep;
      pages.forEach(({ p, base, a, miss }) => {
        const d = Math.hypot((a - sweep) * 4.6, base.y - y);
        const pull = miss ? -0.3 : ease(1.5 - d) * 0.5;
        p.position.set(base.x - Math.sin(a) * pull, base.y, base.z + Math.cos(a) * pull);
      });
    },
  };
}

/* AutoAuth: the hostel comes online when the barrier lifts. */
function autoauth(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#8fa0ff', '#3a3f9e'));
  g.add(box(6.6, 5, 2.2, '#f2f0ff', 0, 2.5, -2.2, 0.12), box(7, 0.35, 2.6, '#ff7a59', 0, 5.1, -2.2), box(1.2, 1.7, 0.1, '#ff7a59', 0, 0.86, -1.08));
  const wins = Array.from({ length: 14 }, (_, i) => {
    const row = i < 4 ? 0 : i < 9 ? 1 : 2;
    const col = row === 0 ? [0, 1, 3, 4][i] : (i - 4) % 5;
    const m = new THREE.MeshStandardMaterial({ color: '#5a62a8', emissive: '#ffc44d', emissiveIntensity: 0, roughness: 0.4 });
    g.add(box(0.8, 0.95, 0.08, m, -2.5 + col * 1.25, 1.1 + row * 1.45, -1.07, 0.06));
    return m;
  });
  for (const x of [-2.2, 2.2]) g.add(box(0.7, 1.7, 0.7, '#ffc83d', x, 0.85, 2.2, 0.1));
  const arm = new THREE.Group();
  for (let i = 0; i < 7; i++) arm.add(box(0.6, 0.24, 0.2, i % 2 ? '#ffffff' : '#ff3b52', 0.4 + i * 0.6, 0, 0, 0.05));
  arm.position.set(-2.1, 1.45, 2.65);
  g.add(arm);
  const light = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ff3b52', emissiveIntensity: 1.3 });
  g.add(ball(0.24, light, 2.2, 1.95, 2.2));
  const mast = new THREE.Group();
  mast.add(cyl(0.07, 0.1, 1.8, '#dfe3ff', 0, 0.9, 0));
  const arcs = [0.35, 0.65, 0.95].map((r) => {
    const a = new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 10, 30, Math.PI / 2), glow('#7dfff0', 0.9));
    a.position.y = 1.85;
    a.rotation.z = Math.PI / 4;
    mast.add(a);
    return a;
  });
  mast.position.set(-2.4, 5.2, -2.2);
  g.add(mast);
  for (const [x, z] of [[-4.7, 0.4], [4.8, 0.2]]) g.add(cyl(0.12, 0.16, 1.2, '#8a5a3c', x, 0.6, z), ball(0.95, '#37b58a', x, 1.8, z), ball(0.65, '#48cf9f', x + 0.3, 2.6, z));
  return {
    group: g,
    anchors: { gate: new THREE.Vector3(0, 1.75, 2.7), online: new THREE.Vector3(-1.2, 5.6, -1.6) },
    tick(t) {
      const c = (t + 2) % 7;
      const open = ease((c - 1.4) / 0.35) * (1 - ease((c - 6) / 0.7));
      arm.rotation.z = open * 1.25;
      light.emissive.set(open > 0.5 ? '#30e39a' : '#ff3b52');
      wins.forEach((w, i) => (w.emissiveIntensity = 1.05 * ease((c - 1.7 - ((i * 5) % 14) * 0.06) * 6) * (1 - ease((c - 6.2) / 0.6))));
      arcs.forEach((a, i) => a.scale.setScalar(open > 0.5 && (t * 3) % 4 > i ? 1 : 0.001));
    },
  };
}

/* Last shot: an open-air cinema with one reserved seat. */
function finale(): Set3D {
  const g = new THREE.Group();
  g.add(plinth('#ffe9c9', '#ff8f6b', 6.4));
  g.add(box(6.6, 3.8, 0.25, '#ffffff', 0, 3.5, -3.4, 0.1));
  for (const x of [-2.8, 2.8]) g.add(cyl(0.12, 0.14, 1.8, '#c97a3a', x, 0.85, -3.4));
  const reel = ['#26a69a', '#2f7df0', '#ffb21a', '#a33bb5', '#3a3f9e'];
  const bars = reel.map((c, i) => {
    const b = box(1.14, 3.3, 0.06, c, -2.44 + i * 1.22, 3.5, -3.25, 0.05);
    g.add(b);
    return b;
  });
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 5; c++) {
      const you = r === 2 && c === 2;
      const s = new THREE.Group();
      const col = you ? '#ffc83d' : '#e4353f';
      s.add(box(0.9, 0.24, 0.8, col, 0, 0.5, 0, 0.1), box(0.9, 1, 0.22, col, 0, 0.92, 0.42, 0.1), box(0.7, 0.4, 0.5, '#23306b', 0, 0.2, 0));
      s.position.set((c - 2) * 1.25, 0, -0.6 + r * 1.65);
      g.add(s);
    }
  return {
    group: g,
    anchors: { seat: new THREE.Vector3(0, 1.6, 3.1) },
    tick(t) {
      bars.forEach((b, i) => {
        const h = 0.62 + 0.38 * Math.sin(t * 1.3 + i * 0.9) ** 2;
        b.scale.y = h;
        b.position.y = 1.85 + (3.3 * h) / 2;
      });
    },
  };
}

export const builders: Record<string, () => Set3D> = {
  opening,
  opspilot,
  'javin-share': javin,
  vanik,
  'research-rag-assistant': rag,
  autoauth,
  finale,
};

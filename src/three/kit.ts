import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Small prop department: every set is built from these helpers.
const mats = new Map<string, THREE.MeshStandardMaterial>();
export function mat(color: string, rough = 0.75, metal = 0) {
  const key = `${color}|${rough}|${metal}`;
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }));
  return mats.get(key)!;
}
export const glow = (color: string, power = 1) =>
  new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: power, roughness: 0.5 });
export const glass = (color = '#ffffff', opacity = 0.3) =>
  new THREE.MeshStandardMaterial({ color, transparent: true, opacity, roughness: 0.08, depthWrite: false });

type M = THREE.Material | string;
const asMat = (m: M) => (typeof m === 'string' ? mat(m) : m);
function mesh(geo: THREE.BufferGeometry, m: M, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, asMat(m));
  o.position.set(x, y, z);
  const see = (o.material as THREE.Material).transparent;
  o.castShadow = !see;
  o.receiveShadow = !see;
  return o;
}
export const box = (w: number, h: number, d: number, m: M, x = 0, y = 0, z = 0, r = 0.08) =>
  mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
export const cyl = (rt: number, rb: number, h: number, m: M, x = 0, y = 0, z = 0, seg = 40) =>
  mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m, x, y, z);
export const ball = (r: number, m: M, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(r, 28, 20), m, x, y, z);
export const ring = (r: number, t: number, m: M, x = 0, y = 0, z = 0) =>
  mesh(new THREE.TorusGeometry(r, t, 14, 56), m, x, y, z);

/** The round plinth every set stands on. */
export function plinth(top: string, side: string, r = 6.2) {
  const g = new THREE.Group();
  g.add(cyl(r, r, 0.35, top, 0, -0.175, 0, 80), cyl(r * 0.97, r * 0.8, 0.8, side, 0, -0.75, 0, 80));
  return g;
}

export type Set3D = {
  group: THREE.Group;
  /** Named points the page can pin a label to. */
  anchors: Record<string, THREE.Vector3>;
  tick: (t: number) => void;
};
export const ease = (x: number) => {
  const c = Math.min(1, Math.max(0, x));
  return c * c * (3 - 2 * c);
};
export { THREE };

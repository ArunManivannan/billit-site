import * as THREE from "three";

// The winding centre-line of the arcade. Both the world (portals + stations)
// and the camera follow this same curve, so the aisle genuinely bends left and
// right and the fly-through banks through the turns instead of going straight.
const START_Z = 18;
const END_Z = -86;

function smoothstep(a: number, b: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

// t in [0,1] → a point along the aisle.
export function pathPoint(t: number, target = new THREE.Vector3()) {
  const z = START_Z + (END_Z - START_Z) * t;
  const amp = 10 * smoothstep(0.0, 0.18, t); // start straight, then sweep
  const x = Math.sin(t * Math.PI * 1.7) * amp;
  return target.set(x, 0, z);
}

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();

// Heading (rotation about Y) of the path tangent at t.
export function pathHeading(t: number) {
  pathPoint(Math.max(0, t - 0.004), _a);
  pathPoint(Math.min(1, t + 0.004), _b);
  return Math.atan2(_b.x - _a.x, _b.z - _a.z);
}

// Signed curvature-ish value for banking (how hard it's turning at t).
export function pathTurn(t: number) {
  return pathHeading(Math.min(1, t + 0.03)) - pathHeading(Math.max(0, t - 0.03));
}

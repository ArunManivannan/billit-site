import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// A small kit of stylised, neon-lit 3D objects — one per feature. Each is a
// self-contained group; the FeatureStage wrapper handles framing, lights,
// auto-rotate and pointer tilt.

// ------------------------------------------------------------- Controller
// Premium two-tone DualSense-style pad: white shell, dark central face, a live
// light-bar hugging the touchpad, coloured PlayStation face buttons.
export function Controller() {
  const bar = useRef<THREE.MeshStandardMaterial>(null);
  const btns: [number, number, string][] = [
    [0, 0.17, "#22d3ee"], // triangle
    [0.17, 0, "#f472b6"], // circle
    [0, -0.17, "#a78bfa"], // cross
    [-0.17, 0, "#818cf8"], // square
  ];

  useFrame((s) => {
    if (bar.current) bar.current.emissiveIntensity = 2.6 + Math.sin(s.clock.elapsedTime * 2.4) * 1.1;
  });

  return (
    <group scale={1.15} rotation={[0.32, 0, 0]}>
      {/* white shell */}
      <RoundedBox args={[2.05, 0.5, 1.0]} radius={0.24} smoothness={6}>
        <meshStandardMaterial color="#f2f3f8" metalness={0.2} roughness={0.32} />
      </RoundedBox>
      {/* dark central face */}
      <mesh position={[0, 0.12, 0.28]} rotation={[-0.35, 0, 0]}>
        <RoundedBox args={[1.15, 0.5, 0.06]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color="#12111c" metalness={0.5} roughness={0.35} />
        </RoundedBox>
      </mesh>
      {/* touchpad */}
      <mesh position={[0, 0.26, 0.18]} rotation={[-0.35, 0, 0]}>
        <RoundedBox args={[0.6, 0.42, 0.04]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#1b1a29" metalness={0.3} roughness={0.25} />
        </RoundedBox>
      </mesh>

      {/* grips */}
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * 0.82, -0.32, 0.02]} rotation={[0.4, s * 0.28, s * 0.34]}>
          <capsuleGeometry args={[0.26, 0.5, 8, 16]} />
          <meshStandardMaterial color="#f2f3f8" metalness={0.2} roughness={0.34} />
        </mesh>
      ))}

      {/* light bar hugging the touchpad (U shape) */}
      {[
        [-0.34, 0.24, 0.4, 0.03],
        [0.34, 0.24, 0.4, 0.03],
        [0, 0.06, 0.03, 0.42],
      ].map(([px, py, w, h], i) => (
        <mesh key={i} position={[px, py, 0.42]} rotation={[-0.35, 0, 0]}>
          <boxGeometry args={[w, 0.02, h]} />
          <meshStandardMaterial ref={i === 0 ? bar : undefined} color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2.8} toneMapped={false} />
        </mesh>
      ))}

      {/* d-pad */}
      <group position={[-0.62, 0.28, 0.34]} rotation={[-0.35, 0, 0]}>
        <mesh>
          <boxGeometry args={[0.32, 0.11, 0.06]} />
          <meshStandardMaterial color="#15141f" metalness={0.4} roughness={0.5} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.11, 0.32, 0.06]} />
          <meshStandardMaterial color="#15141f" metalness={0.4} roughness={0.5} />
        </mesh>
      </group>

      {/* face buttons */}
      <group position={[0.62, 0.28, 0.34]} rotation={[-0.35, 0, 0]}>
        {btns.map(([x, y, c], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <cylinderGeometry args={[0.085, 0.085, 0.07, 24]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={1.8} metalness={0.3} roughness={0.3} toneMapped={false} />
          </mesh>
        ))}
      </group>

      {/* thumbsticks */}
      {[-0.28, 0.28].map((x) => (
        <group key={x} position={[x, 0.02, 0.34]}>
          <mesh position={[0, 0.08, 0]} rotation={[-0.2, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.17, 0.1, 24]} />
            <meshStandardMaterial color="#15141f" metalness={0.4} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.15, 0.02]}>
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshStandardMaterial color="#26243a" metalness={0.4} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

// -------------------------------------------------------------- SnackCombo
// A burger + fries + soda combo — instantly reads as "café / snacks & drinks",
// far clearer than a coffee cup for a game-centre food counter.
const SEEDS: [number, number, number][] = [
  [-0.12, 0.34, 0.18],
  [0.14, 0.36, 0.1],
  [0.02, 0.4, -0.12],
  [-0.2, 0.33, -0.04],
  [0.22, 0.33, -0.08],
];
const FRIES: { p: [number, number, number]; r: [number, number, number] }[] = [
  { p: [0, 0.3, 0], r: [0, 0, 0] },
  { p: [0.09, 0.32, 0.05], r: [0.15, 0, 0.12] },
  { p: [-0.09, 0.31, -0.05], r: [-0.1, 0, -0.14] },
  { p: [0.04, 0.34, -0.09], r: [0.1, 0, 0.05] },
  { p: [-0.05, 0.33, 0.09], r: [-0.12, 0, -0.06] },
];

export function SnackCombo() {
  return (
    <group scale={1.02} position={[0, -0.05, 0]}>
      {/* ---- Burger ---- */}
      <group position={[-0.5, 0, 0]}>
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.5, 0.46, 0.2, 32]} />
          <meshStandardMaterial color="#e0a15e" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.53, 0.53, 0.16, 32]} />
          <meshStandardMaterial color="#5a3620" roughness={0.75} />
        </mesh>
        {/* cheese */}
        <mesh position={[0, -0.08, 0]} rotation={[0, Math.PI / 4, 0]}>
          <boxGeometry args={[0.92, 0.05, 0.92]} />
          <meshStandardMaterial color="#f6b73c" emissive="#f59e0b" emissiveIntensity={0.15} roughness={0.5} />
        </mesh>
        {/* lettuce */}
        <mesh position={[0, -0.02, 0]}>
          <torusGeometry args={[0.5, 0.09, 8, 22]} />
          <meshStandardMaterial color="#63c363" roughness={0.7} />
        </mesh>
        {/* tomato */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.06, 32]} />
          <meshStandardMaterial color="#e2483a" roughness={0.55} />
        </mesh>
        {/* top bun */}
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.06, 32]} />
          <meshStandardMaterial color="#e0a15e" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.15, 0]} scale={[1, 0.7, 1]}>
          <sphereGeometry args={[0.5, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#e0a15e" roughness={0.55} />
        </mesh>
        {SEEDS.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.03, 8, 8]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* ---- Soda cup ---- */}
      <group position={[0.74, 0, 0.12]}>
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.3, 0.22, 0.74, 28]} />
          <meshStandardMaterial color="#ef4444" roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.31, 0.27, 0.2, 28]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.33, 0.31, 0.08, 28]} />
          <meshStandardMaterial color="#dc2626" roughness={0.4} />
        </mesh>
        <mesh position={[0.09, 0.55, 0]} rotation={[0, 0, 0.22]}>
          <cylinderGeometry args={[0.035, 0.035, 0.62, 12]} />
          <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={0.5} toneMapped={false} />
        </mesh>
      </group>

      {/* ---- Fries ---- */}
      <group position={[0.32, -0.22, -0.4]} rotation={[0, -0.3, 0]}>
        <mesh rotation={[0, Math.PI / 4, 0]}>
          <cylinderGeometry args={[0.26, 0.19, 0.42, 4]} />
          <meshStandardMaterial color="#dc2626" roughness={0.4} />
        </mesh>
        {FRIES.map((f, i) => (
          <mesh key={i} position={f.p} rotation={f.r}>
            <boxGeometry args={[0.05, 0.42, 0.05]} />
            <meshStandardMaterial color="#f5c542" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* neon halo */}
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.016, 10, 64]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

// ----------------------------------------------------------- RewardMedal
// A gold reward medal (star + ribbon) with loyalty points orbiting it — reads
// unmistakably as "earn rewards & membership perks", unlike the old card that
// looked like a payment card.
function makeStar(outer: number, inner: number, points = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

export function RewardMedal() {
  const sway = useRef<THREE.Group>(null);
  const orbit = useRef<THREE.Group>(null);

  const starGeo = useMemo(
    () => new THREE.ExtrudeGeometry(makeStar(0.4, 0.17), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.03, bevelSegments: 1 }),
    [],
  );
  const miniStarGeo = useMemo(() => new THREE.ExtrudeGeometry(makeStar(0.12, 0.05), { depth: 0.04, bevelEnabled: false }), []);

  useFrame((s, dt) => {
    if (sway.current) sway.current.rotation.y = Math.sin(s.clock.elapsedTime * 0.5) * 0.4;
    if (orbit.current) orbit.current.rotation.y += dt * 0.7;
  });

  const points = [0, 1, 2, 3, 4];

  return (
    <group scale={1.15} position={[0, 0.05, 0]}>
      <group ref={sway}>
        {/* ribbon tails */}
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.2, 0.85, -0.02]} rotation={[0, 0, s * 0.22]}>
            <boxGeometry args={[0.24, 0.55, 0.05]} />
            <meshStandardMaterial color={s > 0 ? "#7c3aed" : "#e879f9"} emissive={s > 0 ? "#7c3aed" : "#e879f9"} emissiveIntensity={0.5} roughness={0.5} />
          </mesh>
        ))}
        {/* medal disc */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.14, 48]} />
          <meshStandardMaterial color="#f6b73c" emissive="#b45309" emissiveIntensity={0.25} metalness={0.95} roughness={0.22} />
        </mesh>
        {/* raised rim */}
        <mesh position={[0, 0, 0.02]}>
          <torusGeometry args={[0.62, 0.06, 16, 48]} />
          <meshStandardMaterial color="#fcd34d" emissive="#d97706" emissiveIntensity={0.3} metalness={0.9} roughness={0.25} />
        </mesh>
        {/* embossed star */}
        <mesh geometry={starGeo} position={[0, 0, 0.03]}>
          <meshStandardMaterial color="#fff7d6" emissive="#fbbf24" emissiveIntensity={0.9} metalness={0.85} roughness={0.28} toneMapped={false} />
        </mesh>
      </group>

      {/* orbiting loyalty points */}
      <group ref={orbit}>
        {points.map((i) => {
          const a = (i / points.length) * Math.PI * 2;
          const r = 1.2;
          return (
            <mesh
              key={i}
              geometry={miniStarGeo}
              position={[Math.cos(a) * r, Math.sin(a * 2) * 0.35, Math.sin(a) * r]}
              rotation={[0, -a, 0]}
            >
              <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={2.4} toneMapped={false} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// -------------------------------------------------------------- ChatPhone
function Bubble({ position, scale = 1, color }: { position: [number, number, number]; scale?: number; color: string }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current) ref.current.position.y = position[1] + Math.sin(s.clock.elapsedTime * 1.5 + position[0] * 3) * 0.05;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <RoundedBox args={[0.62, 0.3, 0.08]} radius={0.1} smoothness={3}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} toneMapped={false} />
      </RoundedBox>
    </group>
  );
}

export function ChatPhone() {
  return (
    <group scale={1.0} rotation={[0.05, -0.15, 0]}>
      <RoundedBox args={[1.15, 2.15, 0.13]} radius={0.18} smoothness={4}>
        <meshStandardMaterial color="#1b2947" metalness={0.55} roughness={0.28} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[0, 0.05, 0.08]}>
        <planeGeometry args={[0.98, 1.9]} />
        <meshStandardMaterial color="#042f2a" emissive="#065f46" emissiveIntensity={0.55} toneMapped={false} />
      </mesh>
      {/* on-screen bubbles */}
      <Bubble position={[-0.12, 0.55, 0.11]} scale={0.72} color="#0f766e" />
      <Bubble position={[0.16, 0.2, 0.11]} scale={0.72} color="#059669" />
      {/* floating bubble popping out */}
      <Bubble position={[0.75, 0.7, 0.4]} scale={0.9} color="#34d399" />
      <Bubble position={[-0.7, -0.4, 0.35]} scale={0.7} color="#22d3ee" />
    </group>
  );
}

// ------------------------------------------------------------ BarChart3D
export function BarChart3D() {
  const group = useRef<THREE.Group>(null);
  const heights = [0.5, 0.75, 0.55, 1.0, 0.85, 1.25];
  const colA = new THREE.Color("#6366f1");
  const colB = new THREE.Color("#e879f9");

  useFrame((s) => {
    if (!group.current) return;
    group.current.children.forEach((c, i) => {
      if (c.name !== "bar") return;
      const base = heights[i] ?? 0.6;
      const h = base * (0.75 + 0.25 * (0.5 + 0.5 * Math.sin(s.clock.elapsedTime * 1.6 + i * 0.7)));
      c.scale.y = h;
      c.position.y = h / 2;
    });
  });

  return (
    <group ref={group} scale={1.0} position={[0, -0.55, 0]}>
      {/* platform */}
      <mesh position={[0, -0.08, 0]} name="base">
        <boxGeometry args={[2.5, 0.12, 1.0]} />
        <meshStandardMaterial color="#15132b" metalness={0.5} roughness={0.4} />
      </mesh>
      {heights.map((h, i) => {
        const x = (i - (heights.length - 1) / 2) * 0.38;
        const col = colA.clone().lerp(colB, i / (heights.length - 1));
        return (
          <mesh key={i} name="bar" position={[x, h / 2, 0]} scale={[1, h, 1]}>
            <boxGeometry args={[0.26, 1, 0.26]} />
            <meshStandardMaterial
              color={col}
              emissive={col}
              emissiveIntensity={1.4}
              metalness={0.3}
              roughness={0.3}
              toneMapped={false}
            />
          </mesh>
        );
      })}
      {/* trend arrow */}
      <mesh position={[1.15, 1.15, 0]} rotation={[0, 0, -0.9]}>
        <coneGeometry args={[0.12, 0.28, 16]} />
        <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { GltfModel } from "./GltfModel";
import controllerUrl from "@/assets/models/controller.glb?url";
import burgerUrl from "@/assets/models/burger.glb?url";

// A kit of 3D objects — one per feature. The FeatureStage wrapper handles
// framing, lights, auto-rotate and pointer tilt. Some are real GLB models.

// ------------------------------------------------------------- Controller
// Real PS5 controller model, normalised + lit by the stage environment.
export function Controller() {
  return <GltfModel url={controllerUrl} target={2.9} rotation={[0.35, -0.5, 0]} roughness={0.45} metalness={0.2} />;
}
useGLTF.preload(controllerUrl);
useGLTF.preload(burgerUrl);

// ---------------------------------------------------------------- Café
// Realistic textured burger model with a neon halo underneath.
export function SnackCombo() {
  return (
    <group>
      <GltfModel url={burgerUrl} target={2.7} rotation={[0.1, -0.4, 0]} />
      <mesh position={[0, -1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.016, 10, 64]} />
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

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, Environment, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { Pod } from "./Pod";
import { GltfModel } from "../GltfModel";
import { isMobile } from "@/lib/device";
import carUrl from "@/assets/models/car.glb?url";

useGLTF.preload(carUrl);

// A real McLaren on a spotlit, slowly-rotating platform near the entrance —
// a premium showpiece you glide past as you enter the arcade.
function ShowcaseCar() {
  const spin = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (spin.current) spin.current.rotation.y += dt * 0.22;
  });
  // Off to the side near the entrance so it's a clear showpiece you glide past
  // (never hidden behind the centred hero copy).
  return (
    <group position={[9, -1.6, 5]} rotation={[0, -0.5, 0]}>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[3.6, 3.6, 0.2, 56]} />
        <meshStandardMaterial color="#0a0813" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, -0.31, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.5, 0.035, 12, 72]} />
        <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={2.8} toneMapped={false} />
      </mesh>
      <spotLight position={[2, 7, 4]} angle={0.6} penumbra={0.7} intensity={160} color="#ffffff" distance={26} />
      <spotLight position={[-3, 5, -2]} angle={0.7} penumbra={0.8} intensity={80} color="#a855f7" distance={26} />
      <group ref={spin}>
        <GltfModel url={carUrl} target={5.4} rotation={[0, 0.7, 0]} />
      </group>
    </group>
  );
}

// The neon arcade you fly straight through. A reflective aisle lined with a
// receding tunnel of glowing portals and PS5 gaming stations (TVs facing the
// aisle so you can see the games as you pass), wrapped in fog.

const PORTAL_COLORS = ["#6366f1", "#7c3aed", "#a855f7", "#22d3ee", "#e879f9"];

function Portal({ z, color, w = 12, h = 8 }: { z: number; color: string; w?: number; h?: number }) {
  const t = 0.14;
  const mat = <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />;
  return (
    <group position={[0, h / 2 - 2, z]}>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, t, t]} />
        {mat}
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <boxGeometry args={[w, t, t]} />
        {mat}
      </mesh>
      <mesh position={[-w / 2, 0, 0]}>
        <boxGeometry args={[t, h, t]} />
        {mat}
      </mesh>
      <mesh position={[w / 2, 0, 0]}>
        <boxGeometry args={[t, h, t]} />
        {mat}
      </mesh>
    </group>
  );
}

export function ArcadeWorld() {
  const portals = useMemo(
    () => Array.from({ length: 10 }, (_, i) => ({ z: 14 - i * 8, color: PORTAL_COLORS[i % PORTAL_COLORS.length] })),
    [],
  );

  // Gaming stations. variant → game: 0 FIFA · 1 Mortal Kombat · 2 Car race ·
  // 3 GTA · 4 Cricket · 5 WWE. Alternating sides down the straight aisle.
  const pods = useMemo(
    () =>
      [
        { z: 4, side: 1 as const, color: "#34d399", variant: 0, screenA: "#0a2a12", screenB: "#5eead4" },
        { z: -6, side: -1 as const, color: "#f43f5e", variant: 1, screenA: "#2a0505", screenB: "#f59e0b" },
        { z: -16, side: 1 as const, color: "#6366f1", variant: 2, screenA: "#1e1b4b", screenB: "#22d3ee" },
        { z: -26, side: -1 as const, color: "#22c55e", variant: 3, screenA: "#0b1220", screenB: "#a3e635" },
        { z: -36, side: 1 as const, color: "#38bdf8", variant: 4, screenA: "#052e16", screenB: "#fde047" },
        { z: -46, side: -1 as const, color: "#f97316", variant: 5, screenA: "#1a1020", screenB: "#fb7185" },
        { z: -11, side: 1 as const, color: "#a855f7", variant: 2, screenA: "#1e1b4b", screenB: "#818cf8" },
        { z: -31, side: -1 as const, color: "#e879f9", variant: 1, screenA: "#2a0505", screenB: "#facc15" },
      ],
    [],
  );

  return (
    <group>
      {/* Image-based lighting for realistic reflections on consoles/desks/floor.
          Loads async (scene renders via its own lights until it arrives). */}
      <Environment preset="night" background={false} environmentIntensity={0.35} />

      {/* Floor — real-time reflections on desktop; a cheap dark material on
          mobile (reflections are the single most expensive effect). */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -25]}>
        <planeGeometry args={[90, 220]} />
        {isMobile ? (
          <meshStandardMaterial color="#0a0813" metalness={0.5} roughness={0.6} />
        ) : (
          <MeshReflectorMaterial
            resolution={512}
            mirror={0.5}
            mixBlur={10}
            mixStrength={2.2}
            blur={[500, 200]}
            roughness={0.8}
            depthScale={1.1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.2}
            color="#080711"
            metalness={0.7}
          />
        )}
      </mesh>

      {/* Entrance banner portal */}
      <Portal z={16} color="#e879f9" w={14} h={9} />

      {/* Real McLaren showpiece near the entrance */}
      <ShowcaseCar />

      {portals.map((p, i) => (
        <Portal key={i} z={p.z} color={p.color} />
      ))}

      {pods.map((p, i) => (
        <group key={i} position={[p.side * 7.5, -2, p.z]} rotation={[0, p.side === 1 ? -0.6 : 0.6, 0]}>
          <Pod color={p.color} variant={p.variant} screenA={p.screenA} screenB={p.screenB} />
        </group>
      ))}

      <pointLight position={[0, 4, -30]} intensity={30} color="#4338ca" distance={70} />
      <pointLight position={[0, 2, 8]} intensity={20} color="#7c3aed" distance={40} />
    </group>
  );
}

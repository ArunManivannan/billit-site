import { useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import * as THREE from "three";
import { Pod } from "./Pod";
import { pathPoint, pathHeading } from "./path";

// The neon arcade you fly through. A winding reflective aisle lined with a
// receding tunnel of glowing portals and PS5 gaming stations, wrapped in fog.
// Everything is placed along the shared path curve so the corridor bends.

const PORTAL_COLORS = ["#6366f1", "#7c3aed", "#a855f7", "#22d3ee", "#e879f9"];

function Portal({
  pos,
  rotY,
  color,
  w = 12,
  h = 8,
}: {
  pos: [number, number, number];
  rotY: number;
  color: string;
  w?: number;
  h?: number;
}) {
  const t = 0.14;
  const mat = <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />;
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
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

const v = new THREE.Vector3();

export function ArcadeWorld() {
  const portals = useMemo(() => {
    const N = 12;
    return Array.from({ length: N }, (_, i) => {
      const t = 0.015 + (i / (N - 1)) * 0.92;
      const p = pathPoint(t, v).clone();
      return { pos: [p.x, 2, p.z] as [number, number, number], rotY: pathHeading(t), color: PORTAL_COLORS[i % PORTAL_COLORS.length] };
    });
  }, []);

  // Gaming stations. variant → game: 0 FIFA · 1 Mortal Kombat · 2 Car race ·
  // 3 GTA · 4 Cricket · 5 WWE.
  const pods = useMemo(() => {
    const defs = [
      { t: 0.1, s: 1, color: "#34d399", variant: 0, screenA: "#0a2a12", screenB: "#5eead4" },
      { t: 0.22, s: -1, color: "#f43f5e", variant: 1, screenA: "#2a0505", screenB: "#f59e0b" },
      { t: 0.34, s: 1, color: "#6366f1", variant: 2, screenA: "#1e1b4b", screenB: "#22d3ee" },
      { t: 0.46, s: -1, color: "#22c55e", variant: 3, screenA: "#0b1220", screenB: "#a3e635" },
      { t: 0.58, s: 1, color: "#38bdf8", variant: 4, screenA: "#052e16", screenB: "#fde047" },
      { t: 0.7, s: -1, color: "#f97316", variant: 5, screenA: "#1a1020", screenB: "#fb7185" },
      { t: 0.28, s: 1, color: "#a855f7", variant: 2, screenA: "#1e1b4b", screenB: "#818cf8" },
      { t: 0.52, s: -1, color: "#e879f9", variant: 1, screenA: "#2a0505", screenB: "#facc15" },
    ] as const;

    return defs.map((d) => {
      const p = pathPoint(d.t, v).clone();
      const h = pathHeading(d.t);
      const perpX = Math.cos(h);
      const perpZ = -Math.sin(h);
      const off = 7.2;
      const x = p.x + d.s * perpX * off;
      const z = p.z + d.s * perpZ * off;
      const faceX = -d.s * perpX;
      const faceZ = -d.s * perpZ;
      const rotY = Math.atan2(faceX, faceZ) + Math.PI;
      return { key: `${d.t}-${d.s}`, pos: [x, -2, z] as [number, number, number], rotY, ...d };
    });
  }, []);

  return (
    <group>
      {/* Reflective floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -30]}>
        <planeGeometry args={[120, 240]} />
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
      </mesh>

      {/* Entrance banner portal */}
      <Portal pos={[pathPoint(0, v).x, 2.5, pathPoint(0, v).z]} rotY={0} color="#e879f9" w={14} h={9} />

      {portals.map((p, i) => (
        <Portal key={i} pos={p.pos} rotY={p.rotY} color={p.color} />
      ))}

      {pods.map((p) => (
        <group key={p.key} position={p.pos} rotation={[0, p.rotY, 0]}>
          <Pod color={p.color} variant={p.variant} screenA={p.screenA} screenB={p.screenB} />
        </group>
      ))}

      <pointLight position={[0, 4, -30]} intensity={30} color="#4338ca" distance={70} />
      <pointLight position={[0, 2, 8]} intensity={20} color="#7c3aed" distance={40} />
    </group>
  );
}

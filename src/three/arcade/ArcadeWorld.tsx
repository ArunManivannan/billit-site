import { useMemo } from "react";
import { MeshReflectorMaterial } from "@react-three/drei";
import { Pod } from "./Pod";

// The neon arcade you fly through. A long reflective aisle lined with a receding
// tunnel of glowing portals and gaming stations, wrapped in fog. Colours cycle
// through the Billit palette so the whole space reads as one brand world.

const PORTAL_COLORS = ["#6366f1", "#7c3aed", "#a855f7", "#22d3ee", "#e879f9"];

function Portal({ z, color, w = 12, h = 8 }: { z: number; color: string; w?: number; h?: number }) {
  const t = 0.14; // frame thickness
  return (
    <group position={[0, h / 2 - 2, z]}>
      {/* top / bottom */}
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, t, t]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      <mesh position={[0, -h / 2, 0]}>
        <boxGeometry args={[w, t, t]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      {/* sides */}
      <mesh position={[-w / 2, 0, 0]}>
        <boxGeometry args={[t, h, t]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
      <mesh position={[w / 2, 0, 0]}>
        <boxGeometry args={[t, h, t]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.4} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function ArcadeWorld() {
  // Portals every 8 units, receding down the aisle.
  const portals = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        z: 14 - i * 8, // last portal ≈ -58; camera parks at -62 just beyond
        color: PORTAL_COLORS[i % PORTAL_COLORS.length],
      })),
    [],
  );

  // Gaming stations lining the aisle — each TV plays a different "game".
  const pods = useMemo(
    () =>
      [
        { z: 2, side: 1 as const, color: "#7c3aed", variant: 0, screenA: "#1e1b4b", screenB: "#22d3ee" },
        { z: -12, side: -1 as const, color: "#a855f7", variant: 2, screenA: "#4c1d95", screenB: "#e879f9" },
        { z: -26, side: 1 as const, color: "#6366f1", variant: 1, screenA: "#0f172a", screenB: "#818cf8" },
        { z: -40, side: -1 as const, color: "#34d399", variant: 3, screenA: "#052e2b", screenB: "#34d399" },
        { z: -54, side: 1 as const, color: "#22d3ee", variant: 4, screenA: "#083344", screenB: "#22d3ee" },
        { z: -8, side: 1 as const, color: "#e879f9", variant: 3, screenA: "#3b0764", screenB: "#e879f9" },
        { z: -34, side: -1 as const, color: "#818cf8", variant: 0, screenA: "#1e1b4b", screenB: "#818cf8" },
      ],
    [],
  );

  return (
    <group>
      {/* Reflective floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, -25]}>
        <planeGeometry args={[70, 200]} />
        <MeshReflectorMaterial
          resolution={512}
          mirror={0.55}
          mixBlur={10}
          mixStrength={2.4}
          blur={[500, 200]}
          roughness={0.75}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color="#080711"
          metalness={0.7}
        />
      </mesh>

      {/* neon centre line on the floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.98, -25]}>
        <planeGeometry args={[0.15, 200]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} toneMapped={false} />
      </mesh>

      {/* Entrance banner portal (brighter, gradient-ish) */}
      <Portal z={16} color="#e879f9" w={14} h={9} />
      <mesh position={[0, 3.4, 15.9]}>
        <planeGeometry args={[6, 1.4]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.2} toneMapped={false} transparent opacity={0.85} />
      </mesh>

      {portals.map((p, i) => (
        <Portal key={i} z={p.z} color={p.color} />
      ))}

      {pods.map((p, i) => (
        <Pod
          key={i}
          z={p.z}
          side={p.side}
          color={p.color}
          variant={p.variant}
          screenA={p.screenA}
          screenB={p.screenB}
        />
      ))}

      {/* Far ambient fill so the tunnel doesn't read as pure black */}
      <pointLight position={[0, 4, -30]} intensity={30} color="#4338ca" distance={60} />
      <pointLight position={[0, 2, 6]} intensity={20} color="#7c3aed" distance={40} />
    </group>
  );
}

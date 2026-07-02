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

  // Five gaming stations = the five feature moments, alternating sides.
  const pods = useMemo(
    () =>
      [
        { z: 2, side: 1 as const, color: "#7c3aed", screen: "#4c1d95" },
        { z: -12, side: -1 as const, color: "#a855f7", screen: "#6d28d9" },
        { z: -26, side: 1 as const, color: "#6366f1", screen: "#3730a3" },
        { z: -40, side: -1 as const, color: "#34d399", screen: "#065f46" },
        { z: -54, side: 1 as const, color: "#22d3ee", screen: "#155e75" },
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
        <Pod key={i} z={p.z} side={p.side} color={p.color} screen={p.screen} />
      ))}

      {/* Far ambient fill so the tunnel doesn't read as pure black */}
      <pointLight position={[0, 4, -30]} intensity={30} color="#4338ca" distance={60} />
      <pointLight position={[0, 2, 6]} intensity={20} color="#7c3aed" distance={40} />
    </group>
  );
}

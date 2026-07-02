import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";

// Synthwave floor: a grid that scrolls toward the camera forever, fading into fog.
export function NeonGrid() {
  const ref = useRef<THREE.GridHelper>(null);

  useFrame((_, dt) => {
    if (!ref.current) return;
    // Continuous forward drift + a nudge from scroll velocity.
    ref.current.position.z = (ref.current.position.z + dt * (0.6 + Math.abs(scrollStore.velocity) * 0.02)) % 2;
  });

  return (
    <group position={[0, -2.4, 0]} rotation={[0, 0, 0]}>
      <gridHelper
        ref={ref}
        args={[80, 40, "#7c3aed", "#312e81"]}
        position={[0, 0, 0]}
      >
        <meshBasicMaterial attach="material" transparent opacity={0.35} />
      </gridHelper>
      {/* Second, static grid layer for depth */}
      <gridHelper args={[80, 40, "#4338ca", "#1e1b4b"]} position={[0, -0.01, 0]}>
        <meshBasicMaterial attach="material" transparent opacity={0.18} />
      </gridHelper>
    </group>
  );
}

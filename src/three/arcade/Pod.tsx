import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

// A single glowing gaming station along the aisle: desk, seat, a monitor with an
// emissive "screen", neon underglow and a slowly bobbing holographic icon.
export function Pod({
  z,
  side,
  color,
  screen,
}: {
  z: number;
  side: -1 | 1;
  color: string;
  screen: string;
}) {
  const holo = useRef<THREE.Group>(null);
  const x = side * 7.5;

  useFrame((state) => {
    if (holo.current) {
      holo.current.rotation.y = state.clock.elapsedTime * 0.6;
      holo.current.position.y = 2.35 + Math.sin(state.clock.elapsedTime * 1.4 + z) * 0.12;
    }
  });

  return (
    <group position={[x, -2, z]} rotation={[0, side === 1 ? -0.5 : 0.5, 0]}>
      {/* neon underglow strip on the floor */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.6, 2.2]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* desk */}
      <RoundedBox args={[3.2, 0.18, 1.6]} radius={0.06} position={[0, 1.05, 0]}>
        <meshStandardMaterial color="#12101f" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      {/* desk legs */}
      {[
        [-1.4, 0],
        [1.4, 0],
      ].map(([lx], i) => (
        <mesh key={i} position={[lx, 0.5, 0]}>
          <boxGeometry args={[0.1, 1.0, 1.2]} />
          <meshStandardMaterial color="#0c0b16" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* monitor */}
      <group position={[0, 2.0, -0.4]}>
        <RoundedBox args={[2.5, 1.5, 0.08]} radius={0.05}>
          <meshStandardMaterial color="#0a0912" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        {/* emissive screen */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[2.3, 1.32]} />
          <meshStandardMaterial color={screen} emissive={screen} emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
        {/* fake UI rows */}
        {[0.42, 0.14, -0.14, -0.42].map((yy, i) => (
          <mesh key={i} position={[i % 2 ? 0.2 : -0.2, yy, 0.06]}>
            <planeGeometry args={[i % 2 ? 1.4 : 1.8, 0.12]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>
        ))}
        {/* stand */}
        <mesh position={[0, -1.0, 0]}>
          <boxGeometry args={[0.16, 0.7, 0.16]} />
          <meshStandardMaterial color="#0c0b16" metalness={0.5} roughness={0.5} />
        </mesh>
      </group>

      {/* seat */}
      <group position={[0, 0, 1.2]}>
        <mesh position={[0, 0.65, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.18, 24]} />
          <meshStandardMaterial color="#151226" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.5, 12]} />
          <meshStandardMaterial color="#0c0b16" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.15, -0.35]} rotation={[0.3, 0, 0]}>
          <boxGeometry args={[0.7, 0.9, 0.12]} />
          <meshStandardMaterial color="#151226" metalness={0.5} roughness={0.4} />
        </mesh>
        {/* seat neon trim */}
        <mesh position={[0, 1.15, -0.29]} rotation={[0.3, 0, 0]}>
          <planeGeometry args={[0.72, 0.06]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </group>

      {/* holographic icon floating above the desk */}
      <group ref={holo} position={[0, 2.35, 0.4]}>
        <mesh>
          <icosahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2.2}
            wireframe
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* pod glow light */}
      <pointLight position={[0, 2, 0.5]} intensity={8} color={color} distance={9} />
    </group>
  );
}

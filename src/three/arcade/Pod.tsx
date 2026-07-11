import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { AnimatedScreen } from "./AnimatedScreen";
import { GltfModel } from "../GltfModel";
import ps5Url from "@/assets/models/ps5.glb?url";

useGLTF.preload(ps5Url);

// A PS5 gaming station along the aisle: a big wall TV playing a game, the
// console beneath, a controller on the desk, a seat, and neon underglow — so
// scrolling feels like walking past real setups inside a gaming center.
export function Pod({
  color,
  variant,
  screenA,
  screenB,
}: {
  color: string;
  variant: number;
  screenA: string;
  screenB: string;
}) {
  const holo = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (holo.current) {
      holo.current.rotation.y = t * 0.6;
      holo.current.position.y = 3.25 + Math.sin(t * 1.4) * 0.1;
    }
    if (led.current) led.current.emissiveIntensity = 2 + Math.sin(t * 3) * 1.2; // console pulse
  });

  return (
    <group>
      {/* neon floor underglow */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, 2.6]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* ---- Wall-mounted TV playing a game ---- */}
      <group position={[0, 2.7, -1.0]}>
        {/* bezel */}
        <RoundedBox args={[4.4, 2.55, 0.12]} radius={0.06}>
          <meshStandardMaterial color="#050509" metalness={0.7} roughness={0.3} />
        </RoundedBox>
        <group position={[0, 0, 0.08]}>
          <AnimatedScreen variant={variant} a={screenA} b={screenB} size={[4.05, 2.25]} />
        </group>
        {/* screen glow spill */}
        <pointLight position={[0, 0, 1.4]} intensity={9} color={screenB} distance={8} />
      </group>

      {/* ---- Desk ---- */}
      <RoundedBox args={[3.4, 0.16, 1.5]} radius={0.05} position={[0, 1.0, 0]}>
        <meshStandardMaterial color="#100e1c" metalness={0.6} roughness={0.35} />
      </RoundedBox>
      {[-1.5, 1.5].map((lx) => (
        <mesh key={lx} position={[lx, 0.5, 0]}>
          <boxGeometry args={[0.1, 1.0, 1.1]} />
          <meshStandardMaterial color="#0a0912" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}

      {/* ---- Real PS5 console standing on the desk ---- */}
      <group position={[1.05, 1.55, 0]} rotation={[0, 0.4, 0]}>
        <GltfModel url={ps5Url} target={1.4} />
      </group>

      {/* ---- DualSense controller lying on the desk ---- */}
      <group position={[-0.6, 1.12, 0.35]} rotation={[0, 0.3, 0]} scale={0.5}>
        <RoundedBox args={[1.9, 0.4, 1.0]} radius={0.22}>
          <meshStandardMaterial color="#e8eaf1" metalness={0.25} roughness={0.4} />
        </RoundedBox>
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.78, -0.28, 0.12]} rotation={[0.3, s * 0.3, s * 0.3]}>
            <capsuleGeometry args={[0.24, 0.4, 6, 12]} />
            <meshStandardMaterial color="#e8eaf1" metalness={0.25} roughness={0.4} />
          </mesh>
        ))}
        <mesh position={[0, 0.22, 0.3]}>
          <boxGeometry args={[0.5, 0.03, 0.1]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
      </group>

      {/* ---- Seat ---- */}
      <group position={[0, 0, 1.4]}>
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.44, 0.44, 0.18, 24]} />
          <meshStandardMaterial color="#141224" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.5, 12]} />
          <meshStandardMaterial color="#0a0912" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 1.15, -0.35]} rotation={[0.28, 0, 0]}>
          <RoundedBox args={[0.8, 1.0, 0.14]} radius={0.08}>
            <meshStandardMaterial color="#141224" metalness={0.5} roughness={0.4} />
          </RoundedBox>
        </mesh>
        <mesh position={[0, 1.15, -0.27]} rotation={[0.28, 0, 0]}>
          <planeGeometry args={[0.8, 0.05]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
      </group>

      {/* holographic feature icon over the desk */}
      <group ref={holo} position={[0, 3.25, 0.6]}>
        <mesh>
          <icosahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2.2} wireframe toneMapped={false} />
        </mesh>
      </group>

      <pointLight position={[0, 2.2, 0.6]} intensity={7} color={color} distance={9} />
    </group>
  );
}

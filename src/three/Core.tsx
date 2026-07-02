import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Icosahedron, Torus } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";

// The hero centerpiece: a living gradient core (the "energy" of the arcade),
// wrapped by two counter-rotating neon rings and orbited by the emerald status
// dot from the Billit mark. Slowly rotates + reacts to scroll velocity.
export function Core() {
  const group = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const dot = useRef<THREE.Mesh>(null);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y += dt * (0.15 + Math.abs(scrollStore.velocity) * 0.03);
      group.current.rotation.x = Math.sin(t * 0.3) * 0.12;
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.4;
    if (ringB.current) {
      ringB.current.rotation.z -= dt * 0.28;
      ringB.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.1;
    }
    if (dot.current) {
      const r = 2.15;
      dot.current.position.set(Math.cos(t * 0.9) * r, Math.sin(t * 0.6) * 0.8, Math.sin(t * 0.9) * r);
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.9} position={[0, -1.05, -0.6]}>
      <group ref={group} scale={0.82}>
        {/* Energy core */}
        <Icosahedron args={[1.25, 6]}>
          <MeshDistortMaterial
            color="#3b1a72"
            emissive="#6d28d9"
            emissiveIntensity={1.05}
            roughness={0.18}
            metalness={0.6}
            distort={0.32}
            speed={1.5}
          />
        </Icosahedron>

        {/* Wireframe shell for a techy overlay */}
        <Icosahedron args={[1.42, 1]}>
          <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.25} />
        </Icosahedron>

        {/* Neon rings */}
        <Torus ref={ringA} args={[2.05, 0.018, 16, 128]}>
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={2.2} toneMapped={false} />
        </Torus>
        <Torus ref={ringB} args={[2.35, 0.014, 16, 128]} rotation={[Math.PI / 2.4, 0, 0]}>
          <meshStandardMaterial color="#e879f9" emissive="#e879f9" emissiveIntensity={2} toneMapped={false} />
        </Torus>

        {/* Emerald status dot (the Billit mark's dot, now orbiting) */}
        <mesh ref={dot}>
          <sphereGeometry args={[0.11, 24, 24]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={3} toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

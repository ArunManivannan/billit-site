import { useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";

// Frames a single feature object inside a drei <View>: its own camera + lights,
// a continuous auto-spin, and a damped tilt toward the pointer so the whole
// object feels alive and hand-held. Accent colours tint the rim lights.
export function FeatureStage({
  children,
  accent = "#7c3aed",
  accent2 = "#22d3ee",
  spin = 0.3,
  sway = false,
}: {
  children: ReactNode;
  accent?: string;
  accent2?: string;
  spin?: number;
  // Flat, front-facing objects (phone, card, controller) rock gently instead of
  // spinning a full 360° so they never present a blank edge to the viewer.
  sway?: boolean;
}) {
  const tilt = useRef<THREE.Group>(null);
  const spinner = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    if (spinner.current) {
      if (sway) spinner.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
      else spinner.current.rotation.y += dt * spin;
    }
    if (tilt.current) {
      tilt.current.rotation.x = damp(tilt.current.rotation.x, scrollStore.pointerY * 0.22, 4, dt);
      tilt.current.rotation.z = damp(tilt.current.rotation.z, -scrollStore.pointerX * 0.1, 4, dt);
      tilt.current.position.x = damp(tilt.current.position.x, scrollStore.pointerX * 0.22, 4, dt);
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0.2, 4.6]} fov={40} />
      <ambientLight intensity={0.85} />
      <pointLight position={[3, 4, 4]} intensity={38} color={accent} distance={32} />
      <pointLight position={[-4, -1, 2]} intensity={26} color={accent2} distance={32} />
      <pointLight position={[0, 3, 5]} intensity={22} color="#ffffff" distance={32} />
      <directionalLight position={[2, 5, 3]} intensity={1.4} color="#ffffff" />
      <group ref={tilt}>
        <group ref={spinner}>{children}</group>
      </group>
    </>
  );
}

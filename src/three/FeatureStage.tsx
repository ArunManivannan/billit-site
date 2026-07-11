import { Suspense, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import {
  PerspectiveCamera,
  Environment,
  Lightformer,
  ContactShadows,
  PresentationControls,
  Float,
} from "@react-three/drei";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";
import { isMobile } from "@/lib/device";

// Frames one feature object inside a drei <View>: its own camera, image-based
// lighting (reflections without any external HDR), a grounding contact shadow,
// and two layers of interactivity —
//   • the CAMERA glides through the object as the section scrolls (zoom in at
//     centre, drift laterally on the way past) and parallaxes to the pointer,
//     so you feel like you're moving around a real object in space;
//   • the object itself can be grabbed and spun (PresentationControls) and
//     idly sways + floats so it always feels alive.
export function FeatureStage({
  children,
  accent = "#7c3aed",
  accent2 = "#22d3ee",
  progRef,
}: {
  children: ReactNode;
  accent?: string;
  accent2?: string;
  // 0 (section entering from below) → 0.5 (centred) → 1 (leaving up top)
  progRef?: { current: number };
}) {
  const cam = useRef<THREE.PerspectiveCamera>(null);
  const idle = useRef<THREE.Group>(null);

  useFrame((state, dt) => {
    const p = progRef?.current ?? 0.5;
    const centered = 1 - Math.min(1, Math.abs(p - 0.5) * 2); // 0 at edges, 1 centred
    if (cam.current) {
      const tz = 6.0 - centered * 1.5; // dolly in as it reaches centre
      const tx = (p - 0.5) * 2.6 + scrollStore.pointerX * 0.7; // slide through + parallax
      const ty = 0.15 - scrollStore.pointerY * 0.45;
      cam.current.position.x = damp(cam.current.position.x, tx, 3, dt);
      cam.current.position.y = damp(cam.current.position.y, ty, 3, dt);
      cam.current.position.z = damp(cam.current.position.z, tz, 3, dt);
      cam.current.lookAt(0, 0.1, 0);
    }
    if (idle.current) idle.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.35;
  });

  return (
    <>
      <PerspectiveCamera ref={cam} makeDefault position={[0, 0.15, 6]} fov={40} />
      <ambientLight intensity={0.55} />
      <pointLight position={[3, 4, 4]} intensity={30} color={accent} distance={30} />
      <pointLight position={[-4, -1, 2]} intensity={22} color={accent2} distance={30} />
      <directionalLight position={[2, 5, 3]} intensity={1.2} color="#ffffff" />

      <Environment resolution={isMobile ? 24 : 64}>
        <Lightformer intensity={2.4} position={[0, 3, 3]} scale={[6, 6, 1]} color="#ffffff" />
        <Lightformer intensity={1.8} position={[-4, 1, 2]} scale={[4, 4, 1]} color={accent} />
        <Lightformer intensity={1.8} position={[4, -1, 2]} scale={[4, 4, 1]} color={accent2} />
      </Environment>

      <PresentationControls
        global={false}
        cursor
        snap
        speed={1.2}
        polar={[-0.4, 0.4]}
        azimuth={[-0.7, 0.7]}
      >
        <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.7}>
          <group ref={idle}>
            <Suspense fallback={null}>{children}</Suspense>
          </group>
        </Float>
      </PresentationControls>

      <ContactShadows position={[0, -1.35, 0]} opacity={0.45} scale={9} blur={2.6} far={4.5} color="#000000" />
    </>
  );
}

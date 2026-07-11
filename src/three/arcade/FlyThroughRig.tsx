import { useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";

// Flies the camera straight down the aisle as the page scrolls. Robust to Lenis
// being off (reads real document scroll). The flight finishes at ~62% of the
// page, then parks so pricing / FAQ / CTA sit in calm space. Pointer adds a
// gentle look-around parallax — no banking/curve, so nothing shakes.
const START_Z = 20;
const END_Z = -62;
const FLIGHT = 0.62;

export function FlyThroughRig() {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, -0.05, 0));

  useFrame((state, dt) => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : scrollStore.progress;
    const flight = Math.min(1, progress / FLIGHT);

    // Gentle ease so approaches feel cinematic rather than mechanical.
    const eased = flight * flight * (3 - 2 * flight);
    const targetZ = START_Z + (END_Z - START_Z) * eased;
    const bob = Math.sin(state.clock.elapsedTime * 0.6) * 0.06; // subtle handheld float
    const px = scrollStore.pointerX;
    const py = scrollStore.pointerY;

    camera.position.x = damp(camera.position.x, px * 2.0, 2.5, dt);
    camera.position.y = damp(camera.position.y, 0.8 + bob - py * 1.0, 2.5, dt);
    camera.position.z = damp(camera.position.z, targetZ, 3.5, dt);

    const lt = look.current;
    lt.x = damp(lt.x, px * 3.0, 2.5, dt);
    lt.y = damp(lt.y, -0.05 - py * 1.3, 2.5, dt);
    lt.z = camera.position.z - 14;
    camera.lookAt(lt);

    camera.rotation.z = damp(camera.rotation.z, -px * 0.06, 2.5, dt);
  });

  return null;
}

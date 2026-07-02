import { useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";
import { pathPoint, pathTurn } from "./path";

// Flies the camera along the winding aisle as the page scrolls — banking into
// each left/right turn. Robust to Lenis being off (reads real document scroll).
// The flight finishes at ~62% of the page, then parks so the business sections
// (pricing / FAQ / CTA) sit in calm space.
const FLIGHT = 0.62;

export function FlyThroughRig() {
  const { camera } = useThree();
  const pos = useRef(new THREE.Vector3(0, 0.5, 20));
  const look = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((_, dt) => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : scrollStore.progress;
    const t = Math.min(1, progress / FLIGHT);

    const px = scrollStore.pointerX;
    const py = scrollStore.pointerY;

    // target camera position on the path (eye height + pointer parallax)
    pathPoint(t, pos.current);
    pos.current.y = 0.7 - py * 1.1;
    pos.current.x += px * 2.2;

    camera.position.x = damp(camera.position.x, pos.current.x, 3, dt);
    camera.position.y = damp(camera.position.y, pos.current.y, 3, dt);
    camera.position.z = damp(camera.position.z, pos.current.z, 3.5, dt);

    // look further along the path, biased by the pointer
    pathPoint(Math.min(1, t + 0.06), look.current);
    look.current.y = 0.1 - py * 1.4;
    look.current.x += px * 3.5;
    camera.lookAt(look.current);

    // bank into the turn
    const bank = THREE.MathUtils.clamp(-pathTurn(t) * 2.4, -0.28, 0.28) - px * 0.1;
    camera.rotation.z = damp(camera.rotation.z, bank, 2.5, dt);
  });

  return null;
}

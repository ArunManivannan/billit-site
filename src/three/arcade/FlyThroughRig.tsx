import { useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";

// Drives the camera down the arcade aisle as the page scrolls — the core
// "flying through a place" interaction. Robust to Lenis being off: reads the
// real document scroll. Pointer adds a look-around parallax and a subtle bank.
const START_Z = 20;
const END_Z = -62;
// Fraction of the page over which the flight happens; after this the camera
// parks just past the last portal so pricing / FAQ / CTA sit in calm space.
const FLIGHT = 0.62;

export function FlyThroughRig() {
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, -0.4, 0));

  useFrame((_, dt) => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : scrollStore.progress;
    const flight = Math.min(1, progress / FLIGHT); // 0..1 over the flight, then holds

    const targetZ = START_Z + (END_Z - START_Z) * flight;
    const px = scrollStore.pointerX;
    const py = scrollStore.pointerY;

    // gentle sinusoidal drift so the flight feels hand-flown, not on rails
    const driftX = Math.sin(flight * Math.PI * 3) * 1.1;

    camera.position.x = damp(camera.position.x, driftX + px * 2.4, 2.5, dt);
    camera.position.y = damp(camera.position.y, 0.5 - py * 1.2, 2.5, dt);
    camera.position.z = damp(camera.position.z, targetZ, 3.5, dt);

    // look a little further down the aisle, biased by the pointer
    const lt = look.current;
    lt.x = damp(lt.x, px * 4, 2.5, dt);
    lt.y = damp(lt.y, -0.3 - py * 1.5, 2.5, dt);
    lt.z = camera.position.z - 14;
    camera.lookAt(lt);

    // subtle bank into the drift
    camera.rotation.z = damp(camera.rotation.z, -px * 0.12 - Math.cos(flight * Math.PI * 3) * 0.03, 2.5, dt);
  });

  return null;
}

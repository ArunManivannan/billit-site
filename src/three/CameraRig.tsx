import { useThree, useFrame } from "@react-three/fiber";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";

// Gently drifts the camera with scroll + pointer parallax. Kept subtle so the
// DOM content layered above stays readable — the "travel" is felt, not jarring.
export function CameraRig() {
  const { camera } = useThree();

  useFrame((_, dt) => {
    const p = scrollStore.progress;
    // Slow dolly + rise as the visitor moves down the page.
    const targetZ = 6.2 - p * 1.4;
    const targetY = 0.4 + p * 1.6;

    // Pointer parallax.
    const px = scrollStore.pointerX * 0.6;
    const py = -scrollStore.pointerY * 0.4;

    camera.position.x = damp(camera.position.x, px, 3, dt);
    camera.position.y = damp(camera.position.y, targetY + py, 3, dt);
    camera.position.z = damp(camera.position.z, targetZ, 3, dt);
    camera.lookAt(0, 0.3 + p * 1.2, 0);
  });

  return null;
}

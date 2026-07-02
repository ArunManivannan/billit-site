import { useThree, useFrame } from "@react-three/fiber";
import { scrollStore } from "@/lib/scrollStore";
import { damp } from "@/lib/utils";

// Cinematic hero camera: as you scroll the first screen the camera flies IN
// through the core and pans sideways, then rises away — a real "moving through
// space" push rather than a static backdrop. Also parallaxes to the pointer.
export function CameraRig() {
  const { camera } = useThree();

  useFrame((_, dt) => {
    const vh = typeof window !== "undefined" ? window.innerHeight || 800 : 800;
    const y = typeof window !== "undefined" ? window.scrollY || 0 : 0;
    const hp = Math.min(1, y / vh); // 0..1 across the first viewport

    const targetZ = 6.4 - hp * 3.4; // dolly in through the scene
    const targetY = 0.4 + hp * 2.4; // rise up and over
    const targetX = Math.sin(hp * Math.PI) * 1.7 + scrollStore.pointerX * 0.75; // sweep + parallax
    const py = -scrollStore.pointerY * 0.5;

    camera.position.x = damp(camera.position.x, targetX, 3, dt);
    camera.position.y = damp(camera.position.y, targetY + py, 3, dt);
    camera.position.z = damp(camera.position.z, targetZ, 3, dt);
    camera.lookAt(0, 0.1 + hp * 1.6, 0);
  });

  return null;
}

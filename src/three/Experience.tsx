import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { ArcadeWorld } from "./arcade/ArcadeWorld";
import { FlyThroughRig } from "./arcade/FlyThroughRig";
import { Particles } from "./Particles";
import { Effects } from "./Effects";
import { isMobile } from "@/lib/device";

// Full-viewport, fixed cinematic backdrop: one neon arcade the visitor flies
// through as they scroll. Stays visible the whole way (no fade) — the content
// sections carry their own scrims for readability.
export function Experience() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas
        dpr={isMobile ? [1, 1.3] : [1, 1.75]}
        gl={{ antialias: !isMobile, powerPreference: "high-performance", alpha: false }}
        camera={{ position: [0, 0.5, 20], fov: 60 }}
        onCreated={({ scene, gl }) => {
          scene.fog = new THREE.FogExp2("#06050d", 0.026);
          gl.setClearColor("#06050d", 1);
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.25} />
          <ArcadeWorld />
          <Particles count={isMobile ? 250 : 700} />
          <FlyThroughRig />
          <Effects />
        </Suspense>
      </Canvas>
      {/* soft top+bottom vignette to seat the UI */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,5,13,0.75) 0%, rgba(6,5,13,0) 22%, rgba(6,5,13,0) 72%, rgba(6,5,13,0.9) 100%)",
        }}
      />
    </div>
  );
}

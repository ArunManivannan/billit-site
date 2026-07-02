import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { Core } from "./Core";
import { NeonGrid } from "./NeonGrid";
import { Particles } from "./Particles";
import { Effects } from "./Effects";

// The full-viewport 3D backdrop. Fixed behind the DOM content, pointer-events
// disabled so the page scrolls/clicks normally over it. The whole layer fades
// to a calm, low opacity once the visitor scrolls past the hero, so the vivid
// core never competes with the content sections below.
export function Experience() {
  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, vh * 0.7, vh * 1.15], [1, 1, 0.16]);

  return (
    <motion.div className="fixed inset-0 -z-10 pointer-events-none" style={{ opacity }}>
      <Canvas
        dpr={[1, 1.8]}
        gl={{ antialias: true, powerPreference: "high-performance", alpha: false }}
        camera={{ position: [0, 0.4, 6.2], fov: 42 }}
        onCreated={({ scene, gl }) => {
          scene.fog = new THREE.FogExp2("#05050a", 0.055);
          gl.setClearColor("#05050a", 1);
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <pointLight position={[6, 5, 6]} intensity={40} color="#818cf8" distance={40} />
          <pointLight position={[-6, -2, -4]} intensity={30} color="#e879f9" distance={40} />
          <pointLight position={[0, 3, -6]} intensity={20} color="#22d3ee" distance={40} />

          <Core />
          <NeonGrid />
          <Particles />

          <CameraRig />
          <Effects />
        </Suspense>
      </Canvas>
      {/* Readability veil so foreground copy always has contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(5,5,10,0) 42%, rgba(5,5,10,0.5) 100%)",
        }}
      />
    </motion.div>
  );
}

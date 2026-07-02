import { Canvas } from "@react-three/fiber";
import { View, Preload } from "@react-three/drei";
import { isMobile } from "@/lib/device";

// One transparent, full-viewport WebGL canvas that hosts every per-feature 3D
// object. Each <View> elsewhere in the page scissors its object to a tracked
// DOM box, so we get many "3D windows" from a single renderer. It sits above
// the content but is pointer-events:none, so scrolling/clicks pass straight
// through — the objects still react to the pointer via the global scroll store.
export function ViewsCanvas() {
  return (
    <Canvas
      className="!fixed inset-0 z-20 pointer-events-none"
      dpr={isMobile ? [1, 1.3] : [1, 1.8]}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: "high-performance" }}
      eventSource={typeof document !== "undefined" ? document.body : undefined}
      eventPrefix="client"
      style={{ position: "fixed" }}
    >
      <View.Port />
      <Preload all />
    </Canvas>
  );
}

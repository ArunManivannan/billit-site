import { EffectComposer, Bloom, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Vector2 } from "three";
import { isMobile } from "@/lib/device";

// Cinematic neon grade: bloom on the emissive portals/screens + a vignette.
// Chromatic aberration is desktop-only (an extra pass we skip on mobile).
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={isMobile ? 0.9 : 1.15}
        luminanceThreshold={0.24}
        luminanceSmoothing={0.9}
        mipmapBlur
        radius={isMobile ? 0.6 : 0.75}
      />
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new Vector2(isMobile ? 0 : 0.0004, isMobile ? 0 : 0.0004)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette eskil={false} offset={0.2} darkness={0.92} />
    </EffectComposer>
  );
}

import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
  DepthOfField,
  Noise,
  HueSaturation,
  BrightnessContrast,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Vector2 } from "three";
import { isMobile } from "@/lib/device";

// Cinematic neon grade. Desktop gets the full stack — depth-of-field for real
// tunnel depth, bloom, a gentle colour grade, film grain and a lens vignette.
// Mobile keeps only the cheap, high-value effects (bloom + grade + vignette).
export function Effects() {
  return (
    <EffectComposer multisampling={0}>
      {!isMobile ? (
        <DepthOfField focusDistance={0.015} focalLength={0.035} bokehScale={1.6} height={480} />
      ) : (
        <></>
      )}
      <Bloom
        intensity={isMobile ? 0.9 : 1.15}
        luminanceThreshold={0.24}
        luminanceSmoothing={0.9}
        mipmapBlur
        radius={isMobile ? 0.6 : 0.75}
      />
      <BrightnessContrast brightness={-0.02} contrast={0.08} />
      <HueSaturation saturation={0.1} hue={0.0} />
      {!isMobile ? (
        <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.055} />
      ) : (
        <></>
      )}
      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={new Vector2(isMobile ? 0 : 0.0004, isMobile ? 0 : 0.0004)}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette eskil={false} offset={0.18} darkness={0.95} />
    </EffectComposer>
  );
}

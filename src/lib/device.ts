// Coarse "is this a phone-class device" check, evaluated once. Used to dial back
// the heaviest WebGL work (reflections, bloom, pixel ratio, particle counts) so
// the 3D scenes stay smooth on mobile GPUs.
export const isMobile =
  typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches;

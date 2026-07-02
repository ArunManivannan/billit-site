// A tiny module-level store shared between the DOM (Lenis) and the R3F canvas.
// Lenis writes here on every scroll frame; the 3D scene reads it inside useFrame.
export const scrollStore = {
  progress: 0, // 0..1 over the whole page
  velocity: 0,
  y: 0,
  // Normalised pointer position, -1..1, for camera parallax.
  pointerX: 0,
  pointerY: 0,
};

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollStore.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}

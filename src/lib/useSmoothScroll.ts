import { useEffect } from "react";
import Lenis from "lenis";
import { scrollStore } from "./scrollStore";

// Boots Lenis momentum scrolling and mirrors progress into the shared store
// so the 3D canvas can react to it. Respects reduced-motion.
export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    lenis.on("scroll", (e: { scroll: number; velocity: number; progress: number }) => {
      scrollStore.progress = e.progress;
      scrollStore.velocity = e.velocity;
      scrollStore.y = e.scroll;
    });

    let raf = 0;
    function loop(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}

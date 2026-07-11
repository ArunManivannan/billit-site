import { useEffect } from "react";
import Lenis from "lenis";
import { scrollStore } from "./scrollStore";

// Boots Lenis momentum scrolling and mirrors progress into the shared store so
// the 3D canvas can react to it. Also makes every in-page "#anchor" link
// smooth-scroll to its section. Respects reduced-motion.
export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Delegated handler so all current & future #anchor links just work.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -70, duration: 1.2 });
      else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
    };
    document.addEventListener("click", onClick);

    if (reduced) {
      return () => document.removeEventListener("click", onClick);
    }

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
      document.removeEventListener("click", onClick);
    };
  }, []);
}

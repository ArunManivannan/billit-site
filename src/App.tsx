import { useEffect, useState } from "react";
import { useSmoothScroll } from "./lib/useSmoothScroll";
import { Experience } from "./three/Experience";
import { ViewsCanvas } from "./three/ViewsCanvas";
import { Intro } from "./components/Intro";
import { Cursor } from "./components/Cursor";
import { SoundToggle } from "./components/SoundToggle";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
import { LivePreview } from "./sections/LivePreview";
import { Features } from "./sections/Features";
import { Modules } from "./sections/Modules";
import { Pricing } from "./sections/Pricing";
import { FAQ } from "./sections/FAQ";
import { CTA } from "./sections/CTA";
import { Footer } from "./components/Footer";

export function App() {
  useSmoothScroll();

  // Defer the heavy WebGL canvases by a beat so the intro paints & animates
  // smoothly before the 3D scene compiles (which blocks the main thread).
  const [mount3D, setMount3D] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMount3D(true), 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <Intro />
      <Cursor />

      {/* Fixed cinematic arcade you fly through as you scroll */}
      {mount3D && <Experience />}

      {/* Foreground content scrolls over the world */}
      <div className="relative z-0">
        <Nav />
        <main>
          {/* Transparent — the arcade shows through here */}
          <Hero />
          <Marquee />
          <Features />

          {/* Solid dark backdrop — the arcade never bleeds a wash into the
              "arrived" business sections. A gradient blends the seam. */}
          <div className="relative bg-[#05050a]">
            <div className="pointer-events-none absolute inset-x-0 -top-40 h-40 bg-gradient-to-b from-transparent to-[#05050a]" />
            <LivePreview />
            <Modules />
            <Pricing />
            <FAQ />
            <CTA />
          </div>
        </main>
        <Footer />
      </div>

      {/* Per-feature interactive 3D objects, scissored to their columns */}
      {mount3D && <ViewsCanvas />}

      <SoundToggle />
    </>
  );
}

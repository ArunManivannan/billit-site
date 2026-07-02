import { useSmoothScroll } from "./lib/useSmoothScroll";
import { Experience } from "./three/Experience";
import { ViewsCanvas } from "./three/ViewsCanvas";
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

  return (
    <>
      {/* Fixed cinematic arcade you fly through as you scroll */}
      <Experience />

      {/* Foreground content scrolls over the world */}
      <div className="relative z-0">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Features />
          <LivePreview />
          <Modules />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>

      {/* Per-feature interactive 3D objects, scissored to their columns */}
      <ViewsCanvas />
    </>
  );
}

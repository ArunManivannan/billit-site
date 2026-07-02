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
      {/* Fixed cinematic 3D backdrop (fades out past the hero) */}
      <Experience />

      {/* Foreground content scrolls over the canvas */}
      <div className="relative z-0">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <LivePreview />
          <Features />
          <Modules />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>

      {/* Per-feature 3D objects, scissored to their sections, layered on top
          (pointer-events:none so scroll passes through). */}
      <ViewsCanvas />
    </>
  );
}

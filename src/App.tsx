import { useSmoothScroll } from "./lib/useSmoothScroll";
import { Experience } from "./three/Experience";
import { Nav } from "./components/Nav";
import { Hero } from "./sections/Hero";
import { Marquee } from "./sections/Marquee";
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
      {/* Fixed 3D backdrop */}
      <Experience />

      {/* Foreground content scrolls over the canvas */}
      <div className="relative">
        <Nav />
        <main>
          <Hero />
          <Marquee />
          <Features />
          <Modules />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </>
  );
}

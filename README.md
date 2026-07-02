# Billit — Marketing Website

An immersive, 3D-interactive promotional site for **Billit**, the operating system for
modern game centers (PS5 lounges & arcades). Built to match the Billit app's brand and to
showcase its modules: station billing, café POS, memberships, tournaments, WhatsApp
automation, analytics and more.

## Stack

- **Vite 7** + **React 19** + **TypeScript**
- **React Three Fiber** + **drei** + **postprocessing** — the WebGL hero/backdrop
  (neon energy core, orbiting rings, synthwave grid, particles, bloom)
- **Lenis** — momentum smooth-scrolling
- **Framer Motion** — scroll-triggered reveals & micro-interactions
- **Tailwind CSS v4** — styling with brand tokens mirrored from the app
- **lucide-react** — icons

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:5180
```

## Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the Vite dev server            |
| `pnpm build`     | Type-check + production build (dist) |
| `pnpm preview`   | Preview the production build         |
| `pnpm typecheck` | Type-check only                      |

## Structure

```
src/
  three/        R3F scene: Experience, Core, NeonGrid, Particles, CameraRig, Effects
  sections/     Page sections: Hero, Marquee, Features, Modules, Pricing, FAQ, CTA
    mocks/      App-style UI mockups (station board, café, WhatsApp, analytics, membership)
  components/   Nav, Footer, BillitLogo, Reveal, ui primitives
  lib/          Smooth-scroll hook, shared scroll store, utils
```

## Brand & content notes

- Palette, logo and the "B" mark are copied 1:1 from the Billit app for fidelity.
- Pricing (Basic ₹499 · Pro ₹999 · Premium ₹1,499, 30-day trial) mirrors the app's
  `entitlements.ts` source of truth — update here whenever the app's plans change.
- The 3D backdrop fades to a low opacity past the hero so content sections stay readable.
- Respects `prefers-reduced-motion` (disables smooth-scroll and heavy animation).

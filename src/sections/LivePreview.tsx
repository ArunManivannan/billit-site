import { Reveal } from "@/components/Reveal";
import { GlassCard, Eyebrow } from "@/components/ui";
import { StationBoardMock } from "./mocks/StationBoardMock";
import { CafeMock, AnalyticsMock } from "./mocks/MoreMocks";

// A framed "real product" band so the live, ticking dashboard UI stays a
// highlight even though the feature rows below lead with 3D.
export function LivePreview() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Live product</Eyebrow>
        <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
          This is your floor, in real time
        </h2>
        <p className="mt-4 text-white/60">
          Timers tick, tabs add up, revenue updates — no refresh, no spreadsheets.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-12">
        <div className="relative">
          <div className="pointer-events-none absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-indigo-600/15 via-violet-600/10 to-fuchsia-600/15 blur-3xl" />
          <GlassCard className="relative p-4 sm:p-6">
            {/* window chrome */}
            <div className="mb-4 flex items-center gap-1.5 px-1">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-white/40">Billit · Pixel Arena</span>
            </div>
            <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
              <GlassCard className="p-4">
                <StationBoardMock />
              </GlassCard>
              <div className="grid gap-4">
                <GlassCard className="p-4">
                  <CafeMock />
                </GlassCard>
                <GlassCard className="p-4">
                  <AnalyticsMock />
                </GlassCard>
              </div>
            </div>
          </GlassCard>
        </div>
      </Reveal>
    </section>
  );
}

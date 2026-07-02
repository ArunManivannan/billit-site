import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassCard, Eyebrow } from "@/components/ui";
import { cn } from "@/lib/utils";
import { StationBoardMock } from "./mocks/StationBoardMock";
import { CafeMock, WhatsappMock, AnalyticsMock, MembershipMock } from "./mocks/MoreMocks";

type Block = {
  id: string;
  tag: string;
  title: string;
  copy: string;
  points: string[];
  mock: ReactNode;
  glow: string;
};

const BLOCKS: Block[] = [
  {
    id: "station-billing",
    tag: "Station billing",
    title: "Every console, every minute, billed to the second",
    copy: "Start a session with one tap. Billit runs the clock, applies your rate card, and the live board shows exactly what each station is earning — so nothing walks out unbilled.",
    points: ["Timed & fixed-slot sessions", "Per-console rate cards & happy hours", "Live floor board with running totals"],
    mock: <StationBoardMock />,
    glow: "from-indigo-500/25",
  },
  {
    id: "cafe",
    tag: "Café POS",
    title: "Snacks and drinks land straight on the tab",
    copy: "Add food and beverages to any active station in seconds. One combined bill at checkout, real-time stock deduction, zero double-entry.",
    points: ["Add items to a live station tab", "Combined session + café billing", "Inventory that updates itself"],
    mock: <CafeMock />,
    glow: "from-fuchsia-500/25",
  },
  {
    id: "membership",
    tag: "Loyalty & memberships",
    title: "Turn first-timers into regulars",
    copy: "Digital stamp cards, membership tiers and packages that reward repeat play — all tracked automatically, no punch cards, no spreadsheets.",
    points: ["Digital loyalty stamps & rewards", "Membership plans & prepaid packages", "Tournaments to fill quiet hours"],
    mock: <MembershipMock />,
    glow: "from-violet-500/25",
  },
  {
    id: "whatsapp",
    tag: "WhatsApp automation",
    title: "Bring players back — automatically",
    copy: "Billit knows who hasn’t visited in a while and nudges them on WhatsApp with the right offer, at the right time. Set it once, watch rebookings climb.",
    points: ["Win-back & birthday campaigns", "Booking confirmations & reminders", "Templates in Tamil, Hindi & English"],
    mock: <WhatsappMock />,
    glow: "from-emerald-500/20",
  },
  {
    id: "analytics",
    tag: "Analytics",
    title: "Know your numbers without the math",
    copy: "Revenue, peak hours, top stations, staff performance — Billit turns every session into insight so you can price smarter and staff tighter.",
    points: ["Daily / weekly / yearly revenue", "Peak-hour & utilisation heatmaps", "Staff attendance & salary calculator"],
    mock: <AnalyticsMock />,
    glow: "from-cyan-500/20",
  },
];

function FeatureRow({ block, flip }: { block: Block; flip: boolean }) {
  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
      <Reveal className={cn("order-2", flip ? "md:order-2" : "md:order-1")}>
        <Eyebrow>{block.tag}</Eyebrow>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{block.title}</h3>
        <p className="mt-4 text-white/65">{block.copy}</p>
        <ul className="mt-6 space-y-3">
          {block.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-white/80">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Check className="h-3 w-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        delay={0.1}
        className={cn("order-1 relative", flip ? "md:order-1" : "md:order-2")}
      >
        <div className={cn("absolute -inset-6 rounded-[2rem] bg-gradient-to-br to-transparent blur-2xl", block.glow)} />
        <GlassCard className="relative p-5">{block.mock}</GlassCard>
      </Reveal>
    </div>
  );
}

export function Features() {
  return (
    <section id="features" className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>The platform</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
          One dashboard for the whole floor
        </h2>
        <p className="mt-4 text-lg text-white/60">
          From the moment a player walks in to the WhatsApp that brings them back — Billit handles it.
        </p>
      </Reveal>

      <div className="mt-20 space-y-24 sm:space-y-32">
        {BLOCKS.map((b, i) => (
          <FeatureRow key={b.id} block={b} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

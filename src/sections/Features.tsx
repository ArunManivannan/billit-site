import type { ReactNode, ComponentType } from "react";
import { Check } from "lucide-react";
import { View } from "@react-three/drei";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/lib/utils";
import { FeatureStage } from "@/three/FeatureStage";
import { Controller, CoffeeCup, LoyaltyCard, ChatPhone, BarChart3D } from "@/three/objects";

type Block = {
  id: string;
  tag: string;
  title: string;
  copy: string;
  points: string[];
  Obj: ComponentType;
  accent: string;
  accent2: string;
  spin?: number;
  sway?: boolean;
  glow: string;
  chip: ReactNode;
};

function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute z-10 rounded-xl border border-white/10 bg-[#0a0a14]/70 px-3.5 py-2.5 backdrop-blur-md",
        "shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

const BLOCKS: Block[] = [
  {
    id: "station-billing",
    tag: "Station billing",
    title: "Every console, every minute, billed to the second",
    copy: "Start a session with one tap. Billit runs the clock, applies your rate card, and the live board shows exactly what each station is earning — so nothing walks out unbilled.",
    points: ["Timed & fixed-slot sessions", "Per-console rate cards & happy hours", "Live floor board with running totals"],
    Obj: Controller,
    accent: "#7c3aed",
    accent2: "#22d3ee",
    sway: true,
    glow: "from-indigo-500/30",
    chip: (
      <Chip className="bottom-6 left-2">
        <div className="text-[10px] uppercase tracking-wider text-white/40">Arena 01 · live</div>
        <div className="font-mono text-lg font-semibold tabular-nums text-white">01:24:43</div>
        <div className="text-xs font-semibold text-emerald-300">₹212 running</div>
      </Chip>
    ),
  },
  {
    id: "cafe",
    tag: "Café POS",
    title: "Snacks and drinks land straight on the tab",
    copy: "Add food and beverages to any active station in seconds. One combined bill at checkout, real-time stock deduction, zero double-entry.",
    points: ["Add items to a live station tab", "Combined session + café billing", "Inventory that updates itself"],
    Obj: CoffeeCup,
    accent: "#a855f7",
    accent2: "#f59e0b",
    sway: true,
    glow: "from-fuchsia-500/30",
    chip: (
      <Chip className="right-3 top-8">
        <div className="text-[10px] uppercase tracking-wider text-white/40">Order #A-214</div>
        <div className="text-sm font-semibold text-white">4 items · ₹785</div>
        <div className="text-xs text-white/50">→ Arena 02 tab</div>
      </Chip>
    ),
  },
  {
    id: "membership",
    tag: "Loyalty & memberships",
    title: "Turn first-timers into regulars",
    copy: "Digital stamp cards, membership tiers and packages that reward repeat play — all tracked automatically, no punch cards, no spreadsheets.",
    points: ["Digital loyalty stamps & rewards", "Membership plans & prepaid packages", "Tournaments to fill quiet hours"],
    Obj: LoyaltyCard,
    accent: "#6366f1",
    accent2: "#e879f9",
    sway: true,
    glow: "from-violet-500/30",
    chip: (
      <Chip className="bottom-8 right-3">
        <div className="text-[10px] uppercase tracking-wider text-white/40">Elite member</div>
        <div className="text-sm font-semibold text-white">6 / 8 stamps</div>
        <div className="text-xs text-emerald-300">2 to a free hour</div>
      </Chip>
    ),
  },
  {
    id: "whatsapp",
    tag: "WhatsApp automation",
    title: "Bring players back — automatically",
    copy: "Billit knows who hasn’t visited in a while and nudges them on WhatsApp with the right offer, at the right time. Set it once, watch rebookings climb.",
    points: ["Win-back & birthday campaigns", "Booking confirmations & reminders", "Templates in Tamil, Hindi & English"],
    Obj: ChatPhone,
    accent: "#34d399",
    accent2: "#22d3ee",
    sway: true,
    glow: "from-emerald-500/25",
    chip: (
      <Chip className="left-2 top-10">
        <div className="text-[10px] uppercase tracking-wider text-white/40">Win-back sent</div>
        <div className="text-sm font-semibold text-white">214 members</div>
        <div className="text-xs text-emerald-300">38% rebooked</div>
      </Chip>
    ),
  },
  {
    id: "analytics",
    tag: "Analytics",
    title: "Know your numbers without the math",
    copy: "Revenue, peak hours, top stations, staff performance — Billit turns every session into insight so you can price smarter and staff tighter.",
    points: ["Daily / weekly / yearly revenue", "Peak-hour & utilisation heatmaps", "Staff attendance & salary calculator"],
    Obj: BarChart3D,
    accent: "#22d3ee",
    accent2: "#a855f7",
    sway: true,
    glow: "from-cyan-500/25",
    chip: (
      <Chip className="right-3 top-6">
        <div className="text-[10px] uppercase tracking-wider text-white/40">This week</div>
        <div className="text-sm font-semibold text-white">₹86,400</div>
        <div className="text-xs font-semibold text-emerald-300">▲ 23%</div>
      </Chip>
    ),
  },
];

function FeatureRow({ block, flip }: { block: Block; flip: boolean }) {
  const { Obj } = block;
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

      <Reveal delay={0.1} className={cn("order-1", flip ? "md:order-1" : "md:order-2")}>
        <div className="relative mx-auto aspect-square w-full max-w-[440px]">
          {/* glow */}
          <div className={cn("absolute inset-6 rounded-full bg-gradient-to-br to-transparent blur-3xl", block.glow)} />
          {/* 3D stage */}
          <View className="absolute inset-0 h-full w-full">
            <FeatureStage accent={block.accent} accent2={block.accent2} spin={block.spin} sway={block.sway}>
              <Obj />
            </FeatureStage>
          </View>
          {/* floating product chip */}
          {block.chip}
        </div>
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
          Grab any object below and it moves with you.
        </p>
      </Reveal>

      <div className="mt-16 space-y-24 sm:space-y-32">
        {BLOCKS.map((b, i) => (
          <FeatureRow key={b.id} block={b} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}

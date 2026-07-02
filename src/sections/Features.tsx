import { useRef, type ComponentType } from "react";
import { Check } from "lucide-react";
import { View } from "@react-three/drei";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/lib/utils";
import { FeatureStage } from "@/three/FeatureStage";
import { Controller, SnackCombo, RewardMedal, ChatPhone, BarChart3D } from "@/three/objects";

type Block = {
  id: string;
  tag: string;
  title: string;
  copy: string;
  points: string[];
  metric: { label: string; value: string; sub: string };
  Obj: ComponentType;
  accent: string;
  accent2: string;
  align: "left" | "right";
};

const BLOCKS: Block[] = [
  {
    id: "station-billing",
    tag: "Station billing",
    title: "Every console, every minute, billed to the second",
    copy: "Start a session with one tap. Billit runs the clock, applies your rate card, and the live board shows exactly what each station is earning — so nothing walks out unbilled.",
    points: ["Timed & fixed-slot sessions", "Per-console rate cards & happy hours", "Live floor board with running totals"],
    metric: { label: "Arena 01 · live", value: "01:24:43", sub: "₹212 running" },
    Obj: Controller,
    accent: "#7c3aed",
    accent2: "#22d3ee",
    align: "left",
  },
  {
    id: "cafe",
    tag: "Café POS",
    title: "Snacks and drinks land straight on the tab",
    copy: "Add food and beverages to any active station in seconds. One combined bill at checkout, real-time stock deduction, zero double-entry.",
    points: ["Add items to a live station tab", "Combined session + café billing", "Inventory that updates itself"],
    metric: { label: "Order #A-214", value: "₹785", sub: "4 items → Arena 02" },
    Obj: SnackCombo,
    accent: "#a855f7",
    accent2: "#f59e0b",
    align: "right",
  },
  {
    id: "membership",
    tag: "Loyalty & memberships",
    title: "Turn first-timers into regulars",
    copy: "Digital stamp cards, membership tiers and packages that reward repeat play — all tracked automatically, no punch cards, no spreadsheets.",
    points: ["Digital loyalty stamps & rewards", "Membership plans & prepaid packages", "Tournaments to fill quiet hours"],
    metric: { label: "Elite member", value: "6 / 8 stamps", sub: "2 to a free hour" },
    Obj: RewardMedal,
    accent: "#6366f1",
    accent2: "#e879f9",
    align: "left",
  },
  {
    id: "whatsapp",
    tag: "WhatsApp automation",
    title: "Bring players back — automatically",
    copy: "Billit knows who hasn’t visited in a while and nudges them on WhatsApp with the right offer, at the right time. Set it once, watch rebookings climb.",
    points: ["Win-back & birthday campaigns", "Booking confirmations & reminders", "Templates in Tamil, Hindi & English"],
    metric: { label: "Win-back sent", value: "214 members", sub: "38% rebooked" },
    Obj: ChatPhone,
    accent: "#34d399",
    accent2: "#22d3ee",
    align: "right",
  },
  {
    id: "analytics",
    tag: "Analytics",
    title: "Know your numbers without the math",
    copy: "Revenue, peak hours, top stations, staff performance — Billit turns every session into insight so you can price smarter and staff tighter.",
    points: ["Daily / weekly / yearly revenue", "Peak-hour & utilisation heatmaps", "Staff attendance & salary calculator"],
    metric: { label: "This week", value: "₹86,400", sub: "▲ 23% vs last" },
    Obj: BarChart3D,
    accent: "#22d3ee",
    accent2: "#a855f7",
    align: "left",
  },
];

function Metric({ m, accent }: { m: Block["metric"]; accent: string }) {
  return (
    <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3">
      <span className="h-8 w-1 rounded-full" style={{ background: accent, boxShadow: `0 0 12px ${accent}` }} />
      <div>
        <div className="text-[10px] uppercase tracking-wider text-white/45">{m.label}</div>
        <div className="font-mono text-lg font-semibold tabular-nums text-white">{m.value}</div>
      </div>
      <div className="ml-2 text-xs font-semibold text-emerald-300">{m.sub}</div>
    </div>
  );
}

function Caption({ block }: { block: Block }) {
  return (
    <Reveal className="relative">
      {/* scrim guarantees the moving background never fights the copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2rem]"
        style={{
          background: "radial-gradient(120% 100% at 40% 40%, rgba(6,5,13,0.94), rgba(6,5,13,0.6) 55%, transparent 82%)",
          filter: "blur(6px)",
        }}
      />
      <div className="rounded-2xl border border-white/10 bg-[#0a0912]/60 p-7 backdrop-blur-md sm:p-8">
        <Eyebrow>
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: block.accent }} />
          {block.tag}
        </Eyebrow>
        <h3 className="mt-4 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">{block.title}</h3>
        <p className="mt-4 text-white/70">{block.copy}</p>
        <ul className="mt-6 space-y-3">
          {block.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm text-white/85">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Check className="h-3 w-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Metric m={block.metric} accent={block.accent} />
      </div>
    </Reveal>
  );
}

function FeatureRow({ block }: { block: Block }) {
  const { Obj } = block;
  const rowRef = useRef<HTMLDivElement>(null);
  const progRef = useRef(0.5);
  const { scrollYProgress } = useScroll({ target: rowRef, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progRef.current = v;
  });

  const object = (
    <motion.div
      className={cn("relative order-1", block.align === "left" ? "md:order-2" : "md:order-1")}
    >
      <div className="relative mx-auto aspect-square w-full max-w-[440px]">
        <div className="absolute inset-8 rounded-full bg-gradient-to-br to-transparent blur-3xl" style={{ background: `radial-gradient(circle, ${block.accent}44, transparent 70%)` }} />
        <View className="absolute inset-0 h-full w-full md:pointer-events-auto">
          <FeatureStage accent={block.accent} accent2={block.accent2} progRef={progRef}>
            <Obj />
          </FeatureStage>
        </View>
      </div>
    </motion.div>
  );

  return (
    <div
      id={block.id}
      ref={rowRef}
      className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:gap-14 scroll-mt-20"
    >
      <div className={cn("order-2", block.align === "left" ? "md:order-1" : "md:order-2")}>
        <Caption block={block} />
      </div>
      {object}
    </div>
  );
}

export function Features() {
  return (
    <div id="features" className="relative z-10">
      <div className="relative mx-auto max-w-2xl px-5 pt-24 pb-10 text-center sm:pt-32">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[320px] w-[720px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
          style={{ background: "radial-gradient(ellipse, rgba(6,5,13,0.85), transparent 70%)", filter: "blur(20px)" }}
        />
        <Reveal>
          <Eyebrow>The platform</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Step inside the arcade
          </h2>
          <p className="mt-4 text-lg text-white/65">
            Scroll to walk the floor — and grab any object to spin it.
          </p>
        </Reveal>
      </div>

      <div className="space-y-8 sm:space-y-16">
        {BLOCKS.map((b) => (
          <FeatureRow key={b.id} block={b} />
        ))}
      </div>
    </div>
  );
}

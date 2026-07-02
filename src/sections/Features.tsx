import { Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/lib/utils";

type Block = {
  id: string;
  tag: string;
  title: string;
  copy: string;
  points: string[];
  metric: { label: string; value: string; sub: string };
  align: "left" | "right";
  accent: string;
};

const BLOCKS: Block[] = [
  {
    id: "station-billing",
    tag: "Station billing",
    title: "Every console, every minute, billed to the second",
    copy: "Start a session with one tap. Billit runs the clock, applies your rate card, and the live board shows exactly what each station is earning — so nothing walks out unbilled.",
    points: ["Timed & fixed-slot sessions", "Per-console rate cards & happy hours", "Live floor board with running totals"],
    metric: { label: "Arena 01 · live", value: "01:24:43", sub: "₹212 running" },
    align: "left",
    accent: "#7c3aed",
  },
  {
    id: "cafe",
    tag: "Café POS",
    title: "Snacks and drinks land straight on the tab",
    copy: "Add food and beverages to any active station in seconds. One combined bill at checkout, real-time stock deduction, zero double-entry.",
    points: ["Add items to a live station tab", "Combined session + café billing", "Inventory that updates itself"],
    metric: { label: "Order #A-214", value: "₹785", sub: "4 items → Arena 02" },
    align: "right",
    accent: "#a855f7",
  },
  {
    id: "membership",
    tag: "Loyalty & memberships",
    title: "Turn first-timers into regulars",
    copy: "Digital stamp cards, membership tiers and packages that reward repeat play — all tracked automatically, no punch cards, no spreadsheets.",
    points: ["Digital loyalty stamps & rewards", "Membership plans & prepaid packages", "Tournaments to fill quiet hours"],
    metric: { label: "Elite member", value: "6 / 8 stamps", sub: "2 to a free hour" },
    align: "left",
    accent: "#6366f1",
  },
  {
    id: "whatsapp",
    tag: "WhatsApp automation",
    title: "Bring players back — automatically",
    copy: "Billit knows who hasn’t visited in a while and nudges them on WhatsApp with the right offer, at the right time. Set it once, watch rebookings climb.",
    points: ["Win-back & birthday campaigns", "Booking confirmations & reminders", "Templates in Tamil, Hindi & English"],
    metric: { label: "Win-back sent", value: "214 members", sub: "38% rebooked" },
    align: "right",
    accent: "#34d399",
  },
  {
    id: "analytics",
    tag: "Analytics",
    title: "Know your numbers without the math",
    copy: "Revenue, peak hours, top stations, staff performance — Billit turns every session into insight so you can price smarter and staff tighter.",
    points: ["Daily / weekly / yearly revenue", "Peak-hour & utilisation heatmaps", "Staff attendance & salary calculator"],
    metric: { label: "This week", value: "₹86,400", sub: "▲ 23% vs last" },
    align: "left",
    accent: "#22d3ee",
  },
];

function Metric({ m, accent }: { m: Block["metric"]; accent: string }) {
  return (
    <div className="mt-6 inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
      <span className="h-8 w-1 rounded-full" style={{ background: accent, boxShadow: `0 0 12px ${accent}` }} />
      <div>
        <div className="text-[10px] uppercase tracking-wider text-white/40">{m.label}</div>
        <div className="font-mono text-lg font-semibold tabular-nums text-white">{m.value}</div>
      </div>
      <div className="ml-2 text-xs font-semibold text-emerald-300">{m.sub}</div>
    </div>
  );
}

function FeatureCaption({ block }: { block: Block }) {
  return (
    <section
      id={block.id}
      className={cn(
        "relative flex min-h-[88vh] items-center px-5",
        block.align === "left" ? "justify-start" : "justify-end",
      )}
    >
      <Reveal className="relative w-full max-w-lg">
        {/* scrim so copy is readable over the moving world */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem]"
          style={{
            background: "radial-gradient(120% 100% at 40% 40%, rgba(6,5,13,0.92), rgba(6,5,13,0.55) 55%, transparent 80%)",
            filter: "blur(6px)",
          }}
        />
        <div className="rounded-2xl border border-white/10 bg-[#0a0912]/55 p-7 backdrop-blur-md sm:p-8">
          <Eyebrow>
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: block.accent }} />
            {block.tag}
          </Eyebrow>
          <h3 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{block.title}</h3>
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
    </section>
  );
}

export function Features() {
  return (
    <div id="features" className="relative z-10">
      <div className="mx-auto max-w-2xl px-5 pt-24 pb-6 text-center sm:pt-32">
        <Reveal>
          <Eyebrow>The platform</Eyebrow>
          <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
            Step onto the floor
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Keep scrolling to fly through the arcade — every station is a piece of what Billit runs.
          </p>
        </Reveal>
      </div>

      {BLOCKS.map((b) => (
        <FeatureCaption key={b.id} block={b} />
      ))}
    </div>
  );
}

import {
  Gamepad2,
  Coffee,
  CreditCard,
  Trophy,
  MessageCircle,
  BarChart3,
  CalendarClock,
  Boxes,
  Users,
  Clock4,
  Receipt,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassCard, Eyebrow } from "@/components/ui";

const MODULES = [
  { icon: Gamepad2, title: "Station board", desc: "Live view of every console with running timers & totals." },
  { icon: Receipt, title: "Rate cards", desc: "Per-game, per-console pricing with happy-hour rules." },
  { icon: Coffee, title: "Café POS", desc: "Food & drinks billed straight onto the session tab." },
  { icon: Boxes, title: "Inventory", desc: "Stock that deducts itself as café orders go out." },
  { icon: CreditCard, title: "Memberships", desc: "Tiers, prepaid packages and member-only pricing." },
  { icon: Trophy, title: "Loyalty & tournaments", desc: "Digital stamps, rewards and events that fill quiet hours." },
  { icon: MessageCircle, title: "WhatsApp automation", desc: "Win-backs, reminders & confirmations on autopilot." },
  { icon: CalendarClock, title: "Reservations", desc: "Let players book slots ahead — no double bookings." },
  { icon: BarChart3, title: "Analytics", desc: "Revenue, peak hours and utilisation at a glance." },
  { icon: Users, title: "Staff & roles", desc: "Owner and staff logins with the right permissions." },
  { icon: Clock4, title: "Attendance", desc: "Clock-in tracking with an expected-vs-actual view." },
  { icon: Wallet, title: "Salary calculator", desc: "Turn attendance into payable salary automatically." },
];

export function Modules() {
  return (
    <section id="modules" className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:py-28">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>Everything included</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
          A full stack of modules, one flat price
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Switch on what your center needs today and grow into the rest — no add-ons, no surprises.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {MODULES.map((m, i) => (
          <Reveal key={m.title} delay={(i % 3) * 0.06}>
            <GlassCard className="group h-full p-5 transition-colors hover:border-white/20 hover:bg-white/[0.06]">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-fuchsia-500/25 ring-1 ring-white/10">
                <m.icon className="h-5 w-5 text-indigo-200" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-white">{m.title}</h3>
              <p className="mt-1.5 text-sm text-white/55">{m.desc}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

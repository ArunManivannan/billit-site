import { Check, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Eyebrow, ButtonPrimary, ButtonGhost } from "@/components/ui";
import { cn } from "@/lib/utils";
import { LINKS } from "@/lib/links";

// Prices mirror the app's source of truth (entitlements.ts):
// Basic ₹499 · Pro ₹999 · Premium ₹1,499 — 30-day full-access trial.
type Plan = {
  key: string;
  name: string;
  price: number;
  tagline: string;
  featured?: boolean;
  staff: string;
  whatsapp: string;
  features: string[];
};

const PLANS: Plan[] = [
  {
    key: "basic",
    name: "Basic",
    price: 499,
    tagline: "Get billing under control",
    staff: "Up to 2 staff",
    whatsapp: "200 WhatsApp / month",
    features: ["Station & session billing", "Rate cards & game types", "Customer CRM", "Digital loyalty stamps", "Live station board"],
  },
  {
    key: "pro",
    name: "Pro",
    price: 999,
    tagline: "Run the whole floor",
    featured: true,
    staff: "Up to 5 staff",
    whatsapp: "1,000 WhatsApp / month",
    features: ["Everything in Basic", "Café POS", "Reservations", "WhatsApp automation", "Analytics & insights"],
  },
  {
    key: "premium",
    name: "Premium",
    price: 1499,
    tagline: "Scale with confidence",
    staff: "Unlimited staff",
    whatsapp: "Unlimited WhatsApp",
    features: ["Everything in Pro", "Memberships & packages", "Tournaments", "Inventory management", "Attendance, reports & exports"],
  },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function Pricing() {
  return (
    <section id="pricing" className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow>
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" /> 30-day free trial · full access
        </Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
          Simple pricing that pays for itself
        </h2>
        <p className="mt-4 text-lg text-white/60">
          Try everything free for 30 days. Then pick the plan that fits your floor — billed monthly, cancel anytime.
        </p>
      </Reveal>

      <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <Reveal key={plan.key} delay={i * 0.08}>
            <div
              className={cn(
                "relative flex h-full flex-col rounded-3xl border p-7 transition-transform duration-300",
                plan.featured
                  ? "border-violet-400/40 bg-gradient-to-b from-violet-600/[0.18] to-fuchsia-600/[0.06] shadow-[0_30px_80px_-40px_rgba(124,58,237,0.9)] lg:-translate-y-3"
                  : "border-white/10 bg-white/[0.03]",
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
              <p className="mt-1 text-sm text-white/50">{plan.tagline}</p>
              <div className="mt-5 flex items-end gap-1.5">
                <span className="font-display text-4xl font-bold text-white">{inr(plan.price)}</span>
                <span className="mb-1 text-sm text-white/50">/month</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/70">{plan.staff}</span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1 text-xs text-white/70">{plan.whatsapp}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        plan.featured ? "bg-fuchsia-400/20 text-fuchsia-200" : "bg-emerald-400/15 text-emerald-300",
                      )}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                {plan.featured ? (
                  <ButtonPrimary href={LINKS.signup} className="w-full">
                    Start free trial
                  </ButtonPrimary>
                ) : (
                  <ButtonGhost href={LINKS.signup} className="w-full">
                    Start free trial
                  </ButtonGhost>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8 text-center text-sm text-white/40">
        Prices in INR, exclusive of GST. Secure payments powered by Razorpay.
      </Reveal>
    </section>
  );
}

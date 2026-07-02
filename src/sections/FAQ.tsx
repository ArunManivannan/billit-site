import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Eyebrow } from "@/components/ui";
import { cn } from "@/lib/utils";

const FAQS = [
  {
    q: "Do I need any special hardware?",
    a: "No. Billit runs in any browser — on the counter PC, a tablet at the desk, or your phone. If you can open a website, you can run your center on Billit.",
  },
  {
    q: "What happens after the 30-day free trial?",
    a: "During the trial you get full Premium access so you can try everything. When it ends, pick Basic, Pro or Premium — your data stays exactly where it is. No card is required to start.",
  },
  {
    q: "Can I bill café orders and gaming sessions together?",
    a: "Yes. Add food and drinks to any live station tab and the customer gets one combined bill at checkout, with inventory updated automatically.",
  },
  {
    q: "Does it work for arcades and racing rigs, not just PS5?",
    a: "Absolutely. Set up any console, PC, sim rig or arcade machine as a station, each with its own rate card and pricing rules.",
  },
  {
    q: "How does the WhatsApp automation work?",
    a: "Billit generates ready-to-send WhatsApp messages — win-backs, reminders and confirmations — using wa.me links, so there’s no complex API setup to get started.",
  },
  {
    q: "Is my data safe?",
    a: "Your center’s data is isolated per account, payments are handled securely through Razorpay, and you can export your reports anytime.",
  },
];

function Item({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-left transition-colors hover:bg-white/[0.05]"
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-display text-base font-semibold text-white">{q}</span>
        <Plus className={cn("h-5 w-5 shrink-0 text-indigo-300 transition-transform duration-300", open && "rotate-45")} />
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-sm leading-relaxed text-white/60">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="relative z-10 mx-auto max-w-3xl px-5 py-24 sm:py-28">
      <Reveal className="text-center">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="mt-5 font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
          Everything you might ask
        </h2>
      </Reveal>
      <div className="mt-12 space-y-3">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={(i % 2) * 0.05}>
            <Item q={f.q} a={f.a} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ButtonPrimary } from "@/components/ui";
import { BillitMark } from "@/components/BillitLogo";
import { LINKS } from "@/lib/links";

export function CTA() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-5 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-16">
          {/* Glow backdrop */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-600/25 via-violet-600/15 to-fuchsia-600/25" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-fuchsia-500/30 blur-[100px]" />

          <div className="relative">
            <div className="flex justify-center">
              <BillitMark size={52} className="rounded-[14px] ring-1 ring-white/20" />
            </div>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              Your floor deserves better than a notebook
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Join the game centers running smarter with Billit. Set up in minutes, free for 30 days.
            </p>
            <div className="mt-9 flex justify-center">
              <ButtonPrimary href={LINKS.signup} className="px-8 py-4 text-base">
                Start your free trial <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonPrimary>
            </div>
            <p className="mt-4 text-sm text-white/45">No card required · Cancel anytime</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

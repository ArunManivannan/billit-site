import { motion, type Variants } from "framer-motion";
import { ArrowRight, Gamepad2, Sparkles } from "lucide-react";
import { ButtonPrimary, ButtonGhost, Eyebrow } from "@/components/ui";
import { LINKS } from "@/lib/links";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: EASE } },
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center px-5 pt-24">
      {/* readability scrim directly behind the copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[46%] h-[560px] w-[860px] max-w-[94vw] -translate-x-1/2 -translate-y-1/2 rounded-[50%]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(5,5,10,0.8) 0%, rgba(5,5,10,0.55) 42%, rgba(5,5,10,0) 72%)",
          filter: "blur(24px)",
        }}
      />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div variants={item} className="flex justify-center">
          <Eyebrow>
            <Gamepad2 className="h-3.5 w-3.5" /> Built for Indian game centers
          </Eyebrow>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl [text-shadow:0_2px_30px_rgba(5,5,10,0.6)]"
        >
          Run your game center
          <br />
          <span className="text-brand-gradient">like the pros do</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-2xl text-lg text-white/85 sm:text-xl [text-shadow:0_2px_20px_rgba(5,5,10,0.9)]"
        >
          Billit is the all-in-one operating system for PS5 lounges and arcades — station billing,
          café POS, memberships, tournaments and WhatsApp automation, in one neon-fast dashboard.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonPrimary href={LINKS.signup} className="px-7 py-3.5 text-base">
            Start 30-day free trial <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </ButtonPrimary>
          <ButtonGhost href="#features" className="px-7 py-3.5 text-base">
            See how it works
          </ButtonGhost>
        </motion.div>

        <motion.p variants={item} className="mt-5 flex items-center justify-center gap-2 text-sm text-white/45">
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          No card required · Full access during trial · Cancel anytime
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1.5">
          <motion.div
            className="h-1.5 w-1 rounded-full bg-white/60"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

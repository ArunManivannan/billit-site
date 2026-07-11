import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BillitMark, BillitWordmark } from "./BillitLogo";

// Branded first-load intro: the Billit mark glows in, a loader bar sweeps, then
// the panel lifts away to reveal the arcade. The bar animates via a GPU
// transform so it stays smooth even while the 3D scene is compiling on the
// main thread.
export function Intro() {
  const [done, setDone] = useState(false);
  const [fill, setFill] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const f = requestAnimationFrame(() => setFill(true));
    const t = setTimeout(() => setDone(true), 2500);
    return () => {
      cancelAnimationFrame(f);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05050a]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)", scale: 1.04 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-fuchsia-600/20 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="drop-shadow-[0_0_30px_rgba(168,85,247,0.6)]"
            >
              <BillitMark size={68} className="rounded-[18px] ring-1 ring-white/15" />
            </motion.div>
            <BillitWordmark className="mt-5 text-3xl" />

            <div className="mt-8 h-[3px] w-56 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400"
                style={{ transform: `scaleX(${fill ? 1 : 0})`, transition: "transform 2.15s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </div>
            <div className="mt-3 text-[11px] uppercase tracking-[0.24em] text-white/40">Entering the arcade…</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const ITEMS = [
  "Station billing",
  "Café POS",
  "Timed sessions",
  "Rate cards",
  "Memberships",
  "Loyalty stamps",
  "Tournaments",
  "WhatsApp automation",
  "Reservations",
  "Inventory",
  "Attendance",
  "Analytics",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center gap-10 px-5">
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-10 whitespace-nowrap text-sm font-medium text-white/40">
          {t}
          <span className="h-1 w-1 rounded-full bg-fuchsia-400/60" />
        </span>
      ))}
    </div>
  );
}

// Honest, benefit-forward marquee of everything Billit replaces.
export function Marquee() {
  return (
    <section className="relative z-10 border-y border-white/[0.06] bg-[#05050a]/40 py-5 backdrop-blur-sm">
      <div className="mb-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-white/35">
        One login instead of ten tools &amp; a stack of notebooks
      </div>
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex animate-[marquee_32s_linear_infinite] group-hover:[animation-play-state:paused]">
          <Row />
          <Row />
        </div>
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </section>
  );
}

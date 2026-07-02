import { useEffect, useState } from "react";
import { Gamepad2, Clock } from "lucide-react";

type Station = { name: string; console: string; state: "active" | "free" | "cleaning"; who?: string; seconds?: number; rate?: number };

const INITIAL: Station[] = [
  { name: "Arena 01", console: "PS5", state: "active", who: "Karthik", seconds: 5076, rate: 150 },
  { name: "Arena 02", console: "PS5", state: "active", who: "Divya +1", seconds: 1284, rate: 250 },
  { name: "Arena 03", console: "PS5", state: "free" },
  { name: "Racing Rig", console: "Sim", state: "active", who: "Aditya", seconds: 742, rate: 300 },
  { name: "Xbox 01", console: "Xbox", state: "cleaning" },
  { name: "Retro Booth", console: "Arcade", state: "free" },
];

const fmt = (s: number) =>
  [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, "0")).join(":");

export function StationBoardMock() {
  const [stations, setStations] = useState(INITIAL);

  useEffect(() => {
    const id = setInterval(() => {
      setStations((prev) =>
        prev.map((s) => (s.state === "active" && s.seconds != null ? { ...s, seconds: s.seconds + 1 } : s)),
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Gamepad2 className="h-4 w-4 text-indigo-300" /> Station Board
        </div>
        <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
          3 running · ₹1,240 live
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {stations.map((s) => {
          const active = s.state === "active";
          const running = active ? Math.round(((s.seconds ?? 0) / 3600) * (s.rate ?? 0)) : 0;
          return (
            <div
              key={s.name}
              className={[
                "rounded-xl border p-3 transition-colors",
                active
                  ? "border-violet-400/40 bg-violet-500/[0.12] shadow-[0_0_24px_-8px_rgba(124,58,237,0.6)]"
                  : s.state === "cleaning"
                    ? "border-amber-400/25 bg-amber-400/[0.06]"
                    : "border-white/10 bg-white/[0.03]",
              ].join(" ")}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">{s.name}</span>
                <span
                  className={[
                    "h-1.5 w-1.5 rounded-full",
                    active ? "bg-emerald-400 animate-pulse" : s.state === "cleaning" ? "bg-amber-400" : "bg-white/25",
                  ].join(" ")}
                />
              </div>
              <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/40">{s.console}</div>
              {active ? (
                <>
                  <div className="mt-2 flex items-center gap-1 font-mono text-lg font-semibold tabular-nums text-white">
                    <Clock className="h-3.5 w-3.5 text-indigo-300" />
                    {fmt(s.seconds ?? 0)}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs">
                    <span className="text-white/55">{s.who}</span>
                    <span className="font-semibold text-emerald-300">₹{running}</span>
                  </div>
                </>
              ) : (
                <div className="mt-3 text-xs font-medium text-white/40">
                  {s.state === "cleaning" ? "Cleaning…" : "Tap to start →"}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

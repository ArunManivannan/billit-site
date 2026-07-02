import { Coffee, MessageCircle, TrendingUp, Check, Trophy, CreditCard } from "lucide-react";

// ---------------------------------------------------------------- Café POS
export function CafeMock() {
  const items = [
    { name: "Cold Coffee", qty: 2, price: 90 },
    { name: "Peri Peri Fries", qty: 1, price: 120 },
    { name: "Chicken Momos", qty: 1, price: 110 },
    { name: "Red Bull", qty: 3, price: 125 },
  ];
  const total = items.reduce((a, i) => a + i.qty * i.price, 0);
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
        <Coffee className="h-4 w-4 text-fuchsia-300" /> Café · Order #A-214
      </div>
      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
        {items.map((i) => (
          <div key={i.name} className="flex items-center justify-between border-b border-white/5 py-2 last:border-0">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-indigo-500/20 text-xs font-semibold text-indigo-200">
                {i.qty}
              </span>
              <span className="text-sm text-white/80">{i.name}</span>
            </div>
            <span className="text-sm font-medium text-white/70">₹{i.qty * i.price}</span>
          </div>
        ))}
        <div className="mt-3 flex items-center justify-between rounded-lg bg-gradient-to-r from-indigo-500/15 to-fuchsia-500/15 px-3 py-2.5">
          <span className="text-sm font-medium text-white/70">Added to Arena 02 tab</span>
          <span className="text-lg font-bold text-white">₹{total}</span>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- WhatsApp
export function WhatsappMock() {
  const msgs = [
    { me: false, text: "Hey Karthik! 🎮 Your favourite Arena is free tonight — want to book 7pm?" },
    { me: true, text: "Yes! Book 2 hours 🔥" },
    { me: false, text: "Done ✅ Arena 01, 7–9pm. You’re 1 stamp away from a free hour!" },
  ];
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
        <MessageCircle className="h-4 w-4 text-emerald-300" /> Auto follow-up
      </div>
      <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        {msgs.map((m, i) => (
          <div key={i} className={m.me ? "flex justify-end" : "flex justify-start"}>
            <div
              className={[
                "max-w-[82%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed",
                m.me
                  ? "rounded-br-sm bg-emerald-500/25 text-emerald-50"
                  : "rounded-bl-sm bg-white/[0.07] text-white/85",
              ].join(" ")}
            >
              {m.text}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-1.5 pt-1 text-[11px] text-white/40">
          <Check className="h-3 w-3 text-emerald-400" /> Sent to 214 members · 38% rebooked
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Analytics
export function AnalyticsMock() {
  const bars = [42, 58, 40, 72, 66, 90, 78];
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <TrendingUp className="h-4 w-4 text-cyan-300" /> This week
        </div>
        <span className="text-xs font-semibold text-emerald-300">▲ 23%</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] uppercase tracking-wider text-white/40">Revenue</div>
          <div className="mt-1 text-2xl font-bold text-white">₹86,400</div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="text-[11px] uppercase tracking-wider text-white/40">Sessions</div>
          <div className="mt-1 text-2xl font-bold text-white">312</div>
        </div>
      </div>
      <div className="mt-2.5 flex h-24 items-stretch justify-between gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
        {bars.map((h, i) => (
          <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
            <div
              className="w-full rounded-t bg-gradient-to-t from-indigo-500/50 to-fuchsia-400"
              style={{ height: `${h}%` }}
            />
            <span className="text-[10px] text-white/40">{days[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------- Memberships
export function MembershipMock() {
  return (
    <div className="w-full">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
        <Trophy className="h-4 w-4 text-amber-300" /> Memberships &amp; loyalty
      </div>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-600/30 via-violet-600/20 to-fuchsia-600/25 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-[0.2em] text-white/70">Pixel Arena</span>
          <CreditCard className="h-4 w-4 text-white/70" />
        </div>
        <div className="mt-4 text-lg font-bold text-white">Karthik R.</div>
        <div className="text-xs text-white/60">Elite member · since Jan 2026</div>
        <div className="mt-3 flex items-center gap-1.5">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className={[
                "h-6 w-6 rounded-md flex items-center justify-center text-[10px]",
                i < 6 ? "bg-emerald-400/90 text-emerald-950 font-bold" : "bg-white/10 text-white/40",
              ].join(" ")}
            >
              {i < 6 ? "★" : ""}
            </span>
          ))}
        </div>
        <div className="mt-2 text-xs text-white/70">2 more visits → 1 free hour</div>
      </div>
    </div>
  );
}

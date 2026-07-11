import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// A tiny ambient-audio toggle. The hum is synthesised on the fly with the Web
// Audio API (no audio files) — two detuned low oscillators through a soft
// low-pass, kept very quiet. Starts only on user click (autoplay policy).
export function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const ensure = () => {
    if (ctxRef.current) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 480;
    lp.connect(master);

    const freqs = [55, 82.5, 110];
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = (i - 1) * 6;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.5 : 0.22;
      o.connect(g);
      g.connect(lp);
      o.start();
    });

    // slow shimmer
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 120;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    ctxRef.current = ctx;
    gainRef.current = master;
  };

  const toggle = () => {
    ensure();
    const ctx = ctxRef.current!;
    const g = gainRef.current!;
    if (ctx.state === "suspended") ctx.resume();
    const next = !on;
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.linearRampToValueAtTime(next ? 0.06 : 0.0, ctx.currentTime + 0.6);
    setOn(next);
  };

  useEffect(() => () => void ctxRef.current?.close(), []);

  return (
    <button
      onClick={toggle}
      aria-label={on ? "Mute ambient sound" : "Play ambient sound"}
      data-cursor
      className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0a0912]/70 text-white/80 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
    >
      {on ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      {on && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-fuchsia-500/20" style={{ animationDuration: "2.5s" }} />
      )}
    </button>
  );
}

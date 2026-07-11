import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// External links (http / mailto) open in a new tab; in-page #anchors don't.
const external = (href?: string) => !!href && /^(https?:|mailto:)/.test(href);
const extProps = (href?: string) =>
  external(href) ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};

// Magnetic effect: the element gently follows the pointer when it's nearby,
// then springs back. Fine-pointer only.
function useMagnetic<T extends HTMLElement>(strength = 0.3) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      if (Math.hypot(dx, dy) < r.width / 2 + 90) {
        el.style.transform = `translate(${dx * strength}px, ${dy * strength * 1.3}px)`;
      } else {
        el.style.transform = "";
      }
    };
    const reset = () => (el.style.transform = "");
    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", reset);
    };
  }, [strength]);
  return ref;
}

// Primary gradient CTA — mirrors the app's indigo→fuchsia identity with a glow.
export function ButtonPrimary({
  children,
  className,
  href,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  const Tag = href ? "a" : "button";
  const magnetic = useMagnetic<HTMLAnchorElement & HTMLButtonElement>();
  return (
    <Tag
      ref={magnetic}
      href={href}
      onClick={onClick}
      {...extProps(href)}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white",
        "bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500",
        "shadow-[0_8px_30px_-6px_rgba(124,58,237,0.7)] transition-all duration-300",
        "hover:shadow-[0_10px_40px_-4px_rgba(168,85,247,0.85)] hover:-translate-y-0.5",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400/70",
        className,
      )}
    >
      <span className="absolute inset-0 rounded-full bg-white/0 transition-colors group-hover:bg-white/10" />
      <span className="relative flex items-center gap-2">{children}</span>
    </Tag>
  );
}

export function ButtonGhost({
  children,
  className,
  href,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  const Tag = href ? "a" : "button";
  return (
    <Tag
      href={href}
      {...extProps(href)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold",
        "text-white/90 ring-1 ring-white/15 bg-white/[0.03] backdrop-blur-sm",
        "transition-all duration-300 hover:bg-white/[0.08] hover:ring-white/25 hover:-translate-y-0.5",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

// Frosted-glass surface used for feature cards, pricing, mock UI panels.
export function GlassCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-white/10 bg-white/[0.035] backdrop-blur-md",
        "shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_20px_60px_-30px_rgba(0,0,0,0.9)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5",
        "text-xs font-medium uppercase tracking-[0.18em] text-indigo-200/90",
        className,
      )}
    >
      {children}
    </span>
  );
}

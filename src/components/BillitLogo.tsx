import { cn } from "@/lib/utils";

// Billit brand mark — gradient rounded-square with a "B" monogram, top sheen
// and emerald status dot. Copied 1:1 from the Billit app for brand fidelity.
export function BillitMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="billit-mark-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="0.55" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
        <linearGradient id="billit-mark-sheen" x1="0" y1="0" x2="0" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#billit-mark-g)" />
      <rect width="32" height="16" rx="9" fill="url(#billit-mark-sheen)" />
      <path
        d="M11.5 8.5h6.2c2.6 0 4.4 1.4 4.4 3.7 0 1.5-.8 2.6-2.1 3.1 1.7.4 2.8 1.7 2.8 3.5 0 2.5-1.9 4.1-4.9 4.1h-6.4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1Zm2.1 2.9v2.9h3.4c1.1 0 1.8-.6 1.8-1.5s-.7-1.4-1.8-1.4h-3.4Zm0 5.5v3.1h3.7c1.2 0 1.9-.6 1.9-1.6s-.7-1.5-1.9-1.5h-3.7Z"
        fill="#fff"
      />
      <circle cx="24.5" cy="9" r="2.2" fill="#34d399" />
    </svg>
  );
}

export function BillitWordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent font-bold tracking-tight font-display",
        className,
      )}
    >
      Billit
    </span>
  );
}

export function BillitLogo({ className, size = 30 }: { className?: string; size?: number }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <BillitMark size={size} />
      <BillitWordmark className="text-xl" />
    </div>
  );
}

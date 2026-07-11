import { useEffect, useState } from "react";
import { BillitLogo } from "./BillitLogo";
import { ButtonPrimary } from "./ui";
import { cn } from "@/lib/utils";
import { LINKS } from "@/lib/links";

const NAV = [
  { label: "Features", href: "#features" },
  { label: "Modules", href: "#modules" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "backdrop-blur-xl bg-[#05050a]/70 border-b border-white/10" : "bg-transparent",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="flex items-center">
          <BillitLogo />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={LINKS.login} className="text-sm font-medium text-white/70 transition-colors hover:text-white">
            Log in
          </a>
          <ButtonPrimary href={LINKS.signup} className="px-5 py-2.5">
            Start free
          </ButtonPrimary>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg ring-1 ring-white/15 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="space-y-1.5">
            <span className={cn("block h-0.5 w-5 bg-white transition-transform", open && "translate-y-2 rotate-45")} />
            <span className={cn("block h-0.5 w-5 bg-white transition-opacity", open && "opacity-0")} />
            <span className={cn("block h-0.5 w-5 bg-white transition-transform", open && "-translate-y-2 -rotate-45")} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-[#05050a]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-white/80"
              >
                {l.label}
              </a>
            ))}
            <ButtonPrimary href={LINKS.signup} className="mt-2">
              Start free
            </ButtonPrimary>
          </div>
        </div>
      )}
    </header>
  );
}

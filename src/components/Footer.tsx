import { BillitLogo } from "./BillitLogo";
import { LINKS } from "@/lib/links";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Modules", href: "#modules" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#features" },
      { label: "Contact", href: LINKS.contact },
      { label: "Log in", href: LINKS.login },
      { label: "Start free", href: LINKS.signup },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: LINKS.privacy },
      { label: "Terms", href: LINKS.terms },
      { label: "Refund policy", href: LINKS.refund },
    ],
  },
];

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href);

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05050a]/60 backdrop-blur-sm">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <BillitLogo />
          <p className="mt-4 max-w-xs text-sm text-white/50">
            The operating system for modern game centers. Built for Indian gaming lounges and arcades.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h4 className="text-sm font-semibold text-white">{c.title}</h4>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(isExternal(l.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="text-sm text-white/50 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-white/40 sm:flex-row">
          <span>© 2026 Billit. All rights reserved.</span>
          <span className="flex items-center gap-2">
            Made in India
            <span aria-hidden className="inline-flex h-3 w-[18px] overflow-hidden rounded-[2px] ring-1 ring-white/15">
              <span className="h-full flex-1 bg-[#ff9933]" />
              <span className="h-full flex-1 bg-white" />
              <span className="h-full flex-1 bg-[#138808]" />
            </span>
            for game centers
          </span>
        </div>
      </div>
    </footer>
  );
}

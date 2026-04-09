import Link from "next/link";
import type { ReactNode } from "react";
import { BrandWordmark } from "@/components/layout/BrandWordmark";
import { MobileNav } from "@/components/layout/MobileNav";

const headerLinks = [
  { href: "#machine", label: "System" },
  { href: "#proof", label: "Proof" },
  { href: "#paths", label: "Paths" },
  { href: "#fit", label: "Fit" },
];

const footerGroups = [
  {
    heading: "What we tighten",
    links: [
      { href: "#machine", label: "Web Development" },
      { href: "#proof", label: "Brand Strategy" },
      { href: "#adaptation", label: "PR & Media" },
      { href: "#follow-up", label: "GTM Automation" },
    ],
  },
  {
    heading: "Studio",
    links: [
      { href: "#hero", label: "About Casey" },
      { href: "#proof", label: "Work" },
      { href: "#paths", label: "Insights" },
      { href: "#machine", label: "Command Center" },
      { href: "#lane", label: "Partner Path" },
      { href: "#adaptation", label: "The Show" },
      { href: "https://www.dwtb.dev/brand-kit", label: "Brand Kit" },
      { href: "#fit", label: "Check Partner Fit" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { href: "https://www.linkedin.com/company/dwtb-studios", label: "LinkedIn" },
      { href: "https://x.com/dwtbstudios", label: "Twitter / X" },
      { href: "mailto:hello@dwtb.dev", label: "hello@dwtb.dev" },
    ],
  },
];

type PageLayoutProps = {
  children: ReactNode;
};

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <>
      <a className="skip-link focus-ring" href="#main-content">
        Skip to main content
      </a>
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[rgb(5_5_5_/_0.84)] backdrop-blur-xl">
        <div className="brand-divider" />
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link aria-label="DWTB?! Studios" className="focus-ring no-underline" href="/">
            <BrandWordmark className="h-auto w-[138px] md:w-[172px]" priority />
          </Link>
          <MobileNav links={headerLinks} />
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {headerLinks.map((link) => (
              <a className="focus-ring text-sm text-white/64 hover:text-white" href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>
          <a className="focus-ring hidden rounded-sm border border-[var(--border)] bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/88 hover:border-[color:var(--accent)] hover:bg-[rgb(0_255_194_/_0.06)] lg:inline-flex" href="#fit">
            Check Partner Fit
          </a>
        </div>
      </header>
      <main className="relative isolate overflow-hidden" id="main-content">
        {children}
      </main>
      <footer className="border-t border-[var(--border)] py-8 text-sm text-muted">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 md:grid-cols-[1.2fr_0.7fr_0.7fr_0.7fr] md:px-8">
          <div className="space-y-2">
            <BrandWordmark className="h-auto w-[182px]" />
            <p className="max-w-2xl">“Dude, What&apos;s The Bid?!” — Casey Larkin&apos;s studio for freight operators who want sharper positioning, stronger brand presence, and harder competition.</p>
            <p className="text-xs uppercase tracking-[0.18em] text-white/42">Freight-native strategy. Sharper story. Stronger market presence.</p>
          </div>
          {footerGroups.map((group) => (
            <div className="space-y-3" key={group.heading}>
              <p className="text-xs uppercase tracking-[0.18em] text-white/42">{group.heading}</p>
              <div className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <a className="focus-ring w-fit text-white/72 hover:text-white" href={link.href} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-8 flex w-full max-w-6xl flex-col gap-3 border-t border-[var(--border)] px-5 pt-5 text-xs text-white/42 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 DWTB?! Studios — Dude, What&apos;s The Bid?! All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a className="focus-ring hover:text-white" href="https://www.dwtb.dev/privacy">Privacy</a>
            <a className="focus-ring hover:text-white" href="https://www.dwtb.dev/terms">Terms</a>
          </div>
        </div>
      </footer>
    </>
  );
}
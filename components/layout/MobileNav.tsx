"use client";

import { useEffect, useId, useState } from "react";
import { BrandWordmark } from "@/components/layout/BrandWordmark";

type MobileNavLink = {
  href: string;
  label: string;
};

type MobileNavProps = {
  links: MobileNavLink[];
};

export function MobileNav({ links }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      <button
        aria-controls={isOpen ? panelId : undefined}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--border)] bg-white/[0.04] text-white/82 hover:border-[color:var(--accent)] hover:bg-[rgb(0_255_194_/_0.06)]"
        onClick={() => setIsOpen((open) => !open)}
        type="button"
      >
        <span className="sr-only">{isOpen ? "Close navigation" : "Open navigation"}</span>
        <span className="relative h-4 w-5">
          <span
            className={[
              "absolute left-0 top-0 h-[1.5px] w-5 origin-center rounded-full bg-current transition-transform duration-200",
              isOpen ? "translate-y-[7px] rotate-45" : "translate-y-0",
            ].join(" ")}
          />
          <span
            className={[
              "absolute left-0 top-[7px] h-[1.5px] w-5 rounded-full bg-current transition-opacity duration-200",
              isOpen ? "opacity-0" : "opacity-100",
            ].join(" ")}
          />
          <span
            className={[
              "absolute left-0 top-[14px] h-[1.5px] w-5 origin-center rounded-full bg-current transition-transform duration-200",
              isOpen ? "-translate-y-[7px] -rotate-45" : "translate-y-0",
            ].join(" ")}
          />
        </span>
      </button>

      {isOpen ? (
        <div className="fixed inset-x-0 bottom-0 top-[4.75rem] z-20 bg-[rgb(5_5_5_/_0.84)] px-4 pb-6 pt-4 backdrop-blur-md">
          <div className="mx-auto w-full max-w-6xl">
            <div className="shell-panel rounded-[1.3rem] p-5">
              <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
                <div>
                  <p className="eyebrow text-[var(--accent)]">Navigation</p>
                  <BrandWordmark className="mt-3 h-auto w-[156px]" />
                  <p className="mt-3 max-w-xs text-xl font-semibold tracking-[-0.02em] text-white">One funnel. Three clean entry points.</p>
                </div>
                <a
                  className="focus-ring rounded-sm border border-[var(--border)] bg-white/[0.04] px-4 py-2 text-sm font-semibold text-white/88 hover:border-[color:var(--accent)] hover:bg-[rgb(0_255_194_/_0.06)]"
                  href="#fit"
                  onClick={() => setIsOpen(false)}
                >
                  Check Partner Fit
                </a>
              </div>

              <nav aria-label="Mobile" className="mt-5 grid gap-3" id={panelId}>
                {links.map((link) => (
                  <a
                    className="focus-ring flex items-center justify-between rounded-[0.95rem] border border-[var(--border)] bg-white/[0.04] px-4 py-4 text-base text-white/84 hover:border-[color:var(--accent)] hover:bg-[rgb(0_255_194_/_0.06)]"
                    href={link.href}
                    key={link.label}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{link.label}</span>
                    <span className="text-[var(--accent)]">→</span>
                  </a>
                ))}
              </nav>

              <p className="mt-5 text-sm leading-relaxed text-white/60">
                Freight-native positioning, proof, and go-to-market systems buyers can feel, trust, and act on.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
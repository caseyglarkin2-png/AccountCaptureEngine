"use client";

import type { ReactNode } from "react";
import { useSectionDepth } from "@/hooks/useSectionDepth";

type SectionWrapperProps = {
  id: string;
  label: string;
  className?: string;
  children: ReactNode;
};

export function SectionWrapper({ id, label, className, children }: SectionWrapperProps) {
  const sectionRef = useSectionDepth(id);

  return (
    <section
      aria-label={label}
      className={["section-shell mx-auto w-full max-w-6xl px-5 md:px-8", className].filter(Boolean).join(" ")}
      id={id}
      ref={sectionRef}
    >
      {children}
    </section>
  );
}
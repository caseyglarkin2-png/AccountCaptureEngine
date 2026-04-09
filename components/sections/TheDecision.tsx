import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { FitForm } from "@/components/ui/FitForm";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { decisionContent } from "@/lib/content/data";

export function TheDecision() {
  return (
    <SectionWrapper className="pb-20" id="fit" label="Decision">
      <div className="rounded-[2rem] border border-white/14 bg-[rgb(9_17_32_/_0.88)] p-7 md:p-10">
        <p className="eyebrow">{decisionContent.eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-semibold md:text-4xl">{decisionContent.title}</h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted md:text-lg">{decisionContent.body}</p>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
          <div className="space-y-4 text-sm text-white/80">
            <p className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">{decisionContent.qualifier}</p>
            <p className="rounded-[1.2rem] border border-emerald-300/18 bg-emerald-400/10 p-4">{decisionContent.promise}</p>
            <TrackedLink className="focus-ring inline-flex text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]" href="#proof">
              {decisionContent.secondaryCta}
            </TrackedLink>
          </div>
          <FitForm />
        </div>
      </div>
    </SectionWrapper>
  );
}
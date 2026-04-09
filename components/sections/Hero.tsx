import { heroContent } from "@/lib/content/data";
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { TrackedLink } from "@/components/ui/TrackedLink";

export function Hero() {
  return (
    <SectionWrapper className="pt-14 md:pt-20" id="hero" label="Hero">
      <p className="eyebrow fade-up text-[var(--accent)]">{heroContent.eyebrow}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1.45fr_0.82fr]">
        <div className="fade-up-delayed">
          <h1 className="text-balance text-[clamp(3rem,8vw,5.75rem)] leading-[0.93] font-semibold tracking-[-0.04em]">
            {heroContent.title}
            <span className="block text-[var(--accent)]">{heroContent.emphasis}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{heroContent.body}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <TrackedLink
              className="focus-ring rounded-full bg-[var(--accent)] px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-slate-950 hover:bg-[var(--accent-strong)]"
              eventName="primary_cta_click"
              href={heroContent.primaryHref}
            >
              {heroContent.primaryCta}
            </TrackedLink>
            <TrackedLink
              className="focus-ring rounded-full border border-white/25 px-7 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] text-white hover:border-white/60 hover:bg-white/5"
              eventName="proof_cta_click"
              href={heroContent.secondaryHref}
            >
              {heroContent.secondaryCta}
            </TrackedLink>
          </div>
        </div>

        <div className="fade-up panel rounded-[1.8rem] p-6">
          <p className="eyebrow">{heroContent.asideEyebrow}</p>
          <p className="mt-4 text-2xl font-semibold text-[var(--accent)]">{heroContent.asideTitle}</p>
          <p className="mt-3 text-white/78">{heroContent.asideBody}</p>
          <p className="mt-5 rounded-[1.2rem] border border-white/10 bg-white/5 p-4 text-sm text-white/80">
            {heroContent.asideCallout}
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
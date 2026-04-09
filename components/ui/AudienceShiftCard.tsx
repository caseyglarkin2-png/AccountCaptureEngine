import type { AudienceShift } from "@/lib/content/types";

export function AudienceShiftCard({ audience, outcome, sharpRead, weakRead }: AudienceShift) {
  return (
    <article className="lift-card rounded-[1.6rem] border border-white/12 bg-[rgb(9_17_32_/_0.82)] p-5">
      <p className="eyebrow text-[var(--accent)]">{audience}</p>
      <div className="mt-5 space-y-4">
        <div className="rounded-[1.1rem] border border-white/8 bg-white/4 p-4">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-white/42">Weak market read</p>
          <p className="mt-2 text-sm leading-relaxed text-white/74">{weakRead}</p>
        </div>
        <div className="rounded-[1.1rem] border border-emerald-300/18 bg-emerald-400/10 p-4">
          <p className="text-[0.68rem] uppercase tracking-[0.18em] text-emerald-100/80">DWTB sharpened read</p>
          <p className="mt-2 text-sm leading-relaxed text-white/88">{sharpRead}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">{outcome}</p>
    </article>
  );
}
import type { AccountSignal } from "@/lib/content/types";

export function AccountSignalCard({ company, gap, move, score, tier, upside }: AccountSignal) {
  return (
    <article className="lift-card rounded-[1.5rem] border border-white/12 bg-white/5 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-white/56">{tier}</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">{company}</h3>
      <p className="mt-2 text-sm text-[var(--accent)]">Signal: {score}</p>
      <p className="mt-4 text-sm text-muted">{gap}</p>
      <p className="mt-3 text-sm text-white/88">{upside}</p>
      <p className="mt-4 rounded-xl border border-white/10 bg-[rgb(3_8_18_/_0.82)] p-3 text-sm text-white/84">
        Next move: {move}
      </p>
    </article>
  );
}
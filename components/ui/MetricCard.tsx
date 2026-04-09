import type { MetricCardData } from "@/lib/content/types";

export function MetricCard({ highlight, label, note, value }: MetricCardData) {
  return (
    <article className="lift-card rounded-[1.5rem] border border-white/12 bg-white/5 p-5">
      <p className="text-xs uppercase tracking-[0.22em] text-white/56">{label}</p>
      <strong className="mt-3 block text-4xl font-semibold text-white">{value}</strong>
      <p className="mt-2 text-sm text-muted">{note}</p>
      {highlight ? <p className="mt-3 text-sm text-[var(--accent)]">{highlight}</p> : null}
    </article>
  );
}
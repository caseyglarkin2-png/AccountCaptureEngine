import { TrackedLink } from "@/components/ui/TrackedLink";
import type { RouteEntry } from "@/lib/content/types";

export function RouteEntryCard({ badge, body, cta, eyebrow, href, title }: RouteEntry) {
  return (
    <article className="lift-card rounded-[1.6rem] border border-white/12 bg-white/5 p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="eyebrow text-[var(--accent)]">{eyebrow}</p>
        <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[0.65rem] uppercase tracking-[0.18em] text-white/58">
          {badge}
        </span>
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
      <TrackedLink className="focus-ring mt-5 inline-flex text-sm font-semibold uppercase tracking-[0.16em] text-[var(--accent)]" href={href}>
        {cta}
      </TrackedLink>
    </article>
  );
}
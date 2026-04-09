import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { RouteEntryCard } from "@/components/ui/RouteEntryCard";
import { routeEntries } from "@/lib/content/data";

export function OfferRouting() {
  return (
    <SectionWrapper id="paths" label="Offer routing">
      <header className="mb-8 max-w-3xl">
        <p className="eyebrow">Start here</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">One funnel. Three clean entry points.</h2>
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          Start with the system, the proof, or the commercial frame. Every path lands on the same DWTB offer instead of splitting attention across mismatched pages.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {routeEntries.map((entry) => (
          <RouteEntryCard key={entry.title} {...entry} />
        ))}
      </div>
    </SectionWrapper>
  );
}
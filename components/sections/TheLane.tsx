import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { LaneItem } from "@/components/ui/LaneItem";
import { continuationGate, laneDeliverables, laneIntro, laneItems, lanePricing } from "@/lib/content/data";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
});

export function TheLane() {
  const laneTotal = lanePricing.monthly * lanePricing.months;

  return (
    <SectionWrapper id="lane" label="The lane">
      <div className="grid gap-6 rounded-[2rem] border border-white/12 bg-[rgb(9_17_32_/_0.8)] p-6 lg:grid-cols-[1fr_0.92fr] lg:p-8">
        <div>
          <p className="eyebrow">The lane</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">A short build lane, not an endless outbound retainer.</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{laneIntro}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {laneItems.map((item) => (
              <LaneItem key={item.label} {...item} />
            ))}
          </div>
        </div>
        <div className="rounded-[1.8rem] border border-white/10 bg-[rgb(3_8_18_/_0.88)] p-6">
          <p className="eyebrow">Commercial frame</p>
          <p className="mt-3 text-4xl font-semibold text-white">
            {currencyFormatter.format(lanePricing.monthly)}
            <span className="text-2xl text-white/64"> / month</span>
          </p>
          <p className="mt-2 text-sm text-muted">Initial lane: {lanePricing.months} months, total {currencyFormatter.format(laneTotal)}.</p>
          <p className="mt-5 rounded-[1.2rem] border border-emerald-300/20 bg-emerald-400/10 p-4 text-sm text-white/82">
            {continuationGate}
          </p>
          <ul className="mt-6 space-y-3 text-sm text-white/84">
            {laneDeliverables.map((deliverable) => (
              <li className="rounded-xl border border-white/10 bg-white/5 p-3" key={deliverable}>
                {deliverable}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionWrapper>
  );
}
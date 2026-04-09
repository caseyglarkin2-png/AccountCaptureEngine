import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { MetricCard } from "@/components/ui/MetricCard";
import { metrics } from "@/lib/content/data";

export function MetricsGrid() {
  return (
    <SectionWrapper id="metrics" label="Mission control evidence">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Mission Control evidence</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Cold test signal from 197 sends.</h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          Engagement metrics are supporting evidence, not outcomes. We use them to identify where sharper follow-up and better packaging can win pipeline.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
    </SectionWrapper>
  );
}
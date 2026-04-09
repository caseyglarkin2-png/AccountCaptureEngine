import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { BenchmarkTable } from "@/components/ui/BenchmarkTable";
import { benchmarkCaption, benchmarkDisclaimer, benchmarkRows } from "@/lib/content/data";

export function BenchmarkContext() {
  return (
    <SectionWrapper id="proof" label="Benchmark context">
      <div className="panel rounded-[1.8rem] p-6 md:p-8">
        <p className="eyebrow">Benchmark reality check</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Signal is strong. Conversion is the next move.</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
          The send proved attention. The benchmark read matters because it shows where this campaign is outperforming the baseline and where the downstream surface still needs work.
        </p>
        <div className="mt-6">
          <BenchmarkTable caption={benchmarkCaption} disclaimer={benchmarkDisclaimer} rows={benchmarkRows} />
        </div>
      </div>
    </SectionWrapper>
  );
}
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AudienceShiftCard } from "@/components/ui/AudienceShiftCard";
import { audienceShifts } from "@/lib/content/data";

export function AudienceAdaptation() {
  return (
    <SectionWrapper id="adaptation" label="Audience adaptation">
      <div className="grid gap-6 rounded-[2rem] border border-white/12 bg-[rgb(9_17_32_/_0.78)] p-6 lg:grid-cols-[0.92fr_1.08fr] lg:p-8">
        <div>
          <p className="eyebrow">Transformation proof</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Same studio. Different buyer read.</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            The DWTB spine should stay unmistakable. What changes is the framing, proof, and pressure point based on whether the buyer is evaluating lane density, commercial upside, or software risk.
          </p>
          <p className="mt-5 rounded-[1.2rem] border border-white/10 bg-white/5 p-4 text-sm text-white/80">
            This is how you prove range without making your own brand feel unstable.
          </p>
        </div>
        <div className="grid gap-4">
          {audienceShifts.map((shift) => (
            <AudienceShiftCard key={shift.audience} {...shift} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
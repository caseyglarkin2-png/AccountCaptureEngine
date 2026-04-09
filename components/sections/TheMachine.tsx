import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { MechanismStep } from "@/components/ui/MechanismStep";
import { mechanismSteps } from "@/lib/content/data";

export function TheMachine() {
  return (
    <SectionWrapper id="machine" label="The machine">
      <div className="max-w-3xl">
        <p className="eyebrow">The machine</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Sharper sends happen because the mechanism is sharper.</h2>
      </div>
      <ol className="mt-8 grid gap-4 lg:grid-cols-5">
        {mechanismSteps.map((step) => (
          <MechanismStep key={step.step} {...step} />
        ))}
      </ol>
    </SectionWrapper>
  );
}
import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { CompareTable } from "@/components/ui/CompareTable";
import { misreadRows } from "@/lib/content/data";

export function TheMisread() {
  return (
    <SectionWrapper id="misread" label="The misread">
      <div className="max-w-3xl">
        <p className="eyebrow">The misread</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">The channel is not dead. The work is weak.</h2>
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          Most teams think outbound stopped working. What actually stopped working was generic motion pointed at the wrong accounts with nowhere meaningful to click.
        </p>
      </div>
      <div className="mt-8">
        <CompareTable caption="Generic motion versus account capture comparison" rows={misreadRows} />
      </div>
    </SectionWrapper>
  );
}
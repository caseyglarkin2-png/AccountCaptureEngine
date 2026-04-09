import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { costItems } from "@/lib/content/data";

export function CostOfQuantity() {
  return (
    <SectionWrapper id="cost" label="Cost of quantity">
      <div className="max-w-3xl">
        <p className="eyebrow">Cost of quantity</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">Cheap-looking motion creates expensive pipeline drag.</h2>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {costItems.map((item) => (
          <article className="panel rounded-[1.5rem] p-5" key={item.label}>
            <h3 className="text-lg font-semibold text-white">{item.label}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
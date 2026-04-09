import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { followUpTiers } from "@/lib/content/data";

export function FollowUpWindow() {
  return (
    <SectionWrapper id="follow-up" label="Follow-up window">
      <div className="grid gap-6 rounded-[2rem] border border-emerald-300/16 bg-emerald-400/10 p-6 md:grid-cols-[1.06fr_1fr] md:p-8">
        <div>
          <p className="eyebrow text-emerald-100">Follow-up window</p>
          <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Conversion was never dead. It was delayed.</h2>
          <p className="mt-4 text-white/82">
            We are dripping tomorrow into the accounts that engaged and the accounts that show real commercial upside. The goal is pipeline movement, not inbox decoration.
          </p>
        </div>
        <ul className="space-y-3">
          {followUpTiers.map((tier) => (
            <li className="rounded-xl border border-white/12 bg-[rgb(3_8_18_/_0.76)] p-4" key={tier.title}>
              <p className="text-sm font-semibold text-white">{tier.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/78">{tier.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
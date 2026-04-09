import { SectionWrapper } from "@/components/layout/SectionWrapper";
import { AccountSignalCard } from "@/components/ui/AccountSignalCard";
import { SignalOutcomeCallout } from "@/components/ui/SignalOutcomeCallout";
import { accountSignals } from "@/lib/content/data";

export function AccountTargeting() {
  return (
    <SectionWrapper id="targeting" label="Account targeting">
      <header className="mb-8 max-w-3xl">
        <p className="eyebrow">Why the pipeline moved</p>
        <h2 className="mt-3 text-3xl font-semibold md:text-4xl">We targeted gap-heavy accounts, not random lists.</h2>
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          Pipeline moved because the motion was tied to named accounts with observable gaps. Brand audit evidence let us score comprehension, prioritise upside, and decide who gets the next shot.
        </p>
      </header>
      <div className="grid gap-4 md:grid-cols-3">
        {accountSignals.map((account) => (
          <AccountSignalCard key={account.company} {...account} />
        ))}
      </div>
      <div className="mt-6">
        <SignalOutcomeCallout />
      </div>
    </SectionWrapper>
  );
}
import { PageLayout } from "@/components/layout/PageLayout";
import { AccountTargeting } from "@/components/sections/AccountTargeting";
import { AudienceAdaptation } from "@/components/sections/AudienceAdaptation";
import { BenchmarkContext } from "@/components/sections/BenchmarkContext";
import { CostOfQuantity } from "@/components/sections/CostOfQuantity";
import { FollowUpWindow } from "@/components/sections/FollowUpWindow";
import { Hero } from "@/components/sections/Hero";
import { MetricsGrid } from "@/components/sections/MetricsGrid";
import { OfferRouting } from "@/components/sections/OfferRouting";
import { TheDecision } from "@/components/sections/TheDecision";
import { TheLane } from "@/components/sections/TheLane";
import { TheMachine } from "@/components/sections/TheMachine";
import { TheMisread } from "@/components/sections/TheMisread";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export default function Home() {
  return (
    <PageLayout>
      <AmbientBackground />
      <Hero />
      <OfferRouting />
      <TheMisread />
      <CostOfQuantity />
      <AudienceAdaptation />
      <MetricsGrid />
      <BenchmarkContext />
      <AccountTargeting />
      <TheMachine />
      <TheLane />
      <FollowUpWindow />
      <TheDecision />
    </PageLayout>
  );
}

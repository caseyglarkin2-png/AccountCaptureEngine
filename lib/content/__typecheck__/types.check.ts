import type {
  AccountSignal,
  AudienceShift,
  BenchmarkRow,
  CompareRow,
  CostItem,
  DecisionContent,
  FollowUpTier,
  HeroContent,
  LaneItemData,
  MechanismStep,
  MetricCardData,
  RouteEntry,
} from "@/lib/content/types";

const metricOk: MetricCardData = {
  label: "Launch sends",
  note: "Cold test batch",
  value: "197",
};

const benchmarkOk: BenchmarkRow = {
  benchmark: "20-35% typical",
  metric: "Open rate",
  observed: "44.2%",
  read: "Top-tier for cold traffic.",
};

const compareOk: CompareRow = {
  accountCapture: "Named-account argument",
  genericMotion: "Batch language",
  label: "Opening move",
};

const costOk: CostItem = {
  body: "Generic work lowers the value buyers assign before the first reply.",
  label: "Trust erosion",
};

const signalOk: AccountSignal = {
  company: "Optimus",
  gap: "High engagement and repeat views.",
  move: "Send narrowed commercial follow-up.",
  score: "STRIKE NOW",
  tier: "Tier 1",
  upside: "$7,500/mo x 2 months",
};

const mechanismOk: MechanismStep = {
  body: "Find the service or positioning gap worth exploiting.",
  step: 1,
  title: "Audit the surface",
};

const laneOk: LaneItemData = {
  label: "Monthly lane",
  value: "$7,500",
};

const followUpOk: FollowUpTier = {
  body: "Same-day precision follow-up with narrowed commercial angle.",
  title: "Tier 1 strike-now",
};

const routeOk: RouteEntry = {
  badge: "Mechanism",
  body: "Start with the operator view.",
  cta: "See how it works",
  eyebrow: "System first",
  href: "#machine",
  title: "See how the mechanism works.",
};

const audienceShiftOk: AudienceShift = {
  audience: "FreightTech",
  outcome: "The market reads a sharper operational wedge.",
  sharpRead: "Specific operational wedge and proof.",
  weakRead: "Smarter platform for modern teams.",
};

const heroOk: HeroContent = {
  asideBody: "The shell stays recognizable while the message adapts to the buyer.",
  asideCallout: "Recognition builds trust. Adaptation closes.",
  asideEyebrow: "Freight-native thesis",
  asideTitle: "Official brand. Adaptive message.",
  body: "Most teams chose volume and became forgettable.",
  emphasis: "buyers feel.",
  eyebrow: "DWTB?! Studios",
  primaryCta: "See the Partner System",
  primaryHref: "#machine",
  secondaryCta: "See the Proof First",
  secondaryHref: "#proof",
  title: "We build freight brands",
};

const decisionOk: DecisionContent = {
  body: "Bring ten target accounts.",
  eyebrow: "Decision",
  promise: "Leave with a top-ten account attack map.",
  qualifier: "Not for teams that want volume theater.",
  secondaryCta: "Review the proof",
  submitLabel: "Enter the Build Lane",
  successBody: "We will review the request and come back with the next step.",
  successTitle: "Request received",
  title: "Keep worshipping quantity, or build sends buyers cannot ignore.",
};

// @ts-expect-error missing value should fail metric contract
const metricMissingValue: MetricCardData = { label: "Open rate", note: "Missing" };

// @ts-expect-error missing metric should fail benchmark contract
const benchmarkMissingMetric: BenchmarkRow = { observed: "44%", benchmark: "20%", read: "bad" };

// @ts-expect-error missing score should fail signal contract
const signalMissingScore: AccountSignal = {
  company: "Optimus",
  gap: "Gap",
  move: "Move",
  tier: "Tier 1",
  upside: "Upside",
};

void [metricMissingValue, benchmarkMissingMetric, signalMissingScore];

export {
  audienceShiftOk,
  benchmarkOk,
  compareOk,
  costOk,
  decisionOk,
  followUpOk,
  heroOk,
  laneOk,
  mechanismOk,
  metricOk,
  routeOk,
  signalOk,
};
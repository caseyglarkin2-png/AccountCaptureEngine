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

export const heroContent: HeroContent = {
  eyebrow: "DWTB?! Studios",
  title: "We build freight brands",
  emphasis: "buyers feel.",
  body:
    "We tighten the story and build the go-to-market system that makes freight buyers feel it, trust it, and buy.",
  primaryCta: "See the Partner System",
  primaryHref: "#machine",
  secondaryCta: "See the Proof First",
  secondaryHref: "#proof",
  asideEyebrow: "Freight-native thesis",
  asideTitle: "Official brand. Adaptive message.",
  asideBody:
    "The shell stays unmistakably DWTB. The proof, positioning, and route to action shift based on what each buyer needs to believe next.",
  asideCallout: "Recognition builds trust. Adaptation closes the gap between your offer and the prospect in front of it.",
};

export const misreadRows: CompareRow[] = [
  {
    label: "Opening move",
    genericMotion: "Template message, broad list, weak relevance.",
    accountCapture: "Named-account framing that lands on a real commercial gap.",
  },
  {
    label: "Proof surface",
    genericMotion: "Homepage noise and vague claims.",
    accountCapture: "A proof page that makes the next click worth a buyer's time.",
  },
  {
    label: "Sales risk",
    genericMotion: "Trust drops before the reply even starts.",
    accountCapture: "Trust climbs because the work looks specific and earned.",
  },
  {
    label: "Follow-up",
    genericMotion: "Sequence spam against a dead premise.",
    accountCapture: "Precision drip tied to signal strength and account upside.",
  },
];

export const routeEntries: RouteEntry[] = [
  {
    eyebrow: "System first",
    title: "See how the mechanism works.",
    body: "Start with the operator view of how DWTB moves from signal to launched asset before pricing or scope enters the conversation.",
    href: "#machine",
    cta: "See how it works",
    badge: "Mechanism",
  },
  {
    eyebrow: "Proof first",
    title: "Review the receipts.",
    body: "Jump straight to benchmark context, account signals, and the commercial evidence that makes the offer believable.",
    href: "#proof",
    cta: "See the Proof",
    badge: "Credibility",
  },
  {
    eyebrow: "Lane first",
    title: "Check the commercial frame.",
    body: "Once the system and proof make sense, move into the build lane and next-step economics without leaving the same funnel.",
    href: "#lane",
    cta: "See partner capacity",
    badge: "Commercial frame",
  },
];

export const audienceShifts: AudienceShift[] = [
  {
    audience: "Freight carriers",
    weakRead: "We can move anything, anywhere, for anyone.",
    sharpRead: "We own the lanes, freight profiles, and service discipline buyers can actually trust.",
    outcome: "Buyers read density, confidence, and operational control instead of a commodity cover-all pitch.",
  },
  {
    audience: "Brokers and 3PLs",
    weakRead: "Full-service transportation partner with end-to-end solutions.",
    sharpRead: "Clear mode strengths, shipper fit, and a sharp commercial reason to switch now.",
    outcome: "The first conversation starts around specific upside and fewer buyer doubts, not generic capacity claims.",
  },
  {
    audience: "FreightTech",
    weakRead: "Smarter logistics software for modern teams.",
    sharpRead: "A clear operational wedge, adoption proof, and the risk the buyer avoids by moving.",
    outcome: "The market reads the product as a decisive commercial tool instead of another nice-to-have platform tab.",
  },
];

export const costItems: CostItem[] = [
  {
    label: "Trust erosion",
    body: "Generic sends lower perceived value before the buyer opens the second sentence.",
  },
  {
    label: "Longer sales cycles",
    body: "Weak framing forces extra explanation later because the first touch never did the work.",
  },
  {
    label: "Weaker first conversations",
    body: "Bad packaging attracts low-context replies instead of serious buying signals.",
  },
  {
    label: "Brand perception drag",
    body: "When the motion looks cheap, the offer inherits the same discount in the buyer's head.",
  },
];

export const metrics: MetricCardData[] = [
  { label: "Launch sends", value: "197", note: "Cold test batch" },
  { label: "Open rate", value: "44.2%", note: "Tracked in Mission Control" },
  { label: "Unique clicks", value: "85", note: "Strong attention signal" },
  { label: "Landing views", value: "206", note: "Buyers explored the surface" },
  { label: "Qualify submits", value: "0", note: "Destination and sequencing are the next move" },
  { label: "Click rate", value: "43.1%", note: "The send earned curiosity, not just opens" },
];

export const benchmarkRows: BenchmarkRow[] = [
  {
    metric: "Open rate",
    observed: "44.2%",
    benchmark: "20-35% typical, 35-50% strong",
    read: "Top-tier for cold traffic when list quality and framing actually line up.",
  },
  {
    metric: "Unique click rate",
    observed: "43.1%",
    benchmark: "2-8% typical, 8-15% strong",
    read: "Attention is not the bottleneck. The conversion path is.",
  },
  {
    metric: "Landing view rate",
    observed: "63.4%",
    benchmark: "5-20% typical",
    read: "The packaging earned a second look instead of a bounce.",
  },
  {
    metric: "Qualify submit rate",
    observed: "0.0%",
    benchmark: "0.5-3% common for cold inbound capture",
    read: "The revenue lever now is follow-up sequencing and a tighter destination.",
  },
];

export const accountSignals: AccountSignal[] = [
  {
    company: "Highway",
    score: "76.6",
    tier: "T2 / MAYBE",
    gap: "Their actual services are buried or invisible.",
    upside: "Medium upside. Estimated $15M revenue and 50 employees.",
    move: "Lead with service-clarity rewrite, proof page, and CTA tightening.",
  },
  {
    company: "Optimus",
    score: "STRIKE NOW",
    tier: "Tier 1",
    gap: "High engagement and repeat views from a key buyer contact.",
    upside: "$7,500/mo x 2 months proposal context already in active queue.",
    move: "Send account-specific follow-up with a narrowed commercial angle.",
  },
  {
    company: "RoadOne Intermodal",
    score: "WATCH",
    tier: "Tier 2",
    gap: "Signal is present. Intent is still forming.",
    upside: "$10.5K deal signal sitting inside the queue.",
    move: "Run a concise nudge follow-up with one sharp proof asset.",
  },
];

export const mechanismSteps: MechanismStep[] = [
  {
    step: 1,
    title: "Audit the surface",
    body: "Find the service gap, proof weakness, and buyer friction that generic outreach will never expose.",
  },
  {
    step: 2,
    title: "Map the politics",
    body: "Figure out who cares, who blocks, and what the internal justification has to sound like.",
  },
  {
    step: 3,
    title: "Make the click worth it",
    body: "Build a proof surface that rewards attention with relevance, not filler.",
  },
  {
    step: 4,
    title: "Keep approvals off the critical path",
    body: "Package the work so the buyer can move without needing a full internal rewrite first.",
  },
  {
    step: 5,
    title: "Turn signal into the next shot",
    body: "Use opens, clicks, views, and repeat interest to drive precision follow-up on the right accounts.",
  },
];

export const lanePricing = {
  monthly: 7500,
  months: 2,
};

export const laneItems: LaneItemData[] = [
  { label: "Monthly lane", value: "$7,500", badge: "Base" },
  { label: "Initial scope", value: "2-month build lane" },
  { label: "Core outputs", value: "Target account attack map, proof surface, send direction" },
  { label: "Continuation gate", value: "Continue only if the signal and fit justify it" },
];

export const laneDeliverables: string[] = [
  "Ten-account priority map with strongest commercial gaps.",
  "Message angles tied to buyer behavior instead of generic personalisation theatre.",
  "Proof page packaging that gives the click somewhere worthy to land.",
  "Follow-up logic based on account signal, commercial upside, and next-best action.",
];

export const laneIntro =
  "This is not a retainer for motion theater. It is a short build lane to create the targeting, packaging, and follow-up logic that lets the send actually compound.";

export const continuationGate =
  "No lock-in. If the signal and commercial fit are weak after the build lane, we stop there.";

export const followUpTiers: FollowUpTier[] = [
  {
    title: "Tier 1 strike-now",
    body: "Same-day precision follow-up to the accounts already showing intent and commercial upside.",
  },
  {
    title: "Tier 2 watch",
    body: "Relevance-first nudge with one proof artifact tied to the specific account gap.",
  },
  {
    title: "Tier 3 reframe",
    body: "Short correction to the message, not another template spray across a weak premise.",
  },
  {
    title: "Sequence rule",
    body: "Every move maps to the account gap, the expected upside, and the single next action we want.",
  },
];

export const decisionContent: DecisionContent = {
  eyebrow: "Decision",
  title: "Keep worshipping quantity, or build sends buyers cannot ignore.",
  body:
    "Bring ten target accounts. We will return a priority map, the strongest gap angles, and the follow-up sequence direction that should happen next.",
  qualifier: "Not for teams that want volume theatre and vanity engagement screenshots.",
  promise: "A 20-minute conversation should leave you with a top-ten account attack map.",
  submitLabel: "Enter the Build Lane",
  secondaryCta: "Review the proof",
  successTitle: "Request received",
  successBody: "We will review the account context and come back with the next move.",
};

export const benchmarkCaption = "Cold test performance against directional B2B benchmarks";

export const benchmarkDisclaimer =
  "Benchmarks are directional. Click-heavy campaigns can include bot or prefetch noise, so decisions should weight downstream actions and account quality.";
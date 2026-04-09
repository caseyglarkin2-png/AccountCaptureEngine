export type CompareRow = {
  label: string;
  genericMotion: string;
  accountCapture: string;
};

export type CostItem = {
  label: string;
  body: string;
};

export type MetricCardData = {
  label: string;
  value: string;
  note: string;
  highlight?: string;
};

export type BenchmarkRow = {
  metric: string;
  observed: string;
  benchmark: string;
  read: string;
};

export type AccountSignal = {
  company: string;
  score: string;
  tier: string;
  gap: string;
  upside: string;
  move: string;
};

export type MechanismStep = {
  step: number;
  title: string;
  body: string;
};

export type LaneItemData = {
  label: string;
  value: string;
  badge?: string;
};

export type FollowUpTier = {
  title: string;
  body: string;
};

export type RouteEntry = {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  badge: string;
};

export type AudienceShift = {
  audience: string;
  weakRead: string;
  sharpRead: string;
  outcome: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  emphasis: string;
  body: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  asideEyebrow: string;
  asideTitle: string;
  asideBody: string;
  asideCallout: string;
};

export type DecisionContent = {
  eyebrow: string;
  title: string;
  body: string;
  qualifier: string;
  promise: string;
  submitLabel: string;
  secondaryCta: string;
  successTitle: string;
  successBody: string;
};
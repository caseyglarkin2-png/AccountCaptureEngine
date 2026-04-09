import type { MechanismStep as MechanismStepType } from "@/lib/content/types";

export function MechanismStep({ body, step, title }: MechanismStepType) {
  return (
    <li className="rounded-[1.5rem] border border-white/12 bg-white/5 p-5">
      <p className="eyebrow text-[var(--accent)]">Step {step}</p>
      <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
    </li>
  );
}
import type { LaneItemData } from "@/lib/content/types";

export function LaneItem({ badge, label, value }: LaneItemData) {
  return (
    <div className="rounded-[1.4rem] border border-white/12 bg-white/5 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-[0.22em] text-white/56">{label}</p>
        {badge ? <span className="rounded-full bg-white/8 px-2 py-1 text-[0.68rem] uppercase tracking-[0.18em] text-white/70">{badge}</span> : null}
      </div>
      <p className="mt-3 text-base font-medium text-white">{value}</p>
    </div>
  );
}
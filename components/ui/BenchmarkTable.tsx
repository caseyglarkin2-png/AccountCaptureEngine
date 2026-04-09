import type { BenchmarkRow } from "@/lib/content/types";

type BenchmarkTableProps = {
  caption: string;
  disclaimer: string;
  rows: BenchmarkRow[];
};

export function BenchmarkTable({ caption, disclaimer, rows }: BenchmarkTableProps) {
  return (
    <div className="overflow-x-auto rounded-[1.75rem] border border-white/10 bg-[rgb(9_17_32_/_0.72)]">
      <table className="min-w-[820px] w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.22em] text-white/56">
            <th className="px-6 py-4" scope="col">
              Metric
            </th>
            <th className="px-6 py-4" scope="col">
              Observed
            </th>
            <th className="px-6 py-4" scope="col">
              Directional benchmark
            </th>
            <th className="px-6 py-4" scope="col">
              Commercial read
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-b border-white/8 last:border-b-0" key={row.metric}>
              <th className="px-6 py-5 text-left font-medium text-white" scope="row">
                {row.metric}
              </th>
              <td className="px-6 py-5 font-semibold text-[var(--accent)]">{row.observed}</td>
              <td className="px-6 py-5 text-muted">{row.benchmark}</td>
              <td className="px-6 py-5 text-white/88">{row.read}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="px-6 py-4 text-xs leading-relaxed text-white/56" colSpan={4}>
              {disclaimer}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
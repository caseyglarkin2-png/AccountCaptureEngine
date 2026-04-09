import type { CompareRow } from "@/lib/content/types";

type CompareTableProps = {
  caption: string;
  rows: CompareRow[];
};

export function CompareTable({ caption, rows }: CompareTableProps) {
  return (
    <div className="overflow-x-auto rounded-[1.75rem] border border-white/10 bg-[rgb(9_17_32_/_0.72)]">
      <table className="min-w-[760px] w-full text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-white/10 text-left text-xs uppercase tracking-[0.22em] text-white/56">
            <th className="px-6 py-4" scope="col">
              Lever
            </th>
            <th className="px-6 py-4" scope="col">
              Quantity motion
            </th>
            <th className="px-6 py-4" scope="col">
              Account capture
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr className="border-b border-white/8 last:border-b-0" key={row.label}>
              <th className="px-6 py-5 text-left font-medium text-white" scope="row">
                {row.label}
              </th>
              <td className="px-6 py-5 text-muted">{row.genericMotion}</td>
              <td className="px-6 py-5 text-white/88">{row.accountCapture}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
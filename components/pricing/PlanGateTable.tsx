import type { GateRow } from '@/lib/pricing-verticals'

export function PlanGateTable({ title, columns, rows }: { title: string; columns: string[]; rows: GateRow[] }) {
  return (
    <div className="mx-auto mb-16 max-w-5xl">
      <h2 className="mb-6 text-center text-2xl font-bold text-text-primary">{title}</h2>
      <div className="overflow-x-auto rounded-2xl border border-border bg-bg-card">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-border text-text-primary">
              <th scope="col" className="px-4 py-3 font-bold">What you get</th>
              {columns.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 font-bold">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="text-text-secondary">
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-border last:border-0">
                <th scope="row" className="px-4 py-3 font-semibold text-text-primary">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={`px-4 py-3 ${v === '—' ? 'text-text-muted' : v === '✓' ? 'font-bold text-wa' : ''}`}>
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

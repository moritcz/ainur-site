type Stat = { value: string; label: string; note: string }

export default function StatStrip({ stats, label }: { stats: Stat[]; label: string }) {
  return (
    <dl aria-label={label} className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-6 bg-card p-6">
          <dt className="text-xs tracking-[0.16em] text-muted-foreground uppercase">{stat.label}</dt>
          <dd>
            <span className="block font-serif text-4xl tracking-[-0.02em] tabular-nums">{stat.value}</span>
            <span className="mt-1 block text-sm text-brand">{stat.note}</span>
          </dd>
        </div>
      ))}
    </dl>
  )
}

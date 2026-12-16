import type { SmartGoal } from '@/content/goals'

export default function SmartGoalCard({ goal }: { goal: SmartGoal }) {
  const titleId = `goal-${goal.horizon.slice(0, 4)}`

  return (
    <article
      aria-labelledby={titleId}
      className="grid gap-8 rounded-xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-[17rem_1fr] lg:gap-12"
    >
      <div>
        <p className="font-serif text-6xl tracking-[-0.03em] text-brand italic tabular-nums sm:text-7xl">{goal.term}</p>
        <h3 id={titleId} className="mt-4 font-serif text-3xl leading-tight tracking-[-0.02em] text-balance">
          {goal.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{goal.horizon}</p>
      </div>
      <dl className="divide-y divide-border">
        {goal.rows.map((row) => (
          <div key={row.letter} className="grid gap-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <dt className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent font-serif text-lg text-brand italic">
                {row.letter}
              </span>
              <span className="text-sm text-muted-foreground">{row.label}</span>
            </dt>
            <dd className="text-sm leading-6 text-pretty sm:pt-1.5">{row.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

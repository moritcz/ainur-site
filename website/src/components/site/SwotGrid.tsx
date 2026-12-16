import { Badge } from '@/components/ui/badge'
import { modules, swot } from '@/content/self-analysis'
import { cn } from '@/lib/utils'

export default function SwotGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {swot.map((block) => (
        <article
          key={block.letter}
          aria-labelledby={`swot-${block.letter}`}
          className={cn(
            'relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8',
            block.letter === 'S' && 'glow-brand',
          )}
        >
          <div className="flex items-start justify-between gap-6">
            <h3 id={`swot-${block.letter}`} className="text-xl font-semibold tracking-tight">
              {block.title}
            </h3>
            <span aria-hidden="true" className="-mt-2 text-6xl leading-none font-bold text-brand">
              {block.letter}
            </span>
          </div>
          <ol className="mt-6 space-y-5">
            {block.factors.map((factor, index) => (
              <li key={factor.text} className="grid grid-cols-[1.75rem_1fr] gap-3 text-sm leading-6">
                <span className="text-muted-foreground tabular-nums">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p>{factor.text}</p>
                  {factor.tags && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {factor.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-brand/40 text-brand">
                          {modules[tag]}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  )
}

import { Badge } from '@/components/ui/badge'
import { modules, swot } from '@/content/self-analysis'
import { cn } from '@/lib/utils'

export default function SwotGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-border bg-border md:grid-cols-2">
      {swot.map((block) => (
        <article
          key={block.letter}
          aria-labelledby={`swot-${block.letter}`}
          className={cn('p-6 sm:p-10', block.letter === 'W' || block.letter === 'O' ? 'bg-accent' : 'bg-card')}
        >
          <h3 id={`swot-${block.letter}`} className="flex items-baseline gap-4 font-serif text-2xl tracking-[-0.01em] sm:text-3xl">
            <span aria-hidden="true" className="text-5xl leading-none text-brand italic sm:text-6xl">
              {block.letter}
            </span>
            {block.title}
          </h3>
          <ul className="mt-6 space-y-4">
            {block.factors.map((factor) => (
              <li key={factor.text} className="grid grid-cols-[0.75rem_1fr] gap-3 text-[0.95rem] leading-6">
                <span aria-hidden="true" className="mt-2.5 size-1.5 rounded-full bg-brand" />
                <div>
                  <p>{factor.text}</p>
                  {factor.tags && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {factor.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="border-brand/35 bg-card/60 text-brand">
                          {modules[tag]}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}

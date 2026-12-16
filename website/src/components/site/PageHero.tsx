import { Sparkle } from 'lucide-react'
import type { ReactNode } from 'react'

import { CherryBranch } from '@/components/site/Illustrations'

type PageHeroProps = {
  eyebrow: string
  title: string
  subtitle: string
  glyph: string
  children?: ReactNode
}

export default function PageHero({ eyebrow, title, subtitle, glyph, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="dark hero-band relative overflow-hidden">
      <div
        aria-hidden="true"
        className={
          glyph.length > 2
            ? 'outline-glyph pointer-events-none absolute right-0 -bottom-6 font-serif text-[clamp(7rem,18vw,15rem)] leading-none select-none'
            : 'outline-glyph pointer-events-none absolute right-4 -bottom-10 font-serif text-[clamp(9rem,28vw,22rem)] leading-none select-none'
        }
      >
        {glyph}
      </div>
      <div className="pointer-events-none absolute -top-3 -right-8 w-40 opacity-90 sm:-top-2 sm:-right-6 sm:w-96" aria-hidden="true">
        <CherryBranch />
      </div>
      <div className="glow-halo pointer-events-none absolute -top-40 -left-40 size-[36rem]" aria-hidden="true" />
      <div className="site-container relative py-16 sm:py-24 lg:py-28">
        <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-brand uppercase">
          <Sparkle aria-hidden="true" className="size-3.5 fill-current" />
          {eyebrow}
        </p>
        <h1 id="page-title" className="mt-6 max-w-4xl font-serif text-5xl leading-[1.05] tracking-[-0.03em] text-balance sm:text-7xl">
          {title}
          <em className="block text-brand">{subtitle}</em>
        </h1>
        {children && (
          <div className="mt-8 max-w-2xl space-y-6 text-base leading-7 text-muted-foreground text-pretty sm:text-lg">
            {children}
          </div>
        )}
      </div>
    </section>
  )
}

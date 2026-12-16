import type { ReactNode } from 'react'

type PageHeroProps = {
  eyebrow: string
  title: string
  subtitle: string
  glyph: string
  children?: ReactNode
}

export default function PageHero({ eyebrow, title, subtitle, glyph, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-border">
      <div
        aria-hidden="true"
        className={
          glyph.length > 2
            ? 'outline-glyph pointer-events-none absolute -top-2 right-0 text-[clamp(7rem,18vw,15rem)] leading-none font-bold tracking-tighter select-none'
            : 'outline-glyph pointer-events-none absolute -top-4 right-0 text-[clamp(9rem,30vw,24rem)] leading-none font-bold tracking-tighter select-none'
        }
      >
        {glyph}
      </div>
      <div className="glow-halo pointer-events-none absolute -top-40 -left-40 size-[36rem] opacity-60" aria-hidden="true" />
      <div className="site-container relative py-16 sm:py-24 lg:py-28">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
        <h1 id="page-title" className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
          {title}
          <span className="block font-light text-muted-foreground">{subtitle}</span>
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

import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { pages, type PagePath } from '@/lib/site'

export default function PageFooter({ current }: { current: PagePath }) {
  const index = pages.findIndex((page) => page.path === current)
  const previous = pages[index - 1]
  const next = pages[index + 1]

  return (
    <footer className="border-t border-border">
      <nav aria-label="Келесі бет" className="site-container flex flex-wrap items-center justify-between gap-4 py-8">
        {previous ? (
          <Link to={previous.href} className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
            <ArrowLeft aria-hidden="true" />
            {previous.label}
          </Link>
        ) : (
          <span />
        )}
        <Link to={next?.href ?? '/'} className={buttonVariants({ variant: 'outline', size: 'lg' })}>
          {next ? next.label : 'Басына қайту'}
          <ArrowRight aria-hidden="true" />
        </Link>
      </nav>
      <div className="site-container flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>
          {profile.name} · {profile.program} · {profile.city}, 2026
        </span>
        <span>«Жеке даму негіздері» пәні бойынша жеке жоба</span>
      </div>
    </footer>
  )
}

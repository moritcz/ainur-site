import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { pages, type PagePath } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function PageFooter({ current }: { current: PagePath }) {
  const index = pages.findIndex((page) => page.path === current)
  const previous = pages[index - 1]
  const next = pages[index + 1]

  return (
    <footer className="border-t border-border">
      <div className="site-container flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-3xl tracking-[-0.02em]">
            {profile.name} <em className="text-brand">{profile.familyName}</em>
          </p>
          <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            ЖДН / {profile.program} · {profile.city}, 2026
          </p>
        </div>
        <nav aria-label="Келесі бет" className="flex flex-wrap items-center gap-3">
          {previous && (
            <Link to={previous.href} className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
              <ArrowLeft aria-hidden="true" />
              {previous.label}
            </Link>
          )}
          <Link to={next?.href ?? '/'} className={cn(buttonVariants({ size: 'lg' }), 'rounded-full px-5')}>
            {next ? next.label : 'Басына қайту'}
            <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </footer>
  )
}

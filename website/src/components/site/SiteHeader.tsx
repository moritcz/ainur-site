import { MessageCircle } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink } from 'react-router'

import { buttonVariants } from '@/components/ui/button'
import { profile } from '@/content/profile'
import { pages, type PagePath } from '@/lib/site'
import { cn } from '@/lib/utils'

export default function SiteHeader({ current }: { current: PagePath }) {
  const mobileNav = useRef<HTMLElement>(null)
  const position = pages.findIndex((page) => page.path === current) + 1

  // The narrow navigation scrolls sideways; keep the current page visible in it.
  useEffect(() => {
    mobileNav.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [current])

  return (
    <header className="dark sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="site-container flex h-16 items-center gap-4">
        <Link
          to="/"
          className="rounded-sm font-serif text-lg tracking-[0.12em] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label={`${profile.name} — басты бет`}
        >
          {profile.wordmark}
          <span className="text-brand">.</span>
        </Link>
        <nav aria-label="Беттер" className="hidden flex-1 items-center justify-center gap-1 lg:flex">
          {pages.map((page) => (
            <NavLink key={page.path} to={page.href} end className={navLinkClass}>
              {page.label}
            </NavLink>
          ))}
        </nav>
        <span className="ml-auto text-xs text-muted-foreground tabular-nums lg:ml-0" aria-hidden="true">
          {String(position).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
        </span>
        <a
          href={profile.phone.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'rounded-full')}
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp
        </a>
      </div>
      <nav
        ref={mobileNav}
        aria-label="Беттер"
        className="no-scrollbar flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden"
      >
        {pages.map((page) => (
          <NavLink key={page.path} to={page.href} end className={navLinkClass}>
            {page.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'relative shrink-0 rounded-sm px-3 py-2 text-sm whitespace-nowrap transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
    'after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-brand after:transition-opacity',
    isActive ? 'text-foreground after:opacity-100' : 'text-muted-foreground after:opacity-0 hover:text-foreground',
  )
}

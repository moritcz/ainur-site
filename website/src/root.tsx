import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'

import StatusMessage from '@/components/site/StatusMessage'
import { assetUrl } from '@/lib/site'
import '@/styles/production.css'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="kk" className="dark">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="dark" />
        <meta name="theme-color" content="#0b0b0b" />
        <link rel="icon" type="image/svg+xml" href={assetUrl('favicon.svg')} />
        <link rel="icon" href={assetUrl('favicon.ico')} sizes="32x32" />
        <link rel="apple-touch-icon" href={assetUrl('apple-touch-icon.png')} />
        <Meta />
        <Links />
      </head>
      <body>
        <a
          className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          href="#main-content"
        >
          Мазмұнға өту
        </a>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export default function Root() {
  return <Outlet />
}

export function ErrorBoundary() {
  return (
    <>
      <title>Бетті ашу мүмкін болмады — Айнұр</title>
      <StatusMessage title="Бетті ашу мүмкін болмады" text="Қате орын алды. Басты бетке оралыңыз." />
    </>
  )
}

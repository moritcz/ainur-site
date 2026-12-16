import { MapPin } from 'lucide-react'
import type { ReactNode } from 'react'

import { MountainsArt, StudyArt } from '@/components/site/Illustrations'
import { profile } from '@/content/profile'
import { assetUrl } from '@/lib/site'

type IntroHeroProps = {
  eyebrow: string
  title: string
  role: string
  art: 'mountains' | 'study'
  caption: ReactNode
  actions: ReactNode
  children: ReactNode
}

export default function IntroHero({ eyebrow, title, role, art, caption, actions, children }: IntroHeroProps) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden border-b border-border">
      <div className="glow-halo pointer-events-none absolute -top-48 -left-48 size-[40rem] opacity-70" aria-hidden="true" />
      <div className="site-container relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
          <h1 id="page-title" className="mt-5 text-6xl font-semibold tracking-tight sm:text-8xl">
            {title}
            <span className="text-brand">.</span>
          </h1>
          <p className="mt-5 text-lg font-medium text-pretty sm:text-xl">{role}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 text-brand" />
            {profile.city} · {profile.university}
          </p>
          <div className="mt-8 max-w-xl space-y-4 text-base leading-7 text-muted-foreground text-pretty sm:text-lg">
            {children}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">{actions}</div>
        </div>
        <figure className="mx-auto w-full max-w-md lg:max-w-none">
          <div className="glow-surface relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card">
            {profile.photo ? (
              <img src={assetUrl(profile.photo.src)} alt={profile.photo.alt} className="size-full object-cover" />
            ) : art === 'mountains' ? (
              <MountainsArt />
            ) : (
              <StudyArt />
            )}
          </div>
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-xs tracking-[0.2em] text-muted-foreground uppercase">
            {caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

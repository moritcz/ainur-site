import { MapPin, Sparkle } from 'lucide-react'
import type { ReactNode } from 'react'

import { CherryBranch, MountainsArt, StudyArt } from '@/components/site/Illustrations'
import { profile } from '@/content/profile'
import { assetUrl } from '@/lib/site'

type IntroHeroProps = {
  eyebrow: string
  role: string
  art: 'mountains' | 'study'
  caption: ReactNode
  actions: ReactNode
  children: ReactNode
}

export default function IntroHero({ eyebrow, role, art, caption, actions, children }: IntroHeroProps) {
  return (
    <section aria-labelledby="page-title" className="dark hero-band relative overflow-hidden">
      <div className="glow-halo pointer-events-none absolute -top-48 -left-48 size-[40rem]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-3 -right-8 w-40 opacity-90 sm:-top-2 sm:-right-6 sm:w-96" aria-hidden="true">
        <CherryBranch />
      </div>
      <div className="site-container relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-brand uppercase">
            <Sparkle aria-hidden="true" className="size-3.5 fill-current" />
            {eyebrow}
            <span aria-hidden="true" className="hidden h-px w-16 bg-brand/50 sm:block" />
          </p>
          <h1 id="page-title" className="mt-6 font-serif text-6xl leading-[1.02] tracking-[-0.03em] sm:text-8xl">
            {profile.name}
            <em className="block text-brand">{profile.familyName}</em>
          </h1>
          <p className="mt-6 text-lg font-medium text-pretty sm:text-xl">{role}</p>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 text-brand" />
            {profile.city} · {profile.university}
          </p>
          <div className="mt-8 max-w-xl space-y-4 text-base leading-7 text-muted-foreground text-pretty sm:text-lg">
            {children}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">{actions}</div>
        </div>
        <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute -top-4 -right-4 bottom-12 left-6 border border-brand/40" />
          <div className="glow-surface relative aspect-[4/5] overflow-hidden rounded-sm bg-card">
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

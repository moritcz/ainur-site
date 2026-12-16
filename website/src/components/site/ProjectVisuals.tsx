import { originGroups, wordClassGroups } from '@/content/portfolio'
import { assetUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

// Pastel per group, in the same order as Ainur's slides.
const originTone = {
  native: 'bg-pastel-pink',
  sino: 'bg-pastel-blue',
  loan: 'bg-pastel-yellow',
} as const

const mascotTone = {
  pink: 'bg-pastel-pink',
  blue: 'bg-pastel-blue',
  yellow: 'bg-pastel-yellow',
  green: 'bg-pastel-green',
  lavender: 'bg-pastel-lavender',
} as const

export function OriginBoard() {
  return (
    <figure>
      <ul className="grid gap-3 sm:grid-cols-3">
        {originGroups.map((group) => (
          <li key={group.key} className={cn('rounded-2xl p-5 text-neutral-900', originTone[group.key])}>
            <p className="text-5xl font-semibold tracking-tight tabular-nums">10</p>
            <p lang="ko" className="mt-4 text-lg font-semibold">
              {group.ko}
            </p>
            <p className="text-sm">{group.kk}</p>
            <p lang="ko" className="mt-4 border-t border-neutral-900/15 pt-3 text-sm text-neutral-700">
              {group.examples}
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        30 сөз — әр топта 10 сөзден, яғни 33,3%-дан.
      </figcaption>
    </figure>
  )
}

export function MascotBoard() {
  return (
    <figure>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {wordClassGroups.map((group) => (
          <li
            key={group.ko}
            className={cn('flex flex-col items-center rounded-2xl p-3 text-center text-neutral-900', mascotTone[group.mascot])}
          >
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet={assetUrl(`images/mascots/${group.mascot}.png`)} />
              <img
                src={assetUrl(`images/mascots/${group.mascot}.gif`)}
                alt=""
                width={360}
                height={340}
                loading="lazy"
                className="h-auto w-full max-w-28"
              />
            </picture>
            <p lang="ko" className="mt-1 text-base font-semibold">
              {group.ko}
            </p>
            <p className="text-xs leading-4">{group.kk}</p>
            <p lang="ko" className="mt-2 text-xs text-neutral-700">
              {group.parts}
            </p>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        9 сөз табы → 5 функционалдық топ. Маскоттар — презентациямнан.
      </figcaption>
    </figure>
  )
}

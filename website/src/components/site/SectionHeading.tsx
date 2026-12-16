import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  /** Last words of the title, set in italic celadon as in the example sites. */
  accent?: string
  children?: ReactNode
}

export default function SectionHeading({ id, eyebrow, title, accent, children }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.025em] text-balance sm:text-6xl">
        {title}
        {accent && <em className="text-brand"> {accent}</em>}
      </h2>
      <span aria-hidden="true" className="mt-5 block h-0.5 w-10 bg-blossom" />
      {children && <div className="mt-5 text-base leading-7 text-muted-foreground text-pretty sm:text-lg">{children}</div>}
    </div>
  )
}

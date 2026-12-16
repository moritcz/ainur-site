import type { ReactNode } from 'react'

type SectionHeadingProps = {
  id: string
  eyebrow: string
  title: string
  children?: ReactNode
}

export default function SectionHeading({ id, eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{eyebrow}</p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {children && <div className="mt-5 text-base leading-7 text-muted-foreground text-pretty sm:text-lg">{children}</div>}
    </div>
  )
}

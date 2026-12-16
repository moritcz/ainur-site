import type { ReactNode } from 'react'

export default function NoteBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="@container rounded-3xl border border-border bg-card/60 p-6 sm:p-10">
      <div className="grid gap-6 @3xl:grid-cols-[15rem_1fr] @3xl:gap-12">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <div className="space-y-4 leading-7 text-muted-foreground text-pretty">{children}</div>
      </div>
    </div>
  )
}

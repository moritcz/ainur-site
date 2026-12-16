import type { ReactNode } from 'react'

import type { ProjectCase as ProjectCaseData } from '@/content/portfolio'

export default function ProjectCase({ project, visual }: { project: ProjectCaseData; visual: ReactNode }) {
  const titleId = `project-${project.number}`

  return (
    <article aria-labelledby={titleId} className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="grid gap-6 p-6 sm:p-10 lg:grid-cols-[6rem_1fr] lg:gap-10">
        <span aria-hidden="true" className="font-serif text-6xl leading-none text-brand/35 italic sm:text-7xl">
          {project.number}
        </span>
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">{project.type}</p>
          <p lang="ko" className="mt-4 text-lg text-muted-foreground">
            {project.titleKo}
          </p>
          <h3 id={titleId} className="mt-1 font-serif text-3xl leading-tight tracking-[-0.02em] text-balance sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground text-pretty">{project.lead}</p>
        </div>
      </div>
      <div className="grid gap-px border-t border-border bg-border lg:grid-cols-[1.1fr_1fr]">
        <div className="bg-card p-6 sm:p-10">{visual}</div>
        <dl className="space-y-6 bg-card p-6 sm:p-10">
          {[
            { term: 'Міндет', text: project.task },
            { term: 'Әрекеттер', text: project.actions },
            { term: 'Нәтиже', text: project.result },
          ].map((item) => (
            <div key={item.term} className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-4">
              <dt>
                <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-brand">{item.term}</span>
              </dt>
              <dd className="text-sm leading-6 text-pretty sm:pt-0.5">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  )
}

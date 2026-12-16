import { ArrowUpRight, CircleCheck } from 'lucide-react'

import ContactPanel from '@/components/site/ContactPanel'
import NoteBlock from '@/components/site/NoteBlock'
import PageFooter from '@/components/site/PageFooter'
import PageHero from '@/components/site/PageHero'
import PageMeta from '@/components/site/PageMeta'
import SectionHeading from '@/components/site/SectionHeading'
import SiteHeader from '@/components/site/SiteHeader'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { monthlySaving, practiceNotes, quarters, requirements, roadmapMonths, type RoadmapMonth } from '@/content/roadmap'

const tenge = new Intl.NumberFormat('ru-RU')

export default function Roadmap() {
  const yearCost = roadmapMonths.reduce((sum, month) => sum + month.cost, 0)
  const yearSaving = monthlySaving * 12

  return (
    <>
      <PageMeta
        path="/roadmap"
        title="2027 жылғы жол картасы — Айнұр Алмазқызы"
        description="12 айлық жол картасы: курстар, дағдылар, өлшенетін нәтижелер, тоқсан сайынғы бақылау нүктелері және теңгемен есептелген жылдық бюджет."
      />
      <SiteHeader current="/roadmap" />
      <main id="main-content">
        <PageHero eyebrow="04 / Жол картасы (Roadmap)" title="Менің" subtitle="2027 жылым" glyph="12">
          <p>
            Аптасына 8 сағат тілдер мен аудармаға. Әр ай сайын жеке бюджетімнен {tenge.format(monthlySaving)} ₸
            жинаймын. Жол картасы бір жылдық SMART-мақсатқа — TOPIK II 3–4급 және IELTS 7.5 — жетелейді.
          </p>
        </PageHero>

        <section aria-labelledby="quarters-title" className="site-container space-y-10 py-16 sm:py-24">
          <SectionHeading id="quarters-title" eyebrow="Бақылау нүктелері" title="Тоқсан сайын" accent="тексеремін" />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quarters.map((quarter) => (
              <li key={quarter.name} className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
                <div>
                  <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">{quarter.deadline}</p>
                  <h3 className="mt-2 font-serif text-3xl tracking-[-0.02em]">{quarter.name}</h3>
                </div>
                <p className="flex-1 text-sm leading-6 text-pretty">{quarter.result}</p>
                <p className="border-t border-border pt-4 text-sm font-medium text-brand tabular-nums">{quarter.money}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="months-title" className="site-container space-y-10 pb-16 sm:pb-24">
          <SectionHeading id="months-title" eyebrow="12 ай" title="Ай сайынғы" accent="жоспар" />
          <div className="hidden overflow-hidden rounded-xl border border-border bg-card md:block">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-6 py-4">Ай</TableHead>
                  <TableHead className="py-4">Курс / ресурс</TableHead>
                  <TableHead className="py-4">Меңгерілетін дағды</TableHead>
                  <TableHead className="py-4">Өлшенетін нәтиже</TableHead>
                  <TableHead className="px-6 py-4 text-right">Шығын, ₸</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roadmapMonths.map((month) => (
                  <TableRow key={month.month}>
                    <TableCell className="px-6 py-4 align-top font-medium">{month.month}</TableCell>
                    <TableCell className="max-w-64 py-4 align-top whitespace-normal">
                      <Resource month={month} />
                    </TableCell>
                    <TableCell className="py-4 align-top whitespace-normal text-muted-foreground">{month.skill}</TableCell>
                    <TableCell className="max-w-72 py-4 align-top whitespace-normal">{month.result}</TableCell>
                    <TableCell className="px-6 py-4 text-right align-top tabular-nums">
                      {month.cost ? tenge.format(month.cost) : '0'}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <ol className="grid gap-3 md:hidden">
            {roadmapMonths.map((month) => (
              <li key={month.month} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold">{month.month}</h3>
                  <span className="text-sm text-muted-foreground tabular-nums">{tenge.format(month.cost)} ₸</span>
                </div>
                <p className="mt-2 text-sm">
                  <Resource month={month} />
                </p>
                <p className="mt-1 text-sm text-brand">{month.skill}</p>
                <p className="mt-3 border-t border-border pt-3 text-sm leading-6 text-muted-foreground">{month.result}</p>
              </li>
            ))}
          </ol>

          <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            <div className="bg-brand p-6 text-brand-foreground">
              <dt className="text-xs tracking-[0.16em] uppercase opacity-75">Жылдық бюджет</dt>
              <dd className="mt-6 font-serif text-4xl tracking-[-0.02em] tabular-nums">{tenge.format(yearCost)} ₸</dd>
            </div>
            <div className="bg-card p-6">
              <dt className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Қаржыландыру көзі</dt>
              <dd className="mt-6">
                <span className="block font-serif text-4xl tracking-[-0.02em] tabular-nums">{tenge.format(yearSaving)} ₸</span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  Жеке жинақ: 12 × {tenge.format(monthlySaving)} ₸
                </span>
              </dd>
            </div>
            <div className="bg-card p-6">
              <dt className="text-xs tracking-[0.16em] text-muted-foreground uppercase">Резерв</dt>
              <dd className="mt-6">
                <span className="block font-serif text-4xl tracking-[-0.02em] tabular-nums">
                  {tenge.format(yearSaving - yearCost)} ₸
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">Шығыстарды әр тоқсан соңында салыстырамын</span>
              </dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="requirements-title" className="site-container grid gap-4 pb-16 sm:pb-24 lg:grid-cols-[1fr_1.4fr]">
          <article className="rounded-xl border border-border bg-card p-6 sm:p-10">
            <h2 id="requirements-title" className="font-serif text-2xl tracking-[-0.02em]">
              Жоспарға міндетті түрде енгізілді
            </h2>
            <ul className="mt-6 space-y-4">
              {requirements.map((requirement) => (
                <li key={requirement.item} className="flex gap-3">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />
                  <span>
                    <span className="block font-medium">{requirement.item}</span>
                    <span className="block text-sm text-muted-foreground">{requirement.where}</span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
          <NoteBlock title="Іс жүзінде">
            {practiceNotes.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </NoteBlock>
        </section>

        <ContactPanel />
      </main>
      <PageFooter current="/roadmap" />
    </>
  )
}

function Resource({ month }: { month: RoadmapMonth }) {
  return month.href ? (
    <a
      href={month.href}
      target="_blank"
      rel="noopener noreferrer"
      className="underline decoration-border underline-offset-4 hover:decoration-brand"
    >
      {month.resource}
      <ArrowUpRight aria-hidden="true" className="ml-1 inline size-3.5 align-[-0.125em] text-muted-foreground" />
    </a>
  ) : (
    month.resource
  )
}

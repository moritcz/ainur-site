import ContactPanel from '@/components/site/ContactPanel'
import NoteBlock from '@/components/site/NoteBlock'
import PageFooter from '@/components/site/PageFooter'
import PageHero from '@/components/site/PageHero'
import PageMeta from '@/components/site/PageMeta'
import SectionHeading from '@/components/site/SectionHeading'
import SiteHeader from '@/components/site/SiteHeader'
import SmartGoalCard from '@/components/site/SmartGoalCard'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { contribution, educationBudget, incomePlan, incomeReasoning, ownProject, smartGoals } from '@/content/goals'

export default function Goals() {
  return (
    <>
      <PageMeta
        path="/goals"
        title="SMART-мақсаттар: 1, 3 және 5 жыл — Айнұр Алмазқызы"
        description="Айнұрдың SMART-мақсаттары: 2027 жылы TOPIK II 3–4급 және IELTS 7.5, 2031 жылы халықаралық компанияда аудармашы. Табыс пен оқу шығынының есебі."
      />
      <SiteHeader current="/goals" />
      <main id="main-content">
        <PageHero eyebrow="02 / SMART бойынша мақсаттар" title="Менің мақсаттарым" subtitle="1, 3 және 5 жылға" glyph="2031">
          <p>
            SWOT қорытындыларына сүйенген үш мақсат: сертификаттардан бастап халықаралық компаниядағы жұмысқа және
            өзімнің «Токки» жобама дейін.
          </p>
        </PageHero>

        <section aria-label="SMART-мақсаттар" className="site-container space-y-6 py-16 sm:py-24">
          {smartGoals.map((goal) => (
            <SmartGoalCard key={goal.term} goal={goal} />
          ))}
        </section>

        <section aria-labelledby="income-title" className="site-container space-y-10 pb-16 sm:pb-24">
          <SectionHeading id="income-title" eyebrow={incomePlan.caption} title="Табысым" accent="неден құралады" />
          <dl className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[...incomePlan.parts, incomePlan.total].map((part) => (
              <div
                key={part.label}
                className={
                  part === incomePlan.total
                    ? 'flex flex-col gap-6 bg-brand p-6 text-brand-foreground'
                    : 'flex flex-col gap-6 bg-card p-6'
                }
              >
                <dt className="text-xs tracking-[0.16em] uppercase opacity-75">{part.label}</dt>
                <dd>
                  <span className="block font-serif text-4xl tracking-[-0.02em] tabular-nums">{part.amount}</span>
                  <span className="mt-1 block text-sm opacity-75">{part.note}</span>
                </dd>
              </div>
            ))}
          </dl>

          <NoteBlock title="Менің есебім">
            {incomeReasoning.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Accordion>
              <AccordionItem value="budget" className="border-t border-border">
                <AccordionTrigger className="text-base text-foreground">
                  Бес жылдық оқу бюджеті — {educationBudget.total}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="divide-y divide-border rounded-lg border border-border">
                    {educationBudget.rows.map((row) => (
                      <li key={row.year} className="grid grid-cols-[3.5rem_1fr_auto] gap-4 px-4 py-3 text-sm">
                        <span className="font-medium text-foreground tabular-nums">{row.year}</span>
                        <span>{row.items}</span>
                        <span className="text-foreground tabular-nums">{row.amount} ₸</span>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </NoteBlock>

          <div className="grid gap-4 lg:grid-cols-2">
            <article className="glow-brand rounded-xl border border-border bg-card p-6 sm:p-10">
              <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Өз ісім</p>
              <h3 className="mt-4 flex items-baseline gap-3 font-serif text-4xl tracking-[-0.02em]">
                {ownProject.name}
                <span lang="ko" className="text-xl font-normal text-muted-foreground">
                  {ownProject.korean}
                </span>
              </h3>
              <p className="mt-4 leading-7 text-muted-foreground text-pretty">{ownProject.text}</p>
            </article>
            <article className="rounded-xl border border-border bg-card p-6 sm:p-10">
              <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Қоғам мен экологияға үлес</p>
              <h3 className="mt-4 font-serif text-4xl tracking-[-0.02em]">Мамандығымның пайдасы</h3>
              <div className="mt-4 space-y-3 leading-7 text-muted-foreground text-pretty">
                {contribution.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
        </section>

        <ContactPanel />
      </main>
      <PageFooter current="/goals" />
    </>
  )
}

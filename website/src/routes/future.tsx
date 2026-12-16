import { ArrowUpRight, ShieldCheck } from 'lucide-react'

import ContactPanel from '@/components/site/ContactPanel'
import NoteBlock from '@/components/site/NoteBlock'
import PageFooter from '@/components/site/PageFooter'
import PageHero from '@/components/site/PageHero'
import PageMeta from '@/components/site/PageMeta'
import SectionHeading from '@/components/site/SectionHeading'
import SiteHeader from '@/components/site/SiteHeader'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  aiLimits,
  authorship,
  direction,
  honestyDeclaration,
  licenses,
  portrait,
  reflection,
  sourceGroups,
  sourcesNote,
} from '@/content/future'

export default function Future() {
  return (
    <>
      <PageMeta
        path="/future"
        title="5 жылдан кейін мен кіммін? — Айнұр Алмазқызы"
        description="2031 жылғы кәсіби портрет: халықаралық компаниядағы аудармашы. ЖДН алты модулі бойынша рефлексия, дереккөздер және академиялық адалдық декларациясы."
      />
      <SiteHeader current="/future" />
      <main id="main-content">
        <PageHero eyebrow="05 / Қорытынды" title="5 жылдан кейін" subtitle="мен кіммін?" glyph="05">
          <p>
            2031 жылы мен халықаралық компанияда корей және ағылшын тілдерінің аудармашысы болып жұмыс істеймін.
            Әріптестеріме Корея мен басқа елдердің серіктестерімен түсінісуге көмектесемін және жаңадан
            бастаушыларға арналған тегін «Токки» карточкаларын жүргіземін.
          </p>
        </PageHero>

        <section aria-labelledby="portrait-title" className="site-container space-y-10 py-16 sm:py-24">
          <SectionHeading id="portrait-title" eyebrow="Кәсіби портрет · 2031" title="Мамандық, табыс және" accent="үлес" />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {portrait.map((item, index) => (
              <li
                key={item.title}
                className={
                  index === 0
                    ? 'glow-brand flex flex-col gap-4 rounded-xl border border-border bg-card p-6 sm:col-span-2 lg:col-span-1'
                    : 'flex flex-col gap-4 rounded-xl border border-border bg-card p-6'
                }
              >
                <span className="text-xs tracking-[0.16em] text-muted-foreground uppercase tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold tracking-tight text-brand">{item.title}</h3>
                <p className="text-sm leading-6 text-pretty">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <NoteBlock title="Менің бағытым">
              {direction.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </NoteBlock>
            <article className="rounded-xl border border-border bg-card p-6 sm:p-10">
              <h3 className="flex items-center gap-3 font-serif text-2xl tracking-[-0.02em]">
                <ShieldCheck aria-hidden="true" className="size-5 text-brand" />
                ЖИ-ге сеніп тапсырмаймын
              </h3>
              <ul className="mt-6 space-y-4 text-sm leading-6 text-muted-foreground">
                {aiLimits.map((limit) => (
                  <li key={limit} className="border-l-2 border-brand/60 pl-4">
                    {limit}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section aria-labelledby="reflection-title" className="border-y border-border bg-card/40">
          <div className="site-container space-y-10 py-16 sm:py-24">
            <SectionHeading id="reflection-title" eyebrow="Рефлексия · 1–5 кезеңдер" title="ЖДН модульдері маған" accent="не берді" />
            <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
              {reflection.map((item, index) => (
                <li key={item.module} className="grid gap-3 p-6 md:grid-cols-[3rem_1.1fr_6rem_1.5fr] md:items-baseline md:gap-6">
                  <span className="text-sm text-muted-foreground tabular-nums">М{index + 1}</span>
                  <h3 className="font-semibold text-pretty">{item.module}</h3>
                  <span className="text-sm text-brand tabular-nums">
                    <span className="md:sr-only">Кезеңдер: </span>
                    {item.stages}
                  </span>
                  <p className="text-sm leading-6 text-muted-foreground text-pretty">{item.gain}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="materials-title" className="site-container space-y-10 py-16 sm:py-24">
          <SectionHeading id="materials-title" eyebrow="Жоба материалдары" title="Дереккөздер және" accent="адалдық" />
          <Accordion defaultValue={['honesty']} multiple className="rounded-xl border border-border bg-card px-6 sm:px-10">
            <AccordionItem value="honesty">
              <AccordionTrigger className="py-6 text-lg">01 · Академиялық адалдық декларациясы</AccordionTrigger>
              <AccordionContent className="pb-8 text-base leading-7 text-muted-foreground">
                <blockquote className="border-l-2 border-brand pl-5 text-foreground">{honestyDeclaration}</blockquote>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="sources">
              <AccordionTrigger className="py-6 text-lg">02 · Дереккөздер мен ресурстар</AccordionTrigger>
              <AccordionContent className="space-y-8 pb-8">
                {sourceGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">{group.title}</h3>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {group.links.map((link) => (
                        <li key={link.name}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex h-full flex-col gap-1 rounded-lg border border-border p-4 no-underline! transition-colors hover:bg-secondary"
                          >
                            <span className="flex items-center gap-1 font-medium text-foreground">
                              <span lang={/[가-힣]/.test(link.name) ? 'ko' : undefined}>{link.name}</span>
                              <ArrowUpRight aria-hidden="true" className="size-3.5 text-muted-foreground" />
                            </span>
                            <span className="text-sm text-muted-foreground">{link.note}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="text-sm text-muted-foreground">{sourcesNote}</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="licenses">
              <AccordionTrigger className="py-6 text-lg">03 · Авторлық құқық және лицензиялар</AccordionTrigger>
              <AccordionContent className="space-y-4 pb-8 text-base leading-7 text-muted-foreground">
                {authorship.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ul className="grid gap-2 sm:grid-cols-2">
                  {licenses.map((license) => (
                    <li key={license.name} className="text-sm">
                      <a href={license.href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground">
                        {license.name}
                      </a>{' '}
                      · {license.note}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>

        <ContactPanel />
      </main>
      <PageFooter current="/future" />
    </>
  )
}

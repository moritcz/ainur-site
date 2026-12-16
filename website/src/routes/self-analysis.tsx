import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react'

import ContactPanel from '@/components/site/ContactPanel'
import IntroHero from '@/components/site/IntroHero'
import NoteBlock from '@/components/site/NoteBlock'
import PageFooter from '@/components/site/PageFooter'
import PageMeta from '@/components/site/PageMeta'
import SectionHeading from '@/components/site/SectionHeading'
import SiteHeader from '@/components/site/SiteHeader'
import StatStrip from '@/components/site/StatStrip'
import SwotGrid from '@/components/site/SwotGrid'
import { buttonVariants } from '@/components/ui/button'
import { profile, studySummary } from '@/content/profile'
import { laborMarketSources, swotConclusion } from '@/content/self-analysis'

export default function SelfAnalysis() {
  return (
    <>
      <PageMeta
        path="/"
        title="Айнұр — жеке даму стратегиясы 2027–2031"
        description="Шетел филологиясы бағытының 2-курс студенті Айнұрдың жеке даму стратегиясы: SWOT-талдау, SMART-мақсаттар, цифрлық портфолио және жол картасы."
      />
      <SiteHeader current="/" />
      <main id="main-content">
        <IntroHero
          eyebrow="Жеке даму стратегиясы · 2027–2031"
          title={profile.name}
          role={studySummary}
          art="mountains"
          caption={
            <>
              <span>Алматы</span>
              <span aria-hidden="true" className="text-brand">✦</span>
              <span lang="ko">서울</span>
            </>
          }
          actions={
            <>
              <a href="#swot" className={buttonVariants({ size: 'lg' })}>
                SWOT-талдауды көру
                <ArrowDown aria-hidden="true" />
              </a>
              <a
                href={profile.phone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ variant: 'outline', size: 'lg' })}
              >
                <MessageCircle aria-hidden="true" />
                WhatsApp-қа жазу
              </a>
            </>
          }
        >
          <p>
            Корей және ағылшын тілдерін үйренемін. Бес жылдан кейін аудармашы немесе халықаралық компанияда маман
            болып, шетелдік серіктестермен жұмыс істегім келеді.
          </p>
        </IntroHero>

        <div className="site-container py-10">
          <StatStrip
            label="Қысқаша көрсеткіштер"
            stats={[
              ...profile.languages.map((language) => ({
                value: language.now,
                label: `${language.name} · қазір`,
                note: `Мақсат: ${language.goal} · 2027`,
              })),
              { value: '2 жоба', label: 'Корей тілі бойынша', note: 'Лексика және грамматика' },
              { value: '800 000+ ₸', label: 'Айлық табыс мақсаты', note: '2031 жылға қарай' },
            ]}
          />
        </div>

        <section id="swot" aria-labelledby="swot-title" className="anchor-offset site-container space-y-10 py-16 sm:py-24">
          <SectionHeading id="swot-title" eyebrow="01 / SWOT-талдау" title="Неден бастаймын">
            <p>
              Таңдаған мамандығым мен еңбек нарығына жасалған талдау. Әр блокта бес фактор бар, белгілер ЖДН
              модульдерімен байланысын көрсетеді.
            </p>
          </SectionHeading>
          <SwotGrid />
          <NoteBlock title="Менің қорытындым">
            {swotConclusion.map((part) => (
              <p key={part.label}>
                <span className="mr-2 font-semibold text-foreground">{part.label}</span>
                {part.text}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-2">
              {laborMarketSources.map((source) => (
                <a
                  key={source.name}
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: 'outline', size: 'sm' })}
                  title={source.note}
                >
                  {source.name}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </NoteBlock>
        </section>

        <ContactPanel />
      </main>
      <PageFooter current="/" />
    </>
  )
}

import { ArrowDown, BookOpen, GraduationCap, Languages, MapPin, MessageCircle } from 'lucide-react'

import ContactPanel from '@/components/site/ContactPanel'
import IntroHero from '@/components/site/IntroHero'
import LanguageMeters from '@/components/site/LanguageMeters'
import OriginQuiz from '@/components/site/OriginQuiz'
import PageFooter from '@/components/site/PageFooter'
import PageMeta from '@/components/site/PageMeta'
import ProjectCase from '@/components/site/ProjectCase'
import { MascotBoard, OriginBoard } from '@/components/site/ProjectVisuals'
import SectionHeading from '@/components/site/SectionHeading'
import SiteHeader from '@/components/site/SiteHeader'
import { buttonVariants } from '@/components/ui/button'
import { about, grammarProject, vocabularyProject } from '@/content/portfolio'
import { profile } from '@/content/profile'

export default function Portfolio() {
  return (
    <>
      <PageMeta
        path="/portfolio"
        title="Айнұр Алмазқызы — цифрлық портфолио"
        description="Шетел филологиясы бағытының студенті Айнұрдың портфолиосы: корей тілі (TOPIK 2급) және ағылшын тілі (IELTS 5.5), корей лексикасы мен грамматикасы бойынша екі жоба."
      />
      <SiteHeader current="/portfolio" />
      <main id="main-content">
        <IntroHero
          eyebrow="03 / Цифрлық портфолио"
          role="Шетел филологиясы · корей және ағылшын тілдері"
          art="study"
          caption={
            <>
              <span>{profile.wordmark}</span>
              <span aria-hidden="true" className="text-brand">✦</span>
              <span>{profile.program}</span>
            </>
          }
          actions={
            <>
              <a
                href={profile.phone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({ size: 'lg' })}
              >
                <MessageCircle aria-hidden="true" />
                WhatsApp-қа жазу
              </a>
              <a href="#projects" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
                Менің жобаларым
                <ArrowDown aria-hidden="true" />
              </a>
            </>
          }
        >
          <p>
            {profile.university} студенті. Корей тілі мен Корея мәдениетін үйренемін. Болашақта аудармашы немесе
            халықаралық компанияда маман болғым келеді.
          </p>
        </IntroHero>

        <section id="about" aria-labelledby="about-title" className="anchor-offset site-container py-16 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <SectionHeading id="about-title" eyebrow="01 / Мен туралы" title="Мен" accent="туралы" />
            <div className="space-y-5 text-lg leading-8 text-pretty">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: BookOpen, term: 'Бағыт', value: profile.program },
              { icon: GraduationCap, term: 'Курс және топ', value: `${profile.course}, ${profile.group}` },
              { icon: MapPin, term: 'Университет', value: profile.university },
              { icon: Languages, term: 'Тілдер', value: 'Корей, ағылшын' },
            ].map((fact) => (
              <div key={fact.term} className="flex flex-col gap-4 bg-card p-6">
                <fact.icon aria-hidden="true" className="size-5 text-brand" />
                <dt className="text-xs tracking-[0.16em] text-muted-foreground uppercase">{fact.term}</dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="skills" aria-labelledby="skills-title" className="anchor-offset border-y border-border bg-card/40">
          <div className="site-container py-16 sm:py-24">
            <SectionHeading id="skills-title" eyebrow="02 / Дағдылар" title="Менің" accent="дағдыларым" />
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              <article className="glow-brand rounded-xl border border-border bg-card p-6 sm:p-8">
                <h3 className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">Тілдер</h3>
                <div className="mt-6">
                  <LanguageMeters />
                </div>
              </article>
              <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h3 className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">Бағдарламалар</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {profile.software.map((item) => (
                    <li key={item} className="rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="rounded-xl border border-border bg-card p-6 sm:p-8">
                <h3 className="text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">Жеке қасиеттер</h3>
                <ul className="mt-6 space-y-3">
                  {profile.qualities.map((quality) => (
                    <li key={quality} className="flex items-center gap-3">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                      {quality}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-medium tracking-[0.16em] text-muted-foreground uppercase">
                  Үстінде жұмыс істеп жүрмін
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                  {profile.growthAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-title" className="anchor-offset site-container space-y-8 py-16 sm:py-24">
          <SectionHeading id="projects-title" eyebrow="03 / Жобалар" title="Менің" accent="жобаларым">
            <p>Корей тілінің лексикасы мен грамматикасы бойынша оқу жұмыстары: міндет — әрекеттер — нәтиже.</p>
          </SectionHeading>
          <ProjectCase project={vocabularyProject} visual={<OriginBoard />} />
          <ProjectCase project={grammarProject} visual={<MascotBoard />} />
        </section>

        <section aria-labelledby="quiz-title" className="site-container space-y-8 pb-16 sm:pb-24">
          <SectionHeading id="quiz-title" eyebrow="Жобамнан жасалған жаттықтырғыш" title="Сөздің шығу тегін" accent="тап">
            <p>Бірінші жобамдағы 30 сөз: төл сөз бе, қытай тілінен енген бе, әлде кірме сөз бе?</p>
          </SectionHeading>
          <OriginQuiz />
        </section>

        <ContactPanel number="04" />
      </main>
      <PageFooter current="/portfolio" />
    </>
  )
}

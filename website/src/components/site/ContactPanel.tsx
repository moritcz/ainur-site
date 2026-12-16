import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'

import { profile } from '@/content/profile'

export default function ContactPanel({ number }: { number?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="anchor-offset border-t border-border">
      <div className="site-container grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">
            {number ? `${number} / Байланыс` : 'Байланыс'}
          </p>
          <h2 id="contact-title" className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            Жаңа таныстыққа әрқашан қуаныштымын.
          </h2>
          <p className="mt-4 max-w-md leading-7 text-muted-foreground">
            Оқу және халықаралық жобаларға, тағылымдамалар мен волонтерлікке ашықпын.
          </p>
        </div>
        <ul className="grid gap-3">
          <li>
            <a
              href={profile.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-brand flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="grid size-11 place-items-center rounded-full bg-brand text-brand-foreground">
                <MessageCircle aria-hidden="true" className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-xs tracking-[0.2em] text-muted-foreground uppercase">WhatsApp-қа жазу</span>
                <span className="mt-1 block text-lg font-medium tabular-nums">{profile.phone.display}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
          <li>
            <a
              href={`tel:${profile.phone.tel}`}
              className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="grid size-11 place-items-center rounded-full bg-secondary text-foreground">
                <Phone aria-hidden="true" className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block text-xs tracking-[0.2em] text-muted-foreground uppercase">Қоңырау шалу</span>
                <span className="mt-1 block text-lg font-medium tabular-nums">{profile.phone.display}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'

import { InkHills } from '@/components/site/Illustrations'
import { profile } from '@/content/profile'

export default function ContactPanel({ number }: { number?: string }) {
  const contacts = [
    { href: profile.phone.whatsapp, external: true, label: 'WhatsApp-қа жазу', icon: MessageCircle },
    { href: `tel:${profile.phone.tel}`, external: false, label: 'Қоңырау шалу', icon: Phone },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="anchor-offset relative overflow-hidden border-t border-border bg-secondary">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36" aria-hidden="true">
        <InkHills />
      </div>
      <div className="site-container relative grid gap-10 pt-16 pb-32 sm:pt-20 sm:pb-40 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            {number ? `${number} / Байланыс` : 'Байланыс'}
          </p>
          <h2 id="contact-title" className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.025em] text-balance sm:text-6xl">
            Жаңа таныстыққа әрқашан <em className="text-brand">қуаныштымын.</em>
          </h2>
          <p className="mt-5 max-w-md leading-7 text-muted-foreground">
            Оқу және халықаралық жобаларға, тағылымдамалар мен волонтерлікке ашықпын.
          </p>
        </div>
        <ul className="divide-y divide-border border-y border-border">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                {...(contact.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 py-5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <contact.icon aria-hidden="true" className="size-5 text-brand" />
                <span className="flex-1">
                  <span className="block text-xs tracking-[0.2em] text-muted-foreground uppercase">{contact.label}</span>
                  <span className="mt-1 block text-lg font-medium tabular-nums">{profile.phone.display}</span>
                </span>
                <ArrowUpRight aria-hidden="true" className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

import { Link } from 'react-router'

import { buttonVariants } from '@/components/ui/button'

export default function StatusMessage({ title, text }: { title: string; text: string }) {
  return (
    <main className="site-container flex min-h-svh flex-col items-start justify-center gap-6 py-20" id="main-content">
      <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Айнұр · цифрлық портфолио</p>
      <h1 className="font-serif text-4xl tracking-[-0.02em] text-balance sm:text-5xl">{title}</h1>
      <p className="max-w-xl text-base leading-7 text-muted-foreground text-pretty sm:text-lg">{text}</p>
      <Link className={buttonVariants({ size: 'lg' })} to="/">
        Басты бетке
      </Link>
    </main>
  )
}

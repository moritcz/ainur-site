import { ArrowRight, Check, RotateCcw, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { originGroups, quizWords, type OriginKey } from '@/content/portfolio'
import { cn } from '@/lib/utils'

export default function OriginQuiz() {
  const [position, setPosition] = useState(0)
  const [answer, setAnswer] = useState<OriginKey | null>(null)
  const [score, setScore] = useState(0)
  const firstOption = useRef<HTMLButtonElement>(null)
  const nextButton = useRef<HTMLButtonElement>(null)
  const focusOptionOnRender = useRef(false)

  // Answering disables the options, so focus moves on and keyboard users keep their place.
  useEffect(() => {
    if (answer !== null) nextButton.current?.focus()
  }, [answer])

  useEffect(() => {
    if (!focusOptionOnRender.current) return
    focusOptionOnRender.current = false
    firstOption.current?.focus()
  }, [position])

  if (position >= quizWords.length) {
    return (
      <div className="flex flex-col items-start gap-6 rounded-3xl border border-border bg-card p-6 sm:p-10" aria-live="polite">
        <p className="text-xs font-medium tracking-[0.2em] text-brand uppercase">Нәтиже</p>
        <p className="text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
          {score} / {quizWords.length}
        </p>
        <p className="max-w-md leading-7 text-muted-foreground">
          Барлық 30 сөз — менің жобамдағы кестеден. Қайта байқап көріңіз!
        </p>
        <Button size="lg" onClick={restart}>
          <RotateCcw aria-hidden="true" />
          Қайта бастау
        </Button>
      </div>
    )
  }

  const word = quizWords[position]
  const correctGroup = originGroups.find((group) => group.key === word.origin)

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col justify-between gap-10 border-b border-border p-6 sm:p-10 lg:border-r lg:border-b-0">
        <div className="flex justify-between text-sm text-muted-foreground tabular-nums">
          <span>
            Сөз {position + 1} / {quizWords.length}
          </span>
          <span>Ұпай: {score}</span>
        </div>
        <p lang="ko" className="text-center text-7xl font-semibold tracking-tight sm:text-8xl">
          {word.word}
        </p>
        <p className="text-center text-sm text-muted-foreground">Бұл сөздің шығу тегі қандай?</p>
      </div>
      <div className="flex flex-col gap-3 p-6 sm:p-10">
        {originGroups.map((group, index) => {
          const isCorrect = answer !== null && group.key === word.origin
          const isWrongChoice = answer === group.key && group.key !== word.origin
          return (
            <button
              key={group.key}
              ref={index === 0 ? firstOption : undefined}
              type="button"
              disabled={answer !== null}
              aria-pressed={answer === group.key}
              onClick={() => choose(group.key)}
              className={cn(
                'flex items-center justify-between gap-4 rounded-2xl border border-border px-5 py-4 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 enabled:hover:bg-secondary disabled:cursor-default',
                isCorrect && 'border-brand bg-brand/15',
                isWrongChoice && 'border-destructive bg-destructive/15',
              )}
            >
              <span>
                <span lang="ko" className="block text-lg font-semibold">
                  {group.ko}
                </span>
                <span className="block text-sm text-muted-foreground">{group.kk}</span>
              </span>
              {isCorrect && <Check aria-hidden="true" className="size-5 text-brand" />}
              {isWrongChoice && <X aria-hidden="true" className="size-5 text-destructive" />}
            </button>
          )
        })}
        <p aria-live="polite" className="min-h-12 pt-2 text-sm leading-6">
          {answer !== null && correctGroup && (
            <>
              <b className={answer === word.origin ? 'text-brand' : 'text-destructive'}>
                {answer === word.origin ? 'Дұрыс!' : 'Қате.'}
              </b>{' '}
              <span lang="ko">{word.word}</span> — <span lang="ko">{correctGroup.ko}</span>
              {word.source && (
                <>
                  : <span lang={word.origin === 'sino' ? 'zh' : 'en'}>{word.source}</span>
                </>
              )}
              , «{word.meaning}».
            </>
          )}
        </p>
        <Button
          ref={nextButton}
          size="lg"
          variant="outline"
          disabled={answer === null}
          onClick={next}
          className="self-start"
        >
          Келесі сөз
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </div>
  )

  function choose(key: OriginKey) {
    setAnswer(key)
    if (key === word.origin) setScore((value) => value + 1)
  }

  function next() {
    focusOptionOnRender.current = true
    setPosition((value) => value + 1)
    setAnswer(null)
  }

  function restart() {
    focusOptionOnRender.current = true
    setPosition(0)
    setAnswer(null)
    setScore(0)
  }
}

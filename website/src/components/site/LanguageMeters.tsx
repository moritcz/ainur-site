import { profile } from '@/content/profile'

export default function LanguageMeters() {
  return (
    <ul className="space-y-6">
      {profile.languages.map((language) => (
        <li key={language.label}>
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-lg font-semibold" lang={language.label === '한국어' ? 'ko' : 'en'}>
              {language.label}
            </span>
            <span className="text-sm text-muted-foreground">{language.name}</span>
          </div>
          <div
            role="img"
            aria-label={`Қазір: ${language.now}. Мақсат: ${language.goal}.`}
            className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-secondary"
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-brand/30"
              style={{ width: `${(language.goalValue / language.scale) * 100}%` }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-brand"
              style={{ width: `${(language.nowValue / language.scale) * 100}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between gap-4 text-sm">
            <span>
              Қазір: <b className="font-semibold">{language.now}</b>
            </span>
            <span className="text-brand">Мақсат: {language.goal}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

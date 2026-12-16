// Facts come from Ainur's own answers. Change them here: every page reads this file.
// The site language is Kazakh.

export const profile = {
  name: 'Айнұр',
  familyName: 'Алмазқызы',
  wordmark: 'AINUR',
  course: '2-курс',
  group: '201 топ',
  program: 'Шетел филологиясы',
  university: 'Абылай хан атындағы ҚазХҚжӘТУ',
  city: 'Алматы',
  phone: {
    display: '+7 700 742 28 69',
    tel: '+77007422869',
    whatsapp: 'https://wa.me/77007422869',
  },
  /**
   * Ainur's portrait. Until she sends it, the heroes show illustrations without people.
   * To add it: put the file in website/public/images/ and set, for example,
   * `{ src: 'images/ainur.jpg', alt: 'Айнұрдың портреті' }`.
   */
  photo: null as { src: string; alt: string } | null,
  languages: [
    { label: '한국어', name: 'Корей тілі', now: 'TOPIK 2급', goal: 'TOPIK 3–4급', scale: 6, nowValue: 2, goalValue: 4 },
    { label: 'English', name: 'Ағылшын тілі', now: 'IELTS 5.5', goal: 'IELTS 7.5', scale: 9, nowValue: 5.5, goalValue: 7.5 },
  ],
  software: ['Microsoft Word', 'PowerPoint', 'Excel', 'Canva', 'Google Docs', 'ЖИ құралдары'],
  qualities: ['Жауапкершілік', 'Коммуникабельділік', 'Мақсаткерлік', 'Өзін-өзі дамытуға ұмтылу'],
  growthAreas: ['Өзімді тым көп сынаймын', 'Көпшілік алдында сөйлегенде толқимын'],
  incomeGoal: 'айына 800 000 – 1 000 000 ₸',
} as const

export const studySummary = `${profile.course} · ${profile.program} · ${profile.group}`

// Stage 3 of the exam project: the digital portfolio. The cases describe Ainur's two
// Korean-language projects. The quiz uses the 30 words from her own vocabulary table.

export const about = [
  'Мен 2-курс студентімін, «Шетел филологиясы» бағытында 201 топта оқимын. Корей тілін Оңтүстік Кореяның мәдениетіне, дәстүрлері мен тарихына қызыққандықтан таңдадым. Сонымен қатар корей тілін білу кәсіби дамуға жақсы мүмкіндіктер ашады.',
  'Бес жылдан кейін аудармашы немесе халықаралық компанияда маман болып жұмыс істеп, шетелдік серіктестермен ынтымақтасқым және тілдік дағдыларымды іс жүзінде қолданғым келеді.',
]

export type ProjectCase = {
  number: string
  type: string
  titleKo: string
  title: string
  lead: string
  task: string
  actions: string
  result: string
}

export const vocabularyProject: ProjectCase = {
  number: '01',
  type: 'Зерттеу жобасы · лексикология',
  titleKo: '어원에 따른 한국어 어휘의 분류',
  title: 'Корей лексикасын шығу тегіне қарай жіктеу',
  lead: 'Корей сөздері төл, қытай тілінен енген және кірме сөздер болып қалай бөлінеді — жиі қолданылатын 30 сөз мысалында.',
  task: 'Корей лексикасының шығу тегіне қарай қалай бөлінетінін түсініп, оны түсінікті мысалдармен көрсету.',
  actions:
    '고유어, 한자어 және 외래어 ұғымдарын Корей тілі ұлттық институтының сөздіктері бойынша зерттедім. Жиі қолданылатын 30 сөзді — әр топтан 10 сөзден — іріктедім. 한자어 үшін иероглифтерді, 외래어 үшін ағылшын тіліндегі түпнұсқаларын көрсетіп, орысша аудармасы бар глоссарий құрастырдым.',
  result: '9 слайдтан тұратын презентация: 30 сөздің салыстырмалы кестесі, қорытындылар және 8 терминнен тұратын глоссарий.',
}

export const grammarProject: ProjectCase = {
  number: '02',
  type: 'Оқу жобасы · грамматика',
  titleKo: '기능에 따른 한국어 품사의 분류',
  title: 'Корей тіліндегі сөз таптарының қызметіне қарай жіктелуі',
  lead: 'Тоғыз сөз табы, бес функционалдық топ және бес қоян-маскот — әр топқа біреуден.',
  task: 'Корей тіліндегі 9 сөз табының сөйлемдегі қызметіне қарай 5 топқа қалай бірігетінін көрсету.',
  actions:
    '체언, 용언, 수식언, 관계언 және 독립언 топтарын сипаттадым. 20 сөзді топтарға бөліп, 5 сөйлемді талдадым және жіктеудегі 5 типтік қатені түзеттім. Қазақ тіліне аудармасы бар глоссарий құрастырдым.',
  result: '12 слайдтан тұратын презентация: сөз таптарының сызбасы, сөйлем талдауы және 10 терминнен тұратын глоссарий.',
}

export const originGroups = [
  { key: 'native', ko: '고유어', kk: 'Төл сөздер', examples: '하늘 · 바다 · 나무' },
  { key: 'sino', ko: '한자어', kk: 'Қытай тілінен енген сөздер', examples: '학교 · 가족 · 시간' },
  { key: 'loan', ko: '외래어', kk: 'Кірме сөздер', examples: '커피 · 버스 · 컴퓨터' },
] as const

export type OriginKey = (typeof originGroups)[number]['key']

// Mascot files come from Ainur's presentation; colors and Kazakh terms follow her slides.
export const wordClassGroups = [
  { ko: '체언', kk: 'Есім сөздер', parts: '명사 · 대명사 · 수사', mascot: 'pink' },
  { ko: '용언', kk: 'Баяндауыштық сөздер', parts: '동사 · 형용사', mascot: 'blue' },
  { ko: '수식언', kk: 'Сипаттаушы сөздер', parts: '관형사 · 부사', mascot: 'yellow' },
  { ko: '관계언', kk: 'Қатынас білдіретін сөздер', parts: '조사', mascot: 'green' },
  { ko: '독립언', kk: 'Оқшау сөздер', parts: '감탄사', mascot: 'lavender' },
] as const

export type QuizWord = { word: string; origin: OriginKey; source?: string; meaning: string }

// A fixed mixed order keeps the prerendered HTML and the browser render identical.
export const quizWords: QuizWord[] = [
  { word: '학교', origin: 'sino', source: '學校', meaning: 'мектеп' },
  { word: '바다', origin: 'native', meaning: 'теңіз' },
  { word: '커피', origin: 'loan', source: 'coffee', meaning: 'кофе' },
  { word: '바람', origin: 'native', meaning: 'жел' },
  { word: '도서관', origin: 'sino', source: '圖書館', meaning: 'кітапхана' },
  { word: '택시', origin: 'loan', source: 'taxi', meaning: 'такси' },
  { word: '가족', origin: 'sino', source: '家族', meaning: 'отбасы' },
  { word: '하늘', origin: 'native', meaning: 'аспан' },
  { word: '컴퓨터', origin: 'loan', source: 'computer', meaning: 'компьютер' },
  { word: '친구', origin: 'sino', source: '親舊', meaning: 'дос' },
  { word: '나무', origin: 'native', meaning: 'ағаш' },
  { word: '초콜릿', origin: 'loan', source: 'chocolate', meaning: 'шоколад' },
  { word: '시간', origin: 'sino', source: '時間', meaning: 'уақыт' },
  { word: '구름', origin: 'native', meaning: 'бұлт' },
  { word: '인터넷', origin: 'loan', source: 'Internet', meaning: 'интернет' },
  { word: '병원', origin: 'sino', source: '病院', meaning: 'аурухана' },
  { word: '물', origin: 'native', meaning: 'су' },
  { word: '버스', origin: 'loan', source: 'bus', meaning: 'автобус' },
  { word: '교육', origin: 'sino', source: '敎育', meaning: 'білім беру' },
  { word: '손', origin: 'native', meaning: 'қол' },
  { word: '카메라', origin: 'loan', source: 'camera', meaning: 'фотоаппарат' },
  { word: '학생', origin: 'sino', source: '學生', meaning: 'оқушы, студент' },
  { word: '불', origin: 'native', meaning: 'от' },
  { word: '피자', origin: 'loan', source: 'pizza', meaning: 'пицца' },
  { word: '전화', origin: 'sino', source: '電話', meaning: 'телефон' },
  { word: '발', origin: 'native', meaning: 'аяқ' },
  { word: '라디오', origin: 'loan', source: 'radio', meaning: 'радио' },
  { word: '운동', origin: 'sino', source: '運動', meaning: 'спорт, жаттығу' },
  { word: '눈', origin: 'native', meaning: 'көз; қар' },
  { word: '바나나', origin: 'loan', source: 'banana', meaning: 'банан' },
]

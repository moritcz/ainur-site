// Stage 4 of the exam project: a 12-month roadmap toward the one-year SMART goal.
// Money check: 15 000 ₸ saved each month (180 000 ₸) covers 171 000 ₸ of costs. IELTS is in
// December because only then do the savings cover its fee.

export type RoadmapMonth = {
  month: string
  resource: string
  href?: string
  skill: string
  result: string
  cost: number
}

export const roadmapMonths: RoadmapMonth[] = [
  {
    month: 'Қаңтар',
    resource: 'Online King Sejong Institute, корей тілі курсы',
    href: 'https://www.iksi.or.kr/',
    skill: 'Тыңдалым және лексика',
    result: '8 сабақ, 100 жаңа сөзден тұратын сөздік',
    cost: 0,
  },
  {
    month: 'Ақпан',
    resource: 'British Council LearnEnglish, Writing B2',
    href: 'https://learnenglish.britishcouncil.org/',
    skill: 'Академиялық жазылым',
    result: 'Қателері талданған 4 эссе (IELTS Task 2)',
    cost: 0,
  },
  {
    month: 'Наурыз',
    resource: 'Elements of AI, Introduction to AI',
    href: 'https://www.elementsofai.com/',
    skill: 'ЖИ-мен жұмыс',
    result: 'Курс сертификаты, ЖИ жасаған 5 аударманы тексеру журналы',
    cost: 0,
  },
  {
    month: 'Сәуір',
    resource: 'TOPIK II өткен нұсқалары, topik.go.kr',
    href: 'https://www.topik.go.kr/',
    skill: 'Уақытпен жұмыс',
    result: 'Сынақ тест: 300 балдан 100 балл, 10 қатені талдау',
    cost: 0,
  },
  {
    month: 'Мамыр',
    resource: 'Cisco Networking Academy, Introduction to Cybersecurity',
    href: 'https://www.netacad.com/courses/introduction-to-cybersecurity',
    skill: 'Цифрлық қауіпсіздік',
    result: 'Сертификат, құжаттар мен құпиясөздерді қорғау чек-парағы',
    cost: 0,
  },
  {
    month: 'Маусым',
    resource: 'Google Кестелердегі жеке бюджет',
    skill: 'Қаржылық сауаттылық',
    result: 'Жарты жылдық кіріс пен шығыс есебі, 90 000 ₸ жиналды',
    cost: 0,
  },
  {
    month: 'Шілде',
    resource: 'Алматы тауларындағы эко-сенбілік',
    skill: 'Экологиялық лексика',
    result: 'Корей және қазақ тілдеріндегі «Тауды аяла» жадынамасы, 20 экотермин',
    cost: 3000,
  },
  {
    month: 'Тамыз',
    resource: 'Ағылшын тіліндегі сөйлесу клубы',
    skill: 'Толқусыз ауызша сөйлеу',
    result: '4 кездесу, 3 минуттық 2 баяндама',
    cost: 8000,
  },
  {
    month: 'Қыркүйек',
    resource: 'Cambridge IELTS жинағы және TOPIK II құралы',
    skill: 'Емтихандарға дайындық',
    result: 'IELTS-тің 2 сынақ тесті: мақсат — 6.5 және одан жоғары',
    cost: 15000,
  },
  {
    month: 'Қазан',
    resource: 'TOPIK II емтиханы',
    href: 'https://www.topik.go.kr/',
    skill: 'Корей тілі',
    result: '300 балдан кемінде 120 балл — 3급 деңгейі',
    cost: 15000,
  },
  {
    month: 'Қараша',
    resource: '«Токки» мини-жобасы және портфолио-сайт',
    skill: 'Материалдарды жариялау',
    result: 'Грамматика бойынша 10 карточка, сайтта 3 жоба',
    cost: 0,
  },
  {
    month: 'Желтоқсан',
    resource: 'IELTS Academic емтиханы, компьютерлік формат',
    href: 'https://ielts.org/',
    skill: 'Ағылшын тілі',
    result: 'Жалпы балл 7.5, жыл қорытындысы сайтта',
    cost: 130000,
  },
]

export const monthlySaving = 15000

export const quarters = [
  {
    name: 'I тоқсан',
    deadline: '31 наурызға дейін',
    result: '8 корей тілі сабағы, 4 эссе, Elements of AI сертификаты',
    money: 'Жиналды: 45 000 ₸',
  },
  {
    name: 'II тоқсан',
    deadline: '30 маусымға дейін',
    result: 'TOPIK II сынағы 100 балдан жоғары, киберқауіпсіздік сертификаты, жарты жылдық бюджет',
    money: 'Жиналды: 90 000 ₸',
  },
  {
    name: 'III тоқсан',
    deadline: '30 қыркүйекке дейін',
    result: 'Эко-жадынама, клубта 2 баяндама, IELTS сынағы 6.5-тен жоғары',
    money: 'Қалдық: 109 000 ₸',
  },
  {
    name: 'IV тоқсан',
    deadline: '31 желтоқсанға дейін',
    result: 'TOPIK II 3–4급, IELTS 7.5, «Токки» жобасының 10 карточкасы',
    money: 'Қалдық: 9 000 ₸',
  },
]

export const requirements = [
  { item: 'ЖИ және цифрлық қауіпсіздік курсы', where: 'Наурыз және мамыр' },
  { item: 'Қаржылық сауаттылық қадамы', where: 'Маусым — жеке бюджет' },
  { item: 'Экологиялық волонтерлік жоба', where: 'Шілде — эко-сенбілік' },
  { item: 'Жылдық бюджет және қаржыландыру көзі', where: 'Жеке жинақтан 171 000 ₸' },
  { item: 'Бақылау нүктелері', where: 'Тоқсанына бір рет' },
]

export const practiceNotes = [
  'Тауға шықпас бұрын ауа райын тексеремін, дәрі қобдишасын аламын және бағытымды жақындарыма айтып кетемін. Алғашқы көмек ережелерін қайталаймын: жарақат кезінде не істеу керек және құтқарушыларды 112 нөмірі арқылы қалай шақыру керек.',
  'Кез келген қосымша жұмыс алдында шартты ҚР Еңбек кодексі бойынша тексеремін. «Орын үшін» ақша төлемеймін және шартсыз жұмыс істеуге келіспеймін. Жеке деректерімді тек тексерілген жұмыс берушіге жіберемін.',
]

/*
  УСІ ДАНІ САЙТУ. Щоб змінити текст, дату чи додати скрін, правиш лише цей файл.

  Поле проєкту:
    id      латиницею, використовується в адресі (#project-id) і в js/art.js
    name    повна назва;  short: коротка назва для графіка (необов'язково)
    period  текст періоду;  note: дрібний підпис під датою
    year    під якою позначкою року стоїть картка
    start   місяць початку на графіку: 0 = вересень 2025, 15 = грудень 2026
    months  тривалість у місяцях
    status  бейдж;  tone: 'warn' (жовтий) | 'muted' (сірий) | без нього зелений
    pair    id проєкту, який ішов паралельно (стоїть поруч)
    small   true = маленька картка без малюнка
    desc, role, task, done[], result, stack[], links[], shots[]

  Порожні поля на сайті просто не показуються.
  Скрін:  { src: 'img/sekvoia/home.webp', kind: 'desktop', caption: 'Головна', note: 'Одне речення, що видно на скріні' }
          kind: 'desktop' (вікно браузера) | 'mobile' (телефон) | 'part' (фрагмент сторінки)
*/

window.CONTACTS = {
  telegram: '',   // нік без @
  email: '',
  github: 'st-artem',
};

window.PROJECTS = [
  {
    id: 'terminal',
    name: 'Сайт вантажного термінала',
    short: 'Термінал',
    period: 'Грудень 2026',
    note: 'Працюю зараз',
    year: 2026, start: 15, months: 1,
    status: 'Тестується', tone: 'warn',
    desc: 'Скануєш посилку й бачиш на плані, до якої рампи її нести.',
    role: 'Розробляю сам',
    task: 'Працівники звіряли кожну посилку з паперовим аркушем, щоб знати, у яку зону її нести.',
    done: ['Сканування штрихкоду камерою телефона', 'План термінала з розташуванням рамп', 'Пошук напрямку вручну'],
    result: 'Сайт тестують на зміні зі справжніми посилками.',
    stack: ['Cloudflare Pages'],
    links: [], shots: [],
  },
  {
    id: 'socrates',
    name: 'Socrates 2.0',
    period: 'Вересень – грудень 2026',
    year: 2026, start: 12, months: 4,
    status: 'У розробці', tone: 'warn',
    pair: 'sekvoia',
    desc: 'Кабінети студента, викладача й деканату в одній системі.',
    role: 'Розробник',
    task: 'Переробити застарілу загальноуніверситетську систему, якою користуються близько 10 000 людей.',
    done: ['Поділ системи на 6 модулів і їх паралельна розробка', 'Кабінет студента', 'Кабінет викладача', 'Портал деканату'],
    result: '',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    links: [
      { label: 'student.vsau.org', url: 'https://student.vsau.org' },
      { label: 'teacher.vsau.org', url: 'https://teacher.vsau.org' },
      { label: 'Стара версія, її робив не я', url: 'https://socrates.vsau.org' },
    ],
    shots: [],
  },
  {
    id: 'sekvoia',
    name: 'Sekvoia',
    period: 'Вересень – грудень 2026',
    year: 2026, start: 12, months: 4,
    status: 'Фриланс',
    desc: 'Інтернет-магазин спорттоварів під ключ.',
    role: 'Розробник',
    task: 'Замінити старий магазин на готовій CMS новим, з простою адмінкою для власника.',
    done: ['Вітрина й каталог товарів', 'Власна адмінка замість стандартної', 'Мобільна версія разом із десктопною', 'Розгортання на сервері'],
    result: 'Нова версія розгорнута, готую її до передачі клієнту.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Medusa', 'PostgreSQL', 'Docker'],
    links: [], shots: [],
  },
  {
    id: 'agropath',
    name: 'AgroPath',
    period: 'Червень – липень 2026',
    note: 'Далі дрібні правки',
    year: 2026, start: 9, months: 2,
    desc: 'Міжнародна платформа для навчання, тестів і сертифікатів.',
    role: 'Розробник',
    task: 'Дати міжнародному проєкту Erasmus+ одну платформу: 9 університетів із 5 країн.',
    done: ['Публічний сайт із партнерами', 'Навчання, тести й сертифікати', 'Дві мови, UA та EN'],
    result: 'Платформа працює й відкрита для всіх.',
    stack: ['React', 'Vite', 'Express', 'nginx', 'Docker'],
    links: [{ label: 'agropath.vsau.org', url: 'https://agropath.vsau.org' }],
    shots: [
      { src: 'img/agropath/home.webp', kind: 'desktop', caption: 'Головна', note: 'Якщо браузер англомовний, сайт сам пропонує перемкнути мову.' },
      { src: 'img/agropath/mobile.webp', kind: 'mobile', caption: 'На телефоні', note: 'Меню ховається в кнопку, текст лишається великим.' },
      { src: 'img/agropath/partners.webp', kind: 'part', caption: 'Партнери', note: 'Консорціум Erasmus+: 9 університетів із 5 країн.' },
      { src: 'img/agropath/test.webp', kind: 'desktop', caption: 'Тест', note: 'Питання з варіантами відповіді прямо на сайті.' },
    ],
  },
  {
    id: 'infra',
    name: 'Інфраструктура університету',
    short: 'Інфраструктура',
    period: 'Квітень – липень 2026',
    note: 'Підтримую досі',
    year: 2026, start: 7, months: 4,
    status: 'DevOps',
    desc: 'Деплой із GitHub, єдиний вхід, OJS і Moodle на серверах університету.',
    role: 'DevOps',
    task: 'Спростити оновлення сайтів університету та вхід до його сервісів.',
    done: ['Деплой із GitHub на Linux-сервери', 'Допомога з налаштуванням Keycloak (SSO)', 'Розгортання OJS у Docker', 'Оновлення Moodle'],
    result: '',
    stack: ['GitHub Actions', 'Linux', 'Docker', 'Keycloak', 'PostgreSQL'],
    diagram: 'Людина входить через Keycloak і потрапляє в Moodle та OJS.',
    links: [], shots: [],
  },
  {
    id: 'event',
    name: 'Event Management',
    period: 'Березень 2026',
    year: 2026, start: 6, months: 1,
    status: 'Стажування',
    desc: 'Люди створюють події, а інші до них приєднуються.',
    role: '',
    task: 'Проєкт на стажування: сервіс, де кожен може створити подію або приєднатися до чужої.',
    done: ['Реєстрація та вхід', 'Календар подій', 'Світла й темна теми'],
    result: '', stack: [], links: [], shots: [],
  },
  {
    id: 'data',
    name: 'Data-center',
    period: 'Лютий – березень 2026',
    note: 'Оновлюю з грудня',
    year: 2026, start: 5, months: 2,
    desc: 'Сайт обчислювального центру університету.',
    role: '', task: '', done: [], result: '', stack: [], links: [], shots: [],
  },
  {
    id: 'sofia',
    name: 'Бібліотечна система',
    short: 'Бібліотека',
    period: 'З грудня 2025',
    year: 2025, start: 3, months: 4,
    status: 'Командний проєкт',
    desc: 'Новий дизайн і архітектура застарілої системи бібліотеки.',
    role: 'Frontend',
    task: 'Оновити стару систему університетської бібліотеки.',
    done: ['Новий інтерфейс', 'Нова архітектура'],
    result: '',
    stack: ['PHP'],
    links: [{ label: 'lib.vsau.org', url: 'https://lib.vsau.org' }],
    shots: [],
  },
  {
    id: 'bot',
    name: 'Бот відключень світла',
    short: 'Бот відключень',
    period: 'Грудень 2025',
    year: 2025, start: 3, months: 1,
    status: 'Вже не працює', tone: 'muted',
    small: true,
    desc: 'Telegram-бот, що показував твій графік відключень.',
    role: '',
    task: 'Не шукати свій графік відключень на сайті, а одразу бачити його в Telegram.',
    done: ['Бот брав графік із сайту й показував потрібний'],
    result: 'Зупинився, коли розробники сайту змінили верстку.',
    stack: ['Telegram'], links: [], shots: [],
  },
  {
    id: 'kiosk',
    name: 'Кіоски в корпусах',
    short: 'Кіоски',
    period: 'Вересень – грудень 2025',
    year: 2025, start: 0, months: 4,
    status: 'Командний проєкт',
    pair: 'vysh',
    desc: 'Новини, розклад, події та інформація про університет на тач-екранах.',
    role: 'Project Manager і back-end',
    task: 'Зробити сайт для кіосків у навчальних корпусах, де студент швидко знайде потрібне.',
    done: ['Новини, розклад і події', 'Інтерфейс під дотик', 'Темна тема'],
    result: '',
    stack: ['React', 'Vite', 'Express', 'TypeScript'],
    links: [], shots: [],
  },
  {
    id: 'vysh',
    name: 'Kiosk vyshyvka',
    period: 'Жовтень – листопад 2025',
    year: 2025, start: 1, months: 2,
    desc: 'Окремий кіоск, який робився паралельно з кіосками в корпусах.',
    role: '', task: '', done: [], result: '', stack: [], links: [], shots: [],
  },
];

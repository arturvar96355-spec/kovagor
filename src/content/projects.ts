// Реальные клиентские работы — без пометки «демо» (согласие клиента на показ нужно подтвердить); «демо» — проекты без заказчика.
// Года у работ из портфолио нет, поэтому year необязателен: не выдумываем.
export type Project = {
  slug: string
  title: string
  kind: string
  year?: string
  tone: string
  task?: string
  solution?: string
  stack?: string[]
  url?: string
  /** Скриншот кейса (public/...). Если нет — блок с изображением не показывается. */
  image?: string
  results?: { value: string; label: string }[]
}

export const projects: Project[] = [
  {
    slug: 'pk-strela',
    title: 'ПК «Стрела»',
    kind: 'Корпоративный сайт и каталог',
    year: '2026',
    tone: '#1f1f1d',
    task: 'У производителя металлоконструкций, МАФ и инженерных систем не было сайта: закупщик не мог проверить компанию, проектировщик — найти изделия и характеристики.',
    solution: 'Сайт с каталогом по семи направлениям, карточками изделий с характеристиками, портфолио объектов, документами и формой запроса КП. Админка для самостоятельного наполнения без разработчика.',
    stack: ['Next.js', 'Payload CMS', 'PostgreSQL', 'Docker'],
    // метрики «до/после» добавим, когда будут реальные цифры (заявки, поведение посетителей) и согласие клиента
    results: [{ value: '7', label: 'направлений в каталоге' }],
  },
  {
    slug: 'royal-snow',
    title: 'Royal Snow',
    kind: 'Сайт клининга · уборка снега',
    tone: '#1d2b4a',
    url: 'https://royalsnow.ru',
    image: '/work/royal-snow.jpg',
  },
  {
    slug: 'ibragimov-clinic',
    title: 'Ibragimov Clinic',
    kind: 'Сайт стоматологии · Москва',
    tone: '#2a2350',
    url: 'https://ibragimov-clinic.vercel.app/',
    image: '/work/ibragimov-clinic.jpg',
  },
  {
    slug: 'veresk',
    title: 'Вереск',
    kind: 'Сайт стоматологии · демо',
    tone: '#0f3b3a',
    url: 'https://ortus-flax.vercel.app/',
    image: '/work/veresk.jpg',
  },
  {
    slug: 'nova-auto',
    title: 'Nova auto',
    kind: 'Сайт автостудии · демо',
    tone: '#3a1f1f',
    url: 'https://wow-auto-kovagor.vercel.app/',
    image: '/work/nova-auto.jpg',
  },
  {
    slug: 'arktrass',
    title: 'Арктрасс',
    kind: 'Сайт производства · демо',
    tone: '#222831',
    url: 'https://mdmt.vercel.app/',
    image: '/work/arktrass.jpg',
  },
  {
    slug: 'zavod',
    title: 'Заводь',
    kind: 'Сайт ветклиники · демо',
    tone: '#1f3a33',
    url: 'https://mdmtru.vercel.app/',
    image: '/work/zavod.jpg',
  },
  {
    slug: 'nordwerk',
    title: 'Nordwerk',
    kind: 'Сайт автосервиса BMW · демо',
    tone: '#1b2233',
    url: 'https://mirikom.vercel.app/',
    image: '/work/nordwerk.jpg',
  },
  {
    slug: 'keystone',
    title: 'Keystone',
    kind: 'Тестовый сайт · премиальный ЖК',
    year: '2026',
    tone: '#3a3a36',
    task: 'Тестовый сайт премиального жилого комплекса в Хамовниках (Москва): отработать подачу дорогой недвижимости.',
    solution: 'Учебный проект без реального заказчика. Сайт сделан, чтобы показать, как студия подходит к премиальной теме: сдержанно, с крупной типографикой и спокойной подачей.',
    url: 'https://keystone-kv7e209bj-varde.vercel.app',
  },
  {
    slug: 'yasny-priem',
    title: 'Ясный приём',
    kind: 'Сайт клиники · пример',
    year: '2026',
    tone: '#2f3a44',
    task: 'Пример сайта частной клиники: человек должен быстро понять, какие услуги есть, и записаться на приём без звонка.',
    solution: 'Сайт с понятным списком услуг, блоком о клинике и онлайн-записью. Заявка приходит администратору в Telegram, и ответить можно сразу из чата. Учебный проект без реального заказчика.',
    url: 'https://pravlech.vercel.app/',
    image: '/work/yasny-priem.jpg',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

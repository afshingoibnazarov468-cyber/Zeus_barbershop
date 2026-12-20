import type {
  BarberProfile,
  GalleryPhoto,
  GuestImpression,
  ServiceCategory,
  ServiceItem,
} from '../types/booking';

export const SHOP_INFO = {
  brand: 'ZEUS Barbershop',
  brandShort: 'ZEUS',
  estd: 'ESTD 2024',
  tagline: 'Стиль · Сервис · Комплексный уход · Обучение',
  logo: '/assets/zeus/zeus-logo.png',
  mapPhoto: '/assets/aistudio/Screenshot_20261220-223935_688a750b.jpg',
  city: 'Душанбе',
  addressShort: 'ул. Саъдии Шерози, 11/2',
  addressTajik: 'хиёбони Саъдии Шерозӣ, 11/2, Душанбе',
  addressFull: 'г. Душанбе, улица Саъдии Шерози, 11/2',
  district: 'район Сино',
  landmark: 'Ориентир: Цирк, дом Akfa',
  hours: 'Ежедневно, 10:00 — 22:00',
  phoneDisplay: '+992 17 117 0001',
  phoneHref: '+992171170001',
  whatsappDigits: '992171170001',
  secondaryPhoneDisplay: '+992 98 880 93 59',
  secondaryPhoneHref: '+992988809359',
  instagramHandle: '@zeus_barbershop__',
  instagramUrl: 'https://www.instagram.com/zeus_barbershop__/',
  instagramStats: '146 публикаций · 510 подписчиков',
  twoGisUrl: 'https://2gis.tj/dushanbe/search/Zeus%20Barbershop%20Саади%20Шерози',
  yandexMapsUrl:
    'https://yandex.tj/maps/?text=Zeus%20Barbershop%20Душанбе%20Саади%20Шерози%2011%2F2',
  ratingScore: '5.0',
  ratingSource: '2ГИС',
};

export const HERO_IMAGE =
  '/src/assets/images/hero_barbershop_interior_1797786429133.jpg';

export const BRAND_MARQUEE_ITEMS = [
  'ZEUS BARBERSHOP · ESTD 2024',
  'СТИЛЬ · СЕРВИС · КОМПЛЕКСНЫЙ УХОД · ОБУЧЕНИЕ',
  'ОФИЦИАЛЬНАЯ КОСМЕТИКА NISHMAN',
  'МУЖСКАЯ СТРИЖКА 90 С.',
  'МОДЕЛИРОВАНИЕ БОРОДЫ 50 С.',
  '+992 17 117 0001',
  'ОРИЕНТИР ЦИРК · ДОМ AKFA',
  'СТРИЖЕМ И БРЕЕМ С 10:00 ДО 22:00',
];

export const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Все услуги' },
  { id: 'haircuts', label: 'Стрижки и укладка' },
  { id: 'beard', label: 'Борода и бритьё' },
  { id: 'face', label: 'Уход и лицо' },
  { id: 'style_color', label: 'Завивка и цвет' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mens-cut',
    index: '01',
    category: 'haircuts',
    categoryLabel: 'Стрижки и укладка',
    title: 'Мужская стрижка',
    description:
      'Подбор формы под тип лица, классика или чистый фейд, мытьё головы и финальная укладка средствами Nishman.',
    durationMin: 30,
    priceMin: 90,
    priceMax: 90,
    popular: true,
    featuredImage: '/src/assets/images/gallery_classic_style_1797786431890.jpg',
  },
  {
    id: 'beard-modeling',
    index: '02',
    category: 'beard',
    categoryLabel: 'Борода и бритьё',
    title: 'Моделирование бороды',
    description:
      'Создание чёткой геометрии бороды, ровные контуры, распаривание и уход маслом Nishman.',
    durationMin: 30,
    priceMin: 50,
    priceMax: 50,
    popular: true,
    featuredImage: '/src/assets/images/service_beard_grooming_1797786429143.jpg',
  },
  {
    id: 'kids-cut',
    index: '03',
    category: 'haircuts',
    categoryLabel: 'Стрижки и укладка',
    title: 'Детская стрижка',
    description:
      'Бережная и стильная стрижка для юных гостей в комфортной обстановке зала.',
    durationMin: 30,
    priceMin: 70,
    priceMax: 70,
  },
  {
    id: 'neck-head-massage',
    index: '04',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Массаж шеи и головы',
    description:
      'Снятие напряжения после рабочего дня, тонизирующий массаж шейно-воротниковой зоны и кожи головы.',
    durationMin: 10,
    priceMin: 40,
    priceMax: 40,
  },
  {
    id: 'bio-perm',
    index: '05',
    category: 'style_color',
    categoryLabel: 'Завивка и цвет',
    title: 'Био-завивка волос',
    description:
      'Долговременный естественный объём и текстурные кудри с бережным составом и консультацией мастера.',
    durationMin: 180,
    priceMin: 500,
    priceMax: 500,
    popular: true,
    featuredImage: '/src/assets/images/gallery_tools_craft_1797786429639.jpg',
  },
  {
    id: 'face-clay',
    index: '06',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Глина для лица',
    description:
      'Очищающая маска Nishman на основе натуральной глины: матирует кожу, сужает поры и освежает тон.',
    durationMin: 20,
    priceMin: 50,
    priceMax: 50,
  },
  {
    id: 'deep-facial',
    index: '07',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Глубокая очистка лица',
    description:
      'Комплексная аппаратная и мануальная чистка с распариванием паром, пилингом и восстанавливающим уходом.',
    durationMin: 50,
    priceMin: 200,
    priceMax: 200,
    popular: true,
    featuredImage: '/src/assets/images/service_head_spa_1797786428947.jpg',
  },
  {
    id: 'patches-blackhead-mask',
    index: '08',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Патчи и маска от угрей',
    description:
      'Экспресс-уход для зоны под глазами и очищение проблемных зон от чёрных точек.',
    durationMin: 15,
    priceMin: 60,
    priceMax: 60,
  },
  {
    id: 'black-mask-peeling',
    index: '09',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Пилинг лица с черной маской',
    description:
      'Распаривание, мягкое отшелушивание ороговевших клеток и глубокое очищение пор чёрной маской.',
    durationMin: 30,
    priceMin: 60,
    priceMax: 60,
  },
  {
    id: 'clay-facial-cleanup',
    index: '10',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Чистка лица глиняной маской',
    description:
      'Процедура с паром и плотной глиняной маской Nishman для ровного рельефа и свежего вида кожи.',
    durationMin: 40,
    priceMin: 150,
    priceMax: 150,
  },
  {
    id: 'hair-styling',
    index: '11',
    category: 'haircuts',
    categoryLabel: 'Стрижки и укладка',
    title: 'Укладка волос',
    description:
      'Мытьё, сушка по форме и фиксация матовой глиной, помадой или пудрой Nishman на весь день.',
    durationMin: 15,
    priceMin: 40,
    priceMax: 40,
  },
  {
    id: 'wax-correction',
    index: '12',
    category: 'face',
    categoryLabel: 'Уход и лицо',
    title: 'Коррекция воском',
    description:
      'Деликатное удаление лишних волос горячим воском (одна зона или комплекс — от 20 до 100 с.).',
    durationMin: 10,
    priceMin: 20,
    priceMax: 100,
  },
  {
    id: 'edging-outline',
    index: '13',
    category: 'haircuts',
    categoryLabel: 'Стрижки и укладка',
    title: 'Окантовка',
    description:
      'Быстрое обновление контуров висков, затылка и линии шеи триммером и бритвой.',
    durationMin: 5,
    priceMin: 20,
    priceMax: 20,
  },
  {
    id: 'wedding-styling',
    index: '14',
    category: 'haircuts',
    categoryLabel: 'Стрижки и укладка',
    title: 'Свадебная укладка',
    description:
      'Праздничная стойкая укладка жениха с подбором текстуры под свет и фотосъёмку.',
    durationMin: 30,
    priceMin: 80,
    priceMax: 80,
  },
  {
    id: 'beard-clipper',
    index: '15',
    category: 'beard',
    categoryLabel: 'Борода и бритьё',
    title: 'Бритье бороды (машинки)',
    description:
      'Чистое и аккуратное снятие длины триммером и машинкой без раздражения кожи.',
    durationMin: 20,
    priceMin: 40,
    priceMax: 40,
  },
  {
    id: 'beard-shaver',
    index: '16',
    category: 'beard',
    categoryLabel: 'Борода и бритьё',
    title: 'Бритье бороды (шейвером)',
    description:
      'Идеально гладкое бритьё профессиональным шейвером с успокаивающим одеколоном после.',
    durationMin: 30,
    priceMin: 50,
    priceMax: 50,
  },
  {
    id: 'beard-camouflage',
    index: '17',
    category: 'style_color',
    categoryLabel: 'Завивка и цвет',
    title: 'Камуфляж бороды',
    description:
      'Естественное тонирование бороды: визуально добавляет густоту и выравнивает тон без резкого эффекта.',
    durationMin: 20,
    priceMin: 80,
    priceMax: 80,
  },
  {
    id: 'grey-camouflage',
    index: '18',
    category: 'style_color',
    categoryLabel: 'Завивка и цвет',
    title: 'Камуфляж седины',
    description:
      'Мягкое перекрытие седины специальным мужским красителем с естественным плавным вымыванием.',
    durationMin: 40,
    priceMin: 150,
    priceMax: 150,
  },
  {
    id: 'grey-toning',
    index: '19',
    category: 'style_color',
    categoryLabel: 'Завивка и цвет',
    title: 'Тонировка седины',
    description:
      'Освежение оттенка волос и бороды, придание благородного холодного тона и ухоженного блеска.',
    durationMin: 30,
    priceMin: 100,
    priceMax: 100,
  },
];

export const SIGNATURE_SERVICES = SERVICES.filter((s) => s.popular);

export const NISHMAN_SHOWCASE = [
  {
    id: 'nishman-styling',
    image: '/src/assets/images/nishman_styling_products_1797789064552.jpg',
    alt: 'Линейка стайлинга Nishman: матовая глина, помада и пудра для объёма волос',
    kicker: 'Стайлинг волос',
    title: 'Nishman Styling Line',
    description:
      'Матовая глина Matte Clay Wax, помада Matte Pomade и пудра для текстуры — естественный финиш и стойкая фиксация без утяжеления.',
    items: ['Матовая глина', 'Матовая помада', 'Пудра для объёма'],
    linkedServiceId: 'hair-styling',
    linkedServiceLabel: 'Укладка волос — 40 с.',
  },
  {
    id: 'nishman-care',
    image: '/src/assets/images/nishman_skincare_beard_1797789063747.jpg',
    alt: 'Уход за лицом и бородой Nishman: глиняная маска, масло для бороды и одеколон после бритья',
    kicker: 'Уход за кожей и бородой',
    title: 'Nishman Care & Beard',
    description:
      'Глиняная маска Face Clay Mask для чистки пор, питательное масло для бороды и освежающий одеколон после бритья.',
    items: ['Глиняная маска', 'Масло для бороды', 'Одеколон после бритья'],
    linkedServiceId: 'clay-facial-cleanup',
    linkedServiceLabel: 'Чистка лица глиняной маской — 150 с.',
  },
];

export interface AcademyProgram {
  id: string;
  index: string;
  title: string;
  level: string;
  duration: string;
  description: string;
  topics: string[];
}

export const ACADEMY_PROGRAMS: AcademyProgram[] = [
  {
    id: 'barber-zero',
    index: '01',
    title: 'Барбер с нуля',
    level: 'Базовый курс',
    duration: 'Интенсив с практикой',
    description:
      'Полноценное погружение в профессию: от постановки руки и стерилизации инструмента до самостоятельных мужских стрижек.',
    topics: [
      'Классические формы и работа ножницами',
      'Построение фейда и чистая окантовка',
      'Практика на живых моделях под контролем наставника',
    ],
  },
  {
    id: 'fade-beard-pro',
    index: '02',
    title: 'Фейд и моделирование бороды',
    level: 'Повышение квалификации',
    duration: 'Практический блок',
    description:
      'Для действующих мастеров, которые хотят ускорить работу и довести переходы, геометрию бороды и бритьё до идеала.',
    topics: [
      'Плавные переходы Low / Mid / High Fade',
      'Моделирование и контуринг бороды шейвером',
      'Секреты камуфляжа седины и бороды',
    ],
  },
  {
    id: 'care-service',
    index: '03',
    title: 'Уход, стайлинг и сервис',
    level: 'Спецкурс',
    duration: 'Отработка в зале',
    description:
      'Освойте востребованные дополнительные услуги, которые повышают средний чек и возвращают клиентов снова.',
    topics: [
      'Чистка лица и маски Nishman с паром',
      'Подбор стайлинга и мужские укладки',
      'Общение с гостями и стандарты сервиса ZEUS',
    ],
  },
];

export const BARBERS: BarberProfile[] = [
  {
    id: 'qodir',
    name: 'Кодир',
    role: 'Барбер',
    specialty: 'Стрижки · Фейд · Окантовка',
    description:
      'Точная работа с короткими и средними формами, аккуратная окантовка и утренний график без очередей.',
    avatar: '/assets/zeus/master-qodir.png',
    nextDayLabel: 'Завтра',
    nextSlots: ['10:00', '10:05', '10:10', '10:15', '10:20'],
    experienceTag: 'Утренние окна',
  },
  {
    id: 'faridun',
    name: 'Фаридун',
    role: 'ПРО-Барбер',
    specialty: 'Мужские стрижки · Борода · Завивка',
    description:
      'Мастер с сильным чувством пропорций: подбирает форму стрижки и бороды под индивидуальный стиль.',
    avatar: '/assets/zeus/master-faridun.png',
    nextDayLabel: 'Завтра',
    nextSlots: ['10:00', '10:30', '11:00', '11:30', '12:00'],
    experienceTag: 'ПРО-уровень',
  },
  {
    id: 'said',
    name: 'Саид',
    role: 'ПРО-Барбер',
    specialty: 'Фейд · Камуфляж · Вечерняя запись',
    description:
      'Безупречная чистота переходов, деликатное моделирование бороды и удобные вечерние слоты после работы.',
    avatar: '/assets/zeus/master-said.png',
    rating: 5.0,
    reviewsCount: 1,
    nextDayLabel: 'Завтра',
    nextSlots: ['16:00', '16:30', '17:00', '19:00', '19:30'],
    experienceTag: 'Рейтинг 5.0',
  },
  {
    id: 'any-master',
    name: 'Любой специалист',
    role: 'Быстрая запись',
    specialty: 'Все услуги ZEUS Barbershop',
    description:
      'Если важно попасть в кресло как можно быстрее — подберём первого освободившегося мастера.',
    nextDayLabel: 'Завтра',
    nextSlots: ['10:00', '11:00', '13:00', '16:00', '19:00'],
    experienceTag: 'Максимум слотов',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'look-crop-fade',
    src: '/src/assets/images/gallery_classic_style_1797786431890.jpg',
    alt: 'Мужская стрижка кроп с плавным фейдом и чёткой бородой',
    caption: 'Мужская стрижка и борода',
    subtitle: 'Чистый низкий фейд · 90 с. + 50 с.',
    aspectClass: 'md:col-span-5 md:row-span-2',
  },
  {
    id: 'beard-ritual',
    src: '/src/assets/images/service_beard_grooming_1797786429143.jpg',
    alt: 'Оформление бороды ножницами и опасной бритвой с тёплым паром',
    caption: 'Моделирование бороды',
    subtitle: 'Геометрия, тёплый пар и масло Nishman · 50 с.',
    aspectClass: 'md:col-span-7',
  },
  {
    id: 'head-spa',
    src: '/src/assets/images/service_head_spa_1797786428947.jpg',
    alt: 'Глубокая очистка лица и SPA-уход с паром',
    caption: 'Глубокая очистка и SPA',
    subtitle: 'Аппаратный уход и маски Nishman · от 150 с.',
    aspectClass: 'md:col-span-4',
  },
  {
    id: 'tools-basalt',
    src: '/src/assets/images/gallery_tools_craft_1797786429639.jpg',
    alt: 'Инструменты барбера: машинка, ножницы, латунный гребень и опасная бритва',
    caption: 'Инструмент и стерильность',
    subtitle: 'Обработка после каждого гостя',
    aspectClass: 'md:col-span-3',
  },
];

export const GUEST_IMPRESSIONS: GuestImpression[] = [
  {
    id: 'imp-1',
    source: 'Отзыв гостя',
    rating: '5.0',
    text: 'Гости высоко оценивают работу ПРО-барбера Саида и всей команды: точность линий, внимательность и чёткое соблюдение времени записи.',
    focus: 'Команда ПРО-барберов',
  },
  {
    id: 'imp-2',
    source: 'Отзыв в 2ГИС',
    rating: '5.0',
    text: 'В оценках регулярно подчёркивают чистоту зала, приятную атмосферу, косметику Nishman и вежливый сервис.',
    focus: 'Атмосфера и чистота',
  },
  {
    id: 'imp-3',
    source: 'Отзыв в 2ГИС',
    rating: '5.0',
    text: 'Удобное расположение в районе Сино: улица Саъдии Шерози, 11/2 (ориентир — Цирк, дом Akfa).',
    focus: 'Локация в Душанбе',
  },
];

export const TIME_SLOTS: string[] = [
  '10:00',
  '10:05',
  '10:10',
  '10:15',
  '10:20',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
];

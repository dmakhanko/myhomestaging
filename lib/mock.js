// MOCK data source for the landing page (frontend-only).

export const seo = {
  title: "Квартирный стилист — хоумстейджинг",
  description:
    "Хоумстейджинг. Быстро и недорого подготовлю вашу квартиру для аренды или быстрой продажи. Комплектация, меблировка, декорирование.",
  keywords:
    "хоумстейджинг, хоум стейджинг, подготовка квартиры, аренда, продажа, Москва",
  ogTitle: "Квартирный стилист — хоумстейджинг",
  ogDescription:
    "Подготовка квартиры для аренды или быстрой продажи. Комплектация, меблировка, декорирование.",
  ogImage: "",
  yandexVerification: "",
  googleVerification: "",
  canonical: "",
};

// Later we can replace with backend API calls.

export const brand = {
  name: "Квартирный стилист",
  logoUrl: "/logo.png",
  person: "Оксана Фурсова",
  role: "дипломированный хоумстейджер и колорист",

  // Header phone — используется в шапке сайта
  headerPhoneDisplay: "+7(903)718-70-47",
  headerPhoneRaw: "+79037187047",

  // Остальные контакты должны приходить из бэкенда (MongoDB)
  // contactPhoneDisplay, contactPhoneRaw, telegramHandle, telegramUrl, whatsappUrl, etc.
};

export const nav = [
  { id: "about", label: "ОБО МНЕ" },
  { id: "services", label: "УСЛУГИ И ЦЕНЫ" },
  { id: "how", label: "КАК ЭТО РАБОТАЕТ" },
  { id: "portfolio", label: "ПОРТФОЛИО" },
  { id: "contact", label: "КОНТАКТЫ" },
];

export const hero = {
  h1: "Хоумстейджинг. Быстро подготовлю вашу квартиру для сдачи в аренду или продажи",
  subline: "Комплектация, меблировка, декорирование: 3-6 недель",
  statCards: [
    { value: "+20%", label: "к стоимости\nаренды" },
    { value: "+5-15%", label: "к стоимости\nпродажи" },
    { value: "Гораздо быстрее", label: "сдать / продать" },
  ],
  photoLabel: "Фото Оксаны",
  photoUrl: "/dummy/oksana_dummy.jpg",
  about: [
    "Оксана Фурсова - дипломированный хоумстейджер и\nколорист. Превращу вашу квартиру в уютное и\nгармоничное пространство.",
    "Посетители с большей вероятностью захотят ее снять или\nкупить. А фотографии квартиры на досках объявлений\nгарантированно выделят ее на фоне аналогов.",
  ],
};

export const benefits = {
  title: "Зачем нужен профессиональный стейджинг?",
  subtitle:
    "Цель — сделать объект привлекательным и выгодным на фоне конкурентов: быстрее выйти на сделку и показать квартиру в лучшем свете (вживую и на фото).",
  cards: [
    {
      title: "Сокращение времени продажи/аренды",
      desc: "Убираю причины, из‑за которых квартира «зависает» в объявлениях месяцами: свет, ощущение пространства, функционал, чистота кадра.",
    },
    {
      title: "Повышение стоимости",
      desc: "Правильные акценты и комплектация помогают воспринимать объект дороже — и это отражается в финальной цене.",
    },
    {
      title: "Экономия бюджета",
      desc: "Использую недорогой, но качественный сегмент и готовые решения — чтобы 2–3× снизить стоимость оформления.",
    },
    {
      title: "Полный цикл (если нужно — под ключ)",
      desc: "От концепции и сметы до закупок, логистики, сборки и финальной стилизации под фото и показы.",
    },
  ],
  bullets: [
    "ускорение сдачи и продажи",
    "рост стоимости на 10–20% (в зависимости от объекта)",
    "презентация объекта в лучшем свете",
    "снижение времени простоя квартиры",
  ],
};


export const servicesSection = {
  title: "Мои услуги",
  pricesLabel: "Цены",
  dropdownLabel: "Студия",
  cta: "Обсудить",
  cards: [
    {
      key: "new",
      title: "Полная комплектация пустой квартиры с ремонтом от застройщика",
      desc: "Для квартир со строительным ремонтом без мебели.",
      bullets: [
        "Комплектация, меблировка и декорирование под ключ.",
        "2D дизайн-проект каждой комнаты.",
        "План расстановки мебели.",
        "Подбор мебели, текстиля, декора и техники — со ссылками и ценами.",
        "Полный контроль всех процессов, включая приём товаров на объекте, сборку мебели и установку техники.",
        "Профессиональная фотосъёмка интерьера для размещения на досках объявлений.",
      ],
    },
    {
      key: "old",
      title: "Частичное декорирование уже обустроенной квартиры",
      desc: "Для квартир с ремонтом и мебелью.",
      bullets: [
        "Точечные улучшения без полноценного ремонта.",
        "Эргономичная расстановка мебели, удаление лишних предметов.",
        "Декорирование: добавление текстиля (занавески, покрывала и т.п.) или аксессуаров.",
        "При необходимости — закупка отдельных предметов мебели и декора.",
        "Профессиональная фотосъёмка интерьера для размещения объекта на досках объявлений.",
      ],
    },
    {
      key: "online",
      title: "Онлайн проект",
      desc: "Инструкция «сделай сам», разработанная\nиндивидуально для вашей квартиры",
      bullets: [
        "В получаете 2D дизайн-проект каждой комнаты.",
        "И смету со ссылками на товары, указанные в\nпроекте: мебель, текстиль, элементы декора.",
        "Далее вы реализуете проект самостоятельно.",
        "Онлайн-поддержка в течение 4-х недель.",
      ],
    },
  ],
};

export const portfolio = {
  title: "Объекты",
  cards: [
    {
      id: "kedrova-1",
      title: "Улица Кедрова, Москва (ЮЗАО) — квартира под сдачу",
      desc: "Сдана за 110 000 руб. Аналог в этом же доме сдаётся за 85 000 руб.",
      badgeTime: "20 дней",
      badgeCost: "740 000 ₽",
      beforeLabel: "До",
      afterLabel: "После",
      payoffLine: "Стейджинг: 740 тыс. Разница в арендной ставке: +25 000 ₽/мес. Окупаемость: ~2,5 года.",
      beforeUrl: "/portfolio/kedrova/kedrova-do-1.jpg",
      afterUrl: "/portfolio/kedrova/kedrova-posle-1.jpg",
      photos: [],
      photoSections: [
        {
          label: "До",
          urls: [
            "/portfolio/kedrova/kedrova-do-1.jpg",
            "/portfolio/kedrova/kedrova-do-2.jpg",
            "/portfolio/kedrova/kedrova-do-3.jpg",
          ],
        },
        {
          label: "После",
          urls: [
            "/portfolio/kedrova/kedrova-posle-1.jpg",
            "/portfolio/kedrova/kedrova-posle-2.jpg",
            "/portfolio/kedrova/kedrova-posle-3.jpg",
            "/portfolio/kedrova/kedrova-posle-4.jpg",
            "/portfolio/kedrova/kedrova-posle-5.jpg",
            "/portfolio/kedrova/kedrova-posle-6.jpg",
          ],
        },
      ],
    },
    {
      "id": "dmitrovskoe-nebo-1",
      "title": "ЖК «Дмитровское небо», Москва — для долгосрочной аренды",
      "desc": "Квартира 40,1 м² с отделкой от застройщика. Полная комплектация под долгосрочную аренду.",
      "badgeTime": "60 дней",
      "badgeCost": "~773 000 ₽",
      "beforeLabel": "До",
      "afterLabel": "После",
      "payoffLine": "Бюджет проекта: 772 819 ₽ без техники — её заказчик купил заранее.",
      "beforeUrl": "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg",
      "afterUrl": "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya-vertikal.jpg",
      "photos": [
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-02-gostinaya-kuhnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-03-obedennaya-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-04-kuhnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-05-spalnya-tekstil.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-06-vannaya-zerkalo.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-07-vannaya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-08-gostinaya-obedennaya-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-09-divan-u-okna.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-10-tv-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-11-prihozhaya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-12-spalnya-posle.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-21-spalnya-do.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-22-gostinaya-do.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-23-prihozhaya-do.jpg"
      ],
      "photoMeta": {
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg": {
          "alt": "Гостиная после хоумстейджинга: диван с пледом и картиной, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya.jpg": {
          "alt": "Спальня с кроватью и прикроватными светильниками после комплектации, ЖК «Дмитровское небо»",
          "w": 1600,
          "h": 1204
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-02-gostinaya-kuhnya.jpg": {
          "alt": "Гостиная-кухня: диван, кофейный столик и обеденная зона после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-03-obedennaya-zona.jpg": {
          "alt": "Обеденная зона с круглым столом и стульями, квартира под аренду в ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-04-kuhnya.jpg": {
          "alt": "Кухня с холодильником и встроенной техникой после комплектации, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-05-spalnya-tekstil.jpg": {
          "alt": "Спальня с текстилем в оливковых тонах после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-06-vannaya-zerkalo.jpg": {
          "alt": "Ванная: раковина и зеркало с подсветкой после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-07-vannaya.jpg": {
          "alt": "Ванная со стиральной машиной и тумбой после комплектации, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-08-gostinaya-obedennaya-zona.jpg": {
          "alt": "Гостиная с обеденной зоной и торшером, квартира под долгосрочную аренду, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-09-divan-u-okna.jpg": {
          "alt": "Диван с подушками и столиком у окна после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-10-tv-zona.jpg": {
          "alt": "ТВ-зона с комодом и рабочим столом после комплектации, ЖК «Дмитровское небо»",
          "w": 1600,
          "h": 1204
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-11-prihozhaya.jpg": {
          "alt": "Прихожая с зеркальной дверью и шкафом после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-12-spalnya-posle.jpg": {
          "alt": "Спальня после комплектации: кровать, шторы и люстра, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-21-spalnya-do.jpg": {
          "alt": "Спальня до хоумстейджинга: пустая комната с отделкой от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-22-gostinaya-do.jpg": {
          "alt": "Гостиная до хоумстейджинга: пустая комната с отделкой от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-23-prihozhaya-do.jpg": {
          "alt": "Прихожая до хоумстейджинга, отделка от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya-vertikal.jpg": {
          "alt": "Спальня с кроватью и прикроватными светильниками после комплектации, ЖК «Дмитровское небо»",
          "w": 1200,
          "h": 1600
        }
      }
    },
    {
      id: "mock-2",
      title: "ЖК «Березки», Москва (ЮАО) — квартира под сдачу",
      desc: "После стейджинга квартира сдана за 145 000 руб. Аналоги: 110 000 руб.",
      badgeTime: "10 дней",
      badgeCost: "~400 000 ₽",
      beforeLabel: "До",
      afterLabel: "После",
      payoffLine: "Стейджинг: 400 тыс. Окупаемость: ~8 месяцев.",
      beforeUrl: "",
      afterUrl: "",
      photos: [],
    },
    {
      id: "mock-3",
      title: "ЖК «Березки», Москва (ЮАО) — квартира под сдачу",
      desc: "После стейджинга квартира сдана за 145 000 руб. Аналоги: 110 000 руб.",
      badgeTime: "10 дней",
      badgeCost: "~400 000 ₽",
      beforeLabel: "До",
      afterLabel: "После",
      payoffLine: "Стейджинг: 400 тыс. Окупаемость: ~8 месяцев.",
      beforeUrl: "",
      afterUrl: "",
      photos: [],
    },
  ],
};

export const dummyImages = {
  beforeUrl: "/dummy/before.jpg",
  afterUrl: "/dummy/after.jpg",
};


// legacy exports kept for now (unused in slides layout)
export const cases = [
  {
    id: "pik",
    title: "Студия ПИК с отделкой",
    result:
      "Под аренду: усилили свет, добавили функциональную мебель и «чистый» кадр для объявлений.",
    investment: "Комплектация и стейджинг в рамках согласованного бюджета.",
    timing: "7–12 дней",
    cost: "от 120 000 ₽",
    beforeLabel: "До",
    afterLabel: "После",
  },
  {
    id: "berezki",
    title: "ЖК «Березки», Москва (ЮАО)",
    result:
      "Аналоги — 100 тыс/мес. После стейджинга квартира сдана за 145 тыс/мес.",
    investment: "Стейджинг: 400 тыс. Окупаемость: ~8 месяцев.",
    timing: "10 дней",
    cost: "~400 000 ₽",
    beforeLabel: "До",
    afterLabel: "После",
  },
  {
    id: "developer",
    title: "Квартира с отделкой от застройщика",
    result:
      "Сделали уютнее и «дороже» на вид: текстиль, свет, декор, правильные акценты.",
    investment: "Бюджет подбирается под цель: аренда или продажа.",
    timing: "7–14 дней",
    cost: "от 180 000 ₽",
    beforeLabel: "До",
    afterLabel: "После",
  },
  {
    id: "compact",
    title: "Небольшая студия под аренду",
    result:
      "Максимум функционала и визуальной чистоты — чтобы на фото «цепляло» с первого кадра.",
    investment: "Оптимизируем расходы: недорого, но качественно.",
    timing: "5–9 дней",
    cost: "от 120 000 ₽",
    beforeLabel: "До",
    afterLabel: "После",
  },
];

export const pricing = [
  {
    tier: "Онлайн‑проект",
    price: "25–60 тыс ₽",
    time: "3–7 дней",
    includes: ["план + палитра", "смета со ссылками", "1 созвон"],
  },
  {
    tier: "Комплектация под ключ",
    price: "150–600 тыс ₽",
    time: "1–3 недели",
    includes: ["закупка и логистика", "сборка/монтаж", "стилизация + фото"],
  },
  {
    tier: "Вторичка (освежение)",
    price: "120–450 тыс ₽",
    time: "5–14 дней",
    includes: ["точечные улучшения", "декор/свет/текстиль", "подготовка к показам"],
  },
];

export const processSteps = [
  {
    title: "Короткий созвон или вы заполняете форму на сайте",
    desc: "Вы описываете свою задачу.",
    deliverable: "",
  },
  {
    title: "Встреча на объекте",
    desc: "Оцениваем помещение и задачи клиента. Оцениваем приблизительный бюджет исходя из задач.",
    deliverable: "",
  },
  {
    title: "Предлагаю концепцию и дизайн-проект",
    desc: "Составляю общий бюджет.",
    deliverable: "",
  },
  {
    title: "Реализация",
    desc: "Закупки, доставка, сборка, расстановка, декорирование, финальная фотосъёмка.",
    deliverable: "",
  },
];

export const faq = [
  {
    q: "Сколько стоит хоумстейджинг?",
    a: "Стоимость зависит от цели (аренда/продажа), метража, состояния и объема закупок. Я работаю с понятными диапазонами и фиксирую смету до старта.",
  },
  {
    q: "Можно ли сделать вау‑эффект без капитального ремонта?",
    a: "Да. Чаще всего достаточно света, текстиля, декора, правильной палитры и функциональной мебели. Я делаю упор на «впечатление» и фото‑привлекательность.",
  },
  {
    q: "Сколько времени занимает подготовка?",
    a: "Типовой проект — от 5 дней до 3 недель. Срок зависит от объема закупок и доступности товаров.",
  },
  {
    q: "Вы работаете только в Москве?",
    a: "Очные проекты — в Москве и ближайшем Подмосковье. Онлайн‑проект возможен в любом городе.",
  },
];

// Blog default structure (required for deepMerge to work correctly)
export const blog = {
  enabled: true,
  posts: [
    {
      id: "kedrova-case",
      slug: "kedrova-kvartira-pod-sdashu",
      title: "Улица Кедрова, ЮЗАО: комплектация пустой квартиры под сдачу в аренду",
      excerpt: "Квартира от застройщика без мебели. Задача — полная комплектация под сдачу в аренду. Срок: 20 дней. Результат: сдана за 110 000 руб. при аналогах за 85 000 руб.",
      published: true,
      publishedAt: "2026-02-17T00:00:00.000Z",
      photos: [
        "/portfolio/kedrova/kedrova-do-1.jpg",
        "/portfolio/kedrova/kedrova-posle-1.jpg",
        "/portfolio/kedrova/kedrova-do-2.jpg",
        "/portfolio/kedrova/kedrova-posle-2.jpg",
        "/portfolio/kedrova/kedrova-do-3.jpg",
        "/portfolio/kedrova/kedrova-posle-3.jpg",
        "/portfolio/kedrova/kedrova-posle-4.jpg",
        "/portfolio/kedrova/kedrova-posle-5.jpg",
        "/portfolio/kedrova/kedrova-posle-6.jpg",
      ],
      content: "Задача: комплектация пустой квартиры с ремонтом от застройщика под сдачу в аренду.\n\nКвартира находится в ЮЗАО Москвы, улица Кедрова. Собственник приобрёл её как инвестицию и хотел сдать как можно быстрее и дороже.\n\nЧто было сделано:\n— 2D дизайн-проект каждой комнаты\n— Подбор мебели, текстиля, декора и техники со ссылками и ценами\n— Полный контроль всех процессов: приём товаров на объекте, сборка мебели, установка техники\n— Профессиональная фотосъёмка интерьера\n\nСрок реализации: 20 дней.\nБюджет комплектации: 740 000 руб.\n\nРезультат: квартира сдана за 110 000 руб./мес. Аналогичные квартиры в том же доме сдаются за 85 000 руб. Разница в арендной ставке — 25 000 руб./мес. Окупаемость стейджинга — около 2,5 лет за счёт повышенной ставки.",
      socialLinks: {},
    },
    {
      "id": "dmitrovskoe-nebo-case",
      "slug": "dmitrovskoe-nebo-kvartira-pod-arendu",
      "title": "ЖК «Дмитровское небо»: комплектация квартиры 40 м² под долгосрочную аренду",
      "excerpt": "Квартира 40,1 м² с отделкой от застройщика. Задача — подготовить её к долгосрочной аренде. Срок: 60 дней. Бюджет: 772 819 руб. без учёта техники.",
      "published": true,
      "publishedAt": "2026-12-17T00:00:00.000Z",
      "photos": [
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-02-gostinaya-kuhnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-03-obedennaya-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-04-kuhnya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-05-spalnya-tekstil.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-06-vannaya-zerkalo.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-07-vannaya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-08-gostinaya-obedennaya-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-09-divan-u-okna.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-10-tv-zona.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-11-prihozhaya.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-12-spalnya-posle.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-21-spalnya-do.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-22-gostinaya-do.jpg",
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-23-prihozhaya-do.jpg"
      ],
      "photoSections": [
        {
          "label": "До",
          "urls": [
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-21-spalnya-do.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-22-gostinaya-do.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-23-prihozhaya-do.jpg"
          ]
        },
        {
          "label": "После",
          "urls": [
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-02-gostinaya-kuhnya.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-03-obedennaya-zona.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-04-kuhnya.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-05-spalnya-tekstil.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-06-vannaya-zerkalo.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-07-vannaya.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-08-gostinaya-obedennaya-zona.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-09-divan-u-okna.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-10-tv-zona.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-11-prihozhaya.jpg",
            "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-12-spalnya-posle.jpg"
          ]
        }
      ],
      "photoMeta": {
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-00-gostinaya-divan.jpg": {
          "alt": "Гостиная после хоумстейджинга: диван с пледом и картиной, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-01-spalnya.jpg": {
          "alt": "Спальня с кроватью и прикроватными светильниками после комплектации, ЖК «Дмитровское небо»",
          "w": 1600,
          "h": 1204
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-02-gostinaya-kuhnya.jpg": {
          "alt": "Гостиная-кухня: диван, кофейный столик и обеденная зона после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-03-obedennaya-zona.jpg": {
          "alt": "Обеденная зона с круглым столом и стульями, квартира под аренду в ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-04-kuhnya.jpg": {
          "alt": "Кухня с холодильником и встроенной техникой после комплектации, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-05-spalnya-tekstil.jpg": {
          "alt": "Спальня с текстилем в оливковых тонах после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-06-vannaya-zerkalo.jpg": {
          "alt": "Ванная: раковина и зеркало с подсветкой после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-07-vannaya.jpg": {
          "alt": "Ванная со стиральной машиной и тумбой после комплектации, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-08-gostinaya-obedennaya-zona.jpg": {
          "alt": "Гостиная с обеденной зоной и торшером, квартира под долгосрочную аренду, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-09-divan-u-okna.jpg": {
          "alt": "Диван с подушками и столиком у окна после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-10-tv-zona.jpg": {
          "alt": "ТВ-зона с комодом и рабочим столом после комплектации, ЖК «Дмитровское небо»",
          "w": 1600,
          "h": 1204
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-11-prihozhaya.jpg": {
          "alt": "Прихожая с зеркальной дверью и шкафом после хоумстейджинга, ЖК «Дмитровское небо»",
          "w": 1204,
          "h": 1600
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-12-spalnya-posle.jpg": {
          "alt": "Спальня после комплектации: кровать, шторы и люстра, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-21-spalnya-do.jpg": {
          "alt": "Спальня до хоумстейджинга: пустая комната с отделкой от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-22-gostinaya-do.jpg": {
          "alt": "Гостиная до хоумстейджинга: пустая комната с отделкой от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        },
        "/portfolio/dmitrovskoe-nebo/dmitrovskoe-nebo-23-prihozhaya-do.jpg": {
          "alt": "Прихожая до хоумстейджинга, отделка от застройщика, ЖК «Дмитровское небо»",
          "w": 960,
          "h": 1280
        }
      },
      "content": "Задача: подготовить квартиру с отделкой от застройщика к долгосрочной аренде.\n\nКвартира 40,1 м² в ЖК «Дмитровское небо», Москва. До начала работ — пустые комнаты без мебели и декора.\n\nЧто было сделано:\n— гостиная с кухней: диван, обеденная зона с круглым столом, торшер, ТВ-зона с комодом и рабочим местом\n— спальня: кровать, прикроватные светильники, шторы и текстиль\n— ванная и прихожая: текстиль и декор\n— единая палитра на всю квартиру: тёплый беж, оливковый и терракотовые акценты\n\nСрок реализации: 60 дней.\nБюджет проекта: 772 819 руб. — без учёта техники: её заказчик купил заранее.",
      "socialLinks": {}
    },
  ],
};

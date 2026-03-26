export type Locale = "ru" | "en";

export const defaultLocale: Locale = "ru";

type SectionHero = {
  titleHighlight: string;
  titleRest: string;
  description: string;
  ctaMenu: string;
  ctaBook: string;
  breakfastLabel: string;
  breakfastTime: string;
  banquetsLabel: string;
  banquetsValue: string;
  formatLabel: string;
  formatValue: string;
  wifiLabel: string;
  wifiValue: string;
};

type SectionMenu = {
  label: string;
  heading: string;
  description: string;
  breakfastsNow: string;
  breakfastsTime: string;
  categories: {
    dagestan: string;
    europe: string;
    breakfasts: string;
  };
};

type SectionSpace = {
  label: string;
  heading: string;
  description: string;
  features: string[];
};

type SectionPrayer = {
  label: string;
  heading: string;
  text: string;
};

type SectionReviews = {
  label: string;
  heading: string;
  subtitle: string;
};

type SectionContacts = {
  label: string;
  heading: string;
  subtitle: string;
  phoneLabel: string;
  emailLabel: string;
  scheduleLabel: string;
  mapCta: string;
  mapRatingSuffix: string;
  banquetHelp: string;
};

type HeaderTexts = {
  brand: string;
  navMenu: string;
  navSpace: string;
  navPrayer: string;
  navContacts: string;
  themeLabel: string;
  languageLabel: string;
};

export type Translations = {
  header: HeaderTexts;
  hero: SectionHero;
  menu: SectionMenu;
  space: SectionSpace;
  prayer: SectionPrayer;
  reviews: SectionReviews;
  contacts: SectionContacts;
};

export const translations: Record<Locale, Translations> = {
  ru: {
    header: {
      brand: "Fais rest",
      navMenu: "Меню",
      navSpace: "Пространство",
      navPrayer: "Молельная",
      navContacts: "Контакты",
      themeLabel: "Тема",
      languageLabel: "Язык",
    },
    hero: {
      titleHighlight: "Fais rest — Вкус Европы",
      titleRest: "и традиции Дагестана",
      description:
        "Ресторан, где мягкий свет, тёплое дерево и коллекция этнических деталей создают атмосферу тихой роскоши. Для неспешных ужинов, завтраков и камерных банкетов до 60 гостей.",
      ctaMenu: "Смотреть меню",
      ctaBook: "Забронировать стол",
      breakfastLabel: "Завтраки",
      breakfastTime: "10:00–12:00 ежедневно",
      banquetsLabel: "Банкеты",
      banquetsValue: "До 60 гостей",
      formatLabel: "Формат",
      formatValue: "Кабинки и общий зал",
      wifiLabel: "Wi‑Fi",
      wifiValue: "Идеально для встреч",
    },
    menu: {
      label: "Меню",
      heading: "Кухня Европы и Дагестана",
      description:
        "Собрали любимые блюда гостей — от традиционного хинкала до сочного стейка и лёгких завтраков.",
      breakfastsNow: "(сейчас)",
      breakfastsTime: "10:00–12:00 ежедневно",
      categories: {
        dagestan: "Дагестанская кухня",
        europe: "Европейская кухня",
        breakfasts: "Завтраки",
      },
    },
    space: {
      label: "Пространство",
      heading: "Комфорт для каждого гостя",
      description:
        "Интимные кабинки, отдельная молельная комната и быстрый Wi‑Fi — Fais rest подходит и для семейных ужинов, и для деловых встреч.",
      features: [
        "Молельная комната",
        "Уютные кабинки",
        "Бесплатный Wi‑Fi",
        "Банкеты до 60 гостей",
      ],
    },
    prayer: {
      label: "Молельная комната",
      heading: "Место для спокойствия и тишины",
      text: "У нас предусмотрена уютная и чистая молельная комната для вашего удобства.",
    },
    reviews: {
      label: "Отзывы",
      heading: "Что говорят гости",
      subtitle: "Реальные впечатления посетителей Fais rest",
    },
    contacts: {
      label: "Контакты",
      heading: "Приезжайте в Fais rest",
      subtitle: "Для брони и банкетов позвоните или напишите в мессенджер",
      phoneLabel: "Телефон",
      emailLabel: "Почта",
      scheduleLabel: "График",
      mapCta: "Построить маршрут до Fais rest",
      mapRatingSuffix: "2GIS рейтинг",
      banquetHelp:
        "Для оформления банкета или закрытия зала под мероприятие напишите нам в WhatsApp или Telegram — подберём меню и формат посадки под ваш запрос.",
    },
  },
  en: {
    header: {
      brand: "Fais rest",
      navMenu: "Menu",
      navSpace: "Space",
      navPrayer: "Prayer room",
      navContacts: "Contacts",
      themeLabel: "Theme",
      languageLabel: "Language",
    },
    hero: {
      titleHighlight: "Fais rest — Taste of Europe",
      titleRest: "and traditions of Dagestan",
      description:
        "Soft light, warm wood and curated ethnic details create a sense of quiet luxury. For slow dinners, breakfast meetings and intimate banquets up to 60 guests.",
      ctaMenu: "View menu",
      ctaBook: "Book a table",
      breakfastLabel: "Breakfasts",
      breakfastTime: "10:00–12:00 daily",
      banquetsLabel: "Banquets",
      banquetsValue: "Up to 60 guests",
      formatLabel: "Format",
      formatValue: "Private booths & main hall",
      wifiLabel: "Wi‑Fi",
      wifiValue: "Perfect for meetings",
    },
    menu: {
      label: "Menu",
      heading: "European & Dagestani cuisine",
      description:
        "Guest favourites in one place — from traditional khinkal to a juicy steak and light breakfasts.",
      breakfastsNow: "(now)",
      breakfastsTime: "10:00–12:00 daily",
      categories: {
        dagestan: "Dagestan cuisine",
        europe: "European cuisine",
        breakfasts: "Breakfasts",
      },
    },
    space: {
      label: "Space",
      heading: "Comfort for every guest",
      description:
        "Private cabins, a dedicated prayer room and fast Wi‑Fi — Fais rest works equally well for family dinners and business meetings.",
      features: [
        "Prayer room",
        "Cozy private cabins",
        "Free Wi‑Fi",
        "Banquets up to 60 guests",
      ],
    },
    prayer: {
      label: "Prayer room",
      heading: "A quiet place to pause",
      text: "We offer a calm, clean and thoughtfully prepared prayer room for your comfort.",
    },
    reviews: {
      label: "Reviews",
      heading: "What guests say",
      subtitle: "Real impressions from Fais rest visitors",
    },
    contacts: {
      label: "Contacts",
      heading: "Visit Fais rest",
      subtitle:
        "For reservations and banquets call us or send a message in messenger",
      phoneLabel: "Phone",
      emailLabel: "Email",
      scheduleLabel: "Schedule",
      mapCta: "Get directions to Fais rest",
      mapRatingSuffix: "2GIS rating",
      banquetHelp:
        "For banquets or full-venue events, message us on WhatsApp or Telegram — we’ll help with menu selection and seating layout.",
    },
  },
};


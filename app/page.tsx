'use client';

import { useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { menuCategories, type MenuCategoryId } from "@/src/data/menu";
import { siteContacts } from "@/src/config/site-data";
import {
  defaultLocale,
  translations,
  type Locale,
} from "@/src/config/i18n";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

function getInitials(name: string) {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return letters || "G";
}

const reviewCards = [
  {
    name: "Магомед",
    text: "Лучшее место, чтобы показать гостям истинный вкус Дагестана. Спокойная атмосфера и очень внимательный персонал.",
    tag: "Семейный ужин",
  },
  {
    name: "Алина",
    text: "Интерьер в стиле тихой роскоши, идеальные завтраки и кофе. Часто работаю здесь за ноутбуком — комфортно и тихо.",
    tag: "Завтраки и работа",
  },
  {
    name: "Заур",
    text: "Отмечали здесь день рождения на 40 человек. Кухня на уровне, удобные кабинки и отдельная молельная комната.",
    tag: "Банкет",
  },
];

export default function Home() {
  const { theme, setTheme } = useTheme();
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("dagestan");
  const [activeReview, setActiveReview] = useState(0);
  const [locale, setLocale] = useState<Locale>(defaultLocale);

  const t = translations[locale];

  const currentCategory = menuCategories.find((c) => c.id === activeCategory)!;

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviewCards.length);
  };

  const prevReview = () => {
    setActiveReview((prev) =>
      prev === 0 ? reviewCards.length - 1 : prev - 1,
    );
  };

  const isDark = theme === "dark" || theme === undefined;
  const yandexAddressUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(siteContacts.address)}`;

  const scrollToSection = (id: string) => {
    if (typeof window === "undefined") return;
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 96;
    window.scrollTo({
      top: offset,
      behavior: "smooth",
    });
  };

  const handleBreakfastClick = () => {
    setActiveCategory("breakfasts");
    scrollToSection("menu");
  };

  const handleBanquetClick = () => {
    if (typeof window === "undefined") return;
    const textRu = "Здравствуйте! Хочу уточнить условия проведения банкета в Fais rest";
    const textEn = "Hello! I would like to ask about banquet options at Fais rest";
    const encoded = encodeURIComponent(locale === "ru" ? textRu : textEn);
    const baseUrl = siteContacts.social.whatsappUrl;
    const url = `${baseUrl}${baseUrl.includes("?") ? "&" : "?"}text=${encoded}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handlePrayerClick = () => {
    scrollToSection("contacts");
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none floating-gradient absolute inset-0 opacity-70" />

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="section-padding">
          <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/5 bg-zinc-900/70 px-4 py-2.5 text-xs text-zinc-200 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:mt-5">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-950/80 ring-1 ring-amber-300/30">
                <span className="gold-gradient-text font-heading text-base">
                  F
                </span>
              </div>
              <div className="hidden flex-col sm:flex">
                <span className="font-heading text-sm text-zinc-50">
                  {t.header.brand}
                </span>
                <span className="text-[11px] text-zinc-400">
                  Modern ethnic · Quiet luxury
                </span>
              </div>
            </div>

            <nav className="hidden items-center gap-4 text-[11px] text-zinc-300 sm:flex">
              <a href="#menu" className="hover:text-amber-200">
                {t.header.navMenu}
              </a>
              <a href="#space" className="hover:text-amber-200">
                {t.header.navSpace}
              </a>
              <a href="#prayer" className="hover:text-amber-200">
                {t.header.navPrayer}
              </a>
              <a href="#contacts" className="hover:text-amber-200">
                {t.header.navContacts}
              </a>
            </nav>

            <div className="flex items-center gap-3">
              {/* Language switcher */}
              <div className="flex items-center gap-1 rounded-full bg-zinc-950/70 px-2 py-1 text-[11px]">
                <button
                  type="button"
                  onClick={() => setLocale("ru")}
                  className={`px-1.5 py-0.5 ${
                    locale === "ru"
                      ? "rounded-full bg-amber-400 text-black shadow-sm"
                      : "text-zinc-300 hover:text-amber-200"
                  }`}
                >
                  RU
                </button>
                <span className="text-zinc-600">|</span>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-1.5 py-0.5 ${
                    locale === "en"
                      ? "rounded-full bg-amber-400 text-black shadow-sm"
                      : "text-zinc-300 hover:text-amber-200"
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Theme toggle */}
              <motion.button
                type="button"
                onClick={() => setTheme(isDark ? "light" : "dark")}
                whileTap={{ scale: 0.94, rotate: -10 }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-950/80 text-[15px] text-amber-200 shadow-[0_10px_30px_rgba(0,0,0,0.7)] backdrop-blur hover:border-amber-300/70"
                aria-label={t.header.themeLabel}
              >
                <motion.div
                  key={isDark ? "moon" : "sun"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {isDark ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                </motion.div>
              </motion.button>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 space-y-24 pb-24 pt-28 sm:pt-32 lg:pb-32">
        {/* Hero */}
        <section className="section-padding">
          <motion.div
            className="glass-card grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-12 lg:p-10"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          >
            <div className="space-y-6 sm:space-y-8">
              <p className="inline-flex items-center gap-2 rounded-full bg-zinc-900/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                {t.header.brand}
                <span className="h-1 w-1 rounded-full bg-amber-400" />
                Modern Ethnic · Quiet Luxury
              </p>

              <div className="space-y-4 sm:space-y-5">
                <h1 className="font-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
                  <span className="gold-gradient-text">
                    {t.hero.titleHighlight}
                  </span>
                  <br />
                  <span className="text-zinc-100">{t.hero.titleRest}</span>
          </h1>
                <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {t.hero.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <motion.a
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_18px_45px_rgba(0,0,0,0.65)] hover:bg-amber-300"
                  whileHover={{ scale: 1.03 }}
                  animate={{
                    boxShadow: [
                      "0 18px 45px rgba(0,0,0,0.65), 0 0 0 rgba(228,178,102,0.0)",
                      "0 18px 55px rgba(0,0,0,0.7), 0 0 22px rgba(228,178,102,0.4)",
                      "0 18px 45px rgba(0,0,0,0.65), 0 0 0 rgba(228,178,102,0.0)",
                    ],
                  }}
                  transition={{
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                >
                  {t.hero.ctaMenu}
                </motion.a>
                <a
                  href={`tel:${siteContacts.phone.replace(/[^+\d]/g, "")}`}
                  className="inline-flex items-center justify-center rounded-full border border-zinc-700/80 px-6 py-3 text-sm font-medium text-zinc-100 transition hover:border-amber-300/70 hover:text-amber-100"
                >
                  {t.hero.ctaBook}
                  <span className="ml-2 text-xs text-zinc-400">
                    {siteContacts.phone}
                  </span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs text-zinc-400 sm:grid-cols-4 sm:text-[13px]">
                <motion.button
                  type="button"
                  onClick={handleBreakfastClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex cursor-pointer flex-col items-start rounded-xl border border-transparent bg-zinc-900/40 px-3 py-2 text-left transition-all duration-300 hover:border-amber-300/50 hover:bg-zinc-900/70"
                  aria-label={
                    locale === "ru"
                      ? "Перейти к разделу завтраков в меню"
                      : "Scroll to breakfasts in the menu"
                  }
                >
                  <p className="font-medium text-zinc-100">
                    {t.hero.breakfastLabel}
                  </p>
                  <p>{t.hero.breakfastTime}</p>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleBanquetClick}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="flex cursor-pointer flex-col items-start rounded-xl border border-amber-300/40 bg-amber-500/10 px-3 py-2 text-left shadow-[0_0_0_1px_rgba(228,178,102,0.25)] transition-all duration-300 hover:shadow-[0_0_18px_rgba(228,178,102,0.45)]"
                  aria-label={
                    locale === "ru"
                      ? "Написать в WhatsApp по поводу банкета"
                      : "Open WhatsApp to ask about banquets"
                  }
                >
                  <p className="font-medium text-zinc-100">
                    {t.hero.banquetsLabel}
                  </p>
                  <p>{t.hero.banquetsValue}</p>
                </motion.button>
                <div>
                  <p className="font-medium text-zinc-100">
                    {t.hero.formatLabel}
                  </p>
                  <p>{t.hero.formatValue}</p>
                </div>
                <div>
                  <p className="font-medium text-zinc-100">
                    {t.hero.wifiLabel}
                  </p>
                  <p>{t.hero.wifiValue}</p>
                </div>
              </div>
            </div>

            <motion.div
              className="relative h-56 rounded-3xl border border-zinc-700/60 bg-zinc-900/80 p-4 sm:h-64 lg:h-full"
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
            >
              <div className="absolute inset-0 overflow-hidden rounded-3xl">
                <Image
                  src="https://images.unsplash.com/photo-1771308356423-6f27b4030ed0?auto=format&fit=crop&w=1600&q=80"
                  alt="Интерьер уютного современного ресторана"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover saturate-75 md:saturate-50"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/65 to-black/85 backdrop-blur-sm" />
              </div>

              <div className="relative flex h-full flex-col justify-between rounded-2xl bg-black/40 p-4 sm:p-5">
                <div className="space-y-3">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">
                    Атмосфера зала
                  </p>
                  <p className="text-sm text-zinc-300">
                    Темные графитовые стены, мягкий текстиль и коллекция
                    этнических фигурок — вдохновение для концепции Fais rest.
                  </p>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-zinc-900/70 p-3">
                  <div className="space-y-1">
                    <p className="text-xs text-zinc-400">2GIS рейтинг</p>
                    <p className="flex items-baseline gap-1 text-lg font-semibold text-amber-300">
                      {siteContacts.map.ratingLabel}
                      <span className="text-xs text-zinc-500">/ 5.0</span>
                    </p>
                  </div>
                  <div className="text-right text-xs text-zinc-400">
                    <p>Тихая роскошь</p>
                    <p>Modern ethnic интерьер</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Menu */}
        <section id="menu" className="section-padding">
          <motion.div
            className="mx-auto max-w-6xl space-y-6 sm:space-y-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="space-y-2">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.menu.label}
                </p>
                <h2 className="font-heading text-2xl text-zinc-50 sm:text-3xl">
                  {t.menu.heading}
                </h2>
                <p className="max-w-xl text-sm text-zinc-300 sm:text-[15px]">
                  {t.menu.description}
                </p>
              </div>
              <div className="text-xs text-zinc-400 sm:text-[13px]">
                <p className="font-medium text-zinc-200">
                  {t.hero.breakfastLabel}{" "}
                  {currentCategory.id === "breakfasts" && t.menu.breakfastsNow}
                </p>
                <p>{t.menu.breakfastsTime}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 rounded-full bg-zinc-900/70 p-1 text-xs sm:text-[13px]">
              {menuCategories.map((category) => {
                const isActive = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative flex-1 rounded-full px-4 py-2 transition ${
                      isActive
                        ? "bg-amber-400 text-black shadow-[0_14px_35px_rgba(0,0,0,0.65)]"
                        : "text-zinc-300 hover:bg-zinc-800/80"
                    }`}
                  >
                    {t.menu.categories[category.id]}
                    {category.time && (
                      <span className="ml-2 text-[11px] text-zinc-700">
                        {category.time}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {currentCategory.items.map((item) => (
                  <motion.article
                    key={item.id}
                    whileHover={{ scale: 1.05, y: -3 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-950/40 shadow-[0_18px_45px_rgba(40,24,10,0.85)] transition-[box-shadow,border-color] hover:border-amber-300/40 hover:shadow-[0_18px_45px_rgba(40,24,10,0.78),0_0_26px_rgba(228,178,102,0.16)]"
                  >
                    <div className="relative aspect-[16/11] w-full">
                      <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt={item.imageAlt ?? item.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="h-full w-full origin-center transform object-cover opacity-90 transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:opacity-100"
                          priority={currentCategory.id === "europe"}
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      {item.badge ? (
                        <div className="absolute left-3 top-3 rounded-full bg-black/55 px-2 py-1 text-[11px] font-medium text-amber-200 ring-1 ring-amber-300/25 backdrop-blur">
                          {item.badge}
                        </div>
                      ) : null}
                    </div>

                    <div className="space-y-2 p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading text-[15px] text-zinc-50">
                          {item.name}
                        </h3>
                      </div>
                      {item.description && (
                        <p className="text-xs leading-relaxed text-zinc-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center justify-between px-4 pb-4 text-xs">
                      <span className="font-medium text-amber-200">
                        {item.price}
                      </span>
                      <span className="text-[11px] text-zinc-500">
                        Подача ~15 минут
                      </span>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Space */}
        <section id="space" className="section-padding">
          <motion.div
            className="mx-auto max-w-6xl space-y-6 sm:space-y-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.space.label}
                </p>
                <h2 className="font-heading text-2xl text-zinc-50 sm:text-3xl">
                  {t.space.heading}
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-300 sm:text-[15px]">
                {t.space.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.space.features.map((feature) => {
                const isEvent =
                  feature.toLowerCase().includes("банкет") ||
                  feature.toLowerCase().includes("banquet");
                return (
                  <div
                    key={feature}
                    className={`relative rounded-2xl border bg-zinc-950/40 p-4 text-sm text-zinc-200 shadow-[0_18px_45px_rgba(0,0,0,0.8)] ${
                      isEvent
                        ? "border-amber-300/45 bg-gradient-to-br from-amber-500/10 via-zinc-950/40 to-zinc-950/40 ring-1 ring-amber-300/15"
                        : "border-zinc-800/80"
                    }`}
                  >
                    {isEvent ? (
                      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-2 py-1 text-[11px] font-medium text-amber-200 ring-1 ring-amber-300/15">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M7 3V6M17 3V6M4.5 9.5H19.5M6.5 6H17.5C18.6046 6 19.5 6.89543 19.5 8V18C19.5 19.1046 18.6046 20 17.5 20H6.5C5.39543 20 4.5 19.1046 4.5 18V8C4.5 6.89543 5.39543 6 6.5 6Z"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                          />
                          <path
                            d="M9 13.2L11 15.2L15.5 10.7"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        Event
                      </div>
                    ) : null}
                    <p className={isEvent ? "font-medium text-zinc-50" : ""}>
                      {feature}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* Prayer room */}
        <section id="prayer" className="section-padding">
          <motion.div
            className="mx-auto max-w-4xl space-y-6 sm:space-y-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-zinc-950/80 text-amber-200 ring-1 ring-amber-300/25">
                  <Moon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                    {t.prayer.label}
                  </p>
                  <h2 className="font-heading text-xl text-zinc-50 sm:text-2xl">
                    {t.prayer.heading}
                  </h2>
                </div>
              </div>
            </div>

            <motion.button
              type="button"
              onClick={handlePrayerClick}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="glass-card w-full cursor-pointer border border-zinc-800/80 bg-zinc-950/70 p-5 text-left sm:p-7"
              aria-label={
                locale === "ru"
                  ? "Перейти к контактам и карте для молельной комнаты"
                  : "Scroll to contacts and map for the prayer room"
              }
            >
              <p className="text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
                {t.prayer.text}
              </p>
            </motion.button>
          </motion.div>
        </section>

        {/* Reviews */}
        <section className="section-padding">
          <motion.div
            className="mx-auto max-w-5xl space-y-6 sm:space-y-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.reviews.label}
                </p>
                <h2 className="font-heading text-2xl text-zinc-50 sm:text-3xl">
                  {t.reviews.heading}
                </h2>
              </div>
              <p className="text-xs text-zinc-400 sm:text-[13px]">
                {t.reviews.subtitle}
              </p>
            </div>

            <div className="glass-card relative overflow-hidden p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeReview}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.45 }}
                  className="space-y-4 sm:space-y-5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-zinc-700/70 to-zinc-950 ring-1 ring-amber-300/20 text-sm font-semibold text-amber-200 shadow-[0_10px_25px_rgba(0,0,0,0.55)]">
                      {getInitials(reviewCards[activeReview].name)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-zinc-50">
                        {reviewCards[activeReview].name}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400">
                        {reviewCards[activeReview].tag}
          </p>
        </div>
                    <div className="ml-auto flex items-center gap-2 text-amber-300">
                      <span className="text-sm">★ 4.8</span>
                      <span className="text-[11px] text-zinc-400">
                        {t.hero.banquetsLabel}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-zinc-100 sm:text-[15px]">
                    <span
                      aria-hidden="true"
                      className="mr-2 align-top font-heading text-5xl leading-none text-amber-300/90"
                    >
                      "
                    </span>
                    {reviewCards[activeReview].text}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <div className="text-[11px] text-zinc-500">
                      {locale === "ru"
                        ? "Визит подтверждён · Из 2GIS"
                        : "Visit verified · From 2GIS"}
                    </div>
                    <div className="text-[11px] text-zinc-500">
                      {locale === "ru" ? "Публикация: недавно" : "Published: recently"}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-6 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {reviewCards.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setActiveReview(index)}
                      className={`h-1.5 rounded-full transition ${
                        index === activeReview
                          ? "w-6 bg-amber-400"
                          : "w-2 bg-zinc-600"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={prevReview}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700/80 text-xs text-zinc-200 transition hover:border-amber-300/70 hover:text-amber-100"
                    aria-label={locale === "ru" ? "Предыдущий отзыв" : "Previous review"}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={nextReview}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-700/80 text-xs text-zinc-200 transition hover:border-amber-300/70 hover:text-amber-100"
                    aria-label={locale === "ru" ? "Следующий отзыв" : "Next review"}
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Contacts */}
        <section id="contacts" className="section-padding">
          <motion.div
            className="mx-auto max-w-6xl space-y-6 sm:space-y-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {t.contacts.label}
                </p>
                <h2 className="font-heading text-2xl text-zinc-50 sm:text-3xl">
                  {t.contacts.heading}
                </h2>
              </div>
              <p className="text-xs text-zinc-400 sm:text-[13px]">
                {t.contacts.subtitle}
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
              <div className="glass-card space-y-4 p-5 sm:p-7">
                <div className="space-y-1">
                  <a
                    href={yandexAddressUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-zinc-200 underline-offset-2 hover:underline"
                  >
                    {siteContacts.address}
                  </a>
                  <p className="text-xs text-zinc-400">
                    {siteContacts.name} · {siteContacts.tagline}
                  </p>
                </div>

                <div className="grid gap-4 text-sm text-zinc-300 sm:grid-cols-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {t.contacts.phoneLabel}
                    </p>
                    <a
                      href={`tel:${siteContacts.phone.replace(/[^+\d]/g, "")}`}
                      className="mt-1 inline-flex text-amber-200 hover:text-amber-100"
                    >
                      {siteContacts.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {t.contacts.emailLabel}
                    </p>
                    <a
                      href={`mailto:${siteContacts.email}`}
                      className="mt-1 inline-flex text-zinc-300 hover:text-zinc-100"
                    >
                      {siteContacts.email}
          </a>
        </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      {t.contacts.scheduleLabel}
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-zinc-300">
                      {siteContacts.workingHours.map((slot) => (
                        <li key={slot.label}>
                          <span className="text-zinc-400">{slot.label}:</span>{" "}
                          {slot.value}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-3 text-sm shadow-[0_18px_45px_rgba(40,24,10,0.78)]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                    <iframe
                      src="https://yandex.ru/map-widget/v1/?um=constructor%3A&z=17&text=%D0%9C%D0%B0%D1%85%D0%B0%D1%87%D0%BA%D0%B0%D0%BB%D0%B0%2C%20%D1%83%D0%BB.%20%D0%90%D0%B1%D1%83%D0%B1%D0%B0%D0%BA%D0%B0%D1%80%D0%BE%D0%B2%D0%B0%2C%2012%D0%91"
                      className="h-full w-full border-0 grayscale-[0.6] contrast-110 brightness-90"
                      title={
                        locale === "ru"
                          ? "Карта проезда к Fais rest на Яндекс Картах"
                          : "Directions to Fais rest on Yandex Maps"
                      }
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-zinc-100">
                        {siteContacts.map.label}
                      </p>
                      <p className="text-xs text-zinc-400">{t.contacts.mapCta}</p>
                    </div>
                    <div className="text-right text-xs text-amber-300">
                      <p className="text-sm font-semibold">
                        {siteContacts.map.ratingLabel}
                      </p>
                      <p className="text-[11px] text-zinc-400">
                        {t.contacts.mapRatingSuffix}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/40 p-4 text-xs text-zinc-400 sm:text-[13px]">
                  <p>{t.contacts.banquetHelp}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Floating 2GIS widget */}
      <div className="fixed bottom-5 left-4 z-40 flex flex-col gap-3">
        <a
          href={siteContacts.map.url}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 rounded-2xl bg-zinc-950/95 px-3 py-2 text-xs text-zinc-100 shadow-[0_18px_45px_rgba(0,0,0,0.85)] ring-1 ring-zinc-700/70 backdrop-blur-md hover:ring-amber-300/70"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-500 text-[11px] font-bold text-black">
            2G
          </div>
          <div className="flex flex-col">
            <span className="font-medium">2GIS · Fais rest</span>
            <span className="text-[11px] text-amber-200">
              ★ {siteContacts.map.ratingLabel} · Открыть карту
            </span>
          </div>
        </a>
      </div>

      {/* Floating messengers */}
      <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-2">
        <motion.a
          href={siteContacts.social.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-black shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_22px_rgba(228,178,102,0.16)]"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 3.5,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
          }}
          whileHover={{
            scale: 1.04,
            boxShadow:
              "0 18px 45px rgba(0,0,0,0.85), 0 0 20px rgba(228,178,102,0.4)",
          }}
        >
          <span className="h-2 w-2 rounded-full bg-emerald-900" />
          WhatsApp
        </motion.a>
        <motion.a
          href={siteContacts.social.telegramUrl}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-black shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_22px_rgba(228,178,102,0.16)]"
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 3.8,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror",
          }}
          whileHover={{
            scale: 1.04,
            boxShadow:
              "0 18px 45px rgba(0,0,0,0.85), 0 0 20px rgba(228,178,102,0.4)",
          }}
        >
          <span className="h-2 w-2 rounded-full bg-sky-900" />
          Telegram
        </motion.a>
      </div>
    </div>
  );
}

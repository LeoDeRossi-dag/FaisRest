export type MenuCategoryId = "dagestan" | "europe" | "breakfasts";

export type MenuItem = {
  id: string;
  name: string;
  description?: string;
  price?: string;
  badge?: string;
  imageUrl?: string;
  imageAlt?: string;
};

export type MenuCategory = {
  id: MenuCategoryId;
  title: string;
  subtitle?: string;
  time?: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "dagestan",
    title: "Дагестанская кухня",
    subtitle: "Аутентичные блюда, приготовленные по семейным рецептам",
    items: [
      {
        id: "dag-chudu",
        name: "Чуду с зеленью и сыром",
        description: "Тонкие лепёшки с ароматной зеленью и мягким сыром",
        price: "430 ₽",
        badge: "Хит",
        imageUrl:
          "https://images.unsplash.com/photo-1563736113450-27da24f324a9?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Чуду с зеленью и сыром",
      },
      {
        id: "dag-kurze",
        name: "Курзе с говядиной",
        description:
          "Сочные дагестанские пельмени, подаются с топлёным маслом и соусом",
        price: "520 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1639119419756-d909653abbdd?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Курзе с говядиной",
      },
      {
        id: "dag-hinkal",
        name: "Хинкал ассорти",
        description:
          "Пышные кусочки теста с двумя видами мяса и фирменным соусом",
        price: "690 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1604908176997-1251884b08a7?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Хинкал ассорти",
      },
    ],
  },
  {
    id: "europe",
    title: "Европейская кухня",
    subtitle: "Классические блюда с авторской подачей",
    items: [
      {
        id: "eu-caesar",
        name: "Салат «Цезарь» с курицей",
        description:
          "Хрустящий салат ромэн, фирменный соус, пармезан и тёплая куриная грудка",
        price: "540 ₽",
        badge: "Популярно",
        imageUrl:
          "https://images.unsplash.com/photo-1751638582376-3071e1fddb4e?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Салат «Цезарь»",
      },
      {
        id: "eu-steak",
        name: "Стейк из мраморной говядины",
        description:
          "Сочная говядина средней прожарки с соусом демиглас и овощами гриль",
        price: "1490 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1742189570355-b563c2ae73d5?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Стейк из мраморной говядины",
      },
    ],
  },
  {
    id: "breakfasts",
    title: "Завтраки",
    subtitle: "Идеальный старт дня в «Fais rest»",
    time: "10:00–12:00",
    items: [
      {
        id: "bf-shakshuka",
        name: "Шакшука по-кавказски",
        description:
          "Яйца, томаты и специи в чугунной сковороде, подаются с лепёшкой",
        price: "470 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1498602753442-dfa7a49fc9c4?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Шакшука",
      },
      {
        id: "bf-porridge",
        name: "Каша на выбор",
        description:
          "Овсяная или рисовая каша на молоке с орехами, мёдом и сухофруктами",
        price: "320 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Каша на молоке",
      },
      {
        id: "bf-coffee",
        name: "Фирменный кофе Fais",
        description: "Ароматная кофейная смесь с нотами орехов и шоколада",
        price: "260 ₽",
        imageUrl:
          "https://images.unsplash.com/photo-1518057111178-44a106bad636?auto=format&fit=crop&w=1600&q=80",
        imageAlt: "Фирменный кофе",
      },
    ],
  },
];


import bottle from '../../public/assets/images/bottle.svg'

export const farmerPoints = [
  {
    title: 'Только натуральная продукция',
    text: 'Поставки напрямую от проверенных хозяйств — никаких посредников и добавок.',
  },
  {
    title: 'Высокие стандарты качества',
    text: 'На каждом этапе производства мы строго следим за свежестью и составом продукта.',
  },
];

export const futurePoints = [
  {
    title: 'Современное сельское хозяйство',
    text: 'Используем щадящие технологии выращивания, которые сохраняют землю и урожай.',
  },
  {
    title: 'Технологичный подход в производстве',
    text: 'Бережная переработка сохраняет максимум пользы в каждом продукте.',
  },
  {
    title: 'Популяризация натуральных продуктов',
    text: 'Рассказываем, как простые натуральные продукты делают питание здоровым.',
  },
];

export const stats = [
  { num: '100%', label: 'Органически' },
  { num: '15', label: 'Продуктов на рынке' },
  { num: '150+', label: 'Торговых точек' },
  { num: '5+', label: 'Лет на рынке' },
];

const IMGS = [
  bottle,
  '/assets/prod-banana.png',
  '/assets/prod-nuts.png',
  bottle,
];
const NAMES = [
  'Масло тыквенное, 250мл',
  'Масло кунжутное, 250мл',
  'Масло грецкого ореха, 250 мл',
  'Масло Конопляное, 250мл',
];
const BADGES = ['Масла', 'Мука', 'Каши', 'Масла'];

export const makeProduct = (i) => ({
  id: i,
  name: NAMES[i % 4],
  badge: BADGES[i % 4],
  img: IMGS[i % 4],
});

export const products = [0, 1, 2, 3, 0, 1, 2, 3].map(makeProduct);
export const offers = [0, 0, 0, 0].map(() => ({
  id: 0,
  name: 'Масло тыквенное, 250мл',
  badge: 'Масла',
  img: bottle,
}));
export const catalog = [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3].map(makeProduct);

export const news = [
  {
    img: '/assets/news-lettuce.png',
    title: 'Витаминная заправка для летнего салата',
    text: 'Натуральные масла и свежие ингредиенты для лёгкого летнего блюда.',
  },
  {
    img: '/assets/news-tomato.png',
    title: 'Каких витаминов не хватает осенью?',
    text: 'Разбираемся, как поддержать иммунитет в холодный осенний сезон.',
  },
];

export const aboutFeatures = [
  {
    icon: 'fa-solid fa-truck-fast',
    title: 'Доступность',
    text: 'Доставляем продукцию во все типы магазинов и точек продаж.',
  },
  {
    icon: 'fa-solid fa-leaf',
    title: '100% Свежесть',
    text: 'Прямые поставки от производителя гарантируют свежесть.',
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Поддержка',
    text: 'Менеджеры готовы ответить на все ваши вопросы.',
  },
];

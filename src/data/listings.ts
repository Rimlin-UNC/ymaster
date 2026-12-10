export type ListingCategory =
  | 'sip-panels'
  | 'lumber'
  | 'hardware'
  | 'services'
  | 'land'
  | 'equipment'
  | 'ready-homes';

export type ListingStatus = 'new' | 'hot' | 'featured' | 'sold';

export interface Listing {
  id: number;
  title: string;
  city: string;
  price: number;
  unit?: string;
  category: ListingCategory;
  status?: ListingStatus;
  postedAt: string;
  views: number;
  inquiries: number;
  description: string;
  seller: {
    name: string;
    avatar: string;
    rating: number;
    verified: boolean;
  };
  specs: string[];
  tags: string[];
  images: string[];
  badge?: string;
}

export const listingCategories: { id: ListingCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'sip-panels', label: 'СИП-панели' },
  { id: 'ready-homes', label: 'Домокомплекты' },
  { id: 'services', label: 'Услуги подрядчиков' },
  { id: 'equipment', label: 'Оборудование' },
  { id: 'lumber', label: 'Пиломатериалы' },
  { id: 'hardware', label: 'Крепёж и фурнитура' },
  { id: 'land', label: 'Земельные участки' },
];

const img = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=900&q=80`;

export const listings: Listing[] = [
  {
    id: 1001,
    title: 'СИП-панели 150 мм (ОСП-12) партия 120 шт.',
    city: 'Москва',
    price: 1650,
    unit: '₽/м²',
    category: 'sip-panels',
    status: 'featured',
    postedAt: '2 часа назад',
    views: 482,
    inquiries: 19,
    description:
      'Собственное производство Ямастер. Панели 2500×1250×150 мм с ОСП-12. ГОСТ, сертификаты. Отгрузка в течение 48 часов.',
    seller: { name: 'ООО «Ямастер»', avatar: 'ЯМ', rating: 4.9, verified: true },
    specs: ['Толщина 150 мм', 'ОСП-3 12 мм', 'Сертификат Е1', 'Гарантия 25 лет'],
    tags: ['новые', 'со склада', 'скидка -5%'],
    images: [img('1600596542815-ffad4c1539a9'), img('1504307651254-35680f356dfd')],
    badge: 'Топ-предложение',
  },
  {
    id: 1002,
    title: 'Домокомплект «Скандинавия» 118 м²',
    city: 'Санкт-Петербург',
    price: 2980000,
    category: 'ready-homes',
    status: 'hot',
    postedAt: 'Сегодня, 10:15',
    views: 356,
    inquiries: 12,
    description:
      'Полный домокомплект в стиле барнхаус: стены, перекрытия, кровля, проект. Сборка за 18 дней. В подарок вентиляция.',
    seller: { name: 'Студия BarnLine', avatar: 'SB', rating: 4.8, verified: true },
    specs: ['Площадь 118 м²', 'Окна Rehau', 'Кровля Ruukki', 'Срок 18 дней'],
    tags: ['готовый проект', 'панорамные окна'],
    images: [img('1600607687939-ce8a6c25118c'), img('1600585154340-be6161a56a0c')],
  },
  {
    id: 1003,
    title: 'Монтаж СИП-домов под ключ (бригада 5 чел.)',
    city: 'Казань',
    price: 4200,
    unit: '₽/м²',
    category: 'services',
    postedAt: 'Вчера, 19:40',
    views: 198,
    inquiries: 9,
    description:
      'Опыт 8 лет, гарантия 5 лет. Работаем по всей Волге. Инструмент и проживание свои. Рассрочка без %.',
    seller: { name: 'Бригада «Вектор»', avatar: 'BV', rating: 4.7, verified: true },
    specs: ['Расчёт узлов', 'Тепловизорная проверка', 'Контроль ОТК', 'Поэтапная оплата'],
    tags: ['бригада', 'гарантия', 'рассрочка'],
    images: [img('1503387762-592deb58ef4e'), img('1565008447742-97f6f38c985c')],
  },
  {
    id: 1004,
    title: 'Комплект крепежа SFS для СИП (15 кг)',
    city: 'Екатеринбург',
    price: 18900,
    category: 'hardware',
    postedAt: '3 часа назад',
    views: 142,
    inquiries: 6,
    description:
      'Саморезы, анкеры, пена Profflex. Доставка СДЭК по РФ. При заказе от 3 наборов — скидка 7%.',
    seller: { name: 'СТК «ПрофСтрой»', avatar: 'ПС', rating: 4.6, verified: true },
    specs: ['Саморезы 6×220 — 800 шт.', 'Пена зимняя — 12 баллонов', 'Пластины Т-образные — 120 шт.'],
    tags: ['в наличии', 'распродажа'],
    images: [img('1581094794329-c8112a89af12'), img('1600585154526-990dced4db0d')],
  },
  {
    id: 1005,
    title: 'Участок 9 соток с коммуникациями (ИЖС)',
    city: 'Сергиев Посад',
    price: 1850000,
    category: 'land',
    postedAt: '5 часов назад',
    views: 215,
    inquiries: 14,
    description:
      'Газ по границе, электричество 15 кВт, асфальт до участка. Рельеф ровный, сосновый лес, соседи построены.',
    seller: { name: 'Андрей Лесной', avatar: 'АЛ', rating: 4.5, verified: false },
    specs: ['9 соток', 'Газ', 'Электричество 15 кВт', 'Интернет оптика'],
    tags: ['ИЖС', 'лесной массив'],
    images: [img('1500382017468-9049fed747ef'), img('1504307651254-35680f356dfd')],
  },
  {
    id: 1006,
    title: 'Панели 100 мм (ОСП-9) — остатки с проекта',
    city: 'Нижний Новгород',
    price: 980,
    unit: '₽/м²',
    category: 'sip-panels',
    status: 'new',
    postedAt: 'Сегодня, 08:05',
    views: 167,
    inquiries: 11,
    description:
      '78 м² панелей после отмены заказа. Хранились в тёплом складе. Отгрузка манипулятором.',
    seller: { name: 'Частный продавец', avatar: 'ЧП', rating: 4.3, verified: false },
    specs: ['Толщина 100 мм', 'ОСП 9 мм', 'Без повреждений'],
    tags: ['скидка', 'самовывоз'],
    images: [img('1616486338812-3dadae4b4ace'), img('1600210492493-0946911123ea')],
  },
  {
    id: 1007,
    title: 'Комплект мебели для шоу-хауса 70 м²',
    city: 'Новосибирск',
    price: 420000,
    category: 'ready-homes',
    postedAt: 'Вчера, 15:20',
    views: 102,
    inquiries: 3,
    description:
      'Полностью укомплектованная внутренняя отделка + мебель для демонстрационного дома. Стиль Japandi.',
    seller: { name: 'Atelier Nord', avatar: 'AN', rating: 4.9, verified: true },
    specs: ['Кухня IKEA Metod', 'Текстиль H&M Home', 'Декор ручной работы'],
    tags: ['дизайн', 'готовый интерьер'],
    images: [img('1600607687939-ce8a6c25118c'), img('1618221195710-dd6b41faaea6')],
  },
  {
    id: 1008,
    title: 'Циркулярная пила Festool HK 85 (аренда)',
    city: 'Краснодар',
    price: 4500,
    unit: '₽/смена',
    category: 'equipment',
    postedAt: '2 дня назад',
    views: 88,
    inquiries: 4,
    description:
      'Профессиональная пила для раскроя СИП. В комплекте шина 1400, диск по ОСП. Залог 40 000 ₽.',
    seller: { name: 'ToolRent Pro', avatar: 'TP', rating: 4.8, verified: true },
    specs: ['85 мм пропил', 'Питание 220 В', 'Плавный пуск'],
    tags: ['аренда', 'festool'],
    images: [img('1516383607781-913a0c89872c'), img('1578632766852-4b3a11e43cf9')],
  },
  {
    id: 1009,
    title: 'Проект одноэтажного дома 140 м² (PDF+DWG)',
    city: 'Онлайн',
    price: 69000,
    category: 'services',
    postedAt: 'Сегодня, 12:30',
    views: 134,
    inquiries: 7,
    description:
      'Полный комплект: АР, КР, инженерия, визуализации, раскладка СИП. В подарок адаптация под участок.',
    seller: { name: 'Atelier Forma', avatar: 'AF', rating: 5, verified: true },
    specs: ['140 м²', '3 спальни', 'Панорамные окна'],
    tags: ['проект', 'pdf', 'dwg'],
    images: [img('1574180566232-aaad1b5b8450'), img('1486406146926-c627a92ad1ab')],
  },
  {
    id: 1010,
    title: 'ЛСДП обвязочный брус камерной сушки',
    city: 'Челябинск',
    price: 21500,
    category: 'lumber',
    postedAt: '4 часа назад',
    views: 76,
    inquiries: 5,
    description:
      'Брус 150×200 камерной сушки, строганный. Длина 6 м. Остаток 9 кубов.',
    seller: { name: 'ЛесПроф', avatar: 'ЛП', rating: 4.4, verified: true },
    specs: ['Камерная сушка', 'Влажность 12%', 'Без сколов'],
    tags: ['брус', 'сушка'],
    images: [img('1541888946425-d81bb19240f5'), img('1621905252507-b35492cc74b4')],
  },
  {
    id: 1011,
    title: 'Станция умного дома (тепло + вентиляция)',
    city: 'Онлайн',
    price: 145000,
    category: 'equipment',
    postedAt: 'Вчера, 11:00',
    views: 64,
    inquiries: 2,
    description:
      'Контроллер + датчики для СИП-домов. Управление отоплением, вентиляцией и увлажнением со смартфона.',
    seller: { name: 'SmartBuild Lab', avatar: 'SL', rating: 4.9, verified: true },
    specs: ['Home Assistant', '24 датчика', 'Приложение iOS/Android'],
    tags: ['умный дом', 'iot'],
    images: [img('1558002038-1055907df827'), img('1585771724684-38269d6639fd')],
  },
  {
    id: 1012,
    title: 'Дом 72 м² в предчистовой отделке (готовый)',
    city: 'Ярославль',
    price: 2490000,
    category: 'ready-homes',
    postedAt: 'Неделю назад',
    views: 298,
    inquiries: 21,
    description:
      'Дом 2024 года постройки. СИП 150 мм, фасад фиброцемент, кровля Shinglas. Тёплый пол, вентиляция, участок 6 соток.',
    seller: { name: 'Семья Орловы', avatar: 'СО', rating: 4.7, verified: false },
    specs: ['72 м²', '2 спальни', 'Газ по границе'],
    tags: ['готовый дом', 'ипотека'],
    images: [img('1600607687939-ce8a6c25118c'), img('1600566753190-17f0baa2a6c3')],
    status: 'sold',
  },
];

const photo = (id: string, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const heroImage = photo('1585747860715-2ba37e788b70', 1800);

export const nav = [
  { to: '/services', label: 'Услуги' },
  { to: '/masters', label: 'Мастера' },
  { to: '/gallery', label: 'Галерея' },
  { to: '/contacts', label: 'Контакты' },
];

export const services = [
  { id: 'cut', name: 'Мужская стрижка', note: 'Консультация, мытьё, укладка', minutes: 60, price: 1500 },
  { id: 'machine', name: 'Стрижка машинкой', note: 'Одна или две насадки', minutes: 30, price: 800 },
  { id: 'beard', name: 'Оформление бороды', note: 'Форма, контур, уход', minutes: 40, price: 1000 },
  { id: 'shave', name: 'Бритьё опасной бритвой', note: 'С горячим полотенцем', minutes: 45, price: 1200 },
  { id: 'combo', name: 'Стрижка и борода', note: 'Полный образ за один визит', minutes: 90, price: 2200 },
];

export const masters = [
  { id: 'artem', name: 'Артём Волков', role: 'Старший барбер', about: 'Классика и работа ножницами.', image: photo('1500648767791-00dcc994a43e') },
  { id: 'maxim', name: 'Максим Орлов', role: 'Барбер', about: 'Фейды и чёткие контуры.', image: photo('1507003211169-0a1dd7228f2d') },
  { id: 'daniil', name: 'Даниил Серов', role: 'Барбер', about: 'Борода и бритьё.', image: photo('1560250097-0b93528c311a') },
];

export const works = [
  { title: 'Работа ножницами', image: photo('1599351431202-1e0f0137899a') },
  { title: 'Фейд', image: photo('1622286342621-4bd786c2447c') },
  { title: 'Контур', image: photo('1621605815971-fbc98d665033') },
  { title: 'Борода', image: photo('1503951914875-452162b0f3f1') },
  { title: 'Укладка', image: photo('1605497788044-5a32c7078486') },
  { title: 'Интерьер', image: photo('1517832606299-7ae9b720a186') },
];

export const contacts = {
  address: 'г. Северск-на-Волге, ул. Примерная, 1',
  phone: '+7 (000) 000-00-00',
  email: 'hello@north.example',
  hours: 'Ежедневно, 10:00–21:00',
};

export const times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];

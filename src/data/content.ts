
export const heroImage = '/images/hero.jpg';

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
  { id: 'artem', name: 'Артём Волков', role: 'Старший барбер', about: 'Классика и работа ножницами.', image: '/images/master-artem.jpg' },
  { id: 'maxim', name: 'Максим Орлов', role: 'Барбер', about: 'Фейды и чёткие контуры.', image: '/images/master-maxim.jpg' },
  { id: 'daniil', name: 'Даниил Серов', role: 'Барбер', about: 'Борода и бритьё.', image: '/images/master-daniil.jpg' },
];

export const works = [
  { title: 'Работа ножницами', image: '/images/work-scissors.jpg' },
  { title: 'Фейд', image: '/images/work-fade.jpg' },
  { title: 'Контур', image: '/images/work-contour.jpg' },
  { title: 'Борода', image: '/images/work-beard.jpg' },
  { title: 'Укладка', image: '/images/work-styling.jpg' },
  { title: 'Интерьер', image: '/images/work-interior.jpg' },
];

export const contacts = {
  address: 'г. Северск-на-Волге, ул. Примерная, 1',
  phone: '+7 (000) 000-00-00',
  email: 'hello@north.example',
  hours: 'Ежедневно, 10:00–21:00',
};

export const times = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];

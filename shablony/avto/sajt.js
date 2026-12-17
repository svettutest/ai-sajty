/* ВСЁ СОДЕРЖАНИЕ САЙТА ЗДЕСЬ. Остальные файлы не менять. */
window.SAJT = {
  primer: true,                            // true, пока это пример. Настоящий бизнес: false
  nazvanie: 'Ваш прокат',
  chto: 'прокат авто',                     // идёт в заголовок вкладки и подвал
  logo: '',                                // логотип: 'media/logo.png'. Пусто: название буквами
  valyuta: '$',                            // стоит перед ценой

  kontakty: {                              // чего нет, оставить пустым
    telegram: 'primer_prokat',             // имя без @. Сюда уходит заявка на бронь
    whatsapp: '',                          // номер с кодом страны. Заявка уходит сюда, если нет Телеграма
    viber: '',
    telefon: '+38 000 000 00 00',
    pochta: '',
    adres: 'Примерная улица, 1',
    chasy: 'Каждый день с 9:00 до 20:00'
  },

  // Первый экран: видео машины, которое идёт за прокруткой, и его первый кадр
  glavnoeVideo: './media/hero.mp4',
  glavnoeVideoKadr: './media/hero-poster.webp',

  teksty: {
    brand: '',
    nav: { ghost: 'Обзор', fleet: 'Автопарк', service: 'Сервис' },
    reserve: 'Забронировать',
    heroPill: 'Ваш город',
    heroDesc: 'Машина, которую вы выбрали, приезжает к вам сама: домой, в офис или в аэропорт.',
    heroHint: '',
    heroGhost: 'Премиум',                  // серое слово на первом экране
    heroMain: ['Прокат', 'авто'],          // белые слова, ровно две строки
    about: 'Дело не в том, чтобы доехать. Дело в том, как вы приедете. Машина ждёт у двери: чистая и готовая.',
    words: 'Каждая машина вымыта, проверена и приезжает к вам по адресу. Выберите свою.',
    specs: 'Подробнее',
    perDay: 'В сутки от',
    order: 'Заказать',
    call: 'Позвонить',
    park: 'Чем дольше аренда, тем дешевле сутки. Выберите машину, и калькулятор сразу посчитает стоимость.',
    usloviya: 'Здесь условия бизнеса: страховка, пробег в сутки, как вносится залог',
    podacha: '',                           // примечание о цене подачи, если она зависит от времени
    sutki: 'Сутки считаются по 24 часа от подачи, опоздание до 2 часов не оплачивается', // не так у бизнеса: исправить или убрать
    kodTelefona: '+380'
  },
  marki: ['Mercedes-Benz', 'Porsche', 'Range Rover', 'Bentley', 'BMW'],  // бегущая строка: марки в парке

  // Ряд машин на главной: РОВНО 5. img: машина сбоку на прозрачном или белом фоне. price: число за сутки. id: такой же, как в park
  ryad: [
    { name: 'Mercedes-Benz S500', desc: 'Длинная база, полный привод и тишина.', price: 300, location: 'По адресу', extra: 2, img: './media/car-0.webp', id: 'mercedes-s500' },
    { name: 'Porsche 911', desc: 'Мотор сзади и характер, который ни с чем не спутать.', price: 250, location: 'По адресу', extra: 2, img: './media/car-1.webp', id: 'porsche-911' },
    { name: 'Range Rover Vogue', desc: 'Пневмоподвеска и высокая посадка.', price: 185, location: 'По адресу', extra: 2, img: './media/car-2.webp', id: 'range-rover-vogue' },
    { name: 'Bentley Continental GT', desc: 'Двенадцать цилиндров и кожа ручной работы.', price: 350, location: 'По адресу', extra: 2, img: './media/car-3.webp', id: 'bentley-continental' },
    { name: 'BMW 730i', desc: 'Тихий салон и простор на заднем ряду.', price: 185, location: 'По адресу', extra: 2, img: './media/car-4.webp', id: 'bmw-730i' }
  ],

  // Весь автопарк: сколько угодно машин. price: за сутки при сроке 1–3, 4–14, 15–29 и от 30 дней
  // classes: из списка VIP, Представительский, Бизнес, Спорт, Средний, Эконом
  // types: из списка Седан, Внедорожник, Спорткупе, Кабриолет, Электромобиль, Универсал, Минивэн
  park: [
    { id: 'mercedes-s500', name: 'Mercedes-Benz S500', brand: 'Mercedes-Benz', year: 2016, classes: ['VIP'], types: ['Седан'], gear: 'Автомат', fuel: 'Бензин', doors: '4', bags: '4', price: [410, 400, 350, 300], deposit: 1000, specs: [['Салон', 'Кожа'], ['Привод', 'Полный']], features: ['Климат-контроль', 'Аудиосистема'], photos: ['media/car-0.webp'] },
    { id: 'porsche-911', name: 'Porsche 911', brand: 'Porsche', year: 2013, classes: ['Спорт'], types: ['Спорткупе'], gear: 'Автомат', fuel: 'Бензин', doors: '2', bags: '1', price: [350, 320, 280, 250], deposit: 1500, specs: [['Салон', 'Кожа'], ['Кузов', 'Купе']], features: ['Климат-контроль', 'Аудиосистема'], photos: ['media/car-1.webp'] },
    { id: 'range-rover-vogue', name: 'Range Rover Vogue', brand: 'Range Rover', year: 2015, classes: ['VIP'], types: ['Внедорожник'], gear: 'Автомат', fuel: 'Дизель', doors: '5', bags: '5', price: [260, 230, 205, 185], deposit: 1000, specs: [['Салон', 'Кожа'], ['Привод', 'Полный']], features: ['Климат-контроль', 'Подогрев сидений'], photos: ['media/car-2.webp'] },
    { id: 'bentley-continental', name: 'Bentley Continental GT', brand: 'Bentley', year: 2013, classes: ['VIP', 'Спорт'], types: ['Спорткупе'], gear: 'Автомат', fuel: 'Бензин', doors: '2', bags: '2', price: [500, 450, 400, 350], deposit: 2500, specs: [['Салон', 'Кожа'], ['Кузов', 'Купе']], features: ['Климат-контроль', 'Аудиосистема'], photos: ['media/car-3.webp'] },
    { id: 'bmw-730i', name: 'BMW 730i', brand: 'BMW', year: 2017, classes: ['Представительский'], types: ['Седан'], gear: 'Автомат', fuel: 'Бензин', doors: '4', bags: '3', price: [250, 225, 200, 185], deposit: 800, specs: [['Салон', 'Кожа'], ['Привод', 'Задний']], features: ['Климат-контроль', 'Аудиосистема'], photos: ['media/car-4.webp'] }
  ],

  // Места подачи и возврата. id office и city оставить. price: число или [днём, ночью]. address: true, если нужен адрес клиента
  mesta: [
    { id: 'office', label: 'В офисе', price: 0, address: false },
    { id: 'city', label: 'По вашему адресу', price: 30, address: true }
  ],
  // icon: camera-video, person-arms-up, geo, wifi. price: за сутки
  opcii: [
    { id: 'seat', label: 'Детское кресло', price: 7, icon: 'person-arms-up' },
    { id: 'wifi', label: 'Wi-Fi роутер', price: 5, icon: 'wifi' }
  ]
};

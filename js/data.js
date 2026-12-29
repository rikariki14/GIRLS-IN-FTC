// ДЕМОНСТРАЦИОННЫЕ ДАННЫЕ: все события вымышленные
function demo(id, category, date, country, format, minAge, maxAge, status, title, city, description) {
  return {
    id, category, date, country, format, minAge, maxAge, status,
    title: { ru: title[0], en: title[1] },
    city: { ru: city[0], en: city[1] },
    description: { ru: description[0], en: description[1] },
    organizer: { ru: 'Демо-команда FTC', en: 'Demo FTC team' },
    url: 'https://example.com',
  };
}

export const events = [
  demo('1', 'robotics', '2027-02-13', 'kz', 'offline', 12, 16, 'open',
    ['Мой первый робот', 'My first robot'], ['Астана', 'Astana'],
    ['Соберите и запрограммируйте простого робота.', 'Build and program a simple robot.']),
  demo('2', 'coding', '2027-03-06', 'int', 'online', 13, 18, 'open',
    ['Код для начинающих', 'Coding for beginners'], ['Онлайн', 'Online'],
    ['Первые шаги в программировании.', 'Take your first steps in programming.']),
  demo('3', 'ai', '2027-03-20', 'kz', 'offline', 14, 18, 'soon',
    ['Знакомство с ИИ', 'Meet AI'], ['Алматы', 'Almaty'],
    ['Узнайте, как компьютеры учатся на примерах.', 'Learn how computers learn from examples.']),
  demo('4', 'engineering', '2027-04-10', 'de', 'offline', 15, 18, 'soon',
    ['Инженерный уикенд', 'Engineering weekend'], ['Берлин', 'Berlin'],
    ['Проектируйте механизмы в команде.', 'Design mechanisms as a team.']),
  demo('5', 'design', '2027-01-23', 'int', 'online', 12, 18, 'closed',
    ['3D-дизайн с нуля', '3D design from scratch'], ['Онлайн', 'Online'],
    ['Создайте свою первую 3D-модель.', 'Create your first 3D model.']),
  demo('6', 'science', '2027-04-24', 'kz', 'offline', 12, 15, 'open',
    ['День экспериментов', 'Experiment day'], ['Талдыкорган', 'Taldykorgan'],
    ['Проверяйте гипотезы на практике.', 'Test your ideas with experiments.']),
];
// Прошедшие демо-события для панели организатора
const pastEvents = [
  { ...demo('101', 'robotics', '2026-10-17', 'kz', 'offline', 12, 16, 'closed',
    ['Робо-суббота', 'Robo Saturday'], ['Астана', 'Astana'], ['Демо', 'Demo']), planned: 30, actual: 27 },
  { ...demo('102', 'coding', '2026-11-21', 'int', 'online', 13, 18, 'closed',
    ['Час кода', 'Hour of code'], ['Онлайн', 'Online'], ['Демо', 'Demo']), planned: 50, actual: 41 },
];

export function loadEvents() {
  try {
    const saved = JSON.parse(localStorage.getItem('girls-in-ftc-events'));
    if (Array.isArray(saved)) return saved;
  } catch {
    console.warn('Не удалось прочитать события, показываем демо');
  }
  return [...pastEvents, ...events.map((event) => ({ ...event, planned: 20, actual: 0 }))];
}
// У демо-событий короткий id, у добавленных вами длинный
export const getRealEvents = () => loadEvents().filter((e) => e.id.length > 3);
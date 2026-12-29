import { t } from './i18n.js';

export function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function createEventCard(event) {
  const lang = document.documentElement.lang;
  const date = new Date(event.date + 'T00:00:00').toLocaleDateString(
    lang === 'ru' ? 'ru-RU' : 'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );
  const place = event.format === 'online'
    ? t('format.online')
    : `${event.city[lang]}, ${t('country.' + event.country)}`;

  const card = element('article', 'card');
  const link = element('a', 'card__link', t('card.details'));
  link.href = `event-details.html?id=${event.id}`;

  card.append(
    element('p', 'badge', t('category.' + event.category) + (event.id.length > 3 ? '' : ` (${t('card.demo')})`)),
    element('h3', '', event.title[lang]),
    element('p', '', event.description[lang]),
    element('p', 'card__meta', `${date}. ${place}`),
    element('p', 'card__meta', `${t('format.' + event.format)}. ${t('card.age')}: ${event.minAge}–${event.maxAge}`),
    element('p', 'status status--' + event.status, t('status.' + event.status)),
    link
  );
  return card;
}
import { loadEvents } from './data.js';

export function initCatalog() {
  const form = document.querySelector('#filters');
  if (!form) return; // мы не на странице каталога

  const { search, category, country, format, age } = form.elements;
  const list = document.querySelector('#catalog');
  const empty = document.querySelector('#empty');

  // Категория из ссылки на главной: events.html?category=coding
  const fromUrl = new URLSearchParams(location.search).get('category');
  if ([...category.options].some((option) => option.value === fromUrl)) {
    category.value = fromUrl;
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const [from, to] = age.value ? age.value.split('-').map(Number) : [0, 99];
    const found = loadEvents().filter((event) =>
      Object.values(event.title).some((title) => title.toLowerCase().includes(query)) &&
      (!category.value || event.category === category.value) &&
      (!country.value || event.country === country.value) &&
      (!format.value || event.format === format.value) &&
      event.minAge <= to && event.maxAge >= from
    );
    found.sort((a, b) => a.date.localeCompare(b.date));
    list.replaceChildren(...found.map(createEventCard));
    empty.hidden = found.length > 0;
  }

  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('reset', () => setTimeout(render));
  document.addEventListener('langchange', render);
  render();
}
import { t } from './i18n.js';
import { loadEvents } from './data.js';
import { element } from './events.js';

export function initEventDetails() {
  const box = document.querySelector('#details');
  if (!box) return; // мы не на странице события

  const id = new URLSearchParams(location.search).get('id');
  const event = 	loadEvents().find((item) => item.id === id);

  function render() {
    if (!event) {
      box.replaceChildren(
        element('h1', '', t('details.notFound')),
        element('p', 'lead', t('details.notFoundText'))
      );
      return;
    }

    const lang = document.documentElement.lang;
    const date = new Date(event.date + 'T00:00:00').toLocaleDateString(
      lang === 'ru' ? 'ru-RU' : 'en-GB',
      { day: 'numeric', month: 'long', year: 'numeric' }
    );
    const place = event.format === 'online'
      ? t('format.online')
      : `${event.city[lang]}, ${t('country.' + event.country)}`;

    const rows = [
      ['info.date', date],
      ['info.place', place],
      ['info.category', t('category.' + event.category)],
      ['info.age', `${event.minAge}–${event.maxAge}`],
      ['info.format', t('format.' + event.format)],
      ['info.organizer', event.organizer[lang]],
      ['info.status', t('status.' + event.status)],
    ];

    const info = element('dl', 'info');
    rows.forEach(([key, value]) => {
      info.append(element('dt', '', t(key)), element('dd', '', value));
    });

    const link = element('a', 'card__link', event.url);
    link.href = /^https?:/i.test(event.url) ? event.url : 'mailto:' + event.url;
    link.target = '_blank';
    link.rel = 'noopener';
    const linkCell = element('dd', '');
    linkCell.append(link);
    info.append(element('dt', '', t('info.url')), linkCell);

    document.title = `${event.title[lang]} | GIRLS-IN-FTC`;
    box.replaceChildren(
      element('div', 'details__cover', t('category.' + event.category)),
      element('h1', '', event.title[lang]),
      element('p', 'lead', event.description[lang]),
      info,
      element('p', 'card__meta', event.id.length > 3 ? '' : t('details.demo'))
    );
  }

  document.addEventListener('langchange', render);
  render();
}
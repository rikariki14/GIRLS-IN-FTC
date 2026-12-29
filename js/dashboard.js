import { t } from './i18n.js';
import { getRealEvents } from './data.js';
import { element } from './events.js';

export function initDashboard() {
  const stats = document.querySelector('#stats');
  if (!stats) return;

  function render() {
    const lang = document.documentElement.lang;
    const list = getRealEvents();
    const today = new Date().toLocaleDateString('en-CA'); // ГГГГ-ММ-ДД
    let reports = 0;
    try {
      reports = Number(localStorage.getItem('girls-in-ftc-reports')) || 0;
    } catch { /* хранилище недоступно */ }

    const numbers = [
      ['dash.total', list.length],
      ['dash.reached', list.reduce((sum, e) => sum + (Number(e.actual) || 0), 0)],
      ['dash.upcoming', list.filter((e) => e.date >= today).length],
      ['dash.reports', reports],
    ];
    stats.replaceChildren(...numbers.map(([key, value]) => {
      const item = element('li', '');
      item.append(element('strong', '', String(value)), element('span', '', t(key)));
      return item;
    }));

    const recent = [...list].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    document.querySelector('#recent').replaceChildren(...recent.map((e) => {
      const row = element('tr', '');
      [e.title[lang], e.date, String(e.actual), t('status.' + e.status)]
        .forEach((value) => row.append(element('td', '', value)));
      return row;
    }));

    const categories = [...new Set(list.map((e) => e.category))];
    document.querySelector('#activity').replaceChildren(...categories.map((category) => {
      const count = list.filter((e) => e.category === category).length;
      const row = element('label', 'bar');
      const bar = element('progress', '');
      bar.max = list.length;
      bar.value = count;
      row.append(element('span', '', `${t('category.' + category)}: ${count}`), bar);
      return row;
    }));
  }

  document.addEventListener('langchange', render);
  render();
}
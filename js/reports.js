import { t } from './i18n.js';
import { getRealEvents } from './data.js';
import { element } from './events.js';
import { photoGallery } from './photos.js';


async function createReportText(data) {
  return t('report.summary')
    .replace('{from}', data.from)
    .replace('{to}', data.to)
    .replace('{count}', data.events.length)
    .replace('{actual}', data.actual)
    .replace('{planned}', data.planned);
}

export function initReports() {
  const form = document.querySelector('#report-form');
  if (!form) return;

  const { from, to, eventId } = form.elements;
  const preview = document.querySelector('#report');
  const printButton = document.querySelector('#print');
  const aiButton = document.querySelector('#ai');
  let hasReport = false;

  from.value = '2026-01-01';
  to.value = new Date().toLocaleDateString('en-CA');

  const eventsInPeriod = () =>
    getRealEvents().filter((e) => e.date >= from.value && e.date <= to.value);

  function fillEventList() {
    const lang = document.documentElement.lang;
    const selected = eventId.value;
    const options = eventsInPeriod().map((e) => new Option(e.title[lang], e.id));
    eventId.replaceChildren(new Option(t('report.allEvents'), ''), ...options);
    eventId.value = options.some((o) => o.value === selected) ? selected : '';
  }

  function showMessage(key) {
  preview.replaceChildren(element('p', '', t(key)));
  printButton.disabled = true;
  aiButton.disabled = true;
  hasReport = false;
}

  async function showReport() {
    if (from.value > to.value) {
      showMessage('report.dateError');
      return false;
    }
    const events = eventsInPeriod().filter((e) => !eventId.value || e.id === eventId.value);
    if (!events.length) {
      showMessage('report.none');
      return false;
    }

    const lang = document.documentElement.lang;
    const sum = (key) => events.reduce((total, e) => total + (Number(e[key]) || 0), 0);
    const data = { from: from.value, to: to.value, events, actual: sum('actual'), planned: sum('planned') };

    const totals = element('ul', 'tiles');
    [['dash.total', events.length], ['dash.reached', data.actual]].forEach(([key, value]) => {
      const item = element('li', '');
      item.append(element('strong', '', String(value)), element('span', '', t(key)));
      totals.append(item);
    });

    const categories = [...new Set(events.map((e) => e.category))]
      .map((c) => `${t('category.' + c)}: ${events.filter((e) => e.category === c).length}`)
      .join(', ');

    const list = element('ul', 'report__list');
    events.forEach((e) => {
      list.append(element('li', '', `${e.date}, ${e.title[lang]}. ${t('dash.reached')}: ${e.actual}`));
    });

    preview.replaceChildren(
      element('h2', '', t('report.title')),
      element('p', '', await createReportText(data)),
      totals,
      element('p', '', `${t('report.categories')}: ${categories}`),
      list,
      photoGallery(events.map((e) => e.id)),
      element('p', 'card__meta', t('dash.demo'))
    );
    printButton.disabled = false;
    aiButton.disabled = false;
    hasReport = true;
    return true;
  }

  form.addEventListener('change', () => {
    fillEventList();
    showMessage('report.hint');
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!(await showReport())) return;
    try {
      const count = Number(localStorage.getItem('girls-in-ftc-reports')) || 0;
      localStorage.setItem('girls-in-ftc-reports', count + 1);
    } catch {
      console.warn('Счётчик отчётов не сохранён');
    }
  });

  printButton.addEventListener('click', () => window.print());

  document.addEventListener('langchange', () => {
    fillEventList();
    if (hasReport) showReport();
    else showMessage('report.hint');
  });

  fillEventList();
  showMessage('report.hint');
}
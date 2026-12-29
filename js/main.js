import { applyTranslations, setLang } from './i18n.js';

applyTranslations();

document.querySelectorAll('[data-lang]').forEach((button) => {
  button.addEventListener('click', () => setLang(button.dataset.lang));
});

const burger = document.querySelector('.burger');
const menu = document.querySelector('.menu');

burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', isOpen);
});
import { loadEvents } from './data.js';
import { createEventCard, initCatalog } from './events.js';

const featured = document.querySelector('#featured');

function renderFeatured() {
  if (!featured) return;
  featured.replaceChildren(...loadEvents().filter((e) => e.date >= new Date().toLocaleDateString('en-CA')).slice(0, 3).map(createEventCard));
}

renderFeatured();
document.addEventListener('langchange', renderFeatured);
initCatalog();
import { initEventDetails } from './event-details.js';

initEventDetails();
import { initDashboard } from './dashboard.js';

initDashboard();
import { initManageEvents } from './manage-events.js';

initManageEvents();
import { initReports } from './reports.js';

initReports();
import './ai.js';
import './auth.js';
import './team.js';
import './effects.js';
import { getRealEvents } from './data.js';

const real = getRealEvents();
const homeStats = {
  events: real.length,
  girls: real.reduce((sum, e) => sum + (Number(e.actual) || 0), 0),
  cities: new Set(real.filter((e) => e.format === 'offline').map((e) => e.city.ru.toLowerCase())).size,
};
document.querySelectorAll('[data-stat]').forEach((item) => {
  item.textContent = homeStats[item.dataset.stat];
});
import './photos.js';
import './lightbox.js';
import './share.js';
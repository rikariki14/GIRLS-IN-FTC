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
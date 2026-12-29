import ru from './translations/ru.js';
import en from './translations/en.js';

const dictionaries = { ru, en };
const STORAGE_KEY = 'girls-in-ftc-lang';
let currentLang = readSavedLang();

function readSavedLang() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'ru';
  } catch {
    return 'ru';
  }
}

export function t(key) {
  return dictionaries[currentLang][key] ?? key;
}

export function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.setAttribute('aria-pressed', button.dataset.lang === currentLang);
  });
}

export function setLang(lang) {
  currentLang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    console.warn('Язык не сохранится после перезагрузки');
  }
  applyTranslations();
  document.dispatchEvent(new CustomEvent('langchange'));
}
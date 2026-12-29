import { t } from './i18n.js';

// ДЕМО: пароль виден в коде, это НЕ настоящая авторизация
const DEMO_PASSWORD = 'ftc-demo';
const KEY = 'girls-in-ftc-admin';

// Страницы с боковым меню открываются только после входа
if (document.querySelector('.sidebar') && sessionStorage.getItem(KEY) !== 'yes') {
  location.replace('login.html');
}

const form = document.querySelector('#login-form');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (form.elements.password.value === DEMO_PASSWORD) {
    sessionStorage.setItem(KEY, 'yes');
    location.href = 'dashboard.html';
    return;
  }
  const error = document.querySelector('#login-error');
  error.dataset.i18n = 'login.error';
  error.textContent = t('login.error');
});

// Выход
document.querySelector('[data-i18n="side.logout"]')?.addEventListener('click', () => {
  sessionStorage.removeItem(KEY);
});
// Показать или скрыть пароль
const toggle = document.querySelector('#toggle-password');

toggle?.addEventListener('click', () => {
  const input = form.elements.password;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  toggle.dataset.i18n = show ? 'login.hide' : 'login.show';
  toggle.textContent = t(toggle.dataset.i18n);
});
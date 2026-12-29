import { applyTranslations } from './i18n.js';

// Замените на свои данные
const MEMBERS = 'Aurika, Safiya, Antonina, Mila, Aiya, Dariya';
const EMAIL = 'Mamleyeva_A0714@tk.nis.edu.kz';

// Значок на вкладке браузера
const icon = document.createElement('link');
icon.rel = 'icon';
icon.href = 'assets/icons/logo.jpeg';
document.head.append(icon);

const footer = document.querySelector('.footer');
if (footer) {
  const block = document.createElement('div');
  block.className = 'container team';

  const title = document.createElement('strong');
  title.dataset.i18n = 'team.title';
  const members = document.createElement('span');
  members.textContent = MEMBERS;
  const email = document.createElement('a');
  email.textContent = EMAIL;
  email.href = 'mailto:' + EMAIL;
  

  block.append(title, members, email);
  footer.append(block);
  applyTranslations();
}
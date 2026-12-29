import { t } from './i18n.js';

const dialog = document.createElement('dialog');
dialog.className = 'lightbox';
dialog.innerHTML = `
  <img alt="">
  <div class="lightbox__bar">
    <button type="button" class="small-button" data-action="prev">←</button>
    <span></span>
    <button type="button" class="small-button" data-action="next">→</button>
    <a class="small-button" data-action="download"></a>
    <button type="button" class="small-button" data-action="close">✕</button>
  </div>`;
document.body.append(dialog);

const picture = dialog.querySelector('img');
const counter = dialog.querySelector('span');
const download = dialog.querySelector('[data-action="download"]');
let photos = [];
let current = 0;

function show(index) {
  current = (index + photos.length) % photos.length; // листаем по кругу
  picture.src = photos[current];
  counter.textContent = `${current + 1} / ${photos.length}`;
  download.href = photos[current];
  download.download = `girls-in-ftc-photo-${current + 1}.jpg`;
}

function open(image) {
  const images = [...image.closest('.gallery').querySelectorAll('img')];
  photos = images.map((item) => item.src);
  download.textContent = t('photos.download');
  show(images.indexOf(image));
  dialog.showModal();
}

// Открытие по клику или клавише Enter
document.addEventListener('click', (e) => {
  if (e.target.matches('.gallery img')) open(e.target);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches('.gallery img')) open(e.target);
  if (!dialog.open) return;
  if (e.key === 'ArrowLeft') show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

dialog.addEventListener('click', (e) => {
  const action = e.target.dataset.action;
  if (action === 'prev') show(current - 1);
  if (action === 'next') show(current + 1);
  if (action === 'close' || e.target === dialog) dialog.close();
});

// Листание пальцем на телефоне
let startX = 0;
picture.addEventListener('pointerdown', (e) => { startX = e.clientX; });
picture.addEventListener('pointerup', (e) => {
  const distance = e.clientX - startX;
  if (Math.abs(distance) > 40) show(current + (distance < 0 ? 1 : -1));
});
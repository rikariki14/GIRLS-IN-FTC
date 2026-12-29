import { t, applyTranslations } from './i18n.js';
import { getRealEvents } from './data.js';
import { element } from './events.js';

const KEY = 'girls-in-ftc-photos';
const LIMIT = 3;

function readPhotos() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

// Галерея для одного или нескольких событий
export function photoGallery(ids, onDelete) {
  const all = readPhotos();
  const gallery = element('div', 'gallery wide');
  ids.forEach((id) => (all[id] ?? []).forEach((src, index) => {
    const figure = element('figure', '');
    const image = element('img', '');
    image.src = src;
    image.alt = t('photos.alt');
    image.tabIndex = 0;
    figure.append(image);
    if (onDelete) {
      const button = element('button', 'small-button', t('photos.delete'));
      button.type = 'button';
      button.addEventListener('click', () => onDelete(id, index));
      figure.append(button);
    }
    gallery.append(figure);
  }));
  return gallery;
}

// Уменьшаем фото, чтобы оно поместилось в память браузера
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 800 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.7);
}

// Страница «Мои события»: загрузка фото
const list = document.querySelector('#manage-list');
if (list) {
  const panel = element('div', 'event-form');
  panel.innerHTML = `
    <h2 data-i18n="photos.title"></h2>
    <p class="wide" data-i18n="photos.hint"></p>
    <label><span data-i18n="photos.event"></span><select></select></label>
    <label><span data-i18n="photos.add"></span><input type="file" accept="image/*"></label>
    <p class="wide" role="status"></p>
    <div class="wide"></div>`;
  list.before(panel);
  applyTranslations();

  const select = panel.querySelector('select');
  const input = panel.querySelector('input');
  const message = panel.querySelector('[role="status"]');
  const preview = panel.querySelector('div.wide');

  const show = () => preview.replaceChildren(photoGallery([select.value], remove));

  function save(all) {
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
      message.textContent = '';
    } catch {
      message.textContent = t('photos.full');
    }
    show();
  }

  function remove(id, index) {
    const all = readPhotos();
    all[id].splice(index, 1);
    save(all);
  }

  input.addEventListener('change', async () => {
    const file = input.files[0];
    const id = select.value;
    if (!file || !id) return;
    const all = readPhotos();
    all[id] ??= [];
    if (all[id].length >= LIMIT) {
      message.textContent = t('photos.limit');
    } else {
      try {
        all[id].push(await shrink(file));
        save(all);
      } catch {
        message.textContent = t('photos.error');
      }
    }
    input.value = '';
  });

  function refresh() {
    const lang = document.documentElement.lang;
    const selected = select.value;
    const events = getRealEvents();
    select.replaceChildren(...events.map((e) => new Option(e.title[lang], e.id)));
    if (events.some((e) => e.id === selected)) select.value = selected;
    input.disabled = !events.length;
    show();
  }

  select.addEventListener('change', show);
  // Обновляем выбор, когда меняется список событий
  new MutationObserver(refresh).observe(list, { childList: true });
  refresh();
}

// Страница события: показываем фото
const details = document.querySelector('#details');
if (details) {
  const id = new URLSearchParams(location.search).get('id');
  details.after(photoGallery([id]));
}
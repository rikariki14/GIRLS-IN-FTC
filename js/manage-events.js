import { t } from './i18n.js';
import { loadEvents } from './data.js';
import { element } from './events.js';

export function initManageEvents() {
  const form = document.querySelector('#add');
  if (!form) return;

  const list = document.querySelector('#manage-list');
  const message = document.querySelector('#message');
  const formTitle = document.querySelector('#form-title');
  let events = loadEvents();
  let editingId = null;

  function setFormTitle(key) {
    formTitle.dataset.i18n = key;
    formTitle.textContent = t(key);
  }

  function save(nextEvents) {
    try {
      localStorage.setItem('girls-in-ftc-events', JSON.stringify(nextEvents));
    } catch {
      message.textContent = t('manage.saveError');
      return false;
    }
    events = nextEvents;
    render();
    return true;
  }

  function startEdit(event) {
    const lang = document.documentElement.lang;
    form.reset();
    editingId = event.id;
    [...form.elements].filter((field) => field.name).forEach((field) => {
      const value = event[field.name];
      field.value = typeof value === 'object' ? value[lang] : value;
    });
    setFormTitle('manage.editTitle');
    form.scrollIntoView();
  }

  function createButton(key, onClick) {
    const button = element('button', 'small-button', t(key));
    button.type = 'button';
    button.addEventListener('click', onClick);
    return button;
  }

  function render() {
    const lang = document.documentElement.lang;
    if (!events.length) {
      list.replaceChildren(element('li', 'manage-item', t('manage.none')));
      return;
    }
    list.replaceChildren(...events.map((event) => {
      const item = element('li', 'manage-item');
      item.append(
        element('span', '', `${event.title[lang]}, ${event.date}`),
        createButton('manage.edit', () => startEdit(event)),
        createButton('manage.delete', () => {
          if (!confirm(t('manage.confirm'))) return;
          if (save(events.filter((other) => other.id !== event.id))) form.reset();
        })
      );
      return item;
    }));
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    Object.keys(data).forEach((key) => { data[key] = data[key].trim(); });

    let error = '';
    if (!data.title || !data.description || !data.city) error = 'manage.empty';
    else if (Number(data.minAge) > Number(data.maxAge)) error = 'manage.ageError';
    else if (!/^https?:\/\/\S+$/i.test(data.url) && !/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(data.url)) error = 'manage.urlError';
    if (error) {
      message.textContent = t(error);
      return;
    }

    const old = events.find((item) => item.id === editingId);
    // Если текст не меняли, сохраняем оба перевода
    const bothLanguages = (key) => old && Object.values(old[key]).includes(data[key])
      ? old[key]
      : { ru: data[key], en: data[key] };

    const saved = {
      ...data,
      id: old ? old.id : String(Date.now()),
      title: bothLanguages('title'),
      city: bothLanguages('city'),
      description: bothLanguages('description'),
      organizer: old ? old.organizer : { ru: 'Демо-команда FTC', en: 'Demo FTC team' },
      minAge: Number(data.minAge),
      maxAge: Number(data.maxAge),
      planned: Number(data.planned),
      actual: Number(data.actual),
    };
    const next = old
      ? events.map((item) => (item.id === old.id ? saved : item))
      : [saved, ...events];

    if (save(next)) {
      form.reset();
      message.textContent = t('manage.saved');
    }
  });

  form.addEventListener('reset', () => {
    editingId = null;
    message.textContent = '';
    setFormTitle('manage.add');
  });

  document.addEventListener('langchange', () => {
    message.textContent = '';
    render();
  });
  render();
}
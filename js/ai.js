import { loadEvents } from './data.js';

const button = document.querySelector('#ai');
const result = document.querySelector('#ai-result');

button?.addEventListener('click', async () => {
  const lang = document.documentElement.lang;
  const say = (ru, en) => { result.textContent = lang === 'ru' ? ru : en; };
  const { from, to, eventId } = document.querySelector('#report-form').elements;

  const events = loadEvents()
    .filter((e) => e.date >= from.value && e.date <= to.value)
    .filter((e) => !eventId.value || e.id === eventId.value)
    .slice(0, 30)
    .map((e) => ({ title: e.title[lang], category: e.category, date: e.date, planned: e.planned, actual: e.actual }));

  result.hidden = false;
  if (!events.length) return say('Нет событий за этот период.', 'No events in this period.');

  const code = prompt(lang === 'ru' ? 'Код команды' : 'Team code');
  if (!code) return;

  button.disabled = true;
  say('ИИ пишет…', 'AI is writing…');
  try {
    const response = await fetch('https://girls-in-ftc-ai.malyskarika.workers.dev/api/report', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code, lang, events }),
    });
    if (!response.ok) throw new Error(response.status);
    const { text } = await response.json();
    say(`Черновик от ИИ, проверьте его.\n\n${text}`, `AI draft, please check it.\n\n${text}`);
  } catch (error) {
    console.error(error);
    say('Не получилось. Проверьте код команды и настройки сервера.', 'Something went wrong. Check the team code and server settings.');
  } finally {
    button.disabled = false;
  }
});
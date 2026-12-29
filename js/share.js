import { t, applyTranslations } from './i18n.js';

const printButton = document.querySelector('#print');

if (printButton) {
  const report = document.querySelector('#report');
  const status = document.createElement('p');
  status.className = 'no-print';
  status.setAttribute('role', 'status');

  function makeButton(key, onClick) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button--secondary';
    button.dataset.i18n = key;
    button.disabled = printButton.disabled;
    button.addEventListener('click', onClick);
    return button;
  }

  // Отправить текст отчёта или скопировать его
  const shareButton = makeButton('report.share', async () => {
    const text = report.innerText;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'GIRLS-IN-FTC', text });
      } else {
        await navigator.clipboard.writeText(text);
        status.textContent = t('report.copied');
      }
    } catch (error) {
      if (error.name !== 'AbortError') status.textContent = t('report.shareError');
    }
  });

  // Скачать отчёт с фото одним файлом
  const downloadButton = makeButton('report.download', () => {
    const html = `<!DOCTYPE html>
<html lang="${document.documentElement.lang}">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>GIRLS-IN-FTC</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #24203A; }
  .tiles { display: flex; flex-wrap: wrap; gap: 16px; padding: 0; list-style: none; }
  .tiles li { padding: 16px; border: 2px solid #A78BFA; border-radius: 14px; }
  strong { display: block; font-size: 2rem; }
  .gallery { display: flex; flex-wrap: wrap; gap: 12px; }
  figure { margin: 0; }
  img { width: 240px; max-width: 100%; border-radius: 12px; }
</style>
<body>${report.innerHTML}</body>
</html>`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    link.download = 'girls-in-ftc-report.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });

  printButton.after(downloadButton, shareButton);
  printButton.parentElement.after(status);
  applyTranslations();

  // Кнопки активны только когда отчёт составлен
  new MutationObserver(() => {
    shareButton.disabled = downloadButton.disabled = printButton.disabled;
    status.textContent = '';
  }).observe(printButton, { attributes: true, attributeFilter: ['disabled'] });
}

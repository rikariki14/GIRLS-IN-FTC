

// МЕНЮ при наведении на логотип
const logo = document.querySelector('.header .logo');
if (logo) {
  const wrap = document.createElement('div');
  wrap.className = 'logo-wrap';
  const dropdown = document.createElement('div');
  dropdown.className = 'dropdown';
  document.querySelectorAll('.menu > a').forEach((link) => dropdown.append(link.cloneNode(true)));
  logo.replaceWith(wrap);
  wrap.append(logo, dropdown);
}

// КУБИКИ: тянем по полю, отпускаем и они возвращаются
document.querySelectorAll('.field .tile').forEach((tile) => {
  let start = null;
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  tile.addEventListener('pointerdown', (e) => {
    tile.classList.add('is-dragging');
    tile.style.translate = '';
    const field = tile.parentElement.getBoundingClientRect();
    const box = tile.getBoundingClientRect();
    start = {
      x: e.clientX, y: e.clientY,
      minX: field.left - box.left, maxX: field.right - box.right,
      minY: field.top - box.top, maxY: field.bottom - box.bottom,
    };
    tile.setPointerCapture(e.pointerId);
  });

  tile.addEventListener('pointermove', (e) => {
    if (!start) return;
    const x = clamp(e.clientX - start.x, start.minX, start.maxX);
    const y = clamp(e.clientY - start.y, start.minY, start.maxY);
    tile.style.translate = `${x}px ${y}px`;
  });

  const release = () => {
    start = null;
    tile.classList.remove('is-dragging');
    tile.style.translate = '';
  };
  tile.addEventListener('pointerup', release);
  tile.addEventListener('pointercancel', release);
});

// ТРИ ДИЗАЙНА отчёта
const report = document.querySelector('#report');
if (report) {
  const picker = document.createElement('div');
  picker.className = 'swatches no-print';
  ['classic', 'plum', 'rose'].forEach((name, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `swatch swatch--${name}`;
    button.setAttribute('aria-label', `Design ${index + 1}`);
    button.setAttribute('aria-pressed', index === 0);
    button.addEventListener('click', () => {
      report.dataset.style = name;
      picker.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === button));
    });
    picker.append(button);
  });
  report.before(picker);
}
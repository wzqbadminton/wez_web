(function () {
  'use strict';

  const banner = document.getElementById('holiday-banner');
  const countdown = document.getElementById('holiday-countdown');
  const days = document.getElementById('holiday-days');
  const label = document.getElementById('holiday-countdown-label');
  const wishes = document.getElementById('holiday-wishes');
  const intro = document.getElementById('holiday-intro');

  function prepareCursor() {
    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 40;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.font = '34px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
    context.textBaseline = 'top';
    context.fillText('\u{1f98c}', 1, 1);
    document.body.style.setProperty('--holiday-cursor', 'url("' + canvas.toDataURL() + '") 2 2');
  }

  function updateHoliday() {
    const now = new Date();
    const month = now.getMonth();
    const date = now.getDate();
    const inSeason = (month === 10 && date >= 15) || month === 11;

    banner.hidden = !inSeason;
    document.body.classList.toggle('holiday-season', inSeason);
    if (!inSeason) return;

    const beforeChristmas = month === 10 || date < 25;
    countdown.hidden = !beforeChristmas;
    wishes.hidden = beforeChristmas;
    if (beforeChristmas) {
      const today = Date.UTC(now.getFullYear(), month, date);
      const christmas = Date.UTC(now.getFullYear(), 11, 25);
      const remaining = Math.round((christmas - today) / 86400000);
      const englishLabel = remaining === 1 ? 'day until<br>Christmas' : 'days until<br>Christmas';
      days.textContent = remaining;
      label.setAttribute('data-en', englishLabel);
      if (document.documentElement.lang === 'en') label.innerHTML = englishLabel;
    }
  }

  prepareCursor();
  updateHoliday();
  if (document.body.classList.contains('holiday-season') && typeof intro.showModal === 'function') {
    const snow = document.querySelector('.holiday-snow').cloneNode(true);
    intro.prepend(snow);
    intro.showModal();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => { if (intro.open) intro.close(); }, reducedMotion ? 1500 : 4500);
    document.getElementById('holiday-intro-enter').addEventListener('click', () => intro.close());
    intro.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        intro.close();
      }
    });
    intro.addEventListener('close', () => clearTimeout(timer));
  }
  setInterval(updateHoliday, 60000);
})();
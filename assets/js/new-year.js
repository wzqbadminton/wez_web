(function () {
  'use strict';

  // Pomona is on Pacific Standard Time throughout this holiday period.
  const start = Date.parse('2026-12-26T00:00:00-08:00');
  const newYear = Date.parse('2027-01-01T00:00:00-08:00');
  const end = Date.parse('2027-01-08T00:00:00-08:00');
  const intro = document.getElementById('new-year-intro');
  const countdown = document.getElementById('new-year-countdown');
  const wishes = document.getElementById('new-year-wishes');
  let midnightTimer;

  function update() {
    clearTimeout(midnightTimer);
    const now = Date.now();
    const active = now >= start && now < end;
    document.body.classList.toggle('new-year', active);
    if (!active) {
      if (intro.open) intro.close();
      return;
    }

    const days = Math.ceil((newYear - now) / 86400000);
    countdown.hidden = days <= 0;
    wishes.hidden = days > 0;
    if (days > 0) {
      countdown.textContent = document.documentElement.lang === 'en'
        ? `${days} ${days === 1 ? 'day' : 'days'} until 2027`
        : `距离 2027 年还有 ${days} 天`;
    }
    midnightTimer = setTimeout(update, 86400000 - (now - start) % 86400000);
  }

  update();
  if (!document.body.classList.contains('new-year')) return;
  document.getElementById('lang-toggle').addEventListener('click', update);
  if (!location.hash && typeof intro.showModal === 'function') {
    intro.showModal();
    const timer = setTimeout(() => intro.close(), 4000);
    intro.addEventListener('close', () => clearTimeout(timer), { once: true });
  }
})();

/* main.js — runs on every page: mobile menu + footer year */
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');

  // Open or close the phone menu and keep aria attributes in sync
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  }

  // Keep the footer year current
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

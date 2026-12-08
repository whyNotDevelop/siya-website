/* theme.js — light / dark theme.
   Loaded in the <head> (no defer) so the saved theme is applied BEFORE the page paints: no flash.
   Default = light. The choice is saved in localStorage under the key "theme". */
(function () {
  const root = document.documentElement;
  const KEY = 'theme';

  // Read the saved choice (storage can be blocked, so never let it crash the page)
  function getSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  // Update the toggle buttons and the browser bar colour to match the theme
  function syncUI() {
    const dark = root.getAttribute('data-theme') === 'dark';
    document.querySelectorAll('.theme-toggle').forEach((btn) => {
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    const bg = getComputedStyle(root).getPropertyValue('--color-background').trim();
    if (meta && bg) meta.setAttribute('content', bg);   // colour comes from variables.css
  }

  // Switch theme instantly; save it only when the visitor chose it
  function setTheme(theme, save) {
    root.classList.add('no-transition');
    root.setAttribute('data-theme', theme);
    if (save) { try { localStorage.setItem(KEY, theme); } catch (e) { /* private mode: still works for this page */ } }
    syncUI();
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('no-transition')));
  }

  // 1) Apply now, before the first paint
  root.setAttribute('data-theme', getSaved() === 'dark' ? 'dark' : 'light');

  // 2) Tapping any toggle button flips the theme (works on every page, no reload)
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-toggle')) return;
    setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
  });

  // 3) Keep other open tabs in step
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) setTheme(e.newValue === 'dark' ? 'dark' : 'light', false);
  });

  // 4) Once the buttons exist, label them
  document.addEventListener('DOMContentLoaded', syncUI);
})();
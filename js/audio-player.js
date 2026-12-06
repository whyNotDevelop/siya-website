/* audio-player.js — one shared player for every [data-audio] link.
   The href is the audio file, so the links still work without JS.
   Only one demo plays at a time. Clicking the active one pauses it. */
(function () {
  const triggers = document.querySelectorAll('[data-audio]');
  if (!triggers.length) return;

  const audio = new Audio();          // not added to the page, so no browser controls or download menu
  audio.preload = 'none';             // load nothing until someone taps play
  let active = null;                  // the trigger currently loaded

  // Turn plain links into proper buttons for assistive tech
  triggers.forEach((t) => t.setAttribute('role', 'button'));

  // The player block (status message + progress bar) that a trigger belongs to
  const playerOf = (t) => t && t.closest('.player');

  // Refresh every button's state, label and the progress bar
  function sync() {
    const playing = !audio.paused;
    triggers.forEach((t) => {
      const on = playing && t === active;
      t.setAttribute('aria-pressed', String(on));
      const label = t.querySelector('.js-label');
      if (label) label.textContent = on ? 'Pause' : 'Play';
    });
  }

  function showError(show) {
    const status = playerOf(active) && playerOf(active).querySelector('.player__status');
    if (status) status.hidden = !show;
  }

  function resetBars() {
    document.querySelectorAll('.player__bar span').forEach((b) => { b.style.width = '0'; });
  }

  function toggle(trigger) {
    // Same demo: pause or resume
    if (trigger === active) {
      if (audio.paused) audio.play().catch(() => showError(true));
      else audio.pause();
      return;
    }
    // New demo: load it and play
    showError(false);
    resetBars();
    active = trigger;
    audio.src = trigger.getAttribute('href');
    audio.play().catch(() => showError(true));
    sync();
  }

  triggers.forEach((t) => {
    t.addEventListener('click', (e) => { e.preventDefault(); toggle(t); });
    // Links react to Enter by default; buttons also react to Space
    t.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); toggle(t); } });
  });

  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('ended', () => { resetBars(); sync(); });
  audio.addEventListener('error', () => { showError(true); sync(); });

  // Progress bar (only the hero player has one)
  audio.addEventListener('timeupdate', () => {
    const bar = playerOf(active) && playerOf(active).querySelector('.player__bar span');
    if (bar && audio.duration) bar.style.width = (audio.currentTime / audio.duration) * 100 + '%';
  });
})();
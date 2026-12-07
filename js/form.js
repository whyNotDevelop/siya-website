/* form.js — booking form without a backend.
   On submit it builds a WhatsApp message from the answers and opens WhatsApp.
   The number comes from the form's data-whatsapp attribute. */
(function () {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const success = document.getElementById('form-success');
  const waLink = document.getElementById('form-whatsapp-link');

  // Turn the form answers into a readable message (empty answers are skipped)
  function buildMessage() {
    const data = new FormData(form);
    const get = (key) => String(data.get(key) || '').trim();
    const lines = [
      "Hi Siya, I'd like to make a booking request.",
      '',
      'Name: ' + get('name'),
      'Phone / WhatsApp: ' + get('phone'),
      get('email') ? 'Email: ' + get('email') : null,
      'I want to book: ' + get('service'),
      get('project') ? 'Project: ' + get('project') : null
    ];
    return lines.filter((line) => line !== null).join('\n');   // drop skipped lines
  }

  // The browser has already checked the required fields before this runs
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(buildMessage());

    // Success message with a backup button, in case the pop-up is blocked
    waLink.href = url;
    success.hidden = false;
    success.focus();

    window.open(url, '_blank', 'noopener');
  });
})();
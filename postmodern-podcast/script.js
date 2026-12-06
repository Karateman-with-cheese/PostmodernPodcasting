/* Episode filtering and signup feedback */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

  // Functional enhancement: filter archive rows by topic and announce the result.
  const filter = document.querySelector('#episode-filter');
  if (filter) {
    const rows = [...document.querySelectorAll('.episode-table tbody tr')];
    const status = document.querySelector('#filter-status');
    filter.addEventListener('change', () => {
      const topic = filter.value;
      let shown = 0;
      rows.forEach((row) => {
        const visible = topic === 'all' || row.dataset.topic === topic;
        row.hidden = !visible;
        if (visible) shown += 1;
      });
      status.textContent = topic === 'all' ? 'Showing all episodes.' : `Showing ${shown} ${shown === 1 ? 'episode' : 'episodes'}.`;
    });
  }

  const form = document.querySelector('#signup-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = new FormData(form).get('email');
      document.querySelector('#form-message').textContent = `Thanks! ${email} looks ready to connect when a mailing-list service is added.`;
      form.reset();
    });
  }
});

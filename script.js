/* Episode filtering and signup feedback */

function updateFooterYear() {
  const yearNodes = document.querySelectorAll('[data-year]');
  yearNodes.forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

function filterEpisodes() {
  const filter = document.querySelector('#episode-filter');
  const status = document.querySelector('#filter-status');
  const rows = [...document.querySelectorAll('.episode-table tbody tr')];

  if (!filter || !status) return;

  const topic = filter.value;
  let shown = 0;

  rows.forEach((row) => {
    const visible = topic === 'all' || row.dataset.topic === topic;
    row.hidden = !visible;
    row.classList.toggle('is-hidden', !visible);
    if (visible) shown += 1;
  });

  status.textContent =
    topic === 'all'
      ? 'Showing all episodes.'
      : `Showing ${shown} ${shown === 1 ? 'episode' : 'episodes'}.`;
}

function handleSignupSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const message = document.querySelector('#form-message');
  const email = new FormData(form).get('email');

  if (message) {
    message.textContent = `Thanks! ${email} has been added to the mailing list.<br><small>*For demonstraitive purposes only. No mailing list is actually present</small>`;
  }
  form.reset();
}

function initSite() {
  updateFooterYear();

  const filter = document.querySelector('#episode-filter');
  if (filter) {
    filter.addEventListener('change', filterEpisodes);
  }

  const form = document.querySelector('#signup-form');
  if (form) {
    form.addEventListener('submit', handleSignupSubmit);
  }
}

document.addEventListener('DOMContentLoaded', initSite);

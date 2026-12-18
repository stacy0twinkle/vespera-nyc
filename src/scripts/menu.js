// Menu sections. Every dish is in the HTML (the full menu works without JS);
// this only shows one section at a time so the menu fits a screen.
function applyFilter(root, filter) {
  root.classList.toggle('is-filtered', filter !== 'all');
  root.querySelectorAll('.menu__tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  root.querySelectorAll('.menu__group').forEach((g) => {
    g.hidden = !(filter === 'all' || g.dataset.category === filter);
  });
}

export function initMenu() {
  const root = document.getElementById('menu');
  if (!root) return;
  const first = root.querySelector('.menu__tab');
  if (!first) return;
  applyFilter(root, first.dataset.filter);
  root.querySelector('.menu__tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.menu__tab');
    if (btn) applyFilter(root, btn.dataset.filter);
  });
  document.querySelectorAll('[data-menu-filter]').forEach((link) => {
    link.addEventListener('click', () => applyFilter(root, link.dataset.menuFilter));
  });
}

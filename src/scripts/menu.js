// Menu category filters. The menu itself is rendered at build time from src/data/menu.js;
// this script only toggles visibility (no HTML injection, no network requests).

function applyFilter(root, filter) {
  root.querySelectorAll('.menu__tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  root.querySelectorAll('.menu__group').forEach((g) => {
    const show = filter === 'all' || g.dataset.category === filter;
    g.hidden = !show;
    if (show) {
      // items in a newly shown group appear at once, then the group fades in gently
      g.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      g.classList.remove('is-entering');
      void g.offsetWidth;
      g.classList.add('is-entering');
    }
  });
}

export function initMenu() {
  const root = document.getElementById('menu');
  if (!root) return;

  let current = 'all';
  root.querySelector('.menu__tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.menu__tab');
    if (!btn || btn.dataset.filter === current) return;
    current = btn.dataset.filter;
    applyFilter(root, current);
  });
}

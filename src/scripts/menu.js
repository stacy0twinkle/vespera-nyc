// Menu: category filters + optional live data from a published Google Sheet (CSV).
import { initReveal } from './cinematic.js';
import { categories as defaultCategories } from '../data/menu.js';

const CSV_URL = (import.meta.env.PUBLIC_MENU_CSV_URL || '').trim();

const slug = (s) =>
  String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- CSV ---------- */
// RFC 4180-ish parser: quoted fields, escaped quotes, commas/newlines inside quotes.
export function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"') {
        if (text[i + 1] === '"') { field += '"'; i++; }
        else inQuotes = false;
      } else field += c;
    } else if (c === '"') inQuotes = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); rows.push(row); row = []; field = '';
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((v) => v.trim() !== ''));
}

const truthy = (v) => /^(true|yes|y|1|x|✓)$/i.test(String(v ?? '').trim());

export function rowsToMenu(rows) {
  if (rows.length < 2) return [];
  const header = rows[0].map((h) => slug(h).replace(/-/g, '_'));
  const col = (names) => header.findIndex((h) => names.includes(h));
  const idx = {
    category: col(['category', 'section']),
    name: col(['name', 'dish', 'item']),
    description: col(['description', 'desc', 'ingredients']),
    price: col(['price']),
    tags: col(['tags', 'dietary', 'labels']),
    special: col(['special', 'tonight_s_special', 'tonights_special']),
    soldOut: col(['sold_out', 'soldout', 'sold']),
  };
  if (idx.name < 0 || idx.category < 0) return [];
  const get = (r, k) => (idx[k] >= 0 ? (r[idx[k]] ?? '').trim() : '');

  return rows
    .slice(1)
    .map((r) => {
      const priceRaw = get(r, 'price').replace(/[^0-9.]/g, '');
      return {
        category: get(r, 'category'),
        name: get(r, 'name'),
        description: get(r, 'description'),
        price: priceRaw ? Number(priceRaw) : null,
        tags: get(r, 'tags').split(/[,;/ ]+/).map((t) => t.trim().toUpperCase()).filter(Boolean),
        special: truthy(get(r, 'special')),
        soldOut: truthy(get(r, 'soldOut')),
      };
    })
    .filter((i) => i.name && i.category);
}

/* ---------- Render (mirrors Menu.astro markup) ---------- */
function renderItem(item) {
  const tagTitle = (t) => (t === 'V' ? 'Vegetarian' : t === 'GF' ? 'Gluten-free' : t);
  const tags = item.tags.map((t) => `<abbr class="dish__tag" title="${esc(tagTitle(t))}">${esc(t)}</abbr>`).join('');
  const badge = item.soldOut
    ? '<span class="badge badge--sold">Sold Out</span>'
    : item.special
      ? '<span class="badge badge--special">Tonight’s Special</span>'
      : '';
  const price = item.price != null && !Number.isNaN(item.price) ? `$${item.price % 1 ? item.price.toFixed(2) : item.price}` : '';
  return `<li class="dish${item.soldOut ? ' is-sold-out' : ''}" data-reveal>
    <div class="dish__main">
      <div class="dish__title"><span class="dish__name">${esc(item.name)}</span>${tags}${badge}</div>
      ${item.description ? `<p class="dish__desc">${esc(item.description)}</p>` : ''}
    </div>
    <span class="dish__price">${esc(price)}</span>
  </li>`;
}

function renderMenu(list, items) {
  const order = [...defaultCategories];
  items.forEach((i) => { if (!order.includes(i.category)) order.push(i.category); });
  list.innerHTML = order
    .map((cat) => {
      const group = items.filter((i) => i.category === cat);
      if (!group.length) return '';
      return `<section class="menu__group" data-category="${slug(cat)}" aria-label="${esc(cat)}">
        <h3 class="menu__cat" data-reveal>${esc(cat)}</h3>
        <ul class="menu__items">${group.map(renderItem).join('')}</ul>
      </section>`;
    })
    .join('');
}

/* ---------- Filters ---------- */
function applyFilter(root, filter, animate) {
  root.querySelectorAll('.menu__tab').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
  root.querySelectorAll('.menu__group').forEach((g) => {
    const show = filter === 'all' || g.dataset.category === filter;
    g.hidden = !show;
    if (show && animate) {
      // already-filtered items should be visible instantly, then gently fade the group in
      g.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      g.classList.remove('is-entering');
      void g.offsetWidth;
      g.classList.add('is-entering');
    }
  });
}

export async function initMenu() {
  const root = document.getElementById('menu');
  const list = root?.querySelector('[data-menu-list]');
  if (!root || !list) return;

  let current = 'all';
  root.querySelector('.menu__tabs')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.menu__tab');
    if (!btn || btn.dataset.filter === current) return;
    current = btn.dataset.filter;
    applyFilter(root, current, true);
  });

  if (!CSV_URL) return;
  try {
    const res = await fetch(CSV_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = rowsToMenu(parseCSV(await res.text()));
    if (!items.length) throw new Error('No valid rows (need at least "category" and "name" columns)');
    renderMenu(list, items);
    applyFilter(root, current, false);
    initReveal(list);
  } catch (err) {
    console.warn('[Vespera] Could not load menu from Google Sheet, using default menu.', err);
  }
}

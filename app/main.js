// Deal finder app: hash routes, search and filters.
//   #/            the board, with search box, category chips, store /
//                 discount / sort controls
//   #/deal/<id>   one deal, with its full facts
//
// The board's filter state also lives in the hash query, so a filtered view
// is a link: #/?cat=Audio&min=50&sort=discount — the screenshots use that.
// Changing a control updates the hash with history.replaceState, which does
// not fire hashchange, so there is no render loop.
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from './data.js';
import { categories, deal, list, missing, stores } from './views.js';

const app = document.getElementById('app');

const state = { q: '', cat: 'All', store: 'All', minPct: 0, sort: 'discount' };

// Read the filter state from the hash query once, at startup. Later
// renders keep the in-memory state; the hash is only written back.
(function readQuery() {
  const at = location.hash.indexOf('?');
  if (at < 0) return;
  const qp = new URLSearchParams(location.hash.slice(at + 1));
  const cat = qp.get('cat');
  if (cat && (cat === 'All' || categories().includes(cat))) state.cat = cat;
  const store = qp.get('store');
  if (store && (store === 'All' || stores().includes(store))) state.store = store;
  const min = Number(qp.get('min'));
  if ([0, 25, 40, 50, 60].includes(min)) state.minPct = min;
  const sort = qp.get('sort');
  if (['discount', 'saving', 'low', 'high', 'name'].includes(sort)) state.sort = sort;
  const q = qp.get('q');
  if (q) state.q = q;
})();

function syncHash() {
  const qp = new URLSearchParams();
  if (state.cat !== 'All') qp.set('cat', state.cat);
  if (state.store !== 'All') qp.set('store', state.store);
  if (state.minPct !== 0) qp.set('min', String(state.minPct));
  if (state.sort !== 'discount') qp.set('sort', state.sort);
  if (state.q) qp.set('q', state.q);
  const query = qp.toString();
  history.replaceState(null, '', query ? `#/?${query}` : '#/');
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const html = deal(decodeURIComponent(match[1]));
    app.innerHTML = html === null ? missing() : html;
  } else {
    app.innerHTML = list(state);
    wire();
  }
  window.__shotReady = true;
}

function wire() {
  const q = document.getElementById('q');
  const store = document.getElementById('store');
  const minPct = document.getElementById('minPct');
  const sort = document.getElementById('sort');
  if (!q || !store || !minPct || !sort) return;
  q.addEventListener('input', () => {
    state.q = q.value;
    syncHash();
    refresh();
  });
  store.addEventListener('change', () => {
    state.store = store.value;
    syncHash();
    refresh();
  });
  minPct.addEventListener('change', () => {
    state.minPct = Number(minPct.value);
    syncHash();
    refresh();
  });
  sort.addEventListener('change', () => {
    state.sort = sort.value;
    syncHash();
    refresh();
  });
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.cat = chip.dataset.cat;
      syncHash();
      render();
    });
  });
  // Keep the search box focused after a re-render caused by typing.
  q.focus();
  q.setSelectionRange(q.value.length, q.value.length);
}

// Re-render only the grid and the count line while typing or changing a
// select, so the controls themselves (and the focus) stay put.
function refresh() {
  window.__shotReady = false;
  const next = list(state);
  const doc = new DOMParser().parseFromString(`<div>${next}</div>`, 'text/html');
  const grid = doc.querySelector('.grid, .empty');
  const count = doc.querySelector('.count');
  const oldGrid = app.querySelector('.grid, .empty');
  const oldCount = app.querySelector('.count');
  if (grid && oldGrid) oldGrid.replaceWith(grid);
  if (count && oldCount) oldCount.replaceWith(count);
  document.querySelectorAll('.chip').forEach((chip) => {
    chip.setAttribute('aria-pressed', String(chip.dataset.cat === state.cat));
  });
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();

// A tiny self-check for the console: the board must never render empty.
if (!deals.length) console.error('deal finder: no deals in data.js');

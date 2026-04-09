/* ── MINIMART PRODUCTS · products.js ── */

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const CATEGORIES = [
  { id:1, name:'Beverages',  emoji:'🥤', color:'var(--teal)',   count:42, desc:'Drinks, water, juice, soda' },
  { id:2, name:'Snacks',     emoji:'🍿', color:'var(--amber)',  count:38, desc:'Chips, crackers, biscuits'  },
  { id:3, name:'Dairy',      emoji:'🥛', color:'var(--purple)', count:19, desc:'Milk, yogurt, cheese'       },
  { id:4, name:'Household',  emoji:'🧴', color:'var(--blue)',   count:24, desc:'Cleaning and personal care' },
  { id:5, name:'Bakery',     emoji:'🍞', color:'var(--coral)',  count:15, desc:'Bread, cakes, pastries'     },
  { id:6, name:'Frozen',     emoji:'🧊', color:'var(--blue)',   count:11, desc:'Frozen meals, ice cream'    },
];

const PRODUCTS = [
  { id:1, name:'Mineral Water 500ml', sku:'8850001001', cat:'Beverages',  emoji:'💧', price:0.50, cost:0.25, abc:'A', qty:160, max:200, reorder:50, reorder_qty:200, status:'ok',       active:true  },
  { id:2, name:'Cola 325ml Can',      sku:'8850001002', cat:'Beverages',  emoji:'🥤', price:0.75, cost:0.40, abc:'A', qty:30,  max:120, reorder:30, reorder_qty:120, status:'low',      active:true  },
  { id:3, name:'Potato Chips 60g',    sku:'8850002001', cat:'Snacks',     emoji:'🥔', price:1.00, cost:0.55, abc:'B', qty:48,  max:80,  reorder:20, reorder_qty:80,  status:'ok',       active:true  },
  { id:4, name:'Fresh Milk 1L',       sku:'8850003001', cat:'Dairy',      emoji:'🥛', price:1.50, cost:0.90, abc:'A', qty:6,   max:60,  reorder:15, reorder_qty:60,  status:'critical', active:true  },
  { id:5, name:'Dish Soap 500ml',     sku:'8850004001', cat:'Household',  emoji:'🧴', price:2.00, cost:1.10, abc:'C', qty:28,  max:40,  reorder:10, reorder_qty:40,  status:'ok',       active:true  },
  { id:6, name:'Instant Noodles',     sku:'8850002004', cat:'Snacks',     emoji:'🍜', price:0.60, cost:0.30, abc:'A', qty:18,  max:100, reorder:30, reorder_qty:100, status:'low',      active:true  },
  { id:7, name:'Yogurt 200g',         sku:'8850003002', cat:'Dairy',      emoji:'🫙', price:0.90, cost:0.50, abc:'B', qty:24,  max:60,  reorder:20, reorder_qty:60,  status:'ok',       active:true  },
  { id:8, name:'Orange Juice 1L',     sku:'8850001005', cat:'Beverages',  emoji:'🍊', price:1.20, cost:0.70, abc:'B', qty:9,   max:50,  reorder:15, reorder_qty:50,  status:'low',      active:true  },
  { id:9, name:'Bread Loaf',          sku:'8850005001', cat:'Bakery',     emoji:'🍞', price:1.80, cost:1.00, abc:'A', qty:12,  max:40,  reorder:10, reorder_qty:40,  status:'ok',       active:true  },
  { id:10,'name':'Cheese Slices 200g',sku:'8850003005', cat:'Dairy',      emoji:'🧀', price:2.50, cost:1.40, abc:'B', qty:30,  max:40,  reorder:10, reorder_qty:40,  status:'ok',       active:true  },
  { id:11, name:'Energy Drink 250ml', sku:'8850001008', cat:'Beverages',  emoji:'⚡', price:1.50, cost:0.80, abc:'B', qty:0,   max:60,  reorder:20, reorder_qty:60,  status:'critical', active:false },
  { id:12, name:'Biscuits 200g',      sku:'8850002007', cat:'Snacks',     emoji:'🍪', price:0.80, cost:0.45, abc:'C', qty:55,  max:80,  reorder:20, reorder_qty:80,  status:'ok',       active:true  },
];

/* ══════════════════════════════════════════════
   STATE
══════════════════════════════════════════════ */
let state = {
  activeTab:    'list',
  filterCat:    'all',
  filterStatus: 'all',
  searchQuery:  '',
  sortCol:      'name',
  sortDir:      'asc',
  currentPage:  1,
  pageSize:     8,
  editingId:    null,
  selectedEmoji:'📦',
  lookupCode:   '',
};

/* ══════════════════════════════════════════════
   TAB SWITCHING
══════════════════════════════════════════════ */
function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.sub-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
  if (tab === 'list')       renderTable();
  if (tab === 'categories') renderCategories();
  if (tab === 'add')        initForm();
}

/* ══════════════════════════════════════════════
   PRODUCT LIST
══════════════════════════════════════════════ */
function getFiltered() {
  return PRODUCTS.filter(p => {
    const q = state.searchQuery.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.sku.includes(q) || p.cat.toLowerCase().includes(q);
    const matchCat    = state.filterCat === 'all' || p.cat === state.filterCat;
    const matchStatus = state.filterStatus === 'all' || p.status === state.filterStatus || (state.filterStatus === 'inactive' && !p.active);
    return matchSearch && matchCat && matchStatus;
  }).sort((a, b) => {
    let va = a[state.sortCol], vb = b[state.sortCol];
    if (typeof va === 'string') va = va.toLowerCase(), vb = vb.toLowerCase();
    return state.sortDir === 'asc' ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
  });
}

function renderTable() {
  const filtered = getFiltered();
  const total    = filtered.length;
  const start    = (state.currentPage - 1) * state.pageSize;
  const page     = filtered.slice(start, start + state.pageSize);
  const tbody    = document.getElementById('product-tbody');

  tbody.innerHTML = page.map(p => {
    const pct   = Math.round((p.qty / p.max) * 100);
    const color = p.status === 'critical' ? 'var(--coral)' : p.status === 'low' ? 'var(--amber)' : 'var(--teal)';
    const statusLabel = { ok:'OK', low:'LOW', critical:'CRITICAL' }[p.status] || p.status.toUpperCase();
    return `
    <tr onclick="openEdit(${p.id})">
      <td>
        <div class="td-product">
          <div class="td-thumb">${p.emoji}</div>
          <div class="td-name-wrap">
            <div class="td-name">${p.name}</div>
            <div class="td-sku">#${p.sku}</div>
          </div>
        </div>
      </td>
      <td><span class="cat-badge">${p.cat}</span></td>
      <td><span class="badge-abc ${p.abc.toLowerCase()}">${p.abc}</span></td>
      <td class="price-cell">$${p.price.toFixed(2)}</td>
      <td class="stock-cell">
        <div class="stock-numbers">
          <span class="stock-current" style="color:${color}">${p.qty}</span>
          <span class="stock-max">/ ${p.max}</span>
        </div>
        <div class="stock-bar-bg">
          <div class="stock-bar-fill" style="width:${pct}%;background:${color}"></div>
        </div>
      </td>
      <td><span class="status-badge status-${p.active ? p.status : 'inactive'}">${p.active ? statusLabel : 'INACTIVE'}</span></td>
      <td>
        <div class="action-cell">
          <div class="icon-action" title="Edit" onclick="event.stopPropagation();openEdit(${p.id})">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </div>
          <div class="icon-action" title="Barcode" onclick="event.stopPropagation();lookupBarcode('${p.sku}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><line x1="16" y1="16" x2="21" y2="21"/><line x1="21" y1="16" x2="16" y2="21"/></svg>
          </div>
          <div class="icon-action" title="Delete" onclick="event.stopPropagation();confirmDelete(${p.id})" style="color:var(--coral)">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
          </div>
        </div>
      </td>
    </tr>`;
  }).join('');

  // pagination
  const pages = Math.ceil(total / state.pageSize);
  document.getElementById('page-info').textContent = `Showing ${start+1}–${Math.min(start+state.pageSize, total)} of ${total} products`;
  const pgWrap = document.getElementById('page-btns');
  pgWrap.innerHTML =
    `<div class="page-btn" onclick="changePage(${state.currentPage-1})">
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="15 18 9 12 15 6"/></svg>
     </div>` +
    Array.from({length: pages}, (_,i) =>
      `<div class="page-btn ${i+1===state.currentPage?'active':''}" onclick="changePage(${i+1})">${i+1}</div>`
    ).join('') +
    `<div class="page-btn" onclick="changePage(${state.currentPage+1})">
       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="9 18 15 12 9 6"/></svg>
     </div>`;
}

function changePage(p) {
  const pages = Math.ceil(getFiltered().length / state.pageSize);
  if (p < 1 || p > pages) return;
  state.currentPage = p;
  renderTable();
}

function setSort(col) {
  if (state.sortCol === col) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
  else { state.sortCol = col; state.sortDir = 'asc'; }
  document.querySelectorAll('.sort-icon').forEach(el => {
    const c = el.dataset.col;
    el.className = 'sort-icon ' + (c === state.sortCol ? state.sortDir : 'none');
  });
  renderTable();
}

function setFilter(type, val) {
  if (type === 'cat')    state.filterCat    = val;
  if (type === 'status') state.filterStatus = val;
  state.currentPage = 1;
  document.querySelectorAll(`[data-filter="${type}"]`).forEach(el =>
    el.classList.toggle('active', el.dataset.val === val)
  );
  renderTable();
}

function handleSearch(val) {
  state.searchQuery  = val;
  state.currentPage  = 1;
  renderTable();
}

/* ══════════════════════════════════════════════
   ADD / EDIT FORM
══════════════════════════════════════════════ */
function initForm(id = null) {
  state.editingId = id;
  const p = id ? PRODUCTS.find(x => x.id === id) : null;

  document.getElementById('form-heading').textContent  = p ? 'Edit Product' : 'Add New Product';
  document.getElementById('f-name').value      = p?.name      || '';
  document.getElementById('f-sku').value       = p?.sku       || '';
  document.getElementById('f-price').value     = p?.price     || '';
  document.getElementById('f-cost').value      = p?.cost      || '';
  document.getElementById('f-cat').value       = p?.cat       || '';
  document.getElementById('f-reorder').value   = p?.reorder   || '';
  document.getElementById('f-reorderqty').value= p?.reorder_qty || '';
  document.getElementById('f-max').value       = p?.max       || '';
  document.getElementById('f-abc').value       = p?.abc       || 'A';

  const emoji = p?.emoji || '📦';
  state.selectedEmoji = emoji;
  document.getElementById('selected-emoji').textContent = emoji;
  document.querySelectorAll('.emoji-opt').forEach(el =>
    el.classList.toggle('selected', el.dataset.emoji === emoji)
  );

  document.getElementById('delete-btn').style.display = p ? 'flex' : 'none';
  updateStockPreview();
}

function selectEmoji(el, emoji) {
  state.selectedEmoji = emoji;
  document.getElementById('selected-emoji').textContent = emoji;
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
}

function generateSKU() {
  const cat = document.getElementById('f-cat').value || 'GEN';
  const prefix = { Beverages:'8850001', Snacks:'8850002', Dairy:'8850003', Household:'8850004', Bakery:'8850005', Frozen:'8850006' }[cat] || '8850009';
  const rand = String(Math.floor(Math.random() * 900) + 100);
  document.getElementById('f-sku').value = prefix + rand;
}

function updateStockPreview() {
  const qty     = parseInt(document.getElementById('f-max')?.value)      || 0;
  const reorder = parseInt(document.getElementById('f-reorder')?.value)  || 0;
  const rqty    = parseInt(document.getElementById('f-reorderqty')?.value) || 0;
  const price   = parseFloat(document.getElementById('f-price')?.value)  || 0;
  document.getElementById('prev-max').textContent      = qty   || '—';
  document.getElementById('prev-reorder').textContent  = reorder || '—';
  document.getElementById('prev-rqty').textContent     = rqty  || '—';
  document.getElementById('prev-value').textContent    = (qty && price) ? '$' + (qty * price).toFixed(2) : '—';
}

function saveProduct() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) { showToast('Product name is required', 'error'); return; }
  showToast(state.editingId ? 'Product updated successfully' : 'Product added successfully', 'success');
  setTimeout(() => switchTab('list'), 600);
}

function openEdit(id) {
  switchTab('add');
  setTimeout(() => initForm(id), 50);
}

function confirmDelete(id) {
  const p = PRODUCTS.find(x => x.id === id);
  document.getElementById('delete-modal-name').textContent = p?.name || 'this product';
  openModal('modal-delete');
}

/* ══════════════════════════════════════════════
   CATEGORIES
══════════════════════════════════════════════ */
function renderCategories() {
  const grid = document.getElementById('cat-grid');
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="cat-card animate-in" style="animation-delay:${CATEGORIES.indexOf(c) * .05}s">
      <div class="cat-actions">
        <div class="icon-action" onclick="event.stopPropagation();editCategory(${c.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="13" height="13"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </div>
      </div>
      <div class="cat-icon">${c.emoji}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} products</div>
      <div class="cat-bar" style="background:${c.color};opacity:.4"></div>
    </div>
  `).join('') + `
    <div class="cat-card add-new" onclick="openModal('modal-cat')">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Add Category</span>
    </div>
  `;
}

function editCategory(id) {
  const c = CATEGORIES.find(x => x.id === id);
  document.getElementById('modal-cat-title').textContent  = 'Edit Category';
  document.getElementById('cat-name-input').value  = c?.name  || '';
  document.getElementById('cat-desc-input').value  = c?.desc  || '';
  document.getElementById('cat-emoji-input').value = c?.emoji || '';
  openModal('modal-cat');
}

/* ══════════════════════════════════════════════
   BARCODE LOOKUP
══════════════════════════════════════════════ */
function lookupBarcode(code) {
  if (state.activeTab !== 'barcode') switchTab('barcode');
  setTimeout(() => {
    document.getElementById('barcode-input').value = code;
    doLookup(code);
  }, 80);
}

function doLookup(code) {
  code = code || document.getElementById('barcode-input').value.trim();
  if (!code) return;
  state.lookupCode = code;
  const p = PRODUCTS.find(x => x.sku === code);
  const resultEl  = document.getElementById('lookup-result-product');
  const emptyEl   = document.getElementById('lookup-empty');

  if (p) {
    const pct   = Math.round((p.qty / p.max) * 100);
    const color = p.status === 'critical' ? 'var(--coral)' : p.status === 'low' ? 'var(--amber)' : 'var(--teal)';
    document.getElementById('lk-emoji').textContent  = p.emoji;
    document.getElementById('lk-name').textContent   = p.name;
    document.getElementById('lk-meta').textContent   = p.cat + ' · #' + p.sku;
    document.getElementById('lk-qty').textContent    = p.qty;
    document.getElementById('lk-qty').style.color    = color;
    document.getElementById('lk-price').textContent  = '$' + p.price.toFixed(2);
    document.getElementById('lk-abc').textContent    = p.abc;
    document.getElementById('lk-reorder').textContent= p.reorder;
    resultEl.classList.add('show');
    emptyEl.style.display = 'none';
  } else {
    resultEl.classList.remove('show');
    emptyEl.style.display = 'flex';
    emptyEl.querySelector('p').textContent = `No product found for barcode "${code}"`;
  }
}

/* ══════════════════════════════════════════════
   MODAL
══════════════════════════════════════════════ */
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

/* ══════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.querySelector('.toast-msg').textContent = msg;
  t.className = `toast ${type}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ══════════════════════════════════════════════
   INIT
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderTable();

  // Click outside modal to close
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', e => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });
});
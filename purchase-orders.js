/* ── PURCHASE ORDERS · purchase-orders.js ── */

/* ══════════════════════════
   DEMO DATA
══════════════════════════ */
const SUPPLIERS = [
  { id:1, name:'Fresh Foods Co.',  contact:'Sok Dara',   phone:'012-111-222' },
  { id:2, name:'Metro Wholesale',  contact:'Chantha Ly', phone:'077-333-444' },
  { id:3, name:'Daily Supplies',   contact:'Ratha Kim',  phone:'098-555-666' },
];

const PRODUCTS_LIST = [
  { id:1, name:'Mineral Water 500ml', emoji:'💧', sku:'8850001001', cost:0.25 },
  { id:2, name:'Cola 325ml Can',      emoji:'🥤', sku:'8850001002', cost:0.40 },
  { id:3, name:'Potato Chips 60g',    emoji:'🥔', sku:'8850002001', cost:0.55 },
  { id:4, name:'Fresh Milk 1L',       emoji:'🥛', sku:'8850003001', cost:0.90 },
  { id:5, name:'Dish Soap 500ml',     emoji:'🧴', sku:'8850004001', cost:1.10 },
  { id:6, name:'Instant Noodles',     emoji:'🍜', sku:'8850002004', cost:0.30 },
  { id:7, name:'Yogurt 200g',         emoji:'🫙', sku:'8850003002', cost:0.50 },
  { id:8, name:'Orange Juice 1L',     emoji:'🍊', sku:'8850001005', cost:0.70 },
];

const PURCHASE_ORDERS = [
  {
    id:1, po_number:'PO-2026-041', supplier_id:1, supplier:'Fresh Foods Co.',
    order_date:'2026-04-03', expected_date:'2026-04-06', actual_date:'2026-04-06',
    status:'received', total:1240.00, notes:'Urgent restock for dairy section',
    items:[
      { product_id:4, name:'Fresh Milk 1L',       emoji:'🥛', sku:'8850003001', qty:200, received:200, cost:0.90 },
      { product_id:7, name:'Yogurt 200g',          emoji:'🫙', sku:'8850003002', qty:120, received:120, cost:0.50 },
      { product_id:2, name:'Cola 325ml Can',       emoji:'🥤', sku:'8850001002', qty:240, received:240, cost:0.40 },
      { product_id:1, name:'Mineral Water 500ml',  emoji:'💧', sku:'8850001001', qty:400, received:400, cost:0.25 },
    ]
  },
  {
    id:2, po_number:'PO-2026-042', supplier_id:2, supplier:'Metro Wholesale',
    order_date:'2026-04-07', expected_date:'2026-04-09', actual_date:null,
    status:'transit', total:2890.00, notes:'Weekly restock — snacks & beverages',
    items:[
      { product_id:3, name:'Potato Chips 60g',   emoji:'🥔', sku:'8850002001', qty:300, received:0, cost:0.55 },
      { product_id:6, name:'Instant Noodles',    emoji:'🍜', sku:'8850002004', qty:500, received:0, cost:0.30 },
      { product_id:8, name:'Orange Juice 1L',    emoji:'🍊', sku:'8850001005', qty:200, received:0, cost:0.70 },
      { product_id:5, name:'Dish Soap 500ml',    emoji:'🧴', sku:'8850004001', qty:150, received:0, cost:1.10 },
      { product_id:1, name:'Mineral Water 500ml',emoji:'💧', sku:'8850001001', qty:600, received:0, cost:0.25 },
      { product_id:2, name:'Cola 325ml Can',     emoji:'🥤', sku:'8850001002', qty:360, received:0, cost:0.40 },
      { product_id:7, name:'Yogurt 200g',        emoji:'🫙', sku:'8850003002', qty:180, received:0, cost:0.50 },
    ]
  },
  {
    id:3, po_number:'PO-2026-043', supplier_id:3, supplier:'Daily Supplies',
    order_date:'2026-04-08', expected_date:'2026-04-11', actual_date:null,
    status:'pending', total:580.00, notes:'',
    items:[
      { product_id:5, name:'Dish Soap 500ml',   emoji:'🧴', sku:'8850004001', qty:200, received:0, cost:1.10 },
      { product_id:3, name:'Potato Chips 60g',  emoji:'🥔', sku:'8850002001', qty:150, received:0, cost:0.55 },
      { product_id:6, name:'Instant Noodles',   emoji:'🍜', sku:'8850002004', qty:300, received:0, cost:0.30 },
    ]
  },
  {
    id:4, po_number:'PO-2026-039', supplier_id:1, supplier:'Fresh Foods Co.',
    order_date:'2026-04-01', expected_date:'2026-04-03', actual_date:'2026-04-04',
    status:'rejected', total:320.00, notes:'Batch expired on delivery — full rejection',
    items:[
      { product_id:4, name:'Fresh Milk 1L', emoji:'🥛', sku:'8850003001', qty:100, received:0, cost:0.90 },
      { product_id:7, name:'Yogurt 200g',   emoji:'🫙', sku:'8850003002', qty:80,  received:0, cost:0.50 },
    ]
  },
  {
    id:5, po_number:'PO-2026-038', supplier_id:2, supplier:'Metro Wholesale',
    order_date:'2026-03-28', expected_date:'2026-04-01', actual_date:'2026-04-01',
    status:'received', total:1750.00, notes:'',
    items:[
      { product_id:1, name:'Mineral Water 500ml', emoji:'💧', sku:'8850001001', qty:800, received:800, cost:0.25 },
      { product_id:3, name:'Potato Chips 60g',    emoji:'🥔', sku:'8850002001', qty:400, received:400, cost:0.55 },
      { product_id:6, name:'Instant Noodles',     emoji:'🍜', sku:'8850002004', qty:500, received:500, cost:0.30 },
      { product_id:8, name:'Orange Juice 1L',     emoji:'🍊', sku:'8850001005', qty:200, received:200, cost:0.70 },
      { product_id:2, name:'Cola 325ml Can',      emoji:'🥤', sku:'8850001002', qty:240, received:240, cost:0.40 },
    ]
  },
];

/* ══════════════════════════
   STATE
══════════════════════════ */
let state = {
  activeTab:    'list',
  filterStatus: 'all',
  searchQuery:  '',
  selectedPO:   null,
  createItems:  [{ product_id:'', qty:1, cost:0 }],
};

const STATUS_LABELS = { pending:'PENDING', transit:'IN TRANSIT', received:'RECEIVED', rejected:'REJECTED', cancelled:'CANCELLED' };
const STATUS_ICONS  = {
  pending:   '⏳', transit: '🚚', received: '✅', rejected: '❌', cancelled: '🚫'
};

/* ══════════════════════════
   TAB SWITCHING
══════════════════════════ */
function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.sub-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tab));
  if (tab === 'list')    renderPOList();
  if (tab === 'create')  initCreateForm();
  if (tab === 'receive') renderReceivePanel();
}

/* ══════════════════════════
   PO LIST
══════════════════════════ */
function getFiltered() {
  return PURCHASE_ORDERS.filter(po => {
    const q = state.searchQuery.toLowerCase();
    const matchSearch = !q || po.po_number.toLowerCase().includes(q) || po.supplier.toLowerCase().includes(q);
    const matchStatus = state.filterStatus === 'all' || po.status === state.filterStatus;
    return matchSearch && matchStatus;
  });
}

function renderPOList() {
  const filtered = getFiltered();
  const list = document.getElementById('po-card-list');
  list.innerHTML = filtered.map((po, i) => `
    <div class="po-card ${state.selectedPO?.id === po.id ? 'selected' : ''}"
         style="animation-delay:${i * .05}s"
         onclick="selectPO(${po.id})">
      <div class="po-card-top">
        <div>
          <div class="po-number">${po.po_number}</div>
          <div class="po-supplier">${po.supplier}</div>
        </div>
        <span class="po-status ${po.status}">${STATUS_LABELS[po.status]}</span>
      </div>
      <div class="po-card-meta">
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Ordered ${formatDate(po.order_date)}
        </span>
        <span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Expected ${formatDate(po.expected_date)}
        </span>
        <span>${po.items.length} items</span>
      </div>
      <div class="po-card-bottom">
        <span class="po-total">$${po.total.toFixed(2)}</span>
        <span class="po-items-count">${po.items.length} line items</span>
      </div>
    </div>
  `).join('');

  // update detail panel
  if (state.selectedPO) {
    const fresh = PURCHASE_ORDERS.find(p => p.id === state.selectedPO.id);
    if (fresh) renderDetail(fresh);
  }
}

function selectPO(id) {
  const po = PURCHASE_ORDERS.find(p => p.id === id);
  state.selectedPO = po;
  renderDetail(po);
  renderPOList();
}

function renderDetail(po) {
  const panel = document.getElementById('detail-panel-content');
  const empty  = document.getElementById('detail-empty');
  panel.style.display = 'block';
  empty.style.display  = 'none';

  // progress steps
  const steps = ['Ordered', 'Approved', 'In Transit', 'Received'];
  const stepIdx = { pending:0, transit:2, received:3, rejected:1, cancelled:1 }[po.status] ?? 0;
  const progressHtml = steps.map((s, i) => `
    ${i > 0 ? `<div class="progress-line ${i <= stepIdx ? 'done' : ''}"></div>` : ''}
    <div class="progress-step">
      <div class="progress-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'active' : 'pending'}">
        ${i < stepIdx ? '✓' : i+1}
      </div>
      <div class="progress-label">${s}</div>
    </div>
  `).join('');

  // items table
  const itemsHtml = po.items.map(item => `
    <tr>
      <td><span class="item-emoji">${item.emoji}</span><div class="item-name">${item.name}</div><div class="item-sku">#${item.sku}</div></td>
      <td class="item-qty">${item.qty}</td>
      <td class="item-qty" style="color:${item.received === item.qty ? 'var(--green)' : item.received > 0 ? 'var(--amber)' : 'var(--muted)'}">${item.received}</td>
      <td class="item-cost">$${item.cost.toFixed(2)}</td>
      <td class="item-total">$${(item.qty * item.cost).toFixed(2)}</td>
    </tr>
  `).join('');

  // action buttons
  const actionsHtml = `
    ${po.status === 'transit' ? `<button class="btn btn-success" onclick="switchTab('receive')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>Receive Goods</button>` : ''}
    ${po.status === 'pending' ? `<button class="btn btn-amber" onclick="showToast('PO approved — awaiting shipment','success')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg>Approve PO</button>` : ''}
    ${po.status === 'pending' ? `<button class="btn btn-danger" onclick="openModal('modal-cancel')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>Cancel</button>` : ''}
    <button class="btn btn-ghost" onclick="printPO(${po.id})"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="14" height="14"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>Print PO</button>
  `;

  panel.innerHTML = `
    <div class="detail-header">
      <div class="detail-po-num">${po.po_number}</div>
      <div class="detail-po-sub">${po.supplier} · Created ${formatDate(po.order_date)}</div>
      <div class="detail-actions">${actionsHtml}</div>
    </div>

    <div class="detail-section">
      <div class="detail-section-title">Order Progress</div>
      <div class="po-progress">${progressHtml}</div>
    </div>

    <div class="detail-section">
      <div class="detail-section-title">Order Details</div>
      <div class="detail-row"><span class="detail-label">Supplier</span><span class="detail-value">${po.supplier}</span></div>
      <div class="detail-row"><span class="detail-label">Order date</span><span class="detail-value">${formatDate(po.order_date)}</span></div>
      <div class="detail-row"><span class="detail-label">Expected</span><span class="detail-value">${formatDate(po.expected_date)}</span></div>
      <div class="detail-row"><span class="detail-label">Delivered</span><span class="detail-value">${po.actual_date ? formatDate(po.actual_date) : '—'}</span></div>
      <div class="detail-row"><span class="detail-label">Status</span><span class="po-status ${po.status}" style="font-size:10px">${STATUS_LABELS[po.status]}</span></div>
      ${po.notes ? `<div class="detail-row"><span class="detail-label">Notes</span><span class="detail-value" style="max-width:200px;text-align:right;font-family:var(--font);font-weight:400;color:var(--dim)">${po.notes}</span></div>` : ''}
    </div>

    <div class="detail-section">
      <div class="detail-section-title">Line Items</div>
      <table class="po-items-table">
        <thead>
          <tr><th>Product</th><th>Ordered</th><th>Received</th><th>Unit cost</th><th>Subtotal</th></tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>
    </div>

    <div class="detail-section" style="background:var(--teal-dim);border-top:1px solid rgba(0,212,160,.2)">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:13px;font-weight:700">Total Order Value</span>
        <span style="font-size:18px;font-weight:700;font-family:var(--mono);color:var(--teal)">$${po.total.toFixed(2)}</span>
      </div>
    </div>
  `;
}

/* ══════════════════════════
   CREATE PO FORM
══════════════════════════ */
function initCreateForm() {
  state.createItems = [{ product_id:'', qty:1, cost:0 }];
  renderCreateItems();
  updateOrderSummary();
}

function renderCreateItems() {
  const wrap = document.getElementById('create-items-wrap');
  wrap.innerHTML = state.createItems.map((item, i) => `
    <div class="item-row" style="animation-delay:${i*.05}s">
      <select class="field-select" onchange="updateItem(${i},'product_id',this.value)">
        <option value="">Select product…</option>
        ${PRODUCTS_LIST.map(p => `<option value="${p.id}" ${item.product_id == p.id ? 'selected' : ''}>${p.emoji} ${p.name}</option>`).join('')}
      </select>
      <input class="field-input" type="number" min="1" placeholder="Qty"
        value="${item.qty}" onchange="updateItem(${i},'qty',this.value)">
      <input class="field-input" type="number" step="0.01" placeholder="Unit cost $"
        value="${item.cost || ''}" onchange="updateItem(${i},'cost',this.value)">
      <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--teal);text-align:right;padding:0 4px">
        $${((item.qty || 0) * (item.cost || 0)).toFixed(2)}
      </div>
      <div class="remove-item" onclick="removeItem(${i})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </div>
    </div>
  `).join('');
  updateOrderSummary();
}

function updateItem(idx, field, val) {
  state.createItems[idx][field] = field === 'product_id' ? val : parseFloat(val) || 0;
  if (field === 'product_id' && val) {
    const p = PRODUCTS_LIST.find(x => x.id == val);
    if (p) state.createItems[idx].cost = p.cost;
  }
  renderCreateItems();
}

function addItem() {
  state.createItems.push({ product_id:'', qty:1, cost:0 });
  renderCreateItems();
}

function removeItem(idx) {
  if (state.createItems.length === 1) return;
  state.createItems.splice(idx, 1);
  renderCreateItems();
}

function updateOrderSummary() {
  const items    = state.createItems.filter(i => i.product_id && i.qty && i.cost);
  const subtotal = items.reduce((s, i) => s + i.qty * i.cost, 0);
  const tax      = subtotal * 0.10;
  const total    = subtotal + tax;

  document.getElementById('sum-items').textContent    = items.length;
  document.getElementById('sum-subtotal').textContent = '$' + subtotal.toFixed(2);
  document.getElementById('sum-tax').textContent      = '$' + tax.toFixed(2);
  document.getElementById('sum-total').textContent    = '$' + total.toFixed(2);
}

function submitCreatePO() {
  const supplier  = document.getElementById('new-supplier').value;
  const items     = state.createItems.filter(i => i.product_id && i.qty);
  if (!supplier)    { showToast('Please select a supplier', 'error'); return; }
  if (!items.length){ showToast('Please add at least one item', 'error'); return; }
  showToast('Purchase order PO-2026-044 created successfully!', 'success');
  setTimeout(() => switchTab('list'), 700);
}

/* ══════════════════════════
   RECEIVE PANEL
══════════════════════════ */
function renderReceivePanel() {
  const po   = state.selectedPO || PURCHASE_ORDERS.find(p => p.status === 'transit');
  const wrap = document.getElementById('receive-items-wrap');
  if (!po) { wrap.innerHTML = '<p style="color:var(--muted);font-size:13px;padding:20px">No purchase order in transit. Select a PO with status IN TRANSIT first.</p>'; return; }

  document.getElementById('receive-po-label').textContent  = po.po_number;
  document.getElementById('receive-sup-label').textContent = po.supplier;

  wrap.innerHTML = po.items.map((item, i) => `
    <div class="receive-item-card" style="animation-delay:${i*.06}s">
      <div class="receive-item-top">
        <div class="receive-emoji">${item.emoji}</div>
        <div>
          <div class="receive-name">${item.name}</div>
          <div class="receive-sku">#${item.sku} · Ordered: ${item.qty} units</div>
        </div>
        <div style="margin-left:auto">
          <span class="po-status received" style="font-size:10px">ORDERED: ${item.qty}</span>
        </div>
      </div>
      <div class="receive-fields">
        <div class="receive-field">
          <div class="receive-label">Qty received</div>
          <input class="field-input" type="number" id="recv-qty-${i}" value="${item.qty}" min="0" max="${item.qty}" style="font-family:var(--mono);font-weight:600">
        </div>
        <div class="receive-field">
          <div class="receive-label">Expiry date</div>
          <input class="field-input" type="date" id="recv-exp-${i}" style="font-family:var(--mono)">
        </div>
        <div class="receive-field">
          <div class="receive-label">Location</div>
          <select class="field-select" id="recv-loc-${i}" style="padding:10px 10px;font-size:12px">
            <option value="backroom">Backroom</option>
            <option value="shelf">Shelf</option>
          </select>
        </div>
      </div>
      <label class="receive-check" id="recv-check-${i}" onclick="toggleReject(${i})">
        <input type="checkbox" id="recv-reject-${i}">
        Accept this batch
      </label>
    </div>
  `).join('');

  // right side summary
  document.getElementById('recv-summary-items').textContent = po.items.length;
  document.getElementById('recv-summary-total').textContent = '$' + po.total.toFixed(2);
}

function toggleReject(i) {
  const chk   = document.getElementById(`recv-reject-${i}`);
  const label = document.getElementById(`recv-check-${i}`);
  chk.checked = !chk.checked;
  label.classList.toggle('rejected', !chk.checked);
  label.querySelector('span') && (label.querySelector('span').textContent = chk.checked ? 'Accept this batch' : 'Mark as rejected');
  if (!label.querySelector('span')) {
    label.innerHTML = `<input type="checkbox" id="recv-reject-${i}" ${chk.checked ? 'checked' : ''}> ${chk.checked ? 'Accept this batch' : 'Mark as rejected'}`;
  }
}

function confirmReceive() {
  showToast('Goods received and stock updated!', 'success');
  setTimeout(() => switchTab('list'), 700);
}

/* ══════════════════════════
   FILTER + SEARCH
══════════════════════════ */
function setFilter(val) {
  state.filterStatus = val;
  document.querySelectorAll('[data-filter]').forEach(el =>
    el.classList.toggle('active', el.dataset.filter === val)
  );
  renderPOList();
}

function handleSearch(val) {
  state.searchQuery = val;
  renderPOList();
}

/* ══════════════════════════
   MODAL
══════════════════════════ */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

/* ══════════════════════════
   TOAST
══════════════════════════ */
function showToast(msg, type = 'success') {
  const t   = document.getElementById('toast');
  const dot = t.querySelector('.toast-dot');
  t.querySelector('.toast-msg').textContent = msg;
  dot.style.background = type === 'error' ? 'var(--coral)' : 'var(--teal)';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

/* ══════════════════════════
   UTILS
══════════════════════════ */
function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day:'2-digit', month:'short', year:'numeric' });
}

function printPO(id) {
  showToast('Preparing PO for print…', 'success');
}

/* ══════════════════════════
   INIT
══════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  renderPOList();
  document.querySelectorAll('.modal-backdrop').forEach(b => {
    b.addEventListener('click', e => { if (e.target === b) b.classList.remove('open'); });
  });

  // live summary update on create form
  document.addEventListener('input', e => {
    if (e.target.closest('#panel-create')) updateOrderSummary();
  });

  // live date/time
  function tick() {
    const el = document.getElementById('current-datetime');
    if (!el) return;
    const now = new Date();
    const days = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    el.textContent = `${days[now.getDay()]}, ${String(now.getDate()).padStart(2,'0')} ${months[now.getMonth()]} ${now.getFullYear()} · ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  }
  tick(); setInterval(tick, 60000);
});
const STORAGE_KEY = 'wearline_spaceship_data_v3';
const THEME_KEY = 'wearline_spaceship_theme';
const LANG_KEY = 'wearline_spaceship_lang';

const I18N = {
  sv: {
    appTitle: 'Wearline SpaceShip',
    appSubtitle: 'Underhålls- & statusuppföljning',
    printBtn: 'Skriv ut / PDF',
    resetDemo: 'Återställ demo',
    exportJson: 'Exportera JSON',
    exportCsv: 'Exportera CSV',
    importJson: 'Importera JSON',
    addNew: '+ Ny enhet',
    kpiTotal: 'Totalt antal enheter',
    kpiAction: 'Kräver åtgärd',
    kpiCritical: 'Kritisk status',
    kpiOk: 'Klara / OK',
    chartTitle: 'Statusfördelning',
    calcTitle: 'Marginalkalkylator',
    calcCurrent: 'Nuvarande timmar/cykler',
    calcLimit: 'Maxgräns (underhåll)',
    calcRate: 'Snitt per dag',
    checklistTitle: 'Checklistor',
    searchPlaceholder: 'Sök namn, ansvarig, tagg... (/)',
    allCategories: 'Alla kategorier',
    allStatuses: 'Alla statusar',
    statusWarn: 'Varning',
    statusCritical: 'Kritisk',
    sortName: 'Sortera: Namn',
    sortUsage: 'Sortera: Slitage (högst först)',
    sortUpdated: 'Sortera: Senast uppdaterad',
    viewTable: 'Tabell',
    viewGroup: 'Kategorier',
    undoBtn: 'Ångra',
    unitsTitle: 'Enheter & Underhållslogg',
    colName: 'Namn',
    colCategory: 'Kategori',
    colOwner: 'Ansvarig',
    colStatus: 'Status (klicka)',
    colProgress: 'Slitage / Gräns',
    colQuickLog: 'Snabb-logg',
    colTags: 'Taggar',
    colActions: 'Åtgärder',
    logTitle: 'Aktivitetslogg',
    clearLog: 'Rensa logg',
    fieldCurrent: 'Nuvarande värde',
    fieldLimit: 'Maxgräns',
    fieldNotes: 'Anteckningar',
    cancel: 'Avbryt',
    save: 'Spara',
    close: 'Stäng'
  },
  en: {
    appTitle: 'Wearline SpaceShip',
    appSubtitle: 'Maintenance & Status Tracker',
    printBtn: 'Print / PDF',
    resetDemo: 'Reset demo',
    exportJson: 'Export JSON',
    exportCsv: 'Export CSV',
    importJson: 'Import JSON',
    addNew: '+ New Unit',
    kpiTotal: 'Total Units',
    kpiAction: 'Action Needed',
    kpiCritical: 'Critical Status',
    kpiOk: 'Ready / OK',
    chartTitle: 'Status Distribution',
    calcTitle: 'Margin Calculator',
    calcCurrent: 'Current hours/cycles',
    calcLimit: 'Max limit (service)',
    calcRate: 'Average per day',
    checklistTitle: 'Checklists',
    searchPlaceholder: 'Search name, owner, tag... (/)',
    allCategories: 'All categories',
    allStatuses: 'All statuses',
    statusWarn: 'Warning',
    statusCritical: 'Critical',
    sortName: 'Sort: Name',
    sortUsage: 'Sort: Wear (highest first)',
    sortUpdated: 'Sort: Last updated',
    viewTable: 'Table',
    viewGroup: 'Categories',
    undoBtn: 'Undo',
    unitsTitle: 'Units & Maintenance Log',
    colName: 'Name',
    colCategory: 'Category',
    colOwner: 'Owner',
    colStatus: 'Status (click)',
    colProgress: 'Wear / Limit',
    colQuickLog: 'Quick Log',
    colTags: 'Tags',
    colActions: 'Actions',
    logTitle: 'Activity Log',
    clearLog: 'Clear log',
    fieldCurrent: 'Current value',
    fieldLimit: 'Max limit',
    fieldNotes: 'Notes',
    cancel: 'Cancel',
    save: 'Save',
    close: 'Close'
  }
};

const DEFAULT_STATE = {
  items: [
    {
      id: 'u1',
      name: 'Huvudmotor A1',
      category: 'Farkost',
      owner: 'Anna Lind',
      status: 'Varning',
      current: 420,
      limit: 500,
      tags: ['motor', 'service'],
      notes: 'Planerad inspektion vid 450h. Kontrollera kylslinga.',
      updatedAt: new Date().toISOString()
    },
    {
      id: 'u2',
      name: 'Navigationsdator Core',
      category: 'System',
      owner: 'Erik Berg',
      status: 'OK',
      current: 120,
      limit: 1000,
      tags: ['elektronik', 'firmware'],
      notes: 'Senaste patch installerad och verifierad.',
      updatedAt: new Date().toISOString()
    },
    {
      id: 'u3',
      name: 'Syresystem Reserv',
      category: 'Säkerhet',
      owner: 'Maja Holm',
      status: 'Kritisk',
      current: 96,
      limit: 100,
      tags: ['säkerhet', 'prioritet'],
      notes: 'Filterbyte krävs omgående före nästa start.',
      updatedAt: new Date().toISOString()
    },
    {
      id: 'u4',
      name: 'Lastlucka Hydralik',
      category: 'Logistik',
      owner: 'Oskar Sjö',
      status: 'OK',
      current: 40,
      limit: 200,
      tags: ['hydraulik'],
      notes: 'Smörjning utförd förra veckan.',
      updatedAt: new Date().toISOString()
    }
  ],
  checklists: {
    pre: [
      { id: 'pre1', text: 'Kontrollera kritiska varningar', done: false },
      { id: 'pre2', text: 'Verifiera backup-export (JSON)', done: false },
      { id: 'pre3', text: 'Bekräfta bränsle- & syrenivåer', done: true },
      { id: 'pre4', text: 'Signera driftlogg före start', done: false }
    ],
    during: [
      { id: 'dur1', text: 'Logga timmar/cykler via snabb-logg', done: false },
      { id: 'dur2', text: 'Övervaka temperatur & tryck', done: false },
      { id: 'dur3', text: 'Rapportera avvikelser direkt', done: false }
    ],
    post: [
      { id: 'post1', text: 'Säkerställ att alla enheter är nedstängda', done: false },
      { id: 'post2', text: 'Exportera slutrapport (CSV/PDF)', done: false },
      { id: 'post3', text: 'Planera kommande serviceåtgärder', done: false }
    ]
  },
  logs: [
    { text: 'Wearline SpaceShip v2 initierad', time: new Date().toLocaleTimeString('sv-SE') }
  ]
};

let state = loadState();
let historyStack = [];
let lang = localStorage.getItem(LANG_KEY) || 'sv';
let viewMode = 'table';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return JSON.parse(raw);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function pushUndo() {
  historyStack.push(JSON.stringify(state));
  if (historyStack.length > 25) historyStack.shift();
  document.getElementById('undoBtn').disabled = historyStack.length === 0;
}

function addLog(text) {
  state.logs.unshift({
    text,
    time: new Date().toLocaleTimeString('sv-SE')
  });
  if (state.logs.length > 80) state.logs.pop();
}

function autoStatus(current, limit) {
  const pct = (current / Math.max(limit, 1)) * 100;
  if (pct >= 90) return 'Kritisk';
  if (pct >= 70) return 'Varning';
  return 'OK';
}

function applyLang() {
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
}

function renderKPIs() {
  const total = state.items.length;
  const ok = state.items.filter(i => i.status === 'OK').length;
  const warn = state.items.filter(i => i.status === 'Varning').length;
  const crit = state.items.filter(i => i.status === 'Kritisk').length;

  document.getElementById('kpiTotal').textContent = total;
  document.getElementById('kpiOk').textContent = ok;
  document.getElementById('kpiAction').textContent = warn + crit;
  document.getElementById('kpiCritical').textContent = crit;
}

function renderChart() {
  const wrap = document.getElementById('statusChart');
  const counts = {
    OK: state.items.filter(i => i.status === 'OK').length,
    Varning: state.items.filter(i => i.status === 'Varning').length,
    Kritisk: state.items.filter(i => i.status === 'Kritisk').length
  };
  const total = Math.max(state.items.length, 1);
  const colors = { OK: '#22c55e', Varning: '#f59e0b', Kritisk: '#ef4444' };
  const radius = 36;
  const circ = 2 * Math.PI * radius;
  let offset = 0;

  const circles = Object.entries(counts).map(([k, v]) => {
    const len = (v / total) * circ;
    const svg = `<circle cx="50" cy="50" r="${radius}" fill="transparent" stroke="${colors[k]}" stroke-width="14" stroke-dasharray="${len} ${circ}" stroke-dashoffset="${-offset}" />`;
    offset += len;
    return svg;
  }).join('');

  wrap.innerHTML = `
    <svg width="100" height="100" viewBox="0 0 100 100" style="transform: rotate(-90deg)">
      <circle cx="50" cy="50" r="${radius}" fill="transparent" stroke="rgba(148,163,184,0.2)" stroke-width="14" />
      ${circles}
    </svg>
    <div class="chart-legend">
      ${Object.entries(counts).map(([k, v]) => `
        <div class="legend-row">
          <span class="legend-dot" style="background:${colors[k]}"></span>
          <span>${k}: <strong>${v}</strong></span>
        </div>
      `).join('')}
    </div>
  `;
}

function renderChecklist() {
  const key = document.getElementById('checklistSelect').value;
  const items = state.checklists[key] || [];
  const ul = document.getElementById('checklist');
  ul.innerHTML = items.map(c => `
    <li>
      <label>
        <input type="checkbox" data-check-key="${key}" data-check-id="${c.id}" ${c.done ? 'checked' : ''} />
        <span>${c.text}</span>
      </label>
    </li>
  `).join('');
}

function getFilteredItems() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('filterCategory').value;
  const st = document.getElementById('filterStatus').value;
  const sort = document.getElementById('sortSelect').value;

  let list = state.items.filter(item => {
    const matchCat = cat === 'ALL' || item.category === cat;
    const matchSt = st === 'ALL' || item.status === st;
    const haystack = [item.name, item.owner, item.category, item.notes, ...(item.tags || [])].join(' ').toLowerCase();
    const matchQ = !q || haystack.includes(q);
    return matchCat && matchSt && matchQ;
  });

  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === 'usage_desc') list.sort((a, b) => (b.current / b.limit) - (a.current / a.limit));
  if (sort === 'updated_desc') list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  return list;
}

function renderTableAndGroups() {
  const list = getFilteredItems();
  document.getElementById('countBadge').textContent = list.length;

  const tableView = document.getElementById('tableView');
  const groupedView = document.getElementById('groupedView');
  tableView.classList.toggle('hidden', viewMode !== 'table');
  groupedView.classList.toggle('hidden', viewMode !== 'group');

  document.getElementById('viewTableBtn').className = viewMode === 'table' ? 'btn btn-sm btn-secondary' : 'btn btn-sm btn-ghost';
  document.getElementById('viewGroupBtn').className = viewMode === 'group' ? 'btn btn-sm btn-secondary' : 'btn btn-sm btn-ghost';

  // Render Table
  const tbody = document.getElementById('itemsBody');
  tbody.innerHTML = list.map(item => {
    const pct = Math.min(100, Math.round((item.current / Math.max(item.limit, 1)) * 100));
    const color = pct >= 90 ? '#ef4444' : pct >= 70 ? '#f59e0b' : '#22c55e';
    const tags = (item.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
    return `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.category}</td>
        <td>${item.owner || '-'}</td>
        <td>
          <button class="pill pill-${item.status}" data-action="cycle-status" data-id="${item.id}" title="Klicka för att byta status">${item.status}</button>
        </td>
        <td>
          <div class="progress"><div style="width:${pct}%;background:${color}"></div></div>
          <small>${item.current} / ${item.limit} (${pct}%)</small>
        </td>
        <td class="no-print">
          <div class="quick-log">
            <button class="btn btn-sm btn-secondary" data-action="inc" data-step="1" data-id="${item.id}">+1</button>
            <button class="btn btn-sm btn-secondary" data-action="inc" data-step="5" data-id="${item.id}">+5</button>
            <button class="btn btn-sm btn-secondary" data-action="inc" data-step="10" data-id="${item.id}">+10</button>
          </div>
        </td>
        <td>${tags || '-'}</td>
        <td class="no-print">
          <div class="actions-cell">
            <button class="btn btn-sm btn-ghost" data-action="detail" data-id="${item.id}" title="Detaljer">👁</button>
            <button class="btn btn-sm btn-ghost" data-action="edit" data-id="${item.id}" title="Redigera">✎</button>
            <button class="btn btn-sm btn-ghost" data-action="clone" data-id="${item.id}" title="Duplicera">⧉</button>
            <button class="btn btn-sm btn-ghost" data-action="delete" data-id="${item.id}" title="Ta bort">🗑</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  // Render Grouped Categories
  const cats = ['Farkost', 'System', 'Säkerhet', 'Logistik'];
  groupedView.innerHTML = cats.map(cat => {
    const items = list.filter(i => i.category === cat);
    return `
      <div class="group-col">
        <div class="group-head">
          <span>${cat}</span>
          <span class="badge">${items.length}</span>
        </div>
        ${items.length ? items.map(item => {
          const pct = Math.min(100, Math.round((item.current / Math.max(item.limit, 1)) * 100));
          const color = pct >= 90 ? '#ef4444' : pct >= 70 ? '#f59e0b' : '#22c55e';
          return `
            <div class="unit-card">
              <div class="unit-card-top">
                <strong>${item.name}</strong>
                <button class="pill pill-${item.status}" data-action="cycle-status" data-id="${item.id}">${item.status}</button>
              </div>
              <small>${item.owner || '-'} • ${item.current}/${item.limit} (${pct}%)</small>
              <div class="progress" style="width:100%"><div style="width:${pct}%;background:${color}"></div></div>
              <div class="actions-cell no-print">
                <button class="btn btn-sm btn-secondary" data-action="inc" data-step="1" data-id="${item.id}">+1</button>
                <button class="btn btn-sm btn-secondary" data-action="inc" data-step="5" data-id="${item.id}">+5</button>
                <button class="btn btn-sm btn-ghost" data-action="detail" data-id="${item.id}">👁</button>
                <button class="btn btn-sm btn-ghost" data-action="edit" data-id="${item.id}">✎</button>
              </div>
            </div>
          `;
        }).join('') : '<small style="color:var(--muted)">Inga enheter</small>'}
      </div>
    `;
  }).join('');
}

function renderLogs() {
  const ul = document.getElementById('activityLog');
  ul.innerHTML = state.logs.map(l => `
    <li><span>${l.text}</span><span class="activity-time">${l.time}</span></li>
  `).join('');
}

function renderCalc() {
  const cur = Number(document.getElementById('calcCurrent').value) || 0;
  const lim = Math.max(1, Number(document.getElementById('calcLimit').value) || 1);
  const rate = Math.max(0.1, Number(document.getElementById('calcRate').value) || 0.1);
  const rem = lim - cur;
  const days = Math.max(0, rem / rate).toFixed(1);
  const el = document.getElementById('calcResult');
  el.innerHTML = rem <= 0
    ? `<strong class="text-danger">Gräns nådd! Service krävs direkt.</strong>`
    : `Kvarvarande marginal: <strong>${rem}</strong> (~<strong>${days} dagar</strong> kvar)`;
}

function renderAll() {
  applyLang();
  renderKPIs();
  renderChart();
  renderChecklist();
  renderTableAndGroups();
  renderLogs();
  renderCalc();
  saveState();
}

function openModal(item = null) {
  document.getElementById('modalTitle').textContent = item ? 'Redigera enhet' : 'Ny enhet';
  document.getElementById('itemId').value = item ? item.id : '';
  document.getElementById('itemName').value = item ? item.name : '';
  document.getElementById('itemCategory').value = item ? item.category : 'Farkost';
  document.getElementById('itemOwner').value = item ? item.owner : '';
  document.getElementById('itemStatus').value = item ? item.status : 'OK';
  document.getElementById('itemCurrent').value = item ? item.current : 0;
  document.getElementById('itemLimit').value = item ? item.limit : 100;
  document.getElementById('itemTags').value = item ? (item.tags || []).join(', ') : '';
  document.getElementById('itemNotes').value = item ? (item.notes || '') : '';
  document.getElementById('itemModal').classList.remove('hidden');
}

function openDetail(item) {
  document.getElementById('detailTitle').textContent = item.name;
  const pct = Math.min(100, Math.round((item.current / Math.max(item.limit, 1)) * 100));
  const updated = new Date(item.updatedAt).toLocaleString('sv-SE');
  document.getElementById('detailBody').innerHTML = `
    <div class="detail-row"><span>Kategori</span><strong>${item.category}</strong></div>
    <div class="detail-row"><span>Ansvarig</span><strong>${item.owner || '-'}</strong></div>
    <div class="detail-row"><span>Status</span><span class="pill pill-${item.status}">${item.status}</span></div>
    <div class="detail-row"><span>Slitage / Gräns</span><strong>${item.current} / ${item.limit} (${pct}%)</strong></div>
    <div class="detail-row"><span>Senast uppdaterad</span><span>${updated}</span></div>
    <div><strong>Anteckningar:</strong></div>
    <div class="detail-notes">${item.notes || 'Inga anteckningar ännu.'}</div>
  `;
  document.getElementById('detailModal').classList.remove('hidden');
}

function closeModals() {
  document.getElementById('itemModal').classList.add('hidden');
  document.getElementById('detailModal').classList.add('hidden');
}

function handleUnitAction(e) {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const item = state.items.find(x => x.id === id);
  if (!item) return;

  if (action === 'detail') openDetail(item);
  if (action === 'edit') openModal(item);
  if (action === 'inc') {
    const step = Number(btn.dataset.step) || 1;
    pushUndo();
    item.current += step;
    item.status = autoStatus(item.current, item.limit);
    item.updatedAt = new Date().toISOString();
    addLog(`Snabb-logg +${step} på ${item.name} (${item.current}/${item.limit}, ${item.status})`);
    renderAll();
  }
  if (action === 'cycle-status') {
    const order = ['OK', 'Varning', 'Kritisk'];
    pushUndo();
    const next = order[(order.indexOf(item.status) + 1) % order.length];
    item.status = next;
    item.updatedAt = new Date().toISOString();
    addLog(`Ändrade status på ${item.name} → ${next}`);
    renderAll();
  }
  if (action === 'clone') {
    pushUndo();
    const copy = { ...item, id: 'u_' + Date.now(), name: item.name + ' (kopia)', updatedAt: new Date().toISOString() };
    state.items.unshift(copy);
    addLog(`Duplicerade: ${item.name}`);
    renderAll();
  }
  if (action === 'delete') {
    pushUndo();
    state.items = state.items.filter(x => x.id !== id);
    addLog(`Tog bort: ${item.name}`);
    renderAll();
  }
}

function downloadFile(content, filename, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Event Listeners
document.getElementById('itemsBody').addEventListener('click', handleUnitAction);
document.getElementById('groupedView').addEventListener('click', handleUnitAction);

document.getElementById('viewTableBtn').addEventListener('click', () => { viewMode = 'table'; renderTableAndGroups(); });
document.getElementById('viewGroupBtn').addEventListener('click', () => { viewMode = 'group'; renderTableAndGroups(); });

document.getElementById('themeToggle').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
});

document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'sv' ? 'en' : 'sv';
  localStorage.setItem(LANG_KEY, lang);
  renderAll();
});

document.getElementById('printBtn').addEventListener('click', () => window.print());
document.getElementById('newItemBtn').addEventListener('click', () => openModal(null));

document.getElementById('resetDemoBtn').addEventListener('click', () => {
  if (!confirm('Återställa all data till standardexempel?')) return;
  pushUndo();
  state = structuredClone(DEFAULT_STATE);
  addLog('Återställde standarddata');
  renderAll();
});

document.getElementById('undoBtn').addEventListener('click', () => {
  if (!historyStack.length) return;
  state = JSON.parse(historyStack.pop());
  document.getElementById('undoBtn').disabled = historyStack.length === 0;
  renderAll();
});

document.getElementById('exportJsonBtn').addEventListener('click', () => {
  downloadFile(JSON.stringify(state, null, 2), 'wearline-spaceship-backup-v2.json', 'application/json');
  addLog('Exporterade JSON-backup');
  renderLogs(); saveState();
});

document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const headers = ['id', 'name', 'category', 'owner', 'status', 'current', 'limit', 'tags', 'notes'];
  const rows = state.items.map(i => headers.map(h => {
    const val = Array.isArray(i[h]) ? i[h].join(';') : (i[h] ?? '');
    return `"${String(val).replace(/"/g, '""')}"`;
  }).join(','));
  downloadFile([headers.join(','), ...rows].join('\n'), 'wearline-spaceship-v2.csv', 'text/csv;charset=utf-8');
  addLog('Exporterade CSV-tabell');
  renderLogs(); saveState();
});

document.getElementById('importJsonInput').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (!Array.isArray(parsed.items)) throw new Error('Ogiltig fil');
      pushUndo();
      state = parsed;
      addLog(`Importerade backup (${file.name})`);
      renderAll();
    } catch {
      alert('Kunde inte läsa JSON-filen.');
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('itemForm').addEventListener('submit', (e) => {
  e.preventDefault();
  pushUndo();
  const id = document.getElementById('itemId').value;
  const payload = {
    id: id || 'u_' + Date.now(),
    name: document.getElementById('itemName').value.trim(),
    category: document.getElementById('itemCategory').value,
    owner: document.getElementById('itemOwner').value.trim(),
    status: document.getElementById('itemStatus').value,
    current: Number(document.getElementById('itemCurrent').value) || 0,
    limit: Math.max(1, Number(document.getElementById('itemLimit').value) || 100),
    tags: document.getElementById('itemTags').value.split(',').map(s => s.trim()).filter(Boolean),
    notes: document.getElementById('itemNotes').value.trim(),
    updatedAt: new Date().toISOString()
  };

  if (id) {
    const idx = state.items.findIndex(x => x.id === id);
    if (idx >= 0) state.items[idx] = payload;
    addLog(`Uppdaterade enhet: ${payload.name}`);
  } else {
    state.items.unshift(payload);
    addLog(`Lade till enhet: ${payload.name}`);
  }
  closeModals();
  renderAll();
});

document.getElementById('checklistSelect').addEventListener('change', renderChecklist);
document.getElementById('checklist').addEventListener('change', (e) => {
  const key = e.target.dataset.checkKey;
  const id = e.target.dataset.checkId;
  const c = (state.checklists[key] || []).find(x => x.id === id);
  if (c) {
    c.done = e.target.checked;
    addLog(`Checklista (${key}): "${c.text}" -> ${c.done ? 'Klar' : 'Ej klar'}`);
    renderAll();
  }
});

document.getElementById('clearLogBtn').addEventListener('click', () => {
  state.logs = [];
  renderAll();
});

document.querySelectorAll('[data-close-modal], [data-close-detail]').forEach(el => el.addEventListener('click', closeModals));
['searchInput', 'filterCategory', 'filterStatus', 'sortSelect'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderTableAndGroups);
});
['calcCurrent', 'calcLimit', 'calcRate'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderCalc);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement.tagName;
  if (e.key === 'Escape') closeModals();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (e.key.toLowerCase() === 'n') {
    e.preventDefault();
    openModal(null);
  }
  if (e.key === '/') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
});

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

renderAll();

const STORAGE_KEY = 'wearline_spaceship_data_v2';
const THEME_KEY = 'wearline_spaceship_theme';
const LANG_KEY = 'wearline_spaceship_lang';

const I18N = {
  sv: {
    appTitle: 'Wearline SpaceShip',
    appSubtitle: 'Underhålls- & statusuppföljning',
    printBtn: 'Skriv ut / PDF',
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
    checklistTitle: 'Checklista inför drift',
    searchPlaceholder: 'Sök namn, ansvarig, tagg...',
    allCategories: 'Alla kategorier',
    allStatuses: 'Alla statusar',
    statusWarn: 'Varning',
    statusCritical: 'Kritisk',
    sortName: 'Sortera: Namn',
    sortUsage: 'Sortera: Slitage (högst först)',
    sortUpdated: 'Sortera: Senast uppdaterad',
    undoBtn: 'Ångra',
    unitsTitle: 'Enheter & Underhållslogg',
    colName: 'Namn',
    colCategory: 'Kategori',
    colOwner: 'Ansvarig',
    colStatus: 'Status',
    colProgress: 'Slitage / Gräns',
    colTags: 'Taggar',
    colActions: 'Åtgärder',
    logTitle: 'Aktivitetslogg',
    clearLog: 'Rensa logg',
    fieldCurrent: 'Nuvarande värde',
    fieldLimit: 'Maxgräns',
    fieldNotes: 'Anteckningar',
    cancel: 'Avbryt',
    save: 'Spara'
  },
  en: {
    appTitle: 'Wearline SpaceShip',
    appSubtitle: 'Maintenance & Status Tracker',
    printBtn: 'Print / PDF',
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
    checklistTitle: 'Pre-flight Checklist',
    searchPlaceholder: 'Search name, owner, tag...',
    allCategories: 'All categories',
    allStatuses: 'All statuses',
    statusWarn: 'Warning',
    statusCritical: 'Critical',
    sortName: 'Sort: Name',
    sortUsage: 'Sort: Wear (highest first)',
    sortUpdated: 'Sort: Last updated',
    undoBtn: 'Undo',
    unitsTitle: 'Units & Maintenance Log',
    colName: 'Name',
    colCategory: 'Category',
    colOwner: 'Owner',
    colStatus: 'Status',
    colProgress: 'Wear / Limit',
    colTags: 'Tags',
    colActions: 'Actions',
    logTitle: 'Activity Log',
    clearLog: 'Clear log',
    fieldCurrent: 'Current value',
    fieldLimit: 'Max limit',
    fieldNotes: 'Notes',
    cancel: 'Cancel',
    save: 'Save'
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
      notes: 'Planerad inspektion vid 450h.',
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
      notes: 'Senaste patch installerad.',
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
      notes: 'Filterbyte krävs omgående.',
      updatedAt: new Date().toISOString()
    }
  ],
  checklist: [
    { id: 'c1', text: 'Kontrollera kritiska varningar', done: false },
    { id: 'c2', text: 'Verifiera backup-export (JSON)', done: false },
    { id: 'c3', text: 'Bekräfta bränsle- & syrenivåer', done: true },
    { id: 'c4', text: 'Signera driftlogg före start', done: false }
  ],
  logs: [
    { text: 'System initierat med exempeldata', time: new Date().toLocaleTimeString('sv-SE') }
  ]
};

let state = loadState();
let historyStack = [];
let lang = localStorage.getItem(LANG_KEY) || 'sv';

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
  if (historyStack.length > 20) historyStack.shift();
  document.getElementById('undoBtn').disabled = historyStack.length === 0;
}

function addLog(text) {
  state.logs.unshift({
    text,
    time: new Date().toLocaleTimeString('sv-SE')
  });
  if (state.logs.length > 60) state.logs.pop();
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
  const ul = document.getElementById('checklist');
  ul.innerHTML = state.checklist.map(c => `
    <li>
      <label>
        <input type="checkbox" data-check-id="${c.id}" ${c.done ? 'checked' : ''} />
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

function renderTable() {
  const list = getFilteredItems();
  document.getElementById('countBadge').textContent = list.length;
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
        <td><span class="pill pill-${item.status}">${item.status}</span></td>
        <td>
          <div class="progress"><div style="width:${pct}%;background:${color}"></div></div>
          <small>${item.current} / ${item.limit} (${pct}%)</small>
        </td>
        <td>${tags || '-'}</td>
        <td class="no-print">
          <div class="actions-cell">
            <button class="btn btn-sm btn-ghost" data-action="edit" data-id="${item.id}" title="Redigera">✎</button>
            <button class="btn btn-sm btn-ghost" data-action="clone" data-id="${item.id}" title="Duplicera">⧉</button>
            <button class="btn btn-sm btn-ghost" data-action="delete" data-id="${item.id}" title="Ta bort">🗑</button>
          </div>
        </td>
      </tr>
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
  renderTable();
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

function closeModal() {
  document.getElementById('itemModal').classList.add('hidden');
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

document.getElementById('undoBtn').addEventListener('click', () => {
  if (!historyStack.length) return;
  state = JSON.parse(historyStack.pop());
  document.getElementById('undoBtn').disabled = historyStack.length === 0;
  renderAll();
});

document.getElementById('exportJsonBtn').addEventListener('click', () => {
  downloadFile(JSON.stringify(state, null, 2), 'wearline-spaceship-backup.json', 'application/json');
  addLog('Exporterade JSON-backup');
  renderLogs(); saveState();
});

document.getElementById('exportCsvBtn').addEventListener('click', () => {
  const headers = ['id', 'name', 'category', 'owner', 'status', 'current', 'limit', 'tags', 'notes'];
  const rows = state.items.map(i => headers.map(h => {
    const val = Array.isArray(i[h]) ? i[h].join(';') : (i[h] ?? '');
    return `"${String(val).replace(/"/g, '""')}"`;
  }).join(','));
  downloadFile([headers.join(','), ...rows].join('\n'), 'wearline-spaceship.csv', 'text/csv;charset=utf-8');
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
  closeModal();
  renderAll();
});

document.getElementById('itemsBody').addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const id = btn.dataset.id;
  const action = btn.dataset.action;
  const item = state.items.find(x => x.id === id);
  if (!item) return;

  if (action === 'edit') openModal(item);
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
});

document.getElementById('checklist').addEventListener('change', (e) => {
  const id = e.target.dataset.checkId;
  const c = state.checklist.find(x => x.id === id);
  if (c) {
    c.done = e.target.checked;
    addLog(`Checklista: "${c.text}" -> ${c.done ? 'Klar' : 'Ej klar'}`);
    renderAll();
  }
});

document.getElementById('clearLogBtn').addEventListener('click', () => {
  state.logs = [];
  renderAll();
});

document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
['searchInput', 'filterCategory', 'filterStatus', 'sortSelect'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderTable);
});
['calcCurrent', 'calcLimit', 'calcRate'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderCalc);
});

const savedTheme = localStorage.getItem(THEME_KEY);
if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);

renderAll();

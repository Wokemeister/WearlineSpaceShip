// Beyonde Trader Pro - UI Controller, Watchlist, Backtest A/B, Journal & i18n

const I18N = {
  sv: {
    tab_overview: 'Översikt & Grafer',
    tab_watchlist: 'Watchlist & Signaler',
    tab_backtest: 'Backtest A/B & Heatmap',
    tab_journal: 'Handelsjournal & Risk',
    fetch_live: 'Hämta Live',
    import_csv: 'Importera CSV',
    export_csv: 'Exportera CSV',
    price_chart: 'Prisgraf',
    mode_line: 'Linje',
    mode_candles: 'Candlesticks + Volym',
    watchlist_title: 'Bevakningslista – Snabbstatus & Dagens Signaler',
    corr_title: 'Korrelationsmatris (120 dagar)',
    bt_title: 'Strategijämförelse (Strategi A vs Strategi B)',
    heatmap_title: 'Månatlig Avkastnings-heatmap (Strategi A)',
    custom_builder: 'Custom Strategy Builder (utan kod)',
    journal_title: 'Egen Handelsjournal',
    risk_title: 'Position Sizing-kalkylator'
  },
  en: {
    tab_overview: 'Overview & Charts',
    tab_watchlist: 'Watchlist & Signals',
    tab_backtest: 'Backtest A/B & Heatmap',
    tab_journal: 'Trade Journal & Risk',
    fetch_live: 'Fetch Live',
    import_csv: 'Import CSV',
    export_csv: 'Export CSV',
    price_chart: 'Price Chart',
    mode_line: 'Line',
    mode_candles: 'Candlesticks + Volume',
    watchlist_title: 'Watchlist – Live Scan & Today’s Signals',
    corr_title: 'Correlation Matrix (120 days)',
    bt_title: 'Strategy Comparison (Strategy A vs Strategy B)',
    heatmap_title: 'Monthly Returns Heatmap (Strategy A)',
    custom_builder: 'Custom Strategy Builder (No-code)',
    journal_title: 'Personal Trade Journal',
    risk_title: 'Position Sizing Calculator'
  }
};

const state = {
  lang: 'sv',
  chartMode: 'candles',
  activeSymbol: 'VOLV-B.ST',
  watchlist: {
    'VOLV-B.ST': Engine.generateDemoData('VOLV-B.ST'),
    'AAPL': Engine.generateDemoData('AAPL'),
    'NVDA': Engine.generateDemoData('NVDA'),
    'ERIC-B.ST': Engine.generateDemoData('ERIC-B.ST')
  },
  journal: JSON.parse(localStorage.getItem('bt_journal') || '[]')
};

function applyLang() {
  const dict = I18N[state.lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.getElementById('langBtn').textContent = state.lang === 'sv' ? 'EN' : 'SV';
}

function setStatus(msg) {
  const el = document.getElementById('statusBar');
  if (el) el.textContent = msg;
}

function refreshSymbolSelect() {
  const sel = document.getElementById('symbolSelect');
  sel.innerHTML = Object.keys(state.watchlist)
    .map(s => `<option value="${s}" ${s === state.activeSymbol ? 'selected' : ''}>${s}</option>`)
    .join('');
}

function renderOverview() {
  const rows = state.watchlist[state.activeSymbol];
  if (!rows || !rows.length) return;
  const closes = rows.map(r => r.close);
  const last = closes[closes.length - 1];
  const prev = closes[closes.length - 2] ?? last;
  const chg = ((last - prev) / prev) * 100;
  const r = Engine.rsi(closes, 14);
  const lastRsi = r[r.length - 1];
  const sma200 = Engine.sma(closes, 200);
  const s200 = sma200[sma200.length - 1];

  document.getElementById('kpiPrice').textContent = last.toFixed(2);
  const kChg = document.getElementById('kpiChange');
  kChg.textContent = (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%';
  kChg.className = 'kpi-value ' + (chg >= 0 ? 'pos' : 'neg');

  const kRsi = document.getElementById('kpiRsi');
  kRsi.textContent = lastRsi !== null ? lastRsi.toFixed(1) : '–';
  kRsi.className = 'kpi-value ' + (lastRsi < 35 ? 'pos' : lastRsi > 68 ? 'neg' : '');

  const kTrend = document.getElementById('kpiTrend');
  if (s200 !== null) {
    kTrend.textContent = last >= s200 ? 'BULL (>SMA200)' : 'BEAR (<SMA200)';
    kTrend.className = 'kpi-value ' + (last >= s200 ? 'pos' : 'neg');
  }

  Charts.drawPriceChart(document.getElementById('priceCanvas'), rows, state.chartMode);
}

function renderWatchlist() {
  const items = Engine.scanWatchlist(state.watchlist);
  const tbody = document.getElementById('watchlistBody');
  tbody.innerHTML = items.map(it => {
    const badge = it.signal === 'BUY' ? 'badge-buy' : it.signal === 'SELL' ? 'badge-sell' : 'badge-hold';
    return `<tr>
      <td><strong>${it.symbol}</strong></td>
      <td>${it.price.toFixed(2)}</td>
      <td class="${it.chgPct >= 0 ? 'pos' : 'neg'}">${it.chgPct >= 0 ? '+' : ''}${it.chgPct.toFixed(2)}%</td>
      <td>${it.rsi !== null ? it.rsi.toFixed(1) : '–'}</td>
      <td class="${it.aboveSma200 ? 'pos' : 'neg'}">${it.aboveSma200 === null ? '–' : (it.aboveSma200 ? 'Över / Above' : 'Under / Below')}</td>
      <td><span class="badge ${badge}">${it.signal}</span></td>
      <td><button class="btn btn-sm" onclick="selectSymbol('${it.symbol}')">Visa</button></td>
    </tr>`;
  }).join('');

  // Correlation matrix
  const { syms, matrix } = Engine.correlationMatrix(state.watchlist);
  const tbl = document.getElementById('corrTable');
  let html = '<thead><tr><th></th>' + syms.map(s => `<th>${s}</th>`).join('') + '</tr></thead><tbody>';
  syms.forEach(a => {
    html += `<tr><th>${a}</th>` + syms.map(b => {
      const v = matrix[a][b];
      const bg = v >= 0
        ? `rgba(0, 229, 160, ${Math.min(0.65, Math.abs(v) * 0.65)})`
        : `rgba(255, 77, 109, ${Math.min(0.65, Math.abs(v) * 0.65)})`;
      return `<td class="corr-cell" style="background:${bg}">${v.toFixed(2)}</td>`;
    }).join('') + '</tr>';
  });
  html += '</tbody>';
  tbl.innerHTML = html;
}

window.selectSymbol = (sym) => {
  state.activeSymbol = sym;
  refreshSymbolSelect();
  renderAll();
  document.querySelector('[data-tab="overview"]').click();
};

function renderBacktest() {
  const rows = state.watchlist[state.activeSymbol];
  if (!rows || !rows.length) return;
  const stratA = document.getElementById('stratA').value;
  const stratB = document.getElementById('stratB').value;
  const capital = parseFloat(document.getElementById('btCapital').value) || 100000;
  const customRule = {
    rsiBuy: parseFloat(document.getElementById('cRsiBuy').value) || 35,
    rsiSell: parseFloat(document.getElementById('cRsiSell').value) || 68,
    smaPeriod: parseInt(document.getElementById('cSma').value, 10) || 200,
    useSma: document.getElementById('cUseSma').checked
  };

  const resA = Engine.backtest(rows, stratA, capital, customRule);
  const resB = Engine.backtest(rows, stratB, capital, customRule);

  document.getElementById('btRetA').textContent = (resA.totalReturn >= 0 ? '+' : '') + resA.totalReturn.toFixed(2) + '%';
  document.getElementById('btRetA').className = 'kpi-value ' + (resA.totalReturn >= 0 ? 'pos' : 'neg');
  document.getElementById('btDdA').textContent = resA.maxDD.toFixed(2) + '%';
  document.getElementById('btWinA').textContent = resA.winRate.toFixed(1) + '%';
  document.getElementById('btRetB').textContent = (resB.totalReturn >= 0 ? '+' : '') + resB.totalReturn.toFixed(2) + '%';
  document.getElementById('btRetB').className = 'kpi-value ' + (resB.totalReturn >= 0 ? 'pos' : 'neg');

  Charts.drawLineSeries(document.getElementById('equityCanvas'), [
    { label: `A: ${stratA}`, data: resA.equity, color: '#00e5a0', width: 2.2 },
    { label: `B: ${stratB}`, data: resB.equity, color: '#38bdf8', width: 2 }
  ]);
  Charts.drawLineSeries(document.getElementById('ddCanvas'), [
    { label: 'Drawdown A (%)', data: resA.drawdown, color: '#ff4d6d', width: 1.8 }
  ]);

  // Monthly Heatmap
  const hm = Engine.monthlyHeatmap(resA.equity);
  const years = Object.keys(hm).sort();
  const months = ['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'];
  let hHtml = '<thead><tr><th>År</th>' + months.map(m => `<th>${m}</th>`).join('') + '</tr></thead><tbody>';
  years.forEach(y => {
    hHtml += `<tr><th>${y}</th>`;
    for (let m = 1; m <= 12; m++) {
      const v = hm[y][m];
      if (v === undefined) {
        hHtml += '<td>–</td>';
      } else {
        const bg = v >= 0
          ? `rgba(0, 229, 160, ${Math.min(0.7, Math.abs(v) / 14 + 0.12)})`
          : `rgba(255, 77, 109, ${Math.min(0.7, Math.abs(v) / 14 + 0.12)})`;
        hHtml += `<td class="hm-cell" style="background:${bg}">${v >= 0 ? '+' : ''}${v.toFixed(1)}%</td>`;
      }
    }
    hHtml += '</tr>';
  });
  hHtml += '</tbody>';
  document.getElementById('heatmapTable').innerHTML = hHtml;
}

function renderJournal() {
  const tbody = document.getElementById('journalBody');
  let wins = 0, totalPnl = 0;
  let eq = 100000;
  const eqCurve = [{ date: 'Start', value: eq }];

  tbody.innerHTML = state.journal.map((j, idx) => {
    const pnl = (j.exit - j.entry) * j.qty;
    totalPnl += pnl;
    if (pnl > 0) wins++;
    eq += pnl;
    eqCurve.push({ date: j.date, value: eq });
    return `<tr>
      <td>${j.date}</td>
      <td><strong>${j.symbol}</strong></td>
      <td>${j.qty}</td>
      <td>${j.entry.toFixed(2)}</td>
      <td>${j.exit.toFixed(2)}</td>
      <td class="${pnl >= 0 ? 'pos' : 'neg'}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(0)} kr</td>
      <td>${j.note || ''}</td>
      <td><button class="btn btn-sm btn-danger" onclick="delTrade(${idx})">✕</button></td>
    </tr>`;
  }).join('');

  document.getElementById('jCount').textContent = state.journal.length;
  document.getElementById('jWinRate').textContent = state.journal.length
    ? ((wins / state.journal.length) * 100).toFixed(1) + '%' : '0%';
  const pEl = document.getElementById('jPnl');
  pEl.textContent = (totalPnl >= 0 ? '+' : '') + totalPnl.toFixed(0) + ' kr';
  pEl.className = 'kpi-value ' + (totalPnl >= 0 ? 'pos' : 'neg');

  Charts.drawLineSeries(document.getElementById('journalCanvas'), [
    { label: 'Journal Equity', data: eqCurve, color: '#00e5a0', width: 2.2 }
  ]);
}

window.delTrade = (idx) => {
  state.journal.splice(idx, 1);
  localStorage.setItem('bt_journal', JSON.stringify(state.journal));
  renderJournal();
};

function calcPositionSize() {
  const cap = parseFloat(document.getElementById('rsCap').value) || 0;
  const riskPct = parseFloat(document.getElementById('rsRisk').value) || 1;
  const entry = parseFloat(document.getElementById('rsEntry').value) || 0;
  const stop = parseFloat(document.getElementById('rsStop').value) || 0;
  const diff = Math.abs(entry - stop);
  const riskKr = cap * (riskPct / 100);
  const qty = diff > 0 ? Math.floor(riskKr / diff) : 0;
  document.getElementById('rsOut').textContent =
    `${qty} st (Risk: ${riskKr.toFixed(0)} kr · Värde: ${(qty * entry).toFixed(0)} kr)`;
}

function renderAll() {
  renderOverview();
  renderWatchlist();
  renderBacktest();
  renderJournal();
  calcPositionSize();
}

function init() {
  applyLang();
  refreshSymbolSelect();
  renderAll();

  // Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
      renderAll();
    });
  });

  // Language
  document.getElementById('langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'sv' ? 'en' : 'sv';
    applyLang();
  });

  // Chart mode
  document.getElementById('btnLine').addEventListener('click', () => { state.chartMode = 'line'; renderOverview(); });
  document.getElementById('btnCandles').addEventListener('click', () => { state.chartMode = 'candles'; renderOverview(); });

  // Symbol select
  document.getElementById('symbolSelect').addEventListener('change', (e) => {
    state.activeSymbol = e.target.value;
    renderAll();
  });

  // Live fetch
  document.getElementById('fetchBtn').addEventListener('click', async () => {
    const sym = document.getElementById('tickerInput').value.trim().toUpperCase();
    if (!sym) return;
    setStatus(`Hämtar live-data för ${sym}...`);
    try {
      const rows = await Engine.fetchLiveYahoo(sym);
      state.watchlist[sym] = rows;
      state.activeSymbol = sym;
      refreshSymbolSelect();
      renderAll();
      setStatus(`Live-data laddad för ${sym} (${rows.length} dagar).`);
    } catch (err) {
      state.watchlist[sym] = Engine.generateDemoData(sym);
      state.activeSymbol = sym;
      refreshSymbolSelect();
      renderAll();
      setStatus(`Kunde inte nå live-API (${err.message}). Laddade simulerad data för ${sym}.`);
    }
  });

  // CSV Import
  document.getElementById('csvInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = Engine.parseCSV(reader.result);
      if (rows.length) {
        const sym = file.name.replace(/\.csv$/i, '').toUpperCase();
        state.watchlist[sym] = rows;
        state.activeSymbol = sym;
        refreshSymbolSelect();
        renderAll();
        setStatus(`CSV importerad: ${sym} (${rows.length} rader).`);
      }
    };
    reader.readAsText(file);
  });

  // CSV Export
  document.getElementById('exportCsvBtn').addEventListener('click', () => {
    const rows = state.watchlist[state.activeSymbol] || [];
    const csv = 'date,open,high,low,close,volume\n' +
      rows.map(r => `${r.date},${r.open},${r.high},${r.low},${r.close},${r.volume}`).join('\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    a.download = `${state.activeSymbol}.csv`;
    a.click();
  });

  // Backtest triggers
  ['stratA', 'stratB', 'btCapital', 'cRsiBuy', 'cRsiSell', 'cSma', 'cUseSma'].forEach(id => {
    document.getElementById(id).addEventListener('change', renderBacktest);
  });

  // Journal add
  document.getElementById('addTradeBtn').addEventListener('click', () => {
    const entry = parseFloat(document.getElementById('jEntry').value);
    const exit = parseFloat(document.getElementById('jExit').value);
    const qty = parseFloat(document.getElementById('jQty').value);
    const sym = document.getElementById('jSym').value.trim().toUpperCase() || state.activeSymbol;
    if (!isFinite(entry) || !isFinite(exit) || !isFinite(qty)) return;
    state.journal.push({
      date: new Date().toISOString().slice(0, 10),
      symbol: sym, qty, entry, exit,
      note: document.getElementById('jNote').value.trim()
    });
    localStorage.setItem('bt_journal', JSON.stringify(state.journal));
    renderJournal();
  });

  // Risk calc
  ['rsCap', 'rsRisk', 'rsEntry', 'rsStop'].forEach(id => {
    document.getElementById(id).addEventListener('input', calcPositionSize);
  });

  window.addEventListener('resize', renderAll);

  // Register Service Worker (PWA)
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

document.addEventListener('DOMContentLoaded', init);

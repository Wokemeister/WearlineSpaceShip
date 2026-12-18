// Beyonde Trader Pro - HTML5 Canvas Charts (Line, Candlestick+Volume, Equity A/B, Drawdown)

const Charts = (() => {
  function prepCanvas(canvas) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.max(180, Math.floor(rect.height * dpr));
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: rect.width, h: rect.height };
  }

  function drawGrid(ctx, pad, w, h, minV, maxV, steps = 5) {
    ctx.strokeStyle = 'rgba(147, 166, 200, 0.14)';
    ctx.fillStyle = '#93a6c8';
    ctx.font = '11px Inter, sans-serif';
    ctx.lineWidth = 1;
    const plotH = h - pad.top - pad.bottom;
    for (let i = 0; i <= steps; i++) {
      const y = pad.top + (plotH / steps) * i;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(w - pad.right, y);
      ctx.stroke();
      const val = maxV - ((maxV - minV) / steps) * i;
      ctx.fillText(val.toFixed(1), 6, y + 4);
    }
  }

  function drawPriceChart(canvas, rows, mode = 'line') {
    if (!canvas || !rows.length) return;
    const { ctx, w, h } = prepCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    const view = rows.slice(-120);
    const pad = { top: 18, right: 16, bottom: 26, left: 56 };
    const volH = mode === 'candles' ? 52 : 0;
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom - volH;

    let minV = Infinity, maxV = -Infinity, maxVol = 1;
    for (const r of view) {
      minV = Math.min(minV, mode === 'candles' ? r.low : r.close);
      maxV = Math.max(maxV, mode === 'candles' ? r.high : r.close);
      if (r.volume > maxVol) maxVol = r.volume;
    }
    const margin = (maxV - minV) * 0.08 || 1;
    minV -= margin; maxV += margin;

    const xOf = (i) => pad.left + (i / Math.max(1, view.length - 1)) * plotW;
    const yOf = (v) => pad.top + (1 - (v - minV) / (maxV - minV)) * plotH;

    drawGrid(ctx, { ...pad, bottom: pad.bottom + volH }, w, h, minV, maxV, 5);

    const closes = view.map(r => r.close);
    const sma20 = Engine.sma(closes, 20);

    if (mode === 'line') {
      const grad = ctx.createLinearGradient(0, pad.top, 0, pad.top + plotH);
      grad.addColorStop(0, 'rgba(0, 229, 160, 0.28)');
      grad.addColorStop(1, 'rgba(0, 229, 160, 0.0)');
      ctx.beginPath();
      view.forEach((r, i) => {
        const x = xOf(i), y = yOf(r.close);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#00e5a0';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.lineTo(xOf(view.length - 1), pad.top + plotH);
      ctx.lineTo(xOf(0), pad.top + plotH);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    } else {
      const step = plotW / view.length;
      const cw = Math.max(2, step * 0.62);
      const volTop = pad.top + plotH + 6;
      view.forEach((r, i) => {
        const x = pad.left + i * step + step * 0.5;
        const up = r.close >= r.open;
        const color = up ? '#00e5a0' : '#ff4d6d';

        // Wick
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, yOf(r.high));
        ctx.lineTo(x, yOf(r.low));
        ctx.stroke();

        // Body
        const yOpen = yOf(r.open), yClose = yOf(r.close);
        ctx.fillStyle = color;
        ctx.fillRect(x - cw / 2, Math.min(yOpen, yClose), cw, Math.max(1.5, Math.abs(yClose - yOpen)));

        // Volume bar
        const bh = (r.volume / maxVol) * (volH - 6);
        ctx.fillStyle = up ? 'rgba(0, 229, 160, 0.35)' : 'rgba(255, 77, 109, 0.35)';
        ctx.fillRect(x - cw / 2, volTop + (volH - 6 - bh), cw, bh);
      });
    }

    // SMA20 overlay
    ctx.beginPath();
    let started = false;
    sma20.forEach((v, i) => {
      if (v === null) return;
      const x = xOf(i), y = yOf(v);
      if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // X labels
    ctx.fillStyle = '#93a6c8';
    ctx.font = '10px Inter, sans-serif';
    [0, Math.floor(view.length / 2), view.length - 1].forEach(idx => {
      const lbl = view[idx].date;
      ctx.fillText(lbl, Math.min(w - 70, Math.max(pad.left, xOf(idx) - 24)), h - 8);
    });
  }

  function drawLineSeries(canvas, seriesList) {
    if (!canvas || !seriesList.length || !seriesList[0].data.length) return;
    const { ctx, w, h } = prepCanvas(canvas);
    ctx.clearRect(0, 0, w, h);

    const pad = { top: 20, right: 16, bottom: 26, left: 66 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    let minV = Infinity, maxV = -Infinity;
    let maxLen = 0;
    seriesList.forEach(s => {
      maxLen = Math.max(maxLen, s.data.length);
      s.data.forEach(pt => {
        minV = Math.min(minV, pt.value);
        maxV = Math.max(maxV, pt.value);
      });
    });
    const margin = (maxV - minV) * 0.08 || 1;
    minV -= margin; maxV += margin;

    drawGrid(ctx, pad, w, h, minV, maxV, 4);

    const xOf = (i) => pad.left + (i / Math.max(1, maxLen - 1)) * plotW;
    const yOf = (v) => pad.top + (1 - (v - minV) / (maxV - minV)) * plotH;

    seriesList.forEach(s => {
      ctx.beginPath();
      s.data.forEach((pt, i) => {
        const x = xOf(i), y = yOf(pt.value);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width || 2;
      ctx.stroke();
    });

    // Legend
    let lx = pad.left + 8;
    ctx.font = '11px Inter, sans-serif';
    seriesList.forEach(s => {
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, 7, 12, 3);
      ctx.fillStyle = '#eef4ff';
      ctx.fillText(s.label, lx + 16, 12);
      lx += ctx.measureText(s.label).width + 32;
    });
  }

  return { drawPriceChart, drawLineSeries };
})();

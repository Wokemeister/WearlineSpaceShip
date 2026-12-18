# Beyonde Trader Pro

Komplett, modulär trading- och analysplattform redo att laddas upp direkt till GitHub Pages (inklusive bakgrundsbilden `Beyondetrader.jpg`).

## Filer i paketet
- `index.html` – Huvudgränssnitt med flikar och SV/EN-stöd
- `style.css` – Glassmorphism-tema med `Beyondetrader.jpg` som fast bakgrund
- `engine.js` – Indikatorer (SMA, EMA, RSI, MACD), Watchlist-skanner, Backtest A/B, Custom Strategy Builder, Heatmap, Korrelation & Live-API (Yahoo Finance med demo-fallback)
- `charts.js` – HTML5 Canvas-grafer (Linje, Candlesticks + Volym, Equity-jämförelse, Drawdown)
- `app.js` – UI-logik, Handelsjournal (`localStorage`), Position Sizing & Service Worker
- `manifest.json` & `sw.js` – PWA-stöd för offline-användning
- `Beyondetrader.jpg` – Redo att användas direkt utan ändringar

## Så lägger du upp på GitHub
1. Packa upp zip-filen.
2. Ladda upp **alla filer** (inklusive `Beyondetrader.jpg`) till roten av ditt GitHub-repo.
3. Gå till **Settings → Pages** och välj `main` branch → `/ (root)` → **Save**.

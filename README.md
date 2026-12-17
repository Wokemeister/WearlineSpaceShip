# Wearline SpaceShip

En modern, fristående webbapp för underhålls- och statusuppföljning — redo att publiceras direkt på **GitHub Pages**.

## Funktioner
- **Datahantering:** Exportera/importera JSON-backup, exportera CSV, sök, filtrera, sortera, redigera, duplicera, ta bort och **Ångra**.
- **Överblick & KPI:er:** Live-kort för totalt antal enheter, åtgärdskrav, kritiska larm och klara enheter.
- **Visualisering & Verktyg:** SVG-diagram för statusfördelning, marginalkalkylator och checklista inför drift.
- **Design & Användbarhet:** Mörkt glastema & ljust tema, språkväxlare (**SV / EN**), samt utskriftsvänlig vy (`@media print`).
- **Sparas lokalt:** All data, tema och språkval sparas automatiskt i webbläsarens `localStorage`.

## Filer
- `index.html` — Huvudstruktur och modal
- `styles.css` — Tema, glasmorfism och utskriftslayout
- `app.js` — All logik, diagram, import/export och `localStorage`
- `README.md` — Denna dokumentation

## Publicera på GitHub Pages
1. Skapa ett nytt repository på GitHub.
2. Ladda upp `index.html`, `styles.css`, `app.js` och `README.md`.
3. Gå till **Settings → Pages**.
4. Välj branch `main` och mapp `/ (root)`, och klicka på **Save**.

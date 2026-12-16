
:root {
  --bg: #090d16;
  --panel-bg: linear-gradient(145deg, #151b2a, #0c111d);
  --card-bg: linear-gradient(145deg, #211e1b, #121722);
  --btn-bg: linear-gradient(135deg, #1f293d, #111827);
  --orange: #ff8500;
  --orange-light: #ffb347;
  --orange-dark: #ff5e00;
  --gold: #ffd080;
  --navy: #17233d;
  --purple: #49306c;
  --text: #ffffff;
  --muted: #b8c0d0;
  --border: rgba(255, 147, 40, 0.23);
  --highlight-green: #00ff66;
  --accent: #e95a00;
  --accent-light: #f19459;
  --accent-rgb: 233, 90, 0;
  --header-bg: linear-gradient(115deg, #e95a00 0%, #ff8500 45%, #ffb347 100%);
}

body.light-mode {
  --bg: #f0f4f8;
  --panel-bg: linear-gradient(145deg, #ffffff, #e2e8f0);
  --card-bg: linear-gradient(145deg, #ffffff, #edf2f7);
  --btn-bg: linear-gradient(135deg, #e2e8f0, #cbd5e1);
  --text: #1a202c;
  --muted: #4a5568;
  --border: rgba(255, 133, 0, 0.3);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  padding: 6px;
  background:
    radial-gradient(
      circle at 0% 0%,
      rgba(255, 132, 0, 0.07),
      transparent 35%
    ),
    var(--bg);
  color: var(--text);
  font-family: Arial, Helvetica, sans-serif;
  transition: background 0.3s ease, color 0.3s ease;
}

a {
  -webkit-tap-highlight-color: transparent;
}

.bst-main-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0;
}

.bst-panel {
  width: 100%;
  overflow: visible;
  border: 1px solid rgba(255, 145, 30, 0.16);
  border-radius: 17px;
  background: var(--panel-bg);
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.28);
  position: relative;
  transition: background 0.3s ease;
}

#view-home.bst-subpage-container {
  display: block;
  padding: 12px 8px 6px;
}

/* GREEN SPINNER LOADER */
.bst-inline-loader {
  display: none;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 6px 0 4px;
  padding: 5px 8px;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: #00ff66;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
}

.bst-inline-loader.active {
  display: flex;
}

.bst-green-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(0, 255, 102, 0.2);
  border-top-color: #00ff66;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* TOOLBAR: SEARCH BAR + RECENT / TOP / RANKING / ACTIVITY */
.bst-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 0 15px 0 !important;
  width: 100% !important;
  box-sizing: border-box;
}

.bst-search-box {
  flex: 1;
  min-width: 180px;
  position: relative;
  z-index: 30;
}

.bst-search-control {
  display: flex;
  align-items: stretch;
  width: 100%;
  position: relative;
}

.bst-search-control input {
  min-width: 0;
  flex: 1;
  padding-right: 52px;
}

.bst-search-submit {
  position: absolute;
  top: 3px;
  right: 3px;
  bottom: 3px;
  width: 34px;
  border: 1px solid rgba(var(--accent-rgb, 233, 90, 0), 0.35);
  border-radius: 7px;
  background: var(--header-bg);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(var(--accent-rgb, 233, 90, 0), 0.24);
}

.bst-search-submit:active { transform: scale(.96); }
.bst-search-submit svg { width: 19px; height: 19px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }

.bst-search-history-popup {
  display: none;
  position: absolute;
  top: calc(100% + 7px);
  left: 0;
  right: 0;
  max-height: 258px;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: var(--panel-bg);
  box-shadow: 0 12px 30px rgba(0,0,0,.38);
  z-index: 1000;
}

.bst-search-history-popup.open { display: block; }
.bst-search-history-heading { padding: 7px 9px; color: var(--orange-light); font-size: 11px; font-weight: 800; letter-spacing: .4px; text-transform: uppercase; }
.bst-search-history-item {
  width: 100%; display: flex; align-items: center; gap: 9px;
  padding: 10px 9px; border: 0; border-radius: 7px;
  background: transparent; color: var(--text); text-align: left;
  font-size: 13px; cursor: pointer; overflow-wrap: anywhere;
}
.bst-search-history-item:hover { background: rgba(255,133,0,.14); }
.bst-search-history-item svg { flex: 0 0 15px; width: 15px; height: 15px; fill: none; stroke: var(--muted); stroke-width: 2; }
.bst-search-history-empty { padding: 12px 9px; color: var(--muted); font-size: 12px; }

.bst-search-box input {
  width: 100%;
  height: 36px;
  padding: 6px 42px 6px 12px;
  outline: none;
  border: 1px solid rgba(var(--accent-rgb, 233, 90, 0), 0.38);
  border-radius: 9px;
  background: var(--card-bg);
  color: var(--text);
  font-size: 13px;
  box-sizing: border-box;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.bst-search-box input::placeholder {
  color: var(--muted, #929caf);
}

.bst-search-box input:focus,
.bst-search-box input.bst-search-glow {
  border-color: rgba(var(--accent-rgb, 233, 90, 0), 0.85);
  box-shadow:
    0 0 10px rgba(var(--accent-rgb, 233, 90, 0), 0.36),
    0 0 20px rgba(var(--accent-rgb, 233, 90, 0), 0.18);
}

.bst-sort-box {
  display: flex;
  flex-wrap: nowrap;
  gap: 6px;
  width: 100%;
}

.bst-sort-box button {
  flex: 1;
  min-width: 0;
  padding: 10px 6px;
  border: 1px solid rgba(255, 147, 40, 0.2);
  border-radius: 9px;
  background: var(--btn-bg);
  color: var(--text);
  cursor: pointer;
  font-size: 11px;
  font-weight: 700;
  transition: 0.2s ease;
  white-space: nowrap;
  text-align: center;
}

.bst-sort-box button.active,
.bst-sort-box button:hover {
  border-color: transparent;
  background: var(--header-bg, linear-gradient(120deg, #ff5e00, #ffad33));
  color: #fff;
}

.bst-results-info {
  padding: 0 6px 12px;
  color: var(--muted);
  font-size: 12px;
}

/* TOOL GRID (4 CARDS PER PAGE) */
.bst-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 0 0 18px 0 !important;
  width: 100% !important;
  box-sizing: border-box;
}

/* TOOL CARD (Smooth theme-matched soft glow on click; zero button interference) */
.bst-item-container {
  min-width: 0;
  overflow: hidden;
  border: 1px solid rgba(var(--accent-rgb, 233, 90, 0), 0.24);
  border-radius: 13px;
  background: var(--card-bg);
  position: relative;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22), 0 1px 4px rgba(var(--accent-rgb, 233, 90, 0), 0.08);
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  transition: border-color 0.35s ease, box-shadow 0.35s ease;
}

.bst-item-container.bst-card-glow {
  border-color: rgba(var(--accent-rgb, 233, 90, 0), 0.85);
  box-shadow:
    0 0 14px rgba(var(--accent-rgb, 233, 90, 0), 0.42),
    0 0 28px rgba(var(--accent-rgb, 233, 90, 0), 0.22),
    inset 0 0 10px rgba(var(--accent-rgb, 233, 90, 0), 0.12);
}

.bst-panel-image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px 12px 0 0;
  background: linear-gradient(135deg, #302016, #17233d);
}

.bst-panel-image-wrapper img {
  border-radius: 12px 12px 0 0;
  overflow: hidden;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  border: none;
}

.bst-image-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px;
  background:
    radial-gradient(
      circle at 50% 30%,
      rgba(255, 133, 0, 0.22),
      transparent 60%
    ),
    linear-gradient(135deg, #18223a, #211a2d);
  color: #ffbd75;
  text-align: center;
  font-size: 13px;
  font-weight: 700;
}

.bst-item-content {
  padding: 10px;
}

.bst-item-title {
  min-height: 40px;
  max-height: 40px;
  margin: 0 0 8px;
  color: var(--text);
  font-size: 13.5px;
  line-height: 1.45;
  font-weight: 700;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  overflow-wrap: anywhere;
}

.bst-highlight {
  background-color: rgba(0, 255, 102, 0.25);
  color: var(--highlight-green);
  border-bottom: 1px dashed var(--highlight-green);
  padding: 0 2px;
  border-radius: 3px;
}

.bst-card-stats {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-bottom: 9px;
  font-size: 11px;
  color: var(--muted);
  background: rgba(0,0,0,0.15);
  padding: 6px 8px;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.04);
}

body.light-mode .bst-card-stats {
  background: rgba(0,0,0,0.04);
}

.bst-stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bst-stat-label { display: inline-flex; align-items: center; gap: 5px; min-width: 0; }
.bst-stat-label .bst-new-user-dot, .bst-stat-label .bst-blinking-dot, .bst-stat-label .bst-today-dot { flex: 0 0 7px; margin: 0; }

.bst-stat-val {
  color: var(--orange-light);
  font-weight: 700;
}

.bst-blinking-dot {
  width: 7px;
  height: 7px;
  background-color: #00ff66;
  border-radius: 50%;
  display: inline-block;
  box-shadow: 0 0 6px #00ff66;
  animation: slowBlink 1.8s infinite ease-in-out;
}

.bst-new-user-dot {
  width: 7px; height: 7px; background: #ff8500; border-radius: 50%; display: inline-block;
  box-shadow: 0 0 7px #ff8500; animation: fastOrangeBlink .32s infinite ease-in-out;
}
@keyframes fastOrangeBlink {
  0%, 100% { opacity: .25; transform: scale(.72); box-shadow: 0 0 1px #ff8500; }
  50% { opacity: 1; transform: scale(1.25); box-shadow: 0 0 9px #ff8500, 0 0 14px #ff850066; }
}
.bst-today-dot {
  width: 7px; height: 7px; background: #38bdf8; border-radius: 50%; display: inline-block;
  box-shadow: none; animation: none !important;
}

@keyframes slowBlink {
  0%, 100% { opacity: 0.2; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

.bst-panel-image-wrapper,
.bst-item-title,
.bst-card-stats {
  pointer-events: auto;
  cursor: pointer;
}

.bst-card-action-row {
  display: flex;
  gap: 8px;
  width: 100%;
  margin-top: 2px;
  position: relative;
  z-index: 10;
  pointer-events: auto;
}
a.bst-image-title-overlay,
a.bst-apk-btn,
button.bst-apk-btn {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 9px 6px;
  border: none;
  border-radius: 8px;
  color: #fff;
  text-align: center;
  text-decoration: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  position: relative;
  z-index: 11;
  pointer-events: auto;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  box-shadow: 0 3px 9px rgba(255, 117, 0, 0.12);
  transition: opacity 0.15s ease;
}
a.bst-image-title-overlay {
  background: linear-gradient(120deg, #ff5e00, #ff8500, #ffb347);
}
a.bst-apk-btn,
button.bst-apk-btn {
  background: linear-gradient(120deg, #1a73e8, #0d47a1, #1565c0);
  box-shadow: 0 3px 9px rgba(26, 115, 232, 0.2);
}
a.bst-image-title-overlay:active,
a.bst-apk-btn:active,
button.bst-apk-btn:active {
  opacity: 0.85;
}
@media (hover: hover) and (pointer: fine) {
  a.bst-image-title-overlay:hover,
  a.bst-apk-btn:hover,
  button.bst-apk-btn:hover {
    filter: brightness(1.1);
  }
}

.bst-empty {
  grid-column: 1 / -1;
  padding: 35px 15px;
  color: var(--muted);
  text-align: center;
  font-size: 14px;
}

/* SMART SINGLE-LINE FULL PAGINATION (Prev | 1 2 3 4 5 6 7 | Next) */
.bst-pagination {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 4px 0 14px;
}

.bst-pagination-buttons {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  width: 100%;
}

.bst-pagination-buttons button {
  flex: 1;
  min-width: 0;
  padding: 9px 2px;
  border: 1px solid rgba(255, 147, 40, 0.25);
  border-radius: 8px;
  background: var(--btn-bg);
  color: var(--text);
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  transition: 0.2s ease;
}

.bst-pagination-buttons button.bst-pag-nav {
  flex: 1.35;
}

.bst-pagination-buttons button:hover:not(:disabled),
.bst-pagination-buttons button.active {
  border-color: transparent;
  background: var(--header-bg, linear-gradient(120deg, #ff5e00, #ffad33));
  color: #fff;
}

.bst-pagination-buttons button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.bst-page-info {
  padding: 0 0 16px;
  color: var(--muted);
  text-align: center;
  font-size: 12px;
}

/* RESPONSIVE DESIGN */
@media (max-width: 900px) {
  .bst-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 600px) {
  html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
  body { overflow-x: hidden; }
  .bst-main-container { width: 100% !important; max-width: none !important; margin: 0 !important; }
  .bst-panel { width: 100% !important; margin: 0 !important; border-left: 0 !important; border-right: 0 !important; border-radius: 0 !important; }
  .bst-toolbar { padding: 12px; }
  .bst-search-box { flex-basis: 100%; }
  .bst-sort-box { width: 100%; }
  .bst-sort-box button { flex: 1; }
  .bst-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 2px 14px; }
  .bst-item-content { padding: 9px; }
  .bst-item-title { min-height: 36px; max-height: 36px; font-size: 12px; line-height: 1.45; }
  a.bst-image-title-overlay, a.bst-apk-btn, button.bst-apk-btn { padding: 8px 5px; font-size: 11px; }
  .bst-pagination { padding: 4px 2px 12px; }
  .bst-pagination-buttons { gap: 3px; }
  .bst-pagination-buttons button { flex: 1; min-width: 0; padding: 8px 1px; font-size: 11px; }
  .bst-pagination-buttons button.bst-pag-nav { flex: 1.35; }
}

@media (max-width: 340px) {
  .bst-grid { grid-template-columns: 1fr; }
}
.bst-apk-btn {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 9px 6px;
  border: none;
  border-radius: 8px;
  color: #fff;
  text-align: center;
  text-decoration: none;
  font-family: inherit;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  position: relative;
  z-index: 11;
  pointer-events: auto;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  box-shadow: 0 3px 9px rgba(255, 117, 0, 0.12);
  transition: opacity 0.15s ease;
}
a.bst-image-title-overlay {
  background: linear-gradient(120deg, #ff5e00, #ff8500, #ffb347);
}
a.bst-apk-btn,
button.bst-apk-btn {
  background: linear-gradient(120deg, #1a73e8, #0d47a1, #1565c0);
  box-shadow: 0 3px 9px rgba(26, 115, 232, 0.2);
}
a.bst-image-title-overlay:active,
a.bst-apk-btn:active,
button.bst-apk-btn:active {
  opacity: 0.85;
}
@media (hover: hover) and (pointer: fine) {
  a.bst-image-title-overlay:hover,
  a.bst-apk-btn:hover,
  button.bst-apk-btn:hover {
    filter: brightness(1.1);
  }
}

.bst-empty {
  grid-column: 1 / -1;
  padding: 35px 15px;
  color: var(--muted);
  text-align: center;
  font-size: 14px;
}

/* SMART SINGLE-LINE FULL PAGINATION (Prev | 1 2 3 4 5 6 7 | Next) */
.bst-pagination {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 4px 0 14px;
}

.bst-pagination-buttons {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
  width: 100%;
}

.bst-pagination-buttons button {
  flex: 1;
  min-width: 0;
  padding: 9px 2px;
  border: 1px solid rgba(255, 147, 40, 0.25);
  border-radius: 8px;
  background: var(--btn-bg);
  color: var(--text);
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  transition: 0.2s ease;
}

.bst-pagination-buttons button.bst-pag-nav {
  flex: 1.35;
}

.bst-pagination-buttons button:hover:not(:disabled),
.bst-pagination-buttons button.active {
  border-color: transparent;
  background: var(--header-bg, linear-gradient(120deg, #ff5e00, #ffad33));
  color: #fff;
}

.bst-pagination-buttons button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.bst-page-info {
  padding: 0 0 16px;
  color: var(--muted);
  text-align: center;
  font-size: 12px;
}

/* RESPONSIVE DESIGN */
@media (max-width: 900px) {
  .bst-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

@media (max-width: 600px) {
  html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; }
  body { overflow-x: hidden; }
  .bst-main-container { width: 100% !important; max-width: none !important; margin: 0 !important; }
  .bst-panel { width: 100% !important; margin: 0 !important; border-left: 0 !important; border-right: 0 !important; border-radius: 0 !important; }
  .bst-toolbar { padding: 12px; }
  .bst-search-box { flex-basis: 100%; }
  .bst-sort-box { width: 100%; }
  .bst-sort-box button { flex: 1; }
  .bst-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; padding: 0 2px 14px; }
  .bst-item-content { padding: 9px; }
  .bst-item-title { min-height: 36px; max-height: 36px; font-size: 12px; line-height: 1.45; }
  a.bst-image-title-overlay, a.bst-apk-btn, button.bst-apk-btn { padding: 8px 5px; font-size: 11px; }
  .bst-pagination { padding: 4px 2px 12px; }
  .bst-pagination-buttons { gap: 3px; }
  .bst-pagination-buttons button { flex: 1; min-width: 0; padding: 8px 1px; font-size: 11px; }
  .bst-pagination-buttons button.bst-pag-nav { flex: 1.35; }
}

@media (max-width: 340px) {
  .bst-grid { grid-template-columns: 1fr; }
}
/* APK STORE VIEW (CARD APK CLICK PAGE) */
#view-apk-store.bst-subpage-container {
  display: none;
  padding: 12px 10px 20px;
}
#view-apk-store.bst-subpage-container.active {
  display: block;
}
.bst-apk-top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border);
}
.bst-apk-top-title {
  margin: 0;
  font-size: 16px;
  font-weight: 800;
  color: var(--text);
}
.bst-apk-back-btn {
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 800;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  background: linear-gradient(120deg, #ff5e00, #ff8500, #ffb347);
  color: #fff;
  box-shadow: 0 3px 9px rgba(255, 117, 0, 0.2);
  transition: filter 0.2s ease, transform 0.2s ease;
}
.bst-apk-back-btn:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
}

.bst-apk-btn {
  overflow: hidden;
}

.bst-apk-btn.bst-apk-progressing {
  pointer-events: none;
  background: linear-gradient(120deg, #0d47a1, #1565c0) !important;
  color: #ffffff !important;
}

.bst-apk-btn .bst-btn-progress-fill {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: 0%;
  background: linear-gradient(90deg, #00c853, #00e676);
  transition: width 0.1s linear;
  z-index: 1;
  pointer-events: none;
}

.bst-apk-btn .bst-btn-progress-label {
  position: relative;
  z-index: 2;
  pointer-events: none;
  font-size: 11px;
  font-weight: 800;
  color: #ffffff;
  white-space: nowrap;
}

/* SUBTLE THEME-MATCHED GLOW ON CARDS & ACTIVITY BOXES */
.bst-item-container:hover,
.bst-item-container.bst-card-glow {
  border-color: rgba(var(--accent-rgb, 233, 90, 0), 0.85);
  box-shadow:
    0 0 14px rgba(var(--accent-rgb, 233, 90, 0), 0.42),
    0 0 28px rgba(var(--accent-rgb, 233, 90, 0), 0.22),
    inset 0 0 10px rgba(var(--accent-rgb, 233, 90, 0), 0.12);
}

.bst-activity-row {
  position: relative;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16), 0 0 8px rgba(var(--accent-rgb, 233, 90, 0), 0.14) !important;
  border-color: rgba(var(--accent-rgb, 233, 90, 0), 0.28) !important;
}

.bst-activity-row:hover,
.bst-activity-row.bst-activity-glow {
  border-color: rgba(var(--accent-rgb, 233, 90, 0), 0.82) !important;
  box-shadow:
    0 0 13px rgba(var(--accent-rgb, 233, 90, 0), 0.38),
    0 0 24px rgba(var(--accent-rgb, 233, 90, 0), 0.18),
    inset 0 0 8px rgba(var(--accent-rgb, 233, 90, 0), 0.1) !important;
}

.bst-activity-views-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
  font-size: 11px;
  font-weight: 700;
}

.bst-activity-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(var(--accent-rgb, 233, 90, 0), 0.13);
  border: 1px solid rgba(var(--accent-rgb, 233, 90, 0), 0.3);
  color: var(--orange-light);
}

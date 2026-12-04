<script>
/* 1. THREE-LINE DRAWER MENU */
(function() {
  var menuToggle = document.getElementById("vg-menu-toggle");
  var drawer = document.getElementById("vg-drawer");
  var drawerClose = document.getElementById("vg-drawer-close");
  var overlay = document.getElementById("vg-overlay");

  function openDrawer() {
    if (!drawer || !overlay) return;
    drawer.classList.add("open");
    overlay.classList.add("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    if (!drawer || !overlay) return;
    drawer.classList.remove("open");
    overlay.classList.remove("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }
  if (menuToggle) menuToggle.addEventListener("click", function(e) {
    e.preventDefault(); e.stopPropagation();
    if (drawer.classList.contains("open")) closeDrawer(); else openDrawer();
  });
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeDrawer(); });

  var mHist = document.getElementById("vg-menu-history");
  if (mHist) mHist.addEventListener("click", function(e) {
    e.preventDefault(); closeDrawer();
    var sec = document.getElementById("historySectionBox");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  var mRec = document.getElementById("vg-menu-recovery");
  if (mRec) mRec.addEventListener("click", function(e) {
    e.preventDefault(); closeDrawer();
    var btn = document.getElementById("recoveryModalBtn");
    if (btn) btn.click();
  });
  var mBak = document.getElementById("vg-menu-backup");
  if (mBak) mBak.addEventListener("click", function(e) {
    e.preventDefault(); closeDrawer();
    var btn = document.getElementById("backupModalBtn");
    if (btn) btn.click();
  });
})();

/* 2. 30 VIP THEMES & DARK/LIGHT MODE */
(function() {
  var upperThemes = [
    { accent: "#a5b4fc", border: "rgba(99,102,241,0.38)", bg: "#0a0a1a", panel: "linear-gradient(145deg,#171738,#0a0a1a)", card: "linear-gradient(145deg,#252554,#0f0f26)", btn: "linear-gradient(135deg,#343473,#151536)", header: "linear-gradient(115deg,#4f46e5 0%,#6366f1 50%,#a5b4fc 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(99,102,241,0.2),transparent 42%),linear-gradient(135deg,#0a0a1a 0%,#171738 100%)" },
    { accent: "#c084fc", border: "rgba(147,51,234,0.38)", bg: "#050508", panel: "linear-gradient(145deg,#18122b,#090614)", card: "linear-gradient(145deg,#23193a,#100b1e)", btn: "linear-gradient(135deg,#2e1a47,#130922)", header: "linear-gradient(115deg,#9333ea 0%,#c084fc 50%,#f43f5e 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(147,51,234,0.2),transparent 42%),linear-gradient(135deg,#0f081c 0%,#1a0b2e 100%)" },
    { accent: "#34d399", border: "rgba(16,185,129,0.38)", bg: "#02120a", panel: "linear-gradient(145deg,#062816,#02120a)", card: "linear-gradient(145deg,#0b3820,#041a0e)", btn: "linear-gradient(135deg,#0f4a29,#052112)", header: "linear-gradient(115deg,#059669 0%,#10b981 50%,#34d399 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(16,185,129,0.2),transparent 42%),linear-gradient(135deg,#02120a 0%,#062816 100%)" },
    { accent: "#c084fc", border: "rgba(147,51,234,0.38)", bg: "#10071a", panel: "linear-gradient(145deg,#241038,#10071a)", card: "linear-gradient(145deg,#381856,#1b0c2b)", btn: "linear-gradient(135deg,#4b2075,#220e36)", header: "linear-gradient(115deg,#6b21a8 0%,#9333ea 50%,#c084fc 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(147,51,234,0.2),transparent 42%),linear-gradient(135deg,#10071a 0%,#241038 100%)" },
    { accent: "#fca5a5", border: "rgba(239,68,68,0.38)", bg: "#140505", panel: "linear-gradient(145deg,#2b0f0f,#140505)", card: "linear-gradient(145deg,#451717,#1f0808)", btn: "linear-gradient(135deg,#5c2020,#260a0a)", header: "linear-gradient(115deg,#dc2626 0%,#ef4444 50%,#fca5a5 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(239,68,68,0.2),transparent 42%),linear-gradient(135deg,#140505 0%,#2b0f0f 100%)" },
    { accent: "#38bdf8", border: "rgba(14,165,233,0.38)", bg: "#02101a", panel: "linear-gradient(145deg,#0a2538,#02101a)", card: "linear-gradient(145deg,#0f3754,#051b2b)", btn: "linear-gradient(135deg,#164a70,#082236)", header: "linear-gradient(115deg,#0284c7 0%,#0ea5e9 50%,#38bdf8 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(14,165,233,0.2),transparent 42%),linear-gradient(135deg,#02101a 0%,#0a2538 100%)" },
    { accent: "#fcd34d", border: "rgba(245,158,11,0.38)", bg: "#171203", panel: "linear-gradient(145deg,#332706,#171203)", card: "linear-gradient(145deg,#52400a,#211904)", btn: "linear-gradient(135deg,#6e550d,#2d2306)", header: "linear-gradient(115deg,#d97706 0%,#f59e0b 50%,#fcd34d 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(245,158,11,0.2),transparent 42%),linear-gradient(135deg,#171203 0%,#332706 100%)" },
    { accent: "#9ca3af", border: "rgba(156,163,175,0.35)", bg: "#111111", panel: "linear-gradient(145deg,#222222,#111111)", card: "linear-gradient(145deg,#333333,#1a1a1a)", btn: "linear-gradient(135deg,#444444,#222222)", header: "linear-gradient(115deg,#374151 0%,#4b5563 50%,#9ca3af 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(107,114,128,0.2),transparent 42%),linear-gradient(135deg,#111111 0%,#222222 100%)" },
    { accent: "#5eead4", border: "rgba(20,184,166,0.38)", bg: "#011616", panel: "linear-gradient(145deg,#032d2d,#011616)", card: "linear-gradient(145deg,#064545,#021f1f)", btn: "linear-gradient(135deg,#095c5c,#032d2d)", header: "linear-gradient(115deg,#0d9488 0%,#14b8a6 50%,#5eead4 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(20,184,166,0.2),transparent 42%),linear-gradient(135deg,#011616 0%,#032d2d 100%)" },
    { accent: "#e879f9", border: "rgba(192,132,252,0.38)", bg: "#16061a", panel: "linear-gradient(145deg,#2e0d36,#16061a)", card: "linear-gradient(145deg,#471454,#210826)", btn: "linear-gradient(135deg,#5e1c6e,#2c0b33)", header: "linear-gradient(115deg,#a21caf 0%,#c084fc 50%,#e879f9 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(192,132,252,0.2),transparent 42%),linear-gradient(135deg,#16061a 0%,#2e0d36 100%)" },
    { accent: "#bef264", border: "rgba(132,204,22,0.38)", bg: "#081404", panel: "linear-gradient(145deg,#132e09,#081404)", card: "linear-gradient(145deg,#1f470e,#0d2106)", btn: "linear-gradient(135deg,#2b6114,#122b08)", header: "linear-gradient(115deg,#65a30d 0%,#84cc16 50%,#bef264 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(132,204,22,0.2),transparent 42%),linear-gradient(135deg,#081404 0%,#132e09 100%)" },
    { accent: "#fdba74", border: "rgba(249,115,22,0.38)", bg: "#1a0808", panel: "linear-gradient(145deg,#381212,#1a0808)", card: "linear-gradient(145deg,#591d1d,#260c0c)", btn: "linear-gradient(135deg,#752626,#331010)", header: "linear-gradient(115deg,#ea580c 0%,#f97316 50%,#fdba74 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(249,115,22,0.2),transparent 42%),linear-gradient(135deg,#1a0808 0%,#381212 100%)" },
    { accent: "#ffb347", border: "rgba(255,147,40,0.28)", bg: "#090d16", panel: "linear-gradient(145deg,#151b2a,#0c111d)", card: "linear-gradient(145deg,#211e1b,#121722)", btn: "linear-gradient(135deg,#1f293d,#111827)", header: "linear-gradient(115deg,#e95a00 0%,#ff8500 45%,#ffb347 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(255,133,0,0.16),transparent 42%),linear-gradient(135deg,#101827 0%,#17152b 48%,#101827 100%)" },
    { accent: "#f472b6", border: "rgba(219,39,119,0.38)", bg: "#1c040d", panel: "linear-gradient(145deg,#3d091d,#1c040d)", card: "linear-gradient(145deg,#5e0e2d,#2a0614)", btn: "linear-gradient(135deg,#7d133c,#38081b)", header: "linear-gradient(115deg,#be185d 0%,#db2777 50%,#f472b6 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(219,39,119,0.2),transparent 42%),linear-gradient(135deg,#1c040d 0%,#3d091d 100%)" },
    { accent: "#7dd3fc", border: "rgba(2,132,199,0.38)", bg: "#0a1118", panel: "linear-gradient(145deg,#132232,#0a1118)", card: "linear-gradient(145deg,#1d364f,#0f1b26)", btn: "linear-gradient(135deg,#284c6e,#142536)", header: "linear-gradient(115deg,#0369a1 0%,#0284c7 50%,#7dd3fc 100%)", footer: "radial-gradient(circle at 0% 0%,rgba(2,132,199,0.2),transparent 42%),linear-gradient(135deg,#0a1118 0%,#132232 100%)" },
    { accent: "#fbbf24", border: "rgba(251,191,36,0.38)", bg: "#100b04", panel: "linear-gradient(145deg,#2a1c08,#100b04)", card: "linear-gradient(145deg,#49300b,#2a1c08)", btn: "linear-gradient(135deg,#60420d,#2a1c08)", header: "linear-gradient(115deg,#b77908 0%,#fbbf24 100%)", footer: "radial-gradient(circle at 0% 0%,#b7790833,transparent 48%),linear-gradient(135deg,#100b04,#2a1c08)" },
    { accent: "#bae6fd", border: "rgba(56,189,248,0.38)", bg: "#07131f", panel: "linear-gradient(145deg,#102a40,#07131f)", card: "linear-gradient(145deg,#183d59,#102a40)", btn: "linear-gradient(135deg,#205578,#102a40)", header: "linear-gradient(115deg,#0284c7 0%,#bae6fd 100%)", footer: "radial-gradient(circle at 0% 0%,#0284c733,transparent 48%),linear-gradient(135deg,#07131f,#102a40)" },
    { accent: "#f9a8d4", border: "rgba(244,114,182,0.38)", bg: "#1b0912", panel: "linear-gradient(145deg,#351324,#1b0912)", card: "linear-gradient(145deg,#4a1b31,#351324)", btn: "linear-gradient(135deg,#642342,#351324)", header: "linear-gradient(115deg,#db2777 0%,#f9a8d4 100%)", footer: "radial-gradient(circle at 0% 0%,#db277733,transparent 48%),linear-gradient(135deg,#1b0912,#351324)" },
    { accent: "#99f6e4", border: "rgba(20,184,166,0.38)", bg: "#04191b", panel: "linear-gradient(145deg,#073235,#04191b)", card: "linear-gradient(145deg,#0b4546,#073235)", btn: "linear-gradient(135deg,#12615c,#073235)", header: "linear-gradient(115deg,#14b8a6 0%,#99f6e4 100%)", footer: "radial-gradient(circle at 0% 0%,#14b8a633,transparent 48%),linear-gradient(135deg,#04191b,#073235)" },
    { accent: "#93c5fd", border: "rgba(59,130,246,0.38)", bg: "#050c27", panel: "linear-gradient(145deg,#101c48,#050c27)", card: "linear-gradient(145deg,#192b63,#101c48)", btn: "linear-gradient(135deg,#253d86,#101c48)", header: "linear-gradient(115deg,#3b82f6 0%,#93c5fd 100%)", footer: "radial-gradient(circle at 0% 0%,#3b82f633,transparent 48%),linear-gradient(135deg,#050c27,#101c48)" },
    { accent: "#fdba74", border: "rgba(251,146,60,0.38)", bg: "#190d08", panel: "linear-gradient(145deg,#32190e,#190d08)", card: "linear-gradient(145deg,#4c2515,#32190e)", btn: "linear-gradient(135deg,#68351b,#32190e)", header: "linear-gradient(115deg,#c26932 0%,#fdba74 100%)", footer: "radial-gradient(circle at 0% 0%,#c2693233,transparent 48%),linear-gradient(135deg,#190d08,#32190e)" },
    { accent: "#c4b5fd", border: "rgba(139,92,246,0.38)", bg: "#10091e", panel: "linear-gradient(145deg,#201039,#10091e)", card: "linear-gradient(145deg,#301653,#201039)", btn: "linear-gradient(135deg,#432070,#201039)", header: "linear-gradient(115deg,#8b5cf6 0%,#c4b5fd 100%)", footer: "radial-gradient(circle at 0% 0%,#8b5cf633,transparent 48%),linear-gradient(135deg,#10091e,#201039)" },
    { accent: "#a7f3d0", border: "rgba(16,185,129,0.38)", bg: "#04130e", panel: "linear-gradient(145deg,#09271b,#04130e)", card: "linear-gradient(145deg,#103c29,#09271b)", btn: "linear-gradient(135deg,#185338,#09271b)", header: "linear-gradient(115deg,#059669 0%,#a7f3d0 100%)", footer: "radial-gradient(circle at 0% 0%,#05966933,transparent 48%),linear-gradient(135deg,#04130e,#09271b)" },
    { accent: "#fda4af", border: "rgba(225,29,72,0.38)", bg: "#1a0610", panel: "linear-gradient(145deg,#340b20,#1a0610)", card: "linear-gradient(145deg,#4b102d,#340b20)", btn: "linear-gradient(135deg,#67153e,#340b20)", header: "linear-gradient(115deg,#e11d48 0%,#fda4af 100%)", footer: "radial-gradient(circle at 0% 0%,#e11d4833,transparent 48%),linear-gradient(135deg,#1a0610,#340b20)" },
    { accent: "#fde68a", border: "rgba(245,158,11,0.38)", bg: "#1a1002", panel: "linear-gradient(145deg,#332006,#1a1002)", card: "linear-gradient(145deg,#4b2d08,#332006)", btn: "linear-gradient(135deg,#68400a,#332006)", header: "linear-gradient(115deg,#f59e0b 0%,#fde68a 100%)", footer: "radial-gradient(circle at 0% 0%,#f59e0b33,transparent 48%),linear-gradient(135deg,#1a1002,#332006)" },
    { accent: "#cbd5e1", border: "rgba(148,163,184,0.35)", bg: "#0a111a", panel: "linear-gradient(145deg,#172331,#0a111a)", card: "linear-gradient(145deg,#223548,#172331)", btn: "linear-gradient(135deg,#2e465d,#172331)", header: "linear-gradient(115deg,#64748b 0%,#cbd5e1 100%)", footer: "radial-gradient(circle at 0% 0%,#64748b33,transparent 48%),linear-gradient(135deg,#0a111a,#172331)" },
    { accent: "#d9f99d", border: "rgba(132,204,22,0.38)", bg: "#091303", panel: "linear-gradient(145deg,#172b08,#091303)", card: "linear-gradient(145deg,#25420c,#172b08)", btn: "linear-gradient(135deg,#365e11,#172b08)", header: "linear-gradient(115deg,#84cc16 0%,#d9f99d 100%)", footer: "radial-gradient(circle at 0% 0%,#84cc1633,transparent 48%),linear-gradient(135deg,#091303,#172b08)" },
    { accent: "#f5d0fe", border: "rgba(192,132,252,0.38)", bg: "#190b17", panel: "linear-gradient(145deg,#30152b,#190b17)", card: "linear-gradient(145deg,#48203f,#30152b)", btn: "linear-gradient(135deg,#612b53,#30152b)", header: "linear-gradient(115deg,#c084fc 0%,#f5d0fe 100%)", footer: "radial-gradient(circle at 0% 0%,#c084fc33,transparent 48%),linear-gradient(135deg,#190b17,#30152b)" },
    { accent: "#fdba74", border: "rgba(249,115,22,0.38)", bg: "#190805", panel: "linear-gradient(145deg,#35110a,#190805)", card: "linear-gradient(145deg,#4e190d,#35110a)", btn: "linear-gradient(135deg,#6d2412,#35110a)", header: "linear-gradient(115deg,#f97316 0%,#fdba74 100%)", footer: "radial-gradient(circle at 0% 0%,#f9731633,transparent 48%),linear-gradient(135deg,#190805,#35110a)" },
    { accent: "#a5f3fc", border: "rgba(6,182,212,0.38)", bg: "#041317", panel: "linear-gradient(145deg,#09272d,#041317)", card: "linear-gradient(145deg,#10383f,#09272d)", btn: "linear-gradient(135deg,#174c55,#09272d)", header: "linear-gradient(115deg,#06b6d4 0%,#a5f3fc 100%)", footer: "radial-gradient(circle at 0% 0%,#06b6d433,transparent 48%),linear-gradient(135deg,#041317,#09272d)" }
  ];

  var idx = 1;
  try { idx = parseInt(localStorage.getItem("israr_urlshort_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_urlshort_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_urlshort_theme_idx", String(idx)); localStorage.setItem("israr_urlshort_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_urlshort_theme_idx", String(idx)); } catch (e) {}
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = String(idx);
    var st = document.getElementById("darkmodeStatus");
    if (st) st.textContent = darkOn ? "On" : "Off";

    var lightLinkColors = ["#4f46e5","#9333ea","#059669","#7e22ce","#dc2626","#0284c7","#d97706","#374151","#0d9488","#a21caf","#4d7c0f","#ea580c","#e95a00","#be185d","#0369a1","#b45309","#0284c7","#db2777","#0f766e","#2563eb","#c2410c","#7c3aed","#047857","#e11d48","#d97706","#475569","#65a30d","#9333ea","#ea580c","#0891b2"];
    document.documentElement.style.setProperty("--link-light-accent", lightLinkColors[idx - 1] || "#4f46e5");

    if (!darkOn) {
      document.body.classList.add("light-mode");
      ["--bg","--panel-bg","--card-bg","--btn-bg","--header-bg","--footer-bg","--accent","--border"].forEach(function(v) { document.documentElement.style.removeProperty(v); });
      return;
    }
    document.body.classList.remove("light-mode");
    var t = upperThemes[idx - 1] || upperThemes[0];
    document.documentElement.style.setProperty("--bg", t.bg);
    document.documentElement.style.setProperty("--panel-bg", t.panel);
    document.documentElement.style.setProperty("--card-bg", t.card);
    document.documentElement.style.setProperty("--btn-bg", t.btn);
    document.documentElement.style.setProperty("--header-bg", t.header);
    document.documentElement.style.setProperty("--footer-bg", t.footer);
    if (t.accent) document.documentElement.style.setProperty("--accent", t.accent);
    if (t.border) document.documentElement.style.setProperty("--border", t.border);
  }

  window.applyVipThemeMain = function() { idx++; if (idx > upperThemes.length) idx = 1; syncUpperTheme(idx); };
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_urlshort_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

  var themeBtn = document.getElementById("vipThemeCycleBtn");
  if (themeBtn) themeBtn.addEventListener("click", window.applyVipThemeMain);
  var darkBtn = document.getElementById("themeToggleBtn");
  if (darkBtn) darkBtn.addEventListener("click", window.toggleDarkMode);

  syncUpperTheme(idx);
})();

/* 3. BACKGROUND BUBBLE CANVAS */
(function() {
  var canvas = document.getElementById("bubble");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  window.addEventListener("resize", function() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
  function Bubble(x, y, r, s) { this.x = x; this.y = y; this.r = r; this.s = s; this.d = Math.random() * 0.5 - 0.25; this.t = Math.random() * 100; }
  Bubble.prototype.draw = function() {
    var sc = 0.7 + Math.sin(this.t * 0.05) * 0.3, al = 0.25 * (0.5 + sc * 0.5);
    var g = ctx.createRadialGradient(this.x, this.y, this.r * 0.2, this.x, this.y, this.r);
    g.addColorStop(0, "rgba(255,255,255," + al + ")"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  };
  Bubble.prototype.upd = function() {
    this.y -= this.s; this.x += this.d; this.t += 1;
    if (this.y + this.r < 0) { this.r = Math.random() * 3 + 3; this.x = Math.random() * canvas.width; this.y = canvas.height + this.r; this.s = Math.random() * 0.25 + 0.05; }
    this.draw();
  };
  var bubbles = [];
  for (var i = 0; i < 18; i++) bubbles.push(new Bubble(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 3 + 3, Math.random() * 0.25 + 0.05));
  (function anim() { requestAnimationFrame(anim); ctx.clearRect(0, 0, canvas.width, canvas.height); for (var j = 0; j < bubbles.length; j++) bubbles[j].upd(); })();
})();

/* 4. URL SHORTENER TOOL CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initVipUrlShortenerTool() { if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", initVipUrlShortenerTool); return; }
  var recoveryModalBtn = document.getElementById("recoveryModalBtn");
  var backupModalBtn = document.getElementById("backupModalBtn");
  var longUrlInput = document.getElementById("long-url-input");
  var customUrlInput = document.getElementById("custom-url-input");
  var randomAliasBtn = document.getElementById("random-alias-btn");
  var generateBtn = document.getElementById("generate-btn");
  var clearBtn = document.getElementById("clear-btn");
  var undoBtn = document.getElementById("undo-btn");
  var copyLongUrlBtn = document.getElementById("copy-long-url-btn");
  var pasteBtn = document.getElementById("paste-btn");
  var originalUrlOutput = document.getElementById("originalUrlOutput");
  var copyUrlBtn = document.getElementById("copy-url-btn");
  var openUrlBtn = document.getElementById("open-url-btn");
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteSelectedBtn = document.getElementById("delete-selected-btn");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  var history = [];
  var recoveryTrash = [];
  var progressInterval = null;
  var lastClearedText = "";
  var promptHistory = [longUrlInput ? longUrlInput.value : ""];
  var historyIndex = 0;

  try {
    var savedHist = localStorage.getItem("israr_urlshort_history");
    if (savedHist) history = JSON.parse(savedHist);
    var savedTrash = localStorage.getItem("israr_urlshort_recovery");
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash);
  } catch (e) { history = []; recoveryTrash = []; }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function getRelatedActivity() {
    try { return JSON.parse(localStorage.getItem("israr_lab_related_activity") || "[]"); } catch (e) { return []; }
  }

  function addUserActivity(action, title, url) {
    try {
      var list = getRelatedActivity();
      var cleanTitle = String(title || "").trim();
      if (!cleanTitle) return;
      list.unshift({ action: String(action || "Activity"), title: cleanTitle, url: String(url || ""), time: Date.now() });
      if (list.length > 200) list = list.slice(0, 200);
      localStorage.setItem("israr_lab_related_activity", JSON.stringify(list));
    } catch (e) {}
  }

  clearBtn.addEventListener("click", function() {
    if (longUrlInput.value) lastClearedText = longUrlInput.value;
    longUrlInput.value = "";
    originalUrlOutput.value = "";
    openUrlBtn.href = "#";
    undoBtn.disabled = false;
    longUrlInput.dispatchEvent(new Event("input"));
  });

  var updUndoRedo = function() { undoBtn.disabled = !lastClearedText && historyIndex <= 0; };
  updUndoRedo();
  var saveTimeout;
  longUrlInput.addEventListener("input", function() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(function() {
      if (historyIndex < promptHistory.length - 1) { promptHistory = promptHistory.slice(0, historyIndex + 1); }
      if (promptHistory[historyIndex] !== longUrlInput.value) { promptHistory.push(longUrlInput.value); historyIndex++; }
      updUndoRedo();
    }, 300);
  });

  undoBtn.addEventListener("click", function() {
    if (lastClearedText) { longUrlInput.value = lastClearedText; lastClearedText = ""; undoBtn.disabled = true; longUrlInput.dispatchEvent(new Event("input")); return; }
    if (historyIndex > 0) { historyIndex--; longUrlInput.value = promptHistory[historyIndex]; updUndoRedo(); }
  });

  copyLongUrlBtn.addEventListener("click", function() {
    if (!longUrlInput.value) return;
    israrCopyText(longUrlInput.value).then(function(ok) {
      if (ok) {
        var o = copyLongUrlBtn.innerHTML;
        copyLongUrlBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(function() { copyLongUrlBtn.innerHTML = o; }, 2000);
      }
    });
  });

  pasteBtn.addEventListener("click", function() {
    navigator.clipboard.readText().then(function(t) {
      longUrlInput.value = t;
      longUrlInput.focus();
      longUrlInput.dispatchEvent(new Event("input"));
    }).catch(function() { alert("Paste permission not available."); });
  });

  randomAliasBtn.addEventListener("click", function() {
    customUrlInput.value = Math.random().toString(36).substring(2, 8);
  });

  copyUrlBtn.addEventListener("click", function() {
    if (!originalUrlOutput.value) return;
    israrCopyText(originalUrlOutput.value).then(function(ok) {
      if (ok) {
        var o = copyUrlBtn.innerHTML;
        copyUrlBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(function() { copyUrlBtn.innerHTML = o; }, 2000);
      }
    });
  });

  openUrlBtn.addEventListener("click", function(e) {
    var href = openUrlBtn.getAttribute("href") || "";
    if (!href || href === "#") {
      e.preventDefault();
      alert("Please generate a VIP link first.");
    }
  });

  generateBtn.addEventListener("click", async function() {
    if (generateBtn.disabled) return;
    var longUrl = longUrlInput.value.trim();
    if (!longUrl) { alert("Please enter a valid URL first."); return; }
    var customAlias = customUrlInput.value.trim();
    if (!customAlias) customAlias = Math.random().toString(36).substring(2, 8);

    setLoad(true);
    var shortUrl = "https://vip.sh/" + customAlias;
    var wordCount = longUrl.split(/\s+/).filter(Boolean).length;
    var charCount = longUrl.length;

    originalUrlOutput.value = shortUrl;
    openUrlBtn.href = longUrl;

    setTimeout(function() {
      setLoad(false);
      saveHist(longUrl, shortUrl, wordCount, charCount);
      addUserActivity("Generate Short URL", longUrl.substring(0, 35) + "...", shortUrl);
    }, 1000);
  });

  function setLoad(isLoad) {
    generateBtn.disabled = isLoad;
    [clearBtn, undoBtn, copyLongUrlBtn, pasteBtn, longUrlInput, customUrlInput, randomAliasBtn].forEach(function(el) { el.disabled = !!isLoad; });
    if (isLoad) {
      generateBtn.innerHTML = '<div class="loader-cont"><div class="loader"></div><span class="loader-num">0</span></div><span>Shortening...</span>';
      var p = 0;
      var ln = generateBtn.querySelector(".loader-num");
      progressInterval = setInterval(function() {
        if (p < 99) { p += Math.floor(Math.random() * 6) + 2; p = Math.min(p, 99); if (ln) ln.textContent = p; }
        else { clearInterval(progressInterval); progressInterval = null; }
      }, 10);
    } else {
      if (progressInterval) clearInterval(progressInterval);
      progressInterval = null;
      generateBtn.innerHTML = '<i class="fas fa-bolt"></i> Generate VIP Link';
    }
  }

  function saveHist(text, url, words, chars) {
    var e = { id: Date.now(), text: text, url: url, words: words, chars: chars, timestamp: new Date().toISOString() };
    history.unshift(e);
    if (history.length > 200) history.pop();
    localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
    renderHist();
  }

  function loadHist() { renderHist(); }
  window.renderHistoryList = renderHist;

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  async function israrCopyText(text) {
    var value = String(text || "");
    if (!value) {
      alert("Copy karne ke liye URL available nahi hai.");
      return false;
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return true;
      }
    } catch (err) {}
    try {
      var area = document.createElement("textarea");
      area.value = value;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      area.style.top = "0";
      document.body.appendChild(area);
      area.focus();
      area.select();
      area.setSelectionRange(0, area.value.length);
      var copied = document.execCommand("copy");
      area.remove();
      if (copied) return true;
    } catch (err) {}
    window.prompt("URL ko manually copy karein:", value);
    return false;
  }

  function renderHist() {
    historyList.innerHTML = "";
    historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch.value || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm) || String(item.url || "").toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      updDelAll();
      updDelSel();
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var highlightedText = highlightSearchTerm(item.text, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div class="sel-icon" style="cursor:pointer;flex-shrink:0;"><i class="far fa-circle" style="font-size:14px;"></i></div>' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + '</div>' +
            '<div class="hist-time-line">' + dateStr + ' | Words: ' + item.words + ', Chars: ' + item.chars + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy-code title="Copy original long URL">LONG URL</button>' +
          '<button type="button" class="h-btn" data-copy-url title="Copy generated short URL">Short URL</button>' +
          '<button type="button" class="h-btn" data-share title="Share this link">Share URL</button>' +
          '<button type="button" class="h-btn del" data-del title="Delete this history item">Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        longUrlInput.value = item.text;
        originalUrlOutput.value = item.url;
        openUrlBtn.href = item.text;
        window.scrollTo({ top: 0, behavior: "smooth" });
        longUrlInput.dispatchEvent(new Event("input"));
      });

      div.querySelector(".sel-icon").addEventListener("click", function(e) {
        e.stopPropagation();
        div.classList.toggle("selected");
        var ic = div.querySelector(".sel-icon i");
        if (div.classList.contains("selected")) {
          ic.className = "fas fa-check-circle";
          div.querySelector(".sel-icon").style.color = "var(--orange)";
        } else {
          ic.className = "far fa-circle";
          div.querySelector(".sel-icon").style.color = "";
        }
        updDelSel();
      });

      div.querySelector("[data-copy-code]").addEventListener("click", async function(e) {
        e.preventDefault();
        e.stopPropagation();
        var btn = e.currentTarget;
        var copied = await israrCopyText(item.text);
        if (copied) {
          btn.textContent = "Copied!";
          setTimeout(function() { btn.textContent = "LONG URL"; }, 1500);
        }
      });

      div.querySelector("[data-copy-url]").addEventListener("click", async function(e) {
        e.preventDefault();
        e.stopPropagation();
        var btn = e.currentTarget;
        var copied = await israrCopyText(item.url);
        if (copied) {
          btn.textContent = "Copied!";
          setTimeout(function() { btn.textContent = "Short URL"; }, 1500);
        }
      });

      div.querySelector("[data-share]").addEventListener("click", async function(e) {
        e.preventDefault();
        e.stopPropagation();
        var btn = e.currentTarget;
        var shareUrl = String(item.url || "").trim();
        if (!shareUrl) {
          alert("Share karne ke liye Short URL available nahi hai.");
          return;
        }
        var shareData = {
          title: "Israr Tool Zone VIP URL Shortener PRO",
          text: "Yeh short link dekhein:",
          url: shareUrl
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
            btn.textContent = "Shared!";
            setTimeout(function() { btn.textContent = "Share URL"; }, 1500);
            return;
          } catch (err) {
            if (err && err.name === "AbortError") return;
          }
        }
        try {
          if (window.parent && window.parent !== window && window.parent.navigator && typeof window.parent.navigator.share === "function") {
            await window.parent.navigator.share(shareData);
            btn.textContent = "Shared!";
            setTimeout(function() { btn.textContent = "Share URL"; }, 1500);
            return;
          }
        } catch (err2) {}
        var copied = await israrCopyText(shareUrl);
        if (copied) {
          btn.textContent = "Copied!";
          setTimeout(function() { btn.textContent = "Share URL"; }, 1500);
          alert("Short URL copy ho gaya. Ab aap ise share kar sakte hain.");
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
          renderHist();
        }
      });

      historyList.appendChild(div);
    });
    updDelAll();
    updDelSel();
  }

  historySearch.addEventListener("input", function() {
    renderHist();
  });

  if (deleteSelectedBtn) deleteSelectedBtn.addEventListener("click", function() {
    var sel = document.querySelectorAll(".hist-item.selected");
    if (sel.length === 0 || !confirm("Delete " + sel.length + " selected items?")) return;
    var ids = Array.from(sel).map(function(i) { return parseInt(i.dataset.id, 10); });
    var toRem = history.filter(function(h) { return ids.includes(h.id); });
    recoveryTrash = toRem.concat(recoveryTrash);
    localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
    history = history.filter(function(h) { return !ids.includes(h.id); });
    localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
    renderHist();
  });

  deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Link History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_urlshort_history");
        renderHist();
      }
    );
  });

  function updDelSel() {
    var sel = document.querySelectorAll(".hist-item.selected");
    if (deleteSelectedBtn) deleteSelectedBtn.disabled = sel.length === 0;
  }
  function updDelAll() { if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0; }
  loadHist();

  // FULL PAGE SUBVIEWS (RECOVERY & BACKUP MODALS)
  var subPage = document.getElementById("subPageView");
  var subPageTitle = document.getElementById("subPageTitle");
  var subPageActionButtons = document.getElementById("subPageActionButtons");
  var subPageContentBody = document.getElementById("subPageContentBody");
  var recMarkMode = false;

  function showThemedConfirm(titleText, msgText, okLabel, isDanger, onConfirm) {
    var modal = document.getElementById("vgThemedConfirmModal");
    var titleEl = document.getElementById("vgConfirmTitle");
    var msgEl = document.getElementById("vgConfirmMsg");
    var okBtn = document.getElementById("vgConfirmOkBtn");
    var cancelBtn = document.getElementById("vgConfirmCancelBtn");
    if (!modal || !okBtn || !cancelBtn) {
      if (confirm(msgText) && typeof onConfirm === "function") onConfirm();
      return;
    }
    titleEl.textContent = titleText || "Confirm";
    msgEl.textContent = msgText || "Are you sure?";
    okBtn.textContent = okLabel || "OK";
    okBtn.className = isDanger ? "sec-btn danger" : "sec-btn";
    modal.classList.add("active");

    function cleanup() {
      modal.classList.remove("active");
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
    }
    cancelBtn.onclick = function() { cleanup(); };
    modal.onclick = function(e) { if (e.target === modal) cleanup(); };
    okBtn.onclick = function() {
      cleanup();
      if (typeof onConfirm === "function") onConfirm();
    };
  }

  function updateRecoveryTopBar() {
    var selectedCount = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected").length;
    var markBtnText = (recMarkMode && selectedCount > 0)
      ? ("Confirm Delete (" + selectedCount + ")")
      : (recMarkMode ? "Cancel Mark" : "✓ Mark");
    var markBtnClass = (recMarkMode && selectedCount > 0) ? "sec-btn danger" : "sec-btn";
    var restoreBtnText = (recMarkMode && selectedCount > 0)
      ? ("↻ Restore (" + selectedCount + ")")
      : "↻ Restore";

    subPageActionButtons.className = "sec-actions israr-lab-recovery-actions";
    subPageActionButtons.innerHTML =
      '<button type="button" class="sec-btn" onclick="closeSubPage()">← Back</button>' +
      '<button type="button" class="' + markBtnClass + '" id="recTopMarkBtn" onclick="handleRecoveryMarkBtn()">' + markBtnText + '</button>' +
      '<button type="button" class="sec-btn danger" onclick="clearAllRecoveryModal()">All Delete</button>' +
      '<button type="button" class="sec-btn" onclick="handleRecoveryRestoreBtn()">' + restoreBtnText + '</button>';
  }

  // Recovery & Backup handled directly by fast subview controller

  window.closeSubPage = function() {
    recMarkMode = false;
    subPage.style.display = "none";
    loadHist();
  };

  function cleanOldRecovery() {
    try {
      var now = Date.now();
      var thirtyDays = 30 * 24 * 60 * 60 * 1000;
      recoveryTrash = recoveryTrash.filter(function(item) {
        var t = new Date(item.timestamp).getTime();
        return (now - t) < thirtyDays;
      });
      localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
    } catch (e) {}
  }
  cleanOldRecovery();

  function getRemainingDays(timestamp) {
    var t = new Date(timestamp).getTime();
    var thirtyDays = 30 * 24 * 60 * 60 * 1000;
    var diff = thirtyDays - (Date.now() - t);
    var days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  }

  function renderRecoveryModalContent() {
    cleanOldRecovery();
    if (recoveryTrash.length === 0) {
      recMarkMode = false;
      subPageContentBody.innerHTML = '<p style="text-align:center; color:var(--muted); padding:40px;">No deleted items in recovery.</p>';
      updateRecoveryTopBar();
      return;
    }
    var html = '<div class="history-list-box' + (recMarkMode ? ' rec-mark-active' : '') + '" id="recoveryItemsWrap" style="max-height:none;">';
    recoveryTrash.forEach(function(item) {
      var remDays = getRemainingDays(item.timestamp);
      var dateStr = new Date(item.timestamp).toLocaleString();
      html +=
        '<div class="recovery-item hist-item" data-recovery-id="' + Number(item.id) + '" style="cursor:pointer;" onclick="toggleRecoverySelect(this)">' +
          '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
            '<div class="rec-tick-wrap" aria-hidden="true"><span class="rec-dot-circle">●</span></div>' +
            '<div style="flex-grow:1;overflow:hidden;">' +
              '<div class="hist-text-line">' + escapeHtml(item.text) + '</div>' +
              '<div class="hist-time-line">' + dateStr + ' | Permanent delete in: <strong>' + remDays + ' days</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="hist-btn-row" onclick="event.stopPropagation()">' +
            '<button type="button" class="h-btn" onclick="restoreSingleRecovery(' + Number(item.id) + ')" style="color:#00ff66 !important; border-color:#00ff66;">Restore</button>' +
            '<button type="button" class="h-btn" onclick="copyRecoveryCode(this, `' + encodeURIComponent(item.text) + '`)">LONG URL</button>' +
            '<button type="button" class="h-btn" onclick="copyRecoveryUrl(this, `' + encodeURIComponent(item.url) + '`)">Short URL</button>' +
            '<button type="button" class="h-btn del" onclick="permanentDeleteSingleRecovery(' + Number(item.id) + ')">Delete</button>' +
          '</div>' +
        '</div>';
    });
    html += "</div>";
    subPageContentBody.innerHTML = html;
    updateRecoveryTopBar();
  }

  window.toggleRecoverySelect = function(el) {
    if (!recMarkMode) {
      recMarkMode = true;
      var wrap = document.getElementById("recoveryItemsWrap");
      if (wrap) wrap.classList.add("rec-mark-active");
    }
    el.classList.toggle("recovery-selected");
    updateRecoveryTopBar();
  };

  window.handleRecoveryMarkBtn = function() {
    var items = subPageContentBody.querySelectorAll(".recovery-item");
    if (!items.length) {
      alert("Recovery me koi item nahi hai.");
      return;
    }
    if (!recMarkMode) {
      recMarkMode = true;
      var wrap = document.getElementById("recoveryItemsWrap");
      if (wrap) wrap.classList.add("rec-mark-active");
      updateRecoveryTopBar();
      return;
    }
    var sel = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
    if (!sel.length) {
      recMarkMode = false;
      var wrap2 = document.getElementById("recoveryItemsWrap");
      if (wrap2) wrap2.classList.remove("rec-mark-active");
      updateRecoveryTopBar();
      return;
    }
    var ids = Array.from(sel).map(function(el) { return Number(el.getAttribute("data-recovery-id")); });
    recoveryTrash = recoveryTrash.filter(function(h) { return !ids.includes(Number(h.id)); });
    localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
    recMarkMode = false;
    renderRecoveryModalContent();
  };

  window.restoreSingleRecovery = function(id) {
    id = Number(id);
    var item = recoveryTrash.find(function(h) { return Number(h.id) === id; });
    if (item) {
      history.unshift(item);
      localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
      recoveryTrash = recoveryTrash.filter(function(h) { return Number(h.id) !== id; });
      localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
      renderRecoveryModalContent();
      loadHist();
    }
  };

  window.copyRecoveryCode = function(btn, encodedText) {
    var decoded = decodeURIComponent(encodedText);
    israrCopyText(decoded).then(function(ok) {
      if (ok) {
        btn.textContent = "OK";
        setTimeout(function() { btn.textContent = "LONG URL"; }, 1500);
      }
    });
  };

  window.copyRecoveryUrl = function(btn, encodedUrl) {
    var decoded = decodeURIComponent(encodedUrl);
    israrCopyText(decoded).then(function(ok) {
      if (ok) {
        btn.textContent = "OK";
        setTimeout(function() { btn.textContent = "Short URL"; }, 1500);
      }
    });
  };

  window.permanentDeleteSingleRecovery = function(id) {
    id = Number(id);
    showThemedConfirm("Delete Item", "Kya aap is item ko permanently delete karna chahte hain?", "Delete", true, function() {
      recoveryTrash = recoveryTrash.filter(function(h) { return Number(h.id) !== id; });
      localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
      renderRecoveryModalContent();
    });
  };

  window.clearAllRecoveryModal = function() {
    if (!recoveryTrash.length) {
      alert("Recovery is already empty.");
      return;
    }
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Recovery ke sabhi " + recoveryTrash.length + " items ko permanently delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = [];
        localStorage.removeItem("israr_urlshort_recovery");
        recMarkMode = false;
        renderRecoveryModalContent();
      }
    );
  };

  window.handleRecoveryRestoreBtn = function() {
    if (recoveryTrash.length === 0) {
      alert("No items to restore.");
      return;
    }
    var sel = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
    if (recMarkMode && sel.length > 0) {
      var ids = Array.from(sel).map(function(el) { return Number(el.getAttribute("data-recovery-id")); });
      var toRestore = recoveryTrash.filter(function(h) { return ids.includes(Number(h.id)); });
      history = toRestore.concat(history).filter(Boolean);
      localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
      recoveryTrash = recoveryTrash.filter(function(h) { return !ids.includes(Number(h.id)); });
      localStorage.setItem("israr_urlshort_recovery", JSON.stringify(recoveryTrash));
      recMarkMode = false;
      renderRecoveryModalContent();
      loadHist();
      alert(toRestore.length + " marked items restored to Link History!");
      return;
    }
    var countAll = recoveryTrash.length;
    history = recoveryTrash.concat(history).filter(Boolean);
    localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
    recoveryTrash = [];
    localStorage.removeItem("israr_urlshort_recovery");
    recMarkMode = false;
    renderRecoveryModalContent();
    loadHist();
    alert("All " + countAll + " items restored to Link History!");
  };

  window.exportJsonBackup = function() {
    try {
      var nameInput = document.getElementById("backupFileNameInput");
      var rawName = nameInput ? nameInput.value.trim() : "";
      if (!rawName) {
        rawName = "IsrarToolZone_URLShortener_History_" + new Date().toISOString().slice(0, 10);
      }
      var cleanFileName = rawName.replace(/[\/:*?"<>|]+/g, "_");
      if (!/\.json$/i.test(cleanFileName)) {
        cleanFileName += ".json";
      }
      var backupData = {
        app: "Israr Tool Zone VIP URL Shortener PRO",
        backupType: "Link History",
        exportDate: new Date().toISOString(),
        history: history
      };
      var blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var dlAnchor = document.createElement("a");
      dlAnchor.href = url;
      dlAnchor.download = cleanFileName;
      dlAnchor.style.display = "none";
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      dlAnchor.remove();
      setTimeout(function() { URL.revokeObjectURL(url); }, 1500);
    } catch (err) {
      alert("Backup download failed.");
    }
  };

  window.importJsonBackup = function(event) {
    var file = event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(e) {
      try {
        var parsed = JSON.parse(e.target.result);
        var incomingHistory = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.history) ? parsed.history : null);
        if (incomingHistory) {
          var seen = new Set(history.map(function(item) { return String(item.id); }));
          var imported = incomingHistory.filter(function(item) { return item && typeof item === "object" && item.text != null && item.url != null && !seen.has(String(item.id)); });
          history = imported.concat(history);
          localStorage.setItem("israr_urlshort_history", JSON.stringify(history));
          loadHist();
          alert("History backup successfully imported and restored!");
          window.closeSubPage();
        } else {
          alert("Invalid backup format.");
        }
      } catch (err) { alert("Invalid JSON file!"); }
    };
    reader.readAsText(file);
  };
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone VIP URL Shortener PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन VIP URL Shortener PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन VIP URL Shortener PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone VIP URL Shortener PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون VIP URL Shortener PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल मार्केटिंग, सोशल मीडिया शेयरिंग और कंटेंट डिस्ट्रीब्यूशन के दौर में लंबी-लंबी URLs को शेयर करना एक बड़ा चैलेंज बन चुका है. जब आप किसी सोशल मीडिया पोस्ट, YouTube डिस्क्रिप्शन, WhatsApp मैसेज या Instagram बायो में एक लंबा ट्रैकिंग URL पेस्ट करते हैं, तो वह स्पैमी लगता है और यूज़र एंगेजमेंट या CTR (Click-Through Rate) काफ़ी गिर जाता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>VIP URL Shortener PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र यूटिलिटी के रूप में तैयार किया गया है. यहाँ आप अपनी किसी भी बड़ी URL को एक क्लीन, कस्टम या रैंडम VIP शॉर्ट लिंक में बदल सकते हैं, बिना किसी सर्वर अपलोड के और बिना किसी लिंक एक्सपायरी टेंशन के.",
    "आज के तेज़ डिजिटल मार्केटिंग, सोशल मीडिया शेयरिंग और सामग्री वितरण के युग में लंबी-लंबी URLs को साझा करना एक बड़ी चुनौती बन चुका है। जब आप किसी सोशल मीडिया पोस्ट, YouTube विवरण, WhatsApp संदेश या Instagram बायो में एक लंबा ट्रैकिंग URL पेस्ट करते हैं, तो वह अव्यवस्थित लगता है और उपयोगकर्ता सहभागिता या CTR काफ़ी कम हो जाता है। इस समस्या को समाप्त करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>VIP URL Shortener PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र उपयोगिता के रूप में तैयार किया गया है। यहाँ आप अपनी किसी भी बड़ी URL को एक स्वच्छ, कस्टम या रैंडम VIP शॉर्ट लिंक में परिवर्तित कर सकते हैं।",
    "In today's fast-paced digital marketing, social media sharing, and content distribution landscape, sharing long tracking URLs has become a major challenge. When you paste a lengthy link into a social media post, YouTube description, WhatsApp message, or Instagram bio, it looks cluttered and reduces click-through rates. To solve this effortlessly, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> built <strong>VIP URL Shortener PRO</strong> as a 100% free, ultra-fast, client-side browser utility. Here you can transform any long URL into a clean custom or random VIP short link without external server uploads or link expiration worries.",
    "آج کے تیز رفتار ڈیجیٹل مارکیٹنگ، سوشل میڈیا شیئرنگ اور مواد کی ترسیل کے دور میں لمبے لمبے URLs شیئر کرنا ایک بڑا چیلنج بن چکا ہے۔ جب آپ کسی سوشل میڈیا پوسٹ، یوٹیوب ڈسکرپشن، واٹس ایپ میسج یا انسٹاگرام بائیو میں لمبا لنک پیسٹ کرتے ہیں تو وہ غیر منظم لگتا ہے اور کلک ریٹ کم ہو جاتا ہے۔ اس مسئلے کو ختم کرنے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر <strong>VIP URL Shortener PRO</strong> کو ایک 100% مفت، تیز رفتار اور کلائنٹ سائیڈ براؤزر یوٹیلیٹی کے طور پر تیار کیا گیا ہے جہاں آپ کسی بھی بڑے لنک کو فوری طور پر مختصر VIP لنک میں بدل سکتے ہیں۔"
  ],
  [
    "1. VIP URL Shortener PRO क्या है और क्लाइंट-साइड लिंक जनरेशन कैसे काम करता है?",
    "1. VIP URL Shortener PRO क्या है और क्लाइंट-साइड लिंक जनरेशन कैसे काम करता है?",
    "1. What Is VIP URL Shortener PRO and How Does Client-Side Link Generation Work?",
    "1. VIP URL Shortener PRO کیا ہے اور کلائنٹ سائیڈ لنک جنریشن کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक URL शॉर्टनर वेबसाइट्स एक्सटर्नल डेटाबेस और स्लो रीडायरेक्शन सर्वर्स पर निर्भर करती हैं जिससे प्राइवेसी रिस्क, ट्रैकिंग लीक्स और लिंक एक्सपायरी का ख़तरा हमेशा बना रहता है. लेकिन हमारा यह एडवांस्ड <strong>VIP URL Shortener PRO</strong> पूरी तरह क्लाइंट-साइड ब्राउज़र इंटेलिजेंस पर वर्क करता है. इसका मतलब यह है कि आपका लिंक तुरंत आपके ब्राउज़र के अंदर ही जनरेट होता है और लोकल स्टोरेज में सुरक्षित रहता है.",
    "पारंपरिक URL शॉर्टनर वेबसाइट्स बाहरी डेटाबेस और धीमे रीडायरेक्शन सर्वर पर निर्भर करती हैं जिससे गोपनीयता जोखिम और लिंक समाप्ति का खतरा सदैव बना रहता है। परंतु हमारा यह उन्नत <strong>VIP URL Shortener PRO</strong> पूर्णतः क्लाइंट-साइड ब्राउज़र तकनीक पर कार्य करता है। इसका अर्थ है कि आपका लिंक तुरंत आपके ब्राउज़र के भीतर ही जनरेट होता है और स्थानीय स्टोरेज में सुरक्षित रहता है।",
    "Traditional URL shortener websites rely on external databases and slow redirect servers, creating privacy risks, tracking leaks, and unexpected link expiration. In contrast, our advanced <strong>VIP URL Shortener PRO</strong> runs entirely on client-side browser intelligence, generating your short link immediately in memory and storing it safely in local storage.",
    "روایتی یو آر ایل شارٹنر ویب سائٹس بیرونی ڈیٹا بیس اور سست سرورز پر انحصار کرتی ہیں جس سے پرائیویسی کا خطرہ اور لنک ایکسپائر ہونے کا اندیشہ رہتا ہے۔ اس کے برعکس ہمارا جدید <strong>VIP URL Shortener PRO</strong> مکمل طور پر کلائنٹ سائیڈ براؤزر انٹیلی جنس پر کام کرتا ہے جس سے آپ کا لنک فوراً براؤزر کے اندر بنتا ہے اور مقامی اسٹوریج میں محفوظ رہتا ہے۔"
  ],
  [
    "वेब डेवलपर्स, डिजिटल मार्केटर्स, ब्लॉगर्स और कंटेंट क्रिएटर्स सभी के लिए यह एक बेहतरीन सॉल्यूशन है. जब आप अपना लॉन्ग URL पेस्ट करते हैं और कस्टम एलियास या रैंडम शॉर्ट कोड चुनते हैं, तो टूल तुरंत एक साफ़ <code>https://vip.sh/</code> शॉर्ट लिंक तैयार करता है और साथ ही Open URL बटन को ओरिजिनल डेस्टिनेशन के साथ बाइंड कर देता है. अगर आपको और भी नए यूटिलिटीज़ एक्सप्लोर करने हैं, तो आप हमारी ऑफ़िशियल वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर जा सकते हैं.",
    "वेब डेवलपर्स, डिजिटल मार्केटर्स, ब्लॉगर्स और कंटेंट क्रिएटर्स सभी के लिए यह एक उत्कृष्ट समाधान है। जब आप अपना लॉन्ग URL पेस्ट करते हैं और कस्टम एलियास या रैंडम शॉर्ट कोड चुनते हैं, तो टूल तुरंत एक स्वच्छ <code>https://vip.sh/</code> शॉर्ट लिंक तैयार करता है और साथ ही Open URL बटन को मूल गंतव्य के साथ जोड़ देता है। अधिक उपयोगी टूल्स के लिए आप हमारी आधिकारिक वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर जा सकते हैं।",
    "It is an ideal solution for web developers, digital marketers, bloggers, and content creators. Once you paste your long URL and pick a custom alias or random short code, the tool immediately creates a clean <code>https://vip.sh/</code> short link and binds the Open URL button directly to your destination. Explore more free utilities on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.",
    "ویب ڈویلپرز، ڈیجیٹل مارکیٹرز، بلاگرز اور کریئیٹرز سب کے لیے یہ ایک بہترین حل ہے۔ جیسے ہی آپ اپنا لمبا URL پیسٹ کر کے کسٹم یا رینڈم ایلیس منتخب کرتے ہیں، ٹول فوراً ایک صاف <code>https://vip.sh/</code> شارٹ لنک تیار کر دیتا ہے اور Open URL بٹن کو اصل منزل سے جوڑ دیتا ہے۔ مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> وزٹ کریں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप VIP URL Shortener PRO में अपना अफ़िलिएट लिंक, ब्लॉग पोस्ट URL, YouTube वीडियो लिंक या प्रोडक्ट पेज पेस्ट करते हैं, तो प्रॉपर URL फ़ॉर्मेट (<code>https://</code>) का ध्यान रखना बहुत फ़ायदेमंद होता है. क्लाइंट-साइड प्रोसेसिंग की वजह से हर लिंक बिना किसी सर्वर देरी के जनरेट होता है और तुरंत कॉपी या ओपन करने के लिए तैयार रहता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप VIP URL Shortener PRO में अपना संबद्ध लिंक, ब्लॉग पोस्ट URL, YouTube वीडियो लिंक या उत्पाद पृष्ठ पेस्ट करते हैं, तो उचित URL प्रारूप (<code>https://</code>) का ध्यान रखना अत्यंत लाभदायक होता है। क्लाइंट-साइड प्रोसेसिंग के कारण प्रत्येक लिंक बिना किसी सर्वर विलंब के जनरेट होता है।",
    "Following workflow 1.1, when pasting affiliate links, blog URLs, YouTube videos, or product pages into VIP URL Shortener PRO, keeping a valid <code>https://</code> prefix ensures reliable destination opening with zero server latency.",
    "ورک فلو 1.1 کے مطابق جب آپ اپنا ایفیلی ایٹ لنک، بلاگ پوسٹ URL یا یوٹیوب ویڈیو لنک پیسٹ کرتے ہیں تو درست <code>https://</code> فارمیٹ رکھنا نہایت مفید ہوتا ہے جس سے ہر لنک بغیر کسی سرور تاخیر کے فوری تیار ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि कोई थर्ड-पार्टी डेटाबेस बीच में नहीं होता, इसलिए सर्वर डाउन होने या पुराने शॉर्ट लिंक्स के डेटाबेस से ग़ायब होने का ख़तरा बिल्कुल ख़त्म हो जाता है. आप अपने सारे कैंपेन लिंक्स को एक ही जगह ऑर्गनाइज़्ड रख सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि कोई तृतीय-पक्ष डेटाबेस मध्य में नहीं होता, इसलिए सर्वर बंद होने या पुराने शॉर्ट लिंक्स के डेटाबेस से हटने का जोखिम पूर्णतः समाप्त हो जाता है। आप अपने सभी अभियान लिंक्स को एक ही स्थान पर व्यवस्थित रख सकते हैं।",
    "Following workflow 1.2, without a third-party database in the middle, server downtime and vanished links are completely eliminated, keeping all your campaign links organized in one place.",
    "ورک فلو 1.2 کے مطابق درمیان میں کوئی تھرڈ پارٹی ڈیٹا بیس نہ ہونے کی وجہ سے سرور بند ہونے یا پرانے لنکس غائب ہونے کا خطرہ ختم ہو جاتا ہے اور آپ کے تمام لنکس ایک ہی جگہ منظم رہتے ہیں۔"
  ],
  [
    "<strong>ज़ीरो सर्वर डिपेंडेंसी:</strong> आपका URL डेटा किसी अनवेरिफ़ाइड रिमोट सर्वर पर अपलोड नहीं होता; सारी जनरेशन आपके ब्राउज़र में ही एग्ज़ीक्यूट होती है.",
    "<strong>शून्य सर्वर निर्भरता:</strong> आपका URL डेटा किसी असत्यापित दूरस्थ सर्वर पर अपलोड नहीं होता; संपूर्ण जनरेशन आपके ब्राउज़र में ही निष्पादित होती है।",
    "<strong>Zero Server Dependency:</strong> Your URLs are never uploaded to unverified external servers; all generation happens locally inside your browser.",
    "<strong>زیرو سرور انحصار:</strong> آپ کا URL ڈیٹا کسی بیرونی سرور پر اپ لوڈ نہیں ہوتا بلکہ تمام عمل آپ کے براؤزر میں ہی مکمل ہوتا ہے۔"
  ],
  [
    "<strong>कस्टम और रैंडम एलियास:</strong> आप अपनी पसंद का ब्रांडेड एलियास लिख सकते हैं या एक टैप में Random बटन से यूनिक शॉर्ट कोड बना सकते हैं.",
    "<strong>कस्टम और रैंडम एलियास:</strong> आप अपनी पसंद का ब्रांडेड एलियास लिख सकते हैं या एक क्लिक में Random बटन से अद्वितीय शॉर्ट कोड बना सकते हैं।",
    "<strong>Custom &amp; Random Aliases:</strong> Type your own branded alias or tap Random to generate a unique short code in one click.",
    "<strong>کسٹم اور رینڈم ایلیس:</strong> اپنی پسند کا برانڈڈ ایلیس لکھیں یا ایک کلک میں Random بٹن سے منفرد شارٹ کوڈ بنائیں۔"
  ],
  [
    "<strong>इंस्टेंट डेस्टिनेशन बाइंडिंग:</strong> जनरेटेड शॉर्ट URL के साथ Open URL बटन सीधा आपके ओरिजिनल डेस्टिनेशन लिंक को वेरिफ़ाई करने की सुविधा देता है.",
    "<strong>त्वरित गंतव्य जुड़ाव:</strong> जनरेट किए गए शॉर्ट URL के साथ Open URL बटन सीधे आपके मूल गंतव्य लिंक को सत्यापित करने की सुविधा देता है।",
    "<strong>Instant Destination Binding:</strong> Alongside your generated short URL, the Open URL button lets you immediately verify the original destination link.",
    "<strong>فوری منزل کی تصدیق:</strong> جنریٹ شدہ شارٹ URL کے ساتھ Open URL بٹن براہِ راست آپ کے اصل لنک کو کھول کر چیک کرنے کی سہولت دیتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना लॉन्ग URL पेस्ट करने के बाद ऑप्शनल एलियास सेट करें और Generate VIP Link दबाकर तुरंत शॉर्ट URL पाएं.",
    "<strong>जाँच सूची 1.1:</strong> अपना लॉन्ग URL पेस्ट करने के बाद वैकल्पिक एलियास सेट करें और Generate VIP Link दबाकर तुरंत शॉर्ट URL प्राप्त करें।",
    "<strong>Checklist 1.1:</strong> Paste your long URL, set an optional alias, and click Generate VIP Link to create your short URL immediately.",
    "<strong>چیک لسٹ 1.1:</strong> اپنا لمبا URL پیسٹ کرنے کے بعد ایلیس سیٹ کریں اور Generate VIP Link دبا کر فوری شارٹ URL حاصل کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरी मार्केटिंग और अफ़िलिएट लिंक्स का रिकॉर्ड बना कर उन्हें Link History से JSON बैकअप में एक्सपोर्ट करके सेफ़ रखें.",
    "<strong>जाँच सूची 1.2:</strong> महत्वपूर्ण मार्केटिंग और संबद्ध लिंक्स का रिकॉर्ड बनाकर उन्हें Link History से JSON बैकअप में निर्यात करके सुरक्षित रखें।",
    "<strong>Checklist 1.2:</strong> Export important marketing and affiliate links from Link History into a downloadable JSON backup for safekeeping.",
    "<strong>چیک لسٹ 1.2:</strong> اہم مارکیٹنگ اور ایفیلی ایٹ لنکس کو Link History سے JSON بیک اپ میں ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना रजिस्ट्रेशन, बिना पेड प्लान और बिना सर्वर देरी के क्लीन शॉर्ट URLs बनाना और उन्हें लोकल वॉल्ट में मैनेज करना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:</strong> बिना पंजीकरण, बिना सशुल्क योजना और बिना सर्वर विलंब के स्वच्छ शॉर्ट URLs बनाना और उन्हें स्थानीय वॉल्ट में प्रबंधित करना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Creating clean short URLs without registration, paid subscriptions, or server delays and managing them in a local vault is the tool's core strength.",
    "<strong>بنیادی فائدہ:</strong> بغیر رجسٹریشن، بغیر فیس اور بغیر سرور تاخیر کے صاف شارٹ URLs بنانا اور انہیں مقامی والٹ میں محفوظ رکھنا اس ٹول کی سب سے بڑی طاقت ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone VIP URL Shortener PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह सेट की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone VIP URL Shortener PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है जो छोटी मोबाइल स्क्रीन पर भी एक ही पंक्ति में रहता है।",
    "The top section features a modern animated header bar with subtle floating square particles. Centered inside is <strong>Israr Tool Zone VIP URL Shortener PRO</strong> paired with a compact single-line subtitle engineered never to wrap onto a second line even on small smartphones.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے۔ اس کے درمیان میں واضح عنوان <strong>Israr Tool Zone VIP URL Shortener PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left of the header is a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four instant action buttons: <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں۔ ہیڈر کے نیچے چار بٹنز <strong>Theme (1/30)</strong>، <strong>Dark Mode</strong>، <strong>Recovery</strong> اور <strong>Backup</strong> موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सेव रहती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है ताकि आप दिन और रात दोनों वक़्त बिना आँखों पर ज़ोर डाले काम कर सकें.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सहेजी रहती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, clicking Theme cycles through 30 curated color palettes saved in localStorage, while Dark Mode toggles between high-contrast dark and light surfaces.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور آپ کی پسند محفوظ رہتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और यूज़र का काम बीच में नहीं रुकता.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है।",
    "Following workflow 2.2, pressing your device back button while the drawer or Recovery/Backup view is open returns cleanly to the main workspace.",
    "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:</strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी और ओवरफ़्लो नियंत्रण के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:</strong> Compact typography keeps the header subtitle neatly on one line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 अलग थीम्स एक क्लिक में बदली जा सकती हैं.",
    "<strong>30 VIP थीम इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 विभिन्न थीम्स एक क्लिक में बदली जा सकती हैं।",
    "<strong>30 VIP Themes Engine:</strong> Cycle effortlessly through 30 distinct color palettes in one tap.",
    "<strong>30 VIP تھیمز انجن:</strong> ایک کلک میں 30 مختلف کلر تھیمز تبدیل کی جا سکتی ہیں۔"
  ],
  [
    "<strong>लाइट और डार्क मोड सपोर्ट:</strong> दिन और रात दोनों वक़्त आराम से काम करने के लिए हाई-कॉन्ट्रास्ट Light Mode और Dark Mode दोनों दिए गए हैं.",
    "<strong>लाइट और डार्क मोड समर्थन:</strong> दिन और रात दोनों समय सुविधाजनक कार्य करने के लिए उच्च-कंट्रास्ट Light Mode और Dark Mode दोनों उपलब्ध हैं।",
    "<strong>Light and Dark Mode Support:</strong> High-contrast Light Mode and Dark Mode surfaces ensure comfortable viewing day and night.",
    "<strong>لائٹ اور ڈارک موڈ سپورٹ:</strong> دن اور رات دونوں وقت آرام سے کام کرنے کے لیے Light Mode اور Dark Mode دونوں دستیاب ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:</strong> Light Mode ऑन करने पर सारे बटन, आर्टिकल लिंक और फ़ुटर कॉपीराइट बिल्कुल क्रिस्प और पढ़ने लायक़ दिखते हैं.",
    "<strong>जाँच सूची 2.1:</strong> Light Mode चालू करने पर सभी बटन, लेख लिंक और फ़ुटर कॉपीराइट बिल्कुल स्पष्ट और पठनीय दिखाई देते हैं।",
    "<strong>Checklist 2.1:</strong> Turning on Light Mode keeps all buttons, guide links, and footer credits crisp and legible.",
    "<strong>چیک لسٹ 2.1:</strong> Light Mode آن کرنے پر تمام بٹنز، آرٹیکل لنکس اور فوٹر کاپی رائٹ بالکل واضح نظر آتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Link History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Link History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Use the three-line drawer menu to jump directly to Link History, Recovery Trash Bin, or Backup Manager.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے آپ براہِ راست Link History، Recovery Trash Bin یا Backup Manager پر جا سکتے ہیں۔"
  ],
  [
    "<strong>UI टिप:</strong> अगर आप तेज़ रोशनी में काम कर रहे हैं तो Dark Mode Off करके Light Mode चुनें; सारे कंट्रोल्स बिल्कुल साफ़ दिखाई देते हैं.",
    "<strong>UI सुझाव:</strong> यदि आप तीव्र प्रकाश में कार्य कर रहे हैं तो Dark Mode Off करके Light Mode चुनें; सभी नियंत्रण बिल्कुल स्पष्ट दिखाई देते हैं।",
    "<strong>UI Tip:</strong> Switch Dark Mode Off when working in bright daylight for crisp contrast.",
    "<strong>UI ٹپ:</strong> اگر آپ تیز روشنی میں کام کر رہے ہیں تو Dark Mode Off کر کے Light Mode منتخب کریں۔"
  ],
  [
    "3. लॉन्ग URL इनपुट बॉक्स, कस्टम एलियास, सर्कल लोडर और शॉर्ट URL रिज़ल्ट",
    "3. लॉन्ग URL इनपुट बॉक्स, कस्टम एलियास, सर्कल लोडर और शॉर्ट URL रिज़ल्ट",
    "3. Long URL Input Box, Custom Alias, Circle Loader, and Short URL Result",
    "3. لانگ URL ان پٹ باکس، کسٹم ایلیس، سرکل لوڈر اور شارٹ URL رزلٹ"
  ],
  [
    "वर्कस्पेस के लेफ़्ट पैनल में एक क्लीन URL इनपुट बॉक्स दिया गया है जहाँ आप अपना कोई भी लंबा लिंक पेस्ट कर सकते हैं. इसके नीचे चार क्विक कंट्रोल बटन — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong> और <strong>Paste</strong> — दिए गए हैं. उसके नीचे <code>vip.sh/</code> प्रीफ़िक्स के साथ कस्टम एलियास इनपुट और <strong>Random</strong> बटन दिया गया है. जब आप <strong>Generate VIP Link</strong> बटन पर क्लिक करते हैं, तो बटन के अंदर एक सर्कुलर रिंग लोडर घूमना शुरू होता है और परसेंटेज काउंटर चलता है.",
    "कार्यक्षेत्र के बाएँ पैनल में एक स्वच्छ URL इनपुट बॉक्स दिया गया है जहाँ आप अपना कोई भी लंबा लिंक पेस्ट कर सकते हैं। इसके नीचे चार त्वरित नियंत्रण बटन — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong> और <strong>Paste</strong> — दिए गए हैं। उसके नीचे <code>vip.sh/</code> उपसर्ग के साथ कस्टम एलियास इनपुट और <strong>Random</strong> बटन दिया गया है। <strong>Generate VIP Link</strong> पर क्लिक करते ही वृत्ताकार रिंग लोडर चलता है।",
    "In the left workspace panel sits a clean URL input box where you can paste any long link, followed by four quick action buttons — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong>, and <strong>Paste</strong>. Below them is a <code>vip.sh/</code> custom alias field paired with a <strong>Random</strong> generator button. Clicking <strong>Generate VIP Link</strong> runs a circular ring spinner with a live percentage counter.",
    "ورک اسپیس کے بائیں پینل میں ایک صاف URL ان پٹ باکس دیا گیا ہے جہاں آپ اپنا لمبا لنک پیسٹ کر سکتے ہیں، اس کے نیچے چار فوری کنٹرول بٹنز — <strong>Clear</strong>، <strong>Undo</strong>، <strong>Copy</strong> اور <strong>Paste</strong> — موجود ہیں۔ اس کے نیچے <code>vip.sh/</code> کسٹم ایلیس اور <strong>Random</strong> بٹن دیا گیا ہے۔ <strong>Generate VIP Link</strong> دبانے پر سرکل لوڈر چلتا ہے۔"
  ],
  [
    "राइट पैनल में आपको <strong>Short URL Result</strong> बॉक्स, <strong>URL Copy</strong> बटन और <strong>Open URL</strong> बटन मिलता है. सिर्फ़ 1 सेकंड के अंदर आपका शॉर्ट लिंक जनरेट होकर राइट पैनल में दिखने लगता है जिसे आप एक टैप में कॉपी करके WhatsApp, YouTube, Instagram बायो या ईमेल में शेयर कर सकते हैं.",
    "दाएँ पैनल में आपको <strong>Short URL Result</strong> बॉक्स, <strong>URL Copy</strong> बटन और <strong>Open URL</strong> बटन मिलता है। केवल 1 सेकंड के भीतर आपका शॉर्ट लिंक जनरेट होकर दाएँ पैनल में दिखाई देने लगता है जिसे आप एक क्लिक में कॉपी करके साझा कर सकते हैं।",
    "The right panel displays the <strong>Short URL Result</strong> box alongside <strong>URL Copy</strong> and <strong>Open URL</strong> buttons. Within one second your short link appears ready to copy and share anywhere.",
    "دائیں پینل میں آپ کو <strong>Short URL Result</strong> باکس، <strong>URL Copy</strong> بٹن اور <strong>Open URL</strong> بٹن ملتا ہے۔ صرف 1 سیکنڈ میں آپ کا شارٹ لنک تیار ہو کر دائیں پینل میں آ جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ यह सर्कल लोडर यूज़र को विज़ुअल क्लैरिटी देता है कि शॉर्ट लिंक जनरेशन पूरी हो रही है, और Undo बटन क्लियर किए गए URL और टाइपिंग हिस्ट्री दोनों को वापस लाने में मदद करता है.",
    "कार्यप्रवाह 3.1 के अनुसार यह सर्कल लोडर उपयोगकर्ता को दृश्य स्पष्टता देता है कि शॉर्ट लिंक जनरेशन पूर्ण हो रही है, और Undo बटन साफ़ किए गए URL और टाइपिंग इतिहास दोनों को वापस लाने में सहायता करता है।",
    "Following workflow 3.1, the circle loader gives visual progress feedback while Undo restores cleared URLs and previous edits.",
    "ورک فلو 3.1 کے مطابق سرکل لوڈر واضح فیڈ بیک دیتا ہے اور Undo بٹن صاف کیے گئے لنک کو واپس لاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आप कस्टम एलियास ख़ाली छोड़ते हैं तो टूल ऑटोमैटिकली एक क्लीन 6-कैरेक्टर अल्फ़ान्यूमेरिक एलियास जनरेट कर देता है, जिससे हर लिंक यूनिक रहता है.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आप कस्टम एलियास खाली छोड़ते हैं तो टूल स्वतः एक स्वच्छ 6-अक्षरों का अल्फ़ान्यूमेरिक एलियास जनरेट कर देता है, जिससे प्रत्येक लिंक अद्वितीय रहता है।",
    "Following workflow 3.2, leaving the custom alias blank automatically creates a unique 6-character alphanumeric alias.",
    "ورک فلو 3.2 کے مطابق اگر آپ کسٹم ایلیس خالی چھوڑ دیں تو ٹول خود بخود 6 حروف کا منفرد ایلیس بنا دیتا ہے۔"
  ],
  [
    "<strong>फ़ास्ट सर्कल लोडर:</strong> हर जनरेशन पर स्पिनिंग रिंग के साथ स्मूद प्रोग्रेस एनिमेशन चलती है.",
    "<strong>तीव्र सर्कल लोडर:</strong> प्रत्येक जनरेशन पर घूमती हुई रिंग के साथ सहज प्रगति एनिमेशन चलती है।",
    "<strong>Fast Circle Loader:</strong> Every generation displays a smooth spinning ring progress animation.",
    "<strong>تیز سرکل لوڈر:</strong> ہر بار لنک بناتے وقت گھومتی ہوئی رنگ کے ساتھ ہموار اینی میشن چلتی ہے۔"
  ],
  [
    "<strong>कस्टम और रैंडम एलियास सपोर्ट:</strong> ब्रांडेड एलियास ख़ुद टाइप करें या Random बटन से एक टैप में नया एलियास पाएं.",
    "<strong>कस्टम और रैंडम एलियास समर्थन:</strong> ब्रांडेड एलियास स्वयं टाइप करें या Random बटन से एक क्लिक में नया एलियास प्राप्त करें।",
    "<strong>Custom &amp; Random Alias Support:</strong> Enter your own branded alias or tap Random for an instant code.",
    "<strong>کسٹم اور رینڈم ایلیس سپورٹ:</strong> اپنا برانڈڈ ایلیس خود لکھیں یا Random بٹن سے نیا ایلیس حاصل کریں۔"
  ],
  [
    "<strong>क्विक इनपुट कंट्रोल्स:</strong> Clear, Undo, Copy और Paste बटन से URL एडिटिंग बेहद तेज़ और एरर-फ़्री रहती है.",
    "<strong>त्वरित इनपुट नियंत्रण:</strong> Clear, Undo, Copy और Paste बटन से URL संपादन अत्यंत तेज़ और त्रुटि-मुक्त रहता है।",
    "<strong>Quick Input Controls:</strong> Clear, Undo, Copy, and Paste buttons make URL editing fast and error-free.",
    "<strong>فوری ان پٹ کنٹرولز:</strong> Clear، Undo، Copy اور Paste بٹنز سے URL ایڈیٹنگ تیز اور آسان رہتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> लिंक शेयर करने से पहले एक बार Open URL पर क्लिक करके डेस्टिनेशन लिंक ज़रूर चेक कर लें.",
    "<strong>जाँच सूची 3.1:</strong> लिंक साझा करने से पहले एक बार Open URL पर क्लिक करके गंतव्य लिंक अवश्य सत्यापित करें।",
    "<strong>Checklist 3.1:</strong> Click Open URL after generating to verify the destination link.",
    "<strong>چیک لسٹ 3.1:</strong> لنک شیئر کرنے سے پہلے ایک بار Open URL پر کلک کر کے منزل ضرور چیک کر لیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> अगर ग़लती से Clear दब जाए तो तुरंत Undo पर क्लिक करके अपना पूरा लॉन्ग URL वापस पाएं.",
    "<strong>जाँच सूची 3.2:</strong> यदि गलती से Clear दब जाए तो तुरंत Undo पर क्लिक करके अपना पूरा लॉन्ग URL वापस पाएँ।",
    "<strong>Checklist 3.2:</strong> If you accidentally click Clear, press Undo immediately to recover your URL.",
    "<strong>چیک لسٹ 3.2:</strong> اگر غلطی سے Clear دب جائے تو فوراً Undo پر کلک کر کے اپنا پورا URL واپس حاصل کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> कैंपेन और सोशल मीडिया बायो के लिए छोटे, याद रहने वाले कस्टम एलियास चुनें ताकि क्लिक-थ्रू रेट बेहतर रहे.",
    "<strong>सर्वोत्तम अभ्यास:</strong> अभियान और सोशल मीडिया बायो के लिए छोटे, याद रहने वाले कस्टम एलियास चुनें ताकि क्लिक-थ्रू दर बेहतर रहे।",
    "<strong>Best Practice:</strong> Choose short, memorable custom aliases for social bios and campaigns to maximize click-through rates.",
    "<strong>بہترین طریقہ:</strong> سوشل میڈیا بائیو اور مہمات کے لیے مختصر اور یاد رہنے والے کسٹم ایلیس منتخب کریں۔"
  ],
  [
    "4. लिंक हिस्ट्री, ग्रीन हाईलाइट सर्च, 30-दिन रिकवरी और JSON बैकअप",
    "4. लिंक इतिहास, ग्रीन हाईलाइट खोज, 30-दिन रिकवरी और JSON बैकअप",
    "4. Link History, Highlight Search, 30-Day Recovery, and JSON Backup",
    "4. لنک ہسٹری، ہائی لائٹ سرچ، 30 دن ریکوری اور JSON بیک اپ"
  ],
  [
    "हर बार जब आप नया शॉर्ट लिंक बनाते हैं, तो वह ऑटोमैटिकली नीचे मौजूद <strong>Link History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर सिलेक्शन सर्कल, ओरिजिनल लॉन्ग URL प्रीव्यू, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन मिलते हैं: <strong>LONG URL</strong>, <strong>Short URL</strong>, <strong>Share URL</strong> और <strong>Delete</strong>. किसी भी हिस्ट्री कार्ड के टेक्स्ट पर क्लिक करने से उसका लॉन्ग URL और शॉर्ट URL वापस ऊपर एडिटर में लोड हो जाते हैं.",
    "प्रत्येक बार जब आप नया शॉर्ट लिंक बनाते हैं, तो वह स्वतः नीचे स्थित <strong>Link History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर चयन सर्कल, मूल लॉन्ग URL पूर्वावलोकन, दिनांक-समय, शब्द/अक्षर गणना और चार उपयोगी बटन मिलते हैं: <strong>LONG URL</strong>, <strong>Short URL</strong>, <strong>Share URL</strong> और <strong>Delete</strong>। किसी भी कार्ड पर क्लिक करने से उसका विवरण पुनः ऊपर एडिटर में लोड हो जाता है।",
    "Every time you generate a short link, it is automatically saved in the <strong>Link History</strong> vault below (up to 200 recent records). Each card includes a selection circle, original long URL preview, timestamp, word/character counts, and four action buttons: <strong>LONG URL</strong>, <strong>Short URL</strong>, <strong>Share URL</strong>, and <strong>Delete</strong>. Clicking any card reloads both URLs into the top workspace.",
    "ہر بار جب آپ نیا شارٹ لنک بناتے ہیں تو وہ خود بخود نیچے موجود <strong>Link History</strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر کارڈ پر سلیکشن سرکل، اصل لمبا URL، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار بٹنز ملتے ہیں: <strong>LONG URL</strong>، <strong>Short URL</strong>، <strong>Share URL</strong> اور <strong>Delete</strong>۔ کسی بھی کارڈ پر کلک کرنے سے دونوں لنکس اوپر ایڈیٹر میں لوڈ ہو جاتے ہیں۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक सर्च इनपुट, <strong>Delete Selected</strong> बटन और <strong>All Delete</strong> बटन दिया गया है. जैसे ही आप सर्च बॉक्स में कोई वर्ड टाइप करते हैं, लिस्ट तुरंत फ़िल्टर हो जाती है और मैचिंग कीवर्ड्स ग्रीन हाईलाइट बॉक्स के अंदर चमकने लगते हैं. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं और <strong>Backup</strong> सेक्शन से आप JSON बैकअप एक्सपोर्ट और इम्पोर्ट कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक खोज इनपुट, <strong>Delete Selected</strong> बटन और <strong>All Delete</strong> बटन दिया गया है। जैसे ही आप खोज बॉक्स में कोई शब्द टाइप करते हैं, सूची तुरंत फ़िल्टर हो जाती है और मेल खाने वाले शब्द हरे हाईलाइट बॉक्स के भीतर चमकने लगते हैं। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं और <strong>Backup</strong> से JSON बैकअप निर्यात व आयात किया जा सकता है।",
    "Above the history list sit a live search bar, <strong>Delete Selected</strong>, and <strong>All Delete</strong> buttons. Typing filters the list immediately with bright green keyword highlights. Deleted items move to the <strong>Recovery Manager</strong> for <strong>30 days</strong>, while <strong>Backup</strong> exports and imports your data as JSON.",
    "ہسٹری باکس کے اوپر سرچ بار، <strong>Delete Selected</strong> اور <strong>All Delete</strong> بٹنز دیے گئے ہیں۔ سرچ باکس میں لفظ لکھتے ہی فہرست فوری فلٹر ہو جاتی ہے اور ملتے جلتے الفاظ سبز ہائی لائٹ میں نمایاں ہوتے ہیں۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں اور <strong>Backup</strong> سے JSON فائل ایکسپورٹ یا امپورٹ کی جا سکتی ہے۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ अगर आप एक साथ कई पुराने रिकॉर्ड्स हटाना चाहते हैं तो हर कार्ड के लेफ़्ट साइड में दिए सर्कल आइकन से आइटम्स मार्क करके <strong>Delete Selected</strong> दबा सकते हैं, या सारी लिस्ट एक साथ साफ़ करने के लिए <strong>All Delete</strong> यूज़ कर सकते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार यदि आप एक साथ कई पुराने रिकॉर्ड्स हटाना चाहते हैं तो प्रत्येक कार्ड के बाईं ओर दिए सर्कल आइकन से आइटम्स चिह्नित करके <strong>Delete Selected</strong> दबा सकते हैं, या पूरी सूची एक साथ साफ़ करने के लिए <strong>All Delete</strong> का उपयोग कर सकते हैं।",
    "Following workflow 4.1, select multiple cards using the left circle icon and click <strong>Delete Selected</strong>, or clear everything at once with <strong>All Delete</strong>.",
    "ورک فلو 4.1 کے مطابق کارڈ کے بائیں جانب سرکل آئیکن سے متعدد ریکارڈز منتخب کر کے <strong>Delete Selected</strong> دبائیں یا <strong>All Delete</strong> سے پوری فہرست صاف کریں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Recovery Manager में हर डिलीटेड आइटम के साथ रिमेनिंग डेज़ काउंटडाउन दिखता है. आप वहाँ से सिंगल आइटम रिस्टोर कर सकते हैं, LONG URL या Short URL कॉपी कर सकते हैं, या एक क्लिक में <strong>Restore</strong> से सारी हिस्ट्री वापस ला सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Recovery Manager में प्रत्येक हटाए गए आइटम के साथ शेष दिनों की उलटी गिनती दिखाई देती है। आप वहाँ से एकल आइटम पुनर्स्थापित कर सकते हैं, LONG URL या Short URL कॉपी कर सकते हैं, या <strong>Restore</strong> से संपूर्ण इतिहास वापस ला सकते हैं।",
    "Following workflow 4.2, the Recovery Manager shows a remaining-days countdown on every deleted record so you can restore individual entries, copy LONG URL or Short URL, or recover all items via <strong>Restore</strong>.",
    "ورک فلو 4.2 کے مطابق Recovery Manager میں ہر ڈیلیٹ شدہ ریکارڈ کے ساتھ باقی دنوں کا کاؤنٹ ڈاؤن نظر آتا ہے جہاں سے آپ سنگل یا تمام ریکارڈز <strong>Restore</strong> کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> हिस्ट्री सर्च करते वक़्त हर मिलता-जुलता वर्ड ग्रीन हाईलाइट मार्क के साथ तुरंत नज़र आता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> इतिहास खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट चिह्न के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching history highlights every matching phrase with a vivid green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> ہسٹری سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>फ़ोर-एक्शन हिस्ट्री कार्ड:</strong> हर एंट्री पर LONG URL, Short URL, Share URL और Delete बटन सीधे काम करते हैं.",
    "<strong>चार-क्रिया इतिहास कार्ड:</strong> प्रत्येक प्रविष्टि पर LONG URL, Short URL, Share URL और Delete बटन सीधे कार्य करते हैं।",
    "<strong>Four-Action History Card:</strong> Every entry includes instant LONG URL, Short URL, Share URL, and Delete buttons.",
    "<strong>چار بٹنز والا ہسٹری کارڈ:</strong> ہر ریکارڈ پر LONG URL، Short URL، Share URL اور Delete بٹنز براہِ راست کام کرتے ہیں۔"
  ],
  [
    "<strong>30-दिन सेफ़ रिकवरी बिन:</strong> ग़लती से डिलीट हुई लिंक्स को 30 दिनों के अंदर कभी भी रिस्टोर किया जा सकता है.",
    "<strong>30-दिवसीय सुरक्षित रिकवरी बिन:</strong> गलती से हटाए गए लिंक्स को 30 दिनों के भीतर कभी भी पुनर्स्थापित किया जा सकता है।",
    "<strong>30-Day Safe Recovery Bin:</strong> Deleted links stay recoverable for 30 days before automatic removal.",
    "<strong>30 دن کا محفوظ ریکوری بن:</strong> غلطی سے ڈیلیٹ ہونے والے لنکس کو 30 دن کے اندر کسی بھی وقت بحال کیا جا سکتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ब्राउज़र कैश साफ़ करने या डिवाइस बदलने से पहले Backup बटन से अपनी JSON फ़ाइल डाउनलोड कर लें.",
    "<strong>जाँच सूची 4.1:</strong> ब्राउज़र कैश साफ़ करने या डिवाइस बदलने से पहले Backup बटन से अपनी JSON फ़ाइल डाउनलोड कर लें।",
    "<strong>Checklist 4.1:</strong> Download a JSON backup before clearing browser cache or switching devices.",
    "<strong>چیک لسٹ 4.1:</strong> براؤزر کیش صاف کرنے یا ڈیوائس تبدیل کرنے سے پہلے Backup بٹن سے JSON فائل ڈاؤن لوڈ کر لیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> JSON बैकअप इम्पोर्ट करने पर आपकी हिस्ट्री, रिकवरी बिन और थीम सेटिंग्स तुरंत रिस्टोर हो जाती हैं.",
    "<strong>जाँच सूची 4.2:</strong> JSON बैकअप आयात करने पर आपका इतिहास, रिकवरी बिन और थीम सेटिंग्स तुरंत पुनर्स्थापित हो जाती हैं।",
    "<strong>Checklist 4.2:</strong> Importing a JSON backup restores your link history, recovery bin, and theme settings immediately.",
    "<strong>چیک لسٹ 4.2:</strong> JSON بیک اپ امپورٹ کرنے پر آپ کی ہسٹری، ریکوری بن اور تھیم سیٹنگز فوری بحال ہو جاتی ہیں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि हिस्ट्री ब्राउज़र के localStorage में सेव होती है, इसलिए बड़े मार्केटिंग कैंपेन के बाद JSON बैकअप ज़रूर एक्सपोर्ट करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए बड़े मार्केटिंग अभियान के बाद JSON बैकअप अवश्य निर्यात करें।",
    "<strong>Data Safety Rule:</strong> Because history is saved in browser localStorage, export a JSON backup after major campaigns.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے اہم مہمات کے بعد JSON بیک اپ ضرور ایکسپورٹ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं. इससे एक ही पेज पर रहकर आप Paste Link PRO, AI जनरेटर्स, कन्वर्टर्स, कैलकुलेटर्स, SEO टूल्स और HTML व्यूअर्स को आसानी से एक्सप्लोर कर सकते हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> featuring interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort modes (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे URLs के बावजूद मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है।",
    "At the bottom sits a full-width responsive footer with SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> plus policy links, while strict CSS overflow guards prevent any horizontal drift.",
    "صفحے کے سب سے نیچے فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing in the Related Tools search box filters cards immediately and the Activity tab tracks your recent tool interactions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching vector SVG social icons and high-contrast footer typography keep credits readable in both Light Mode and Dark Mode.",
    "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے۔"
  ],
  [
    "<strong>लाइव रिलेटेड टूल्स हब:</strong> सर्च, सॉर्ट टैब्स और पेजिनेशन के साथ सारे कम्पेनियन टूल्स एक ही कार्ड ग्रिड में मिलते हैं.",
    "<strong>लाइव संबंधित टूल्स हब:</strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।",
    "<strong>Live Related Tools Hub:</strong> Browse all companion tools with instant search, sort tabs, and pagination.",
    "<strong>لائیو ریلیٹڈ ٹولز حب:</strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>कंसिस्टेंट SVG सोशल आइकन्स:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में क्लीन वेक्टर SVG सोशल बटन दिए गए हैं.",
    "<strong>समान SVG सोशल आइकन:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में स्वच्छ वेक्टर SVG सोशल बटन दिए गए हैं।",
    "<strong>Consistent SVG Social Icons:</strong> Clean vector SVG social buttons appear in both the drawer menu and footer.",
    "<strong>یکساں SVG سوشل آئیکنز:</strong> ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"
  ],
  [
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे ट्रैकिंग URLs के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे ट्रैकिंग URLs के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with long tracking URLs, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے URLs کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए अपडेट्स और टूल्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए अपडेट और टूल्स प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new tool releases.",
    "<strong>چیک لسٹ 5.2:</strong> نئی اپ ڈیٹس اور ٹولز کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स की वजह से छोटी से छोटी स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा के कारण छोटी से छोटी स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS containment keeps the entire interface aligned on any screen size.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز کی وجہ سے چھوٹی اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
  ],
  [
    "6. 5-लैंग्वेज इंस्टेंट आर्टिकल स्विचर और फ़ाइनल कन्क्लूज़न",
    "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष",
    "6. 5-Language Instant Article Switcher and Final Conclusion",
    "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ"
  ],
  [
    "इस यूज़र गाइड के बिल्कुल ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का ऑप्शन मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>. जैसे ही आप ड्रॉपडाउन खोलकर कोई दूसरी भाषा चुनते हैं, बिना पेज रीलोड किए पूरा गाइड तुरंत उसी भाषा में बदल जाता है और उर्दू चुनते ही टेक्स्ट डायरेक्शन ऑटोमैटिकली RTL सेट हो जाती है.",
    "इस उपयोगकर्ता गाइड के ठीक ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>। जैसे ही आप ड्रॉपडाउन खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा गाइड तुरंत उसी भाषा में परिवर्तित हो जाता है और उर्दू चुनते ही टेक्स्ट दिशा स्वतः RTL निर्धारित हो जाती है।",
    "Directly above this guide sits a custom <strong>Language</strong> dropdown with five languages: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. Selecting any language translates the entire guide instantaneously without reloading, and Urdu automatically enables RTL alignment.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "यह टूल ब्लॉगर पर एम्बेडेड फ़ुल-स्क्रीन iframe आर्किटेक्चर के साथ भी पूरी तरह कम्पैटिबल है. इसका मतलब है कि जब आप इस कोड को अपने ब्लॉगर पेज में लगाते हैं, तो यह ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की तरह चलता है और हर डिवाइस पर स्मूद यूज़र एक्सपीरियंस देता है.",
    "यह टूल ब्लॉगर पर एम्बेडेड फ़ुल-स्क्रीन iframe संरचना के साथ भी पूर्णतः संगत है। इसका अर्थ है कि जब आप इस कोड को अपने ब्लॉगर पृष्ठ में लगाते हैं, तो यह ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है।",
    "Engineered for full-screen embedded iframe compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to deliver a clean full-screen web app experience on every device.",
    "یہ ٹول بلاگر پر فل اسکرین iframe آرکیٹیکچر کے ساتھ بھی مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف ویب ایپ جیسا تجربہ دیتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड तुरंत उसी भाषा में अपडेट हो जाता है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire 2,500+ word guide into their preferred language with a single tap.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone VIP URL Shortener PRO</strong> हर डिजिटल मार्केटर, ब्लॉगर, स्टूडेंट और क्रिएटर के लिए एक भरोसेमंद डेली यूटिलिटी है. अपना लॉन्ग URL पेस्ट करें, कस्टम या रैंडम एलियास चुनें, सर्कल लोडर के साथ शॉर्ट लिंक बनाएं और बिना किसी झंझट के अपना काम शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone VIP URL Shortener PRO</strong> प्रत्येक डिजिटल मार्केटर, ब्लॉगर, छात्र और क्रिएटर के लिए एक विश्वसनीय दैनिक उपयोगिता है। अपना लॉन्ग URL पेस्ट करें, कस्टम या रैंडम एलियास चुनें और तुरंत शॉर्ट लिंक बनाएँ।",
    "Following workflow 6.2, <strong>Israr Tool Zone VIP URL Shortener PRO</strong> is a dependable daily utility for marketers, bloggers, students, and creators. Paste your long URL, choose a custom or random alias, generate your short link, and share effortlessly.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone VIP URL Shortener PRO</strong> ہر ڈیجیٹل مارکیٹر، بلاگر، طالب علم اور کریئیٹر کے لیے ایک قابلِ اعتماد روزمرہ یوٹیلیٹی ہے۔ اپنا لمبا URL پیسٹ کریں، کسٹم یا رینڈم ایلیس منتخب کریں اور فوری شارٹ لنک بنائیں۔"
  ],
  [
    "<strong>5-लैंग्वेज इंस्टेंट ट्रांसलेशन:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद पाएं.",
    "<strong>5-भाषा त्वरित अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद प्राप्त करें।",
    "<strong>Instant 5-Language Translation:</strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:</strong> ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता है.",
    "<strong>फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements for a pure app-like experience.",
    "<strong>فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन लिंक प्रोडक्टिविटी सूट:</strong> कस्टम एलियास, 200-रिकॉर्ड लिंक हिस्ट्री, 30-दिन रिकवरी और JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन लिंक उत्पादकता सूट:</strong> कस्टम एलियास, 200-रिकॉर्ड लिंक इतिहास, 30-दिन रिकवरी और JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Link Productivity Suite:</strong> Custom aliases, 200-record link history, 30-day recovery, and JSON backup in one file.",
    "<strong>آل ان ون لنک پروڈکٹیوٹی سوٹ:</strong> کسٹم ایلیس، 200 ریکارڈ لنک ہسٹری، 30 دن ریکوری اور JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा जनरेटेड शॉर्ट URL का डेस्टिनेशन Open URL पर टैप करके वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव जनरेट किए गए शॉर्ट URL का गंतव्य Open URL पर टैप करके सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Always verify your generated short URL destination by tapping Open URL.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ جنریٹ کیے گئے شارٹ URL کی منزل Open URL پر کلک کر کے ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> रोज़ाना के काम में आने वाले शॉर्ट लिंक्स का JSON बैकअप समय-समय पर एक्सपोर्ट करते रहें.",
    "<strong>जाँच सूची 6.2:</strong> दैनिक कार्य में आने वाले शॉर्ट लिंक्स का JSON बैकअप समय-समय पर निर्यात करते रहें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups regularly to keep your daily short links safe.",
    "<strong>چیک لسٹ 6.2:</strong> روزمرہ کام میں آنے والے شارٹ لنکس کا JSON بیک اپ وقتاً فوقتاً ایکسپورٹ کرتے رہیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा बड़ा URL शॉर्टन करने के बाद एक बार Open URL पर टैप करके डेस्टिनेशन वेरिफ़ाई करें और ज़रूरी लिंक्स का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव बड़ा URL संक्षिप्त करने के बाद एक बार Open URL पर टैप करके गंतव्य सत्यापित करें और महत्वपूर्ण लिंक का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify the destination via Open URL after shortening a link, and keep a JSON backup of important links.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ بڑا URL مختصر کرنے کے بعد ایک بار Open URL پر کلک کر کے منزل ضرور چیک کریں اور اہم لنکس کا JSON بیک اپ محفوظ رکھیں۔"
  ]
];

  var romanCache = [];
  function getIdx(id) {
    if (id === "roman_hindi") return 0;
    if (id === "only_hindi") return 1;
    if (id === "en") return 2;
    if (id === "ur") return 3;
    return -1;
  }

  function applyLang(id) {
    var l = LANGS.find(function(x) { return x.id === id; }) || LANGS[0];
    var ti = getIdx(l.id);
    var body = document.getElementById("vgArticleBody");
    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    if (body) {
      body.setAttribute("dir", l.dir);
      var nodes = body.querySelectorAll("p, h3, li, blockquote");
      if (!romanCache.length) {
        for (var r = 0; r < nodes.length; r++) romanCache.push(nodes[r].innerHTML);
      }
      for (var i = 0; i < nodes.length; i++) {
        if (ti === -1) {
          if (romanCache[i] !== undefined) nodes[i].innerHTML = romanCache[i];
        } else if (T[i] && typeof T[i][ti] === "string") {
          nodes[i].innerHTML = T[i][ti];
        }
      }
    }
    if (title) { title.textContent = l.title; title.setAttribute("dir", l.dir); }
    if (btn) btn.textContent = l.name;
    document.querySelectorAll(".vg-lang-item").forEach(function(el) {
      el.classList.toggle("active", el.getAttribute("data-id") === l.id);
    });
  }

  function initLang() {
    var list = document.getElementById("vgLangList"), btn = document.getElementById("vgLangBtn"), dd = document.getElementById("vgLangDd");
    if (!list || !btn) return;
    list.innerHTML = "";
    LANGS.forEach(function(l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "vg-lang-item"; b.setAttribute("data-id", l.id); b.textContent = l.name;
      b.onclick = function(e) { e.preventDefault(); e.stopPropagation(); applyLang(l.id); list.classList.remove("open"); btn.classList.remove("open"); };
      list.appendChild(b);
    });
    btn.onclick = function(e) {
      e.preventDefault(); e.stopPropagation();
      var isOpen = list.classList.toggle("open");
      btn.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
    };
    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) { list.classList.remove("open"); btn.classList.remove("open"); }
    });
    applyLang("roman");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLang);
  else initLang();
})();

/* 6. MOBILE & BROWSER BACK BUTTON HANDLER */
(function() {
  var vgTrapActive = false, vgHandlingPop = false;
  function ensureHomeHistoryEntry() {
    try { if (!vgTrapActive) { history.pushState({ vgHomePage: 1 }, "", window.location.href); vgTrapActive = true; } } catch (e) {}
  }
  function isSubViewOpen() {
    var sub = document.getElementById("subPageView"), drawer = document.getElementById("vg-drawer");
    return !!(sub && sub.style.display && sub.style.display !== "none") || !!(drawer && drawer.classList.contains("open"));
  }
  function goToHomePageCleanly() {
    vgHandlingPop = true;
    var sub = document.getElementById("subPageView");
    if (sub && sub.style.display && sub.style.display !== "none") { sub.style.display = "none"; var ma = document.getElementById("mainAppContainer"); if (ma) ma.style.display = ""; if (typeof window.renderHistoryList === "function") window.renderHistoryList(); }
    var drawer = document.getElementById("vg-drawer"), overlay = document.getElementById("vg-overlay"), menuToggle = document.getElementById("vg-menu-toggle");
    if (drawer) drawer.classList.remove("open"); if (overlay) overlay.classList.remove("active"); if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch (e) { window.scrollTo(0, 0); }
    setTimeout(function() { vgHandlingPop = false; }, 120);
  }
  window.addEventListener("load", function() { setTimeout(ensureHomeHistoryEntry, 250); });
  window.addEventListener("popstate", function() {
    if (vgHandlingPop) return;
    if (isSubViewOpen() || window.scrollY > 30) {
      goToHomePageCleanly();
      try { history.pushState({ vgHomePage: 1 }, "", window.location.href); vgTrapActive = true; } catch (e) {}
    }
  });
})();

/* 4B. DIRECT RECOVERY & BACKUP SUBVIEW BINDING */
(function() {
  function bindSubViews() {
    var recBtn = document.getElementById("recoveryModalBtn");
    var bakBtn = document.getElementById("backupModalBtn");
    var subPage = document.getElementById("subPageView");
    var subPageTitle = document.getElementById("subPageTitle");
    var subPageActionButtons = document.getElementById("subPageActionButtons");
    var subPageContentBody = document.getElementById("subPageContentBody");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;

    function readHistSafe() {
      try { return JSON.parse(localStorage.getItem("israr_urlshort_history") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_urlshort_history", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_urlshort_recovery") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_urlshort_recovery", JSON.stringify(arr || [])); } catch (e) {}
    }
    function esc(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function remDays(ts) {
      var t = new Date(ts).getTime();
      if (!t) return 30;
      var d = Math.ceil((30 * 24 * 60 * 60 * 1000 - (Date.now() - t)) / 86400000);
      return d > 0 ? d : 0;
    }

    var markMode = false;

    function openConfirmPopup(title, msg, okText, isDanger, onOk) {
      var modal = document.getElementById("vgThemedConfirmModal");
      var tEl = document.getElementById("vgConfirmTitle");
      var mEl = document.getElementById("vgConfirmMsg");
      var okBtn = document.getElementById("vgConfirmOkBtn");
      var cBtn = document.getElementById("vgConfirmCancelBtn");
      if (!modal || !tEl || !mEl || !okBtn || !cBtn) {
        if (confirm(msg) && typeof onOk === "function") onOk();
        return;
      }
      tEl.textContent = title || "Confirm";
      mEl.textContent = msg || "Are you sure?";
      okBtn.textContent = okText || "OK";
      okBtn.className = isDanger ? "sec-btn danger" : "sec-btn";
      modal.classList.add("active");
      function closePop() {
        modal.classList.remove("active");
        okBtn.onclick = null; cBtn.onclick = null; modal.onclick = null;
      }
      cBtn.onclick = closePop;
      modal.onclick = function(ev) { if (ev.target === modal) closePop(); };
      okBtn.onclick = function() { closePop(); if (typeof onOk === "function") onOk(); };
    }

    function syncRecBar() {
      var selCount = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected").length;
      var markLabel = (markMode && selCount > 0) ? ("Confirm Delete (" + selCount + ")") : (markMode ? "Cancel Mark" : "✓ Mark");
      var markCls = (markMode && selCount > 0) ? "sec-btn danger" : "sec-btn";
      var restLabel = (markMode && selCount > 0) ? ("↻ Restore (" + selCount + ")") : "↻ Restore";
      subPageActionButtons.className = "sec-actions israr-lab-recovery-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="recGoBackBtn">← Back</button>' +
        '<button type="button" class="' + markCls + '" id="recDoMarkBtn">' + markLabel + '</button>' +
        '<button type="button" class="sec-btn danger" id="recDoAllDelBtn">All Delete</button>' +
        '<button type="button" class="sec-btn" id="recDoRestoreBtn">' + restLabel + '</button>';

      document.getElementById("recGoBackBtn").onclick = function() {
        markMode = false;
        hideSubOverlay();
      };

      document.getElementById("recDoMarkBtn").onclick = function() {
        var recArr = readRecSafe();
        if (!recArr.length) { alert("Recovery me koi item nahi hai."); return; }
        if (!markMode) {
          markMode = true;
          renderRecList();
          return;
        }
        var markedEls = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
        if (!markedEls.length) {
          markMode = false;
          renderRecList();
          return;
        }
        var delIds = Array.from(markedEls).map(function(el) { return String(el.getAttribute("data-recovery-id")); });
        var kept = recArr.filter(function(it) { return delIds.indexOf(String(it.id)) === -1; });
        writeRecSafe(kept);
        markMode = false;
        renderRecList();
      };

      document.getElementById("recDoAllDelBtn").onclick = function() {
        var recArr = readRecSafe();
        if (!recArr.length) { alert("Recovery is already empty."); return; }
        openConfirmPopup(
          "All Delete Confirm",
          "Kya aap Recovery ke sabhi " + recArr.length + " items ko permanently delete karna chahte hain?",
          "OK",
          true,
          function() {
            writeRecSafe([]);
            markMode = false;
            renderRecList();
          }
        );
      };

      document.getElementById("recDoRestoreBtn").onclick = function() {
        var recArr = readRecSafe();
        if (!recArr.length) { alert("No items to restore."); return; }
        var histArr = readHistSafe();
        var markedEls = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
        if (markMode && markedEls.length > 0) {
          var restIds = Array.from(markedEls).map(function(el) { return String(el.getAttribute("data-recovery-id")); });
          var toRest = recArr.filter(function(it) { return restIds.indexOf(String(it.id)) !== -1; });
          var remaining = recArr.filter(function(it) { return restIds.indexOf(String(it.id)) === -1; });
          writeHistSafe(toRest.concat(histArr));
          writeRecSafe(remaining);
          markMode = false;
          renderRecList();
          if (typeof window.renderHistoryList === "function") window.renderHistoryList();
          alert(toRest.length + " marked items restored to Link History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Link History!");
      };
    }

    function renderRecList() {
      var recArr = readRecSafe();
      if (!recArr.length) {
        markMode = false;
        subPageContentBody.innerHTML = '<p style="text-align:center; color:var(--muted); padding:40px;">No deleted items in recovery.</p>';
        syncRecBar();
        return;
      }
      var html = '<div class="history-list-box' + (markMode ? ' rec-mark-active' : '') + '" id="recoveryItemsWrap" style="max-height:none;">';
      recArr.forEach(function(item) {
        var dStr = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
        html +=
          '<div class="recovery-item hist-item" data-recovery-id="' + esc(item.id) + '" style="cursor:pointer;">' +
            '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
              '<div class="rec-tick-wrap" aria-hidden="true"><span class="rec-dot-circle">●</span></div>' +
              '<div style="flex-grow:1;overflow:hidden;">' +
                '<div class="hist-text-line">' + esc(item.text) + '</div>' +
                '<div class="hist-time-line">' + esc(dStr) + ' | Permanent delete in: <strong>' + remDays(item.timestamp) + ' days</strong></div>' +
              '</div>' +
            '</div>' +
            '<div class="hist-btn-row">' +
              '<button type="button" class="h-btn" data-rec-one-restore="' + esc(item.id) + '" style="color:#00ff66 !important; border-color:#00ff66;">Restore</button>' +
              '<button type="button" class="h-btn" data-rec-copy-long="' + encodeURIComponent(item.text || "") + '">LONG URL</button>' +
              '<button type="button" class="h-btn" data-rec-copy-short="' + encodeURIComponent(item.url || "") + '">Short URL</button>' +
              '<button type="button" class="h-btn del" data-rec-one-del="' + esc(item.id) + '">Delete</button>' +
            '</div>' +
          '</div>';
      });
      html += "</div>";
      subPageContentBody.innerHTML = html;
      syncRecBar();

      subPageContentBody.querySelectorAll(".recovery-item").forEach(function(card) {
        card.onclick = function(ev) {
          if (ev.target && ev.target.closest(".hist-btn-row")) return;
          if (!markMode) markMode = true;
          card.classList.toggle("recovery-selected");
          var wrap = document.getElementById("recoveryItemsWrap");
          if (wrap && markMode) wrap.classList.add("rec-mark-active");
          syncRecBar();
        };
      });

      subPageContentBody.querySelectorAll("[data-rec-one-restore]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var targetId = String(b.getAttribute("data-rec-one-restore"));
          var rArr = readRecSafe();
          var hArr = readHistSafe();
          var found = rArr.find(function(x) { return String(x.id) === targetId; });
          if (found) {
            writeHistSafe([found].concat(hArr));
            writeRecSafe(rArr.filter(function(x) { return String(x.id) !== targetId; }));
            renderRecList();
            if (typeof window.renderHistoryList === "function") window.renderHistoryList();
          }
        };
      });

      subPageContentBody.querySelectorAll("[data-rec-copy-long]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var val = decodeURIComponent(b.getAttribute("data-rec-copy-long") || "");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(val).catch(function() {});
          }
          b.textContent = "OK";
          setTimeout(function() { b.textContent = "LONG URL"; }, 1500);
        };
      });

      subPageContentBody.querySelectorAll("[data-rec-copy-short]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var val = decodeURIComponent(b.getAttribute("data-rec-copy-short") || "");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(val).catch(function() {});
          }
          b.textContent = "OK";
          setTimeout(function() { b.textContent = "Short URL"; }, 1500);
        };
      });

      subPageContentBody.querySelectorAll("[data-rec-one-del]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var targetId = String(b.getAttribute("data-rec-one-del"));
          openConfirmPopup("Delete Item", "Kya aap is item ko permanently delete karna chahte hain?", "Delete", true, function() {
            var rArr = readRecSafe();
            writeRecSafe(rArr.filter(function(x) { return String(x.id) !== targetId; }));
            renderRecList();
          });
        };
      });
    }

    var mainApp = document.getElementById("mainAppContainer");
    function showSubOverlay() {
      try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
      if (mainApp) mainApp.style.display = "none";
      subPage.style.display = "flex";
      subPage.scrollTop = 0;
    }
    function hideSubOverlay() {
      subPage.style.display = "none";
      if (mainApp) mainApp.style.display = "";
      if (typeof window.renderHistoryList === "function") window.renderHistoryList();
    }

    function openRecoveryView() {
      markMode = false;
      subPageTitle.innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Manager (30 Days Auto-Delete)';
      renderRecList();
      showSubOverlay();
    }

    function openBackupView() {
      var defName = "IsrarToolZone_URLShortener_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Link History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
          '<div>' +
            '<label for="backupFileNameInput" style="font-size:11.5px; color:var(--muted); margin-bottom:5px;">Backup File Name (.json):</label>' +
            '<input type="text" id="backupFileNameInput" value="' + esc(defName) + '" placeholder="Backup file name likhein..." />' +
          '</div>' +
          '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
            '<button type="button" id="bakMainSaveBtn" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Backup (Save JSON)</button>' +
            '<label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;"><i class="fas fa-upload" style="margin-right:6px;"></i> Import Backup <input type="file" id="bakMainImportInput" accept=".json" style="display:none;"></label>' +
          '</div>' +
        '</div>';

      showSubOverlay();

      document.getElementById("bakGoBackBtn").onclick = function() {
        hideSubOverlay();
      };

      function doExport() {
        var inp = document.getElementById("backupFileNameInput");
        var raw = inp && inp.value ? inp.value.trim() : "";
        if (!raw) raw = "IsrarToolZone_URLShortener_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone VIP URL Shortener PRO",
          backupType: "Link History",
          exportDate: new Date().toISOString(),
          history: readHistSafe()
        };
        var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        var u = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = u;
        a.download = fname;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
      }

      function doImport(ev) {
        var f = ev.target && ev.target.files && ev.target.files[0];
        if (!f) return;
        var rd = new FileReader();
        rd.onload = function(re) {
          try {
            var parsed = JSON.parse(re.target.result);
            var list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.history) ? parsed.history : null);
            if (!list) { alert("Invalid backup format."); return; }
            var cur = readHistSafe();
            var seen = new Set(cur.map(function(x) { return String(x.id); }));
            var added = list.filter(function(x) { return x && typeof x === "object" && x.text != null && x.url != null && !seen.has(String(x.id)); });
            writeHistSafe(added.concat(cur));
            if (typeof window.renderHistoryList === "function") window.renderHistoryList();
            alert("History backup successfully imported and restored!");
            hideSubOverlay();
          } catch (err) {
            alert("Invalid JSON file!");
          }
        };
        rd.readAsText(f);
      }

      document.getElementById("bakTopSaveBtn").onclick = doExport;
      document.getElementById("bakMainSaveBtn").onclick = doExport;
      document.getElementById("bakTopImportInput").onchange = doImport;
      document.getElementById("bakMainImportInput").onchange = doImport;
    }

    if (recBtn) recBtn.addEventListener("click", function(e) { e.preventDefault(); e.stopPropagation(); openRecoveryView(); });
    if (bakBtn) bakBtn.addEventListener("click", function(e) { e.preventDefault(); e.stopPropagation(); openBackupView(); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindSubViews);
  } else {
    bindSubViews();
  }
})();

</script>

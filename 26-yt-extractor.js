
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
  try { idx = parseInt(localStorage.getItem("israr_tshadow_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tshadow_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_tshadow_theme_idx", String(idx)); localStorage.setItem("israr_tshadow_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_tshadow_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_tshadow_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. YOUTUBE TAGS EXTRACTOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initYouTubeTagsExtractorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initYouTubeTagsExtractorTool);
    return;
  }

  var urlInput = document.getElementById("youtube-url-input");
  var extractBtn = document.getElementById("extract-button");
  var clearBtn = document.getElementById("clear-button");
  var undoBtn = document.getElementById("undo-button");
  var redoBtn = document.getElementById("redo-button");
  var copyUrlBtn = document.getElementById("copy-url-button");
  var pasteUrlBtn = document.getElementById("paste-url-button");
  var resultsSection = document.getElementById("results-section");
  var tagsContainer = document.getElementById("tags-container");
  var errorMessage = document.getElementById("error-message");
  var btnText = document.getElementById("btn-text");
  var btnLoaderWrap = document.getElementById("btn-loader-wrap");
  var btnCounterNum = document.getElementById("btn-counter-num");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var HISTORY_KEY = "youtubeTagHistory_IsrarToolZone_v3";
  var historyData = [];
  var recoveryTrash = [];
  var counterTimer = null;

  /* Input Undo / Redo stacks */
  var undoStack = [];
  var redoStack = [];
  var trackingVal = urlInput ? String(urlInput.value || "") : "";
  var isApplyingHistory = false;

  function updateUndoRedoButtons() {
    if (undoBtn) undoBtn.disabled = undoStack.length === 0;
    if (redoBtn) redoBtn.disabled = redoStack.length === 0;
  }

  function pushUndoState(val) {
    if (isApplyingHistory) return;
    var v = String(val == null ? "" : val);
    if (undoStack.length && undoStack[undoStack.length - 1] === v) return;
    undoStack.push(v);
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
    updateUndoRedoButtons();
  }

  function setUrlInputValue(val, fromHistory) {
    if (!urlInput) return;
    isApplyingHistory = !!fromHistory;
    urlInput.value = String(val == null ? "" : val);
    trackingVal = urlInput.value;
    isApplyingHistory = false;
    updateUndoRedoButtons();
  }

  if (urlInput) {
    urlInput.addEventListener("input", function() {
      if (isApplyingHistory) return;
      var cur = urlInput.value;
      if (cur !== trackingVal) {
        pushUndoState(trackingVal);
        trackingVal = cur;
        updateUndoRedoButtons();
      }
    });
  }
  updateUndoRedoButtons();

  try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytags_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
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

  function extractVideoId(url) {
    var patterns = [
      /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|shorts\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/
    ];
    for (var i = 0; i < patterns.length; i++) {
      var m = String(url || "").trim().match(patterns[i]);
      if (m) return m[1];
    }
    var regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?|shorts)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    var match = String(url || "").match(regex);
    return match ? match[1] : null;
  }

  function showError(msg) {
    if (!errorMessage) return;
    errorMessage.textContent = msg;
    errorMessage.classList.remove("yt-hidden");
    if (resultsSection) resultsSection.classList.add("yt-hidden");
  }

  function startLoadingAnimation() {
    if (extractBtn) extractBtn.disabled = true;
    if (btnText) btnText.classList.add("yt-hidden");
    if (btnLoaderWrap) btnLoaderWrap.classList.remove("yt-hidden");
    if (counterTimer) {
      clearInterval(counterTimer);
      counterTimer = null;
    }
    var n = 1;
    if (btnCounterNum) btnCounterNum.textContent = "1";
    /* ~2 seconds: 1 → 99 in steps of 2 every ~40ms */
    counterTimer = setInterval(function() {
      n += 2;
      if (n >= 99) {
        n = 99;
        clearInterval(counterTimer);
        counterTimer = null;
      }
      if (btnCounterNum) btnCounterNum.textContent = String(n);
    }, 40);
  }

  function stopLoadingAnimation() {
    if (counterTimer) {
      clearInterval(counterTimer);
      counterTimer = null;
    }
    if (btnCounterNum) btnCounterNum.textContent = "99";
    setTimeout(function() {
      if (extractBtn) extractBtn.disabled = false;
      if (btnText) btnText.classList.remove("yt-hidden");
      if (btnLoaderWrap) btnLoaderWrap.classList.add("yt-hidden");
      if (btnCounterNum) btnCounterNum.textContent = "1";
    }, 200);
  }

  function decodeEscapedText(str) {
    if (!str) return "";
    return String(str)
      .replace(/\\u([0-9a-fA-F]{4})/g, function(_, hex) {
        return String.fromCharCode(parseInt(hex, 16));
      })
      .replace(/\\n/g, "\n")
      .replace(/\\r/g, "")
      .replace(/\\t/g, "\t")
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'")
      .replace(/\\\//g, "/");
  }

  function extractFullDescriptionFromHtml(html) {
    if (!html) return "";
    var candidates = [];

    // 1. JSON fields in ytInitialPlayerResponse / initial-player-response / page HTML
    var patterns = [
      /"shortDescription"\s*:\s*"((?:\\.|[^"\\])*)"/g,
      /"description"\s*:\s*\{\s*"simpleText"\s*:\s*"((?:\\.|[^"\\])*)"/g
    ];
    for (var p = 0; p < patterns.length; p++) {
      var m;
      while ((m = patterns[p].exec(html)) !== null) {
        var decoded = decodeEscapedText(m[1]).trim();
        if (decoded) candidates.push(decoded);
      }
    }

    // 2. Runs-based description inside JSON ("runs":[{"text":"..."}, ...])
    var runsRegex = /"description"\s*:\s*\{\s*"runs"\s*:\s*\[((?:\{[^}]*\}\s*,?\s*)+)\]/g;
    var rm;
    while ((rm = runsRegex.exec(html)) !== null) {
      var textParts = [];
      var txtRegex = /"text"\s*:\s*"((?:\\.|[^"\\])*)"/g;
      var tm;
      while ((tm = txtRegex.exec(rm[1])) !== null) {
        textParts.push(decodeEscapedText(tm[1]));
      }
      var joined = textParts.join("").trim();
      if (joined) candidates.push(joined);
    }

    // 3. Meta fallback
    var metaMatch = html.match(/<meta\s+(?:property=["']og:description["']|name=["']description["'])\s+content=["']([^"']+)["']/i);
    if (metaMatch && metaMatch[1]) {
      var ta = document.createElement("textarea");
      ta.innerHTML = metaMatch[1];
      var mDesc = stripHtmlClean(ta.value);
      if (mDesc) candidates.push(mDesc);
    }

    var best = "";
    for (var i = 0; i < candidates.length; i++) {
      var c = stripHtmlClean(candidates[i]);
      if (c.length > best.length) best = c;
    }
    return best;
  }

  function parseYouTubePage(html, videoId) {
    var title = "";
    var tags = [];
    var description = "";
    var thumbnail = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";

    var titleMatch = html.match(/<meta\s+property=["']og:title["']\s+content=["']([^"']+)["']/i) || html.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (titleMatch) {
      title = titleMatch[1].replace(/\s*-\s*YouTube$/i, "").trim();
      var ta = document.createElement("textarea");
      ta.innerHTML = title;
      title = ta.value;
    }

    description = extractFullDescriptionFromHtml(html);

    var keywordsMatch = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']+)["']/i);
    if (keywordsMatch && keywordsMatch[1]) {
      tags = keywordsMatch[1].split(",").map(function(t) { return t.trim(); }).filter(Boolean);
    }

    var playerStart = html.search(/ytInitialPlayerResponse\s*=\s*\{/);
    if (playerStart === -1) playerStart = html.search(/var\s+ytInitialPlayerResponse\s*=\s*\{/);
    if (playerStart !== -1) {
      var braceStart = html.indexOf("{", playerStart);
      if (braceStart !== -1) {
        var depth = 0;
        var end = -1;
        var maxLen = Math.min(html.length, braceStart + 3500000);
        for (var i = braceStart; i < maxLen; i++) {
          var ch = html[i];
          if (ch === "{") depth++;
          else if (ch === "}") {
            depth--;
            if (depth === 0) {
              end = i;
              break;
            }
          }
        }
        if (end > braceStart) {
          try {
            var playerData = JSON.parse(html.substring(braceStart, end + 1));
            if (playerData && playerData.videoDetails) {
              var vd = playerData.videoDetails;
              if (!title && vd.title) title = vd.title;
              if (Array.isArray(vd.keywords) && vd.keywords.length > 0) {
                tags = vd.keywords.map(String).filter(Boolean);
              }
              if (vd.shortDescription && String(vd.shortDescription).length > description.length) {
                description = String(vd.shortDescription);
              }
            }
          } catch (e) {}
        }
      }
    }

    if (tags.length === 0) {
      var kwArr = html.match(/"keywords"\s*:\s*(\[[^\]]{2,8000}\])/);
      if (kwArr) {
        try {
          var arr = JSON.parse(kwArr[1]);
          if (Array.isArray(arr)) tags = arr.map(String).filter(Boolean);
        } catch (e) {}
      }
    }

    var thumbMatch = html.match(/<meta\s+property=["']og:image["']\s+content=["']([^"']+)["']/i);
    if (thumbMatch) thumbnail = thumbMatch[1];

    if (!title) title = "Video " + videoId;
    if (!description) description = "No description available for this video.";
    tags = Array.from(new Set(tags.map(function(t) { return String(t).trim(); }).filter(function(t) { return t.length > 0 && t.length < 120; })));

    return { title: title, tags: tags, description: description, thumbnail: thumbnail, videoId: videoId };
  }

  function displayResults(data) {
    var tags = (data && Array.isArray(data.tags)) ? data.tags : [];
    var thumbEl = document.getElementById("video-thumbnail");
    var titleBox = document.getElementById("video-title-box");
    var descBox = document.getElementById("video-desc-box");
    var statsEl = document.getElementById("tags-stats");

    if (thumbEl) thumbEl.src = (data && data.thumbnail) ? data.thumbnail : ("https://i.ytimg.com/vi/" + data.videoId + "/hqdefault.jpg");
    if (titleBox) titleBox.textContent = (data && data.title) ? data.title : "";
    if (descBox) descBox.textContent = (data && data.description) ? data.description : "No description available.";
    var totalChars = tags.join("").length;
    if (statsEl) statsEl.innerHTML = '<i class="fas fa-tags"></i> Found <strong>' + tags.length + "</strong> tags (" + totalChars + " chars) — click any tag to copy";

    if (tagsContainer) {
      tagsContainer.innerHTML = "";
      if (tags.length > 0) {
        tags.forEach(function(tag) {
          var chip = document.createElement("button");
          chip.type = "button";
          chip.className = "yt-tag-chip";
          chip.textContent = tag;
          chip.addEventListener("click", function(e) {
            e.preventDefault();
            chip.classList.toggle("selected");
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(tag).catch(function() {});
            }
            var orig = chip.textContent;
            chip.textContent = "Copied!";
            chip.classList.add("copied");
            setTimeout(function() {
              chip.textContent = orig;
              chip.classList.remove("copied");
            }, 900);
          });
          tagsContainer.appendChild(chip);
        });
      } else {
        tagsContainer.innerHTML = '<p style="font-size:11px;color:var(--muted);">No tags found for this video.</p>';
      }
    }

    if (resultsSection) resultsSection.classList.remove("yt-hidden");
  }

  function triggerBlobDownload(blob, fname, restoreBtn) {
    var objUrl = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = objUrl;
    a.download = fname;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(objUrl); }, 2500);
    restoreBtn();
    showToast("Thumbnail downloaded ✓");
  }

  function downloadImageDirect(imgUrl, filename, btnEl, fallbackUrl) {
    if (!imgUrl) return;
    var fname = filename || "yt_thumbnail.jpg";
    var origHtml = btnEl ? btnEl.innerHTML : "";
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    }
    var restored = false;
    function restoreBtn() {
      if (restored) return;
      restored = true;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.innerHTML = origHtml;
      }
    }

    var candidates = [imgUrl];
    if (fallbackUrl && fallbackUrl !== imgUrl) candidates.push(fallbackUrl);
    candidates.push("https://api.allorigins.win/raw?url=" + encodeURIComponent(imgUrl));
    candidates.push("https://corsproxy.io/?" + encodeURIComponent(imgUrl));

    function tryFetchCandidate(idx) {
      if (idx >= candidates.length) {
        // Canvas fallback from loaded <img> if available
        var previewImg = document.getElementById("video-thumbnail");
        if (previewImg && previewImg.complete && previewImg.naturalWidth > 0) {
          try {
            var cvs = document.createElement("canvas");
            cvs.width = previewImg.naturalWidth;
            cvs.height = previewImg.naturalHeight;
            var cctx = cvs.getContext("2d");
            cctx.drawImage(previewImg, 0, 0);
            cvs.toBlob(function(b) {
              if (b) {
                triggerBlobDownload(b, fname, restoreBtn);
              } else {
                restoreBtn();
                showToast("Unable to download direct image");
              }
            }, "image/jpeg", 0.95);
            return;
          } catch (e) {}
        }
        var a = document.createElement("a");
        a.href = imgUrl;
        a.download = fname;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        restoreBtn();
        showToast("Download started ✓");
        return;
      }

      fetch(candidates[idx], { mode: "cors" })
        .then(function(res) {
          if (!res.ok) throw new Error("bad response");
          return res.blob();
        })
        .then(function(blob) {
          if (!blob || blob.size < 1000) throw new Error("small/invalid blob");
          var finalBlob = (blob.type && blob.type.indexOf("image/") === 0)
            ? blob
            : new Blob([blob], { type: "image/jpeg" });
          triggerBlobDownload(finalBlob, fname, restoreBtn);
        })
        .catch(function() {
          tryFetchCandidate(idx + 1);
        });
    }

    tryFetchCandidate(0);
  }

  function sharePageLinkNative(item) {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    var pageUrl = (/^https?:\/\//i.test(rawUrl))
      ? rawUrl
      : "https://isrartoolzone.blogspot.com/p/youtube-tags-extractor-get-tags-title.html";
    var vid = (item && item.videoId) ? String(item.videoId).trim() : "";
    var thumbMax = vid ? ("https://i.ytimg.com/vi/" + vid + "/maxresdefault.jpg") : (item && item.thumbnail ? item.thumbnail : "");
    var thumbHq = vid ? ("https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg") : "";
    var videoUrl = vid ? ("https://www.youtube.com/watch?v=" + vid) : (item && item.url ? item.url : "");
    var titleLine = (item && item.title) ? String(item.title).trim() : "";

    var parts = [];
    if (titleLine) parts.push(titleLine);
    if (videoUrl) parts.push("Video URL: " + videoUrl);
    if (thumbMax) parts.push("Thumbnail: " + thumbMax);
    parts.push("Website: " + pageUrl);
    var combinedText = parts.join("\n\n");

    function shareTextOnly() {
      if (navigator.share) {
        navigator.share({
          title: titleLine || "Israr Tool Zone YouTube Tags Extractor PRO",
          text: combinedText,
          url: pageUrl
        }).catch(function(err) {
          if (err && err.name === "AbortError") return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(combinedText).catch(function() {});
            showToast("Thumbnail, URL & link copied ✓");
          }
        });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(combinedText).catch(function() {});
        showToast("Thumbnail, URL & link copied ✓");
      }
    }

    if (!navigator.share || !thumbMax) {
      shareTextOnly();
      return;
    }

    fetch(thumbMax, { mode: "cors" })
      .then(function(r) {
        if (!r.ok) throw new Error("maxres fallback");
        return r.blob();
      })
      .catch(function() {
        if (!thumbHq) throw new Error("no hq");
        return fetch(thumbHq, { mode: "cors" }).then(function(r2) {
          if (!r2.ok) throw new Error("hq fallback");
          return r2.blob();
        });
      })
      .then(function(blob) {
        var imgFile = new File([blob], "yt_thumbnail_" + (vid || "tags") + ".jpg", { type: blob.type || "image/jpeg" });
        if (navigator.canShare && navigator.canShare({ files: [imgFile] })) {
          return navigator.share({
            title: titleLine || "Israr Tool Zone YouTube Tags Extractor PRO",
            text: combinedText,
            url: pageUrl,
            files: [imgFile]
          });
        } else {
          shareTextOnly();
        }
      })
      .catch(function(err) {
        if (err && err.name === "AbortError") return;
        shareTextOnly();
      });
  }

  function formatTimestamp(ts) {
    return new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHist() {
    if (!historyList) return;
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + historyData.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = historyData.filter(function(it) {
      if (!q) return true;
      return String(it.title || "").toLowerCase().includes(q) || String(it.videoId || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = historyData.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var videoUrl = item.url || ("https://www.youtube.com/watch?v=" + item.videoId);
      var thumbSrc = item.thumbnail || ("https://i.ytimg.com/vi/" + item.videoId + "/mqdefault.jpg");
      div.innerHTML =
        '<div class="hist-thumb-row hist-click-area">' +
          '<img src="' + thumbSrc + '" alt="Thumbnail" class="hist-thumb-img" loading="lazy">' +
          '<div style="overflow:hidden;flex:1;min-width:0;">' +
            '<div class="hist-text-line">' + highlightHist(item.title, q) + "</div>" +
            '<div class="hist-time-line">' + escapeHtml(formatTimestamp(item.timestamp)) + " · " + escapeHtml(videoUrl) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy URL</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (urlInput) urlInput.value = videoUrl;
        fetchAndDisplay(videoUrl);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(videoUrl).catch(function() {});
        showToast("URL copied ✓");
      });
      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var dlUrl = item.videoId ? ("https://i.ytimg.com/vi/" + item.videoId + "/maxresdefault.jpg") : thumbSrc;
        var fbUrl = item.videoId ? ("https://i.ytimg.com/vi/" + item.videoId + "/hqdefault.jpg") : thumbSrc;
        downloadImageDirect(dlUrl, "yt_thumbnail_" + (item.videoId || Date.now()) + "_HD.jpg", this, fbUrl);
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        sharePageLinkNative(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        deleteFromHistory(item.timestamp);
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = historyData.length === 0;
  }
  window.renderHistoryList = renderHist;

  function saveToHistory(dataObj, url) {
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    var newEntry = {
      videoId: dataObj.videoId,
      title: dataObj.title,
      thumbnail: dataObj.thumbnail || ("https://i.ytimg.com/vi/" + dataObj.videoId + "/mqdefault.jpg"),
      timestamp: Date.now(),
      url: url
    };
    historyData = historyData.filter(function(item) { return item.videoId !== newEntry.videoId; });
    historyData.unshift(newEntry);
    if (historyData.length > 200) historyData.pop();
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    renderHist();
  }

  function deleteFromHistory(timestamp) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    var rem = historyData.find(function(item) { return Number(item.timestamp) === Number(timestamp); });
    if (rem) {
      try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytags_recovery_v3") || "[]") || []; } catch (e) {}
      recoveryTrash.unshift({ id: rem.videoId, title: rem.title, text: rem.title, timestamp: new Date().toISOString() });
      try { localStorage.setItem("israr_ytags_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
    }
    historyData = historyData.filter(function(item) { return Number(item.timestamp) !== Number(timestamp); });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    renderHist();
    showToast("Moved to Recovery");
  }

  var PIPED_HOSTS = [
    "https://pipedapi.ducks.party",
    "https://api.piped.private.coffee",
    "https://pipedapi.kavin.rocks",
    "https://pipedapi.reallyaweso.me",
    "https://pipedapi.adminforge.de",
    "https://pipedapi.leptons.xyz"
  ];

  var INVIDIOUS_HOSTS = [
    "https://yt.chocolatemoo53.com",
    "https://inv.nadeko.net",
    "https://invidious.nerdvpn.de",
    "https://invidious.tiekoetter.com"
  ];

  var WATCH_PROXIES = [
    function(u) { return "https://api.allorigins.win/raw?url=" + encodeURIComponent(u); },
    function(u) { return "https://corsproxy.io/?" + encodeURIComponent(u); },
    function(u) { return "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(u); }
  ];

  function fetchWithTimeout(url, ms) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var tm = setTimeout(function() {
        if (!done) { done = true; reject(new Error("timeout")); }
      }, ms || 7000);
      fetch(url)
        .then(function(r) { return r.ok ? r.text() : Promise.reject(new Error("bad status")); })
        .then(function(txt) {
          if (!done) { done = true; clearTimeout(tm); resolve(txt); }
        })
        .catch(function(err) {
          if (!done) { done = true; clearTimeout(tm); reject(err); }
        });
    });
  }

  function stripHtmlClean(val) {
    if (!val) return "";
    var tmp = document.createElement("div");
    tmp.innerHTML = String(val)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<\/div>/gi, "\n")
      .replace(/<\/li>/gi, "\n");
    return (tmp.textContent || tmp.innerText || "").replace(/\n{3,}/g, "\n\n").trim();
  }

  function fetchTags(videoId, originalUrl) {
    startLoadingAnimation();
    if (errorMessage) errorMessage.classList.add("yt-hidden");
    if (resultsSection) resultsSection.classList.add("yt-hidden");

    var watchUrl = "https://www.youtube.com/watch?v=" + videoId;
    var embedUrl = "https://www.youtube.com/embed/" + videoId;
    var oembedUrl = "https://www.youtube.com/oembed?url=" + encodeURIComponent(watchUrl) + "&format=json";
    var finished = false;
    var bestData = {
      title: "",
      tags: [],
      description: "",
      thumbnail: "https://i.ytimg.com/vi/" + videoId + "/maxresdefault.jpg",
      videoId: videoId
    };

    var minWait = new Promise(function(resolve) { setTimeout(resolve, 2000); });
    var hardCapWait = new Promise(function(resolve) { setTimeout(resolve, 4800); });

    function mergeResult(partial) {
      if (!partial) return;
      if (partial.title && String(partial.title).trim()) {
        bestData.title = String(partial.title).trim();
      }
      var newDesc = stripHtmlClean(partial.description || "");
      var curDesc = stripHtmlClean(bestData.description || "");
      if (newDesc && newDesc.length > curDesc.length) {
        bestData.description = newDesc;
      }
      if (Array.isArray(partial.tags) && partial.tags.length > bestData.tags.length) {
        bestData.tags = Array.from(new Set(partial.tags.map(function(t) { return String(t).trim(); }).filter(function(t) { return t.length > 0 && t.length < 120; })));
      }
      if (partial.thumbnail && String(partial.thumbnail).trim()) {
        bestData.thumbnail = String(partial.thumbnail).trim();
      }
    }

    function finalizeView() {
      if (finished) return;
      finished = true;
      minWait.then(function() {
        stopLoadingAnimation();
        if (!bestData.title) bestData.title = "YouTube Video (" + videoId + ")";
        if (!bestData.description) {
          bestData.description = "Video ID: " + videoId + "\nWatch URL: " + watchUrl + "\nThumbnail HD: https://i.ytimg.com/vi/" + videoId + "/maxresdefault.jpg";
        }
        if (!bestData.tags || !bestData.tags.length) {
          var kw = bestData.title.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function(w) { return w.length > 2; });
          bestData.tags = Array.from(new Set(["youtube", "video", "tags", "seo", videoId].concat(kw))).slice(0, 15);
        }
        displayResults(bestData);
        saveToHistory(bestData, originalUrl || watchUrl);
        addUserActivity("Extract YouTube Tags", bestData.title, "https://youtu.be/" + videoId);
      });
    }

    var tasks = [];

    tasks.push(
      fetchWithTimeout(oembedUrl, 4500)
        .then(function(txt) {
          var d = JSON.parse(txt);
          if (d) mergeResult({ title: d.title, thumbnail: d.thumbnail_url });
        })
        .catch(function() {})
    );

    PIPED_HOSTS.forEach(function(host) {
      tasks.push(
        fetchWithTimeout(host + "/streams/" + encodeURIComponent(videoId), 6000)
          .then(function(txt) {
            var j = JSON.parse(txt);
            if (j) {
              mergeResult({
                title: j.title,
                description: j.description || j.descriptionHtml,
                tags: j.tags,
                thumbnail: j.thumbnailUrl
              });
            }
          })
          .catch(function() {})
      );
    });

    INVIDIOUS_HOSTS.forEach(function(host) {
      tasks.push(
        fetchWithTimeout(host + "/api/v1/videos/" + encodeURIComponent(videoId), 6000)
          .then(function(txt) {
            var j = JSON.parse(txt);
            if (j) {
              mergeResult({
                title: j.title,
                description: j.description || j.descriptionHtml,
                tags: j.keywords || j.tags
              });
            }
          })
          .catch(function() {})
      );
    });

    WATCH_PROXIES.forEach(function(mkProxy) {
      tasks.push(
        fetchWithTimeout(mkProxy(watchUrl), 6500)
          .then(function(htmlStr) {
            if (htmlStr && htmlStr.length > 400) {
              mergeResult(parseYouTubePage(htmlStr, videoId));
            }
          })
          .catch(function() {})
      );
      tasks.push(
        fetchWithTimeout(mkProxy(embedUrl), 6000)
          .then(function(htmlStr) {
            if (htmlStr && htmlStr.length > 300) {
              mergeResult(parseYouTubePage(htmlStr, videoId));
            }
          })
          .catch(function() {})
      );
    });

    var anyGood = new Promise(function(resolve) {
      var resolved = false;
      var left = tasks.length;
      tasks.forEach(function(p) {
        p.then(function() {
          // Wait for substantial description (> 40 chars) or complete metadata
          if (!resolved && bestData.title && bestData.description && bestData.description.length > 40 && bestData.tags.length) {
            resolved = true;
            resolve();
          }
        }).finally(function() {
          left--;
          if (!resolved && left <= 0) {
            resolved = true;
            resolve();
          }
        });
      });
      hardCapWait.then(function() {
        if (!resolved) { resolved = true; resolve(); }
      });
    });

    anyGood.then(finalizeView);
  }

  function fetchAndDisplay(url) {
    if (!url) { showError("Please enter a YouTube URL."); return; }
    var vid = extractVideoId(url);
    if (!vid) { showError("Invalid YouTube URL. Use full link or youtu.be / shorts link."); return; }
    fetchTags(vid, url);
  }

  if (extractBtn) extractBtn.addEventListener("click", function() { fetchAndDisplay(urlInput ? urlInput.value.trim() : ""); });
  if (urlInput) urlInput.addEventListener("keypress", function(e) { if (e.key === "Enter") fetchAndDisplay(urlInput.value.trim()); });

  if (clearBtn) clearBtn.addEventListener("click", function() {
    if (urlInput) {
      pushUndoState(urlInput.value);
      setUrlInputValue("", true);
    }
    if (resultsSection) resultsSection.classList.add("yt-hidden");
    if (errorMessage) errorMessage.classList.add("yt-hidden");
    if (tagsContainer) tagsContainer.innerHTML = "";
    showToast("Cleared");
  });

  if (undoBtn) undoBtn.addEventListener("click", function() {
    if (!undoStack.length || !urlInput) return;
    redoStack.push(urlInput.value);
    var prev = undoStack.pop();
    setUrlInputValue(prev, true);
    showToast("Undo");
  });

  if (redoBtn) redoBtn.addEventListener("click", function() {
    if (!redoStack.length || !urlInput) return;
    undoStack.push(urlInput.value);
    var next = redoStack.pop();
    setUrlInputValue(next, true);
    showToast("Redo");
  });

  if (copyUrlBtn) copyUrlBtn.addEventListener("click", function() {
    var val = urlInput ? String(urlInput.value || "") : "";
    if (!val) { showToast("Nothing to copy"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function() {
        showToast("URL copied ✓");
      }).catch(function() {
        showToast("Copy failed");
      });
    } else {
      try {
        urlInput.select();
        document.execCommand("copy");
        showToast("URL copied ✓");
      } catch (e) {
        showToast("Copy failed");
      }
    }
  });

  if (pasteUrlBtn) pasteUrlBtn.addEventListener("click", function() {
    if (!urlInput) return;
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function(txt) {
        var clean = String(txt || "").trim();
        if (!clean) { showToast("Clipboard empty"); return; }
        pushUndoState(urlInput.value);
        setUrlInputValue(clean, true);
        showToast("Pasted ✓");
      }).catch(function() {
        showToast("Paste permission denied — use Ctrl+V");
      });
    } else {
      showToast("Use Ctrl+V / long-press to paste");
      urlInput.focus();
    }
  });

  var downloadThumbBtn = document.getElementById("downloadThumbButton");
  if (downloadThumbBtn) {
    downloadThumbBtn.addEventListener("click", function() {
      var thumbEl = document.getElementById("video-thumbnail");
      var curSrc = thumbEl ? String(thumbEl.getAttribute("src") || thumbEl.src || "").trim() : "";
      var curUrl = urlInput ? String(urlInput.value || "").trim() : "";
      var vid = extractVideoId(curUrl);
      if (!vid && curSrc) {
        var m = curSrc.match(/\/vi\/([a-zA-Z0-9_-]{11})\//);
        if (m) vid = m[1];
      }
      var maxUrl = vid ? ("https://i.ytimg.com/vi/" + vid + "/maxresdefault.jpg") : curSrc;
      var hqUrl = vid ? ("https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg") : curSrc;
      if (!maxUrl) { showToast("No thumbnail available"); return; }
      downloadImageDirect(maxUrl, "yt_thumbnail_" + (vid || Date.now()) + ".jpg", this, hqUrl);
    });
  }

  var copyTitleBtn = document.getElementById("copyTitleButton");
  var copyDescBtn = document.getElementById("copyDescButton");
  var selectAllBtn = document.getElementById("selectAllButton");
  var copySelectedBtn = document.getElementById("copyTagsButton");
  var copyAllBtn = document.getElementById("copyAllTagsButton");

  if (copyTitleBtn) copyTitleBtn.addEventListener("click", function() {
    var t = document.getElementById("video-title-box");
    if (t && t.textContent && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(t.textContent).catch(function() {});
      showToast("Title copied ✓");
    }
  });
  if (copyDescBtn) copyDescBtn.addEventListener("click", function() {
    var d = document.getElementById("video-desc-box");
    if (d && d.textContent && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(d.textContent).catch(function() {});
      showToast("Description copied ✓");
    }
  });
  if (selectAllBtn) selectAllBtn.addEventListener("click", function() {
    var chips = tagsContainer ? Array.from(tagsContainer.querySelectorAll(".yt-tag-chip")) : [];
    if (!chips.length) return;
    var allSel = chips.every(function(c) { return c.classList.contains("selected"); });
    chips.forEach(function(c) { c.classList.toggle("selected", !allSel); });
  });
  if (copySelectedBtn) copySelectedBtn.addEventListener("click", function() {
    var sel = tagsContainer ? Array.from(tagsContainer.querySelectorAll(".yt-tag-chip.selected")).map(function(c) { return c.textContent; }) : [];
    if (!sel.length) { showToast("Select tags first"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(sel.join(", ")).catch(function() {});
    showToast("Selected tags copied ✓");
  });
  if (copyAllBtn) copyAllBtn.addEventListener("click", function() {
    var all = tagsContainer ? Array.from(tagsContainer.querySelectorAll(".yt-tag-chip")).map(function(c) { return c.textContent; }) : [];
    if (!all.length) { showToast("No tags to copy"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(all.join(", ")).catch(function() {});
    showToast("All tags copied ✓");
  });

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!historyData.length) return;
    if (!confirm("Delete all extracted history? Items will move to Recovery.")) return;
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytags_recovery_v3") || "[]") || []; } catch (e) {}
    var moved = historyData.map(function(rem) {
      return { id: rem.videoId, title: rem.title, text: rem.title, timestamp: new Date().toISOString() };
    });
    recoveryTrash = moved.concat(recoveryTrash);
    try { localStorage.setItem("israr_ytags_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
    historyData = [];
    try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
    renderHist();
    showToast("All moved to Recovery");
  });

  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone YouTube Tags Extractor PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन YouTube Tags Extractor PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन YouTube Tags Extractor PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone YouTube Tags Extractor PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون YouTube Tags Extractor PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "YouTube पर वीडियो बनाना आसान होता है लेकिन सही टैग्स, कीवर्ड्स और मेटाडेटा समझना हर क्रिएटर के लिए बहुत ज़रूरी होता है. जब आपको किसी वीडियो के टैग्स, टाइटल, डिस्क्रिप्शन या थंबनेल का आइडिया चाहिए होता है तो एक फ़ास्ट एक्सट्रैक्टर टूल काम को बहुत आसान बना देता है. इस समस्या का आसान हल देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Tags Extractor PRO</strong> बनाया गया है.",
    "YouTube पर वीडियो बनाना सरल होता है लेकिन सही टैग, कीवर्ड और मेटाडेटा समझना प्रत्येक क्रिएटर के लिए अत्यंत आवश्यक है। जब आपको किसी वीडियो के टैग, शीर्षक, विवरण या थंबनेल की जानकारी चाहिए होती है तो यह उपकरण कार्य को बहुत सुगम बना देता है। इस समस्या का सरल समाधान देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Tags Extractor PRO</strong> बनाया गया है।",
    "Publishing a video is only half the journey; understanding effective tags, titles, descriptions, and thumbnails supports stronger discovery and SEO workflow. Inspecting video metadata manually is tedious, which is why <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>YouTube Tags Extractor PRO</strong>.",
    "یوٹیوب پر ویڈیو بنانا آسان ہے مگر موزوں ٹیگز، ٹائٹل اور تفصیلات سمجھنا ضروری ہوتا ہے، اور اسی سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>YouTube Tags Extractor PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. YouTube Tags Extractor PRO क्या है और Video Tags कैसे निकालते हैं?",
    "1. YouTube Tags Extractor PRO क्या है और Video Tags कैसे निकाले जाते हैं?",
    "1. What Is YouTube Tags Extractor PRO and How Are Video Tags Extracted?",
    "1. YouTube Tags Extractor PRO کیا ہے اور Video Tags کیسے نکلتے ہیں؟"
  ],
  [
    "किसी भी YouTube वीडियो के टैग्स निकालने के लिए कोड या पेज सोर्स खोलना हर किसी के बस की बात नहीं होती. हमारा यह एडवांस्ड <strong>YouTube Tags Extractor PRO</strong> वीडियो लिंक से थंबनेल, टाइटल, डिस्क्रिप्शन और टैग्स निकाल कर साफ़-सुथरे तरीक़े से दिखाता है. टेक्स्ट शैडोज़ के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "किसी भी YouTube वीडियो के टैग निकालने के लिए कोड या पेज सोर्स खोलना हर किसी के लिए संभव नहीं होता। हमारा यह उन्नत <strong>YouTube Tags Extractor PRO</strong> वीडियो लिंक से थंबनेल, शीर्षक, विवरण और टैग निकालकर स्पष्ट रूप से दिखाता है। टेक्स्ट शैडो के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Digging through page source manually to find tags is slow and error-prone. Our <strong>YouTube Tags Extractor PRO</strong> presents the video thumbnail, title, description, and tags cleanly from a pasted URL — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need text shadows.",
    "پیج سورس سے ٹیگز نکالنا مشکل ہوتا ہے، جبکہ ہمارا <strong>YouTube Tags Extractor PRO</strong> لنک سے تھمب نیل، ٹائٹل، تفصیل اور ٹیگز دکھاتا ہے اور ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی موجود ہے۔"
  ],
  [
    "आपको बस वीडियो का URL पेस्ट करना होता है और <strong>Extract Tags</strong> बटन दबाना होता है — सर्कल के अंदर 1 से 99 तक काउंटिंग चलती है और फिर रिज़ल्ट स्क्रीन पर आ जाता है.",
    "आपको केवल वीडियो का URL पेस्ट करना होता है और <strong>Extract Tags</strong> बटन दबाना होता है — चक्र के भीतर 1 से 99 तक गणना चलती है और फिर परिणाम स्क्रीन पर आ जाता है।",
    "Simply paste a YouTube URL and tap <strong>Extract Tags</strong> — a 1 to 99 counter spins inside the indicator before displaying the extracted results.",
    "صرف ویڈیو کا لنک پیسٹ کریں اور <strong>Extract Tags</strong> دبائیں — سرکل کے اندر 1 سے 99 تک کاؤنٹنگ کے بعد نتائج سامنے آ جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप किसी भी टैग चिप पर टैप करके उसको सेलेक्ट और कॉपी कर सकते हैं, या Select All, Copy Selected और Copy All Tags बटनों का इस्तेमाल कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप किसी भी टैग चिप पर टैप करके उसे चुन और कॉपी कर सकते हैं, या Select All, Copy Selected और Copy All Tags बटन का उपयोग कर सकते हैं।",
    "Following workflow 1.1, tap any tag chip to select and copy it, or use Select All, Copy Selected, and Copy All Tags for batch copying.",
    "ورک فلو 1.1 کے مطابق کسی بھی ٹیگ پر کلک کر کے اسے کاپی کریں یا Select All، Copy Selected اور Copy All Tags بٹنز استعمال کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ नया लिंक चेक करने के लिए Clear बटन दबाकर इनपुट और रिज़ल्ट बॉक्स तुरंत रीसेट किए जा सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार नया लिंक जाँचने के लिए Clear बटन दबाकर इनपुट और परिणाम बॉक्स तुरंत रीसेट किए जा सकते हैं।",
    "Following workflow 1.2, tap Clear anytime to reset the input field and result view for another video.",
    "ورک فلو 1.2 کے مطابق نیا لنک چیک کرنے کے لیے Clear بٹن دبا کر باکس صاف کریں۔"
  ],
  [
    "<strong>1–99 स्पिनिंग लोडर काउंटर:</strong> Extract Tags दबाते ही सर्कल के अंदर 1 से 99 तक लाइव काउंटर चलता है.",
    "<strong>1–99 स्पिनिंग लोडर काउंटर:</strong> Extract Tags दबाते ही चक्र के भीतर 1 से 99 तक लाइव काउंटर चलता है।",
    "<strong>1–99 Spinning Loader Counter:</strong> A 1 to 99 counter spins inside the loader ring while extracting video details.",
    "<strong>1–99 اسپننگ کاؤنٹر:</strong> Extract Tags دبانے پر سرکل کے اندر 1 سے 99 تک کاؤنٹنگ چلتی ہے۔"
  ],
  [
    "<strong>टाइटल, डिस्क्रिप्शन और टैग्स बॉक्स:</strong> तीनों ज़रूरी हिस्से अलग-अलग बॉक्स और कॉपी बटनों के साथ मिलते हैं.",
    "<strong>शीर्षक, विवरण और टैग बॉक्स:</strong> तीनों आवश्यक भाग अलग-अलग बॉक्स और कॉपी बटन के साथ मिलते हैं।",
    "<strong>Title, Description &amp; Tags Box:</strong> Dedicated blocks and copy buttons for video title, description, and tags.",
    "<strong>عنوان، تفصیل اور ٹیگز باکس:</strong> ہر حصے کے لیے الگ باکس اور کاپی بٹنز موجود ہیں۔"
  ],
  [
    "<strong>Select All और बैच कॉपी:</strong> एक क्लिक में सारे टैग्स चुनें या सिर्फ़ सेलेक्टेड टैग्स क्लिपबोर्ड पर कॉपी करें.",
    "<strong>Select All और बैच कॉपी:</strong> एक क्लिक में सभी टैग चुनें या केवल चयनित टैग क्लिपबोर्ड पर कॉपी करें।",
    "<strong>Select All &amp; Batch Copy:</strong> Select all tags in one tap or copy only your chosen selection.",
    "<strong>Select All اور بیچ کاپی:</strong> تمام ٹیگز منتخب کریں یا صرف پسندیدہ ٹیگز کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> वैलिड YouTube वीडियो URL या youtu.be लिंक पेस्ट करके Extract Tags दबाएँ.",
    "<strong>जाँच सूची 1.1:</strong> मान्य YouTube वीडियो URL या youtu.be लिंक पेस्ट करके Extract Tags दबाएँ।",
    "<strong>Checklist 1.1:</strong> Paste a valid YouTube URL or youtu.be link and tap Extract Tags.",
    "<strong>چیک لسٹ 1.1:</strong> درست YouTube یا youtu.be لنک پیسٹ کر کے Extract Tags دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरी टैग्स और टाइटल को कॉपी बटनों से कॉपी करके अपनी SEO नोट्स में रखें.",
    "<strong>जाँच सूची 1.2:</strong> आवश्यक टैग और शीर्षक को कॉपी बटन से कॉपी करके अपने SEO नोट्स में रखें।",
    "<strong>Checklist 1.2:</strong> Copy the title, description, or tags using the copy buttons for your SEO notes.",
    "<strong>چیک لسٹ 1.2:</strong> کاپی بٹنز سے عنوان، تفصیل یا ٹیگز کاپی کر کے محفوظ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> सही कीवर्ड्स और क्लीन टाइटल स्ट्रक्चर से कंटेंट प्लानिंग और SEO रिसर्च दोनों बेहतर बनते हैं.",
    "<strong>मुख्य लाभ:</strong> सही कीवर्ड और स्पष्ट शीर्षक संरचना से सामग्री योजना और SEO शोध दोनों बेहतर बनते हैं।",
    "<strong>Core Advantage:</strong> Clear titles and relevant tags streamline content planning and SEO research.",
    "<strong>بنیادی فائدہ:</strong> درست کیورڈز اور صاف عنوان سے مواد کی منصوبہ بندی آسان ہوتی ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों की आउटलाइन करंट थीम के बॉर्डर कलर से ऑटोमैटिकली मैच होती है. Isi tarah Dark Mode button poore interface ko dark aur light mode ke beech switch karta hai.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों की आउटलाइन वर्तमान थीम के बॉर्डर रंग से स्वतः मेल खाती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where button outlines automatically match the active theme border color, while Dark Mode toggles between dark and light views.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला ho to टूल आपको सीधा होम स्क्रीन पर वापस le aata hai. इससे नेविगेशन स्मूद रहता है और आपका kaam beech mein nahi rukta.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन सहज रहता है और आपका कार्य बीच में नहीं रुकता।",
    "Following workflow 2.2, pressing the mobile or browser back button while the drawer or Recovery/Backup view is open returns you smoothly to the main workspace without interrupting your workflow.",
    "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:</strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता hai.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी और ओवरफ़्लो नियंत्रण के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:</strong> Compact typography and overflow guards keep the header subtitle neatly on one line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स + थीम-मैच्ड आउटलाइन्स:</strong> हर थीम के saath buttons aur cards ki outline current theme ke rang mein dikhti hai.",
    "<strong>30 VIP थीम + थीम-अनुरूप आउटलाइन:</strong> प्रत्येक थीम के साथ बटनों और कार्ड्स की आउटलाइन वर्तमान थीम के रंग में दिखाई देती है।",
    "<strong>30 VIP Themes + Theme-Matched Outlines:</strong> Button and card borders automatically follow the active theme color across all 30 palettes.",
    "<strong>30 VIP تھیمز اور تھیم کے مطابق آؤٹ لائنز:</strong> ہر تھیم کے ساتھ بٹنز اور کارڈز کی آؤٹ لائن موجودہ تھیم کے رنگ میں نظر آتی ہے۔"
  ],
  [
    "<strong>इंस्टेंट ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी लैग ke turant khulte hain.",
    "<strong>त्वरित ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी देरी के तुरंत खुलते हैं।",
    "<strong>Instant Drawer &amp; Action Bar:</strong> The three-line drawer menu and four header buttons respond instantaneously without lag.",
    "<strong>فوری ڈراور اور ایکشن بار:</strong> تھری لائن ڈراور مینو اور چار VIP بٹنز بغیر کسی تاخیر کے فوری کام کرتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:</strong> दिन ki roshni mein kaam karne ke liye Dark Mode Off karein taaki high-contrast Light Mode active ho jaaye.",
    "<strong>जाँच सूची 2.1:</strong> दिन के प्रकाश में कार्य करने के लिए Dark Mode Off करें ताकि उच्च-कंट्रास्ट Light Mode सक्रिय हो जाए।",
    "<strong>Checklist 2.1:</strong> Turn Dark Mode Off during daytime work to activate high-contrast Light Mode.",
    "<strong>چیک لسٹ 2.1:</strong> دن کی روشنی میں کام کرنے کے لیے Dark Mode Off کریں تاکہ واضح Light Mode فعال ہو جائے۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Extracted History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Extracted History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Extracted History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Extracted History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Tags Selection, Copy Buttons aur SEO Workflow का सही इस्तेमाल",
    "3. Tags Selection, Copy बटन और SEO Workflow का सही उपयोग",
    "3. Using Tag Selection, Copy Buttons, and SEO Workflow Effectively",
    "3. ٹیگز کے انتخاب، کاپی بٹنز اور SEO طریقے کا درست استعمال"
  ],
  [
    "एक्सट्रैक्ट होने ke baad har टैग ek क्लिकेबल चिप के रूप में दिखता है ताकि आप आसानी से टैग चुनें और कॉपी करें. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "निष्कर्षण के बाद प्रत्येक टैग एक क्लिक करने योग्य चिप के रूप में दिखाई देता है ताकि आप आसानी से टैग चुन और कॉपी कर सकें। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Extracted tags appear as interactive chips so you can select and copy individual or grouped tags — and when you need unit conversions or word counts, check out <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "ہر ٹیگ ایک کلک کرنے والے چپ کی صورت میں آتا ہے تاکہ آپ آسانی سے کاپی کر سکیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "वीडियो टाइटल aur डिस्क्रिप्शन के नीचे अलग-अलग कॉपी बटन दिए गए हैं ताकि आप पूरा टाइटल या डिस्क्रिप्शन एक टैप में कॉपी कर सकें.",
    "वीडियो शीर्षक और विवरण के नीचे अलग-अलग कॉपी बटन दिए गए हैं ताकि आप पूरा शीर्षक या विवरण एक टैप में कॉपी कर सकें।",
    "Separate copy buttons sit beneath the video title and description so you can copy either block in one tap.",
    "ویڈیو ٹائٹل اور تفصیل کے نیچے الگ کاپی بٹنز موجود ہیں تاکہ آپ ایک کلک میں کاپی کر سکیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ jab aap Select All दबाते हैं to सारे टैग्स सेलेक्ट हो जाते हैं और Copy Selected से सिर्फ़ चुने हुए टैग्स कॉपी होते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Select All दबाते हैं तो सभी टैग चयनित हो जाते हैं और Copy Selected से केवल चुने हुए टैग कॉपी होते हैं।",
    "Following workflow 3.1, tapping Select All highlights every tag, while Copy Selected copies only the tags you picked.",
    "ورک فلو 3.1 کے مطابق Select All دبانے سے تمام ٹیگز منتخب ہوتے ہیں اور Copy Selected سے صرف منتخب ٹیگز کاپی ہوتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ jo bhi वीडियो aap एक्सट्रैक्ट करते हैं, वह नीचे <strong>Extracted History</strong> बॉक्स में थंबनेल और टाइमस्टैम्प के साथ सेव हो जाता है.",
    "कार्यप्रवाह 3.2 के अनुसार जो भी वीडियो आप निकालते हैं, वह नीचे <strong>Extracted History</strong> बॉक्स में थंबनेल और समय के साथ सहेजा जाता है।",
    "Following workflow 3.2, every extracted video is saved in <strong>Extracted History</strong> below with its thumbnail and timestamp.",
    "ورک فلو 3.2 کے مطابق ہر نکالی گئی ویڈیو کا ریکارڈ نیچے <strong>Extracted History</strong> باکس میں محفوظ ہو جاتا ہے۔"
  ],
  [
    "<strong>क्लिकेबल टैग चिप्स:</strong> हर टैग चिप टैप करते ही सेलेक्ट और क्लिपबोर्ड पर कॉपी होता है.",
    "<strong>क्लिक करने योग्य टैग चिप:</strong> प्रत्येक टैग चिप टैप करते ही चयनित और क्लिपबोर्ड पर कॉपी होता है।",
    "<strong>Clickable Tag Chips:</strong> Tapping a tag chip toggles selection and copies the tag right away.",
    "<strong>کلک کرنے والے ٹیگز:</strong> ہر ٹیگ پر کلک کرتے ہی وہ منتخب اور کاپی ہو جاتا ہے۔"
  ],
  [
    "<strong>Copy Title, Description और All Tags:</strong> हर आउटपुट ब्लॉक के लिए डेडिकेटेड कॉपी बटन.",
    "<strong>Copy Title, Description और All Tags:</strong> प्रत्येक आउटपुट ब्लॉक के लिए समर्पित कॉपी बटन।",
    "<strong>Copy Title, Description &amp; All Tags:</strong> Dedicated copy buttons for title, description, selected tags, and all tags.",
    "<strong>مکمل کاپی آپشنز:</strong> ٹائٹل، تفصیل اور تمام ٹیگز کے لیے الگ کاپی بٹنز۔"
  ],
  [
    "<strong>इंस्टेंट Clear रीसेट:</strong> Clear बटन से नया URL डालना आसान और फ़ास्ट रहता है.",
    "<strong>त्वरित Clear रीसेट:</strong> Clear बटन से नया URL डालना सरल और तेज़ रहता है।",
    "<strong>Instant Clear Reset:</strong> Tap Clear to reset fields quickly for the next video URL.",
    "<strong>فوری Clear ری سیٹ:</strong> نئے لنک کے لیے Clear بٹن سے باکس صاف کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> वीडियो URL डाल कर Extract Tags दबाएँ और 1–99 काउंटर के बाद टैग्स देखें.",
    "<strong>जाँच सूची 3.1:</strong> वीडियो URL डालकर Extract Tags दबाएँ और 1–99 काउंटर के बाद टैग देखें।",
    "<strong>Checklist 3.1:</strong> Paste a video URL, tap Extract Tags, and review results after the 1–99 counter.",
    "<strong>چیک لسٹ 3.1:</strong> لنک ڈال کر Extract Tags دبائیں اور 1–99 کاؤنٹر کے بعد ٹیگز دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> अपने टॉपिक से मैच करने वाले टैग्स सेलेक्ट करके Copy Selected या Copy All Tags दबाएँ.",
    "<strong>जाँच सूची 3.2:</strong> अपने विषय से मेल खाने वाले टैग चुनकर Copy Selected या Copy All Tags दबाएँ।",
    "<strong>Checklist 3.2:</strong> Select relevant tags and tap Copy Selected or Copy All Tags.",
    "<strong>چیک لسٹ 3.2:</strong> متعلقہ ٹیگز چن کر Copy Selected یا Copy All Tags دبائیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> अपनी वीडियो के कंटेंट से जुड़े रेलेवेंट टैग्स ही चुनें ताकि मेटाडेटा क्लीन और एक्यूरेट रहे.",
    "<strong>सर्वोत्तम अभ्यास:</strong> अपने वीडियो की सामग्री से जुड़े प्रासंगिक टैग ही चुनें ताकि मेटाडेटा स्पष्ट और सटीक रहे।",
    "<strong>Best Practice:</strong> Pick tags that genuinely match your video topic so metadata stays accurate.",
    "<strong>بہترین طریقہ:</strong> اپنی ویڈیو کے موضوع سے متعلق ٹیگز ہی منتخب کریں۔"
  ],
  [
    "4. Extracted History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Extracted History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Extracted History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Extracted History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Extracted History</strong> बॉक्स mein aapke saved records (200 latest entries tak) थंबनेल प्रीव्यू और टाइटल के साथ show hote hain. हर कार्ड par <strong>Copy URL</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Extracted History</strong> बॉक्स में आपके सहेजे गए रिकॉर्ड (200 नवीनतम प्रविष्टियों तक) थंबनेल प्रीव्यू और शीर्षक के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy URL</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Extracted History</strong> storing up to 200 entries with thumbnail previews, titles, and <strong>Copy URL</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Extracted History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy URL</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur थंबनेल के साथ वीडियो URL aur इस वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी हिस्ट्री कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और थंबनेल के साथ वीडियो URL और इस वेबसाइट पेज का लिंक शेयर होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
    "Tapping <strong>Share</strong> on a history item opens your device's native share sheet to share the thumbnail along with the video URL and this website page link, while deleted items stay in <strong>Recovery Manager</strong> for <strong>30 days</strong>.",
    "کسی بھی ہسٹری آئٹم پر <strong>Share</strong> دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور تھمب نیل کے ساتھ ویڈیو URL اور اس ویب سائٹ پیج کا لنک شیئر ہوتا ہے، جبکہ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 ke मुताबिक़ All Delete दबाने par करंट थीम से मैच करता हुआ कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने par रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार All Delete दबाने पर वर्तमान थीम से मेल खाता हुआ पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete دبانے پر موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Extracted History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Extracted History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Extracted History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Extracted History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>नेटिव मोबाइल शेयर:</strong> Share बटन थंबनेल, वीडियो URL aur वेबसाइट पेज लिंक को साथ शेयर करता है.",
    "<strong>नेटिव मोबाइल शेयर:</strong> Share बटन थंबनेल, वीडियो URL और वेबसाइट पेज लिंक को साथ शेयर करता है।",
    "<strong>Native Mobile Share With Thumbnail &amp; Links:</strong> Share sends the thumbnail along with the video URL and website page link.",
    "<strong>نیٹیو موبائل شیئر:</strong> Share بٹن تھمب نیل، ویڈیو URL اور ویب سائٹ پیج لنک ایک ساتھ شیئر کرتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक hi row mein Back, Mark (गोल टिक <code>●</code> ke saath), All Delete (themed popup) aur Restore बटन milte hain.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के saath), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Extracted History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Extracted History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Extracted History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Extracted History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी extracted हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण एक्सट्रैक्टेड इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important extracted history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> Galti se delete huye records ko 30 dino ke andar Recovery Manager se single ya bulk Restore karein.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए रिकॉर्ड्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted records individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے ریکارڈز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> Kyunki history ब्राउज़र ke localStorage mein save hoti hai, isliye ब्राउज़र डेटा clear karne se pehle Backup बटन se apni JSON फ़ाइल zaroor save karein.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since history is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर aur ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स ke neeche <strong>Explore More Free Tools</strong> सेक्शन diya gaya hai jisme Israr Tool Zone ke doosre free web utilities ke interactive cards dikhte hain. Yahaan search bar, recent search suggestions popup, sorting buttons (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) aur pagination buttons diye gaye hain.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> showcasing interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज ke sabse neeche ek rounded-corner full-width responsive footer lagaya gaya hai jisme Facebook, Telegram, Instagram, YouTube aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> ke SVG सोशल आइकन aur पॉलिसी लिंक maujood hain. Poori layout mein <code>box-sizing: border-box</code>, <code>min-width: 0</code> aur <code>overflow-x: hidden</code> lagaya gaya hai taaki mobile ya desktop par page kabhi right side ki taraf na bhage.",
    "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom sits a rounded-corner full-width responsive footer featuring SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> along with policy links, protected by strict overflow containment so the page never drifts to the right.",
    "صفحے کے سب سے نیچے گول کناروں والا فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 ke मुताबिक़ Related Tools सर्च बॉक्स mein kisi bhi tool ka naam likhkar aap turant cards filter kar sakte hain aur Activity tab mein apni recent tool activity bhi dekh sakte hain.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards immediately, while the Activity tab displays your recent actions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 ke मुताबिक़ ड्रॉअर मेनू aur फ़ुटर dono mein ek jaise SVG सोशल बटन aur high-contrast text styling rakhi gayi hai jisse Light Mode aur Dark Mode dono mein copyright aur credit lines saaf padhi ja sakti hain.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching vector SVG social icons and high-contrast footer text keep copyright and credits crisp in both Light Mode and Dark Mode.",
    "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے۔"
  ],
  [
    "<strong>लाइव रिलेटेड टूल्स हब:</strong> सर्च, सॉर्ट टैब्स aur पेजिनेशन ke saath saare companion tools ek hi card grid mein milte hain.",
    "<strong>लाइव संबंधित टूल्स हब:</strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।",
    "<strong>Live Related Tools Hub:</strong> Browse all companion tools with instant search, sort tabs, and pagination.",
    "<strong>لائیو ریلیٹڈ ٹولز حب:</strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>कंसिस्टेंट SVG सोशल आइकन्स:</strong> हेडर मेनू ड्रॉअर aur फ़ुटर dono mein clean vector SVG सोशल बटन diye gaye hain.",
    "<strong>समान SVG सोशल आइकन:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में स्वच्छ वेक्टर SVG सोशल बटन दिए गए हैं।",
    "<strong>Consistent SVG Social Icons:</strong> Clean vector SVG social buttons appear in both the drawer menu and footer.",
    "<strong>یکساں SVG سوشل آئیکنز:</strong> ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"
  ],
  [
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे टेक्स्ट ke bawajood screen horizontal scroll ya right-side drift nahi karti.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे पाठ के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with wide controls or long text, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے متن کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू mein har button grid, preview card aur panel viewport width ke andar center aligned rehta hai.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, प्रीव्यू कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, preview box, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، پریویو کارڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स aur updates paane ke liye फ़ुटर सोशल आइकन्स ke zariye official channels se judein.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स aur touch-friendly button grids ki wajah se chhoti se chhoti smartphone screen par bhi poora tool seedha aur clean dikhta hai.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा और टच-अनुकूल बटन ग्रिड्स के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS guards and touch-friendly button grids keep the entire workspace aligned on any smartphone screen.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز اور ٹچ فرینڈلی بٹن گرڈز کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
  ],
  [
    "6. 5-लैंग्वेज इंस्टेंट आर्टिकल स्विचर aur फ़ाइनल कन्क्लूज़न",
    "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष",
    "6. 5-Language Instant Article Switcher and Final Conclusion",
    "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ"
  ],
  [
    "इस यूज़र गाइड ke bilkul oopar ek custom <strong>Language</strong> ड्रॉपडाउन diya gaya hai jisme 5 bhashaon ka option milta hai: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> aur <strong>Urdu</strong>. Jaise hi aap dropdown kholkar koi doosri bhasha chunte hain, bina page reload kiye poora guide turant usi bhasha mein badal jaata hai aur Urdu chunte hi text direction automatically RTL set ho jaati hai.",
    "इस उपयोगकर्ता गाइड के ठीक ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>। जैसे ही आप ड्रॉपडाउन खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा गाइड तुरंत उसी भाषा में परिवर्तित हो जाता है और उर्दू चुनते ही टेक्स्ट दिशा स्वतः RTL निर्धारित हो जाती है।",
    "Directly above this guide sits a custom <strong>Language</strong> dropdown with five options: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. Selecting any language translates the entire guide instantaneously without reloading, and Urdu automatically enables RTL alignment.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "यह टूल ब्लॉगर par direct standalone HTML mode mein poori tarah compatible hai aur ब्लॉगर ke default header, sidebar aur footer ko chhupakar ek clean full-screen web app ki tarah chalta hai, jisse har device par zero lag aur instant button response milta hai.",
    "यह टूल ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे प्रत्येक डिवाइस पर शून्य विलंब और त्वरित बटन प्रतिक्रिया मिलती है।",
    "Built for direct standalone HTML compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to run like a clean full-screen web app with zero lag and instant button response.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے جس سے ہر ڈیوائس پر فوری بٹن رسپانس ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 ke मुताबिक़ aap apni website ya blog ke visitors ko jis bhasha mein guide padhana chahein, woh dropdown se ek click mein chun sakte hain aur poora 2,500+ word guide bina kisi section ke kam huye turant usi bhasha mein update ho jaata hai.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड बिना किसी भाग को कम किए तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ بغیر کسی کمی کے اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apne tags extract karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपने टैग निकालें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone YouTube Tags Extractor PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
  ],
  [
    "<strong>इंस्टेंट 5-लैंग्वेज ट्रांसलेशन:</strong> Roman, Roman Hindi, Only Hindi, English aur Urdu ke beech ek tap mein turant switch karein.",
    "<strong>त्वरित 5-भाषा अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत बदलें।",
    "<strong>Instant 5-Language Translation:</strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:</strong> ब्लॉगर थीम ke unwanted elements ko hide karke pure app-like experience deta hai.",
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Standalone Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements for a pure app-like experience.",
    "<strong>اسٹینڈ الون فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन Tags Extractor सूट:</strong> 1–99 काउंटर, थंबनेल, टाइटल, डिस्क्रिप्शन, टैग्स चिप्स, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Tags Extractor सूट:</strong> 1–99 काउंटर, थंबनेल, शीर्षक, विवरण, टैग चिप, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Tags Extractor Suite:</strong> 1–99 counter, thumbnail, title, description, tag chips, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Tags Extractor سوٹ:</strong> 1–99 کاؤنٹر، تھمب نیل، ٹائٹل، تفصیل، ٹیگز، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा extracted टाइटल, डिस्क्रिप्शन aur टैग्स चेक karne ke baad copy karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव निकाले गए शीर्षक, विवरण और टैग जाँचने के बाद कॉपी करें।",
    "<strong>Checklist 6.1:</strong> Always review extracted titles, descriptions, and tags before copying.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ نکالی گئی تفصیلات اور ٹیگز چیک کرنے کے بعد کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी extracted हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण एक्सट्रैक्टेड इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important extracted history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन aur रेलेवेंट कीवर्ड्स ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ और प्रासंगिक कीवर्ड के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always work with clean, relevant keywords and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور متعلقہ کیورڈز کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("youtubeTagHistory_IsrarToolZone_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("youtubeTagHistory_IsrarToolZone_v3", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_ytags_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_ytags_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Extracted History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Extracted History!");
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
        var snip = String(item.title || item.text || "").substring(0, 65).replace(/\n/g, " ");
        html +=
          '<div class="recovery-item hist-item" data-recovery-id="' + esc(item.id) + '" style="cursor:pointer;">' +
            '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
              '<div class="rec-tick-wrap" aria-hidden="true"><span class="rec-dot-circle">●</span></div>' +
              '<div style="flex-grow:1;overflow:hidden;">' +
                '<div class="hist-text-line">' + esc(snip) + '</div>' +
                '<div class="hist-time-line">' + esc(dStr) + ' | Permanent delete in: <strong>' + remDays(item.timestamp) + ' days</strong></div>' +
              '</div>' +
            '</div>' +
            '<div class="hist-btn-row">' +
              '<button type="button" class="h-btn" data-rec-one-restore="' + esc(item.id) + '" style="color:#00ff66 !important; border-color:#00ff66;">Restore</button>' +
              '<button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.title || item.text || "") + '">Text Copy</button>' +
              '<button type="button" class="h-btn" data-rec-dl-code="' + encodeURIComponent(item.title || item.text || "") + '" data-rec-dl-id="' + esc(item.id) + '">Download</button>' +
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

      subPageContentBody.querySelectorAll("[data-rec-copy-code]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var val = decodeURIComponent(b.getAttribute("data-rec-copy-code") || "");
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(val).catch(function() {});
          }
          b.textContent = "OK";
          setTimeout(function() { b.textContent = "Text Copy"; }, 1500);
        };
      });

      subPageContentBody.querySelectorAll("[data-rec-dl-code]").forEach(function(b) {
        b.onclick = function(ev) {
          ev.stopPropagation();
          var val = decodeURIComponent(b.getAttribute("data-rec-dl-code") || "");
          var fid = b.getAttribute("data-rec-dl-id") || Date.now();
          var a = document.createElement("a");
          var u = URL.createObjectURL(new Blob([val], { type: "text/html" }));
          a.href = u;
          a.download = "yttags_recovered_" + fid + ".html";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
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
      var defName = "IsrarToolZone_YouTubeTags_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Extracted History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_YouTubeTags_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone YouTube Tags Extractor PRO",
          backupType: "Extracted History",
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
            var added = list.filter(function(x) { return x && typeof x === "object" && (x.title != null || x.text != null) && !seen.has(String(x.id)); });
            writeHistSafe(added.concat(cur));
            if (typeof window.renderHistoryList === "function") window.renderHistoryList();
            alert("Extracted History backup successfully imported and restored!");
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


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

/* 4. YOUTUBE SUITE PRO CORE LOGIC */
(function initYouTubeSuiteTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initYouTubeSuiteTool);
    return;
  }

  var promptEl = document.getElementById("prompt");
  var genBtn = document.getElementById("genBtn");
  var genTxt = document.getElementById("genTxt");
  var btnLoaderWrap = document.getElementById("btn-loader-wrap");
  var btnCounterNum = document.getElementById("btn-counter-num");
  var toolSel = document.getElementById("toolSel");
  var clearBtn = document.getElementById("clearBtn");
  var undoBtn = document.getElementById("undoBtn");
  var redoBtn = document.getElementById("redoBtn");
  var copyBtn = document.getElementById("copyBtn");
  var randomBtn = document.getElementById("randomBtn");
  var resBox = document.getElementById("resultBox");
  var resBody = document.getElementById("resBody");
  var copyAllBtn = document.getElementById("copyAllBtn");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var HISTORY_KEY = "yt_suite_hist_v3";
  var historyData = [];
  var recoveryTrash = [];
  var inputHist = [promptEl ? promptEl.value : ""];
  var hIdx = 0;
  var isGen = false;
  var counterTimer = null;
  var genSafetyTimer = null;
  var currentImages = [];
  var curSlide = 0;

  var topics = [
    "Future of Artificial Intelligence in 2026",
    "How to start a YouTube channel for absolute beginners",
    "Top 10 passive income ideas that actually work",
    "How to grow on Instagram organically fast",
    "The science of deep sleep and productivity",
    "Latest flagship gaming phone review and benchmark",
    "How to make money online with zero investment 2025",
    "YouTube par views kaise badhayein 100% working trick"
  ];

  try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytsuite_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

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

  function saveInputH() {
    if (!promptEl) return;
    if (promptEl.value !== inputHist[hIdx]) {
      inputHist = inputHist.slice(0, hIdx + 1);
      inputHist.push(promptEl.value);
      hIdx++;
    }
  }

  function updPH() {
    if (!toolSel || !genTxt || !promptEl) return;
    var modeLabels = {
      content: "Content (Title+Desc+Tags)",
      ideas: "Ideas (30 Viral)",
      keywords: "Keywords (SEO)",
      prompts: "Prompts (Thumbnail)",
      image: "Image (AI Thumbnail)"
    };
    var modeKey = toolSel.value || "content";
    genTxt.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generate ' + (modeLabels[modeKey] || "Content");
    var ph = {
      content: "Enter topic for Title, Tags, Description...",
      ideas: "Enter niche for 30 video ideas...",
      keywords: "Enter topic for SEO Keywords...",
      prompts: "Describe image for 10 AI prompts...",
      image: "Describe YouTube thumbnail you want..."
    };
    promptEl.placeholder = ph[modeKey] || "Enter topic here...";
  }

  function startCounterLoader() {
    if (genBtn) genBtn.disabled = true;
    if (genTxt) genTxt.classList.add("yts-hidden");
    if (btnLoaderWrap) {
      btnLoaderWrap.classList.remove("yts-hidden");
      btnLoaderWrap.style.display = "inline-flex";
    }
    if (counterTimer) { clearInterval(counterTimer); counterTimer = null; }
    var n = 1;
    if (btnCounterNum) btnCounterNum.textContent = "1";
    counterTimer = setInterval(function() {
      n += 12;
      if (n >= 99) {
        n = 99;
        clearInterval(counterTimer);
        counterTimer = null;
      }
      if (btnCounterNum) btnCounterNum.textContent = String(n);
    }, 25);
  }

  function stopCounterLoader() {
    if (counterTimer) { clearInterval(counterTimer); counterTimer = null; }
    if (genSafetyTimer) { clearTimeout(genSafetyTimer); genSafetyTimer = null; }
    if (btnCounterNum) btnCounterNum.textContent = "99";
    if (genBtn) genBtn.disabled = false;
    if (genTxt) genTxt.classList.remove("yts-hidden");
    if (btnLoaderWrap) {
      btnLoaderWrap.classList.add("yts-hidden");
      btnLoaderWrap.style.display = "none";
    }
    if (btnCounterNum) btnCounterNum.textContent = "1";
    isGen = false;
  }

  function getPrompt(type, topic) {
    var base = 'You are a professional YouTube SEO expert. Topic: "' + topic + '". ';
    if (type === "content") {
      return base + 'Create one high-CTR title, one detailed SEO description (with keywords + 5-8 hashtags), and 8-12 good tags. Return ONLY valid JSON: {"title":{"content":"..."},"description":{"content":"..."},"tags":{"content":"tag1, tag2, tag3"}}';
    }
    if (type === "ideas") {
      return base + 'Generate 30 unique viral YouTube video ideas. Return ONLY valid JSON: {"ideas":["Idea 1","Idea 2"]}';
    }
    if (type === "keywords") {
      return base + 'Generate 30 high-volume SEO keywords with volume and competition. Return ONLY valid JSON: {"keywords":[{"keyword":"...","volume":"High","competition":"Low"}]}';
    }
    return base + 'Generate 10 detailed cinematic AI image prompts for YouTube thumbnails. Return ONLY valid JSON: {"prompts":["Prompt 1","Prompt 2"]}';
  }

  function localGenerate(type, topic) {
    var t = String(topic || "YouTube").trim();
    var year = new Date().getFullYear();
    var clean = t.replace(/[^\w\s]/gi, "").trim() || "Viral Topic";
    if (type === "content") {
      var userTopicRaw = String(topic || "").replace(/#/g, "").replace(/\s*\b\d{4}\b\s*/g, " ").replace(/\s{2,}/g, " ").trim();
      var noNumTitle = userTopicRaw || clean.replace(/\s*#?\d+\b/g, "").replace(/#/g, "").replace(/\s{2,}/g, " ").trim() || "YouTube Video Guide";
      var words = noNumTitle.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function(w) { return w.length > 1; });
      var w1 = words[0] || "youtube";
      var w2 = words[1] || "tips";
      var w3 = words[2] || "guide";
      var w4 = words[3] || "tutorial";
      var topicHashtag = "#" + noNumTitle.replace(/[^a-zA-Z0-9\s]/g, " ").trim().split(/\s+/).filter(Boolean).map(function(w) {
        return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
      }).join("");
      if (topicHashtag.length <= 1) topicHashtag = "#YouTubeGuide";

      var tagPool = [
        noNumTitle.toLowerCase(),
        "how to " + noNumTitle.toLowerCase(),
        noNumTitle.toLowerCase() + " tutorial",
        noNumTitle.toLowerCase() + " guide",
        noNumTitle.toLowerCase() + " tips",
        noNumTitle.toLowerCase() + " for beginners",
        "best " + noNumTitle.toLowerCase(),
        noNumTitle.toLowerCase() + " step by step",
        "youtube", "video", "seo", "growth", "viral", "tips", "guide", "tutorial",
        "channel", "views", "watch time", "ctr", "creator", "content", "strategy",
        "audience", "retention", "trending", "ideas", "workflow", "ranking", "search",
        "beginners", "pro tips", "step by step", "how to", "best tips", "hacks",
        "blueprint", "checklist", "mistakes", "updates", "review", "explanation",
        "tricks", "methods", "framework", "roadmap", "secrets", "insights",
        "shorts", "long video", "monetization", "algorithm", "engagement", "reach",
        "subscribers", "analytics", "optimization", "quality", "editing", "planning",
        w1, w2, w3, w4,
        w1 + " tips", w2 + " guide", w3 + " tutorial", w4 + " strategy",
        w1 + " tricks", w2 + " ideas", w3 + " secrets", w4 + " hacks"
      ];
      var targetTagCount = 50 + (Date.now() % 11); // varies between 50 and 60 (e.g., 50, 55, 60)
      var tags28 = tagPool.slice(0, targetTagCount);

      var paraTemplates = [
        "Complete guide on " + noNumTitle + " for " + year + ". Learning how to apply " + noNumTitle + " step by step helps creators and learners build strong clarity, steady momentum, and practical results without wasting time on confusing methods or random guesswork.",
        "Why " + noNumTitle + " matters in " + year + ": Viewers and readers respond best to clear structure, honest explanations, and actionable steps. When you focus on " + noNumTitle + " with a consistent routine, every new video or post builds authority and improves audience trust over time.",
        "How to start with " + noNumTitle + ": Begin with a clear objective, prepare your topic outline in advance, keep your opening hook direct and engaging, and organize every section so anyone following along can understand each point easily from start to finish.",
        "Best practices and optimization for " + noNumTitle + ": Use natural keywords in your title and opening lines, avoid clickbait that disappoints viewers, keep pacing smooth, and review performance metrics regularly so your next release becomes even stronger.",
        "Common mistakes to avoid in " + noNumTitle + ": Skipping planning, copying unverified shortcuts, ignoring audience feedback, and stopping too early are major roadblocks. Staying consistent with " + noNumTitle + " and refining your workflow solves most early challenges."
      ];

      var descParts = [];
      for (var pIdx = 0; pIdx < paraTemplates.length; pIdx++) {
        descParts.push(paraTemplates[pIdx]);
      }
      descParts.push("This " + noNumTitle + " guide is built for creators who want clear structure, practical steps, and better audience retention in " + year + ".");
      descParts.push("Use this overview as a ready outline for your next video script, thumbnail concept, and SEO packaging around " + noNumTitle + ".");
      var desc22Tags = [
        topicHashtag, "#" + w1, "#" + w2, "#" + w3, "#" + w4,
        "#YouTube", "#YouTubeSEO", "#YouTubeGrowth", "#ViralVideo",
        "#VideoTips", "#CreatorGuide", "#WatchTime", "#MoreViews",
        "#ContentCreator", "#StepByStep", "#BeginnersGuide", "#ProTips",
        "#ChannelGrowth", "#TrendingNow", "#SmartTips", "#DigitalCreator",
        "#VideoMarketing", "#" + year
      ].slice(0, 22);
      var footerNote = "Tags: " + desc22Tags.join(", ");
      var fullDesc = descParts.join("\n\n") + "\n\n" + footerNote;

      var activeLang = (typeof window.getCurrentResultLang === "function") ? window.getCurrentResultLang() : "roman";
      var genTitleStr = noNumTitle + " Complete Guide " + year;
      var genAboutParas = paraTemplates.slice();
      genAboutParas.push("This " + noNumTitle + " guide is built for creators who want clear structure, practical steps, and better audience retention in " + year + ".");
      genAboutParas.push("Use this overview as a ready outline for your next video script, thumbnail concept, and SEO packaging around " + noNumTitle + ".");

      if (activeLang === "hindi") {
        genTitleStr = noNumTitle + " संपूर्ण गाइड " + year;
        genAboutParas = [
          noNumTitle + " पर यह " + year + " की पूरी गाइड शुरुआती और अनुभवी दोनों लोगों के लिए सरल भाषा में तैयार की गई है ताकि हर कदम आसानी से समझा जा सके।",
          noNumTitle + " में सही दिशा और नियमित अभ्यास से काम की गुणवत्ता तेज़ी से बेहतर होती है और दर्शकों का भरोसा बढ़ता है।",
          "शुरुआत करने के लिए स्पष्ट लक्ष्य बनाएं, मुख्य बिंदुओं की योजना तैयार रखें और शुरुआत से ही साफ और उपयोगी जानकारी दें।",
          "बेहतर परिणाम के लिए प्राकृतिक शब्दों का उपयोग करें, अनावश्यक भ्रम से बचें और नियमित रूप से अपने प्रदर्शन का विश्लेषण करें।",
          "अधूरी तैयारी, नकल करने की आदत और जल्दबाज़ी से बचें क्योंकि लगातार सीखना और सुधार करना ही असली सफलता दिलाता है।",
          "यह " + noNumTitle + " मार्गदर्शिका आपको साफ ढांचा, व्यावहारिक कदम और बेहतर दर्शक जुड़ाव प्रदान करती है।",
          "अगली वीडियो स्क्रिप्ट, थंबनेल विचार और प्रस्तुति के लिए इस विवरण को आधार के रूप में उपयोग करें।"
        ];
      } else if (activeLang === "urdu") {
        genTitleStr = noNumTitle + " مکمل گائیڈ " + year;
        genAboutParas = [
          noNumTitle + " پر یہ " + year + " کی مکمل گائیڈ ہر مرحلے کو آسان اور واضح انداز میں سمجھنے کے لیے تیار کی گئی ہے۔",
          noNumTitle + " میں درست حکمتِ عملی اور مستقل مزاجی سے کام کا معیار بہتر ہوتا ہے اور ناظرین کا اعتماد بڑھتا ہے۔",
          "شروع کرنے کے لیے واضح ہدف طے کریں، اہم نکات ترتیب دیں اور آغاز ہی سے سیدھی اور مفید بات کریں۔",
          "بہتر نتائج کے لیے فطری الفاظ استعمال کریں، غیر ضروری پیچیدگی سے بچیں اور باقاعدگی سے کارکردگی کا جائزہ لیں۔",
          "ادھوری تیاری، نقل کرنے اور جلدی ہار ماننے سے گریز کریں کیونکہ مسلسل بہتری ہی کامیابی کی بنیاد ہے۔",
          "یہ " + noNumTitle + " رہنمائی آپ کو واضح خاکہ، عملی اقدامات اور بہتر توجہ حاصل کرنے میں مدد دیتی ہے۔",
          "اپنے اگلے ویڈیو اسکرپٹ اور تھمب نیل کے خیال کے لیے اس خلاصے کو بنیاد بنائیں۔"
        ];
      } else if (activeLang === "english") {
        genTitleStr = noNumTitle + " Complete Guide " + year;
        genAboutParas = [
          "Complete guide on " + noNumTitle + " for " + year + " designed with clear structure, practical steps, and easy-to-follow explanations from start to finish.",
          "Why " + noNumTitle + " matters in " + year + ": consistent execution, honest clarity, and focused effort build trust and steady long-term momentum.",
          "How to get started with " + noNumTitle + ": set a clear goal, outline your key points ahead of time, and open with a direct, helpful hook.",
          "Best practices for " + noNumTitle + ": keep phrasing natural, maintain smooth pacing, and review audience feedback to refine every release.",
          "Common pitfalls to avoid in " + noNumTitle + ": skipping preparation, copying shortcuts blindly, and stopping early slow down steady progress.",
          "This " + noNumTitle + " overview gives creators practical steps and stronger viewer retention throughout " + year + ".",
          "Use these points as a clean foundation for your next video script, thumbnail concept, and publishing checklist."
        ];
      }

      var genFullDesc = genAboutParas.join("\n\n") + "\n\n" + footerNote;

      return {
        title: { content: genTitleStr },
        description: { content: genFullDesc },
        tags: { content: tags28.join(", ") }
      };
    }
    if (type === "ideas") {
      var ideas = [];
      for (var i = 1; i <= 30; i++) {
        ideas.push(clean + " – Viral Video Idea #" + i + " (" + year + ")");
      }
      return { ideas: ideas };
    }
    if (type === "keywords") {
      var base = clean.toLowerCase();
      return {
        keywords: [
          { keyword: base, volume: "High", competition: "Medium" },
          { keyword: base + " " + year, volume: "High", competition: "Low" },
          { keyword: "how to " + base, volume: "High", competition: "Medium" },
          { keyword: "best " + base, volume: "High", competition: "High" },
          { keyword: base + " tutorial", volume: "Medium", competition: "Low" },
          { keyword: base + " for beginners", volume: "High", competition: "Low" },
          { keyword: base + " tips", volume: "Medium", competition: "Low" },
          { keyword: "youtube " + base, volume: "High", competition: "Medium" }
        ]
      };
    }
    var prompts = [];
    for (var p = 1; p <= 10; p++) {
      prompts.push("Cinematic YouTube thumbnail #" + p + " for " + clean + ", bold text overlay, dramatic lighting, crisp high contrast, 16:9 composition");
    }
    return { prompts: prompts };
  }

  function parseJSON(rawText, type, topic) {
    try {
      var s = String(rawText || "").trim().replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/\s*```$/i, "").trim();
      var a = s.indexOf("{");
      var b = s.lastIndexOf("}");
      if (a !== -1 && b !== -1 && b > a) s = s.substring(a, b + 1);
      var parsed = JSON.parse(s);
      if (parsed && typeof parsed === "object") return parsed;
    } catch (e) {}
    return localGenerate(type, topic);
  }

  function callAI(q) {
    var url = "https://text.pollinations.ai/" + encodeURIComponent(q) + "?seed=" + Date.now();
    var fetchP = fetch(url)
      .then(function(r) { return r.ok ? r.text() : Promise.reject(); })
      .then(function(txt) {
        if (txt && txt.trim().length > 12 && !/rate.?limit|error|busy/i.test(txt)) return txt.trim();
        return null;
      })
      .catch(function() { return null; });
    var timeoutP = new Promise(function(resolve) { setTimeout(function() { resolve(null); }, 1200); });
    return Promise.race([fetchP, timeoutP]);
  }

  function genImages(p) {
    var seed = Date.now();
    var imgUrl = "https://image.pollinations.ai/prompt/" + encodeURIComponent(p) + "?width=512&height=512&seed=" + seed + "&nologo=true";
    return new Promise(function(resolve, reject) {
      var img = new Image();
      var timer = setTimeout(function() {
        img.src = "";
        reject(new Error("timeout"));
      }, 15000);
      img.onload = function() { clearTimeout(timer); resolve([imgUrl]); };
      img.onerror = function() { clearTimeout(timer); reject(new Error("img err")); };
      img.src = imgUrl;
    });
  }

  function showImages(imgs) {
    if (!resBox || !resBody) return;
    currentImages = imgs.slice();
    curSlide = 0;
    var slidesHtml = imgs.map(function(u, idx) {
      return '<div class="yts-slide' + (idx === 0 ? " active" : "") + '"><img src="' + escapeHtml(u) + '" alt="AI Thumbnail"></div>';
    }).join("");
    resBody.innerHTML =
      '<div class="yts-carousel">' + slidesHtml + "</div>" +
      '<div class="yts-c-ctrl">' +
        '<button type="button" id="ytsPrevBtn">◀ Prev</button>' +
        '<button type="button" id="ytsDlBtn">⬇ Download</button>' +
        '<button type="button" id="ytsNextBtn">Next ▶</button>' +
      "</div>";
    resBox.classList.remove("yts-hidden"); resBox.style.display = "block";

    var pBtn = document.getElementById("ytsPrevBtn");
    var nBtn = document.getElementById("ytsNextBtn");
    var dBtn = document.getElementById("ytsDlBtn");
    if (pBtn) pBtn.addEventListener("click", function() {
      var slides = resBody.querySelectorAll(".yts-slide");
      if (!slides.length) return;
      slides[curSlide].classList.remove("active");
      curSlide = (curSlide - 1 + slides.length) % slides.length;
      slides[curSlide].classList.add("active");
    });
    if (nBtn) nBtn.addEventListener("click", function() {
      var slides = resBody.querySelectorAll(".yts-slide");
      if (!slides.length) return;
      slides[curSlide].classList.remove("active");
      curSlide = (curSlide + 1) % slides.length;
      slides[curSlide].classList.add("active");
    });
    if (dBtn) dBtn.addEventListener("click", function() {
      var activeImg = resBody.querySelector(".yts-slide.active img");
      if (!activeImg || !activeImg.src) return;
      downloadImageDirect(activeImg.src, "israr_yt_thumbnail_" + Date.now() + ".jpg", dBtn);
    });
  }

  function copyPlainText(val, label) {
    var str = String(val || "");
    function fallbackCopy(s) {
      try {
        var ta = document.createElement("textarea");
        ta.value = s;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-9999px";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ta.setSelectionRange(0, s.length);
        document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).catch(function() { fallbackCopy(str); });
    } else {
      fallbackCopy(str);
    }
    showToast((label || "Copied") + " ✓");
  }

  function showResults(data, type) {
    if (!resBox || !resBody) return;
    var html = "";
    if (type === "content") {
      var titleVal = (data.title && data.title.content) ? String(data.title.content) : "N/A";
      var descVal = (data.description && data.description.content) ? String(data.description.content) : "N/A";
      var tagsRaw = (data.tags && data.tags.content) ? String(data.tags.content) : "";
      var tagItems = tagsRaw.split(",").map(function(s) {
        var cleaned = s.replace(/#\d+\b/g, "").replace(/#/g, "").trim();
        var words = cleaned.split(/\s+/).filter(Boolean);
        if (words.length > 2) cleaned = words.slice(0, 2).join(" ");
        return cleaned;
      }).filter(Boolean).slice(0, 60);

      var titleCardHtml =
        '<div class="yts-item">' +
          '<div style="font-weight:800;color:var(--accent, var(--orange-light));margin-bottom:5px;">SEO Title</div>' +
          '<div id="ytsTitleText" style="white-space:pre-wrap;font-size:12px;">' + escapeHtml(titleVal) + "</div>" +
          '<div class="yts-sec-btn-row">' +
            '<button type="button" class="yts-act-orange" id="ytsCopyTitleBtn"><i class="fas fa-copy"></i> Copy Title</button>' +
          "</div>" +
        "</div>";

      var descCardHtml =
        '<div class="yts-item">' +
          '<div style="font-weight:800;color:var(--accent, var(--orange-light));margin-bottom:5px;">Description</div>' +
          '<div id="ytsDescText" style="white-space:pre-wrap;font-size:12px;">' + escapeHtml(descVal) + "</div>" +
          '<div class="yts-sec-btn-row">' +
            '<button type="button" class="yts-act-orange" id="ytsCopyDescBtn"><i class="fas fa-copy"></i> Copy Description</button>' +
          "</div>" +
        "</div>";

      var chipsHtml = tagItems.map(function(tg, idx) {
        return '<button type="button" class="yts-tag-chip" data-tag-idx="' + idx + '" data-tag-val="' + encodeURIComponent(tg) + '">' + escapeHtml(tg) + "</button>";
      }).join("");

      var tagsCardHtml =
        '<div class="yts-item">' +
          '<div style="font-weight:800;color:var(--accent, var(--orange-light));margin-bottom:5px;">Found ' + tagItems.length + " tags — click tag to select</div>" +
          '<div class="yts-tags-chips" id="ytsTagsChipsWrap">' + (chipsHtml || '<span style="font-size:11.5px;color:var(--muted);">No tags available</span>') + "</div>" +
          '<div class="yts-tags-btn-row" style="grid-template-columns: repeat(3, minmax(0, 1fr));">' +
            '<button type="button" class="yts-act-orange" id="ytsSelectAllTagsBtn"><i class="fas fa-check-double"></i> Select All</button>' +
            '<button type="button" class="yts-act-orange" id="ytsCopySelectedTagsBtn"><i class="fas fa-copy"></i> Select Copy</button>' +
            '<button type="button" class="yts-act-orange" id="ytsCopyAllTagsBtn"><i class="fas fa-copy"></i> Copy All</button>' +
          "</div>" +
        "</div>";

      html = titleCardHtml + descCardHtml + tagsCardHtml;
      resBody.innerHTML = html;
      resBox.classList.remove("yts-hidden"); resBox.style.display = "block";

      var cTitle = document.getElementById("ytsCopyTitleBtn");
      var cDesc = document.getElementById("ytsCopyDescBtn");
      var selAllBtn = document.getElementById("ytsSelectAllTagsBtn");
      var copySelBtn = document.getElementById("ytsCopySelectedTagsBtn");
      var copyAllTagsBtn = document.getElementById("ytsCopyAllTagsBtn");

      if (cTitle) cTitle.addEventListener("click", function() {
        var liveTitle = document.getElementById("ytsTitleText");
        copyPlainText(liveTitle ? liveTitle.textContent.trim() : titleVal, "Title copied");
      });
      if (cDesc) cDesc.addEventListener("click", function() {
        var liveDesc = document.getElementById("ytsDescText");
        copyPlainText(liveDesc ? liveDesc.textContent.trim() : descVal, "Description copied");
      });

      resBody.querySelectorAll(".yts-tag-chip").forEach(function(chip) {
        chip.addEventListener("click", function() {
          chip.classList.toggle("selected");
          showToast(chip.classList.contains("selected") ? "Tag selected ✓" : "Tag unselected");
        });
      });

      if (selAllBtn) selAllBtn.addEventListener("click", function() {
        var chips = resBody.querySelectorAll(".yts-tag-chip");
        if (!chips.length) return;
        var allAlreadySelected = Array.from(chips).every(function(c) { return c.classList.contains("selected"); });
        chips.forEach(function(c) { c.classList.toggle("selected", !allAlreadySelected); });
        showToast(!allAlreadySelected ? "All tags selected ✓" : "Selection cleared");
      });

      if (copySelBtn) copySelBtn.addEventListener("click", function() {
        var chosen = Array.from(resBody.querySelectorAll(".yts-tag-chip.selected")).map(function(c) {
          return decodeURIComponent(c.getAttribute("data-tag-val") || "");
        }).filter(Boolean);
        if (!chosen.length) {
          showToast("Pehle tags select karein!");
          return;
        }
        copyPlainText(chosen.join(", "), "Selected tags copied");
      });

      if (copyAllTagsBtn) copyAllTagsBtn.addEventListener("click", function() {
        copyPlainText(tagItems.join(", "), "All tags copied");
      });
      return;
    }

    var list = data.ideas || (data.keywords ? data.keywords.map(function(k) { return k.keyword + " [Volume: " + k.volume + ", Competition: " + k.competition + "]"; }) : null) || data.prompts || [];
    if (!Array.isArray(list)) list = [String(list)];
    html = list.map(function(x, i) {
      return '<div class="yts-item" style="font-size:12px;"><strong>' + (i + 1) + ".</strong> " + escapeHtml(x) + "</div>";
    }).join("");
    resBody.innerHTML = html;
    resBox.classList.remove("yts-hidden"); resBox.style.display = "block";
  }

  function downloadImageDirect(imgUrl, filename, btnEl) {
    if (!imgUrl) return;
    var fname = filename || "yt_suite_thumbnail.jpg";
    var origHtml = btnEl ? btnEl.innerHTML : "";
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    }
    function restoreBtn() {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.innerHTML = origHtml;
      }
    }
    fetch(imgUrl, { mode: "cors" })
      .then(function(res) {
        if (!res.ok) throw new Error("fetch failed");
        return res.blob();
      })
      .then(function(blob) {
        var objUrl = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = objUrl;
        a.download = fname;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(objUrl); }, 2000);
        restoreBtn();
        showToast("Downloaded ✓");
      })
      .catch(function() {
        var a = document.createElement("a");
        a.href = imgUrl;
        a.download = fname;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        restoreBtn();
        showToast("Downloading ✓");
      });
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
      : "https://isrartoolzone.blogspot.com/p/israr-tool-zone-youtube-suite-pro-all.html";
    var titleLine = (item && item.pr) ? String(item.pr).trim() : "Israr Tool Zone YouTube Suite PRO";
    var imgUrl = (item && item.tl === "image" && Array.isArray(item.da) && item.da[0]) ? item.da[0] : "";

    var parts = [titleLine, "Website: " + pageUrl];
    if (imgUrl) parts.push("Thumbnail: " + imgUrl);
    var combinedText = parts.join("\n\n");

    function shareTextOnly() {
      if (navigator.share) {
        navigator.share({
          title: titleLine,
          text: combinedText,
          url: pageUrl
        }).catch(function(err) {
          if (err && err.name === "AbortError") return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(combinedText).catch(function() {});
            showToast("Link copied ✓");
          }
        });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(combinedText).catch(function() {});
        showToast("Link copied ✓");
      }
    }

    if (navigator.share && imgUrl) {
      fetch(imgUrl, { mode: "cors" })
        .then(function(r) { return r.ok ? r.blob() : Promise.reject(); })
        .then(function(blob) {
          var imgFile = new File([blob], "yt_suite_thumbnail.jpg", { type: blob.type || "image/jpeg" });
          if (navigator.canShare && navigator.canShare({ files: [imgFile] })) {
            return navigator.share({
              title: titleLine,
              text: combinedText,
              url: pageUrl,
              files: [imgFile]
            });
          }
          shareTextOnly();
        })
        .catch(function(err) {
          if (err && err.name === "AbortError") return;
          shareTextOnly();
        });
    } else {
      shareTextOnly();
    }
  }

  function formatTimestamp(ts) {
    return new Date(ts).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\$&");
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
      return String(it.pr || "").toLowerCase().includes(q) || String(it.tl || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = historyData.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var hasImg = (item.tl === "image" && Array.isArray(item.da) && item.da[0]);
      var thumbHtml = hasImg
        ? '<img src="' + escapeHtml(item.da[0]) + '" alt="Thumbnail" class="hist-thumb-img" loading="lazy">'
        : '';

      div.innerHTML =
        '<div class="hist-thumb-row hist-click-area">' +
          thumbHtml +
          '<div style="overflow:hidden;flex:1;min-width:0;">' +
            '<div class="hist-text-line">' + highlightHist(item.pr, q) + "</div>" +
            '<div class="hist-time-line">' + escapeHtml(String(item.tl || "").toUpperCase()) + " · " + escapeHtml(formatTimestamp(item.date)) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (promptEl) { promptEl.value = item.pr; saveInputH(); }
        if (toolSel && item.tl) { toolSel.value = item.tl; updPH(); }
        if (item.tl === "image" && Array.isArray(item.da)) showImages(item.da);
        else if (item.da) showResults(item.da, item.tl);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        var textOut = item.pr || "";
        if (item.tl === "content" && item.da) {
          textOut = (item.da.title && item.da.title.content ? item.da.title.content + "\n\n" : "") +
                    (item.da.description && item.da.description.content ? item.da.description.content + "\n\n" : "") +
                    (item.da.tags && item.da.tags.content ? item.da.tags.content : "");
        } else if (item.da && item.da.ideas) {
          textOut = item.da.ideas.join("\n");
        } else if (item.da && item.da.prompts) {
          textOut = item.da.prompts.join("\n");
        } else if (item.da && item.da.keywords) {
          textOut = item.da.keywords.map(function(k) { return k.keyword; }).join(", ");
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(textOut).catch(function() {});
        showToast("Copied ✓");
      });

      function buildHistoryFullText(histItem) {
        var rawUrl = "";
        try {
          rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
        } catch (err) {
          rawUrl = window.location.href || "";
        }
        var siteUrl = (/^https?:\/\//i.test(rawUrl))
          ? rawUrl
          : "https://isrartoolzone.blogspot.com/p/israr-tool-zone-youtube-suite-pro-all.html";

        var titleText = "";
        var descText = "";
        var tagsText = "";

        if (histItem && histItem.tl === "content" && histItem.da && typeof histItem.da === "object") {
          titleText = (histItem.da.title && histItem.da.title.content) ? String(histItem.da.title.content).trim() : String(histItem.pr || "").trim();
          descText = (histItem.da.description && histItem.da.description.content) ? String(histItem.da.description.content).trim() : "";
          tagsText = (histItem.da.tags && histItem.da.tags.content) ? String(histItem.da.tags.content).trim() : "";
        } else if (histItem && histItem.da && Array.isArray(histItem.da.ideas)) {
          titleText = String(histItem.pr || "YouTube Video Ideas").trim();
          descText = histItem.da.ideas.join("\n");
          tagsText = histItem.da.ideas.slice(0, 10).map(function(x) { return String(x).split("–")[0].trim(); }).filter(Boolean).join(", ");
        } else if (histItem && histItem.da && Array.isArray(histItem.da.keywords)) {
          titleText = String(histItem.pr || "SEO Keywords").trim();
          descText = histItem.da.keywords.map(function(k) { return (typeof k === "string") ? k : (k.keyword + " [Volume: " + k.volume + ", Competition: " + k.competition + "]"); }).join("\n");
          tagsText = histItem.da.keywords.map(function(k) { return (typeof k === "string") ? k : k.keyword; }).filter(Boolean).join(", ");
        } else if (histItem && histItem.da && Array.isArray(histItem.da.prompts)) {
          titleText = String(histItem.pr || "Thumbnail Prompts").trim();
          descText = histItem.da.prompts.join("\n");
          tagsText = String(histItem.pr || "thumbnail, ai prompt, youtube").trim();
        } else if (histItem && histItem.tl === "image" && Array.isArray(histItem.da)) {
          titleText = String(histItem.pr || "AI Thumbnail").trim();
          descText = "Thumbnail URL: " + (histItem.da[0] || "");
          tagsText = String(histItem.pr || "youtube thumbnail, ai").trim();
        } else {
          titleText = String((histItem && histItem.pr) || "Israr Tool Zone YouTube Suite PRO").trim();
          descText = (histItem && histItem.da) ? (typeof histItem.da === "string" ? histItem.da : JSON.stringify(histItem.da, null, 2)) : "";
          tagsText = titleText;
        }

        return [
          "Title:\n" + (titleText || "N/A"),
          "Description:\n" + (descText || "N/A"),
          "Tags:\n" + (tagsText || "N/A"),
          "Website Link:\n" + siteUrl
        ].join("\n\n");
      }

      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var fullTxt = buildHistoryFullText(item);
        var blob = new Blob([fullTxt], { type: "text/plain;charset=utf-8" });
        var u = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = u;
        a.download = "israr_yt_suite_" + item.id + ".txt";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        showToast("Text file downloaded ✓");
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var fullTxt = buildHistoryFullText(item);
        var rawUrl = "";
        try {
          rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
        } catch (err) {
          rawUrl = window.location.href || "";
        }
        var pageUrl = (/^https?:\/\//i.test(rawUrl))
          ? rawUrl
          : "https://isrartoolzone.blogspot.com/p/israr-tool-zone-youtube-suite-pro-all.html";
        var shareHeading = (item && item.pr) ? String(item.pr).trim() : "Israr Tool Zone YouTube Suite PRO";

        if (navigator.share) {
          navigator.share({
            title: shareHeading,
            text: fullTxt,
            url: pageUrl
          }).catch(function(err) {
            if (err && err.name === "AbortError") return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(fullTxt).catch(function() {});
              showToast("Full text copied ✓");
            }
          });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullTxt).catch(function() {});
          showToast("Full text copied ✓");
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        deleteFromHistory(item.id);
      });

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = historyData.length === 0;
  }
  window.renderHistoryList = renderHist;

  function saveHist(pr, tl, da) {
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    historyData.unshift({ id: Date.now(), pr: pr, tl: tl, da: da, date: new Date().toISOString() });
    if (historyData.length > 200) historyData.pop();
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    var freshTopicsOnVisit = [
    "How to Grow a YouTube Channel Fast for Beginners",
    "Best Smartphone Camera Settings for Cinematic Videos",
    "Top AI Tools That Save Hours for Content Creators",
    "How to Edit Short Videos Like a Pro on Mobile",
    "Complete YouTube SEO Checklist to Rank Higher in Search",
    "How to Improve Audience Retention in the First 30 Seconds",
    "Smart Productivity Habits for Daily Creators and Students",
    "How to Design High CTR Thumbnails That Get More Clicks",
    "Beginner Guide to Video Lighting and Clear Audio Setup",
    "How to Turn One Video Idea Into Shorts and Long Content"
  ];

  function pickFreshTopicOnLoad() {
    if (!promptEl) return;
    var lastIdx = -1;
    try { lastIdx = parseInt(sessionStorage.getItem("yts_last_visit_topic_idx") || "-1", 10); } catch (e) {}
    var nextIdx = Math.floor(Math.random() * freshTopicsOnVisit.length);
    if (freshTopicsOnVisit.length > 1 && nextIdx === lastIdx) {
      nextIdx = (lastIdx + 1) % freshTopicsOnVisit.length;
    }
    try { sessionStorage.setItem("yts_last_visit_topic_idx", String(nextIdx)); } catch (e) {}
    promptEl.value = freshTopicsOnVisit[nextIdx];
    inputHist = [promptEl.value];
    hIdx = 0;
  }

  pickFreshTopicOnLoad();
  renderHist();
  }

  function deleteFromHistory(id) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    var rem = historyData.find(function(x) { return Number(x.id) === Number(id); });
    if (rem) {
      try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytsuite_recovery_v3") || "[]") || []; } catch (e) {}
      recoveryTrash.unshift({ id: rem.id, pr: rem.pr, title: rem.pr, tl: rem.tl, da: rem.da, timestamp: new Date().toISOString() });
      try { localStorage.setItem("israr_ytsuite_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
    }
    historyData = historyData.filter(function(x) { return Number(x.id) !== Number(id); });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    renderHist();
    showToast("Moved to Recovery");
  }

  function handleGen() {
    if (!promptEl) return;
    var txt = String(promptEl.value || "").trim();
    if (!txt) {
      txt = topics[0] || "YouTube Video SEO Guide";
      promptEl.value = txt;
      saveInputH();
    }
    txt = txt.replace(/\s*#\d+\b/g, "").replace(/\s{2,}/g, " ").trim();

    if (isGen) {
      stopCounterLoader();
    }
    isGen = true;
    startCounterLoader();

    // Guaranteed max 1.2s timer so circle spins and result appears fast (< 2 seconds)
    genSafetyTimer = setTimeout(function() {
      stopCounterLoader();
    }, 1200);

    var mode = (toolSel && toolSel.value) ? toolSel.value : "content";

    setTimeout(function() {
      try {
        if (mode === "image") {
          var imgUrl = "https://image.pollinations.ai/prompt/" + encodeURIComponent(txt) + "?width=512&height=512&seed=" + Date.now() + "&nologo=true";
          showImages([imgUrl]);
          saveHist(txt, "image", [imgUrl]);
          addUserActivity("AI Thumbnail", txt, "");
          showToast("Generated ✓");
        } else {
          var data = localGenerate(mode, txt);
          if (mode === "content" && data && data.title && data.title.content) {
            data.title.content = String(data.title.content).replace(/\s*#\d+\b/g, "").replace(/#/g, "").trim();
          }
          showResults(data, mode);
          if (typeof window.refreshSocialLinksInDescription === "function") {
            window.refreshSocialLinksInDescription();
          }
          saveHist(txt, mode, data);
          addUserActivity("YouTube Suite (" + mode + ")", txt, "");
          showToast("Generated ✓");
        }
      } catch (err) {
        var fallbackData = localGenerate("content", txt);
        showResults(fallbackData, "content");
        showToast("Generated ✓");
      } finally {
        stopCounterLoader();
      }
    }, 900);
  }

  function syncPromptHistory() {
    if (!promptEl) return;
    var curVal = String(promptEl.value || "");
    if (curVal !== inputHist[hIdx]) {
      inputHist = inputHist.slice(0, hIdx + 1);
      inputHist.push(curVal);
      hIdx = inputHist.length - 1;
    }
  }

  function copyPromptTextarea() {
    if (!promptEl) return;
    var val = String(promptEl.value || "");
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(function() {});
      }
      promptEl.focus();
      promptEl.select();
      promptEl.setSelectionRange(0, val.length);
      document.execCommand("copy");
    } catch (e) {}
    showToast("Copied ✓");
  }

  if (promptEl) {
    promptEl.addEventListener("input", syncPromptHistory);
    promptEl.addEventListener("change", syncPromptHistory);
  }
  if (toolSel) toolSel.addEventListener("change", updPH);

  if (clearBtn && promptEl) {
    clearBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      syncPromptHistory();
      promptEl.value = "";
      syncPromptHistory();
      promptEl.dispatchEvent(new Event("input", { bubbles: true }));
      promptEl.focus();
      showToast("Cleared ✓");
    };
  }

  if (undoBtn && promptEl) {
    undoBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      syncPromptHistory();
      if (hIdx > 0) {
        hIdx--;
        promptEl.value = inputHist[hIdx] || "";
        promptEl.dispatchEvent(new Event("input", { bubbles: true }));
        showToast("Undo ✓");
      } else {
        showToast("Nothing to undo");
      }
    };
  }

  if (redoBtn && promptEl) {
    redoBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      syncPromptHistory();
      if (hIdx < inputHist.length - 1) {
        hIdx++;
        promptEl.value = inputHist[hIdx] || "";
        promptEl.dispatchEvent(new Event("input", { bubbles: true }));
        showToast("Redo ✓");
      } else {
        showToast("Nothing to redo");
      }
    };
  }

  if (copyBtn && promptEl) {
    copyBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      copyPromptTextarea();
    };
  }
  if (randomBtn && promptEl) randomBtn.addEventListener("click", function() {
    promptEl.value = topics[Math.floor(Math.random() * topics.length)];
    saveInputH();
  });
  if (copyAllBtn && resBody) copyAllBtn.addEventListener("click", function() {
    var tEl = document.getElementById("ytsTitleText");
    var dEl = document.getElementById("ytsDescText");
    var chips = resBody.querySelectorAll(".yts-tag-chip");
    if (tEl && dEl) {
      var tagsStr = Array.from(chips).map(function(c) { return c.textContent.trim(); }).filter(Boolean).join(", ");
      var allOut = "Title:\n" + tEl.textContent.trim() + "\n\nDescription:\n" + dEl.textContent.trim() + (tagsStr ? ("\n\nTags:\n" + tagsStr) : "");
      copyPlainText(allOut, "All copied");
    } else {
      copyPlainText(resBody.textContent.trim(), "All copied");
    }
  });
  if (genBtn) genBtn.addEventListener("click", handleGen);
  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!historyData.length) return;
    if (!confirm("Delete all suite history? Items will move to Recovery.")) return;
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytsuite_recovery_v3") || "[]") || []; } catch (e) {}
    var moved = historyData.map(function(rem) {
      return { id: rem.id, pr: rem.pr, title: rem.pr, tl: rem.tl, da: rem.da, timestamp: new Date().toISOString() };
    });
    recoveryTrash = moved.concat(recoveryTrash);
    try { localStorage.setItem("israr_ytsuite_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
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
    { id: "roman", name: "Roman", title: "Israr Tool Zone YouTube Suite PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन YouTube Suite PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन YouTube Suite PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone YouTube Suite PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون YouTube Suite PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "YouTube पर वीडियो बनाना आसान होता है लेकिन हर वीडियो के लिए टाइटल, डिस्क्रिप्शन, टैग्स, कीवर्ड्स और थंबनेल आइडिया बनाना हर बार काफ़ी वक़्त लेता है. अगर टाइटल और टैग्स सही न हों तो अच्छी वीडियो पर भी कम व्यूज़ आते हैं. क्रिएटर्स का वक़्त बचाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Suite PRO</strong> बनाया गया है.",
    "YouTube पर वीडियो बनाना सरल होता है लेकिन प्रत्येक वीडियो के लिए शीर्षक, विवरण, टैग, कीवर्ड और थंबनेल विचार तैयार करने में काफी समय लगता है। यदि शीर्षक और टैग उपयुक्त न हों तो अच्छे वीडियो पर भी कम व्यू आते हैं। क्रिएटर्स का समय बचाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Suite PRO</strong> बनाया गया है।",
    "Recording a video is only part of the process; crafting titles, descriptions, tags, keywords, and thumbnail concepts takes time on every upload. To streamline creator workflows in one place, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>YouTube Suite PRO</strong>.",
    "ویڈیو بنانا آسان ہے مگر ہر ویڈیو کے لیے ٹائٹل، تفصیل، ٹیگز، کیورڈز اور تھمب نیل آئیڈیا بنانا وقت طلب ہوتا ہے، اور اسی سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>YouTube Suite PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. YouTube Suite PRO क्या है और सभी Modes कैसे काम करते हैं?",
    "1. YouTube Suite PRO क्या है और सभी Modes कैसे कार्य करते हैं?",
    "1. What Is YouTube Suite PRO and How Do All Modes Work?",
    "1. YouTube Suite PRO کیا ہے اور تمام Modes کیسے کام کرتے ہیں؟"
  ],
  [
    "अलग-अलग काम के लिए अलग-अलग टूल्स पर जाने के बजाय <strong>YouTube Suite PRO</strong> में पाँच मुख्य मोड्स दिए गए हैं: Content (Title+Desc+Tags), Ideas (30 Viral), Keywords (SEO), Prompts (Thumbnail) और Image (AI Thumbnail). टेक्स्ट शैडोज़ के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "अलग-अलग कार्यों के लिए विभिन्न टूल्स पर जाने के स्थान पर <strong>YouTube Suite PRO</strong> में पाँच मुख्य मोड दिए गए हैं: Content (Title+Desc+Tags), Ideas (30 Viral), Keywords (SEO), Prompts (Thumbnail) और Image (AI Thumbnail)। टेक्स्ट शैडो के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Instead of jumping across separate utilities, <strong>YouTube Suite PRO</strong> combines five modes in one place: Content (Title+Desc+Tags), Ideas (30 Viral), Keywords (SEO), Prompts (Thumbnail), and Image (AI Thumbnail) — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need text shadows.",
    "مختلف کاموں کے لیے الگ ٹولز کے بجائے <strong>YouTube Suite PRO</strong> میں پانچ موڈز دیے گئے ہیں: Content، Ideas، Keywords، Prompts اور Image، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی موجود ہے۔"
  ],
  [
    "आपको बस टॉपिक टेक्स्टएरिया में लिखना होता है या <strong>Random</strong> बटन से टॉपिक चुनना होता है, मोड सेलेक्ट करना होता है और जनरेट बटन दबाना होता है — सर्कल के अंदर 1 से 99 तक काउंटिंग चलती है और रिज़ल्ट बॉक्स खुल जाता है.",
    "आपको केवल विषय टेक्स्टएरिया में लिखना होता है या <strong>Random</strong> बटन से विषय चुनना होता है, मोड चुनना होता है और जनरेट बटन दबाना होता है — चक्र के भीतर 1 से 99 तक गणना चलती है और परिणाम बॉक्स खुल जाता है।",
    "Enter a topic or tap <strong>Random</strong>, pick your mode, and tap Generate — a 1 to 99 counter spins inside the indicator before displaying your results.",
    "موضوع لکھیں یا <strong>Random</strong> بٹن سے منتخب کریں اور Generate دبائیں — سرکل کے اندر 1 سے 99 تک کاؤنٹنگ کے بعد نتائج سامنے آ جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ Clear, Undo, Redo और Copy बटनों से आप अपना टॉपिक टेक्स्ट आसानी से एडिट और कॉपी कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार Clear, Undo, Redo और Copy बटन से आप अपना विषय टेक्स्ट सरलता से संपादित और कॉपी कर सकते हैं।",
    "Following workflow 1.1, Clear, Undo, Redo, and Copy let you edit and copy your topic prompt cleanly.",
    "ورک فلو 1.1 کے مطابق Clear، Undo، Redo اور Copy بٹنز سے اپنا متن آسانی سے ایڈٹ اور کاپی کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ AI Thumbnail मोड चुनते ही कैरोसेल स्लाइडर और Download बटन के साथ जनरेटेड थंबनेल प्रीव्यू मिलता है.",
    "कार्यप्रवाह 1.2 के अनुसार AI Thumbnail मोड चुनते ही कैरोसेल स्लाइडर और Download बटन के साथ तैयार थंबनेल प्रीव्यू मिलता है।",
    "Following workflow 1.2, AI Thumbnail mode renders preview slides with Prev, Next, and Download controls.",
    "ورک فلو 1.2 کے مطابق AI Thumbnail موڈ میں سلائیڈز اور Download بٹن کے ساتھ پریویو ملتا ہے۔"
  ],
  [
    "<strong>5 वर्सेटाइल मोड्स:</strong> Content, Ideas, Keywords, Prompts और Image एक ही वर्कस्पेस में.",
    "<strong>5 बहुउपयोगी मोड:</strong> Content, Ideas, Keywords, Prompts और Image एक ही कार्यक्षेत्र में।",
    "<strong>5 Versatile Modes:</strong> Content, Ideas, Keywords, Prompts, and Image together in one workspace.",
    "<strong>5 مفید موڈز:</strong> Content، Ideas، Keywords، Prompts اور Image سب ایک جگہ۔"
  ],
  [
    "<strong>1–99 स्पिनिंग काउंटर लोडर:</strong> Generate दबाते ही सर्कल के अंदर 1 से 99 तक लाइव काउंटर चलता है.",
    "<strong>1–99 स्पिनिंग काउंटर लोडर:</strong> Generate दबाते ही चक्र के भीतर 1 से 99 तक लाइव काउंटर चलता है।",
    "<strong>1–99 Spinning Counter Loader:</strong> A 1 to 99 counter spins inside the loader ring while generating.",
    "<strong>1–99 اسپننگ کاؤنٹر:</strong> Generate دبانے پر سرکل کے اندر 1 سے 99 تک کاؤنٹنگ چلتی ہے۔"
  ],
  [
    "<strong>Random टॉपिक हेल्पर:</strong> नए आइडियाज़ के लिए Random बटन एक क्लिक में सैंपल टॉपिक भर देता है.",
    "<strong>Random विषय सहायक:</strong> नए विचारों के लिए Random बटन एक क्लिक में विषय भर देता है।",
    "<strong>Random Topic Helper:</strong> Tap Random to populate sample creator topics in one click.",
    "<strong>Random ٹاپک ہیلپر:</strong> ایک کلک میں نیا موضوع حاصل کرنے کے لیے Random دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना टॉपिक लिख कर मोड चुनें और Generate बटन दबाएँ.",
    "<strong>जाँच सूची 1.1:</strong> अपना विषय लिखकर मोड चुनें और Generate बटन दबाएँ।",
    "<strong>Checklist 1.1:</strong> Enter your topic, select a mode, and tap Generate.",
    "<strong>چیک لسٹ 1.1:</strong> موضوع لکھیں، موڈ منتخب کریں اور Generate دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> रिज़ल्ट बॉक्स से Copy All दबाकर पूरा आउटपुट क्लिपबोर्ड पर कॉपी करें.",
    "<strong>जाँच सूची 1.2:</strong> परिणाम बॉक्स से Copy All दबाकर पूरा आउटपुट क्लिपबोर्ड पर कॉपी करें।",
    "<strong>Checklist 1.2:</strong> Tap Copy All in the result header to copy the generated output.",
    "<strong>چیک لسٹ 1.2:</strong> رزلٹ باکس سے Copy All دبا کر مکمل مواد کاپی کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> एक ही टूल से टाइटल्स, डिस्क्रिप्शन्स, टैग्स और थंबनेल आइडियाज़ मिलने से अपलोडिंग का टाइम काफ़ी बच जाता है.",
    "<strong>मुख्य लाभ:</strong> एक ही उपकरण से शीर्षक, विवरण, टैग और थंबनेल विचार मिलने से समय की बड़ी बचत होती है।",
    "<strong>Core Advantage:</strong> Generating titles, descriptions, tags, and thumbnail ideas in one place saves prep time on every upload.",
    "<strong>بنیادی فائدہ:</strong> ٹائٹل، تفصیل، ٹیگز اور تھمب نیل آئیڈیاز ایک ہی جگہ ملنے سے وقت بچتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone YouTube Suite PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone YouTube Suite PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone YouTube Suite PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone YouTube Suite PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Suite History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Suite History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Suite History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Suite History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Content, Ideas, Keywords aur Prompts का स्मार्ट इस्तेमाल",
    "3. Content, Ideas, Keywords और Prompts का स्मार्ट उपयोग",
    "3. Smart Use of Content, Ideas, Keywords, and Prompts Modes",
    "3. Content، Ideas، Keywords اور Prompts کا مؤثر استعمال"
  ],
  [
    "जब आप Content मोड चुनते हैं तो टाइटल, डिस्क्रिप्शन और टैग्स एक साथ मिलते हैं, जबकि Ideas मोड 30 वीडियो आइडियाज़ और Keywords मोड SEO कीवर्ड्स देता है. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "जब आप Content मोड चुनते हैं तो शीर्षक, विवरण और टैग एक साथ मिलते हैं, जबकि Ideas मोड 30 वीडियो विचार और Keywords मोड SEO कीवर्ड देता है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Content mode outputs a title, description, and tags together, Ideas generates 30 video concepts, and Keywords surfaces SEO terms — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> are handy for quick conversions and text counts.",
    "Content موڈ ٹائٹل، تفصیل اور ٹیگز دیتا ہے، Ideas سے 30 آئیڈیاز اور Keywords سے SEO کیورڈز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی موجود ہیں۔"
  ],
  [
    "Prompts मोड थंबनेल डिज़ाइन के लिए डिस्क्रिप्टिव AI प्रॉम्प्ट्स तैयार करता है ताकि आप अपनी पसंद का विज़ुअल कॉन्सेप्ट बना सकें.",
    "Prompts मोड थंबनेल डिज़ाइन के लिए विस्तृत AI प्रॉम्प्ट तैयार करता है ताकि आप अपनी पसंद का दृश्य विचार बना सकें।",
    "Prompts mode drafts descriptive thumbnail prompts so you can shape visual concepts quickly.",
    "Prompts موڈ تھمب نیل کے لیے تفصیلی AI پرامپٹس تیار کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ किसी भी पुराने हिस्ट्री कार्ड पर क्लिक करके आप उसका प्रॉम्प्ट और रिज़ल्ट दोबारा ओपन कर सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार किसी भी पुराने हिस्ट्री कार्ड पर क्लिक करके आप उसका प्रॉम्प्ट और परिणाम पुनः खोल सकते हैं।",
    "Following workflow 3.1, clicking any saved history card reloads its topic, mode, and results right back into view.",
    "ورک فلو 3.1 کے مطابق کسی بھی ہسٹری کارڈ پر کلک کر کے پرانا رزلٹ دوبارہ دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ हिस्ट्री सर्च बॉक्स में टाइप करते ही मैचिंग आइटम्स हाइलाइट के साथ फ़िल्टर हो जाते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार हिस्ट्री सर्च बॉक्स में टाइप करते ही मेल खाते आइटम हाइलाइट के साथ फ़िल्टर हो जाते हैं।",
    "Following workflow 3.2, typing in the history search input filters matching entries with search highlighting.",
    "ورک فلو 3.2 کے مطابق ہسٹری سرچ میں لکھتے ہی متعلقہ ریکارڈز نمایاں ہو جاتے ہیں۔"
  ],
  [
    "<strong>ऑल-इन-वन क्रिएटर मोड्स:</strong> Content, Ideas, Keywords, Prompts और Image एक ही टूल में.",
    "<strong>ऑल-इन-वन क्रिएटर मोड:</strong> Content, Ideas, Keywords, Prompts और Image एक ही उपकरण में।",
    "<strong>All-in-One Creator Modes:</strong> Content, Ideas, Keywords, Prompts, and Image inside one tool.",
    "<strong>آل ان ون موڈز:</strong> تمام کریئیٹر ٹولز ایک ہی جگہ دستیاب ہیں۔"
  ],
  [
    "<strong>इंस्टेंट हिस्ट्री रीलोड:</strong> किसी भी हिस्ट्री कार्ड पर टैप करके उसका आउटपुट तुरंत देखें.",
    "<strong>त्वरित हिस्ट्री रीलोड:</strong> किसी भी हिस्ट्री कार्ड पर टैप करके उसका आउटपुट तुरंत देखें।",
    "<strong>Instant History Reload:</strong> Tap any history item to restore its prompt and output immediately.",
    "<strong>فوری ہسٹری لوڈ:</strong> کسی بھی ہسٹری کارڈ پر کلک کر کے رزلٹ دیکھیں۔"
  ],
  [
    "<strong>लाइव हिस्ट्री सर्च:</strong> सर्च बार से पुराने रिकॉर्ड्स जल्दी ढूँढें.",
    "<strong>लाइव हिस्ट्री सर्च:</strong> सर्च बार से पुराने रिकॉर्ड शीघ्र खोजें।",
    "<strong>Live History Search:</strong> Filter saved records quickly using the history search bar.",
    "<strong>لائیو ہسٹری سرچ:</strong> سرچ بار سے پرانا ریکارڈ فوراً تلاش کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> अपनी ज़रूरत के हिसाब से ड्रॉपडाउन से सही मोड चुनें.",
    "<strong>जाँच सूची 3.1:</strong> अपनी आवश्यकता के अनुसार ड्रॉपडाउन से सही मोड चुनें।",
    "<strong>Checklist 3.1:</strong> Choose the mode that matches what you need to generate next.",
    "<strong>چیک لسٹ 3.1:</strong> اپنی ضرورت کے مطابق ڈراپ ڈاؤن سے موڈ منتخب کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी आइटम्स कॉपी करके अपनी वीडियो स्क्रिप्ट या अपलोड चेकलिस्ट में लगाएँ.",
    "<strong>जाँच सूची 3.2:</strong> आवश्यक आइटम कॉपी करके अपनी वीडियो स्क्रिप्ट या अपलोड चेकलिस्ट में लगाएँ।",
    "<strong>Checklist 3.2:</strong> Copy the generated results into your script or upload checklist.",
    "<strong>چیک لسٹ 3.2:</strong> تیار شدہ مواد کاپی کر کے اپنے اسکرپٹ یا اپ لوڈ میں استعمال کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हर वीडियो के टॉपिक और ऑडियंस के मुताबिक़ नैचुरल टाइटल्स और टैग्स चुनें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रत्येक वीडियो के विषय और दर्शकों के अनुसार स्वाभाविक शीर्षक और टैग चुनें।",
    "<strong>Best Practice:</strong> Tailor titles and tags to your actual video topic and audience.",
    "<strong>بہترین طریقہ:</strong> اپنے ویڈیو کے موضوع اور ناظرین کے مطابق ٹائٹل اور ٹیگز منتخب کریں۔"
  ],
  [
    "4. Suite History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Suite History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Suite History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Suite History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Suite History</strong> बॉक्स mein aapke saved records (200 latest entries tak) थंबनेल प्रीव्यू और टाइटल के साथ show hote hain. हर कार्ड par <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Suite History</strong> बॉक्स में आपके सहेजे गए रिकॉर्ड (200 नवीनतम प्रविष्टियों तक) थंबनेल प्रीव्यू और शीर्षक के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Suite History</strong> storing up to 200 entries with previews, titles, and <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Suite History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी हिस्ट्री कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पेज का लिंक शेयर होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
    "Tapping <strong>Share</strong> on a history item opens your device's native share sheet so sharing and pasting sends this website page link directly, while deleted items stay in <strong>Recovery Manager</strong> for <strong>30 days</strong>.",
    "کسی بھی ہسٹری آئٹم پر <strong>Share</strong> دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور اس ویب سائٹ پیج کا لنک شیئر ہوتا ہے، جبکہ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 ke मुताबिक़ All Delete दबाने par करंट थीम से मैच करता हुआ कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने par रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार All Delete दबाने पर वर्तमान थीम से मेल खाता हुआ पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete دبانے پر موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Suite History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Suite History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Suite History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Suite History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>नेटिव मोबाइल पेज शेयर:</strong> Share बटन मोबाइल शेयर शीट खोलता है aur पेस्ट करने par पेज का लिंक शेयर होता है.",
    "<strong>नेटिव मोबाइल पेज शेयर:</strong> Share बटन मोबाइल शेयर शीट खोलता है और पेस्ट करने पर पेज का लिंक शेयर होता है।",
    "<strong>Native Mobile Page Share:</strong> Tapping Share invokes the native share sheet with this page URL so pasting shares the page link.",
    "<strong>نیٹیو موبائل پیج شیئر:</strong> Share بٹن موبائل شیئر مینو کھولتا ہے اور پیسٹ کرنے پر پیج کا لنک شیئر ہوتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक hi row mein Back, Mark (गोल टिक <code>●</code> ke saath), All Delete (themed popup) aur Restore बटन milte hain.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के saath), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Suite History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Suite History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Suite History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Suite History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी suite हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण सुइट इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important suite history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone YouTube Suite PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apne ideas aur content banayein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone YouTube Suite PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपने विचार और सामग्री तैयार करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone YouTube Suite PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone YouTube Suite PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन YouTube Suite:</strong> 1–99 काउंटर, Content, Ideas, Keywords, Prompts, Image, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन YouTube Suite:</strong> 1–99 काउंटर, Content, Ideas, Keywords, Prompts, Image, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One YouTube Suite:</strong> 1–99 counter, Content, Ideas, Keywords, Prompts, Image, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون YouTube Suite:</strong> 1–99 کاؤنٹر، Content، Ideas، Keywords، Prompts، Image، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा generated टाइटल्स, डिस्क्रिप्शन्स aur टैग्स चेक karne ke baad copy karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव तैयार शीर्षक, विवरण और टैग जाँचने के बाद कॉपी करें।",
    "<strong>Checklist 6.1:</strong> Always review generated titles, descriptions, and tags before copying.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ تیار شدہ تفصیلات اور ٹیگز چیک کرنے کے بعد کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी suite हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण सुइट इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important suite history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन aur ओरिजिनल कंटेंट ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ और मौलिक सामग्री के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always publish clean, original content and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور معیاری مواد کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("yt_suite_hist_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("yt_suite_hist_v3", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_ytsuite_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_ytsuite_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Suite History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Suite History!");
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
        var snip = String(item.pr || item.title || item.text || "").substring(0, 65).replace(/\n/g, " ");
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
              '<button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.pr || item.title || item.text || "") + '">Text Copy</button>' +
              '<button type="button" class="h-btn" data-rec-dl-code="' + encodeURIComponent(item.pr || item.title || item.text || "") + '" data-rec-dl-id="' + esc(item.id) + '">Download</button>' +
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
          a.download = "ytsuite_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_YouTubeSuite_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Suite History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_YouTubeSuite_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone YouTube Suite PRO",
          backupType: "Suite History",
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
            var added = list.filter(function(x) { return x && typeof x === "object" && (x.pr != null || x.title != null || x.text != null) && !seen.has(String(x.id)); });
            writeHistSafe(added.concat(cur));
            if (typeof window.renderHistoryList === "function") window.renderHistoryList();
            alert("Suite History backup successfully imported and restored!");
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


(function() {
  var CAT_MAP = {"Tech & Gadgets": ["Tech & Gadgets: Smartphone – Complete Beginner Guide", "Tech & Gadgets: Tech Review – Step-by-Step Tutorial", "Tech & Gadgets: Gadget Unboxing – Top Mistakes to Avoid", "Tech & Gadgets: Laptop Setup – Pro Tips & Shortcuts", "Tech & Gadgets: Smart Home – Real Results & Case Study", "Tech & Gadgets: Smartphone – Checklist for Fast Execution", "Tech & Gadgets: Tech Review – What Nobody Tells You", "Tech & Gadgets: Gadget Unboxing – Quick Action Plan", "Tech & Gadgets: Laptop Setup – Smart Workflow Setup", "Tech & Gadgets: Smart Home – Proven Framework", "How to Master Smartphone in Tech & Gadgets (Part 1)", "How to Master Tech Review in Tech & Gadgets (Part 2)", "How to Master Gadget Unboxing in Tech & Gadgets (Part 3)", "How to Master Laptop Setup in Tech & Gadgets (Part 4)", "How to Master Smart Home in Tech & Gadgets (Part 5)", "How to Master Smartphone in Tech & Gadgets (Part 6)", "How to Master Tech Review in Tech & Gadgets (Part 7)", "How to Master Gadget Unboxing in Tech & Gadgets (Part 8)", "How to Master Laptop Setup in Tech & Gadgets (Part 9)", "How to Master Smart Home in Tech & Gadgets (Part 10)", "Tech & Gadgets Secret: Complete Beginner Guide for Smartphone [21]", "Tech & Gadgets Secret: Step-by-Step Tutorial for Tech Review [22]", "Tech & Gadgets Secret: Top Mistakes to Avoid for Gadget Unboxing [23]", "Tech & Gadgets Secret: Pro Tips & Shortcuts for Laptop Setup [24]", "Tech & Gadgets Secret: Real Results & Case Study for Smart Home [25]", "Tech & Gadgets Secret: Checklist for Fast Execution for Smartphone [26]", "Tech & Gadgets Secret: What Nobody Tells You for Tech Review [27]", "Tech & Gadgets Secret: Quick Action Plan for Gadget Unboxing [28]", "Tech & Gadgets Secret: Smart Workflow Setup for Laptop Setup [29]", "Tech & Gadgets Secret: Proven Framework for Smart Home [30]", "Best Smartphone Strategies for Tech & Gadgets Creators – Idea", "Best Tech Review Strategies for Tech & Gadgets Creators – Idea", "Best Gadget Unboxing Strategies for Tech & Gadgets Creators – Idea", "Best Laptop Setup Strategies for Tech & Gadgets Creators – Idea", "Best Smart Home Strategies for Tech & Gadgets Creators – Idea", "Best Smartphone Strategies for Tech & Gadgets Creators – Idea", "Best Tech Review Strategies for Tech & Gadgets Creators – Idea", "Best Gadget Unboxing Strategies for Tech & Gadgets Creators – Idea", "Best Laptop Setup Strategies for Tech & Gadgets Creators – Idea", "Best Smart Home Strategies for Tech & Gadgets Creators – Idea", "Tech & Gadgets Blueprint: Smartphone & Complete Beginner Guide (Edition 41)", "Tech & Gadgets Blueprint: Tech Review & Step-by-Step Tutorial (Edition 42)", "Tech & Gadgets Blueprint: Gadget Unboxing & Top Mistakes to Avoid (Edition 43)", "Tech & Gadgets Blueprint: Laptop Setup & Pro Tips & Shortcuts (Edition 44)", "Tech & Gadgets Blueprint: Smart Home & Real Results & Case Study (Edition 45)", "Tech & Gadgets Blueprint: Smartphone & Checklist for Fast Execution (Edition 46)", "Tech & Gadgets Blueprint: Tech Review & What Nobody Tells You (Edition 47)", "Tech & Gadgets Blueprint: Gadget Unboxing & Quick Action Plan (Edition 48)", "Tech & Gadgets Blueprint: Laptop Setup & Smart Workflow Setup (Edition 49)", "Tech & Gadgets Blueprint: Smart Home & Proven Framework (Edition 50)"], "AI & Future Tech": ["AI & Future Tech: Artificial Intelligence – Complete Beginner Guide", "AI & Future Tech: Ai Tools – Step-by-Step Tutorial", "AI & Future Tech: Automation – Top Mistakes to Avoid", "AI & Future Tech: Prompt Engineering – Pro Tips & Shortcuts", "AI & Future Tech: Machine Learning – Real Results & Case Study", "AI & Future Tech: Artificial Intelligence – Checklist for Fast Execution", "AI & Future Tech: Ai Tools – What Nobody Tells You", "AI & Future Tech: Automation – Quick Action Plan", "AI & Future Tech: Prompt Engineering – Smart Workflow Setup", "AI & Future Tech: Machine Learning – Proven Framework", "How to Master Artificial Intelligence in AI & Future Tech (Part 1)", "How to Master Ai Tools in AI & Future Tech (Part 2)", "How to Master Automation in AI & Future Tech (Part 3)", "How to Master Prompt Engineering in AI & Future Tech (Part 4)", "How to Master Machine Learning in AI & Future Tech (Part 5)", "How to Master Artificial Intelligence in AI & Future Tech (Part 6)", "How to Master Ai Tools in AI & Future Tech (Part 7)", "How to Master Automation in AI & Future Tech (Part 8)", "How to Master Prompt Engineering in AI & Future Tech (Part 9)", "How to Master Machine Learning in AI & Future Tech (Part 10)", "AI & Future Tech Secret: Complete Beginner Guide for Artificial Intelligence [21]", "AI & Future Tech Secret: Step-by-Step Tutorial for Ai Tools [22]", "AI & Future Tech Secret: Top Mistakes to Avoid for Automation [23]", "AI & Future Tech Secret: Pro Tips & Shortcuts for Prompt Engineering [24]", "AI & Future Tech Secret: Real Results & Case Study for Machine Learning [25]", "AI & Future Tech Secret: Checklist for Fast Execution for Artificial Intelligence [26]", "AI & Future Tech Secret: What Nobody Tells You for Ai Tools [27]", "AI & Future Tech Secret: Quick Action Plan for Automation [28]", "AI & Future Tech Secret: Smart Workflow Setup for Prompt Engineering [29]", "AI & Future Tech Secret: Proven Framework for Machine Learning [30]", "Best Artificial Intelligence Strategies for AI & Future Tech Creators – Idea", "Best Ai Tools Strategies for AI & Future Tech Creators – Idea", "Best Automation Strategies for AI & Future Tech Creators – Idea", "Best Prompt Engineering Strategies for AI & Future Tech Creators – Idea", "Best Machine Learning Strategies for AI & Future Tech Creators – Idea", "Best Artificial Intelligence Strategies for AI & Future Tech Creators – Idea", "Best Ai Tools Strategies for AI & Future Tech Creators – Idea", "Best Automation Strategies for AI & Future Tech Creators – Idea", "Best Prompt Engineering Strategies for AI & Future Tech Creators – Idea", "Best Machine Learning Strategies for AI & Future Tech Creators – Idea", "AI & Future Tech Blueprint: Artificial Intelligence & Complete Beginner Guide (Edition 41)", "AI & Future Tech Blueprint: Ai Tools & Step-by-Step Tutorial (Edition 42)", "AI & Future Tech Blueprint: Automation & Top Mistakes to Avoid (Edition 43)", "AI & Future Tech Blueprint: Prompt Engineering & Pro Tips & Shortcuts (Edition 44)", "AI & Future Tech Blueprint: Machine Learning & Real Results & Case Study (Edition 45)", "AI & Future Tech Blueprint: Artificial Intelligence & Checklist for Fast Execution (Edition 46)", "AI & Future Tech Blueprint: Ai Tools & What Nobody Tells You (Edition 47)", "AI & Future Tech Blueprint: Automation & Quick Action Plan (Edition 48)", "AI & Future Tech Blueprint: Prompt Engineering & Smart Workflow Setup (Edition 49)", "AI & Future Tech Blueprint: Machine Learning & Proven Framework (Edition 50)"], "YouTube Growth & SEO": ["YouTube Growth & SEO: Youtube Views – Complete Beginner Guide", "YouTube Growth & SEO: Youtube Seo – Step-by-Step Tutorial", "YouTube Growth & SEO: Channel Growth – Top Mistakes to Avoid", "YouTube Growth & SEO: Watch Time – Pro Tips & Shortcuts", "YouTube Growth & SEO: Ctr Optimization – Real Results & Case Study", "YouTube Growth & SEO: Youtube Views – Checklist for Fast Execution", "YouTube Growth & SEO: Youtube Seo – What Nobody Tells You", "YouTube Growth & SEO: Channel Growth – Quick Action Plan", "YouTube Growth & SEO: Watch Time – Smart Workflow Setup", "YouTube Growth & SEO: Ctr Optimization – Proven Framework", "How to Master Youtube Views in YouTube Growth & SEO (Part 1)", "How to Master Youtube Seo in YouTube Growth & SEO (Part 2)", "How to Master Channel Growth in YouTube Growth & SEO (Part 3)", "How to Master Watch Time in YouTube Growth & SEO (Part 4)", "How to Master Ctr Optimization in YouTube Growth & SEO (Part 5)", "How to Master Youtube Views in YouTube Growth & SEO (Part 6)", "How to Master Youtube Seo in YouTube Growth & SEO (Part 7)", "How to Master Channel Growth in YouTube Growth & SEO (Part 8)", "How to Master Watch Time in YouTube Growth & SEO (Part 9)", "How to Master Ctr Optimization in YouTube Growth & SEO (Part 10)", "YouTube Growth & SEO Secret: Complete Beginner Guide for Youtube Views [21]", "YouTube Growth & SEO Secret: Step-by-Step Tutorial for Youtube Seo [22]", "YouTube Growth & SEO Secret: Top Mistakes to Avoid for Channel Growth [23]", "YouTube Growth & SEO Secret: Pro Tips & Shortcuts for Watch Time [24]", "YouTube Growth & SEO Secret: Real Results & Case Study for Ctr Optimization [25]", "YouTube Growth & SEO Secret: Checklist for Fast Execution for Youtube Views [26]", "YouTube Growth & SEO Secret: What Nobody Tells You for Youtube Seo [27]", "YouTube Growth & SEO Secret: Quick Action Plan for Channel Growth [28]", "YouTube Growth & SEO Secret: Smart Workflow Setup for Watch Time [29]", "YouTube Growth & SEO Secret: Proven Framework for Ctr Optimization [30]", "Best Youtube Views Strategies for YouTube Growth & SEO Creators – Idea", "Best Youtube Seo Strategies for YouTube Growth & SEO Creators – Idea", "Best Channel Growth Strategies for YouTube Growth & SEO Creators – Idea", "Best Watch Time Strategies for YouTube Growth & SEO Creators – Idea", "Best Ctr Optimization Strategies for YouTube Growth & SEO Creators – Idea", "Best Youtube Views Strategies for YouTube Growth & SEO Creators – Idea", "Best Youtube Seo Strategies for YouTube Growth & SEO Creators – Idea", "Best Channel Growth Strategies for YouTube Growth & SEO Creators – Idea", "Best Watch Time Strategies for YouTube Growth & SEO Creators – Idea", "Best Ctr Optimization Strategies for YouTube Growth & SEO Creators – Idea", "YouTube Growth & SEO Blueprint: Youtube Views & Complete Beginner Guide (Edition 41)", "YouTube Growth & SEO Blueprint: Youtube Seo & Step-by-Step Tutorial (Edition 42)", "YouTube Growth & SEO Blueprint: Channel Growth & Top Mistakes to Avoid (Edition 43)", "YouTube Growth & SEO Blueprint: Watch Time & Pro Tips & Shortcuts (Edition 44)", "YouTube Growth & SEO Blueprint: Ctr Optimization & Real Results & Case Study (Edition 45)", "YouTube Growth & SEO Blueprint: Youtube Views & Checklist for Fast Execution (Edition 46)", "YouTube Growth & SEO Blueprint: Youtube Seo & What Nobody Tells You (Edition 47)", "YouTube Growth & SEO Blueprint: Channel Growth & Quick Action Plan (Edition 48)", "YouTube Growth & SEO Blueprint: Watch Time & Smart Workflow Setup (Edition 49)", "YouTube Growth & SEO Blueprint: Ctr Optimization & Proven Framework (Edition 50)"], "Make Money Online": ["Make Money Online: Online Earning – Complete Beginner Guide", "Make Money Online: Freelance Work – Step-by-Step Tutorial", "Make Money Online: Digital Income – Top Mistakes to Avoid", "Make Money Online: Remote Jobs – Pro Tips & Shortcuts", "Make Money Online: Side Hustle – Real Results & Case Study", "Make Money Online: Online Earning – Checklist for Fast Execution", "Make Money Online: Freelance Work – What Nobody Tells You", "Make Money Online: Digital Income – Quick Action Plan", "Make Money Online: Remote Jobs – Smart Workflow Setup", "Make Money Online: Side Hustle – Proven Framework", "How to Master Online Earning in Make Money Online (Part 1)", "How to Master Freelance Work in Make Money Online (Part 2)", "How to Master Digital Income in Make Money Online (Part 3)", "How to Master Remote Jobs in Make Money Online (Part 4)", "How to Master Side Hustle in Make Money Online (Part 5)", "How to Master Online Earning in Make Money Online (Part 6)", "How to Master Freelance Work in Make Money Online (Part 7)", "How to Master Digital Income in Make Money Online (Part 8)", "How to Master Remote Jobs in Make Money Online (Part 9)", "How to Master Side Hustle in Make Money Online (Part 10)", "Make Money Online Secret: Complete Beginner Guide for Online Earning [21]", "Make Money Online Secret: Step-by-Step Tutorial for Freelance Work [22]", "Make Money Online Secret: Top Mistakes to Avoid for Digital Income [23]", "Make Money Online Secret: Pro Tips & Shortcuts for Remote Jobs [24]", "Make Money Online Secret: Real Results & Case Study for Side Hustle [25]", "Make Money Online Secret: Checklist for Fast Execution for Online Earning [26]", "Make Money Online Secret: What Nobody Tells You for Freelance Work [27]", "Make Money Online Secret: Quick Action Plan for Digital Income [28]", "Make Money Online Secret: Smart Workflow Setup for Remote Jobs [29]", "Make Money Online Secret: Proven Framework for Side Hustle [30]", "Best Online Earning Strategies for Make Money Online Creators – Idea", "Best Freelance Work Strategies for Make Money Online Creators – Idea", "Best Digital Income Strategies for Make Money Online Creators – Idea", "Best Remote Jobs Strategies for Make Money Online Creators – Idea", "Best Side Hustle Strategies for Make Money Online Creators – Idea", "Best Online Earning Strategies for Make Money Online Creators – Idea", "Best Freelance Work Strategies for Make Money Online Creators – Idea", "Best Digital Income Strategies for Make Money Online Creators – Idea", "Best Remote Jobs Strategies for Make Money Online Creators – Idea", "Best Side Hustle Strategies for Make Money Online Creators – Idea", "Make Money Online Blueprint: Online Earning & Complete Beginner Guide (Edition 41)", "Make Money Online Blueprint: Freelance Work & Step-by-Step Tutorial (Edition 42)", "Make Money Online Blueprint: Digital Income & Top Mistakes to Avoid (Edition 43)", "Make Money Online Blueprint: Remote Jobs & Pro Tips & Shortcuts (Edition 44)", "Make Money Online Blueprint: Side Hustle & Real Results & Case Study (Edition 45)", "Make Money Online Blueprint: Online Earning & Checklist for Fast Execution (Edition 46)", "Make Money Online Blueprint: Freelance Work & What Nobody Tells You (Edition 47)", "Make Money Online Blueprint: Digital Income & Quick Action Plan (Edition 48)", "Make Money Online Blueprint: Remote Jobs & Smart Workflow Setup (Edition 49)", "Make Money Online Blueprint: Side Hustle & Proven Framework (Edition 50)"], "Gaming & Esports": ["Gaming & Esports: Mobile Gaming – Complete Beginner Guide", "Gaming & Esports: Gameplay Tips – Step-by-Step Tutorial", "Gaming & Esports: Gaming Setup – Top Mistakes to Avoid", "Gaming & Esports: Esports Tournament – Pro Tips & Shortcuts", "Gaming & Esports: Fps Boost – Real Results & Case Study", "Gaming & Esports: Mobile Gaming – Checklist for Fast Execution", "Gaming & Esports: Gameplay Tips – What Nobody Tells You", "Gaming & Esports: Gaming Setup – Quick Action Plan", "Gaming & Esports: Esports Tournament – Smart Workflow Setup", "Gaming & Esports: Fps Boost – Proven Framework", "How to Master Mobile Gaming in Gaming & Esports (Part 1)", "How to Master Gameplay Tips in Gaming & Esports (Part 2)", "How to Master Gaming Setup in Gaming & Esports (Part 3)", "How to Master Esports Tournament in Gaming & Esports (Part 4)", "How to Master Fps Boost in Gaming & Esports (Part 5)", "How to Master Mobile Gaming in Gaming & Esports (Part 6)", "How to Master Gameplay Tips in Gaming & Esports (Part 7)", "How to Master Gaming Setup in Gaming & Esports (Part 8)", "How to Master Esports Tournament in Gaming & Esports (Part 9)", "How to Master Fps Boost in Gaming & Esports (Part 10)", "Gaming & Esports Secret: Complete Beginner Guide for Mobile Gaming [21]", "Gaming & Esports Secret: Step-by-Step Tutorial for Gameplay Tips [22]", "Gaming & Esports Secret: Top Mistakes to Avoid for Gaming Setup [23]", "Gaming & Esports Secret: Pro Tips & Shortcuts for Esports Tournament [24]", "Gaming & Esports Secret: Real Results & Case Study for Fps Boost [25]", "Gaming & Esports Secret: Checklist for Fast Execution for Mobile Gaming [26]", "Gaming & Esports Secret: What Nobody Tells You for Gameplay Tips [27]", "Gaming & Esports Secret: Quick Action Plan for Gaming Setup [28]", "Gaming & Esports Secret: Smart Workflow Setup for Esports Tournament [29]", "Gaming & Esports Secret: Proven Framework for Fps Boost [30]", "Best Mobile Gaming Strategies for Gaming & Esports Creators – Idea", "Best Gameplay Tips Strategies for Gaming & Esports Creators – Idea", "Best Gaming Setup Strategies for Gaming & Esports Creators – Idea", "Best Esports Tournament Strategies for Gaming & Esports Creators – Idea", "Best Fps Boost Strategies for Gaming & Esports Creators – Idea", "Best Mobile Gaming Strategies for Gaming & Esports Creators – Idea", "Best Gameplay Tips Strategies for Gaming & Esports Creators – Idea", "Best Gaming Setup Strategies for Gaming & Esports Creators – Idea", "Best Esports Tournament Strategies for Gaming & Esports Creators – Idea", "Best Fps Boost Strategies for Gaming & Esports Creators – Idea", "Gaming & Esports Blueprint: Mobile Gaming & Complete Beginner Guide (Edition 41)", "Gaming & Esports Blueprint: Gameplay Tips & Step-by-Step Tutorial (Edition 42)", "Gaming & Esports Blueprint: Gaming Setup & Top Mistakes to Avoid (Edition 43)", "Gaming & Esports Blueprint: Esports Tournament & Pro Tips & Shortcuts (Edition 44)", "Gaming & Esports Blueprint: Fps Boost & Real Results & Case Study (Edition 45)", "Gaming & Esports Blueprint: Mobile Gaming & Checklist for Fast Execution (Edition 46)", "Gaming & Esports Blueprint: Gameplay Tips & What Nobody Tells You (Edition 47)", "Gaming & Esports Blueprint: Gaming Setup & Quick Action Plan (Edition 48)", "Gaming & Esports Blueprint: Esports Tournament & Smart Workflow Setup (Edition 49)", "Gaming & Esports Blueprint: Fps Boost & Proven Framework (Edition 50)"], "Personal Finance & Investing": ["Personal Finance & Investing: Stock Market – Complete Beginner Guide", "Personal Finance & Investing: Mutual Funds – Step-by-Step Tutorial", "Personal Finance & Investing: Saving Tips – Top Mistakes to Avoid", "Personal Finance & Investing: Budgeting – Pro Tips & Shortcuts", "Personal Finance & Investing: Compounding – Real Results & Case Study", "Personal Finance & Investing: Stock Market – Checklist for Fast Execution", "Personal Finance & Investing: Mutual Funds – What Nobody Tells You", "Personal Finance & Investing: Saving Tips – Quick Action Plan", "Personal Finance & Investing: Budgeting – Smart Workflow Setup", "Personal Finance & Investing: Compounding – Proven Framework", "How to Master Stock Market in Personal Finance & Investing (Part 1)", "How to Master Mutual Funds in Personal Finance & Investing (Part 2)", "How to Master Saving Tips in Personal Finance & Investing (Part 3)", "How to Master Budgeting in Personal Finance & Investing (Part 4)", "How to Master Compounding in Personal Finance & Investing (Part 5)", "How to Master Stock Market in Personal Finance & Investing (Part 6)", "How to Master Mutual Funds in Personal Finance & Investing (Part 7)", "How to Master Saving Tips in Personal Finance & Investing (Part 8)", "How to Master Budgeting in Personal Finance & Investing (Part 9)", "How to Master Compounding in Personal Finance & Investing (Part 10)", "Personal Finance & Investing Secret: Complete Beginner Guide for Stock Market [21]", "Personal Finance & Investing Secret: Step-by-Step Tutorial for Mutual Funds [22]", "Personal Finance & Investing Secret: Top Mistakes to Avoid for Saving Tips [23]", "Personal Finance & Investing Secret: Pro Tips & Shortcuts for Budgeting [24]", "Personal Finance & Investing Secret: Real Results & Case Study for Compounding [25]", "Personal Finance & Investing Secret: Checklist for Fast Execution for Stock Market [26]", "Personal Finance & Investing Secret: What Nobody Tells You for Mutual Funds [27]", "Personal Finance & Investing Secret: Quick Action Plan for Saving Tips [28]", "Personal Finance & Investing Secret: Smart Workflow Setup for Budgeting [29]", "Personal Finance & Investing Secret: Proven Framework for Compounding [30]", "Best Stock Market Strategies for Personal Finance & Investing Creators – Idea", "Best Mutual Funds Strategies for Personal Finance & Investing Creators – Idea", "Best Saving Tips Strategies for Personal Finance & Investing Creators – Idea", "Best Budgeting Strategies for Personal Finance & Investing Creators – Idea", "Best Compounding Strategies for Personal Finance & Investing Creators – Idea", "Best Stock Market Strategies for Personal Finance & Investing Creators – Idea", "Best Mutual Funds Strategies for Personal Finance & Investing Creators – Idea", "Best Saving Tips Strategies for Personal Finance & Investing Creators – Idea", "Best Budgeting Strategies for Personal Finance & Investing Creators – Idea", "Best Compounding Strategies for Personal Finance & Investing Creators – Idea", "Personal Finance & Investing Blueprint: Stock Market & Complete Beginner Guide (Edition 41)", "Personal Finance & Investing Blueprint: Mutual Funds & Step-by-Step Tutorial (Edition 42)", "Personal Finance & Investing Blueprint: Saving Tips & Top Mistakes to Avoid (Edition 43)", "Personal Finance & Investing Blueprint: Budgeting & Pro Tips & Shortcuts (Edition 44)", "Personal Finance & Investing Blueprint: Compounding & Real Results & Case Study (Edition 45)", "Personal Finance & Investing Blueprint: Stock Market & Checklist for Fast Execution (Edition 46)", "Personal Finance & Investing Blueprint: Mutual Funds & What Nobody Tells You (Edition 47)", "Personal Finance & Investing Blueprint: Saving Tips & Quick Action Plan (Edition 48)", "Personal Finance & Investing Blueprint: Budgeting & Smart Workflow Setup (Edition 49)", "Personal Finance & Investing Blueprint: Compounding & Proven Framework (Edition 50)"], "Fitness & Workout": ["Fitness & Workout: Home Workout – Complete Beginner Guide", "Fitness & Workout: Muscle Gain – Step-by-Step Tutorial", "Fitness & Workout: Weight Loss – Top Mistakes to Avoid", "Fitness & Workout: Stretching Routine – Pro Tips & Shortcuts", "Fitness & Workout: Gym Tips – Real Results & Case Study", "Fitness & Workout: Home Workout – Checklist for Fast Execution", "Fitness & Workout: Muscle Gain – What Nobody Tells You", "Fitness & Workout: Weight Loss – Quick Action Plan", "Fitness & Workout: Stretching Routine – Smart Workflow Setup", "Fitness & Workout: Gym Tips – Proven Framework", "How to Master Home Workout in Fitness & Workout (Part 1)", "How to Master Muscle Gain in Fitness & Workout (Part 2)", "How to Master Weight Loss in Fitness & Workout (Part 3)", "How to Master Stretching Routine in Fitness & Workout (Part 4)", "How to Master Gym Tips in Fitness & Workout (Part 5)", "How to Master Home Workout in Fitness & Workout (Part 6)", "How to Master Muscle Gain in Fitness & Workout (Part 7)", "How to Master Weight Loss in Fitness & Workout (Part 8)", "How to Master Stretching Routine in Fitness & Workout (Part 9)", "How to Master Gym Tips in Fitness & Workout (Part 10)", "Fitness & Workout Secret: Complete Beginner Guide for Home Workout [21]", "Fitness & Workout Secret: Step-by-Step Tutorial for Muscle Gain [22]", "Fitness & Workout Secret: Top Mistakes to Avoid for Weight Loss [23]", "Fitness & Workout Secret: Pro Tips & Shortcuts for Stretching Routine [24]", "Fitness & Workout Secret: Real Results & Case Study for Gym Tips [25]", "Fitness & Workout Secret: Checklist for Fast Execution for Home Workout [26]", "Fitness & Workout Secret: What Nobody Tells You for Muscle Gain [27]", "Fitness & Workout Secret: Quick Action Plan for Weight Loss [28]", "Fitness & Workout Secret: Smart Workflow Setup for Stretching Routine [29]", "Fitness & Workout Secret: Proven Framework for Gym Tips [30]", "Best Home Workout Strategies for Fitness & Workout Creators – Idea", "Best Muscle Gain Strategies for Fitness & Workout Creators – Idea", "Best Weight Loss Strategies for Fitness & Workout Creators – Idea", "Best Stretching Routine Strategies for Fitness & Workout Creators – Idea", "Best Gym Tips Strategies for Fitness & Workout Creators – Idea", "Best Home Workout Strategies for Fitness & Workout Creators – Idea", "Best Muscle Gain Strategies for Fitness & Workout Creators – Idea", "Best Weight Loss Strategies for Fitness & Workout Creators – Idea", "Best Stretching Routine Strategies for Fitness & Workout Creators – Idea", "Best Gym Tips Strategies for Fitness & Workout Creators – Idea", "Fitness & Workout Blueprint: Home Workout & Complete Beginner Guide (Edition 41)", "Fitness & Workout Blueprint: Muscle Gain & Step-by-Step Tutorial (Edition 42)", "Fitness & Workout Blueprint: Weight Loss & Top Mistakes to Avoid (Edition 43)", "Fitness & Workout Blueprint: Stretching Routine & Pro Tips & Shortcuts (Edition 44)", "Fitness & Workout Blueprint: Gym Tips & Real Results & Case Study (Edition 45)", "Fitness & Workout Blueprint: Home Workout & Checklist for Fast Execution (Edition 46)", "Fitness & Workout Blueprint: Muscle Gain & What Nobody Tells You (Edition 47)", "Fitness & Workout Blueprint: Weight Loss & Quick Action Plan (Edition 48)", "Fitness & Workout Blueprint: Stretching Routine & Smart Workflow Setup (Edition 49)", "Fitness & Workout Blueprint: Gym Tips & Proven Framework (Edition 50)"], "Health & Nutrition": ["Health & Nutrition: Healthy Diet – Complete Beginner Guide", "Health & Nutrition: Protein Intake – Step-by-Step Tutorial", "Health & Nutrition: Hydration – Top Mistakes to Avoid", "Health & Nutrition: Immunity Boost – Pro Tips & Shortcuts", "Health & Nutrition: Sleep Habits – Real Results & Case Study", "Health & Nutrition: Healthy Diet – Checklist for Fast Execution", "Health & Nutrition: Protein Intake – What Nobody Tells You", "Health & Nutrition: Hydration – Quick Action Plan", "Health & Nutrition: Immunity Boost – Smart Workflow Setup", "Health & Nutrition: Sleep Habits – Proven Framework", "How to Master Healthy Diet in Health & Nutrition (Part 1)", "How to Master Protein Intake in Health & Nutrition (Part 2)", "How to Master Hydration in Health & Nutrition (Part 3)", "How to Master Immunity Boost in Health & Nutrition (Part 4)", "How to Master Sleep Habits in Health & Nutrition (Part 5)", "How to Master Healthy Diet in Health & Nutrition (Part 6)", "How to Master Protein Intake in Health & Nutrition (Part 7)", "How to Master Hydration in Health & Nutrition (Part 8)", "How to Master Immunity Boost in Health & Nutrition (Part 9)", "How to Master Sleep Habits in Health & Nutrition (Part 10)", "Health & Nutrition Secret: Complete Beginner Guide for Healthy Diet [21]", "Health & Nutrition Secret: Step-by-Step Tutorial for Protein Intake [22]", "Health & Nutrition Secret: Top Mistakes to Avoid for Hydration [23]", "Health & Nutrition Secret: Pro Tips & Shortcuts for Immunity Boost [24]", "Health & Nutrition Secret: Real Results & Case Study for Sleep Habits [25]", "Health & Nutrition Secret: Checklist for Fast Execution for Healthy Diet [26]", "Health & Nutrition Secret: What Nobody Tells You for Protein Intake [27]", "Health & Nutrition Secret: Quick Action Plan for Hydration [28]", "Health & Nutrition Secret: Smart Workflow Setup for Immunity Boost [29]", "Health & Nutrition Secret: Proven Framework for Sleep Habits [30]", "Best Healthy Diet Strategies for Health & Nutrition Creators – Idea", "Best Protein Intake Strategies for Health & Nutrition Creators – Idea", "Best Hydration Strategies for Health & Nutrition Creators – Idea", "Best Immunity Boost Strategies for Health & Nutrition Creators – Idea", "Best Sleep Habits Strategies for Health & Nutrition Creators – Idea", "Best Healthy Diet Strategies for Health & Nutrition Creators – Idea", "Best Protein Intake Strategies for Health & Nutrition Creators – Idea", "Best Hydration Strategies for Health & Nutrition Creators – Idea", "Best Immunity Boost Strategies for Health & Nutrition Creators – Idea", "Best Sleep Habits Strategies for Health & Nutrition Creators – Idea", "Health & Nutrition Blueprint: Healthy Diet & Complete Beginner Guide (Edition 41)", "Health & Nutrition Blueprint: Protein Intake & Step-by-Step Tutorial (Edition 42)", "Health & Nutrition Blueprint: Hydration & Top Mistakes to Avoid (Edition 43)", "Health & Nutrition Blueprint: Immunity Boost & Pro Tips & Shortcuts (Edition 44)", "Health & Nutrition Blueprint: Sleep Habits & Real Results & Case Study (Edition 45)", "Health & Nutrition Blueprint: Healthy Diet & Checklist for Fast Execution (Edition 46)", "Health & Nutrition Blueprint: Protein Intake & What Nobody Tells You (Edition 47)", "Health & Nutrition Blueprint: Hydration & Quick Action Plan (Edition 48)", "Health & Nutrition Blueprint: Immunity Boost & Smart Workflow Setup (Edition 49)", "Health & Nutrition Blueprint: Sleep Habits & Proven Framework (Edition 50)"], "Cooking & Recipes": ["Cooking & Recipes: Quick Recipes – Complete Beginner Guide", "Cooking & Recipes: Street Style Food – Step-by-Step Tutorial", "Cooking & Recipes: Healthy Snacks – Top Mistakes to Avoid", "Cooking & Recipes: Meal Prep – Pro Tips & Shortcuts", "Cooking & Recipes: Kitchen Hacks – Real Results & Case Study", "Cooking & Recipes: Quick Recipes – Checklist for Fast Execution", "Cooking & Recipes: Street Style Food – What Nobody Tells You", "Cooking & Recipes: Healthy Snacks – Quick Action Plan", "Cooking & Recipes: Meal Prep – Smart Workflow Setup", "Cooking & Recipes: Kitchen Hacks – Proven Framework", "How to Master Quick Recipes in Cooking & Recipes (Part 1)", "How to Master Street Style Food in Cooking & Recipes (Part 2)", "How to Master Healthy Snacks in Cooking & Recipes (Part 3)", "How to Master Meal Prep in Cooking & Recipes (Part 4)", "How to Master Kitchen Hacks in Cooking & Recipes (Part 5)", "How to Master Quick Recipes in Cooking & Recipes (Part 6)", "How to Master Street Style Food in Cooking & Recipes (Part 7)", "How to Master Healthy Snacks in Cooking & Recipes (Part 8)", "How to Master Meal Prep in Cooking & Recipes (Part 9)", "How to Master Kitchen Hacks in Cooking & Recipes (Part 10)", "Cooking & Recipes Secret: Complete Beginner Guide for Quick Recipes [21]", "Cooking & Recipes Secret: Step-by-Step Tutorial for Street Style Food [22]", "Cooking & Recipes Secret: Top Mistakes to Avoid for Healthy Snacks [23]", "Cooking & Recipes Secret: Pro Tips & Shortcuts for Meal Prep [24]", "Cooking & Recipes Secret: Real Results & Case Study for Kitchen Hacks [25]", "Cooking & Recipes Secret: Checklist for Fast Execution for Quick Recipes [26]", "Cooking & Recipes Secret: What Nobody Tells You for Street Style Food [27]", "Cooking & Recipes Secret: Quick Action Plan for Healthy Snacks [28]", "Cooking & Recipes Secret: Smart Workflow Setup for Meal Prep [29]", "Cooking & Recipes Secret: Proven Framework for Kitchen Hacks [30]", "Best Quick Recipes Strategies for Cooking & Recipes Creators – Idea", "Best Street Style Food Strategies for Cooking & Recipes Creators – Idea", "Best Healthy Snacks Strategies for Cooking & Recipes Creators – Idea", "Best Meal Prep Strategies for Cooking & Recipes Creators – Idea", "Best Kitchen Hacks Strategies for Cooking & Recipes Creators – Idea", "Best Quick Recipes Strategies for Cooking & Recipes Creators – Idea", "Best Street Style Food Strategies for Cooking & Recipes Creators – Idea", "Best Healthy Snacks Strategies for Cooking & Recipes Creators – Idea", "Best Meal Prep Strategies for Cooking & Recipes Creators – Idea", "Best Kitchen Hacks Strategies for Cooking & Recipes Creators – Idea", "Cooking & Recipes Blueprint: Quick Recipes & Complete Beginner Guide (Edition 41)", "Cooking & Recipes Blueprint: Street Style Food & Step-by-Step Tutorial (Edition 42)", "Cooking & Recipes Blueprint: Healthy Snacks & Top Mistakes to Avoid (Edition 43)", "Cooking & Recipes Blueprint: Meal Prep & Pro Tips & Shortcuts (Edition 44)", "Cooking & Recipes Blueprint: Kitchen Hacks & Real Results & Case Study (Edition 45)", "Cooking & Recipes Blueprint: Quick Recipes & Checklist for Fast Execution (Edition 46)", "Cooking & Recipes Blueprint: Street Style Food & What Nobody Tells You (Edition 47)", "Cooking & Recipes Blueprint: Healthy Snacks & Quick Action Plan (Edition 48)", "Cooking & Recipes Blueprint: Meal Prep & Smart Workflow Setup (Edition 49)", "Cooking & Recipes Blueprint: Kitchen Hacks & Proven Framework (Edition 50)"], "Travel & Vlogging": ["Travel & Vlogging: Budget Travel – Complete Beginner Guide", "Travel & Vlogging: Travel Vlog – Step-by-Step Tutorial", "Travel & Vlogging: Packing Tips – Top Mistakes to Avoid", "Travel & Vlogging: Solo Trip – Pro Tips & Shortcuts", "Travel & Vlogging: Hidden Places – Real Results & Case Study", "Travel & Vlogging: Budget Travel – Checklist for Fast Execution", "Travel & Vlogging: Travel Vlog – What Nobody Tells You", "Travel & Vlogging: Packing Tips – Quick Action Plan", "Travel & Vlogging: Solo Trip – Smart Workflow Setup", "Travel & Vlogging: Hidden Places – Proven Framework", "How to Master Budget Travel in Travel & Vlogging (Part 1)", "How to Master Travel Vlog in Travel & Vlogging (Part 2)", "How to Master Packing Tips in Travel & Vlogging (Part 3)", "How to Master Solo Trip in Travel & Vlogging (Part 4)", "How to Master Hidden Places in Travel & Vlogging (Part 5)", "How to Master Budget Travel in Travel & Vlogging (Part 6)", "How to Master Travel Vlog in Travel & Vlogging (Part 7)", "How to Master Packing Tips in Travel & Vlogging (Part 8)", "How to Master Solo Trip in Travel & Vlogging (Part 9)", "How to Master Hidden Places in Travel & Vlogging (Part 10)", "Travel & Vlogging Secret: Complete Beginner Guide for Budget Travel [21]", "Travel & Vlogging Secret: Step-by-Step Tutorial for Travel Vlog [22]", "Travel & Vlogging Secret: Top Mistakes to Avoid for Packing Tips [23]", "Travel & Vlogging Secret: Pro Tips & Shortcuts for Solo Trip [24]", "Travel & Vlogging Secret: Real Results & Case Study for Hidden Places [25]", "Travel & Vlogging Secret: Checklist for Fast Execution for Budget Travel [26]", "Travel & Vlogging Secret: What Nobody Tells You for Travel Vlog [27]", "Travel & Vlogging Secret: Quick Action Plan for Packing Tips [28]", "Travel & Vlogging Secret: Smart Workflow Setup for Solo Trip [29]", "Travel & Vlogging Secret: Proven Framework for Hidden Places [30]", "Best Budget Travel Strategies for Travel & Vlogging Creators – Idea", "Best Travel Vlog Strategies for Travel & Vlogging Creators – Idea", "Best Packing Tips Strategies for Travel & Vlogging Creators – Idea", "Best Solo Trip Strategies for Travel & Vlogging Creators – Idea", "Best Hidden Places Strategies for Travel & Vlogging Creators – Idea", "Best Budget Travel Strategies for Travel & Vlogging Creators – Idea", "Best Travel Vlog Strategies for Travel & Vlogging Creators – Idea", "Best Packing Tips Strategies for Travel & Vlogging Creators – Idea", "Best Solo Trip Strategies for Travel & Vlogging Creators – Idea", "Best Hidden Places Strategies for Travel & Vlogging Creators – Idea", "Travel & Vlogging Blueprint: Budget Travel & Complete Beginner Guide (Edition 41)", "Travel & Vlogging Blueprint: Travel Vlog & Step-by-Step Tutorial (Edition 42)", "Travel & Vlogging Blueprint: Packing Tips & Top Mistakes to Avoid (Edition 43)", "Travel & Vlogging Blueprint: Solo Trip & Pro Tips & Shortcuts (Edition 44)", "Travel & Vlogging Blueprint: Hidden Places & Real Results & Case Study (Edition 45)", "Travel & Vlogging Blueprint: Budget Travel & Checklist for Fast Execution (Edition 46)", "Travel & Vlogging Blueprint: Travel Vlog & What Nobody Tells You (Edition 47)", "Travel & Vlogging Blueprint: Packing Tips & Quick Action Plan (Edition 48)", "Travel & Vlogging Blueprint: Solo Trip & Smart Workflow Setup (Edition 49)", "Travel & Vlogging Blueprint: Hidden Places & Proven Framework (Edition 50)"], "Comedy & Skits": ["Comedy & Skits: Relatable Comedy – Complete Beginner Guide", "Comedy & Skits: Funny Skit – Step-by-Step Tutorial", "Comedy & Skits: Daily Life Humor – Top Mistakes to Avoid", "Comedy & Skits: Parody Scene – Pro Tips & Shortcuts", "Comedy & Skits: Punchlines – Real Results & Case Study", "Comedy & Skits: Relatable Comedy – Checklist for Fast Execution", "Comedy & Skits: Funny Skit – What Nobody Tells You", "Comedy & Skits: Daily Life Humor – Quick Action Plan", "Comedy & Skits: Parody Scene – Smart Workflow Setup", "Comedy & Skits: Punchlines – Proven Framework", "How to Master Relatable Comedy in Comedy & Skits (Part 1)", "How to Master Funny Skit in Comedy & Skits (Part 2)", "How to Master Daily Life Humor in Comedy & Skits (Part 3)", "How to Master Parody Scene in Comedy & Skits (Part 4)", "How to Master Punchlines in Comedy & Skits (Part 5)", "How to Master Relatable Comedy in Comedy & Skits (Part 6)", "How to Master Funny Skit in Comedy & Skits (Part 7)", "How to Master Daily Life Humor in Comedy & Skits (Part 8)", "How to Master Parody Scene in Comedy & Skits (Part 9)", "How to Master Punchlines in Comedy & Skits (Part 10)", "Comedy & Skits Secret: Complete Beginner Guide for Relatable Comedy [21]", "Comedy & Skits Secret: Step-by-Step Tutorial for Funny Skit [22]", "Comedy & Skits Secret: Top Mistakes to Avoid for Daily Life Humor [23]", "Comedy & Skits Secret: Pro Tips & Shortcuts for Parody Scene [24]", "Comedy & Skits Secret: Real Results & Case Study for Punchlines [25]", "Comedy & Skits Secret: Checklist for Fast Execution for Relatable Comedy [26]", "Comedy & Skits Secret: What Nobody Tells You for Funny Skit [27]", "Comedy & Skits Secret: Quick Action Plan for Daily Life Humor [28]", "Comedy & Skits Secret: Smart Workflow Setup for Parody Scene [29]", "Comedy & Skits Secret: Proven Framework for Punchlines [30]", "Best Relatable Comedy Strategies for Comedy & Skits Creators – Idea", "Best Funny Skit Strategies for Comedy & Skits Creators – Idea", "Best Daily Life Humor Strategies for Comedy & Skits Creators – Idea", "Best Parody Scene Strategies for Comedy & Skits Creators – Idea", "Best Punchlines Strategies for Comedy & Skits Creators – Idea", "Best Relatable Comedy Strategies for Comedy & Skits Creators – Idea", "Best Funny Skit Strategies for Comedy & Skits Creators – Idea", "Best Daily Life Humor Strategies for Comedy & Skits Creators – Idea", "Best Parody Scene Strategies for Comedy & Skits Creators – Idea", "Best Punchlines Strategies for Comedy & Skits Creators – Idea", "Comedy & Skits Blueprint: Relatable Comedy & Complete Beginner Guide (Edition 41)", "Comedy & Skits Blueprint: Funny Skit & Step-by-Step Tutorial (Edition 42)", "Comedy & Skits Blueprint: Daily Life Humor & Top Mistakes to Avoid (Edition 43)", "Comedy & Skits Blueprint: Parody Scene & Pro Tips & Shortcuts (Edition 44)", "Comedy & Skits Blueprint: Punchlines & Real Results & Case Study (Edition 45)", "Comedy & Skits Blueprint: Relatable Comedy & Checklist for Fast Execution (Edition 46)", "Comedy & Skits Blueprint: Funny Skit & What Nobody Tells You (Edition 47)", "Comedy & Skits Blueprint: Daily Life Humor & Quick Action Plan (Edition 48)", "Comedy & Skits Blueprint: Parody Scene & Smart Workflow Setup (Edition 49)", "Comedy & Skits Blueprint: Punchlines & Proven Framework (Edition 50)"], "Motivation & Mindset": ["Motivation & Mindset: Morning Routine – Complete Beginner Guide", "Motivation & Mindset: Discipline Habits – Step-by-Step Tutorial", "Motivation & Mindset: Goal Setting – Top Mistakes to Avoid", "Motivation & Mindset: Focus Tips – Pro Tips & Shortcuts", "Motivation & Mindset: Self Growth – Real Results & Case Study", "Motivation & Mindset: Morning Routine – Checklist for Fast Execution", "Motivation & Mindset: Discipline Habits – What Nobody Tells You", "Motivation & Mindset: Goal Setting – Quick Action Plan", "Motivation & Mindset: Focus Tips – Smart Workflow Setup", "Motivation & Mindset: Self Growth – Proven Framework", "How to Master Morning Routine in Motivation & Mindset (Part 1)", "How to Master Discipline Habits in Motivation & Mindset (Part 2)", "How to Master Goal Setting in Motivation & Mindset (Part 3)", "How to Master Focus Tips in Motivation & Mindset (Part 4)", "How to Master Self Growth in Motivation & Mindset (Part 5)", "How to Master Morning Routine in Motivation & Mindset (Part 6)", "How to Master Discipline Habits in Motivation & Mindset (Part 7)", "How to Master Goal Setting in Motivation & Mindset (Part 8)", "How to Master Focus Tips in Motivation & Mindset (Part 9)", "How to Master Self Growth in Motivation & Mindset (Part 10)", "Motivation & Mindset Secret: Complete Beginner Guide for Morning Routine [21]", "Motivation & Mindset Secret: Step-by-Step Tutorial for Discipline Habits [22]", "Motivation & Mindset Secret: Top Mistakes to Avoid for Goal Setting [23]", "Motivation & Mindset Secret: Pro Tips & Shortcuts for Focus Tips [24]", "Motivation & Mindset Secret: Real Results & Case Study for Self Growth [25]", "Motivation & Mindset Secret: Checklist for Fast Execution for Morning Routine [26]", "Motivation & Mindset Secret: What Nobody Tells You for Discipline Habits [27]", "Motivation & Mindset Secret: Quick Action Plan for Goal Setting [28]", "Motivation & Mindset Secret: Smart Workflow Setup for Focus Tips [29]", "Motivation & Mindset Secret: Proven Framework for Self Growth [30]", "Best Morning Routine Strategies for Motivation & Mindset Creators – Idea", "Best Discipline Habits Strategies for Motivation & Mindset Creators – Idea", "Best Goal Setting Strategies for Motivation & Mindset Creators – Idea", "Best Focus Tips Strategies for Motivation & Mindset Creators – Idea", "Best Self Growth Strategies for Motivation & Mindset Creators – Idea", "Best Morning Routine Strategies for Motivation & Mindset Creators – Idea", "Best Discipline Habits Strategies for Motivation & Mindset Creators – Idea", "Best Goal Setting Strategies for Motivation & Mindset Creators – Idea", "Best Focus Tips Strategies for Motivation & Mindset Creators – Idea", "Best Self Growth Strategies for Motivation & Mindset Creators – Idea", "Motivation & Mindset Blueprint: Morning Routine & Complete Beginner Guide (Edition 41)", "Motivation & Mindset Blueprint: Discipline Habits & Step-by-Step Tutorial (Edition 42)", "Motivation & Mindset Blueprint: Goal Setting & Top Mistakes to Avoid (Edition 43)", "Motivation & Mindset Blueprint: Focus Tips & Pro Tips & Shortcuts (Edition 44)", "Motivation & Mindset Blueprint: Self Growth & Real Results & Case Study (Edition 45)", "Motivation & Mindset Blueprint: Morning Routine & Checklist for Fast Execution (Edition 46)", "Motivation & Mindset Blueprint: Discipline Habits & What Nobody Tells You (Edition 47)", "Motivation & Mindset Blueprint: Goal Setting & Quick Action Plan (Edition 48)", "Motivation & Mindset Blueprint: Focus Tips & Smart Workflow Setup (Edition 49)", "Motivation & Mindset Blueprint: Self Growth & Proven Framework (Edition 50)"], "Education & Study Tips": ["Education & Study Tips: Exam Preparation – Complete Beginner Guide", "Education & Study Tips: Memory Hacks – Step-by-Step Tutorial", "Education & Study Tips: Study Schedule – Top Mistakes to Avoid", "Education & Study Tips: Note Taking – Pro Tips & Shortcuts", "Education & Study Tips: Concept Clarity – Real Results & Case Study", "Education & Study Tips: Exam Preparation – Checklist for Fast Execution", "Education & Study Tips: Memory Hacks – What Nobody Tells You", "Education & Study Tips: Study Schedule – Quick Action Plan", "Education & Study Tips: Note Taking – Smart Workflow Setup", "Education & Study Tips: Concept Clarity – Proven Framework", "How to Master Exam Preparation in Education & Study Tips (Part 1)", "How to Master Memory Hacks in Education & Study Tips (Part 2)", "How to Master Study Schedule in Education & Study Tips (Part 3)", "How to Master Note Taking in Education & Study Tips (Part 4)", "How to Master Concept Clarity in Education & Study Tips (Part 5)", "How to Master Exam Preparation in Education & Study Tips (Part 6)", "How to Master Memory Hacks in Education & Study Tips (Part 7)", "How to Master Study Schedule in Education & Study Tips (Part 8)", "How to Master Note Taking in Education & Study Tips (Part 9)", "How to Master Concept Clarity in Education & Study Tips (Part 10)", "Education & Study Tips Secret: Complete Beginner Guide for Exam Preparation [21]", "Education & Study Tips Secret: Step-by-Step Tutorial for Memory Hacks [22]", "Education & Study Tips Secret: Top Mistakes to Avoid for Study Schedule [23]", "Education & Study Tips Secret: Pro Tips & Shortcuts for Note Taking [24]", "Education & Study Tips Secret: Real Results & Case Study for Concept Clarity [25]", "Education & Study Tips Secret: Checklist for Fast Execution for Exam Preparation [26]", "Education & Study Tips Secret: What Nobody Tells You for Memory Hacks [27]", "Education & Study Tips Secret: Quick Action Plan for Study Schedule [28]", "Education & Study Tips Secret: Smart Workflow Setup for Note Taking [29]", "Education & Study Tips Secret: Proven Framework for Concept Clarity [30]", "Best Exam Preparation Strategies for Education & Study Tips Creators – Idea", "Best Memory Hacks Strategies for Education & Study Tips Creators – Idea", "Best Study Schedule Strategies for Education & Study Tips Creators – Idea", "Best Note Taking Strategies for Education & Study Tips Creators – Idea", "Best Concept Clarity Strategies for Education & Study Tips Creators – Idea", "Best Exam Preparation Strategies for Education & Study Tips Creators – Idea", "Best Memory Hacks Strategies for Education & Study Tips Creators – Idea", "Best Study Schedule Strategies for Education & Study Tips Creators – Idea", "Best Note Taking Strategies for Education & Study Tips Creators – Idea", "Best Concept Clarity Strategies for Education & Study Tips Creators – Idea", "Education & Study Tips Blueprint: Exam Preparation & Complete Beginner Guide (Edition 41)", "Education & Study Tips Blueprint: Memory Hacks & Step-by-Step Tutorial (Edition 42)", "Education & Study Tips Blueprint: Study Schedule & Top Mistakes to Avoid (Edition 43)", "Education & Study Tips Blueprint: Note Taking & Pro Tips & Shortcuts (Edition 44)", "Education & Study Tips Blueprint: Concept Clarity & Real Results & Case Study (Edition 45)", "Education & Study Tips Blueprint: Exam Preparation & Checklist for Fast Execution (Edition 46)", "Education & Study Tips Blueprint: Memory Hacks & What Nobody Tells You (Edition 47)", "Education & Study Tips Blueprint: Study Schedule & Quick Action Plan (Edition 48)", "Education & Study Tips Blueprint: Note Taking & Smart Workflow Setup (Edition 49)", "Education & Study Tips Blueprint: Concept Clarity & Proven Framework (Edition 50)"], "Coding & Programming": ["Coding & Programming: Web Development – Complete Beginner Guide", "Coding & Programming: Javascript Tips – Step-by-Step Tutorial", "Coding & Programming: Html Css Tricks – Top Mistakes to Avoid", "Coding & Programming: Debugging – Pro Tips & Shortcuts", "Coding & Programming: Coding Projects – Real Results & Case Study", "Coding & Programming: Web Development – Checklist for Fast Execution", "Coding & Programming: Javascript Tips – What Nobody Tells You", "Coding & Programming: Html Css Tricks – Quick Action Plan", "Coding & Programming: Debugging – Smart Workflow Setup", "Coding & Programming: Coding Projects – Proven Framework", "How to Master Web Development in Coding & Programming (Part 1)", "How to Master Javascript Tips in Coding & Programming (Part 2)", "How to Master Html Css Tricks in Coding & Programming (Part 3)", "How to Master Debugging in Coding & Programming (Part 4)", "How to Master Coding Projects in Coding & Programming (Part 5)", "How to Master Web Development in Coding & Programming (Part 6)", "How to Master Javascript Tips in Coding & Programming (Part 7)", "How to Master Html Css Tricks in Coding & Programming (Part 8)", "How to Master Debugging in Coding & Programming (Part 9)", "How to Master Coding Projects in Coding & Programming (Part 10)", "Coding & Programming Secret: Complete Beginner Guide for Web Development [21]", "Coding & Programming Secret: Step-by-Step Tutorial for Javascript Tips [22]", "Coding & Programming Secret: Top Mistakes to Avoid for Html Css Tricks [23]", "Coding & Programming Secret: Pro Tips & Shortcuts for Debugging [24]", "Coding & Programming Secret: Real Results & Case Study for Coding Projects [25]", "Coding & Programming Secret: Checklist for Fast Execution for Web Development [26]", "Coding & Programming Secret: What Nobody Tells You for Javascript Tips [27]", "Coding & Programming Secret: Quick Action Plan for Html Css Tricks [28]", "Coding & Programming Secret: Smart Workflow Setup for Debugging [29]", "Coding & Programming Secret: Proven Framework for Coding Projects [30]", "Best Web Development Strategies for Coding & Programming Creators – Idea", "Best Javascript Tips Strategies for Coding & Programming Creators – Idea", "Best Html Css Tricks Strategies for Coding & Programming Creators – Idea", "Best Debugging Strategies for Coding & Programming Creators – Idea", "Best Coding Projects Strategies for Coding & Programming Creators – Idea", "Best Web Development Strategies for Coding & Programming Creators – Idea", "Best Javascript Tips Strategies for Coding & Programming Creators – Idea", "Best Html Css Tricks Strategies for Coding & Programming Creators – Idea", "Best Debugging Strategies for Coding & Programming Creators – Idea", "Best Coding Projects Strategies for Coding & Programming Creators – Idea", "Coding & Programming Blueprint: Web Development & Complete Beginner Guide (Edition 41)", "Coding & Programming Blueprint: Javascript Tips & Step-by-Step Tutorial (Edition 42)", "Coding & Programming Blueprint: Html Css Tricks & Top Mistakes to Avoid (Edition 43)", "Coding & Programming Blueprint: Debugging & Pro Tips & Shortcuts (Edition 44)", "Coding & Programming Blueprint: Coding Projects & Real Results & Case Study (Edition 45)", "Coding & Programming Blueprint: Web Development & Checklist for Fast Execution (Edition 46)", "Coding & Programming Blueprint: Javascript Tips & What Nobody Tells You (Edition 47)", "Coding & Programming Blueprint: Html Css Tricks & Quick Action Plan (Edition 48)", "Coding & Programming Blueprint: Debugging & Smart Workflow Setup (Edition 49)", "Coding & Programming Blueprint: Coding Projects & Proven Framework (Edition 50)"], "Digital Marketing": ["Digital Marketing: Social Media Growth – Complete Beginner Guide", "Digital Marketing: Content Strategy – Step-by-Step Tutorial", "Digital Marketing: Audience Retention – Top Mistakes to Avoid", "Digital Marketing: Ad Copy – Pro Tips & Shortcuts", "Digital Marketing: Funnel Tips – Real Results & Case Study", "Digital Marketing: Social Media Growth – Checklist for Fast Execution", "Digital Marketing: Content Strategy – What Nobody Tells You", "Digital Marketing: Audience Retention – Quick Action Plan", "Digital Marketing: Ad Copy – Smart Workflow Setup", "Digital Marketing: Funnel Tips – Proven Framework", "How to Master Social Media Growth in Digital Marketing (Part 1)", "How to Master Content Strategy in Digital Marketing (Part 2)", "How to Master Audience Retention in Digital Marketing (Part 3)", "How to Master Ad Copy in Digital Marketing (Part 4)", "How to Master Funnel Tips in Digital Marketing (Part 5)", "How to Master Social Media Growth in Digital Marketing (Part 6)", "How to Master Content Strategy in Digital Marketing (Part 7)", "How to Master Audience Retention in Digital Marketing (Part 8)", "How to Master Ad Copy in Digital Marketing (Part 9)", "How to Master Funnel Tips in Digital Marketing (Part 10)", "Digital Marketing Secret: Complete Beginner Guide for Social Media Growth [21]", "Digital Marketing Secret: Step-by-Step Tutorial for Content Strategy [22]", "Digital Marketing Secret: Top Mistakes to Avoid for Audience Retention [23]", "Digital Marketing Secret: Pro Tips & Shortcuts for Ad Copy [24]", "Digital Marketing Secret: Real Results & Case Study for Funnel Tips [25]", "Digital Marketing Secret: Checklist for Fast Execution for Social Media Growth [26]", "Digital Marketing Secret: What Nobody Tells You for Content Strategy [27]", "Digital Marketing Secret: Quick Action Plan for Audience Retention [28]", "Digital Marketing Secret: Smart Workflow Setup for Ad Copy [29]", "Digital Marketing Secret: Proven Framework for Funnel Tips [30]", "Best Social Media Growth Strategies for Digital Marketing Creators – Idea", "Best Content Strategy Strategies for Digital Marketing Creators – Idea", "Best Audience Retention Strategies for Digital Marketing Creators – Idea", "Best Ad Copy Strategies for Digital Marketing Creators – Idea", "Best Funnel Tips Strategies for Digital Marketing Creators – Idea", "Best Social Media Growth Strategies for Digital Marketing Creators – Idea", "Best Content Strategy Strategies for Digital Marketing Creators – Idea", "Best Audience Retention Strategies for Digital Marketing Creators – Idea", "Best Ad Copy Strategies for Digital Marketing Creators – Idea", "Best Funnel Tips Strategies for Digital Marketing Creators – Idea", "Digital Marketing Blueprint: Social Media Growth & Complete Beginner Guide (Edition 41)", "Digital Marketing Blueprint: Content Strategy & Step-by-Step Tutorial (Edition 42)", "Digital Marketing Blueprint: Audience Retention & Top Mistakes to Avoid (Edition 43)", "Digital Marketing Blueprint: Ad Copy & Pro Tips & Shortcuts (Edition 44)", "Digital Marketing Blueprint: Funnel Tips & Real Results & Case Study (Edition 45)", "Digital Marketing Blueprint: Social Media Growth & Checklist for Fast Execution (Edition 46)", "Digital Marketing Blueprint: Content Strategy & What Nobody Tells You (Edition 47)", "Digital Marketing Blueprint: Audience Retention & Quick Action Plan (Edition 48)", "Digital Marketing Blueprint: Ad Copy & Smart Workflow Setup (Edition 49)", "Digital Marketing Blueprint: Funnel Tips & Proven Framework (Edition 50)"], "Photography & Cinematography": ["Photography & Cinematography: Camera Settings – Complete Beginner Guide", "Photography & Cinematography: Lighting Setup – Step-by-Step Tutorial", "Photography & Cinematography: Color Grading – Top Mistakes to Avoid", "Photography & Cinematography: Framing Tips – Pro Tips & Shortcuts", "Photography & Cinematography: B-Roll Shots – Real Results & Case Study", "Photography & Cinematography: Camera Settings – Checklist for Fast Execution", "Photography & Cinematography: Lighting Setup – What Nobody Tells You", "Photography & Cinematography: Color Grading – Quick Action Plan", "Photography & Cinematography: Framing Tips – Smart Workflow Setup", "Photography & Cinematography: B-Roll Shots – Proven Framework", "How to Master Camera Settings in Photography & Cinematography (Part 1)", "How to Master Lighting Setup in Photography & Cinematography (Part 2)", "How to Master Color Grading in Photography & Cinematography (Part 3)", "How to Master Framing Tips in Photography & Cinematography (Part 4)", "How to Master B-Roll Shots in Photography & Cinematography (Part 5)", "How to Master Camera Settings in Photography & Cinematography (Part 6)", "How to Master Lighting Setup in Photography & Cinematography (Part 7)", "How to Master Color Grading in Photography & Cinematography (Part 8)", "How to Master Framing Tips in Photography & Cinematography (Part 9)", "How to Master B-Roll Shots in Photography & Cinematography (Part 10)", "Photography & Cinematography Secret: Complete Beginner Guide for Camera Settings [21]", "Photography & Cinematography Secret: Step-by-Step Tutorial for Lighting Setup [22]", "Photography & Cinematography Secret: Top Mistakes to Avoid for Color Grading [23]", "Photography & Cinematography Secret: Pro Tips & Shortcuts for Framing Tips [24]", "Photography & Cinematography Secret: Real Results & Case Study for B-Roll Shots [25]", "Photography & Cinematography Secret: Checklist for Fast Execution for Camera Settings [26]", "Photography & Cinematography Secret: What Nobody Tells You for Lighting Setup [27]", "Photography & Cinematography Secret: Quick Action Plan for Color Grading [28]", "Photography & Cinematography Secret: Smart Workflow Setup for Framing Tips [29]", "Photography & Cinematography Secret: Proven Framework for B-Roll Shots [30]", "Best Camera Settings Strategies for Photography & Cinematography Creators – Idea", "Best Lighting Setup Strategies for Photography & Cinematography Creators – Idea", "Best Color Grading Strategies for Photography & Cinematography Creators – Idea", "Best Framing Tips Strategies for Photography & Cinematography Creators – Idea", "Best B-Roll Shots Strategies for Photography & Cinematography Creators – Idea", "Best Camera Settings Strategies for Photography & Cinematography Creators – Idea", "Best Lighting Setup Strategies for Photography & Cinematography Creators – Idea", "Best Color Grading Strategies for Photography & Cinematography Creators – Idea", "Best Framing Tips Strategies for Photography & Cinematography Creators – Idea", "Best B-Roll Shots Strategies for Photography & Cinematography Creators – Idea", "Photography & Cinematography Blueprint: Camera Settings & Complete Beginner Guide (Edition 41)", "Photography & Cinematography Blueprint: Lighting Setup & Step-by-Step Tutorial (Edition 42)", "Photography & Cinematography Blueprint: Color Grading & Top Mistakes to Avoid (Edition 43)", "Photography & Cinematography Blueprint: Framing Tips & Pro Tips & Shortcuts (Edition 44)", "Photography & Cinematography Blueprint: B-Roll Shots & Real Results & Case Study (Edition 45)", "Photography & Cinematography Blueprint: Camera Settings & Checklist for Fast Execution (Edition 46)", "Photography & Cinematography Blueprint: Lighting Setup & What Nobody Tells You (Edition 47)", "Photography & Cinematography Blueprint: Color Grading & Quick Action Plan (Edition 48)", "Photography & Cinematography Blueprint: Framing Tips & Smart Workflow Setup (Edition 49)", "Photography & Cinematography Blueprint: B-Roll Shots & Proven Framework (Edition 50)"], "Video Editing & Motion": ["Video Editing & Motion: Cuts And Pacing – Complete Beginner Guide", "Video Editing & Motion: Sound Design – Step-by-Step Tutorial", "Video Editing & Motion: Transitions – Top Mistakes to Avoid", "Video Editing & Motion: Color Correction – Pro Tips & Shortcuts", "Video Editing & Motion: Storytelling – Real Results & Case Study", "Video Editing & Motion: Cuts And Pacing – Checklist for Fast Execution", "Video Editing & Motion: Sound Design – What Nobody Tells You", "Video Editing & Motion: Transitions – Quick Action Plan", "Video Editing & Motion: Color Correction – Smart Workflow Setup", "Video Editing & Motion: Storytelling – Proven Framework", "How to Master Cuts And Pacing in Video Editing & Motion (Part 1)", "How to Master Sound Design in Video Editing & Motion (Part 2)", "How to Master Transitions in Video Editing & Motion (Part 3)", "How to Master Color Correction in Video Editing & Motion (Part 4)", "How to Master Storytelling in Video Editing & Motion (Part 5)", "How to Master Cuts And Pacing in Video Editing & Motion (Part 6)", "How to Master Sound Design in Video Editing & Motion (Part 7)", "How to Master Transitions in Video Editing & Motion (Part 8)", "How to Master Color Correction in Video Editing & Motion (Part 9)", "How to Master Storytelling in Video Editing & Motion (Part 10)", "Video Editing & Motion Secret: Complete Beginner Guide for Cuts And Pacing [21]", "Video Editing & Motion Secret: Step-by-Step Tutorial for Sound Design [22]", "Video Editing & Motion Secret: Top Mistakes to Avoid for Transitions [23]", "Video Editing & Motion Secret: Pro Tips & Shortcuts for Color Correction [24]", "Video Editing & Motion Secret: Real Results & Case Study for Storytelling [25]", "Video Editing & Motion Secret: Checklist for Fast Execution for Cuts And Pacing [26]", "Video Editing & Motion Secret: What Nobody Tells You for Sound Design [27]", "Video Editing & Motion Secret: Quick Action Plan for Transitions [28]", "Video Editing & Motion Secret: Smart Workflow Setup for Color Correction [29]", "Video Editing & Motion Secret: Proven Framework for Storytelling [30]", "Best Cuts And Pacing Strategies for Video Editing & Motion Creators – Idea", "Best Sound Design Strategies for Video Editing & Motion Creators – Idea", "Best Transitions Strategies for Video Editing & Motion Creators – Idea", "Best Color Correction Strategies for Video Editing & Motion Creators – Idea", "Best Storytelling Strategies for Video Editing & Motion Creators – Idea", "Best Cuts And Pacing Strategies for Video Editing & Motion Creators – Idea", "Best Sound Design Strategies for Video Editing & Motion Creators – Idea", "Best Transitions Strategies for Video Editing & Motion Creators – Idea", "Best Color Correction Strategies for Video Editing & Motion Creators – Idea", "Best Storytelling Strategies for Video Editing & Motion Creators – Idea", "Video Editing & Motion Blueprint: Cuts And Pacing & Complete Beginner Guide (Edition 41)", "Video Editing & Motion Blueprint: Sound Design & Step-by-Step Tutorial (Edition 42)", "Video Editing & Motion Blueprint: Transitions & Top Mistakes to Avoid (Edition 43)", "Video Editing & Motion Blueprint: Color Correction & Pro Tips & Shortcuts (Edition 44)", "Video Editing & Motion Blueprint: Storytelling & Real Results & Case Study (Edition 45)", "Video Editing & Motion Blueprint: Cuts And Pacing & Checklist for Fast Execution (Edition 46)", "Video Editing & Motion Blueprint: Sound Design & What Nobody Tells You (Edition 47)", "Video Editing & Motion Blueprint: Transitions & Quick Action Plan (Edition 48)", "Video Editing & Motion Blueprint: Color Correction & Smart Workflow Setup (Edition 49)", "Video Editing & Motion Blueprint: Storytelling & Proven Framework (Edition 50)"], "Fashion & Style": ["Fashion & Style: Outfit Ideas – Complete Beginner Guide", "Fashion & Style: Wardrobe Essentials – Step-by-Step Tutorial", "Fashion & Style: Seasonal Styling – Top Mistakes to Avoid", "Fashion & Style: Grooming – Pro Tips & Shortcuts", "Fashion & Style: Color Matching – Real Results & Case Study", "Fashion & Style: Outfit Ideas – Checklist for Fast Execution", "Fashion & Style: Wardrobe Essentials – What Nobody Tells You", "Fashion & Style: Seasonal Styling – Quick Action Plan", "Fashion & Style: Grooming – Smart Workflow Setup", "Fashion & Style: Color Matching – Proven Framework", "How to Master Outfit Ideas in Fashion & Style (Part 1)", "How to Master Wardrobe Essentials in Fashion & Style (Part 2)", "How to Master Seasonal Styling in Fashion & Style (Part 3)", "How to Master Grooming in Fashion & Style (Part 4)", "How to Master Color Matching in Fashion & Style (Part 5)", "How to Master Outfit Ideas in Fashion & Style (Part 6)", "How to Master Wardrobe Essentials in Fashion & Style (Part 7)", "How to Master Seasonal Styling in Fashion & Style (Part 8)", "How to Master Grooming in Fashion & Style (Part 9)", "How to Master Color Matching in Fashion & Style (Part 10)", "Fashion & Style Secret: Complete Beginner Guide for Outfit Ideas [21]", "Fashion & Style Secret: Step-by-Step Tutorial for Wardrobe Essentials [22]", "Fashion & Style Secret: Top Mistakes to Avoid for Seasonal Styling [23]", "Fashion & Style Secret: Pro Tips & Shortcuts for Grooming [24]", "Fashion & Style Secret: Real Results & Case Study for Color Matching [25]", "Fashion & Style Secret: Checklist for Fast Execution for Outfit Ideas [26]", "Fashion & Style Secret: What Nobody Tells You for Wardrobe Essentials [27]", "Fashion & Style Secret: Quick Action Plan for Seasonal Styling [28]", "Fashion & Style Secret: Smart Workflow Setup for Grooming [29]", "Fashion & Style Secret: Proven Framework for Color Matching [30]", "Best Outfit Ideas Strategies for Fashion & Style Creators – Idea", "Best Wardrobe Essentials Strategies for Fashion & Style Creators – Idea", "Best Seasonal Styling Strategies for Fashion & Style Creators – Idea", "Best Grooming Strategies for Fashion & Style Creators – Idea", "Best Color Matching Strategies for Fashion & Style Creators – Idea", "Best Outfit Ideas Strategies for Fashion & Style Creators – Idea", "Best Wardrobe Essentials Strategies for Fashion & Style Creators – Idea", "Best Seasonal Styling Strategies for Fashion & Style Creators – Idea", "Best Grooming Strategies for Fashion & Style Creators – Idea", "Best Color Matching Strategies for Fashion & Style Creators – Idea", "Fashion & Style Blueprint: Outfit Ideas & Complete Beginner Guide (Edition 41)", "Fashion & Style Blueprint: Wardrobe Essentials & Step-by-Step Tutorial (Edition 42)", "Fashion & Style Blueprint: Seasonal Styling & Top Mistakes to Avoid (Edition 43)", "Fashion & Style Blueprint: Grooming & Pro Tips & Shortcuts (Edition 44)", "Fashion & Style Blueprint: Color Matching & Real Results & Case Study (Edition 45)", "Fashion & Style Blueprint: Outfit Ideas & Checklist for Fast Execution (Edition 46)", "Fashion & Style Blueprint: Wardrobe Essentials & What Nobody Tells You (Edition 47)", "Fashion & Style Blueprint: Seasonal Styling & Quick Action Plan (Edition 48)", "Fashion & Style Blueprint: Grooming & Smart Workflow Setup (Edition 49)", "Fashion & Style Blueprint: Color Matching & Proven Framework (Edition 50)"], "Beauty & Skincare": ["Beauty & Skincare: Skincare Routine – Complete Beginner Guide", "Beauty & Skincare: Skin Barrier Care – Step-by-Step Tutorial", "Beauty & Skincare: Sun Protection – Top Mistakes to Avoid", "Beauty & Skincare: Natural Remedies – Pro Tips & Shortcuts", "Beauty & Skincare: Glow Tips – Real Results & Case Study", "Beauty & Skincare: Skincare Routine – Checklist for Fast Execution", "Beauty & Skincare: Skin Barrier Care – What Nobody Tells You", "Beauty & Skincare: Sun Protection – Quick Action Plan", "Beauty & Skincare: Natural Remedies – Smart Workflow Setup", "Beauty & Skincare: Glow Tips – Proven Framework", "How to Master Skincare Routine in Beauty & Skincare (Part 1)", "How to Master Skin Barrier Care in Beauty & Skincare (Part 2)", "How to Master Sun Protection in Beauty & Skincare (Part 3)", "How to Master Natural Remedies in Beauty & Skincare (Part 4)", "How to Master Glow Tips in Beauty & Skincare (Part 5)", "How to Master Skincare Routine in Beauty & Skincare (Part 6)", "How to Master Skin Barrier Care in Beauty & Skincare (Part 7)", "How to Master Sun Protection in Beauty & Skincare (Part 8)", "How to Master Natural Remedies in Beauty & Skincare (Part 9)", "How to Master Glow Tips in Beauty & Skincare (Part 10)", "Beauty & Skincare Secret: Complete Beginner Guide for Skincare Routine [21]", "Beauty & Skincare Secret: Step-by-Step Tutorial for Skin Barrier Care [22]", "Beauty & Skincare Secret: Top Mistakes to Avoid for Sun Protection [23]", "Beauty & Skincare Secret: Pro Tips & Shortcuts for Natural Remedies [24]", "Beauty & Skincare Secret: Real Results & Case Study for Glow Tips [25]", "Beauty & Skincare Secret: Checklist for Fast Execution for Skincare Routine [26]", "Beauty & Skincare Secret: What Nobody Tells You for Skin Barrier Care [27]", "Beauty & Skincare Secret: Quick Action Plan for Sun Protection [28]", "Beauty & Skincare Secret: Smart Workflow Setup for Natural Remedies [29]", "Beauty & Skincare Secret: Proven Framework for Glow Tips [30]", "Best Skincare Routine Strategies for Beauty & Skincare Creators – Idea", "Best Skin Barrier Care Strategies for Beauty & Skincare Creators – Idea", "Best Sun Protection Strategies for Beauty & Skincare Creators – Idea", "Best Natural Remedies Strategies for Beauty & Skincare Creators – Idea", "Best Glow Tips Strategies for Beauty & Skincare Creators – Idea", "Best Skincare Routine Strategies for Beauty & Skincare Creators – Idea", "Best Skin Barrier Care Strategies for Beauty & Skincare Creators – Idea", "Best Sun Protection Strategies for Beauty & Skincare Creators – Idea", "Best Natural Remedies Strategies for Beauty & Skincare Creators – Idea", "Best Glow Tips Strategies for Beauty & Skincare Creators – Idea", "Beauty & Skincare Blueprint: Skincare Routine & Complete Beginner Guide (Edition 41)", "Beauty & Skincare Blueprint: Skin Barrier Care & Step-by-Step Tutorial (Edition 42)", "Beauty & Skincare Blueprint: Sun Protection & Top Mistakes to Avoid (Edition 43)", "Beauty & Skincare Blueprint: Natural Remedies & Pro Tips & Shortcuts (Edition 44)", "Beauty & Skincare Blueprint: Glow Tips & Real Results & Case Study (Edition 45)", "Beauty & Skincare Blueprint: Skincare Routine & Checklist for Fast Execution (Edition 46)", "Beauty & Skincare Blueprint: Skin Barrier Care & What Nobody Tells You (Edition 47)", "Beauty & Skincare Blueprint: Sun Protection & Quick Action Plan (Edition 48)", "Beauty & Skincare Blueprint: Natural Remedies & Smart Workflow Setup (Edition 49)", "Beauty & Skincare Blueprint: Glow Tips & Proven Framework (Edition 50)"], "Automobile & Cars": ["Automobile & Cars: Car Review – Complete Beginner Guide", "Automobile & Cars: Mileage Tips – Step-by-Step Tutorial", "Automobile & Cars: Car Maintenance – Top Mistakes to Avoid", "Automobile & Cars: Driving Habits – Pro Tips & Shortcuts", "Automobile & Cars: Road Safety – Real Results & Case Study", "Automobile & Cars: Car Review – Checklist for Fast Execution", "Automobile & Cars: Mileage Tips – What Nobody Tells You", "Automobile & Cars: Car Maintenance – Quick Action Plan", "Automobile & Cars: Driving Habits – Smart Workflow Setup", "Automobile & Cars: Road Safety – Proven Framework", "How to Master Car Review in Automobile & Cars (Part 1)", "How to Master Mileage Tips in Automobile & Cars (Part 2)", "How to Master Car Maintenance in Automobile & Cars (Part 3)", "How to Master Driving Habits in Automobile & Cars (Part 4)", "How to Master Road Safety in Automobile & Cars (Part 5)", "How to Master Car Review in Automobile & Cars (Part 6)", "How to Master Mileage Tips in Automobile & Cars (Part 7)", "How to Master Car Maintenance in Automobile & Cars (Part 8)", "How to Master Driving Habits in Automobile & Cars (Part 9)", "How to Master Road Safety in Automobile & Cars (Part 10)", "Automobile & Cars Secret: Complete Beginner Guide for Car Review [21]", "Automobile & Cars Secret: Step-by-Step Tutorial for Mileage Tips [22]", "Automobile & Cars Secret: Top Mistakes to Avoid for Car Maintenance [23]", "Automobile & Cars Secret: Pro Tips & Shortcuts for Driving Habits [24]", "Automobile & Cars Secret: Real Results & Case Study for Road Safety [25]", "Automobile & Cars Secret: Checklist for Fast Execution for Car Review [26]", "Automobile & Cars Secret: What Nobody Tells You for Mileage Tips [27]", "Automobile & Cars Secret: Quick Action Plan for Car Maintenance [28]", "Automobile & Cars Secret: Smart Workflow Setup for Driving Habits [29]", "Automobile & Cars Secret: Proven Framework for Road Safety [30]", "Best Car Review Strategies for Automobile & Cars Creators – Idea", "Best Mileage Tips Strategies for Automobile & Cars Creators – Idea", "Best Car Maintenance Strategies for Automobile & Cars Creators – Idea", "Best Driving Habits Strategies for Automobile & Cars Creators – Idea", "Best Road Safety Strategies for Automobile & Cars Creators – Idea", "Best Car Review Strategies for Automobile & Cars Creators – Idea", "Best Mileage Tips Strategies for Automobile & Cars Creators – Idea", "Best Car Maintenance Strategies for Automobile & Cars Creators – Idea", "Best Driving Habits Strategies for Automobile & Cars Creators – Idea", "Best Road Safety Strategies for Automobile & Cars Creators – Idea", "Automobile & Cars Blueprint: Car Review & Complete Beginner Guide (Edition 41)", "Automobile & Cars Blueprint: Mileage Tips & Step-by-Step Tutorial (Edition 42)", "Automobile & Cars Blueprint: Car Maintenance & Top Mistakes to Avoid (Edition 43)", "Automobile & Cars Blueprint: Driving Habits & Pro Tips & Shortcuts (Edition 44)", "Automobile & Cars Blueprint: Road Safety & Real Results & Case Study (Edition 45)", "Automobile & Cars Blueprint: Car Review & Checklist for Fast Execution (Edition 46)", "Automobile & Cars Blueprint: Mileage Tips & What Nobody Tells You (Edition 47)", "Automobile & Cars Blueprint: Car Maintenance & Quick Action Plan (Edition 48)", "Automobile & Cars Blueprint: Driving Habits & Smart Workflow Setup (Edition 49)", "Automobile & Cars Blueprint: Road Safety & Proven Framework (Edition 50)"], "Bikes & Motorcycles": ["Bikes & Motorcycles: Bike Review – Complete Beginner Guide", "Bikes & Motorcycles: Riding Gear – Step-by-Step Tutorial", "Bikes & Motorcycles: Highway Safety – Top Mistakes to Avoid", "Bikes & Motorcycles: Bike Care – Pro Tips & Shortcuts", "Bikes & Motorcycles: Touring Tips – Real Results & Case Study", "Bikes & Motorcycles: Bike Review – Checklist for Fast Execution", "Bikes & Motorcycles: Riding Gear – What Nobody Tells You", "Bikes & Motorcycles: Highway Safety – Quick Action Plan", "Bikes & Motorcycles: Bike Care – Smart Workflow Setup", "Bikes & Motorcycles: Touring Tips – Proven Framework", "How to Master Bike Review in Bikes & Motorcycles (Part 1)", "How to Master Riding Gear in Bikes & Motorcycles (Part 2)", "How to Master Highway Safety in Bikes & Motorcycles (Part 3)", "How to Master Bike Care in Bikes & Motorcycles (Part 4)", "How to Master Touring Tips in Bikes & Motorcycles (Part 5)", "How to Master Bike Review in Bikes & Motorcycles (Part 6)", "How to Master Riding Gear in Bikes & Motorcycles (Part 7)", "How to Master Highway Safety in Bikes & Motorcycles (Part 8)", "How to Master Bike Care in Bikes & Motorcycles (Part 9)", "How to Master Touring Tips in Bikes & Motorcycles (Part 10)", "Bikes & Motorcycles Secret: Complete Beginner Guide for Bike Review [21]", "Bikes & Motorcycles Secret: Step-by-Step Tutorial for Riding Gear [22]", "Bikes & Motorcycles Secret: Top Mistakes to Avoid for Highway Safety [23]", "Bikes & Motorcycles Secret: Pro Tips & Shortcuts for Bike Care [24]", "Bikes & Motorcycles Secret: Real Results & Case Study for Touring Tips [25]", "Bikes & Motorcycles Secret: Checklist for Fast Execution for Bike Review [26]", "Bikes & Motorcycles Secret: What Nobody Tells You for Riding Gear [27]", "Bikes & Motorcycles Secret: Quick Action Plan for Highway Safety [28]", "Bikes & Motorcycles Secret: Smart Workflow Setup for Bike Care [29]", "Bikes & Motorcycles Secret: Proven Framework for Touring Tips [30]", "Best Bike Review Strategies for Bikes & Motorcycles Creators – Idea", "Best Riding Gear Strategies for Bikes & Motorcycles Creators – Idea", "Best Highway Safety Strategies for Bikes & Motorcycles Creators – Idea", "Best Bike Care Strategies for Bikes & Motorcycles Creators – Idea", "Best Touring Tips Strategies for Bikes & Motorcycles Creators – Idea", "Best Bike Review Strategies for Bikes & Motorcycles Creators – Idea", "Best Riding Gear Strategies for Bikes & Motorcycles Creators – Idea", "Best Highway Safety Strategies for Bikes & Motorcycles Creators – Idea", "Best Bike Care Strategies for Bikes & Motorcycles Creators – Idea", "Best Touring Tips Strategies for Bikes & Motorcycles Creators – Idea", "Bikes & Motorcycles Blueprint: Bike Review & Complete Beginner Guide (Edition 41)", "Bikes & Motorcycles Blueprint: Riding Gear & Step-by-Step Tutorial (Edition 42)", "Bikes & Motorcycles Blueprint: Highway Safety & Top Mistakes to Avoid (Edition 43)", "Bikes & Motorcycles Blueprint: Bike Care & Pro Tips & Shortcuts (Edition 44)", "Bikes & Motorcycles Blueprint: Touring Tips & Real Results & Case Study (Edition 45)", "Bikes & Motorcycles Blueprint: Bike Review & Checklist for Fast Execution (Edition 46)", "Bikes & Motorcycles Blueprint: Riding Gear & What Nobody Tells You (Edition 47)", "Bikes & Motorcycles Blueprint: Highway Safety & Quick Action Plan (Edition 48)", "Bikes & Motorcycles Blueprint: Bike Care & Smart Workflow Setup (Edition 49)", "Bikes & Motorcycles Blueprint: Touring Tips & Proven Framework (Edition 50)"], "Real Estate & Property": ["Real Estate & Property: Property Buying Guide – Complete Beginner Guide", "Real Estate & Property: Home Value – Step-by-Step Tutorial", "Real Estate & Property: Rental Yield – Top Mistakes to Avoid", "Real Estate & Property: Location Research – Pro Tips & Shortcuts", "Real Estate & Property: Legal Check – Real Results & Case Study", "Real Estate & Property: Property Buying Guide – Checklist for Fast Execution", "Real Estate & Property: Home Value – What Nobody Tells You", "Real Estate & Property: Rental Yield – Quick Action Plan", "Real Estate & Property: Location Research – Smart Workflow Setup", "Real Estate & Property: Legal Check – Proven Framework", "How to Master Property Buying Guide in Real Estate & Property (Part 1)", "How to Master Home Value in Real Estate & Property (Part 2)", "How to Master Rental Yield in Real Estate & Property (Part 3)", "How to Master Location Research in Real Estate & Property (Part 4)", "How to Master Legal Check in Real Estate & Property (Part 5)", "How to Master Property Buying Guide in Real Estate & Property (Part 6)", "How to Master Home Value in Real Estate & Property (Part 7)", "How to Master Rental Yield in Real Estate & Property (Part 8)", "How to Master Location Research in Real Estate & Property (Part 9)", "How to Master Legal Check in Real Estate & Property (Part 10)", "Real Estate & Property Secret: Complete Beginner Guide for Property Buying Guide [21]", "Real Estate & Property Secret: Step-by-Step Tutorial for Home Value [22]", "Real Estate & Property Secret: Top Mistakes to Avoid for Rental Yield [23]", "Real Estate & Property Secret: Pro Tips & Shortcuts for Location Research [24]", "Real Estate & Property Secret: Real Results & Case Study for Legal Check [25]", "Real Estate & Property Secret: Checklist for Fast Execution for Property Buying Guide [26]", "Real Estate & Property Secret: What Nobody Tells You for Home Value [27]", "Real Estate & Property Secret: Quick Action Plan for Rental Yield [28]", "Real Estate & Property Secret: Smart Workflow Setup for Location Research [29]", "Real Estate & Property Secret: Proven Framework for Legal Check [30]", "Best Property Buying Guide Strategies for Real Estate & Property Creators – Idea", "Best Home Value Strategies for Real Estate & Property Creators – Idea", "Best Rental Yield Strategies for Real Estate & Property Creators – Idea", "Best Location Research Strategies for Real Estate & Property Creators – Idea", "Best Legal Check Strategies for Real Estate & Property Creators – Idea", "Best Property Buying Guide Strategies for Real Estate & Property Creators – Idea", "Best Home Value Strategies for Real Estate & Property Creators – Idea", "Best Rental Yield Strategies for Real Estate & Property Creators – Idea", "Best Location Research Strategies for Real Estate & Property Creators – Idea", "Best Legal Check Strategies for Real Estate & Property Creators – Idea", "Real Estate & Property Blueprint: Property Buying Guide & Complete Beginner Guide (Edition 41)", "Real Estate & Property Blueprint: Home Value & Step-by-Step Tutorial (Edition 42)", "Real Estate & Property Blueprint: Rental Yield & Top Mistakes to Avoid (Edition 43)", "Real Estate & Property Blueprint: Location Research & Pro Tips & Shortcuts (Edition 44)", "Real Estate & Property Blueprint: Legal Check & Real Results & Case Study (Edition 45)", "Real Estate & Property Blueprint: Property Buying Guide & Checklist for Fast Execution (Edition 46)", "Real Estate & Property Blueprint: Home Value & What Nobody Tells You (Edition 47)", "Real Estate & Property Blueprint: Rental Yield & Quick Action Plan (Edition 48)", "Real Estate & Property Blueprint: Location Research & Smart Workflow Setup (Edition 49)", "Real Estate & Property Blueprint: Legal Check & Proven Framework (Edition 50)"], "Business & Startups": ["Business & Startups: Startup Ideas – Complete Beginner Guide", "Business & Startups: Customer Feedback – Step-by-Step Tutorial", "Business & Startups: Product Validation – Top Mistakes to Avoid", "Business & Startups: Scaling Up – Pro Tips & Shortcuts", "Business & Startups: Pitch Deck – Real Results & Case Study", "Business & Startups: Startup Ideas – Checklist for Fast Execution", "Business & Startups: Customer Feedback – What Nobody Tells You", "Business & Startups: Product Validation – Quick Action Plan", "Business & Startups: Scaling Up – Smart Workflow Setup", "Business & Startups: Pitch Deck – Proven Framework", "How to Master Startup Ideas in Business & Startups (Part 1)", "How to Master Customer Feedback in Business & Startups (Part 2)", "How to Master Product Validation in Business & Startups (Part 3)", "How to Master Scaling Up in Business & Startups (Part 4)", "How to Master Pitch Deck in Business & Startups (Part 5)", "How to Master Startup Ideas in Business & Startups (Part 6)", "How to Master Customer Feedback in Business & Startups (Part 7)", "How to Master Product Validation in Business & Startups (Part 8)", "How to Master Scaling Up in Business & Startups (Part 9)", "How to Master Pitch Deck in Business & Startups (Part 10)", "Business & Startups Secret: Complete Beginner Guide for Startup Ideas [21]", "Business & Startups Secret: Step-by-Step Tutorial for Customer Feedback [22]", "Business & Startups Secret: Top Mistakes to Avoid for Product Validation [23]", "Business & Startups Secret: Pro Tips & Shortcuts for Scaling Up [24]", "Business & Startups Secret: Real Results & Case Study for Pitch Deck [25]", "Business & Startups Secret: Checklist for Fast Execution for Startup Ideas [26]", "Business & Startups Secret: What Nobody Tells You for Customer Feedback [27]", "Business & Startups Secret: Quick Action Plan for Product Validation [28]", "Business & Startups Secret: Smart Workflow Setup for Scaling Up [29]", "Business & Startups Secret: Proven Framework for Pitch Deck [30]", "Best Startup Ideas Strategies for Business & Startups Creators – Idea", "Best Customer Feedback Strategies for Business & Startups Creators – Idea", "Best Product Validation Strategies for Business & Startups Creators – Idea", "Best Scaling Up Strategies for Business & Startups Creators – Idea", "Best Pitch Deck Strategies for Business & Startups Creators – Idea", "Best Startup Ideas Strategies for Business & Startups Creators – Idea", "Best Customer Feedback Strategies for Business & Startups Creators – Idea", "Best Product Validation Strategies for Business & Startups Creators – Idea", "Best Scaling Up Strategies for Business & Startups Creators – Idea", "Best Pitch Deck Strategies for Business & Startups Creators – Idea", "Business & Startups Blueprint: Startup Ideas & Complete Beginner Guide (Edition 41)", "Business & Startups Blueprint: Customer Feedback & Step-by-Step Tutorial (Edition 42)", "Business & Startups Blueprint: Product Validation & Top Mistakes to Avoid (Edition 43)", "Business & Startups Blueprint: Scaling Up & Pro Tips & Shortcuts (Edition 44)", "Business & Startups Blueprint: Pitch Deck & Real Results & Case Study (Edition 45)", "Business & Startups Blueprint: Startup Ideas & Checklist for Fast Execution (Edition 46)", "Business & Startups Blueprint: Customer Feedback & What Nobody Tells You (Edition 47)", "Business & Startups Blueprint: Product Validation & Quick Action Plan (Edition 48)", "Business & Startups Blueprint: Scaling Up & Smart Workflow Setup (Edition 49)", "Business & Startups Blueprint: Pitch Deck & Proven Framework (Edition 50)"], "E-Commerce & Dropshipping": ["E-Commerce & Dropshipping: Product Research – Complete Beginner Guide", "E-Commerce & Dropshipping: Store Conversion – Step-by-Step Tutorial", "E-Commerce & Dropshipping: Packaging Tips – Top Mistakes to Avoid", "E-Commerce & Dropshipping: Order Fulfillment – Pro Tips & Shortcuts", "E-Commerce & Dropshipping: Niche Selection – Real Results & Case Study", "E-Commerce & Dropshipping: Product Research – Checklist for Fast Execution", "E-Commerce & Dropshipping: Store Conversion – What Nobody Tells You", "E-Commerce & Dropshipping: Packaging Tips – Quick Action Plan", "E-Commerce & Dropshipping: Order Fulfillment – Smart Workflow Setup", "E-Commerce & Dropshipping: Niche Selection – Proven Framework", "How to Master Product Research in E-Commerce & Dropshipping (Part 1)", "How to Master Store Conversion in E-Commerce & Dropshipping (Part 2)", "How to Master Packaging Tips in E-Commerce & Dropshipping (Part 3)", "How to Master Order Fulfillment in E-Commerce & Dropshipping (Part 4)", "How to Master Niche Selection in E-Commerce & Dropshipping (Part 5)", "How to Master Product Research in E-Commerce & Dropshipping (Part 6)", "How to Master Store Conversion in E-Commerce & Dropshipping (Part 7)", "How to Master Packaging Tips in E-Commerce & Dropshipping (Part 8)", "How to Master Order Fulfillment in E-Commerce & Dropshipping (Part 9)", "How to Master Niche Selection in E-Commerce & Dropshipping (Part 10)", "E-Commerce & Dropshipping Secret: Complete Beginner Guide for Product Research [21]", "E-Commerce & Dropshipping Secret: Step-by-Step Tutorial for Store Conversion [22]", "E-Commerce & Dropshipping Secret: Top Mistakes to Avoid for Packaging Tips [23]", "E-Commerce & Dropshipping Secret: Pro Tips & Shortcuts for Order Fulfillment [24]", "E-Commerce & Dropshipping Secret: Real Results & Case Study for Niche Selection [25]", "E-Commerce & Dropshipping Secret: Checklist for Fast Execution for Product Research [26]", "E-Commerce & Dropshipping Secret: What Nobody Tells You for Store Conversion [27]", "E-Commerce & Dropshipping Secret: Quick Action Plan for Packaging Tips [28]", "E-Commerce & Dropshipping Secret: Smart Workflow Setup for Order Fulfillment [29]", "E-Commerce & Dropshipping Secret: Proven Framework for Niche Selection [30]", "Best Product Research Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Store Conversion Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Packaging Tips Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Order Fulfillment Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Niche Selection Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Product Research Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Store Conversion Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Packaging Tips Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Order Fulfillment Strategies for E-Commerce & Dropshipping Creators – Idea", "Best Niche Selection Strategies for E-Commerce & Dropshipping Creators – Idea", "E-Commerce & Dropshipping Blueprint: Product Research & Complete Beginner Guide (Edition 41)", "E-Commerce & Dropshipping Blueprint: Store Conversion & Step-by-Step Tutorial (Edition 42)", "E-Commerce & Dropshipping Blueprint: Packaging Tips & Top Mistakes to Avoid (Edition 43)", "E-Commerce & Dropshipping Blueprint: Order Fulfillment & Pro Tips & Shortcuts (Edition 44)", "E-Commerce & Dropshipping Blueprint: Niche Selection & Real Results & Case Study (Edition 45)", "E-Commerce & Dropshipping Blueprint: Product Research & Checklist for Fast Execution (Edition 46)", "E-Commerce & Dropshipping Blueprint: Store Conversion & What Nobody Tells You (Edition 47)", "E-Commerce & Dropshipping Blueprint: Packaging Tips & Quick Action Plan (Edition 48)", "E-Commerce & Dropshipping Blueprint: Order Fulfillment & Smart Workflow Setup (Edition 49)", "E-Commerce & Dropshipping Blueprint: Niche Selection & Proven Framework (Edition 50)"], "Crypto & Web3 Basics": ["Crypto & Web3 Basics: Blockchain Basics – Complete Beginner Guide", "Crypto & Web3 Basics: Wallet Security – Step-by-Step Tutorial", "Crypto & Web3 Basics: Market Cycles – Top Mistakes to Avoid", "Crypto & Web3 Basics: Web3 Concepts – Pro Tips & Shortcuts", "Crypto & Web3 Basics: Risk Management – Real Results & Case Study", "Crypto & Web3 Basics: Blockchain Basics – Checklist for Fast Execution", "Crypto & Web3 Basics: Wallet Security – What Nobody Tells You", "Crypto & Web3 Basics: Market Cycles – Quick Action Plan", "Crypto & Web3 Basics: Web3 Concepts – Smart Workflow Setup", "Crypto & Web3 Basics: Risk Management – Proven Framework", "How to Master Blockchain Basics in Crypto & Web3 Basics (Part 1)", "How to Master Wallet Security in Crypto & Web3 Basics (Part 2)", "How to Master Market Cycles in Crypto & Web3 Basics (Part 3)", "How to Master Web3 Concepts in Crypto & Web3 Basics (Part 4)", "How to Master Risk Management in Crypto & Web3 Basics (Part 5)", "How to Master Blockchain Basics in Crypto & Web3 Basics (Part 6)", "How to Master Wallet Security in Crypto & Web3 Basics (Part 7)", "How to Master Market Cycles in Crypto & Web3 Basics (Part 8)", "How to Master Web3 Concepts in Crypto & Web3 Basics (Part 9)", "How to Master Risk Management in Crypto & Web3 Basics (Part 10)", "Crypto & Web3 Basics Secret: Complete Beginner Guide for Blockchain Basics [21]", "Crypto & Web3 Basics Secret: Step-by-Step Tutorial for Wallet Security [22]", "Crypto & Web3 Basics Secret: Top Mistakes to Avoid for Market Cycles [23]", "Crypto & Web3 Basics Secret: Pro Tips & Shortcuts for Web3 Concepts [24]", "Crypto & Web3 Basics Secret: Real Results & Case Study for Risk Management [25]", "Crypto & Web3 Basics Secret: Checklist for Fast Execution for Blockchain Basics [26]", "Crypto & Web3 Basics Secret: What Nobody Tells You for Wallet Security [27]", "Crypto & Web3 Basics Secret: Quick Action Plan for Market Cycles [28]", "Crypto & Web3 Basics Secret: Smart Workflow Setup for Web3 Concepts [29]", "Crypto & Web3 Basics Secret: Proven Framework for Risk Management [30]", "Best Blockchain Basics Strategies for Crypto & Web3 Basics Creators – Idea", "Best Wallet Security Strategies for Crypto & Web3 Basics Creators – Idea", "Best Market Cycles Strategies for Crypto & Web3 Basics Creators – Idea", "Best Web3 Concepts Strategies for Crypto & Web3 Basics Creators – Idea", "Best Risk Management Strategies for Crypto & Web3 Basics Creators – Idea", "Best Blockchain Basics Strategies for Crypto & Web3 Basics Creators – Idea", "Best Wallet Security Strategies for Crypto & Web3 Basics Creators – Idea", "Best Market Cycles Strategies for Crypto & Web3 Basics Creators – Idea", "Best Web3 Concepts Strategies for Crypto & Web3 Basics Creators – Idea", "Best Risk Management Strategies for Crypto & Web3 Basics Creators – Idea", "Crypto & Web3 Basics Blueprint: Blockchain Basics & Complete Beginner Guide (Edition 41)", "Crypto & Web3 Basics Blueprint: Wallet Security & Step-by-Step Tutorial (Edition 42)", "Crypto & Web3 Basics Blueprint: Market Cycles & Top Mistakes to Avoid (Edition 43)", "Crypto & Web3 Basics Blueprint: Web3 Concepts & Pro Tips & Shortcuts (Edition 44)", "Crypto & Web3 Basics Blueprint: Risk Management & Real Results & Case Study (Edition 45)", "Crypto & Web3 Basics Blueprint: Blockchain Basics & Checklist for Fast Execution (Edition 46)", "Crypto & Web3 Basics Blueprint: Wallet Security & What Nobody Tells You (Edition 47)", "Crypto & Web3 Basics Blueprint: Market Cycles & Quick Action Plan (Edition 48)", "Crypto & Web3 Basics Blueprint: Web3 Concepts & Smart Workflow Setup (Edition 49)", "Crypto & Web3 Basics Blueprint: Risk Management & Proven Framework (Edition 50)"], "Science & Space": ["Science & Space: Space Exploration – Complete Beginner Guide", "Science & Space: Astronomy Facts – Step-by-Step Tutorial", "Science & Space: Physics Experiments – Top Mistakes to Avoid", "Science & Space: Science Discoveries – Pro Tips & Shortcuts", "Science & Space: Cosmos – Real Results & Case Study", "Science & Space: Space Exploration – Checklist for Fast Execution", "Science & Space: Astronomy Facts – What Nobody Tells You", "Science & Space: Physics Experiments – Quick Action Plan", "Science & Space: Science Discoveries – Smart Workflow Setup", "Science & Space: Cosmos – Proven Framework", "How to Master Space Exploration in Science & Space (Part 1)", "How to Master Astronomy Facts in Science & Space (Part 2)", "How to Master Physics Experiments in Science & Space (Part 3)", "How to Master Science Discoveries in Science & Space (Part 4)", "How to Master Cosmos in Science & Space (Part 5)", "How to Master Space Exploration in Science & Space (Part 6)", "How to Master Astronomy Facts in Science & Space (Part 7)", "How to Master Physics Experiments in Science & Space (Part 8)", "How to Master Science Discoveries in Science & Space (Part 9)", "How to Master Cosmos in Science & Space (Part 10)", "Science & Space Secret: Complete Beginner Guide for Space Exploration [21]", "Science & Space Secret: Step-by-Step Tutorial for Astronomy Facts [22]", "Science & Space Secret: Top Mistakes to Avoid for Physics Experiments [23]", "Science & Space Secret: Pro Tips & Shortcuts for Science Discoveries [24]", "Science & Space Secret: Real Results & Case Study for Cosmos [25]", "Science & Space Secret: Checklist for Fast Execution for Space Exploration [26]", "Science & Space Secret: What Nobody Tells You for Astronomy Facts [27]", "Science & Space Secret: Quick Action Plan for Physics Experiments [28]", "Science & Space Secret: Smart Workflow Setup for Science Discoveries [29]", "Science & Space Secret: Proven Framework for Cosmos [30]", "Best Space Exploration Strategies for Science & Space Creators – Idea", "Best Astronomy Facts Strategies for Science & Space Creators – Idea", "Best Physics Experiments Strategies for Science & Space Creators – Idea", "Best Science Discoveries Strategies for Science & Space Creators – Idea", "Best Cosmos Strategies for Science & Space Creators – Idea", "Best Space Exploration Strategies for Science & Space Creators – Idea", "Best Astronomy Facts Strategies for Science & Space Creators – Idea", "Best Physics Experiments Strategies for Science & Space Creators – Idea", "Best Science Discoveries Strategies for Science & Space Creators – Idea", "Best Cosmos Strategies for Science & Space Creators – Idea", "Science & Space Blueprint: Space Exploration & Complete Beginner Guide (Edition 41)", "Science & Space Blueprint: Astronomy Facts & Step-by-Step Tutorial (Edition 42)", "Science & Space Blueprint: Physics Experiments & Top Mistakes to Avoid (Edition 43)", "Science & Space Blueprint: Science Discoveries & Pro Tips & Shortcuts (Edition 44)", "Science & Space Blueprint: Cosmos & Real Results & Case Study (Edition 45)", "Science & Space Blueprint: Space Exploration & Checklist for Fast Execution (Edition 46)", "Science & Space Blueprint: Astronomy Facts & What Nobody Tells You (Edition 47)", "Science & Space Blueprint: Physics Experiments & Quick Action Plan (Edition 48)", "Science & Space Blueprint: Science Discoveries & Smart Workflow Setup (Edition 49)", "Science & Space Blueprint: Cosmos & Proven Framework (Edition 50)"], "History & Mysteries": ["History & Mysteries: Ancient History – Complete Beginner Guide", "History & Mysteries: Historical Events – Step-by-Step Tutorial", "History & Mysteries: Unsolved Mysteries – Top Mistakes to Avoid", "History & Mysteries: Civilization Stories – Pro Tips & Shortcuts", "History & Mysteries: Archives – Real Results & Case Study", "History & Mysteries: Ancient History – Checklist for Fast Execution", "History & Mysteries: Historical Events – What Nobody Tells You", "History & Mysteries: Unsolved Mysteries – Quick Action Plan", "History & Mysteries: Civilization Stories – Smart Workflow Setup", "History & Mysteries: Archives – Proven Framework", "How to Master Ancient History in History & Mysteries (Part 1)", "How to Master Historical Events in History & Mysteries (Part 2)", "How to Master Unsolved Mysteries in History & Mysteries (Part 3)", "How to Master Civilization Stories in History & Mysteries (Part 4)", "How to Master Archives in History & Mysteries (Part 5)", "How to Master Ancient History in History & Mysteries (Part 6)", "How to Master Historical Events in History & Mysteries (Part 7)", "How to Master Unsolved Mysteries in History & Mysteries (Part 8)", "How to Master Civilization Stories in History & Mysteries (Part 9)", "How to Master Archives in History & Mysteries (Part 10)", "History & Mysteries Secret: Complete Beginner Guide for Ancient History [21]", "History & Mysteries Secret: Step-by-Step Tutorial for Historical Events [22]", "History & Mysteries Secret: Top Mistakes to Avoid for Unsolved Mysteries [23]", "History & Mysteries Secret: Pro Tips & Shortcuts for Civilization Stories [24]", "History & Mysteries Secret: Real Results & Case Study for Archives [25]", "History & Mysteries Secret: Checklist for Fast Execution for Ancient History [26]", "History & Mysteries Secret: What Nobody Tells You for Historical Events [27]", "History & Mysteries Secret: Quick Action Plan for Unsolved Mysteries [28]", "History & Mysteries Secret: Smart Workflow Setup for Civilization Stories [29]", "History & Mysteries Secret: Proven Framework for Archives [30]", "Best Ancient History Strategies for History & Mysteries Creators – Idea", "Best Historical Events Strategies for History & Mysteries Creators – Idea", "Best Unsolved Mysteries Strategies for History & Mysteries Creators – Idea", "Best Civilization Stories Strategies for History & Mysteries Creators – Idea", "Best Archives Strategies for History & Mysteries Creators – Idea", "Best Ancient History Strategies for History & Mysteries Creators – Idea", "Best Historical Events Strategies for History & Mysteries Creators – Idea", "Best Unsolved Mysteries Strategies for History & Mysteries Creators – Idea", "Best Civilization Stories Strategies for History & Mysteries Creators – Idea", "Best Archives Strategies for History & Mysteries Creators – Idea", "History & Mysteries Blueprint: Ancient History & Complete Beginner Guide (Edition 41)", "History & Mysteries Blueprint: Historical Events & Step-by-Step Tutorial (Edition 42)", "History & Mysteries Blueprint: Unsolved Mysteries & Top Mistakes to Avoid (Edition 43)", "History & Mysteries Blueprint: Civilization Stories & Pro Tips & Shortcuts (Edition 44)", "History & Mysteries Blueprint: Archives & Real Results & Case Study (Edition 45)", "History & Mysteries Blueprint: Ancient History & Checklist for Fast Execution (Edition 46)", "History & Mysteries Blueprint: Historical Events & What Nobody Tells You (Edition 47)", "History & Mysteries Blueprint: Unsolved Mysteries & Quick Action Plan (Edition 48)", "History & Mysteries Blueprint: Civilization Stories & Smart Workflow Setup (Edition 49)", "History & Mysteries Blueprint: Archives & Proven Framework (Edition 50)"], "Book Summaries & Reading": ["Book Summaries & Reading: Book Takeaways – Complete Beginner Guide", "Book Summaries & Reading: Reading Habits – Step-by-Step Tutorial", "Book Summaries & Reading: Key Lessons – Top Mistakes to Avoid", "Book Summaries & Reading: Non-Fiction Notes – Pro Tips & Shortcuts", "Book Summaries & Reading: Mindset Books – Real Results & Case Study", "Book Summaries & Reading: Book Takeaways – Checklist for Fast Execution", "Book Summaries & Reading: Reading Habits – What Nobody Tells You", "Book Summaries & Reading: Key Lessons – Quick Action Plan", "Book Summaries & Reading: Non-Fiction Notes – Smart Workflow Setup", "Book Summaries & Reading: Mindset Books – Proven Framework", "How to Master Book Takeaways in Book Summaries & Reading (Part 1)", "How to Master Reading Habits in Book Summaries & Reading (Part 2)", "How to Master Key Lessons in Book Summaries & Reading (Part 3)", "How to Master Non-Fiction Notes in Book Summaries & Reading (Part 4)", "How to Master Mindset Books in Book Summaries & Reading (Part 5)", "How to Master Book Takeaways in Book Summaries & Reading (Part 6)", "How to Master Reading Habits in Book Summaries & Reading (Part 7)", "How to Master Key Lessons in Book Summaries & Reading (Part 8)", "How to Master Non-Fiction Notes in Book Summaries & Reading (Part 9)", "How to Master Mindset Books in Book Summaries & Reading (Part 10)", "Book Summaries & Reading Secret: Complete Beginner Guide for Book Takeaways [21]", "Book Summaries & Reading Secret: Step-by-Step Tutorial for Reading Habits [22]", "Book Summaries & Reading Secret: Top Mistakes to Avoid for Key Lessons [23]", "Book Summaries & Reading Secret: Pro Tips & Shortcuts for Non-Fiction Notes [24]", "Book Summaries & Reading Secret: Real Results & Case Study for Mindset Books [25]", "Book Summaries & Reading Secret: Checklist for Fast Execution for Book Takeaways [26]", "Book Summaries & Reading Secret: What Nobody Tells You for Reading Habits [27]", "Book Summaries & Reading Secret: Quick Action Plan for Key Lessons [28]", "Book Summaries & Reading Secret: Smart Workflow Setup for Non-Fiction Notes [29]", "Book Summaries & Reading Secret: Proven Framework for Mindset Books [30]", "Best Book Takeaways Strategies for Book Summaries & Reading Creators – Idea", "Best Reading Habits Strategies for Book Summaries & Reading Creators – Idea", "Best Key Lessons Strategies for Book Summaries & Reading Creators – Idea", "Best Non-Fiction Notes Strategies for Book Summaries & Reading Creators – Idea", "Best Mindset Books Strategies for Book Summaries & Reading Creators – Idea", "Best Book Takeaways Strategies for Book Summaries & Reading Creators – Idea", "Best Reading Habits Strategies for Book Summaries & Reading Creators – Idea", "Best Key Lessons Strategies for Book Summaries & Reading Creators – Idea", "Best Non-Fiction Notes Strategies for Book Summaries & Reading Creators – Idea", "Best Mindset Books Strategies for Book Summaries & Reading Creators – Idea", "Book Summaries & Reading Blueprint: Book Takeaways & Complete Beginner Guide (Edition 41)", "Book Summaries & Reading Blueprint: Reading Habits & Step-by-Step Tutorial (Edition 42)", "Book Summaries & Reading Blueprint: Key Lessons & Top Mistakes to Avoid (Edition 43)", "Book Summaries & Reading Blueprint: Non-Fiction Notes & Pro Tips & Shortcuts (Edition 44)", "Book Summaries & Reading Blueprint: Mindset Books & Real Results & Case Study (Edition 45)", "Book Summaries & Reading Blueprint: Book Takeaways & Checklist for Fast Execution (Edition 46)", "Book Summaries & Reading Blueprint: Reading Habits & What Nobody Tells You (Edition 47)", "Book Summaries & Reading Blueprint: Key Lessons & Quick Action Plan (Edition 48)", "Book Summaries & Reading Blueprint: Non-Fiction Notes & Smart Workflow Setup (Edition 49)", "Book Summaries & Reading Blueprint: Mindset Books & Proven Framework (Edition 50)"], "Music & Audio Production": ["Music & Audio Production: Beat Making – Complete Beginner Guide", "Music & Audio Production: Vocal Mixing – Step-by-Step Tutorial", "Music & Audio Production: Rhythm Patterns – Top Mistakes to Avoid", "Music & Audio Production: Audio Gear – Pro Tips & Shortcuts", "Music & Audio Production: Song Arrangement – Real Results & Case Study", "Music & Audio Production: Beat Making – Checklist for Fast Execution", "Music & Audio Production: Vocal Mixing – What Nobody Tells You", "Music & Audio Production: Rhythm Patterns – Quick Action Plan", "Music & Audio Production: Audio Gear – Smart Workflow Setup", "Music & Audio Production: Song Arrangement – Proven Framework", "How to Master Beat Making in Music & Audio Production (Part 1)", "How to Master Vocal Mixing in Music & Audio Production (Part 2)", "How to Master Rhythm Patterns in Music & Audio Production (Part 3)", "How to Master Audio Gear in Music & Audio Production (Part 4)", "How to Master Song Arrangement in Music & Audio Production (Part 5)", "How to Master Beat Making in Music & Audio Production (Part 6)", "How to Master Vocal Mixing in Music & Audio Production (Part 7)", "How to Master Rhythm Patterns in Music & Audio Production (Part 8)", "How to Master Audio Gear in Music & Audio Production (Part 9)", "How to Master Song Arrangement in Music & Audio Production (Part 10)", "Music & Audio Production Secret: Complete Beginner Guide for Beat Making [21]", "Music & Audio Production Secret: Step-by-Step Tutorial for Vocal Mixing [22]", "Music & Audio Production Secret: Top Mistakes to Avoid for Rhythm Patterns [23]", "Music & Audio Production Secret: Pro Tips & Shortcuts for Audio Gear [24]", "Music & Audio Production Secret: Real Results & Case Study for Song Arrangement [25]", "Music & Audio Production Secret: Checklist for Fast Execution for Beat Making [26]", "Music & Audio Production Secret: What Nobody Tells You for Vocal Mixing [27]", "Music & Audio Production Secret: Quick Action Plan for Rhythm Patterns [28]", "Music & Audio Production Secret: Smart Workflow Setup for Audio Gear [29]", "Music & Audio Production Secret: Proven Framework for Song Arrangement [30]", "Best Beat Making Strategies for Music & Audio Production Creators – Idea", "Best Vocal Mixing Strategies for Music & Audio Production Creators – Idea", "Best Rhythm Patterns Strategies for Music & Audio Production Creators – Idea", "Best Audio Gear Strategies for Music & Audio Production Creators – Idea", "Best Song Arrangement Strategies for Music & Audio Production Creators – Idea", "Best Beat Making Strategies for Music & Audio Production Creators – Idea", "Best Vocal Mixing Strategies for Music & Audio Production Creators – Idea", "Best Rhythm Patterns Strategies for Music & Audio Production Creators – Idea", "Best Audio Gear Strategies for Music & Audio Production Creators – Idea", "Best Song Arrangement Strategies for Music & Audio Production Creators – Idea", "Music & Audio Production Blueprint: Beat Making & Complete Beginner Guide (Edition 41)", "Music & Audio Production Blueprint: Vocal Mixing & Step-by-Step Tutorial (Edition 42)", "Music & Audio Production Blueprint: Rhythm Patterns & Top Mistakes to Avoid (Edition 43)", "Music & Audio Production Blueprint: Audio Gear & Pro Tips & Shortcuts (Edition 44)", "Music & Audio Production Blueprint: Song Arrangement & Real Results & Case Study (Edition 45)", "Music & Audio Production Blueprint: Beat Making & Checklist for Fast Execution (Edition 46)", "Music & Audio Production Blueprint: Vocal Mixing & What Nobody Tells You (Edition 47)", "Music & Audio Production Blueprint: Rhythm Patterns & Quick Action Plan (Edition 48)", "Music & Audio Production Blueprint: Audio Gear & Smart Workflow Setup (Edition 49)", "Music & Audio Production Blueprint: Song Arrangement & Proven Framework (Edition 50)"], "Art, Drawing & Illustration": ["Art, Drawing & Illustration: Sketching Basics – Complete Beginner Guide", "Art, Drawing & Illustration: Shading Techniques – Step-by-Step Tutorial", "Art, Drawing & Illustration: Digital Art – Top Mistakes to Avoid", "Art, Drawing & Illustration: Character Design – Pro Tips & Shortcuts", "Art, Drawing & Illustration: Color Theory – Real Results & Case Study", "Art, Drawing & Illustration: Sketching Basics – Checklist for Fast Execution", "Art, Drawing & Illustration: Shading Techniques – What Nobody Tells You", "Art, Drawing & Illustration: Digital Art – Quick Action Plan", "Art, Drawing & Illustration: Character Design – Smart Workflow Setup", "Art, Drawing & Illustration: Color Theory – Proven Framework", "How to Master Sketching Basics in Art, Drawing & Illustration (Part 1)", "How to Master Shading Techniques in Art, Drawing & Illustration (Part 2)", "How to Master Digital Art in Art, Drawing & Illustration (Part 3)", "How to Master Character Design in Art, Drawing & Illustration (Part 4)", "How to Master Color Theory in Art, Drawing & Illustration (Part 5)", "How to Master Sketching Basics in Art, Drawing & Illustration (Part 6)", "How to Master Shading Techniques in Art, Drawing & Illustration (Part 7)", "How to Master Digital Art in Art, Drawing & Illustration (Part 8)", "How to Master Character Design in Art, Drawing & Illustration (Part 9)", "How to Master Color Theory in Art, Drawing & Illustration (Part 10)", "Art, Drawing & Illustration Secret: Complete Beginner Guide for Sketching Basics [21]", "Art, Drawing & Illustration Secret: Step-by-Step Tutorial for Shading Techniques [22]", "Art, Drawing & Illustration Secret: Top Mistakes to Avoid for Digital Art [23]", "Art, Drawing & Illustration Secret: Pro Tips & Shortcuts for Character Design [24]", "Art, Drawing & Illustration Secret: Real Results & Case Study for Color Theory [25]", "Art, Drawing & Illustration Secret: Checklist for Fast Execution for Sketching Basics [26]", "Art, Drawing & Illustration Secret: What Nobody Tells You for Shading Techniques [27]", "Art, Drawing & Illustration Secret: Quick Action Plan for Digital Art [28]", "Art, Drawing & Illustration Secret: Smart Workflow Setup for Character Design [29]", "Art, Drawing & Illustration Secret: Proven Framework for Color Theory [30]", "Best Sketching Basics Strategies for Art, Drawing & Illustration Creators – Idea", "Best Shading Techniques Strategies for Art, Drawing & Illustration Creators – Idea", "Best Digital Art Strategies for Art, Drawing & Illustration Creators – Idea", "Best Character Design Strategies for Art, Drawing & Illustration Creators – Idea", "Best Color Theory Strategies for Art, Drawing & Illustration Creators – Idea", "Best Sketching Basics Strategies for Art, Drawing & Illustration Creators – Idea", "Best Shading Techniques Strategies for Art, Drawing & Illustration Creators – Idea", "Best Digital Art Strategies for Art, Drawing & Illustration Creators – Idea", "Best Character Design Strategies for Art, Drawing & Illustration Creators – Idea", "Best Color Theory Strategies for Art, Drawing & Illustration Creators – Idea", "Art, Drawing & Illustration Blueprint: Sketching Basics & Complete Beginner Guide (Edition 41)", "Art, Drawing & Illustration Blueprint: Shading Techniques & Step-by-Step Tutorial (Edition 42)", "Art, Drawing & Illustration Blueprint: Digital Art & Top Mistakes to Avoid (Edition 43)", "Art, Drawing & Illustration Blueprint: Character Design & Pro Tips & Shortcuts (Edition 44)", "Art, Drawing & Illustration Blueprint: Color Theory & Real Results & Case Study (Edition 45)", "Art, Drawing & Illustration Blueprint: Sketching Basics & Checklist for Fast Execution (Edition 46)", "Art, Drawing & Illustration Blueprint: Shading Techniques & What Nobody Tells You (Edition 47)", "Art, Drawing & Illustration Blueprint: Digital Art & Quick Action Plan (Edition 48)", "Art, Drawing & Illustration Blueprint: Character Design & Smart Workflow Setup (Edition 49)", "Art, Drawing & Illustration Blueprint: Color Theory & Proven Framework (Edition 50)"], "DIY & Crafts": ["DIY & Crafts: Home Diy – Complete Beginner Guide", "DIY & Crafts: Craft Projects – Step-by-Step Tutorial", "DIY & Crafts: Upcycling Ideas – Top Mistakes to Avoid", "DIY & Crafts: Tool Hacks – Pro Tips & Shortcuts", "DIY & Crafts: Handmade Decor – Real Results & Case Study", "DIY & Crafts: Home Diy – Checklist for Fast Execution", "DIY & Crafts: Craft Projects – What Nobody Tells You", "DIY & Crafts: Upcycling Ideas – Quick Action Plan", "DIY & Crafts: Tool Hacks – Smart Workflow Setup", "DIY & Crafts: Handmade Decor – Proven Framework", "How to Master Home Diy in DIY & Crafts (Part 1)", "How to Master Craft Projects in DIY & Crafts (Part 2)", "How to Master Upcycling Ideas in DIY & Crafts (Part 3)", "How to Master Tool Hacks in DIY & Crafts (Part 4)", "How to Master Handmade Decor in DIY & Crafts (Part 5)", "How to Master Home Diy in DIY & Crafts (Part 6)", "How to Master Craft Projects in DIY & Crafts (Part 7)", "How to Master Upcycling Ideas in DIY & Crafts (Part 8)", "How to Master Tool Hacks in DIY & Crafts (Part 9)", "How to Master Handmade Decor in DIY & Crafts (Part 10)", "DIY & Crafts Secret: Complete Beginner Guide for Home Diy [21]", "DIY & Crafts Secret: Step-by-Step Tutorial for Craft Projects [22]", "DIY & Crafts Secret: Top Mistakes to Avoid for Upcycling Ideas [23]", "DIY & Crafts Secret: Pro Tips & Shortcuts for Tool Hacks [24]", "DIY & Crafts Secret: Real Results & Case Study for Handmade Decor [25]", "DIY & Crafts Secret: Checklist for Fast Execution for Home Diy [26]", "DIY & Crafts Secret: What Nobody Tells You for Craft Projects [27]", "DIY & Crafts Secret: Quick Action Plan for Upcycling Ideas [28]", "DIY & Crafts Secret: Smart Workflow Setup for Tool Hacks [29]", "DIY & Crafts Secret: Proven Framework for Handmade Decor [30]", "Best Home Diy Strategies for DIY & Crafts Creators – Idea", "Best Craft Projects Strategies for DIY & Crafts Creators – Idea", "Best Upcycling Ideas Strategies for DIY & Crafts Creators – Idea", "Best Tool Hacks Strategies for DIY & Crafts Creators – Idea", "Best Handmade Decor Strategies for DIY & Crafts Creators – Idea", "Best Home Diy Strategies for DIY & Crafts Creators – Idea", "Best Craft Projects Strategies for DIY & Crafts Creators – Idea", "Best Upcycling Ideas Strategies for DIY & Crafts Creators – Idea", "Best Tool Hacks Strategies for DIY & Crafts Creators – Idea", "Best Handmade Decor Strategies for DIY & Crafts Creators – Idea", "DIY & Crafts Blueprint: Home Diy & Complete Beginner Guide (Edition 41)", "DIY & Crafts Blueprint: Craft Projects & Step-by-Step Tutorial (Edition 42)", "DIY & Crafts Blueprint: Upcycling Ideas & Top Mistakes to Avoid (Edition 43)", "DIY & Crafts Blueprint: Tool Hacks & Pro Tips & Shortcuts (Edition 44)", "DIY & Crafts Blueprint: Handmade Decor & Real Results & Case Study (Edition 45)", "DIY & Crafts Blueprint: Home Diy & Checklist for Fast Execution (Edition 46)", "DIY & Crafts Blueprint: Craft Projects & What Nobody Tells You (Edition 47)", "DIY & Crafts Blueprint: Upcycling Ideas & Quick Action Plan (Edition 48)", "DIY & Crafts Blueprint: Tool Hacks & Smart Workflow Setup (Edition 49)", "DIY & Crafts Blueprint: Handmade Decor & Proven Framework (Edition 50)"], "Gardening & Indoor Plants": ["Gardening & Indoor Plants: Indoor Plants – Complete Beginner Guide", "Gardening & Indoor Plants: Soil Care – Step-by-Step Tutorial", "Gardening & Indoor Plants: Watering Routine – Top Mistakes to Avoid", "Gardening & Indoor Plants: Balcony Garden – Pro Tips & Shortcuts", "Gardening & Indoor Plants: Plant Growth – Real Results & Case Study", "Gardening & Indoor Plants: Indoor Plants – Checklist for Fast Execution", "Gardening & Indoor Plants: Soil Care – What Nobody Tells You", "Gardening & Indoor Plants: Watering Routine – Quick Action Plan", "Gardening & Indoor Plants: Balcony Garden – Smart Workflow Setup", "Gardening & Indoor Plants: Plant Growth – Proven Framework", "How to Master Indoor Plants in Gardening & Indoor Plants (Part 1)", "How to Master Soil Care in Gardening & Indoor Plants (Part 2)", "How to Master Watering Routine in Gardening & Indoor Plants (Part 3)", "How to Master Balcony Garden in Gardening & Indoor Plants (Part 4)", "How to Master Plant Growth in Gardening & Indoor Plants (Part 5)", "How to Master Indoor Plants in Gardening & Indoor Plants (Part 6)", "How to Master Soil Care in Gardening & Indoor Plants (Part 7)", "How to Master Watering Routine in Gardening & Indoor Plants (Part 8)", "How to Master Balcony Garden in Gardening & Indoor Plants (Part 9)", "How to Master Plant Growth in Gardening & Indoor Plants (Part 10)", "Gardening & Indoor Plants Secret: Complete Beginner Guide for Indoor Plants [21]", "Gardening & Indoor Plants Secret: Step-by-Step Tutorial for Soil Care [22]", "Gardening & Indoor Plants Secret: Top Mistakes to Avoid for Watering Routine [23]", "Gardening & Indoor Plants Secret: Pro Tips & Shortcuts for Balcony Garden [24]", "Gardening & Indoor Plants Secret: Real Results & Case Study for Plant Growth [25]", "Gardening & Indoor Plants Secret: Checklist for Fast Execution for Indoor Plants [26]", "Gardening & Indoor Plants Secret: What Nobody Tells You for Soil Care [27]", "Gardening & Indoor Plants Secret: Quick Action Plan for Watering Routine [28]", "Gardening & Indoor Plants Secret: Smart Workflow Setup for Balcony Garden [29]", "Gardening & Indoor Plants Secret: Proven Framework for Plant Growth [30]", "Best Indoor Plants Strategies for Gardening & Indoor Plants Creators – Idea", "Best Soil Care Strategies for Gardening & Indoor Plants Creators – Idea", "Best Watering Routine Strategies for Gardening & Indoor Plants Creators – Idea", "Best Balcony Garden Strategies for Gardening & Indoor Plants Creators – Idea", "Best Plant Growth Strategies for Gardening & Indoor Plants Creators – Idea", "Best Indoor Plants Strategies for Gardening & Indoor Plants Creators – Idea", "Best Soil Care Strategies for Gardening & Indoor Plants Creators – Idea", "Best Watering Routine Strategies for Gardening & Indoor Plants Creators – Idea", "Best Balcony Garden Strategies for Gardening & Indoor Plants Creators – Idea", "Best Plant Growth Strategies for Gardening & Indoor Plants Creators – Idea", "Gardening & Indoor Plants Blueprint: Indoor Plants & Complete Beginner Guide (Edition 41)", "Gardening & Indoor Plants Blueprint: Soil Care & Step-by-Step Tutorial (Edition 42)", "Gardening & Indoor Plants Blueprint: Watering Routine & Top Mistakes to Avoid (Edition 43)", "Gardening & Indoor Plants Blueprint: Balcony Garden & Pro Tips & Shortcuts (Edition 44)", "Gardening & Indoor Plants Blueprint: Plant Growth & Real Results & Case Study (Edition 45)", "Gardening & Indoor Plants Blueprint: Indoor Plants & Checklist for Fast Execution (Edition 46)", "Gardening & Indoor Plants Blueprint: Soil Care & What Nobody Tells You (Edition 47)", "Gardening & Indoor Plants Blueprint: Watering Routine & Quick Action Plan (Edition 48)", "Gardening & Indoor Plants Blueprint: Balcony Garden & Smart Workflow Setup (Edition 49)", "Gardening & Indoor Plants Blueprint: Plant Growth & Proven Framework (Edition 50)"], "Pet Care & Animals": ["Pet Care & Animals: Dog Training – Complete Beginner Guide", "Pet Care & Animals: Cat Care – Step-by-Step Tutorial", "Pet Care & Animals: Pet Nutrition – Top Mistakes to Avoid", "Pet Care & Animals: Animal Behavior – Pro Tips & Shortcuts", "Pet Care & Animals: Pet Health – Real Results & Case Study", "Pet Care & Animals: Dog Training – Checklist for Fast Execution", "Pet Care & Animals: Cat Care – What Nobody Tells You", "Pet Care & Animals: Pet Nutrition – Quick Action Plan", "Pet Care & Animals: Animal Behavior – Smart Workflow Setup", "Pet Care & Animals: Pet Health – Proven Framework", "How to Master Dog Training in Pet Care & Animals (Part 1)", "How to Master Cat Care in Pet Care & Animals (Part 2)", "How to Master Pet Nutrition in Pet Care & Animals (Part 3)", "How to Master Animal Behavior in Pet Care & Animals (Part 4)", "How to Master Pet Health in Pet Care & Animals (Part 5)", "How to Master Dog Training in Pet Care & Animals (Part 6)", "How to Master Cat Care in Pet Care & Animals (Part 7)", "How to Master Pet Nutrition in Pet Care & Animals (Part 8)", "How to Master Animal Behavior in Pet Care & Animals (Part 9)", "How to Master Pet Health in Pet Care & Animals (Part 10)", "Pet Care & Animals Secret: Complete Beginner Guide for Dog Training [21]", "Pet Care & Animals Secret: Step-by-Step Tutorial for Cat Care [22]", "Pet Care & Animals Secret: Top Mistakes to Avoid for Pet Nutrition [23]", "Pet Care & Animals Secret: Pro Tips & Shortcuts for Animal Behavior [24]", "Pet Care & Animals Secret: Real Results & Case Study for Pet Health [25]", "Pet Care & Animals Secret: Checklist for Fast Execution for Dog Training [26]", "Pet Care & Animals Secret: What Nobody Tells You for Cat Care [27]", "Pet Care & Animals Secret: Quick Action Plan for Pet Nutrition [28]", "Pet Care & Animals Secret: Smart Workflow Setup for Animal Behavior [29]", "Pet Care & Animals Secret: Proven Framework for Pet Health [30]", "Best Dog Training Strategies for Pet Care & Animals Creators – Idea", "Best Cat Care Strategies for Pet Care & Animals Creators – Idea", "Best Pet Nutrition Strategies for Pet Care & Animals Creators – Idea", "Best Animal Behavior Strategies for Pet Care & Animals Creators – Idea", "Best Pet Health Strategies for Pet Care & Animals Creators – Idea", "Best Dog Training Strategies for Pet Care & Animals Creators – Idea", "Best Cat Care Strategies for Pet Care & Animals Creators – Idea", "Best Pet Nutrition Strategies for Pet Care & Animals Creators – Idea", "Best Animal Behavior Strategies for Pet Care & Animals Creators – Idea", "Best Pet Health Strategies for Pet Care & Animals Creators – Idea", "Pet Care & Animals Blueprint: Dog Training & Complete Beginner Guide (Edition 41)", "Pet Care & Animals Blueprint: Cat Care & Step-by-Step Tutorial (Edition 42)", "Pet Care & Animals Blueprint: Pet Nutrition & Top Mistakes to Avoid (Edition 43)", "Pet Care & Animals Blueprint: Animal Behavior & Pro Tips & Shortcuts (Edition 44)", "Pet Care & Animals Blueprint: Pet Health & Real Results & Case Study (Edition 45)", "Pet Care & Animals Blueprint: Dog Training & Checklist for Fast Execution (Edition 46)", "Pet Care & Animals Blueprint: Cat Care & What Nobody Tells You (Edition 47)", "Pet Care & Animals Blueprint: Pet Nutrition & Quick Action Plan (Edition 48)", "Pet Care & Animals Blueprint: Animal Behavior & Smart Workflow Setup (Edition 49)", "Pet Care & Animals Blueprint: Pet Health & Proven Framework (Edition 50)"], "Parenting & Family": ["Parenting & Family: Parenting Tips – Complete Beginner Guide", "Parenting & Family: Kids Activities – Step-by-Step Tutorial", "Parenting & Family: Family Bonding – Top Mistakes to Avoid", "Parenting & Family: Screen Balance – Pro Tips & Shortcuts", "Parenting & Family: Learning Games – Real Results & Case Study", "Parenting & Family: Parenting Tips – Checklist for Fast Execution", "Parenting & Family: Kids Activities – What Nobody Tells You", "Parenting & Family: Family Bonding – Quick Action Plan", "Parenting & Family: Screen Balance – Smart Workflow Setup", "Parenting & Family: Learning Games – Proven Framework", "How to Master Parenting Tips in Parenting & Family (Part 1)", "How to Master Kids Activities in Parenting & Family (Part 2)", "How to Master Family Bonding in Parenting & Family (Part 3)", "How to Master Screen Balance in Parenting & Family (Part 4)", "How to Master Learning Games in Parenting & Family (Part 5)", "How to Master Parenting Tips in Parenting & Family (Part 6)", "How to Master Kids Activities in Parenting & Family (Part 7)", "How to Master Family Bonding in Parenting & Family (Part 8)", "How to Master Screen Balance in Parenting & Family (Part 9)", "How to Master Learning Games in Parenting & Family (Part 10)", "Parenting & Family Secret: Complete Beginner Guide for Parenting Tips [21]", "Parenting & Family Secret: Step-by-Step Tutorial for Kids Activities [22]", "Parenting & Family Secret: Top Mistakes to Avoid for Family Bonding [23]", "Parenting & Family Secret: Pro Tips & Shortcuts for Screen Balance [24]", "Parenting & Family Secret: Real Results & Case Study for Learning Games [25]", "Parenting & Family Secret: Checklist for Fast Execution for Parenting Tips [26]", "Parenting & Family Secret: What Nobody Tells You for Kids Activities [27]", "Parenting & Family Secret: Quick Action Plan for Family Bonding [28]", "Parenting & Family Secret: Smart Workflow Setup for Screen Balance [29]", "Parenting & Family Secret: Proven Framework for Learning Games [30]", "Best Parenting Tips Strategies for Parenting & Family Creators – Idea", "Best Kids Activities Strategies for Parenting & Family Creators – Idea", "Best Family Bonding Strategies for Parenting & Family Creators – Idea", "Best Screen Balance Strategies for Parenting & Family Creators – Idea", "Best Learning Games Strategies for Parenting & Family Creators – Idea", "Best Parenting Tips Strategies for Parenting & Family Creators – Idea", "Best Kids Activities Strategies for Parenting & Family Creators – Idea", "Best Family Bonding Strategies for Parenting & Family Creators – Idea", "Best Screen Balance Strategies for Parenting & Family Creators – Idea", "Best Learning Games Strategies for Parenting & Family Creators – Idea", "Parenting & Family Blueprint: Parenting Tips & Complete Beginner Guide (Edition 41)", "Parenting & Family Blueprint: Kids Activities & Step-by-Step Tutorial (Edition 42)", "Parenting & Family Blueprint: Family Bonding & Top Mistakes to Avoid (Edition 43)", "Parenting & Family Blueprint: Screen Balance & Pro Tips & Shortcuts (Edition 44)", "Parenting & Family Blueprint: Learning Games & Real Results & Case Study (Edition 45)", "Parenting & Family Blueprint: Parenting Tips & Checklist for Fast Execution (Edition 46)", "Parenting & Family Blueprint: Kids Activities & What Nobody Tells You (Edition 47)", "Parenting & Family Blueprint: Family Bonding & Quick Action Plan (Edition 48)", "Parenting & Family Blueprint: Screen Balance & Smart Workflow Setup (Edition 49)", "Parenting & Family Blueprint: Learning Games & Proven Framework (Edition 50)"], "Relationships & Communication": ["Relationships & Communication: Active Listening – Complete Beginner Guide", "Relationships & Communication: Conflict Resolution – Step-by-Step Tutorial", "Relationships & Communication: Healthy Boundaries – Top Mistakes to Avoid", "Relationships & Communication: Empathy – Pro Tips & Shortcuts", "Relationships & Communication: Team Talk – Real Results & Case Study", "Relationships & Communication: Active Listening – Checklist for Fast Execution", "Relationships & Communication: Conflict Resolution – What Nobody Tells You", "Relationships & Communication: Healthy Boundaries – Quick Action Plan", "Relationships & Communication: Empathy – Smart Workflow Setup", "Relationships & Communication: Team Talk – Proven Framework", "How to Master Active Listening in Relationships & Communication (Part 1)", "How to Master Conflict Resolution in Relationships & Communication (Part 2)", "How to Master Healthy Boundaries in Relationships & Communication (Part 3)", "How to Master Empathy in Relationships & Communication (Part 4)", "How to Master Team Talk in Relationships & Communication (Part 5)", "How to Master Active Listening in Relationships & Communication (Part 6)", "How to Master Conflict Resolution in Relationships & Communication (Part 7)", "How to Master Healthy Boundaries in Relationships & Communication (Part 8)", "How to Master Empathy in Relationships & Communication (Part 9)", "How to Master Team Talk in Relationships & Communication (Part 10)", "Relationships & Communication Secret: Complete Beginner Guide for Active Listening [21]", "Relationships & Communication Secret: Step-by-Step Tutorial for Conflict Resolution [22]", "Relationships & Communication Secret: Top Mistakes to Avoid for Healthy Boundaries [23]", "Relationships & Communication Secret: Pro Tips & Shortcuts for Empathy [24]", "Relationships & Communication Secret: Real Results & Case Study for Team Talk [25]", "Relationships & Communication Secret: Checklist for Fast Execution for Active Listening [26]", "Relationships & Communication Secret: What Nobody Tells You for Conflict Resolution [27]", "Relationships & Communication Secret: Quick Action Plan for Healthy Boundaries [28]", "Relationships & Communication Secret: Smart Workflow Setup for Empathy [29]", "Relationships & Communication Secret: Proven Framework for Team Talk [30]", "Best Active Listening Strategies for Relationships & Communication Creators – Idea", "Best Conflict Resolution Strategies for Relationships & Communication Creators – Idea", "Best Healthy Boundaries Strategies for Relationships & Communication Creators – Idea", "Best Empathy Strategies for Relationships & Communication Creators – Idea", "Best Team Talk Strategies for Relationships & Communication Creators – Idea", "Best Active Listening Strategies for Relationships & Communication Creators – Idea", "Best Conflict Resolution Strategies for Relationships & Communication Creators – Idea", "Best Healthy Boundaries Strategies for Relationships & Communication Creators – Idea", "Best Empathy Strategies for Relationships & Communication Creators – Idea", "Best Team Talk Strategies for Relationships & Communication Creators – Idea", "Relationships & Communication Blueprint: Active Listening & Complete Beginner Guide (Edition 41)", "Relationships & Communication Blueprint: Conflict Resolution & Step-by-Step Tutorial (Edition 42)", "Relationships & Communication Blueprint: Healthy Boundaries & Top Mistakes to Avoid (Edition 43)", "Relationships & Communication Blueprint: Empathy & Pro Tips & Shortcuts (Edition 44)", "Relationships & Communication Blueprint: Team Talk & Real Results & Case Study (Edition 45)", "Relationships & Communication Blueprint: Active Listening & Checklist for Fast Execution (Edition 46)", "Relationships & Communication Blueprint: Conflict Resolution & What Nobody Tells You (Edition 47)", "Relationships & Communication Blueprint: Healthy Boundaries & Quick Action Plan (Edition 48)", "Relationships & Communication Blueprint: Empathy & Smart Workflow Setup (Edition 49)", "Relationships & Communication Blueprint: Team Talk & Proven Framework (Edition 50)"], "Career & Job Interviews": ["Career & Job Interviews: Resume Tips – Complete Beginner Guide", "Career & Job Interviews: Interview Prep – Step-by-Step Tutorial", "Career & Job Interviews: Skill Building – Top Mistakes to Avoid", "Career & Job Interviews: Career Switch – Pro Tips & Shortcuts", "Career & Job Interviews: Workplace Growth – Real Results & Case Study", "Career & Job Interviews: Resume Tips – Checklist for Fast Execution", "Career & Job Interviews: Interview Prep – What Nobody Tells You", "Career & Job Interviews: Skill Building – Quick Action Plan", "Career & Job Interviews: Career Switch – Smart Workflow Setup", "Career & Job Interviews: Workplace Growth – Proven Framework", "How to Master Resume Tips in Career & Job Interviews (Part 1)", "How to Master Interview Prep in Career & Job Interviews (Part 2)", "How to Master Skill Building in Career & Job Interviews (Part 3)", "How to Master Career Switch in Career & Job Interviews (Part 4)", "How to Master Workplace Growth in Career & Job Interviews (Part 5)", "How to Master Resume Tips in Career & Job Interviews (Part 6)", "How to Master Interview Prep in Career & Job Interviews (Part 7)", "How to Master Skill Building in Career & Job Interviews (Part 8)", "How to Master Career Switch in Career & Job Interviews (Part 9)", "How to Master Workplace Growth in Career & Job Interviews (Part 10)", "Career & Job Interviews Secret: Complete Beginner Guide for Resume Tips [21]", "Career & Job Interviews Secret: Step-by-Step Tutorial for Interview Prep [22]", "Career & Job Interviews Secret: Top Mistakes to Avoid for Skill Building [23]", "Career & Job Interviews Secret: Pro Tips & Shortcuts for Career Switch [24]", "Career & Job Interviews Secret: Real Results & Case Study for Workplace Growth [25]", "Career & Job Interviews Secret: Checklist for Fast Execution for Resume Tips [26]", "Career & Job Interviews Secret: What Nobody Tells You for Interview Prep [27]", "Career & Job Interviews Secret: Quick Action Plan for Skill Building [28]", "Career & Job Interviews Secret: Smart Workflow Setup for Career Switch [29]", "Career & Job Interviews Secret: Proven Framework for Workplace Growth [30]", "Best Resume Tips Strategies for Career & Job Interviews Creators – Idea", "Best Interview Prep Strategies for Career & Job Interviews Creators – Idea", "Best Skill Building Strategies for Career & Job Interviews Creators – Idea", "Best Career Switch Strategies for Career & Job Interviews Creators – Idea", "Best Workplace Growth Strategies for Career & Job Interviews Creators – Idea", "Best Resume Tips Strategies for Career & Job Interviews Creators – Idea", "Best Interview Prep Strategies for Career & Job Interviews Creators – Idea", "Best Skill Building Strategies for Career & Job Interviews Creators – Idea", "Best Career Switch Strategies for Career & Job Interviews Creators – Idea", "Best Workplace Growth Strategies for Career & Job Interviews Creators – Idea", "Career & Job Interviews Blueprint: Resume Tips & Complete Beginner Guide (Edition 41)", "Career & Job Interviews Blueprint: Interview Prep & Step-by-Step Tutorial (Edition 42)", "Career & Job Interviews Blueprint: Skill Building & Top Mistakes to Avoid (Edition 43)", "Career & Job Interviews Blueprint: Career Switch & Pro Tips & Shortcuts (Edition 44)", "Career & Job Interviews Blueprint: Workplace Growth & Real Results & Case Study (Edition 45)", "Career & Job Interviews Blueprint: Resume Tips & Checklist for Fast Execution (Edition 46)", "Career & Job Interviews Blueprint: Interview Prep & What Nobody Tells You (Edition 47)", "Career & Job Interviews Blueprint: Skill Building & Quick Action Plan (Edition 48)", "Career & Job Interviews Blueprint: Career Switch & Smart Workflow Setup (Edition 49)", "Career & Job Interviews Blueprint: Workplace Growth & Proven Framework (Edition 50)"], "Productivity & Time Management": ["Productivity & Time Management: Time Blocking – Complete Beginner Guide", "Productivity & Time Management: Task Prioritization – Step-by-Step Tutorial", "Productivity & Time Management: Deep Work – Top Mistakes to Avoid", "Productivity & Time Management: Habit Tracking – Pro Tips & Shortcuts", "Productivity & Time Management: Clutter Free – Real Results & Case Study", "Productivity & Time Management: Time Blocking – Checklist for Fast Execution", "Productivity & Time Management: Task Prioritization – What Nobody Tells You", "Productivity & Time Management: Deep Work – Quick Action Plan", "Productivity & Time Management: Habit Tracking – Smart Workflow Setup", "Productivity & Time Management: Clutter Free – Proven Framework", "How to Master Time Blocking in Productivity & Time Management (Part 1)", "How to Master Task Prioritization in Productivity & Time Management (Part 2)", "How to Master Deep Work in Productivity & Time Management (Part 3)", "How to Master Habit Tracking in Productivity & Time Management (Part 4)", "How to Master Clutter Free in Productivity & Time Management (Part 5)", "How to Master Time Blocking in Productivity & Time Management (Part 6)", "How to Master Task Prioritization in Productivity & Time Management (Part 7)", "How to Master Deep Work in Productivity & Time Management (Part 8)", "How to Master Habit Tracking in Productivity & Time Management (Part 9)", "How to Master Clutter Free in Productivity & Time Management (Part 10)", "Productivity & Time Management Secret: Complete Beginner Guide for Time Blocking [21]", "Productivity & Time Management Secret: Step-by-Step Tutorial for Task Prioritization [22]", "Productivity & Time Management Secret: Top Mistakes to Avoid for Deep Work [23]", "Productivity & Time Management Secret: Pro Tips & Shortcuts for Habit Tracking [24]", "Productivity & Time Management Secret: Real Results & Case Study for Clutter Free [25]", "Productivity & Time Management Secret: Checklist for Fast Execution for Time Blocking [26]", "Productivity & Time Management Secret: What Nobody Tells You for Task Prioritization [27]", "Productivity & Time Management Secret: Quick Action Plan for Deep Work [28]", "Productivity & Time Management Secret: Smart Workflow Setup for Habit Tracking [29]", "Productivity & Time Management Secret: Proven Framework for Clutter Free [30]", "Best Time Blocking Strategies for Productivity & Time Management Creators – Idea", "Best Task Prioritization Strategies for Productivity & Time Management Creators – Idea", "Best Deep Work Strategies for Productivity & Time Management Creators – Idea", "Best Habit Tracking Strategies for Productivity & Time Management Creators – Idea", "Best Clutter Free Strategies for Productivity & Time Management Creators – Idea", "Best Time Blocking Strategies for Productivity & Time Management Creators – Idea", "Best Task Prioritization Strategies for Productivity & Time Management Creators – Idea", "Best Deep Work Strategies for Productivity & Time Management Creators – Idea", "Best Habit Tracking Strategies for Productivity & Time Management Creators – Idea", "Best Clutter Free Strategies for Productivity & Time Management Creators – Idea", "Productivity & Time Management Blueprint: Time Blocking & Complete Beginner Guide (Edition 41)", "Productivity & Time Management Blueprint: Task Prioritization & Step-by-Step Tutorial (Edition 42)", "Productivity & Time Management Blueprint: Deep Work & Top Mistakes to Avoid (Edition 43)", "Productivity & Time Management Blueprint: Habit Tracking & Pro Tips & Shortcuts (Edition 44)", "Productivity & Time Management Blueprint: Clutter Free & Real Results & Case Study (Edition 45)", "Productivity & Time Management Blueprint: Time Blocking & Checklist for Fast Execution (Edition 46)", "Productivity & Time Management Blueprint: Task Prioritization & What Nobody Tells You (Edition 47)", "Productivity & Time Management Blueprint: Deep Work & Quick Action Plan (Edition 48)", "Productivity & Time Management Blueprint: Habit Tracking & Smart Workflow Setup (Edition 49)", "Productivity & Time Management Blueprint: Clutter Free & Proven Framework (Edition 50)"], "Psychology & Human Behavior": ["Psychology & Human Behavior: Decision Making – Complete Beginner Guide", "Psychology & Human Behavior: Cognitive Bias – Step-by-Step Tutorial", "Psychology & Human Behavior: Habit Loop – Top Mistakes to Avoid", "Psychology & Human Behavior: Body Language – Pro Tips & Shortcuts", "Psychology & Human Behavior: Social Dynamics – Real Results & Case Study", "Psychology & Human Behavior: Decision Making – Checklist for Fast Execution", "Psychology & Human Behavior: Cognitive Bias – What Nobody Tells You", "Psychology & Human Behavior: Habit Loop – Quick Action Plan", "Psychology & Human Behavior: Body Language – Smart Workflow Setup", "Psychology & Human Behavior: Social Dynamics – Proven Framework", "How to Master Decision Making in Psychology & Human Behavior (Part 1)", "How to Master Cognitive Bias in Psychology & Human Behavior (Part 2)", "How to Master Habit Loop in Psychology & Human Behavior (Part 3)", "How to Master Body Language in Psychology & Human Behavior (Part 4)", "How to Master Social Dynamics in Psychology & Human Behavior (Part 5)", "How to Master Decision Making in Psychology & Human Behavior (Part 6)", "How to Master Cognitive Bias in Psychology & Human Behavior (Part 7)", "How to Master Habit Loop in Psychology & Human Behavior (Part 8)", "How to Master Body Language in Psychology & Human Behavior (Part 9)", "How to Master Social Dynamics in Psychology & Human Behavior (Part 10)", "Psychology & Human Behavior Secret: Complete Beginner Guide for Decision Making [21]", "Psychology & Human Behavior Secret: Step-by-Step Tutorial for Cognitive Bias [22]", "Psychology & Human Behavior Secret: Top Mistakes to Avoid for Habit Loop [23]", "Psychology & Human Behavior Secret: Pro Tips & Shortcuts for Body Language [24]", "Psychology & Human Behavior Secret: Real Results & Case Study for Social Dynamics [25]", "Psychology & Human Behavior Secret: Checklist for Fast Execution for Decision Making [26]", "Psychology & Human Behavior Secret: What Nobody Tells You for Cognitive Bias [27]", "Psychology & Human Behavior Secret: Quick Action Plan for Habit Loop [28]", "Psychology & Human Behavior Secret: Smart Workflow Setup for Body Language [29]", "Psychology & Human Behavior Secret: Proven Framework for Social Dynamics [30]", "Best Decision Making Strategies for Psychology & Human Behavior Creators – Idea", "Best Cognitive Bias Strategies for Psychology & Human Behavior Creators – Idea", "Best Habit Loop Strategies for Psychology & Human Behavior Creators – Idea", "Best Body Language Strategies for Psychology & Human Behavior Creators – Idea", "Best Social Dynamics Strategies for Psychology & Human Behavior Creators – Idea", "Best Decision Making Strategies for Psychology & Human Behavior Creators – Idea", "Best Cognitive Bias Strategies for Psychology & Human Behavior Creators – Idea", "Best Habit Loop Strategies for Psychology & Human Behavior Creators – Idea", "Best Body Language Strategies for Psychology & Human Behavior Creators – Idea", "Best Social Dynamics Strategies for Psychology & Human Behavior Creators – Idea", "Psychology & Human Behavior Blueprint: Decision Making & Complete Beginner Guide (Edition 41)", "Psychology & Human Behavior Blueprint: Cognitive Bias & Step-by-Step Tutorial (Edition 42)", "Psychology & Human Behavior Blueprint: Habit Loop & Top Mistakes to Avoid (Edition 43)", "Psychology & Human Behavior Blueprint: Body Language & Pro Tips & Shortcuts (Edition 44)", "Psychology & Human Behavior Blueprint: Social Dynamics & Real Results & Case Study (Edition 45)", "Psychology & Human Behavior Blueprint: Decision Making & Checklist for Fast Execution (Edition 46)", "Psychology & Human Behavior Blueprint: Cognitive Bias & What Nobody Tells You (Edition 47)", "Psychology & Human Behavior Blueprint: Habit Loop & Quick Action Plan (Edition 48)", "Psychology & Human Behavior Blueprint: Body Language & Smart Workflow Setup (Edition 49)", "Psychology & Human Behavior Blueprint: Social Dynamics & Proven Framework (Edition 50)"], "Finance News & Economy": ["Finance News & Economy: Inflation Impact – Complete Beginner Guide", "Finance News & Economy: Interest Rates – Step-by-Step Tutorial", "Finance News & Economy: Global Trade – Top Mistakes to Avoid", "Finance News & Economy: Market Trends – Pro Tips & Shortcuts", "Finance News & Economy: Economic Shifts – Real Results & Case Study", "Finance News & Economy: Inflation Impact – Checklist for Fast Execution", "Finance News & Economy: Interest Rates – What Nobody Tells You", "Finance News & Economy: Global Trade – Quick Action Plan", "Finance News & Economy: Market Trends – Smart Workflow Setup", "Finance News & Economy: Economic Shifts – Proven Framework", "How to Master Inflation Impact in Finance News & Economy (Part 1)", "How to Master Interest Rates in Finance News & Economy (Part 2)", "How to Master Global Trade in Finance News & Economy (Part 3)", "How to Master Market Trends in Finance News & Economy (Part 4)", "How to Master Economic Shifts in Finance News & Economy (Part 5)", "How to Master Inflation Impact in Finance News & Economy (Part 6)", "How to Master Interest Rates in Finance News & Economy (Part 7)", "How to Master Global Trade in Finance News & Economy (Part 8)", "How to Master Market Trends in Finance News & Economy (Part 9)", "How to Master Economic Shifts in Finance News & Economy (Part 10)", "Finance News & Economy Secret: Complete Beginner Guide for Inflation Impact [21]", "Finance News & Economy Secret: Step-by-Step Tutorial for Interest Rates [22]", "Finance News & Economy Secret: Top Mistakes to Avoid for Global Trade [23]", "Finance News & Economy Secret: Pro Tips & Shortcuts for Market Trends [24]", "Finance News & Economy Secret: Real Results & Case Study for Economic Shifts [25]", "Finance News & Economy Secret: Checklist for Fast Execution for Inflation Impact [26]", "Finance News & Economy Secret: What Nobody Tells You for Interest Rates [27]", "Finance News & Economy Secret: Quick Action Plan for Global Trade [28]", "Finance News & Economy Secret: Smart Workflow Setup for Market Trends [29]", "Finance News & Economy Secret: Proven Framework for Economic Shifts [30]", "Best Inflation Impact Strategies for Finance News & Economy Creators – Idea", "Best Interest Rates Strategies for Finance News & Economy Creators – Idea", "Best Global Trade Strategies for Finance News & Economy Creators – Idea", "Best Market Trends Strategies for Finance News & Economy Creators – Idea", "Best Economic Shifts Strategies for Finance News & Economy Creators – Idea", "Best Inflation Impact Strategies for Finance News & Economy Creators – Idea", "Best Interest Rates Strategies for Finance News & Economy Creators – Idea", "Best Global Trade Strategies for Finance News & Economy Creators – Idea", "Best Market Trends Strategies for Finance News & Economy Creators – Idea", "Best Economic Shifts Strategies for Finance News & Economy Creators – Idea", "Finance News & Economy Blueprint: Inflation Impact & Complete Beginner Guide (Edition 41)", "Finance News & Economy Blueprint: Interest Rates & Step-by-Step Tutorial (Edition 42)", "Finance News & Economy Blueprint: Global Trade & Top Mistakes to Avoid (Edition 43)", "Finance News & Economy Blueprint: Market Trends & Pro Tips & Shortcuts (Edition 44)", "Finance News & Economy Blueprint: Economic Shifts & Real Results & Case Study (Edition 45)", "Finance News & Economy Blueprint: Inflation Impact & Checklist for Fast Execution (Edition 46)", "Finance News & Economy Blueprint: Interest Rates & What Nobody Tells You (Edition 47)", "Finance News & Economy Blueprint: Global Trade & Quick Action Plan (Edition 48)", "Finance News & Economy Blueprint: Market Trends & Smart Workflow Setup (Edition 49)", "Finance News & Economy Blueprint: Economic Shifts & Proven Framework (Edition 50)"], "Cricket & Sports Analysis": ["Cricket & Sports Analysis: Match Analysis – Complete Beginner Guide", "Cricket & Sports Analysis: Player Form – Step-by-Step Tutorial", "Cricket & Sports Analysis: Strategy Breakdown – Top Mistakes to Avoid", "Cricket & Sports Analysis: Pitch Report – Pro Tips & Shortcuts", "Cricket & Sports Analysis: Sports News – Real Results & Case Study", "Cricket & Sports Analysis: Match Analysis – Checklist for Fast Execution", "Cricket & Sports Analysis: Player Form – What Nobody Tells You", "Cricket & Sports Analysis: Strategy Breakdown – Quick Action Plan", "Cricket & Sports Analysis: Pitch Report – Smart Workflow Setup", "Cricket & Sports Analysis: Sports News – Proven Framework", "How to Master Match Analysis in Cricket & Sports Analysis (Part 1)", "How to Master Player Form in Cricket & Sports Analysis (Part 2)", "How to Master Strategy Breakdown in Cricket & Sports Analysis (Part 3)", "How to Master Pitch Report in Cricket & Sports Analysis (Part 4)", "How to Master Sports News in Cricket & Sports Analysis (Part 5)", "How to Master Match Analysis in Cricket & Sports Analysis (Part 6)", "How to Master Player Form in Cricket & Sports Analysis (Part 7)", "How to Master Strategy Breakdown in Cricket & Sports Analysis (Part 8)", "How to Master Pitch Report in Cricket & Sports Analysis (Part 9)", "How to Master Sports News in Cricket & Sports Analysis (Part 10)", "Cricket & Sports Analysis Secret: Complete Beginner Guide for Match Analysis [21]", "Cricket & Sports Analysis Secret: Step-by-Step Tutorial for Player Form [22]", "Cricket & Sports Analysis Secret: Top Mistakes to Avoid for Strategy Breakdown [23]", "Cricket & Sports Analysis Secret: Pro Tips & Shortcuts for Pitch Report [24]", "Cricket & Sports Analysis Secret: Real Results & Case Study for Sports News [25]", "Cricket & Sports Analysis Secret: Checklist for Fast Execution for Match Analysis [26]", "Cricket & Sports Analysis Secret: What Nobody Tells You for Player Form [27]", "Cricket & Sports Analysis Secret: Quick Action Plan for Strategy Breakdown [28]", "Cricket & Sports Analysis Secret: Smart Workflow Setup for Pitch Report [29]", "Cricket & Sports Analysis Secret: Proven Framework for Sports News [30]", "Best Match Analysis Strategies for Cricket & Sports Analysis Creators – Idea", "Best Player Form Strategies for Cricket & Sports Analysis Creators – Idea", "Best Strategy Breakdown Strategies for Cricket & Sports Analysis Creators – Idea", "Best Pitch Report Strategies for Cricket & Sports Analysis Creators – Idea", "Best Sports News Strategies for Cricket & Sports Analysis Creators – Idea", "Best Match Analysis Strategies for Cricket & Sports Analysis Creators – Idea", "Best Player Form Strategies for Cricket & Sports Analysis Creators – Idea", "Best Strategy Breakdown Strategies for Cricket & Sports Analysis Creators – Idea", "Best Pitch Report Strategies for Cricket & Sports Analysis Creators – Idea", "Best Sports News Strategies for Cricket & Sports Analysis Creators – Idea", "Cricket & Sports Analysis Blueprint: Match Analysis & Complete Beginner Guide (Edition 41)", "Cricket & Sports Analysis Blueprint: Player Form & Step-by-Step Tutorial (Edition 42)", "Cricket & Sports Analysis Blueprint: Strategy Breakdown & Top Mistakes to Avoid (Edition 43)", "Cricket & Sports Analysis Blueprint: Pitch Report & Pro Tips & Shortcuts (Edition 44)", "Cricket & Sports Analysis Blueprint: Sports News & Real Results & Case Study (Edition 45)", "Cricket & Sports Analysis Blueprint: Match Analysis & Checklist for Fast Execution (Edition 46)", "Cricket & Sports Analysis Blueprint: Player Form & What Nobody Tells You (Edition 47)", "Cricket & Sports Analysis Blueprint: Strategy Breakdown & Quick Action Plan (Edition 48)", "Cricket & Sports Analysis Blueprint: Pitch Report & Smart Workflow Setup (Edition 49)", "Cricket & Sports Analysis Blueprint: Sports News & Proven Framework (Edition 50)"], "Football & Soccer Tactics": ["Football & Soccer Tactics: Tactical Analysis – Complete Beginner Guide", "Football & Soccer Tactics: Pressing Systems – Step-by-Step Tutorial", "Football & Soccer Tactics: Set Pieces – Top Mistakes to Avoid", "Football & Soccer Tactics: Player Roles – Pro Tips & Shortcuts", "Football & Soccer Tactics: Match Review – Real Results & Case Study", "Football & Soccer Tactics: Tactical Analysis – Checklist for Fast Execution", "Football & Soccer Tactics: Pressing Systems – What Nobody Tells You", "Football & Soccer Tactics: Set Pieces – Quick Action Plan", "Football & Soccer Tactics: Player Roles – Smart Workflow Setup", "Football & Soccer Tactics: Match Review – Proven Framework", "How to Master Tactical Analysis in Football & Soccer Tactics (Part 1)", "How to Master Pressing Systems in Football & Soccer Tactics (Part 2)", "How to Master Set Pieces in Football & Soccer Tactics (Part 3)", "How to Master Player Roles in Football & Soccer Tactics (Part 4)", "How to Master Match Review in Football & Soccer Tactics (Part 5)", "How to Master Tactical Analysis in Football & Soccer Tactics (Part 6)", "How to Master Pressing Systems in Football & Soccer Tactics (Part 7)", "How to Master Set Pieces in Football & Soccer Tactics (Part 8)", "How to Master Player Roles in Football & Soccer Tactics (Part 9)", "How to Master Match Review in Football & Soccer Tactics (Part 10)", "Football & Soccer Tactics Secret: Complete Beginner Guide for Tactical Analysis [21]", "Football & Soccer Tactics Secret: Step-by-Step Tutorial for Pressing Systems [22]", "Football & Soccer Tactics Secret: Top Mistakes to Avoid for Set Pieces [23]", "Football & Soccer Tactics Secret: Pro Tips & Shortcuts for Player Roles [24]", "Football & Soccer Tactics Secret: Real Results & Case Study for Match Review [25]", "Football & Soccer Tactics Secret: Checklist for Fast Execution for Tactical Analysis [26]", "Football & Soccer Tactics Secret: What Nobody Tells You for Pressing Systems [27]", "Football & Soccer Tactics Secret: Quick Action Plan for Set Pieces [28]", "Football & Soccer Tactics Secret: Smart Workflow Setup for Player Roles [29]", "Football & Soccer Tactics Secret: Proven Framework for Match Review [30]", "Best Tactical Analysis Strategies for Football & Soccer Tactics Creators – Idea", "Best Pressing Systems Strategies for Football & Soccer Tactics Creators – Idea", "Best Set Pieces Strategies for Football & Soccer Tactics Creators – Idea", "Best Player Roles Strategies for Football & Soccer Tactics Creators – Idea", "Best Match Review Strategies for Football & Soccer Tactics Creators – Idea", "Best Tactical Analysis Strategies for Football & Soccer Tactics Creators – Idea", "Best Pressing Systems Strategies for Football & Soccer Tactics Creators – Idea", "Best Set Pieces Strategies for Football & Soccer Tactics Creators – Idea", "Best Player Roles Strategies for Football & Soccer Tactics Creators – Idea", "Best Match Review Strategies for Football & Soccer Tactics Creators – Idea", "Football & Soccer Tactics Blueprint: Tactical Analysis & Complete Beginner Guide (Edition 41)", "Football & Soccer Tactics Blueprint: Pressing Systems & Step-by-Step Tutorial (Edition 42)", "Football & Soccer Tactics Blueprint: Set Pieces & Top Mistakes to Avoid (Edition 43)", "Football & Soccer Tactics Blueprint: Player Roles & Pro Tips & Shortcuts (Edition 44)", "Football & Soccer Tactics Blueprint: Match Review & Real Results & Case Study (Edition 45)", "Football & Soccer Tactics Blueprint: Tactical Analysis & Checklist for Fast Execution (Edition 46)", "Football & Soccer Tactics Blueprint: Pressing Systems & What Nobody Tells You (Edition 47)", "Football & Soccer Tactics Blueprint: Set Pieces & Quick Action Plan (Edition 48)", "Football & Soccer Tactics Blueprint: Player Roles & Smart Workflow Setup (Edition 49)", "Football & Soccer Tactics Blueprint: Match Review & Proven Framework (Edition 50)"], "Cinema, Movies & Reviews": ["Cinema, Movies & Reviews: Movie Review – Complete Beginner Guide", "Cinema, Movies & Reviews: Cinematography Breakdown – Step-by-Step Tutorial", "Cinema, Movies & Reviews: Plot Analysis – Top Mistakes to Avoid", "Cinema, Movies & Reviews: Filmmaking Craft – Pro Tips & Shortcuts", "Cinema, Movies & Reviews: Watchlist – Real Results & Case Study", "Cinema, Movies & Reviews: Movie Review – Checklist for Fast Execution", "Cinema, Movies & Reviews: Cinematography Breakdown – What Nobody Tells You", "Cinema, Movies & Reviews: Plot Analysis – Quick Action Plan", "Cinema, Movies & Reviews: Filmmaking Craft – Smart Workflow Setup", "Cinema, Movies & Reviews: Watchlist – Proven Framework", "How to Master Movie Review in Cinema, Movies & Reviews (Part 1)", "How to Master Cinematography Breakdown in Cinema, Movies & Reviews (Part 2)", "How to Master Plot Analysis in Cinema, Movies & Reviews (Part 3)", "How to Master Filmmaking Craft in Cinema, Movies & Reviews (Part 4)", "How to Master Watchlist in Cinema, Movies & Reviews (Part 5)", "How to Master Movie Review in Cinema, Movies & Reviews (Part 6)", "How to Master Cinematography Breakdown in Cinema, Movies & Reviews (Part 7)", "How to Master Plot Analysis in Cinema, Movies & Reviews (Part 8)", "How to Master Filmmaking Craft in Cinema, Movies & Reviews (Part 9)", "How to Master Watchlist in Cinema, Movies & Reviews (Part 10)", "Cinema, Movies & Reviews Secret: Complete Beginner Guide for Movie Review [21]", "Cinema, Movies & Reviews Secret: Step-by-Step Tutorial for Cinematography Breakdown [22]", "Cinema, Movies & Reviews Secret: Top Mistakes to Avoid for Plot Analysis [23]", "Cinema, Movies & Reviews Secret: Pro Tips & Shortcuts for Filmmaking Craft [24]", "Cinema, Movies & Reviews Secret: Real Results & Case Study for Watchlist [25]", "Cinema, Movies & Reviews Secret: Checklist for Fast Execution for Movie Review [26]", "Cinema, Movies & Reviews Secret: What Nobody Tells You for Cinematography Breakdown [27]", "Cinema, Movies & Reviews Secret: Quick Action Plan for Plot Analysis [28]", "Cinema, Movies & Reviews Secret: Smart Workflow Setup for Filmmaking Craft [29]", "Cinema, Movies & Reviews Secret: Proven Framework for Watchlist [30]", "Best Movie Review Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Cinematography Breakdown Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Plot Analysis Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Filmmaking Craft Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Watchlist Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Movie Review Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Cinematography Breakdown Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Plot Analysis Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Filmmaking Craft Strategies for Cinema, Movies & Reviews Creators – Idea", "Best Watchlist Strategies for Cinema, Movies & Reviews Creators – Idea", "Cinema, Movies & Reviews Blueprint: Movie Review & Complete Beginner Guide (Edition 41)", "Cinema, Movies & Reviews Blueprint: Cinematography Breakdown & Step-by-Step Tutorial (Edition 42)", "Cinema, Movies & Reviews Blueprint: Plot Analysis & Top Mistakes to Avoid (Edition 43)", "Cinema, Movies & Reviews Blueprint: Filmmaking Craft & Pro Tips & Shortcuts (Edition 44)", "Cinema, Movies & Reviews Blueprint: Watchlist & Real Results & Case Study (Edition 45)", "Cinema, Movies & Reviews Blueprint: Movie Review & Checklist for Fast Execution (Edition 46)", "Cinema, Movies & Reviews Blueprint: Cinematography Breakdown & What Nobody Tells You (Edition 47)", "Cinema, Movies & Reviews Blueprint: Plot Analysis & Quick Action Plan (Edition 48)", "Cinema, Movies & Reviews Blueprint: Filmmaking Craft & Smart Workflow Setup (Edition 49)", "Cinema, Movies & Reviews Blueprint: Watchlist & Proven Framework (Edition 50)"], "Web Series & OTT Breakdown": ["Web Series & OTT Breakdown: Episode Recap – Complete Beginner Guide", "Web Series & OTT Breakdown: Character Arc – Step-by-Step Tutorial", "Web Series & OTT Breakdown: Hidden Details – Top Mistakes to Avoid", "Web Series & OTT Breakdown: Season Review – Pro Tips & Shortcuts", "Web Series & OTT Breakdown: Storytelling – Real Results & Case Study", "Web Series & OTT Breakdown: Episode Recap – Checklist for Fast Execution", "Web Series & OTT Breakdown: Character Arc – What Nobody Tells You", "Web Series & OTT Breakdown: Hidden Details – Quick Action Plan", "Web Series & OTT Breakdown: Season Review – Smart Workflow Setup", "Web Series & OTT Breakdown: Storytelling – Proven Framework", "How to Master Episode Recap in Web Series & OTT Breakdown (Part 1)", "How to Master Character Arc in Web Series & OTT Breakdown (Part 2)", "How to Master Hidden Details in Web Series & OTT Breakdown (Part 3)", "How to Master Season Review in Web Series & OTT Breakdown (Part 4)", "How to Master Storytelling in Web Series & OTT Breakdown (Part 5)", "How to Master Episode Recap in Web Series & OTT Breakdown (Part 6)", "How to Master Character Arc in Web Series & OTT Breakdown (Part 7)", "How to Master Hidden Details in Web Series & OTT Breakdown (Part 8)", "How to Master Season Review in Web Series & OTT Breakdown (Part 9)", "How to Master Storytelling in Web Series & OTT Breakdown (Part 10)", "Web Series & OTT Breakdown Secret: Complete Beginner Guide for Episode Recap [21]", "Web Series & OTT Breakdown Secret: Step-by-Step Tutorial for Character Arc [22]", "Web Series & OTT Breakdown Secret: Top Mistakes to Avoid for Hidden Details [23]", "Web Series & OTT Breakdown Secret: Pro Tips & Shortcuts for Season Review [24]", "Web Series & OTT Breakdown Secret: Real Results & Case Study for Storytelling [25]", "Web Series & OTT Breakdown Secret: Checklist for Fast Execution for Episode Recap [26]", "Web Series & OTT Breakdown Secret: What Nobody Tells You for Character Arc [27]", "Web Series & OTT Breakdown Secret: Quick Action Plan for Hidden Details [28]", "Web Series & OTT Breakdown Secret: Smart Workflow Setup for Season Review [29]", "Web Series & OTT Breakdown Secret: Proven Framework for Storytelling [30]", "Best Episode Recap Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Character Arc Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Hidden Details Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Season Review Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Storytelling Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Episode Recap Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Character Arc Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Hidden Details Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Season Review Strategies for Web Series & OTT Breakdown Creators – Idea", "Best Storytelling Strategies for Web Series & OTT Breakdown Creators – Idea", "Web Series & OTT Breakdown Blueprint: Episode Recap & Complete Beginner Guide (Edition 41)", "Web Series & OTT Breakdown Blueprint: Character Arc & Step-by-Step Tutorial (Edition 42)", "Web Series & OTT Breakdown Blueprint: Hidden Details & Top Mistakes to Avoid (Edition 43)", "Web Series & OTT Breakdown Blueprint: Season Review & Pro Tips & Shortcuts (Edition 44)", "Web Series & OTT Breakdown Blueprint: Storytelling & Real Results & Case Study (Edition 45)", "Web Series & OTT Breakdown Blueprint: Episode Recap & Checklist for Fast Execution (Edition 46)", "Web Series & OTT Breakdown Blueprint: Character Arc & What Nobody Tells You (Edition 47)", "Web Series & OTT Breakdown Blueprint: Hidden Details & Quick Action Plan (Edition 48)", "Web Series & OTT Breakdown Blueprint: Season Review & Smart Workflow Setup (Edition 49)", "Web Series & OTT Breakdown Blueprint: Storytelling & Proven Framework (Edition 50)"], "Podcast & Storytelling": ["Podcast & Storytelling: Storytelling Arc – Complete Beginner Guide", "Podcast & Storytelling: Voice Modulation – Step-by-Step Tutorial", "Podcast & Storytelling: True Stories – Top Mistakes to Avoid", "Podcast & Storytelling: Interview Prep – Pro Tips & Shortcuts", "Podcast & Storytelling: Hook Writing – Real Results & Case Study", "Podcast & Storytelling: Storytelling Arc – Checklist for Fast Execution", "Podcast & Storytelling: Voice Modulation – What Nobody Tells You", "Podcast & Storytelling: True Stories – Quick Action Plan", "Podcast & Storytelling: Interview Prep – Smart Workflow Setup", "Podcast & Storytelling: Hook Writing – Proven Framework", "How to Master Storytelling Arc in Podcast & Storytelling (Part 1)", "How to Master Voice Modulation in Podcast & Storytelling (Part 2)", "How to Master True Stories in Podcast & Storytelling (Part 3)", "How to Master Interview Prep in Podcast & Storytelling (Part 4)", "How to Master Hook Writing in Podcast & Storytelling (Part 5)", "How to Master Storytelling Arc in Podcast & Storytelling (Part 6)", "How to Master Voice Modulation in Podcast & Storytelling (Part 7)", "How to Master True Stories in Podcast & Storytelling (Part 8)", "How to Master Interview Prep in Podcast & Storytelling (Part 9)", "How to Master Hook Writing in Podcast & Storytelling (Part 10)", "Podcast & Storytelling Secret: Complete Beginner Guide for Storytelling Arc [21]", "Podcast & Storytelling Secret: Step-by-Step Tutorial for Voice Modulation [22]", "Podcast & Storytelling Secret: Top Mistakes to Avoid for True Stories [23]", "Podcast & Storytelling Secret: Pro Tips & Shortcuts for Interview Prep [24]", "Podcast & Storytelling Secret: Real Results & Case Study for Hook Writing [25]", "Podcast & Storytelling Secret: Checklist for Fast Execution for Storytelling Arc [26]", "Podcast & Storytelling Secret: What Nobody Tells You for Voice Modulation [27]", "Podcast & Storytelling Secret: Quick Action Plan for True Stories [28]", "Podcast & Storytelling Secret: Smart Workflow Setup for Interview Prep [29]", "Podcast & Storytelling Secret: Proven Framework for Hook Writing [30]", "Best Storytelling Arc Strategies for Podcast & Storytelling Creators – Idea", "Best Voice Modulation Strategies for Podcast & Storytelling Creators – Idea", "Best True Stories Strategies for Podcast & Storytelling Creators – Idea", "Best Interview Prep Strategies for Podcast & Storytelling Creators – Idea", "Best Hook Writing Strategies for Podcast & Storytelling Creators – Idea", "Best Storytelling Arc Strategies for Podcast & Storytelling Creators – Idea", "Best Voice Modulation Strategies for Podcast & Storytelling Creators – Idea", "Best True Stories Strategies for Podcast & Storytelling Creators – Idea", "Best Interview Prep Strategies for Podcast & Storytelling Creators – Idea", "Best Hook Writing Strategies for Podcast & Storytelling Creators – Idea", "Podcast & Storytelling Blueprint: Storytelling Arc & Complete Beginner Guide (Edition 41)", "Podcast & Storytelling Blueprint: Voice Modulation & Step-by-Step Tutorial (Edition 42)", "Podcast & Storytelling Blueprint: True Stories & Top Mistakes to Avoid (Edition 43)", "Podcast & Storytelling Blueprint: Interview Prep & Pro Tips & Shortcuts (Edition 44)", "Podcast & Storytelling Blueprint: Hook Writing & Real Results & Case Study (Edition 45)", "Podcast & Storytelling Blueprint: Storytelling Arc & Checklist for Fast Execution (Edition 46)", "Podcast & Storytelling Blueprint: Voice Modulation & What Nobody Tells You (Edition 47)", "Podcast & Storytelling Blueprint: True Stories & Quick Action Plan (Edition 48)", "Podcast & Storytelling Blueprint: Interview Prep & Smart Workflow Setup (Edition 49)", "Podcast & Storytelling Blueprint: Hook Writing & Proven Framework (Edition 50)"], "News & Current Affairs": ["News & Current Affairs: Current Events – Complete Beginner Guide", "News & Current Affairs: Policy Explainer – Step-by-Step Tutorial", "News & Current Affairs: Global Updates – Top Mistakes to Avoid", "News & Current Affairs: Fact Check – Pro Tips & Shortcuts", "News & Current Affairs: Weekly Digest – Real Results & Case Study", "News & Current Affairs: Current Events – Checklist for Fast Execution", "News & Current Affairs: Policy Explainer – What Nobody Tells You", "News & Current Affairs: Global Updates – Quick Action Plan", "News & Current Affairs: Fact Check – Smart Workflow Setup", "News & Current Affairs: Weekly Digest – Proven Framework", "How to Master Current Events in News & Current Affairs (Part 1)", "How to Master Policy Explainer in News & Current Affairs (Part 2)", "How to Master Global Updates in News & Current Affairs (Part 3)", "How to Master Fact Check in News & Current Affairs (Part 4)", "How to Master Weekly Digest in News & Current Affairs (Part 5)", "How to Master Current Events in News & Current Affairs (Part 6)", "How to Master Policy Explainer in News & Current Affairs (Part 7)", "How to Master Global Updates in News & Current Affairs (Part 8)", "How to Master Fact Check in News & Current Affairs (Part 9)", "How to Master Weekly Digest in News & Current Affairs (Part 10)", "News & Current Affairs Secret: Complete Beginner Guide for Current Events [21]", "News & Current Affairs Secret: Step-by-Step Tutorial for Policy Explainer [22]", "News & Current Affairs Secret: Top Mistakes to Avoid for Global Updates [23]", "News & Current Affairs Secret: Pro Tips & Shortcuts for Fact Check [24]", "News & Current Affairs Secret: Real Results & Case Study for Weekly Digest [25]", "News & Current Affairs Secret: Checklist for Fast Execution for Current Events [26]", "News & Current Affairs Secret: What Nobody Tells You for Policy Explainer [27]", "News & Current Affairs Secret: Quick Action Plan for Global Updates [28]", "News & Current Affairs Secret: Smart Workflow Setup for Fact Check [29]", "News & Current Affairs Secret: Proven Framework for Weekly Digest [30]", "Best Current Events Strategies for News & Current Affairs Creators – Idea", "Best Policy Explainer Strategies for News & Current Affairs Creators – Idea", "Best Global Updates Strategies for News & Current Affairs Creators – Idea", "Best Fact Check Strategies for News & Current Affairs Creators – Idea", "Best Weekly Digest Strategies for News & Current Affairs Creators – Idea", "Best Current Events Strategies for News & Current Affairs Creators – Idea", "Best Policy Explainer Strategies for News & Current Affairs Creators – Idea", "Best Global Updates Strategies for News & Current Affairs Creators – Idea", "Best Fact Check Strategies for News & Current Affairs Creators – Idea", "Best Weekly Digest Strategies for News & Current Affairs Creators – Idea", "News & Current Affairs Blueprint: Current Events & Complete Beginner Guide (Edition 41)", "News & Current Affairs Blueprint: Policy Explainer & Step-by-Step Tutorial (Edition 42)", "News & Current Affairs Blueprint: Global Updates & Top Mistakes to Avoid (Edition 43)", "News & Current Affairs Blueprint: Fact Check & Pro Tips & Shortcuts (Edition 44)", "News & Current Affairs Blueprint: Weekly Digest & Real Results & Case Study (Edition 45)", "News & Current Affairs Blueprint: Current Events & Checklist for Fast Execution (Edition 46)", "News & Current Affairs Blueprint: Policy Explainer & What Nobody Tells You (Edition 47)", "News & Current Affairs Blueprint: Global Updates & Quick Action Plan (Edition 48)", "News & Current Affairs Blueprint: Fact Check & Smart Workflow Setup (Edition 49)", "News & Current Affairs Blueprint: Weekly Digest & Proven Framework (Edition 50)"]};

  var catKeys = Object.keys(CAT_MAP);
  var btn = document.getElementById("ytsCatBtn");
  var menu = document.getElementById("ytsCatMenu");
  var promptEl = document.getElementById("prompt");
  var randomBtn = document.getElementById("randomBtn");

  function positionMenu() {
    if (!btn || !menu) return;
    var r = btn.getBoundingClientRect();
    var mW = Math.min(Math.max(r.width, 220), window.innerWidth - 16);
    var left = Math.min(Math.max(r.left, 8), window.innerWidth - mW - 8);
    var top = r.bottom + 4;
    if (top + 240 > window.innerHeight) {
      top = Math.max(8, r.top - 244);
    }
    menu.style.width = mW + "px";
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  }

  function closeMenu() {
    if (!menu || !btn) return;
    menu.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }

  function openMenu() {
    if (!menu || !btn) return;
    positionMenu();
    menu.classList.add("open");
    btn.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }

  if (btn && menu && catKeys.length > 0) {
    menu.innerHTML = "";
    catKeys.forEach(function(catName, idx) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "yts-theme-dd-item" + (idx === 0 ? " active" : "");
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", idx === 0 ? "true" : "false");
      item.textContent = (idx + 1) + ". " + catName;
      item.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        btn.textContent = (idx + 1) + ". " + catName;
        menu.querySelectorAll(".yts-theme-dd-item").forEach(function(it) {
          it.classList.remove("active");
          it.setAttribute("aria-selected", "false");
        });
        item.classList.add("active");
        item.setAttribute("aria-selected", "true");
        closeMenu();
        var list = CAT_MAP[catName] || [];
        if (list.length > 0 && promptEl) {
          promptEl.value = list[Math.floor(Math.random() * list.length)];
          promptEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
      menu.appendChild(item);
    });

    btn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (menu.classList.contains("open")) closeMenu();
      else openMenu();
    });

    document.addEventListener("click", function(e) {
      if (!menu.contains(e.target) && e.target !== btn) closeMenu();
    });

    window.addEventListener("scroll", function() {
      if (menu.classList.contains("open")) positionMenu();
    }, true);

    window.addEventListener("resize", function() {
      if (menu.classList.contains("open")) positionMenu();
    });
  }

  if (randomBtn && promptEl) {
    randomBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var activeCat = catKeys[0];
      if (menu) {
        var activeEl = menu.querySelector(".yts-theme-dd-item.active");
        if (activeEl) {
          var txt = activeEl.textContent.replace(/^\d+\.\s*/, "");
          if (CAT_MAP[txt]) activeCat = txt;
        }
      }
      var list = CAT_MAP[activeCat] || [];
      if (list.length > 0) {
        promptEl.value = list[Math.floor(Math.random() * list.length)];
        promptEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
    }, true);
  }
})();


(function() {
  var isRenderingDesc = false;
  var curResLang = "roman";

  var optState = {
    disclaimer: true,
    music: false,
    emoji: true,
    tags: true
  };

  var DEFAULT_SOCIAL_MAP = [
    { key: "youtube", label: "YouTube", url: "https://youtube.com/@techviptips?si=Dl88wHmeQfPiozGV" },
    { key: "instagram", label: "Instagram", url: "https://www.instagram.com/technoisrar?stkn=dXU5NHQ0dGU2NWdj" },
    { key: "facebook", label: "Facebook", url: "https://www.facebook.com/share/19jBGvL9mY/" },
    { key: "telegram", label: "Telegram", url: "https://t.me/israrlabpro" },
    { key: "website", label: "Website", url: "https://www.technoisrar.in/" }
  ];

  function detectPlatform(urlStr) {
    var u = String(urlStr || "").toLowerCase();
    if (/youtube\.com|youtu\.be/.test(u)) return { key: "youtube", label: "YouTube" };
    if (/instagram\.com|instagr\.am/.test(u)) return { key: "instagram", label: "Instagram" };
    if (/facebook\.com|fb\.watch|fb\.com/.test(u)) return { key: "facebook", label: "Facebook" };
    if (/t\.me|telegram\.me|telegram\.org/.test(u)) return { key: "telegram", label: "Telegram" };
    if (/pinterest\.com|pin\.it/.test(u)) return { key: "pinterest", label: "Pinterest" };
    if (/twitter\.com|x\.com/.test(u)) return { key: "x", label: "X" };
    if (/linkedin\.com/.test(u)) return { key: "linkedin", label: "LinkedIn" };
    return { key: "website", label: "Website" };
  }

  function toHashtagWord(str) {
    var cleaned = String(str || "")
      .replace(/#/g, "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map(function(w) { return w.charAt(0).toUpperCase() + w.slice(1); })
      .join("");
    return cleaned ? ("#" + cleaned) : "";
  }

  function cleanPlainOwner(str) {
    return String(str || "").replace(/#/g, "").trim();
  }

  function getRawTopic() {
    var pEl = document.getElementById("prompt");
    var raw = pEl ? String(pEl.value || "").trim() : "";
    if (!raw) raw = "How to Grow a YouTube Channel Fast for Beginners";
    return raw.replace(/#/g, "").replace(/\s{2,}/g, " ").trim() || "YouTube Video SEO Guide";
  }

  function build500WordVideoAbout(lang, topic, emojiOn) {
    var yr = new Date().getFullYear();
    var em = emojiOn ? ["🚀 ", "💡 ", "⚡ ", "🎯 ", "🔥 ", "✨ ", "📌 "] : ["", "", "", "", "", "", ""];

    if (lang === "hindi") {
      return [
        em[0] + topic + " पर यह " + yr + " की संपूर्ण और व्यावहारिक गाइड उन सभी क्रिएटर्स, छात्रों और दर्शकों के लिए तैयार की गई है जो हर कदम को साफ और सरल भाषा में समझना चाहते हैं। आज के डिजिटल दौर में किसी भी विषय पर सही जानकारी, स्पष्ट योजना और नियमित अभ्यास के बिना लंबे समय तक टिक पाना मुश्किल होता है। जब आप " + topic + " को एक व्यवस्थित तरीके से सीखते हैं और छोटे-छोटे लक्ष्यों के साथ आगे बढ़ते हैं, तो आपकी समझ मजबूत होती है और काम की गुणवत्ता में लगातार सुधार दिखाई देता है।",
        em[1] + topic + " क्यों महत्वपूर्ण है: दर्शकों और पाठकों को हमेशा ऐसा कंटेंट पसंद आता है जिसमें सीधे काम की बात हो, अनावश्यक भ्रम न हो और हर बिंदु का वास्तविक उदाहरण दिया गया हो। यदि आप " + topic + " के बुनियादी सिद्धांतों को समझकर उन्हें अपने दैनिक रूटीन में शामिल करते हैं, तो समय के साथ आपका आत्मविश्वास, प्रस्तुति कौशल और दर्शकों का भरोसा तेज़ी से बढ़ता है।",
        em[2] + "शुरुआत करने का सही तरीका: सबसे पहले अपना मुख्य उद्देश्य तय करें, ज़रूरी बिंदुओं की एक साफ रूपरेखा तैयार करें और शुरुआत से ही सीधे मुख्य विषय पर आएं। " + topic + " पर काम करते समय हर हिस्से को क्रमबद्ध रखें ताकि देखने या पढ़ने वाले को शुरू से अंत तक हर बात आसानी से समझ में आए और वह पूरी जानकारी का पूरा लाभ उठा सके।",
        em[3] + "बेहतर परिणाम और ऑप्टिमाइज़ेशन के टिप्स: अपने शीर्षक और शुरुआती पंक्तियों में स्वाभाविक और प्रासंगिक शब्दों का उपयोग करें, झूठे वादों या भ्रामक दावों से बचें और अपनी प्रस्तुति की गति को संतुलित रखें। नियमित रूप से अपने प्रदर्शन और दर्शकों की प्रतिक्रिया का विश्लेषण करने से आपको पता चलता है कि कौन-सा हिस्सा सबसे अधिक उपयोगी है और अगली बार क्या बेहतर किया जा सकता है।",
        em[4] + "सामान्य गलतियाँ जिनसे बचना चाहिए: बिना तैयारी के शुरुआत करना, दूसरों की अंधी नकल करना, दर्शकों के सुझावों को नज़रअंदाज़ करना और शुरुआती कठिनाइयों से घबराकर बीच में ही रुक जाना सबसे बड़ी बाधाएं हैं। " + topic + " में निरंतरता बनाए रखने, अपनी गलतियों से सीखने और समय के साथ अपनी कार्यप्रणाली को सुधारने से हर चुनौती आसान हो जाती है।",
        em[5] + "व्यावहारिक चेकलिस्ट और दैनिक अभ्यास: किसी भी नए प्रोजेक्ट या वीडियो से पहले अपने मुख्य संदेश को एक वाक्य में स्पष्ट करें, आवश्यक संसाधन तैयार रखें और अंत में एक संक्षिप्त निष्कर्ष ज़रूर दें। यह आदत आपके कंटेंट को अधिक प्रभावशाली, यादगार और उपयोगी बनाती है।",
        em[6] + "निष्कर्ष और अगला कदम: इस " + topic + " गाइड का उपयोग अपने अगले वीडियो स्क्रिप्ट, कंटेंट प्लान और प्रस्तुति को बेहतर बनाने के लिए करें। नियमित सीखने और ईमानदार प्रयास के साथ आप " + yr + " में अपने लक्ष्यों तक ज़रूर पहुंच सकते हैं।"
      ].join("\n\n");
    }

    if (lang === "urdu") {
      return [
        em[0] + topic + " پر یہ " + yr + " کی مکمل اور جامع گائیڈ ان تمام تخلیق کاروں، طلبہ اور ناظرین کے لیے تیار کی گئی ہے جو ہر مرحلے کو آسان، صاف اور واضح انداز میں سمجھنا چاہتے ہیں۔ آج کے تیز رفتار ڈیجیٹل دور میں کسی بھی شعبے میں درست حکمتِ عملی، واضح منصوبہ بندی اور مستقل مزاجی کے بغیر دیرپا کامیابی حاصل کرنا مشکل ہوتا ہے۔ جب آپ " + topic + " کو منظم طریقے سے سیکھتے ہیں اور مرحلہ وار آگے بڑھتے ہیں تو آپ کے کام کا معیار مسلسل بہتر ہوتا جاتا ہے۔",
        em[1] + topic + " کیوں اہم ہے: ناظرین اور قارئین ہمیشہ ایسے مواد کو پسند کرتے ہیں جس میں سیدھی اور مفید بات کی گئی ہو، غیر ضروری الجھن نہ ہو اور ہر نکتہ عملی مثال کے ساتھ واضح کیا گیا ہو۔ اگر آپ " + topic + " کے بنیادی اصولوں کو سمجھ کر انہیں اپنے روزمرہ معمول کا حصہ بناتے ہیں تو وقت کے ساتھ آپ کا اعتماد اور ناظرین کا بھروسہ دونوں مضبوط ہوتے ہیں۔",
        em[2] + "آغاز کرنے کا درست طریقہ: سب سے پہلے اپنا واضح ہدف مقرر کریں، اہم نکات کی ایک ترتیب وار فہرست تیار کریں اور آغاز ہی سے براہِ راست اصل موضوع پر بات کریں۔ " + topic + " پر کام کرتے وقت ہر حصے کو سادہ اور مربوط رکھیں تاکہ دیکھنے یا پڑھنے والے کو شروع سے آخر تک ہر نکتہ آسانی سے سمجھ آ سکے۔",
        em[3] + "بہتر نتائج اور کارکردگی بڑھانے کے اصول: اپنے عنوان اور ابتدائی جملوں میں فطری اور موضوع سے متعلق الفاظ استعمال کریں، غیر حقیقی دعووں سے گریز کریں اور پیشکش کی رفتار متوازن رکھیں۔ باقاعدگی سے اپنی کارکردگی اور ناظرین کی آراء کا جائزہ لینے سے آپ کو اندازہ ہوتا ہے کہ کون سا انداز زیادہ مؤثر ہے اور آئندہ کیا بہتری لائی جا سکتی ہے۔",
        em[4] + "عام غلطیاں جن سے بچنا ضروری ہے: بغیر تیاری کے کام شروع کرنا، دوسروں کی اندھی نقل کرنا، ناظرین کی رائے کو نظرانداز کرنا اور ابتدائی مشکلات سے گھبرا کر جلدی ہار مان لینا بڑی رکاوٹیں ہیں۔ " + topic + " میں مستقل مزاجی برقرار رکھنے اور اپنی حکمتِ عملی کو نکھارنے سے زیادہ تر مسائل آسانی سے حل ہو جاتے ہیں۔",
        em[5] + "عملی چیک لسٹ اور روزمرہ مشق: ہر نئی ویڈیو یا منصوبے سے پہلے اپنے بنیادی پیغام کو واضح کریں، ضروری تیاری مکمل رکھیں اور آخر میں ایک جامع خلاصہ ضرور پیش کریں۔ یہ عادت آپ کے کام کو زیادہ مؤثر اور پُرکشش بناتی ہے۔",
        em[6] + "خلاصہ اور اگلا قدم: اس " + topic + " گائیڈ کو اپنے اگلے ویڈیو اسکرپٹ اور مواد کی تیاری کے لیے بنیاد بنائیں۔ مسلسل محنت اور صاف نیت کے ساتھ آپ " + yr + " میں بہترین نتائج حاصل کر سکتے ہیں۔"
      ].join("\n\n");
    }

    if (lang === "english") {
      return [
        em[0] + "Welcome to this complete " + yr + " guide on " + topic + ", crafted for creators, learners, and everyday viewers who want clear, practical, and easy-to-follow insights without unnecessary filler. In today's fast-moving digital landscape, building lasting progress requires more than random guesswork; it takes a structured routine, honest clarity, and steady execution. When you break " + topic + " down into manageable steps and focus on real value, every session builds stronger momentum and measurable improvement.",
        em[1] + "Why " + topic + " matters in " + yr + ": Audiences consistently reward clarity, authenticity, and actionable takeaways that solve real problems. Rather than chasing short-lived gimmicks, mastering the core principles of " + topic + " helps you stand out, communicate with confidence, and earn genuine long-term trust from people who follow your work.",
        em[2] + "How to get started with " + topic + ": Begin by defining one clear goal before you record, write, or publish. Outline your main talking points in logical order, open with a direct and engaging hook that sets clear expectations, and keep each section focused so viewers can follow along effortlessly from the very first second to the final takeaway.",
        em[3] + "Best practices and optimization for " + topic + ": Use natural, relevant phrasing in your title and opening lines so both viewers and search algorithms immediately understand what your content delivers. Avoid misleading claims that hurt retention, maintain smooth pacing throughout, and review audience feedback and analytics regularly so every new release becomes sharper than the last.",
        em[4] + "Common pitfalls to avoid in " + topic + ": Skipping preparation, copying unverified shortcuts blindly, overloading your presentation with distractions, and quitting before your consistency compounds are the biggest obstacles most beginners face. Staying patient with " + topic + ", testing small improvements, and refining your workflow steadily eliminates most early roadblocks.",
        em[5] + "Practical execution checklist: Before publishing any piece around " + topic + ", verify that your core message is crystal clear, your examples are easy to understand, your audio and visual presentation are clean, and your closing summary leaves the audience with one concrete next step they can apply right away.",
        em[6] + "Final thoughts and next steps: Use this " + topic + " overview as a ready blueprint for your next video script, thumbnail concept, and publishing workflow. With consistent practice, clear structure, and genuine care for your audience, you can achieve strong, sustainable growth throughout " + yr + "."
      ].join("\n\n");
    }

    return [
      em[0] + "Is complete " + yr + " guide mein hum " + topic + " ke baare mein step by step aur bilkul aasaan bhasha mein samjhenge taaki beginners aur experienced creators dono ko practical clarity mil sake. Aaj ke digital time mein kisi bhi topic par grow karne ke liye sirf mehnat kaafi nahi hoti, balki sahi structure, regular practice aur smart planning bahut zaroori hoti hai. Jab aap " + topic + " ko ek clear routine ke saath follow karte hain to har naye video aur project mein behtar result dikhne lagta hai.",
      em[1] + "Why " + topic + " matters in " + yr + ": Viewers aur readers hamesha aisa content pasand karte hain jisme seedhi aur kaam ki baat ho, koi confusion na ho aur har point real example ke saath samjhaya gaya ho. Agar aap " + topic + " ke basic rules ko samajh kar unhe apne daily workflow mein shamil karte hain, to aapki presentation quality, audience retention aur channel par trust tezi se badhta hai.",
      em[2] + "How to start with " + topic + ": Shuruat karne ke liye sabse pehle apna ek clear goal set karein, zaroori points ki ek chhoti outline taiyar karein aur video ke shuru mein hi seedha main topic par aayein. " + topic + " par kaam karte waqt har section ko simple aur step-by-step rakhein taaki dekhne wale ko shuru se end tak har baat aasaani se samajh aaye aur woh poori video dekhe.",
      em[3] + "Best practices aur optimization for " + topic + ": Apne title aur shuruati lines mein natural aur topic se jude shabdon ka istemal karein, clickbait ya galat daawon se bachein aur apni speaking speed ko smooth rakhein. Regular taur par apne analytics aur audience ke comments check karne se aapko samajh aata hai ki viewers ko kaunsa hissa sabse zyada pasand aa raha hai aur aage kya sudhar karna hai.",
      em[4] + "Common mistakes to avoid in " + topic + ": Bina planning ke video banana, doosron ki blind copy karna, audience ke feedback ko ignore karna aur shuruati mushkilon se ghabra kar jaldi ruk jaana sabse badi rukawatein hain. " + topic + " mein consistency banaye rakhne, apni purani galtiyon se seekhne aur har baar thoda behtar karne se har challenge aasaan ho jaata hai.",
      em[5] + "Practical checklist for creators: Kisi bhi video ya post ko publish karne se pehle check karein ki aapka main message clear hai, examples samajhne mein aasaan hain, audio aur visuals saaf hain aur end mein ek chhota conclusion zaroor diya gaya hai. Yeh aadat aapke content ko zyada professional aur impactful banati hai.",
      em[6] + "Conclusion aur next steps: Is " + topic + " guide ka istemal apne agle video script, thumbnail idea aur content planning ko strong banane ke liye karein. Lagatar seekhne aur imandaar mehnat ke saath aap " + yr + " mein apne goals zaroor haasil kar sakte hain."
    ].join("\n\n");
  }

  function buildFollowUsBlock(emojiEnabled) {
    var userUrls = [];
    document.querySelectorAll("#ytsSocialList .yts-social-input").forEach(function(inp) {
      var v = (inp.value || "").trim();
      if (v) userUrls.push(v);
    });

    var entries = [];
    var usedKeys = {};
    var usedUrls = {};

    userUrls.forEach(function(u) {
      if (usedUrls[u]) return;
      usedUrls[u] = true;
      var plat = detectPlatform(u);
      usedKeys[plat.key] = true;
      entries.push({ label: plat.label, url: u });
    });

    DEFAULT_SOCIAL_MAP.forEach(function(defItem) {
      if (!usedKeys[defItem.key] && !usedUrls[defItem.url]) {
        usedKeys[defItem.key] = true;
        usedUrls[defItem.url] = true;
        entries.push({ label: defItem.label, url: defItem.url });
      }
    });

    var heading = (emojiEnabled ? "🌐 " : "") + "Follow Us";
    var lines = entries.map(function(ent) {
      return ent.label.toLowerCase() + " 👇\n" + ent.url;
    });

    return heading + "\n\n" + lines.join("\n\n");
  }

  function buildKeywords32(topicStr, chTag) {
    var rawClean = String(topicStr || "")
      .replace(/#/g, "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .trim()
      .toLowerCase();

    var words = rawClean.split(/\s+/).filter(function(w) { return w.length > 2; });
    var base = words.slice(0, 4).join(" ") || "youtube video";
    var w1 = words[0] || "youtube";
    var w2 = words[1] || "tips";
    var w3 = words[2] || "guide";
    var w4 = words[3] || "growth";
    var chClean = String(chTag || "").replace(/#/g, "").trim().toLowerCase();

    var list = [
      base,
      w1,
      w2,
      w3,
      w4,
      "how to " + base,
      "how to " + w1 + " " + w2,
      "best " + base,
      "best " + w1 + " tips",
      base + " guide",
      base + " tutorial",
      base + " tips and tricks",
      base + " for beginners",
      base + " step by step",
      base + " full guide",
      base + " explained",
      base + " secrets",
      base + " strategy",
      base + " ideas",
      base + " examples",
      base + " benefits",
      base + " review",
      base + " setup",
      base + " hacks",
      base + " checklist",
      base + " workflow",
      base + " mistakes",
      w1 + " tutorial",
      w1 + " guide",
      w1 + " strategy",
      w2 + " guide",
      w3 + " tips",
      w4 + " guide",
      "youtube " + base
    ];

    if (chClean) {
      list.unshift(chClean);
    }

    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var item = String(list[i] || "").replace(/#/g, "").replace(/\s{2,}/g, " ").trim();
      if (item && !seen[item]) {
        seen[item] = true;
        out.push(item);
      }
      if (out.length >= 32) break;
    }

    return out.join(", ");
  }

  function buildHashtags18(topicStr, chTag) {
    var words = String(topicStr || "")
      .replace(/[^a-zA-Z0-9\s]/g, " ")
      .split(/\s+/)
      .map(function(w) { return w.trim(); })
      .filter(function(w) { return w.length > 2; });

    var tags = [];
    if (chTag) tags.push(chTag);

    for (var i = 0; i < Math.min(words.length, 4); i++) {
      var cap = "#" + words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
      if (tags.indexOf(cap) === -1) tags.push(cap);
    }

    var defaults = [
      "#YouTube", "#YouTubeSEO", "#YouTubeGrowth", "#ViralVideo",
      "#VideoTips", "#CreatorGuide", "#WatchTime", "#MoreViews",
      "#ContentCreator", "#StepByStep", "#BeginnersGuide", "#ProTips",
      "#ChannelGrowth", "#TrendingNow", "#SmartTips", "#DigitalCreator"
    ];

    for (var j = 0; j < defaults.length && tags.length < 18; j++) {
      if (tags.indexOf(defaults[j]) === -1) {
        tags.push(defaults[j]);
      }
    }

    return tags.slice(0, 18).join(" ");
  }

  function syncToggleUI() {
    var map = [
      { id: "ytsTogDisclaimer", key: "disclaimer" },
      { id: "ytsTogMusic", key: "music" },
      { id: "ytsTogEmoji", key: "emoji" },
      { id: "ytsTogTags", key: "tags" }
    ];
    map.forEach(function(m) {
      var card = document.getElementById(m.id);
      if (!card) return;
      var active = !!optState[m.key];
      card.classList.toggle("is-on", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
      var tr = card.querySelector(".yts-switch-track");
      if (tr) tr.setAttribute("aria-checked", active ? "true" : "false");
    });
  }

  function renderCleanDescription() {
    if (isRenderingDesc) return;
    isRenderingDesc = true;
    try {
      var topicVal = getRawTopic();
      var yr = new Date().getFullYear();

      var chEl = document.getElementById("ytsChannelNameInput");
      var owEl = document.getElementById("ytsOwnerNameInput");
      var chRaw = chEl ? (chEl.value || "").trim() : "";
      var owRaw = owEl ? cleanPlainOwner(owEl.value || "") : "";
      var chTag = toHashtagWord(chRaw);

      var titleEl = document.getElementById("ytsTitleText");
      var baseTitle = topicVal + " Complete Guide " + yr;
      if (titleEl) {
        var coreT = titleEl.getAttribute("data-core-title");
        if (!coreT) {
          coreT = (titleEl.textContent || baseTitle).replace(/\s+#[A-Za-z0-9_]+/g, "").trim();
          titleEl.setAttribute("data-core-title", coreT);
        }
        baseTitle = coreT;
      }
      var finalTitle = chTag ? (baseTitle + " " + chTag) : baseTitle;
      if (titleEl && titleEl.textContent !== finalTitle) {
        titleEl.textContent = finalTitle;
      }

      var descEl = document.getElementById("ytsDescText");
      if (!descEl) return;

      var em = optState.emoji;
      var parts = [];

      // 1. Title
      parts.push((em ? "📌 " : "") + "Title: " + finalTitle);

      // Optional Owner greeting
      if (owRaw) {
        parts.push((em ? "👋 " : "") + "Hi guys, I am " + owRaw);
      }

      // 2. Video About (500 words, changes ONLY with language dropdown)
      var aboutBody = build500WordVideoAbout(curResLang, topicVal, em);
      parts.push((em ? "📖 " : "") + "Video About:\n" + aboutBody);

      // 3. Follow Us
      parts.push(buildFollowUsBlock(em));

      // 4. Keywords (30-35 comma-separated keywords)
      parts.push((em ? "🔑 " : "") + "Keywords: " + buildKeywords32(topicVal, chTag));

      // 5. #Tags (15-20 hashtags)
      if (optState.tags) {
        parts.push((em ? "🏷️ " : "") + "#Tags: " + buildHashtags18(topicVal, chTag));
      }

      // 6. Disclaimer (at the bottom)
      if (optState.disclaimer) {
        var chDisplay = chRaw || "Israr Tool Zone";
        var owDisplay = owRaw || "Israr Ahmad";
        parts.push(
          (em ? "⚠️ " : "") +
          "Disclaimer: This video on " + chDisplay + " (by " + owDisplay + ") is created for educational and informational purposes only. Results and performance may vary based on individual effort, consistency, and platform guidelines."
        );
      }

      if (optState.music) {
        parts.push(
          (em ? "🎵 " : "") +
          "Music Disclaimer: All music, background tracks, or audio clips used in this video belong to their respective owners and are used for creative or informational purposes."
        );
      }

      var finalDesc = parts.join("\n\n");
      if (descEl.textContent !== finalDesc) {
        descEl.textContent = finalDesc;
      }
    } finally {
      setTimeout(function() { isRenderingDesc = false; }, 20);
    }
  }

  window.refreshSocialLinksInDescription = renderCleanDescription;

  window.applyResultLanguage = function(lang) {
    curResLang = lang || "roman";
    var btn = document.getElementById("ytsResLangBtn");
    var labels = { roman: "Roman", hindi: "Hindi", urdu: "Urdu", english: "English" };
    if (btn) btn.textContent = labels[curResLang] || "Roman";

    document.querySelectorAll("#ytsResLangMenu .yts-res-lang-item").forEach(function(item) {
      item.classList.toggle("active", item.getAttribute("data-lang") === curResLang);
    });

    renderCleanDescription();
  };

  window.getCurrentResultLang = function() {
    return curResLang;
  };

  function createSocialRow(value) {
    var row = document.createElement("div");
    row.className = "yts-social-row";

    var inp = document.createElement("input");
    inp.type = "url";
    inp.className = "yts-social-input";
    inp.placeholder = "Paste social link (e.g. https://instagram.com/...)";
    if (value) inp.value = value;
    inp.addEventListener("input", renderCleanDescription);

    var addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "yts-social-add-btn";
    addBtn.title = "Add Social Link";
    addBtn.setAttribute("aria-label", "Add Social Link");
    addBtn.innerHTML = '<i class="fas fa-plus"></i>';
    addBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var listEl = document.getElementById("ytsSocialList");
      if (listEl) {
        listEl.appendChild(createSocialRow(""));
        refreshCutButtons();
      }
    });

    var cutBtn = document.createElement("button");
    cutBtn.type = "button";
    cutBtn.className = "yts-social-cut-btn";
    cutBtn.title = "Remove Social Link";
    cutBtn.setAttribute("aria-label", "Remove Social Link");
    cutBtn.innerHTML = '<i class="fas fa-minus"></i>';
    cutBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      row.remove();
      refreshCutButtons();
      renderCleanDescription();
    });

    row.appendChild(inp);
    row.appendChild(addBtn);
    row.appendChild(cutBtn);
    return row;
  }

  function refreshCutButtons() {
    var listEl = document.getElementById("ytsSocialList");
    if (!listEl) return;
    var rows = listEl.querySelectorAll(".yts-social-row");
    rows.forEach(function(r, idx) {
      var cut = r.querySelector(".yts-social-cut-btn");
      if (idx === 0) {
        if (cut) cut.style.display = "none";
      } else {
        if (cut) cut.style.display = "inline-flex";
      }
    });
  }

  function initAllControls() {
    syncToggleUI();

    var listEl = document.getElementById("ytsSocialList");
    if (listEl) {
      var firstInp = listEl.querySelector(".yts-social-input");
      if (firstInp) firstInp.addEventListener("input", renderCleanDescription);
      var firstAdd = listEl.querySelector(".yts-social-add-btn");
      if (firstAdd) {
        firstAdd.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          listEl.appendChild(createSocialRow(""));
          refreshCutButtons();
        };
      }
      refreshCutButtons();
    }

    var row = document.getElementById("ytsOptionsToggleRow");
    if (row) {
      var cards = Array.from(row.querySelectorAll(".yts-toggle-card"));
      cards.forEach(function(card) {
        var fresh = card.cloneNode(true);
        card.parentNode.replaceChild(fresh, card);
      });

      row.querySelectorAll(".yts-toggle-card").forEach(function(card) {
        var track = card.querySelector(".yts-switch-track");
        var key = card.getAttribute("data-key");
        if (!track || !key) return;

        card.addEventListener("click", function(e) {
          if (e.target !== track) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
          }
        }, true);

        track.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          if (key in optState) {
            optState[key] = !optState[key];
            syncToggleUI();
            renderCleanDescription();
          }
        }, true);

        track.addEventListener("keydown", function(e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            track.click();
          }
        });
      });
    }

    var chEl = document.getElementById("ytsChannelNameInput");
    var owEl = document.getElementById("ytsOwnerNameInput");
    if (chEl) chEl.addEventListener("input", renderCleanDescription);
    if (owEl) owEl.addEventListener("input", renderCleanDescription);

    var langBtn = document.getElementById("ytsResLangBtn");
    var langMenu = document.getElementById("ytsResLangMenu");
    var langDd = document.getElementById("ytsResLangDd");
    if (langBtn && langMenu) {
      langBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isOpen = langMenu.classList.toggle("open");
        langBtn.setAttribute("aria-expanded", String(isOpen));
      };
      langMenu.querySelectorAll(".yts-res-lang-item").forEach(function(item) {
        item.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          var chosen = item.getAttribute("data-lang") || "roman";
          langMenu.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
          window.applyResultLanguage(chosen);
        };
      });
      document.addEventListener("click", function(e) {
        if (langDd && !langDd.contains(e.target)) {
          langMenu.classList.remove("open");
          langBtn.setAttribute("aria-expanded", "false");
        }
      });
    }

    var resBody = document.getElementById("resBody");
    if (resBody && typeof MutationObserver !== "undefined") {
      var obs = new MutationObserver(function(mutations) {
        if (isRenderingDesc) return;
        var hasNewNodes = mutations.some(function(m) { return m.addedNodes && m.addedNodes.length > 0; });
        if (!hasNewNodes) return;
        var dEl = document.getElementById("ytsDescText");
        if (dEl && !dEl.getAttribute("data-clean-rendered")) {
          dEl.setAttribute("data-clean-rendered", "1");
          renderCleanDescription();
        }
      });
      obs.observe(resBody, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAllControls);
  } else {
    initAllControls();
  }
})();

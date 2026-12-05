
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
  try { idx = parseInt(localStorage.getItem("israr_wordcount_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_wordcount_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_wordcount_theme_idx", String(idx)); localStorage.setItem("israr_wordcount_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_wordcount_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_wordcount_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. SMART WORD COUNTER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initSmartWordCounterTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSmartWordCounterTool);
    return;
  }

  var textArea = document.getElementById("textarea");
  var wordCountEl = document.getElementById("wordCount");
  var sentenceCountEl = document.getElementById("sentenceCount");
  var totalCharsEl = document.getElementById("totalChars");
  var charWithoutSpaceEl = document.getElementById("charWithoutSpace");
  var paragraphCountEl = document.getElementById("paragraphCount");
  var frequencyContainer = document.getElementById("frequency-container");
  var clearButton = document.getElementById("clear");
  var tab1 = document.getElementById("tab1");
  var tab2 = document.getElementById("tab2");
  var panel1 = document.getElementById("panel1");
  var panel2 = document.getElementById("panel2");
  var toast = document.getElementById("toast");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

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

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2500);
  }

  async function israrCopyText(text) {
    var val = String(text || "");
    if (!val) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (e) {}
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      ta.remove();
      if (ok) return true;
    } catch (e) {}
    return false;
  }

  var highlightedTargetWord = "";
  var wcStageEl = document.getElementById("wcEditorStage");
  var wcBackdropEl = document.getElementById("wcHighlightBackdrop");
  var wcBannerEl = document.getElementById("wcActiveWordBanner");
  var wcBannerInfoEl = document.getElementById("wcActiveWordInfo");
  var wcClearHlBtn = document.getElementById("wcClearWordHighlightBtn");

  function clearWordHighlightInBox() {
    highlightedTargetWord = "";
    if (wcBackdropEl) {
      wcBackdropEl.classList.remove("active");
      wcBackdropEl.innerHTML = "";
    }
    if (wcStageEl) wcStageEl.classList.remove("has-word-highlight");
    if (wcBannerEl) wcBannerEl.classList.remove("show");
  }

  function applyWordHighlightInBox(targetWord) {
    var cleanWord = String(targetWord || "").trim();
    if (!cleanWord || !textArea) return;
    highlightedTargetWord = cleanWord;
    var rawText = textArea.value || "";
    var escapedWord = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(^|[^\w-])(" + escapedWord + ")(?=[^\w-]|$)", "gi");

    var matchesFound = 0;
    var firstMatchStart = -1;
    var firstMatchEnd = -1;
    var m;
    while ((m = regex.exec(rawText)) !== null) {
      var fullMatch = m[0];
      var prefix = m[1] || "";
      var wordStart = m.index + prefix.length;
      var wordEnd = wordStart + cleanWord.length;
      if (matchesFound === 0) {
        firstMatchStart = wordStart;
        firstMatchEnd = wordEnd;
      }
      matchesFound++;
      if (!fullMatch) regex.lastIndex++;
    }

    if (wcBackdropEl && wcStageEl) {
      var htmlHighlighted = escapeHtml(rawText).replace(
        new RegExp("(^|[^\w-])(" + cleanWord.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?=[^\w-]|$)", "gi"),
        function(_, pre, hit) { return pre + "<mark>" + hit + "</mark>"; }
      );
      wcBackdropEl.innerHTML = htmlHighlighted;
      wcBackdropEl.classList.add("active");
      wcStageEl.classList.add("has-word-highlight");
      wcBackdropEl.scrollTop = textArea.scrollTop;
    }

    if (wcBannerEl && wcBannerInfoEl) {
      wcBannerInfoEl.textContent = "\"" + cleanWord + "\" — " + matchesFound + " baar aaya hai";
      wcBannerEl.classList.add("show");
    }

    if (firstMatchStart >= 0 && firstMatchEnd > firstMatchStart) {
      try {
        textArea.focus();
        textArea.setSelectionRange(firstMatchStart, firstMatchEnd);
      } catch (e) {}
    }
  }

  if (textArea && wcBackdropEl) {
    textArea.addEventListener("scroll", function() {
      if (highlightedTargetWord && wcBackdropEl.classList.contains("active")) {
        wcBackdropEl.scrollTop = textArea.scrollTop;
      }
    });
  }

  if (wcClearHlBtn) {
    wcClearHlBtn.addEventListener("click", function() {
      clearWordHighlightInBox();
      showToast("Highlight cleared");
    });
  }

  function updateFreq(words, total) {
    frequencyContainer.innerHTML = "";
    if (total === 0) {
      frequencyContainer.innerHTML = '<p style="text-align:center;padding:20px;color:var(--muted);font-size:11.5px;">The word list will appear here.</p>';
      return;
    }
    var map = {};
    words.forEach(function(w) {
      var low = w.toLowerCase();
      map[low] = (map[low] || 0) + 1;
    });
    var sorted = Object.entries(map).sort(function(a, b) { return b[1] - a[1]; });
    var table = document.createElement("table");
    table.innerHTML = "<thead><tr><th>Word</th><th>Count</th><th>Frequency (%)</th></tr></thead><tbody></tbody>";
    var tbody = table.querySelector("tbody");
    sorted.forEach(function(pair) {
      var word = pair[0];
      var count = pair[1];
      var perc = ((count / total) * 100).toFixed(2);
      var tr = document.createElement("tr");
      tr.title = "Click to highlight \"" + word + "\" in box";
      tr.innerHTML =
        "<td><strong>" + escapeHtml(word) + "</strong></td>" +
        "<td><span class=\"wc-freq-count-badge\">" + count + " baar</span></td>" +
        "<td>" + perc + "%</td>";
      tr.addEventListener("click", function() {
        showE();
        if (wcStageEl) {
          wcStageEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        setTimeout(function() {
          applyWordHighlightInBox(word);
        }, 120);
      });
      tbody.appendChild(tr);
    });
    frequencyContainer.appendChild(table);
  }

  function updateAllCounts() {
    var text = textArea.value;
    var words = text.match(/\b[-'\w]+\b/g) || [];
    var wc = words.length;
    wordCountEl.textContent = wc;
    totalCharsEl.textContent = text.length;
    charWithoutSpaceEl.textContent = text.replace(/\s/g, "").length;
    var sentences = text.match(/[^.!?]+[.!?]+/g) || (text.trim().length > 0 ? [text] : []);
    sentenceCountEl.textContent = text.trim().length === 0 ? 0 : sentences.length;
    var paras = text.split(/\n+/).filter(function(p) { return p.trim().length > 0; });
    paragraphCountEl.textContent = paras.length;
    updateFreq(words, wc);
  }

  textArea.addEventListener("input", updateAllCounts);

  clearButton.addEventListener("click", function() {
    textArea.value = "";
    clearWordHighlightInBox();
    updateAllCounts();
    showToast("Cleared");
  });

  document.querySelectorAll(".dropdown .dropbtn").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      var content = btn.nextElementSibling;
      document.querySelectorAll(".wc-dropdown-content.show").forEach(function(o) {
        if (o !== content) o.classList.remove("show");
      });
      content.classList.toggle("show");
    });
  });

  window.addEventListener("click", function() {
    document.querySelectorAll(".wc-dropdown-content.show").forEach(function(o) { o.classList.remove("show"); });
  });

  document.addEventListener("click", function(e) {
    if (e.target.classList.contains("font")) {
      textArea.style.fontFamily = e.target.dataset.font;
      showToast("Font: " + e.target.dataset.font);
    }
    if (e.target.classList.contains("fontSize")) {
      textArea.style.fontSize = e.target.dataset.size;
      showToast("Size: " + e.target.dataset.size);
    }
    if (e.target.classList.contains("case")) {
      var cur = textArea.value;
      var newT = "";
      switch (e.target.dataset.case) {
        case "upper":
          newT = cur.toUpperCase();
          break;
        case "lower":
          newT = cur.toLowerCase();
          break;
        case "sentence":
          newT = cur.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, function(c) { return c.toUpperCase(); });
          break;
        case "title":
          newT = cur.toLowerCase().replace(/\b\w/g, function(c) { return c.toUpperCase(); });
          break;
      }
      textArea.value = newT;
      updateAllCounts();
      showToast("Case changed");
    }
  });

  function showE() {
    panel1.style.display = "block";
    panel2.style.display = "none";
    tab1.classList.add("active");
    tab2.classList.remove("active");
  }
  function showF() {
    panel1.style.display = "none";
    panel2.style.display = "block";
    tab2.classList.add("active");
    tab1.classList.remove("active");
  }
  tab1.addEventListener("click", showE);
  tab2.addEventListener("click", showF);

  var history = [];
  var recoveryTrash = [];
  window.__wcMemHistory = window.__wcMemHistory || [];
  window.__wcMemRecovery = window.__wcMemRecovery || [];

  function safeGetStore(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetStore(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function loadHistoryFromStorage() {
    try {
      var raw = safeGetStore("israr_wordcount_history_v2");
      if (raw !== null) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          history = parsed;
          window.__wcMemHistory = parsed.slice();
          return;
        }
      }
    } catch (e) {}
    history = Array.isArray(window.__wcMemHistory) ? window.__wcMemHistory.slice() : [];
  }

  function loadRecoveryFromStorage() {
    try {
      var raw = safeGetStore("israr_wordcount_recovery_v2");
      if (raw !== null) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          recoveryTrash = parsed;
          window.__wcMemRecovery = parsed.slice();
          return;
        }
      }
    } catch (e) {}
    recoveryTrash = Array.isArray(window.__wcMemRecovery) ? window.__wcMemRecovery.slice() : [];
  }

  loadHistoryFromStorage();
  loadRecoveryFromStorage();

  function saveHistFromText(text, force) {
    try {
      text = String(text || "").trim();
      if (!text) {
        if (force) showToast("Please type or paste some text first");
        return false;
      }
      loadHistoryFromStorage();
      if (!force && history.length > 0 && history[0].text === text) return false;

      var words = text.split(/\s+/).filter(Boolean).length;
      var chars = text.length;
      var e = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        text: text,
        words: words,
        chars: chars,
        timestamp: new Date().toISOString()
      };
      history.unshift(e);
      if (history.length > 200) history = history.slice(0, 200);
      window.__wcMemHistory = history.slice();
      safeSetStore("israr_wordcount_history_v2", JSON.stringify(history));
      renderHist();
      return true;
    } catch (err) {
      if (force) showToast("Save failed. Try again.");
      return false;
    }
  }

  window.manualSaveHistory = function(ev) {
    if (ev) { try { ev.preventDefault(); ev.stopPropagation(); } catch (e) {} }
    var taNow = document.getElementById("textarea");
    var val = taNow ? taNow.value : (textArea ? textArea.value : "");
    var ok = saveHistFromText(val, true);
    if (ok) {
      showToast("Saved to History ✓");
      addUserActivity("Save Word Count", String(val || "").trim().substring(0, 35) + "...", "");
      var hBox = document.getElementById("historySectionBox");
      if (hBox) hBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    return false;
  };

  var saveHistoryBtn = document.getElementById("saveHistoryBtn");
  if (saveHistoryBtn) saveHistoryBtn.addEventListener("click", window.manualSaveHistory);

  var saveTimer;
  textArea.addEventListener("input", function() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function() {
      saveHistFromText(textArea.value, false);
    }, 2500);
  });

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

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  window.getShareablePageUrl = function() {
    var FALLBACK = "https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html";
    var isBad = function(u) {
      if (!u || typeof u !== "string") return true;
      var s = u.trim().toLowerCase();
      return !s || s === "about:blank" || s === "about:srcdoc" || s.indexOf("about:") === 0 || s.indexOf("blob:") === 0 || s.indexOf("data:") === 0 || s.indexOf("javascript:") === 0;
    };
    var clean = function(u) {
      try { return u ? String(u).split("#")[0].trim() : ""; } catch (e) { return ""; }
    };
    try {
      var here = clean(window.location && window.location.href);
      if (!isBad(here) && (here.indexOf("http://") === 0 || here.indexOf("https://") === 0)) return here;
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window) {
        var p = clean(window.parent.location && window.parent.location.href);
        if (!isBad(p) && (p.indexOf("http://") === 0 || p.indexOf("https://") === 0)) return p;
      }
    } catch (e) {}
    return FALLBACK;
  };

  window.shareWebsiteLink = function(btn) {
    var shareUrl = window.getShareablePageUrl();
    var shareTitle = "Israr Tool Zone Smart Word Counter PRO";
    var shareText = "Free Word Counter tool — words, characters, sentences & more:\n" + shareUrl;
    var markOk = function() {
      if (btn) {
        var old = btn.getAttribute("data-old-label") || btn.textContent || "Share";
        btn.setAttribute("data-old-label", old);
        btn.textContent = "Shared";
        setTimeout(function() { btn.textContent = old; }, 1600);
      }
    };
    if (typeof navigator.share === "function") {
      navigator.share({ title: shareTitle, text: shareText, url: shareUrl }).then(function() {
        markOk();
        showToast("Shared ✓");
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        israrCopyText(shareUrl).then(function() { markOk(); showToast("Link copied — paste anywhere"); });
      });
      return;
    }
    israrCopyText(shareUrl).then(function() {
      markOk();
      showToast("Website link copied — paste anywhere");
    });
  };

  function moveToRecovery(ids) {
    try {
      loadHistoryFromStorage();
      loadRecoveryFromStorage();
      var idSet = new Set((ids || []).map(Number));
      var toMove = history.filter(function(h) { return idSet.has(Number(h.id)); });
      if (!toMove.length) {
        showToast("Nothing to delete");
        return;
      }
      recoveryTrash = toMove.concat(recoveryTrash);
      history = history.filter(function(h) { return !idSet.has(Number(h.id)); });
      window.__wcMemHistory = history.slice();
      window.__wcMemRecovery = recoveryTrash.slice();
      safeSetStore("israr_wordcount_history_v2", JSON.stringify(history));
      safeSetStore("israr_wordcount_recovery_v2", JSON.stringify(recoveryTrash));
      renderHist();
    } catch (err) {
      showToast("Delete failed");
    }
  }

  function loadHist() {
    loadHistoryFromStorage();
    loadRecoveryFromStorage();
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    if (!historyList) return;
    loadHistoryFromStorage();
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:16px;">History empty' + (searchTerm ? " (no match)" : "") + ".</p>";
      updDelAll();
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var snippet = String(item.text || "").replace(/\s+/g, " ").trim().substring(0, 90);
      var highlightedText = highlightSearchTerm(snippet, searchTerm);

      div.innerHTML =
        '<div class="hist-click-area" style="cursor:pointer;overflow:hidden;width:100%;">' +
          '<div class="hist-text-line">' + highlightedText + '</div>' +
          '<div class="hist-time-line">' + dateStr + ' · Words: ' + item.words + ' · Chars: ' + item.chars + '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy-code>Text Copy</button>' +
          '<button type="button" class="h-btn" data-download-code>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        textArea.value = item.text;
        updateAllCounts();
        showE();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-copy-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        israrCopyText(item.text).then(function(ok) {
          if (ok) {
            btn.textContent = "Copied";
            setTimeout(function() { btn.textContent = "Text Copy"; }, 1500);
          }
        });
      });

      div.querySelector("[data-download-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([item.text], { type: "text/plain" }));
        a.href = u;
        a.download = "wordcount_" + item.id + ".txt";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        showToast("Downloaded");
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        window.shareWebsiteLink(e.currentTarget);
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item? It will move to Recovery.")) {
          moveToRecovery([item.id]);
          showToast("Moved to Recovery");
        }
      });

      historyList.appendChild(div);
    });
    updDelAll();
  }

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });

  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Word Counter History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        var allIds = history.map(function(h) { return h.id; });
        moveToRecovery(allIds);
        showToast("All moved to Recovery");
      }
    );
  });

  function updDelAll() {
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  loadHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Smart Word Counter PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Smart Word Counter PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Smart Word Counter PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Smart Word Counter PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Smart Word Counter PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ कंटेंट राइटिंग, ब्लॉगिंग, एकेडमिक एस्से, SEO ऑप्टिमाइज़ेशन और प्रोफ़ेशनल कॉपीराइटिंग के दौर में लिखे हुए टेक्स्ट के एग्ज़ैक्ट वर्ड्स, कैरेक्टर्स, सेंटेंसेज़, पैराग्राफ़्स और कीवर्ड डेंसिटी को तुरंत चेक करना रोज़मर्रा की ज़रूरत बन चुका है. जब आपको किसी यूनिवर्सिटी असाइनमेंट, मेटा डिस्क्रिप्शन, YouTube वीडियो स्क्रिप्ट, या क्लाइंट आर्टिकल के लिए वर्ड लिमिट पूरी करनी हो, तो मैन्युअली काउंटिंग करना नामुमकिन हो जाता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Smart Word Counter PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र टेक्स्ट एनालाइज़र के रूप में तैयार किया गया है.",
    "आज के तेज़ सामग्री लेखन, ब्लॉगिंग, शैक्षणिक निबंध, SEO अनुकूलन और व्यावसायिक लेखन के युग में लिखे हुए टेक्स्ट के सटीक शब्द, अक्षर, वाक्य, अनुच्छेद और कीवर्ड घनत्व की तुरंत जाँच करना दैनिक आवश्यकता बन चुका है। जब आपको किसी विश्वविद्यालय असाइनमेंट, मेटा विवरण, YouTube स्क्रिप्ट या क्लाइंट लेख के लिए शब्द सीमा पूरी करनी हो, तो हाथ से गिनती करना असंभव हो जाता है। इस समस्या को समाप्त करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Smart Word Counter PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र टेक्स्ट विश्लेषक के रूप में तैयार किया गया है।",
    "In today's fast-paced content writing, blogging, academic essay, SEO optimization, and professional copywriting world, checking exact word counts, character lengths, sentences, paragraphs, and keyword density instantaneously has become an everyday necessity. Whether you are meeting strict limits for a university assignment, SEO meta description, YouTube script, or client article, counting manually is impractical. To solve this effortlessly, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> built <strong>Smart Word Counter PRO</strong> as a 100% free, ultra-fast, client-side browser text analyzer that computes real-time metrics and keyword frequency tables in milliseconds.",
    "آج کے تیز رفتار مواد نویسی، بلاگنگ، تعلیمی مضامین، SEO اور پروفیشنل کاپی رائٹنگ کے دور میں لکھے ہوئے متن کے درست الفاظ، حروف، جملوں، پیراگراف اور کی ورڈ ڈینسٹی کو فوری چیک کرنا روزمرہ کی ضرورت بن چکا ہے۔ جب آپ کو کسی یونیورسٹی اسائنمنٹ، میٹا ڈسکرپشن، یوٹیوب اسکرپٹ یا کلائنٹ مضمون کے لیے الفاظ کی حد پوری کرنی ہو، تو دستی گنتی ناممکن ہو جاتی ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر <strong>Smart Word Counter PRO</strong> کو ایک 100% مفت، تیز رفتار اور کلائنٹ سائیڈ براؤزر ٹیکسٹ اینالائزر کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Smart Word Counter PRO क्या है और रियल-टाइम टेक्स्ट एनालिसिस कैसे काम करता है?",
    "1. Smart Word Counter PRO क्या है और वास्तविक समय में टेक्स्ट विश्लेषण कैसे काम करता है?",
    "1. What Is Smart Word Counter PRO and How Does Real-Time Text Analysis Work?",
    "1. Smart Word Counter PRO کیا ہے اور لائیو ٹیکسٹ اینالیسس کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक वर्ड प्रोसेसर्स या बेसिक ऑनलाइन काउंटर्स अक्सर स्लो सर्वर रीलोड्स पर निर्भर करते हैं या उनमें सेंटेंस काउंट, कैरेक्टर्स विदाउट स्पेस, और वर्ड फ़्रीक्वेंसी परसेंटेज टेबल जैसी ज़रूरी सुविधाएँ नहीं होतीं. लेकिन हमारा यह एडवांस्ड <strong>Smart Word Counter PRO</strong> सीधा आपके ब्राउज़र के अंदर हाई-स्पीड regex पैटर्न मैचिंग और लाइव फ़्रीक्वेंसी डिस्ट्रीब्यूशन एल्गोरिद्म पर काम करता है.",
    "पारंपरिक वर्ड प्रोसेसर या सामान्य ऑनलाइन काउंटर अक्सर धीमे सर्वर पर निर्भर करते हैं या उनमें वाक्य गणना, बिना रिक्त स्थान के अक्षर, और शब्द आवृत्ति प्रतिशत तालिका जैसी आवश्यक सुविधाएँ नहीं होतीं। परंतु हमारा यह उन्नत <strong>Smart Word Counter PRO</strong> सीधे आपके ब्राउज़र के भीतर उच्च-गति पैटर्न मिलान और लाइव आवृत्ति वितरण एल्गोरिदम पर कार्य करता है।",
    "Traditional word processors and basic online counters often rely on sluggish page reloads or lack essential metrics such as sentence counts, characters without spaces, and keyword frequency percentages. Our advanced <strong>Smart Word Counter PRO</strong> runs directly inside your browser using high-speed regex pattern matching and live frequency distribution so all five metrics — <strong>Words</strong>, <strong>Characters</strong>, <strong>Sentences</strong>, <strong>Paragraphs</strong>, and <strong>Chars (no spaces)</strong> — update instantaneously.",
    "روایتی ورڈ پروسیسرز یا عام آن لائن کاؤنٹرز اکثر سست سرورز پر انحصار کرتے ہیں یا ان میں جملوں کی گنتی، بغیر اسپیس حروف اور الفاظ کی تکرار کی فیصد کا جدول موجود نہیں ہوتا۔ اس کے برعکس ہمارا جدید <strong>Smart Word Counter PRO</strong> براہِ راست آپ کے براؤزر کے اندر تیز رفتار الگورتھم کے ذریعے پانچوں کاؤنٹرز کو فوری اپ ڈیٹ کرتا ہے۔"
  ],
  [
    "ब्लॉगर्स, SEO स्पेशलिस्ट्स, स्टूडेंट्स, एडिटर्स और सोशल मीडिया राइटर्स सभी के लिए यह एक ऑल-इन-वन राइटिंग और कंटेंट ऑडिटिंग वर्कस्पेस है. इसमें आप अपने आर्टिकल को लिखते वक़्त हर कीवर्ड की रिपिटिशन चेक कर सकते हैं ताकि कीवर्ड स्टफ़िंग से बचा जा सके. अगर आपको और भी फ़्री यूटिलिटीज़ एक्सप्लोर करने हैं, तो आप हमारी ऑफ़िशियल वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर विज़िट कर सकते हैं.",
    "ब्लॉगर्स, SEO विशेषज्ञों, छात्रों, संपादकों और सोशल मीडिया लेखकों सभी के लिए यह एक संपूर्ण लेखन और सामग्री परीक्षण कार्यक्षेत्र है। इसमें आप अपने लेख को लिखते समय प्रत्येक कीवर्ड की पुनरावृत्ति जाँच सकते हैं ताकि कीवर्ड स्टफ़िंग से बचा जा सके। अधिक निःशुल्क टूल्स के लिए आप हमारी आधिकारिक वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर जा सकते हैं।",
    "For bloggers, SEO specialists, students, editors, and social media writers, this acts as a complete writing and content-auditing studio where you can monitor keyword repetition in real time to prevent over-optimization. Explore more free utilities on our official website <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.",
    "بلاگرز، SEO ماہرین، طلبہ، ایڈیٹرز اور سوشل میڈیا مصنفین سب کے لیے یہ ایک مکمل تحریر اور مواد کی جانچ کا ورک اسپیس ہے جہاں آپ مضمون لکھتے وقت ہر لفظ کی تکرار چیک کر سکتے ہیں۔ مزید ٹولز کے لیے ہماری آفیشل ویب سائٹ <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> وزٹ کریں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप Smart Word Counter PRO के टेक्स्टएरिया में कोई आर्टिकल, एस्से या स्क्रिप्ट पेस्ट करते हैं, तो टूल बिना किसी बटन दबाए तुरंत 5 अलग-अलग मेट्रिक कार्ड्स में आपके कंटेंट का पूरा हिसाब दिखा देता है और 2.5 सेकंड के पॉज़ पर ड्राफ़्ट को हिस्ट्री में भी सेफ़ कर लेता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप Smart Word Counter PRO के टेक्स्टएरिया में कोई लेख, निबंध या स्क्रिप्ट पेस्ट करते हैं, तो टूल बिना कोई बटन दबाए तुरंत 5 अलग-अलग मेट्रिक कार्ड्स में आपकी सामग्री का पूरा विवरण दिखा देता है और 2.5 सेकंड के विराम पर ड्राफ़्ट को इतिहास में भी सहेज लेता है।",
    "Following workflow 1.1, pasting any article, essay, or script into Smart Word Counter PRO immediately populates all five live metric cards without requiring a submit click, and automatically saves your draft to history after a brief 2.5-second pause.",
    "ورک فلو 1.1 کے مطابق جب آپ ٹیکسٹ ایریا میں کوئی مضمون یا اسکرپٹ پیسٹ کرتے ہیں تو ٹول بغیر کوئی بٹن دبائے پانچوں میٹرک کارڈز میں مکمل حساب دکھا دیتا ہے اور 2.5 سیکنڈ کے وقفے پر ڈرافٹ کو ہسٹری میں محفوظ کر لیتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी काउंटिंग, केस ट्रांसफ़ॉर्मेशन और वर्ड फ़्रीक्वेंसी कैलकुलेशन आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपके कॉन्फ़िडेंशियल आर्टिकल्स, क्लाइंट ड्राफ़्ट्स और एकेडमिक असाइनमेंट्स किसी एक्सटर्नल सर्वर पर अपलोड नहीं होते.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण गणना, केस रूपांतरण और शब्द आवृत्ति विश्लेषण आपके डिवाइस के ब्राउज़र में होता है, इसलिए आपके गोपनीय लेख, क्लाइंट ड्राफ़्ट और शैक्षणिक कार्य किसी बाहरी सर्वर पर अपलोड नहीं होते।",
    "Following workflow 1.2, because all counting, case conversion, and frequency analysis execute locally inside your browser, confidential articles, client drafts, and academic papers are never uploaded to any external server.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام گنتی اور تجزیہ آپ کے براؤزر کے اندر ہوتا ہے، اس لیے آپ کے خفیہ مضامین اور اسائنمنٹس کسی بیرونی سرور پر اپ لوڈ نہیں ہوتے۔"
  ],
  [
    "<strong>5 लाइव टेक्स्ट मेट्रिक्स:</strong> Words, Total Characters, Sentences, Paragraphs और Characters Without Spaces एक साथ रियल-टाइम अपडेट होते हैं.",
    "<strong>5 लाइव टेक्स्ट मेट्रिक्स:</strong> Words, Total Characters, Sentences, Paragraphs और Characters Without Spaces एक साथ वास्तविक समय में अपडेट होते हैं।",
    "<strong>5 Live Text Metrics:</strong> Words, Total Characters, Sentences, Paragraphs, and Characters Without Spaces update simultaneously in real time.",
    "<strong>5 لائیو ٹیکسٹ میٹرکس:</strong> Words، Total Characters، Sentences، Paragraphs اور Characters Without Spaces ایک ساتھ فوری اپ ڈیٹ ہوتے ہیں۔"
  ],
  [
    "<strong>Editor और Frequency टॉगल टैब्स:</strong> एक टैप में Editor और Frequency टैब्स के बीच स्विच करके हर वर्ड का काउंट और परसेंटेज (%) देखें.",
    "<strong>Editor और Frequency टॉगल टैब्स:</strong> एक टैप में Editor और Frequency टैब्स के बीच स्विच करके प्रत्येक शब्द की गणना और प्रतिशत (%) देखें।",
    "<strong>Editor &amp; Frequency Toggle Tabs:</strong> Switch between Editor and Frequency views in one tap to inspect exact word counts and percentage shares.",
    "<strong>Editor اور Frequency ٹوگل ٹیبز:</strong> ایک کلک میں Editor اور Frequency ٹیبز کے درمیان سوئچ کر کے ہر لفظ کی تعداد اور فیصد دیکھیں۔"
  ],
  [
    "<strong>इंस्टेंट मैनुअल Save पिल:</strong> Frequency टैब के बिल्कुल बग़ल में दिए गए Save बटन से अपना टेक्स्ट तुरंत Word Counter History में स्टोर करें.",
    "<strong>त्वरित मैनुअल Save पिल:</strong> Frequency टैब के ठीक बगल में दिए गए Save बटन से अपना टेक्स्ट तुरंत Word Counter History में सहेजें।",
    "<strong>Instant Manual Save Pill:</strong> Tap the Save button right beside Frequency to store your text in Word Counter History on demand.",
    "<strong>فوری Save بٹن:</strong> Frequency ٹیب کے بالکل ساتھ موجود Save بٹن سے اپنا متن فوری طور پر Word Counter History میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना टेक्स्ट Editor बॉक्स में टाइप या पेस्ट करें और नीचे पाँचों काउंटर कार्ड्स में लाइव गिनती देखें.",
    "<strong>जाँच सूची 1.1:</strong> अपना टेक्स्ट Editor बॉक्स में टाइप या पेस्ट करें और नीचे पाँचों काउंटर कार्ड्स में लाइव गिनती देखें।",
    "<strong>Checklist 1.1:</strong> Type or paste your text inside the Editor box and review all five live metric cards directly below.",
    "<strong>چیک لسٹ 1.1:</strong> اپنا متن Editor باکس میں لکھیں یا پیسٹ کریں اور نیچے پانچوں کاؤنٹر کارڈز میں لائیو گنتی دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> SEO कीवर्ड डेंसिटी चेक करने के लिए Frequency टैब पर क्लिक करके टॉप रिपीटेड वर्ड्स वेरिफ़ाई करें.",
    "<strong>जाँच सूची 1.2:</strong> SEO कीवर्ड घनत्व जाँचने के लिए Frequency टैब पर क्लिक करके सर्वाधिक दोहराए गए शब्दों की पुष्टि करें।",
    "<strong>Checklist 1.2:</strong> Click the Frequency tab to inspect top repeated words and verify balanced SEO keyword density.",
    "<strong>چیک لسٹ 1.2:</strong> SEO کی ورڈ ڈینسٹی چیک کرنے کے لیے Frequency ٹیب پر کلک کر کے سب سے زیادہ دہرائے جانے والے الفاظ دیکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना किसी लॉगिन, बिना वर्ड लिमिट और बिना सर्वर अपलोड के लाइव वर्ड काउंट, कीवर्ड फ़्रीक्वेंसी टेबल और टेक्स्ट फ़ॉर्मेटिंग एक ही जगह मिलना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:</strong> बिना किसी लॉगिन, बिना शब्द सीमा और बिना सर्वर अपलोड के लाइव शब्द गणना, कीवर्ड आवृत्ति तालिका और टेक्स्ट फ़ॉर्मेटिंग एक ही स्थान पर मिलना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Getting live word counts, keyword frequency tables, and text formatting tools in one place with zero login or word limits is this tool's core strength.",
    "<strong>بنیادی فائدہ:</strong> بغیر کسی لاگ ان، الفاظ کی حد یا سرور اپ لوڈ کے لائیو ورڈ کاؤنٹ، کی ورڈ فریکوئنسی ٹیبل اور ٹیکسٹ فارمیٹنگ ایک ہی جگہ ملنا اس ٹول کی سب سے بڑی طاقت ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Smart Word Counter PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Smart Word Counter PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with subtle floating square particles, centering <strong>Israr Tool Zone Smart Word Counter PRO</strong> above a compact single-line subtitle engineered never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Smart Word Counter PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों की आउटलाइन करंट थीम के बॉर्डर कलर से ऑटोमैटिकली मैच होती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों की आउटलाइन वर्तमान थीम के बॉर्डर रंग से स्वतः मेल खाती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where every button outline automatically adapts to the active theme border color, while Dark Mode toggles between dark and light surfaces.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और आपका काम बीच में नहीं रुकता.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन सहज रहता है और आपका कार्य बीच में नहीं रुकता।",
    "Following workflow 2.2, pressing the mobile or browser back button while the drawer or Recovery/Backup view is open returns you smoothly to the main workspace without interrupting your workflow.",
    "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:</strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी और ओवरफ़्लो नियंत्रण के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:</strong> Compact typography and overflow guards keep the header subtitle neatly on one line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स + थीम-मैच्ड बटन आउटलाइन्स:</strong> हर थीम के साथ टॉप और बॉटम सभी बटनों की आउटलाइन करंट थीम के रंग में दिखती है.",
    "<strong>30 VIP थीम + थीम-अनुरूप बटन आउटलाइन:</strong> प्रत्येक थीम के साथ ऊपर और नीचे सभी बटनों की आउटलाइन वर्तमान थीम के रंग में दिखाई देती है।",
    "<strong>30 VIP Themes + Theme-Matched Outlines:</strong> Every button outline across the top bar and workspace automatically matches the active theme.",
    "<strong>30 VIP تھیمز اور تھیم کے مطابق آؤٹ لائنز:</strong> ہر تھیم کے ساتھ اوپر اور نیچے تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے رنگ میں نظر آتی ہے۔"
  ],
  [
    "<strong>इंस्टेंट ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी लैग के तुरंत खुलते हैं.",
    "<strong>त्वरित ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी देरी के तुरंत खुलते हैं।",
    "<strong>Instant Drawer &amp; Action Bar:</strong> The three-line drawer menu and four header buttons respond instantaneously without lag.",
    "<strong>فوری ڈراور اور ایکشن بار:</strong> تھری لائن ڈراور مینو اور چار VIP بٹنز بغیر کسی تاخیر کے فوری کام کرتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:</strong> दिन की रोशनी में काम करने के लिए Dark Mode Off करें ताकि high-contrast Light Mode एक्टिव हो जाए.",
    "<strong>जाँच सूची 2.1:</strong> दिन के प्रकाश में कार्य करने के लिए Dark Mode Off करें ताकि उच्च-कंट्रास्ट Light Mode सक्रिय हो जाए।",
    "<strong>Checklist 2.1:</strong> Turn Dark Mode Off during daytime work to activate high-contrast Light Mode.",
    "<strong>چیک لسٹ 2.1:</strong> دن کی روشنی میں کام کرنے کے لیے Dark Mode Off کریں تاکہ واضح Light Mode فعال ہو جائے۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Word Counter History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Word Counter History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Word Counter History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Word Counter History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में लंबे आर्टिकल्स एडिट करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में लंबे लेख संपादित करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for late-night writing and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں مضامین لکھنے کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. फ़ॉन्ट फ़ैमिली, टेक्स्ट साइज़, केस कन्वर्टर और वर्ड फ़्रीक्वेंसी टेबल",
    "3. फ़ॉन्ट परिवार, टेक्स्ट आकार, केस परिवर्तक और शब्द आवृत्ति तालिका",
    "3. Font Family, Text Size, Case Converter, and Word Frequency Table",
    "3. فونٹ فیملی، ٹیکسٹ سائز، کیس کنورٹر اور ورڈ فریکوئنسی ٹیبل"
  ],
  [
    "टेक्स्टएरिया के बिल्कुल नीचे चार काम के फ़ॉर्मेटिंग कंट्रोल्स दिए गए हैं: <strong>Font</strong>, <strong>Size</strong>, <strong>Case</strong> और <strong>Clear</strong>. Font ड्रॉपडाउन से आप एडिटर का फ़ॉन्ट Arial, Calibri, Verdana या Lexend में बदल सकते हैं. Size ड्रॉपडाउन से आप 14px, 16px, 18px या 20px टेक्स्ट साइज़ चुन सकते हैं ताकि लंबा पैराग्राफ़ पढ़ना और एडिट करना बेहद आसान रहे.",
    "टेक्स्टएरिया के ठीक नीचे चार उपयोगी फ़ॉर्मेटिंग नियंत्रण दिए गए हैं: <strong>Font</strong>, <strong>Size</strong>, <strong>Case</strong> और <strong>Clear</strong>। Font ड्रॉपडाउन से आप संपादक का फ़ॉन्ट Arial, Calibri, Verdana या Lexend में बदल सकते हैं। Size ड्रॉपडाउन से आप 14px, 16px, 18px या 20px टेक्स्ट आकार चुन सकते हैं।",
    "Directly below the textarea sit four practical formatting controls: <strong>Font</strong> (Arial, Calibri, Verdana, Lexend), <strong>Size</strong> (14px, 16px, 18px, 20px), <strong>Case</strong>, and <strong>Clear</strong> so reading and editing long articles stays effortless.",
    "ٹیکسٹ ایریا کے بالکل نیچے چار فارمیٹنگ بٹنز دیے گئے ہیں: <strong>Font</strong>، <strong>Size</strong>، <strong>Case</strong> اور <strong>Clear</strong> جن سے آپ فونٹ، سائز اور کیس فوری تبدیل کر سکتے ہیں۔"
  ],
  [
    "Case ड्रॉपडाउन में आपको चार स्मार्ट टेक्स्ट ट्रांसफ़ॉर्मेशन मिलते हैं: <strong>UPPERCASE</strong>, <strong>lowercase</strong>, <strong>Sentence case</strong> और <strong>Title Case</strong>. एक क्लिक में आपका पूरा पैराग्राफ़ पसंदीदा कैपिटलाइज़ेशन स्टाइल में बदल जाता है और सारे लाइव काउंटर्स ऑटोमैटिकली अपडेट हो जाते हैं.",
    "Case ड्रॉपडाउन में आपको चार स्मार्ट टेक्स्ट रूपांतरण मिलते हैं: <strong>UPPERCASE</strong>, <strong>lowercase</strong>, <strong>Sentence case</strong> और <strong>Title Case</strong>। एक क्लिक में आपका पूरा अनुच्छेद वांछित शैली में परिवर्तित हो जाता है।",
    "The Case dropdown provides four one-click text transformations — <strong>UPPERCASE</strong>, <strong>lowercase</strong>, <strong>Sentence case</strong>, and <strong>Title Case</strong> — updating your entire text and all live counters immediately.",
    "Case ڈراپ ڈاؤن میں چار اسمارٹ آپشنز ملتے ہیں: <strong>UPPERCASE</strong>، <strong>lowercase</strong>، <strong>Sentence case</strong> اور <strong>Title Case</strong> جن سے پورا پیراگراف ایک کلک میں تبدیل ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप <strong>Frequency</strong> टैब पर क्लिक करते हैं, तो टूल आपके टेक्स्ट के हर यूनीक वर्ड को काउंट करके डिसेंडिंग ऑर्डर में एक क्लीन टेबल दिखाता है जिसमें Word, Count और Frequency (%) कॉलम होते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप <strong>Frequency</strong> टैब पर क्लिक करते हैं, तो टूल आपके टेक्स्ट के प्रत्येक अद्वितीय शब्द की गणना करके अवरोही क्रम में एक स्वच्छ तालिका दिखाता है जिसमें Word, Count और Frequency (%) स्तंभ होते हैं।",
    "Following workflow 3.1, clicking the <strong>Frequency</strong> tab sorts every unique word in descending order inside a clean table displaying Word, Count, and Frequency (%) columns.",
    "ورک فلو 3.1 کے مطابق <strong>Frequency</strong> ٹیب پر کلک کرنے سے ہر لفظ کی تعداد اور فیصد ایک صاف جدول میں ترتیب وار نظر آتی ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आप किसी ब्लॉग पोस्ट का टाइटल या हेडिंग्स तैयार कर रहे हैं, तो पहले Title Case या Sentence case अप्लाई करें और फिर Character काउंट चेक करके SEO मेटा लिमिट (55-60 chars) के अंदर सेट करें.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आप किसी ब्लॉग पोस्ट का शीर्षक या हेडिंग तैयार कर रहे हैं, तो पहले Title Case या Sentence case लागू करें और फिर Character गणना जाँचकर SEO मेटा सीमा (55-60 अक्षर) के भीतर सेट करें।",
    "Following workflow 3.2, when crafting blog titles or meta descriptions, apply Title Case or Sentence case first and verify that Total Characters stays within SEO limits (55–60 characters).",
    "ورک فلو 3.2 کے مطابق بلاگ ٹائٹل یا میٹا ڈسکرپشن بناتے وقت پہلے Title Case یا Sentence case لگائیں اور پھر حروف کی گنتی چیک کریں۔"
  ],
  [
    "<strong>4-मोड इंस्टेंट केस कन्वर्टर:</strong> UPPERCASE, lowercase, Sentence case और Title Case से एक क्लिक में टेक्स्ट फ़ॉर्मेट करें.",
    "<strong>4-मोड त्वरित केस परिवर्तक:</strong> UPPERCASE, lowercase, Sentence case और Title Case से एक क्लिक में टेक्स्ट फ़ॉर्मेट करें।",
    "<strong>4-Mode Instant Case Converter:</strong> Format text in one tap using UPPERCASE, lowercase, Sentence case, or Title Case.",
    "<strong>4 موڈ فوری کیس کنورٹر:</strong> UPPERCASE، lowercase، Sentence case اور Title Case سے ایک کلک میں متن فارمیٹ کریں۔"
  ],
  [
    "<strong>कीवर्ड डेंसिटी और फ़्रीक्वेंसी एनालाइज़र:</strong> हर वर्ड कितनी बार और कितने परसेंट (%) रिपीट हुआ है, वह Frequency टैब में देखें.",
    "<strong>कीवर्ड घनत्व और आवृत्ति विश्लेषक:</strong> प्रत्येक शब्द कितनी बार और कितने प्रतिशत (%) दोहराया गया है, वह Frequency टैब में देखें।",
    "<strong>Keyword Density &amp; Frequency Analyzer:</strong> Inspect exact repetition counts and percentage shares for every word under the Frequency tab.",
    "<strong>کی ورڈ ڈینسٹی اور فریکوئنسی اینالائزر:</strong> ہر لفظ کتنی بار اور کتنے فیصد دہرایا گیا ہے، وہ Frequency ٹیب میں دیکھیں۔"
  ],
  [
    "<strong>कस्टम फ़ॉन्ट और साइज़ कंट्रोल्स:</strong> अपनी रीडिंग कम्फ़र्ट के हिसाब से 4 फ़ॉन्ट फ़ैमिली और 4 फ़ॉन्ट साइज़ तुरंत चुनें.",
    "<strong>कस्टम फ़ॉन्ट और आकार नियंत्रण:</strong> अपनी पढ़ने की सुविधा के अनुसार 4 फ़ॉन्ट परिवार और 4 फ़ॉन्ट आकार तुरंत चुनें।",
    "<strong>Custom Font &amp; Size Controls:</strong> Switch across 4 font families and 4 text sizes to match your reading comfort.",
    "<strong>کسٹم فونٹ اور سائز کنٹرولز:</strong> اپنی سہولت کے مطابق 4 فونٹ فیملیز اور 4 سائز فوری منتخب کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> लंबा आर्टिकल लिखने के बाद Frequency टैब खोलकर चेक करें कि कोई एक वर्ड ज़रूरत से ज़्यादा रिपीट तो नहीं हुआ.",
    "<strong>जाँच सूची 3.1:</strong> लंबा लेख लिखने के बाद Frequency टैब खोलकर जाँचें कि कोई एक शब्द आवश्यकता से अधिक दोहराया तो नहीं गया।",
    "<strong>Checklist 3.1:</strong> Open the Frequency tab after drafting long articles to make sure no single keyword is over-repeated.",
    "<strong>چیک لسٹ 3.1:</strong> لمبا مضمون لکھنے کے بعد Frequency ٹیب کھول کر چیک کریں کہ کوئی لفظ ضرورت سے زیادہ دہرایا تو نہیں گیا۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Case ड्रॉपडाउन से पूरे टेक्स्ट को Title Case या Sentence case में बदलने के बाद Save बटन दबाकर हिस्ट्री में सेफ़ करें.",
    "<strong>जाँच सूची 3.2:</strong> Case ड्रॉपडाउन से पूरे टेक्स्ट को Title Case या Sentence case में बदलने के बाद Save बटन दबाकर इतिहास में सुरक्षित करें।",
    "<strong>Checklist 3.2:</strong> After formatting text with the Case dropdown, tap Save to store the cleaned version in history.",
    "<strong>چیک لسٹ 3.2:</strong> Case ڈراپ ڈاؤن سے متن کو ترتیب دینے کے بعد Save بٹن دبا کر ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> SEO आर्टिकल्स में मेन कीवर्ड डेंसिटी को 1% से 2.5% के बीच रखने के लिए फ़्रीक्वेंसी टेबल का रेगुलर इस्तेमाल करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> SEO लेखों में मुख्य कीवर्ड घनत्व को 1% से 2.5% के बीच रखने के लिए आवृत्ति तालिका का नियमित उपयोग करें।",
    "<strong>Best Practice:</strong> Use the Frequency table regularly to keep primary SEO keyword density balanced between 1% and 2.5%.",
    "<strong>بہترین طریقہ:</strong> SEO مضامین میں بنیادی کی ورڈ کی شرح 1% سے 2.5% کے درمیان رکھنے کے لیے فریکوئنسی ٹیبل ضرور چیک کریں۔"
  ],
  [
    "4. Word Counter History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Word Counter History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Word Counter History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Word Counter History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "हर बार जब आप Save बटन दबाते हैं या लिखते वक़्त 2.5 सेकंड का पॉज़ लेते हैं, तो आपका टेक्स्ट ऑटोमैटिकली नीचे मौजूद <strong>Word Counter History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर टेक्स्ट का स्निपेट प्रीव्यू, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन मिलते हैं: <strong>Text Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong>.",
    "प्रत्येक बार जब आप Save बटन दबाते हैं या लिखते समय 2.5 सेकंड का विराम लेते हैं, तो आपका टेक्स्ट स्वतः नीचे स्थित <strong>Word Counter History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर टेक्स्ट पूर्वावलोकन, दिनांक-समय, शब्द/अक्षर गणना और चार उपयोगी बटन मिलते हैं: <strong>Text Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong>।",
    "Every time you tap Save or pause for 2.5 seconds while typing, your text is automatically stored in <strong>Word Counter History</strong> below (up to 200 records). Each card shows a snippet preview, timestamp, word and character counts, and four buttons: <strong>Text Copy</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong>. Tapping any card reloads its full text into the editor.",
    "ہر بار جب آپ Save بٹن دباتے ہیں یا لکھتے وقت 2.5 سیکنڈ کا وقفہ لیتے ہیں تو آپ کا متن خود بخود نیچے موجود <strong>Word Counter History</strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر کارڈ پر متن کا نمونہ، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار بٹنز ملتے ہیں: <strong>Text Copy</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong>۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का <strong>All Delete</strong> बटन दिया गया है. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं. Mark दबाने पर गोल टिक (<code>●</code>) का ऑप्शन आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं। Mark दबाने पर गोल टिक (<code>●</code>) का विकल्प आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete</strong> button. Deleted records move to <strong>Recovery Manager</strong> for <strong>30 days</strong>, featuring four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>. Tapping Mark reveals round dot ticks (<code>●</code>) so you can Confirm Delete or Restore selected items.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete</strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں اور Mark دبانے پر گول ٹک (<code>●</code>) ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली Recovery में मूव होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से Recovery में चले जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves all records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Word Counter History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Word Counter History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Word Counter History under any filename you prefer.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Word Counter History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> Word Counter History सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> Word Counter History खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching Word Counter History highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> Word Counter History سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Word Counter History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Word Counter History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Word Counter History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Word Counter History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी आर्टिकल्स और ड्राफ़्ट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण लेखों और ड्राफ़्ट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important articles and drafts using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم مضامین اور ڈرافٹس کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए ड्राफ़्ट्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए ड्राफ़्ट्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted drafts individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے ڈرافٹس کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि Word Counter History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि Word Counter History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since Word Counter History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ Word Counter History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, राउंडेड फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, गोल कोनों वाला फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Rounded Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، گول کناروں والا فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं. इससे एक ही पेज पर रहकर आप Text to Speech PRO, Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, इमेज कम्प्रेसर्स और SEO टूल्स को आसानी से एक्सप्लोर कर सकते हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं। इससे एक ही पृष्ठ पर रहकर आप Text to Speech PRO, Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, इमेज कम्प्रेसर और SEO टूल्स को सरलता से देख सकते हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> displaying interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination so you can browse Text to Speech PRO, Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, image compressors, and SEO tools in one place.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक राउंडेड-कॉर्नर फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे पैराग्राफ़्स के बावजूद मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे अनुच्छेदों के बावजूद मोबाइल या डेस्कटॉप पर पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom sits a full-width responsive footer with smooth rounded corners, SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>, and policy links, backed by strict CSS overflow containment so the page never drifts to the right.",
    "صفحے کے سب سے نیچے گول کناروں والا فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards right away, and the Activity tab tracks your recent actions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching SVG social icons and high-contrast footer text keep copyright and site credits crisp in both Light Mode and Dark Mode.",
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे पैराग्राफ़्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे अनुच्छेदों के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with long paragraphs, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> طویل پیراگراف کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, टेक्स्टएरिया और काउंटर कार्ड व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, टेक्स्टएरिया और काउंटर कार्ड व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, textarea, and counter card stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، ٹیکسٹ ایریا اور کاؤنٹر کارڈ اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स और अपडेट्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स और टच-फ़्रेंडली बटन ग्रिड्स की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा और टच-अनुकूल बटन ग्रिड्स के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS guards and touch-friendly button grids keep the entire workspace aligned on any smartphone screen.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز اور ٹچ فرینڈلی بٹن گرڈز کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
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
    "Directly above this guide sits a custom <strong>Language</strong> dropdown with five options: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. Selecting any language translates the entire guide instantaneously without reloading, and Urdu automatically enables RTL alignment.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML मोड में पूरी तरह कम्पैटिबल है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे हर डिवाइस पर ज़ीरो लैग और इंस्टेंट बटन रिस्पॉन्स मिलता है.",
    "यह टूल ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे प्रत्येक डिवाइस पर शून्य विलंब और त्वरित बटन प्रतिक्रिया मिलती है।",
    "Built for direct standalone HTML compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to run like a clean full-screen web app with zero lag and instant button response.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے جس سے ہر ڈیوائس پر فوری بٹن رسپانس ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड बिना किसी सेक्शन के कम हुए तुरंत उसी भाषा में अपडेट हो जाता है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड बिना किसी भाग को कम किए तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ بغیر کسی کمی کے اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Smart Word Counter PRO</strong> हर राइटर, ब्लॉगर, SEO स्पेशलिस्ट, स्टूडेंट और एडिटर के लिए एक भरोसेमंद डेली टेक्स्ट एनालिसिस स्टूडियो है. अपना टेक्स्ट लिखें या पेस्ट करें, 5 लाइव काउंटर्स और फ़्रीक्वेंसी टेबल देखें और अपना काम सेव या शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Smart Word Counter PRO</strong> प्रत्येक लेखक, ब्लॉगर, SEO विशेषज्ञ, छात्र और संपादक के लिए एक विश्वसनीय दैनिक टेक्स्ट विश्लेषण स्टूडियो है। अपना टेक्स्ट लिखें या पेस्ट करें, 5 लाइव काउंटर और आवृत्ति तालिका देखें और अपना कार्य सहेजें या साझा करें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Smart Word Counter PRO</strong> is a dependable daily text analysis studio for writers, bloggers, SEO specialists, students, and editors. Write or paste text, inspect all five live counters and the Frequency table, and save or share your work.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Smart Word Counter PRO</strong> ہر مصنف، بلاگر، SEO ماہر، طالب علم اور ایڈیٹر کے لیے ایک قابلِ اعتماد روزمرہ ٹیکسٹ اینالیسس اسٹوڈیو ہے۔ اپنا متن لکھیں یا پیسٹ کریں، پانچوں کاؤنٹرز اور فریکوئنسی ٹیبل دیکھیں اور محفوظ یا شیئر کریں۔"
  ],
  [
    "<strong>इंस्टेंट 5-लैंग्वेज ट्रांसलेशन:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत स्विच करें.",
    "<strong>त्वरित 5-भाषा अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत बदलें।",
    "<strong>Instant 5-Language Translation:</strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:</strong> ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता है.",
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Standalone Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements for a pure app-like experience.",
    "<strong>اسٹینڈ الون فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन वर्ड और फ़्रीक्वेंसी सूट:</strong> 5 लाइव काउंटर्स, कीवर्ड फ़्रीक्वेंसी टेबल, फ़ॉन्ट/साइज़/केस टूल्स, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन शब्द और आवृत्ति सूट:</strong> 5 लाइव काउंटर, कीवर्ड आवृत्ति तालिका, फ़ॉन्ट/आकार/केस उपकरण, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Word &amp; Frequency Suite:</strong> Five live counters, keyword frequency table, font/size/case tools, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون ورڈ اور فریکوئنسی سوٹ:</strong> 5 لائیو کاؤنٹرز، کی ورڈ فریکوئنسی ٹیبل، فونٹ/سائز/کیس ٹولز، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा आर्टिकल फ़ाइनलाइज़ करने से पहले Words, Sentences और Frequency (%) टेबल वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव लेख अंतिम रूप देने से पहले Words, Sentences और Frequency (%) तालिका सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Always verify Words, Sentences, and the Frequency (%) table before finalizing your article.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ مضمون مکمل کرنے سے پہلے Words، Sentences اور Frequency (%) ٹیبل ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी आर्टिकल्स और टेक्स्ट ड्राफ़्ट्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण लेखों और टेक्स्ट ड्राफ़्ट्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups of important articles and drafts using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم مضامین اور ڈرافٹس کا JSON بیک اپ کسٹم فائل نام کے ساتھ ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा टेक्स्ट लिखने या पेस्ट करने के बाद Editor और Frequency टैब्स से वर्ड काउंट और कीवर्ड डेंसिटी चेक करें और अपने इम्पोर्टेन्ट ड्राफ़्ट्स का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव टेक्स्ट लिखने या पेस्ट करने के बाद Editor और Frequency टैब्स से शब्द गणना और कीवर्ड घनत्व जाँचें और अपने महत्वपूर्ण ड्राफ़्ट्स का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify word count and keyword density via the Editor and Frequency tabs after writing or pasting text, and keep a JSON backup of important drafts.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ متن لکھنے یا پیسٹ کرنے کے بعد Editor اور Frequency ٹیبز سے الفاظ کی گنتی اور کی ورڈ ڈینسٹی چیک کریں اور اپنے اہم ڈرافٹس کا JSON بیک اپ محفوظ رکھیں۔"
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
      try {
        var r = localStorage.getItem("israr_wordcount_history_v2");
        if (r !== null) return JSON.parse(r) || [];
      } catch (e) {}
      return Array.isArray(window.__wcMemHistory) ? window.__wcMemHistory.slice() : [];
    }
    function writeHistSafe(arr) {
      window.__wcMemHistory = Array.isArray(arr) ? arr.slice() : [];
      try { localStorage.setItem("israr_wordcount_history_v2", JSON.stringify(window.__wcMemHistory)); } catch (e) {}
    }
    function readRecSafe() {
      try {
        var r = localStorage.getItem("israr_wordcount_recovery_v2");
        if (r !== null) return JSON.parse(r) || [];
      } catch (e) {}
      return Array.isArray(window.__wcMemRecovery) ? window.__wcMemRecovery.slice() : [];
    }
    function writeRecSafe(arr) {
      window.__wcMemRecovery = Array.isArray(arr) ? arr.slice() : [];
      try { localStorage.setItem("israr_wordcount_recovery_v2", JSON.stringify(window.__wcMemRecovery)); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Word Counter History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Word Counter History!");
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
        var snip = String(item.text || "").substring(0, 65).replace(/\n/g, " ");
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
              '<button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.text || "") + '">Text Copy</button>' +
              '<button type="button" class="h-btn" data-rec-dl-code="' + encodeURIComponent(item.text || "") + '" data-rec-dl-id="' + esc(item.id) + '">Download</button>' +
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
          a.download = "wordcount_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_WordCounter_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Word Counter History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_WordCounter_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Smart Word Counter PRO",
          backupType: "Word Counter History",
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
            var added = list.filter(function(x) { return x && typeof x === "object" && x.text != null && !seen.has(String(x.id)); });
            writeHistSafe(added.concat(cur));
            if (typeof window.renderHistoryList === "function") window.renderHistoryList();
            alert("Word Counter History backup successfully imported and restored!");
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


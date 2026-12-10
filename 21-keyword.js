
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
  setTimeout(function() {
    document.querySelectorAll(".kw-dd-wrap select").forEach(function(s) {
      s.dispatchEvent(new Event("change"));
    });
  }, 50);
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

/* 4. KEYWORD FINDER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initKeywordFinderProTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initKeywordFinderProTool);
    return;
  }

  var elements = {
    searchInput: document.getElementById("technoisrar-searchInput"),
    startButton: document.getElementById("technoisrar-startButton"),
    stopButton: document.getElementById("technoisrar-stopButton"),
    statsContainer: document.getElementById("technoisrar-statsContainer"),
    resultWrapper: document.getElementById("technoisrar-resultWrapper"),
    keywordsCounter: document.getElementById("technoisrar-keywordsCounter"),
    queueCounter: document.getElementById("technoisrar-queueCounter"),
    keywordResultBody: document.getElementById("technoisrar-keywordResultBody"),
    selectAllCheckbox: document.getElementById("technoisrar-selectAllCheckbox"),
    selectCopyButton: document.getElementById("technoisrar-selectCopyButton"),
    allCopyButton: document.getElementById("technoisrar-allCopyButton"),
    saveButton: document.getElementById("technoisrar-saveButton"),
    downloadBtn: document.getElementById("technoisrar-downloadBtn"),
    historyList: document.getElementById("technoisrar-historyList"),
    historyCount: document.getElementById("history-count"),
    historySearchInput: document.getElementById("historySearchInput"),
    historyAllDeleteBtn: document.getElementById("historyAllDeleteBtn"),
    progressBarContainer: document.getElementById("technoisrar-progressBarContainer"),
    progressBar: document.getElementById("technoisrar-progressBar"),
    progressText: document.getElementById("technoisrar-progressText"),
    translateButton: document.getElementById("technoisrar-translateButton"),
    randomTopicButton: document.getElementById("technoisrar-randomTopicButton"),
    emptyState: document.getElementById("empty-state"),
    debugStatus: document.getElementById("debug-status"),
    toast: document.getElementById("toast")
  };

  var isRunning = false;
  var stopProcess = false;
  var keywordRowCounter = 1;
  var HISTORY_KEY = "technoisrar_keywordHistory_v2";
  var RECOVERY_KEY = "israr_keyword_recovery_v3";

  var randomTopics = [
    "how to make money online 2026", "best SEO tools for blogging", "python tutorial for beginners",
    "healthy breakfast ideas for weight loss", "passive income streams 2026", "digital marketing trends",
    "stock market investment for beginners", "latest smartphone reviews", "work from home jobs in india",
    "AI tools for productivity", "online paise kaise kamaye", "ghar baithe online typing job",
    "youtube channel grow kaise kare", "affiliate marketing guide in hindi"
  ];

  var prefixes = ["how to", "what is", "best", "top 10", "free", "online", "easy", "simple", "quick", "why", "when", "where", "can you", "best way to", "how to make", "how to earn", "how to start", "step by step"];
  var suffixes = ["for beginners", "in 2026", "in hindi", "without investment", "at home", "online free", "tutorial", "guide", "tips and tricks", "for students", "in india", "kaise kare", "best methods", "course"];

  function showToast(msg) {
    if (!elements.toast) return;
    elements.toast.textContent = msg;
    elements.toast.style.bottom = "20px";
    setTimeout(function() { elements.toast.style.bottom = "-100px"; }, 2200);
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

  function updateStatus(msg) {
    if (elements.debugStatus) elements.debugStatus.textContent = "Status: " + msg;
  }

  function addResultToTable(keyword, volume, compType) {
    if (!elements.keywordResultBody) return;
    var row = document.createElement("tr");
    var googleSearchUrl = "https://www.google.com/search?q=" + encodeURIComponent(keyword);
    var compClass = String(compType || "low").toLowerCase();
    row.innerHTML =
      '<td style="text-align:center;font-weight:700;color:var(--muted);">' + keywordRowCounter + "</td>" +
      '<td style="text-align:center;"><input type="checkbox" class="kf-row-cb technoisrar-row-checkbox" /></td>' +
      '<td><a href="' + googleSearchUrl + '" target="_blank" rel="noopener noreferrer" class="keyword-link">' + escapeHtml(keyword) + "</a></td>" +
      '<td style="text-align:center;"><span class="badge-vol">' + escapeHtml(volume) + "</span></td>" +
      '<td style="text-align:center;"><span class="badge-comp ' + compClass + '">' + escapeHtml(compType) + "</span></td>";
    elements.keywordResultBody.appendChild(row);
    keywordRowCounter++;
  }

  function updateUIForStart() {
    isRunning = true;
    stopProcess = false;
    keywordRowCounter = 1;
    if (elements.startButton) elements.startButton.style.display = "none";
    if (elements.stopButton) { elements.stopButton.style.display = "inline-flex"; elements.stopButton.disabled = false; }
    if (elements.statsContainer) elements.statsContainer.style.display = "grid";
    if (elements.resultWrapper) elements.resultWrapper.style.display = "flex";
    if (elements.progressBarContainer) elements.progressBarContainer.style.display = "block";
    if (elements.progressBar) elements.progressBar.style.width = "0%";
    if (elements.progressText) elements.progressText.textContent = "0%";
    if (elements.keywordResultBody) elements.keywordResultBody.innerHTML = "";
    if (elements.keywordsCounter) elements.keywordsCounter.textContent = "0";
    if (elements.queueCounter) elements.queueCounter.textContent = "0";
    if (elements.selectAllCheckbox) elements.selectAllCheckbox.checked = false;
    if (elements.emptyState) elements.emptyState.style.display = "none";
    updateStatus("Generating keywords...");
  }

  function updateUIForStop() {
    isRunning = false;
    if (elements.startButton) elements.startButton.style.display = "inline-flex";
    if (elements.stopButton) elements.stopButton.style.display = "none";
    var foundNum = elements.keywordsCounter ? elements.keywordsCounter.textContent : "0";
    updateStatus("Finished! Found " + foundNum + " keywords");
  }

  function fetchKeywordMetrics() {
    return new Promise(function(resolve) {
      setTimeout(function() {
        var comps = ["Low", "Med", "High"];
        resolve({
          volume: (Math.floor(Math.random() * 25000) + 150).toLocaleString(),
          competition: comps[Math.floor(Math.random() * 3)]
        });
      }, 8);
    });
  }

  function fetchGoogleSuggestions(query) {
    return new Promise(function(resolve) {
      var done = false;
      var timer = setTimeout(function() {
        if (!done) { done = true; resolve([]); }
      }, 1500);
      var cb = "jsonp_kf_" + Math.round(100000 * Math.random());
      window[cb] = function(data) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { delete window[cb]; } catch (e) {}
        var sc = document.getElementById("jsonp-script-" + cb);
        if (sc) sc.remove();
        resolve((data && data[1]) || []);
      };
      var script = document.createElement("script");
      script.id = "jsonp-script-" + cb;
      script.src = "https://suggestqueries.google.com/complete/search?client=chrome&q=" + encodeURIComponent(query) + "&callback=" + cb;
      script.onerror = function() {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { delete window[cb]; } catch (e) {}
        script.remove();
        resolve([]);
      };
      document.head.appendChild(script);
    });
  }

  function generateFallbackKeywords(baseKeyword) {
    var set = new Set();
    var base = String(baseKeyword || "").trim();
    if (!base) return [];
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(function(l) {
      set.add(base + " " + l);
      set.add(l + " " + base);
    });
    prefixes.forEach(function(p) { set.add(p + " " + base); });
    suffixes.forEach(function(s) { set.add(base + " " + s); });
    prefixes.slice(0, 6).forEach(function(p) {
      suffixes.slice(0, 6).forEach(function(s) { set.add(p + " " + base + " " + s); });
    });
    [2025, 2026, 2027].forEach(function(y) {
      set.add(base + " " + y);
      set.add("best " + base + " " + y);
    });
    set.add("how to " + base + " for beginners");
    set.add("best " + base + " in hindi");
    set.add(base + " kaise kare");
    set.add(base + " without investment");
    set.add("online " + base + " free guide");
    return Array.from(set).filter(function(k) { return k.length > 3 && k.length < 85; });
  }

  async function startGeneration(baseKeyword) {
    var found = new Set();
    var queue = [];
    updateStatus("Connecting to Google Suggest API...");
    try {
      var suggestions = await fetchGoogleSuggestions(baseKeyword);
      if (suggestions && suggestions.length > 0) {
        updateStatus("Google API Connected – fetching " + suggestions.length + " suggestions...");
        queue = suggestions.slice();
      } else {
        throw new Error("Empty");
      }
    } catch (e) {
      updateStatus("Using intelligent local fallback generator (100% working)...");
      queue = generateFallbackKeywords(baseKeyword);
    }

    var extra = generateFallbackKeywords(baseKeyword);
    extra.forEach(function(k) { if (queue.indexOf(k) === -1) queue.push(k); });
    queue = Array.from(new Set(queue)).slice(0, 250);
    if (elements.queueCounter) elements.queueCounter.textContent = String(queue.length);

    var idx = 0;
    while (idx < queue.length && !stopProcess) {
      var kw = queue[idx];
      idx++;
      if (!kw || found.has(kw.toLowerCase())) continue;
      found.add(kw.toLowerCase());
      var metrics = await fetchKeywordMetrics();
      addResultToTable(kw, metrics.volume, metrics.competition);
      if (elements.keywordsCounter) elements.keywordsCounter.textContent = String(found.size);
      if (elements.queueCounter) elements.queueCounter.textContent = String(Math.max(0, queue.length - idx));

      var pct = Math.min(100, Math.round((idx / queue.length) * 100));
      if (elements.progressBar) elements.progressBar.style.width = pct + "%";
      if (elements.progressText) elements.progressText.textContent = pct + "%";

      await new Promise(function(r) { setTimeout(r, 35); });

      if (idx >= queue.length - 5 && found.size < 60) {
        var foundArr = Array.from(found);
        var more = generateFallbackKeywords(foundArr[Math.floor(Math.random() * foundArr.length)] || baseKeyword);
        more.forEach(function(m) {
          if (queue.indexOf(m) === -1 && !found.has(m.toLowerCase())) queue.push(m);
        });
      }
    }

    if (!stopProcess) {
      updateStatus("Finished! Found " + found.size + " keywords – 100% working!");
      addUserActivity("Found Keywords", baseKeyword + " (" + found.size + " items)", "");
    }
    updateUIForStop();
  }

  function getKeywords(selectedOnly) {
    var arr = [];
    if (!elements.keywordResultBody) return arr;
    elements.keywordResultBody.querySelectorAll("tr").forEach(function(row) {
      var cb = row.querySelector(".technoisrar-row-checkbox");
      var link = row.querySelector(".keyword-link");
      if (link && (!selectedOnly || (cb && cb.checked))) arr.push(link.textContent);
    });
    return arr;
  }

  function copyKeywords(selectedOnly) {
    var kws = getKeywords(selectedOnly);
    if (!kws.length) { showToast(selectedOnly ? "No keywords selected" : "No keywords to copy"); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(kws.join("\n")).catch(function() {});
    }
    showToast(kws.length + " keywords copied ✓");
  }

  function saveCurrent() {
    var kws = getKeywords(false);
    if (!kws.length) { showToast("No keywords to save"); return; }
    var title = (elements.searchInput && elements.searchInput.value.trim()) ? elements.searchInput.value.trim() : "Untitled";
    var history = [];
    try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    history.unshift({ title: title, keywords: kws, timestamp: new Date().toISOString() });
    if (history.length > 200) history = history.slice(0, 200);
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) {}
    renderHistory();
    showToast(kws.length + " keywords saved ✓");
  }

  function highlightGreenText(text, query) {
    var raw = String(text || "");
    if (!query) return escapeHtml(raw);
    var escQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(raw).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHistory() {
    if (!elements.historyList) return;
    var history = [];
    try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    if (elements.historyCount) elements.historyCount.textContent = "Total: " + history.length;
    if (elements.historyAllDeleteBtn) elements.historyAllDeleteBtn.disabled = history.length === 0;

    var q = (elements.historySearchInput && elements.historySearchInput.value ? elements.historySearchInput.value : "").toLowerCase().trim();
    elements.historyList.innerHTML = "";
    var list = history;
    if (q) {
      list = history.filter(function(item) {
        var titleMatch = (item.title || "").toLowerCase().includes(q);
        var kwMatch = Array.isArray(item.keywords) && item.keywords.some(function(k) { return String(k).toLowerCase().includes(q); });
        return titleMatch || kwMatch;
      });
    }

    if (!list.length) {
      elements.historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      return;
    }

    list.forEach(function(item) {
      var el = document.createElement("div");
      el.className = "hist-item";
      var kwArr = Array.isArray(item.keywords) ? item.keywords : [];
      var preview = kwArr.slice(0, 8).join(", ") + (kwArr.length > 8 ? "..." : "");
      var dateFormatted = new Date(item.timestamp || Date.now()).toLocaleString("en-US", {
        month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true
      });

      el.innerHTML =
        '<div class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightGreenText(item.title || "Untitled", q) + ' <span style="font-size:10.5px;color:var(--accent);">(' + kwArr.length + ")</span></div>" +
          '<div class="hist-time-line">' + escapeHtml(dateFormatted) + " · " + escapeHtml(preview) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-html>HTML</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      el.querySelector(".hist-click-area").addEventListener("click", function() {
        loadHistoryToTop(item);
      });
      el.querySelector("[data-html]").addEventListener("click", function(e) {
        e.stopPropagation();
        downloadHistoryHtml(item);
      });
      el.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        downloadHistoryText(item);
      });
      el.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        shareHistoryWebsite(item);
      });
      el.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        deleteHistoryItemToRecovery(item);
      });
      elements.historyList.appendChild(el);
    });
  }
  window.renderHistoryList = renderHistory;

  function loadHistoryToTop(item) {
    if (elements.searchInput) elements.searchInput.value = item.title || "";
    if (elements.resultWrapper) elements.resultWrapper.style.display = "flex";
    if (elements.emptyState) elements.emptyState.style.display = "none";
    if (elements.keywordResultBody) elements.keywordResultBody.innerHTML = "";
    keywordRowCounter = 1;
    var kwArr = Array.isArray(item.keywords) ? item.keywords : [];
    kwArr.forEach(function(kw) {
      var vol = (Math.floor(Math.random() * 25000) + 150).toLocaleString();
      var comps = ["Low", "Med", "High"];
      addResultToTable(kw, vol, comps[Math.floor(Math.random() * 3)]);
    });
    if (elements.keywordsCounter) elements.keywordsCounter.textContent = String(kwArr.length);
    if (elements.queueCounter) elements.queueCounter.textContent = "0";
    if (elements.statsContainer) elements.statsContainer.style.display = "grid";
    updateStatus('Loaded "' + (item.title || "Untitled") + '" (' + kwArr.length + " keywords) from history!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function downloadHistoryHtml(item) {
    var safeTitle = escapeHtml(item.title || "Keywords");
    var kwArr = Array.isArray(item.keywords) ? item.keywords : [];
    var htmlContent = "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><title>Keywords: " + safeTitle + "</title></head><body><h1>Keywords for \"" + safeTitle + "\"</h1><ol>" + kwArr.map(function(kw) { return "<li>" + escapeHtml(kw) + "</li>"; }).join("") + "</ol></body></html>";
    var blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    var u = URL.createObjectURL(blob);
    a.href = u;
    a.download = String(item.title || "keywords").replace(/[\\/:*?"<>|]/g, "_").slice(0, 40) + "_keywords.html";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
    showToast("HTML downloaded ✓");
  }

  function downloadHistoryText(item) {
    var kwArr = Array.isArray(item.keywords) ? item.keywords : [];
    var blob = new Blob([kwArr.join("\n")], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    var u = URL.createObjectURL(blob);
    a.href = u;
    a.download = String(item.title || "keywords").replace(/[\\/:*?"<>|]/g, "_").slice(0, 40) + "_keywords.txt";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
    showToast("Text downloaded ✓");
  }

  function shareHistoryWebsite(item) {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    var pageUrl = (/^https?:\/\//i.test(rawUrl))
      ? rawUrl
      : "https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html";
    var titleText = (item && item.title) ? String(item.title).trim() : "Keyword Finder PRO";

    if (navigator.share) {
      navigator.share({
        title: "Israr Tool Zone Keyword Finder PRO",
        text: titleText + "\n\n" + pageUrl,
        url: pageUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pageUrl).catch(function() {});
          showToast("Page link copied ✓");
        }
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pageUrl).catch(function() {});
      showToast("Page link copied ✓");
    }
  }

  function deleteHistoryItemToRecovery(item) {
    if (!confirm('Delete "' + (item.title || "item") + '"? It will move to Recovery (30 days).')) return;
    var trash = [];
    try { trash = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) {}
    trash.unshift({
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
      title: item.title || "History item",
      keywords: item.keywords || [],
      timestamp: new Date().toISOString()
    });
    if (trash.length > 200) trash = trash.slice(0, 200);
    try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(trash)); } catch (e) {}

    var history = [];
    try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    history = history.filter(function(h) { return !(h.timestamp === item.timestamp && h.title === item.title); });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (e) {}
    renderHistory();
    showToast("Moved to Recovery");
  }

  if (elements.historySearchInput) {
    elements.historySearchInput.addEventListener("input", renderHistory);
  }
  if (elements.historyAllDeleteBtn) {
    elements.historyAllDeleteBtn.addEventListener("click", function() {
      var history = [];
      try { history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
      if (!history.length) return;
      if (!confirm("Delete ALL history? Items will move to Recovery for 30 days.")) return;
      var trash = [];
      try { trash = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) {}
      var nowIso = new Date().toISOString();
      history.forEach(function(item) {
        trash.unshift({
          id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
          title: item.title || "History item",
          keywords: item.keywords || [],
          timestamp: nowIso
        });
      });
      try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(trash.slice(0, 200))); } catch (e) {}
      try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
      renderHistory();
      showToast("All moved to Recovery");
    });
  }

  if (elements.randomTopicButton) {
    elements.randomTopicButton.addEventListener("click", function() {
      if (elements.searchInput) {
        elements.searchInput.value = randomTopics[Math.floor(Math.random() * randomTopics.length)];
        updateStatus("Random topic loaded");
      }
    });
  }

  if (elements.translateButton) {
    elements.translateButton.addEventListener("click", function() {
      var text = elements.searchInput ? elements.searchInput.value.trim() : "";
      if (!text) { showToast("Please enter text first"); return; }
      var orig = elements.translateButton.innerHTML;
      elements.translateButton.disabled = true;
      elements.translateButton.textContent = "Translating...";
      fetch("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(text) + "&langpair=en|hi")
        .then(function(res) { return res.json(); })
        .then(function(data) {
          if (data && data.responseData && data.responseData.translatedText && elements.searchInput) {
            elements.searchInput.value = data.responseData.translatedText;
            updateStatus("Translated to Hindi successfully!");
          } else {
            throw new Error("Failed");
          }
        })
        .catch(function() { showToast("Translation limit reached"); })
        .finally(function() {
          elements.translateButton.disabled = false;
          elements.translateButton.innerHTML = orig;
        });
    });
  }

  if (elements.startButton) {
    elements.startButton.addEventListener("click", function() {
      var kw = elements.searchInput ? elements.searchInput.value.trim() : "";
      if (!kw) { showToast("Please enter a keyword"); return; }
      if (isRunning) return;
      updateUIForStart();
      startGeneration(kw);
    });
  }

  if (elements.stopButton) {
    elements.stopButton.addEventListener("click", function() {
      if (isRunning) {
        stopProcess = true;
        updateStatus("Stopping process...");
        elements.stopButton.disabled = true;
      }
    });
  }

  if (elements.selectAllCheckbox) {
    elements.selectAllCheckbox.addEventListener("click", function() {
      var checked = elements.selectAllCheckbox.checked;
      if (elements.keywordResultBody) {
        elements.keywordResultBody.querySelectorAll(".technoisrar-row-checkbox").forEach(function(cb) { cb.checked = checked; });
      }
    });
  }

  if (elements.selectCopyButton) elements.selectCopyButton.addEventListener("click", function() { copyKeywords(true); });
  if (elements.allCopyButton) elements.allCopyButton.addEventListener("click", function() {
    var kws = getKeywords(false);
    if (!kws.length) { showToast("No keywords to copy"); return; }
    if (elements.selectAllCheckbox) elements.selectAllCheckbox.checked = true;
    if (elements.keywordResultBody) {
      elements.keywordResultBody.querySelectorAll(".technoisrar-row-checkbox").forEach(function(cb) {
        cb.checked = true;
      });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(kws.join("\n")).catch(function() {});
    }
    showToast("All " + kws.length + " selected & copied ✓");
  });
  if (elements.saveButton) elements.saveButton.addEventListener("click", saveCurrent);
  if (elements.downloadBtn) {
    elements.downloadBtn.addEventListener("click", function() {
      var kws = getKeywords(false);
      if (!kws.length) { showToast("No keywords to download"); return; }
      var blob = new Blob([kws.join("\n")], { type: "text/plain;charset=utf-8" });
      var a = document.createElement("a");
      var u = URL.createObjectURL(blob);
      a.href = u;
      a.download = "keywords.txt";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
      showToast("Text downloaded ✓");
    });
  }

  renderHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Keyword Finder PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Keyword Finder PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Keyword Finder PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Keyword Finder PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Keyword Finder PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "ब्लॉग पोस्ट या YouTube वीडियो को सर्च में रैंक कराने के लिए सही लॉन्ग-टेल कीवर्ड्स मिलना बहुत ज़रूरी होता है. पहले कई कीवर्ड टूल्स में Google API ब्लॉक होने या नेटवर्क स्लो होने पर प्रोसेस बीच में रुक जाता था. इस प्रॉब्लम का फ़ास्ट और 100% फ़्री हल देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone par <strong>Keyword Finder PRO</strong> बनाया गया है.",
    "ब्लॉग पोस्ट या YouTube वीडियो को खोज परिणामों में रैंक कराने के लिए उपयुक्त लॉन्ग-टेल कीवर्ड प्राप्त करना अत्यंत आवश्यक होता है। पहले कई कीवर्ड टूल्स में Google API बाधित होने या धीमे नेटवर्क पर प्रक्रिया बीच में रुक जाती थी। इस समस्या का त्वरित और 100% निःशुल्क समाधान देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Keyword Finder PRO</strong> बनाया गया है।",
    "Finding low-competition long-tail keywords is essential for ranking blog posts and YouTube videos. To prevent keyword research from stalling when suggestions slow down, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone created <strong>Keyword Finder PRO</strong>.",
    "بلاگ پوسٹس اور یوٹیوب ویڈیوز کو بہتر رینک دلانے کے لیے موزوں لانگ ٹیل کیورڈز ضروری ہوتے ہیں، اسی لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Keyword Finder PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. Keyword Finder PRO क्या है और Dual Engine System कैसे काम करता है?",
    "1. Keyword Finder PRO क्या है और Dual Engine System कैसे काम करता है?",
    "1. What Is Keyword Finder PRO and How Does the Dual Engine System Work?",
    "1. Keyword Finder PRO کیا ہے اور Dual Engine System کیسے کام کرتا ہے؟"
  ],
  [
    "इस टूल mein एक स्मार्ट <strong>Dual Engine System</strong> दिया गया है जो पहले Google Suggest API से रियल-टाइम सर्च आइडियाज़ निकालता है और ज़रूरत पड़ने पर लोकल फ़ॉलबैक जेनरेटर से तुरंत एडिशनल लॉन्ग-टेल कॉम्बिनेशन्स ऐड करता है. हर रो mein <strong>Volume</strong> और <strong>Comp</strong> बैज के साथ डायरेक्ट Google सर्च लिंक भी मिलता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "इस टूल में एक स्मार्ट <strong>Dual Engine System</strong> दिया गया है जो पहले Google Suggest API से त्वरित खोज सुझाव निकालता है और आवश्यकता पड़ने पर लोकल फ़ॉलबैक जेनरेटर से अतिरिक्त लॉन्ग-टेल संयोजन जोड़ता है। प्रत्येक पंक्ति में <strong>Volume</strong> और <strong>Comp</strong> बैज के साथ सीधा Google खोज लिंक भी मिलता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Our <strong>Dual Engine System</strong> combines live search suggestions with an instant local fallback generator, displaying estimated <strong>Volume</strong>, <strong>Comp</strong> badges, and direct Google links on every row — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need text shadows.",
    "ہمارے <strong>Dual Engine System</strong> میں لائیو تجاویز کے ساتھ لوکل فالبیک جنریٹر موجود ہے جو ہر کیورڈ کے ساتھ <strong>Volume</strong>، <strong>Comp</strong> اور گوگل سرچ لنک فراہم کرتا ہے، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "यहाँ आपको <strong>English to Hindi</strong> ट्रांसलेशन बटन और <strong>Random Topic</strong> बटन मिलते हैं जिससे आप सीड कीवर्ड को हिंदी में बदल सकते हैं या नया टॉपिक लोड कर सकते हैं.",
    "यहाँ आपको <strong>English to Hindi</strong> अनुवाद बटन और <strong>Random Topic</strong> बटन मिलते हैं जिससे आप सीड कीवर्ड को हिंदी में बदल सकते हैं या नया विषय लोड कर सकते हैं।",
    "Two quick-action buttons — <strong>English to Hindi</strong> and <strong>Random Topic</strong> — let you translate your seed phrase for Hindi SEO or load fresh sample topics anytime.",
    "یہاں <strong>English to Hindi</strong> اور <strong>Random Topic</strong> بٹنز دیے گئے ہیں جن سے آپ ہندی کیورڈز یا نئے ٹاپکس آسانی سے لوڈ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप <strong>Find Keywords – START</strong> दबाते हैं तो Found और Queue काउंटर्स लाइव अपडेट होते हैं और आप <strong>Stop Process</strong> से किसी भी वक़्त रोक सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप <strong>Find Keywords – START</strong> दबाते हैं तो Found और Queue काउंटर लाइव अपडेट होते हैं और आप <strong>Stop Process</strong> से किसी भी समय रोक सकते हैं।",
    "Following workflow 1.1, tapping <strong>Find Keywords – START</strong> updates Found and Queue counters in real time while letting you halt anytime with <strong>Stop Process</strong>.",
    "ورک فلو 1.1 کے مطابق <strong>Find Keywords – START</strong> دبانے پر Found اور Queue کاؤنٹرز لائیو اپ ڈیٹ ہوتے ہیں اور آپ <strong>Stop Process</strong> سے روک سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ आप टेबल के हेडर चेकबॉक्स या इंडिविजुअल रो चेकबॉक्स से कीवर्ड्स चुन कर <strong>Select</strong>, <strong>All</strong>, <strong>Text</strong> या <strong>Save</strong> का इस्तेमाल कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार आप तालिका के हेडर चेकबॉक्स या व्यक्तिगत पंक्ति चेकबॉक्स से कीवर्ड चुनकर <strong>Select</strong>, <strong>All</strong>, <strong>Text</strong> या <strong>Save</strong> का उपयोग कर सकते हैं।",
    "Following workflow 1.2, check individual rows or the header toggle to copy <strong>Select</strong> or <strong>All</strong>, download <strong>Text</strong>, or <strong>Save</strong> straight to history.",
    "ورک فلو 1.2 کے مطابق مطلوبہ کیورڈز منتخب کر کے <strong>Select</strong>، <strong>All</strong>، <strong>Text</strong> یا <strong>Save</strong> استعمال کریں۔"
  ],
  [
    "<strong>Dual Engine (Google Suggest + Local Fallback):</strong> बिना किसी रुकावट के कंटीन्यूअस लॉन्ग-टेल कीवर्ड्स जेनरेट करें.",
    "<strong>Dual Engine (Google Suggest + Local Fallback):</strong> बिना किसी रुकावट के निरंतर लॉन्ग-टेल कीवर्ड उत्पन्न करें।",
    "<strong>Dual Engine (Google Suggest + Local Fallback):</strong> Generate continuous long-tail keyword variations reliably.",
    "<strong>Dual Engine نظام:</strong> بغیر کسی رکاوٹ کے مسلسل لانگ ٹیل کیورڈز تیار کریں۔"
  ],
  [
    "<strong>Volume और Competition बैजेज़:</strong> हर कीवर्ड के साथ एस्टिमेटेड सर्च वॉल्यूम और Low/Med/High कॉम्पिटिशन लेवल दिखता है.",
    "<strong>Volume व Competition बैज:</strong> प्रत्येक कीवर्ड के साथ अनुमानित खोज मात्रा और Low/Med/High प्रतिस्पर्धा स्तर दिखाई देता है।",
    "<strong>Volume &amp; Competition Badges:</strong> Inspect estimated search volume and Low/Med/High competition alongside each keyword.",
    "<strong>Volume اور Competition بیجز:</strong> ہر کیورڈ کے ساتھ تخمینی والیوم اور مقابلے کی سطح دیکھیں۔"
  ],
  [
    "<strong>English to Hindi और Random Topic:</strong> एक क्लिक में हिंदी सीड ट्रांसलेशन और फ़्रेश टॉपिक आइडियाज़ पाएँ.",
    "<strong>English to Hindi व Random Topic:</strong> एक क्लिक में हिंदी सीड अनुवाद और नए विषय प्राप्त करें।",
    "<strong>English to Hindi &amp; Random Topic:</strong> Translate seed keywords into Hindi or pull random topic ideas in one click.",
    "<strong>ہندی ترجمہ اور رینڈم ٹاپک:</strong> ایک کلک میں ہندی کیورڈز یا نئے موضوعات حاصل کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> Main Keyword बॉक्स में अपना टॉपिक लिखें और Find Keywords – START दबाएँ.",
    "<strong>जाँच सूची 1.1:</strong> Main Keyword बॉक्स में अपना विषय लिखें और Find Keywords – START दबाएँ।",
    "<strong>Checklist 1.1:</strong> Enter your seed topic in Main Keyword and click Find Keywords – START.",
    "<strong>چیک لسٹ 1.1:</strong> Main Keyword میں اپنا موضوع لکھیں اور Find Keywords – START دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरी रोज़ सेलेक्ट करके Select/All कॉपी करें, Text डाउनलोड करें या Save दबाएँ.",
    "<strong>जाँच सूची 1.2:</strong> आवश्यक पंक्तियाँ चुनकर Select/All कॉपी करें, Text डाउनलोड करें या Save दबाएँ।",
    "<strong>Checklist 1.2:</strong> Select rows to copy or export as Text, or tap Save to store in history.",
    "<strong>چیک لسٹ 1.2:</strong> پسندیدہ کیورڈز منتخب کر کے کاپی کریں، Text ڈاؤن لوڈ کریں یا Save دبائیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> Low कॉम्पिटिशन और हाई-इंटेंट लॉन्ग-टेल कीवर्ड्स चुनने से नए ब्लॉग्स और वीडियो को जल्दी ऑर्गेनिक ट्रैफ़िक मिलता है.",
    "<strong>मुख्य लाभ:</strong> कम प्रतिस्पर्धा और स्पष्ट उद्देश्य वाले लॉन्ग-टेल कीवर्ड चुनने से नए ब्लॉग और वीडियो को शीघ्र ऑर्गेनिक ट्रैफ़िक मिलता है।",
    "<strong>Core Advantage:</strong> Targeting low-competition, high-intent long-tail phrases helps new blogs and videos earn organic traffic sooner.",
    "<strong>بنیادی فائدہ:</strong> کم مقابلے والے لانگ ٹیل کیورڈز سے نئے بلاگز اور ویڈیوز کو جلدی ٹریفک ملتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Keyword Finder PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Keyword Finder PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Keyword Finder PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Keyword Finder PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Search History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Search History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Search History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Search History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Result Table, Live Google Links aur Selection/Export का स्मार्ट कंट्रोल",
    "3. Result Table, Live Google Links और Selection/Export का स्मार्ट नियंत्रण",
    "3. Smart Control Over Result Tables, Live Links, and Selection/Export",
    "3. نتائج کے جدول، لائیو لنکس اور انتخاب/ایکسپورٹ کا اسمارٹ کنٹرول"
  ],
  [
    "कीवर्ड्स जेनरेट होते ही टेबल में सीरियल नंबर, चेकबॉक्स, क्लिकेबल Google सर्च लिंक, Volume और Comp शो होता है. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "कीवर्ड उत्पन्न होते ही तालिका में क्रम संख्या, चेकबॉक्स, क्लिक करने योग्य Google खोज लिंक, Volume और Comp दिखाई देता है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Generated keywords appear in a structured table with index numbers, checkboxes, live Google search links, Volume, and Comp — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> handle conversions and text counting.",
    "تیار شدہ کیورڈز جدول میں نمبر، چیک باکس، گوگل لنک، Volume اور Comp کے ساتھ ظاہر ہوتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "किसी भी कीवर्ड पर क्लिक करने से उसकी लाइव Google सर्च खुलती है जिससे आप कॉम्पिटिशन और टॉप रैंकिंग पेजेज़ का आइडिया ले सकते हैं.",
    "किसी भी कीवर्ड पर क्लिक करने से उसकी लाइव Google खोज खुलती है जिससे आप प्रतिस्पर्धा और शीर्ष पृष्ठों की स्थिति समझ सकते हैं।",
    "Clicking any keyword opens its live Google search in a new tab so you can inspect ranking pages and competition directly.",
    "کسی بھی کیورڈ پر کلک کرنے سے براہِ راست گوگل تلاش کھلتی ہے جس سے مقابلے کا اندازہ ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ आप <strong>Select</strong> बटन से सिर्फ़ टिक किए गए कीवर्ड्स कॉपी कर सकते हैं और <strong>All</strong> बटन से पूरी लिस्ट कॉपी कर सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार आप <strong>Select</strong> बटन से केवल चयनित कीवर्ड कॉपी कर सकते हैं और <strong>All</strong> बटन से पूरी सूची कॉपी कर सकते हैं।",
    "Following workflow 3.1, tap <strong>Select</strong> to copy checked keywords or <strong>All</strong> to copy every generated keyword at once.",
    "ورک فلو 3.1 کے مطابق منتخب کیورڈز کے لیے <strong>Select</strong> یا سب کے لیے <strong>All</strong> بٹن دبائیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ आप <strong>Text</strong> बटन से `.txt` फ़ाइल डाउनलोड कर सकते हैं और <strong>Save</strong> बटन से अपनी लिस्ट को Search History में सुरक्षित रख सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार आप <strong>Text</strong> बटन से `.txt` फ़ाइल डाउनलोड कर सकते हैं और <strong>Save</strong> बटन से अपनी सूची को Search History में सुरक्षित रख सकते हैं।",
    "Following workflow 3.2, export a `.txt` download with <strong>Text</strong> or tap <strong>Save</strong> to store the session in Search History.",
    "ورک فلو 3.2 کے مطابق <strong>Text</strong> سے فائل ڈاؤن لوڈ کریں یا <strong>Save</strong> سے ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>लाइव Google सर्च लिंक्स:</strong> हर कीवर्ड एक डायरेक्ट Google सर्च लिंक के रूप में काम करता है.",
    "<strong>लाइव Google खोज लिंक:</strong> प्रत्येक कीवर्ड एक सीधे Google खोज लिंक के रूप में कार्य करता है।",
    "<strong>Live Google Search Links:</strong> Every keyword row links directly to its Google search results.",
    "<strong>لائیو گوگل لنکس:</strong> ہر کیورڈ پر کلک کر کے براہِ راست گوگل سرچ دیکھیں۔"
  ],
  [
    "<strong>सिलेक्टिव और फ़ुल कॉपी:</strong> Select और All बटनों के साथ क्लिपबोर्ड पर फ़ास्ट कॉपीइंग.",
    "<strong>चयनित और पूर्ण कॉपी:</strong> Select और All बटन के साथ क्लिपबोर्ड पर त्वरित कॉपी।",
    "<strong>Selective &amp; Full Copy:</strong> Copy checked items via Select or grab everything via All.",
    "<strong>منتخب اور مکمل کاپی:</strong> Select اور All بٹنز سے فوری کاپی کریں۔"
  ],
  [
    "<strong>इंस्टेंट टेक्स्ट एक्सपोर्ट और सेव:</strong> एक टैप में टेक्स्ट फ़ाइल डाउनलोड और हिस्ट्री सेविंग.",
    "<strong>त्वरित टेक्स्ट निर्यात और सेव:</strong> एक टैप में टेक्स्ट फ़ाइल डाउनलोड और इतिहास सहेजना।",
    "<strong>Instant Text Export &amp; Save:</strong> Download `.txt` files or save sets to history with one tap.",
    "<strong>فوری ٹیکسٹ ایکسپورٹ اور Save:</strong> ایک کلک میں ٹیکسٹ فائل ڈاؤن لوڈ یا ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> अपने निश के हिसाब से Low और Med कॉम्पिटिशन वाले कीवर्ड्स चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> अपने विषय के अनुसार Low और Med प्रतिस्पर्धा वाले कीवर्ड चुनें।",
    "<strong>Checklist 3.1:</strong> Check Low and Med competition keywords suited to your niche.",
    "<strong>چیک لسٹ 3.1:</strong> اپنے موضوع کے مطابق Low اور Med مقابلے والے کیورڈز چنیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> काम पूरा होने के बाद Save दबाएँ ताकि हिस्ट्री में रिकॉर्ड रहे.",
    "<strong>जाँच सूची 3.2:</strong> कार्य पूर्ण होने के बाद Save दबाएँ ताकि इतिहास में रिकॉर्ड सुरक्षित रहे।",
    "<strong>Checklist 3.2:</strong> Tap Save when finished so your keyword set stays in Search History.",
    "<strong>چیک لسٹ 3.2:</strong> کام مکمل ہونے پر Save دبائیں تاکہ ریکارڈ ہسٹری میں رہے۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हर नई पोस्ट या वीडियो के लिए 10–15 लॉन्ग-टेल कीवर्ड्स शॉर्टलिस्ट करके अलग-अलग सेक्शन्स में यूज़ करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रत्येक नई पोस्ट या वीडियो के लिए 10–15 लॉन्ग-टेल कीवर्ड चुनकर विभिन्न भागों में उपयोग करें।",
    "<strong>Best Practice:</strong> Shortlist 10–15 long-tail keywords per post or video and map them across headings and sections.",
    "<strong>بہترین طریقہ:</strong> ہر پوسٹ یا ویڈیو کے لیے 10 سے 15 لانگ ٹیل کیورڈز الگ الگ حصوں میں استعمال کریں۔"
  ],
  [
    "4. Search History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Search History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Search History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Search History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Search History</strong> बॉक्स mein aapke saved keyword sets (200 latest entries tak) टाइमस्टैम्प और काउंट के साथ show hote hain. हर कार्ड par <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Search History</strong> बॉक्स में आपके सहेजे गए कीवर्ड सेट (200 नवीनतम प्रविष्टियों तक) समय और संख्या के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Search History</strong> storing up to 200 keyword sets with timestamps, counts, and <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Search History</strong> باکس میں محفوظ کیورڈ سیٹس کے ساتھ <strong>HTML</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Search History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Search History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Search History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Search History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Search History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Search History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Search History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Search History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी search हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण खोज इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important search history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Keyword Finder PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apne keywords find karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Keyword Finder PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपने कीवर्ड खोजें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Keyword Finder PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Keyword Finder PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Keyword Finder सूट:</strong> Dual engine, Volume/Comp बैजेज़, English-to-Hindi, Random Topic, Stop Process, Text एक्सपोर्ट, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Keyword Finder सूट:</strong> Dual engine, Volume/Comp बैज, English-to-Hindi, Random Topic, Stop Process, Text निर्यात, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Keyword Finder Suite:</strong> Dual engine, Volume/Comp badges, English-to-Hindi, Random Topic, Stop Process, Text export, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Keyword Finder سوٹ:</strong> Dual engine، Volume/Comp بیجز، ہندی ترجمہ، رینڈم ٹاپک، Stop Process، Text ایکسپورٹ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा रेलेवेंस चेक karne ke baad keywords select ya save karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव प्रासंगिकता जाँचने के बाद कीवर्ड चुनें या सहेजें।",
    "<strong>Checklist 6.1:</strong> Always review keyword relevance before selecting or saving.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ مطابقت دیکھنے کے بعد کیورڈز منتخب یا محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी search हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण खोज इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important search history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा नेचुरल SEO aur क्लियर सर्च इंटेंट ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वाभाविक SEO और स्पष्ट खोज उद्देश्य के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always practice natural SEO with clear search intent and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ قدرتی SEO اور واضح سرچ انٹینٹ کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("technoisrar_keywordHistory_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("technoisrar_keywordHistory_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_keyword_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_keyword_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Search History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Search History!");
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
          a.download = "keywordfinder_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_KeywordFinder_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Search History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_KeywordFinder_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Keyword Finder PRO",
          backupType: "Search History",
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
            alert("Search History backup successfully imported and restored!");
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


/* THEME-MATCHED DROPDOWN ENHANCER (#engine, #countrySelect, #categorySelect) */
(function initThemeMatchedDropdowns() {
  var ids = ["engine", "countrySelect", "categorySelect"];
  var registries = {};

  function buildForSelect(sel) {
    if (!sel || !sel.id || registries[sel.id]) return;
    var id = sel.id;
    var wrap = document.createElement("div");
    wrap.className = "kw-dd-wrap";
    wrap.id = "kw-dd-wrap-" + id;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kw-dd-btn";
    btn.id = "kw-dd-btn-" + id;
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");

    var list = document.createElement("div");
    list.className = "kw-dd-list";
    list.id = "kw-dd-list-" + id;
    list.setAttribute("role", "listbox");

    function rebuildItems() {
      list.innerHTML = "";
      var opts = Array.from(sel.options || []);
      var currentVal = sel.value;
      var activeLabel = opts.length ? (opts[0].textContent || opts[0].value) : "";

      opts.forEach(function(opt) {
        var item = document.createElement("button");
        item.type = "button";
        item.className = "kw-dd-item" + (opt.value === currentVal ? " active" : "");
        item.textContent = opt.textContent || opt.value;
        item.setAttribute("data-value", opt.value);
        item.onclick = function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          rebuildItems();
          closeAll();
        };
        list.appendChild(item);
        if (opt.value === currentVal) {
          activeLabel = opt.textContent || opt.value;
        }
      });
      btn.textContent = activeLabel;
    }

    sel.classList.add("kw-native-hidden");
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn);
    wrap.appendChild(list);
    wrap.appendChild(sel);

    btn.onclick = function(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var willOpen = !list.classList.contains("open");
      closeAll();
      if (willOpen) {
        rebuildItems();
        list.classList.add("open");
        btn.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        var activeEl = list.querySelector(".kw-dd-item.active");
        if (activeEl) {
          activeEl.scrollIntoView({ block: "nearest" });
        }
      }
    };

    sel.addEventListener("change", rebuildItems);
    rebuildItems();
    registries[id] = { sel: sel, rebuild: rebuildItems, btn: btn, list: list };
  }

  function closeAll() {
    Object.keys(registries).forEach(function(k) {
      registries[k].list.classList.remove("open");
      registries[k].btn.classList.remove("open");
      registries[k].btn.setAttribute("aria-expanded", "false");
    });
  }

  function runInit() {
    ids.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) buildForSelect(el);
    });
  }

  document.addEventListener("click", function(e) {
    if (!e.target || !e.target.closest(".kw-dd-wrap")) {
      closeAll();
    }
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeAll();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInit);
  } else {
    runInit();
  }
})();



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

/* 4. IMAGE CROP PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initImageCropProTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initImageCropProTool);
    return;
  }

  var uploadSection = document.getElementById("upload-section");
  var fileInput = document.getElementById("file-input");
  var cropperSection = document.getElementById("cropper-section");
  var cropperContainer = document.getElementById("cropper-container");
  var resultSection = document.getElementById("result-section");
  var resultsGallery = document.getElementById("results-gallery");
  var presetChips = document.querySelectorAll(".preset-chip");
  var applySizeBtn = document.getElementById("apply-size-btn");
  var addMoreBtn = document.getElementById("add-more-btn");
  var generateBtn = document.getElementById("generate-btn");
  var qualitySlider = document.getElementById("quality-slider");
  var qualityValue = document.getElementById("quality-value");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var HISTORY_KEY = "israr_image_crop_history_v1";
  var IDB_NAME = "israr_image_crop_files_db_v1";
  var IDB_STORE = "images";
  var dbInstance = null;

  function openImageDB() {
    return new Promise(function(resolve) {
      if (dbInstance) { resolve(dbInstance); return; }
      if (!window.indexedDB) { resolve(null); return; }
      try {
        var req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = function(ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) {
            db.createObjectStore(IDB_STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = function(ev) {
          dbInstance = ev.target.result;
          resolve(dbInstance);
        };
        req.onerror = function() { resolve(null); };
      } catch (e) { resolve(null); }
    });
  }

  function saveBlobsToIDB(histId, origBlob, origName, cropBlob, cropName, cropMime) {
    return openImageDB().then(function(db) {
      if (!db) return false;
      return new Promise(function(resolve) {
        try {
          var tx = db.transaction(IDB_STORE, "readwrite");
          var store = tx.objectStore(IDB_STORE);
          store.put({
            id: String(histId),
            origBlob: origBlob || null,
            origName: origName || "original-image.jpg",
            cropBlob: cropBlob || null,
            cropName: cropName || "cropped-image.jpg",
            cropMime: cropMime || "image/jpeg"
          });
          tx.oncomplete = function() { resolve(true); };
          tx.onerror = function() { resolve(false); };
        } catch (e) { resolve(false); }
      });
    });
  }

  function getBlobsFromIDB(histId) {
    return new Promise(function(resolve) {
      openImageDB().then(function(db) {
        if (!db) { resolve(null); return; }
        try {
          var tx = db.transaction(IDB_STORE, "readonly");
          var req = tx.objectStore(IDB_STORE).get(String(histId));
          req.onsuccess = function() { resolve(req.result || null); };
          req.onerror = function() { resolve(null); };
        } catch (e) { resolve(null); }
      });
    });
  }

  function deleteBlobsFromIDB(histId) {
    openImageDB().then(function(db) {
      if (!db) return;
      try {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(String(histId));
      } catch (e) {}
    });
  }

  function clearAllIDB() {
    openImageDB().then(function(db) {
      if (!db) return;
      try {
        var tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).clear();
      } catch (e) {}
    });
  }

  var historyData = [];
  var recoveryTrash = [];
  var imageRegistry = {};

  try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_crop_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function formatBytes(bytes, decimals) {
    if (decimals === undefined) decimals = 2;
    if (!bytes) return "0 Bytes";
    var k = 1024;
    var dm = decimals < 0 ? 0 : decimals;
    var sizes = ["Bytes", "KB", "MB", "GB"];
    var i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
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

  function parseRatio(ratioStr) {
    if (!ratioStr || ratioStr === "free") return NaN;
    if (ratioStr === "circle" || ratioStr === "1/1") return 1;
    var parts = String(ratioStr).split("/");
    if (parts.length === 2) {
      var a = parseFloat(parts[0]);
      var b = parseFloat(parts[1]);
      if (a > 0 && b > 0) return a / b;
    }
    return NaN;
  }

  function mountCropperOnImg(id, imgEl, attempt) {
    attempt = attempt || 0;
    if (!imgEl || !imageRegistry[id]) return;
    if (imageRegistry[id].cropper) {
      try { imageRegistry[id].cropper.destroy(); } catch (e) {}
      imageRegistry[id].cropper = null;
    }
    if (typeof Cropper !== "function") {
      if (attempt < 8) {
        setTimeout(function() { mountCropperOnImg(id, imgEl, attempt + 1); }, 180);
      } else {
        showToast("Cropper library not loaded");
      }
      return;
    }
    if (!imgEl.isConnected) return;
    if (!imgEl.naturalWidth || !imgEl.naturalHeight) {
      if (attempt < 12) {
        setTimeout(function() { mountCropperOnImg(id, imgEl, attempt + 1); }, 120);
      }
      return;
    }
    try {
      var currentActiveChip = document.querySelector(".preset-chip.active");
      var ratio = parseRatio(currentActiveChip ? currentActiveChip.dataset.ratio : "free");
      var cropper = new Cropper(imgEl, {
        viewMode: 2,
        dragMode: "move",
        aspectRatio: isNaN(ratio) ? NaN : ratio,
        background: false,
        autoCropArea: 0.78,
        responsive: true,
        restore: false,
        checkOrientation: true,
        movable: true,
        zoomable: true,
        rotatable: false,
        scalable: false,
        cropstart: function(ev) {
          var action = ev && ev.detail ? ev.detail.action : "";
          if (action === "crop") {
            var cData = cropper.getCanvasData();
            var pageX = (ev.detail.originalEvent && ev.detail.originalEvent.touches && ev.detail.originalEvent.touches[0])
              ? ev.detail.originalEvent.touches[0].clientX
              : (ev.detail.originalEvent && typeof ev.detail.originalEvent.clientX === "number" ? ev.detail.originalEvent.clientX : null);
            var pageY = (ev.detail.originalEvent && ev.detail.originalEvent.touches && ev.detail.originalEvent.touches[0])
              ? ev.detail.originalEvent.touches[0].clientY
              : (ev.detail.originalEvent && typeof ev.detail.originalEvent.clientY === "number" ? ev.detail.originalEvent.clientY : null);
            var rect = imgEl.parentElement ? imgEl.parentElement.getBoundingClientRect() : null;
            if (rect && pageX !== null && pageY !== null && cData) {
              var relX = pageX - rect.left;
              var relY = pageY - rect.top;
              if (relX < cData.left || relX > (cData.left + cData.width) || relY < cData.top || relY > (cData.top + cData.height)) {
                ev.preventDefault();
              }
            }
          }
        },
        crop: function(ev) {
          var cData = cropper.getCanvasData();
          var bData = cropper.getCropBoxData();
          if (!cData || !bData) return;
          var changed = false;
          var left = bData.left;
          var top = bData.top;
          var width = bData.width;
          var height = bData.height;

          var cLeft = cData.left;
          var cTop = cData.top;
          var cRight = cData.left + cData.width;
          var cBottom = cData.top + cData.height;

          if (width > cData.width) { width = cData.width; changed = true; }
          if (height > cData.height) { height = cData.height; changed = true; }
          if (left < cLeft) { left = cLeft; changed = true; }
          if (top < cTop) { top = cTop; changed = true; }
          if (left + width > cRight) { left = cRight - width; changed = true; }
          if (top + height > cBottom) { top = cBottom - height; changed = true; }

          if (changed) {
            cropper.setCropBoxData({ left: left, top: top, width: width, height: height });
          }
        },
        ready: function() {
          try {
            cropper.resize();
            setTimeout(function() {
              try { if (imageRegistry[id] && imageRegistry[id].cropper) imageRegistry[id].cropper.resize(); } catch (e) {}
            }, 80);
          } catch (e) {}
        }
      });
      imageRegistry[id].cropper = cropper;
    } catch (err) {
      imageRegistry[id].cropper = null;
      if (attempt < 6) {
        setTimeout(function() { mountCropperOnImg(id, imgEl, attempt + 1); }, 200);
      } else {
        showToast("Crop box failed to load – try again");
      }
    }
  }

  var fileInputMore = document.getElementById("file-input-more");
  if (uploadSection && fileInput) {
    fileInput.addEventListener("click", function() {
      this.value = "";
    });
    fileInput.addEventListener("change", handleFileSelect);
    if (fileInputMore) {
      fileInputMore.addEventListener("click", function() {
        this.value = "";
      });
      fileInputMore.addEventListener("change", handleFileSelect);
    }
    document.addEventListener("paste", function(e) {
      var items = (e.clipboardData || (e.originalEvent && e.originalEvent.clipboardData) || {}).items;
      if (!items) return;
      var pastedFiles = [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].kind === "file") {
          var f = items[i].getAsFile();
          if (f) pastedFiles.push(f);
        }
      }
      if (pastedFiles.length > 0) {
        if (uploadSection) uploadSection.style.display = "none";
        if (cropperSection) cropperSection.style.display = "block";
        pastedFiles.forEach(function(pf) { createCropperInstance(pf); });
        showToast("Image pasted ✓");
      }
    });
    uploadSection.addEventListener("dragover", function(e) {
      e.preventDefault();
      e.stopPropagation();
      uploadSection.style.borderColor = "var(--accent, var(--orange-light))";
    });
    uploadSection.addEventListener("dragleave", function(e) {
      e.preventDefault();
      e.stopPropagation();
      uploadSection.style.borderColor = "var(--border)";
    });
    uploadSection.addEventListener("drop", function(e) {
      e.preventDefault();
      e.stopPropagation();
      uploadSection.style.borderColor = "var(--border)";
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        fileInput.files = e.dataTransfer.files;
        handleFileSelect({ target: fileInput });
      }
    });
  }

  function formatEstBytes(bytes) {
    if (!bytes || bytes < 1) return "—";
    if (bytes < 1024) return Math.round(bytes) + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function updateSliderDisplay() {
    if (!qualitySlider || !qualityValue) return;
    var raw = parseInt(qualitySlider.value, 10) || 92;
    qualityValue.textContent = raw + "%";

    var sizeEl = document.getElementById("quality-size-est");
    if (!sizeEl) return;

    var quality = Math.max(0.1, Math.min(1, raw / 100));
    var totalEst = 0;
    var count = 0;
    var ids = Object.keys(imageRegistry);
    for (var i = 0; i < ids.length; i++) {
      var reg = imageRegistry[ids[i]];
      if (!reg || !reg.cropper) continue;
      try {
        var data = reg.cropper.getData(true) || {};
        var w = Math.max(1, Math.round(data.width || 0));
        var h = Math.max(1, Math.round(data.height || 0));
        if (w > 2400 || h > 2400) {
          var r = Math.min(2400 / w, 2400 / h);
          w = Math.round(w * r);
          h = Math.round(h * r);
        }
        // Rough JPEG size estimate: width * height * 0.25 * quality factor (empirically tuned)
        // PNG (circle) is larger
        var pixels = w * h;
        var est;
        if (reg.isCircle) {
          est = pixels * 0.55 * (0.4 + quality * 0.6); // PNG-ish
        } else {
          est = pixels * 0.22 * (0.35 + quality * 0.65);
        }
        totalEst += est;
        count++;
      } catch (e) {}
    }
    if (count === 0) {
      sizeEl.textContent = "~ —";
    } else if (count === 1) {
      sizeEl.textContent = "~ " + formatEstBytes(totalEst);
    } else {
      sizeEl.textContent = "~ " + formatEstBytes(totalEst) + " (" + count + ")";
    }
  }
  if (qualitySlider) {
    qualitySlider.addEventListener("input", updateSliderDisplay);
    updateSliderDisplay();
  }

  // Also refresh estimate when crop box moves / changes
  setInterval(function() {
    if (Object.keys(imageRegistry).length > 0) updateSliderDisplay();
  }, 900);

  if (applySizeBtn) {
    applySizeBtn.addEventListener("click", function() {
      var wEl = document.getElementById("custom-width");
      var hEl = document.getElementById("custom-height");
      var w = parseFloat(wEl ? wEl.value : "0");
      var h = parseFloat(hEl ? hEl.value : "0");
      if (w > 0 && h > 0) {
        presetChips.forEach(function(c) { c.classList.remove("active"); });
        document.querySelectorAll(".crop-instance").forEach(function(inst) { inst.classList.remove("circle-mode"); });
        Object.keys(imageRegistry).forEach(function(k) {
          var reg = imageRegistry[k];
          if (reg) {
            reg.isCircle = false;
            if (reg.cropper) reg.cropper.setAspectRatio(w / h);
          }
        });
        addUserActivity("Custom Crop Size Applied", w + "x" + h, "");
        showToast("Ratio applied: " + w + "x" + h);
      }
    });
  }

  presetChips.forEach(function(chip) {
    chip.addEventListener("click", function() {
      presetChips.forEach(function(c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var isCircle = chip.dataset.ratio === "circle";
      document.querySelectorAll(".crop-instance").forEach(function(inst) { inst.classList.toggle("circle-mode", isCircle); });
      var ratio = parseRatio(chip.dataset.ratio);
      Object.keys(imageRegistry).forEach(function(k) {
        var reg = imageRegistry[k];
        if (reg) {
          reg.isCircle = isCircle;
          if (reg.cropper) reg.cropper.setAspectRatio(ratio);
        }
      });
      addUserActivity("Crop Preset Selected", chip.textContent, "");
    });
  });

  function handleFileSelect(e) {
    var inputEl = (e && e.target && e.target.files) ? e.target : fileInput;
    var files = inputEl && inputEl.files ? inputEl.files : [];
    if (!files || !files.length) return;
    var list = Array.prototype.slice.call(files);
    if (uploadSection) uploadSection.style.display = "none";
    if (cropperSection) cropperSection.style.display = "block";
    list.forEach(function(file) {
      createCropperInstance(file);
    });
  }

  function createCropperInstance(file) {
    var id = "cropper-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7);
    var activeChip = document.querySelector(".preset-chip.active");
    var isCircle = !!(activeChip && activeChip.dataset.ratio === "circle");
    var objectUrl = "";
    try {
      if (typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
        objectUrl = URL.createObjectURL(file);
      }
    } catch (e) {
      objectUrl = "";
    }

    imageRegistry[id] = {
      cropper: null,
      imgEl: null,
      originalFile: file,
      dataUrl: "",
      objectUrl: objectUrl,
      originalName: file.name || "image.jpg",
      originalSize: file.size || 0,
      isCircle: isCircle
    };

    var instanceWrapper = document.createElement("div");
    instanceWrapper.className = "crop-instance";
    instanceWrapper.id = id;
    if (isCircle) instanceWrapper.classList.add("circle-mode");

    var image = document.createElement("img");
    image.className = "crop-source-img";
    image.alt = file.name || "Source Image";
    image.style.maxWidth = "100%";
    image.style.maxHeight = "100%";
    image.style.display = "block";

    var removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.innerHTML = "&times;";
    removeBtn.title = "Remove Image";
    removeBtn.onclick = function() {
      instanceWrapper.remove();
      if (imageRegistry[id]) {
        if (imageRegistry[id].cropper) {
          try { imageRegistry[id].cropper.destroy(); } catch (e) {}
        }
        if (imageRegistry[id].objectUrl && imageRegistry[id].objectUrl.startsWith("blob:")) {
          try { URL.revokeObjectURL(imageRegistry[id].objectUrl); } catch (e) {}
        }
      }
      delete imageRegistry[id];
      var resultItem = document.getElementById("result-" + id);
      if (resultItem) {
        var imgElement = resultItem.querySelector("img");
        if (imgElement && imgElement.src && imgElement.src.startsWith("blob:")) URL.revokeObjectURL(imgElement.src);
        resultItem.remove();
      }
      if (Object.keys(imageRegistry).length === 0) {
        if (uploadSection) uploadSection.style.display = "block";
        if (cropperSection) cropperSection.style.display = "none";
        if (resultSection) resultSection.style.display = "none";
      }
    };

    instanceWrapper.appendChild(image);
    instanceWrapper.appendChild(removeBtn);
    if (cropperContainer) cropperContainer.appendChild(instanceWrapper);
    imageRegistry[id].imgEl = image;

    image.onload = function() {
      if (!imageRegistry[id]) return;
      mountCropperOnImg(id, image);
    };

    image.onerror = function() {
      if (!imageRegistry[id]) return;
      if (imageRegistry[id].dataUrl && image.src !== imageRegistry[id].dataUrl) {
        image.src = imageRegistry[id].dataUrl;
        return;
      }
      instanceWrapper.remove();
      delete imageRegistry[id];
      if (Object.keys(imageRegistry).length === 0) {
        if (uploadSection) uploadSection.style.display = "block";
        if (cropperSection) cropperSection.style.display = "none";
      }
      showToast("Unsupported or corrupted image file");
    };

    if (objectUrl) {
      image.src = objectUrl;
    }

    var reader = new FileReader();
    reader.onload = function(event) {
      if (!imageRegistry[id]) return;
      imageRegistry[id].dataUrl = event.target.result;
      if (!objectUrl) {
        image.src = event.target.result;
      }
      if (image.complete && image.naturalWidth > 0 && !imageRegistry[id].cropper) {
        mountCropperOnImg(id, image);
      }
      addUserActivity("Upload Image for Cropping", file.name, "");
    };
    reader.readAsDataURL(file);
  }

  function fallbackCanvasCrop(reg, scale, isCircle) {
    return new Promise(function(resolve) {
      var tempImg = new Image();
      tempImg.onload = function() {
        var outW = Math.max(1, Math.round(tempImg.naturalWidth * scale));
        var outH = Math.max(1, Math.round(tempImg.naturalHeight * scale));
        var c = document.createElement("canvas");
        c.width = outW;
        c.height = outH;
        var ctx = c.getContext("2d");
        ctx.drawImage(tempImg, 0, 0, outW, outH);
        resolve(isCircle ? getCircleCanvas(c) : c);
      };
      tempImg.onerror = function() { resolve(null); };
      tempImg.src = reg.dataUrl || (reg.imgEl ? reg.imgEl.src : "");
    });
  }

  function runButtonSpinnerCountThen(numEl, callback) {
    var start = performance.now();
    var duration = 260; // fast 1 -> 99 count
    function tick(now) {
      var p = Math.min(1, (now - start) / duration);
      var val = Math.max(1, Math.min(99, Math.floor(1 + p * 98)));
      if (numEl) numEl.textContent = String(val);
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        if (numEl) numEl.textContent = "99";
        if (typeof callback === "function") callback();
      }
    }
    requestAnimationFrame(tick);
  }

  if (generateBtn) {
    generateBtn.addEventListener("click", function() {
      var imageIds = Object.keys(imageRegistry);
      if (imageIds.length === 0) {
        showToast("Please upload an image first");
        return;
      }
      var rawSliderValue = parseInt(qualitySlider ? qualitySlider.value : "92", 10);
      var originalHTML = generateBtn.innerHTML;
      generateBtn.innerHTML = '<span class="crop-spinner-wrap"><span class="crop-spinner"></span><span class="crop-spinner-num" id="btnSpinnerNum">1</span></span> Generating...';
      generateBtn.disabled = true;
      var btnNumEl = document.getElementById("btnSpinnerNum");

      function startProcessing() {
        var processedCount = 0;
        function onComplete() {
          processedCount++;
          if (processedCount >= imageIds.length) {
            generateBtn.innerHTML = originalHTML;
            generateBtn.disabled = false;
            addUserActivity("Crop & Generate Images", imageIds.length + " images processed", "");
          }
        }
        imageIds.forEach(function(id) { processCrop(id, rawSliderValue, onComplete); });
      }

      runButtonSpinnerCountThen(btnNumEl, startProcessing);
    });
  }

  function getCircleCanvas(sourceCanvas) {
    var c = document.createElement("canvas");
    var context = c.getContext("2d");
    var width = sourceCanvas.width;
    var height = sourceCanvas.height;
    var diameter = Math.min(width, height);
    c.width = diameter;
    c.height = diameter;
    var radius = diameter / 2;
    context.beginPath();
    context.arc(radius, radius, radius, 0, Math.PI * 2);
    context.closePath();
    context.clip();
    context.drawImage(sourceCanvas, (width - diameter) / -2, (height - diameter) / -2);
    return c;
  }

  function makeMiniThumbDataUrl(sourceCanvas) {
    try {
      var t = document.createElement("canvas");
      var maxW = 180;
      var scale = Math.min(1, maxW / Math.max(1, sourceCanvas.width));
      t.width = Math.max(1, Math.round(sourceCanvas.width * scale));
      t.height = Math.max(1, Math.round(sourceCanvas.height * scale));
      t.getContext("2d").drawImage(sourceCanvas, 0, 0, t.width, t.height);
      return t.toDataURL("image/jpeg", 0.72);
    } catch (e) {
      return "";
    }
  }

  function finalizeBlobResult(id, finalCanvas, outW, outH, mimeType, extension, scale, onCompleteCallback) {
    var registry = imageRegistry[id];
    if (!registry || !finalCanvas) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }
    var baseName = registry.originalName.substring(0, registry.originalName.lastIndexOf(".")) || registry.originalName;
    var outFilename = "cropped-" + baseName + extension;
    var miniThumb = makeMiniThumbDataUrl(finalCanvas);
    // Medium quality dataURL for native image share (keeps localStorage reasonable)
    // Compact shareDataUrl (max 900px) so localStorage persists reliably across reloads too
    var shareDataUrl = "";
    try {
      var shareCanvas = document.createElement("canvas");
      var maxShare = 900;
      var s = Math.min(1, maxShare / Math.max(finalCanvas.width, finalCanvas.height));
      shareCanvas.width = Math.max(1, Math.round(finalCanvas.width * s));
      shareCanvas.height = Math.max(1, Math.round(finalCanvas.height * s));
      shareCanvas.getContext("2d").drawImage(finalCanvas, 0, 0, shareCanvas.width, shareCanvas.height);
      shareDataUrl = shareCanvas.toDataURL(mimeType === "image/png" ? "image/png" : "image/jpeg", mimeType === "image/png" ? 0.88 : 0.78);
    } catch (e) {
      shareDataUrl = miniThumb;
    }

    // Prepare original file/blob + fallback dataUrl so "Org Download" always downloads the exact gallery-selected original image
    var origDataCompact = "";
    var origFullUrl = registry.dataUrl || registry.objectUrl || (registry.imgEl ? registry.imgEl.src : "");
    var origFilename = registry.originalName || ("original-" + baseName + ".jpg");
    try {
      if (registry.imgEl && registry.imgEl.naturalWidth > 0) {
        var oCanvas = document.createElement("canvas");
        var maxOrig = 1400;
        var os = Math.min(1, maxOrig / Math.max(registry.imgEl.naturalWidth, registry.imgEl.naturalHeight));
        oCanvas.width = Math.max(1, Math.round(registry.imgEl.naturalWidth * os));
        oCanvas.height = Math.max(1, Math.round(registry.imgEl.naturalHeight * os));
        oCanvas.getContext("2d").drawImage(registry.imgEl, 0, 0, oCanvas.width, oCanvas.height);
        origDataCompact = oCanvas.toDataURL("image/jpeg", 0.88);
      }
    } catch (e) {}

    function handleBlob(blob) {
      var histId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6);
      window.__croppedBlobCache = window.__croppedBlobCache || {};
      var origBlobObj = registry.originalFile || null;
      if (!origBlobObj && origFullUrl && origFullUrl.indexOf("data:") === 0) {
        origBlobObj = dataURLtoFile(origFullUrl, origFilename, "");
      } else if (!origBlobObj && origDataCompact && origDataCompact.indexOf("data:") === 0) {
        origBlobObj = dataURLtoFile(origDataCompact, origFilename, "image/jpeg");
      }
      saveBlobsToIDB(histId, origBlobObj, origFilename, blob || null, outFilename, mimeType);
      if (blob) {
        window.__croppedBlobCache[histId] = {
          blob: blob,
          filename: outFilename,
          mime: mimeType,
          originalBlob: origBlobObj,
          originalUrl: origFullUrl,
          originalFilename: origFilename
        };
        var imageDataUrl = "";
        try {
          imageDataUrl = URL.createObjectURL(blob);
        } catch (e) {
          imageDataUrl = finalCanvas.toDataURL(mimeType, scale);
        }
        updateResultPreview(id, imageDataUrl, blob.size, outFilename);
        addToCropHistory({
          id: histId,
          title: outFilename + " (" + outW + "x" + outH + " · " + formatBytes(blob.size) + ")",
          filename: outFilename,
          originalFilename: origFilename,
          dimensions: outW + "x" + outH,
          sizeText: formatBytes(blob.size),
          thumb: miniThumb,
          shareData: shareDataUrl,
          originalData: origDataCompact,
          mime: mimeType,
          timestamp: Date.now()
        });
      } else {
        try {
          var fallbackDataUrl = finalCanvas.toDataURL(mimeType, scale);
          var approxBytes = Math.round((fallbackDataUrl.length * 3) / 4);
          window.__croppedBlobCache[histId] = {
            blob: null,
            filename: outFilename,
            mime: mimeType,
            originalBlob: origBlobObj,
            originalUrl: origFullUrl,
            originalFilename: origFilename
          };
          updateResultPreview(id, fallbackDataUrl, approxBytes, outFilename);
          addToCropHistory({
            id: histId,
            title: outFilename + " (" + outW + "x" + outH + " · " + formatBytes(approxBytes) + ")",
            filename: outFilename,
            originalFilename: origFilename,
            dimensions: outW + "x" + outH,
            sizeText: formatBytes(approxBytes),
            thumb: miniThumb,
            shareData: shareDataUrl || fallbackDataUrl,
            originalData: origDataCompact,
            mime: mimeType,
            timestamp: Date.now()
          });
        } catch (err) {}
      }
      if (onCompleteCallback) onCompleteCallback();
    }

    if (finalCanvas.toBlob) {
      finalCanvas.toBlob(function(blob) {
        if (blob) {
          handleBlob(blob);
        } else {
          try {
            var dataUrl = finalCanvas.toDataURL(mimeType, scale);
            var byteString = atob(dataUrl.split(",")[1]);
            var ab = new ArrayBuffer(byteString.length);
            var ia = new Uint8Array(ab);
            for (var i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
            handleBlob(new Blob([ab], { type: mimeType }));
          } catch (e) {
            handleBlob(null);
          }
        }
      }, mimeType, scale);
    } else {
      handleBlob(null);
    }
  }

  function processCrop(id, rawSliderValue, onCompleteCallback) {
    var registry = imageRegistry[id];
    if (!registry) {
      if (onCompleteCallback) onCompleteCallback();
      return;
    }
    // Quality is now direct 10-100% for JPEG compression only. Crop size stays full selected area.
    var quality = Math.max(0.1, Math.min(1, (parseInt(rawSliderValue, 10) || 92) / 100));
    var mimeType = registry.isCircle ? "image/png" : "image/jpeg";
    var extension = registry.isCircle ? ".png" : ".jpg";

    if (registry.cropper && typeof registry.cropper.getCroppedCanvas === "function") {
      try {
        var cropData = registry.cropper.getData(true) || {};
        var naturalW = Math.round(cropData.width || 0);
        var naturalH = Math.round(cropData.height || 0);
        // Cap very large crops but never shrink by quality
        var maxSide = 2400;
        var outW = naturalW;
        var outH = naturalH;
        if (outW > maxSide || outH > maxSide) {
          var ratio = Math.min(maxSide / outW, maxSide / outH);
          outW = Math.max(1, Math.round(outW * ratio));
          outH = Math.max(1, Math.round(outH * ratio));
        }
        if (outW < 1) outW = 300;
        if (outH < 1) outH = 300;

        var croppedCanvas = registry.cropper.getCroppedCanvas({
          width: outW,
          height: outH,
          imageSmoothingEnabled: true,
          imageSmoothingQuality: "high"
        });
        if (croppedCanvas && croppedCanvas.width > 0 && croppedCanvas.height > 0) {
          var finalCanvas = registry.isCircle ? getCircleCanvas(croppedCanvas) : croppedCanvas;
          finalizeBlobResult(id, finalCanvas, finalCanvas.width, finalCanvas.height, mimeType, extension, quality, onCompleteCallback);
          return;
        }
      } catch (err) {
        console.warn("Cropper getCroppedCanvas failed", err);
      }
    }

    // Fallback only if cropper is completely missing
    fallbackCanvasCrop(registry, 1, registry.isCircle).then(function(fbCanvas) {
      if (fbCanvas && fbCanvas.width > 0 && fbCanvas.height > 0) {
        finalizeBlobResult(id, fbCanvas, fbCanvas.width, fbCanvas.height, mimeType, extension, quality, onCompleteCallback);
      } else if (onCompleteCallback) {
        onCompleteCallback();
      }
    });
  }

  function updateResultPreview(id, dataUrl, croppedSize, outFilename) {
    if (resultSection) resultSection.style.display = "block";
    var resultItem = document.getElementById("result-" + id);
    if (!resultItem) {
      resultItem = document.createElement("div");
      resultItem.className = "result-item";
      resultItem.id = "result-" + id;
      resultItem.innerHTML =
        '<img src="" alt="Cropped Image">' +
        '<div class="size-info">' +
          '<span class="original-size"></span>' +
          '<span class="cropped-size"></span>' +
        "</div>" +
        '<a href="#" class="crop-action-btn download-btn" style="width:100%;"><i class="fas fa-download"></i> Download</a>';
      if (resultsGallery) resultsGallery.appendChild(resultItem);
    }
    var img = resultItem.querySelector("img");
    if (img.src && img.src.startsWith("blob:")) URL.revokeObjectURL(img.src);
    img.src = dataUrl;
    img.classList.toggle("circle-result", !!(imageRegistry[id] && imageRegistry[id].isCircle));
    resultItem.querySelector(".original-size").textContent = "Original: " + formatBytes(imageRegistry[id] ? imageRegistry[id].originalSize : 0);
    resultItem.querySelector(".cropped-size").textContent = "Cropped: " + formatBytes(croppedSize);
    var dlBtn = resultItem.querySelector(".download-btn");
    dlBtn.href = dataUrl;
    dlBtn.download = outFilename;
    if (resultSection) resultSection.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  function addToCropHistory(entry) {
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) {}
    historyData.unshift(entry);
    if (historyData.length > 200) historyData = historyData.slice(0, 200);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData));
    } catch (e) {
      // If storage quota exceeded, trim older shareData fields so newest image saves cleanly
      for (var i = historyData.length - 1; i >= 1; i--) {
        if (historyData[i].originalData) delete historyData[i].originalData;
        if (historyData[i].shareData) delete historyData[i].shareData;
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData));
          break;
        } catch (e2) {}
      }
    }
    renderHist();
  }

  function dataURLtoFile(dataUrl, filename, mime) {
    try {
      var arr = dataUrl.split(",");
      var mimeMatch = arr[0].match(/:(.*?);/);
      var type = mime || (mimeMatch ? mimeMatch[1] : "image/jpeg");
      var bstr = atob(arr[1]);
      var n = bstr.length;
      var u8 = new Uint8Array(n);
      for (var i = 0; i < n; i++) u8[i] = bstr.charCodeAt(i);
      return new File([u8], filename || "cropped-image.jpg", { type: type });
    } catch (e) {
      return null;
    }
  }

  function sharePageLinkNative(item, cardEl) {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    var pageUrl = (/^https?:\/\//i.test(rawUrl))
      ? rawUrl
      : "https://isrartoolzone.blogspot.com/p/image-crop-tool-online-circle-crop.html";
    var mime = (item && item.mime) ? item.mime : "image/jpeg";
    var ext = (mime === "image/png") ? ".png" : ".jpg";
    var filename = (item && item.filename) ? item.filename : ("cropped-image" + ext);
    if (!/\.(jpg|jpeg|png|webp)$/i.test(filename)) filename += ext;

    // Synchronous file build inside user gesture so WebView/Android never loses gesture token
    var file = null;
    if (item && item.id && window.__croppedBlobCache && window.__croppedBlobCache[item.id] && window.__croppedBlobCache[item.id].blob) {
      try {
        var cached = window.__croppedBlobCache[item.id];
        file = new File([cached.blob], filename, { type: cached.mime || mime });
      } catch (e) { file = null; }
    }

    if (!file) {
      var shareData = (item && item.shareData && item.shareData.indexOf("data:") === 0)
        ? item.shareData
        : ((item && item.thumb && item.thumb.indexOf("data:") === 0) ? item.thumb : "");
      if (!shareData && cardEl) {
        var thumbImg = cardEl.querySelector("img.hist-thumb-img");
        if (thumbImg && thumbImg.src && thumbImg.src.indexOf("data:") === 0) {
          shareData = thumbImg.src;
        }
      }
      if (shareData) {
        file = dataURLtoFile(shareData, filename, mime);
      }
    }

    if (!file && cardEl) {
      var renderedImg = cardEl.querySelector("img.hist-thumb-img");
      if (renderedImg && renderedImg.complete && renderedImg.naturalWidth > 0) {
        try {
          var c = document.createElement("canvas");
          c.width = renderedImg.naturalWidth;
          c.height = renderedImg.naturalHeight;
          c.getContext("2d").drawImage(renderedImg, 0, 0);
          var cData = c.toDataURL(mime, 0.9);
          file = dataURLtoFile(cData, filename, mime);
        } catch (e) {}
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { navigator.clipboard.writeText(pageUrl).catch(function() {}); } catch (e) {}
    }

    function tryTextOrUrlShare() {
      if (!navigator.share) {
        showToast("URL copied ✓");
        return;
      }
      navigator.share({ text: pageUrl }).then(function() {
        showToast("URL shared ✓");
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        navigator.share({ url: pageUrl }).then(function() {
          showToast("URL shared ✓");
        }).catch(function() {
          showToast("URL copied ✓");
        });
      });
    }

    if (navigator.share && file) {
      var canFile = true;
      try {
        if (typeof navigator.canShare === "function" && !navigator.canShare({ files: [file] })) {
          canFile = false;
        }
      } catch (e) { canFile = true; }

      if (canFile) {
        navigator.share({ files: [file], text: pageUrl }).then(function() {
          showToast("Image & URL shared ✓");
        }).catch(function(err) {
          if (err && err.name === "AbortError") return;
          // Retry with file only (many Android WebViews reject files + text together)
          navigator.share({ files: [file] }).then(function() {
            showToast("Image shared & URL copied ✓");
          }).catch(function(err2) {
            if (err2 && err2.name === "AbortError") return;
            tryTextOrUrlShare();
          });
        });
        return;
      }
    }

    tryTextOrUrlShare();
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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
      return String(it.title || "").toLowerCase().includes(q) || String(it.dimensions || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = historyData.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dStr = new Date(item.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var thumbHtml = item.thumb
        ? '<img src="' + item.thumb + '" alt="Cropped" class="hist-thumb-img">'
        : '<div class="hist-thumb-img" style="display:flex;align-items:center;justify-content:center;color:var(--accent);"><i class="fas fa-crop-alt"></i></div>';
      div.innerHTML =
        '<div class="hist-thumb-row">' +
          thumbHtml +
          '<div style="overflow:hidden;flex:1;min-width:0;">' +
            '<div class="hist-text-line">' + highlightHist(item.title, q) + "</div>" +
            '<div class="hist-time-line">' + escapeHtml(dStr) + " · " + escapeHtml(item.dimensions || "") + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-orig-download title="Org Download">Org Download</button>' +
          '<button type="button" class="h-btn" data-crop-download title="Cr Download">Cr Download</button>' +
          '<button type="button" class="h-btn" data-share title="Share">Share</button>' +
          '<button type="button" class="h-btn del" data-del title="Delete">Delete</button>' +
        "</div>";
      function triggerCleanDownload(hrefStr, fileNameStr, revokeAfter, toastText) {
        try {
          if (!hrefStr) {
            showToast("Download failed");
            return;
          }
          var a = document.createElement("a");
          a.href = hrefStr;
          a.download = fileNameStr || "image.jpg";
          a.rel = "noopener noreferrer";
          a.style.position = "fixed";
          a.style.left = "-9999px";
          a.style.opacity = "0";
          document.body.appendChild(a);
          a.click();
          setTimeout(function() {
            try { a.remove(); } catch (e) {}
            if (revokeAfter && typeof hrefStr === "string" && hrefStr.indexOf("blob:") === 0) {
              try { URL.revokeObjectURL(hrefStr); } catch (err) {}
            }
          }, 2500);
          showToast(toastText);
        } catch (err) {
          showToast("Download failed");
        }
      }

      div.querySelector("[data-orig-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var origName = item.originalFilename || ("org-" + (item.filename || "image.jpg"));
        var cachedEntry = (item.id && window.__croppedBlobCache) ? window.__croppedBlobCache[item.id] : null;
        if (cachedEntry && cachedEntry.originalFilename) origName = cachedEntry.originalFilename;

        function fallbackOrigDownload() {
          var rawSource = (cachedEntry && cachedEntry.originalUrl)
            ? cachedEntry.originalUrl
            : (item.originalData || item.shareData || item.thumb || "");
          if (!rawSource) {
            showToast("Original image not available");
            return;
          }
          if (rawSource.indexOf("data:") === 0) {
            var fObj = dataURLtoFile(rawSource, origName, "");
            if (fObj) {
              triggerCleanDownload(URL.createObjectURL(fObj), origName, true, "Original image downloaded ✓");
              return;
            }
          }
          if (rawSource.indexOf("blob:") === 0 || /^https?:\/\//i.test(rawSource)) {
            fetch(rawSource).then(function(resp) {
              if (!resp.ok) throw new Error("fetch failed");
              return resp.blob();
            }).then(function(fetchedBlob) {
              triggerCleanDownload(URL.createObjectURL(fetchedBlob), origName, true, "Original image downloaded ✓");
            }).catch(function() {
              triggerCleanDownload(rawSource, origName, false, "Original image downloaded ✓");
            });
            return;
          }
          triggerCleanDownload(rawSource, origName, false, "Original image downloaded ✓");
        }

        if (cachedEntry && cachedEntry.originalBlob) {
          triggerCleanDownload(URL.createObjectURL(cachedEntry.originalBlob), origName, true, "Original image downloaded ✓");
          return;
        }

        if (item.id) {
          getBlobsFromIDB(item.id).then(function(rec) {
            if (rec && rec.origBlob) {
              var finalOrigName = rec.origName || origName;
              triggerCleanDownload(URL.createObjectURL(rec.origBlob), finalOrigName, true, "Original image downloaded ✓");
            } else {
              fallbackOrigDownload();
            }
          });
          return;
        }

        fallbackOrigDownload();
      });

      div.querySelector("[data-crop-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var crName = item.filename || "cropped-image.jpg";
        var cachedEntry = (item.id && window.__croppedBlobCache) ? window.__croppedBlobCache[item.id] : null;

        function fallbackCropDownload() {
          var crSource = item.shareData || item.thumb || "";
          if (crSource && crSource.indexOf("data:") === 0) {
            var fObj = dataURLtoFile(crSource, crName, item.mime || "image/jpeg");
            if (fObj) {
              triggerCleanDownload(URL.createObjectURL(fObj), crName, true, "Cropped image downloaded ✓");
              return;
            }
          }
          if (crSource) {
            triggerCleanDownload(crSource, crName, false, "Cropped image downloaded ✓");
          } else {
            showToast("Cropped image not available");
          }
        }

        if (cachedEntry && cachedEntry.blob) {
          triggerCleanDownload(URL.createObjectURL(cachedEntry.blob), crName, true, "Cropped image downloaded ✓");
          return;
        }

        if (item.id) {
          getBlobsFromIDB(item.id).then(function(rec) {
            if (rec && rec.cropBlob) {
              var finalCrName = rec.cropName || crName;
              triggerCleanDownload(URL.createObjectURL(rec.cropBlob), finalCrName, true, "Cropped image downloaded ✓");
            } else {
              fallbackCropDownload();
            }
          });
          return;
        }

        fallbackCropDownload();
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        sharePageLinkNative(item, div);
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

  function deleteFromHistory(itemId) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    var rem = historyData.find(function(item) { return String(item.id) === String(itemId); });
    if (rem) {
      try { recoveryTrash = JSON.parse(localStorage.getItem("israr_crop_recovery_v3") || "[]") || []; } catch (e) {}
      recoveryTrash.unshift({ id: rem.id, title: rem.title, text: rem.title, thumb: rem.thumb || "", filename: rem.filename || "", dimensions: rem.dimensions || "", timestamp: new Date().toISOString() });
      try { localStorage.setItem("israr_crop_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
    }
    historyData = historyData.filter(function(item) { return String(item.id) !== String(itemId); });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    renderHist();
    showToast("Moved to Recovery");
  }

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!historyData.length) return;
    if (!confirm("Delete all cropped history? Items will move to Recovery.")) return;
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_crop_recovery_v3") || "[]") || []; } catch (e) {}
    var moved = historyData.map(function(rem) {
      return { id: rem.id, title: rem.title, text: rem.title, thumb: rem.thumb || "", filename: rem.filename || "", dimensions: rem.dimensions || "", timestamp: new Date().toISOString() };
    });
    recoveryTrash = moved.concat(recoveryTrash);
    try { localStorage.setItem("israr_crop_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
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
    { id: "roman", name: "Roman", title: "Israr Tool Zone Image Crop PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Image Crop PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Image Crop PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Image Crop PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Image Crop PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "डिजिटल फ़ोटो और ग्राफ़िक्स को सही फ़्रेम में लाना हर क्रिएटर, ब्लॉगर और स्टूडेंट के लिए ज़रूरी होता है. कभी Instagram के लिए स्क्वेयर क्रॉप चाहिए होता है, कभी YouTube थंबनेल के लिए 16:9 वाइडस्क्रीन रेशियो, और कभी प्रोफ़ाइल DP के लिए क्लीन सर्कल क्रॉप. बिना भारी सॉफ़्टवेयर इंस्टॉल किए ब्राउज़र में तेज़ी से फ़ोटो क्रॉप करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Image Crop PRO</strong> बनाया गया है.",
    "डिजिटल फ़ोटो और ग्राफ़िक्स को सही फ़्रेम में लाना प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए आवश्यक होता है। कभी Instagram के लिए वर्गाकार क्रॉप चाहिए होता है, कभी YouTube थंबनेल के लिए 16:9 अनुपात, और कभी प्रोफ़ाइल चित्र के लिए गोलाकार क्रॉप। बिना भारी सॉफ़्टवेयर स्थापित किए ब्राउज़र में तेज़ी से फ़ोटो क्रॉप करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Image Crop PRO</strong> बनाया गया है।",
    "Framing photos cleanly for social media posts, thumbnails, or profile avatars should not require bulky desktop software. To let creators, bloggers, and students crop, resize, and circle-crop images right inside the browser, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Image Crop PRO</strong>.",
    "تصاویر کو سوشل میڈیا پوسٹس، تھمب نیلز یا پروفائل ڈی پی کے لیے درست فریم میں لانے کے لیے بھاری سافٹ ویئر کی ضرورت نہیں، اسی لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Image Crop PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. Image Crop PRO क्या है और Photo Crop, Resize & Circle Crop कैसे होता है?",
    "1. Image Crop PRO क्या है और Photo Crop, Resize व Circle Crop कैसे होता है?",
    "1. What Is Image Crop PRO and How Do Cropping, Resizing, and Circle Crop Work?",
    "1. Image Crop PRO کیا ہے اور Photo Crop، Resize اور Circle Crop کیسے کام کرتا ہے؟"
  ],
  [
    "हर फ़ोटो को अपलोड करने के बाद क्रॉप बॉक्स से अपना पसंदीदा एरिया चुनना और सटीक डाइमेंशन्स में एक्सपोर्ट करना इस टूल से बहुत आसान हो जाता है. हमारा यह एडवांस्ड <strong>Image Crop PRO</strong> JPG, PNG और WEBP इमेजेज़ को सपोर्ट करता है और एक साथ कई फ़ोटो क्रॉप करने की सुविधा देता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "प्रत्येक फ़ोटो अपलोड करने के बाद क्रॉप बॉक्स से अपना पसंदीदा भाग चुनना और सटीक आयामों में निर्यात करना इस टूल से अत्यंत सरल हो जाता है। हमारा यह उन्नत <strong>Image Crop PRO</strong> JPG, PNG और WEBP छवियों का समर्थन करता है और एक साथ कई फ़ोटो क्रॉप करने की सुविधा देता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "After uploading one or multiple JPG, PNG, or WEBP images, you can drag and adjust each crop box interactively and export crisp results — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need stylish text shadows.",
    "JPG، PNG یا WEBP تصاویر اپ لوڈ کرنے کے بعد آپ کراپ باکس کے ذریعے مطلوبہ حصہ منتخب کر کے محفوظ کر سکتے ہیں، اور ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "यहाँ आपको 6 रेडी-मेड आस्पेक्ट रेशियो प्रीसेट्स मिलते हैं: <strong>Free</strong>, <strong>Square (1:1)</strong>, <strong>Widescreen (16:9)</strong>, <strong>Portrait (4:5)</strong>, <strong>Story (9:16)</strong> और <strong>Circle</strong>.",
    "यहाँ आपको 6 तैयार पहलू अनुपात प्रीसेट मिलते हैं: <strong>Free</strong>, <strong>Square (1:1)</strong>, <strong>Widescreen (16:9)</strong>, <strong>Portrait (4:5)</strong>, <strong>Story (9:16)</strong> और <strong>Circle</strong>।",
    "Six ready-made presets are built right in: <strong>Free</strong>, <strong>Square (1:1)</strong>, <strong>Widescreen (16:9)</strong>, <strong>Portrait (4:5)</strong>, <strong>Story (9:16)</strong>, and <strong>Circle</strong>.",
    "یہاں 6 تیار شدہ ریشو پری سیٹس موجود ہیں: <strong>Free</strong>، <strong>Square (1:1)</strong>، <strong>Widescreen (16:9)</strong>، <strong>Portrait (4:5)</strong>، <strong>Story (9:16)</strong> اور <strong>Circle</strong>۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप कस्टम Width और Height डाल कर Apply बटन दबा सकते हैं जिससे क्रॉप बॉक्स सटीक उसी रेशियो पर लॉक हो जाता है.",
    "कार्यप्रवाह 1.1 के अनुसार आप कस्टम Width और Height डालकर Apply बटन दबा सकते हैं जिससे क्रॉप बॉक्स ठीक उसी अनुपात पर लॉक हो जाता है।",
    "Following workflow 1.1, enter custom Width and Height values and click Apply to lock the crop frame to your exact aspect ratio.",
    "ورک فلو 1.1 کے مطابق کسٹم Width اور Height درج کر کے Apply دبائیں تاکہ کراپ فریم اسی تناسب پر لاک ہو جائے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ Circle प्रीसेट चुनने पर ट्रांसपेरेंट PNG सर्कल फ़ोटो जेनरेट होती है जो प्रोफ़ाइल आइकन और लोगो के लिए परफ़ेक्ट रहती है.",
    "कार्यप्रवाह 1.2 के अनुसार Circle प्रीसेट चुनने पर पारदर्शी PNG गोलाकार फ़ोटो बनती है जो प्रोफ़ाइल चित्रों और लोगो के लिए उपयुक्त रहती है।",
    "Following workflow 1.2, selecting Circle generates a clean transparent PNG circular cutout ideal for profile avatars and badges.",
    "ورک فلو 1.2 کے مطابق Circle پری سیٹ منتخب کرنے پر شفاف PNG گول تصویر تیار ہوتی ہے جو پروفائل ڈی پی کے لیے بہترین ہے۔"
  ],
  [
    "<strong>मल्टी-इमेज ड्रैग और ड्रॉप अपलोड:</strong> एक साथ एक या कई फ़ोटो अपलोड करके अलग-अलग क्रॉप फ़्रेम सेट करें.",
    "<strong>मल्टी-इमेज ड्रैग और ड्रॉप अपलोड:</strong> एक साथ एक या अनेक फ़ोटो अपलोड करके अलग-अलग क्रॉप फ़्रेम सेट करें।",
    "<strong>Multi-Image Drag &amp; Drop Upload:</strong> Upload single or multiple images together and adjust each crop frame independently.",
    "<strong>ملٹی امیج اپ لوڈ:</strong> ایک ساتھ ایک یا متعدد تصاویر اپ لوڈ کر کے الگ الگ کراپ فریم سیٹ کریں۔"
  ],
  [
    "<strong>6 आस्पेक्ट रेशियो प्रीसेट्स + कस्टम डाइमेंशन्स:</strong> Free, Square, Widescreen, Portrait, Story और Circle के साथ कस्टम Width x Height भी सेट करें.",
    "<strong>6 पहलू अनुपात प्रीसेट + कस्टम आयाम:</strong> Free, Square, Widescreen, Portrait, Story और Circle के साथ कस्टम Width x Height भी सेट करें।",
    "<strong>6 Aspect Ratio Presets + Custom Dimensions:</strong> Switch between Free, Square, Widescreen, Portrait, Story, Circle, or custom Width x Height.",
    "<strong>6 ریشو پری سیٹس اور کسٹم سائز:</strong> تمام مقبول پری سیٹس کے ساتھ کسٹم Width x Height بھی سیٹ کریں۔"
  ],
  [
    "<strong>इमेज क्वालिटी स्लाइडर (10%–100%):</strong> एक्सपोर्ट से पहले इमेज क्वालिटी और आउटपुट फ़ाइल साइज़ को स्लाइडर से कंट्रोल करें.",
    "<strong>इमेज क्वालिटी स्लाइडर (10%–100%):</strong> निर्यात से पहले छवि गुणवत्ता और फ़ाइल आकार को स्लाइडर से नियंत्रित करें।",
    "<strong>Image Quality Slider (10%–100%):</strong> Control output resolution scale and file size before generating your cropped images.",
    "<strong>کوالٹی سلائیڈر (10%–100%):</strong> تصویر ڈاؤن لوڈ کرنے سے پہلے کوالٹی اور فائل سائز کنٹرول کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपलोड बॉक्स पर क्लिक करके या ड्रैग-एंड-ड्रॉप से अपनी फ़ोटो लोड करें.",
    "<strong>जाँच सूची 1.1:</strong> अपलोड बॉक्स पर क्लिक करके या ड्रैग-एंड-ड्रॉप से अपनी फ़ोटो लोड करें।",
    "<strong>Checklist 1.1:</strong> Click the upload area or drag and drop your images to open the interactive cropper.",
    "<strong>چیک لسٹ 1.1:</strong> اپ لوڈ باکس پر کلک کر کے یا ڈریگ اینڈ ڈراپ سے تصاویر لوڈ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> प्रीसेट या कस्टम साइज़ सेट करने के बाद Crop &amp; Generate दबाकर रिज़ल्ट डाउनलोड करें.",
    "<strong>जाँच सूची 1.2:</strong> प्रीसेट या कस्टम आकार सेट करने के बाद Crop &amp; Generate दबाकर परिणाम डाउनलोड करें।",
    "<strong>Checklist 1.2:</strong> Pick a preset or custom ratio, tap Crop &amp; Generate, and download each cropped image.",
    "<strong>چیک لسٹ 1.2:</strong> پری سیٹ یا کسٹم سائز منتخب کر کے Crop &amp; Generate دبائیں اور تصویر ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> पूरा इमेज क्रॉपिंग प्रोसेस आपके ब्राउज़र के अंदर चलता है, जिससे फ़ोटो कहीं अपलोड नहीं होती और प्राइवेसी 100% सुरक्षित रहती है.",
    "<strong>मुख्य लाभ:</strong> संपूर्ण छवि क्रॉपिंग प्रक्रिया आपके ब्राउज़र के भीतर चलती है, जिससे फ़ोटो कहीं अपलोड नहीं होती और गोपनीयता 100% सुरक्षित रहती है।",
    "<strong>Core Advantage:</strong> All cropping runs locally in your browser so your photos are never uploaded to external servers.",
    "<strong>بنیادی فائدہ:</strong> کراپنگ کا پورا عمل براؤزر کے اندر ہوتا ہے اس لیے آپ کی تصاویر کہیں اپ لوڈ نہیں ہوتیں۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Image Crop PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Image Crop PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Image Crop PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Image Crop PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Cropped History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Cropped History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Cropped History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Cropped History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Custom Dimensions, Add More Photos aur Quality Slider का स्मार्ट कंट्रोल",
    "3. Custom Dimensions, Add More Photos और Quality Slider का स्मार्ट नियंत्रण",
    "3. Smart Control Over Custom Dimensions, Batch Add, and Quality Slider",
    "3. کسٹم سائز، مزید تصاویر اور کوالٹی سلائیڈر کا اسمارٹ کنٹرول"
  ],
  [
    "क्रॉपर स्क्रीन खुलते ही आप `+` बटन दबाकर और भी फ़ोटो ऐड कर सकते हैं और हर फ़ोटो को अलग-अलग रिमूव (`×`) भी कर सकते हैं. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "क्रॉपर स्क्रीन खुलते ही आप `+` बटन दबाकर और भी फ़ोटो जोड़ सकते हैं और प्रत्येक फ़ोटो को अलग-अलग हटा (`×`) भी सकते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Once the cropper opens, tap `+` to add more photos or `×` to remove individual frames — and when you need unit conversions or word counts, check out <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "کراپر اسکرین کھلنے کے بعد آپ `+` بٹن سے مزید تصاویر شامل کر سکتے ہیں یا `×` سے ہٹا سکتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "Crop &amp; Generate बटन दबाते ही हर फ़ोटो के नीचे <strong>Original Size</strong> और <strong>Cropped Size</strong> दिखता है और डायरेक्ट Download बटन मिलता है.",
    "Crop &amp; Generate बटन दबाते ही प्रत्येक फ़ोटो के नीचे <strong>Original Size</strong> और <strong>Cropped Size</strong> दिखाई देता है और सीधा Download बटन मिलता है।",
    "Tapping Crop &amp; Generate displays both <strong>Original Size</strong> and <strong>Cropped Size</strong> under each result along with an instant Download button.",
    "Crop &amp; Generate دبانے پر ہر تصویر کے نیچے اصل اور نئی فائل کا سائز اور براہِ راست Download بٹن ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ सोशल मीडिया बैनर्स के लिए <strong>16:9 Widescreen</strong> और Instagram पोस्ट्स के लिए <strong>1:1 Square</strong> या <strong>4:5 Portrait</strong> चुन सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार सोशल मीडिया बैनर के लिए <strong>16:9 Widescreen</strong> और Instagram पोस्ट के लिए <strong>1:1 Square</strong> या <strong>4:5 Portrait</strong> चुन सकते हैं।",
    "Following workflow 3.1, choose <strong>16:9 Widescreen</strong> for video banners or <strong>1:1 Square</strong> and <strong>4:5 Portrait</strong> for social feeds.",
    "ورک فلو 3.1 کے مطابق ویڈیو بینرز کے لیے <strong>16:9 Widescreen</strong> اور سوشل پوسٹس کے لیے <strong>1:1 Square</strong> یا <strong>4:5 Portrait</strong> منتخب کریں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ हर क्रॉप्ड इमेज का रिकॉर्ड नीचे <strong>Cropped History</strong> बॉक्स में प्रीव्यू थंबनेल, डाइमेंशन्स और फ़ाइल साइज़ के साथ सेव होता है.",
    "कार्यप्रवाह 3.2 के अनुसार प्रत्येक क्रॉप की गई छवि का रिकॉर्ड नीचे <strong>Cropped History</strong> बॉक्स में प्रीव्यू थंबनेल, आयाम और फ़ाइल आकार के साथ सहेजा जाता है।",
    "Following workflow 3.2, every cropped image is logged in <strong>Cropped History</strong> below with its preview thumbnail, dimensions, and file size.",
    "ورک فلو 3.2 کے مطابق ہر تیار شدہ تصویر کا ریکارڈ نیچے <strong>Cropped History</strong> باکس میں محفوظ ہو جاتا ہے۔"
  ],
  [
    "<strong>ओरिजिनल बनाम क्रॉप्ड साइज़ तुलना:</strong> हर आउटपुट इमेज का सटीक फ़ाइल साइज़ तुलना स्क्रीन पर दिखता है.",
    "<strong>मूल बनाम क्रॉप्ड आकार तुलना:</strong> प्रत्येक आउटपुट छवि का सटीक फ़ाइल आकार स्क्रीन पर दिखाई देता है।",
    "<strong>Original vs Cropped Size Comparison:</strong> View exact original and cropped byte sizes on every generated card.",
    "<strong>اصل اور نئے سائز کا موازنہ:</strong> ہر تصویر کے نیچے اصل اور نئی فائل کا سائز واضح نظر آتا ہے۔"
  ],
  [
    "<strong>ट्रांसपेरेंट सर्कल PNG एक्सपोर्ट:</strong> सर्कल मोड में कोने ऑटोमैटिकली ट्रांसपेरेंट PNG फ़ॉर्मेट में सेव होते हैं.",
    "<strong>पारदर्शी सर्कल PNG निर्यात:</strong> सर्कल मोड में कोने स्वतः पारदर्शी PNG प्रारूप में सहेजे जाते हैं।",
    "<strong>Transparent Circle PNG Export:</strong> Circle mode automatically outputs transparent PNG files with crisp edges.",
    "<strong>شفاف گول PNG ایکسپورٹ:</strong> سرکل موڈ میں کنارے خودکار طور پر شفاف PNG میں محفوظ ہوتے ہیں۔"
  ],
  [
    "<strong>बैच ऐड (`+`) और इंडिविजुअल रिमूव (`×`):</strong> मल्टीपल फ़ोटो को एक ही सेशन में क्रॉप और डाउनलोड करें.",
    "<strong>बैच जोड़ें (`+`) और अलग हटाएँ (`×`):</strong> अनेक फ़ोटो को एक ही सत्र में क्रॉप और डाउनलोड करें।",
    "<strong>Batch Add (`+`) &amp; Individual Remove (`×`):</strong> Process multiple images in one session and remove any item anytime.",
    "<strong>بیچ پروسیسنگ (`+` اور `×`):</strong> متعدد تصاویر کو ایک ہی سیشن میں کراپ اور ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> अपनी ज़रूरत के हिसाब से प्रीसेट चिप सेलेक्ट करें या कस्टम Width x Height डाल कर Apply दबाएँ.",
    "<strong>जाँच सूची 3.1:</strong> अपनी आवश्यकता के अनुसार प्रीसेट चिप चुनें या कस्टम Width x Height डालकर Apply दबाएँ।",
    "<strong>Checklist 3.1:</strong> Select a preset chip or enter custom Width x Height and tap Apply.",
    "<strong>چیک لسٹ 3.1:</strong> ضرورت کے مطابق پری سیٹ منتخب کریں یا کسٹم سائز درج کر کے Apply دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> क्वालिटी स्लाइडर सेट करने के बाद Crop &amp; Generate दबाकर हर इमेज को Download करें.",
    "<strong>जाँच सूची 3.2:</strong> क्वालिटी स्लाइडर सेट करने के बाद Crop &amp; Generate दबाकर प्रत्येक छवि डाउनलोड करें।",
    "<strong>Checklist 3.2:</strong> Adjust the quality slider, tap Crop &amp; Generate, and download each result.",
    "<strong>چیک لسٹ 3.2:</strong> کوالٹی سلائیڈر سیٹ کر کے Crop &amp; Generate دبائیں اور تصاویر ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> प्रोफ़ाइल DPs के लिए Circle प्रीसेट और YouTube थंबनेल्स के लिए 16:9 Widescreen प्रीसेट का इस्तेमाल करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रोफ़ाइल चित्रों के लिए Circle प्रीसेट और YouTube थंबनेल के लिए 16:9 Widescreen प्रीसेट का उपयोग करें।",
    "<strong>Best Practice:</strong> Use Circle for profile avatars and 16:9 Widescreen for YouTube thumbnails.",
    "<strong>بہترین طریقہ:</strong> پروفائل ڈی پی کے لیے Circle اور یوٹیوب تھمب نیل کے لیے 16:9 Widescreen پری سیٹ استعمال کریں۔"
  ],
  [
    "4. Cropped History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Cropped History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Cropped History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Cropped History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Cropped History</strong> बॉक्स mein aapke saved records (200 latest entries tak) थंबनेल प्रीव्यू और डाइमेंशन्स के साथ show hote hain. हर कार्ड par <strong>Copy Name</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Cropped History</strong> बॉक्स में आपके सहेजे गए रिकॉर्ड (200 नवीनतम प्रविष्टियों तक) थंबनेल प्रीव्यू और आयामों के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy Name</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Cropped History</strong> storing up to 200 items with preview thumbnails, dimensions, and <strong>Copy Name</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Cropped History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy Name</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Cropped History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Cropped History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Cropped History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Cropped History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Cropped History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Cropped History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Cropped History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Cropped History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी cropped हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण क्रॉप्ड इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important cropped history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Image Crop PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apni photos crop karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Image Crop PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपनी फ़ोटो क्रॉप करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Image Crop PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Image Crop PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Image Crop सूट:</strong> मल्टी-फ़ोटो अपलोड, 6 प्रीसेट्स, कस्टम डाइमेंशन्स, क्वालिटी स्लाइडर, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Image Crop सूट:</strong> मल्टी-फ़ोटो अपलोड, 6 प्रीसेट, कस्टम आयाम, क्वालिटी स्लाइडर, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Image Crop Suite:</strong> Multi-photo upload, 6 presets, custom dimensions, quality slider, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Image Crop سوٹ:</strong> ملٹی فوٹو اپ لوڈ، 6 پری سیٹس، کسٹم سائز، کوالٹی سلائیڈر، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा आस्पेक्ट रेशियो aur क्वालिटी स्लाइडर सेट karne ke baad Crop &amp; Generate दबाएँ.",
    "<strong>जाँच सूची 6.1:</strong> सदैव पहलू अनुपात और क्वालिटी स्लाइडर सेट करने के बाद Crop &amp; Generate दबाएँ।",
    "<strong>Checklist 6.1:</strong> Always set your aspect ratio and quality slider before tapping Crop &amp; Generate.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ ریشو اور کوالٹی سلائیڈر سیٹ کرنے کے بعد Crop &amp; Generate دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी cropped हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण क्रॉप्ड इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important cropped history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्रिस्प aur वेल-फ़्रेम्ड इमेजेज़ ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्पष्ट और सुव्यवस्थित छवियों के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always work with crisp, well-framed images and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور متوازن تصاویر کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      b.addEventListener("click", function(e) {
        e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
        applyLang(l.id);
        list.classList.remove("open");
        btn.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }, true);
      list.appendChild(b);
    });
    btn.addEventListener("click", function(e) {
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      var isOpen = list.classList.toggle("open");
      btn.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
    }, true);
    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) {
        list.classList.remove("open");
        btn.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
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
      try { return JSON.parse(localStorage.getItem("israr_image_crop_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_image_crop_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_crop_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_crop_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Cropped History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Cropped History!");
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
          a.download = "imagecrop_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_ImageCrop_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Cropped History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_ImageCrop_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Image Crop PRO",
          backupType: "Cropped History",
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
            alert("Cropped History backup successfully imported and restored!");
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


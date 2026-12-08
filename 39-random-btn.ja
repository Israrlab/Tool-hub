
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
  try { idx = parseInt(localStorage.getItem("israr_randbtn_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_randbtn_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_randbtn_theme_idx", String(idx)); localStorage.setItem("israr_randbtn_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_randbtn_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_randbtn_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. RANDOM BUTTON GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initRandomButtonGeneratorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRandomButtonGeneratorTool);
    return;
  }

  var box = document.getElementById("preview-box");
  var inputText = document.getElementById("input-text");
  var generateSolidBtn = document.getElementById("generateSolidBtn");
  var generateGradientBtn = document.getElementById("generateGradientBtn");
  var generateBorderBtn = document.getElementById("generateBorderBtn");
  var cssCodeOutput = document.getElementById("cssCodeOutput");
  var copyBtn = document.getElementById("copyBtn");
  var saveBtn = document.getElementById("saveBtn");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var HISTORY_LIMIT = 200;
  var buttonHistory = [];
  var recoveryTrash = [];
  var lastStyleMeta = { type: "Solid Button", bg: "#3882F6", color: "#ffffff", radius: "12px", border: "none", width: "220px", height: "64px", shadow: "0px 4px 10px 0px rgba(0, 0, 0, 0.2)", font: "'Lexend', sans-serif" };

  try { buttonHistory = JSON.parse(localStorage.getItem("israr_randbtn_history_v1") || "[]") || []; } catch (e) { buttonHistory = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_randbtn_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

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

  function randomHex() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  }
  function randomGradient() {
    return "linear-gradient(" + Math.floor(Math.random() * 360) + "deg, " + randomHex() + ", " + randomHex() + ")";
  }
  function randomFont() {
    var fonts = ["'Lexend', sans-serif", "'IBM Plex Sans JP', sans-serif", "Georgia, serif", "Arial, sans-serif", "Impact, sans-serif", "Verdana, sans-serif", "'Courier New', monospace"];
    return fonts[Math.floor(Math.random() * fonts.length)];
  }
  function randomBorderRadius() {
    return Math.floor(Math.random() * 51) + "px " + Math.floor(Math.random() * 51) + "px " + Math.floor(Math.random() * 51) + "px " + Math.floor(Math.random() * 51) + "px";
  }

  function generateAndApplyStyles(options) {
    options = options || {};
    var useGradient = !!options.useGradient;
    var withBorder = !!options.withBorder;
    var styles = {
      width: (Math.floor(Math.random() * 101) + 200) + "px",
      height: (Math.floor(Math.random() * 31) + 60) + "px",
      borderRadius: randomBorderRadius(),
      shadowX: Math.floor(Math.random() * 8) + "px",
      shadowY: Math.floor(Math.random() * 8) + "px",
      blur: Math.floor(Math.random() * 11) + "px",
      spread: Math.floor(Math.random() * 4) + "px",
      fontFamily: randomFont(),
      background: useGradient ? randomGradient() : randomHex(),
      border: "none"
    };

    if (withBorder) {
      var bStyles = ["solid", "dotted", "dashed"];
      styles.border = (Math.floor(Math.random() * 4) + 2) + "px " + bStyles[Math.floor(Math.random() * 3)] + " " + randomHex();
      styles.background = "transparent";
    }

    var shadowStr = styles.shadowX + " " + styles.shadowY + " " + styles.blur + " " + styles.spread + " rgba(0, 0, 0, 0.2)";

    if (box) {
      box.style.width = styles.width;
      box.style.height = styles.height;
      box.style.borderRadius = styles.borderRadius;
      box.style.background = styles.background;
      box.style.boxShadow = shadowStr;
      box.style.border = styles.border;
    }

    var textColor = "#ffffff";
    if (inputText) {
      inputText.style.fontFamily = styles.fontFamily;
      if (withBorder) {
        textColor = styles.border.split(" ")[2] || "#000000";
        inputText.style.color = textColor;
      } else {
        try {
          if (typeof tinycolor !== "undefined") {
            var bgColor = styles.background;
            if (bgColor.indexOf("gradient") !== -1) {
              var m = bgColor.match(/#[0-9a-fA-F]{3,8}/);
              bgColor = m ? m[0] : "#3882F6";
            }
            var tc = tinycolor(bgColor);
            textColor = tc.isLight() ? "#111111" : "#ffffff";
            inputText.style.color = textColor;
          } else {
            textColor = "#ffffff";
            inputText.style.color = textColor;
          }
        } catch (e) {
          textColor = "#ffffff";
          inputText.style.color = textColor;
        }
      }
    }

    var modeLabel = withBorder ? "Border Button" : (useGradient ? "Gradient Button" : "Solid Button");
    lastStyleMeta = {
      type: modeLabel,
      bg: styles.background,
      color: textColor,
      radius: styles.borderRadius,
      border: styles.border,
      width: styles.width,
      height: styles.height,
      shadow: shadowStr,
      font: styles.fontFamily
    };

    var cssCode =
      ".custom-button {\n" +
      "    width: " + styles.width + ";\n" +
      "    height: " + styles.height + ";\n" +
      "    border-radius: " + styles.borderRadius + ";\n" +
      "    background: " + styles.background + ";\n" +
      "    box-shadow: " + shadowStr + ";\n" +
      "    font-family: " + styles.fontFamily + ";\n" +
      "    border: " + styles.border + ";\n" +
      "    color: " + textColor + ";\n" +
      "    font-size: 1.5em;\n" +
      "    font-weight: 700;\n" +
      "    cursor: pointer;\n" +
      "    display: flex;\n" +
      "    align-items: center;\n" +
      "    justify-content: center;\n" +
      "    text-shadow: 1px 1px 2px rgba(0,0,0,0.5);\n" +
      "    transition: transform 0.2s ease;\n" +
      "}\n\n" +
      ".custom-button:hover {\n" +
      "    transform: scale(1.05);\n" +
      "}";

    if (cssCodeOutput) cssCodeOutput.value = cssCode.trim();
    addUserActivity("Generate Random Button", modeLabel + " Created", "");
  }

  function copyText(txt, btnEl, defaultHtml) {
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(function() {});
    }
    showToast("Copied ✓");
    if (btnEl) {
      var old = defaultHtml || btnEl.innerHTML;
      btnEl.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(function() { btnEl.innerHTML = old; }, 1600);
    }
  }

  function saveCurrentStyleToHistory(manual) {
    var code = cssCodeOutput ? cssCodeOutput.value.trim() : "";
    if (!code) {
      if (manual) showToast("Generate a button first");
      return;
    }
    try { buttonHistory = JSON.parse(localStorage.getItem("israr_randbtn_history_v1") || "[]") || []; } catch (e) {}
    if (buttonHistory.length > 0 && buttonHistory[0].text === code) {
      if (manual) showToast("Already saved in History");
      return;
    }
    var label = (inputText && inputText.value.trim() ? inputText.value.trim() : "My Button") + " (" + lastStyleMeta.type + ")";
    buttonHistory.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      label: label,
      text: code,
      meta: Object.assign({}, lastStyleMeta),
      timestamp: new Date().toISOString()
    });
    if (buttonHistory.length > HISTORY_LIMIT) buttonHistory = buttonHistory.slice(0, HISTORY_LIMIT);
    try { localStorage.setItem("israr_randbtn_history_v1", JSON.stringify(buttonHistory)); } catch (e) {}
    renderHist();
    if (manual) showToast("Saved to History ✓");
  }

  function moveBtnToRecovery(item) {
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_randbtn_recovery_v3") || "[]") || []; } catch (e) {}
    recoveryTrash.unshift(Object.assign({}, item, { id: item.id || Date.now(), timestamp: new Date().toISOString() }));
    try { localStorage.setItem("israr_randbtn_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHist() {
    if (!historyList) return;
    try { buttonHistory = JSON.parse(localStorage.getItem("israr_randbtn_history_v1") || "[]") || []; } catch (e) {}
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + buttonHistory.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = buttonHistory.filter(function(it) {
      if (!q) return true;
      return String(it.label || "").toLowerCase().includes(q) || String(it.text || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = buttonHistory.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line" style="color:var(--accent, var(--orange-light));">' + highlightHist(item.label || "Custom CSS Button", q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy CSS</button>' +
          '<button type="button" class="h-btn" data-apply>Preview</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      function applySavedItem() {
        if (cssCodeOutput) cssCodeOutput.value = item.text || "";
        if (item.meta && box) {
          box.style.width = item.meta.width || "220px";
          box.style.height = item.meta.height || "64px";
          box.style.borderRadius = item.meta.radius || "12px";
          box.style.background = item.meta.bg || "#3882F6";
          box.style.boxShadow = item.meta.shadow || "0px 4px 10px 0px rgba(0, 0, 0, 0.2)";
          box.style.border = item.meta.border || "none";
          if (inputText) {
            inputText.style.color = item.meta.color || "#ffffff";
            inputText.style.fontFamily = item.meta.font || "'Lexend', sans-serif";
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }

      div.querySelector(".hist-click-area").addEventListener("click", applySavedItem);
      div.querySelector("[data-apply]").addEventListener("click", function(e) {
        e.stopPropagation();
        applySavedItem();
        showToast("Applied to preview");
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        copyText(item.text || "", e.currentTarget, "Copy CSS");
      });
      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([item.text || ""], { type: "text/css" }));
        a.href = u;
        a.download = "custom-button-" + (item.id || Date.now()) + ".css";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        showToast("CSS Downloaded");
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this button style? It will move to Recovery.")) return;
        moveBtnToRecovery(item);
        buttonHistory = buttonHistory.filter(function(x) { return String(x.id) !== String(item.id); });
        try { localStorage.setItem("israr_randbtn_history_v1", JSON.stringify(buttonHistory)); } catch (err) {}
        renderHist();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = buttonHistory.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (generateSolidBtn) generateSolidBtn.addEventListener("click", function() {
    generateAndApplyStyles({ useGradient: false, withBorder: false });
  });
  if (generateGradientBtn) generateGradientBtn.addEventListener("click", function() {
    generateAndApplyStyles({ useGradient: true, withBorder: false });
  });
  if (generateBorderBtn) generateBorderBtn.addEventListener("click", function() {
    generateAndApplyStyles({ withBorder: true });
  });
  if (copyBtn) copyBtn.addEventListener("click", function() {
    if (!cssCodeOutput || !cssCodeOutput.value) return;
    copyText(cssCodeOutput.value, copyBtn, '<i class="fas fa-copy"></i> Copy CSS');
    addUserActivity("Copy Button CSS", "Generated Random CSS Code", "");
  });
  if (saveBtn) saveBtn.addEventListener("click", function() {
    saveCurrentStyleToHistory(true);
  });

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!buttonHistory.length) return;
    if (!confirm("Delete all button history? Items will move to Recovery.")) return;
    buttonHistory.forEach(function(it) { moveBtnToRecovery(it); });
    buttonHistory = [];
    try { localStorage.removeItem("israr_randbtn_history_v1"); } catch (e) {}
    renderHist();
    showToast("All moved to Recovery");
  });

  generateAndApplyStyles();
  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Random Button Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Random Button Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Random Button Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Random Button Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Random Button Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ वेब डिज़ाइनिंग, ब्लॉगिंग, लैंडिंग पेज डेवलपमेंट और UI प्रोटोटाइपिंग के दौर में एक अट्रैक्टिव और स्टाइलिश CSS बटन तैयार करना हर क्रिएटर की ज़रूरत बन चुका है. हर बार अलग-अलग कलर कोड्स, लीनियर ग्रेडिएंट्स, बॉर्डर रेडियस और बॉक्स शैडो वैल्यूज़ सोचने में काफ़ी वक़्त लग जाता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Random Button Generator PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र CSS बटन मेकर के रूप में तैयार किया गया है.",
    "आज के तेज़ वेब डिज़ाइनिंग, ब्लॉगिंग, लैंडिंग पेज विकास और UI प्रोटोटाइपिंग के युग में एक आकर्षक और आधुनिक CSS बटन तैयार करना प्रत्येक निर्माता की आवश्यकता बन चुका है। प्रत्येक बार भिन्न रंग कोड, ग्रेडिएंट, बॉर्डर रेडियस और बॉक्स शैडो मान सोचने में काफ़ी समय व्यतीत होता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Random Button Generator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र CSS बटन निर्माता के रूप में तैयार किया गया है।",
    "In today's fast-paced web design, blogging, landing page development, and UI prototyping workflows, crafting eye-catching CSS buttons is an everyday necessity. Choosing hex colors, linear gradients, asymmetric border radii, and subtle box shadows manually for every call-to-action takes valuable time. To eliminate creative bottlenecks, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Random Button Generator PRO</strong> as a 100% free, instant, client-side CSS button maker with live preview and production-ready code.",
    "آج کے تیز رفتار ویب ڈیزائننگ، بلاگنگ اور لینڈنگ پیج ڈویلپمنٹ کے دور میں ایک دلکش اور جدید CSS بٹن تیار کرنا ہر تخلیق کار کی ضرورت بن چکا ہے۔ ہر بار نئے کلر کوڈز، گریڈینٹس، بارڈر ریڈیس اور باکس شیڈو سوچنے میں کافی وقت لگ جاتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Random Button Generator PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Random Button Generator PRO क्या है और Solid, Gradient और Border Buttons कैसे बनते हैं?",
    "1. Random Button Generator PRO क्या है और Solid, Gradient और Border बटन कैसे बनते हैं?",
    "1. What Is Random Button Generator PRO and How Are Solid, Gradient, and Border Buttons Generated?",
    "1. Random Button Generator PRO کیا ہے اور Solid، Gradient اور Border بٹنز کیسے بنتے ہیں؟"
  ],
  [
    "पारंपरिक बटन जनरेटर्स अक्सर पुराने बॉक्सी टेम्पलेट्स देते हैं या हर सेटिंग मैन्युअली एडजस्ट करवाते हैं. लेकिन हमारा यह एडवांस्ड <strong>Random Button Generator PRO</strong> एक ही क्लिक में width, height, 4-corner border radius, box shadow, font family और contrast text color को ऑटोमैटिकली कैलकुलेट करके क्लीन CSS क्लास बना देता है. अकाउंट सिक्योरिटी के लिए हमारा <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक बटन जनरेटर अक्सर पुराने टेम्पलेट देते हैं या प्रत्येक सेटिंग हाथ से बदलवाते हैं। परंतु हमारा यह उन्नत <strong>Random Button Generator PRO</strong> एक ही क्लिक में width, height, 4-corner border radius, box shadow, font family और contrast text color की स्वतः गणना करके स्वच्छ CSS क्लास बना देता है। पासवर्ड सुरक्षा के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी देखें।",
    "Traditional button builders often rely on dated templates or tedious manual sliders. Our advanced <strong>Random Button Generator PRO</strong> computes harmonious width, height, four-corner border radius, box shadow, font family, and automatic high-contrast text color in a single click — while security tools like <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> are also ready whenever you need them.",
    "روایتی بٹن ٹولز اکثر پرانے ڈیزائن دیتے ہیں، جبکہ ہمارا جدید <strong>Random Button Generator PRO</strong> ایک کلک میں چوڑائی، اونچائی، بارڈر ریڈیس، باکس شیڈو، فونٹ اور واضح ٹیکسٹ کلر کے ساتھ صاف CSS کوڈ تیار کرتا ہے۔ پاس ورڈ سیکیورٹی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> بھی دیکھا جا سکتا ہے۔"
  ],
  [
    "प्रीव्यू एरिया को साफ़ वाइट बैकग्राउंड पर रखा गया है ताकि आपका बनाया गया बटन बिल्कुल वैसे ही दिखे जैसे किसी ब्लॉग पोस्ट, डाउनलोड बॉक्स या लैंडिंग पेज पर दिखेगा. प्रीव्यू बॉक्स के अंदर आप सीधा अपना टेक्स्ट (जैसे Download Now, Buy Now या Subscribe) टाइप करके रियल-टाइम में बटन का लुक चेक कर सकते हैं.",
    "प्रीव्यू क्षेत्र को स्वच्छ श्वेत पृष्ठभूमि पर रखा गया है ताकि आपका बनाया गया बटन बिल्कुल वैसा ही दिखाई दे जैसा किसी ब्लॉग पोस्ट, डाउनलोड बॉक्स या लैंडिंग पेज पर दिखेगा। प्रीव्यू बॉक्स के भीतर आप सीधे अपना टेक्स्ट टाइप करके वास्तविक समय में बटन का स्वरूप जाँच सकते हैं।",
    "The live preview canvas sits on a crisp white surface so every generated button appears exactly as it will on a blog post, download card, or landing page, and you can type custom button text directly inside the preview.",
    "پری ویو ایریا کو صاف سفید بیک گراؤنڈ پر رکھا گیا ہے تاکہ آپ کا تیار کردہ بٹن بالکل ویسا ہی نظر آئے جیسا بلاگ پوسٹ یا لینڈنگ پیج پر نظر آئے گا، اور آپ اس کے اندر براہِ راست اپنا ٹیکسٹ لکھ کر دیکھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप <strong>Generate Solid</strong>, <strong>Generate Gradient</strong> या <strong>Generate Border</strong> पर क्लिक करते हैं, तो टूल तुरंत नया रैंडम स्टाइल बनाकर प्रीव्यू बॉक्स पर अप्लाई करता है और नीचे <code>.custom-button</code> और <code>.custom-button:hover</code> का पूरा CSS कोड लिख देता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप <strong>Generate Solid</strong>, <strong>Generate Gradient</strong> या <strong>Generate Border</strong> पर क्लिक करते हैं, तो टूल तुरंत नई रैंडम शैली बनाकर प्रीव्यू बॉक्स पर लागू करता है और नीचे <code>.custom-button</code> और <code>.custom-button:hover</code> का संपूर्ण CSS कोड लिख देता है।",
    "Following workflow 1.1, clicking <strong>Generate Solid</strong>, <strong>Generate Gradient</strong>, or <strong>Generate Border</strong> immediately renders a fresh style on the live preview and outputs complete <code>.custom-button</code> and <code>.custom-button:hover</code> rules below.",
    "ورک فلو 1.1 کے مطابق <strong>Generate Solid</strong>، <strong>Generate Gradient</strong> یا <strong>Generate Border</strong> پر کلک کرنے سے نیا اسٹائل فوری پری ویو پر لاگو ہوتا ہے اور نیچے مکمل CSS کوڈ آ جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी CSS जनरेशन आपके अपने ब्राउज़र में होती है, इसलिए आपको किसी लॉगिन, API की या पेड प्लान की ज़रूरत नहीं पड़ती. आप जितनी बार चाहें उतने बटन स्टाइल्स फ़्री में जनरेट कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण CSS निर्माण आपके अपने ब्राउज़र में होता है, इसलिए आपको किसी लॉगिन, API कुंजी या सशुल्क योजना की आवश्यकता नहीं होती। आप जितनी बार चाहें उतनी बटन शैलियाँ निःशुल्क बना सकते हैं।",
    "Following workflow 1.2, because all CSS generation runs locally inside your browser, there are no logins, API keys, or subscription limits — generate as many styles as you like completely free.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام CSS جنریشن آپ کے براؤزر میں ہوتی ہے، اس لیے کسی لاگ ان یا فیس کی ضرورت نہیں پڑتی اور آپ لامحدود اسٹائلز مفت بنا سکتے ہیں۔"
  ],
  [
    "<strong>3 वन-क्लिक बटन मोड्स:</strong> सॉलिड बैकग्राउंड, मल्टी-एंगल लीनियर ग्रेडिएंट और डैश्ड/डॉटेड/सॉलिड बॉर्डर बटन एक टैप में बनाएँ.",
    "<strong>3 वन-क्लिक बटन मोड:</strong> सॉलिड पृष्ठभूमि, लीनियर ग्रेडिएंट और डैश्ड/डॉटेड/सॉलिड बॉर्डर बटन एक टैप में बनाएँ।",
    "<strong>3 One-Click Button Modes:</strong> Generate solid background, multi-angle gradient, or dashed/dotted/solid border buttons in one tap.",
    "<strong>3 ون کلک بٹن موڈز:</strong> سالڈ بیک گراؤنڈ، لینیئر گریڈینٹ اور ڈیشڈ/ڈاٹڈ/سالڈ بارڈر بٹنز ایک کلک میں بنائیں۔"
  ],
  [
    "<strong>स्मार्ट ऑटो-कॉन्ट्रास्ट टेक्स्ट कलर:</strong> TinyColor ब्राइटनेस डिटेक्शन के ज़रिए लाइट बैकग्राउंड पर डार्क टेक्स्ट और डार्क बैकग्राउंड पर वाइट टेक्स्ट ऑटोमैटिकली सेट होता है.",
    "<strong>स्मार्ट ऑटो-कंट्रास्ट टेक्स्ट रंग:</strong> TinyColor चमक पहचान के माध्यम से हल्की पृष्ठभूमि पर गहरा टेक्स्ट और गहरी पृष्ठभूमि पर श्वेत टेक्स्ट स्वतः निर्धारित होता है।",
    "<strong>Smart Auto-Contrast Text Color:</strong> TinyColor luminance detection automatically selects dark text on light backgrounds and crisp white text on dark buttons.",
    "<strong>اسمارٹ آٹو کنٹراسٹ ٹیکسٹ کلر:</strong> روشن بیک گراؤنڈ پر گہرا ٹیکسٹ اور گہرے بیک گراؤنڈ پر سفید ٹیکسٹ خود بخود سیٹ ہوتا ہے۔"
  ],
  [
    "<strong>एडिटेबल लाइव प्रीव्यू टेक्स्ट:</strong> प्रीव्यू बॉक्स के अंदर क्लिक करके अपना कोई भी बटन लेबल लिखें और फ़ॉन्ट और शेप तुरंत देखें.",
    "<strong>संपादन योग्य लाइव प्रीव्यू टेक्स्ट:</strong> प्रीव्यू बॉक्स के भीतर क्लिक करके अपना कोई भी बटन लेबल लिखें और फ़ॉन्ट व आकार तुरंत देखें।",
    "<strong>Editable Live Preview Text:</strong> Click inside the preview button to type any custom label and inspect typography and shape in real time.",
    "<strong>ایڈٹ ایبل لائیو پری ویو ٹیکسٹ:</strong> پری ویو باکس کے اندر کلک کر کے اپنا کوئی بھی بٹن ٹیکسٹ لکھیں اور فوری شکل دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपनी वेबसाइट की थीम के हिसाब से Solid, Gradient या Border बटन चुनकर तब तक क्लिक करें जब तक बेस्ट डिज़ाइन न मिल जाए.",
    "<strong>जाँच सूची 1.1:</strong> अपनी वेबसाइट की थीम के अनुसार Solid, Gradient या Border बटन चुनकर तब तक क्लिक करें जब तक सर्वोत्तम डिज़ाइन न मिल जाए।",
    "<strong>Checklist 1.1:</strong> Tap Solid, Gradient, or Border repeatedly until you discover a color and shape combination matching your site.",
    "<strong>چیک لسٹ 1.1:</strong> اپنی ویب سائٹ کے مطابق Solid، Gradient یا Border بٹن پر کلک کر کے بہترین ڈیزائن منتخب کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> पसंद आए डिज़ाइन को Copy CSS से कॉपी करें और Save Style बटन से हिस्ट्री में भी स्टोर कर लें.",
    "<strong>जाँच सूची 1.2:</strong> पसंद आए डिज़ाइन को Copy CSS से कॉपी करें और Save Style बटन से इतिहास में भी सुरक्षित कर लें।",
    "<strong>Checklist 1.2:</strong> Copy your favorite CSS with Copy CSS and click Save Style to keep it in your history list.",
    "<strong>چیک لسٹ 1.2:</strong> پسندیدہ ڈیزائن کو Copy CSS سے کاپی کریں اور Save Style سے ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना किसी ग्राफ़िक सॉफ़्टवेयर के एक क्लिक में रिस्पॉन्सिव CSS बटन, हॉवर ज़ूम एनिमेशन और क्लीन कोड मिलना ब्लॉगर्स और डेवलपर्स के लिए काफ़ी टाइम बचाता है.",
    "<strong>मुख्य लाभ:</strong> बिना किसी ग्राफ़िक सॉफ़्टवेयर के एक क्लिक में उत्तरदायी CSS बटन, हॉवर ज़ूम एनिमेशन और स्वच्छ कोड मिलना ब्लॉगर्स और डेवलपर्स का काफ़ी समय बचाता है।",
    "<strong>Core Advantage:</strong> Generating responsive CSS buttons with built-in hover transitions and clean code in a single click saves bloggers and developers hours of styling work.",
    "<strong>بنیادی فائدہ:</strong> بغیر کسی گرافک سافٹ ویئر کے ایک کلک میں ریسپانسیو CSS بٹن اور صاف کوڈ ملنا بلاگرز اور ڈویلپرز کا قیمتی وقت بچاتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Random Button Generator PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही line में रहती है और दूसरी लाइन में टूट कर neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Random Button Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Random Button Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Random Button Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों की आउटलाइन करंट थीम के बॉर्डर कलर से ऑटोमैटिकली मैच होती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को dark और light मोड के बीच स्विच करता है.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों की आउटलाइन वर्तमान थीम के बॉर्डर रंग से स्वतः मेल खाती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where button outlines automatically match the active theme border color, while Dark Mode toggles between dark and light views.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो to टूल आपको सीधा होम स्क्रीन par वापस le aata है. इससे नेविगेशन स्मूद रहता है और आपका काम बीच में नहीं rukta.",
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
    "<strong>30 VIP थीम्स + थीम-मैच्ड आउटलाइन्स:</strong> हर थीम के साथ बटनों और कार्ड्स की आउटलाइन करंट थीम के रंग में दिखती है.",
    "<strong>30 VIP थीम + थीम-अनुरूप आउटलाइन:</strong> प्रत्येक थीम के साथ बटनों और कार्ड्स की आउटलाइन वर्तमान थीम के रंग में दिखाई देती है।",
    "<strong>30 VIP Themes + Theme-Matched Outlines:</strong> Button and card borders automatically follow the active theme color across all 30 palettes.",
    "<strong>30 VIP تھیمز اور تھیم کے مطابق آؤٹ لائنز:</strong> ہر تھیم کے ساتھ بٹنز اور کارڈز کی آؤٹ لائن موجودہ تھیم کے رنگ میں نظر آتی ہے۔"
  ],
  [
    "<strong>इंस्टेंट ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी लैग के तुरंत खुलते हैं.",
    "<strong>त्वरित ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी देरी के तुरंत खुलते हैं।",
    "<strong>Instant Drawer &amp; Action Bar:</strong> The three-line drawer menu and four header buttons respond instantaneously without lag.",
    "<strong>فوری ڈراور اور ایکشن بار:</strong> تھری لائن ڈراور مینو اور چار VIP بٹنز بغیر کسی تاخیر کے فوری کام کرتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:</strong> दिन की रोशनी में काम करने ke लिए Dark Mode Off करें ताकि high-contrast Light Mode एक्टिव हो जाए.",
    "<strong>जाँच सूची 2.1:</strong> दिन के प्रकाश में कार्य करने के लिए Dark Mode Off करें ताकि उच्च-कंट्रास्ट Light Mode सक्रिय हो जाए।",
    "<strong>Checklist 2.1:</strong> Turn Dark Mode Off during daytime work to activate high-contrast Light Mode.",
    "<strong>چیک لسٹ 2.1:</strong> دن کی روشنی میں کام کرنے کے لیے Dark Mode Off کریں تاکہ واضح Light Mode فعال ہو جائے۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Generated Button History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Generated Button History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Generated Button History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Generated Button History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में वेब टेम्पलेट्स डिज़ाइन करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में वेब टेम्पलेट डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing templates at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں ویب ٹیمپلیٹس ڈیزائن کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. प्रोडक्शन-रेडी CSS कोड आउटपुट, Copy CSS और Save Style वर्कफ़्लो",
    "3. प्रोडक्शन-रेडी CSS कोड आउटपुट, Copy CSS और Save Style कार्यप्रवाह",
    "3. Production-Ready CSS Code Output, Copy CSS, and Save Style Workflow",
    "3. پروڈکشن ریڈی CSS کوڈ آؤٹ پٹ، Copy CSS اور Save Style ورک فلو"
  ],
  [
    "टेक्स्टएरिया में जनरेट होने वाला कोड स्टैंडर्ड <code>.custom-button</code> सेलेक्टर के साथ आता है जिसमें <code>width</code>, <code>height</code>, <code>border-radius</code>, <code>background</code>, <code>box-shadow</code>, <code>font-family</code>, <code>border</code>, <code>color</code> और <code>:hover</code> स्केल इफ़ेक्ट पहले से सेट रहता है. यूनिट्स कन्वर्ट करने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देख सकते हैं.",
    "टेक्स्टएरिया में निर्मित कोड मानक <code>.custom-button</code> सेलेक्टर के साथ आता है जिसमें <code>width</code>, <code>height</code>, <code>border-radius</code>, <code>background</code>, <code>box-shadow</code>, <code>font-family</code>, <code>border</code>, <code>color</code> और <code>:hover</code> प्रभाव पहले से निर्धारित रहता है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "The generated CSS outputs a clean <code>.custom-button</code> rule with <code>width</code>, <code>height</code>, <code>border-radius</code>, <code>background</code>, <code>box-shadow</code>, <code>font-family</code>, <code>border</code>, <code>color</code>, and a smooth <code>:hover</code> scale transition — while utilities like <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> are also available.",
    "ٹیکسٹ ایریا میں تیار ہونے والا کوڈ معیاری <code>.custom-button</code> کلاس کے ساتھ آتا ہے جس میں مکمل CSS اور <code>:hover</code> ایفیکٹ شامل ہوتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "CSS बॉक्स के बिल्कुल नीचे दो मेन एक्शन बटन — <strong>Copy CSS</strong> और <strong>Save Style</strong> — दिए गए हैं. Copy CSS से आप पूरा CSS कोड एक क्लिक में क्लिपबोर्ड पर कॉपी कर सकते हैं और Save Style से उसे नीचे Generated Button History में स्टोर कर सकते हैं.",
    "CSS बॉक्स के ठीक नीचे दो मुख्य क्रिया बटन — <strong>Copy CSS</strong> और <strong>Save Style</strong> — दिए गए हैं। Copy CSS से आप संपूर्ण CSS कोड एक क्लिक में क्लिपबोर्ड पर कॉपी कर सकते हैं और Save Style से उसे नीचे Generated Button History में सहेज सकते हैं।",
    "Directly below the CSS box sit two action buttons — <strong>Copy CSS</strong> and <strong>Save Style</strong> — letting you copy the stylesheet snippet to clipboard or archive the style in Generated Button History.",
    "CSS باکس کے بالکل نیچے دو بٹنز — <strong>Copy CSS</strong> اور <strong>Save Style</strong> — دیے گئے ہیں جن سے آپ کوڈ کاپی کر سکتے ہیں یا ہسٹری میں محفوظ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ ब्लॉगर पोस्ट, वर्डप्रेस पेज या HTML लैंडिंग पेज में बटन लगाने के लिए CSS कोड को <code>&lt;style&gt;...&lt;/style&gt;</code> के अंदर पेस्ट करें और बटन टैग पर <code>class=\"custom-button\"</code> लगा दें.",
    "कार्यप्रवाह 3.1 के अनुसार ब्लॉगर पोस्ट, वर्डप्रेस पृष्ठ या HTML लैंडिंग पृष्ठ में बटन लगाने के लिए CSS कोड को <code>&lt;style&gt;...&lt;/style&gt;</code> के भीतर पेस्ट करें और बटन टैग पर <code>class=\"custom-button\"</code> लगा दें।",
    "Following workflow 3.1, paste the copied CSS inside <code>&lt;style&gt;...&lt;/style&gt;</code> on your Blogger post, WordPress page, or HTML template and add <code>class=\"custom-button\"</code> to your button or anchor tag.",
    "ورک فلو 3.1 کے مطابق کاپی شدہ CSS کوڈ کو اپنے بلاگر پوسٹ یا ویب پیج کے <code>&lt;style&gt;</code> ٹیگ میں پیسٹ کریں اور بٹن پر <code>class=\"custom-button\"</code> لگائیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ आप अलग-अलग CTA बटनों (जैसे Download, Demo, Buy Now) के अलग स्टाइल्स Save Style से हिस्ट्री में रख सकते हैं और बाद में किसी भी कार्ड पर Preview दबाकर वापस देख सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार आप विभिन्न CTA बटनों (जैसे Download, Demo, Buy Now) की अलग-अलग शैलियाँ Save Style से इतिहास में रख सकते हैं और बाद में किसी भी कार्ड पर Preview दबाकर पुनः देख सकते हैं।",
    "Following workflow 3.2, save multiple variations for different CTAs (such as Download, Live Demo, or Buy Now) and click Preview on any history card to reload it onto the stage.",
    "ورک فلو 3.2 کے مطابق مختلف بٹنز کے اسٹائلز Save Style کے ذریعے ہسٹری میں محفوظ رکھیں اور بعد میں Preview دبا کر دوبارہ دیکھیں۔"
  ],
  [
    "<strong>क्लीन .custom-button CSS क्लास:</strong> हर प्रॉपर्टी क्लीनली इंडेंटेड और क्रॉस-ब्राउज़र कम्पैटिबल फ़ॉर्मेट में मिलती है.",
    "<strong>स्वच्छ .custom-button CSS क्लास:</strong> प्रत्येक प्रॉपर्टी साफ़-सुथरे और क्रॉस-ब्राउज़र संगत प्रारूप में मिलती है।",
    "<strong>Clean .custom-button CSS Class:</strong> Every property is neatly formatted and ready for modern browsers.",
    "<strong>صاف ستھری .custom-button کلاس:</strong> تمام CSS پراپرٹیز ترتیب وار اور جدید براؤزرز کے مطابق ملتی ہیں۔"
  ],
  [
    "<strong>बिल्ट-इन हॉवर स्केल ट्रांज़िशन:</strong> हर जनरेटेड बटन में स्मूद <code>transform: scale(1.05)</code> हॉवर एनिमेशन शामिल रहती है.",
    "<strong>अंतर्निहित हॉवर स्केल ट्रांज़िशन:</strong> प्रत्येक निर्मित बटन में सहज <code>transform: scale(1.05)</code> हॉवर एनिमेशन शामिल रहती है।",
    "<strong>Built-in Hover Scale Transition:</strong> Includes a smooth <code>transform: scale(1.05)</code> hover effect out of the box.",
    "<strong>بلٹ ان ہوور اینی میشن:</strong> ہر تیار کردہ بٹن میں ہموار <code>transform: scale(1.05)</code> ایفیکٹ شامل ہوتا ہے۔"
  ],
  [
    "<strong>वन-टैप कॉपी और सेव:</strong> Copy CSS और Save Style बटनों से कोड तुरंत कॉपी या हिस्ट्री में सेव करें.",
    "<strong>वन-टैप कॉपी और सेव:</strong> Copy CSS और Save Style बटनों से कोड तुरंत कॉपी या इतिहास में सहेजें।",
    "<strong>One-Tap Copy &amp; Save:</strong> Copy code to clipboard or save the button preset to history in a single tap.",
    "<strong>ون کلک کاپی اور سیو:</strong> Copy CSS اور Save Style بٹنز سے کوڈ فوری کاپی یا ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> बटन टैग के साथ एंकर लिंक (<code>&lt;a class=\"custom-button\" href=\"#\"&gt;</code>) पर भी यही CSS क्लास आसानी से काम करती है.",
    "<strong>जाँच सूची 3.1:</strong> बटन टैग के साथ एंकर लिंक (<code>&lt;a class=\"custom-button\" href=\"#\"&gt;</code>) पर भी यही CSS क्लास सरलता से कार्य करती है।",
    "<strong>Checklist 3.1:</strong> Works seamlessly on both <code>&lt;button&gt;</code> elements and <code>&lt;a class=\"custom-button\"&gt;</code> links.",
    "<strong>چیک لسٹ 3.1:</strong> یہ CSS کلاس بٹن ٹیگ اور اینکر لنک دونوں پر بہترین کام کرتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ब्लॉगर HTML व्यू में पेस्ट करने से पहले अपने कस्टम बटन टेक्स्ट को प्रीव्यू बॉक्स में ज़रूर वेरिफ़ाई करें.",
    "<strong>जाँच सूची 3.2:</strong> ब्लॉगर HTML व्यू में पेस्ट करने से पहले अपने कस्टम बटन टेक्स्ट को प्रीव्यू बॉक्स में अवश्य सत्यापित करें।",
    "<strong>Checklist 3.2:</strong> Verify your custom button label in the live preview before pasting into Blogger HTML view.",
    "<strong>چیک لسٹ 3.2:</strong> بلاگر HTML ویو میں پیسٹ کرنے سے پہلے پری ویو باکس میں بٹن ٹیکسٹ ضرور چیک کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> अगर आप एक ही पेज पर मल्टीपल बटन लगा रहे हैं तो अलग स्टाइल्स के लिए <code>.custom-button-1</code> और <code>.custom-button-2</code> नाम दें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> यदि आप एक ही पृष्ठ पर एकाधिक बटन लगा रहे हैं तो भिन्न शैलियों के लिए <code>.custom-button-1</code> और <code>.custom-button-2</code> नाम दें।",
    "<strong>Best Practice:</strong> When placing multiple distinct buttons on one page, rename classes to <code>.custom-button-1</code> and <code>.custom-button-2</code>.",
    "<strong>بہترین طریقہ:</strong> اگر ایک ہی صفحے پر مختلف اسٹائل کے بٹنز لگانے ہوں تو کلاسز کو الگ نام دیں۔"
  ],
  [
    "4. Generated Button History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Generated Button History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Generated Button History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Generated Button History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Generated Button History</strong> बॉक्स में आपके सेव्ड बटन स्टाइल्स (200 लेटेस्ट रिकॉर्ड्स तक) दिखते हैं. हर कार्ड पर <strong>Copy CSS</strong>, <strong>Preview</strong>, <strong>Download</strong> (.css फ़ाइल) और <strong>Delete</strong> बटन मिलते हैं. अपने बटन HTML और CSS को लाइव टेस्ट करने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी यूज़ कर सकते हैं.",
    "नीचे <strong>Generated Button History</strong> बॉक्स में आपकी सहेजी गई बटन शैलियाँ (200 नवीनतम रिकॉर्ड्स तक) दिखाई देती हैं। प्रत्येक कार्ड पर <strong>Copy CSS</strong>, <strong>Preview</strong>, <strong>Download</strong> (.css फ़ाइल) और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML/CSS परीक्षण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी उपयोगी है।",
    "Below sits <strong>Generated Button History</strong> storing up to 200 button presets with <strong>Copy CSS</strong>, <strong>Preview</strong>, <strong>Download</strong> (.css), and <strong>Delete</strong> buttons on every card — and you can live-test full HTML snippets inside <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Generated Button History</strong> باکس میں محفوظ بٹن اسٹائلز کے ساتھ <strong>Copy CSS</strong>، <strong>Preview</strong>، <strong>Download</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ مکمل کوڈ ٹیسٹ کرنے کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का <strong>All Delete</strong> बटन दिया गया है. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete</strong> button. Deleted records move to <strong>Recovery Manager</strong> for <strong>30 days</strong>, featuring four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete</strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Generated Button History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Generated Button History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Generated Button History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Generated Button History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> हिस्ट्री सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> इतिहास खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching history highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> ہسٹری سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Generated Button History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Generated Button History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Generated Button History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Generated Button History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी बटन CSS प्रीसेट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण बटन CSS प्रीसेट का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important button CSS presets using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم بٹن اسٹائلز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए स्टाइल्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाई गई शैलियों को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted styles individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے اسٹائلز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि हिस्ट्री ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since history is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> showcasing interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक राउंडेड-कॉर्नर फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom sits a rounded-corner full-width responsive footer featuring SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> along with policy links, protected by strict overflow containment so the page never drifts to the right.",
    "صفحے کے سب سے نیچے گول کناروں والا فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards immediately, while the Activity tab displays your recent actions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching vector SVG social icons and high-contrast footer text keep copyright and credits crisp in both Light Mode and Dark Mode.",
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे CSS कोड के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे CSS कोड के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with long CSS blocks, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے CSS کوڈ کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में प्रीव्यू बॉक्स, जनरेट बटन और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहते हैं.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रीव्यू बॉक्स, जनरेट बटन और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहते हैं।",
    "<strong>Checklist 5.1:</strong> The preview stage, button row, and panel stay centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں پری ویو باکس، بٹنز اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स और अपडेट्स पाने ke लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स और टच-फ़्रेंडली बटन ग्रिड्स की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता hai.",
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
    "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML मोड में पूरी तरह कम्पैटिबल है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की tarah chalta है, जिससे हर डिवाइस पर ज़ीरो लैग और इंस्टेंट बटन रिस्पॉन्स मिलता है.",
    "यह टूल ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे प्रत्येक डिवाइस पर शून्य विलंब और त्वरित बटन प्रतिक्रिया मिलती है।",
    "Built for direct standalone HTML compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to run like a clean full-screen web app with zero lag and instant button response.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے جس سے ہر ڈیوائس پر فوری بٹن رسپانس ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड बिना किसी सेक्शन के कम हुए तुरंत उसी भाषा में अपडेट हो jaata है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड बिना किसी भाग को कम किए तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ بغیر کسی کمی کے اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Random Button Generator PRO</strong> हर वेब डिज़ाइनर, ब्लॉगर, डेवलपर और क्रिएटर के लिए एक भरोसेमंद डेली CSS टूल है. अपने स्टाइलिश बटन जनरेट करें, CSS कॉपी करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Random Button Generator PRO</strong> प्रत्येक वेब डिज़ाइनर, ब्लॉगर, डेवलपर और निर्माता के लिए एक विश्वसनीय दैनिक CSS उपकरण है। आकर्षक बटन बनाएँ, CSS कॉपी करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Random Button Generator PRO</strong> is a dependable daily CSS utility for designers, bloggers, developers, and creators — and you can explore more free tools at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Random Button Generator PRO</strong> ہر ویب ڈیزائنر، بلاگر اور ڈویلپر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन CSS बटन सूट:</strong> Solid, Gradient और Border जनरेटर्स, वाइट लाइव प्रीव्यू, Copy CSS, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन CSS बटन सूट:</strong> Solid, Gradient और Border जनरेटर, श्वेत लाइव प्रीव्यू, Copy CSS, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One CSS Button Suite:</strong> Solid, Gradient, and Border generators, white live preview stage, Copy CSS, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون CSS بٹن سوٹ:</strong> Solid، Gradient اور Border جنریٹرز، سفید لائیو پری ویو، Copy CSS، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हर प्रोजेक्ट के लिए पसंदीदा बटन CSS कॉपी करने के बाद Save Style से बैकअप रखना न भूलें.",
    "<strong>जाँच सूची 6.1:</strong> प्रत्येक प्रोजेक्ट के लिए पसंदीदा बटन CSS कॉपी करने के बाद Save Style से बैकअप रखना न भूलें।",
    "<strong>Checklist 6.1:</strong> Click Save Style after copying a button preset so you can reuse or export it later.",
    "<strong>چیک لسٹ 6.1:</strong> ہر پروجیکٹ کے لیے پسندیدہ CSS کاپی کرنے کے بعد Save Style سے محفوظ ضرور کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी बटन हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण बटन इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important button history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم بٹن ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा लाइव प्रीव्यू में टेक्स्ट और कॉन्ट्रास्ट चेक करने के बाद CSS कॉपी करें और अपनी बटन हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव लाइव प्रीव्यू में टेक्स्ट और कंट्रास्ट जाँचने के बाद CSS कॉपी करें और अपने बटन इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify button text and contrast in the live preview before copying CSS, and keep a JSON backup of your saved styles.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ لائیو پری ویو میں ٹیکسٹ اور کنٹراسٹ چیک کرنے کے بعد CSS کاپی کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_randbtn_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_randbtn_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_randbtn_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_randbtn_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Generated Button History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Generated Button History!");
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
          a.download = "button_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_RandomButton_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Generated Button History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_RandomButton_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Random Button Generator PRO",
          backupType: "Generated Button History",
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
            alert("Generated Button History backup successfully imported and restored!");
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

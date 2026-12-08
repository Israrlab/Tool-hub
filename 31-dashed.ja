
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

/* 4. DASHED BORDER GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initDashedBorderGeneratorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDashedBorderGeneratorTool);
    return;
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var borderHistory = [];
  var recoveryTrash = [];
  try { borderHistory = JSON.parse(localStorage.getItem("israr_dborder_history_v1") || "[]") || []; } catch (e) { borderHistory = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_dborder_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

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

  function saveBorderRecord(cssText, metaText) {
    var cleanCss = String(cssText || "").trim();
    if (!cleanCss) return;
    try { borderHistory = JSON.parse(localStorage.getItem("israr_dborder_history_v1") || "[]") || []; } catch (e) {}
    if (borderHistory.length > 0 && borderHistory[0].text === cleanCss) return;
    borderHistory.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      text: cleanCss,
      meta: String(metaText || ""),
      timestamp: new Date().toISOString()
    });
    if (borderHistory.length > 200) borderHistory = borderHistory.slice(0, 200);
    try { localStorage.setItem("israr_dborder_history_v1", JSON.stringify(borderHistory)); } catch (e) {}
    renderHist();
  }

  function moveBorderToRecovery(item) {
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_dborder_recovery_v3") || "[]") || []; } catch (e) {}
    recoveryTrash.unshift(Object.assign({}, item, { id: item.id || Date.now(), text: item.text || "", timestamp: new Date().toISOString() }));
    try { localStorage.setItem("israr_dborder_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHist() {
    if (!historyList) return;
    try { borderHistory = JSON.parse(localStorage.getItem("israr_dborder_history_v1") || "[]") || []; } catch (e) {}
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + borderHistory.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = borderHistory.filter(function(it) {
      if (!q) return true;
      return String(it.text || "").toLowerCase().includes(q) || String(it.meta || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = borderHistory.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line" style="font-family:monospace;color:var(--accent, var(--orange-light));">' + highlightHist(item.text, q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + (item.meta ? " · " + escapeHtml(item.meta) : "") + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy CSS</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(item.text || "").catch(function() {});
        showToast("CSS copied ✓");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(item.text || "").catch(function() {});
        showToast("Copied CSS ✓");
      });
      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([item.text || ""], { type: "text/css" }));
        a.href = u;
        a.download = "dashed-border_" + (item.id || Date.now()) + ".css";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        showToast("Downloaded CSS");
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var cssCode = item.text || (codeOutputBox ? codeOutputBox.value : "");
        triggerNativeShare(cssCode);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this item? It will move to Recovery.")) return;
        moveBorderToRecovery(item);
        borderHistory = borderHistory.filter(function(x) { return String(x.id) !== String(item.id); });
        try { localStorage.setItem("israr_dborder_history_v1", JSON.stringify(borderHistory)); } catch (err) {}
        renderHist();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = borderHistory.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!borderHistory.length) return;
    if (!confirm("Delete all dashed border history? Items will move to Recovery.")) return;
    borderHistory.forEach(function(it) { moveBorderToRecovery(it); });
    borderHistory = [];
    try { localStorage.removeItem("israr_dborder_history_v1"); } catch (e) {}
    renderHist();
    showToast("All moved to Recovery");
  });

  var keyframesStyle = document.getElementById("dynamic-keyframes");
  if (!keyframesStyle) {
    keyframesStyle = document.createElement("style");
    keyframesStyle.id = "dynamic-keyframes";
    document.head.appendChild(keyframesStyle);
  }

  document.querySelectorAll(".slider-group input[type='range']").forEach(function(input) {
    input.addEventListener("input", function(e) {
      var group = e.target.closest(".slider-group");
      if (group) {
        var valSpan = group.querySelector(".value-display");
        if (valSpan) valSpan.textContent = e.target.value;
      }
    });
  });

  var resultDiv = document.querySelector(".result-preview");
  var codeOutputBox = document.getElementById("css-code-output");
  var copyButton = document.getElementById("copy-button");
  var copyBtnLabel = document.getElementById("copyBtnLabel");

  function shadeHex(hex, percent) {
    var clean = String(hex || "#07FBFF").replace("#", "");
    if (clean.length === 3) clean = clean[0]+clean[0]+clean[1]+clean[1]+clean[2]+clean[2];
    var num = parseInt(clean, 16);
    if (isNaN(num)) num = 0x07FBFF;
    var r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * (100 + percent) / 100)));
    var g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * (100 + percent) / 100)));
    var b = Math.min(255, Math.max(0, Math.round((num & 255) * (100 + percent) / 100)));
    return "#" + [r, g, b].map(function(x) { return x.toString(16).padStart(2, "0"); }).join("");
  }

  function drawBorder() {
    var bwEl = document.querySelector("[name='borderWidth']");
    var bcEl = document.querySelector("[name='borderColor']");
    var bsEl = document.querySelector("[name='borderStyle']");
    var dlEl = document.querySelector("[name='dashLength']");
    var spEl = document.querySelector("[name='spacing']");
    var saEl = document.querySelector("[name='slanting']");
    var bfEl = document.querySelector("[name='borderFade']");
    var dirEl = document.querySelector("[name='direction']");
    var animEl = document.querySelector("[name='animation']");
    if (!bwEl || !bcEl) return;

    var borderWidth = Number(bwEl.value);
    var color1 = bcEl.value;
    var bStyle = bsEl ? bsEl.value : "dashed";
    var dashLength = Number(dlEl ? dlEl.value : 10);
    var spacing = Number(spEl ? spEl.value : 5);
    var slanting = Number(saEl ? saEl.value : 60);
    var fadePct = Number(bfEl ? bfEl.value : 10);
    var borderFade = 100 - fadePct;
    var direction = dirEl ? dirEl.checked : false;
    var animation = Number(animEl ? animEl.value : 0.5);
    var durSec = Math.round((1.1 - animation) * 10) / 10;
    var revStr = direction ? " reverse" : "";

    var segOn = (bStyle === "dotted") ? Math.max(2, Math.min(borderWidth, dashLength)) : Math.max(2, dashLength);
    var segGap = (bStyle === "dotted") ? Math.max(4, spacing + Math.round(borderWidth * 0.4)) : Math.max(2, spacing);
    var stepPx = segOn + segGap;
    var borderLengthPx = (slanting % 90 === 0)
      ? stepPx
      : Math.round(stepPx / Math.sin((90 - Math.abs(slanting)) * Math.PI / 180) * 100) / 100;
    var borderLength = (animation > 0) ? ("calc(100% + " + borderLengthPx + "px)") : "100%";

    var lightTone = shadeHex(color1, 35);
    var darkTone = shadeHex(color1, -35);

    var backgroundImage = "";
    var backgroundSize = "";
    var backgroundPosition = "0 0, 0 0, 100% 0, 0 100%";
    var animationProperty = "unset";
    var animationKeyframes = "";
    var cssCodeText = "";

    if (bStyle === "dashed" || bStyle === "dotted") {
      var onPx = (bStyle === "dotted") ? segOn : (Math.round(segOn * borderFade) / 100);
      var offPx = (bStyle === "dotted") ? (segOn + Math.round(segGap * borderFade) / 100) : (segOn + Math.round(segGap * borderFade) / 100);
      var gradFn = (bStyle === "dotted") ? "repeating-radial-gradient" : "repeating-linear-gradient";

      if (bStyle === "dotted") {
        var dotStep = Math.max(6, segOn + segGap);
        var dotR = Math.max(2, Math.round(Math.min(borderWidth, dotStep * 0.42)));
        var dotBg = "radial-gradient(circle, " + color1 + " " + dotR + "px, transparent " + (dotR + 0.6) + "px)";
        backgroundImage = dotBg + ", " + dotBg + ", " + dotBg + ", " + dotBg;
        backgroundSize = borderWidth + "px " + dotStep + "px, " + dotStep + "px " + borderWidth + "px, " + borderWidth + "px " + dotStep + "px, " + dotStep + "px " + borderWidth + "px";
        if (animation > 0) {
          animationProperty = "borderDotFlow " + durSec + "s infinite linear" + revStr;
          animationKeyframes =
            "@keyframes borderDotFlow {\n" +
            "  from { background-position: 0 0, 0 0, 100% 0, 0 100%; }\n" +
            "  to { background-position: 0 " + dotStep + "px, " + dotStep + "px 0, 100% " + dotStep + "px, " + dotStep + "px 100%; }\n" +
            "}";
        }
      } else {
        backgroundImage =
          gradFn + "(" + (slanting + (direction ? 180 : 0)) + "deg, " + color1 + ", " + color1 + " " + onPx + "px, transparent " + segOn + "px, transparent " + offPx + "px, " + color1 + " " + stepPx + "px)," +
          gradFn + "(" + (slanting + (direction ? 270 : 90)) + "deg, " + color1 + ", " + color1 + " " + onPx + "px, transparent " + segOn + "px, transparent " + offPx + "px, " + color1 + " " + stepPx + "px)," +
          gradFn + "(" + (slanting + (direction ? 0 : 180)) + "deg, " + color1 + ", " + color1 + " " + onPx + "px, transparent " + segOn + "px, transparent " + offPx + "px, " + color1 + " " + stepPx + "px)," +
          gradFn + "(" + (slanting + (direction ? 90 : 270)) + "deg, " + color1 + ", " + color1 + " " + onPx + "px, transparent " + segOn + "px, transparent " + offPx + "px, " + color1 + " " + stepPx + "px)";
        backgroundSize = borderWidth + "px " + borderLength + ", " + borderLength + " " + borderWidth + "px, " + borderWidth + "px " + borderLength + ", " + borderLength + " " + borderWidth + "px";
        if (animation > 0) {
          animationProperty = "borderAnimation " + durSec + "s infinite linear" + revStr;
          animationKeyframes =
            "@keyframes borderAnimation {\n" +
            "  from { background-position: 0 0, -" + borderLengthPx + "px 0, 100% -" + borderLengthPx + "px, 0 100%; }\n" +
            "  to { background-position: 0 -" + borderLengthPx + "px, 0 0, 100% 0, -" + borderLengthPx + "px 100%; }\n" +
            "}";
        }
      }
      cssCodeText =
        ".box {\n" +
        "  background-image: " + backgroundImage.trim() + ";\n" +
        "  background-size: " + backgroundSize + ";\n" +
        "  background-position: " + backgroundPosition + ";\n" +
        "  background-repeat: no-repeat;\n" +
        (animation > 0 ? ("  animation: " + animationProperty + ";\n") : "") +
        "}\n" +
        animationKeyframes;
    } else {
      var streakLen = Math.max(16, dashLength * 2 + spacing);
      var ang = slanting + (direction ? 180 : 0);
      var cA = color1;
      var cB = lightTone;
      var cC = darkTone;
      if (bStyle === "groove") { cA = darkTone; cB = color1; cC = lightTone; }
      else if (bStyle === "ridge") { cA = lightTone; cB = color1; cC = darkTone; }
      else if (bStyle === "inset") { cA = darkTone; cB = color1; cC = lightTone; }
      else if (bStyle === "outset") { cA = lightTone; cB = color1; cC = darkTone; }
      else if (bStyle === "double") { cA = color1; cB = "#ffffff"; cC = color1; }

      var stripeGrad = "repeating-linear-gradient(" + ang + "deg, " + cA + " 0px, " + cB + " " + Math.max(4, Math.round(streakLen * 0.35)) + "px, " + cC + " " + streakLen + "px)";
      var fullLength = "calc(100% + " + (streakLen * 2) + "px)";
      backgroundImage = stripeGrad + ", " + stripeGrad + ", " + stripeGrad + ", " + stripeGrad;
      backgroundSize = borderWidth + "px " + fullLength + ", " + fullLength + " " + borderWidth + "px, " + borderWidth + "px " + fullLength + ", " + fullLength + " " + borderWidth + "px";
      var keyName = "border" + bStyle.charAt(0).toUpperCase() + bStyle.slice(1) + "Anim";
      if (animation > 0) {
        animationProperty = keyName + " " + durSec + "s infinite linear" + revStr;
        animationKeyframes =
          "@keyframes " + keyName + " {\n" +
          "  from { background-position: 0 0, -" + streakLen + "px 0, 100% -" + streakLen + "px, 0 100%; }\n" +
          "  to { background-position: 0 -" + streakLen + "px, 0 0, 100% 0, -" + streakLen + "px 100%; }\n" +
          "}";
      }
      cssCodeText =
        ".box {\n" +
        "  /* Style: " + bStyle + " */\n" +
        "  background-image: " + backgroundImage.trim() + ";\n" +
        "  background-size: " + backgroundSize + ";\n" +
        "  background-position: " + backgroundPosition + ";\n" +
        "  background-repeat: no-repeat;\n" +
        (animation > 0 ? ("  animation: " + animationProperty + ";\n") : "") +
        "}\n" +
        animationKeyframes;
    }

    if (resultDiv) {
      resultDiv.style.backgroundColor = "#ffffff";
      resultDiv.style.backgroundImage = backgroundImage;
      resultDiv.style.backgroundSize = backgroundSize;
      resultDiv.style.backgroundPosition = backgroundPosition;
      resultDiv.style.backgroundRepeat = "no-repeat";
      resultDiv.style.opacity = String(Math.max(0.25, 1 - (fadePct * 0.005)));
      resultDiv.style.animation = animationProperty;
    }

    keyframesStyle.innerHTML = animation > 0 ? animationKeyframes.replace(/\n/g, "\n") : "";
    if (codeOutputBox) {
      codeOutputBox.value = cssCodeText.replace(/\n/g, "\n").replace(/  +/g, " ").trim();
    }
  }

  [
    document.querySelector("[name='borderStyle']"),
    document.querySelector("[name='borderWidth']"),
    document.querySelector("[name='borderColor']"),
    document.querySelector("[name='dashLength']"),
    document.querySelector("[name='spacing']"),
    document.querySelector("[name='slanting']"),
    document.querySelector("[name='borderFade']"),
    document.querySelector("[name='direction']"),
    document.querySelector("[name='animation']")
  ].forEach(function(el) {
    if (!el) return;
    el.addEventListener("input", drawBorder);
    el.addEventListener("change", drawBorder);
  });

  if (copyButton && codeOutputBox) {
    copyButton.addEventListener("click", function() {
      if (!codeOutputBox.value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeOutputBox.value).catch(function() {});
      }
      if (copyBtnLabel) {
        copyBtnLabel.textContent = "Copied!";
        setTimeout(function() { copyBtnLabel.textContent = "Copy Code"; }, 1800);
      }
      showToast("Border CSS copied ✓");
      addUserActivity("Copy Dashed Border CSS", codeOutputBox.value, "");
    });
  }

  function getHostedPageUrl() {
    try {
      var href = String(window.location.href || "");
      if (href && /^https?:\/\//i.test(href)) return href;
      if (window.top && window.top.location && /^https?:\/\//i.test(String(window.top.location.href || ""))) {
        return String(window.top.location.href);
      }
      if (document.referrer && /^https?:\/\//i.test(document.referrer)) {
        return document.referrer;
      }
    } catch (e) {}
    return "https://isrartoolzone.blogspot.com/";
  }

  function triggerNativeShare(cssCode) {
    var cleanCode = String(cssCode || (codeOutputBox ? codeOutputBox.value : "") || "").trim();
    var pageUrl = getHostedPageUrl();
    var shareTitle = document.title || "Israr Tool Zone Dashed Border Generator PRO";
    var combinedText = cleanCode ? (cleanCode + "\n\nWebsite: " + pageUrl) : pageUrl;

    function fallbackCopy() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(combinedText).then(function() {
          showToast("Code & link copied ✓");
        }).catch(function() {
          showToast("Share unavailable");
        });
      } else {
        showToast("Share unavailable");
      }
    }

    if (navigator.share) {
      try {
        var payload = {
          title: shareTitle,
          text: combinedText,
          url: pageUrl
        };
        var p = navigator.share(payload);
        if (p && typeof p.then === "function") {
          p.then(function() {
            addUserActivity("Share Dashed Border", pageUrl, pageUrl);
          }).catch(function(err) {
            if (err && err.name === "AbortError") return;
            fallbackCopy();
          });
        }
      } catch (err) {
        fallbackCopy();
      }
    } else {
      fallbackCopy();
    }
  }

  var saveBorderBtn = document.getElementById("saveBorderBtn");
  if (saveBorderBtn && codeOutputBox) {
    saveBorderBtn.addEventListener("click", function() {
      var bcEl = document.querySelector("[name='borderColor']");
      var bwEl = document.querySelector("[name='borderWidth']");
      var metaVal = "Color " + (bcEl ? bcEl.value : "#07FBFF") + " · Width " + (bwEl ? bwEl.value : "10") + "px";
      saveBorderRecord(codeOutputBox.value, metaVal);
      addUserActivity("Save Dashed Border", codeOutputBox.value, "");
      showToast("Saved to History ✓");
    });
  }

  var shareBorderBtn = document.getElementById("shareBorderBtn");
  if (shareBorderBtn) {
    shareBorderBtn.addEventListener("click", function() {
      triggerNativeShare(codeOutputBox ? codeOutputBox.value : "");
    });
  }

  drawBorder();
  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Dashed Border Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Dashed Border Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Dashed Border Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Dashed Border Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Dashed Border Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के मॉडर्न वेब डिज़ाइन, ब्लॉगर कार्ड्स, प्रोमोशनल बैनर्स और कॉलआउट बॉक्सेस के दौर में एनिमेटेड डैश्ड बॉर्डर्स का इस्तेमाल काफ़ी अट्रैक्टिव लगता है. अगर आप किसी बॉक्स या कार्ड के चारों तरफ़ स्लैंटेड डैश पैटर्न और स्मूद एनिमेशन लगाते हैं तो वह पेज पर अलग से नज़र आता है. इस समस्या को ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Dashed Border Generator PRO</strong> को एक 100% फ़्री, फ़ास्ट और लाइव CSS बॉर्डर एनिमेशन टूल के रूप में तैयार किया गया है.",
    "आज के आधुनिक वेब डिज़ाइन, ब्लॉगर कार्ड, प्रचार बैनर और कॉलआउट बॉक्स के युग में एनिमेटेड डैश्ड बॉर्डर का उपयोग अत्यंत आकर्षक दिखाई देता है। यदि आप किसी बॉक्स या कार्ड के चारों ओर तिरछा डैश पैटर्न और सहज एनिमेशन जोड़ते हैं तो वह पृष्ठ पर स्पष्ट रूप से उभरता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Dashed Border Generator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और लाइव CSS बॉर्डर एनिमेशन टूल के रूप में तैयार किया गया है।",
    "In modern web design, Blogger cards, highlight boxes, and callout banners, animated dashed borders draw attention cleanly without heavy clutter. Combining slanted dashes with smooth motion gives containers a lively finish. To make this effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Dashed Border Generator PRO</strong> as a 100% free, client-side CSS border animation tool with instant preview and copy-ready code.",
    "آج کے جدید ویب ڈیزائن، بلاگر کارڈز اور نمایاں باکسز کے دور میں اینی میٹڈ ڈیشڈ بارڈرز کافی دلکش نظر آتے ہیں۔ ترچھے ڈیشز اور ہموار اینی میشن سے باکسز نمایاں ہو جاتے ہیں۔ اس سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Dashed Border Generator PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Dashed Border Generator PRO क्या है और Animated CSS Border कैसे बनता है?",
    "1. Dashed Border Generator PRO क्या है और Animated CSS Border कैसे बनता है?",
    "1. What Is Dashed Border Generator PRO and How Does Animated CSS Border Generation Work?",
    "1. Dashed Border Generator PRO کیا ہے اور Animated CSS Border کیسے بنتا ہے؟"
  ],
  [
    "नॉर्मल CSS बॉर्डर सिर्फ़ एक स्टैटिक लाइन बनाता है, जबकि हमारा <strong>Dashed Border Generator PRO</strong> चारों साइड्स पर रिपीटिंग लीनियर ग्रेडिएंट्स और <code>@keyframes borderAnimation</code> का यूज़ करके फ़्लोइंग डैश इफ़ेक्ट बनाता है. स्टैटिक बॉर्डर स्टाइल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/border-style-generator-stylish-css.html\" target=\"_blank\" rel=\"noopener noreferrer\">Border Style Generator PRO</a> भी चेक कर सकते हैं.",
    "सामान्य CSS बॉर्डर केवल एक स्थिर रेखा बनाता है, जबकि हमारा <strong>Dashed Border Generator PRO</strong> चारों किनारों पर दोहराए जाने वाले लीनियर ग्रेडिएंट और <code>@keyframes borderAnimation</code> का उपयोग करके गतिशील डैश प्रभाव तैयार करता है। सामान्य बॉर्डर स्टाइल के लिए <a href=\"https://isrartoolzone.blogspot.com/p/border-style-generator-stylish-css.html\" target=\"_blank\" rel=\"noopener noreferrer\">Border Style Generator PRO</a> भी देखें।",
    "Standard CSS borders are static, whereas <strong>Dashed Border Generator PRO</strong> layers directional <code>repeating-linear-gradient</code> strips with <code>@keyframes borderAnimation</code> for smooth continuous motion — and if you need standard border styles too, check <a href=\"https://isrartoolzone.blogspot.com/p/border-style-generator-stylish-css.html\" target=\"_blank\" rel=\"noopener noreferrer\">Border Style Generator PRO</a>.",
    "عام بارڈر کے برعکس <strong>Dashed Border Generator PRO</strong> چاروں اطراف میں حرکت پذیر ڈیش اینی میشن بناتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/border-style-generator-stylish-css.html\" target=\"_blank\" rel=\"noopener noreferrer\">Border Style Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "यहाँ आप <strong>Border color</strong>, <strong>Flip direction</strong> चेकबॉक्स और <strong>Border width</strong>, <strong>Dash length</strong>, <strong>Spacing</strong>, <strong>Slanting angle</strong>, <strong>Fade</strong> और <strong>Animation</strong> के स्लाइडर्स से हर डिटेल कंट्रोल कर सकते हैं.",
    "यहाँ आप <strong>Border color</strong>, <strong>Flip direction</strong> चेकबॉक्स तथा <strong>Border width</strong>, <strong>Dash length</strong>, <strong>Spacing</strong>, <strong>Slanting angle</strong>, <strong>Fade</strong> और <strong>Animation</strong> के स्लाइडर से प्रत्येक विवरण नियंत्रित कर सकते हैं।",
    "Control <strong>Border color</strong>, <strong>Flip direction</strong>, and sliders for <strong>Border width</strong>, <strong>Dash length</strong>, <strong>Spacing</strong>, <strong>Slanting angle</strong>, <strong>Fade</strong>, and <strong>Animation</strong> speed right in the panel.",
    "یہاں <strong>Border color</strong>، <strong>Flip direction</strong> اور <strong>Border width</strong>، <strong>Dash length</strong>، <strong>Spacing</strong>، <strong>Slanting angle</strong>، <strong>Fade</strong> اور <strong>Animation</strong> سلائیڈرز سے مکمل کنٹرول ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप स्लाइडर्स और कलर पिकर बदल कर तुरंत व्हाइट प्रीव्यू बॉक्स में अपना एनिमेटेड बॉर्डर देख सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप स्लाइडर और कलर पिकर बदलकर तुरंत सफ़ेद प्रीव्यू बॉक्स में अपना एनिमेटेड बॉर्डर देख सकते हैं।",
    "Following workflow 1.1, adjust any slider or color picker to see your animated border update immediately inside the preview box.",
    "ورک فلو 1.1 کے مطابق سلائیڈرز اور کلر پکر تبدیل کر کے پریویو باکس میں فوری اینی میشن دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ पूरा कोड जनरेशन आपके ब्राउज़र में होता है, इसलिए आप बिना किसी लॉगिन या पैसे के अनलिमिटेड एनिमेटेड बॉर्डर्स बना सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार संपूर्ण कोड निर्माण आपके ब्राउज़र में होता है, इसलिए आप बिना किसी लॉगिन या शुल्क के असीमित एनिमेटेड बॉर्डर बना सकते हैं।",
    "Following workflow 1.2, everything runs locally in your browser with zero login or fees so you can generate unlimited border animations.",
    "ورک فلو 1.2 کے مطابق تمام کام براؤزر میں ہوتا ہے، اس لیے بغیر کسی لاگ ان یا فیس کے لامحدود بارڈرز بنائیں۔"
  ],
  [
    "<strong>Border Width, Dash Length और Spacing:</strong> मोटाई, डैश की लंबाई और बीच का गैप अपने हिसाब से सेट करें.",
    "<strong>Border Width, Dash Length और Spacing:</strong> मोटाई, डैश की लंबाई और बीच की दूरी अपने अनुसार सेट करें।",
    "<strong>Border Width, Dash Length &amp; Spacing:</strong> Tune thickness, dash length, and gap spacing with live numeric badges.",
    "<strong>Border Width، Dash Length اور Spacing:</strong> موٹائی، ڈیش کی لمبائی اور وقفہ باآسانی سیٹ کریں۔"
  ],
  [
    "<strong>Slanting Angle, Fade और Direction Flip:</strong> एंगल (-60° से 60°), फ़ेड और फ़्लिप डायरेक्शन से नए क्रिएटिव पैटर्न्स बनाएँ.",
    "<strong>Slanting Angle, Fade और Direction Flip:</strong> कोण (-60° से 60°), फ़ेड और फ़्लिप दिशा से नए रचनात्मक पैटर्न बनाएँ।",
    "<strong>Slanting Angle, Fade &amp; Direction Flip:</strong> Shape slant angles (-60° to 60°), fade amount, and reverse direction effortlessly.",
    "<strong>Slanting Angle، Fade اور Direction Flip:</strong> زاویہ (-60° سے 60°)، فیڈ اور سمت باآسانی تبدیل کریں۔"
  ],
  [
    "<strong>Copy Code और Save CSS:</strong> तैयार CSS और <code>@keyframes</code> कोड को एक क्लिक में कॉपी या हिस्ट्री में सेव करें.",
    "<strong>Copy Code और Save CSS:</strong> तैयार CSS और <code>@keyframes</code> कोड को एक क्लिक में कॉपी या इतिहास में सहेजें।",
    "<strong>Copy Code &amp; Save CSS:</strong> Copy the generated CSS and <code>@keyframes</code> block in one tap or save it to history.",
    "<strong>Copy Code اور Save CSS:</strong> تیار شدہ CSS اور keyframes کوڈ کو کاپی یا ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> स्लैंटिंग एंगल और डैश लेंथ बदल कर प्रीव्यू बॉक्स में डैश फ़्लो देखें.",
    "<strong>जाँच सूची 1.1:</strong> स्लैंटिंग कोण और डैश लंबाई बदलकर प्रीव्यू बॉक्स में डैश प्रवाह देखें।",
    "<strong>Checklist 1.1:</strong> Adjust slant angle and dash length while watching the dash flow in the preview box.",
    "<strong>چیک لسٹ 1.1:</strong> Slanting angle اور dash length تبدیل کر کے پریویو میں حرکت چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> पसंदीदा पैटर्न बनने पर Copy Code दबाएँ और अपनी CSS फ़ाइल में पेस्ट करें.",
    "<strong>जाँच सूची 1.2:</strong> पसंदीदा पैटर्न बनने पर Copy Code दबाएँ और अपनी CSS फ़ाइल में पेस्ट करें।",
    "<strong>Checklist 1.2:</strong> Tap Copy Code once your border looks right and paste it into your stylesheet.",
    "<strong>چیک لسٹ 1.2:</strong> پسندیدہ پیٹرن بننے پر Copy Code دبا کر اپنی CSS میں پیسٹ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बैलेंस्ड डैश लेंथ और जेंटल एनिमेशन स्पीड से बॉर्डर क्लीन और आई-कैचिंग दिखता है.",
    "<strong>मुख्य लाभ:</strong> संतुलित डैश लंबाई और हल्की एनिमेशन गति से बॉर्डर स्वच्छ और आकर्षक दिखाई देता है।",
    "<strong>Core Advantage:</strong> Balanced dash length and smooth animation speed keep borders crisp and eye-catching.",
    "<strong>بنیادی فائدہ:</strong> متوازن dash length اور ہموار رفتار سے بارڈر صاف اور دلکش نظر آتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Dashed Border Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Dashed Border Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Dashed Border Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Dashed Border Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों की आउटलाइन करंट थीम के बॉर्डर कलर से ऑटोमैटिकली मैच होती है. Isi tarah Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता hai.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों की आउटलाइन वर्तमान थीम के बॉर्डर रंग से स्वतः मेल खाती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where button outlines automatically match the active theme border color, while Dark Mode toggles between dark and light views.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो to टूल आपको सीधा होम स्क्रीन पर वापस le aata hai. इससे नेविगेशन स्मूद रहता है और आपका kaam beech mein nahi rukta.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Dashed Border History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Dashed Border History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Dashed Border History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Dashed Border History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. स्लाइडर्स, डायरेक्शन फ़्लिप, कीफ़्रेम्स aur CSS कोड एक्सपोर्ट",
    "3. स्लाइडर, डायरेक्शन फ़्लिप, कीफ़्रेम और CSS कोड निर्यात",
    "3. Sliders, Direction Flip, Keyframes, and CSS Code Export",
    "3. سلائیڈرز، سمت تبدیلی، کی فریمز اور CSS کوڈ ایکسپورٹ"
  ],
  [
    "वर्कस्पेस mein aapko <strong>Border color</strong>, <strong>Flip direction</strong> aur 6 sliders milte hain. ग्रेडिएंट्स ke liye <a href=\"https://isrartoolzone.blogspot.com/p/gradient-generator-custom-color.html\" target=\"_blank\" rel=\"noopener noreferrer\">Gradient Generator PRO</a> aur स्टाइलिश बटन्स ke liye <a href=\"https://isrartoolzone.blogspot.com/p/css-button-generator-free-stylish-maker.html\" target=\"_blank\" rel=\"noopener noreferrer\">CSS Button Generator PRO</a> bhi चेक kar sakte hain.",
    "वर्कस्पेस में आपको <strong>Border color</strong>, <strong>Flip direction</strong> तथा 6 स्लाइडर मिलते हैं। ग्रेडिएंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/gradient-generator-custom-color.html\" target=\"_blank\" rel=\"noopener noreferrer\">Gradient Generator PRO</a> और स्टाइलिश बटन के लिए <a href=\"https://isrartoolzone.blogspot.com/p/css-button-generator-free-stylish-maker.html\" target=\"_blank\" rel=\"noopener noreferrer\">CSS Button Generator PRO</a> भी देखें।",
    "The workspace provides <strong>Border color</strong>, <strong>Flip direction</strong>, and six sliders — alongside <a href=\"https://isrartoolzone.blogspot.com/p/gradient-generator-custom-color.html\" target=\"_blank\" rel=\"noopener noreferrer\">Gradient Generator PRO</a> for gradients and <a href=\"https://isrartoolzone.blogspot.com/p/css-button-generator-free-stylish-maker.html\" target=\"_blank\" rel=\"noopener noreferrer\">CSS Button Generator PRO</a> for custom buttons.",
    "ورک اسپیس میں <strong>Border color</strong>، <strong>Flip direction</strong> اور 6 سلائیڈرز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/gradient-generator-custom-color.html\" target=\"_blank\" rel=\"noopener noreferrer\">Gradient Generator PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/css-button-generator-free-stylish-maker.html\" target=\"_blank\" rel=\"noopener noreferrer\">CSS Button Generator PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "नीचे कोड बॉक्स mein taiyaar CSS कोड turant dikhta hai aur <strong>Copy Code</strong> बटन se ek click mein copy ho jaata hai, jabki <strong>Save CSS</strong> बटन se woh aapki history mein safe ho jaata hai.",
    "नीचे कोड बॉक्स में तैयार CSS कोड तुरंत दिखाई देता है और <strong>Copy Code</strong> बटन से एक क्लिक में कॉपी हो जाता है, जबकि <strong>Save CSS</strong> बटन से वह आपके इतिहास में सुरक्षित हो जाता है।",
    "The code box updates live with your border rules and keyframes so you can copy with <strong>Copy Code</strong> or save to history with <strong>Save CSS</strong>.",
    "نیچے کوڈ باکس میں تیار CSS کوڈ نظر آتا ہے جسے آپ <strong>Copy Code</strong> سے کاپی یا <strong>Save CSS</strong> سے ہسٹری میں محفوظ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ jab aap Animation स्लाइडर ko <code>0</code> par rakhte hain to static dashed border banta hai, aur <code>0.1</code> se <code>1</code> ke beech smooth animation chalti hai.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Animation स्लाइडर को <code>0</code> पर रखते हैं तो स्थिर डैश्ड बॉर्डर बनता है, और <code>0.1</code> से <code>1</code> के बीच सहज एनिमेशन चलता है।",
    "Following workflow 3.1, setting Animation to <code>0</code> produces a static dashed frame while values from <code>0.1</code> to <code>1</code> enable continuous motion.",
    "ورک فلو 3.1 کے مطابق Animation سلائیڈر کو <code>0</code> رکھنے پر ساکن بارڈر اور <code>0.1</code> سے <code>1</code> تک ہموار اینی میشن چلتی ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ apni pasand ka बॉर्डर डिज़ाइन banne ke baad Save CSS dabakar history mein rakhein taaki aap baad mein bhi CSS download ya copy kar sakein.",
    "कार्यप्रवाह 3.2 के अनुसार अपनी पसंद का बॉर्डर डिज़ाइन बनने के बाद Save CSS दबाकर इतिहास में रखें ताकि आप बाद में भी CSS डाउनलोड या कॉपी कर सकें।",
    "Following workflow 3.2, save your favorite border styles with Save CSS so you can copy or download the <code>.css</code> rule later anytime.",
    "ورک فلو 3.2 کے مطابق پسندیدہ بارڈر اسٹائل بننے پر Save CSS دبا کر ہسٹری میں محفوظ کریں تاکہ بعد میں ڈاؤن لوڈ یا کاپی کر سکیں۔"
  ],
  [
    "<strong>लाइव Border और Keyframe जनरेटर:</strong> हर स्लाइडर aur color change ke saath preview aur CSS code turant update hota hai.",
    "<strong>लाइव Border और Keyframe जनरेटर:</strong> प्रत्येक स्लाइडर और रंग परिवर्तन के साथ प्रीव्यू और CSS कोड तुरंत अद्यतन होता है।",
    "<strong>Live Border &amp; Keyframe Generator:</strong> Preview and CSS output update immediately with every slider or color tweak.",
    "<strong>لائیو Border اور Keyframe جنریٹر:</strong> ہر سلائیڈر اور رنگ کے ساتھ پریویو اور CSS کوڈ فوری تبدیل ہوتا ہے۔"
  ],
  [
    "<strong>Flip Direction ऑप्शन:</strong> एक क्लिक mein एनिमेशन aur ग्रेडिएंट एंगल ki direction ulti karein.",
    "<strong>Flip Direction विकल्प:</strong> एक क्लिक में एनिमेशन और ग्रेडिएंट कोण की दिशा विपरीत करें।",
    "<strong>Flip Direction Option:</strong> Reverse the animation and gradient orientation with one click.",
    "<strong>Flip Direction آپشن:</strong> ایک کلک میں اینی میشن اور اینگل کی سمت تبدیل کریں۔"
  ],
  [
    "<strong>Copy Code और Save CSS बटन:</strong> एक क्लिक mein clipboard par copy ya history mein save karein.",
    "<strong>Copy Code और Save CSS बटन:</strong> एक क्लिक में क्लिपबोर्ड पर कॉपी या इतिहास में सहेजें।",
    "<strong>Copy Code &amp; Save CSS Buttons:</strong> Copy straight to clipboard or save to your history list in one tap.",
    "<strong>Copy Code اور Save CSS بٹنز:</strong> ایک کلک میں کاپی یا ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Fade aur spacing स्लाइडर्स se border pattern ko soft ya sharp banayein.",
    "<strong>जाँच सूची 3.1:</strong> Fade और spacing स्लाइडर से बॉर्डर पैटर्न को मुलायम या तीक्ष्ण बनाएँ।",
    "<strong>Checklist 3.1:</strong> Adjust Fade and Spacing to dial in soft or crisp dash edges.",
    "<strong>چیک لسٹ 3.1:</strong> Fade اور spacing سلائیڈرز سے بارڈر پیٹرن کو ہموار یا واضح بنائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी बॉर्डर स्टाइल्स ko Save CSS se history mein rakhein aur Copy Code बटन se code lein.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण बॉर्डर स्टाइल Save CSS से इतिहास में रखें और Copy Code बटन से कोड लें।",
    "<strong>Checklist 3.2:</strong> Save favorite border styles with Save CSS and copy the final code with Copy Code.",
    "<strong>چیک لسٹ 3.2:</strong> اہم بارڈر اسٹائلز Save CSS سے محفوظ کریں اور Copy Code بٹن سے کوڈ لیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> कार्ड्स ke liye <code>4px–12px</code> बॉर्डर विड्थ aur <code>0.3–0.7</code> एनिमेशन स्पीड क्लीन लुक deti hai.",
    "<strong>सर्वोत्तम अभ्यास:</strong> कार्ड के लिए <code>4px–12px</code> बॉर्डर चौड़ाई और <code>0.3–0.7</code> एनिमेशन गति स्वच्छ रूप प्रदान करती है।",
    "<strong>Best Practice:</strong> Border widths around <code>4px–12px</code> with animation values near <code>0.3–0.7</code> keep cards clean and readable.",
    "<strong>بہترین طریقہ:</strong> کارڈز کے لیے <code>4px–12px</code> بارڈر چوڑائی اور <code>0.3–0.7</code> اینی میشن رفتار صاف لک دیتی ہے۔"
  ],
  [
    "4. Dashed Border History, हाईलाइट सर्च, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Dashed Border History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Dashed Border History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Dashed Border History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Dashed Border History</strong> बॉक्स mein aapke saved CSS records (200 latest entries tak) show hote hain. हर कार्ड par <strong>Copy CSS</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Dashed Border History</strong> बॉक्स में आपके सहेजे गए CSS अभिलेख (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy CSS</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Dashed Border History</strong> storing up to 200 saved rules with <strong>Copy CSS</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Dashed Border History</strong> باکس میں محفوظ CSS ریکارڈز کے ساتھ <strong>Copy CSS</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "हिस्ट्री बॉक्स ke oopar ek bada search bar aur uske bagal mein barabar height ka <strong>All Delete</strong> बटन diya gaya hai. डिलीट kiye gaye saare records <strong>Recovery Manager</strong> mein chale jaate hain jahan woh <strong>30 dino</strong> tak surakshit rehte hain. रिकवरी screen par ek hi line mein char barabar size ke buttons — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> aur <strong>Restore</strong> — milte hain.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete</strong> button. Deleted records move to <strong>Recovery Manager</strong> for <strong>30 days</strong>, featuring four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete</strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 ke मुताबिक़ jab aap All Delete par click karte hain to aapki current theme ke colors se milta-julta ek custom confirmation popup khulta hai jisme OK dabane par records safely delete hote hain.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं to आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने par रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme default naam pehle se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Dashed Border History box ka JSON backup save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले se लिखा रहता है — आप चाहें to अपना कोई भी कस्टम नाम लिख kar केवल अपने Dashed Border History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Dashed Border History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Dashed Border History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> हिस्ट्री सर्च karte waqt har milta-julta keyword green highlight badge ke saath turant dikhta hai.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> इतिहास खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching history highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> ہسٹری سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक hi row mein Back, Mark (gol tick <code>●</code> ke saath), All Delete (themed popup) aur Restore बटन milte hain.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के saath), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Dashed Border History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Dashed Border History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Dashed Border History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Dashed Border History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी बॉर्डर CSS स्टाइल्स ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण बॉर्डर CSS स्टाइल का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important border CSS styles using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم بارڈر CSS اسٹائلز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Dashed Border Generator PRO</strong> har designer, blogger, developer aur student ke liye ek bharosemand UI tool hai. Apne dashed borders banayein, CSS copy karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Dashed Border Generator PRO</strong> प्रत्येक डिज़ाइनर, ब्लॉगर, डेवलपर और छात्र के लिए एक विश्वसनीय UI उपकरण है। डैश्ड बॉर्डर बनाएँ, CSS कॉपी करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Dashed Border Generator PRO</strong> is a dependable UI utility for designers, bloggers, developers, and students — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Dashed Border Generator PRO</strong> ہر ڈیزائنر، بلاگر اور ڈویلپر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन बॉर्डर सूट:</strong> लाइव प्रीव्यू, 6 स्लाइडर्स, direction flip, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन बॉर्डर सूट:</strong> लाइव प्रीव्यू, 6 स्लाइडर, direction flip, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Border Suite:</strong> Live preview, 6 sliders, direction flip, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون بارڈر سوٹ:</strong> لائیو پریویو، 6 سلائیڈرز، direction flip، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा लाइव प्रीव्यू aur जनरेटेड CSS कोड वेरिफ़ाई karne ke baad copy karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव लाइव प्रीव्यू और निर्मित CSS कोड सत्यापित करने के बाद कॉपी करें।",
    "<strong>Checklist 6.1:</strong> Always verify the live preview and CSS code before copying into your project.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ لائیو پریویو اور CSS کوڈ چیک کرنے کے بعد کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी dashed border हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण dashed border इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important dashed border history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم Dashed Border ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन कॉन्ट्रास्ट aur बैलेंस्ड डैश एनिमेशन ke saath बॉर्डर banayein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ कॉन्ट्रास्ट और संतुलित डैश एनिमेशन के साथ बॉर्डर बनाएँ और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always create borders with clear contrast and balanced dash motion, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ واضح کنٹراسٹ اور متوازن ڈیش اینی میشن کے ساتھ بارڈر بنائیں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_dborder_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_dborder_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_dborder_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_dborder_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Dashed Border History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Dashed Border History!");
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
          a.download = "dashedborder_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_DashedBorder_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Dashed Border History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_DashedBorder_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Dashed Border Generator PRO",
          backupType: "Dashed Border History",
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
            alert("Dashed Border History backup successfully imported and restored!");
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


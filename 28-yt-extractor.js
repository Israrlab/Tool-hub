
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

/* 4. YOUTUBE THUMBNAIL DOWNLOADER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initYtThumbnailTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initYtThumbnailTool);
    return;
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var ytHistory = [];
  var recoveryTrash = [];
  try { ytHistory = JSON.parse(localStorage.getItem("israr_ytthumb_history_v1") || "[]") || []; } catch (e) { ytHistory = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytthumb_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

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

  function getVideoId(url) {
    var s = String(url || "").trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    var m = s.match(/(?:youtube\.com\/(?:[^\/\s]+\/|\S+\/|(?:v|e(?:mbed)?|shorts|live)\/|\S*?[?&]v=)|youtu\.be\/|youtube-nocookie\.com\/(?:embed|v|shorts|live)\/)([a-zA-Z0-9_-]{11})/);
    if (m && m[1]) return m[1];
    var m2 = s.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    return m2 ? m2[1] : null;
  }

  function saveYtRecord(itemObj) {
    var cleanTitle = String(itemObj.title || "").trim();
    if (!cleanTitle) return;
    try { ytHistory = JSON.parse(localStorage.getItem("israr_ytthumb_history_v1") || "[]") || []; } catch (e) {}
    ytHistory.unshift({
      id: Date.now() + Math.floor(Math.random() * 1000),
      videoId: itemObj.videoId || "",
      text: cleanTitle,
      url: itemObj.url || "",
      timestamp: new Date().toISOString()
    });
    if (ytHistory.length > 200) ytHistory = ytHistory.slice(0, 200);
    try { localStorage.setItem("israr_ytthumb_history_v1", JSON.stringify(ytHistory)); } catch (e) {}
    renderHist();
  }

  function moveYtToRecovery(item) {
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ytthumb_recovery_v3") || "[]") || []; } catch (e) {}
    recoveryTrash.unshift(Object.assign({}, item, { id: item.id || Date.now(), text: item.text || "", timestamp: new Date().toISOString() }));
    try { localStorage.setItem("israr_ytthumb_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  /* Force direct image download (blob) – works even when cross-origin blocks download attribute */
  function forceDownloadImage(imgUrl, fileName) {
    var fname = fileName || ("yt_thumb_" + Date.now() + ".jpg");
    if (!/\.jpe?g$/i.test(fname)) fname += ".jpg";
    showToast("Downloading...");
    fetch(imgUrl, { mode: "cors", cache: "no-store" })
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
        showToast("Downloaded ✓");
      })
      .catch(function() {
        /* Fallback: open image – user can long-press / save */
        var a = document.createElement("a");
        a.href = imgUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Opened image – long press to save");
      });
  }

  function getToolPageUrl() {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    if (/^https?:\/\//i.test(rawUrl) && rawUrl.indexOf("about:blank") === -1) return rawUrl;
    return "https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html";
  }

  function sharePageLinkNative(item) {
    var pageUrl = getToolPageUrl();
    var videoUrl = (item && item.url) ? String(item.url).trim() : "";
    var title = (item && item.text) ? String(item.text).trim() : "YouTube Thumbnail";
    var thumbUrl = (item && item.videoId)
      ? ("https://i.ytimg.com/vi/" + item.videoId + "/maxresdefault.jpg")
      : "";

    var shareText = title;
    if (videoUrl) shareText += "\n\nVideo: " + videoUrl;
    shareText += "\n\nDownload HD Thumbnail free:\n" + pageUrl;

    function doTextShare() {
      if (navigator.share) {
        navigator.share({
          title: "Israr Tool Zone YouTube Thumbnail Downloader PRO",
          text: shareText,
          url: pageUrl
        }).catch(function(err) {
          if (err && err.name === "AbortError") return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareText).catch(function() {});
            showToast("Info & link copied ✓");
          }
        });
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText).catch(function() {});
        showToast("Info & link copied ✓");
      }
    }

    /* Try share with thumbnail image file (Web Share API Level 2) */
    if (thumbUrl && navigator.share && navigator.canShare) {
      fetch(thumbUrl, { mode: "cors", cache: "no-store" })
        .then(function(r) { return r.ok ? r.blob() : Promise.reject(); })
        .then(function(blob) {
          var file = new File([blob], "yt_thumbnail.jpg", { type: blob.type || "image/jpeg" });
          var data = {
            title: "Israr Tool Zone YouTube Thumbnail Downloader PRO",
            text: shareText,
            url: pageUrl,
            files: [file]
          };
          if (navigator.canShare(data)) {
            return navigator.share(data);
          }
          throw new Error("cannot share files");
        })
        .catch(function(err) {
          if (err && err.name === "AbortError") return;
          doTextShare();
        });
    } else {
      doTextShare();
    }
  }

  function renderHist() {
    if (!historyList) return;
    try { ytHistory = JSON.parse(localStorage.getItem("israr_ytthumb_history_v1") || "[]") || []; } catch (e) {}
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + ytHistory.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = ytHistory.filter(function(it) {
      if (!q) return true;
      return String(it.text || "").toLowerCase().includes(q) || String(it.url || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = ytHistory.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightHist(item.text, q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + (item.url ? " · " + escapeHtml(item.url) : "") + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        var inp = document.getElementById("url-input");
        if (inp && item.url) { inp.value = item.url; inp.dispatchEvent(new Event("input", { bubbles: true })); }
        showToast("Loaded URL ✓");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        var txt = item.url || item.text || "";
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).catch(function() {});
        showToast("Copied ✓");
      });
      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (item.videoId) {
          var hdUrl = "https://i.ytimg.com/vi/" + item.videoId + "/maxresdefault.jpg";
          forceDownloadImage(hdUrl, "yt_thumb_" + item.videoId + "_maxres.jpg");
        } else if (item.url) {
          window.open(item.url, "_blank");
          showToast("Opened link");
        } else {
          showToast("No thumbnail available");
        }
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        sharePageLinkNative(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this item? It will move to Recovery.")) return;
        moveYtToRecovery(item);
        ytHistory = ytHistory.filter(function(x) { return String(x.id) !== String(item.id); });
        try { localStorage.setItem("israr_ytthumb_history_v1", JSON.stringify(ytHistory)); } catch (err) {}
        renderHist();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = ytHistory.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!ytHistory.length) return;
    if (!confirm("Delete all thumbnail history? Items will move to Recovery.")) return;
    ytHistory.forEach(function(it) { moveYtToRecovery(it); });
    ytHistory = [];
    try { localStorage.removeItem("israr_ytthumb_history_v1"); } catch (e) {}
    renderHist();
    showToast("All moved to Recovery");
  });

  // 3 Tabs Switcher
  document.querySelectorAll(".yt-tab").forEach(function(tab) {
    tab.addEventListener("click", function() {
      var target = tab.getAttribute("data-yt-tab");
      document.querySelectorAll(".yt-tab").forEach(function(t) { t.classList.toggle("active", t === tab); });
      document.querySelectorAll(".yt-panel").forEach(function(p) { p.classList.toggle("active", p.id === "yt-panel-" + target); });
    });
  });

  // Thumbnail Downloader Controls
  var urlInput = document.getElementById("url-input");
  var clearBtn = document.getElementById("clear-btn");
  var copyBtn = document.getElementById("copy-btn");
  var undoBtn = document.getElementById("undo-btn");
  var redoBtn = document.getElementById("redo-btn");
  var pasteBtn = document.getElementById("paste-btn");
  var generateBtn = document.getElementById("generate-btn");
  var errorMessage = document.getElementById("error-message");
  var resultsSection = document.getElementById("results-section");
  var resultsGrid = document.getElementById("results-grid");

  var undoStack = [""];
  var undoPos = 0;

  function syncUndoRedo() {
    if (undoBtn) undoBtn.disabled = undoPos <= 0;
    if (redoBtn) redoBtn.disabled = undoPos >= undoStack.length - 1;
  }

  if (urlInput) {
    urlInput.addEventListener("input", function() {
      var val = urlInput.value;
      if (undoStack[undoPos] !== val) {
        undoStack = undoStack.slice(0, undoPos + 1);
        undoStack.push(val);
        undoPos = undoStack.length - 1;
      }
      syncUndoRedo();
    });
  }
  if (clearBtn) clearBtn.addEventListener("click", function() {
    if (urlInput) { urlInput.value = ""; urlInput.dispatchEvent(new Event("input")); }
  });
  if (copyBtn) copyBtn.addEventListener("click", function() {
    if (urlInput && urlInput.value && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(urlInput.value).catch(function() {});
      showToast("URL copied ✓");
    }
  });
  if (undoBtn) undoBtn.addEventListener("click", function() {
    if (undoPos > 0) { undoPos--; urlInput.value = undoStack[undoPos]; syncUndoRedo(); }
  });
  if (redoBtn) redoBtn.addEventListener("click", function() {
    if (undoPos < undoStack.length - 1) { undoPos++; urlInput.value = undoStack[undoPos]; syncUndoRedo(); }
  });
  if (pasteBtn) pasteBtn.addEventListener("click", function() {
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function(txt) {
        if (txt && urlInput) { urlInput.value = txt; urlInput.dispatchEvent(new Event("input")); }
      }).catch(function() { showToast("Clipboard permission denied"); });
    }
  });

  function showYtErr(msg) {
    if (!errorMessage) return;
    errorMessage.textContent = msg;
    errorMessage.classList.remove("hidden");
  }

  var ytLoaderCont = document.getElementById("yt-loader-cont");
  var ytLoaderNum = document.getElementById("yt-loader-num");
  var ytBtnIcon = document.getElementById("yt-btn-icon");
  var ytBtnText = document.getElementById("btn-text");

  /* Shared 2-second circle + 1→99 count loader (text/icon hidden while spinning) */
  function runCountLoader(cfg) {
    var cont = cfg.loaderCont;
    var numEl = cfg.loaderNum;
    var iconEl = cfg.btnIcon;
    var textEl = cfg.btnTextEl;
    var btnEl = cfg.btnEl;
    var doneLabel = cfg.doneText || "Done";
    var durationMs = cfg.durationMs || 2000;

    if (btnEl) {
      btnEl.disabled = true;
      btnEl.style.justifyContent = "center";
      btnEl.style.gap = "0";
    }
    /* Icon + name completely hide while circle is spinning */
    if (iconEl) {
      iconEl.classList.add("hidden");
      iconEl.style.display = "none";
    }
    if (textEl) {
      textEl.classList.add("hidden");
      textEl.style.display = "none";
      textEl.textContent = "";
    }
    if (cont) {
      cont.classList.remove("hidden");
      cont.style.display = "inline-flex";
      cont.style.margin = "0 auto";
    }
    if (numEl) numEl.textContent = "1";

    return new Promise(function(resolve) {
      var start = performance.now();
      var lastShown = 0;
      function tick(now) {
        var elapsed = now - start;
        var progress = Math.min(1, elapsed / durationMs);
        var n = Math.max(1, Math.min(99, Math.floor(progress * 99)));
        if (n !== lastShown && numEl) {
          numEl.textContent = String(n);
          lastShown = n;
        }
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          if (numEl) numEl.textContent = "99";
          if (cont) {
            cont.classList.add("hidden");
            cont.style.display = "none";
          }
          if (iconEl) {
            iconEl.classList.remove("hidden");
            iconEl.style.display = "";
          }
          if (textEl) {
            textEl.classList.remove("hidden");
            textEl.style.display = "";
            textEl.textContent = doneLabel;
          }
          if (btnEl) {
            btnEl.disabled = false;
            btnEl.style.justifyContent = "";
            btnEl.style.gap = "8px";
          }
          resolve();
        }
      }
      requestAnimationFrame(tick);
    });
  }

  function handleGetThumbnails() {
    var raw = urlInput ? urlInput.value.trim() : "";
    if (errorMessage) errorMessage.classList.add("hidden");
    if (!raw) { showYtErr("Please paste a YouTube video URL first."); return; }
    var vid = getVideoId(raw);
    if (!vid) { showYtErr("Invalid YouTube video URL. Please enter a valid link."); return; }

    if (resultsSection) resultsSection.classList.add("hidden");
    if (resultsGrid) resultsGrid.innerHTML = "";

    runCountLoader({
      loaderCont: ytLoaderCont,
      loaderNum: ytLoaderNum,
      btnIcon: ytBtnIcon,
      btnTextEl: ytBtnText,
      btnEl: generateBtn,
      doneText: "Get Thumbnails",
      durationMs: 2000
    }).then(function() {
      var qualities = [
        { label: "Max Resolution (HD)", code: "maxresdefault", dim: "1280x720" },
        { label: "Standard Definition (SD)", code: "sddefault", dim: "640x480" },
        { label: "High Quality (HQ)", code: "hqdefault", dim: "480x360" },
        { label: "Medium Quality (MQ)", code: "mqdefault", dim: "320x180" }
      ];

      if (resultsGrid) {
        resultsGrid.innerHTML = "";
        qualities.forEach(function(q) {
          var imgUrl = "https://i.ytimg.com/vi/" + vid + "/" + q.code + ".jpg";
          var card = document.createElement("div");
          card.className = "yt-thumb-card";
          card.innerHTML =
            '<img src="' + imgUrl + '" alt="' + escapeHtml(q.label) + '" loading="lazy" onerror="this.onerror=null;this.src=\'https://i.ytimg.com/vi/' + vid + '/hqdefault.jpg\';" />' +
            '<div class="yt-thumb-body">' +
              '<div class="yt-thumb-quality">' + escapeHtml(q.label) + "</div>" +
              '<div class="yt-thumb-dim">' + escapeHtml(q.dim) + "</div>" +
              '<button type="button" class="yt-dl-btn"><i class="fas fa-download"></i> Download</button>' +
            "</div>";
          card.querySelector(".yt-dl-btn").addEventListener("click", function() {
            forceDownloadImage(imgUrl, "yt_thumb_" + vid + "_" + q.code + ".jpg");
          });
          resultsGrid.appendChild(card);
        });
      }
      if (resultsSection) resultsSection.classList.remove("hidden");

      fetch("https://noembed.com/embed?url=https://www.youtube.com/watch?v=" + vid)
        .then(function(r) { return r.json(); })
        .then(function(d) {
          var t = (d && d.title) ? d.title : ("YouTube Video (" + vid + ")");
          saveYtRecord({ videoId: vid, title: t, url: "https://youtu.be/" + vid });
          addUserActivity("YT Thumbnail: " + t, t, "https://youtu.be/" + vid);
        })
        .catch(function() {
          var fallbackTitle = "YouTube Video (" + vid + ")";
          saveYtRecord({ videoId: vid, title: fallbackTitle, url: "https://youtu.be/" + vid });
          addUserActivity("YT Thumbnail: " + fallbackTitle, fallbackTitle, "https://youtu.be/" + vid);
        });
    });
  }

  if (generateBtn) generateBtn.addEventListener("click", handleGetThumbnails);
  if (urlInput) urlInput.addEventListener("keypress", function(e) { if (e.key === "Enter") handleGetThumbnails(); });

  // Shared Piped + Fallback Fetchers for YT Extractor & Thumb Search
  var PIPED_HOSTS = [
    "https://pipedapi.ducks.party",
    "https://api.piped.private.coffee",
    "https://pipedapi.kavin.rocks",
    "https://pipedapi.reallyaweso.me",
    "https://pipedapi.adminforge.de",
    "https://pipedapi.leptons.xyz"
  ];

  function fetchJsonTimeout(url, ms) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var tm = setTimeout(function() { if (!done) { done = true; reject(new Error("timeout")); } }, ms || 4500);
      fetch(url)
        .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
        .then(function(j) { if (!done) { done = true; clearTimeout(tm); resolve(j); } })
        .catch(function(e) { if (!done) { done = true; clearTimeout(tm); reject(e); } });
    });
  }

  function fetchPipedAny(path) {
    var i = 0;
    function next() {
      if (i >= PIPED_HOSTS.length) return Promise.reject();
      return fetchJsonTimeout(PIPED_HOSTS[i++] + path, 4000).catch(next);
    }
    return next();
  }

  function fmtSubsCount(n) {
    var num = Number(n);
    if (!num || num < 0) return "YouTube Channel";
    if (num >= 1000000) return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M subscribers";
    if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K subscribers";
    return num + " subscribers";
  }

  function stripHtmlToText(htmlOrText) {
    if (!htmlOrText) return "";
    var tmp = document.createElement("div");
    tmp.innerHTML = String(htmlOrText)
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<\/div>/gi, "\n")
      .replace(/<\/li>/gi, "\n");
    return (tmp.textContent || tmp.innerText || "").replace(/\n{3,}/g, "\n\n").trim();
  }

  function fetchOEmbedMeta(vid) {
    var watchUrl = "https://www.youtube.com/watch?v=" + vid;
    return fetchJsonTimeout("https://noembed.com/embed?url=" + encodeURIComponent(watchUrl), 3500)
      .catch(function() {
        return fetchJsonTimeout("https://www.youtube.com/oembed?url=" + encodeURIComponent(watchUrl) + "&format=json", 3500);
      })
      .catch(function() { return {}; });
  }

  function fetchTextTimeout(url, ms) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var tm = setTimeout(function() { if (!done) { done = true; reject(new Error("timeout")); } }, ms || 4500);
      fetch(url)
        .then(function(r) { return r.ok ? r.text() : Promise.reject(); })
        .then(function(t) { if (!done) { done = true; clearTimeout(tm); resolve(t); } })
        .catch(function(e) { if (!done) { done = true; clearTimeout(tm); reject(e); } });
    });
  }

  function unescapeJsonString(raw) {
    if (!raw) return "";
    try {
      return JSON.parse('"' + raw + '"');
    } catch (e) {
      return String(raw)
        .replace(/\\n/g, "\n")
        .replace(/\\r/g, "\r")
        .replace(/\\t/g, "\t")
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, "\\")
        .replace(/\\u([0-9a-fA-F]{4})/g, function(_, h) {
          try { return String.fromCharCode(parseInt(h, 16)); } catch (err) { return ""; }
        });
    }
  }

  function extractQuotedJsonValue(htmlText, key) {
    if (!htmlText || !key) return "";
    var needle = '"' + key + '":"';
    var start = htmlText.indexOf(needle);
    if (start === -1) return "";
    start += needle.length;
    var end = start;
    while (end < htmlText.length) {
      var ch = htmlText.charAt(end);
      if (ch === "\\") { end += 2; continue; }
      if (ch === '"') break;
      end++;
    }
    return unescapeJsonString(htmlText.slice(start, end)).trim();
  }

  function extractDescFromWatchHtml(htmlText) {
    if (!htmlText) return "";
    var d1 = extractQuotedJsonValue(htmlText, "shortDescription");
    if (d1 && d1.length > 5) return d1;
    var mSimple = htmlText.match(/"description"\s*:\s*\{\s*"simpleText"\s*:\s*"((?:\\.|[^"\\])*)"/);
    if (mSimple && mSimple[1]) {
      var s1 = unescapeJsonString(mSimple[1]).trim();
      if (s1) return s1;
    }
    var attrIdx = htmlText.indexOf("attributedDescriptionBodyText");
    if (attrIdx !== -1) {
      var chunk = htmlText.slice(attrIdx, attrIdx + 12000);
      var contentMatch = chunk.match(/"content"\s*:\s*"((?:\\.|[^"\\])*)"/);
      if (contentMatch && contentMatch[1]) {
        var s2 = unescapeJsonString(contentMatch[1]).trim();
        if (s2 && s2.length > 5) return s2;
      }
    }
    var dHtml = extractQuotedJsonValue(htmlText, "descriptionHtml");
    if (dHtml) {
      var plain = stripHtmlToText(dHtml);
      if (plain && plain.length > 5) return plain;
    }
    var mOg = htmlText.match(/<meta\s+(?:property|name)=["']og:description["']\s+content=["']([^"']*)["']/i)
      || htmlText.match(/<meta\s+content=["']([^"']*)["']\s+(?:property|name)=["']og:description["']/i);
    if (mOg && mOg[1]) {
      var og = stripHtmlToText(mOg[1]);
      if (og) return og;
    }
    var mMeta = htmlText.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)
      || htmlText.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i);
    if (mMeta && mMeta[1]) {
      var md = stripHtmlToText(mMeta[1]);
      if (md) return md;
    }
    return "";
  }

  function extractTitleFromWatchHtml(htmlText) {
    if (!htmlText) return "";
    var t1 = extractQuotedJsonValue(htmlText, "title");
    if (t1 && t1.length > 2 && t1.length < 300) return t1;
    var mOg = htmlText.match(/<meta\s+(?:property|name)=["']og:title["']\s+content=["']([^"']*)["']/i)
      || htmlText.match(/<meta\s+content=["']([^"']*)["']\s+(?:property|name)=["']og:title["']/i);
    if (mOg && mOg[1]) return stripHtmlToText(mOg[1]);
    var mTitle = htmlText.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (mTitle && mTitle[1]) return stripHtmlToText(mTitle[1].replace(/\s*-\s*YouTube\s*$/i, ""));
    return "";
  }

  function fetchWatchPageDesc(vid) {
    var watchUrl = "https://www.youtube.com/watch?v=" + encodeURIComponent(vid);
    var proxyUrls = [
      "https://api.allorigins.win/raw?url=" + encodeURIComponent(watchUrl),
      "https://corsproxy.io/?" + encodeURIComponent(watchUrl),
      "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(watchUrl)
    ];
    return new Promise(function(resolve) {
      var settled = false;
      var pending = proxyUrls.length;
      var best = null;
      function consider(resObj) {
        if (!resObj) return;
        if (!best) best = resObj;
        else {
          var bd = (best.description || "").length;
          var nd = (resObj.description || "").length;
          if (nd > bd) best = resObj;
          else if (!best.title && resObj.title) best.title = resObj.title;
        }
        if (resObj.description && String(resObj.description).trim().length > 20) {
          if (!settled) { settled = true; resolve(resObj); }
        }
      }
      proxyUrls.forEach(function(pu) {
        fetchTextTimeout(pu, 6000)
          .then(function(txt) {
            var d = extractDescFromWatchHtml(txt);
            var t = extractTitleFromWatchHtml(txt);
            if (d || t) consider({ title: t || "", description: d || "", tags: [] });
            pending--;
            if (!settled && pending <= 0) resolve(best);
          })
          .catch(function() {
            pending--;
            if (!settled && pending <= 0) resolve(best);
          });
      });
    });
  }

  function normalizeStreamPayload(j) {
    if (!j || typeof j !== "object") return null;
    var desc = j.description || j.descriptionHtml || "";
    if (typeof desc !== "string") desc = "";
    if (!desc && j.snippet && j.snippet.description) desc = j.snippet.description;
    // videoDetails style (innertube)
    if (!desc && j.videoDetails && j.videoDetails.shortDescription) {
      desc = j.videoDetails.shortDescription;
    }
    var title = j.title || (j.videoDetails && j.videoDetails.title) || (j.snippet && j.snippet.title) || "";
    var tags = [];
    if (Array.isArray(j.tags)) tags = j.tags;
    else if (Array.isArray(j.keywords)) tags = j.keywords;
    else if (j.snippet && Array.isArray(j.snippet.tags)) tags = j.snippet.tags;
    return {
      title: title || "",
      uploader: j.uploader || j.author || (j.snippet && j.snippet.channelTitle) || "",
      description: desc || "",
      tags: tags
    };
  }

  function fetchFullStreamInfo(vid) {
    // Working Piped instances first (verified), then fallbacks
    var streamUrls = [
      "https://pipedapi.ducks.party/streams/" + encodeURIComponent(vid),
      "https://api.piped.private.coffee/streams/" + encodeURIComponent(vid),
      "https://pipedapi.kavin.rocks/streams/" + encodeURIComponent(vid),
      "https://pipedapi.reallyaweso.me/streams/" + encodeURIComponent(vid),
      "https://pipedapi.adminforge.de/streams/" + encodeURIComponent(vid),
      "https://pipedapi.leptons.xyz/streams/" + encodeURIComponent(vid),
      "https://yt.chocolatemoo53.com/api/v1/videos/" + encodeURIComponent(vid),
      "https://inv.nadeko.net/api/v1/videos/" + encodeURIComponent(vid),
      "https://invidious.nerdvpn.de/api/v1/videos/" + encodeURIComponent(vid),
      "https://invidious.tiekoetter.com/api/v1/videos/" + encodeURIComponent(vid)
    ];

    return new Promise(function(resolve) {
      var settled = false;
      var pending = streamUrls.length + 1;
      var best = null;

      function score(obj) {
        if (!obj) return 0;
        return (obj.description ? String(obj.description).trim().length : 0) * 10 +
          (obj.title ? 5 : 0) +
          (Array.isArray(obj.tags) ? Math.min(obj.tags.length, 10) : 0);
      }

      function consider(resObj) {
        if (!resObj) return;
        if (!best || score(resObj) > score(best)) {
          if (best) {
            if (!resObj.title && best.title) resObj.title = best.title;
            if ((!resObj.description || !String(resObj.description).trim()) && best.description) {
              resObj.description = best.description;
            }
            if ((!resObj.tags || !resObj.tags.length) && best.tags && best.tags.length) {
              resObj.tags = best.tags;
            }
          }
          best = resObj;
        } else if (best) {
          if (!best.title && resObj.title) best.title = resObj.title;
          if ((!best.description || !String(best.description).trim()) && resObj.description) {
            best.description = resObj.description;
          }
          if ((!best.tags || !best.tags.length) && resObj.tags && resObj.tags.length) {
            best.tags = resObj.tags;
          }
        }
        // Resolve ASAP once we have a real description
        if (best && best.description && String(best.description).trim().length > 15) {
          if (!settled) {
            settled = true;
            resolve(best);
          }
        }
      }

      function finishOne(resObj) {
        consider(resObj);
        pending--;
        if (!settled && pending <= 0) resolve(best);
      }

      // Hit priority hosts first with longer timeout
      streamUrls.forEach(function(u, idx) {
        var tmo = idx < 2 ? 9000 : 5000;
        fetchJsonTimeout(u, tmo)
          .then(function(j) { finishOne(normalizeStreamPayload(j)); })
          .catch(function() { finishOne(null); });
      });

      // Watch-page proxy parse as last-chance backup (don't block early resolve)
      fetchWatchPageDesc(vid).then(function(wRes) { finishOne(wRes); });
    });
  }

  function renderChannelSuggestList(container, query, onPickChannel) {
    if (!container) return;
    var cleanQ = String(query || "").trim();
    if (!cleanQ || getVideoId(cleanQ)) {
      container.classList.add("hidden");
      container.innerHTML = "";
      return;
    }
    fetchPipedAny("/search?q=" + encodeURIComponent(cleanQ) + "&filter=channels")
      .then(function(data) {
        var items = ((data && data.items) || []).filter(function(it) {
          return !it.type || it.type === "channel";
        }).slice(0, 8);
        container.innerHTML = "";
        if (!items.length) {
          container.classList.add("hidden");
          return;
        }
        items.forEach(function(it) {
          var chId = "";
          if (it.url) {
            var m = String(it.url).match(/channel\/(UC[\w\-]+)/);
            if (m) chId = m[1];
          }
          var chObj = {
            id: chId,
            name: it.name || cleanQ,
            logo: it.thumbnail || it.avatarUrl || "",
            subs: Number(it.subscriberCount != null ? it.subscriberCount : it.subscribers) || 0,
            url: it.url || (chId ? ("https://www.youtube.com/channel/" + chId) : "")
          };
          var row = document.createElement("button");
          row.type = "button";
          row.style.cssText = "display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;background:transparent;border:none;border-bottom:1px solid var(--border);color:var(--text);text-align:left;cursor:pointer;";
          var avatarHtml = chObj.logo
            ? '<img src="' + escapeHtml(chObj.logo) + '" alt="" style="width:40px;height:40px;border-radius:50%;object-fit:cover;flex-shrink:0;border:1.5px solid var(--border);" onerror="this.style.display=\'none\'">'
            : '<div style="width:40px;height:40px;border-radius:50%;background:var(--btn-bg);display:flex;align-items:center;justify-content:center;color:#ff0000;flex-shrink:0;"><i class="fab fa-youtube"></i></div>';
          row.innerHTML =
            avatarHtml +
            '<div style="min-width:0;flex:1;">' +
              '<div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(chObj.name) + '</div>' +
              '<div style="font-size:11px;color:var(--muted);">' + escapeHtml(fmtSubsCount(chObj.subs)) + '</div>' +
            '</div>';
          row.addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            container.classList.add("hidden");
            onPickChannel(chObj);
          });
          container.appendChild(row);
        });
        container.classList.remove("hidden");
      })
      .catch(function() {});
  }

  // YT Extractor (Supports BOTH Words/Channel Name Search & Video URL)
  var exInput = document.getElementById("extractor-url-input");
  var exClearBtn = document.getElementById("ex-clear-btn");
  var exCopyBtn = document.getElementById("ex-copy-btn");
  var exUndoBtn = document.getElementById("ex-undo-btn");
  var exRedoBtn = document.getElementById("ex-redo-btn");
  var exPasteBtn = document.getElementById("ex-paste-btn");
  var exSuggestBox = document.getElementById("extractorChannelSuggest");
  var exBtn = document.getElementById("extractor-generate-btn");
  var exBtnText = document.getElementById("extractor-btn-text");
  var exErr = document.getElementById("extractor-error");
  var exRes = document.getElementById("extractor-results");
  var exTitle = document.getElementById("extractor-title");
  var exDesc = document.getElementById("extractor-description");
  var exTags = document.getElementById("extractor-tags");

  var exUndoStack = [""];
  var exUndoPos = 0;
  var exSuggestTimer = null;

  function syncExUndoRedo() {
    if (exUndoBtn) exUndoBtn.disabled = exUndoPos <= 0;
    if (exRedoBtn) exRedoBtn.disabled = exUndoPos >= exUndoStack.length - 1;
  }

  function setExInputValue(newVal) {
    if (!exInput) return;
    exInput.value = newVal;
    if (exUndoStack[exUndoPos] !== newVal) {
      exUndoStack = exUndoStack.slice(0, exUndoPos + 1);
      exUndoStack.push(newVal);
      exUndoPos = exUndoStack.length - 1;
    }
    syncExUndoRedo();
  }

  if (exInput) {
    exInput.addEventListener("input", function() {
      var val = exInput.value;
      if (exUndoStack[exUndoPos] !== val) {
        exUndoStack = exUndoStack.slice(0, exUndoPos + 1);
        exUndoStack.push(val);
        exUndoPos = exUndoStack.length - 1;
      }
      syncExUndoRedo();
      clearTimeout(exSuggestTimer);
      var trimmed = val.trim();
      if (!trimmed || getVideoId(trimmed)) {
        if (exSuggestBox) { exSuggestBox.classList.add("hidden"); exSuggestBox.innerHTML = ""; }
        return;
      }
      exSuggestTimer = setTimeout(function() {
        renderChannelSuggestList(exSuggestBox, trimmed, function(chObj) {
          extractFromChannel(chObj);
        });
      }, 220);
    });
  }

  if (exClearBtn) {
    exClearBtn.addEventListener("click", function() {
      setExInputValue("");
      if (exSuggestBox) { exSuggestBox.classList.add("hidden"); exSuggestBox.innerHTML = ""; }
      if (exErr) exErr.classList.add("hidden");
      showToast("Cleared ✓");
    });
  }

  if (exCopyBtn) {
    exCopyBtn.addEventListener("click", function() {
      var txt = exInput ? exInput.value.trim() : "";
      if (!txt) { showToast("Nothing to copy"); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function() {});
      }
      showToast("Copied ✓");
    });
  }

  if (exUndoBtn) {
    exUndoBtn.addEventListener("click", function() {
      if (exUndoPos > 0) {
        exUndoPos--;
        if (exInput) exInput.value = exUndoStack[exUndoPos];
        syncExUndoRedo();
        showToast("Undo ✓");
      }
    });
  }

  if (exRedoBtn) {
    exRedoBtn.addEventListener("click", function() {
      if (exUndoPos < exUndoStack.length - 1) {
        exUndoPos++;
        if (exInput) exInput.value = exUndoStack[exUndoPos];
        syncExUndoRedo();
        showToast("Redo ✓");
      }
    });
  }

  if (exPasteBtn) {
    exPasteBtn.addEventListener("click", function() {
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function(txt) {
          if (typeof txt === "string") {
            setExInputValue(txt.trim());
            if (exInput) exInput.dispatchEvent(new Event("input"));
            showToast("Pasted ✓");
          }
        }).catch(function() {
          showToast("Long-press box to paste");
        });
      } else {
        showToast("Long-press box to paste");
      }
    });
  }

  var exThumbImg = document.getElementById("extractor-thumb-img");
  var exDlThumbBtn = document.getElementById("ex-dl-thumb-btn");
  if (exDlThumbBtn) {
    exDlThumbBtn.addEventListener("click", function(e) {
      e.preventDefault();
      var u = exDlThumbBtn.getAttribute("data-thumb-url") || "";
      var v = exDlThumbBtn.getAttribute("data-thumb-vid") || "hd";
      if (u) forceDownloadImage(u, "yt_thumb_" + v + "_maxres.jpg");
      else showToast("No thumbnail yet");
    });
  }

  function displayExtractedData(vid, titleStr, descText, tagsArr) {
    var thumbUrl = vid ? ("https://i.ytimg.com/vi/" + vid + "/maxresdefault.jpg") : "";
    var fallbackThumb = vid ? ("https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg") : "";
    if (exThumbImg && vid) {
      exThumbImg.src = thumbUrl;
      exThumbImg.onerror = function() {
        this.onerror = null;
        this.src = fallbackThumb;
      };
    }
    if (exDlThumbBtn && vid) {
      exDlThumbBtn.setAttribute("data-thumb-url", thumbUrl);
      exDlThumbBtn.setAttribute("data-thumb-vid", vid);
    }
    if (exTitle) exTitle.textContent = titleStr;
    if (exDesc) exDesc.textContent = descText;
    if (exTags) {
      exTags.innerHTML = "";
      tagsArr.forEach(function(tg) {
        var chip = document.createElement("span");
        chip.className = "yt-tag-chip";
        chip.textContent = tg;
        chip.addEventListener("click", function() {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(tg).catch(function() {});
          chip.classList.add("copied");
          showToast("Tag copied ✓");
          setTimeout(function() { chip.classList.remove("copied"); }, 1000);
        });
        exTags.appendChild(chip);
      });
    }
    if (exRes) exRes.classList.remove("hidden");
    if (vid) {
      saveYtRecord({ videoId: vid, title: titleStr, url: "https://youtu.be/" + vid });
      addUserActivity("YT Extract: " + titleStr, titleStr, "https://youtu.be/" + vid);
    }
  }

  var exLoaderCont = document.getElementById("ex-loader-cont");
  var exLoaderNum = document.getElementById("ex-loader-num");
  var exBtnIcon = document.getElementById("ex-btn-icon");

  function extractByVideoId(vid, skipLoader) {
    // Start 2s count loader + real fetches in parallel (skipLoader = true when already counted upstream)
    var loaderP = skipLoader
      ? Promise.resolve()
      : runCountLoader({
          loaderCont: exLoaderCont,
          loaderNum: exLoaderNum,
          btnIcon: exBtnIcon,
          btnTextEl: exBtnText,
          btnEl: exBtn,
          doneText: "Extract Info",
          durationMs: 2000
        });
    var oembP = fetchOEmbedMeta(vid);
    var streamP = fetchFullStreamInfo(vid);

    // Show results only after loader finishes
    return Promise.all([loaderP, oembP, streamP]).then(function(pair) {
      var oemb = pair[1] || {};
      var st = pair[2] || {};
      var titleStr = (st && st.title) || oemb.title || ("YouTube Video (" + vid + ")");
      var fullDesc = stripHtmlToText((st && st.description) || "");
      var descText = fullDesc || "Description is currently not available for this video. Try again in a few seconds.";

      var words = titleStr.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function(w) { return w.length > 2; });
      var rawTags = (st && Array.isArray(st.tags) && st.tags.length)
        ? st.tags.slice(0, 15)
        : Array.from(new Set(["youtube thumbnail", "hd thumbnail"].concat(words))).slice(0, 12);

      displayExtractedData(vid, titleStr, descText, rawTags);
    });
  }

  function extractFromChannel(chObj, skipLoader) {
    if (exSuggestBox) exSuggestBox.classList.add("hidden");
    if (exErr) exErr.classList.add("hidden");
    if (exInput && chObj.name) setExInputValue(chObj.name);

    var loaderP = skipLoader
      ? Promise.resolve()
      : runCountLoader({
          loaderCont: exLoaderCont,
          loaderNum: exLoaderNum,
          btnIcon: exBtnIcon,
          btnTextEl: exBtnText,
          btnEl: exBtn,
          doneText: "Extract Info",
          durationMs: 2000
        });

    var chId = chObj.id || "";
    if (!chId && chObj.url) {
      var m = String(chObj.url).match(/channel\/(UC[\w\-]+)/);
      if (m) chId = m[1];
    }

    var req = chId
      ? fetchPipedAny("/channel/" + encodeURIComponent(chId))
      : fetchPipedAny("/search?q=" + encodeURIComponent(chObj.name || "") + "&filter=videos");

    return Promise.all([loaderP, req]).then(function(pair) {
      var data = pair[1];
      var streams = (data && data.relatedStreams) || (data && data.items) || [];
      var firstVidObj = streams.find(function(s) { return getVideoId(s.url || "") || s.videoId; });
      var firstVid = firstVidObj ? (getVideoId(firstVidObj.url || "") || firstVidObj.videoId) : null;
      if (firstVid) {
        // already counted upstream → skip second loader
        return extractByVideoId(firstVid, true);
      }
      var chTitle = (data && data.name) || chObj.name || "YouTube Channel";
      var chDesc = stripHtmlToText((data && data.description) || "") || ("Channel: " + chTitle + "\nSubscribers: " + fmtSubsCount(chObj.subs));
      var words = chTitle.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function(w) { return w.length > 2; });
      displayExtractedData("", chTitle, chDesc, Array.from(new Set([chTitle.toLowerCase(), "youtube channel"].concat(words))).slice(0, 10));
    }).catch(function() {
      var fallbackName = chObj.name || "YouTube Channel";
      displayExtractedData("", fallbackName, "Channel: " + fallbackName + "\nSubscribers: " + fmtSubsCount(chObj.subs), [fallbackName.toLowerCase(), "youtube"]);
    });
  }

  function runExtractInfo() {
    var raw = exInput ? exInput.value.trim() : "";
    if (exErr) exErr.classList.add("hidden");
    if (exSuggestBox) exSuggestBox.classList.add("hidden");
    if (!raw) {
      if (exErr) { exErr.textContent = "Please enter a channel name, keyword, or YouTube video URL."; exErr.classList.remove("hidden"); }
      return;
    }
    var vid = getVideoId(raw);
    if (vid) {
      extractByVideoId(vid).catch(function() {
        if (exErr) { exErr.textContent = "Could not extract video details right now."; exErr.classList.remove("hidden"); }
      });
      return;
    }
    // Word / Channel query in YT Extractor — run 2s count loader + search in parallel
    var loaderP = runCountLoader({
      loaderCont: exLoaderCont,
      loaderNum: exLoaderNum,
      btnIcon: exBtnIcon,
      btnTextEl: exBtnText,
      btnEl: exBtn,
      doneText: "Extract Info",
      durationMs: 2000
    });
    fetchPipedAny("/search?q=" + encodeURIComponent(raw) + "&filter=all")
      .then(function(data) {
        return loaderP.then(function() { return data; });
      })
      .then(function(data) {
        var items = (data && data.items) || [];
        var chMatch = items.find(function(it) { return it.type === "channel"; });
        var vidMatch = items.find(function(it) { return getVideoId(it.url || "") || it.videoId; });
        if (chMatch) {
          var cid = "";
          if (chMatch.url) { var m = String(chMatch.url).match(/channel\/(UC[\w\-]+)/); if (m) cid = m[1]; }
          // already counted → pass skipLoader when going deeper
          return extractFromChannel({ id: cid, name: chMatch.name || raw, subs: chMatch.subscribers || 0, url: chMatch.url || "" }, true);
        }
        if (vidMatch) {
          var foundId = getVideoId(vidMatch.url || "") || vidMatch.videoId;
          return extractByVideoId(foundId, true);
        }
        throw new Error("none");
      })
      .catch(function() {
        displayExtractedData("", raw, "Search Query: " + raw + "\nTip: Select a matching channel from the suggestions dropdown or paste a YouTube video link.", [raw.toLowerCase(), "youtube"]);
      });
  }

  if (exBtn) exBtn.addEventListener("click", runExtractInfo);
  if (exInput) exInput.addEventListener("keypress", function(e) { if (e.key === "Enter") { e.preventDefault(); runExtractInfo(); } });

  var copyTitleBtn = document.getElementById("copy-title-btn");
  var copyDescBtn = document.getElementById("copy-desc-btn");
  var copyAllTagsBtn = document.getElementById("copy-all-tags-btn");
  if (copyTitleBtn) copyTitleBtn.addEventListener("click", function() {
    if (exTitle && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(exTitle.textContent || "").catch(function() {});
      showToast("Title copied ✓");
    }
  });
  if (copyDescBtn) copyDescBtn.addEventListener("click", function() {
    if (exDesc && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(exDesc.textContent || "").catch(function() {});
      showToast("Description copied ✓");
    }
  });
  if (copyAllTagsBtn) copyAllTagsBtn.addEventListener("click", function() {
    if (exTags && navigator.clipboard && navigator.clipboard.writeText) {
      var list = Array.from(exTags.querySelectorAll(".yt-tag-chip")).map(function(c) { return c.textContent; }).join(", ");
      navigator.clipboard.writeText(list).catch(function() {});
      showToast("All tags copied ✓");
    }
  });

  // Thumb Search (Instant Live Channel Suggestions + Instant Thumbnail Results)
  var searchInput = document.getElementById("search-input");
  var searchClearBtn = document.getElementById("search-clear-btn");
  var searchGoBtn = document.getElementById("search-go-btn");
  var searchSuggestBox = document.getElementById("thumbChannelSuggest");
  var searchStatus = document.getElementById("search-status");
  var searchErr = document.getElementById("search-error");
  var searchSec = document.getElementById("search-results-section");
  var searchGrid = document.getElementById("search-results-grid");
  var suggestTimer = null;

  function renderVideoCards(items, label) {
    if (!searchGrid) return;
    searchGrid.innerHTML = "";
    var count = 0;
    items.forEach(function(it) {
      var vid = getVideoId(it.url || "") || it.videoId || "";
      if (!vid && it.url && it.url.indexOf("v=") !== -1) {
        vid = it.url.split("v=").pop().split("&")[0];
      }
      var thumb = vid ? ("https://i.ytimg.com/vi/" + vid + "/maxresdefault.jpg") : (it.thumbnail || it.thumbnail_url || "");
      var fallbackThumb = vid ? ("https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg") : thumb;
      if (!thumb) return;
      count++;
      var card = document.createElement("div");
      card.className = "yt-thumb-card";
      card.innerHTML =
        '<img src="' + thumb + '" alt="' + escapeHtml(it.title || label) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fallbackThumb + '\';" />' +
        '<div class="yt-thumb-body">' +
          '<div class="yt-thumb-quality">' + escapeHtml(it.title || label) + "</div>" +
          '<button type="button" class="yt-dl-btn"><i class="fas fa-download"></i> Download HD</button>' +
        "</div>";
      (function(downloadUrl, downloadVid) {
        card.querySelector(".yt-dl-btn").addEventListener("click", function() {
          forceDownloadImage(downloadUrl, "yt_thumb_" + (downloadVid || "hd") + "_maxres.jpg");
        });
      })(thumb, vid);
      searchGrid.appendChild(card);
    });
    if (count > 0) {
      if (searchStatus) searchStatus.textContent = "Showing " + count + " thumbnails for \"" + label + "\"";
      if (searchSec) searchSec.classList.remove("hidden");
    }
  }

  function loadChannelVideos(ch) {
    if (searchSuggestBox) searchSuggestBox.classList.add("hidden");
    if (searchErr) searchErr.classList.add("hidden");
    if (searchInput && ch.name) searchInput.value = ch.name;
    if (searchStatus) searchStatus.textContent = "Loading thumbnails from " + (ch.name || "channel") + "...";
    var chId = ch.id || "";
    if (!chId && ch.url) {
      var m = String(ch.url).match(/channel\/(UC[\w\-]+)/);
      if (m) chId = m[1];
    }
    var req = chId
      ? fetchPipedAny("/channel/" + encodeURIComponent(chId)).then(function(d) { return (d && d.relatedStreams) || []; })
      : fetchPipedAny("/search?q=" + encodeURIComponent(ch.name || "") + "&filter=videos").then(function(d) { return (d && d.items) || []; });

    req.then(function(streams) {
      if (!streams || !streams.length) throw new Error("empty");
      renderVideoCards(streams.slice(0, 16), ch.name || "Channel");
      addUserActivity("Channel Thumbnails: " + (ch.name || ""), ch.name || "", ch.url || "");
    }).catch(function() {
      fetchPipedAny("/search?q=" + encodeURIComponent(ch.name || "") + "&filter=videos")
        .then(function(d2) {
          var arr = (d2 && d2.items) || [];
          if (!arr.length) throw new Error("empty2");
          renderVideoCards(arr.slice(0, 16), ch.name || "Channel");
        })
        .catch(function() {
          if (searchStatus) searchStatus.textContent = "";
          if (searchErr) { searchErr.textContent = "Could not load videos for this channel right now."; searchErr.classList.remove("hidden"); }
        });
    });
  }

  function runThumbSearch() {
    var q = searchInput ? searchInput.value.trim() : "";
    if (searchErr) searchErr.classList.add("hidden");
    if (searchSuggestBox) searchSuggestBox.classList.add("hidden");
    if (!q) {
      if (searchErr) { searchErr.textContent = "Please type a channel name, keyword, or video URL."; searchErr.classList.remove("hidden"); }
      return;
    }
    var directVid = getVideoId(q);
    if (directVid) {
      renderVideoCards([{ videoId: directVid, title: "Video ID: " + directVid, url: "https://youtu.be/" + directVid }], directVid);
      return;
    }

    if (searchStatus) searchStatus.textContent = "Searching for \"" + q + "\"...";
    fetchPipedAny("/search?q=" + encodeURIComponent(q) + "&filter=videos")
      .then(function(data) {
        var items = (data && Array.isArray(data.items)) ? data.items.slice(0, 16) : [];
        if (!items.length) throw new Error("empty");
        renderVideoCards(items, q);
        addUserActivity("Thumb Search: " + q, q, "");
      })
      .catch(function() {
        fetchJsonTimeout("https://noembed.com/search?q=" + encodeURIComponent(q), 4000)
          .then(function(d2) {
            var arr2 = (d2 && Array.isArray(d2.results)) ? d2.results.slice(0, 14) : [];
            if (!arr2.length) throw new Error("empty2");
            renderVideoCards(arr2.map(function(x) {
              return { url: x.url || "", title: x.title || q, thumbnail: x.thumbnail_url || "" };
            }), q);
          })
          .catch(function() {
            if (searchStatus) searchStatus.textContent = "";
            if (searchErr) { searchErr.textContent = "Live search API busy. Select a channel from the dropdown or paste a YouTube video URL."; searchErr.classList.remove("hidden"); }
          });
      });
  }

  var srClearBtn = document.getElementById("sr-clear-btn");
  var srCopyBtn = document.getElementById("sr-copy-btn");
  var srUndoBtn = document.getElementById("sr-undo-btn");
  var srRedoBtn = document.getElementById("sr-redo-btn");
  var srPasteBtn = document.getElementById("sr-paste-btn");
  var srUndoStack = [""];
  var srUndoPos = 0;

  function syncSrUndoRedo() {
    if (srUndoBtn) srUndoBtn.disabled = srUndoPos <= 0;
    if (srRedoBtn) srRedoBtn.disabled = srUndoPos >= srUndoStack.length - 1;
  }

  if (searchInput) {
    searchInput.addEventListener("input", function() {
      clearTimeout(suggestTimer);
      var rawVal = searchInput.value;
      if (srUndoStack[srUndoPos] !== rawVal) {
        srUndoStack = srUndoStack.slice(0, srUndoPos + 1);
        srUndoStack.push(rawVal);
        srUndoPos = srUndoStack.length - 1;
      }
      syncSrUndoRedo();

      var val = rawVal.trim();
      if (!val) {
        if (searchSuggestBox) { searchSuggestBox.classList.add("hidden"); searchSuggestBox.innerHTML = ""; }
        return;
      }
      suggestTimer = setTimeout(function() {
        renderChannelSuggestList(searchSuggestBox, val, function(chObj) {
          loadChannelVideos(chObj);
        });
      }, 220);
    });
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        runThumbSearch();
      }
    });
  }
  if (searchClearBtn) {
    searchClearBtn.addEventListener("click", function() {
      if (searchInput) { searchInput.value = ""; searchInput.focus(); }
      if (searchSuggestBox) { searchSuggestBox.classList.add("hidden"); searchSuggestBox.innerHTML = ""; }
      if (searchErr) searchErr.classList.add("hidden");
      if (searchStatus) searchStatus.textContent = "";
    });
  }
  if (srClearBtn) srClearBtn.addEventListener("click", function() {
    if (searchInput) { searchInput.value = ""; searchInput.dispatchEvent(new Event("input")); }
    if (searchSuggestBox) { searchSuggestBox.classList.add("hidden"); searchSuggestBox.innerHTML = ""; }
    if (searchErr) searchErr.classList.add("hidden");
    if (searchStatus) searchStatus.textContent = "";
  });
  if (srCopyBtn) srCopyBtn.addEventListener("click", function() {
    if (searchInput && searchInput.value && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(searchInput.value).catch(function() {});
      showToast("Copied ✓");
    }
  });
  if (srUndoBtn) srUndoBtn.addEventListener("click", function() {
    if (srUndoPos > 0) { srUndoPos--; searchInput.value = srUndoStack[srUndoPos]; syncSrUndoRedo(); }
  });
  if (srRedoBtn) srRedoBtn.addEventListener("click", function() {
    if (srUndoPos < srUndoStack.length - 1) { srUndoPos++; searchInput.value = srUndoStack[srUndoPos]; syncSrUndoRedo(); }
  });
  if (srPasteBtn) srPasteBtn.addEventListener("click", function() {
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function(txt) {
        if (txt && searchInput) { searchInput.value = txt; searchInput.dispatchEvent(new Event("input")); }
      }).catch(function() { showToast("Clipboard permission denied"); });
    }
  });

  if (searchGoBtn) searchGoBtn.addEventListener("click", runThumbSearch);

  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone YouTube Thumbnail Downloader PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन YouTube Thumbnail Downloader PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन YouTube Thumbnail Downloader PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone YouTube Thumbnail Downloader PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون YouTube Thumbnail Downloader PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के YouTube क्रिएटर्स, ब्लॉगर्स और डिजिटल मार्केटर्स के दौर में वीडियो का थंबनेल सबसे पहला और सबसे बड़ा इम्प्रेशन होता है. अगर आप किसी वीडियो का HD थंबनेल देखना चाहते हैं, उसका टाइटल/डिस्क्रिप्शन/टैग्स एक्सट्रैक्ट करना चाहते हैं या नए थंबनेल्स सर्च करना चाहते हैं तो एक फ़ास्ट टूल बहुत काम आता है. इस समस्या को ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Thumbnail Downloader PRO</strong> को एक 100% फ़्री, फ़ास्ट और ऑल-इन-वन टूल के रूप में तैयार किया गया है.",
    "आज के YouTube क्रिएटर, ब्लॉगर और डिजिटल मार्केटर के युग में वीडियो का थंबनेल सबसे पहला और सबसे प्रभावशाली दृश्य होता है। यदि आप किसी वीडियो का HD थंबनेल डाउनलोड करना चाहते हैं, उसका शीर्षक, विवरण या टैग निकालना चाहते हैं अथवा नए थंबनेल खोजना चाहते हैं तो यह उपकरण अत्यंत उपयोगी है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>YouTube Thumbnail Downloader PRO</strong> को एक 100% निःशुल्क और त्वरित टूल के रूप में तैयार किया गया है।",
    "For YouTube creators, bloggers, and digital marketers, a video thumbnail drives the first impression and click-through rate. Being able to grab HD thumbnails, extract video metadata, and search thumbnails in one place saves daily effort. To make this seamless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>YouTube Thumbnail Downloader PRO</strong> as a 100% free all-in-one thumbnail and metadata utility.",
    "آج کے یوٹیوب کریئٹرز اور بلاگرز کے دور میں تھمب نیل سب سے پہلا تاثر پیدا کرتا ہے، اور HD تھمب نیل ڈاؤن لوڈ کرنے، تفصیلات نکالنے اور سرچ کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>YouTube Thumbnail Downloader PRO</strong> کو ایک 100% مفت ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. YouTube Thumbnail Downloader PRO क्या है और HD Thumbnail कैसे मिलता है?",
    "1. YouTube Thumbnail Downloader PRO क्या है और HD Thumbnail कैसे मिलता है?",
    "1. What Is YouTube Thumbnail Downloader PRO and How Do You Get HD Thumbnails?",
    "1. YouTube Thumbnail Downloader PRO کیا ہے اور HD Thumbnail کیسے ملتا ہے؟"
  ],
  [
    "YouTube par kisi वीडियो का थंबनेल डायरेक्ट सेव करने का बटन नहीं होता, aur अलग-अलग रेज़ोल्यूशन (Max HD, SD, HQ, MQ) निकालना मैन्युअली मुश्किल होता है. हमारा यह एडवांस्ड <strong>YouTube Thumbnail Downloader PRO</strong> वीडियो URL से तुरंत अवेलेबल थंबनेल क्वालिटीज़ दिखाता है और एक क्लिक में डाउनलोड/ओपन करने की सुविधा देता है. टेक्स्ट शैडोज़ के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "YouTube पर किसी वीडियो का थंबनेल सीधे सहेजने का विकल्प नहीं होता और विभिन्न रिज़ॉल्यूशन (Max HD, SD, HQ, MQ) प्राप्त करना कठिन होता है। हमारा यह उन्नत <strong>YouTube Thumbnail Downloader PRO</strong> वीडियो URL से तुरंत उपलब्ध थंबनेल क्वालिटी दिखाता है और एक क्लिक में डाउनलोड करने की सुविधा देता है। टेक्स्ट शैडो के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "YouTube does not offer a single-click button to save thumbnails across resolutions manually. Our <strong>YouTube Thumbnail Downloader PRO</strong> fetches available qualities from any valid YouTube video URL so you can open or download them effortlessly — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need text shadows.",
    "یوٹیوب پر مختلف کوالٹی میں تھمب نیل حاصل کرنا آسان نہیں ہوتا، جبکہ ہمارا <strong>YouTube Thumbnail Downloader PRO</strong> لنک سے فوری تھمب نیل دکھاتا ہے اور ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی موجود ہے۔"
  ],
  [
    "इस टूल mein aapko तीन टैब्स मिलते हैं: <strong>YT Thumbnail</strong> (HD/SD/HQ/MQ थंबनेल्स के लिए), <strong>YT Extractor</strong> (टाइटल, डिस्क्रिप्शन और टैग्स के लिए) और <strong>Thumb Search</strong> (कीवर्ड या URL से थंबनेल सर्च के लिए).",
    "इस उपकरण में आपको तीन टैब मिलते हैं: <strong>YT Thumbnail</strong> (HD/SD/HQ/MQ थंबनेल के लिए), <strong>YT Extractor</strong> (शीर्षक, विवरण और टैग के लिए) और <strong>Thumb Search</strong> (कीवर्ड या URL से थंबनेल खोज के लिए)।",
    "The workspace includes three tabs: <strong>YT Thumbnail</strong> for Max/SD/HQ/MQ thumbnails, <strong>YT Extractor</strong> for title, description, and tags, and <strong>Thumb Search</strong> for searching by keyword or URL.",
    "اس ٹول میں تین ٹیبز ہیں: <strong>YT Thumbnail</strong>، <strong>YT Extractor</strong> اور <strong>Thumb Search</strong>۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप Paste बटन से URL पेस्ट करें या इनपुट बॉक्स में डाल कर Get Thumbnails दबाएँ — सारी अवेलेबल क्वालिटीज़ तुरंत स्क्रीन पर आ जाती हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप Paste बटन से URL पेस्ट करें या इनपुट बॉक्स में डालकर Get Thumbnails दबाएँ — सभी उपलब्ध क्वालिटी तुरंत स्क्रीन पर आ जाती हैं।",
    "Following workflow 1.1, paste a YouTube URL with the Paste button or type it in and tap Get Thumbnails to view available resolutions right away.",
    "ورک فلو 1.1 کے مطابق Paste بٹن سے لنک پیسٹ کریں یا Get Thumbnails دبا کر دستیاب کوالٹیز دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ पूरा टूल ब्राउज़र में फ़ास्ट रन होता है और आप फ़्री में जितने चाहें उतने थंबनेल्स चेक और सेव कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार संपूर्ण टूल ब्राउज़र में तेज़ी से चलता है और आप निःशुल्क जितने चाहें उतने थंबनेल देख और सहेज सकते हैं।",
    "Following workflow 1.2, everything runs quickly in your browser so you can inspect and download thumbnails for free.",
    "ورک فلو 1.2 کے مطابق پورا ٹول براؤزر میں تیز چلتا ہے اور آپ مفت تھمب نیلز حاصل کر سکتے ہیں۔"
  ],
  [
    "<strong>5 क्विक URL हेल्पर्स:</strong> Clear, Copy, Undo, Redo और Paste बटन एक ही लाइन में दिए गए हैं.",
    "<strong>5 त्वरित URL सहायक:</strong> Clear, Copy, Undo, Redo और Paste बटन एक ही पंक्ति में दिए गए हैं।",
    "<strong>5 Quick URL Helpers:</strong> Clear, Copy, Undo, Redo, and Paste buttons sit neatly in a single row.",
    "<strong>5 فوری URL ہیلپرز:</strong> Clear، Copy، Undo، Redo اور Paste بٹنز ایک ہی لائن میں موجود ہیں۔"
  ],
  [
    "<strong>मल्टीपल रेज़ोल्यूशन्स:</strong> Max Resolution (1280x720), Standard (640x480), HQ (480x360) और MQ (320x180) ऑप्शन्स.",
    "<strong>विविध रिज़ॉल्यूशन:</strong> Max Resolution (1280x720), Standard (640x480), HQ (480x360) और MQ (320x180) विकल्प।",
    "<strong>Multiple Resolutions:</strong> Access Max Resolution (1280x720), Standard (640x480), HQ (480x360), and MQ (320x180) thumbnails.",
    "<strong>مختلف کوالٹیز:</strong> Max Resolution (1280x720)، Standard (640x480)، HQ اور MQ آپشنز۔"
  ],
  [
    "<strong>Extractor और Thumb Search:</strong> एक ही टूल में मेटाडेटा एक्सट्रैक्शन और थंबनेल सर्च की सुविधा.",
    "<strong>Extractor और Thumb Search:</strong> एक ही उपकरण में मेटाडेटा निकालने और थंबनेल खोजने की सुविधा।",
    "<strong>Extractor &amp; Thumb Search:</strong> Metadata extraction and thumbnail search built right alongside the downloader.",
    "<strong>Extractor اور Thumb Search:</strong> ایک ہی ٹول میں تفصیلات نکالنے اور سرچ کرنے کی سہولت۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> वैलिड YouTube वीडियो URL या youtu.be लिंक पेस्ट करके Get Thumbnails दबाएँ.",
    "<strong>जाँच सूची 1.1:</strong> मान्य YouTube वीडियो URL या youtu.be लिंक पेस्ट करके Get Thumbnails दबाएँ।",
    "<strong>Checklist 1.1:</strong> Paste a valid youtube.com or youtu.be URL and tap Get Thumbnails.",
    "<strong>چیک لسٹ 1.1:</strong> درست YouTube لنک پیسٹ کر کے Get Thumbnails دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> अपनी ज़रूरत के मुताबिक़ Max Resolution या दूसरी क्वालिटी का Download बटन दबाएँ.",
    "<strong>जाँच सूची 1.2:</strong> अपनी आवश्यकता के अनुसार Max Resolution या अन्य क्वालिटी का Download बटन दबाएँ।",
    "<strong>Checklist 1.2:</strong> Tap Download on Max Resolution or your preferred quality tier.",
    "<strong>چیک لسٹ 1.2:</strong> اپنی ضرورت کے مطابق Max Resolution یا کسی بھی کوالٹی کا Download بٹن دبائیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> हाई-रेज़ोल्यूशन थंबनेल्स से वीडियो पैकेजिंग और रेफ़रेंस रिसर्च दोनों तेज़ और आसान हो जाते हैं.",
    "<strong>मुख्य लाभ:</strong> उच्च-रिज़ॉल्यूशन थंबनेल से वीडियो पैकेजिंग और संदर्भ शोध दोनों तेज़ और सरल हो जाते हैं।",
    "<strong>Core Advantage:</strong> High-resolution thumbnails make visual reference and packaging review fast and clear.",
    "<strong>بنیادی فائدہ:</strong> HD تھمب نیلز سے ڈیزائن اور ریفرنس کا کام تیز اور آسان ہو جاتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों की आउटलाइन करंट थीम के बॉर्डर कलर से ऑटोमैटिकली मैच होती है. Isi tarah Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Thumbnail History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Thumbnail History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Thumbnail History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Thumbnail History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. YT Extractor aur Thumb Search टैब्स का सही इस्तेमाल",
    "3. YT Extractor और Thumb Search टैब का सही उपयोग",
    "3. Using the YT Extractor and Thumb Search Tabs Effectively",
    "3. YT Extractor اور Thumb Search ٹیبز کا مؤثر استعمال"
  ],
  [
    "<strong>YT Extractor</strong> टैब se aap kisi YouTube वीडियो का टाइटल, डिस्क्रिप्शन और टैग्स निकाल कर कॉपी कर sakte hain. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "<strong>YT Extractor</strong> टैब से आप किसी YouTube वीडियो का शीर्षक, विवरण और टैग निकालकर कॉपी कर सकते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "The <strong>YT Extractor</strong> tab helps fetch video title, description, and tags for quick copying — and when you need unit conversions or word counts, check out <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "<strong>YT Extractor</strong> ٹیب سے ویڈیو کا عنوان، تفصیل اور ٹیگز نکالے جا سکتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "<strong>Thumb Search</strong> टैब mein aap कीवर्ड या वीडियो URL डाल कर थंबनेल्स ढूँढ सकते हैं और क्लिक करके ओपन/डाउनलोड कर सकते hain.",
    "<strong>Thumb Search</strong> टैब में आप कीवर्ड या वीडियो URL डालकर थंबनेल खोज सकते हैं और क्लिक करके खोल या डाउनलोड कर सकते हैं।",
    "In <strong>Thumb Search</strong>, enter a keyword or video URL to browse matching thumbnails and open or download them directly.",
    "<strong>Thumb Search</strong> ٹیب میں کیورڈ یا لنک لکھ کر تھمب نیلز تلاش کیے جا سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ jab aap Extractor mein kisi टैग चिप par क्लिक करते हैं to वह टैग तुरंत कॉपी हो जाता है और Copy All से सारे टैग्स एक साथ कॉपी होते hain.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Extractor में किसी टैग चिप पर क्लिक करते हैं तो वह टैग तुरंत कॉपी हो जाता है और Copy All से सभी टैग एक साथ कॉपी होते हैं।",
    "Following workflow 3.1, tapping any tag chip copies that tag immediately, while Copy All copies the full tag list together.",
    "ورک فلو 3.1 کے مطابق کسی بھی ٹیگ پر کلک کرنے سے وہ کاپی ہوتا ہے اور Copy All سے تمام ٹیگز کاپی ہوتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ jo bhi वीडियो aap एक्सट्रैक्ट या डाउनलोड करते हैं, उसका रिकॉर्ड नीचे हिस्ट्री बॉक्स में सेव हो जाता hai.",
    "कार्यप्रवाह 3.2 के अनुसार जो भी वीडियो आप निकालते या डाउनलोड करते हैं, उसका रिकॉर्ड नीचे इतिहास बॉक्स में सहेजा जाता है।",
    "Following workflow 3.2, processed videos are logged in the history box below for quick access later.",
    "ورک فلو 3.2 کے مطابق استعمال شدہ ویڈیوز کا ریکارڈ نیچے ہسٹری باکس میں محفوظ ہو جاتا ہے۔"
  ],
  [
    "<strong>टाइटल, डिस्क्रिप्शन और टैग्स कॉपी:</strong> हर सेक्शन के साथ अलग कॉपी बटन और क्लिकेबल टैग चिप्स.",
    "<strong>शीर्षक, विवरण और टैग कॉपी:</strong> प्रत्येक अनुभाग के साथ अलग कॉपी बटन और क्लिक करने योग्य टैग चिप।",
    "<strong>Title, Description &amp; Tags Copy:</strong> Dedicated copy buttons for title, description, and all tags plus clickable tag chips.",
    "<strong>عنوان، تفصیل اور ٹیگز کاپی:</strong> ہر حصے کے لیے الگ کاپی بٹن اور کلک کرنے والے ٹیگز۔"
  ],
  [
    "<strong>कीवर्ड और URL सर्च:</strong> Thumb Search टैब से कीवर्ड या लिंक के ज़रिए थंबनेल रिज़ल्ट्स देखें.",
    "<strong>कीवर्ड और URL खोज:</strong> Thumb Search टैब से कीवर्ड या लिंक के माध्यम से थंबनेल परिणाम देखें।",
    "<strong>Keyword &amp; URL Search:</strong> Look up thumbnails by keyword or direct URL inside Thumb Search.",
    "<strong>کیورڈ اور لنک سرچ:</strong> Thumb Search ٹیب سے آسانی سے تھمب نیلز تلاش کریں۔"
  ],
  [
    "<strong>टैब्ड क्लीन वर्कस्पेस:</strong> एक ही बॉक्स में तीनों मोड्स क्लीनली स्विच होते hain.",
    "<strong>टैब्ड स्वच्छ कार्यक्षेत्र:</strong> एक ही बॉक्स में तीनों मोड आसानी से बदलते हैं।",
    "<strong>Tabbed Clean Workspace:</strong> Switch smoothly between all three modes inside one unified card.",
    "<strong>صاف ٹیبڈ لے آؤٹ:</strong> ایک ہی باکس میں تینوں ٹیبز باآسانی تبدیل ہوتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> वीडियो लिंक डाल कर Extract Info दबाएँ और टाइटल/डिस्क्रिप्शन/टैग्स चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> वीडियो लिंक डालकर Extract Info दबाएँ और शीर्षक, विवरण तथा टैग जाँचें।",
    "<strong>Checklist 3.1:</strong> Paste a video link in YT Extractor and tap Extract Info to inspect title, description, and tags.",
    "<strong>چیک لسٹ 3.1:</strong> ویڈیو لنک دے کر Extract Info دبائیں اور تفصیلات چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Thumb Search mein कीवर्ड लिखकर Search दबाएँ और थंबनेल्स डाउनलोड करें.",
    "<strong>जाँच सूची 3.2:</strong> Thumb Search में कीवर्ड लिखकर Search दबाएँ और थंबनेल डाउनलोड करें।",
    "<strong>Checklist 3.2:</strong> Enter a keyword in Thumb Search, tap Search, and open thumbnails to download.",
    "<strong>چیک لسٹ 3.2:</strong> Thumb Search میں کیورڈ لکھ کر Search دبائیں اور تھمب نیلز حاصل کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> मेटाडेटा और थंबनेल रिसर्च के बाद अपने कंटेंट के हिसाब से ओरिजिनल डिज़ाइन बनाएँ.",
    "<strong>सर्वोत्तम अभ्यास:</strong> मेटाडेटा और थंबनेल शोध के बाद अपनी सामग्री के अनुसार मौलिक डिज़ाइन बनाएँ।",
    "<strong>Best Practice:</strong> Use extracted metadata and thumbnails as research inspiration to craft original work.",
    "<strong>بہترین طریقہ:</strong> تحقیق کے بعد اپنے مواد کے مطابق بہترین تھمب نیل تیار کریں۔"
  ],
  [
    "4. Thumbnail History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Thumbnail History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Thumbnail History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Thumbnail History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Thumbnail History</strong> बॉक्स mein aapke saved records (200 latest entries tak) show hote hain. हर कार्ड par <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Thumbnail History</strong> बॉक्स में आपके सहेजे गए रिकॉर्ड (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Thumbnail History</strong> storing up to 200 entries with <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Thumbnail History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Thumbnail History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Thumbnail History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Thumbnail History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Thumbnail History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Thumbnail History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Thumbnail History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Thumbnail History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Thumbnail History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी thumbnail हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण थंबनेल इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important thumbnail history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم تھمب نیل ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apne thumbnails download karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। थंबनेल डाउनलोड करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone YouTube Thumbnail Downloader PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Thumbnail सूट:</strong> YT Thumbnail, YT Extractor, Thumb Search, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Thumbnail सूट:</strong> YT Thumbnail, YT Extractor, Thumb Search, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Thumbnail Suite:</strong> YT Thumbnail, YT Extractor, Thumb Search, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Thumbnail سوٹ:</strong> YT Thumbnail، YT Extractor، Thumb Search، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा thumbnail क्वालिटी aur एक्सट्रैक्टेड डिटेल्स चेक karne ke baad use karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव थंबनेल क्वालिटी और निकाली गई जानकारी जाँचने के बाद उपयोग करें।",
    "<strong>Checklist 6.1:</strong> Always verify thumbnail quality and extracted details before using them.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ تھمب نیل کوالٹی اور تفصیلات چیک کرنے کے بعد استعمال کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी thumbnail हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण थंबनेल इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important thumbnail history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم تھمب نیل ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन aur ओरिजिनल डिज़ाइन्स ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ और मौलिक डिज़ाइन के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always create clean, original work and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور معیاری کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_ytthumb_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_ytthumb_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_ytthumb_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_ytthumb_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Thumbnail History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Thumbnail History!");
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
          a.download = "ytthumb_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_YTThumbnail_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Thumbnail History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_YTThumbnail_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone YouTube Thumbnail Downloader PRO",
          backupType: "Thumbnail History",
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
            alert("Thumbnail History backup successfully imported and restored!");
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


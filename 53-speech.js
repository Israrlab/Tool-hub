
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
  try { idx = parseInt(localStorage.getItem("israr_tts_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tts_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_tts_theme_idx", String(idx)); localStorage.setItem("israr_tts_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_tts_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_tts_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. TEXT TO SPEECH PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initTextToSpeechTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTextToSpeechTool);
    return;
  }

  var out = document.getElementById("output");
  var status = document.getElementById("status");
  var micBtn = document.getElementById("micBtn");
  var playBtn = document.getElementById("btnPlay");
  var audioBtn = document.getElementById("btnAudio");
  var toast = document.getElementById("toast");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var recognition = null;
  var listening = false;
  var isRecognizing = false;
  var finalBuffer = "";
  var undoHistory = [""];
  var histIndex = 0;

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

  function showToast(msg, isError) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.background = isError ? "#ef4444" : "#22c55e";
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 3000);
  }

  function smartAppend(buffer, addition) {
    if (!addition.trim()) return buffer;
    if (!buffer.trim()) return addition.trim();
    var bW = buffer.trim().split(/\s+/);
    var aW = addition.trim().split(/\s+/);
    var overlap = 0;
    for (var i = 1; i <= Math.min(bW.length, aW.length); i++) {
      var bSlice = bW.slice(-i).join(" ");
      var aSlice = aW.slice(0, i).join(" ");
      if (bSlice.toLowerCase() === aSlice.toLowerCase()) overlap = i;
    }
    var newText = aW.slice(overlap).join(" ");
    return buffer.trim() + (newText ? " " + newText : "");
  }

  function saveUndoState() {
    var v = out.value || "";
    if (undoHistory[histIndex] !== v) {
      undoHistory = undoHistory.slice(0, histIndex + 1);
      undoHistory.push(v);
      histIndex = undoHistory.length - 1;
    }
  }

  function undo() {
    if (histIndex > 0) {
      histIndex--;
      out.value = undoHistory[histIndex];
      finalBuffer = out.value;
    }
  }

  function redo() {
    if (histIndex < undoHistory.length - 1) {
      histIndex++;
      out.value = undoHistory[histIndex];
      finalBuffer = out.value;
    }
  }

  function showTempStatus(msg, dur) {
    dur = dur || 1500;
    status.textContent = msg;
    status.dataset.sticky = "true";
    setTimeout(function() {
      delete status.dataset.sticky;
      updateUI();
    }, dur);
  }

  function updateUI() {
    var def = listening ? (isRecognizing ? "Recording… bolte rahiye" : "Listening…") : "Idle – Click Start Mic to speak in Hindi/English";
    if (!status.dataset.sticky) status.textContent = def;
    if (listening) {
      micBtn.innerHTML = '<i class="fas fa-stop-circle"></i> Stop Mic';
      micBtn.classList.add("stop");
    } else {
      micBtn.innerHTML = '<i class="fas fa-microphone-alt"></i> Start Mic';
      micBtn.classList.remove("stop");
    }
  }

  function initRecognition() {
    if (!SR) return null;
    var r = new SR();
    r.continuous = true;
    r.interimResults = true;
    r.lang = "hi-IN";
    r.maxAlternatives = 1;
    r.onstart = function() { isRecognizing = true; updateUI(); };
    r.onend = function() {
      isRecognizing = false;
      if (listening) {
        setTimeout(function() {
          if (listening && !isRecognizing) {
            try { r.start(); } catch (err) {}
          }
        }, 350);
      } else {
        updateUI();
        var txt = out.value.trim();
        if (txt) {
          saveHist(txt);
          showTempStatus("Mic speech auto-saved to history!", 1500);
        }
      }
      updateUI();
    };
    r.onerror = function(ev) {
      if (ev.error === "no-speech" || ev.error === "aborted" || ev.error === "audio-capture") return;
      if (ev.error === "not-allowed") {
        listening = false;
        showTempStatus("Mic permission denied", 2500);
        updateUI();
      }
    };
    r.onresult = function(event) {
      var interim = "";
      var finalTranscript = "";
      for (var i = event.resultIndex; i < event.results.length; i++) {
        var res = event.results[i];
        var text = res[0].transcript;
        if (res.isFinal) { finalTranscript += text + " "; }
        else { interim += text; }
      }
      if (finalTranscript) {
        finalBuffer = smartAppend(finalBuffer, finalTranscript);
        out.value = finalBuffer;
        saveUndoState();
      }
      if (listening) {
        status.textContent = "Recording — " + (interim.trim() || finalTranscript.trim() || "…");
      }
    };
    return r;
  }

  function startRec() {
    if (!SR) {
      alert("SpeechRecognition not supported in this browser. Use Chrome.");
      return;
    }
    listening = true;
    if (!recognition) { recognition = initRecognition(); }
    finalBuffer = out.value;
    if (!isRecognizing) {
      try { recognition.start(); } catch (err) {}
    }
    updateUI();
  }

  function stopRec() {
    listening = false;
    try { if (recognition) recognition.stop(); } catch (e) {}
    isRecognizing = false;
    updateUI();
  }

  var history = [];
  var recoveryTrash = [];
  try {
    var savedHist = localStorage.getItem("israr_tts_history_v2");
    if (savedHist) history = JSON.parse(savedHist);
    var savedTrash = localStorage.getItem("israr_tts_recovery_v2");
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash);
  } catch (e) {
    history = [];
    recoveryTrash = [];
  }

  function saveHist(text) {
    try {
      history = JSON.parse(localStorage.getItem("israr_tts_history_v2") || "[]") || [];
    } catch (e) {}
    if (history.length > 0 && history[0].text === text) return;
    var words = text.split(/\s+/).filter(Boolean).length;
    var chars = text.length;
    var e = { id: Date.now(), text: text, url: "TTS Voice", words: words, chars: chars, timestamp: new Date().toISOString() };
    history.unshift(e);
    if (history.length > 200) history.pop();
    localStorage.setItem("israr_tts_history_v2", JSON.stringify(history));
    renderHist();
  }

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

  function loadHist() {
    try {
      history = JSON.parse(localStorage.getItem("israr_tts_history_v2") || "[]") || [];
      recoveryTrash = JSON.parse(localStorage.getItem("israr_tts_recovery_v2") || "[]") || [];
    } catch (e) {}
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    historyList.innerHTML = "";
    historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch.value || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      updDelAll();
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var snippet = String(item.text || "").substring(0, 80).replace(/\n/g, " ");
      var highlightedText = highlightSearchTerm(snippet, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + '</div>' +
            '<div class="hist-time-line">' + dateStr + ' | Words: ' + item.words + ', Chars: ' + item.chars + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-text-copy>Text Copy</button>' +
          '<button type="button" class="h-btn" data-play><i class="fas fa-play"></i> Play</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        out.value = item.text;
        finalBuffer = item.text;
        saveUndoState();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-text-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        israrCopyText(item.text).then(function(ok) {
          if (ok) {
            btn.textContent = "OK";
            setTimeout(function() { btn.textContent = "Text Copy"; }, 1500);
          }
        });
      });

      var playHistBtn = div.querySelector("[data-play]");
      playHistBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        if (speechSynthesis.speaking) {
          speechSynthesis.cancel();
          playHistBtn.innerHTML = '<i class="fas fa-play"></i> Play';
          return;
        }
        document.querySelectorAll("[data-play]").forEach(function(b) { b.innerHTML = '<i class="fas fa-play"></i> Play'; });
        var utter = new SpeechSynthesisUtterance(item.text);
        utter.lang = "hi-IN";
        utter.onstart = function() { playHistBtn.innerHTML = '<i class="fas fa-pause"></i> Pause'; };
        utter.onend = function() { playHistBtn.innerHTML = '<i class="fas fa-play"></i> Play'; };
        utter.onerror = function() { playHistBtn.innerHTML = '<i class="fas fa-play"></i> Play'; };
        speechSynthesis.speak(utter);
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var shareData = {
          title: "Israr Tool Zone Text to Speech PRO",
          text: item.text,
          url: window.location.href.split("#")[0]
        };
        if (navigator.share) {
          navigator.share(shareData).then(function() {
            showTempStatus("Shared successfully!", 1200);
          }).catch(function() {
            israrCopyText(item.text).then(function() {
              showTempStatus("Text copied! Ab share kar sakte ho", 1800);
            });
          });
        } else {
          israrCopyText(item.text).then(function() {
            showTempStatus("Text copied! Ab WhatsApp/Telegram me paste karke share karo", 2000);
          });
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_tts_recovery_v2", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_tts_history_v2", JSON.stringify(history));
          renderHist();
        }
      });

      historyList.appendChild(div);
    });
    updDelAll();
  }

  historySearch.addEventListener("input", function() { renderHist(); });

  deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Voice & Text History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_tts_recovery_v2", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_tts_history_v2");
        renderHist();
      }
    );
  });

  function updDelAll() {
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }
  loadHist();

  document.getElementById("btnClear").addEventListener("click", function() {
    out.value = "";
    finalBuffer = "";
    saveUndoState();
    showToast("Cleared");
  });
  document.getElementById("btnUndo").addEventListener("click", undo);
  document.getElementById("btnRedo").addEventListener("click", redo);
  document.getElementById("btnCopy").addEventListener("click", function() {
    israrCopyText(out.value || "").then(function(ok) {
      if (ok) {
        showTempStatus("Copied!", 900);
        addUserActivity("Copy Text", out.value.substring(0, 30), "");
      } else {
        showTempStatus("Copy failed");
      }
    });
  });
  document.getElementById("btnPaste").addEventListener("click", function() {
    navigator.clipboard.readText().then(function(txt) {
      out.value = (out.value ? out.value + " " : "") + txt;
      finalBuffer = out.value;
      saveUndoState();
      showTempStatus("Pasted!", 900);
    }).catch(function() {
      showTempStatus("Paste failed");
    });
  });
  micBtn.addEventListener("click", function() {
    if (listening) { stopRec(); } else { startRec(); }
  });

  document.getElementById("btnSave").addEventListener("click", function() {
    var txt = out.value.trim();
    if (txt) {
      saveHist(txt);
      showTempStatus("Saved to history!", 1200);
      addUserActivity("Save TTS Text", txt.substring(0, 30), "");
    } else {
      showToast("Nothing to save", true);
    }
  });

  playBtn.addEventListener("click", function() {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
      return;
    }
    var txt = out.value.trim();
    if (txt) {
      var utter = new SpeechSynthesisUtterance(txt);
      utter.lang = "hi-IN";
      utter.onstart = function() {
        playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        addUserActivity("Play TTS Speech", txt.substring(0, 30), "");
      };
      utter.onend = function() {
        playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
        saveHist(txt);
      };
      utter.onerror = function() {
        playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
        showTempStatus("Could not play");
      };
      speechSynthesis.speak(utter);
    } else {
      showToast("Enter text first", true);
    }
  });

  function downloadMp3FromText(text, onDone) {
    if (!text || !text.trim()) {
      if (onDone) onDone();
      showTempStatus("Pehle kuch text likhein", 1200);
      return;
    }
    if (typeof lamejs === "undefined") {
      if (onDone) onDone();
      showTempStatus("MP3 library not loaded, refresh page", 3000);
      return;
    }
    showTempStatus("Generating MP3...", 30000);
    try {
      var utterance = new SpeechSynthesisUtterance(text.trim());
      utterance.lang = "hi-IN";
      utterance.rate = 1.0;
      var audioContext = new (window.AudioContext || window.webkitAudioContext)();
      var dest = audioContext.createMediaStreamDestination();
      var mediaRecorder = new MediaRecorder(dest.stream, { mimeType: "audio/webm" });
      var audioChunks = [];
      mediaRecorder.ondataavailable = function(ev) { audioChunks.push(ev.data); };
      utterance.onend = async function() {
        mediaRecorder.stop();
        mediaRecorder.onstop = async function() {
          showTempStatus("Encoding to MP3...", 20000);
          try {
            var completeBlob = new Blob(audioChunks, { type: "audio/webm" });
            var buffer = await audioContext.decodeAudioData(await completeBlob.arrayBuffer());
            var pcm = buffer.getChannelData(0);
            var mp3Data = [];
            var mp3encoder = new lamejs.Mp3Encoder(1, buffer.sampleRate, 128);
            var samples = new Int16Array(pcm.length);
            for (var i = 0; i < pcm.length; i++) { samples[i] = pcm[i] * 32767.5; }
            var remaining = samples.length;
            var maxSamples = 1152;
            for (var j = 0; remaining >= maxSamples; j += maxSamples) {
              var mono = samples.subarray(j, j + maxSamples);
              var mp3buf = mp3encoder.encodeBuffer(mono);
              if (mp3buf.length > 0) mp3Data.push(mp3buf);
              remaining -= maxSamples;
            }
            var d = mp3encoder.flush();
            if (d.length > 0) mp3Data.push(d);
            var mp3Blob = new Blob(mp3Data, { type: "audio/mpeg" });
            var url = URL.createObjectURL(mp3Blob);
            var a = document.createElement("a");
            a.style.display = "none";
            a.href = url;
            a.download = "tts_voice_" + Date.now() + ".mp3";
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(url);
            document.body.removeChild(a);
            showTempStatus("MP3 Downloaded!", 2000);
            addUserActivity("Download MP3 Audio", text.substring(0, 30), "");
          } catch (encErr) {
            showTempStatus("MP3 encode error", 3000);
          }
          try { audioContext.close(); } catch (e) {}
          if (onDone) onDone();
        };
      };
      utterance.onerror = function() {
        showTempStatus("Speech error", 2000);
        try { audioContext.close(); } catch (e) {}
        if (onDone) onDone();
      };
      var source = audioContext.createMediaStreamSource(dest.stream);
      source.connect(audioContext.destination);
      speechSynthesis.speak(utterance);
      mediaRecorder.start();
    } catch (err) {
      showTempStatus("MP3 error", 3000);
      if (onDone) onDone();
    }
  }

  audioBtn.addEventListener("click", function() {
    var text = out.value.trim();
    if (!text) { showTempStatus("Pehle kuch text likhein", 1200); return; }
    audioBtn.disabled = true;
    downloadMp3FromText(text, function() {
      audioBtn.disabled = false;
      saveHist(text);
    });
  });

  document.getElementById("btnPDF").addEventListener("click", function() {
    var txt = out.value.trim();
    if (txt) {
      var win = window.open("", "_blank");
      win.document.write('<html><head><meta charset="UTF-8"><title>PDF</title></head><body><pre style="white-space:pre-wrap; font-family:sans-serif;">' + txt.replace(/</g, "&lt;") + "</pre></body></html>");
      win.document.close();
      win.print();
      addUserActivity("Print / PDF TTS", txt.substring(0, 30), "");
    } else {
      showToast("Nothing to print", true);
    }
  });

  document.getElementById("btnHTML").addEventListener("click", function() {
    var txt = out.value.trim();
    if (txt) {
      var blob = new Blob(['<!DOCTYPE html><html lang="hi"><head><meta charset="UTF-8"><title>Text</title></head><body><pre style="white-space:pre-wrap;">' + txt.replace(/</g, "&lt;") + "</pre></body></html>"], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "text.html";
      a.click();
      URL.revokeObjectURL(url);
      showToast("HTML Downloaded");
      addUserActivity("Download HTML Text", txt.substring(0, 30), "");
    } else {
      showToast("Nothing to download", true);
    }
  });

  try {
    var saved = localStorage.getItem("israr_tts_text_v2");
    if (saved) { out.value = saved; finalBuffer = saved; saveUndoState(); }
  } catch (e) {}
  var _lastSave = out.value;
  setInterval(function() {
    try {
      if (out.value !== _lastSave) {
        localStorage.setItem("israr_tts_text_v2", out.value);
        _lastSave = out.value;
      }
    } catch (e) {}
  }, 2000);
  updateUI();
  window.addEventListener("beforeunload", function() { speechSynthesis.cancel(); });
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Text to Speech PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Text to Speech PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Text to Speech PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Text to Speech PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Text to Speech PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल कंटेंट क्रिएशन, YouTube वॉइसओवर, पॉडकास्टिंग, ऑनलाइन टीचिंग और ब्लॉगिंग के दौर में लिखे हुए टेक्स्ट को नेचुरल ह्यूमन वॉइस में सुनना और अपनी आवाज़ को बोलकर बिना कीबोर्ड के फ़ास्ट टेक्स्ट में लिखवाना एक रोज़मर्रा की ज़रूरत बन चुका है. जब आपको किसी वीडियो स्क्रिप्ट का वॉइसओवर टेस्ट करना हो, लंबे आर्टिकल्स बोलकर लिखने हों, या किसी पैराग्राफ़ को MP3 ऑडियो, PDF और HTML फ़ाइल के रूप में एक्सपोर्ट करना हो, तो महँगे स्टूडियो सॉफ़्टवेयर की जगह एक फ़ास्ट ब्राउज़र टूल सबसे बेहतर रहता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Text to Speech PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र वॉइस स्टूडियो के रूप में तैयार किया गया है.",
    "आज के तेज़ डिजिटल सामग्री निर्माण, YouTube वॉइसओवर, पॉडकास्टिंग, ऑनलाइन शिक्षण और ब्लॉगिंग के युग में लिखे हुए टेक्स्ट को प्राकृतिक मानव आवाज़ में सुनना और अपनी आवाज़ को बोलकर बिना कीबोर्ड के तेज़ टेक्स्ट में लिखवाना एक दैनिक आवश्यकता बन चुका है। जब आपको किसी वीडियो स्क्रिप्ट का वॉइसओवर परखना हो, लंबे लेख बोलकर लिखने हों, या किसी अनुच्छेद को MP3 ऑडियो, PDF और HTML फ़ाइल के रूप में निर्यात करना हो, तो महँगे स्टूडियो सॉफ़्टवेयर के स्थान पर एक तेज़ ब्राउज़र टूल सबसे उपयुक्त रहता है। इस समस्या को समाप्त करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Text to Speech PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र वॉइस स्टूडियो के रूप में तैयार किया गया है।",
    "In today's fast-paced digital content creation, YouTube voiceover, podcasting, online teaching, and blogging world, listening to written text in a natural human voice and dictating speech into clean text without a keyboard have become daily essentials. Whether you want to test a video script voiceover, dictate long articles hands-free, or export a paragraph as an MP3 audio track, PDF, or HTML file, a fast browser studio is far more practical than heavy paid software. To solve this effortlessly, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> built <strong>Text to Speech PRO</strong> as a 100% free, ultra-fast, client-side browser voice studio where you can dictate in Hindi and English, play text aloud, and download MP3 audio in one tap.",
    "آج کے تیز رفتار ڈیجیٹل مواد، یوٹیوب وائس اوور، پوڈکاسٹنگ، آن لائن تدریس اور بلاگنگ کے دور میں لکھے ہوئے متن کو قدرتی انسانی آواز میں سننا اور بول کر بغیر کی بورڈ کے تیز ٹیکسٹ لکھوانا روزمرہ کی ضرورت بن چکا ہے۔ جب آپ کو کسی ویڈیو اسکرپٹ کا وائس اوور چیک کرنا ہو، لمبے مضامین بول کر لکھنے ہوں، یا کسی پیراگراف کو MP3 آڈیو، PDF اور HTML فائل میں ایکسپورٹ کرنا ہو، تو مہنگے اسٹوڈیو سافٹ ویئر کے بجائے ایک تیز براؤزر ٹول سب سے بہتر رہتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر <strong>Text to Speech PRO</strong> کو ایک 100% مفت، تیز رفتار اور کلائنٹ سائیڈ براؤزر وائس اسٹوڈیو کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Text to Speech PRO क्या है और ब्राउज़र वॉइस सिंथेसिस कैसे काम करता है?",
    "1. Text to Speech PRO क्या है और ब्राउज़र वॉइस सिंथेसिस कैसे काम करता है?",
    "1. What Is Text to Speech PRO and How Does Browser Voice Synthesis Work?",
    "1. Text to Speech PRO کیا ہے اور براؤزر وائس سنتھیسز کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक ऑडियो रिकॉर्डिंग और वॉइस टाइपिंग प्लेटफ़ॉर्म्स अक्सर हेवी क्लाउड सर्वर्स पर निर्भर करते हैं जहाँ रजिस्ट्रेशन, वर्ड लिमिट्स और प्राइवेसी लीक्स का ख़तरा बना रहता है. लेकिन हमारा यह एडवांस्ड <strong>Text to Speech PRO</strong> सीधा मॉडर्न ब्राउज़र के <strong>Web Speech Synthesis</strong> और <strong>Web Speech Recognition</strong> इंजन्स पर काम करता है. साथ ही इसमें <strong>LameJS</strong> ऑडियो एनकोडर इंटीग्रेट किया गया है जो स्पीच स्ट्रीम को सीधा आपके ब्राउज़र के अंदर MP3 फ़ॉर्मेट में एनकोड कर देता है.",
    "पारंपरिक ऑडियो रिकॉर्डिंग और वॉइस टाइपिंग प्लेटफ़ॉर्म अक्सर भारी क्लाउड सर्वर पर निर्भर करते हैं जहाँ पंजीकरण, शब्द सीमा और गोपनीयता जोखिम बना रहता है। परंतु हमारा यह उन्नत <strong>Text to Speech PRO</strong> सीधे आधुनिक ब्राउज़र के <strong>Web Speech Synthesis</strong> और <strong>Web Speech Recognition</strong> इंजन पर कार्य करता है। साथ ही इसमें <strong>LameJS</strong> ऑडियो एनकोडर जोड़ा गया है जो स्पीच स्ट्रीम को सीधे आपके ब्राउज़र के भीतर MP3 प्रारूप में एनकोड कर देता है।",
    "Traditional audio recording and dictation platforms often depend on heavy cloud servers that introduce sign-up walls, strict character quotas, and privacy exposure. Our advanced <strong>Text to Speech PRO</strong> runs directly on modern browser <strong>Web Speech Synthesis</strong> and <strong>Web Speech Recognition</strong> APIs, paired with a client-side <strong>LameJS</strong> MP3 encoder that converts spoken synthesis into downloadable MP3 audio locally inside your browser.",
    "روایتی آڈیو ریکارڈنگ اور وائس ٹائپنگ پلیٹ فارمز اکثر کلاؤڈ سرورز پر انحصار کرتے ہیں جہاں رجسٹریشن، الفاظ کی حد اور پرائیویسی کا خطرہ رہتا ہے۔ اس کے برعکس ہمارا جدید <strong>Text to Speech PRO</strong> براہِ راست جدید براؤزر کے <strong>Web Speech Synthesis</strong> اور <strong>Web Speech Recognition</strong> انجن پر کام کرتا ہے اور <strong>LameJS</strong> انکوڈر کے ذریعے براؤزر کے اندر ہی MP3 آڈیو تیار کرتا ہے۔"
  ],
  [
    "YouTubers, ब्लॉगर्स, स्टूडेंट्स, टीचर्स और विज़ुअली इम्पेयर्ड रीडर्स सभी के लिए यह एक ऑल-इन-वन वॉइस और डिक्टेशन वर्कस्पेस है. आप 50,000 कैरेक्टर्स तक का लंबा टेक्स्ट एक बार में पेस्ट या डिक्टेट कर सकते हैं और उसका लाइव स्टेटस बार के साथ रियल-टाइम ट्रांसक्रिप्शन देख सकते हैं. अगर आपको और भी फ़्री यूटिलिटीज़ एक्सप्लोर करने हैं, तो आप हमारी ऑफ़िशियल वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर विज़िट कर सकते हैं.",
    "YouTubers, ब्लॉगर्स, छात्रों, शिक्षकों और दृष्टिबाधित पाठकों सभी के लिए यह एक संपूर्ण वॉइस और डिक्टेशन कार्यक्षेत्र है। आप 50,000 अक्षरों तक का लंबा टेक्स्ट एक बार में पेस्ट या डिक्टेट कर सकते हैं और उसका लाइव स्टेटस बार के साथ वास्तविक समय में ट्रांसक्रिप्शन देख सकते हैं। अधिक निःशुल्क टूल्स के लिए आप हमारी आधिकारिक वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर जा सकते हैं.",
    "For YouTubers, bloggers, students, educators, and accessibility readers, this serves as a complete voice and dictation studio. You can paste or dictate up to 50,000 characters at once while monitoring real-time transcription progress in the status bar. To explore more free tools and guides, visit our official website <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.",
    "یوٹیوبرز، بلاگرز، طلبہ، اساتذہ اور قارئین سب کے لیے یہ ایک مکمل وائس اور ڈکٹیشن ورک اسپیس ہے جہاں آپ 50,000 حروف تک کا متن پیسٹ یا بول کر لکھوا سکتے ہیں اور لائیو اسٹیٹس بار میں فوری ٹرانسکرپشن دیکھ سکتے ہیں۔ مزید ٹولز کے لیے ہماری آفیشل ویب سائٹ <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> وزٹ کریں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप Text to Speech PRO के टेक्स्टएरिया में कोई स्टोरी, YouTube स्क्रिप्ट, न्यूज़ आर्टिकल या स्टडी नोट्स लिखते हैं, तो टूल ऑटोमैटिकली हर 2 सेकंड में आपका ड्राफ़्ट ब्राउज़र स्टोरेज में सेफ़ रखता है ताकि ग़लती से पेज रीफ़्रेश होने पर भी आपकी मेहनत ज़ाया न हो.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप Text to Speech PRO के टेक्स्टएरिया में कोई कहानी, YouTube स्क्रिप्ट, समाचार लेख या अध्ययन नोट्स लिखते हैं, तो टूल स्वतः हर 2 सेकंड में आपका ड्राफ़्ट ब्राउज़र स्टोरेज में सुरक्षित रखता है ताकि गलती से पृष्ठ रीफ़्रेश होने पर भी आपकी मेहनत व्यर्थ न जाए।",
    "Following workflow 1.1, whenever you type or dictate a story, YouTube script, news draft, or study notes inside the textarea, the studio automatically saves your draft every 2 seconds in browser storage so accidental refreshes never wipe out your progress.",
    "ورک فلو 1.1 کے مطابق جب آپ ٹیکسٹ ایریا میں کوئی کہانی، یوٹیوب اسکرپٹ، خبر یا اسٹڈی نوٹس لکھتے ہیں تو ٹول خود بخود ہر 2 سیکنڈ بعد آپ کا ڈرافٹ براؤزر اسٹوریج میں محفوظ رکھتا ہے تاکہ غلطی سے پیج ریفریش ہونے پر بھی آپ کی محنت ضائع نہ ہو۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी वॉइस सिंथेसिस और स्पीच रिकग्निशन प्रोसेसिंग आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपकी पर्सनल वॉइस नोट्स और स्क्रिप्ट्स किसी एक्सटर्नल सर्वर पर अपलोड नहीं होतीं. आप बिना लॉगिन और बिना किसी सब्सक्रिप्शन के अनलिमिटेड यूज़ेज का फ़ायदा उठा सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण वॉइस सिंथेसिस और स्पीच रिकग्निशन प्रोसेसिंग आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपके व्यक्तिगत वॉइस नोट्स और स्क्रिप्ट्स किसी बाहरी सर्वर पर अपलोड नहीं होतीं। आप बिना लॉगिन और बिना किसी सदस्यता के असीमित उपयोग का लाभ उठा सकते हैं।",
    "Following workflow 1.2, because all voice synthesis and speech recognition run locally inside your browser, personal scripts and voice drafts are never sent to external servers, allowing unlimited usage with zero sign-up or subscription fees.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام وائس سنتھیسز اور اسپیچ ریکگنیشن آپ کے براؤزر میں ہوتا ہے، اس لیے آپ کے ذاتی وائس نوٹس اور اسکرپٹس کسی بیرونی سرور پر اپ لوڈ نہیں ہوتے اور آپ بغیر لاگ ان یا فیس کے لامحدود فائدہ اٹھا سکتے ہیں۔"
  ],
  [
    "<strong>नेचुरल Text-to-Speech प्लेबैक:</strong> लिखे हुए Hindi या English टेक्स्ट को एक क्लिक में Play और Pause कंट्रोल्स के साथ साफ़ आवाज़ में सुनें.",
    "<strong>प्राकृतिक Text-to-Speech प्लेबैक:</strong> लिखे हुए Hindi या English टेक्स्ट को एक क्लिक में Play और Pause नियंत्रणों के साथ स्पष्ट आवाज़ में सुनें।",
    "<strong>Natural Text-to-Speech Playback:</strong> Listen to written Hindi or English text clearly in one tap with instant Play and Pause controls.",
    "<strong>قدرتی Text-to-Speech پلے بیک:</strong> لکھے ہوئے ہندی یا انگریزی متن کو ایک کلک میں Play اور Pause کنٹرولز کے ساتھ صاف آواز میں سنیں۔"
  ],
  [
    "<strong>बाइलिंगुअल स्मार्ट वॉइस टाइपिंग:</strong> Start Mic दबाकर Hindi और English में लगातार बोलते जाएं और स्मार्ट ओवरलैप डिटेक्शन के साथ क्लीन टेक्स्ट पाएं.",
    "<strong>द्विभाषी स्मार्ट वॉइस टाइपिंग:</strong> Start Mic दबाकर Hindi और English में निरंतर बोलते जाएँ और स्मार्ट ओवरलैप डिटेक्शन के साथ स्वच्छ टेक्स्ट प्राप्त करें।",
    "<strong>Bilingual Smart Voice Typing:</strong> Tap Start Mic to dictate continuously in Hindi and English with smart overlap deduplication producing clean text.",
    "<strong>دو لسانی اسمارٹ وائس ٹائپنگ:</strong> Start Mic دبا کر ہندی اور انگریزی میں مسلسل بولتے جائیں اور اسمارٹ اوور لیپ فلٹر کے ساتھ صاف ٹیکسٹ حاصل کریں۔"
  ],
  [
    "<strong>50,000-कैरेक्टर कैपेसिटी + ऑटो-ड्राफ़्ट सेव:</strong> लंबे स्क्रिप्ट्स लिखने के लिए बड़ा वर्कस्पेस और ऑटोमैटिक ड्राफ़्ट रिकवरी सपोर्ट मिलता है.",
    "<strong>50,000-अक्षर क्षमता + ऑटो-ड्राफ़्ट सेव:</strong> लंबी स्क्रिप्ट्स लिखने के लिए बड़ा कार्यक्षेत्र और स्वचालित ड्राफ़्ट रिकवरी समर्थन मिलता है।",
    "<strong>50,000-Character Capacity + Auto-Draft Save:</strong> Spacious editing area supporting up to 50,000 characters with automatic draft persistence.",
    "<strong>50,000 حروف کی گنجائش اور آٹو ڈرافٹ سیو:</strong> لمبی اسکرپٹس لکھنے کے لیے بڑا ورک اسپیس اور خودکار ڈرافٹ ریکوری سپورٹ دستیاب ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना टेक्स्ट टेक्स्टएरिया में पेस्ट करें या Start Mic दबाकर बोलना शुरू करें और रियल-टाइम टेक्स्ट आउटपुट देखें.",
    "<strong>जाँच सूची 1.1:</strong> अपना टेक्स्ट टेक्स्टएरिया में पेस्ट करें या Start Mic दबाकर बोलना प्रारंभ करें और वास्तविक समय में टेक्स्ट आउटपुट देखें।",
    "<strong>Checklist 1.1:</strong> Paste text into the editor or tap Start Mic to begin speaking and view live transcription output.",
    "<strong>چیک لسٹ 1.1:</strong> اپنا متن ٹیکسٹ ایریا میں پیسٹ کریں یا Start Mic دبا کر بولنا شروع کریں اور فوری تحریر دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> Play बटन पर टैप करके उच्चारण और पेसिंग चेक करें और ज़रूरत पड़ने पर टेक्स्ट एडिट करें.",
    "<strong>जाँच सूची 1.2:</strong> Play बटन पर टैप करके उच्चारण और गति जाँचें और आवश्यकता पड़ने पर टेक्स्ट संपादित करें।",
    "<strong>Checklist 1.2:</strong> Tap Play to verify pronunciation and pacing, editing sentences smoothly whenever adjustments are needed.",
    "<strong>چیک لسٹ 1.2:</strong> Play بٹن پر کلک کر کے تلفظ اور رفتار چیک کریں اور ضرورت کے مطابق متن میں ترمیم کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना किसी पेड API की, बिना रजिस्ट्रेशन और बिना सर्वर अपलोड के Text-to-Speech, Speech-to-Text और MP3 एक्सपोर्ट एक ही जगह मिलना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:</strong> बिना किसी सशुल्क API कुंजी, बिना पंजीकरण और बिना सर्वर अपलोड के Text-to-Speech, Speech-to-Text और MP3 निर्यात एक ही स्थान पर मिलना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Having Text-to-Speech, Speech-to-Text, and local MP3 export in one place with zero API keys, sign-ups, or uploads is this tool's greatest strength.",
    "<strong>بنیادی فائدہ:</strong> بغیر کسی فیس، رجسٹریشن یا سرور اپ لوڈ کے Text-to-Speech، Speech-to-Text اور MP3 ایکسپورٹ ایک ہی جگہ ملنا اس ٹول کی سب سے بڑی طاقت ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Text to Speech PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Text to Speech PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with subtle floating square particles, centering <strong>Israr Tool Zone Text to Speech PRO</strong> above a compact single-line subtitle designed to stay on a single line even on small mobile screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Text to Speech PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सेव रहती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है ताकि आप दिन और रात दोनों वक़्त बिना आँखों पर ज़ोर डाले काम कर सकें.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सहेजी रहती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है ताकि आप दिन और रात दोनों समय सुविधाजनक कार्य कर सकें।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes saved in localStorage, while Dark Mode switches the entire workspace between dark and light modes for comfortable use day and night.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور آپ کی پسند محفوظ رہتی ہے، جبکہ Dark Mode بٹن دن اور رات دونوں وقت آرام سے کام کرنے کے لیے ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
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
    "<strong>30 VIP थीम्स इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 अलग थीम्स एक क्लिक में बदली जा सकती हैं.",
    "<strong>30 VIP थीम इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 विभिन्न थीम्स एक क्लिक में बदली जा सकती हैं।",
    "<strong>30 VIP Themes Engine:</strong> Switch effortlessly across 30 distinct color palettes in a single tap.",
    "<strong>30 VIP تھیمز انجن:</strong> ایک کلک میں 30 مختلف کلر تھیمز تبدیل کی جا سکتی ہیں۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Voice &amp; Text History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Voice &amp; Text History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Voice &amp; Text History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Voice &amp; Text History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में लंबी वॉइस स्क्रिप्ट्स तैयार करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में लंबी वॉइस स्क्रिप्ट्स तैयार करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for late-night script writing and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں اسکرپٹس تیار کرنے کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. 10 एक्शन बटन, कंटीन्यूअस माइक डिक्टेशन और MP3 / PDF / HTML एक्सपोर्ट",
    "3. 10 एक्शन बटन, निरंतर माइक डिक्टेशन और MP3 / PDF / HTML निर्यात",
    "3. 10 Action Buttons, Continuous Mic Dictation, and MP3 / PDF / HTML Export",
    "3. 10 ایکشن بٹنز، مسلسل مائیک ڈکٹیشن اور MP3 / PDF / HTML ایکسپورٹ"
  ],
  [
    "टेक्स्टएरिया के बिल्कुल नीचे दो रोज़ में 10 काम के एक्शन बटन दिए गए हैं. पहली रो में <strong>Clear</strong>, <strong>Undo</strong>, <strong>Redo</strong>, <strong>Copy</strong> और <strong>Paste</strong> मिलते हैं जिससे टेक्स्ट एडिटिंग और मल्टी-स्टेप undo/redo बेहद आसान रहता है. दूसरी रो में <strong>Save</strong>, <strong>Play</strong>, <strong>MP3</strong>, <strong>PDF</strong> और <strong>HTML</strong> बटन दिए गए हैं जिससे आप अपने टेक्स्ट को तुरंत सुन सकते हैं या अलग-अलग फ़ॉर्मैट्स में डाउनलोड कर सकते हैं.",
    "टेक्स्टएरिया के ठीक नीचे दो पंक्तियों में 10 उपयोगी क्रिया बटन दिए गए हैं। पहली पंक्ति में <strong>Clear</strong>, <strong>Undo</strong>, <strong>Redo</strong>, <strong>Copy</strong> और <strong>Paste</strong> मिलते हैं जिससे टेक्स्ट संपादन और undo/redo अत्यंत सरल रहता है। दूसरी पंक्ति में <strong>Save</strong>, <strong>Play</strong>, <strong>MP3</strong>, <strong>PDF</strong> और <strong>HTML</strong> बटन दिए गए हैं जिससे आप अपने टेक्स्ट को तुरंत सुन सकते हैं या विभिन्न प्रारूपों में डाउनलोड कर सकते हैं।",
    "Directly below the textarea sit two rows of five action buttons: <strong>Clear</strong>, <strong>Undo</strong>, <strong>Redo</strong>, <strong>Copy</strong>, and <strong>Paste</strong> on the first row for effortless editing and history steps, followed by <strong>Save</strong>, <strong>Play</strong>, <strong>MP3</strong>, <strong>PDF</strong>, and <strong>HTML</strong> on the second row for playback and exporting.",
    "ٹیکسٹ ایریا کے بالکل نیچے دو قطاروں میں 10 ایکشن بٹنز دیے گئے ہیں: پہلی قطار میں <strong>Clear</strong>، <strong>Undo</strong>، <strong>Redo</strong>، <strong>Copy</strong> اور <strong>Paste</strong> جبکہ دوسری قطار میں <strong>Save</strong>، <strong>Play</strong>، <strong>MP3</strong>، <strong>PDF</strong> اور <strong>HTML</strong> بٹنز موجود ہیں۔"
  ],
  [
    "इन बटनों के बिल्कुल नीचे एक बड़ा <strong>Start Mic</strong> बटन दिया गया है. इस पर टैप करते ही माइक रिकॉर्डिंग मोड एक्टिव हो जाता है, बटन लाल ग्लो के साथ <strong>Stop Mic</strong> बन जाता है, और आप जो भी Hindi या English में बोलते हैं वह स्मार्ट डुप्लिकेट-ओवरलैप फ़िल्टर के साथ टेक्स्टएरिया में लिखता चला जाता है. Stop Mic दबाते ही आपकी बोली हुई स्पीच ऑटोमैटिकली हिस्ट्री में सेव हो जाती है.",
    "इन बटनों के ठीक नीचे एक बड़ा <strong>Start Mic</strong> बटन दिया गया है। इस पर टैप करते ही माइक रिकॉर्डिंग मोड सक्रिय हो जाता है, बटन लाल चमक के साथ <strong>Stop Mic</strong> बन जाता है, और आप जो भी Hindi या English में बोलते हैं वह स्मार्ट ओवरलैप फ़िल्टर के साथ टेक्स्टएरिया में लिखता जाता है। Stop Mic दबाते ही आपकी बोली हुई स्पीच स्वतः इतिहास में सहेजी जाती है।",
    "Below the toolbar sits a full-width <strong>Start Mic</strong> button that glows red as <strong>Stop Mic</strong> while active, transcribing Hindi and English speech into the textarea with smart overlap deduplication and automatically saving completed sessions to history.",
    "ان بٹنز کے نیچے <strong>Start Mic</strong> بٹن دیا گیا ہے جو دبانے پر سرخ روشنی کے ساتھ <strong>Stop Mic</strong> بن جاتا ہے اور آپ جو کچھ ہندی یا انگریزی میں بولتے ہیں اسے اسمارٹ اوور لیپ فلٹر کے ساتھ ٹیکسٹ ایریا میں لکھتا جاتا ہے اور روکنے پر ہسٹری میں محفوظ کر دیتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप <strong>MP3</strong> बटन पर क्लिक करते हैं, तो Web Audio API और LameJS एनकोडर मिलकर आपकी स्पीच को 128kbps MP3 फ़ाइल में कन्वर्ट करते हैं और सीधा डिवाइस पर डाउनलोड कर देते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप <strong>MP3</strong> बटन पर क्लिक करते हैं, तो Web Audio API और LameJS एनकोडर मिलकर आपकी स्पीच को 128kbps MP3 फ़ाइल में परिवर्तित करते हैं और सीधे डिवाइस पर डाउनलोड कर देते हैं।",
    "Following workflow 3.1, clicking <strong>MP3</strong> combines Web Audio API capture and LameJS encoding to convert your spoken synthesis into a 128kbps MP3 file and download it straight to your device.",
    "ورک فلو 3.1 کے مطابق <strong>MP3</strong> بٹن دبانے پر Web Audio API اور LameJS انکوڈر مل کر آپ کی تقریر کو 128kbps MP3 فائل میں تبدیل کر کے براہِ راست ڈاؤن لوڈ کر دیتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आपको अपने डिक्टेटेड नोट्स का प्रिंटेबल डॉक्यूमेंट या वेबपेज बनाना हो तो <strong>PDF</strong> बटन से प्रिंट-रेडी व्यू और <strong>HTML</strong> बटन से क्लीन <code>text.html</code> फ़ाइल तुरंत मिल जाती है.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आपको अपने डिक्टेटेड नोट्स का प्रिंटेबल दस्तावेज़ या वेबपेज बनाना हो तो <strong>PDF</strong> बटन से प्रिंट-रेडी दृश्य और <strong>HTML</strong> बटन से स्वच्छ <code>text.html</code> फ़ाइल तुरंत मिल जाती है।",
    "Following workflow 3.2, when you need a printable document or web page from your notes, <strong>PDF</strong> opens a clean print view while <strong>HTML</strong> exports a formatted <code>text.html</code> file immediately.",
    "ورک فلو 3.2 کے مطابق اگر آپ کو اپنے نوٹس کا پرنٹ ایبل دستاویز یا ویب پیج بنانا ہو تو <strong>PDF</strong> بٹن سے پرنٹ ویو اور <strong>HTML</strong> بٹن سے صاف <code>text.html</code> فائل فوری حاصل ہو جاتی ہے۔"
  ],
  [
    "<strong>स्मार्ट ओवरलैप वॉइस रिकग्निशन:</strong> कंटीन्यूअस स्पीच रिकग्निशन में डुप्लिकेट शब्दों को ऑटोमैटिकली फ़िल्टर करके क्लीन सेंटेंस बनाता है.",
    "<strong>स्मार्ट ओवरलैप वॉइस रिकग्निशन:</strong> निरंतर स्पीच रिकग्निशन में दोहराए गए शब्दों को स्वतः फ़िल्टर करके स्वच्छ वाक्य बनाता है।",
    "<strong>Smart Overlap Voice Recognition:</strong> Automatically deduplicates overlapping phrases during continuous speech recognition for clean sentences.",
    "<strong>اسمارٹ اوور لیپ وائس ریکگنیشن:</strong> مسلسل بولنے کے دوران دہرائے جانے والے الفاظ کو خود بخود صاف کر کے درست جملے بناتا ہے۔"
  ],
  [
    "<strong>वन-क्लिक MP3, PDF और HTML एक्सपोर्ट:</strong> अपने टेक्स्ट को ऑडियो MP3, प्रिंटेबल PDF या स्टैंडअलोन HTML फ़ाइल में तुरंत एक्सपोर्ट करें.",
    "<strong>वन-क्लिक MP3, PDF और HTML निर्यात:</strong> अपने टेक्स्ट को ऑडियो MP3, प्रिंटेबल PDF या स्टैंडअलोन HTML फ़ाइल में तुरंत एक्सपोर्ट करें।",
    "<strong>One-Click MP3, PDF &amp; HTML Export:</strong> Export your text as an MP3 audio track, printable PDF, or standalone HTML file in one tap.",
    "<strong>ون کلک MP3، PDF اور HTML ایکسپورٹ:</strong> اپنے متن کو آڈیو MP3، پرنٹ ایبل PDF یا HTML فائل میں ایک کلک میں ایکسپورٹ کریں۔"
  ],
  [
    "<strong>फ़ुल Undo/Redo और क्लिपबोर्ड सूट:</strong> Clear, Undo, Redo, Copy और Paste बटन से बड़े पैराग्राफ़ एडिट करना बेहद तेज़ हो जाता है.",
    "<strong>पूर्ण Undo/Redo और क्लिपबोर्ड सूट:</strong> Clear, Undo, Redo, Copy और Paste बटनों से बड़े अनुच्छेद संपादित करना अत्यंत तेज़ हो जाता है।",
    "<strong>Full Undo/Redo &amp; Clipboard Suite:</strong> Clear, Undo, Redo, Copy, and Paste buttons make editing long paragraphs fast.",
    "<strong>مکمل Undo/Redo اور کلپ بورڈ سوٹ:</strong> Clear، Undo، Redo، Copy اور Paste بٹنز سے طویل تحریروں کی ایڈیٹنگ نہایت تیز ہو جاتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> माइक यूज़ करने के लिए Chrome ब्राउज़र में माइक्रोफ़ोन परमिशन अलाउ करें और साफ़ आवाज़ में बोलें.",
    "<strong>जाँच सूची 3.1:</strong> माइक उपयोग करने के लिए Chrome ब्राउज़र में माइक्रोफ़ोन अनुमति दें और स्पष्ट आवाज़ में बोलें।",
    "<strong>Checklist 3.1:</strong> Allow microphone permission in Chrome and speak clearly for accurate live transcription.",
    "<strong>چیک لسٹ 3.1:</strong> مائیک استعمال کرنے کے لیے کروم براؤزر میں مائیکروفون کی اجازت دیں اور واضح آواز میں بولیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ऑडियो एक्सपोर्ट के लिए MP3 बटन दबाकर एनकोडिंग कम्प्लीट होने तक स्टेटस बार का इंतज़ार करें.",
    "<strong>जाँच सूची 3.2:</strong> ऑडियो निर्यात के लिए MP3 बटन दबाकर एनकोडिंग पूर्ण होने तक स्टेटस बार की प्रतीक्षा करें।",
    "<strong>Checklist 3.2:</strong> Click MP3 and wait for the status bar to finish encoding before closing or navigating away.",
    "<strong>چیک لسٹ 3.2:</strong> آڈیو ایکسپورٹ کے لیے MP3 بٹن دبا کر انکوڈنگ مکمل ہونے تک اسٹیٹس بار کا انتظار کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> लंबे वॉइसओवर के लिए पैराग्राफ़्स के बीच छोटे पॉज़ दें ताकि स्पीच सिंथेसिस और MP3 एनकोडिंग बिल्कुल नेचुरल सुनाई दे.",
    "<strong>सर्वोत्तम अभ्यास:</strong> लंबे वॉइसओवर के लिए अनुच्छेदों के बीच छोटे विराम दें ताकि स्पीच सिंथेसिस और MP3 एनकोडिंग बिल्कुल स्वाभाविक सुनाई दे।",
    "<strong>Best Practice:</strong> Add punctuation and brief pauses between paragraphs for natural speech synthesis pacing and MP3 audio.",
    "<strong>بہترین طریقہ:</strong> طویل وائس اوور کے لیے پیراگراف کے درمیان مختصر وقفے دیں تاکہ آواز بالکل قدرتی سنائی دے۔"
  ],
  [
    "4. Voice &amp; Text History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Voice &amp; Text History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Voice &amp; Text History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Voice &amp; Text History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "हर बार जब आप टेक्स्ट सेव करते हैं, माइक रिकॉर्डिंग कम्प्लीट करते हैं, या Play/MP3 रन करते हैं, तो वह ऑटोमैटिकली नीचे मौजूद <strong>Voice &amp; Text History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर टेक्स्ट का स्निपेट प्रीव्यू, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन मिलते हैं: <strong>Text Copy</strong>, <strong>Play</strong>, <strong>Share</strong> और <strong>Delete</strong>. किसी भी हिस्ट्री कार्ड के टेक्स्ट पर क्लिक करने से उसका पूरा कंटेंट वापस ऊपर एडिटर में लोड हो जाता है.",
    "प्रत्येक बार जब आप टेक्स्ट सहेजते हैं, माइक रिकॉर्डिंग पूर्ण करते हैं, या Play/MP3 चलाते हैं, तो वह स्वतः नीचे स्थित <strong>Voice &amp; Text History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर टेक्स्ट का पूर्वावलोकन, दिनांक-समय, शब्द/अक्षर गणना और चार उपयोगी बटन मिलते हैं: <strong>Text Copy</strong>, <strong>Play</strong>, <strong>Share</strong> और <strong>Delete</strong>। किसी भी कार्ड पर क्लिक करने से उसका पूरा विवरण पुनः ऊपर एडिटर में लोड हो जाता है।",
    "Every time you save text, finish a mic session, or play/export audio, it is automatically stored in <strong>Voice &amp; Text History</strong> below (up to 200 recent records). Each card displays a text snippet, timestamp, word and character counts, and four buttons: <strong>Text Copy</strong>, <strong>Play</strong>, <strong>Share</strong>, and <strong>Delete</strong>. Tapping any card reloads its full text back into the editor.",
    "ہر بار جب آپ ٹیکسٹ محفوظ کرتے ہیں، مائیک ریکارڈنگ مکمل کرتے ہیں یا Play/MP3 چلاتے ہیں تو وہ خود بخود نیچے موجود <strong>Voice &amp; Text History</strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر کارڈ پر متن کا نمونہ، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار بٹنز ملتے ہیں: <strong>Text Copy</strong>، <strong>Play</strong>، <strong>Share</strong> اور <strong>Delete</strong>۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का <strong>All Delete</strong> बटन दिया गया है. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं. Mark दबाने पर गोल टिक (<code>●</code>) का ऑप्शन आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं। Mark दबाने पर गोल टिक (<code>●</code>) का विकल्प आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete</strong> button. Deleted records move to <strong>Recovery Manager</strong> for <strong>30 days</strong>, featuring four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>. Tapping Mark reveals round dot ticks (<code>●</code>) so you can Confirm Delete or Restore selected items.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete</strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں اور Mark دبانے پر گول ٹک (<code>●</code>) ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves the records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Voice &amp; Text History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Voice &amp; Text History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Voice &amp; Text History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Voice &amp; Text History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> Voice &amp; Text History सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> Voice &amp; Text History खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching Voice &amp; Text History highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> Voice &amp; Text History سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Voice &amp; Text History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Voice &amp; Text History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Voice &amp; Text History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Voice &amp; Text History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी वॉइस स्क्रिप्ट्स और नोट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण वॉइस स्क्रिप्ट्स और नोट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important voice scripts and notes using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم وائس اسکرپٹس اور نوٹس کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए स्क्रिप्ट्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए स्क्रिप्ट्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted scripts individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والی اسکرپٹس کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि Voice &amp; Text History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि Voice &amp; Text History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since Voice &amp; Text History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ Voice &amp; Text History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं. इससे एक ही पेज पर रहकर आप Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, इमेज कम्प्रेसर्स, कैलकुलेटर्स और SEO टूल्स को आसानी से एक्सप्लोर कर सकते हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं। इससे एक ही पृष्ठ पर रहकर आप Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, इमेज कम्प्रेसर, कैलकुलेटर और SEO टूल्स को सरलता से देख सकते हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> displaying interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination so you can browse Smart HTML Viewer PRO, Paste Link PRO, VIP URL Shortener PRO, image compressors, calculators, and SEO tools in one place.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे पैराग्राफ़्स के बावजूद मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे अनुच्छेदों के बावजूद मोबाइल या डेस्कटॉप पर पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom sits a full-width responsive footer with rounded corners, SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>, and policy links, backed by strict CSS overflow containment so the page never drifts to the right.",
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे डिक्टेटेड पैराग्राफ़्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे डिक्टेटेड अनुच्छेदों के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with long dictated paragraphs, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> طویل پیراگراف کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, टेक्स्टएरिया और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, टेक्स्टएरिया और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, textarea, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، ٹیکسٹ ایریا اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड तुरंत उसी भाषा में अपडेट हो जाता है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Text to Speech PRO</strong> हर कंटेंट क्रिएटर, YouTuber, ब्लॉगर, स्टूडेंट और टीचर के लिए एक भरोसेमंद डेली वॉइस स्टूडियो है. अपना टेक्स्ट लिखें या Start Mic से बोलकर डिक्टेट करें, Play और MP3 से ऑडियो पाएं और अपना काम सेव या शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Text to Speech PRO</strong> प्रत्येक सामग्री निर्माता, YouTuber, ब्लॉगर, छात्र और शिक्षक के लिए एक विश्वसनीय दैनिक वॉइस स्टूडियो है। अपना टेक्स्ट लिखें या Start Mic से बोलकर डिक्टेट करें, Play और MP3 से ऑडियो पाएँ और अपना कार्य सहेजें या साझा करें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Text to Speech PRO</strong> is a dependable daily voice studio for content creators, YouTubers, bloggers, students, and teachers. Write or dictate text via Start Mic, generate audio via Play and MP3, and save or share your work.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Text to Speech PRO</strong> ہر مواد ساز، یوٹیوبر، بلاگر، طالب علم اور استاد کے لیے ایک قابلِ اعتماد روزمرہ وائس اسٹوڈیو ہے۔ اپنا متن لکھیں یا Start Mic سے بول کر لکھوائیں، Play اور MP3 سے آڈیو حاصل کریں اور محفوظ یا شیئر کریں۔"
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
    "<strong>ऑल-इन-वन वॉइस प्रोडक्टिविटी सूट:</strong> Text-to-Speech, Speech-to-Text माइक, MP3/PDF/HTML एक्सपोर्ट, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन वॉइस उत्पादकता सूट:</strong> Text-to-Speech, Speech-to-Text माइक, MP3/PDF/HTML निर्यात, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Voice Productivity Suite:</strong> Text-to-Speech, Speech-to-Text mic, MP3/PDF/HTML export, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون وائس پروڈکٹیوٹی سوٹ:</strong> Text-to-Speech، Speech-to-Text مائیک، MP3/PDF/HTML ایکسپورٹ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा ऑडियो डाउनलोड करने से पहले Play बटन पर टैप करके टेक्स्ट उच्चारण वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव ऑडियो डाउनलोड करने से पहले Play बटन पर टैप करके टेक्स्ट उच्चारण सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Always verify pronunciation by tapping Play before exporting audio.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ آڈیو ڈاؤن لوڈ کرنے سے پہلے Play بٹن پر کلک کر کے تلفظ ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी वॉइस स्क्रिप्ट्स और डिक्टेटेड नोट्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण वॉइस स्क्रिप्ट्स और डिक्टेटेड नोट्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups of important voice scripts and dictated notes using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم وائس اسکرپٹس اور نوٹس کا JSON بیک اپ کسٹم فائل نام کے ساتھ ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा टेक्स्ट लिखने या माइक से रिकॉर्ड करने के बाद Play पर टैप करके वॉइस आउटपुट चेक करें और अपने इम्पोर्टेन्ट स्क्रिप्ट्स का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव टेक्स्ट लिखने या माइक से रिकॉर्ड करने के बाद Play पर टैप करके वॉइस आउटपुट जाँचें और अपने महत्वपूर्ण स्क्रिप्ट्स का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify the voice output via Play after writing or recording text, and keep a JSON backup of important scripts.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ متن لکھنے یا مائیک سے ریکارڈ کرنے کے بعد Play پر کلک کر کے آواز چیک کریں اور اپنی اہم اسکرپٹس کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_tts_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_tts_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_tts_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_tts_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Voice & Text History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Voice & Text History!");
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
          a.download = "tts_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_TTS_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Voice & Text History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_TTS_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Text to Speech PRO",
          backupType: "Voice & Text History",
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
            alert("Voice & Text History backup successfully imported and restored!");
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


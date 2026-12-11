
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
  try { idx = parseInt(localStorage.getItem("israr_tc_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tc_darkmode") !== "false"; } catch (e) {}

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_tc_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_tc_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. TERMS & CONDITIONS GENERATOR CORE LOGIC (LINE-BY-LINE CLEAN HTML OUTPUT) */
(function initTermsGeneratorPro() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTermsGeneratorPro);
    return;
  }

  var websiteNameInput = document.getElementById("websiteName");
  var websiteUrlInput = document.getElementById("websiteUrl");
  var contactEmailInput = document.getElementById("contactEmail");
  var businessTypeSelect = document.getElementById("businessType");
  var countrySelect = document.getElementById("countrySelect");
  var generateBtn = document.getElementById("generate-btn");
  var resultContainer = document.getElementById("result-container");
  var emptyState = document.getElementById("empty-state");
  var previewOutput = document.getElementById("tc-preview-output");
  var resultCode = document.getElementById("tc-result-code");
  var copyBtn = document.getElementById("tc-copy-btn");
  var fullPreviewBtn = document.getElementById("fullPreviewBtn");
  var saveHistoryBtn = document.getElementById("saveHistoryBtn");
  var showPreviewBtn = document.getElementById("show-preview-btn");
  var showCodeBtn = document.getElementById("show-code-btn");
  var historyList = document.getElementById("terms-historyList");
  var historyCount = document.getElementById("history-count");
  var historySearchInput = document.getElementById("historySearchInput");
  var historyAllDeleteBtn = document.getElementById("historyAllDeleteBtn");
  var toastEl = document.getElementById("toast");

  var HISTORY_KEY = "israr_tc_history_v2";
  var RECOVERY_KEY = "israr_tc_recovery_v3";
  var currentGeneratedTerms = "";
  var currentPreviewDevice = "mobile";

  var businessTypeLabels = {
    blog: "Blog / Personal Website",
    ecommerce: "E-commerce / Online Store",
    app: "Mobile App",
    service: "Service / Agency Website"
  };

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.bottom = "20px";
    setTimeout(function() { toastEl.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function getHostedPageUrl() {
    try {
      if (window.top && window.top.location && /^https?:\/\//i.test(window.top.location.href)) {
        return window.top.location.href.split("#")[0];
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent.location && /^https?:\/\//i.test(window.parent.location.href)) {
        return window.parent.location.href.split("#")[0];
      }
    } catch (e) {}
    if (document.referrer && /^https?:\/\//i.test(document.referrer)) {
      return document.referrer.split("#")[0];
    }
    if (/^https?:\/\//i.test(window.location.href)) {
      return window.location.href.split("#")[0];
    }
    return "https://isrartoolzone.blogspot.com/";
  }

  function copyTextSafe(text, onSuccess) {
    var val = String(text || "");
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function() {
        if (onSuccess) onSuccess();
      }).catch(function() {
        fallbackCopy(val, onSuccess);
      });
    } else {
      fallbackCopy(val, onSuccess);
    }
  }

  function fallbackCopy(val, onSuccess) {
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, 999999);
      document.execCommand("copy");
      ta.remove();
      if (onSuccess) onSuccess();
    } catch (e) {}
  }

  function triggerNativePageShare() {
    var pageUrl = getHostedPageUrl();
    if (navigator.share) {
      navigator.share({
        title: "Israr Tool Zone Terms & Conditions Generator PRO",
        text: "Israr Tool Zone Terms & Conditions Generator PRO:\n\n" + pageUrl,
        url: pageUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        copyTextSafe(pageUrl, function() { showToast("Page link copied ✓"); });
      });
    } else {
      copyTextSafe(pageUrl, function() { showToast("Page link copied ✓"); });
    }
  }

  function addUserActivity(action, title, url) {
    try {
      var list = JSON.parse(localStorage.getItem("israr_lab_related_activity") || "[]");
      var cleanTitle = String(title || "").trim();
      if (!cleanTitle) return;
      list.unshift({ action: String(action || "Activity"), title: cleanTitle, url: String(url || ""), time: Date.now() });
      if (list.length > 200) list = list.slice(0, 200);
      localStorage.setItem("israr_lab_related_activity", JSON.stringify(list));
    } catch (e) {}
  }

  function readHist() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function writeHist(arr) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }
  function readRec() {
    try { return JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function writeRec(arr) {
    try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }

  if (countrySelect && countrySelect.options.length === 0) {
    var countryList = [
      ["IN", "India"], ["US", "United States"], ["GB", "United Kingdom"], ["CA", "Canada"], ["AU", "Australia"],
      ["PK", "Pakistan"], ["BD", "Bangladesh"], ["AE", "United Arab Emirates"], ["SA", "Saudi Arabia"], ["SG", "Singapore"],
      ["DE", "Germany"], ["FR", "France"], ["ID", "Indonesia"], ["MY", "Malaysia"], ["PH", "Philippines"],
      ["NG", "Nigeria"], ["ZA", "South Africa"], ["BR", "Brazil"], ["MX", "Mexico"], ["JP", "Japan"],
      ["NP", "Nepal"], ["LK", "Sri Lanka"], ["QA", "Qatar"], ["KW", "Kuwait"], ["OM", "Oman"],
      ["BH", "Bahrain"], ["IT", "Italy"], ["ES", "Spain"], ["NL", "Netherlands"], ["SE", "Sweden"],
      ["NO", "Norway"], ["DK", "Denmark"], ["FI", "Finland"], ["CH", "Switzerland"], ["AT", "Austria"],
      ["BE", "Belgium"], ["PL", "Poland"], ["TR", "Turkey"], ["EG", "Egypt"], ["KE", "Kenya"],
      ["GH", "Ghana"], ["TH", "Thailand"], ["VN", "Vietnam"], ["KR", "South Korea"], ["CN", "China"],
      ["RU", "Russia"], ["AR", "Argentina"], ["CL", "Chile"], ["CO", "Colombia"], ["PE", "Peru"],
      ["NZ", "New Zealand"], ["IE", "Ireland"], ["PT", "Portugal"], ["GR", "Greece"], ["RO", "Romania"],
      ["HU", "Hungary"], ["CZ", "Czechia"], ["UA", "Ukraine"], ["IL", "Israel"], ["MA", "Morocco"]
    ];
    countryList.forEach(function(pair) {
      var opt = document.createElement("option");
      opt.value = pair[0];
      opt.textContent = pair[1];
      if (pair[0] === "IN") opt.selected = true;
      countrySelect.appendChild(opt);
    });
    countrySelect.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function generateTermsHTML(name, url, email, bType, country) {
    var effectiveDate = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    var safeName = escapeHtml(name);
    var safeUrl = escapeHtml(url);
    var safeEmail = escapeHtml(email || ("contact@" + String(url).replace(/^https?:\/\//i, "").replace(/\/.*/, "")));
    var safeCountry = escapeHtml(country || "India");

    var typeSpecificClause = "";
    if (bType === "ecommerce") {
      typeSpecificClause =
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Because <strong>' + safeName + '</strong> operates in an e-commerce and online store capacity, product availability, pricing updates, order confirmation, shipping schedules, and return or refund rules apply alongside these Terms.</p>' +
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">We reserve the right to limit order quantities, cancel or adjust orders affected by listing errors or stock changes, and verify payment details where appropriate.</p>';
    } else if (bType === "app") {
      typeSpecificClause =
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Because <strong>' + safeName + '</strong> is associated with a mobile application experience, these Terms also cover app access, feature updates, device permissions, and marketplace policies.</p>' +
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">App performance can depend on operating system versions, device hardware, and network stability beyond <strong>' + safeName + '</strong>.</p>';
    } else if (bType === "service") {
      typeSpecificClause =
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Because <strong>' + safeName + '</strong> provides service or agency information and solutions, project timelines, deliverables, and service scopes depend on agreed terms and availability.</p>' +
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Service descriptions and examples shown on <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> are for general reference and may be updated at any time.</p>';
    } else {
      typeSpecificClause =
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Because <strong>' + safeName + '</strong> publishes blog articles, tutorials, and online utilities, readers and users should review guidance carefully before applying it to live projects.</p>' +
        '  <p style="font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;">Articles, walkthroughs, and web tools on <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> may be revised, expanded, or removed without advance notice.</p>';
    }

    var h1Style = "font-size:16px;font-weight:800;color:#0f172a;margin:0 0 4px 0;padding-bottom:6px;border-bottom:2px solid #2563eb;text-align:center;";
    var metaStyle = "font-size:10.5px;color:#64748b;text-align:center;margin:0 0 12px 0;";
    var h2Style = "font-size:12.5px;font-weight:700;color:#0f172a;margin:14px 0 5px 0;padding-bottom:2px;border-bottom:1px solid #e2e8f0;";
    var pStyle = "font-size:11.5px;line-height:1.55;color:#334155;margin:0 0 7px 0;";
    var ulStyle = "font-size:11.5px;line-height:1.5;color:#334155;margin:4px 0 9px 18px;padding:0;";

    var lines = [
      '<div class="terms-document" style="font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Roboto,Arial,sans-serif;font-size:11.5px;line-height:1.52;color:#334155;background:#ffffff;padding:16px 18px;border-radius:10px;width:100%;max-width:100%;box-sizing:border-box;">',
      '  <h1 style="' + h1Style + '">Terms and Conditions for ' + safeName + '</h1>',
      '  <p style="' + metaStyle + '"><strong>Last Updated:</strong> ' + effectiveDate + ' &middot; <strong>Country:</strong> ' + safeCountry + '</p>',
      '',
      '  <p style="' + pStyle + '">Welcome to <strong>' + safeName + '</strong> (<a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a>).</p>',
      '  <p style="' + pStyle + '">These Terms and Conditions set out the rules, responsibilities, and limitations that apply whenever you visit or use <strong>' + safeName + '</strong>, including its articles, online utilities, features, and services.</p>',
      '  <p style="' + pStyle + '">By accessing, browsing, or using <strong>' + safeName + '</strong>, you confirm that you have read, understood, and agreed to follow these Terms and Conditions alongside applicable laws in <strong>' + safeCountry + '</strong>.</p>',
      '  <p style="' + pStyle + '">If any part of these Terms does not suit you, please stop using <strong>' + safeName + '</strong>.</p>',
      '',
      '  <h2 style="' + h2Style + '">1. Acceptance of Terms</h2>',
      '  <p style="' + pStyle + '">By visiting or using <strong>' + safeName + '</strong>, you agree to abide by these Terms and Conditions in full.</p>',
      '  <p style="' + pStyle + '">These rules cover everyone accessing <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> from a phone, tablet, laptop, desktop computer, or any other connected device.</p>',
      '  <p style="' + pStyle + '">Continuing to use <strong>' + safeName + '</strong> means you accept these Terms as they stand from time to time.</p>',
      '  <p style="' + pStyle + '">We may update or revise these Terms whenever needed to reflect changes in features, operations, or regulations in <strong>' + safeCountry + '</strong>.</p>',
      '',
      '  <h2 style="' + h2Style + '">2. About ' + safeName + '</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> is an online platform offering digital tools, generators, converters, guides, and practical web resources.</p>',
      '  <p style="' + pStyle + '">Our aim is to make everyday digital work simpler and more accessible for visitors using <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a>.</p>',
      typeSpecificClause,
      '  <p style="' + pStyle + '">We may add new tools, improve existing features, adjust layouts, or retire older functionalities whenever appropriate.</p>',
      '',
      '  <h2 style="' + h2Style + '">3. Eligibility and Lawful Use</h2>',
      '  <p style="' + pStyle + '">By using <strong>' + safeName + '</strong>, you confirm that you are legally allowed to access and use our services under the laws of <strong>' + safeCountry + '</strong> and your local jurisdiction.</p>',
      '  <p style="' + pStyle + '">You agree to use <strong>' + safeName + '</strong> strictly for lawful purposes.</p>',
      '  <p style="' + pStyle + '">You must not use <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> in any way that breaks applicable laws or infringes the rights of others.</p>',
      '  <p style="' + pStyle + '">If you act on behalf of another person or organization, you confirm that you have proper authority to bind them to these Terms.</p>',
      '',
      '  <h2 style="' + h2Style + '">4. Permitted Use of ' + safeName + '</h2>',
      '  <p style="' + pStyle + '">Visitors may use the publicly available features of <strong>' + safeName + '</strong> for lawful personal, educational, and legitimate purposes.</p>',
      '  <p style="' + pStyle + '">Subject to these Terms, you may:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Browse pages and read published posts on <strong>' + safeName + '</strong>.</li>',
      '    <li>Use available online tools and generators for their intended purpose.</li>',
      '    <li>Create text, code, or formatted outputs using site utilities.</li>',
      '    <li>View publicly available guides and site resources.</li>',
      '    <li>Share links to public pages on <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a>.</li>',
      '    <li>Follow these Terms whenever interacting with the site.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">All permitted use must respect applicable laws, intellectual property rights, and the rights of other visitors.</p>',
      '',
      '  <h2 style="' + h2Style + '">5. Intellectual Property Rights</h2>',
      '  <p style="' + pStyle + '">Unless noted otherwise, original text, branding, design elements, graphics, code, and materials on <strong>' + safeName + '</strong> are protected by intellectual property laws.</p>',
      '  <p style="' + pStyle + '">Protected materials on <strong>' + safeName + '</strong> include:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Original articles, tutorials, and written guides.</li>',
      '    <li>Site branding, names, and logos.</li>',
      '    <li>Original graphics, icons, and visual assets.</li>',
      '    <li>Custom page layouts and interface styling.</li>',
      '    <li>Original scripts and tool code components.</li>',
      '    <li>Materials created specifically for <strong>' + safeName + '</strong>.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">Do not reproduce, copy, redistribute, alter, republish, or commercially exploit protected materials without prior permission from the rights holder.</p>',
      '  <p style="' + pStyle + '">Third-party trademarks, brand names, and logos mentioned on <strong>' + safeName + '</strong> remain the property of their respective owners.</p>',
      '',
      '  <h2 style="' + h2Style + '">6. Online Tools and Services</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> may provide a variety of browser-based tools and digital utilities.</p>',
      '  <p style="' + pStyle + '">Available utilities on <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> may include:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Text generators and formatting tools.</li>',
      '    <li>Search, keyword, and content helper utilities.</li>',
      '    <li>HTML, CSS, and code helper tools.</li>',
      '    <li>Calculators and unit or date converters.</li>',
      '    <li>Image, media, and visual generators.</li>',
      '    <li>UI component and styling generators.</li>',
      '    <li>Other web utilities and digital features.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">Each tool is offered for its intended function.</p>',
      '  <p style="' + pStyle + '">We may update, restrict, replace, or discontinue any tool or feature without prior notice when necessary.</p>',
      '  <p style="' + pStyle + '">We do not guarantee uninterrupted availability or error-free operation of every tool at all times.</p>',
      '',
      '  <h2 style="' + h2Style + '">7. Accuracy of Tool Results</h2>',
      '  <p style="' + pStyle + '">We make reasonable efforts to keep the utilities on <strong>' + safeName + '</strong> helpful and functional.</p>',
      '  <p style="' + pStyle + '">Even so, generated outputs, calculations, conversions, and formatted text can occasionally contain mistakes, formatting differences, or edge-case inaccuracies.</p>',
      '  <p style="' + pStyle + '">We do not warrant that every output will be completely accurate, reliable, or fit for every purpose.</p>',
      '  <p style="' + pStyle + '">Users should review and verify all generated outputs before relying on them.</p>',
      '  <p style="' + pStyle + '">For important professional, commercial, technical, or financial decisions, verify details independently first.</p>',
      '',
      '  <h2 style="' + h2Style + '">8. Prohibited Activities</h2>',
      '  <p style="' + pStyle + '">To keep <strong>' + safeName + '</strong> safe and reliable for everyone, users must not:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Engage in unlawful, deceptive, or harmful activities through the site.</li>',
      '    <li>Attempt unauthorized access to systems, accounts, or restricted areas.</li>',
      '    <li>Disrupt, slow down, or damage website operation.</li>',
      '    <li>Upload or transmit malware, viruses, or harmful code.</li>',
      '    <li>Try to bypass security controls or access limits.</li>',
      '    <li>Use automated scripts or bots to overload or abuse services.</li>',
      '    <li>Scrape or harvest site data in breach of law or these Terms.</li>',
      '    <li>Copy or republish protected content without authorization.</li>',
      '    <li>Use tools on <strong>' + safeName + '</strong> to generate unlawful or harmful content.</li>',
      '    <li>Attempt to exploit software bugs or technical weaknesses.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">We reserve the right to take reasonable steps against conduct that violates these Terms or applicable law.</p>',
      '',
      '  <h2 style="' + h2Style + '">9. User Responsibility</h2>',
      '  <p style="' + pStyle + '">You are responsible for your own actions and inputs when using <strong>' + safeName + '</strong>.</p>',
      '  <p style="' + pStyle + '">When using <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a>, you agree to:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Enter accurate details whenever information is requested.</li>',
      '    <li>Use tools lawfully and responsibly.</li>',
      '    <li>Check important generated results before using them.</li>',
      '    <li>Respect copyrights, trademarks, and other rights.</li>',
      '    <li>Avoid actions that harm or disrupt the platform.</li>',
      '    <li>Comply with laws in <strong>' + safeCountry + '</strong> and your location.</li>',
      '    <li>Keep your own device and data secure online.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">You remain responsible for deciding whether a tool or output fits your intended use.</p>',
      '',
      '  <h2 style="' + h2Style + '">10. User-Generated Content and Submissions</h2>',
      '  <p style="' + pStyle + '">Some features on <strong>' + safeName + '</strong> may allow comments, messages, feedback, or suggestions.</p>',
      '  <p style="' + pStyle + '">By submitting anything, you confirm you have the right to share it.</p>',
      '  <p style="' + pStyle + '">Submissions must not:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Break applicable laws or regulations.</li>',
      '    <li>Infringe someone else\'s intellectual property.</li>',
      '    <li>Include malicious code or unsafe links.</li>',
      '    <li>Be abusive, threatening, or discriminatory.</li>',
      '    <li>Contain false or misleading claims.</li>',
      '    <li>Invade another person\'s privacy or rights.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">We may review, restrict, or remove inappropriate submissions where permitted by law.</p>',
      '  <p style="' + pStyle + '">Sharing feedback or ideas does not transfer ownership of your underlying original rights to <strong>' + safeName + '</strong>.</p>',
      '',
      '  <h2 style="' + h2Style + '">11. Privacy and Personal Information</h2>',
      '  <p style="' + pStyle + '">We respect visitor privacy across <strong>' + safeName + '</strong>.</p>',
      '  <p style="' + pStyle + '">Technical data such as browser details, device type, or usage metrics may be handled by hosting, analytics, or integrated services where active.</p>',
      '  <p style="' + pStyle + '">Details on personal data handling are covered in our separate Privacy Policy.</p>',
      '  <p style="' + pStyle + '">Please read our Privacy Policy to understand what information may be collected, used, or managed.</p>',
      '',
      '  <h2 style="' + h2Style + '">12. Cookies and Similar Technologies</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> may use cookies, local storage, or similar technologies to support functionality, remember settings, measure traffic, and support ads.</p>',
      '  <p style="' + pStyle + '">Third-party partners, including advertising or analytics providers, may also use cookies under their own policies and consent rules.</p>',
      '  <p style="' + pStyle + '">Please check our Cookies Policy page for more information on cookies and browser controls.</p>',
      '',
      '  <h2 style="' + h2Style + '">13. Advertising and Third-Party Ads</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> may display advertisements through ad networks or promotional partners.</p>',
      '  <p style="' + pStyle + '">Ads may be personalized or non-personalized depending on settings, location, and consent preferences.</p>',
      '  <p style="' + pStyle + '">Advertising partners may use cookies or similar technologies to serve and measure ads.</p>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> does not guarantee the quality, accuracy, or reliability of advertised offerings.</p>',
      '  <p style="' + pStyle + '">An ad appearing on <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> does not automatically mean endorsement by us.</p>',
      '  <p style="' + pStyle + '">Please evaluate any advertised product or service independently before buying or signing up.</p>',
      '',
      '  <h2 style="' + h2Style + '">14. Affiliate Links and Recommendations</h2>',
      '  <p style="' + pStyle + '">Pages on <strong>' + safeName + '</strong> may contain affiliate links or mentions of third-party products and services.</p>',
      '  <p style="' + pStyle + '">Where applicable, <strong>' + safeName + '</strong> may earn a commission if you make a qualifying purchase or action through an affiliate link.</p>',
      '  <p style="' + pStyle + '">Commissions generally do not add extra cost to you unless clearly stated otherwise.</p>',
      '  <p style="' + pStyle + '">We aim to include clear disclosures whenever affiliate links are used.</p>',
      '  <p style="' + pStyle + '">Affiliate links do not guarantee that a third-party product or service will meet every expectation.</p>',
      '',
      '  <h2 style="' + h2Style + '">15. Third-Party Websites and External Links</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> may link to external websites, tools, or online services for reference or convenience.</p>',
      '  <p style="' + pStyle + '">Those external sites operate independently under their own terms and privacy policies.</p>',
      '  <p style="' + pStyle + '">We do not control or guarantee the content, security, or availability of third-party sites.</p>',
      '  <p style="' + pStyle + '">Visiting external links is at your own choice, so review their terms and policies before using them.</p>',
      '',
      '  <h2 style="' + h2Style + '">16. Downloadable Content and Generated Files</h2>',
      '  <p style="' + pStyle + '">Some utilities on <strong>' + safeName + '</strong> may let you generate or save text, code, templates, or files.</p>',
      '  <p style="' + pStyle + '">Please inspect generated or downloaded items before using them in production.</p>',
      '  <p style="' + pStyle + '">We cannot guarantee that every file or snippet will work identically across every browser, OS, or app.</p>',
      '  <p style="' + pStyle + '">Use standard device security precautions when opening or running files from any online source.</p>',
      '',
      '  <h2 style="' + h2Style + '">17. Website Availability and Maintenance</h2>',
      '  <p style="' + pStyle + '">We work to keep <strong>' + safeName + '</strong> accessible and running smoothly, but uninterrupted service cannot be promised.</p>',
      '  <p style="' + pStyle + '">Access to <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> may occasionally be affected by:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Server or hosting disruptions.</li>',
      '    <li>Internet or network routing issues.</li>',
      '    <li>Scheduled or urgent maintenance.</li>',
      '    <li>Browser or software changes.</li>',
      '    <li>Third-party service outages.</li>',
      '    <li>Security safeguards.</li>',
      '    <li>Unexpected technical errors.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">We may pause, limit, or discontinue features or services when needed.</p>',
      '',
      '  <h2 style="' + h2Style + '">18. Limitation of Liability</h2>',
      '  <p style="' + pStyle + '">To the maximum extent allowed by law in <strong>' + safeCountry + '</strong>, <strong>' + safeName + '</strong> and its operator are not liable for losses or damages arising from using or being unable to use the site, tools, or content.</p>',
      '  <p style="' + pStyle + '">Where permitted by law, this includes direct, indirect, incidental, or consequential damages.</p>',
      '  <p style="' + pStyle + '">We do not guarantee that the site, tools, or outputs will always be error-free, continuous, or suitable for every goal.</p>',
      '  <p style="' + pStyle + '">Nothing here limits liability where applicable law prohibits such limitation.</p>',
      '',
      '  <h2 style="' + h2Style + '">19. Disclaimer of Warranties</h2>',
      '  <p style="' + pStyle + '"><strong>' + safeName + '</strong> and its services are provided on an "as is" and "as available" basis as permitted by law.</p>',
      '  <p style="' + pStyle + '">We do not make general warranties that:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>Every feature will run without errors.</li>',
      '    <li>All content will always be current or exact.</li>',
      '    <li>Every tool will match personal expectations.</li>',
      '    <li>Generated outputs will fit every purpose.</li>',
      '    <li>Site access will never be interrupted.</li>',
      '    <li>Third-party services will stay available.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">You use <strong>' + safeName + '</strong> at your own discretion under applicable law.</p>',
      '',
      '  <h2 style="' + h2Style + '">20. Indemnification</h2>',
      '  <p style="' + pStyle + '">Where permitted by law, you agree to be responsible for claims, losses, or costs resulting from your unlawful use of <strong>' + safeName + '</strong>, breach of these Terms, or violation of third-party rights.</p>',
      '  <p style="' + pStyle + '">This clause does not apply where applicable law does not allow imposing such responsibility.</p>',
      '',
      '  <h2 style="' + h2Style + '">21. Suspension and Termination</h2>',
      '  <p style="' + pStyle + '">We may restrict, suspend, or end access to <strong>' + safeName + '</strong> if we reasonably believe these Terms have been breached or harmful or unauthorized activity has occurred.</p>',
      '  <p style="' + pStyle + '">Access may also be limited for maintenance, security, or operational needs.</p>',
      '  <p style="' + pStyle + '">We may take appropriate steps where needed and allowed by law.</p>',
      '',
      '  <h2 style="' + h2Style + '">22. Changes to These Terms</h2>',
      '  <p style="' + pStyle + '">We may update these Terms and Conditions from time to time.</p>',
      '  <p style="' + pStyle + '">Updates may reflect:</p>',
      '  <ul style="' + ulStyle + '">',
      '    <li>New tools or site features.</li>',
      '    <li>Changes in how <strong>' + safeName + '</strong> operates.</li>',
      '    <li>Security or technical improvements.</li>',
      '    <li>Ad or third-party service changes.</li>',
      '    <li>Updates to laws or regulations in <strong>' + safeCountry + '</strong>.</li>',
      '    <li>Other operational needs.</li>',
      '  </ul>',
      '  <p style="' + pStyle + '">Revised Terms will appear on this page with an updated Last Updated date.</p>',
      '  <p style="' + pStyle + '">Please check back periodically to stay informed.</p>',
      '',
      '  <h2 style="' + h2Style + '">23. Governing Law and Jurisdiction</h2>',
      '  <p style="' + pStyle + '">These Terms and Conditions are governed by and construed under the applicable laws of <strong>' + safeCountry + '</strong>.</p>',
      '  <p style="' + pStyle + '">Disputes connected to <strong>' + safeName + '</strong> fall under the competent courts having jurisdiction in <strong>' + safeCountry + '</strong> under applicable law.</p>',
      '  <p style="' + pStyle + '">Nothing here takes away statutory rights you hold under applicable law.</p>',
      '',
      '  <h2 style="' + h2Style + '">24. Severability</h2>',
      '  <p style="' + pStyle + '">If any provision of these Terms is held invalid or unenforceable under applicable law, the remaining provisions continue in full force to the extent permitted.</p>',
      '  <p style="' + pStyle + '">Any invalid or unenforceable part may be read or narrowed as needed to comply with law.</p>',
      '',
      '  <h2 style="' + h2Style + '">25. Contact Information</h2>',
      '  <p style="' + pStyle + '">If you have questions, feedback, or requests about these Terms and Conditions, reach out using the details below:</p>',
      '  <p style="' + pStyle + '"><strong>Website Name:</strong> ' + safeName + '<br>',
      '  <strong>Website URL:</strong> <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a><br>',
      '  <strong>Contact Email:</strong> <a href="mailto:' + safeEmail + '" style="color:#2563eb;text-decoration:underline;">' + safeEmail + '</a><br>',
      '  <strong>Country:</strong> ' + safeCountry + '</p>',
      '  <p style="' + pStyle + '">We will make reasonable efforts to review and reply to relevant messages.</p>',
      '',
      '  <h2 style="' + h2Style + '">26. Acknowledgment and Acceptance</h2>',
      '  <p style="' + pStyle + '">By accessing or using <strong>' + safeName + '</strong>, you confirm that you have had the chance to read these Terms and Conditions.</p>',
      '  <p style="' + pStyle + '">You agree to use <a href="' + safeUrl + '" target="_blank" rel="noopener noreferrer" style="color:#2563eb;text-decoration:underline;">' + safeUrl + '</a> responsibly under these Terms, related policies, and applicable laws.</p>',
      '  <p style="' + pStyle + '">If you do not agree with these Terms, please discontinue using <strong>' + safeName + '</strong>.</p>',
      '',
      '  <p style="' + pStyle + 'margin-top:10px;font-weight:700;color:#0f172a;">Thank You for Visiting ' + safeName + '!</p>',
      '  <p style="' + pStyle + '">We appreciate your trust and support and aim to provide useful tools, helpful resources, and a smooth browsing experience.</p>',
      '</div>'
    ];

    return lines.join("\n");
  }

  function showPreview() {
    if (previewOutput) previewOutput.style.display = "block";
    var cv = document.getElementById("code-view");
    if (cv) cv.style.display = "none";
    if (showPreviewBtn) showPreviewBtn.classList.add("active");
    if (showCodeBtn) showCodeBtn.classList.remove("active");
  }

  function showCode() {
    if (previewOutput) previewOutput.style.display = "none";
    var cv = document.getElementById("code-view");
    if (cv) cv.style.display = "block";
    if (showCodeBtn) showCodeBtn.classList.add("active");
    if (showPreviewBtn) showPreviewBtn.classList.remove("active");
  }

  function saveTermsToHistory(showAlert) {
    if (!resultCode || !resultCode.value) return;
    var typeVal = (businessTypeSelect && businessTypeSelect.value) || "blog";
    var typeName = businessTypeLabels[typeVal] || "Blog / Personal Website";
    var siteName = (websiteNameInput && websiteNameInput.value.trim()) || "Website";
    var item = {
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
      title: siteName + " — " + typeName,
      websiteName: siteName,
      websiteUrl: websiteUrlInput ? websiteUrlInput.value.trim() : "",
      contactEmail: contactEmailInput ? contactEmailInput.value.trim() : "",
      businessType: typeVal,
      country: (countrySelect && countrySelect.options[countrySelect.selectedIndex]) ? countrySelect.options[countrySelect.selectedIndex].textContent : "India",
      code: resultCode.value,
      timestamp: Date.now()
    };

    var hist = readHist();
    hist.unshift(item);
    if (hist.length > 200) hist = hist.slice(0, 200);
    writeHist(hist);
    renderHistory();

    if (showAlert && saveHistoryBtn) {
      var orig = saveHistoryBtn.innerHTML;
      saveHistoryBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
      showToast("Saved to history ✓");
      setTimeout(function() { saveHistoryBtn.innerHTML = orig; }, 1800);
    }
  }

  function handleGenerateClick() {
    var name = websiteNameInput ? websiteNameInput.value.trim() : "";
    var url = websiteUrlInput ? websiteUrlInput.value.trim() : "";
    var email = (contactEmailInput && contactEmailInput.value.trim()) || ("contact@" + url.replace(/^https?:\/\//i, "").replace(/\/.*/, ""));
    var bType = (businessTypeSelect && businessTypeSelect.value) || "blog";
    var country = (countrySelect && countrySelect.options[countrySelect.selectedIndex]) ? countrySelect.options[countrySelect.selectedIndex].textContent : "India";

    if (!name || !url) {
      showToast("Enter Website Name & URL");
      return;
    }

    var btnText = generateBtn ? generateBtn.querySelector(".tc-btn-text") : null;
    var progCircle = generateBtn ? generateBtn.querySelector(".tc-progress-circle") : null;
    var progNum = generateBtn ? generateBtn.querySelector(".tc-progress-number") : null;
    var circle = progCircle ? progCircle.querySelector(".tc-progress-ring__circle") : null;
    var radius = circle ? circle.r.baseVal.value : 10;
    var circumference = 2 * Math.PI * radius;

    if (circle) {
      circle.style.strokeDasharray = circumference + " " + circumference;
      circle.style.strokeDashoffset = String(circumference);
    }
    if (btnText) btnText.style.display = "none";
    if (progCircle) progCircle.style.display = "inline-flex";
    if (generateBtn) generateBtn.disabled = true;

    var step = 0;
    var timer = setInterval(function() {
      step += 10;
      if (progNum) progNum.textContent = String(Math.min(step, 100));
      if (circle) {
        circle.style.strokeDashoffset = String(circumference - (Math.min(step, 100) / 100) * circumference);
      }
      if (step >= 100) {
        clearInterval(timer);
        currentGeneratedTerms = generateTermsHTML(name, url, email, bType, country);
        var fullPreviewDoc =
          '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">' +
          "<title>Terms - " + escapeHtml(name) + "</title></head>" +
          '<body style="margin:0;padding:10px;background:#ffffff;">' + currentGeneratedTerms + "</body></html>";

        if (resultCode) resultCode.value = currentGeneratedTerms.trim();
        if (previewOutput) previewOutput.srcdoc = fullPreviewDoc;
        if (resultContainer) resultContainer.style.display = "flex";
        if (emptyState) emptyState.style.display = "none";
        showPreview();

        if (btnText) btnText.style.display = "inline";
        if (progCircle) progCircle.style.display = "none";
        if (generateBtn) generateBtn.disabled = false;

        saveTermsToHistory(false);
        addUserActivity("Generated Terms & Conditions", name + " (" + (businessTypeLabels[bType] || bType) + ")", url);
        showToast("Terms & Conditions generated ✓");
      }
    }, 60);
  }

  function openFullPreviewModal(item) {
    var subPage = document.getElementById("subPageView");
    var subPageTitle = document.getElementById("subPageTitle");
    var subPageActionButtons = document.getElementById("subPageActionButtons");
    var subPageContentBody = document.getElementById("subPageContentBody");
    var mainApp = document.getElementById("mainAppContainer");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;

    currentPreviewDevice = "mobile";
    subPageTitle.innerHTML = '<i class="fas fa-desktop"></i> Full Screen Terms Preview';
    subPageActionButtons.className = "sec-actions";
    subPageActionButtons.innerHTML = '<button type="button" class="sec-btn danger" id="tcPrevCloseBtn"><i class="fas fa-times"></i> Close</button>';

    var previewDoc =
      '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      "<title>" + escapeHtml(item.title || "Terms and Conditions") + "</title>" +
      "<style>*{box-sizing:border-box}html,body{margin:0;padding:10px;background:#ffffff;font-family:Arial,sans-serif;width:100%!important;overflow-x:hidden!important;overflow-y:auto!important}.terms-document{width:100%!important;max-width:100%!important;margin:0!important;border-radius:0!important;box-sizing:border-box!important}</style>" +
      "</head><body>" + (item.code || "") + "</body></html>";

    subPageContentBody.innerHTML =
      '<div style="width:100%;display:flex;flex-direction:column;gap:10px;">' +
        '<div class="tc-device-bar">' +
          '<button type="button" class="tc-device-btn active" data-device="mobile"><i class="fas fa-mobile-alt"></i> Mobile</button>' +
          '<button type="button" class="tc-device-btn" data-device="tablet"><i class="fas fa-tablet-alt"></i> Tablet</button>' +
          '<button type="button" class="tc-device-btn" data-device="desktop"><i class="fas fa-laptop"></i> Desktop</button>' +
          '<button type="button" class="tc-device-btn" data-device="pc"><i class="fas fa-desktop"></i> PC</button>' +
        "</div>" +
        '<div id="tcPreviewDeviceLabel" style="font-size:11.5px;font-weight:800;text-align:center;color:var(--accent, var(--orange-light));">Device: Mobile (550px Height)</div>' +
        '<div id="tcPreviewOuter" style="width:100%;display:flex;justify-content:center;overflow-x:auto;">' +
          '<div id="modalDeviceFrame" class="tc-frame-box" style="width:100%;height:550px;border-radius:12px;">' +
            '<iframe id="modalPreviewIframe" title="Terms Preview" style="display:block;width:100%;height:100%;border:0;background:#fff;"></iframe>' +
          "</div>" +
        "</div>" +
      "</div>";

    var frame = document.getElementById("modalDeviceFrame");
    var iframe = document.getElementById("modalPreviewIframe");
    var label = document.getElementById("tcPreviewDeviceLabel");
    var outer = document.getElementById("tcPreviewOuter");
    if (iframe) iframe.srcdoc = previewDoc;

    var specs = {
      mobile: { label: "Mobile", w: null, h: 550, r: "12px" },
      tablet: { label: "Tablet", w: 768, h: 920, r: "12px" },
      desktop: { label: "Desktop", w: 1280, h: 760, r: "10px" },
      pc: { label: "PC", w: 1600, h: 900, r: "8px" }
    };

    function applyDevice(dev) {
      currentPreviewDevice = dev;
      var sp = specs[dev] || specs.mobile;
      var availW = Math.max(220, (outer && outer.clientWidth) || subPageContentBody.clientWidth || window.innerWidth);
      var scale = dev === "mobile" ? 1 : (availW / sp.w);
      var vW = dev === "mobile" ? availW : sp.w;
      var boxH = (dev === "mobile") ? 550 : (dev === "tablet" ? 290 : (dev === "desktop" ? 195 : 170));
      var innerVirtualH = 2200;

      if (frame) {
        frame.style.width = availW + "px";
        frame.style.maxWidth = "100%";
        frame.style.height = boxH + "px";
        frame.style.borderRadius = sp.r;
        frame.style.overflowY = "auto";
        frame.style.overflowX = "hidden";
        frame.style.webkitOverflowScrolling = "touch";
        frame.style.background = "#ffffff";
      }
      if (iframe) {
        iframe.style.width = (dev === "mobile") ? "100%" : (vW + "px");
        iframe.style.height = (dev === "mobile") ? "1600px" : (innerVirtualH + "px");
        iframe.style.maxWidth = (dev === "mobile") ? "100%" : "none";
        iframe.style.transformOrigin = "0 0";
        iframe.style.transform = (dev === "mobile") ? "none" : ("scale(" + scale + ")");
        iframe.setAttribute("scrolling", "yes");
      }
      if (label) {
        label.textContent = "Device: " + sp.label + " · " + boxH + "px Height (" + Math.round(scale * 100) + "% scale)";
      }
    }

    subPageContentBody.querySelectorAll(".tc-device-btn").forEach(function(b) {
      b.addEventListener("click", function() {
        subPageContentBody.querySelectorAll(".tc-device-btn").forEach(function(x) { x.classList.remove("active"); });
        b.classList.add("active");
        applyDevice(b.getAttribute("data-device"));
      });
    });

    if (mainApp) mainApp.style.display = "none";
    subPage.style.display = "flex";
    applyDevice("mobile");

    document.getElementById("tcPrevCloseBtn").onclick = function() {
      subPage.style.display = "none";
      if (mainApp) mainApp.style.display = "";
    };
  }
  window.openFullPreviewModal = openFullPreviewModal;

  function loadHistoryToTool(item) {
    if (websiteNameInput) websiteNameInput.value = item.websiteName || "";
    if (websiteUrlInput) websiteUrlInput.value = item.websiteUrl || "";
    if (contactEmailInput) contactEmailInput.value = item.contactEmail || "";
    if (item.businessType && businessTypeSelect) {
      businessTypeSelect.value = item.businessType;
      businessTypeSelect.dispatchEvent(new Event("change", { bubbles: true }));
    }

    currentGeneratedTerms = item.code || generateTermsHTML(item.websiteName, item.websiteUrl, item.contactEmail, item.businessType, item.country || "India");
    var fullPreviewDoc =
      '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">' +
      "<title>Terms</title></head>" +
      '<body style="margin:0;padding:10px;background:#ffffff;">' + currentGeneratedTerms + "</body></html>";

    if (resultCode) resultCode.value = currentGeneratedTerms.trim();
    if (previewOutput) previewOutput.srcdoc = fullPreviewDoc;
    if (resultContainer) resultContainer.style.display = "flex";
    if (emptyState) emptyState.style.display = "none";
    showPreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded Terms ✓");
  }

  function deleteHistoryItemToRecovery(item) {
    if (!confirm('Delete "' + (item.title || item.websiteName) + '"? It will move to Recovery.')) return;
    var rec = readRec();
    rec.unshift({
      id: item.id || String(Date.now() + Math.random()),
      title: item.title,
      text: item.title,
      websiteName: item.websiteName,
      websiteUrl: item.websiteUrl,
      contactEmail: item.contactEmail,
      businessType: item.businessType,
      country: item.country,
      code: item.code,
      timestamp: item.timestamp || Date.now(),
      deletedAt: Date.now()
    });
    if (rec.length > 200) rec = rec.slice(0, 200);
    writeRec(rec);

    var hist = readHist().filter(function(h) { return String(h.id) !== String(item.id); });
    writeHist(hist);
    renderHistory();
    showToast("Moved to Recovery");
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHistory() {
    if (!historyList) return;
    var hist = readHist();
    if (historyCount) historyCount.textContent = "Total: " + hist.length;
    if (historyAllDeleteBtn) historyAllDeleteBtn.disabled = hist.length === 0;

    var q = (historySearchInput && historySearchInput.value ? historySearchInput.value : "").toLowerCase().trim();
    var list = hist.filter(function(item) {
      if (!q) return true;
      var tLabel = businessTypeLabels[item.businessType] || item.businessType || "";
      return String(item.title || "").toLowerCase().includes(q) ||
             String(item.websiteName || "").toLowerCase().includes(q) ||
             String(item.websiteUrl || "").toLowerCase().includes(q) ||
             String(tLabel).toLowerCase().includes(q);
    });

    historyList.innerHTML = "";
    if (!list.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      return;
    }

    list.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dateFormatted = new Date(item.timestamp || Date.now()).toLocaleString("en-US", {
        month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true
      });
      var typeName = businessTypeLabels[item.businessType] || "Blog / Personal Website";

      div.innerHTML =
        '<div class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightHist(item.title || item.websiteName || "Terms", q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dateFormatted) + " · " + highlightHist(typeName, q) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-preview>Preview</button>' +
          '<button type="button" class="h-btn" data-copy>Code Copy</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        loadHistoryToTool(item);
      });
      div.querySelector("[data-preview]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        openFullPreviewModal(item);
      });
      div.querySelector("[data-copy]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        copyTextSafe(item.code, function() { showToast("Code copied ✓"); });
      });
      div.querySelector("[data-share]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        triggerNativePageShare();
      });
      div.querySelector("[data-del]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        deleteHistoryItemToRecovery(item);
      });
      historyList.appendChild(div);
    });
  }
  window.renderHistoryList = renderHistory;

  if (generateBtn) generateBtn.addEventListener("click", handleGenerateClick);
  if (showPreviewBtn) showPreviewBtn.addEventListener("click", showPreview);
  if (showCodeBtn) showCodeBtn.addEventListener("click", showCode);
  if (copyBtn) {
    copyBtn.addEventListener("click", function() {
      if (!resultCode || !resultCode.value) return;
      copyTextSafe(resultCode.value, function() {
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        showToast("Code copied ✓");
        setTimeout(function() { copyBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Code'; }, 2000);
      });
    });
  }
  if (fullPreviewBtn) {
    fullPreviewBtn.addEventListener("click", function() {
      if (!resultCode || !resultCode.value) {
        showToast("Generate Terms first");
        return;
      }
      openFullPreviewModal({
        title: (websiteNameInput ? websiteNameInput.value.trim() : "Terms") + " Terms & Conditions",
        code: resultCode.value
      });
    });
  }
  if (saveHistoryBtn) {
    saveHistoryBtn.addEventListener("click", function() {
      saveTermsToHistory(true);
    });
  }
  if (historySearchInput) {
    historySearchInput.addEventListener("input", renderHistory);
  }
  if (historyAllDeleteBtn) {
    historyAllDeleteBtn.addEventListener("click", function() {
      var hist = readHist();
      if (!hist.length) return;
      if (!confirm("Delete ALL Terms records? They will move to Recovery.")) return;
      var rec = readRec();
      var nowTs = Date.now();
      var moved = hist.map(function(item) {
        return {
          id: item.id || String(Date.now() + Math.random()),
          title: item.title,
          text: item.title,
          websiteName: item.websiteName,
          websiteUrl: item.websiteUrl,
          contactEmail: item.contactEmail,
          businessType: item.businessType,
          country: item.country,
          code: item.code,
          timestamp: item.timestamp || nowTs,
          deletedAt: nowTs
        };
      });
      writeRec(moved.concat(rec).slice(0, 200));
      writeHist([]);
      renderHistory();
      showToast("All moved to Recovery");
    });
  }

  renderHistory();
})();

/* 5. INSTANT 5-LANGUAGE FULL ARTICLE SWITCHER (~2,500 WORDS, ROMAN DEFAULT, ✦ BULLETS ONLY, DISTRIBUTED BACKLINKS) */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Terms & Conditions Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Terms & Conditions Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Terms & Conditions Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Terms & Conditions Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Terms & Conditions Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var SECTIONS = [
    {
      h: "Terms & Conditions Kya Hota Hai Aur Website Ke Liye Kyun Zaruri Hai",
      sub: "Har website, blog, store aur app ke liye clear rules aur legal suraksha ki buniyad.",
      p: [
        "Jab koi user aapki website, blog ya app kholta hai to use yeh saaf pata hona chahiye ki platform kaise kaam karta hai aur kaunse niyam laagu hain. Bahut se naye creators sirf content publish karne par dhyan dete hain aur Terms & Conditions page ko baad ke liye taal dete hain. Asal mein ek accha Terms & Conditions page aapke platform ki maryada, user ki zimmewari aur aapke adhikaron ko saaf-saaf bayaan karta hai.",
        "Agar koi shaks aapki likhi hui post ya tool ka code bina ijazat copy karke kahin aur daal de ya kisi galat tarike se istemal kare, to clear niyam aapka paksh mazboot banate hain. Israr Tool Zone par banaya gaya Terms & Conditions Generator PRO is kaam ko aasan banata hai taaki aap apni site ke mutabiq structured HTML page turant taiyar kar sakein.",
        "Chahe aap naya blog chala rahe hon ya pehle se kaafi traffic aa raha ho, shuruat se hi saaf niyam rakhna bharose ke liye zaroori hota hai. Visitors bhi un sites par zyada bharosa karte hain jahaan rules, contact details aur policy pages aasani se mil jaate hain."
      ],
      b: [
        "<strong>Niyam Aur Bhrose Ki Shuruat:</strong> Ek clear Terms & Conditions page visitors ko batata hai ki site ka sahi istemal kaise karna hai aur kin baaton se bachna hai. Isse galatfehmi kam hoti hai aur aapke platform ka kaam ek vyavasthit tarike se chalta hai.",
        "<strong>Apni Mehnat Ki Hifazat:</strong> Aap din-raat mehnat karke articles, design aur tools banate hain, isliye intellectual property aur sahi istemal ke niyam likhna zaroori hota hai. Isse yeh saaf rehta hai ki bina anumati ke aapka kaam kis tarah istemal nahi kiya ja sakta.",
        "<strong>Aasan Aur Saaf Bhasha:</strong> Mushkil kanooni shabdon ke bajay aam samajh aane wali baatein likhne se aam user bhi rules ko aasani se padh sakta hai. Jab niyam saaf hote hain to support queries aur confusion dono kam hote hain."
      ],
      q: "<strong>Zaroori Baat:</strong> Terms & Conditions page hamesha apni website ya blog ke hisab se banayein aur zaroorat padne par use update karte rahein."
    },
    {
      h: "Terms & Conditions Generator PRO Ke Features Aur Business Types",
      sub: "Country, Business Type, Website Name, URL aur Email se turant structured HTML taiyar karein.",
      p: [
        "Is tool ke form mein aapko Country, Business Type, Website Name, Website URL aur Contact Email bharne ka aasan set milta hai. Upar ek line mein do input/dropdown rakhe gaye hain taaki mobile aur desktop dono par form compact aur neat dikhe.",
        "Business Type mein aapko Blog / Personal Website, E-commerce / Online Store, Mobile App aur Service / Agency Website jaise vikalp milte hain. Har type ke hisab se document mein us kaam se judi khaas line jud jaati hai taaki aapka page adhoora na lage.",
        "Generate dabate hi aapko Live Preview, HTML Code aur Full Preview ke tabs milte hain. Aap code ko aasani se copy karke apne blog ya website ke naye page mein daal sakte hain aur agar extra utilities chahiye to <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> bhi check kar sakte hain."
      ],
      b: [
        "<strong>Do-Do Ke Jode Mein Aasan Form:</strong> Country aur Business Type ek line mein aur Website Name wa Website URL doosri line mein aane se form bharna tezi se hota hai. Neeche Contact Email daalne ke baad ek click mein poora draft ban jaata hai.",
        "<strong>Live Preview Aur HTML Code:</strong> Pehle aap Live Preview mein dekh sakte hain ki page kaisa dikhega aur uske baad HTML Code tab se saaf line-by-line code le sakte hain. Isse edit karne aur paste karne mein koi dikkat nahi aati.",
        "<strong>4-Device Full Preview:</strong> Full Preview kholkar aap Mobile, Tablet, Desktop aur PC ke hisab se layout dekh sakte hain. Har device mein scroll aur width ka khayal rakha gaya hai taaki dekhne mein koi uljhan na ho."
      ],
      q: "<strong>Pro Tip:</strong> Generate karne se pehle apna Website Name, URL aur Contact Email ek baar zaroor check kar lein taaki har section mein sahi jaankari aaye."
    },
    {
      h: "Header Bar, Animated Squares, Drawer Menu Aur Char VIP Buttons",
      sub: "Ek nazar mein poore tool ka control bar, theme badalne ke vikalp aur drawer menu.",
      p: [
        "Tool ke sabse oopar ek animated header bar diya gaya hai jisme halki square animation chalti rehti hai. Beech mein main heading aur uske neeche ek chhote font ki single-line line rakhi gayi hai jo chhoti screen par bhi doosri line mein toot kar neeche nahi jaati.",
        "Left side ke three-line button par click karte hi drawer menu khulta hai jisme Home, Generated History Vault, Recovery Trash Bin, Backup & Restore ke saath zaroori policy pages aur social links diye gaye hain. Isse kisi bhi section par jaana aasaan ho jaata hai.",
        "Header ke neeche char VIP buttons — Theme, Dark Mode, Recovery aur Backup — rakhe gaye hain. Inki outline current theme ke rang ke saath match hoti hai aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aapko aise hi aur bhi tools aur updates milte rehte hain."
      ],
      b: [
        "<strong>30 VIP Themes Aur Dark/Light Mode:</strong> Theme button se aap 30 alag-alag rangon ki theme badal sakte hain aur Dark Mode button se din ya raat ke hisab se mode switch kar sakte hain. Har badlav turant poore page par dikhta hai.",
        "<strong>Three-Line Drawer Menu:</strong> Left menu button dabane par zaroori links aur tool sections ek jagah mil jaate hain. Bahar click karne ya Escape dabane par drawer aaram se band ho jaata hai.",
        "<strong>Zero Right-Side Shift:</strong> Poore layout mein width aur overflow ko is tarah sambhala gaya hai ki mobile ya desktop par page right side ki taraf na bhage. Har box apni jagah seedha aur balanced rehta hai."
      ],
      q: "<strong>Design Note:</strong> Apni pasand ke hisab se Theme aur Dark Mode chun kar aap poore tool ko apni aankhon ke liye aaramdaak bana sakte hain."
    },
    {
      h: "History Box, Native Share, 30-Day Recovery Aur Backup Kaise Kaam Karte Hain",
      sub: "Purane records sambhalna, website page link share karna aur galti se delete hua data wapas laana.",
      p: [
        "Jab bhi aap Terms & Conditions generate ya save karte hain, woh Saved Terms & Conditions History box mein darj ho jaata hai. Yahaan search box se aap purane records jaldi khoj sakte hain aur kisi bhi card par click karke uski details form mein wapas laa sakte hain.",
        "Har history card mein Preview, Code Copy, Share aur Delete ke button milte hain. Jab aap Share button dabate hain to mobile ka apna share menu khulta hai aur paste karne par is website page ka link share hota hai.",
        "Agar kisi record ko Delete kiya jaaye to woh 30 din tak Recovery mein rehta hai jahaan se aap use wapas laa sakte hain, aur Backup se JSON file save ya import kar sakte hain. Saath hi aap <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> bhi use kar sakte hain."
      ],
      b: [
        "<strong>Mobile Native Share Sheet:</strong> Share button dabane par alag se koi popup khulne ke bajay mobile ka native share function khulta hai. Isse aap WhatsApp, Telegram ya kisi bhi jagah aasani se website ka page link share kar sakte hain.",
        "<strong>30-Din Ki Recovery Suvidha:</strong> Galti se delete hua koi record turant khatam nahi hota balki Recovery mein 30 din tak surakshit rehta hai. Wahaan se aap use single ya sabhi ke saath wapas history mein laa sakte hain.",
        "<strong>JSON Backup Aur Restore:</strong> Backup section se aap apne saved records ki JSON file download kar sakte hain aur naye device ya browser mein import karke wapas laa sakte hain. Isse aapka kaam kabhi zaya nahi hota."
      ],
      q: "<strong>Suraksha Salah:</strong> Browser ka cache ya data clear karne se pehle Backup button se apni JSON file zaroor save kar lein."
    },
    {
      h: "Related Tools Cards, Footer Aur 5-Language Guide Ka Sahi Istemal",
      sub: "Doosre kaam ke tools, social links, footer aur 5 bhashaon mein poora article.",
      p: [
        "History ke neeche Explore More Free Tools section mein Israr Tool Zone ke doosre kaam ke web tools ke cards milte hain. Yahaan search karke ya Recent, Top, Ranking aur Activity tabs badal kar aap alag-alag tools khol sakte hain.",
        "Sabse neeche rounded corners wala footer diya gaya hai jisme social media icons, policy links aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> ki jaankari milti hai. Agar aapko contact page banana ho to <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> bhi kaam aata hai.",
        "Is guide ke oopar bhasha badalne ka dropdown diya gaya hai jisme Roman, Roman Hindi, Only Hindi, Urdu aur English ka option hai. Jaise hi aap koi bhasha chunte hain, poora article bina page reload kiye usi bhasha mein badal jaata hai."
      ],
      b: [
        "<strong>5 Bhashaon Mein Turant Badlav:</strong> Dropdown se Roman, Roman Hindi, Only Hindi, Urdu ya English chunte hi poore article ki bhasha ek saath badal jaati hai. Urdu chunte hi likhai ki disha bhi right-to-left ke hisab se set ho jaati hai.",
        "<strong>SIRF ✦ Bullet Style:</strong> Article ke har bullet point mein sirf ✦ ka nishan rakha gaya hai aur purane grey bullet markers hata diye gaye hain. Isse list saaf aur ek jaisi dikhti hai.",
        "<strong>Aasan Editing Ke Liye Line-By-Line Code:</strong> Jab aap HTML Code copy karte hain to code chipak kar ek line mein nahi aata balki line ke hisab se alag-alag rehta hai. Isse zaroorat padne par kisi bhi line ko aasani se badla ja sakta hai."
      ],
      q: "<strong>Aakhiri Baat:</strong> Apni zaroorat ke mutabiq Terms & Conditions banayein, code copy karke apni site par lagayein aur <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a> jaise tools se apni site ko aur behtar banayein."
    }
  ];

  // Build rich ~2,500-word Roman base first, then translate cleanly across Roman Hindi, Only Hindi, Urdu, and English
  function buildSectionHtml(sec, isRomanDefault, secIndex) {
    var out = [];
    out.push("<h3>" + sec.h + "</h3>");
    out.push("<hr />");
    out.push("<p><strong>" + sec.sub + "</strong></p>");
    if (secIndex === 0) {
      out.push('<img alt="Israr Tool Zone Terms &amp; Conditions Generator PRO" title="Israr Tool Zone Terms &amp; Conditions Generator PRO" src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxBwcYjHFcx47oYpzc7cWm3EUBhLqvlwv_Ramq7UXzEP5Z-TAp8WNE3NphQoNRA-a0hRWPe9HGcgLjYaSwHOxjBF4eljpHAyItZHUw5pHz1SWw2Rzr37YZLoyIFdb4HRST_cuWeNgvgsPh6wCUmiUF3MrcK8DDL8JWFFOAxqpnlWfpridxOErExLvZPsU/s1672/110623.png" style="width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;" />');
    }
    sec.p.forEach(function(para) {
      out.push("<p>" + para + "</p>");
    });
    out.push("<ul>");
    sec.b.forEach(function(bul) {
      out.push("<li>" + bul + "</li>");
    });
    out.push("</ul>");
    out.push("<blockquote>" + sec.q + "</blockquote>");
    return out.join("\n");
  }

  // Expand each of the 5 sections with additional practical detail so the complete guide reaches ~2,500 words in every language
  var EXPANDED_SECTIONS = [
    {
      h: "1. Terms & Conditions Kya Hota Hai Aur Website Ke Liye Kyun Zaruri Hai",
      sub: "Har website, blog, store aur app ke liye clear rules aur legal suraksha ki buniyad.",
      p: [
        "Jab koi user aapki website, blog ya app kholta hai to use yeh saaf pata hona chahiye ki platform kaise kaam karta hai aur kaunse niyam laagu hain. Bahut se naye creators sirf content publish karne par dhyan dete hain aur Terms & Conditions page ko baad ke liye taal dete hain. Asal mein ek accha Terms & Conditions page aapke platform ki maryada, user ki zimmewari aur aapke adhikaron ko saaf-saaf bayaan karta hai.",
        "Agar koi shaks aapki likhi hui post ya tool ka code bina ijazat copy karke kahin aur daal de ya kisi galat tarike se istemal kare, to clear niyam aapka paksh mazboot banate hain. Israr Tool Zone par banaya gaya Terms & Conditions Generator PRO is kaam ko aasan banata hai taaki aap apni site ke mutabiq structured HTML page turant taiyar kar sakein.",
        "Chahe aap naya blog chala rahe hon ya pehle se kaafi traffic aa raha ho, shuruat se hi saaf niyam rakhna bharose ke liye zaroori hota hai. Visitors bhi un sites par zyada bharosa karte hain jahaan rules, contact details aur policy pages aasani se mil jaate hain.",
        "Ek vyavasthit Terms & Conditions page aapke platform ko ek bharosemand digital property ki pehchan deta hai. Jab visitors dekhte hain ki site par rules, ownership aur contact ki jaankari saaf likhi hai, to unka vishwas aur gehra hota hai."
      ],
      b: [
        "<strong>Niyam Aur Bhrose Ki Shuruat:</strong> Ek clear Terms & Conditions page visitors ko batata hai ki site ka sahi istemal kaise karna hai aur kin baaton se bachna hai. Isse galatfehmi kam hoti hai aur aapke platform ka kaam ek vyavasthit tarike se chalta hai.",
        "<strong>Apni Mehnat Ki Hifazat:</strong> Aap din-raat mehnat karke articles, design aur tools banate hain, isliye intellectual property aur sahi istemal ke niyam likhna zaroori hota hai. Isse yeh saaf rehta hai ki bina anumati ke aapka kaam kis tarah istemal nahi kiya ja sakta.",
        "<strong>Aasan Aur Saaf Bhasha:</strong> Mushkil kanooni shabdon ke bajay aam samajh aane wali baatein likhne se aam user bhi rules ko aasani se padh sakta hai. Jab niyam saaf hote hain to support queries aur confusion dono kam hote hain.",
        "<strong>Har Stage Par Kaam Aane Wala Page:</strong> Chaahe aap aaj shuruat kar rahe hon ya aage chal kar store ya app jodein, ek accha base document aapke kaam ko aage badhane mein hamesha madad karta hai."
      ],
      q: "<strong>Zaroori Baat:</strong> Terms & Conditions page hamesha apni website ya blog ke hisab se banayein aur zaroorat padne par use update karte rahein."
    },
    {
      h: "2. Terms & Conditions Generator PRO Ke Features Aur Business Types",
      sub: "Country, Business Type, Website Name, URL aur Email se turant structured HTML taiyar karein.",
      p: [
        "Is tool ke form mein aapko Country, Business Type, Website Name, Website URL aur Contact Email bharne ka aasan set milta hai. Upar ek line mein do input/dropdown rakhe gaye hain taaki mobile aur desktop dono par form compact aur neat dikhe.",
        "Business Type mein aapko Blog / Personal Website, E-commerce / Online Store, Mobile App aur Service / Agency Website jaise vikalp milte hain. Har type ke hisab se document mein us kaam se judi khaas line jud jaati hai taaki aapka page adhoora na lage.",
        "Generate dabate hi aapko Live Preview, HTML Code aur Full Preview ke tabs milte hain. Aap code ko aasani se copy karke apne blog ya website ke naye page mein daal sakte hain aur agar extra policy chahiye to <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> bhi check kar sakte hain.",
        "Hamara maqsad yeh hai ki bina kisi uljhan ke aapko ek saaf aur padhne layak structure mile jise aap apne page par lagane se pehle aasani se review aur edit kar sakein."
      ],
      b: [
        "<strong>Do-Do Ke Jode Mein Aasan Form:</strong> Country aur Business Type ek line mein aur Website Name wa Website URL doosri line mein aane se form bharna tezi se hota hai. Neeche Contact Email daalne ke baad ek click mein poora draft ban jaata hai.",
        "<strong>Live Preview Aur HTML Code:</strong> Pehle aap Live Preview mein dekh sakte hain ki page kaisa dikhega aur uske baad HTML Code tab se saaf line-by-line code le sakte hain. Isse edit karne aur paste karne mein koi dikkat nahi aati.",
        "<strong>4-Device Full Preview:</strong> Full Preview kholkar aap Mobile, Tablet, Desktop aur PC ke hisab se layout dekh sakte hain. Har device mein scroll aur width ka khayal rakha gaya hai taaki dekhne mein koi uljhan na ho.",
        "<strong>Har Business Type Ke Mutabiq Draft:</strong> Blog, E-commerce, App ya Service chunne par document ka sandarbh uske mutabiq set ho jaata hai taaki aapka page zyada prabhavi dikhe."
      ],
      q: "<strong>Pro Tip:</strong> Generate karne se pehle apna Website Name, URL aur Contact Email ek baar zaroor check kar lein taaki har section mein sahi jaankari aaye."
    },
    {
      h: "3. Header Bar, Animated Squares, Drawer Menu Aur Char VIP Buttons",
      sub: "Ek nazar mein poore tool ka control bar, theme badalne ke vikalp aur drawer menu.",
      p: [
        "Tool ke sabse oopar ek animated header bar diya gaya hai jisme halki square animation chalti rehti hai. Beech mein main heading aur uske neeche ek chhote font ki single-line line rakhi gayi hai jo chhoti screen par bhi doosri line mein toot kar neeche nahi jaati.",
        "Left side ke three-line button par click karte hi drawer menu khulta hai jisme Home, Generated History Vault, Recovery Trash Bin, Backup & Restore ke saath zaroori policy pages aur social links diye gaye hain. Isse kisi bhi section par jaana aasaan ho jaata hai.",
        "Header ke neeche char VIP buttons — Theme, Dark Mode, Recovery aur Backup — rakhe gaye hain. Inki outline current theme ke rang ke saath match hoti hai aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aapko aise hi aur bhi tools aur updates milte rehte hain.",
        "Jab aap Theme ya Dark Mode badalte hain to poore page ke panels, cards aur buttons ka rang ek saath naye style ke mutabiq dhal jaata hai, jisse kaam karte waqt nazar kisi bhatakte hue rang par nahi atakhti."
      ],
      b: [
        "<strong>30 VIP Themes Aur Dark/Light Mode:</strong> Theme button se aap 30 alag-alag rangon ki theme badal sakte hain aur Dark Mode button se din ya raat ke hisab se mode switch kar sakte hain. Har badlav turant poore page par dikhta hai.",
        "<strong>Three-Line Drawer Menu:</strong> Left menu button dabane par zaroori links aur tool sections ek jagah mil jaate hain. Bahar click karne ya Escape dabane par drawer aaram se band ho jaata hai.",
        "<strong>Zero Right-Side Shift:</strong> Poore layout mein width aur overflow ko is tarah sambhala gaya hai ki mobile ya desktop par page right side ki taraf na bhage. Har box apni jagah seedha aur balanced rehta hai.",
        "<strong>Theme-Matched Outlines:</strong> Buttons aur cards ki outline current theme ke hisab se aati hai taaki poora design ek jaisa aur saaf lage."
      ],
      q: "<strong>Design Note:</strong> Apni pasand ke hisab se Theme aur Dark Mode chun kar aap poore tool ko apni aankhon ke liye aaramdaak bana sakte hain."
    },
    {
      h: "4. History Box, Native Share, 30-Day Recovery Aur Backup Kaise Kaam Karte Hain",
      sub: "Purane records sambhalna, website page link share karna aur galti se delete hua data wapas laana.",
      p: [
        "Jab bhi aap Terms & Conditions generate ya save karte hain, woh Saved Terms & Conditions History box mein darj ho jaata hai. Yahaan search box se aap purane records jaldi khoj sakte hain aur kisi bhi card par click karke uski details form mein wapas laa sakte hain.",
        "Har history card mein Preview, Code Copy, Share aur Delete ke button milte hain. Jab aap Share button dabate hain to mobile ka apna share menu khulta hai aur paste karne par is website page ka link share hota hai.",
        "Agar kisi record ko Delete kiya jaaye to woh 30 din tak Recovery mein rehta hai jahaan se aap use wapas laa sakte hain, aur Backup se JSON file save ya import kar sakte hain. Saath hi aap <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> bhi use kar sakte hain.",
        "Is poori vyavastha ka fayda yeh hai ki aapke purane drafts aasani se mil jaate hain aur naye badlav karte waqt aapko shuru se sab kuch dobara type nahi karna padta."
      ],
      b: [
        "<strong>Mobile Native Share Sheet:</strong> Share button dabane par alag se koi popup khulne ke bajay mobile ka native share function khulta hai. Isse aap WhatsApp, Telegram ya kisi bhi jagah aasani se website ka page link share kar sakte hain.",
        "<strong>30-Din Ki Recovery Suvidha:</strong> Galti se delete hua koi record turant khatam nahi hota balki Recovery mein 30 din tak surakshit rehta hai. Wahaan se aap use single ya sabhi ke saath wapas history mein laa sakte hain.",
        "<strong>JSON Backup Aur Restore:</strong> Backup section se aap apne saved records ki JSON file download kar sakte hain aur naye device ya browser mein import karke wapas laa sakte hain. Isse aapka kaam kabhi zaya nahi hota.",
        "<strong>Tez Search Aur Reload:</strong> History search box mein likhte hi milte-julte records saamne aate hain aur click karte hi unka data wapas form aur preview mein khul jaata hai."
      ],
      q: "<strong>Suraksha Salah:</strong> Browser ka cache ya data clear karne se pehle Backup button se apni JSON file zaroor save kar lein."
    },
    {
      h: "5. Related Tools Cards, Footer Aur 5-Language Guide Ka Sahi Istemal",
      sub: "Doosre kaam ke tools, social links, footer aur 5 bhashaon mein poora article.",
      p: [
        "History ke neeche Explore More Free Tools section mein Israr Tool Zone ke doosre kaam ke web tools ke cards milte hain. Yahaan search karke ya Recent, Top, Ranking aur Activity tabs badal kar aap alag-alag tools khol sakte hain.",
        "Sabse neeche rounded corners wala footer diya gaya hai jisme social media icons, policy links aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> ki jaankari milti hai. Agar aapko contact page banana ho to <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> bhi kaam aata hai.",
        "Is guide ke oopar bhasha badalne ka dropdown diya gaya hai jisme Roman, Roman Hindi, Only Hindi, Urdu aur English ka option hai. Jaise hi aap koi bhasha chunte hain, poora article bina page reload kiye usi bhasha mein badal jaata hai.",
        "Chahe aap apni team ke saath kaam kar rahe hon ya alag-alag bhashaon ke readers ko samjhana chahte hon, yeh dropdown har section ko ek saath badal kar kaam ko kaafi aasan bana deta hai."
      ],
      b: [
        "<strong>5 Bhashaon Mein Turant Badlav:</strong> Dropdown se Roman, Roman Hindi, Only Hindi, Urdu ya English chunte hi poore article ki bhasha ek saath badal jaati hai. Urdu chunte hi likhai ki disha bhi right-to-left ke hisab se set ho jaati hai.",
        "<strong>SIRF ✦ Bullet Style:</strong> Article ke har bullet point mein sirf ✦ ka nishan rakha gaya hai aur purane grey bullet markers hata diye gaye hain. Isse list saaf aur ek jaisi dikhti hai.",
        "<strong>Aasan Editing Ke Liye Line-By-Line Code:</strong> Jab aap HTML Code copy karte hain to code chipak kar ek line mein nahi aata balki line ke hisab se alag-alag rehta hai. Isse zaroorat padne par kisi bhi line ko aasani se badla ja sakta hai.",
        "<strong>Ek Hi Jagah Poori Suvidha:</strong> Generation, preview, history, recovery, backup aur related tools sab kuch ek hi page par milne se waqt bachta hai."
      ],
      q: "<strong>Aakhiri Baat:</strong> Apni zaroorat ke mutabiq Terms & Conditions banayein, code copy karke apni site par lagayein aur <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a> jaise tools se apni site ko aur behtar banayein."
    }
  ];

  // Build rich translations for Roman Hindi, Only Hindi, English, and Urdu across all 5 expanded sections
  var TRANSLATIONS = {
    roman_hindi: [
      {
        h: "1. Terms & Conditions Kya Hota Hai Aur Website Ke Liye Kyun Zaruri Hai",
        sub: "Har website, blog, store aur app ke liye clear rules aur legal suraksha ki buniyad.",
        p: [
          "आज जब कोई यूज़र आपकी वेबसाइट, ब्लॉग या ऐप खोलता है तो उसे यह साफ़ पता होना चाहिए कि प्लेटफ़ॉर्म कैसे काम करता है और कौन से नियम लागू हैं। बहुत से नए क्रिएटर्स बस कंटेंट पब्लिश करने पर ध्यान देते हैं और Terms & Conditions पेज को बाद के लिए टाल देते हैं। असल में एक अच्छा Terms & Conditions पेज आपके प्लेटफ़ॉर्म की मर्यादा, यूज़र की ज़िम्मेदारी और आपके अधिकारों को साफ़-साफ़ बताता है।",
          "अगर कोई शख्स आपकी लिखी पोस्ट या टूल का कोड बिना इजाज़त कॉपी करके कहीं और डाल दे या किसी ग़लत तरीक़े से इस्तेमाल करे, तो साफ़ नियम आपका पक्ष मज़बूत बनाते हैं। Israr Tool Zone पर बनाया गया Terms & Conditions Generator PRO इस काम को आसान बनाता है ताकि आप अपनी साइट के हिसाब से स्ट्रक्चर्ड HTML पेज तुरंत तैयार कर सकें।",
          "चाहे आप नया ब्लॉग चला रहे हों या पहले से काफ़ी ट्रैफ़िक आ रहा हो, शुरुआत से ही साफ़ नियम रखना भरोसे के लिए ज़रूरी होता है। विज़िटर्स भी उन साइटों पर ज़्यादा भरोसा करते हैं जहाँ रूल्स, कॉन्टैक्ट डिटेल्स और पॉलिसी पेजेस आसानी से मिल जाते हैं।",
          "एक व्यवस्थित Terms & Conditions पेज आपके प्लेटफ़ॉर्म को एक भरोसेमंद डिजिटल प्रॉपर्टी की पहचान देता है। जब विज़िटर्स देखते हैं कि साइट पर नियम, ओनरशिप और कॉन्टैक्ट की जानकारी साफ़ लिखी है, तो उनका विश्वास और गहरा होता है।"
        ],
        b: [
          "<strong>नियम और भरोसे की शुरुआत:</strong> एक साफ़ Terms & Conditions पेज विज़िटर्स को बताता है कि साइट का सही इस्तेमाल कैसे करना है और किन बातों से बचना है। इससे ग़लतफ़हमी कम होती है और आपके प्लेटफ़ॉर्म का काम एक व्यवस्थित तरीक़े से चलता है।",
          "<strong>अपनी मेहनत की हिफ़ाज़त:</strong> आप दिन-रात मेहनत करके आर्टिकल्स, डिज़ाइन और टूल्स बनाते हैं, इसलिए इंटेलेक्चुअल प्रॉपर्टी और सही इस्तेमाल के नियम लिखना ज़रूरी होता है। इससे यह साफ़ रहता है कि बिना अनुमति के आपका काम किस तरह इस्तेमाल नहीं किया जा सकता।",
          "<strong>आसान और साफ़ भाषा:</strong> मुश्किल क़ानूनी शब्दों के बजाय आम समझ में आने वाली बातें लिखने से आम यूज़र भी रूल्स को आसानी से पढ़ सकता है। जब नियम साफ़ होते हैं तो सपोर्ट क्वेरीज़ और कन्फ़्यूज़न दोनों कम होते हैं।",
          "<strong>हर स्टेज पर काम आने वाला पेज:</strong> चाहे आप आज शुरुआत कर रहे हों या आगे चलकर स्टोर या ऐप जोड़ें, एक अच्छा बेस डॉक्यूमेंट आपके काम को आगे बढ़ाने में हमेशा मदद करता है।"
        ],
        q: "<strong>ज़रूरी बात:</strong> Terms & Conditions पेज हमेशा अपनी वेबसाइट या ब्लॉग के हिसाब से बनाएँ और ज़रूरत पड़ने पर उसे अपडेट करते रहें।"
      },
      {
        h: "2. Terms & Conditions Generator PRO Ke Features Aur Business Types",
        sub: "कंट्री, बिज़नेस टाइप, वेबसाइट नेम, URL और ईमेल से तुरंत स्ट्रक्चर्ड HTML तैयार करें।",
        p: [
          "इस टूल के फ़ॉर्म में आपको Country, Business Type, Website Name, Website URL और Contact Email भरने का आसान सेट मिलता है। ऊपर एक लाइन में दो इनपुट/ड्रॉपडाउन रखे गए हैं ताकि मोबाइल और डेस्कटॉप दोनों पर फ़ॉर्म कॉम्पैक्ट और नीट दिखे।",
          "Business Type में आपको Blog / Personal Website, E-commerce / Online Store, Mobile App और Service / Agency Website जैसे विकल्प मिलते हैं। हर टाइप के हिसाब से डॉक्यूमेंट में उस काम से जुड़ी ख़ास लाइन जुड़ जाती है ताकि आपका पेज अधूरा न लगे।",
          "Generate दबाते ही आपको Live Preview, HTML Code और Full Preview के टैब्स मिलते हैं। आप कोड को आसानी से कॉपी करके अपने ब्लॉग या वेबसाइट के नए पेज में डाल सकते हैं और एक्स्ट्रा पॉलिसी चाहिए तो <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> भी चेक कर सकते हैं।",
          "हमारा मक़सद यह है कि बिना किसी उलझन के आपको एक साफ़ और पढ़ने लायक़ स्ट्रक्चर मिले जिसे आप अपने पेज पर लगाने से पहले आसानी से रिव्यू और एडिट कर सकें।"
        ],
        b: [
          "<strong>दो-दो के जोड़े में आसान फ़ॉर्म:</strong> Country और Business Type एक लाइन में और Website Name व Website URL दूसरी लाइन में आने से फ़ॉर्म भरना तेज़ी से होता है। नीचे Contact Email डालने के बाद एक क्लिक में पूरा ड्राफ़्ट बन जाता है।",
          "<strong>लाइव प्रीव्यू और HTML कोड:</strong> पहले आप Live Preview में देख सकते हैं कि पेज कैसा दिखेगा और उसके बाद HTML Code टैब से साफ़ लाइन-बाय-लाइन कोड ले सकते हैं। इससे एडिट करने और पेस्ट करने में कोई दिक़्क़त नहीं आती।",
          "<strong>4-डिवाइस फ़ुल प्रीव्यू:</strong> Full Preview खोलकर आप Mobile, Tablet, Desktop और PC के हिसाब से लेआउट देख सकते हैं। हर डिवाइस में स्क्रॉल और विड्थ का ख़याल रखा गया है ताकि देखने में कोई उलझन न हो।",
          "<strong>हर बिज़नेस टाइप के हिसाब से ड्राफ़्ट:</strong> Blog, E-commerce, App या Service चुनने पर डॉक्यूमेंट का संदर्भ उसके हिसाब से सेट हो जाता है ताकि आपका पेज ज़्यादा प्रभावी दिखे।"
        ],
        q: "<strong>प्रो टिप:</strong> जनरेट करने से पहले अपना Website Name, URL और Contact Email एक बार ज़रूर चेक कर लें ताकि हर सेक्शन में सही जानकारी आए।"
      },
      {
        h: "3. Header Bar, Animated Squares, Drawer Menu Aur Char VIP Buttons",
        sub: "एक नज़र में पूरे टूल का कंट्रोल बार, थीम बदलने के विकल्प और ड्रॉअर मेनू।",
        p: [
          "टूल के सबसे ऊपर एक एनिमेटेड हेडर बार दिया गया है जिसमें हल्की स्क्वेयर एनिमेशन चलती रहती है। बीच में मेन हेडिंग और उसके नीचे एक छोटे फ़ॉन्ट की सिंगल-लाइन लाइन रखी गई है जो छोटी स्क्रीन पर भी दूसरी लाइन में टूटकर नीचे नहीं जाती।",
          "लेफ़्ट साइड के थ्री-लाइन बटन पर क्लिक करते ही ड्रॉअर मेनू खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup & Restore के साथ ज़रूरी पॉलिसी पेजेस और सोशल लिंक्स दिए गए हैं। इससे किसी भी सेक्शन पर जाना आसान हो जाता है।",
          "हेडर के नीचे चार VIP बटन — Theme, Dark Mode, Recovery और Backup — रखे गए हैं। इनकी आउटलाइन करंट थीम के रंग के साथ मैच होती है और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर आपको ऐसे ही और भी टूल्स और अपडेट्स मिलते रहते हैं।",
          "जब आप Theme या Dark Mode बदलते हैं तो पूरे पेज के पैनल्स, कार्ड्स और बटनों का रंग एक साथ नए स्टाइल के हिसाब से ढल जाता है, जिससे काम करते वक़्त नज़र किसी भटकाने वाले रंग पर नहीं अटकती।"
        ],
        b: [
          "<strong>30 VIP थीम्स और डार्क/लाइट मोड:</strong> Theme बटन से आप 30 अलग-अलग रंगों की थीम बदल सकते हैं और Dark Mode बटन से दिन या रात के हिसाब से मोड स्विच कर सकते हैं। हर बदलाव तुरंत पूरे पेज पर दिखता है।",
          "<strong>थ्री-लाइन ड्रॉअर मेनू:</strong> लेफ़्ट मेनू बटन दबाने पर ज़रूरी लिंक्स और टूल सेक्शंस एक जगह मिल जाते हैं। बाहर क्लिक करने या Escape दबाने पर ड्रॉअर आराम से बंद हो जाता है।",
          "<strong>राइट साइड शिफ़्ट नहीं:</strong> पूरे लेआउट में विड्थ और ओवरफ़्लो को इस तरह संभाला गया है कि मोबाइल या डेस्कटॉप पर पेज राइट साइड की तरफ़ न भागे। हर बॉक्स अपनी जगह सीधा और बैलेंस्ड रहता है।",
          "<strong>थीम-मैच्ड आउटलाइन्स:</strong> बटनों और कार्ड्स की आउटलाइन करंट थीम के हिसाब से आती है ताकि पूरा डिज़ाइन एक जैसा और साफ़ लगे।"
        ],
        q: "<strong>डिज़ाइन नोट:</strong> अपनी पसंद के हिसाब से Theme और Dark Mode चुनकर आप पूरे टूल को अपनी आँखों के लिए आरामदायक बना सकते हैं।"
      },
      {
        h: "4. History Box, Native Share, 30-Day Recovery Aur Backup Kaise Kaam Karte Hain",
        sub: "पुराने रिकॉर्ड्स संभालना, वेबसाइट पेज लिंक शेयर करना और ग़लती से डिलीट हुआ डेटा वापस लाना।",
        p: [
          "जब भी आप Terms & Conditions जनरेट या सेव करते हैं, वह Saved Terms & Conditions History बॉक्स में दर्ज हो जाता है। यहाँ सर्च बॉक्स से आप पुराने रिकॉर्ड्स जल्दी खोज सकते हैं और किसी भी कार्ड पर क्लिक करके उसकी डिटेल्स फ़ॉर्म में वापस ला सकते हैं।",
          "हर हिस्ट्री कार्ड में Preview, Code Copy, Share और Delete के बटन मिलते हैं। जब आप Share बटन दबाते हैं तो मोबाइल का अपना शेयर मेनू खुलता है और पेस्ट करने पर इस वेबसाइट पेज का लिंक शेयर होता है।",
          "अगर किसी रिकॉर्ड को Delete किया जाए तो वह 30 दिन तक Recovery में रहता है जहाँ से आप उसे वापस ला सकते हैं, और Backup से JSON फ़ाइल सेव या इम्पोर्ट कर सकते हैं। साथ ही आप <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> भी यूज़ कर सकते हैं।",
          "इस पूरी व्यवस्था का फ़ायदा यह है कि आपके पुराने ड्राफ़्ट्स आसानी से मिल जाते हैं और नए बदलाव करते वक़्त आपको शुरू से सब कुछ दोबारा टाइप नहीं करना पड़ता।"
        ],
        b: [
          "<strong>मोबाइल नेटिव शेयर शीट:</strong> Share बटन दबाने पर अलग से कोई पॉपअप खुलने के बजाय मोबाइल का नेटिव शेयर फ़ंक्शन खुलता है। इससे आप WhatsApp, Telegram या किसी भी जगह आसानी से वेबसाइट का पेज लिंक शेयर कर सकते हैं।",
          "<strong>30-दिन की रिकवरी सुविधा:</strong> ग़लती से डिलीट हुआ कोई रिकॉर्ड तुरंत ख़त्म नहीं होता बल्कि Recovery में 30 दिन तक सुरक्षित रहता है। वहाँ से आप उसे सिंगल या सबके साथ वापस हिस्ट्री में ला सकते हैं।",
          "<strong>JSON बैकअप और रिस्टोर:</strong> Backup सेक्शन से आप अपने सेव्ड रिकॉर्ड्स की JSON फ़ाइल डाउनलोड कर सकते हैं और नए डिवाइस या ब्राउज़र में इम्पोर्ट करके वापस ला सकते हैं। इससे आपका काम कभी ज़ाया नहीं होता।",
          "<strong>तेज़ सर्च और रीलोड:</strong> हिस्ट्री सर्च बॉक्स में लिखते ही मिलते-जुलते रिकॉर्ड्स सामने आते हैं और क्लिक करते ही उनका डेटा वापस फ़ॉर्म और प्रीव्यू में खुल जाता है।"
        ],
        q: "<strong>सुरक्षा सलाह:</strong> ब्राउज़र का कैश या डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव कर लें।"
      },
      {
        h: "5. Related Tools Cards, Footer Aur 5-Language Guide Ka Sahi Istemal",
        sub: "दूसरे काम के टूल्स, सोशल लिंक्स, फ़ुटर और 5 भाषाओं में पूरा आर्टिकल।",
        p: [
          "हिस्ट्री के नीचे Explore More Free Tools सेक्शन में Israr Tool Zone के दूसरे काम के वेब टूल्स के कार्ड्स मिलते हैं। यहाँ सर्च करके या Recent, Top, Ranking और Activity टैब्स बदलकर आप अलग-अलग टूल्स खोल सकते हैं।",
          "सबसे नीचे राउंडेड कॉर्नर्स वाला फ़ुटर दिया गया है जिसमें सोशल मीडिया आइकंस, पॉलिसी लिंक्स और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> की जानकारी मिलती है। अगर आपको कॉन्टैक्ट पेज बनाना हो तो <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> भी काम आता है।",
          "इस गाइड के ऊपर भाषा बदलने का ड्रॉपडाउन दिया गया है जिसमें Roman, Roman Hindi, Only Hindi, Urdu और English का ऑप्शन है। जैसे ही आप कोई भाषा चुनते हैं, पूरा आर्टिकल बिना पेज रीलोड किए उसी भाषा में बदल जाता है।",
          "चाहे आप अपनी टीम के साथ काम कर रहे हों या अलग-अलग भाषाओं के रीडर्स को समझाना चाहते हों, यह ड्रॉपडाउन हर सेक्शन को एक साथ बदलकर काम को काफ़ी आसान बना देता है।"
        ],
        b: [
          "<strong>5 भाषाओं में तुरंत बदलाव:</strong> ड्रॉपडाउन से Roman, Roman Hindi, Only Hindi, Urdu या English चुनते ही पूरे आर्टिकल की भाषा एक साथ बदल जाती है। Urdu चुनते ही लिखाई की दिशा भी राइट-टू-लेफ़्ट के हिसाब से सेट हो जाती है।",
          "<strong>सिर्फ़ ✦ बुलेट स्टाइल:</strong> आर्टिकल के हर बुलेट पॉइंट में सिर्फ़ ✦ का निशान रखा गया है और पुराने ग्रे बुलेट मार्कर्स हटा दिए गए हैं। इससे लिस्ट साफ़ और एक जैसी दिखती है।",
          "<strong>आसान एडिटिंग के लिए लाइन-बाय-लाइन कोड:</strong> जब आप HTML कोड कॉपी करते हैं तो कोड चिपककर एक लाइन में नहीं आता बल्कि लाइन के हिसाब से अलग-अलग रहता है। इससे ज़रूरत पड़ने पर किसी भी लाइन को आसानी से बदला जा सकता है।",
          "<strong>एक ही जगह पूरी सुविधा:</strong> जनरेशन, प्रीव्यू, हिस्ट्री, रिकवरी, बैकअप और रिलेटेड टूल्स सब कुछ एक ही पेज पर मिलने से वक़्त बचता है।"
        ],
        q: "<strong>आख़िरी बात:</strong> अपनी ज़रूरत के हिसाब से Terms & Conditions बनाएँ, कोड कॉपी करके अपनी साइट पर लगाएँ और <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a> जैसे टूल्स से अपनी साइट को और बेहतर बनाएँ।"
      }
    ],
    only_hindi: [
      {
        h: "1. नियम एवं शर्तें क्या हैं और वेबसाइट के लिए क्यों आवश्यक हैं",
        sub: "प्रत्येक वेबसाइट, ब्लॉग, स्टोर तथा ऐप के लिए स्पष्ट नियमों एवं विधिक सुरक्षा का आधार।",
        p: [
          "जब कोई उपयोगकर्ता आपकी वेबसाइट, ब्लॉग अथवा ऐप खोलता है तो उसे यह भली-भाँति ज्ञात होना चाहिए कि मंच किस प्रकार कार्य करता है और कौन-से नियम प्रभावी हैं। अनेक नवोदित रचनाकार केवल सामग्री प्रकाशित करने पर ध्यान केंद्रित करते हैं और नियम एवं शर्तें पृष्ठ को आगामी समय के लिए स्थगित कर देते हैं। वस्तुतः एक सुव्यवस्थित नियम एवं शर्तें पृष्ठ आपके मंच की सीमाओं, उपयोगकर्ता के दायित्वों तथा आपके अधिकारों को स्पष्ट रूप से परिभाषित करता है।",
          "यदि कोई व्यक्ति आपकी लिखित सामग्री अथवा उपकरण का कोड बिना अनुमति प्रतिलिपि करके अन्यत्र प्रकाशित करता है या अनुचित रीति से उपयोग करता है, तो स्पष्ट नियम आपकी स्थिति को सुदृढ़ बनाते हैं। Israr Tool Zone पर निर्मित Terms & Conditions Generator PRO इस कार्य को सहज बनाता है ताकि आप अपनी साइट के अनुरूप संरचित HTML पृष्ठ शीघ्र तैयार कर सकें।",
          "चाहे आप नवीन ब्लॉग संचालित कर रहे हों अथवा पहले से पर्याप्त आगमन हो रहा हो, आरंभ से ही स्पष्ट नियम बनाए रखना विश्वास के लिए अनिवार्य है। आगंतुक भी उन साइटों पर अधिक विश्वास करते हैं जहाँ नियम, संपर्क विवरण एवं नीति पृष्ठ सरलता से उपलब्ध हों।",
          "एक सुव्यवस्थित नियम एवं शर्तें पृष्ठ आपके मंच को एक विश्वसनीय डिजिटल संपत्ति की पहचान प्रदान करता है। जब आगंतुक देखते हैं कि साइट पर नियम, स्वामित्व एवं संपर्क की सूचना स्पष्ट रूप से अंकित है, तो उनका विश्वास और अधिक दृढ़ होता है।"
        ],
        b: [
          "<strong>नियम एवं विश्वास का आरंभ:</strong> एक स्पष्ट नियम एवं शर्तें पृष्ठ आगंतुकों को सूचित करता है कि साइट का समुचित उपयोग कैसे करना है और किन प्रवृत्तियों से बचना है। इससे भ्रम कम होता है और आपके मंच का संचालन सुव्यवस्थित रूप से होता है।",
          "<strong>अपने परिश्रम की सुरक्षा:</strong> आप निरंतर परिश्रम करके लेख, अभिकल्पना एवं उपकरण निर्मित करते हैं, अतः बौद्धिक संपदा एवं समुचित उपयोग के नियम अंकित करना आवश्यक है। इससे यह स्पष्ट रहता है कि बिना अनुमति के आपका कार्य किस प्रकार प्रयुक्त नहीं किया जा सकता।",
          "<strong>सरल एवं स्पष्ट भाषा:</strong> जटिल विधिक शब्दावली के स्थान पर सहजबोधगम्य कथन लिखने से सामान्य उपयोगकर्ता भी नियमों को सरलता से पढ़ सकता है। जब नियम स्पष्ट होते हैं तो सहायता प्रश्न एवं संदेह दोनों न्यून होते हैं।",
          "<strong>प्रत्येक चरण में उपयोगी पृष्ठ:</strong> चाहे आप आज आरंभ कर रहे हों अथवा भविष्य में स्टोर या ऐप सम्मिलित करें, एक सुदृढ़ आधार दस्तावेज़ आपके कार्य को आगे बढ़ाने में सदैव सहायक होता है।"
        ],
        q: "<strong>महत्वपूर्ण तथ्य:</strong> नियम एवं शर्तें पृष्ठ सदैव अपनी वेबसाइट अथवा ब्लॉग के अनुरूप तैयार करें और आवश्यकतानुसार उसे अद्यतन करते रहें।"
      },
      {
        h: "2. Terms & Conditions Generator PRO की विशेषताएँ एवं व्यावसायिक प्रकार",
        sub: "देश, व्यावसायिक प्रकार, वेबसाइट नाम, URL एवं ईमेल से त्वरित संरचित HTML निर्मित करें।",
        p: [
          "इस उपकरण के प्रपत्र में आपको Country, Business Type, Website Name, Website URL एवं Contact Email प्रविष्ट करने की सरल व्यवस्था मिलती है। शीर्ष पर एक पंक्ति में दो प्रविष्टि/चयन क्षेत्र रखे गए हैं ताकि चलभाष एवं संगणक दोनों पर प्रपत्र सुव्यवस्थित दिखे।",
          "Business Type में आपको Blog / Personal Website, E-commerce / Online Store, Mobile App तथा Service / Agency Website जैसे विकल्प प्राप्त होते हैं। प्रत्येक प्रकार के अनुसार दस्तावेज़ में उस कार्य से संबंधित विशेष विवरण जुड़ जाता है ताकि आपका पृष्ठ अपूर्ण न प्रतीत हो।",
          "Generate दबाते ही आपको Live Preview, HTML Code एवं Full Preview के पटल मिलते हैं। आप कोड को सरलता से प्रतिलिपि करके अपने ब्लॉग या वेबसाइट के नवीन पृष्ठ में समाविष्ट कर सकते हैं और अतिरिक्त नीति हेतु <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> का अवलोकन भी कर सकते हैं।",
          "हमारा लक्ष्य यह है कि बिना किसी जटिलता के आपको एक स्वच्छ एवं पठनीय संरचना प्राप्त हो जिसे आप अपने पृष्ठ पर प्रकाशित करने से पूर्व सरलता से समीक्षित एवं संपादित कर सकें।"
        ],
        b: [
          "<strong>युग्म रूप में सरल प्रपत्र:</strong> Country एवं Business Type एक पंक्ति में तथा Website Name व Website URL दूसरी पंक्ति में होने से प्रपत्र भरना तीव्र होता है। नीचे Contact Email प्रविष्ट करने के उपरांत एक क्लिक में पूर्ण प्रारूप तैयार हो जाता है।",
          "<strong>प्रत्यक्ष पूर्वावलोकन एवं HTML कोड:</strong> सर्वप्रथम आप Live Preview में देख सकते हैं कि पृष्ठ कैसा प्रतीत होगा और तत्पश्चात HTML Code पटल से स्वच्छ पंक्ति-दर-पंक्ति कोड प्राप्त कर सकते हैं। इससे संपादन एवं प्रतिलिपि में कोई असुविधा नहीं होती।",
          "<strong>चतुर्विध उपकरण पूर्ण पूर्वावलोकन:</strong> Full Preview खोलकर आप Mobile, Tablet, Desktop एवं PC के अनुसार खाका देख सकते हैं। प्रत्येक उपकरण में अनुप्रस्थ प्रसार एवं ऊर्ध्वाधर संचालन का समुचित ध्यान रखा गया है।",
          "<strong>व्यावसायिक प्रकार के अनुरूप प्रारूप:</strong> Blog, E-commerce, App अथवा Service चयन करने पर दस्तावेज़ का संदर्भ तदनुसार निर्धारित हो जाता है ताकि आपका पृष्ठ अधिक उपयुक्त रहे।"
        ],
        q: "<strong>व्यावहारिक सुझाव:</strong> निर्मित करने से पूर्व अपना Website Name, URL एवं Contact Email एक बार अवश्य सत्यापित कर लें ताकि प्रत्येक खंड में शुद्ध विवरण आए।"
      },
      {
        h: "3. शीर्ष पट्टी, चलित वर्ग, दराज मेनू एवं चार विशेष बटन",
        sub: "एक दृष्टि में संपूर्ण उपकरण की नियंत्रण पट्टी, रंग-रूप परिवर्तन विकल्प एवं दराज मेनू।",
        p: [
          "उपकरण के शीर्ष भाग में एक चलित शीर्ष पट्टी दी गई है जिसमें मंद वर्गाकार गति निरंतर चलती रहती है। मध्य में मुख्य शीर्षक एवं उसके अधीन लघु अक्षरों में एक-पंक्ति विवरण रखा गया है जो संकीर्ण स्क्रीन पर भी अगली पंक्ति में विभाजित नहीं होता।",
          "वाम पार्श्व के त्रि-रेखा बटन पर क्लिक करते ही दराज मेनू खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup & Restore के साथ आवश्यक नीति पृष्ठ एवं सामाजिक माध्यम संपर्क उपलब्ध हैं। इससे किसी भी खंड तक पहुँचना सरल हो जाता है।",
          "शीर्ष पट्टी के नीचे चार विशेष बटन — Theme, Dark Mode, Recovery एवं Backup — रखे गए हैं। इनकी सीमा रेखा वर्तमान रंग-रूप की सीमा से मेल खाती है और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर आपको इसी प्रकार अन्य उपकरण एवं अद्यतन प्राप्त होते रहते हैं।",
          "जब आप Theme अथवा Dark Mode परिवर्तित करते हैं तो संपूर्ण पृष्ठ के फलक, कार्ड एवं बटन एक साथ नवीन शैली के अनुरूप ढल जाते हैं, जिससे कार्य करते समय दृष्टि किसी अनावश्यक रंग पर नहीं अटकती।"
        ],
        b: [
          "<strong>तीस रंग-रूप एवं गहन/प्रकाश अवस्था:</strong> Theme बटन से आप तीस भिन्न रंग-संयोजनों में परिवर्तित कर सकते हैं और Dark Mode बटन से दिवस या रात्रि के अनुसार अवस्था बदल सकते हैं। प्रत्येक परिवर्तन तत्काल संपूर्ण पृष्ठ पर दिखता है।",
          "<strong>त्रि-रेखा दराज मेनू:</strong> वाम मेनू बटन दबाने पर आवश्यक सूत्र एवं उपकरण खंड एक स्थान पर उपलब्ध होते हैं। बाहर क्लिक करने अथवा Escape दबाने पर दराज सहजता से बंद हो जाता है।",
          "<strong>दक्षिण दिशा में विस्थापन रहित:</strong> संपूर्ण खाके में चौड़ाई एवं प्रवाह को इस प्रकार नियंत्रित किया गया है कि चलभाष अथवा संगणक पर पृष्ठ दक्षिण दिशा में बाहर न जाए। प्रत्येक खंड स्थिर एवं संतुलित रहता है।",
          "<strong>रंग-रूप अनुरूप सीमा रेखा:</strong> बटनों एवं कार्ड्स की सीमा रेखा वर्तमान रंग-रूप के अनुसार आती है ताकि संपूर्ण अभिकल्पना एकरूप एवं स्पष्ट प्रतीत हो।"
        ],
        q: "<strong>अभिकल्पना संकेत:</strong> अपनी सुविधा के अनुसार Theme एवं Dark Mode चुनकर आप संपूर्ण उपकरण को नेत्र-अनुकूल बना सकते हैं।"
      },
      {
        h: "4. इतिहास खंड, मूल साझाकरण, तीस-दिवसीय पुनः प्राप्ति एवं प्रतिलिपि सुरक्षा",
        sub: "सहेजे गए अभिलेख संभालना, वेबसाइट पृष्ठ सूत्र साझा करना एवं विलोपित आँकड़े पुनः प्राप्त करना।",
        p: [
          "जब भी आप Terms & Conditions निर्मित अथवा सुरक्षित करते हैं, वह Saved Terms & Conditions History खंड में अंकित हो जाता है। यहाँ खोज बॉक्स से आप पूर्व अभिलेख शीघ्र खोज सकते हैं और किसी भी कार्ड पर क्लिक करके उसका विवरण प्रपत्र में पुनः ला सकते हैं।",
          "प्रत्येक इतिहास कार्ड में Preview, Code Copy, Share एवं Delete के बटन उपलब्ध हैं। जब आप Share बटन दबाते हैं तो चलभाष का मूल साझाकरण मेनू खुलता है और चिपकाने पर इस वेबसाइट पृष्ठ का सूत्र साझा होता है।",
          "यदि किसी अभिलेख को Delete किया जाए तो वह तीस दिवस तक Recovery में सुरक्षित रहता है जहाँ से आप उसे पुनः ला सकते हैं, तथा Backup से JSON संचिका सहेज या आयात कर सकते हैं। साथ ही आप <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> का उपयोग भी कर सकते हैं।",
          "इस संपूर्ण प्रणाली का लाभ यह है कि आपके पूर्व प्रारूप सरलता से उपलब्ध रहते हैं और नवीन परिवर्तन करते समय आरंभ से पुनः प्रविष्टि करने की आवश्यकता नहीं पड़ती।"
        ],
        b: [
          "<strong>चलभाष मूल साझाकरण पटल:</strong> Share बटन दबाने पर पृथक संवाद के स्थान पर चलभाष का मूल साझाकरण कार्य खुलता है। इससे आप WhatsApp, Telegram अथवा अन्य माध्यमों पर सरलता से वेबसाइट पृष्ठ का सूत्र साझा कर सकते हैं।",
          "<strong>तीस-दिवसीय पुनः प्राप्ति सुविधा:</strong> भूलवश विलोपित कोई अभिलेख तत्काल समाप्त नहीं होता अपितु Recovery में तीस दिवस तक सुरक्षित रहता है। वहाँ से आप उसे एकल अथवा सामूहिक रूप से पुनः इतिहास में ला सकते हैं।",
          "<strong>JSON प्रतिलिपि एवं पुनः स्थापन:</strong> Backup खंड से आप अपने सुरक्षित अभिलेखों की JSON संचिका डाउनलोड कर सकते हैं और नवीन उपकरण अथवा ब्राउज़र में आयात करके पुनः प्राप्त कर सकते हैं। इससे आपका कार्य व्यर्थ नहीं जाता।",
          "<strong>त्वरित खोज एवं पुनः लोड:</strong> इतिहास खोज बॉक्स में लिखते ही संबंधित अभिलेख सामने आते हैं और क्लिक करते ही उनका विवरण पुनः प्रपत्र एवं पूर्वावलोकन में खुल जाता है।"
        ],
        q: "<strong>सुरक्षा परामर्श:</strong> ब्राउज़र की अस्थायी स्मृति अथवा आँकड़े स्वच्छ करने से पूर्व Backup बटन से अपनी JSON संचिका अवश्य सुरक्षित कर लें।"
      },
      {
        h: "5. संबंधित उपकरण कार्ड, पाद-लेख एवं पंच-भाषी मार्गदर्शिका का समुचित उपयोग",
        sub: "अन्य उपयोगी उपकरण, सामाजिक संपर्क, पाद-लेख एवं पाँच भाषाओं में संपूर्ण लेख।",
        p: [
          "इतिहास के नीचे Explore More Free Tools खंड में Israr Tool Zone के अन्य उपयोगी जाल-उपकरणों के कार्ड मिलते हैं। यहाँ खोज करके अथवा Recent, Top, Ranking एवं Activity पटल बदलकर आप भिन्न उपकरण खोल सकते हैं।",
          "सबसे नीचे गोलाकार किनारों वाला पाद-लेख दिया गया है जिसमें सामाजिक माध्यम चिह्न, नीति सूत्र एवं <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> का विवरण प्राप्त होता है। यदि आपको संपर्क पृष्ठ बनाना हो तो <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> भी सहायक होता है।",
          "इस मार्गदर्शिका के ऊपर भाषा परिवर्तन चयन सूची दी गई है जिसमें Roman, Roman Hindi, Only Hindi, Urdu एवं English का विकल्प है। जैसे ही आप कोई भाषा चुनते हैं, संपूर्ण लेख बिना पृष्ठ पुनः लोड किए उसी भाषा में परिवर्तित हो जाता है।",
          "चाहे आप अपने दल के साथ कार्य कर रहे हों अथवा भिन्न भाषाओं के पाठकों को अवगत कराना चाहते हों, यह चयन सूची प्रत्येक खंड को एक साथ परिवर्तित करके कार्य को अत्यंत सरल बना देती है।"
        ],
        b: [
          "<strong>पाँच भाषाओं में त्वरित परिवर्तन:</strong> चयन सूची से Roman, Roman Hindi, Only Hindi, Urdu अथवा English चुनते ही संपूर्ण लेख की भाषा एक साथ बदल जाती है। Urdu चुनते ही लेखन दिशा भी दक्षिण-से-वाम के अनुरूप निर्धारित हो जाती है।",
          "<strong>केवल ✦ बिंदु शैली:</strong> लेख के प्रत्येक बिंदु में केवल ✦ चिह्न रखा गया है और पूर्व के धूसर बिंदु चिह्न हटा दिए गए हैं। इससे सूची स्वच्छ एवं एकरूप दिखती है।",
          "<strong>सुगम संपादन हेतु पंक्ति-दर-पंक्ति कोड:</strong> जब आप HTML कोड प्रतिलिपि करते हैं तो कोड संकुचित होकर एक पंक्ति में नहीं आता अपितु पंक्ति के अनुसार पृथक रहता है। इससे आवश्यकतानुसार किसी भी पंक्ति को सरलता से बदला जा सकता है।",
          "<strong>एक ही स्थान पर पूर्ण सुविधा:</strong> निर्माण, पूर्वावलोकन, इतिहास, पुनः प्राप्ति, प्रतिलिपि एवं संबंधित उपकरण एक ही पृष्ठ पर उपलब्ध होने से समय की बचत होती है।"
        ],
        q: "<strong>अंतिम कथन:</strong> अपनी आवश्यकता के अनुरूप नियम एवं शर्तें तैयार करें, कोड प्रतिलिपि करके अपनी साइट पर प्रकाशित करें और <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a> जैसे उपकरणों से अपनी साइट को और सुदृढ़ बनाएँ।"
      }
    ],
    en: [
      {
        h: "1. What Terms & Conditions Are and Why Every Site Needs Them",
        sub: "Clear ground rules and legal structure for websites, blogs, stores, and apps.",
        p: [
          "Whenever someone visits your website, blog, or app, they should clearly understand how the platform operates and which rules apply. Many new creators focus only on publishing posts and delay creating a Terms & Conditions page. In practice, a well-structured Terms & Conditions page defines platform boundaries, visitor responsibilities, and your rights clearly.",
          "If someone copies your written articles or code without permission or uses a utility in an improper way, clear terms give you a firm reference point. Terms & Conditions Generator PRO on Israr Tool Zone makes it simple to generate clean, structured HTML tailored to your site details.",
          "Whether you are launching a fresh blog or already serving steady traffic, having clear rules in place from the beginning builds trust. Visitors naturally feel more confident using sites where policies, rules, and contact details are easy to find.",
          "A clean Terms & Conditions page gives your platform the structure of a dependable digital property. When visitors see clear rules, ownership notes, and contact details, confidence in your site grows."
        ],
        b: [
          "<strong>A Clear Foundation of Rules:</strong> A Terms & Conditions page explains how visitors may use your site and what behavior is not allowed. This reduces misunderstandings and keeps everyday platform usage orderly.",
          "<strong>Protecting Your Original Work:</strong> You invest time building content, layouts, and tools, so stating ownership and acceptable usage terms is essential. It makes clear how your work may and may not be reused without permission.",
          "<strong>Plain, Easy-to-Read Language:</strong> Writing clear, practical statements helps everyday visitors understand your terms without confusion. Clear terms also reduce repetitive support questions.",
          "<strong>Useful at Every Stage:</strong> Whether starting out today or expanding later with a store or app, having a solid baseline agreement supports long-term growth."
        ],
        q: "<strong>Key Takeaway:</strong> Tailor your Terms & Conditions to your actual site and update the page whenever your features or policies change."
      },
      {
        h: "2. Terms & Conditions Generator PRO Features and Business Types",
        sub: "Generate structured HTML from Country, Business Type, Website Name, URL, and Email.",
        p: [
          "The form gives you fields for Country, Business Type, Website Name, Website URL, and Contact Email. Pairing two controls per row keeps the layout compact and tidy across both mobile and desktop screens.",
          "Business Type offers Blog / Personal Website, E-commerce / Online Store, Mobile App, and Service / Agency Website options. Selecting a type adds matching wording for that category so the agreement fits your setup.",
          "Once generated, you can switch between Live Preview, HTML Code, and Full Preview. Copy the code into a new page on your site, and check <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> when you need a matching privacy page.",
          "Our goal is to give you a clean, readable draft that is easy to inspect and customize before publishing on your live page."
        ],
        b: [
          "<strong>Two-Per-Row Compact Form:</strong> Country and Business Type sit side by side in one row, and Website Name with Website URL sit side by side below, followed by Contact Email and the generate button.",
          "<strong>Live Preview and HTML Code:</strong> Inspect how the page looks in Live Preview, then switch to HTML Code to copy clean, line-by-line markup that is easy to edit.",
          "<strong>4-Device Full Preview:</strong> Open Full Preview to inspect Mobile, Tablet, Desktop, and PC views with smooth scrolling and clean width handling.",
          "<strong>Category-Aware Clauses:</strong> Choosing Blog, E-commerce, App, or Service adapts the generated clauses to match your specific workflow."
        ],
        q: "<strong>Helpful Tip:</strong> Double-check your Website Name, URL, and Contact Email before generating so every section reflects accurate details."
      },
      {
        h: "3. Header Bar, Animated Squares, Drawer Menu, and Four VIP Buttons",
        sub: "Top control bar, theme switcher, single-line subtitle, and slide-out drawer menu.",
        p: [
          "At the top sits an animated header bar with gentle floating squares, a clear title, and a compact single-line subtitle underneath that stays on one line even on narrow screens.",
          "Tapping the three-line menu button on the left opens a drawer with Home, Generated History Vault, Recovery Trash Bin, Backup & Restore, key policy pages, and social links for quick navigation.",
          "Below the header sit four VIP buttons — Theme, Dark Mode, Recovery, and Backup — styled with outlines matching the active theme, while <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> offers additional web utilities and updates.",
          "Switching themes or Dark Mode updates panels, cards, and buttons together so the interface stays cohesive and comfortable to read."
        ],
        b: [
          "<strong>30 VIP Themes and Dark/Light Mode:</strong> Cycle through 30 themes with Theme or toggle Dark Mode for day or night viewing with instant updates.",
          "<strong>Three-Line Drawer Menu:</strong> Access pages, tool sections, and social icons smoothly from the slide-out drawer, and close it anytime via the close button, overlay, or Escape.",
          "<strong>Zero Right-Side Shift:</strong> Overflow and width guards keep the layout aligned inside the viewport without drifting to the right on mobile or desktop.",
          "<strong>Theme-Matched Outlines:</strong> Outlines adapt to the current theme border color so controls blend naturally with the page."
        ],
        q: "<strong>Design Note:</strong> Pick the theme and brightness mode that suit your screen so working on policies and tools feels effortless."
      },
      {
        h: "4. History Box, Native Share, 30-Day Recovery, and JSON Backup",
        sub: "Manage saved records, share the website page link, and recover deleted items.",
        p: [
          "Every generated or saved record appears in Saved Terms & Conditions History, where you can search entries and click any card to load its values back into the form.",
          "Each history card includes Preview, Code Copy, Share, and Delete buttons. Tapping Share opens your mobile device's native share sheet so sharing and pasting sends this website page link.",
          "Deleted records stay in Recovery for 30 days for easy restoration, and Backup lets you export or import JSON files. You can also use <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> alongside this tool.",
          "Having searchable history and 30-day recovery saves time whenever you revisit or revise an existing site's terms."
        ],
        b: [
          "<strong>Mobile Native Share Sheet:</strong> Clicking Share triggers the device's native share menu rather than a separate custom popup, sharing this website page link when pasted.",
          "<strong>30-Day Recovery Bin:</strong> Deleted items remain available in Recovery for 30 days so you can restore single items or everything at once.",
          "<strong>JSON Backup and Restore:</strong> Download JSON backups of your saved history and import them later to keep your records portable.",
          "<strong>Instant Search and Reload:</strong> Filter history with live search highlighting and tap any entry to reload its fields and preview."
        ],
        q: "<strong>Data Tip:</strong> Export a JSON backup before clearing browser storage so your saved Terms & Conditions history stays safe."
      },
      {
        h: "5. Related Tools Cards, Footer, and 5-Language Article Switcher",
        sub: "Companion tools, social links, footer, and instant translation across five languages.",
        p: [
          "Below the history box, Explore More Free Tools displays cards for other utilities on Israr Tool Zone with search and Recent, Top, Ranking, and Activity tabs.",
          "At the bottom sits a rounded footer with social icons, policy links, and credit to <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>, while <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> helps build contact pages.",
          "Above this guide, the language dropdown switches the entire article across Roman, Roman Hindi, Only Hindi, Urdu, and English without reloading the page.",
          "Whether reading for personal reference or sharing across languages, every section updates together cleanly."
        ],
        b: [
          "<strong>Instant 5-Language Switching:</strong> Switch the full guide across Roman, Roman Hindi, Only Hindi, Urdu, and English in one click, with automatic RTL direction for Urdu.",
          "<strong>✦ Bullets Only:</strong> All article list items use ✦ markers without leftover default browser bullets for clean alignment.",
          "<strong>Line-by-Line HTML Code:</strong> Copied HTML code stays formatted line by line rather than compressed onto one line, making edits straightforward.",
          "<strong>All-in-One Workflow:</strong> Generation, preview, history, recovery, backup, and related tools work together on one page."
        ],
        q: "<strong>Closing Note:</strong> Generate your Terms & Conditions, publish them cleanly, and pair them with tools like <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a>."
      }
    ],
    ur: [
      {
        h: "1. Terms & Conditions کیا ہوتا ہے اور ویب سائٹ کے لیے کیوں ضروری ہے",
        sub: "ہر ویب سائٹ، بلاگ، اسٹور اور ایپ کے لیے واضح قواعد اور تحفظ کی بنیاد۔",
        p: [
          "جب کوئی صارف آپ کی ویب سائٹ، بلاگ یا ایپ کھولتا ہے تو اسے یہ واضح معلوم ہونا چاہیے کہ پلیٹ فارم کیسے کام کرتا ہے اور کون سے اصول لاگو ہیں۔ بہت سے نئے کریئٹرز صرف مواد شائع کرنے پر توجہ دیتے ہیں اور Terms & Conditions صفحہ بعد کے لیے چھوڑ دیتے ہیں۔ دراصل ایک اچھا Terms & Conditions صفحہ پلیٹ فارم کی حدود، صارف کی ذمہ داری اور آپ کے حقوق کو صاف انداز میں بیان کرتا ہے۔",
          "اگر کوئی شخص آپ کی تحریر یا کوڈ بغیر اجازت کاپی کر کے کہیں اور لگائے یا ٹول کا غلط استعمال کرے تو واضح شرائط آپ کا مؤقف مضبوط بناتی ہیں۔ Israr Tool Zone پر تیار کیا گیا Terms & Conditions Generator PRO اس کام کو آسان بناتا ہے تاکہ آپ اپنی سائٹ کے مطابق منظم HTML صفحہ فوراً بنا سکیں۔",
          "چاہے آپ نیا بلاگ چلا رہے ہوں یا پہلے سے اچھا ٹریفک آ رہا ہو، شروع سے ہی صاف اصول رکھنا اعتماد کے لیے ضروری ہوتا ہے۔ وزیٹرز بھی ان سائٹس پر زیادہ بھروسہ کرتے ہیں جہاں قواعد، رابطہ کی تفصیل اور پالیسی صفحات آسانی سے مل جائیں۔",
          "ایک منظم Terms & Conditions صفحہ آپ کے پلیٹ فارم کو ایک قابلِ اعتماد ڈیجیٹل پہچان دیتا ہے۔ جب وزیٹرز دیکھتے ہیں کہ سائٹ پر قوانین اور رابطے کی معلومات واضح ہیں تو اعتماد مزید بڑھتا ہے۔"
        ],
        b: [
          "<strong>قواعد اور اعتماد کی بنیاد:</strong> ایک واضح Terms & Conditions صفحہ وزیٹرز کو بتاتا ہے کہ سائٹ کا درست استعمال کیسے کرنا ہے اور کن باتوں سے گریز کرنا ہے، جس سے غلط فہمی کم ہوتی ہے۔",
          "<strong>اپنی محنت کا تحفظ:</strong> آپ محنت سے مواد اور ٹولز تیار کرتے ہیں، اس لیے ملکیت اور درست استعمال کی شرائط لکھنا ضروری ہے تاکہ بغیر اجازت غلط نقل نہ ہو سکے۔",
          "<strong>آسان اور صاف زبان:</strong> مشکل الفاظ کے بجائے عام فہم باتیں لکھنے سے ہر صارف شرائط کو آسانی سے سمجھ سکتا ہے اور غیر ضروری سوالات کم ہوتے ہیں۔",
          "<strong>ہر مرحلے میں مفید صفحہ:</strong> چاہے شروعات ہو یا بعد میں اسٹور یا ایپ شامل کریں، ایک مضبوط بنیادی دستاویز ہمیشہ کام آتی ہے۔"
        ],
        q: "<strong>اہم بات:</strong> Terms & Conditions صفحہ ہمیشہ اپنی ویب سائٹ یا بلاگ کے مطابق بنائیں اور ضرورت پڑنے پر اسے اپ ڈیٹ کرتے رہیں۔"
      },
      {
        h: "2. Terms & Conditions Generator PRO کے فیچرز اور بزنس کی اقسام",
        sub: "ملک، بزنس قسم، ویب سائٹ نام، URL اور ای میل سے فوراً منظم HTML بنائیں۔",
        p: [
          "اس ٹول کے فارم میں Country، Business Type، Website Name، Website URL اور Contact Email درج کرنے کا آسان انتظام ہے۔ اوپر ایک لائن میں دو ان پٹ/ڈراپ ڈاؤن رکھے گئے ہیں تاکہ موبائل اور ڈیسک ٹاپ دونوں پر فارم صاف نظر آئے۔",
          "Business Type میں Blog / Personal Website، E-commerce / Online Store، Mobile App اور Service / Agency Website کے اختیارات ملتے ہیں جن کے مطابق متعلقہ شق شامل ہوتی ہے۔",
          "جنریٹ کرتے ہی Live Preview، HTML Code اور Full Preview کے ٹیبز ملتے ہیں، کوڈ کاپی کر کے نئے صفحے میں لگائیں اور اضافی پالیسی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/free-privacy-policy-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Privacy Policy Generator</a> بھی دیکھیں۔",
          "ہمارا مقصد یہ ہے کہ بغیر کسی الجھن کے ایک صاف اور قابلِ تدوین ڈرافٹ ملے جسے آپ شائع کرنے سے پہلے آسانی سے چیک کر سکیں۔"
        ],
        b: [
          "<strong>دو دو کے جوڑے میں آسان فارم:</strong> Country اور Business Type ایک لائن میں اور Website Name و Website URL دوسری لائن میں آنے سے فارم تیزی سے مکمل ہوتا ہے۔",
          "<strong>لائیو پریویو اور HTML کوڈ:</strong> پہلے Live Preview میں ڈیزائن دیکھیں اور پھر HTML Code ٹیب سے لائن بائی لائن صاف کوڈ کاپی کریں۔",
          "<strong>4 ڈیوائس فل پریویو:</strong> Full Preview میں Mobile، Tablet، Desktop اور PC کے مطابق لے آؤٹ اور اسکرول چیک کریں۔",
          "<strong>قسم کے مطابق شرائط:</strong> Blog، E-commerce، App یا Service منتخب کرنے پر دستاویز اسی کے مطابق ترتیب پاتا ہے۔"
        ],
        q: "<strong>مشورہ:</strong> جنریٹ کرنے سے پہلے ویب سائٹ کا نام، URL اور ای میل ضرور چیک کر لیں تاکہ ہر حصے میں درست معلومات آئے۔"
      },
      {
        h: "3. ہیڈر بار، اینی میٹڈ اسکوائرز، ڈراور مینو اور چار VIP بٹنز",
        sub: "کنٹرول بار، تھیم سوئچر، سنگل لائن سب ٹائٹل اور سلائیڈ آؤٹ مینو۔",
        p: [
          "سب سے اوپر اینی میٹڈ ہیڈر بار دیا گیا ہے جس میں ہلکی مربع اینی میشن چلتی رہتی ہے، درمیان میں عنوان اور نیچے ایک سنگل لائن سب ٹائٹل ہے جو چھوٹی اسکرین پر بھی دوسری لائن میں نہیں جاتا۔",
          "بائیں جانب تھری لائن مینو بٹن دبانے سے ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup & Restore، پالیسی صفحات اور سوشل لنکس موجود ہیں۔",
          "ہیڈر کے نیچے چار VIP بٹنز — Theme، Dark Mode، Recovery اور Backup — موجودہ تھیم کے مطابق آؤٹ لائن کے ساتھ آتے ہیں، جبکہ <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> پر مزید ٹولز اور اپ ڈیٹس ملتے ہیں۔",
          "تھیم یا ڈارک موڈ تبدیل کرتے ہی پورے صفحے کے پینلز، کارڈز اور بٹنز کا انداز یکساں ہو جاتا ہے۔"
        ],
        b: [
          "<strong>30 VIP تھیمز اور ڈارک/لائٹ موڈ:</strong> Theme بٹن سے 30 تھیمز بدلیں اور Dark Mode سے دن یا رات کے مطابق موڈ منتخب کریں۔",
          "<strong>تھری لائن ڈراور مینو:</strong> مینو سے صفحات اور ٹول سیکشنز تک فوری رسائی حاصل کریں اور باہر کلک یا Escape سے بند کریں۔",
          "<strong>دائیں جانب کھنچاؤ نہیں:</strong> چوڑائی اور اوور فلو کنٹرول کی وجہ سے صفحہ دائیں جانب باہر نہیں نکلتا۔",
          "<strong>تھیم کے مطابق آؤٹ لائنز:</strong> بٹنز اور کارڈز کی آؤٹ لائن موجودہ تھیم کے رنگ سے ہم آہنگ رہتی ہے۔"
        ],
        q: "<strong>ڈیزائن نوٹ:</strong> اپنی سہولت کے مطابق تھیم اور ڈارک یا لائٹ موڈ منتخب کر کے آرام دہ تجربہ حاصل کریں۔"
      },
      {
        h: "4. ہسٹری باکس، نیٹیو شیئر، 30 دن ریکوری اور بیک اپ کیسے کام کرتے ہیں",
        sub: "محفوظ ریکارڈز، پیج لنک شیئرنگ، 30 دن ریکوری اور JSON بیک اپ۔",
        p: [
          "جنریٹ یا محفوظ ہونے والے ریکارڈز Saved Terms & Conditions History میں آتے ہیں جہاں سرچ کر کے کسی بھی کارڈ پر کلک کر کے تفصیلات واپس لائی جا سکتی ہیں۔",
          "ہر کارڈ میں Preview، Code Copy، Share اور Delete بٹنز ہوتے ہیں؛ Share دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور پیسٹ کرنے پر اس ویب سائٹ پیج کا لنک شیئر ہوتا ہے۔",
          "ڈیلیٹ شدہ ریکارڈز 30 دن تک Recovery میں رہتے ہیں اور Backup سے JSON فائل ایکسپورٹ یا امپورٹ کی جا سکتی ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/free-disclaimer-generator-for-website.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Disclaimer Generator</a> بھی دستیاب ہے۔",
          "اس نظام سے پرانے ڈرافٹس دوبارہ استعمال کرنا اور محفوظ رکھنا آسان رہتا ہے۔"
        ],
        b: [
          "<strong>موبائل نیٹیو شیئر شیٹ:</strong> Share بٹن موبائل کا شیئر مینو کھولتا ہے اور پیسٹ کرنے پر ویب سائٹ پیج کا لنک شیئر ہوتا ہے۔",
          "<strong>30 دن کی ریکوری:</strong> ڈیلیٹ ہونے والے ریکارڈز 30 دن تک محفوظ رہتے ہیں اور واپس بحال کیے جا سکتے ہیں۔",
          "<strong>JSON بیک اپ اور ری اسٹور:</strong> JSON بیک اپ سے ریکارڈز محفوظ کریں اور ضرورت پڑنے پر امپورٹ کریں۔",
          "<strong>فوری سرچ اور لوڈ:</strong> سرچ سے ریکارڈ تلاش کریں اور کلک کر کے فارم میں لوڈ کریں۔"
        ],
        q: "<strong>تحفظ کا مشورہ:</strong> براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ رکھیں۔"
      },
      {
        h: "5. ریلیٹڈ ٹولز کارڈز، فوٹر اور 5 زبانوں کے گائیڈ کا استعمال",
        sub: "ساتھی ٹولز، سوشل آئیکنز، فوٹر اور پانچ زبانوں میں فوری ترجمہ۔",
        p: [
          "ہسٹری کے نیچے Explore More Free Tools میں سرچ بار اور Recent، Top، Ranking و Activity ٹیبز کے ساتھ ٹول کارڈز ملتے ہیں۔",
          "سب سے نیچے گول کناروں والا فوٹر ہے جس میں سوشل آئیکنز، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کی تفصیل موجود ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Contact Form Generator</a> سے رابطہ صفحہ بنایا جا سکتا ہے۔",
          "گائیڈ کے اوپر زبان کے ڈراپ ڈاؤن سے Roman، Roman Hindi، Only Hindi، Urdu اور English میں فوری تبدیلی ہوتی ہے۔",
          "تمام حصے ایک ساتھ تبدیل ہو کر قارئین کے لیے پڑھنا آسان بناتے ہیں۔"
        ],
        b: [
          "<strong>5 زبانوں میں فوری تبدیلی:</strong> ایک کلک میں Roman، Roman Hindi، Only Hindi، Urdu یا English منتخب کریں۔",
          "<strong>صرف ✦ بلٹس:</strong> تمام بلٹ پوائنٹس میں صرف ✦ کا نشان رکھا گیا ہے اور پرانے گرے بلٹس ہٹا دیے گئے ہیں۔",
          "<strong>لائن بائی لائن کوڈ:</strong> کاپی ہونے والا HTML کوڈ الگ الگ لائنوں میں رہتا ہے تاکہ ایڈیٹنگ آسان ہو۔",
          "<strong>مکمل سہولت ایک جگہ:</strong> جنریشن، پریویو، ہسٹری، ریکوری اور بیک اپ ایک ہی صفحے پر دستیاب ہیں۔"
        ],
        q: "<strong>آخری بات:</strong> اپنی شرائط تیار کر کے شائع کریں اور <a href=\"https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free About Us Page Generator</a> جیسے ٹولز سے فائدہ اٹھائیں۔"
      }
    ]
  };

  function renderSectionForLang(secIndex, langId) {
    var baseSec = EXPANDED_SECTIONS[secIndex];
    var data = baseSec;
    if (langId === "roman_hindi" && TRANSLATIONS.roman_hindi[secIndex]) {
      data = TRANSLATIONS.roman_hindi[secIndex];
    } else if (langId === "only_hindi" && TRANSLATIONS.only_hindi[secIndex]) {
      data = TRANSLATIONS.only_hindi[secIndex];
    } else if (langId === "en" && TRANSLATIONS.en[secIndex]) {
      data = TRANSLATIONS.en[secIndex];
    } else if (langId === "ur" && TRANSLATIONS.ur[secIndex]) {
      data = TRANSLATIONS.ur[secIndex];
    }
    return buildSectionHtml(data, langId === "roman", secIndex);
  }

  function applyLang(id) {
    var l = LANGS.find(function(x) { return x.id === id; }) || LANGS[0];
    var body = document.getElementById("vgArticleBody");
    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    if (body) {
      body.setAttribute("dir", l.dir);
      var chunks = [];
      for (var s = 0; s < EXPANDED_SECTIONS.length; s++) {
        chunks.push(renderSectionForLang(s, l.id));
      }
      body.innerHTML = chunks.join("\n");
    }
    if (title) {
      title.textContent = l.title;
      title.setAttribute("dir", l.dir);
    }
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
      try { return JSON.parse(localStorage.getItem("israr_tc_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_tc_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_tc_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_tc_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Saved Terms History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Saved Terms History!");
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
          a.download = "terms_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_TermsGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Saved Terms &amp; Conditions History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_TermsGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Terms & Conditions Generator PRO",
          backupType: "Saved Terms & Conditions History",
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
            alert("Saved Terms & Conditions History backup successfully imported and restored!");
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

/* THEME-MATCHED DROPDOWN ENHANCER (#countrySelect, #businessType) */
(function initThemeMatchedDropdowns() {
  var ids = ["countrySelect", "businessType"];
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

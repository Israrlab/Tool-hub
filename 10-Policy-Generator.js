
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

/* 4. COOKIES POLICY GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initCookiesPolicyGeneratorPro() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCookiesPolicyGeneratorPro);
    return;
  }

  var HISTORY_KEY = "israr_cookiespolicy_history_v2";
  var RECOVERY_KEY = "israr_cookiespolicy_recovery_v3";

  var websiteNameInput = document.getElementById("websiteName");
  var websiteUrlInput = document.getElementById("websiteUrl");
  var contactEmailInput = document.getElementById("contactEmail");
  var countrySelect = document.getElementById("country-select");
  var stateSelect = document.getElementById("state-select");
  var generateBtn = document.getElementById("generate-btn");
  var resultContainer = document.getElementById("result-container");
  var emptyState = document.getElementById("empty-state");
  var previewOutput = document.getElementById("cp-preview-output");
  var resultCode = document.getElementById("cp-result-code");
  var copyBtn = document.getElementById("cp-copy-btn");
  var fullPreviewBtn = document.getElementById("fullPreviewBtn");
  var saveHistoryBtn = document.getElementById("saveHistoryBtn");
  var showPreviewBtn = document.getElementById("show-preview-btn");
  var showCodeBtn = document.getElementById("show-code-btn");
  var historyList = document.getElementById("cookiespolicy-historyList");
  var historyCount = document.getElementById("history-count");
  var historySearchInput = document.getElementById("historySearchInput");
  var historyAllDeleteBtn = document.getElementById("historyAllDeleteBtn");
  var toastEl = document.getElementById("toast");

  var currentGeneratedPolicy = "";
  var currentPolicyPreviewDevice = "mobile";

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.bottom = "20px";
    setTimeout(function() { toastEl.style.bottom = "-100px"; }, 2200);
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

  var countryStateData = {
    "USA": ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"],
    "India": ["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"],
    "Canada": ["Alberta","British Columbia","Manitoba","New Brunswick","Newfoundland and Labrador","Nova Scotia","Ontario","Prince Edward Island","Quebec","Saskatchewan"],
    "Australia": ["New South Wales","Queensland","South Australia","Tasmania","Victoria","Western Australia"],
    "Germany": ["Baden-Württemberg","Bavaria","Berlin","Brandenburg","Bremen","Hamburg","Hesse","Lower Saxony","Mecklenburg-Vorpommern","North Rhine-Westphalia","Rhineland-Palatinate","Saarland","Saxony","Saxony-Anhalt","Schleswig-Holstein","Thuringia"],
    "United Kingdom": ["England","Scotland","Wales","Northern Ireland"],
    "Brazil": ["Acre","Alagoas","Amapá","Amazonas","Bahia","Ceará","Espírito Santo","Goiás","Maranhão","Mato Grosso","Mato Grosso do Sul","Minas Gerais","Pará","Paraíba","Paraná","Pernambuco","Piauí","Rio de Janeiro","Rio Grande do Norte","Rio Grande do Sul","Rondônia","Roraima","Santa Catarina","São Paulo","Sergipe","Tocantins"],
    "Pakistan": ["Azad Kashmir","Balochistan","Gilgit-Baltistan","Islamabad Capital Territory","Khyber Pakhtunkhwa","Punjab","Sindh"]
  };

  var allCountries = ["India","USA","United Kingdom","Canada","Australia","Germany","Brazil","Pakistan","Afghanistan","Albania","Algeria","Argentina","Austria","Bangladesh","Belgium","Chile","China","Colombia","Denmark","Egypt","Finland","France","Greece","Indonesia","Iran","Ireland","Israel","Italy","Japan","Kenya","Kuwait","Malaysia","Mexico","Nepal","Netherlands","New Zealand","Nigeria","Norway","Oman","Philippines","Poland","Portugal","Qatar","Russia","Saudi Arabia","Singapore","South Africa","South Korea","Spain","Sri Lanka","Sweden","Switzerland","Thailand","Turkey","Ukraine","United Arab Emirates","Vietnam"];

  function updateStateOptions() {
    if (!countrySelect || !stateSelect) return;
    var cVal = countrySelect.value;
    var states = countryStateData[cVal];
    stateSelect.innerHTML = '<option value="">Select State/Region</option>';
    if (states && states.length > 0) {
      states.forEach(function(s) {
        var o = document.createElement("option");
        o.value = s;
        o.textContent = s;
        if (cVal === "India" && s === "Uttar Pradesh") o.selected = true;
        stateSelect.appendChild(o);
      });
      stateSelect.disabled = false;
    } else {
      stateSelect.disabled = true;
    }
    stateSelect.dispatchEvent(new Event("change"));
  }

  if (countrySelect) {
    allCountries.forEach(function(c) {
      var opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      if (c === "India") opt.selected = true;
      countrySelect.appendChild(opt);
    });
    countrySelect.addEventListener("change", updateStateOptions);
    updateStateOptions();
  }

  function generatePolicyHTML(name, url, email, country, state) {
    var effectiveDate = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    var locationText = state ? (state + ", " + country) : country;
    var safeName = escapeHtml(name);
    var safeUrl = escapeHtml(url);
    var safeEmail = escapeHtml(email);
    var safeLoc = escapeHtml(locationText);
    var safeCountry = escapeHtml(country);

    var pStyle = "margin:0 0 6px 0;font-size:11px;line-height:1.5;color:#374151;";
    var h2Style = "font-size:12px;font-weight:800;color:#111827;border-bottom:1px solid #e5e7eb;padding-bottom:3px;margin:11px 0 5px 0;";
    var ulStyle = "padding-left:16px;margin:0 0 8px 0;font-size:11px;line-height:1.5;color:#374151;";
    var liStyle = "margin-bottom:3px;";
    var aStyle = "color:#2563eb;text-decoration:underline;word-break:break-all;";

    return (
      "<div class=\"cookies-policy-document\" style=\"font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:11.5px;line-height:1.5;color:#1f2937;width:100%;max-width:100%;margin:0 auto;padding:12px 14px;background:#ffffff;border-radius:8px;box-sizing:border-box;overflow-wrap:break-word;\">" +
      "<h1 style=\"border-bottom:1.5px solid #3882F6;padding-bottom:6px;text-align:center;font-size:14.5px;font-weight:800;color:#111827;margin:0 0 6px 0;line-height:1.3;\">Cookies Policy for " + safeName + "</h1>" +
      "<p style=\"text-align:center;font-size:10px;color:#6b7280;margin:0 0 10px 0;\"><strong>Last Updated:</strong> " + effectiveDate + "</p>" +
      "<p style=\"" + pStyle + "\">Welcome to " + safeName + " (<a href=\"" + safeUrl + "\" target=\"_blank\" style=\"" + aStyle + "\">" + safeUrl + "</a>).</p>" +
      "<p style=\"" + pStyle + "\">At " + safeName + ", we value the privacy, security, and trust of our visitors. This Cookies Policy explains how cookies and similar technologies may be used when you access, browse, or interact with our website.</p>" +
      "<p style=\"" + pStyle + "\">This policy provides information about what cookies are, why they are used, what types of cookies may be associated with our website, how third-party services may use cookies, and how visitors can manage their cookie preferences.</p>" +
      "<p style=\"" + pStyle + "\">By continuing to use our website, you acknowledge that you have read this policy. Where applicable, we will request the necessary consent before using non-essential cookies or similar technologies.</p>" +

      "<h2 style=\"" + h2Style + "\">1. Introduction</h2>" +
      "<p style=\"" + pStyle + "\">" + safeName + " is committed to providing visitors with a convenient, secure, and user-friendly website experience.</p>" +
      "<p style=\"" + pStyle + "\">We may use cookies and similar technologies to improve website performance, maintain essential functionality, understand how visitors interact with our content, remember certain preferences, and support advertising services.</p>" +
      "<p style=\"" + pStyle + "\">Cookies help us understand general browsing patterns and identify areas where our website experience may be improved.</p>" +
      "<p style=\"" + pStyle + "\">We aim to use these technologies responsibly and in accordance with applicable privacy and data protection requirements.</p>" +
      "<p style=\"" + pStyle + "\">This Cookies Policy should be read together with our Privacy Policy and other applicable website policies.</p>" +

      "<h2 style=\"" + h2Style + "\">2. What Are Cookies?</h2>" +
      "<p style=\"" + pStyle + "\">Cookies are small text files that websites may store on a visitors computer, smartphone, tablet, or other internet-enabled device.</p>" +
      "<p style=\"" + pStyle + "\">These files contain information that helps a website recognize a browser, remember certain settings, and provide specific website functionality.</p>" +
      "<p style=\"" + pStyle + "\">Cookies may perform different functions, depending on their purpose and configuration.</p>" +
      "<p style=\"" + pStyle + "\">For example, cookies may help websites:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Remember language and display preferences.</li>" +
      "<li style=\"" + liStyle + "\">Maintain certain website settings.</li>" +
      "<li style=\"" + liStyle + "\">Improve loading and browsing experiences.</li>" +
      "<li style=\"" + liStyle + "\">Understand general website traffic.</li>" +
      "<li style=\"" + liStyle + "\">Measure website performance.</li>" +
      "<li style=\"" + liStyle + "\">Support advertising and advertising measurement.</li>" +
      "<li style=\"" + liStyle + "\">Maintain security and prevent certain fraudulent activities.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Cookies generally do not function as standalone programs and cannot directly execute software on your device.</p>" +

      "<h2 style=\"" + h2Style + "\">3. Why Do We Use Cookies?</h2>" +
      "<p style=\"" + pStyle + "\">Cookies and similar technologies may be used on " + safeName + " for several purposes.</p>" +
      "<p style=\"" + pStyle + "\">Our main objectives include:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\"><strong>Website Functionality:</strong> Supporting the basic operation of website features and services.</li>" +
      "<li style=\"" + liStyle + "\"><strong>User Experience:</strong> Helping visitors enjoy a smoother and more convenient browsing experience.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Website Performance:</strong> Understanding technical performance and identifying possible improvements.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Traffic Analysis:</strong> Measuring general website traffic and understanding which pages receive visitor attention.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Advertising Services:</strong> Supporting advertisements delivered through advertising partners, including Google AdSense, where enabled.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Security:</strong> Helping maintain website reliability and protect against certain suspicious or unauthorized activities.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">We use these technologies according to their intended purposes and applicable requirements.</p>" +

      "<h2 style=\"" + h2Style + "\">4. Types of Cookies We May Use</h2>" +
      "<p style=\"" + pStyle + "\">Depending on the services and features enabled on our website, the following categories of cookies may be used.</p>" +
      "<p style=\"" + pStyle + "\"><strong>4.1 Essential Cookies</strong><br/>Essential cookies are important for the proper operation, security, and basic functionality of a website. They may support website navigation, security-related functions, and other necessary technical operations. These cookies are generally not used to create advertising profiles.</p>" +
      "<p style=\"" + pStyle + "\"><strong>4.2 Functional Cookies</strong><br/>Functional cookies help websites remember certain visitor preferences and settings. For example, they may help remember language preferences, display settings, or other available website preferences. These cookies can help provide a more consistent browsing experience.</p>" +
      "<p style=\"" + pStyle + "\"><strong>4.3 Analytics Cookies</strong><br/>Analytics cookies may be used to understand how visitors interact with our website. They can help collect general information about:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Website visits and traffic patterns.</li>" +
      "<li style=\"" + liStyle + "\">Frequently viewed pages.</li>" +
      "<li style=\"" + liStyle + "\">Visitor navigation behavior.</li>" +
      "<li style=\"" + liStyle + "\">Website performance.</li>" +
      "<li style=\"" + liStyle + "\">Technical errors and usability issues.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">If Google Analytics or another analytics service is enabled, that service may use cookies and similar technologies according to its own privacy practices.</p>" +
      "<p style=\"" + pStyle + "\"><strong>4.4 Advertising Cookies</strong><br/>Advertising cookies may be used by Google AdSense and other advertising partners. These cookies may help advertising providers display advertisements, measure advertising performance, manage advertising frequency, and provide relevant advertising experiences. Depending on the visitors preferences, location, and applicable consent requirements, advertisements may be personalized or non-personalized.</p>" +
      "<p style=\"" + pStyle + "\"><strong>4.5 Performance Cookies</strong><br/>Performance-related cookies and similar technologies may help evaluate how efficiently website pages and features operate. They may assist in identifying technical problems, improving page responsiveness, and maintaining a reliable browsing experience.</p>" +

      "<h2 style=\"" + h2Style + "\">5. Google AdSense and Advertising Technologies</h2>" +
      "<p style=\"" + pStyle + "\">" + safeName + " may use Google AdSense to display advertisements to visitors.</p>" +
      "<p style=\"" + pStyle + "\">Google and its advertising partners may use cookies, web beacons, IP addresses, and similar technologies to support advertising-related activities.</p>" +
      "<p style=\"" + pStyle + "\">These activities may include:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Displaying advertisements on our website.</li>" +
      "<li style=\"" + liStyle + "\">Measuring advertisement impressions and performance.</li>" +
      "<li style=\"" + liStyle + "\">Limiting repeated display of the same advertisements.</li>" +
      "<li style=\"" + liStyle + "\">Detecting invalid advertising activity.</li>" +
      "<li style=\"" + liStyle + "\">Providing personalized or non-personalized advertisements, depending on applicable settings and consent.</li>" +
      "<li style=\"" + liStyle + "\">Improving advertising services and measuring their effectiveness.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Third-party advertising providers, including Google, may collect or receive certain information through their technologies when visitors interact with websites displaying their advertisements.</p>" +
      "<p style=\"" + pStyle + "\">We do not independently control all technologies or data practices used by third-party advertising providers.</p>" +
      "<p style=\"" + pStyle + "\">For more information about Googles advertising and data practices, please visit: <a href=\"https://policies.google.com/technologies/partner-sites\" target=\"_blank\" style=\"" + aStyle + "\">https://policies.google.com/technologies/partner-sites</a></p>" +

      "<h2 style=\"" + h2Style + "\">6. Third-Party Cookies and External Services</h2>" +
      "<p style=\"" + pStyle + "\">Our website may contain services, features, or technologies provided by third parties.</p>" +
      "<p style=\"" + pStyle + "\">These may include advertising networks, analytics providers, website-related services, and other external platforms.</p>" +
      "<p style=\"" + pStyle + "\">Such third parties may use their own cookies and similar technologies when their services are activated or accessed.</p>" +
      "<p style=\"" + pStyle + "\">Each third-party provider is responsible for its own privacy practices, cookie policies, and data handling procedures.</p>" +
      "<p style=\"" + pStyle + "\">We recommend that visitors review the privacy and cookie policies of relevant third-party providers to understand how their information may be handled.</p>" +
      "<p style=\"" + pStyle + "\">" + safeName + " does not guarantee or control the availability, functionality, or privacy practices of external services.</p>" +

      "<h2 style=\"" + h2Style + "\">7. Google Analytics and Website Traffic Measurement</h2>" +
      "<p style=\"" + pStyle + "\">If Google Analytics or another analytics service is enabled on our website, it may collect certain technical and usage-related information.</p>" +
      "<p style=\"" + pStyle + "\">This information may include:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Pages visited.</li>" +
      "<li style=\"" + liStyle + "\">Approximate geographical information.</li>" +
      "<li style=\"" + liStyle + "\">Browser and device information.</li>" +
      "<li style=\"" + liStyle + "\">Referral sources.</li>" +
      "<li style=\"" + liStyle + "\">Time spent on website pages.</li>" +
      "<li style=\"" + liStyle + "\">General interaction and navigation patterns.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Analytics information may help us understand website performance and improve the quality of our content and services.</p>" +
      "<p style=\"" + pStyle + "\">The information collected through these services is subject to the relevant providers privacy policies and settings.</p>" +
      "<p style=\"" + pStyle + "\">For more information about Google Analytics, visit: <a href=\"https://policies.google.com/privacy\" target=\"_blank\" style=\"" + aStyle + "\">https://policies.google.com/privacy</a></p>" +

      "<h2 style=\"" + h2Style + "\">8. How to Manage or Disable Cookies</h2>" +
      "<p style=\"" + pStyle + "\">Visitors have the ability to manage cookies through the settings available in their internet browsers.</p>" +
      "<p style=\"" + pStyle + "\">Most modern browsers provide options to view, delete, block, or restrict cookies.</p>" +
      "<p style=\"" + pStyle + "\">Depending on your browser, you may be able to:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">View cookies stored on your device.</li>" +
      "<li style=\"" + liStyle + "\">Delete existing cookies.</li>" +
      "<li style=\"" + liStyle + "\">Block cookies from specific websites.</li>" +
      "<li style=\"" + liStyle + "\">Restrict third-party cookies.</li>" +
      "<li style=\"" + liStyle + "\">Disable cookies completely.</li>" +
      "<li style=\"" + liStyle + "\">Receive notifications when websites attempt to store cookies.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Please remember that disabling certain cookies may affect website functionality and may prevent some features from operating as intended.</p>" +
      "<p style=\"" + pStyle + "\">For the best browsing experience, we recommend reviewing your browsers cookie settings before making changes.</p>" +

      "<h2 style=\"" + h2Style + "\">9. Cookie Consent and Visitor Preferences</h2>" +
      "<p style=\"" + pStyle + "\">Where required by applicable laws, we aim to provide appropriate information and choices regarding the use of non-essential cookies and similar technologies.</p>" +
      "<p style=\"" + pStyle + "\">Visitors may be provided with cookie preference options such as:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\"><strong>Accept:</strong> Allows the categories of cookies described in the consent interface, subject to applicable requirements.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Reject:</strong> Declines non-essential cookies where this option is required and available.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Customize:</strong> Allows visitors to manage available cookie categories according to their preferences.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Essential technologies necessary for basic website functionality may continue to operate where legally permitted.</p>" +
      "<p style=\"" + pStyle + "\">Cookie preferences should be handled through an appropriate consent mechanism wherever required.</p>" +
      "<p style=\"" + pStyle + "\">Please note that the availability of these controls depends on the cookie consent solution implemented on our website.</p>" +

      "<h2 style=\"" + h2Style + "\">10. Personalized and Non-Personalized Advertising Choices</h2>" +
      "<p style=\"" + pStyle + "\">Advertising displayed on " + safeName + " may be personalized or non-personalized, depending on the advertising services used, visitor preferences, location, and applicable legal requirements.</p>" +
      "<p style=\"" + pStyle + "\">Personalized advertising may use information associated with browsing activity to provide advertisements that are more relevant to visitors.</p>" +
      "<p style=\"" + pStyle + "\">Visitors can review or manage their Google advertising preferences through: <a href=\"https://adssettings.google.com/\" target=\"_blank\" style=\"" + aStyle + "\">https://adssettings.google.com/</a></p>" +
      "<p style=\"" + pStyle + "\">Visitors can also learn more about advertising industry choices through: <a href=\"https://www.aboutads.info/\" target=\"_blank\" style=\"" + aStyle + "\">https://www.aboutads.info/</a></p>" +
      "<p style=\"" + pStyle + "\">Choosing to opt out of personalized advertising does not necessarily remove all advertisements. Visitors may continue to see non-personalized or contextual advertisements.</p>" +

      "<h2 style=\"" + h2Style + "\">11. Data Retention and Cookie Expiration</h2>" +
      "<p style=\"" + pStyle + "\">Cookies may remain on a visitors device for different periods depending on their type, purpose, and configuration.</p>" +
      "<p style=\"" + pStyle + "\">There are generally two main types:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\"><strong>Session Cookies:</strong> These cookies are temporary and are generally removed when the browser session ends.</li>" +
      "<li style=\"" + liStyle + "\"><strong>Persistent Cookies:</strong> These cookies remain on a device until they expire or are manually deleted.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">The retention period of third-party cookies is determined by the relevant service provider.</p>" +
      "<p style=\"" + pStyle + "\">Visitors can delete stored cookies at any time through their browser settings.</p>" +

      "<h2 style=\"" + h2Style + "\">12. Information Collected Through Cookies</h2>" +
      "<p style=\"" + pStyle + "\">Depending on the technologies enabled and the visitors consent choices, cookies and similar technologies may be associated with certain technical or browsing-related information.</p>" +
      "<p style=\"" + pStyle + "\">This may include:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Browser type and version.</li>" +
      "<li style=\"" + liStyle + "\">Device and operating system information.</li>" +
      "<li style=\"" + liStyle + "\">Website pages visited.</li>" +
      "<li style=\"" + liStyle + "\">Approximate location information.</li>" +
      "<li style=\"" + liStyle + "\">Referring website information.</li>" +
      "<li style=\"" + liStyle + "\">Date and time of website visits.</li>" +
      "<li style=\"" + liStyle + "\">General website interaction information.</li>" +
      "<li style=\"" + liStyle + "\">Cookie preferences and technical identifiers.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">The specific information collected depends on the services being used and their individual configurations. We do not claim that every category of information listed above is collected from every visitor.</p>" +

      "<h2 style=\"" + h2Style + "\">13. Data Protection and Security</h2>" +
      "<p style=\"" + pStyle + "\">We value the protection of information associated with visitors to our website.</p>" +
      "<p style=\"" + pStyle + "\">We aim to maintain appropriate website practices and reasonable technical measures to support website security and protect against unauthorized access, misuse, and certain security risks.</p>" +
      "<p style=\"" + pStyle + "\">However, no website, internet connection, or electronic storage method can be guaranteed to be completely secure. Visitors should exercise reasonable care when browsing websites and sharing information online.</p>" +

      "<h2 style=\"" + h2Style + "\">14. International Data Processing</h2>" +
      "<p style=\"" + pStyle + "\">Some third-party services used by websites may process information through servers or service providers located in different countries.</p>" +
      "<p style=\"" + pStyle + "\">Where applicable, information associated with cookies and similar technologies may be processed outside the visitors country of residence.</p>" +
      "<p style=\"" + pStyle + "\">Such processing is subject to the relevant service providers policies and applicable legal requirements. We encourage visitors to review the privacy policies of third-party providers for further information.</p>" +

      "<h2 style=\"" + h2Style + "\">15. Childrens Privacy</h2>" +
      "<p style=\"" + pStyle + "\">" + safeName + " is committed to respecting childrens privacy and applicable child protection requirements.</p>" +
      "<p style=\"" + pStyle + "\">Our website does not knowingly seek to collect personal information from children in violation of applicable laws.</p>" +
      "<p style=\"" + pStyle + "\">Parents and legal guardians are encouraged to supervise childrens internet activities and browsing behavior. If a parent or guardian believes that information relating to a child has been collected through our website inappropriately, they may contact us so that the matter can be reviewed.</p>" +

      "<h2 style=\"" + h2Style + "\">16. External Links and Third-Party Websites</h2>" +
      "<p style=\"" + pStyle + "\">Our website may contain links to external websites, services, or online platforms.</p>" +
      "<p style=\"" + pStyle + "\">When visitors click these links, they may be redirected to websites that operate independently of " + safeName + ".</p>" +
      "<p style=\"" + pStyle + "\">We are not responsible for the cookie practices, privacy policies, security measures, or content of external websites. Visitors should review the relevant policies of external websites before using their services or providing personal information.</p>" +

      "<h2 style=\"" + h2Style + "\">17. Your Privacy Choices and Rights</h2>" +
      "<p style=\"" + pStyle + "\">Depending on applicable laws, visitors may have certain rights and choices regarding their personal information and the use of cookies or similar technologies.</p>" +
      "<p style=\"" + pStyle + "\">These may include:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">Requesting information about relevant data processing.</li>" +
      "<li style=\"" + liStyle + "\">Managing available cookie preferences.</li>" +
      "<li style=\"" + liStyle + "\">Withdrawing consent where applicable.</li>" +
      "<li style=\"" + liStyle + "\">Requesting correction or deletion of personal information where legally available.</li>" +
      "<li style=\"" + liStyle + "\">Raising privacy-related questions or concerns.</li>" +
      "<li style=\"" + liStyle + "\">Submitting a privacy-related request through our contact email.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">The availability and scope of these rights depend on applicable legal requirements and the circumstances of the request.</p>" +

      "<h2 style=\"" + h2Style + "\">18. Changes to This Cookies Policy</h2>" +
      "<p style=\"" + pStyle + "\">We reserve the right to modify, update, or revise this Cookies Policy whenever necessary.</p>" +
      "<p style=\"" + pStyle + "\">Changes may be made to reflect:</p>" +
      "<ul style=\"" + ulStyle + "\">" +
      "<li style=\"" + liStyle + "\">New website features or functionality.</li>" +
      "<li style=\"" + liStyle + "\">Changes in advertising or analytics services.</li>" +
      "<li style=\"" + liStyle + "\">Updates to cookie technologies.</li>" +
      "<li style=\"" + liStyle + "\">Changes in applicable privacy laws.</li>" +
      "<li style=\"" + liStyle + "\">Improvements in our privacy and security practices.</li>" +
      "</ul>" +
      "<p style=\"" + pStyle + "\">Whenever this policy is updated, the revised version will be published on this page along with an updated Last Updated date. Visitors are encouraged to review this page periodically to stay informed about our cookie practices.</p>" +

      "<h2 style=\"" + h2Style + "\">19. Governing Law and Legal Compliance</h2>" +
      "<p style=\"" + pStyle + "\">This Cookies Policy shall be governed by and interpreted in accordance with the applicable laws of " + safeLoc + ".</p>" +
      "<p style=\"" + pStyle + "\">We aim to follow relevant privacy and data protection requirements applicable in " + safeCountry + ", and nothing in this policy is intended to limit any rights that visitors may have under applicable laws.</p>" +

      "<h2 style=\"" + h2Style + "\">20. Contact Us</h2>" +
      "<p style=\"" + pStyle + "\">We value your questions, feedback, and concerns regarding privacy and cookies. If you need clarification about this Cookies Policy or wish to submit a privacy-related request, you can contact us using the following details:</p>" +
      "<p style=\"" + pStyle + "\">Website: <a href=\"" + safeUrl + "\" target=\"_blank\" style=\"" + aStyle + "\">" + safeUrl + "</a><br/>" +
      "Website Name: " + safeName + "<br/>" +
      "Email Address: <a href=\"mailto:" + safeEmail + "\" style=\"" + aStyle + "\">" + safeEmail + "</a></p>" +
      "<p style=\"" + pStyle + "\">We will make reasonable efforts to review and respond to relevant inquiries.</p>" +

      "<h2 style=\"" + h2Style + "\">21. Final Statement</h2>" +
      "<p style=\"" + pStyle + "\">At " + safeName + ", we believe that transparency, visitor privacy, and responsible website practices are important for building trust.</p>" +
      "<p style=\"" + pStyle + "\">We are committed to providing visitors with clear information about the use of cookies and similar technologies and helping them understand the available privacy choices.</p>" +
      "<p style=\"" + pStyle + "\">By visiting " + safeName + ", you can review this policy to understand how cookies may be used and how you can manage your preferences.</p>" +
      "<p style=\"margin:0;font-size:11px;font-weight:700;color:#111827;line-height:1.5;\">Thank you for visiting " + safeName + ". We appreciate your trust and support!</p>" +
      "</div>"
    );
  }

  function renderOutputDoc(docHtml) {
    currentGeneratedPolicy = docHtml;
    var fullDoc = "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Cookies Policy</title></head><body style=\"margin:0;padding:10px;background:#f5f7fa;\">" + docHtml + "</body></html>";
    if (resultCode) resultCode.value = docHtml.trim();
    if (previewOutput) previewOutput.srcdoc = fullDoc;
    if (resultContainer) resultContainer.style.display = "flex";
    if (emptyState) emptyState.style.display = "none";
  }

  function showPreviewMode() {
    if (previewOutput) previewOutput.style.display = "block";
    var cv = document.getElementById("code-view");
    if (cv) cv.style.display = "none";
    if (showPreviewBtn) showPreviewBtn.classList.add("active");
    if (showCodeBtn) showCodeBtn.classList.remove("active");
  }

  function showCodeMode() {
    if (previewOutput) previewOutput.style.display = "none";
    var cv = document.getElementById("code-view");
    if (cv) cv.style.display = "block";
    if (showCodeBtn) showCodeBtn.classList.add("active");
    if (showPreviewBtn) showPreviewBtn.classList.remove("active");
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

  function savePolicyToHistory(notifyUser) {
    if (!resultCode || !resultCode.value) return false;
    var item = {
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
      title: (websiteNameInput && websiteNameInput.value.trim()) || "Cookies Policy",
      websiteName: websiteNameInput ? websiteNameInput.value.trim() : "Israr Tool Zone",
      websiteUrl: websiteUrlInput ? websiteUrlInput.value.trim() : "",
      contactEmail: contactEmailInput ? contactEmailInput.value.trim() : "",
      country: countrySelect ? countrySelect.value : "India",
      state: stateSelect ? stateSelect.value : "",
      code: resultCode.value,
      timestamp: Date.now()
    };
    var hist = readHist();
    hist.unshift(item);
    if (hist.length > 200) hist = hist.slice(0, 200);
    writeHist(hist);
    renderHistory();
    if (notifyUser) showToast("Saved to history ✓");
    return true;
  }

  if (generateBtn) {
    generateBtn.addEventListener("click", function() {
      var name = websiteNameInput ? websiteNameInput.value.trim() : "";
      var url = websiteUrlInput ? websiteUrlInput.value.trim() : "";
      var email = contactEmailInput ? contactEmailInput.value.trim() : "";
      var country = countrySelect ? countrySelect.value : "";
      var stateVal = stateSelect ? stateSelect.value : "";

      if (!name || !url || !email || !country) {
        alert("Please fill website name, URL, email, and country.");
        return;
      }

      var btnText = generateBtn.querySelector(".cp-btn-text");
      var progCircle = generateBtn.querySelector(".cp-progress-circle");
      var progNum = generateBtn.querySelector(".cp-progress-number");
      var ring = progCircle ? progCircle.querySelector(".cp-progress-ring__circle") : null;
      var circ = ring ? 2 * Math.PI * ring.r.baseVal.value : 0;

      if (ring) {
        ring.style.strokeDasharray = circ + " " + circ;
        ring.style.strokeDashoffset = String(circ);
        ring.style.animation = "spin 0.65s linear infinite";
      }
      if (btnText) btnText.style.display = "none";
      if (progCircle) progCircle.style.display = "flex";
      generateBtn.disabled = true;

      var count = 1;
      if (progNum) progNum.textContent = "1";
      var stepMs = Math.round(2000 / 99);
      var timer = setInterval(function() {
        if (progNum) progNum.textContent = String(count);
        if (ring) ring.style.strokeDashoffset = String(circ - (count / 99) * circ);
        if (count >= 99) {
          clearInterval(timer);
          if (ring) ring.style.animation = "";
          var docHtml = generatePolicyHTML(name, url, email, country, stateVal);
          renderOutputDoc(docHtml);
          showPreviewMode();
          if (btnText) btnText.style.display = "inline";
          if (progCircle) progCircle.style.display = "none";
          generateBtn.disabled = false;
          savePolicyToHistory(false);
          addUserActivity("Generated Cookies Policy", name, "");
          showToast("Cookies Policy generated ✓");
        } else {
          count += 1;
        }
      }, stepMs);
    });
  }

  if (showPreviewBtn) showPreviewBtn.addEventListener("click", showPreviewMode);
  if (showCodeBtn) showCodeBtn.addEventListener("click", showCodeMode);

  if (copyBtn) {
    copyBtn.addEventListener("click", function() {
      if (!resultCode || !resultCode.value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(resultCode.value).catch(function() {});
      }
      showToast("HTML code copied ✓");
    });
  }

  if (saveHistoryBtn) {
    saveHistoryBtn.addEventListener("click", function() {
      if (!resultCode || !resultCode.value) {
        showToast("Generate policy first");
        return;
      }
      savePolicyToHistory(true);
    });
  }

  function triggerFullPreviewFromCurrent() {
    var rawCode = (resultCode && resultCode.value && resultCode.value.trim()) ? resultCode.value.trim() : currentGeneratedPolicy;
    if (!rawCode) {
      var name = (websiteNameInput && websiteNameInput.value.trim()) || "Israr Tool Zone";
      var url = (websiteUrlInput && websiteUrlInput.value.trim()) || "https://isrartoolzone.blogspot.com/";
      var email = (contactEmailInput && contactEmailInput.value.trim()) || "support@technoisrar.in";
      var country = (countrySelect && countrySelect.value) || "India";
      var stateVal = (stateSelect && stateSelect.value) || "";
      rawCode = generatePolicyHTML(name, url, email, country, stateVal);
      renderOutputDoc(rawCode);
      showPreviewMode();
    }
    openFullPreviewModal({
      title: (websiteNameInput && websiteNameInput.value.trim()) || "Cookies Policy",
      code: rawCode
    });
  }

  if (fullPreviewBtn) {
    fullPreviewBtn.addEventListener("click", function(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      triggerFullPreviewFromCurrent();
    });
  }

  document.addEventListener("click", function(ev) {
    var tgt = ev.target && ev.target.closest ? ev.target.closest("#fullPreviewBtn") : null;
    if (tgt) {
      ev.preventDefault();
      ev.stopPropagation();
      triggerFullPreviewFromCurrent();
    }
  });

  function openFullPreviewModal(item) {
    var subPage = document.getElementById("subPageView");
    var subPageTitle = document.getElementById("subPageTitle");
    var subPageActionButtons = document.getElementById("subPageActionButtons");
    var subPageContentBody = document.getElementById("subPageContentBody");
    var mainApp = document.getElementById("mainAppContainer");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;

    subPageTitle.innerHTML = '<i class="fas fa-expand"></i> Full Page Preview';
    subPageActionButtons.className = "sec-actions";
    subPageActionButtons.innerHTML = '<button type="button" class="sec-btn danger" id="cpCloseFullBtn">✕ Close</button>';

    var fullPageHtml =
      "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>" +
      escapeHtml(item.title || "Cookies Policy") +
      "</title><style>*{box-sizing:border-box}html,body{margin:0;padding:0;width:100%;min-height:100%;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;font-size:11.5px;line-height:1.52;overflow-x:hidden}.cookies-policy-document{width:100%!important;max-width:100%!important;margin:0!important;border-radius:0!important;box-shadow:none!important}</style></head><body>" +
      (item.code || "") + "</body></html>";

    subPageContentBody.innerHTML =
      '<div style="width:100%;flex:1;display:flex;flex-direction:column;min-height:0;">' +
        '<iframe id="cpModalPreviewIframe" title="Full cookies policy page" style="display:block;width:100%;flex:1;min-height:calc(100vh - 82px);border:1.5px solid var(--border);border-radius:12px;background:#ffffff;" scrolling="yes"></iframe>' +
      "</div>";

    var iframeEl = document.getElementById("cpModalPreviewIframe");
    if (iframeEl) {
      iframeEl.srcdoc = fullPageHtml;
      iframeEl.onload = function() {
        try {
          var docH = iframeEl.contentDocument && iframeEl.contentDocument.body ? iframeEl.contentDocument.body.scrollHeight : 0;
          var minH = Math.max(window.innerHeight - 82, 420);
          var targetH = Math.max(minH, docH + 16);
          iframeEl.style.height = targetH + "px";
        } catch (e) {}
      };
    }

    if (mainApp) mainApp.style.display = "none";
    subPage.style.display = "flex";

    document.getElementById("cpCloseFullBtn").onclick = function() {
      subPage.style.display = "none";
      if (mainApp) mainApp.style.display = "";
    };
  }

  function getWebsitePageShareUrl(item) {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
    var enteredUrl = String((item && item.websiteUrl) || "").trim();
    if (/^https?:\/\//i.test(enteredUrl)) return enteredUrl;
    return "https://isrartoolzone.blogspot.com/p/cookies-policy-generator-free-gdpr.html";
  }

  function shareHistoryCookiesPolicy(item) {
    var targetUrl = getWebsitePageShareUrl(item);
    if (navigator.share) {
      navigator.share({
        title: document.title || "Israr Tool Zone Cookies Policy Generator PRO",
        text: targetUrl,
        url: targetUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(targetUrl).catch(function() {});
          showToast("Website link copied ✓");
        }
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(targetUrl).catch(function() {});
      showToast("Website link copied ✓");
    }
  }

  function loadHistoryToTool(item) {
    if (websiteNameInput) websiteNameInput.value = item.websiteName || "";
    if (websiteUrlInput) websiteUrlInput.value = item.websiteUrl || "";
    if (contactEmailInput) contactEmailInput.value = item.contactEmail || "";
    if (item.country && countrySelect) {
      countrySelect.value = item.country;
      countrySelect.dispatchEvent(new Event("change"));
      if (item.state && stateSelect) {
        stateSelect.value = item.state;
        stateSelect.dispatchEvent(new Event("change"));
      }
    }
    var docHtml = item.code || generatePolicyHTML(item.websiteName, item.websiteUrl, item.contactEmail, item.country, item.state);
    renderOutputDoc(docHtml);
    showPreviewMode();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded policy ✓");
  }

  function deleteHistoryItemToRecovery(item) {
    if (!confirm("Delete this policy? It will move to Recovery.")) return;
    var rec = readRec();
    rec.unshift({
      id: item.id || String(Date.now()),
      title: item.title || item.websiteName || "Cookies Policy",
      text: item.title || item.websiteName || "Cookies Policy",
      websiteName: item.websiteName,
      websiteUrl: item.websiteUrl,
      contactEmail: item.contactEmail,
      country: item.country,
      state: item.state,
      code: item.code,
      timestamp: Date.now()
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
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\\\$&");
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
      return String(item.title || "").toLowerCase().includes(q) ||
             String(item.websiteUrl || "").toLowerCase().includes(q) ||
             String(item.country || "").toLowerCase().includes(q);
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
      var locText = item.state ? (item.state + ", " + (item.country || "")) : (item.country || "");

      div.innerHTML =
        '<div class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightHist(item.title || item.websiteName || "Cookies Policy", q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dateFormatted) + "</div>" +
        "</div>" +
        '<div class="cp-hist-sub">URL: <strong>' + highlightHist(item.websiteUrl || "", q) + "</strong> · " + highlightHist(locText, q) + "</div>" +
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
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(item.code || "").catch(function() {});
        }
        showToast("Policy HTML copied ✓");
      });
      div.querySelector("[data-share]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        shareHistoryCookiesPolicy(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        deleteHistoryItemToRecovery(item);
      });
      historyList.appendChild(div);
    });
  }
  window.renderHistoryList = renderHistory;

  if (historySearchInput) {
    historySearchInput.addEventListener("input", renderHistory);
  }
  if (historyAllDeleteBtn) {
    historyAllDeleteBtn.addEventListener("click", function() {
      var hist = readHist();
      if (!hist.length) return;
      if (!confirm("Delete ALL saved cookies policies? Items will move to Recovery.")) return;
      var rec = readRec();
      var moved = hist.map(function(item) {
        return {
          id: item.id || String(Date.now() + Math.random()),
          title: item.title || item.websiteName || "Cookies Policy",
          text: item.title || item.websiteName || "Cookies Policy",
          websiteName: item.websiteName,
          websiteUrl: item.websiteUrl,
          contactEmail: item.contactEmail,
          country: item.country,
          state: item.state,
          code: item.code,
          timestamp: Date.now()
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

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Cookies Policy Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Cookies Policy Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Cookies Policy Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Cookies Policy Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Cookies Policy Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "हर वेबसाइट, ब्लॉग या ऑनलाइन स्टोर के लिए एक क्लियर और कम्प्लायंट कुकीज़ पॉलिसी होना बहुत ज़रूरी होता है. जब विज़िटर्स साइट पर आते हैं तो कुकीज़ और एनालिटिक्स स्क्रिप्ट्स का सही डिस्क्लोज़र देना प्राइवेसी और ट्रस्ट दोनों के लिए अहम है. बिना किसी झंझट के ब्राउज़र में क्लीन HTML कुकीज़ पॉलिसी बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Cookies Policy Generator PRO</strong> बनाया गया है.",
    "प्रत्येक वेबसाइट, ब्लॉग या ऑनलाइन स्टोर के लिए एक स्पष्ट और अनुपालनपूर्ण कुकीज़ नीति होना अत्यंत आवश्यक होता है। जब आगंतुक साइट पर आते हैं तो कुकीज़ और एनालिटिक्स स्क्रिप्ट का सही विवरण देना गोपनीयता और विश्वास दोनों के लिए महत्वपूर्ण है। बिना किसी जटिलता के ब्राउज़र में स्वच्छ HTML कुकीज़ नीति बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Cookies Policy Generator PRO</strong> बनाया गया है।",
    "Publishing a transparent cookies policy helps websites and blogs communicate essential, analytics, and advertising cookie usage clearly. To generate clean, ready-to-paste HTML policy pages right in your browser, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Cookies Policy Generator PRO</strong>.",
    "ہر ویب سائٹ اور بلاگ کے لیے کوکیز پالیسی کا واضح بیان ضروری ہوتا ہے، اسی سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Cookies Policy Generator PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. Cookies Policy Generator PRO क्या है और Compliant HTML Policy कैसे बनती है?",
    "1. Cookies Policy Generator PRO क्या है और अनुपालनपूर्ण HTML नीति कैसे बनती है?",
    "1. What Is Cookies Policy Generator PRO and How Is Compliant HTML Policy Generated?",
    "1. Cookies Policy Generator PRO کیا ہے اور HTML پالیسی کیسے بنتی ہے؟"
  ],
  [
    "वेबसाइट नेम, URL, कॉन्टैक्ट ईमेल और कंट्री/स्टेट डालते ही यह टूल स्ट्रक्चर्ड सेक्शन्स के साथ रेडी-टू-यूज़ HTML कुकीज़ पॉलिसी तैयार करता है. हमारा यह एडवांस्ड <strong>Cookies Policy Generator PRO</strong> लाइव प्रीव्यू, HTML कोड व्यू और मल्टी-डिवाइस फ़ुल प्रीव्यू भी देता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "वेबसाइट नाम, URL, संपर्क ईमेल और देश/राज्य डालते ही यह टूल सुव्यवस्थित अनुभागों के साथ तैयार HTML कुकीज़ नीति बनाता है। हमारा यह उन्नत <strong>Cookies Policy Generator PRO</strong> लाइव प्रीव्यू, HTML कोड व्यू और मल्टी-डिवाइस पूर्ण प्रीव्यू भी प्रदान करता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Entering your site name, URL, contact email, and country/state produces a structured HTML cookies policy with live preview, code view, and full-screen device inspection — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available for stylish text shadows.",
    "ویب سائٹ کا نام، URL، ای میل اور ملک/ریاست درج کرتے ہی تیار شدہ HTML کوکیز پالیسی بنتی ہے، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जेनरेटेड पॉलिसी में इंट्रोडक्शन, व्हाट आर कुकीज़, टाइप्स ऑफ़ कुकीज़ यूज़्ड, गवर्निंग लॉ और कॉन्टैक्ट डिटेल्स ऑटोमैटिकली शामिल होते हैं.",
    "उत्पन्न नीति में परिचय, कुकीज़ क्या हैं, उपयोग की जाने वाली कुकीज़ के प्रकार, लागू क़ानून और संपर्क विवरण स्वतः शामिल होते हैं।",
    "Generated output covers introduction, cookie definitions, cookie categories, governing jurisdiction, and contact details automatically.",
    "تیار شدہ پالیسی میں تعارف، کوکیز کی اقسام، متعلقہ قانون اور رابطے کی تفصیل خود بخود شامل ہوتی ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप <strong>Live Preview</strong> और <strong>HTML Code</strong> टैब्स के बीच स्विच करके विज़ुअल लेआउट और रॉ HTML दोनों देख सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप <strong>Live Preview</strong> और <strong>HTML Code</strong> टैब के बीच स्विच करके विज़ुअल लेआउट और HTML कोड दोनों देख सकते हैं।",
    "Following workflow 1.1, switch between <strong>Live Preview</strong> and <strong>HTML Code</strong> tabs to inspect rendered styling and raw HTML markup.",
    "ورک فلو 1.1 کے مطابق <strong>Live Preview</strong> اور <strong>HTML Code</strong> ٹیبز کے درمیان سوئچ کر کے دونوں نظارے دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ <strong>Full Preview</strong> दबाने पर मोबाइल, टैबलेट, डेस्कटॉप और PC व्यूज़ में पॉलिसी का रिस्पॉन्सिव लुक चेक किया जा सकता है.",
    "कार्यप्रवाह 1.2 के अनुसार <strong>Full Preview</strong> दबाने पर मोबाइल, टैबलेट, डेस्कटॉप और PC दृश्य में नीति का रिस्पॉन्सिव रूप देखा जा सकता है।",
    "Following workflow 1.2, tap <strong>Full Preview</strong> to test how your policy adapts across Mobile, Tablet, Desktop, and PC viewports.",
    "ورک فلو 1.2 کے مطابق <strong>Full Preview</strong> دبا کر موبائل، ٹیبلیٹ، ڈیسک ٹاپ اور PC ویوز میں جائزہ لیں۔"
  ],
  [
    "<strong>कंट्री और स्टेट सिलेक्टर:</strong> देश और राज्य के हिसाब से गवर्निंग लॉ सेक्शन ऑटोमैटिकली अपडेट होता है.",
    "<strong>देश और राज्य चयनकर्ता:</strong> देश और राज्य के अनुसार लागू क़ानून अनुभाग स्वतः अपडेट होता है।",
    "<strong>Country &amp; State Selector:</strong> Updates the governing jurisdiction clause automatically based on your chosen location.",
    "<strong>ملک اور ریاست کا انتخاب:</strong> منتخب ملک اور ریاست کے مطابق قانونی حصہ خود بخود اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "<strong>लाइव प्रीव्यू और HTML कोड व्यू:</strong> एक टैप में फ़ॉर्मेटेड पेज और ब्लॉगर/वर्डप्रेस रेडी HTML कोड देखें.",
    "<strong>लाइव प्रीव्यू और HTML कोड दृश्य:</strong> एक टैप में फ़ॉर्मेटेड पृष्ठ और ब्लॉगर/वर्डप्रेस के लिए तैयार HTML कोड देखें।",
    "<strong>Live Preview &amp; HTML Code View:</strong> Toggle between styled page preview and copy-ready HTML code in one click.",
    "<strong>لائیو پریویو اور HTML کوڈ:</strong> ایک کلک میں فارمیٹڈ صفحہ اور HTML کوڈ دیکھیں۔"
  ],
  [
    "<strong>मल्टी-डिवाइस फ़ुल प्रीव्यू:</strong> मोबाइल, टैबलेट, डेस्कटॉप और PC फ़्रेम्स के साथ फ़ुल-स्क्रीन प्रीव्यू चेक करें.",
    "<strong>मल्टी-डिवाइस पूर्ण प्रीव्यू:</strong> मोबाइल, टैबलेट, डेस्कटॉप और PC फ़्रेम के साथ पूर्ण-स्क्रीन प्रीव्यू जाँचें।",
    "<strong>Multi-Device Full Preview:</strong> Inspect full-screen output across Mobile, Tablet, Desktop, and PC layouts.",
    "<strong>ملٹی ڈیوائس فل پریویو:</strong> موبائل، ٹیبلیٹ، ڈیسک ٹاپ اور PC ویوز میں مکمل پریویو دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> वेबसाइट नेम, URL, कॉन्टैक्ट ईमेल और कंट्री/स्टेट सही से भरें.",
    "<strong>जाँच सूची 1.1:</strong> वेबसाइट नाम, URL, संपर्क ईमेल और देश/राज्य सही से भरें।",
    "<strong>Checklist 1.1:</strong> Enter your website name, URL, contact email, and country/state accurately.",
    "<strong>چیک لسٹ 1.1:</strong> ویب سائٹ کا نام، URL، ای میل اور ملک/ریاست درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> Generate My Cookies Policy पर क्लिक करें और Copy Code या Save का इस्तेमाल करें.",
    "<strong>जाँच सूची 1.2:</strong> Generate My Cookies Policy पर क्लिक करें और Copy Code या Save का उपयोग करें।",
    "<strong>Checklist 1.2:</strong> Click Generate My Cookies Policy, then use Copy Code or Save as needed.",
    "<strong>چیک لسٹ 1.2:</strong> Generate My Cookies Policy پر کلک کر کے Copy Code یا Save استعمال کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> हर जेनरेशन के साथ पॉलिसी क्लीन HTML फ़ॉर्मेट में बनती है ताकि आप उसे किसी भी पेज या एडिटर में आसानी से पेस्ट कर सकें.",
    "<strong>मुख्य लाभ:</strong> प्रत्येक जनरेशन के साथ नीति स्वच्छ HTML प्रारूप में बनती है ताकि आप उसे किसी भी पृष्ठ या एडिटर में सरलता से पेस्ट कर सकें।",
    "<strong>Core Advantage:</strong> Every generated policy outputs clean, portable HTML ready to paste into any page or editor.",
    "<strong>بنیادی فائدہ:</strong> ہر بار صاف HTML پالیسی تیار ہوتی ہے جسے کسی بھی صفحے میں آسانی سے پیسٹ کیا جا سکتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम karte hain.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Cookies Policy History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Cookies Policy History, Recovery Trash Bin या Backup Manager par jump kar sakte hain.",
    "<strong>Checklist 2.2:</strong> Jump directly to Cookies Policy History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Cookies Policy History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. फ़ॉर्म फ़ील्ड्स, प्रोग्रेस लोडर, Copy Code और Save का स्मार्ट इस्तेमाल",
    "3. प्रपत्र फ़ील्ड, प्रगति लोडर, Copy Code और Save का स्मार्ट उपयोग",
    "3. Smart Use of Form Fields, Progress Ring, Copy Code, and Save",
    "3. فارم فیلڈز، پروگریس رنگ، Copy Code اور Save کا درست استعمال"
  ],
  [
    "सही वेबसाइट डिटेल्स और कॉन्टैक्ट ईमेल भरने से आपकी कुकीज़ पॉलिसी आपके ब्रांड के हिसाब से तैयार होती है. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "सही वेबसाइट विवरण और संपर्क ईमेल भरने से आपकी कुकीज़ नीति आपके ब्रांड के अनुसार तैयार होती है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Accurate site details and contact email customize your policy text cleanly — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> handle unit conversions and text metrics.",
    "درست معلومات سے پالیسی آپ کی ویب سائٹ کے مطابق تیار ہوتی ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "जेनरेट बटन दबाने पर सर्कुलर प्रोग्रेस रिंग 0 से 100 तक चलती है और पॉलिसी को लाइव प्रीव्यू और कोड बॉक्स में दिखाती है.",
    "जनरेट बटन दबाने पर वृत्ताकार प्रगति रिंग 0 से 100 तक चलती है और नीति को लाइव प्रीव्यू और कोड बॉक्स में दिखाती है।",
    "Clicking Generate runs a smooth circular progress ring from 0 to 100 before revealing both live preview and HTML code.",
    "Generate بٹن دبانے پر گول پروگریس رنگ 0 سے 100 تک چلتی ہے اور پالیسی ظاہر ہوتی ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ <strong>Copy Code</strong> दबाने par HTML पॉलिसी कोड क्लिपबोर्ड पर कॉपी हो जाता है जिसे आप ब्लॉगर या वर्डप्रेस पेज में पेस्ट कर सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार <strong>Copy Code</strong> दबाने पर HTML नीति कोड क्लिपबोर्ड पर कॉपी हो जाता है जिसे आप ब्लॉगर या वर्डप्रेस पृष्ठ में पेस्ट कर सकते हैं।",
    "Following workflow 3.1, tapping <strong>Copy Code</strong> copies the generated HTML policy to your clipboard for pasting into Blogger, WordPress, or any HTML page.",
    "ورک فلو 3.1 کے مطابق <strong>Copy Code</strong> دبانے پر HTML کوڈ کاپی ہو جاتا ہے جسے آپ اپنے صفحے میں پیسٹ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ <strong>Save</strong> दबाने par आपकी पॉलिसी नीचे <strong>Cookies Policy History</strong> बॉक्स में सेव हो जाती है ताकि बाद में भी एक्सेस की जा सके.",
    "कार्यप्रवाह 3.2 के अनुसार <strong>Save</strong> दबाने पर आपकी नीति नीचे <strong>Cookies Policy History</strong> बॉक्स में सहेजी जाती है ताकि बाद में भी देखी जा सके।",
    "Following workflow 3.2, tapping <strong>Save</strong> stores your policy in <strong>Cookies Policy History</strong> below for quick reloading or sharing later.",
    "ورک فلو 3.2 کے مطابق <strong>Save</strong> دبانے پر پالیسی نیچے <strong>Cookies Policy History</strong> باکس میں محفوظ ہو جاتی ہے۔"
  ],
  [
    "<strong>गाइडेड इनपुट फ़ील्ड्स:</strong> वेबसाइट नेम, वेबसाइट URL, कॉन्टैक्ट ईमेल और कंट्री/स्टेट के साफ़ फ़ील्ड्स.",
    "<strong>निर्देशित इनपुट फ़ील्ड:</strong> वेबसाइट नाम, वेबसाइट URL, संपर्क ईमेल और देश/राज्य के स्पष्ट फ़ील्ड।",
    "<strong>Guided Input Fields:</strong> Clear fields for Website Name, Website URL, Contact Email, and Country/State.",
    "<strong>واضح ان پٹ فیلڈز:</strong> ویب سائٹ نام، URL، ای میل اور ملک/ریاست کے آسان خانے۔"
  ],
  [
    "<strong>वन-क्लिक कोड कॉपी:</strong> Copy Code बटन से पूरा HTML स्निपेट तुरंत क्लिपबोर्ड पर लें.",
    "<strong>वन-क्लिक कोड कॉपी:</strong> Copy Code बटन से पूरा HTML स्निपेट तुरंत क्लिपबोर्ड पर लें।",
    "<strong>One-Click Code Copy:</strong> Copy the complete HTML markup in a single tap via Copy Code.",
    "<strong>فوری کوڈ کاپی:</strong> Copy Code بٹن سے پورا HTML کوڈ کاپی کریں۔"
  ],
  [
    "<strong>इंस्टेंट हिस्ट्री रीलोड:</strong> किसी भी सेव्ड हिस्ट्री कार्ड पर टैप करके वैल्यूज़ और पॉलिसी वापस लोड करें.",
    "<strong>त्वरित इतिहास रीलोड:</strong> किसी भी सहेजे गए इतिहास कार्ड पर टैप करके मान और नीति पुनः लोड करें।",
    "<strong>Instant History Reload:</strong> Tap any saved history item to reload its fields and generated policy into the tool.",
    "<strong>فوری ہسٹری لوڈ:</strong> کسی بھی محفوظ ریکارڈ پر کلک کر کے پالیسی دوبارہ لوڈ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> पब्लिश करने से पहले लाइव प्रीव्यू और फ़ुल प्रीव्यू में फ़ॉर्मेटिंग चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> प्रकाशित करने से पहले लाइव प्रीव्यू और पूर्ण प्रीव्यू में फ़ॉर्मेटिंग जाँचें।",
    "<strong>Checklist 3.1:</strong> Check formatting in Live Preview and Full Preview before publishing.",
    "<strong>چیک لسٹ 3.1:</strong> شائع کرنے سے پہلے Live Preview اور Full Preview میں جائزہ لیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी पॉलिसीज़ को Save से हिस्ट्री में रखें और बैकअप JSON भी सेव करें.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण नीतियों को Save से इतिहास में रखें और बैकअप JSON भी सहेजें।",
    "<strong>Checklist 3.2:</strong> Save important policies to history and keep a JSON backup handy.",
    "<strong>چیک لسٹ 3.2:</strong> اہم پالیسیز کو ہسٹری میں محفوظ کریں اور JSON بیک اپ رکھیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> अपनी वेबसाइट पर कुकीज़ या एनालिटिक्स टूल्स बदलने पर नई कुकीज़ पॉलिसी जेनरेट करके पेज अपडेट करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> अपनी वेबसाइट पर कुकीज़ या एनालिटिक्स टूल बदलने पर नई कुकीज़ नीति जनरेट करके पृष्ठ अपडेट करें।",
    "<strong>Best Practice:</strong> Regenerate and update your policy page whenever you add or change analytics or ad scripts.",
    "<strong>بہترین طریقہ:</strong> نئے ٹولز یا اینالیٹکس شامل کرنے پر پالیسی اپ ڈیٹ کریں۔"
  ],
  [
    "4. Cookies Policy History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Cookies Policy History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Cookies Policy History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Cookies Policy History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Cookies Policy History</strong> बॉक्स mein aapki saved policies (200 latest entries tak) URL aur लोकेशन ke saath show hoti hain. हर कार्ड par <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Cookies Policy History</strong> बॉक्स में आपकी सहेजी गई नीतियाँ (200 नवीनतम प्रविष्टियों तक) URL और स्थान के साथ दिखाई देती हैं। प्रत्येक कार्ड पर <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Cookies Policy History</strong> storing up to 200 policies with site URLs and locations plus <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Cookies Policy History</strong> باکس میں محفوظ پالیسیز کے ساتھ <strong>Preview</strong>، <strong>Code Copy</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur जहाँ भी आप पेस्ट करते हैं वहाँ वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी हिस्ट्री कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ वेबसाइट पृष्ठ का लिंक साझा होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
    "Tapping <strong>Share</strong> on a history item opens your device's native share sheet so sharing and pasting sends the website page link directly, while deleted items stay in <strong>Recovery Manager</strong> for <strong>30 days</strong>.",
    "کسی بھی ہسٹری آئٹم پر <strong>Share</strong> دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور ویب سائٹ پیج کا لنک شیئر ہوتا ہے، جبکہ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 ke मुताबिक़ All Delete दबाने par करंट थीम से मैच करता हुआ कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने par रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार All Delete दबाने पर वर्तमान थीम से मेल खाता हुआ पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete دبانے پر موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Cookies Policy History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Cookies Policy History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Cookies Policy History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Cookies Policy History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>नेटिव मोबाइल पेज शेयर:</strong> Share बटन मोबाइल शेयर शीट खोलता है aur पेस्ट करने par वेबसाइट पेज का लिंक शेयर होता है.",
    "<strong>नेटिव मोबाइल पेज शेयर:</strong> Share बटन मोबाइल शेयर शीट खोलता है और पेस्ट करने पर वेबसाइट पृष्ठ का लिंक साझा होता है।",
    "<strong>Native Mobile Page Share:</strong> Tapping Share invokes the native share sheet with the website page URL so pasting shares the page link.",
    "<strong>نیٹیو موبائل پیج شیئر:</strong> Share بٹن موبائل شیئر مینو کھولتا ہے اور پیسٹ کرنے پر ویب سائٹ پیج کا لنک شیئر ہوتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक hi row mein Back, Mark (गोल टिक <code>●</code> ke saath), All Delete (themed popup) aur Restore बटन milte hain.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के saath), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Cookies Policy History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Cookies Policy History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Cookies Policy History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Cookies Policy History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी policy हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण नीति इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important policy history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم پالیسی ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apni cookies policy generate karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपनी कुकीज़ नीति बनाएं तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Cookies Policy Generator PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Cookies Policy सूट:</strong> गाइडेड फ़ॉर्म, कंट्री/स्टेट गवर्निंग लॉ, लाइव प्रीव्यू, HTML कोड व्यू, मल्टी-डिवाइस फ़ुल प्रीव्यू, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Cookies Policy सूट:</strong> निर्देशित प्रपत्र, देश/राज्य लागू क़ानून, लाइव प्रीव्यू, HTML कोड दृश्य, मल्टी-डिवाइस पूर्ण प्रीव्यू, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Cookies Policy Suite:</strong> Guided form, country/state law, live preview, HTML code view, multi-device full preview, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Cookies Policy سوٹ:</strong> آسان فارم، ملک/ریاست کا قانون، لائیو پریویو، HTML کوڈ، فل پریویو، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा वेबसाइट URL और कॉन्टैक्ट ईमेल वेरिफ़ाई करने के बाद पॉलिसी पब्लिश करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव वेबसाइट URL और संपर्क ईमेल सत्यापित करने के बाद नीति प्रकाशित करें।",
    "<strong>Checklist 6.1:</strong> Verify your site URL and contact email before publishing your cookies policy.",
    "<strong>چیک لسٹ 6.1:</strong> شائع کرنے سے پہلے ویب سائٹ URL اور ای میل کی تصدیق کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी policy हिस्ट्री ka JSON backup custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण नीति इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important policy history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم پالیسی ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा अपनी साइट के प्राइवेसी डिस्क्लोज़र को अपडेटेड रखें और अपनी हिस्ट्री ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव अपनी साइट के गोपनीयता विवरण को अद्यतन रखें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Keep your site privacy disclosures accurate and maintain a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ اپنی ویب سائٹ کی پالیسی کو تازہ رکھیں اور JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_cookiespolicy_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_cookiespolicy_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_cookiespolicy_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_cookiespolicy_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Cookies Policy History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Cookies Policy History!");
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
          a.download = "cookies_policy_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_CookiesPolicy_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Cookies Policy History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_CookiesPolicy_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Cookies Policy Generator PRO",
          backupType: "Cookies Policy History",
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
            alert("Cookies Policy History backup successfully imported and restored!");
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
  var ids = ["engine", "countrySelect", "categorySelect", "country-select", "state-select"];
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


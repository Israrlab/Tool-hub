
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

/* 4. EARNINGS CALCULATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initEarningsCalculatorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEarningsCalculatorTool);
    return;
  }

  var CH_HIST_KEY = "israr_channel_check_history_v1";
  var CH_REC_KEY = "israr_earnings_recovery_v3";
  var CURRENCY_LIST = [{"code": "INR", "symbol": "₹", "label": "Indian Rupee (INR)", "rate": 85.0}, {"code": "USD", "symbol": "$", "label": "US Dollar (USD)", "rate": 1.0}, {"code": "SAR", "symbol": "﷼", "label": "Saudi Riyal (SAR)", "rate": 3.75}, {"code": "AED", "symbol": "د.إ", "label": "UAE Dirham (AED)", "rate": 3.67}, {"code": "QAR", "symbol": "ر.ق", "label": "Qatari Riyal (QAR)", "rate": 3.64}, {"code": "KWD", "symbol": "د.ك", "label": "Kuwaiti Dinar (KWD)", "rate": 0.308}, {"code": "BHD", "symbol": ".د.ب", "label": "Bahraini Dinar (BHD)", "rate": 0.376}, {"code": "OMR", "symbol": "ر.ع.", "label": "Omani Rial (OMR)", "rate": 0.385}, {"code": "GBP", "symbol": "£", "label": "British Pound (GBP)", "rate": 0.79}, {"code": "EUR", "symbol": "€", "label": "Euro (EUR)", "rate": 0.93}, {"code": "CAD", "symbol": "C$", "label": "Canadian Dollar (CAD)", "rate": 1.4}, {"code": "AUD", "symbol": "A$", "label": "Australian Dollar (AUD)", "rate": 1.54}, {"code": "NZD", "symbol": "NZ$", "label": "New Zealand Dollar (NZD)", "rate": 1.7}, {"code": "JPY", "symbol": "¥", "label": "Japanese Yen (JPY)", "rate": 152.0}, {"code": "CNY", "symbol": "¥", "label": "Chinese Yuan (CNY)", "rate": 7.25}, {"code": "KRW", "symbol": "₩", "label": "South Korean Won (KRW)", "rate": 1390.0}, {"code": "PKR", "symbol": "₨", "label": "Pakistani Rupee (PKR)", "rate": 278.0}, {"code": "BDT", "symbol": "৳", "label": "Bangladeshi Taka (BDT)", "rate": 119.5}, {"code": "NPR", "symbol": "रू", "label": "Nepalese Rupee (NPR)", "rate": 136.0}, {"code": "LKR", "symbol": "Rs", "label": "Sri Lankan Rupee (LKR)", "rate": 292.0}, {"code": "SGD", "symbol": "S$", "label": "Singapore Dollar (SGD)", "rate": 1.34}, {"code": "MYR", "symbol": "RM", "label": "Malaysian Ringgit (MYR)", "rate": 4.45}, {"code": "THB", "symbol": "฿", "label": "Thai Baht (THB)", "rate": 34.5}, {"code": "IDR", "symbol": "Rp", "label": "Indonesian Rupiah (IDR)", "rate": 15850.0}, {"code": "PHP", "symbol": "₱", "label": "Philippine Peso (PHP)", "rate": 58.6}, {"code": "VND", "symbol": "₫", "label": "Vietnamese Dong (VND)", "rate": 25400.0}, {"code": "TRY", "symbol": "₺", "label": "Turkish Lira (TRY)", "rate": 34.8}, {"code": "EGP", "symbol": "E£", "label": "Egyptian Pound (EGP)", "rate": 49.5}, {"code": "ZAR", "symbol": "R", "label": "South African Rand (ZAR)", "rate": 18.1}, {"code": "NGN", "symbol": "₦", "label": "Nigerian Naira (NGN)", "rate": 1670.0}, {"code": "KES", "symbol": "KSh", "label": "Kenyan Shilling (KES)", "rate": 129.0}, {"code": "BRL", "symbol": "R$", "label": "Brazilian Real (BRL)", "rate": 5.85}, {"code": "MXN", "symbol": "MX$", "label": "Mexican Peso (MXN)", "rate": 20.3}, {"code": "ARS", "symbol": "$", "label": "Argentine Peso (ARS)", "rate": 1010.0}, {"code": "CLP", "symbol": "CLP$", "label": "Chilean Peso (CLP)", "rate": 970.0}, {"code": "COP", "symbol": "COP$", "label": "Colombian Peso (COP)", "rate": 4380.0}, {"code": "CHF", "symbol": "CHF", "label": "Swiss Franc (CHF)", "rate": 0.88}, {"code": "SEK", "symbol": "kr", "label": "Swedish Krona (SEK)", "rate": 10.9}, {"code": "NOK", "symbol": "kr", "label": "Norwegian Krone (NOK)", "rate": 11.1}, {"code": "DKK", "symbol": "kr", "label": "Danish Krone (DKK)", "rate": 6.95}, {"code": "PLN", "symbol": "zł", "label": "Polish Zloty (PLN)", "rate": 4.05}, {"code": "CZK", "symbol": "Kč", "label": "Czech Koruna (CZK)", "rate": 23.6}, {"code": "HUF", "symbol": "Ft", "label": "Hungarian Forint (HUF)", "rate": 382.0}, {"code": "RON", "symbol": "lei", "label": "Romanian Leu (RON)", "rate": 4.62}, {"code": "RUB", "symbol": "₽", "label": "Russian Ruble (RUB)", "rate": 102.0}, {"code": "UAH", "symbol": "₴", "label": "Ukrainian Hryvnia (UAH)", "rate": 41.4}, {"code": "ILS", "symbol": "₪", "label": "Israeli Shekel (ILS)", "rate": 3.7}, {"code": "JOD", "symbol": "JD", "label": "Jordanian Dinar (JOD)", "rate": 0.709}, {"code": "MAD", "symbol": "MAD", "label": "Moroccan Dirham (MAD)", "rate": 9.95}, {"code": "TND", "symbol": "DT", "label": "Tunisian Dinar (TND)", "rate": 3.12}, {"code": "DZD", "symbol": "DA", "label": "Algerian Dinar (DZD)", "rate": 133.5}, {"code": "IQD", "symbol": "IQD", "label": "Iraqi Dinar (IQD)", "rate": 1310.0}, {"code": "HKD", "symbol": "HK$", "label": "Hong Kong Dollar (HKD)", "rate": 7.78}, {"code": "TWD", "symbol": "NT$", "label": "Taiwan Dollar (TWD)", "rate": 32.4}, {"code": "GHS", "symbol": "GH₵", "label": "Ghanaian Cedi (GHS)", "rate": 16.8}, {"code": "MAD2", "symbol": "DH", "label": "Emirati / Dirham (DH)", "rate": 3.67}];
  var activeCurrency = CURRENCY_LIST[0]; // Default: Indian Rupee (INR)
  var currentCurrency = "INR";
  var lastLiveStats = null;

  function findCurrencyByCode(code) {
    var c = String(code || "INR").toUpperCase();
    for (var i = 0; i < CURRENCY_LIST.length; i++) {
      if (CURRENCY_LIST[i].code === c) return CURRENCY_LIST[i];
    }
    return CURRENCY_LIST[0];
  }

  function formatMoneyValue(usdAmount, roundWhole) {
    var cur = activeCurrency || CURRENCY_LIST[0];
    var val = Number(usdAmount || 0) * Number(cur.rate || 1);
    var sym = cur.symbol || "";
    if (roundWhole) {
      return sym + numberWithCommas(Math.round(val));
    }
    if (Math.abs(val) >= 100) {
      return sym + numberWithCommas(Math.round(val));
    }
    return sym + val.toFixed(2);
  }

  function syncCurrencyButtonsUi() {
    var code = activeCurrency ? activeCurrency.code : "INR";
    document.querySelectorAll(".ec-cur-btn").forEach(function(btn) {
      btn.classList.toggle("active", btn.getAttribute("data-cur") === code);
    });
    var moreBtn = document.getElementById("ecMoreCurBtn");
    if (moreBtn && activeCurrency) {
      moreBtn.textContent = activeCurrency.symbol + " " + activeCurrency.code;
    }
    document.querySelectorAll(".ec-cur-item").forEach(function(item) {
      item.classList.toggle("active", item.getAttribute("data-code") === code);
    });
  }

  function setActiveCurrency(code) {
    activeCurrency = findCurrencyByCode(code);
    currentCurrency = activeCurrency.code;
    syncCurrencyButtonsUi();
    updateEarnings();
    if (lastLiveStats) applyLiveStatsToUi(lastLiveStats);
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var PIPED_APIS = [
    "https://pipedapi.ducks.party",
    "https://api.piped.private.coffee"
  ];

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function numberWithCommas(x) {
    if (x === null || x === undefined || isNaN(x)) return "0";
    return Math.round(Number(x)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function moneyStr(amount) {
    return formatMoneyValue(amount, false);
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

  function getChHistory() {
    try { return JSON.parse(localStorage.getItem(CH_HIST_KEY) || "[]") || []; } catch (e) { return []; }
  }

  function saveChHistory(list) {
    if (list.length > 200) list = list.slice(0, 200);
    try { localStorage.setItem(CH_HIST_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function addChHistory(stats, rawUrl) {
    var list = getChHistory();
    var item = {
      id: Date.now() + "_" + Math.random().toString(36).slice(2, 8),
      time: Date.now(),
      name: stats.name,
      logo: stats.logo || "",
      subs: stats.subs,
      subsText: stats.subsText,
      createdLabel: stats.createdLabel,
      lifetimeEarn: stats.lifetimeEarn,
      lifetimeViews: stats.lifetimeViews,
      lifetimeWatch: stats.lifetimeWatch,
      monthlyViews: stats.monthlyViews,
      monthlyEarn: stats.monthlyEarn,
      watchHours: stats.watchHours,
      dailyEarn: stats.dailyEarn,
      yearlyEarn: stats.yearlyEarn,
      rpm: stats.rpm,
      channelId: stats.channelId || "",
      url: rawUrl || "",
      realData: !!stats.realData
    };
    list.unshift(item);
    saveChHistory(list);
    renderHist();
  }

  function moveChToRecovery(item) {
    try {
      var trash = JSON.parse(localStorage.getItem(CH_REC_KEY) || "[]") || [];
      trash.unshift({
        id: Date.now() + Math.floor(Math.random() * 1000),
        time: Date.now(),
        timestamp: new Date().toISOString(),
        title: item.name || "Channel Check",
        text: (item.name || "Channel") + " — " + moneyStr(item.monthlyEarn || 0) + "/mo",
        action: "Channel Check deleted",
        type: "channel_check",
        payload: item
      });
      if (trash.length > 200) trash = trash.slice(0, 200);
      localStorage.setItem(CH_REC_KEY, JSON.stringify(trash));
    } catch (e) {}
  }

  function getPageShareUrl() {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    return /^https?:\/\//i.test(rawUrl)
      ? rawUrl.split("#")[0]
      : "https://isrartoolzone.blogspot.com/p/youtube-revenue-calculator-estimate.html";
  }

  function shareChannelHistoryItem(item) {
    var pageUrl = getPageShareUrl();
    var summary =
      "Channel: " + (item.name || "") + "\n" +
      "Subscribers: " + (item.subsText || numberWithCommas(item.subs || 0)) + "\n" +
      "Monthly Est.: " + moneyStr(item.monthlyEarn || 0) + "\n" +
      "Lifetime Est.: " + moneyStr(item.lifetimeEarn || 0) + "\n\n" +
      pageUrl;
    if (navigator.share) {
      navigator.share({
        title: "Israr Tool Zone Earnings Calculator PRO",
        text: summary,
        url: pageUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).catch(function() {});
          showToast("Report & link copied ✓");
        }
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).catch(function() {});
      showToast("Report & link copied ✓");
    }
  }

  function downloadChannelReport(item) {
    var content = [
      "Israr Tool Zone — Earnings Calculator PRO",
      "Channel: " + (item.name || ""),
      "Subscribers: " + (item.subsText || numberWithCommas(item.subs || 0)),
      "Created: " + (item.createdLabel || "N/A"),
      "Daily Est.: " + moneyStr(item.dailyEarn || 0),
      "Monthly Est.: " + moneyStr(item.monthlyEarn || 0),
      "Yearly Est.: " + moneyStr(item.yearlyEarn || 0),
      "Lifetime Est.: " + moneyStr(item.lifetimeEarn || 0),
      "Tool Link: " + getPageShareUrl()
    ].join("\n");
    var blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    var u = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = u;
    a.download = (item.name || "channel").replace(/[^\w\-]+/g, "_") + "_earnings.txt";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
    showToast("Downloaded ✓");
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHist() {
    if (!historyList) return;
    var list = getChHistory();
    if (historyCount) historyCount.textContent = "Total: " + list.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = !q ? list : list.filter(function(it) {
      return String(it.name || "").toLowerCase().includes(q) ||
             String(it.subsText || "").toLowerCase().includes(q) ||
             String(it.url || "").toLowerCase().includes(q);
    });
    historyList.innerHTML = "";
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = list.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.time ? new Date(item.time).toLocaleString() : "";
      var lineStr = (item.name || "Channel") + " · " + (item.subsText || (numberWithCommas(item.subs || 0) + " subs")) + " · " + moneyStr(item.monthlyEarn || 0) + "/mo";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line" style="color:var(--accent, var(--orange-light));">' + highlightHist(lineStr, q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-load>Load</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        applyLiveStatsToUi(item);
        switchMode("live");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-load]").addEventListener("click", function(e) {
        e.stopPropagation();
        applyLiveStatsToUi(item);
        switchMode("live");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        downloadChannelReport(item);
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        shareChannelHistoryItem(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this channel history item? It will move to Recovery.")) return;
        moveChToRecovery(item);
        var next = getChHistory().filter(function(x) { return x.id !== item.id; });
        saveChHistory(next);
        renderHist();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = list.length === 0;
  }
  window.renderHistoryList = renderHist;
  window.renderChHistory = renderHist;

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    var list = getChHistory();
    if (!list.length) return;
    if (!confirm("Delete all channel check history? Items will move to Recovery.")) return;
    list.forEach(function(it) { moveChToRecovery(it); });
    saveChHistory([]);
    renderHist();
    showToast("All moved to Recovery");
  });

  function getDefaultRpmCents() {
    var countryEl = document.getElementById("calcCountry");
    var catEl = document.getElementById("calcCategory");
    var platformEl = document.getElementById("socialMediaPlatform");
    var country = countryEl ? countryEl.value : "US";
    var cat = catEl ? catEl.value : "entertainment";
    var platform = platformEl ? platformEl.value : "youtube";

    var countryMul = {
      US: 1.0, CA: 0.85, GB: 0.9, AU: 0.85, DE: 0.8,
      AE: 0.7, SA: 0.65, IN: 0.22, PK: 0.15, BD: 0.12,
      PH: 0.18, ID: 0.16, BR: 0.35, MX: 0.3, NG: 0.12, OTHER: 0.4
    };
    var catMul = {
      finance: 1.55, tech: 1.25, education: 1.15, howto: 1.1,
      entertainment: 1.0, lifestyle: 0.95, gaming: 0.85, sports: 0.9,
      music: 0.7, comedy: 0.75, news: 0.8, kids: 0.55
    };
    var platformBase = {
      youtube: 2.5, facebook: 1.0, adsense: 3.2,
      instagram: 0.9, pinterest: 0.25, tiktok: 0.45
    };
    var base = platformBase[platform] != null ? platformBase[platform] : 2.0;
    var rpm = base * (countryMul[country] != null ? countryMul[country] : 0.4) * (catMul[cat] != null ? catMul[cat] : 1);
    if (rpm < 0.1) rpm = 0.1;
    if (rpm > 15) rpm = 15;
    return Math.round(rpm * 100);
  }

  function updateEarnings() {
    var viewsEl = document.getElementById("viewsRange");
    var engEl = document.getElementById("engagementRange");
    if (!viewsEl || !engEl) return;

    var dailyViews = parseFloat(viewsEl.value) || 0;
    var rpm = (parseFloat(engEl.value) || 250) / 100;
    var dailyEarning = (dailyViews / 1000) * rpm;
    var minDaily = dailyEarning * 0.75;
    var maxDaily = dailyEarning * 1.25;

    function setText(id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    }

    var vc = document.getElementById("viewsCount");
    if (vc && vc.tagName !== "INPUT") vc.textContent = numberWithCommas(dailyViews);

    var ev = document.getElementById("engagementValue");
    if (ev && ev.tagName !== "INPUT") ev.textContent = "$" + rpm.toFixed(2);

    setText("minDaily", formatMoneyValue(minDaily, false));
    setText("maxDaily", formatMoneyValue(maxDaily, false));
    setText("minMonthly", formatMoneyValue(minDaily * 30, true));
    setText("maxMonthly", formatMoneyValue(maxDaily * 30, true));
    setText("minYearly", formatMoneyValue(minDaily * 365, true));
    setText("maxYearly", formatMoneyValue(maxDaily * 365, true));
  }

  function applyDefaultRpmFromFilters(force) {
    var engEl = document.getElementById("engagementRange");
    if (!engEl) return;
    if (!force && engEl.dataset.userLocked === "1") return;
    var cents = getDefaultRpmCents();
    engEl.value = String(cents);
    updateEarnings();
  }

  function switchMode(mode) {
    var calc = document.getElementById("calcPanel");
    var live = document.getElementById("livePanel");
    var appr = document.getElementById("approvalPanel");
    if (calc) calc.classList.toggle("hidden", mode !== "calculator");
    if (live) live.classList.toggle("active", mode === "live");
    if (appr) appr.classList.toggle("active", mode === "approval");
    document.querySelectorAll(".ec-mode-btn").forEach(function(b) {
      b.classList.toggle("active", b.getAttribute("data-mode") === mode);
    });
    if (mode === "calculator") updateEarnings();
  }

  document.querySelectorAll(".ec-mode-btn").forEach(function(b) {
    b.addEventListener("click", function() {
      switchMode(this.getAttribute("data-mode") || "calculator");
    });
  });

  document.querySelectorAll(".ec-cur-btn").forEach(function(b) {
    b.addEventListener("click", function() {
      setActiveCurrency(this.getAttribute("data-cur") || "INR");
    });
  });

  (function initCurrencyPopupMenu() {
    var moreBtn = document.getElementById("ecMoreCurBtn");
    var moreList = document.getElementById("ecMoreCurList");
    var backdrop = document.getElementById("ecMoreCurBackdrop");
    if (!moreBtn || !moreList) return;

    function closePopup() {
      moreList.classList.remove("open");
      if (backdrop) backdrop.classList.remove("open");
      moreBtn.setAttribute("aria-expanded", "false");
    }

    function openPopup() {
      moreList.classList.add("open");
      if (backdrop) backdrop.classList.add("open");
      moreBtn.setAttribute("aria-expanded", "true");
    }

    moreList.innerHTML = "";
    CURRENCY_LIST.forEach(function(c) {
      var itemBtn = document.createElement("button");
      itemBtn.type = "button";
      itemBtn.className = "ec-cur-item" + (c.code === activeCurrency.code ? " active" : "");
      itemBtn.setAttribute("data-code", c.code);
      itemBtn.innerHTML = '<span>' + escapeHtml(c.label) + '</span><span>' + escapeHtml(c.symbol + " " + c.code) + '</span>';
      itemBtn.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        setActiveCurrency(c.code);
        closePopup();
      });
      moreList.appendChild(itemBtn);
    });

    moreBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (moreList.classList.contains("open")) closePopup();
      else openPopup();
    });

    if (backdrop) {
      backdrop.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        closePopup();
      });
    }

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") closePopup();
    });

    syncCurrencyButtonsUi();
  })();

  var viewsSlider = document.getElementById("viewsRange");
  var engSlider = document.getElementById("engagementRange");
  var platformSel = document.getElementById("socialMediaPlatform");
  var countrySel = document.getElementById("calcCountry");
  var categorySel = document.getElementById("calcCategory");

  if (viewsSlider) viewsSlider.addEventListener("input", updateEarnings);
  if (engSlider) {
    engSlider.addEventListener("input", function() {
      engSlider.dataset.userLocked = "1";
      updateEarnings();
    });
  }
  if (platformSel) {
    platformSel.addEventListener("change", function() {
      if (engSlider) engSlider.dataset.userLocked = "0";
      applyDefaultRpmFromFilters(true);
      var vl = document.getElementById("viewsLabel");
      if (vl) vl.textContent = (this.value === "adsense") ? "Page Views/Day (max 2,00,000)" : "Views/Day (max 2,00,000)";
      addUserActivity("Change Platform", "Selected: " + this.value.toUpperCase(), "");
    });
  }
  if (countrySel) {
    countrySel.addEventListener("change", function() {
      if (engSlider) engSlider.dataset.userLocked = "0";
      applyDefaultRpmFromFilters(true);
    });
  }
  if (categorySel) {
    categorySel.addEventListener("change", function() {
      if (engSlider) engSlider.dataset.userLocked = "0";
      applyDefaultRpmFromFilters(true);
    });
  }

  var vcSpan = document.getElementById("viewsCount");
  if (vcSpan) {
    vcSpan.addEventListener("click", function() {
      var curVal = viewsSlider ? viewsSlider.value : "20000";
      var typed = prompt("Enter Views/Day (0 to 200000):", curVal);
      if (typed === null) return;
      var num = parseInt(String(typed).replace(/[^0-9]/g, ""), 10);
      if (!isNaN(num)) {
        num = Math.max(0, Math.min(200000, num));
        if (viewsSlider) viewsSlider.value = String(num);
        updateEarnings();
      }
    });
  }

  var evSpan = document.getElementById("engagementValue");
  if (evSpan) {
    evSpan.addEventListener("click", function() {
      var curRpm = engSlider ? (parseFloat(engSlider.value) / 100).toFixed(2) : "2.50";
      var typed = prompt("Enter RPM in USD (0.10 to 15.00):", curRpm);
      if (typed === null) return;
      var num = parseFloat(String(typed).replace(/[^0-9.]/g, ""));
      if (!isNaN(num)) {
        num = Math.max(0.1, Math.min(15, Math.round(num * 100) / 100));
        if (engSlider) {
          engSlider.value = String(Math.round(num * 100));
          engSlider.dataset.userLocked = "1";
        }
        updateEarnings();
      }
    });
  }

  function hashStr(s) {
    var h = 0, str = String(s || "");
    for (var i = 0; i < str.length; i++) { h = ((h << 5) - h) + str.charCodeAt(i); h |= 0; }
    return Math.abs(h);
  }

  function parseChannelInput(url) {
    url = String(url || "").trim();
    var handle = "", channelId = "", display = url;
    try {
      var m;
      if ((m = url.match(/@([\w.\-]+)/))) { handle = m[1]; display = "@" + handle; }
      else if ((m = url.match(/channel\/(UC[\w\-]+)/))) { channelId = m[1]; display = channelId; }
      else if ((m = url.match(/\/(?:c|user)\/([\w.\-]+)/))) { handle = m[1]; display = handle; }
      else if (/^@?[\w.\-]{3,}$/.test(url)) {
        handle = url.replace(/^@/, "");
        display = "@" + handle;
      }
    } catch (e) {}
    return { handle: handle, channelId: channelId, display: display || "Unknown", raw: url };
  }

  function fetchJson(url, timeoutMs) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var t = setTimeout(function() { if (!done) { done = true; reject(new Error("timeout")); } }, timeoutMs || 8000);
      fetch(url, { headers: { "Accept": "application/json" } })
        .then(function(r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(function(j) { if (!done) { done = true; clearTimeout(t); resolve(j); } })
        .catch(function(e) { if (!done) { done = true; clearTimeout(t); reject(e); } });
    });
  }

  function pickBestChannelFromSearch(items, handle) {
    if (!items || !items.length) return null;
    var h = (handle || "").toLowerCase().replace(/^@/, "");
    var channels = items.filter(function(it) { return !it.type || it.type === "channel"; });
    if (!channels.length) channels = items.slice();
    for (var i = 0; i < channels.length; i++) {
      var name = String(channels[i].name || "").toLowerCase().replace(/\s+/g, "");
      if (name === h.replace(/\s+/g, "")) return channels[i];
    }
    channels.sort(function(a, b) {
      var sa = Number(a.subscriberCount != null ? a.subscriberCount : a.subscribers) || 0;
      var sb = Number(b.subscriberCount != null ? b.subscriberCount : b.subscribers) || 0;
      return sb - sa;
    });
    return channels[0];
  }

  function normalizeChannelPayload(data) {
    var id = data.id || "";
    if (!id && data.url) {
      var m = String(data.url).match(/channel\/(UC[\w\-]+)/);
      if (m) id = m[1];
    }
    var subs = Number(data.subscriberCount != null ? data.subscriberCount : data.subscribers) || 0;
    var logo = data.avatarUrl || data.thumbnail || "";
    return {
      ok: true,
      id: id,
      title: data.name || data.title || "Channel",
      logo: logo,
      subsNum: subs,
      subsText: numberWithCommas(subs) + " subscribers",
      verified: !!data.verified,
      createdLabel: "Not available publicly",
      ageYears: 3
    };
  }

  function fetchChannelMeta(parsed, callback) {
    var result = { title: parsed.display, logo: "", subsText: "", subsNum: 0, ok: false, id: "", verified: false, createdLabel: "Not available publicly", ageYears: 3 };
    var handle = (parsed.handle || "").replace(/^@/, "");
    var channelId = parsed.channelId || "";

    function tryApis(apiIndex, mode) {
      if (apiIndex >= PIPED_APIS.length) {
        if (mode === "id" && handle) tryApis(0, "search");
        else callback(result);
        return;
      }
      var base = PIPED_APIS[apiIndex];
      var url = "";
      if (mode === "id" && channelId) url = base + "/channel/" + encodeURIComponent(channelId);
      else if (mode === "search" && handle) url = base + "/search?q=" + encodeURIComponent(handle) + "&filter=channels";
      else { tryApis(apiIndex + 1, mode); return; }

      fetchJson(url, 8000).then(function(data) {
        if (mode === "search") {
          var best = pickBestChannelFromSearch((data && data.items) || [], handle);
          if (!best) throw new Error("no channel");
          var norm = normalizeChannelPayload(best);
          if (norm.subsNum > 0 && norm.logo) { result = norm; callback(result); return; }
          if (norm.id) {
            return fetchJson(base + "/channel/" + encodeURIComponent(norm.id), 8000).then(function(full) {
              result = normalizeChannelPayload(full);
              callback(result);
            });
          }
          result = norm;
          callback(result);
          return;
        }
        result = normalizeChannelPayload(data);
        if (!result.subsNum && handle) tryApis(apiIndex + 1, mode);
        else callback(result);
      }).catch(function() { tryApis(apiIndex + 1, mode); });
    }

    if (channelId) tryApis(0, "id");
    else if (handle) tryApis(0, "search");
    else callback(result);
  }

  function generateFromMeta(parsed, meta) {
    var subs = meta.subsNum > 0 ? meta.subsNum : 0;
    var real = !!meta.ok && subs > 0;
    var monthlyViews = real ? Math.round(subs * (subs > 10000000 ? 0.02 : (subs > 1000000 ? 0.05 : 0.12))) : Math.round(5000 + (hashStr(parsed.display) % 20000));
    var watchHours = Math.round(monthlyViews * 0.05);
    var rpm = 1.8 + ((hashStr(parsed.display) % 35) / 10);
    var monthlyEarn = (monthlyViews / 1000) * rpm;
    var dailyEarn = monthlyEarn / 30;
    var yearlyEarn = monthlyEarn * 12;
    var ageYears = meta.ageYears || 3;
    var lifetimeEarn = monthlyEarn * 12 * ageYears * 0.85;
    var lifetimeViews = Math.round(monthlyViews * 12 * ageYears * 0.9);
    var lifetimeWatch = Math.round(watchHours * 12 * ageYears * 0.9);
    var months = [];
    var now = new Date();
    var h = hashStr(parsed.display);
    for (var i = 5; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      var factor = 0.75 + ((h + i * 13) % 40) / 100;
      months.push({ label: d.toLocaleString("en", { month: "short", year: "numeric" }), views: Math.round(monthlyViews * factor), earn: monthlyEarn * factor });
    }
    return {
      name: meta.title || parsed.display,
      logo: meta.logo || "",
      subs: subs,
      subsText: meta.subsText || (subs ? numberWithCommas(subs) + " subscribers" : "Not available"),
      monthlyViews: monthlyViews,
      watchHours: watchHours,
      dailyEarn: dailyEarn,
      monthlyEarn: monthlyEarn,
      yearlyEarn: yearlyEarn,
      lifetimeEarn: lifetimeEarn,
      lifetimeViews: lifetimeViews,
      lifetimeWatch: lifetimeWatch,
      createdLabel: meta.createdLabel || "Not available publicly",
      ageYears: ageYears,
      months: months,
      rpm: rpm,
      monetized: subs >= 1000,
      realData: real,
      channelId: meta.id || ""
    };
  }

  function setLiveLogo(url) {
    var box = document.getElementById("liveLogoBox");
    if (!box) return;
    if (url) {
      box.innerHTML = '<img src="' + escapeHtml(url) + '" alt="Channel logo" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid var(--border);">';
    } else {
      box.innerHTML = '<div style="width:52px;height:52px;border-radius:50%;background:var(--btn-bg);border:2px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:20px;color:#ff0000;"><i class="fab fa-youtube"></i></div>';
    }
  }

  function drawEarnChart(stats, periodOpt) {
    var canvas = document.getElementById("earnChartCanvas");
    if (!canvas || !stats) return;
    var ctx = canvas.getContext("2d");
    var rect = canvas.getBoundingClientRect();
    var W = Math.max(260, Math.floor(rect.width || 300));
    var H = 115;
    canvas.width = W;
    canvas.height = H;
    ctx.clearRect(0, 0, W, H);

    var base = (periodOpt && periodOpt.earn) ? periodOpt.earn : (stats.monthlyEarn || 10);
    var vals = [];
    for (var i = 0; i < 7; i++) {
      vals.push(base * (0.72 + (((hashStr(stats.name || "ch") + i * 19) % 45) / 100)));
    }
    var minV = Math.min.apply(null, vals) * 0.9;
    var maxV = Math.max.apply(null, vals) * 1.1;
    if (maxV <= minV) maxV = minV + 1;
    var padX = 12, padY = 16;
    var pts = vals.map(function(v, idx) {
      return {
        x: padX + ((W - padX * 2) * idx) / (vals.length - 1),
        y: padY + (H - padY * 2) - ((v - minV) / (maxV - minV)) * (H - padY * 2),
        v: v
      };
    });

    ctx.strokeStyle = "#3882F6";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    pts.forEach(function(p, idx) { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); });
    ctx.stroke();

    pts.forEach(function(p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = "#ff8500";
      ctx.fill();
    });
  }

  function buildHistoryDropdown(stats) {
    var menu = document.getElementById("liveHistoryMenu");
    var btn = document.getElementById("liveHistoryBtn");
    var btnText = document.getElementById("liveHistoryBtnText");
    if (!menu || !btn) return;
    menu.innerHTML = "";
    var dailyEarn = stats.dailyEarn || ((stats.monthlyEarn || 0) / 30);
    var options = [
      { key: "today", label: "Today", vLbl: "Today Views", eLbl: "Today Earnings", wLbl: "Today Watch Time", earn: dailyEarn, views: Math.round((stats.monthlyViews || 0) / 30), watch: Math.round((stats.watchHours || 0) / 30) },
      { key: "weekly", label: "Weekly", vLbl: "Weekly Views", eLbl: "Weekly Earnings", wLbl: "Weekly Watch Time", earn: dailyEarn * 7, views: Math.round((stats.monthlyViews || 0) / 4.3), watch: Math.round((stats.watchHours || 0) / 4.3) },
      { key: "monthly", label: "Monthly", vLbl: "Monthly Views", eLbl: "Monthly Earnings", wLbl: "Monthly Watch Time", earn: stats.monthlyEarn || 0, views: stats.monthlyViews || 0, watch: stats.watchHours || 0 },
      { key: "6m", label: "Last 6 Months", vLbl: "6-Month Views", eLbl: "6-Month Earnings", wLbl: "6-Month Watch Time", earn: (stats.monthlyEarn || 0) * 6, views: (stats.monthlyViews || 0) * 6, watch: (stats.watchHours || 0) * 6 },
      { key: "lifetime", label: "Lifetime", vLbl: "Lifetime Views", eLbl: "Lifetime Earnings", wLbl: "Lifetime Watch Time", earn: stats.lifetimeEarn || 0, views: stats.lifetimeViews || 0, watch: stats.lifetimeWatch || 0 }
    ];

    function applyPeriod(opt) {
      if (btnText) btnText.textContent = opt.label;
      var vl = document.getElementById("livePeriodViewsLabel");
      var el = document.getElementById("livePeriodEarnLabel");
      var wl = document.getElementById("livePeriodWatchLabel");
      if (vl) vl.textContent = opt.vLbl;
      if (el) el.textContent = opt.eLbl;
      if (wl) wl.textContent = opt.wLbl;
      function st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v; }
      st("liveMonthlyViews", numberWithCommas(opt.views));
      st("liveMonthlyEarn", moneyStr(opt.earn));
      st("liveWatchTime", numberWithCommas(opt.watch) + " hrs");
      drawEarnChart(stats, opt);
    }

    options.forEach(function(opt) {
      var div = document.createElement("div");
      div.className = "custom-dd-option" + (opt.key === "monthly" ? " active" : "");
      div.textContent = opt.label;
      div.onclick = function(e) {
        e.stopPropagation();
        menu.classList.remove("show");
        menu.querySelectorAll(".custom-dd-option").forEach(function(x) { x.classList.remove("active"); });
        div.classList.add("active");
        applyPeriod(opt);
      };
      menu.appendChild(div);
    });

    btn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      menu.classList.toggle("show");
    };
    if (btnText) btnText.textContent = "Monthly";
  }

  function applyLiveStatsToUi(stats) {
    function st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v; }
    st("liveChannelName", stats.name || "—");
    st("liveCreatedDate", stats.createdLabel || "Not available publicly");
    st("liveSubs", stats.subsText || numberWithCommas(stats.subs || 0));
    st("liveLifetimeEarn", moneyStr(stats.lifetimeEarn || 0));
    st("liveLifetimeViews", numberWithCommas(stats.lifetimeViews || 0));
    st("liveLifetimeWatch", numberWithCommas(stats.lifetimeWatch || 0) + " hrs");
    st("livePeriodViewsLabel", "Monthly Views");
    st("livePeriodEarnLabel", "Monthly Earnings");
    st("livePeriodWatchLabel", "Monthly Watch Time");
    st("liveMonthlyViews", numberWithCommas(stats.monthlyViews || 0));
    st("liveMonthlyEarn", moneyStr(stats.monthlyEarn || 0));
    st("liveWatchTime", numberWithCommas(stats.watchHours || 0) + " hrs");
    setLiveLogo(stats.logo || "");
    buildHistoryDropdown(stats);
    drawEarnChart(stats);
    var note = document.getElementById("liveDataNote");
    if (note) {
      note.style.display = "block";
      note.innerHTML = stats.realData
        ? '<span style="color:#00ff66;">●</span> Public subscriber data loaded. Earnings are estimates only.'
        : '<span style="color:#ff8500;">●</span> Estimated stats generated for query.';
    }
    var res = document.getElementById("liveResults");
    if (res) res.classList.add("show");
  }

  function searchChannels(query, callback) {
    var q = String(query || "").trim();
    if (q.length < 2) { callback([]); return; }
    var parsed = parseChannelInput(q);
    var searchQ = (parsed.handle || parsed.channelId || q).replace(/^@/, "").trim() || q;
    var apiIdx = 0;
    function nextApi() {
      if (apiIdx >= PIPED_APIS.length) { callback([]); return; }
      var url = PIPED_APIS[apiIdx++] + "/search?q=" + encodeURIComponent(searchQ) + "&filter=channels";
      fetchJson(url, 8000).then(function(data) {
        var items = (data && data.items) || [];
        var out = items.filter(function(it) { return !it.type || it.type === "channel"; }).map(function(it) {
          var id = "";
          if (it.url) {
            var m = String(it.url).match(/channel\/(UC[\w\-]+)/);
            if (m) id = m[1];
          }
          return {
            id: id,
            name: it.name || "Channel",
            logo: it.thumbnail || it.avatarUrl || "",
            subs: Number(it.subscriberCount != null ? it.subscriberCount : it.subscribers) || 0,
            url: it.url || (id ? ("https://www.youtube.com/channel/" + id) : "")
          };
        });
        out.sort(function(a, b) { return b.subs - a.subs; });
        callback(out.slice(0, 10));
      }).catch(nextApi);
    }
    nextApi();
  }

  function bindChannelSearch(inputId, suggestId, onPick) {
    var input = document.getElementById(inputId);
    var box = document.getElementById(suggestId);
    if (!input || !box) return;
    var timer = null;
    function hide() { box.classList.remove("show"); box.innerHTML = ""; }
    input.addEventListener("input", function() {
      var q = input.value.trim();
      clearTimeout(timer);
      if (q.length < 2) { hide(); return; }
      timer = setTimeout(function() {
        searchChannels(q, function(list) {
          if (input.value.trim() !== q) return;
          box.innerHTML = "";
          if (!list.length) { hide(); return; }
          list.forEach(function(ch) {
            var btn = document.createElement("button");
            btn.type = "button";
            btn.className = "channel-suggest-item";
            btn.innerHTML =
              (ch.logo ? '<img src="' + escapeHtml(ch.logo) + '" alt="" onerror="this.style.display=\'none\'">' : "") +
              '<div style="min-width:0;flex:1;"><div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(ch.name) + '</div>' +
              '<div style="font-size:10px;color:var(--muted);">' + numberWithCommas(ch.subs) + " subscribers</div></div>";
            btn.onclick = function(e) {
              e.preventDefault();
              e.stopPropagation();
              input.value = ch.id ? ("https://www.youtube.com/channel/" + ch.id) : (ch.url || ch.name);
              hide();
              if (typeof onPick === "function") onPick(ch);
            };
            box.appendChild(btn);
          });
          box.classList.add("show");
        });
      }, 350);
    });
    document.addEventListener("click", function(e) {
      if (!box.contains(e.target) && e.target !== input) hide();
    });
  }

  bindChannelSearch("liveChannelUrl", "liveSuggest", function() {
    var b = document.getElementById("liveGenerateBtn");
    if (b) b.click();
  });
  bindChannelSearch("approvalChannelUrl", "apprSuggest", function() {
    var b = document.getElementById("approvalCheckBtn");
    if (b) b.click();
  });

  var liveBtn = document.getElementById("liveGenerateBtn");
  if (liveBtn) {
    liveBtn.addEventListener("click", function() {
      var input = document.getElementById("liveChannelUrl");
      var url = input ? input.value.trim() : "";
      if (!url || url.length < 2) { alert("Please enter a YouTube channel name, @handle, or URL."); return; }
      liveBtn.disabled = true;
      liveBtn.innerHTML = '<span class="loading-spinner"></span> Fetching...';
      var parsed = parseChannelInput(url);
      fetchChannelMeta(parsed, function(meta) {
        var stats = generateFromMeta(parsed, meta);
        stats._rawUrl = url;
        lastLiveStats = stats;
        applyLiveStatsToUi(stats);
        liveBtn.disabled = false;
        liveBtn.innerHTML = '<i class="fas fa-bolt"></i> Generate Live Stats';
        addUserActivity("Live Channel Stats", stats.name + " (" + moneyStr(stats.monthlyEarn) + "/mo)", url);
      });
    });
  }

  var saveLiveBtn = document.getElementById("liveSaveHistoryBtn");
  if (saveLiveBtn) {
    saveLiveBtn.addEventListener("click", function() {
      if (!lastLiveStats || !lastLiveStats.name) {
        alert("Pehle Generate Live Stats par click karein.");
        return;
      }
      addChHistory(lastLiveStats, lastLiveStats._rawUrl || "");
      showToast("Saved to History ✓");
      addUserActivity("Save Channel History", lastLiveStats.name, lastLiveStats._rawUrl || "");
    });
  }

  var apprBtn = document.getElementById("approvalCheckBtn");
  if (apprBtn) {
    apprBtn.addEventListener("click", function() {
      var input = document.getElementById("approvalChannelUrl");
      var url = input ? input.value.trim() : "";
      if (!url || url.length < 2) { alert("Please enter a YouTube channel name, @handle, or URL."); return; }
      apprBtn.disabled = true;
      apprBtn.innerHTML = '<span class="loading-spinner"></span> Checking...';
      var parsed = parseChannelInput(url);
      fetchChannelMeta(parsed, function(meta) {
        var stats = generateFromMeta(parsed, meta);
        var statusBox = document.getElementById("approvalStatusBox");
        if (statusBox) {
          if (stats.monetized) {
            statusBox.innerHTML = '<div class="monetized-yes"><i class="fas fa-check-circle"></i> YPP Eligible (1,000+ public subs)</div><div style="font-size:11px;color:var(--muted);margin-top:4px;">Public subscriber threshold met. Actual Ads status is shown inside YouTube Studio.</div>';
          } else {
            statusBox.innerHTML = '<div class="monetized-no"><i class="fas fa-times-circle"></i> Below 1,000 Public Subscribers</div><div style="font-size:11px;color:var(--muted);margin-top:4px;">Need ~1,000 subscribers and watch-time threshold for YPP eligibility.</div>';
          }
        }
        function st(id, v) { var e = document.getElementById(id); if (e) e.textContent = v; }
        st("apprChannelName", stats.name);
        st("apprSubs", stats.subsText || numberWithCommas(stats.subs));
        st("apprNote", stats.monetized ? "Meets 1K+ subscriber threshold" : "Below 1K subscriber threshold");
        var abox = document.getElementById("apprLogoBox");
        if (abox) {
          abox.innerHTML = stats.logo
            ? '<img src="' + escapeHtml(stats.logo) + '" alt="logo" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--border);">'
            : '<div style="width:48px;height:48px;border-radius:50%;background:var(--btn-bg);display:flex;align-items:center;justify-content:center;color:#ff0000;"><i class="fab fa-youtube"></i></div>';
        }
        var res = document.getElementById("approvalResult");
        if (res) res.classList.add("show");
        apprBtn.disabled = false;
        apprBtn.innerHTML = '<i class="fas fa-search"></i> Check Monetization Status';
        addUserActivity("Monetization Check", stats.name + (stats.monetized ? " (1K+ subs)" : " (<1K subs)"), url);
      });
    });
  }

  applyDefaultRpmFromFilters(true);
  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Earnings Calculator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Earnings Calculator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Earnings Calculator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Earnings Calculator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Earnings Calculator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के डिजिटल क्रिएटर दौर में YouTube, Facebook, Instagram aur AdSense से आने वाली कमाई का सही अंदाज़ा लगाना बहुत ज़रूरी ho chuka hai. अगर आप रोज़ाना views, country, category और RPM के हिसाब से daily, monthly और yearly revenue देखते हैं तो गोल प्लान करना आसान हो जाता है. इस समस्या को ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Earnings Calculator PRO</strong> को एक 100% फ़्री, फ़ास्ट और लाइव रेवेन्यू एस्टिमेटर के रूप में तैयार किया गया है.",
    "आज के डिजिटल क्रिएटर युग में YouTube, Facebook, Instagram और AdSense से प्राप्त होने वाली आय का सही अनुमान लगाना अत्यंत आवश्यक हो गया है। यदि आप प्रतिदिन views, country, category और RPM के आधार पर दैनिक, मासिक और वार्षिक आय देखते हैं तो लक्ष्य निर्धारण सरल हो जाता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Earnings Calculator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और लाइव आय अनुमानक के रूप में तैयार किया गया है।",
    "For modern digital creators across YouTube, Facebook, Instagram, and AdSense, estimating potential revenue by views, region, category, and RPM helps set clear growth goals. Doing those calculations by hand every time takes extra effort. To make forecasting fast and clear, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Earnings Calculator PRO</strong> as a 100% free daily, monthly, and yearly earnings estimator.",
    "آج کے ڈیجیٹل دور میں YouTube، Facebook، Instagram اور AdSense سے متوقع آمدنی کا اندازہ لگانا نہایت مفید ہو چکا ہے۔ روزانہ views، ملک، کیٹیگری اور RPM کے مطابق یومیہ، ماہانہ اور سالانہ آمدنی کا حساب لگانے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Earnings Calculator PRO</strong> کو 100% مفت ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Earnings Calculator PRO क्या है और Revenue Estimation कैसे काम करता है?",
    "1. Earnings Calculator PRO क्या है और Revenue Estimation कैसे काम करता है?",
    "1. What Is Earnings Calculator PRO and How Does Revenue Estimation Work?",
    "1. Earnings Calculator PRO کیا ہے اور Revenue Estimation کیسے کام کرتا ہے؟"
  ],
  [
    "हर प्लेटफ़ॉर्म aur कंट्री का RPM और एंगेजमेंट अलग होता है, इसलिए बिना कैलकुलेशन के सिर्फ़ गेस करने से ग़लत एस्टिमेट मिलता है. हमारा यह एडवांस्ड <strong>Earnings Calculator PRO</strong> प्लेटफ़ॉर्म, कंट्री और कैटेगरी के मुताबिक़ डिफ़ॉल्ट RPM सेट करता है और USD/INR दोनों में daily, monthly और yearly रेंज दिखाता है. टाइपोग्राफ़ी स्टाइल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "प्रत्येक प्लेटफ़ॉर्म और देश का RPM तथा एंगेजमेंट भिन्न होता है, इसलिए बिना गणना के केवल अनुमान लगाने से ग़लत परिणाम मिल सकता है। हमारा यह उन्नत <strong>Earnings Calculator PRO</strong> प्लेटफ़ॉर्म, देश और श्रेणी के अनुसार डिफ़ॉल्ट RPM निर्धारित करता है तथा USD और INR दोनों में दैनिक, मासिक और वार्षिक आय सीमा दिखाता है। टाइपोग्राफ़ी स्टाइल के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Because RPM and audience value vary widely by platform, country, and niche, raw guessing often misses the mark. <strong>Earnings Calculator PRO</strong> sets a baseline RPM from your selected platform, country, and category while showing estimated daily, monthly, and yearly earnings in USD or INR — and <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is right there whenever you need text shadows.",
    "ہر پلیٹ فارم اور ملک کا RPM مختلف ہوتا ہے، اس لیے ہمارا <strong>Earnings Calculator PRO</strong> پلیٹ فارم، ملک اور کیٹیگری کے مطابق RPM سیٹ کر کے USD اور INR میں یومیہ، ماہانہ اور سالانہ آمدنی کا تخمینہ دکھاتا ہے، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "यहाँ आपको तीन टैब्स मिलते हैं — <strong>Calculator</strong> (स्लाइडर्स + USD/INR), <strong>Live Earning</strong> (चैनल लुकअप, स्टैट्स, ट्रेंड चार्ट और पीरियड फ़िल्टर) और <strong>Monetization</strong> (1,000+ पब्लिक सब्सक्राइबर थ्रेशोल्ड चेक).",
    "यहाँ आपको तीन टैब मिलते हैं — <strong>Calculator</strong> (स्लाइडर + USD/INR), <strong>Live Earning</strong> (चैनल खोज, आँकड़े, ट्रेंड चार्ट और अवधि फ़िल्टर) और <strong>Monetization</strong> (1,000+ सार्वजनिक सब्सक्राइबर पात्रता जाँच).",
    "Switch between three tabs — <strong>Calculator</strong> (sliders + USD/INR), <strong>Live Earning</strong> (channel lookup, stats, trend chart, and period selector), and <strong>Monetization</strong> (public 1,000+ subscriber threshold check).",
    "یہاں تین ٹیبز ملتے ہیں — <strong>Calculator</strong>، <strong>Live Earning</strong> اور <strong>Monetization</strong> — جن سے آپ آسانی سے تخمینہ اور چینل اسٹیٹس چیک کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ Views/Day या RPM वैल्यू पर क्लिक करके आप अपनी एग्ज़ैक्ट नंबर टाइप भी कर सकते हैं या स्लाइडर ड्रैग करके तुरंत नए फ़िगर्स देख सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार Views/Day या RPM मान पर क्लिक करके आप अपनी सटीक संख्या टाइप भी कर सकते हैं या स्लाइडर खिसकाकर तुरंत नए आँकड़े देख सकते हैं।",
    "Following workflow 1.1, drag the sliders or tap Views/Day or RPM directly to type custom values and inspect updated projections right away.",
    "ورک فلو 1.1 کے مطابق سلائیڈرز چلائیں یا Views/Day اور RPM پر کلک کر کے اپنی مطلوبہ ویلیو درج کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ पूरा कैलकुलेटर ब्राउज़र में काम करता है, इसलिए आपको किसी लॉगिन या पेड सब्सक्रिप्शन की ज़रूरत नहीं पड़ती.",
    "कार्यप्रवाह 1.2 के अनुसार संपूर्ण कैलकुलेटर ब्राउज़र में कार्य करता है, इसलिए किसी लॉगिन या सशुल्क योजना की आवश्यकता नहीं पड़ती।",
    "Following workflow 1.2, everything runs in your browser with zero account sign-up or paid plan required.",
    "ورک فلو 1.2 کے مطابق مکمل کیلکولیٹر براؤزر میں کام کرتا ہے، اس لیے کسی لاگ ان یا فیس کی ضرورت نہیں۔"
  ],
  [
    "<strong>Platform, Country और Category सिलेक्टर्स:</strong> अलग-अलग क्रिएटर्स और नीश के हिसाब से इंस्टेंट RPM एडजस्टमेंट.",
    "<strong>Platform, Country और Category चयन:</strong> विभिन्न क्रिएटर्स और विषयों के अनुसार त्वरित RPM समायोजन।",
    "<strong>Platform, Country &amp; Category Selectors:</strong> Adjust baseline RPM by platform, region, and content category.",
    "<strong>Platform، Country اور Category انتخاب:</strong> پلیٹ فارم، ملک اور کیٹیگری کے مطابق فوری RPM۔"
  ],
  [
    "<strong>USD और INR करेंसी टॉगल:</strong> एक क्लिक में डॉलर्स ($) और इंडियन रुपीज़ (₹) के बीच अर्निंग्स देखें.",
    "<strong>USD और INR मुद्रा टॉगल:</strong> एक क्लिक में डॉलर ($) और भारतीय रुपये (₹) के बीच आय देखें।",
    "<strong>USD &amp; INR Currency Toggle:</strong> Switch estimates between USD ($) and INR (₹) with one tap.",
    "<strong>USD اور INR کرنسی سوئچ:</strong> ایک کلک میں ڈالر ($) اور روپے (₹) میں آمدنی دیکھیں۔"
  ],
  [
    "<strong>Live Earning, ट्रेंड चार्ट और Monetization चेक:</strong> चैनल सर्च, पीरियड ड्रॉपडाउन, चार्ट और हिस्ट्री सेविंग एक ही जगह.",
    "<strong>Live Earning, ट्रेंड चार्ट और Monetization जाँच:</strong> चैनल खोज, अवधि ड्रॉपडाउन, चार्ट और इतिहास सहेजना एक ही स्थान पर।",
    "<strong>Live Earning, Trend Chart &amp; Monetization Check:</strong> Channel lookup, period filter, chart preview, and history saving in one workspace.",
    "<strong>Live Earning، ٹرینڈ چارٹ اور Monetization چیک:</strong> چینل سرچ، پیریڈ سلیکٹر، چارٹ اور ہسٹری ایک ہی جگہ۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना प्लेटफ़ॉर्म, कंट्री और कैटेगरी चुन कर views और RPM स्लाइडर्स सेट करें.",
    "<strong>जाँच सूची 1.1:</strong> अपना प्लेटफ़ॉर्म, देश और श्रेणी चुनकर views और RPM स्लाइडर सेट करें।",
    "<strong>Checklist 1.1:</strong> Choose your platform, country, and category, then set daily views and RPM.",
    "<strong>چیک لسٹ 1.1:</strong> پلیٹ فارم، ملک اور کیٹیگری منتخب کر کے views اور RPM سیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> डेली, मंथली और इयरली रेंज चेक करें और करेंसी टॉगल से INR या USD देखें.",
    "<strong>जाँच सूची 1.2:</strong> दैनिक, मासिक और वार्षिक आय सीमा जाँचें तथा मुद्रा टॉगल से INR या USD देखें।",
    "<strong>Checklist 1.2:</strong> Review daily, monthly, and yearly projections and toggle between USD and INR.",
    "<strong>چیک لسٹ 1.2:</strong> یومیہ، ماہانہ اور سالانہ تخمینہ دیکھیں اور USD یا INR میں تبدیل کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> रेवेन्यू एस्टिमेशन एक इंडिकेटिव फ़ोरकास्ट है जो CPM, ad fill rate और watch time के हिसाब से कम या ज़्यादा हो सकती है.",
    "<strong>मुख्य लाभ:</strong> आय अनुमान एक संकेतात्मक पूर्वानुमान है जो CPM, विज्ञापन भराव दर और वॉच टाइम के अनुसार कम या अधिक हो सकता है।",
    "<strong>Core Advantage:</strong> Revenue estimates provide a practical planning range that varies with CPM, ad fill rate, and watch time.",
    "<strong>بنیادی فائدہ:</strong> آمدنی کا تخمینہ منصوبہ بندی کے لیے رہنمائی دیتا ہے جو CPM اور watch time کے مطابق بدل سکتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Earnings Calculator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Earnings Calculator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Earnings Calculator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Earnings Calculator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Channel Check History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Channel Check History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Channel Check History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Channel Check History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein एनालिटिक्स चेक करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में एनालिटिक्स जाँचते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while reviewing projections at night and tap Theme (1/30) to pick your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Calculator, Live Earning स्टैट्स, ट्रेंड चार्ट aur Monetization चेक",
    "3. Calculator, Live Earning आँकड़े, ट्रेंड चार्ट और Monetization जाँच",
    "3. Calculator, Live Earning Stats, Trend Chart, and Monetization Check",
    "3. Calculator، Live Earning اعدادوشمار، ٹرینڈ چارٹ اور Monetization چیک"
  ],
  [
    "<strong>Calculator</strong> टैब mein प्लेटफ़ॉर्म, कंट्री, कैटेगरी, डेली व्यूज़ aur RPM se daily, monthly aur yearly रेंज बनती है. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur टेक्स्ट एनालिसिस के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "<strong>Calculator</strong> टैब में प्लेटफ़ॉर्म, देश, श्रेणी, दैनिक व्यूज़ और RPM से दैनिक, मासिक और वार्षिक आय सीमा बनती है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और टेक्स्ट विश्लेषण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "The <strong>Calculator</strong> tab computes daily, monthly, and yearly ranges from platform, country, category, daily views, and RPM — and when you need unit conversions or word counts, check out <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "<strong>Calculator</strong> ٹیب میں پلیٹ فارم، ملک، کیٹیگری، روزانہ views اور RPM سے آمدنی کا اندازہ بنتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "<strong>Live Earning</strong> टैब mein चैनल नेम, @handle ya URL डाल कर स्टैट्स, ट्रेंड चार्ट aur पीरियड फ़िल्टर (Today, Weekly, Monthly, Last 6 Months, Lifetime) देखें aur <strong>Save to History</strong> se सेव करें.",
    "<strong>Live Earning</strong> टैब में चैनल नाम, @handle या URL डालकर आँकड़े, ट्रेंड चार्ट और अवधि फ़िल्टर (Today, Weekly, Monthly, Last 6 Months, Lifetime) देखें तथा <strong>Save to History</strong> से सहेजें।",
    "In <strong>Live Earning</strong>, enter a channel name, @handle, or URL to inspect stats, explore the trend chart, switch periods, and save results with <strong>Save to History</strong>.",
    "<strong>Live Earning</strong> ٹیب میں چینل کا نام، @handle یا URL درج کر کے اعدادوشمار، چارٹ اور پیریڈ دیکھیں اور <strong>Save to History</strong> سے محفوظ کریں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ <strong>Monetization</strong> टैब mein चैनल सर्च ya चेक करके aap 1,000+ पब्लिक सब्सक्राइबर YPP थ्रेशोल्ड स्टेटस देख सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार <strong>Monetization</strong> टैब में चैनल खोज या जाँच करके आप 1,000+ सार्वजनिक सब्सक्राइबर YPP पात्रता स्थिति देख सकते हैं।",
    "Following workflow 3.1, use the <strong>Monetization</strong> tab to check whether a channel meets the public 1,000+ subscriber YPP threshold.",
    "ورک فلو 3.1 کے مطابق <strong>Monetization</strong> ٹیب میں چینل چیک کر کے 1,000+ سبسکرائبرز کی اہلیت دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ apni pasand ka चैनल रिपोर्ट Save to History mein रखें taaki aap baad mein bhi डाउनलोड, प्रीव्यू ya शेयर kar sakein.",
    "कार्यप्रवाह 3.2 के अनुसार अपनी पसंद की चैनल रिपोर्ट Save to History में रखें ताकि आप बाद में भी डाउनलोड या शेयर कर सकें।",
    "Following workflow 3.2, save channel checks to history so you can revisit, download, or share them later.",
    "ورک فلو 3.2 کے مطابق چینل رپورٹس ہسٹری میں محفوظ رکھیں تاکہ بعد میں ڈاؤن لوڈ یا شیئر کر سکیں۔"
  ],
  [
    "<strong>इंटरैक्टिव रेवेन्यू स्लाइडर्स + डायरेक्ट एडिट:</strong> Views/Day aur RPM स्लाइडर्स ya क्लिक-टू-टाइप se इंस्टेंट कैलकुलेशन.",
    "<strong>इंटरैक्टिव आय स्लाइडर + सीधा संपादन:</strong> Views/Day और RPM स्लाइडर या क्लिक करके टाइप करने से त्वरित गणना।",
    "<strong>Interactive Revenue Sliders + Direct Edit:</strong> Drag sliders or tap numbers directly to enter custom Views/Day and RPM.",
    "<strong>انٹرایکٹو سلائیڈرز اور ڈائریکٹ ایڈٹ:</strong> Views/Day اور RPM سلائیڈرز یا کلک کر کے فوری حساب۔"
  ],
  [
    "<strong>Live Channel स्टैट्स और पीरियड फ़िल्टर:</strong> Today, Weekly, Monthly, Last 6 Months aur Lifetime व्यू के साथ चार्ट.",
    "<strong>Live Channel आँकड़े और अवधि फ़िल्टर:</strong> Today, Weekly, Monthly, Last 6 Months और Lifetime दृश्य के साथ चार्ट।",
    "<strong>Live Channel Stats &amp; Period Filter:</strong> View Today, Weekly, Monthly, Last 6 Months, and Lifetime estimates with an interactive chart.",
    "<strong>Live Channel اعدادوشمار اور پیریڈ:</strong> Today، Weekly، Monthly، Last 6 Months اور Lifetime تفصیلات چارٹ کے ساتھ۔"
  ],
  [
    "<strong>Save to History एक्शन:</strong> एक क्लिक mein करंट चैनल रिपोर्ट को Channel Check History बॉक्स में सेव करें.",
    "<strong>Save to History सुविधा:</strong> एक क्लिक में वर्तमान चैनल रिपोर्ट को Channel Check History बॉक्स में सहेजें।",
    "<strong>Save to History Action:</strong> Save the current channel report into Channel Check History in one tap.",
    "<strong>Save to History بٹن:</strong> ایک کلک میں چینل رپورٹ ہسٹری باکس میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Live Earning टैब mein चैनल नेम ya @handle डाल कर स्टैट्स aur चार्ट चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> Live Earning टैब में चैनल नाम या @handle डालकर आँकड़े और चार्ट जाँचें।",
    "<strong>Checklist 3.1:</strong> Enter a channel name or @handle in Live Earning and inspect the stats and trend chart.",
    "<strong>چیک لسٹ 3.1:</strong> Live Earning ٹیب میں چینل کا نام یا @handle لکھ کر اعدادوشمار اور چارٹ چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी चैनल चेक्स ko Save to History se सेव करें aur पीरियड ड्रॉपडाउन से टाइमलाइन बदलें.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण चैनल जाँच Save to History से सहेजें और अवधि ड्रॉपडाउन से समय-सीमा बदलें।",
    "<strong>Checklist 3.2:</strong> Save important channel checks to history and switch time periods from the dropdown.",
    "<strong>چیک لسٹ 3.2:</strong> اہم چینل چیکس ہسٹری میں محفوظ کریں اور پیریڈ ڈراپ ڈاؤن سے دورانیہ بدلیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> पब्लिक सब्सक्राइबर काउंट aur एस्टिमेटेड RPM के आधार पर बनाया गया रिपोर्ट प्लानिंग के लिए बेस्ट है, जबकि फ़ाइनल पेआउट डैशबोर्ड पर दिखता है.",
    "<strong>सर्वोत्तम अभ्यास:</strong> सार्वजनिक सब्सक्राइबर संख्या और अनुमानित RPM के आधार पर तैयार रिपोर्ट योजना के लिए उपयोगी है, जबकि अंतिम भुगतान डैशबोर्ड पर दिखता है।",
    "<strong>Best Practice:</strong> Use channel estimates for goal planning while relying on your official creator dashboard for exact payout figures.",
    "<strong>بہترین طریقہ:</strong> تخمینہ شدہ رپورٹس منصوبہ بندی کے لیے بہترین ہیں جبکہ حتمی ادائیگی ڈیش بورڈ پر نظر آتی ہے۔"
  ],
  [
    "4. Channel Check History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Channel Check History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Channel Check History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Channel Check History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Channel Check History</strong> बॉक्स mein aapke saved चैनल रिकॉर्ड्स (200 latest entries tak) show hote hain. हर कार्ड par <strong>Load</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Channel Check History</strong> बॉक्स में आपके सहेजे गए चैनल रिकॉर्ड (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Load</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Channel Check History</strong> storing up to 200 saved channel entries with <strong>Load</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Channel Check History</strong> باکس میں محفوظ چینل ریکارڈز کے ساتھ <strong>Load</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur जहाँ भी आप पेस्ट करते हैं वहाँ चैनल समरी के साथ इस वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी हिस्ट्री कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ चैनल सारांश के साथ इस वेबसाइट पेज का लिंक शेयर होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
    "Tapping <strong>Share</strong> on a history card opens the mobile share menu with the channel summary and this website page link so pasting shares both, while deleted items stay in <strong>Recovery Manager</strong> for <strong>30 days</strong>.",
    "کسی بھی ہسٹری کارڈ پر <strong>Share</strong> دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور خلاصے کے ساتھ ویب سائٹ پیج کا لنک شیئر ہوتا ہے، جبکہ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 ke मुताबिक़ All Delete दबाने par करंट थीम से मैच करता हुआ कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने par रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार All Delete दबाने पर वर्तमान थीम से मेल खाता हुआ पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete دبانے پر موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Channel Check History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Channel Check History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Channel Check History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Channel Check History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>नेटिव मोबाइल शेयर विद लिंक:</strong> Share बटन मोबाइल शेयर शीट खोलता है aur पेस्ट करने par रिपोर्ट के साथ पेज का लिंक शेयर होता है.",
    "<strong>नेटिव मोबाइल शेयर व लिंक:</strong> Share बटन मोबाइल शेयर शीट खोलता है और पेस्ट करने पर रिपोर्ट के साथ पेज का लिंक शेयर होता है।",
    "<strong>Native Mobile Share With Link:</strong> Share triggers the native mobile share sheet with the summary and website link.",
    "<strong>نیٹیو موبائل شیئر اور لنک:</strong> Share بٹن موبائل شیئر مینو کھولتا ہے اور پیسٹ کرنے پر رپورٹ کے ساتھ پیج کا لنک شیئر ہوتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक hi row mein Back, Mark (गोल टिक <code>●</code> ke saath), All Delete (themed popup) aur Restore बटन milte hain.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Channel Check History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Channel Check History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Channel Check History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Channel Check History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी चैनल रिपोर्ट्स ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण चैनल रिपोर्ट का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important channel reports using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم چینل رپورٹس کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "<strong>समान SVG सोशल आइकन:</strong> हेडर मेनू ड्रॉअर aur फ़ुटर dono mein clean vector SVG सोशल बटन diye gaye hain.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Earnings Calculator PRO</strong> har creator, blogger, marketer aur student ke liye ek bharosemand tool hai. Apni revenue calculations banayein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Earnings Calculator PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर, मार्केटर और छात्र के लिए एक विश्वसनीय उपकरण है। अपनी आय गणना करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Earnings Calculator PRO</strong> is a dependable tool for creators, bloggers, marketers, and students — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Earnings Calculator PRO</strong> ہر کریئیٹر، بلاگر اور طالب علم کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Revenue सूट:</strong> Calculator, Live Earning, Monetization चेक, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Revenue सूट:</strong> Calculator, Live Earning, Monetization जाँच, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Revenue Suite:</strong> Calculator, Live Earning, Monetization check, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Revenue سوٹ:</strong> Calculator، Live Earning، Monetization چیک، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा स्लाइडर्स, करेंसी aur चैनल स्टैट्स वेरिफ़ाई karne ke baad use karein.",
    "<strong>जाँच सूची 6.1:</strong> सदैव स्लाइडर, मुद्रा और चैनल आँकड़े सत्यापित करने के बाद उपयोग करें।",
    "<strong>Checklist 6.1:</strong> Always verify sliders, currency, and channel figures before planning around estimates.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ سلائیڈرز، کرنسی اور چینل اعدادوشمار چیک کرنے کے بعد استعمال کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी चैनल चेक हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण चैनल जाँच इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important channel history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم چینل ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा रियलिस्टिक RPM के saath रेवेन्यू एस्टिमेट banayein aur apni चैनल हिस्ट्री ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव यथार्थवादी RPM के साथ आय अनुमान बनाएँ और अपने चैनल इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always plan with realistic RPM assumptions and keep a JSON backup of your channel history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ حقیقت پسندانہ RPM کے ساتھ اندازہ لگائیں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_channel_check_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_channel_check_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_earnings_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_earnings_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Channel Check History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Channel Check History!");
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
          a.download = "earnings_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_Earnings_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Channel Check History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_Earnings_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Earnings Calculator PRO",
          backupType: "Channel Check History",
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
            alert("Channel Check History backup successfully imported and restored!");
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

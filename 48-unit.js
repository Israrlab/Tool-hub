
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
  try { idx = parseInt(localStorage.getItem("israr_unitconv_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_unitconv_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_unitconv_theme_idx", String(idx)); localStorage.setItem("israr_unitconv_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_unitconv_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_unitconv_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. ALL UNIT CONVERTER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initAllUnitConverterTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAllUnitConverterTool);
    return;
  }

  window.transactions = window.transactions || [];
  window.conversionHistory = window.conversionHistory || [];
  window.recoveryItems = window.recoveryItems || [];
  window.calcCur = "0";
  window.calcPrev = null;
  window.calcOp = null;
  window.calcReset = false;
  window.calcMem = 0;
  window.calcExpr = "";
  window.transMarked = window.transMarked || {};
  window.transCurrentIndex = null;

  var toast = document.getElementById("toast");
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

  window.setActiveMode = function(mode) {
    var cv = document.getElementById("modeConvertView");
    var ca = document.getElementById("modeCalcView");
    var tr = document.getElementById("modeTransView");
    var b1 = document.getElementById("modeConvertBtn");
    var b2 = document.getElementById("modeCalcBtn");
    var b3 = document.getElementById("modeTransBtn");
    if (cv) cv.style.display = (mode === "convert") ? "block" : "none";
    if (ca) ca.style.display = (mode === "calc") ? "block" : "none";
    if (tr) tr.style.display = (mode === "transaction") ? "block" : "none";
    if (b1) b1.classList.toggle("active-mode", mode === "convert");
    if (b2) b2.classList.toggle("active-mode", mode === "calc");
    if (b3) b3.classList.toggle("active-mode", mode === "transaction");
    if (mode === "transaction" && typeof window.renderTransactionList === "function") window.renderTransactionList();
    if (mode === "calc" && typeof updateCalcUI === "function") updateCalcUI();
  };

  var CONVERSION_DATA = {
    "Length": { "Meter (m)": 1, "Kilometer (km)": 1000, "Centimeter (cm)": 0.01, "Millimeter (mm)": 0.001, "Mile (mi)": 1609.34, "Yard (yd)": 0.9144, "Foot (ft)": 0.3048, "Inch (in)": 0.0254 },
    "Mass (Weight)": { "Kilogram (kg)": 1, "Gram (g)": 0.001, "Milligram (mg)": 1e-6, "Tonne (t)": 1000, "Pound (lb)": 0.453592, "Ounce (oz)": 0.0283495 },
    "Volume": { "Liter (L)": 1, "Cubic Meter (m³)": 1000, "Milliliter (mL)": 0.001, "US Gallon (gal)": 3.78541, "US Quart (qt)": 0.946353, "US Pint (pt)": 0.473176, "Imperial Gallon (gal)": 4.54609 },
    "Area": { "Square Meter (m²)": 1, "Square Kilometer (km²)": 1e6, "Hectare (ha)": 10000, "Square Mile (mi²)": 2589988.11, "Acre (ac)": 4046.86, "Square Foot (ft²)": 0.092903 },
    "Speed": { "Meters per Second (m/s)": 1, "Kilometers per Hour (km/h)": 0.277778, "Miles per Hour (mph)": 0.44704, "Knots (kn)": 0.514444, "Feet per Second (ft/s)": 0.3048 },
    "Temperature": { "Celsius (°C)": "celsius", "Fahrenheit (°F)": "fahrenheit", "Kelvin (K)": "kelvin" },
    "Time": { "Second (s)": 1, "Minute (min)": 60, "Hour (hr)": 3600, "Day (d)": 86400, "Week (wk)": 604800, "Year (365 days)": 31536000 },
    "Data Storage": { "Byte (B)": 1, "Kilobyte (KB)": 1024, "Megabyte (MB)": Math.pow(1024, 2), "Gigabyte (GB)": Math.pow(1024, 3), "Terabyte (TB)": Math.pow(1024, 4), "Bit (b)": 0.125 }
  };

  var categorySelect = document.getElementById("category-select");
  var fromUnitSelect = document.getElementById("from-unit-select");
  var toUnitSelect = document.getElementById("to-unit-select");
  var inputValue = document.getElementById("input-value");
  var resultBox = document.getElementById("result-box");
  var convertBtn = document.getElementById("convert-btn");

  function populateCategories() {
    categorySelect.innerHTML = Object.keys(CONVERSION_DATA).map(function(cat) {
      return '<option value="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</option>";
    }).join("");
  }

  function updateUnitSelectors() {
    var units = Object.keys(CONVERSION_DATA[categorySelect.value] || {});
    fromUnitSelect.innerHTML = units.map(function(u) { return '<option value="' + escapeHtml(u) + '">' + escapeHtml(u) + "</option>"; }).join("");
    toUnitSelect.innerHTML = units.map(function(u) { return '<option value="' + escapeHtml(u) + '">' + escapeHtml(u) + "</option>"; }).join("");
    if (units.length > 1) {
      fromUnitSelect.selectedIndex = 0;
      toUnitSelect.selectedIndex = 1;
    }
  }

  function convertTemperature(val, from, to) {
    var c;
    if (from.indexOf("Celsius") !== -1) c = val;
    else if (from.indexOf("Fahrenheit") !== -1) c = (val - 32) * 5 / 9;
    else c = val - 273.15;
    if (to.indexOf("Celsius") !== -1) return c;
    if (to.indexOf("Fahrenheit") !== -1) return c * 9 / 5 + 32;
    return c + 273.15;
  }

  function performConversion() {
    var cat = categorySelect.value;
    var from = fromUnitSelect.value;
    var to = toUnitSelect.value;
    var val = parseFloat(inputValue.value);
    if (isNaN(val)) {
      resultBox.innerHTML = '<div class="resVal">Invalid</div>';
      return;
    }
    var result;
    if (cat === "Temperature") {
      result = convertTemperature(val, from, to);
    } else {
      var data = CONVERSION_DATA[cat];
      var base = val * (data[from] || 1);
      result = base / (data[to] || 1);
    }
    var rounded = Number(result.toPrecision(10));
    resultBox.classList.remove("glow");
    void resultBox.offsetWidth;
    resultBox.classList.add("glow");
    resultBox.innerHTML =
      '<div class="eq">' + escapeHtml(val) + " " + escapeHtml(from) + " =</div>" +
      '<div class="resVal">' + escapeHtml(rounded) + "</div>" +
      '<div class="resUnit">' + escapeHtml(to) + "</div>";
    scheduleSaveConversionHistory(val + " " + from + " = " + rounded + " " + to, cat);
  }

  function scheduleSaveConversionHistory(_textLine, _catName) {
    // Unit conversions are not saved in History; only Calculator calculations are saved in History.
  }

  function swapFromToUnits() {
    var a = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = a;
  }

  categorySelect.addEventListener("change", function() {
    updateUnitSelectors();
    performConversion();
  });
  fromUnitSelect.addEventListener("change", performConversion);
  toUnitSelect.addEventListener("change", performConversion);
  if (inputValue) {
    inputValue.addEventListener("input", performConversion);
    inputValue.addEventListener("keydown", function(e) { if (e.key === "Enter") performConversion(); });
  }
  if (convertBtn) {
    convertBtn.addEventListener("click", function() {
      swapFromToUnits();
      performConversion();
      showToast("Units swapped");
      addUserActivity("Swap & Convert", categorySelect.value + ": " + inputValue.value, "");
    });
  }

  var conversionHistory = [];
  try { conversionHistory = JSON.parse(localStorage.getItem("israr_unitconv_history") || "[]") || []; } catch (e) {}
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  populateCategories();
  updateUnitSelectors();
  performConversion();

  function saveHistory() {
    if (conversionHistory.length > 200) conversionHistory = conversionHistory.slice(0, 200);
    try { localStorage.setItem("israr_unitconv_history", JSON.stringify(conversionHistory)); } catch (e) {}
  }

  function saveRecoveryArr(arr) {
    var now = Date.now();
    var cleaned = (arr || []).filter(function(r) { return (now - (r.deletedAt || r.time || now)) < 30 * 24 * 60 * 60 * 1000; });
    if (cleaned.length > 300) cleaned = cleaned.slice(0, 300);
    try { localStorage.setItem("israr_unitconv_recovery", JSON.stringify(cleaned)); } catch (e) {}
    return cleaned;
  }

  function moveToRecovery(item) {
    var curRec = [];
    try { curRec = JSON.parse(localStorage.getItem("israr_unitconv_recovery") || "[]") || []; } catch (e) {}
    curRec.unshift(Object.assign({}, item, { deletedAt: Date.now() }));
    saveRecoveryArr(curRec);
  }

  function openCalcHistoryPdf(entry) {
    var dStr = entry.time ? new Date(entry.time).toLocaleString() : new Date().toLocaleString();
    var fullHisab = String(entry.text || "");
    var win = window.open("", "_blank");
    if (!win) { showToast("Please allow pop-ups to open PDF"); return; }
    win.document.write(
      '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Calculator Hisab PDF</title>' +
      '<style>body{font-family:Arial,sans-serif;background:#f4f6fb;color:#111827;margin:0;padding:18px;}' +
      '.sheet{max-width:680px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);}' +
      '.hdr{background:linear-gradient(120deg,#4f46e5,#6366f1);color:#fff;padding:16px 20px;}' +
      '.hdr h2{margin:0;font-size:18px;}.hdr p{margin:4px 0 0;font-size:12px;opacity:0.9;}' +
      '.body{padding:18px 20px;font-size:14px;line-height:1.7;}' +
      '.box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin:12px 0;font-size:15px;font-weight:700;word-break:break-word;}' +
      '.ftr{padding:12px 20px;background:#f8fafc;border-top:1px solid #e2e8f0;font-size:11.5px;color:#64748b;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;}</style></head><body>' +
      '<div class="sheet">' +
        '<div class="hdr"><h2>Israr Tool Zone – Calculator Hisab Statement</h2><p>All Unit Converter PRO • Calculation Receipt</p></div>' +
        '<div class="body">' +
          '<div><b>Pura Hisab:</b></div>' +
          '<div class="box">' + escapeHtml(fullHisab) + '</div>' +
          '<div><b>Date &amp; Time:</b> ' + escapeHtml(dStr) + '</div>' +
          '<div style="margin-top:6px;"><b>Category / Mode:</b> ' + escapeHtml(entry.cat || "Calculator") + '</div>' +
          '<div style="margin-top:6px;"><b>Website:</b> https://www.technoisrar.in/</div>' +
        '</div>' +
        '<div class="ftr"><span>Generated by Israr Tool Zone</span><span>www.technoisrar.in</span></div>' +
      '</div></body></html>'
    );
    win.document.close();
    win.print();
  }

  function renderHistory() {
    try { conversionHistory = JSON.parse(localStorage.getItem("israr_unitconv_history") || "[]") || []; } catch (e) {}
    var q = ((historySearch && historySearch.value) || "").toLowerCase().trim();
    var list = conversionHistory || [];
    if (q) list = list.filter(function(h) { return String(h.text || "").toLowerCase().includes(q); });
    if (historyCount) historyCount.textContent = "Total: " + conversionHistory.length;
    historyList.innerHTML = "";
    if (!list.length) {
      historyList.innerHTML = '<div style="text-align:center;color:var(--muted);font-size:11.5px;padding:16px;">Calculator history empty. Calculator se hisab jodein.</div>';
      if (deleteAllBtn) deleteAllBtn.disabled = conversionHistory.length === 0;
      return;
    }
    list.slice(0, 50).forEach(function(h) {
      var item = document.createElement("div");
      item.className = "hist-item";
      var highlight = q ? escapeHtml(h.text).replace(new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\\\$&") + ")", "ig"), "<mark>$1</mark>") : escapeHtml(h.text);
      item.innerHTML =
        '<div class="hist-text-line">' + highlight + "</div>" +
        '<div class="hist-time-line">' + escapeHtml(new Date(h.time).toLocaleString()) + " • " + escapeHtml(h.cat || "Calculator") + "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-act="copy">Copy</button>' +
          '<button type="button" class="h-btn" data-act="pdf">PDF</button>' +
          '<button type="button" class="h-btn" data-act="share">Share</button>' +
          '<button type="button" class="h-btn del" data-act="del">Delete</button>' +
        "</div>";
      item.querySelector('[data-act="copy"]').onclick = function() {
        var hisabText = h.text || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(hisabText).catch(function() {});
        }
        showToast("Hisab copied!");
      };
      item.querySelector('[data-act="pdf"]').onclick = function() {
        openCalcHistoryPdf(h);
      };
      item.querySelector('[data-act="share"]').onclick = function() {
        var siteUrl = (window.location.href && window.location.href.indexOf("http") === 0)
          ? window.location.href.split("#")[0]
          : "https://www.technoisrar.in/";
        var sharePayload = "Hisab: " + (h.text || "") + "\nWebsite: " + siteUrl;
        if (navigator.share) {
          navigator.share({ title: "Calculator Hisab", text: sharePayload, url: siteUrl }).catch(function() {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(sharePayload).catch(function() {});
        }
        showToast("Hisab & website link shared!");
      };
      item.querySelector('[data-act="del"]').onclick = function() {
        var idx = conversionHistory.findIndex(function(x) { return x.time === h.time && x.text === h.text; });
        if (idx > -1) {
          moveToRecovery(conversionHistory[idx]);
          conversionHistory.splice(idx, 1);
          saveHistory();
          renderHistory();
          showToast("Moved to Recovery");
        }
      };
      historyList.appendChild(item);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = conversionHistory.length === 0;
  }
  window.renderHistoryList = renderHistory;

  if (historySearch) historySearch.addEventListener("input", renderHistory);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!conversionHistory.length) return;
    if (!confirm("Delete all conversion history? Items will move to Recovery.")) return;
    conversionHistory.forEach(function(h) { moveToRecovery(h); });
    conversionHistory = [];
    saveHistory();
    renderHistory();
    showToast("All moved to Recovery");
  });
  renderHistory();

  function getCalcDisplay() { return document.getElementById("calcDisplay"); }
  function getCalcExpr() { return document.getElementById("calcExpr"); }
  function updateCalcUI() {
    var d = getCalcDisplay();
    var e = getCalcExpr();
    if (d) d.textContent = (window.calcCur != null ? String(window.calcCur) : "0");
    if (e) e.textContent = (window.calcExpr != null ? String(window.calcExpr) : "");
  }
  function calcDoOp(a, b, op) {
    a = parseFloat(a); b = parseFloat(b);
    if (isNaN(a) || isNaN(b)) return 0;
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    if (op === "/") return b !== 0 ? a / b : 0;
    return b;
  }
  function calcFormat(n) {
    if (!isFinite(n)) return "Error";
    return parseFloat(Number(n).toFixed(10)).toString();
  }

  try { window.transactions = JSON.parse(localStorage.getItem("israr_unitconv_transactions") || "[]") || []; } catch (e) {}
  function saveTransactions() {
    if (window.transactions.length > 200) window.transactions = window.transactions.slice(0, 200);
    try { localStorage.setItem("israr_unitconv_transactions", JSON.stringify(window.transactions)); } catch (e) {}
  }
  function addTransaction(expr, result) {
    window.transactions.unshift({ expr: expr, result: result, time: Date.now() });
    saveTransactions();
    if (document.getElementById("modeTransView") && document.getElementById("modeTransView").style.display !== "none") {
      if (typeof window.renderTransactionList === "function") window.renderTransactionList();
    }
  }

  var __calcSoundOn = true;
  var __calcVibOn = true;
  try {
    __calcSoundOn = localStorage.getItem("israr_calc_sound_on") !== "false";
    __calcVibOn = localStorage.getItem("israr_calc_vib_on") !== "false";
  } catch (e) {}

  var __calcAudioCtx = null;
  function playCalcClickSound(isEquals) {
    if (!__calcSoundOn) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!__calcAudioCtx) __calcAudioCtx = new AC();
      if (__calcAudioCtx.state === "suspended") __calcAudioCtx.resume();
      var now = __calcAudioCtx.currentTime;
      var osc = __calcAudioCtx.createOscillator();
      var gain = __calcAudioCtx.createGain();
      osc.type = isEquals ? "triangle" : "sine";
      osc.frequency.setValueAtTime(isEquals ? 880 : 620, now);
      osc.frequency.exponentialRampToValueAtTime(isEquals ? 1180 : 340, now + (isEquals ? 0.09 : 0.045));
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(isEquals ? 0.28 : 0.2, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + (isEquals ? 0.095 : 0.05));
      osc.connect(gain);
      gain.connect(__calcAudioCtx.destination);
      osc.start(now);
      osc.stop(now + (isEquals ? 0.1 : 0.055));
    } catch (e) {}
  }

  function triggerCalcVibration(isEquals) {
    if (!__calcVibOn) return;
    try {
      if (navigator.vibrate) navigator.vibrate(isEquals ? [35, 25, 45] : 22);
    } catch (e) {}
  }

  function syncCalcFeedbackBtns() {
    var sBtn = document.getElementById("calcSoundToggleBtn");
    var sIcon = document.getElementById("calcSoundIcon");
    var sLbl = document.getElementById("calcSoundLabel");
    if (sIcon) sIcon.className = __calcSoundOn ? "fas fa-volume-up" : "fas fa-volume-mute";
    if (sLbl) sLbl.textContent = __calcSoundOn ? "Sound: ON" : "Sound: OFF";
    if (sBtn) sBtn.style.opacity = __calcSoundOn ? "1" : "0.65";

    var vBtn = document.getElementById("calcVibToggleBtn");
    var vLbl = document.getElementById("calcVibLabel");
    if (vLbl) vLbl.textContent = __calcVibOn ? "Vibrate: ON" : "Vibrate: OFF";
    if (vBtn) vBtn.style.opacity = __calcVibOn ? "1" : "0.65";
  }

  var sToggleBtn = document.getElementById("calcSoundToggleBtn");
  if (sToggleBtn) {
    sToggleBtn.addEventListener("click", function() {
      __calcSoundOn = !__calcSoundOn;
      try { localStorage.setItem("israr_calc_sound_on", String(__calcSoundOn)); } catch (e) {}
      syncCalcFeedbackBtns();
      if (__calcSoundOn) playCalcClickSound(false);
    });
  }
  var vToggleBtn = document.getElementById("calcVibToggleBtn");
  if (vToggleBtn) {
    vToggleBtn.addEventListener("click", function() {
      __calcVibOn = !__calcVibOn;
      try { localStorage.setItem("israr_calc_vib_on", String(__calcVibOn)); } catch (e) {}
      syncCalcFeedbackBtns();
      if (__calcVibOn) triggerCalcVibration(false);
    });
  }
  syncCalcFeedbackBtns();

  function handleCalcKey(v) {
    playCalcClickSound(v === "=");
    triggerCalcVibration(v === "=");
    if (window.calcCur == null) window.calcCur = "0";
    if (window.calcExpr == null) window.calcExpr = "";
    if (typeof window.calcReset !== "boolean") window.calcReset = false;
    if (typeof window.calcMem !== "number") window.calcMem = 0;

    if (v === "C") {
      window.calcCur = "0"; window.calcPrev = null; window.calcOp = null; window.calcReset = false; window.calcExpr = "";
    } else if (v === "mc") {
      window.calcMem = 0; showToast("Memory cleared");
    } else if (v === "m+") {
      window.calcMem += parseFloat(window.calcCur) || 0; showToast("Memory +");
    } else if (v === "m-") {
      window.calcMem -= parseFloat(window.calcCur) || 0; showToast("Memory -");
    } else if (v === "mr") {
      window.calcCur = calcFormat(window.calcMem); window.calcReset = true;
    } else if (v === "pm" || v === "±") {
      if (window.calcCur !== "0") {
        window.calcCur = window.calcCur.charAt(0) === "-" ? window.calcCur.slice(1) : "-" + window.calcCur;
      }
    } else if (v === "%") {
      window.calcCur = calcFormat((parseFloat(window.calcCur) || 0) / 100);
    } else if (v === "bs") {
      if (window.calcReset) {
        window.calcCur = "0"; window.calcReset = false;
      } else {
        window.calcCur = window.calcCur.length > 1 ? window.calcCur.slice(0, -1) : "0";
        if (window.calcCur === "-" || window.calcCur === "") window.calcCur = "0";
      }
    } else if (v === "=") {
      if (window.calcOp && window.calcPrev !== null) {
        var result = calcDoOp(window.calcPrev, window.calcCur, window.calcOp);
        var exprStr = (window.calcExpr ? window.calcExpr + " " : "") + window.calcCur;
        window.calcCur = calcFormat(result);
        window.calcExpr = exprStr + " =";
        var fullCalcHisab = exprStr + " = " + window.calcCur;
        addTransaction(exprStr, window.calcCur);
        try {
          var hList = JSON.parse(localStorage.getItem("israr_unitconv_history") || "[]") || [];
          hList.unshift({ id: Date.now(), text: fullCalcHisab, cat: "Calculator", time: Date.now() });
          if (hList.length > 200) hList = hList.slice(0, 200);
          localStorage.setItem("israr_unitconv_history", JSON.stringify(hList));
          conversionHistory = hList;
          renderHistory();
        } catch (e) {}
        addUserActivity("Calculator", fullCalcHisab, "");
        window.calcPrev = null; window.calcOp = null; window.calcReset = true;
      }
    } else if (v === "+" || v === "-" || v === "*" || v === "/") {
      if (window.calcOp && window.calcPrev !== null && !window.calcReset) {
        window.calcCur = calcFormat(calcDoOp(window.calcPrev, window.calcCur, window.calcOp));
      }
      window.calcPrev = window.calcCur;
      window.calcOp = v;
      window.calcExpr = window.calcCur + " " + (v === "*" ? "x" : v);
      window.calcReset = true;
    } else if (v === ".") {
      if (window.calcReset) { window.calcCur = "0."; window.calcReset = false; }
      else if (window.calcCur.indexOf(".") === -1) { window.calcCur += "."; }
    } else if (/^[0-9]$/.test(v)) {
      if (window.calcReset || window.calcCur === "0") { window.calcCur = v; window.calcReset = false; }
      else if (window.calcCur === "-0") { window.calcCur = "-" + v; }
      else { window.calcCur += v; }
    }
    updateCalcUI();
  }
  window.handleCalcKey = handleCalcKey;
  updateCalcUI();

  function transDate(t) { return new Date(Number(t.time) || Date.now()).toLocaleString(); }
  function transPdfText(v) { return String(v == null ? "" : v).replace(/[^\x20-\x7E]/g, "?"); }
  function transPdfEscape(v) { return transPdfText(v).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"); }
  function buildTransactionPdf(index) {
    var t = window.transactions[index];
    if (!t) return null;
    var lines = [
      "ISRAR TOOL ZONE - TRANSACTION RECEIPT",
      "Calculation: " + t.expr,
      "Result: " + t.result,
      "Date & Time: " + transDate(t),
      "",
      "Total saved calculations: " + window.transactions.length,
      "Record number: " + (index + 1)
    ];
    var commands = ["BT", "/F1 18 Tf", "50 790 Td", "(" + transPdfEscape(lines[0]) + ") Tj", "/F1 11 Tf"];
    var y = 755;
    for (var i = 1; i < lines.length; i++) {
      commands.push("1 0 0 1 50 " + y + " Tm", "(" + transPdfEscape(lines[i]) + ") Tj");
      y -= 24;
    }
    commands.push("ET");
    var stream = commands.join("\n");
    var objs = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      "<< /Length " + stream.length + " >>\nstream\n" + stream + "\nendstream"
    ];
    var pdf = "%PDF-1.4\n", offsets = [0];
    objs.forEach(function(o, idxObj) { offsets.push(pdf.length); pdf += (idxObj + 1) + " 0 obj\n" + o + "\nendobj\n"; });
    var xref = pdf.length;
    pdf += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
    for (var j = 1; j < offsets.length; j++) pdf += String(offsets[j]).padStart(10, "0") + " 00000 n \n";
    pdf += "trailer\n<< /Size " + (objs.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF";
    return new Blob([pdf], { type: "application/pdf" });
  }

  function transPrint(index, download) {
    var blob = buildTransactionPdf(index);
    if (!blob) return;
    var url = URL.createObjectURL(blob);
    if (download) {
      var a = document.createElement("a");
      a.href = url;
      a.download = "Transaction-" + (index + 1) + ".pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
    } else {
      var w = window.open(url, "_blank");
      if (!w) { showToast("Please allow pop-ups to open PDF"); URL.revokeObjectURL(url); }
    }
  }

  window.renderTransactionList = function() {
    var list = document.getElementById("transList");
    var empty = document.getElementById("transEmptyMsg");
    if (!list || !empty) return;
    if (document.getElementById("transDetailPage").style.display !== "none") return;
    list.innerHTML = "";
    if (!window.transactions || !window.transactions.length) {
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";
    window.transactions.forEach(function(t, i) {
      var card = document.createElement("div");
      card.className = "trans-card";
      card.innerHTML =
        '<div style="display:flex;align-items:flex-start;gap:8px;">' +
          '<input type="checkbox" aria-label="Mark transaction" data-mark="' + i + '" style="width:17px;height:17px;flex-shrink:0;margin-top:2px;" ' + (window.transMarked[i] ? "checked" : "") + ">" +
          '<div style="min-width:0;flex:1;">' +
            '<div class="trans-title">' + escapeHtml(t.expr) + " = " + escapeHtml(t.result) + "</div>" +
            '<div class="trans-meta">' + escapeHtml(transDate(t)) + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="trans-actions-4">' +
          '<button type="button" class="h-btn" data-open="' + i + '">PDF</button>' +
          '<button type="button" class="h-btn" data-download="' + i + '">Download</button>' +
          '<button type="button" class="h-btn" data-share="' + i + '">Share</button>' +
          '<button type="button" class="h-btn del" data-del="' + i + '">Delete</button>' +
        "</div>";
      card.querySelector("[data-mark]").onchange = function(e) { window.transMarked[i] = e.target.checked; };
      card.querySelector("[data-open]").onclick = function() { transPrint(i, false); };
      card.querySelector("[data-download]").onclick = function() { transPrint(i, true); };
      card.querySelector("[data-share]").onclick = function() {
        var msg = "ISRAR TOOL ZONE - TRANSACTION\nCalculation: " + t.expr + "\nResult: " + t.result + "\nDate & Time: " + transDate(t);
        if (navigator.share) navigator.share({ title: "Transaction Details", text: msg }).catch(function() {});
        else if (navigator.clipboard) navigator.clipboard.writeText(msg);
        showToast("Shared!");
      };
      card.querySelector("[data-del]").onclick = function() {
        if (!confirm("Delete this transaction?")) return;
        moveToRecovery(window.transactions[i]);
        window.transactions.splice(i, 1);
        window.transMarked = {};
        saveTransactions();
        window.renderTransactionList();
      };
      list.appendChild(card);
    });
  };

  var tBack = document.getElementById("transBackBtn");
  var tMark = document.getElementById("transMarkBtn");
  var tDelMarked = document.getElementById("transDeleteMarkedBtn");
  var tClear = document.getElementById("transClearBtn");
  if (tBack) tBack.addEventListener("click", function() { window.setActiveMode("calc"); });
  if (tMark) tMark.addEventListener("click", function() {
    window.transactions.forEach(function(t, i) { window.transMarked[i] = true; });
    window.renderTransactionList();
    showToast("All transactions marked");
  });
  if (tDelMarked) tDelMarked.addEventListener("click", function() {
    var ids = Object.keys(window.transMarked).filter(function(k) { return window.transMarked[k]; }).map(Number).sort(function(a, b) { return b - a; });
    if (!ids.length) { showToast("Mark transactions first"); return; }
    if (!confirm("Delete marked transactions?")) return;
    ids.forEach(function(i) {
      if (window.transactions[i]) moveToRecovery(window.transactions[i]);
      window.transactions.splice(i, 1);
    });
    window.transMarked = {};
    saveTransactions();
    window.renderTransactionList();
  });
  if (tClear) tClear.addEventListener("click", function() {
    if (!window.transactions || !window.transactions.length) return;
    if (!confirm("Delete all transactions? They will move to Recovery.")) return;
    window.transactions.forEach(function(t) { moveToRecovery(t); });
    window.transactions = [];
    window.transMarked = {};
    saveTransactions();
    window.renderTransactionList();
  });
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone All Unit Converter PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन All Unit Converter PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन All Unit Converter PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone All Unit Converter PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون All Unit Converter PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल काम, इंजीनियरिंग, स्टडीज़, ऑनलाइन शॉपिंग, कुकिंग और ट्रैवल के दौर में एक यूनिट को दूसरी यूनिट में तुरंत बदलना रोज़मर्रा की ज़रूरत बन चुका है. कभी मीटर को किलोमीटर या फ़ुट में, कभी किलोग्राम को पाउंड या ग्राम में, कभी सेल्सियस को फ़ारेनहाइट या केल्विन में, और कभी MB को GB या TB में कन्वर्ट करना पड़ता है. अगर आप ख़ुद फ़ॉर्मूला लगाकर हिसाब लगाते हैं तो ग़लती होने का डर रहता है और वक़्त भी ख़राब होता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>All Unit Converter PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र कन्वर्ज़न टूल के रूप में तैयार किया गया है.",
    "आज के तेज़ डिजिटल कार्य, अभियांत्रिकी, अध्ययन, ऑनलाइन खरीदारी, पाककला और यात्रा के युग में एक इकाई को दूसरी इकाई में तुरंत बदलना दैनिक आवश्यकता बन चुका है। कभी मीटर को किलोमीटर या फ़ुट में, कभी किलोग्राम को पाउंड या ग्राम में, कभी सेल्सियस को फ़ारेनहाइट या केल्विन में, और कभी MB को GB या TB में बदलना पड़ता है। यदि आप स्वयं सूत्र लगाकर गणना करते हैं तो त्रुटि की संभावना रहती है और समय भी नष्ट होता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>All Unit Converter PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र रूपांतरण उपकरण के रूप में तैयार किया गया है।",
    "In today's fast-paced technical work, studies, shopping, cooking, and travel routines, converting measurements accurately from one unit to another has become an everyday necessity. Whether you are turning meters into kilometers or feet, kilograms into pounds or grams, Celsius into Fahrenheit or Kelvin, or megabytes into gigabytes or terabytes, manual math is slow and error-prone. To solve this effortlessly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>All Unit Converter PRO</strong> as a 100% free, ultra-fast, client-side browser workspace combining Unit Convert, Calculator, and Transaction history in one place.",
    "آج کے تیز رفتار کام، اسٹڈیز، شاپنگ، کوکنگ اور سفر کے دور میں ایک یونٹ کو دوسرے یونٹ میں فوری تبدیل کرنا روزمرہ کی ضرورت بن چکا ہے۔ کبھی میٹر کو کلومیٹر یا فٹ میں، کبھی کلوگرام کو پاؤنڈ یا گرام میں، کبھی سیلسیس کو فارن ہائیٹ یا کیلون میں، اور کبھی MB کو GB یا TB میں کنورٹ کرنا پڑتا ہے۔ اگر آپ خود فارمولہ لگا کر حساب لگاتے ہیں تو غلطی کا اندیشہ رہتا ہے اور وقت بھی ضائع ہوتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>All Unit Converter PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. All Unit Converter PRO क्या है और 8 Conversion Categories कैसे काम करती हैं?",
    "1. All Unit Converter PRO क्या है और 8 रूपांतरण श्रेणियाँ कैसे कार्य करती हैं?",
    "1. What Is All Unit Converter PRO and How Do the 8 Conversion Categories Work?",
    "1. All Unit Converter PRO کیا ہے اور 8 کنورژن کیٹیگریز کیسے کام کرتی ہیں؟"
  ],
  [
    "पारंपरिक मेज़रमेंट चार्ट्स या स्लो वेब कन्वर्टर्स अक्सर लिमिटेड यूनिट्स देते हैं या हर कैलकुलेशन पर नया पेज रीलोड करते हैं. लेकिन हमारा यह एडवांस्ड <strong>All Unit Converter PRO</strong> आपके ब्राउज़र के अंदर ही Length, Mass (Weight), Volume, Area, Speed, Temperature, Time और Data Storage जैसी 8 पूरी कैटेगरीज़ सपोर्ट करता है. जैसे ही आप कैटेगरी, वैल्यू, From Unit और To Unit चुनते हैं, रिज़ल्ट बॉक्स तुरंत हाई-प्रीसिज़न आउटपुट के साथ ग्लो करता है. अगर आपको टेक्स्ट मेट्रिक्स चाहिए तो आप हमारा <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक माप चार्ट या धीमे वेब कनवर्टर अक्सर सीमित इकाइयाँ देते हैं या प्रत्येक गणना पर पृष्ठ पुनः लोड करते हैं। परंतु हमारा यह उन्नत <strong>All Unit Converter PRO</strong> आपके ब्राउज़र के भीतर ही Length, Mass (Weight), Volume, Area, Speed, Temperature, Time और Data Storage जैसी 8 संपूर्ण श्रेणियाँ प्रदान करता है। जैसे ही आप श्रेणी, मान, From Unit और To Unit चुनते हैं, परिणाम बॉक्स तुरंत सटीक मान के साथ चमकता है। शब्द गणना के लिए आप <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देख सकते हैं।",
    "Traditional conversion tables and slow web tools often cover only a handful of units or reload pages on every change. Our advanced <strong>All Unit Converter PRO</strong> runs directly inside your browser across eight complete categories — Length, Mass (Weight), Volume, Area, Speed, Temperature, Time, and Data Storage — updating the glowing result card instantaneously as you adjust values or units. For text word counts, you can also open <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "روایتی چارٹس یا سست ویب ٹولز اکثر محدود یونٹس دیتے ہیں یا ہر حساب پر صفحہ ری لوڈ کرتے ہیں۔ ہمارا جدید <strong>All Unit Converter PRO</strong> براہِ راست آپ کے براؤزر کے اندر Length، Mass، Volume، Area، Speed، Temperature، Time اور Data Storage جیسی 8 مکمل کیٹیگریز فراہم کرتا ہے اور نتیجہ فوری دکھاتا ہے۔ الفاظ کی گنتی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی استعمال کیا جا سکتا ہے۔"
  ],
  [
    "टेम्परेचर कन्वर्ज़न के लिए Celsius, Fahrenheit और Kelvin के बीच एग्ज़ैक्ट साइंटिफ़िक कन्वर्ज़न फ़ॉर्मूला इस्तेमाल होता है, जबकि Length, Mass, Volume, Area, Speed, Time और Data Storage में बेस-यूनिट मल्टीप्लिकेशन और डिवीज़न से एक्यूरेट रिज़ल्ट मिलता है. इससे स्कूल होमवर्क, सिविल मेज़रमेंट्स, फ़िटनेस ट्रैकिंग और फ़ाइल स्टोरेज कैलकुलेशन्स में पूरा भरोसा किया जा सकता है.",
    "तापमान रूपांतरण के लिए Celsius, Fahrenheit और Kelvin के मध्य सटीक वैज्ञानिक सूत्र का उपयोग होता है, जबकि Length, Mass, Volume, Area, Speed, Time और Data Storage में आधार इकाई गुणन और विभाजन से सटीक परिणाम प्राप्त होता है। इससे अध्ययन, मापन और डेटा गणना में पूर्ण विश्वसनीयता बनी रहती है।",
    "Temperature conversion applies exact scientific scale formulas across Celsius, Fahrenheit, and Kelvin, while Length, Mass, Volume, Area, Speed, Time, and Data Storage compute high-precision ratios via base units for reliable results in studies, measurements, and file sizing.",
    "ٹمپریچر کنورژن میں Celsius، Fahrenheit اور Kelvin کے لیے درست سائنسی فارمولہ استعمال ہوتا ہے، جبکہ Length، Mass، Volume، Area، Speed، Time اور Data Storage میں درست حساب کے ذریعے مکمل اعتماد کے ساتھ نتیجہ ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप टॉप रो में Conversion Type, Enter Value और To Unit सेट करते हैं और नीचे From Unit चुनते हैं, तो रिज़ल्ट बॉक्स में इक्वालिटी लाइन, बड़ा रिज़ल्ट फ़िगर और टारगेट यूनिट तुरंत दिखता है. Convert बटन दबाने पर From और To यूनिट्स स्वैप होकर नया कन्वर्ज़न तुरंत कैलकुलेट कर देते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप शीर्ष पंक्ति में Conversion Type, Enter Value और To Unit निर्धारित करते हैं और नीचे From Unit चुनते हैं, तो परिणाम बॉक्स में गणना पंक्ति, मुख्य परिणाम और लक्ष्य इकाई तुरंत दिखाई देती है। Convert बटन दबाने पर इकाइयाँ परस्पर बदलकर नया रूपांतरण तुरंत दिखाती हैं।",
    "Following workflow 1.1, once you select Conversion Type, Enter Value, and To Unit in the top row and pick From Unit below, the result panel immediately displays the full equation, prominent output value, and target unit — while tapping Convert swaps the units and recalculates right away.",
    "ورک فلو 1.1 کے مطابق جب آپ Conversion Type، Enter Value، To Unit اور From Unit منتخب کرتے ہیں تو رزلٹ باکس میں مکمل حساب فوری نظر آتا ہے، اور Convert بٹن دبانے پر یونٹس تبدیل ہو کر نیا نتیجہ دکھاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी कैलकुलेशन आपके अपने ब्राउज़र में होती है, इसलिए आपको किसी लॉगिन, साइनअप या पेड प्लान की ज़रूरत नहीं पड़ती. आप बिना किसी रुकावट के जब चाहें तब यूनिट्स कन्वर्ट कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण गणना आपके अपने ब्राउज़र में होती है, इसलिए आपको किसी लॉगिन, साइनअप या सशुल्क योजना की आवश्यकता नहीं होती। आप बिना किसी बाधा के जब चाहें तब इकाइयाँ बदल सकते हैं।",
    "Following workflow 1.2, because all conversion math executes inside your browser, there are no logins, sign-ups, or subscription barriers — just fast, unrestricted unit conversions whenever you need them.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام حساب آپ کے براؤزر میں ہوتا ہے، اس لیے کسی لاگ ان یا فیس کی ضرورت نہیں پڑتی اور آپ جب چاہیں یونٹس تبدیل کر سکتے ہیں۔"
  ],
  [
    "<strong>Length, Area, Volume और Speed:</strong> Meter, Kilometer, Mile, Foot, Inch, Acre, Hectare, Liter, Gallon, km/h और mph सभी एक जगह मिलते हैं.",
    "<strong>Length, Area, Volume और Speed:</strong> Meter, Kilometer, Mile, Foot, Inch, Acre, Hectare, Liter, Gallon, km/h और mph सभी एक स्थान पर मिलते हैं।",
    "<strong>Length, Area, Volume &amp; Speed:</strong> Convert meters, kilometers, miles, feet, inches, acres, hectares, liters, gallons, km/h, and mph effortlessly.",
    "<strong>Length، Area، Volume اور Speed:</strong> Meter، Kilometer، Mile، Foot، Inch، Acre، Hectare، Liter، Gallon، km/h اور mph سب ایک جگہ ملتے ہیں۔"
  ],
  [
    "<strong>Mass, Temperature, Time और Data Storage:</strong> Kilogram, Pound, Ounce, Celsius, Fahrenheit, Kelvin, Day, Year, KB, MB, GB और TB सपोर्ट शामिल है.",
    "<strong>Mass, Temperature, Time और Data Storage:</strong> Kilogram, Pound, Ounce, Celsius, Fahrenheit, Kelvin, Day, Year, KB, MB, GB और TB समर्थन शामिल है।",
    "<strong>Mass, Temperature, Time &amp; Data Storage:</strong> Includes kilograms, pounds, ounces, Celsius, Fahrenheit, Kelvin, days, years, KB, MB, GB, and TB.",
    "<strong>Mass، Temperature، Time اور Data Storage:</strong> Kilogram، Pound، Ounce، Celsius، Fahrenheit، Kelvin، Day، Year، KB، MB، GB اور TB شامل ہیں۔"
  ],
  [
    "<strong>इंस्टेंट स्वैप और ग्लो फ़ीडबैक:</strong> Convert बटन से From और To यूनिट्स तुरंत स्वैप होते हैं और रिज़ल्ट बॉक्स हाईलाइट इफ़ेक्ट के साथ अपडेट होता है.",
    "<strong>त्वरित अदला-बदली और चमक प्रतिक्रिया:</strong> Convert बटन से From और To इकाइयाँ तुरंत बदलती हैं और परिणाम बॉक्स स्पष्ट रूप से अद्यतन होता है।",
    "<strong>Instant Swap &amp; Glow Feedback:</strong> Tapping Convert swaps From and To units immediately with a clear visual highlight on the result card.",
    "<strong>فوری تبدیلی اور واضح رزلٹ:</strong> Convert بٹن سے From اور To یونٹس فوراً تبدیل ہوتے ہیں اور رزلٹ باکس اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> सही कैटेगरी चुनने के बाद वैल्यू एंटर करें और From/To यूनिट्स सेलेक्ट करके रिज़ल्ट चेक करें.",
    "<strong>जाँच सूची 1.1:</strong> सही श्रेणी चुनने के बाद मान दर्ज करें और From/To इकाइयाँ चुनकर परिणाम जाँचें।",
    "<strong>Checklist 1.1:</strong> Choose your category, enter a number, pick From and To units, and verify the displayed result.",
    "<strong>چیک لسٹ 1.1:</strong> درست کیٹیگری منتخب کر کے ویلیو لکھیں اور From/To یونٹس چن کر نتیجہ چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> उल्टा कन्वर्ज़न देखने के लिए Convert बटन दबाएँ और दोनों यूनिट्स का एग्ज़ैक्ट रिलेशन देखें.",
    "<strong>जाँच सूची 1.2:</strong> विपरीत रूपांतरण देखने के लिए Convert बटन दबाएँ और दोनों इकाइयों का सटीक संबंध देखें।",
    "<strong>Checklist 1.2:</strong> Tap Convert to flip the unit direction and check the reverse conversion immediately.",
    "<strong>چیک لسٹ 1.2:</strong> الٹا نتیجہ دیکھنے کے لیے Convert بٹن دبا کر دونوں یونٹس کا درست حساب چیک کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> एक ही टूल में 8 मेज़रमेंट कैटेगरीज़, इंस्टेंट स्वैप कन्वर्ज़न, कैलकुलेटर और ट्रांज़ैक्शन हिस्ट्री मिलना डेली काम को बेहद तेज़ बनाता है.",
    "<strong>मुख्य लाभ:</strong> एक ही उपकरण में 8 माप श्रेणियाँ, त्वरित रूपांतरण, कैलकुलेटर और लेन-देन इतिहास मिलना दैनिक कार्य को अत्यंत सरल बनाता है।",
    "<strong>Core Advantage:</strong> Having eight conversion categories, instant unit swapping, a built-in calculator, and transaction logs in one workspace streamlines everyday math.",
    "<strong>بنیادی فائدہ:</strong> ایک ہی ٹول میں 8 کیٹیگریز، فوری تبدیلی، کیلکولیٹر اور ٹرانزیکشن ہسٹری ملنا روزمرہ کام کو نہایت تیز بناتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone All Unit Converter PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone All Unit Converter PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone All Unit Converter PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone All Unit Converter PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where button outlines automatically match the active theme border color, while Dark Mode toggles between dark and light views.",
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
    "<strong>चेकलिस्ट 2.1:</strong> दिन की रोशनी में काम करने के लिए Dark Mode Off करें ताकि high-contrast Light Mode एक्टिव हो जाए.",
    "<strong>जाँच सूची 2.1:</strong> दिन के प्रकाश में कार्य करने के लिए Dark Mode Off करें ताकि उच्च-कंट्रास्ट Light Mode सक्रिय हो जाए।",
    "<strong>Checklist 2.1:</strong> Turn Dark Mode Off during daytime work to activate high-contrast Light Mode.",
    "<strong>چیک لسٹ 2.1:</strong> دن کی روشنی میں کام کرنے کے لیے Dark Mode Off کریں تاکہ واضح Light Mode فعال ہو جائے۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Unit Conversion History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Unit Conversion History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Unit Conversion History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Unit Conversion History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में लंबे कैलकुलेशन्स के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में लंबी गणनाओं के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for late-night calculations and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں حساب کتاب کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Unit Convert, बिल्ट-इन कैलकुलेटर और Transaction History मोड",
    "3. Unit Convert, बिल्ट-इन कैलकुलेटर और Transaction History मोड",
    "3. Unit Convert, Built-in Calculator, and Transaction History Modes",
    "3. Unit Convert، بلٹ ان کیلکولیٹر اور Transaction History موڈ"
  ],
  [
    "मोड बार में आपको तीन मेन बटन मिलते हैं: <strong>Unit Convert</strong>, <strong>Calculator</strong> और <strong>Transaction</strong>. कैलकुलेटर मोड में मेमोरी फ़ंक्शन्स (<code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>), परसेंटेज, साइन टॉगल, बैकस्पेस और फ़ुल कीपैड मिलता है. वॉइस नोट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "मोड बार में आपको तीन मुख्य बटन मिलते हैं: <strong>Unit Convert</strong>, <strong>Calculator</strong> और <strong>Transaction</strong>। कैलकुलेटर मोड में मेमोरी फ़ंक्शन (<code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>), प्रतिशत, चिह्न परिवर्तन, बैकस्पेस और पूर्ण कीपैड मिलता है। वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी देखें।",
    "The mode bar switches cleanly between <strong>Unit Convert</strong>, <strong>Calculator</strong>, and <strong>Transaction</strong>. Calculator mode includes memory keys (<code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>), percentage, sign toggle, delete, and full keyboard support — and when you need voice synthesis, check out <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a>.",
    "موڈ بار میں تین بٹنز دیے گئے ہیں: <strong>Unit Convert</strong>، <strong>Calculator</strong> اور <strong>Transaction</strong>۔ کیلکولیٹر میں میموری بٹنز، فیصد اور مکمل کی پیڈ موجود ہے، جبکہ آواز کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> بھی آزمایا جا سکتا ہے۔"
  ],
  [
    "जब भी आप कैलकुलेटर में <code>=</code> दबाकर कोई कैलकुलेशन पूरी करते हैं, तो वह एक्सप्रेशन, रिज़ल्ट, डेट और टाइम के साथ ऑटोमैटिकली <strong>Transaction</strong> टैब में सेव हो जाती है. ट्रांज़ैक्शन स्क्रीन पर Back, Mark, Delete और All Delete बटनों के साथ हर एंट्री पर PDF, Download, Share और Delete ऑप्शन मिलते हैं.",
    "जब भी आप कैलकुलेटर में <code>=</code> दबाकर कोई गणना पूर्ण करते हैं, तो वह व्यंजक, परिणाम, दिनांक और समय के साथ स्वतः <strong>Transaction</strong> टैब में सहेजी जाती है। प्रत्येक प्रविष्टि पर PDF, Download, Share और Delete विकल्प उपलब्ध हैं।",
    "Whenever you press <code>=</code> in the Calculator, the expression, result, date, and timestamp are saved automatically in <strong>Transaction</strong>, where each entry provides PDF, Download, Share, and Delete actions alongside batch controls.",
    "جب بھی آپ کیلکولیٹر میں <code>=</code> دبا کر حساب مکمل کرتے ہیں تو وہ تاریخ و وقت کے ساتھ خود بخود <strong>Transaction</strong> میں محفوظ ہو جاتا ہے جہاں PDF، Download، Share اور Delete کے آپشنز ملتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ आप किसी भी सेव्ड ट्रांज़ैक्शन की क्लीन PDF रिसीप्ट ओपन या डाउनलोड कर सकते हैं, या Share बटन से तुरंत डिटेल्स शेयर कर सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार आप किसी भी सहेजे गए लेन-देन की स्वच्छ PDF रसीद खोल या डाउनलोड कर सकते हैं, या Share बटन से तुरंत विवरण साझा कर सकते हैं।",
    "Following workflow 3.1, you can preview or download a clean PDF receipt for any saved transaction or share its details immediately via the Share button.",
    "ورک فلو 3.1 کے مطابق آپ کسی بھی محفوظ ٹرانزیکشن کی PDF رسید کھول یا ڈاؤن لوڈ کر سکتے ہیں یا Share بٹن سے تفصیل شیئر کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ डिलीट किए गए कन्वर्ज़न्स और ट्रांज़ैक्शन्स दोनों रिकवरी में 30 दिन तक सुरक्षित रहते हैं ताकि ज़रूरत पड़ने पर वापस लाए जा सकें.",
    "कार्यप्रवाह 3.2 के अनुसार हटाए गए रूपांतरण और लेन-देन दोनों रिकवरी में 30 दिन तक सुरक्षित रहते हैं ताकि आवश्यकता पड़ने पर पुनर्स्थापित किए जा सकें।",
    "Following workflow 3.2, both deleted conversions and deleted transactions remain recoverable for 30 days so you can restore anything on demand.",
    "ورک فلو 3.2 کے مطابق ڈیلیٹ شدہ کنورژنز اور ٹرانزیکشنز دونوں 30 دن تک ریکوری میں محفوظ رہتے ہیں تاکہ ضرورت پڑنے پر بحال کیے جا سکیں۔"
  ],
  [
    "<strong>फ़ुल कैलकुलेटर विद मेमोरी कीज़:</strong> <code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>, <code>%</code>, <code>+/-</code>, <code>DEL</code> और <code>=</code> के साथ कीबोर्ड शॉर्टकट सपोर्ट भी मिलता है.",
    "<strong>मेमोरी कुंजियों सहित पूर्ण कैलकुलेटर:</strong> <code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>, <code>%</code>, <code>+/-</code>, <code>DEL</code> और <code>=</code> के साथ कीबोर्ड समर्थन भी उपलब्ध है।",
    "<strong>Full Calculator with Memory Keys:</strong> Includes <code>mc</code>, <code>m+</code>, <code>m-</code>, <code>mr</code>, <code>%</code>, <code>+/-</code>, <code>DEL</code>, <code>=</code>, and keyboard shortcuts.",
    "<strong>میموری کیز والا مکمل کیلکولیٹر:</strong> <code>mc</code>، <code>m+</code>، <code>m-</code>، <code>mr</code>، <code>%</code>، <code>+/-</code>، <code>DEL</code> اور <code>=</code> کے ساتھ کی بورڈ سپورٹ بھی موجود ہے۔"
  ],
  [
    "<strong>ऑटोमैटिक ट्रांज़ैक्शन लॉगिंग:</strong> हर <code>=</code> कैलकुलेशन डेट और टाइम के साथ ट्रांज़ैक्शन लिस्ट में रिकॉर्ड होती है.",
    "<strong>स्वचालित लेन-देन रिकॉर्ड:</strong> प्रत्येक <code>=</code> गणना दिनांक और समय के साथ लेन-देन सूची में दर्ज होती है।",
    "<strong>Automatic Transaction Logging:</strong> Every <code>=</code> evaluation records the expression, result, date, and time inside Transaction history.",
    "<strong>خودکار ٹرانزیکشن لاگنگ:</strong> ہر <code>=</code> حساب تاریخ و وقت کے ساتھ ٹرانزیکشن لسٹ میں محفوظ ہوتا ہے۔"
  ],
  [
    "<strong>PDF रिसीप्ट और शेयर सपोर्ट:</strong> सेव्ड कैलकुलेशन्स को PDF में व्यू/डाउनलोड करें या शेयर बटन से भेजें.",
    "<strong>PDF रसीद और साझाकरण:</strong> सहेजी गई गणनाओं को PDF में देखें/डाउनलोड करें या Share बटन से साझा करें।",
    "<strong>PDF Receipt &amp; Share Support:</strong> View or download a PDF receipt for any transaction or share it in one tap.",
    "<strong>PDF رسید اور شیئر سہولت:</strong> محفوظ حسابات کو PDF میں دیکھیں/ڈاؤن لوڈ کریں یا Share بٹن سے شیئر کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> कैलकुलेटर में नंबर लिखने के बाद ऑपरेटर और <code>=</code> दबाएँ और ट्रांज़ैक्शन टैब में एंट्री देखें.",
    "<strong>जाँच सूची 3.1:</strong> कैलकुलेटर में संख्या लिखने के बाद ऑपरेटर और <code>=</code> दबाएँ और लेन-देन टैब में प्रविष्टि देखें।",
    "<strong>Checklist 3.1:</strong> Enter numbers and operators in Calculator, press <code>=</code>, and check the saved entry under Transaction.",
    "<strong>چیک لسٹ 3.1:</strong> کیلکولیٹر میں نمبر لکھ کر آپریٹر اور <code>=</code> دبا کر ٹرانزیکشن ٹیب میں اندراج دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी बिल या कैलकुलेशन का रिकॉर्ड रखने के लिए ट्रांज़ैक्शन टैब से PDF डाउनलोड करें.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण गणना का अभिलेख रखने के लिए लेन-देन टैब से PDF डाउनलोड करें।",
    "<strong>Checklist 3.2:</strong> Download a PDF receipt from the Transaction tab whenever you need a permanent copy of a calculation.",
    "<strong>چیک لسٹ 3.2:</strong> اہم حساب کا ریکارڈ رکھنے کے لیے ٹرانزیکشن ٹیب سے PDF ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> लंबे हिसाब-किताब के दौरान मेमोरी बटनों (<code>m+</code>, <code>m-</code>, <code>mr</code>) और ट्रांज़ैक्शन रिसीप्ट्स का इस्तेमाल करके कैलकुलेशन्स क्लीन रखें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> लंबी गणनाओं के दौरान मेमोरी बटनों (<code>m+</code>, <code>m-</code>, <code>mr</code>) और रसीदों का उपयोग करके कार्य व्यवस्थित रखें।",
    "<strong>Best Practice:</strong> Use memory keys (<code>m+</code>, <code>m-</code>, <code>mr</code>) and PDF receipts to keep multi-step calculations organized.",
    "<strong>بہترین طریقہ:</strong> طویل حسابات کے دوران میموری بٹنز اور PDF رسیدز استعمال کر کے کام صاف اور منظم رکھیں۔"
  ],
  [
    "4. Unit Conversion History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Unit Conversion History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Unit Conversion History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Unit Conversion History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Unit Conversion History</strong> बॉक्स में आपके सेव्ड कन्वर्ज़न रिकॉर्ड्स (200 लेटेस्ट एंट्रीज़ तक) शो होते हैं. हर कार्ड पर <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. लाइव HTML कोड टेस्ट करने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> और छोटे लिंक के लिए <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी यूज़ कर सकते हैं.",
    "नीचे <strong>Unit Conversion History</strong> बॉक्स में आपके सहेजे गए रूपांतरण अभिलेख (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। HTML परीक्षण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> और लिंक संक्षिप्त करने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी उपलब्ध है।",
    "Below sits <strong>Unit Conversion History</strong> storing up to 200 records with <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card — alongside companion tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> when needed.",
    "نیچے <strong>Unit Conversion History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy</strong>، <strong>Use</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> بھی دستیاب ہیں۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Unit Conversion History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Unit Conversion History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Unit Conversion History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Unit Conversion History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Unit Conversion History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Unit Conversion History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Unit Conversion History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Unit Conversion History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण अभिलेखों का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important records using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم ریکارڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए आइटम्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए विवरणों को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted items individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والی اشیاء کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे टेक्स्ट के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे पाठ के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with wide controls or long text, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے متن کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, कन्वर्टर रो और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, कन्वर्टर पंक्ति और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, converter row, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، کنورٹر رو اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone All Unit Converter PRO</strong> हर स्टूडेंट, इंजीनियर, शॉपकीपर, ट्रैवलर और डेली यूज़र के लिए एक भरोसेमंद कन्वर्ज़न और कैलकुलेशन वर्कस्पेस है. अपनी यूनिट्स कन्वर्ट करें, कैलकुलेटर और ट्रांज़ैक्शन यूज़ करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone All Unit Converter PRO</strong> प्रत्येक छात्र, अभियंता, दुकानदार, यात्री और दैनिक उपयोगकर्ता के लिए एक विश्वसनीय रूपांतरण और गणना कार्यक्षेत्र है। इकाइयाँ बदलें, कैलकुलेटर और लेन-देन उपयोग करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone All Unit Converter PRO</strong> is a dependable conversion and calculation workspace for students, engineers, shoppers, travelers, and everyday users — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone All Unit Converter PRO</strong> ہر طالب علم، انجینئر، دکاندار اور مسافر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन कन्वर्ज़न और कैलकुलेटर सूट:</strong> 8 यूनिट कैटेगरीज़, कैलकुलेटर, ट्रांज़ैक्शन PDF/शेयर, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन रूपांतरण और कैलकुलेटर सूट:</strong> 8 इकाई श्रेणियाँ, कैलकुलेटर, लेन-देन PDF/साझाकरण, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Conversion &amp; Calculator Suite:</strong> Eight unit categories, calculator, transaction PDF/share, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون کنورژن اور کیلکولیٹر سوٹ:</strong> 8 کیٹیگریز، کیلکولیٹر، ٹرانزیکشن PDF/شیئر، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा वैल्यू और From/To यूनिट्स वेरिफ़ाई करने के बाद रिज़ल्ट कार्ड चेक करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव मान और From/To इकाइयों की पुष्टि करने के बाद परिणाम कार्ड जाँचें।",
    "<strong>Checklist 6.1:</strong> Always verify your input value and From/To unit selection before using a conversion result.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ ویلیو اور From/To یونٹس چیک کرنے کے بعد رزلٹ کارڈ دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी कन्वर्ज़न हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण रूपांतरण इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important conversion history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم کنورژن ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा सही कैटेगरी और यूनिट्स चुन कर कन्वर्ज़न वेरिफ़ाई करें और अपनी कन्वर्ज़न हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव सही श्रेणी और इकाइयाँ चुनकर रूपांतरण सत्यापित करें और अपने रूपांतरण इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify the selected category and units for each conversion, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ درست کیٹیگری اور یونٹس منتخب کر کے نتیجہ چیک کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_unitconv_history") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_unitconv_history", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_unitconv_recovery") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_unitconv_recovery", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Unit Conversion History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Unit Conversion History!");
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
          a.download = "unitconv_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_UnitConverter_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Unit Conversion History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_UnitConverter_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone All Unit Converter PRO",
          backupType: "Unit Conversion History",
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
            alert("Unit Conversion History backup successfully imported and restored!");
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



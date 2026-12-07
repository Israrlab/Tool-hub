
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
  try { idx = parseInt(localStorage.getItem("israr_loancalc_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_loancalc_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_loancalc_theme_idx", String(idx)); localStorage.setItem("israr_loancalc_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_loancalc_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_loancalc_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. LOAN CALCULATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initLoanCalculatorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoanCalculatorTool);
    return;
  }

  var lr1 = document.getElementById("lr1");
  var lr2 = document.getElementById("lr2");
  var lr3 = document.getElementById("lr3");
  var lr4 = document.getElementById("lr4");
  var lv1 = document.getElementById("lv1");
  var lv2 = document.getElementById("lv2");
  var lv3 = document.getElementById("lv3");
  var lv4 = document.getElementById("lv4");
  var oE = document.getElementById("outEmi");
  var oP = document.getElementById("outPr");
  var oI = document.getElementById("outInt");
  var oT = document.getElementById("outTot");
  var oB = document.getElementById("outBody");
  var bankRateSelect = document.getElementById("bankRateSelect");
  var saveLoanBtn = document.getElementById("saveLoanBtn");
  var previewLoanBtn = document.getElementById("previewLoanBtn");
  var toast = document.getElementById("toast");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function decodePlainText(str) {
    var s = String(str || "");
    if (s.indexOf("&") === -1) return s;
    try {
      var ta = document.createElement("textarea");
      ta.innerHTML = s;
      return ta.value;
    } catch (e) {
      return s
        .replace(/&#8377;|&#x20b9;/gi, "\u20B9")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/&#0?39;/g, "'");
    }
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "24px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2300);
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

  function f(n) {
    return "\u20B9" + Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function formatMoney(n) {
    if (n == null || isNaN(n)) return "—";
    return "\u20B9" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }

  function formatMoney2(n) {
    if (n == null || isNaN(n)) return "—";
    return "\u20B9" + Number(n).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  var history = [];
  var recoveryTrash = [];
  function loadStorage() {
    try {
      var rawH = localStorage.getItem("israr_loancalc_history_v2");
      history = rawH ? JSON.parse(rawH) : [];
      if (!Array.isArray(history)) history = [];
      history = history.map(function(it) {
        if (it && typeof it.text === "string" && it.text.indexOf("&#") !== -1) {
          it.text = decodePlainText(it.text);
        }
        return it;
      });
    } catch (e) { history = []; }
    try {
      var rawR = localStorage.getItem("israr_loancalc_recovery_v2");
      recoveryTrash = rawR ? JSON.parse(rawR) : [];
      if (!Array.isArray(recoveryTrash)) recoveryTrash = [];
    } catch (e) { recoveryTrash = []; }
  }
  loadStorage();

  function saveHist(text, extra) {
    loadStorage();
    var words = String(text || "").split(/\s+/).filter(Boolean).length;
    var chars = String(text || "").length;
    var e = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      text: text,
      words: words,
      chars: chars,
      timestamp: new Date().toISOString(),
      loanAmount: extra && extra.loanAmount != null ? extra.loanAmount : null,
      rate: extra && extra.rate != null ? extra.rate : null,
      years: extra && extra.years != null ? extra.years : null,
      months: extra && extra.months != null ? extra.months : null,
      emi: extra && extra.emi != null ? extra.emi : null,
      totalInterest: extra && extra.totalInterest != null ? extra.totalInterest : null,
      totalPayment: extra && extra.totalPayment != null ? extra.totalPayment : null
    };
    if (history.length > 0 && history[0].text === text && history[0].loanAmount === e.loanAmount && history[0].emi === e.emi) {
      renderHist();
      return;
    }
    history.unshift(e);
    while (history.length > 200) history.pop();
    try { localStorage.setItem("israr_loancalc_history_v2", JSON.stringify(history)); } catch (err) {}
    renderHist();
  }

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  var BANK_RATES = [
    { name: "SBI Home Loan", rate: 7.25 },
    { name: "Bank of Baroda Home Loan", rate: 7.35 },
    { name: "Canara Bank Home Loan", rate: 7.40 },
    { name: "HDFC Bank Home Loan", rate: 7.45 },
    { name: "Punjab National Bank", rate: 7.45 },
    { name: "Kotak Mahindra Home Loan", rate: 7.50 },
    { name: "Axis Bank Home Loan", rate: 7.55 },
    { name: "IDBI Bank Home Loan", rate: 7.60 },
    { name: "Union Bank Home Loan", rate: 7.65 },
    { name: "ICICI Bank Home Loan", rate: 7.70 },
    { name: "Yes Bank Home Loan", rate: 7.80 },
    { name: "Car Loan - Public Bank", rate: 8.50 },
    { name: "Car Loan - Private Bank", rate: 8.75 },
    { name: "SBI Personal Loan", rate: 9.50 },
    { name: "HDFC Personal Loan", rate: 10.50 },
    { name: "Custom / Default Rate", rate: 10.50 },
    { name: "ICICI Personal Loan", rate: 10.75 },
    { name: "Tata Capital Personal Loan", rate: 10.90 },
    { name: "Axis Personal Loan", rate: 11.00 },
    { name: "Bajaj Finserv Personal Loan", rate: 11.25 }
  ].sort(function(a, b) { return a.rate - b.rate; });

  var bankDdBtn = document.getElementById("bankDropdownBtn");
  var bankDdList = document.getElementById("bankDropdownList");
  var bankDdLabel = document.getElementById("bankDropdownLabel");
  var selectedBankRate = 7.25;
  var selectedBankName = "SBI Home Loan";

  function formatRateLabel(r) {
    return (Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/\.0+$/, "").replace(/(\.[1-9]*)0+$/, "$1")) + "%";
  }

  function getBankGuideText(bankName, rate) {
    var r = formatRateLabel(rate);
    var common = "Bhai, bank se loan lene ke baad EMI time pe dena zaroori hai. Agar aap jaan-bujh ke loan leke bhagte ho, payment band kar dete ho ya galat details dekar loan lete ho, to bank legal action le sakta hai. India me wilful default aur fraud ke cases me IPC Section 415/420 (cheating), Section 406 (criminal breach of trust) jaisi dharaayein lagti hain. Home loan ya secured loan me bank property attach kar sakta hai – SARFAESI Act, 2002 ke under possession le sakte hain. Personal loan me bhi recovery agents, notice, aur civil suit ho sakti hai. CIBIL/credit score kharab hota hai, future me koi bhi loan ya credit card milna mushkil ho jata hai. RBI guidelines ke mutabik banks pehle reminder, notice phir legal process follow karti hain. Kabhi bhi loan chhupa ke dusre shehar mat bhaago – police complaint aur court warrant bhi possible hai. Best yeh hai ki mushkil ho to bank se restructuring, moratorium ya settlement baat karo. Ye sirf general jankari hai, legal advice nahi – apne case ke liye lawyer se salah lo.";
    var extras = {
      "SBI Home Loan": "SBI home loan me property mortgage hoti hai. Default par SBI SARFAESI process start kar sakta hai aur property auction tak ja sakta hai. Wilful defaulter declare hone par dusre banks bhi loan nahi dete.",
      "Bank of Baroda Home Loan": "Bank of Baroda secured home loan me bhi property par charge rehta hai. Bar-bar EMI bounce par notice aur recovery action hota hai.",
      "Canara Bank Home Loan": "Canara Bank bhi RBI rules follow karta hai. Default par legal recovery aur CIBIL report dono affect hote hain.",
      "HDFC Bank Home Loan": "HDFC Bank home loan me tight recovery process hai. EMI miss par jaldi follow-up aur legal notice aa sakta hai.",
      "Punjab National Bank": "PNB home loan default par SARFAESI aur civil recovery dono options use kar sakta hai.",
      "Kotak Mahindra Home Loan": "Kotak private bank hai – recovery process professional hota hai, lekin law same lagta hai.",
      "Axis Bank Home Loan": "Axis Bank default cases me notice, CIBIL impact aur legal suit possible hai.",
      "IDBI Bank Home Loan": "IDBI secured loan me property risk rehti hai agar EMI band ho jaye.",
      "Union Bank Home Loan": "Union Bank bhi wilful default ko seriously leta hai – legal action possible.",
      "ICICI Bank Home Loan": "ICICI Bank home loan me structured recovery; fraud proof hone par 420 IPC bhi lag sakti hai.",
      "Yes Bank Home Loan": "Yes Bank loan default par standard RBI recovery path follow hota hai.",
      "Car Loan - Public Bank": "Car loan me vehicle hypothecation hota hai. Default par bank gaadi repossess kar sakta hai.",
      "Car Loan - Private Bank": "Private bank car loan me bhi repossession aur legal recovery common hai.",
      "SBI Personal Loan": "Personal loan unsecured hota hai phir bhi civil suit, recovery agents aur CIBIL damage hota hai. Fraud me 420 IPC possible.",
      "HDFC Personal Loan": "HDFC personal loan default par aggressive follow-up ho sakta hai; documents galat hone par criminal case bhi.",
      "Custom / Default Rate": "Jo bhi bank/lender ho, loan agreement padhna zaroori hai. Bhagna solution nahi – negotiation better hai.",
      "ICICI Personal Loan": "ICICI personal loan me EMI bounce fees + legal notice common; wilful default serious matter hai.",
      "Tata Capital Personal Loan": "NBFC loans me bhi RBI rules apply. Default par recovery + credit score damage.",
      "Axis Personal Loan": "Axis personal loan default se CIBIL kharab aur court case possible.",
      "Bajaj Finserv Personal Loan": "Bajaj Finserv NBFC hai – default par recovery team aur legal notice aa sakte hain."
    };
    var extra = extras[bankName] || extras["Custom / Default Rate"];
    return bankName + " (Interest approx " + r + ") – Loan lene se pehle rules samajh lo.\n\n" + extra + " " + common;
  }

  function showBankGuidelines(bankName, rate) {
    var existing = document.getElementById("bankGuideModal");
    if (existing) existing.remove();
    var modal = document.createElement("div");
    modal.id = "bankGuideModal";
    modal.className = "bank-guide-modal";
    var text = getBankGuideText(bankName, rate);
    var paras = text.split("\n\n").map(function(p) { return "<p>" + escapeHtml(p) + "</p>"; }).join("");
    modal.innerHTML =
      '<div class="bank-guide-box">' +
        '<h3><i class="fas fa-info-circle"></i> ' + escapeHtml(bankName) + " – Guidelines</h3>" +
        paras +
        '<p style="font-size:10.5px;opacity:.8;margin-top:8px;">Yeh general jankari hai, legal advice nahi. Apne case ke liye qualified lawyer se salah lein.</p>' +
        '<button type="button" class="main-btn close-guide" style="margin-top:12px;">Band karo</button>' +
      "</div>";
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) modal.remove(); });
    modal.querySelector(".close-guide").addEventListener("click", function() { modal.remove(); });
  }

  function applyBankRate(rate, name) {
    selectedBankRate = rate;
    selectedBankName = name || selectedBankName;
    if (lr2) lr2.value = rate;
    if (lv2) lv2.textContent = formatRateLabel(rate);
    if (bankDdLabel) {
      bankDdLabel.innerHTML = '<span class="bank-dd-name">' + escapeHtml(selectedBankName) + '</span> <span class="bank-dd-rate">' + formatRateLabel(rate) + "</span>";
    }
    if (bankRateSelect) bankRateSelect.value = String(rate);
    if (bankDdList) {
      bankDdList.querySelectorAll(".bank-dd-item").forEach(function(el) {
        el.classList.toggle("active", parseFloat(el.dataset.rate) === rate && el.dataset.name === selectedBankName);
      });
    }
    calc();
  }

  function buildBankDropdown() {
    if (!bankDdList) return;
    bankDdList.innerHTML = "";
    BANK_RATES.forEach(function(b) {
      var item = document.createElement("div");
      item.className = "bank-dd-item" + (b.rate === selectedBankRate && b.name === selectedBankName ? " active" : "");
      item.setAttribute("role", "option");
      item.dataset.rate = b.rate;
      item.dataset.name = b.name;
      item.innerHTML =
        '<span class="n">' + escapeHtml(b.name) + "</span>" +
        '<span style="display:flex;align-items:center;gap:8px;flex-shrink:0;">' +
          '<span class="r">' + formatRateLabel(b.rate) + "</span>" +
          '<button type="button" class="bank-info-btn" title="Bank guidelines"><i class="fas fa-info-circle"></i></button>' +
        "</span>";
      item.addEventListener("click", function(e) {
        if (e.target.closest(".bank-info-btn")) return;
        e.stopPropagation();
        applyBankRate(b.rate, b.name);
        closeBankDropdown();
      });
      item.querySelector(".bank-info-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        e.preventDefault();
        showBankGuidelines(b.name, b.rate);
      });
      bankDdList.appendChild(item);
    });
  }

  function openBankDropdown() {
    if (!bankDdList || !bankDdBtn) return;
    bankDdList.style.display = "block";
    bankDdBtn.classList.add("open");
    bankDdBtn.setAttribute("aria-expanded", "true");
  }
  function closeBankDropdown() {
    if (!bankDdList || !bankDdBtn) return;
    bankDdList.style.display = "none";
    bankDdBtn.classList.remove("open");
    bankDdBtn.setAttribute("aria-expanded", "false");
  }
  function toggleBankDropdown() {
    if (!bankDdList) return;
    if (bankDdList.style.display === "none" || !bankDdList.style.display) openBankDropdown();
    else closeBankDropdown();
  }

  if (bankDdBtn) {
    bankDdBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      toggleBankDropdown();
    });
  }
  document.addEventListener("click", function(e) {
    var wrap = document.getElementById("bankDropdownWrap");
    if (wrap && !wrap.contains(e.target)) closeBankDropdown();
  });

  function calc() {
    if (!lr1 || !lr2 || !lr3 || !lr4) return;
    var p = parseFloat(lr1.value) || 0;
    var rate = parseFloat(lr2.value) || 0;
    var years = parseInt(lr3.value, 10) || 0;
    var months = parseInt(lr4.value, 10) || 0;
    var r = rate / 100 / 12;
    var n = years * 12 + months;
    if (lv1) lv1.textContent = "₹" + p.toLocaleString("en-IN");
    if (lv2) lv2.textContent = rate + "%";
    if (lv3) lv3.textContent = years + " Y";
    if (lv4) lv4.textContent = months + " M";
    if (n <= 0 || p <= 0) {
      if (oE) oE.textContent = "₹0.00";
      if (oP) oP.textContent = "₹0.00";
      if (oI) oI.textContent = "₹0.00";
      if (oT) oT.textContent = "₹0.00";
      if (oB) oB.innerHTML = "";
      return;
    }
    var emi = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
    var tot = emi * n;
    var intr = tot - p;
    if (oE) oE.textContent = f(emi);
    if (oP) oP.textContent = f(p);
    if (oI) oI.textContent = f(intr);
    if (oT) oT.textContent = f(tot);
    var bal = p, h = "";
    var maxRows = Math.min(n, 360);
    for (var i = 1; i <= maxRows; i++) {
      var im = bal * r;
      var pm = emi - im;
      bal -= pm;
      h += "<tr><td>" + i + "</td><td>" + f(pm) + "</td><td>" + f(im) + "</td><td>" + f(Math.max(0, bal)) + "</td></tr>";
    }
    if (n > 360) h += '<tr><td colspan="4" style="text-align:center;opacity:.7">... (showing first 360 months)</td></tr>';
    if (oB) oB.innerHTML = h;
  }

  buildBankDropdown();
  applyBankRate(7.25, "SBI Home Loan");

  [lr1, lr2, lr3, lr4].forEach(function(el) {
    if (el) {
      el.addEventListener("input", calc);
      el.addEventListener("change", calc);
    }
  });

  function getLatestSummaryText() {
    var p = parseFloat(lr1.value) || 0;
    var rate = parseFloat(lr2.value) || 0;
    var years = parseInt(lr3.value, 10) || 0;
    var months = parseInt(lr4.value, 10) || 0;
    var r = rate / 100 / 12;
    var n = years * 12 + months;
    if (n > 0 && p > 0) {
      var emi = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      var tot = emi * n;
      return "Loan: \u20B9" + p.toLocaleString("en-IN") + " | Rate: " + rate + "% | Tenure: " + years + "Y " + months + "M | EMI: " + f(emi) + " | Total: " + f(tot);
    }
    return "";
  }

  function openLoanPreviewFromItem(item) {
    var p = item.loanAmount != null ? item.loanAmount : 0;
    var rate = item.rate != null ? item.rate : 0;
    var years = item.years != null ? item.years : 0;
    var months = item.months != null ? item.months : 0;
    var r = rate / 100 / 12;
    var n = years * 12 + months;
    var emi = item.emi != null ? item.emi : 0;
    var tot = item.totalPayment != null ? item.totalPayment : 0;
    var intr = item.totalInterest != null ? item.totalInterest : 0;
    if (n > 0 && p > 0 && (!emi || !tot)) {
      emi = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      tot = emi * n;
      intr = tot - p;
    }
    var win = window.open("", "_blank");
    if (!win) { alert("Please allow popups to see Loan Preview"); return; }
    var guideText = getBankGuideText(selectedBankName || "Selected Bank", selectedBankRate || rate);
    win.document.write("<html><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Loan Preview</title>");
    win.document.write("<style>body{font-family:sans-serif;padding:20px;color:#111;background:#f8fafc} h2{margin:0 0 8px} table{width:100%;border-collapse:collapse;margin-top:12px;background:#fff} td,th{border:1px solid #ddd;padding:8px;text-align:right;font-size:12px} th{background:#e2e8f0} .box{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px;margin-bottom:12px} .row{display:flex;justify-content:space-between;margin:4px 0;font-size:13px}</style></head><body>");
    win.document.write("<h2>Israr Tool Zone – Loan Preview</h2><hr>");
    win.document.write("<div class='box'>");
    win.document.write("<div class='row'><b>Loan Amount</b><span>" + formatMoney2(p) + "</span></div>");
    win.document.write("<div class='row'><b>Interest Rate</b><span>" + rate + "% p.a.</span></div>");
    win.document.write("<div class='row'><b>Tenure</b><span>" + years + " Years " + months + " Months (" + n + " months)</span></div>");
    win.document.write("<div class='row'><b>Monthly EMI</b><span style='color:#16a34a;font-weight:700'>" + formatMoney2(emi) + "</span></div>");
    win.document.write("<div class='row'><b>Total Interest</b><span>" + formatMoney2(intr) + "</span></div>");
    win.document.write("<div class='row'><b>Total Payment</b><span>" + formatMoney2(tot) + "</span></div>");
    win.document.write("</div>");
    if (n > 0 && p > 0) {
      win.document.write("<h3>Amortization Schedule</h3><table><tr><th>Month</th><th>Principal</th><th>Interest</th><th>Balance</th></tr>");
      var bal = p;
      var maxRows = Math.min(n, 360);
      for (var i = 1; i <= maxRows; i++) {
        var im = bal * r, pm = emi - im;
        bal -= pm;
        win.document.write("<tr><td>" + i + "</td><td>" + formatMoney2(pm) + "</td><td>" + formatMoney2(im) + "</td><td>" + formatMoney2(Math.max(0, bal)) + "</td></tr>");
      }
      win.document.write("</table>");
    }
    win.document.write("<div style='margin-top:24px;padding:16px;background:#fff7ed;border:1px solid #fdba74;border-radius:10px;color:#7c2d12;'>");
    win.document.write("<h3 style='margin:0 0 8px;font-size:14px;color:#c2410c;'>Bank Guidelines / Zaroori Niyam (Roman)</h3>");
    win.document.write("<p style='font-size:12px;line-height:1.65;white-space:pre-wrap;margin:0;'>" + escapeHtml(guideText) + "</p></div>");
    win.document.write("<p style='margin-top:16px;font-size:12px;color:#666'>Generated by Israr Tool Zone Loan Calculator PRO • www.technoisrar.in</p></body></html>");
    win.document.close();
  }

  function showLoanInfo(item) {
    var existing = document.getElementById("loanInfoDetailModal");
    if (existing) existing.remove();
    var modal = document.createElement("div");
    modal.id = "loanInfoDetailModal";
    modal.className = "bank-guide-modal";
    var rows = [
      { k: "Loan Amount", v: formatMoney2(item.loanAmount) },
      { k: "Interest Rate", v: item.rate != null ? (item.rate + "% p.a.") : "—" },
      { k: "Tenure", v: (item.years != null ? (item.years + "Y ") : "") + (item.months != null ? (item.months + "M") : "") },
      { k: "Monthly EMI", v: formatMoney2(item.emi) },
      { k: "Total Interest", v: formatMoney2(item.totalInterest) },
      { k: "Total Payment", v: formatMoney2(item.totalPayment) },
      { k: "Saved Date", v: new Date(item.timestamp).toLocaleString() }
    ];
    var rowsHtml = rows.map(function(r) {
      return '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:8px;background:var(--btn-bg);border:1px solid var(--border);margin-bottom:6px;font-size:12.5px;">' +
        '<span style="color:var(--muted);font-weight:700;">' + escapeHtml(r.k) + '</span>' +
        '<strong style="color:var(--text);">' + escapeHtml(decodePlainText(r.v)) + '</strong>' +
      '</div>';
    }).join("");
    modal.innerHTML =
      '<div class="bank-guide-box">' +
        '<h3><i class="fas fa-info-circle"></i> Loan Calculation Details</h3>' +
        rowsHtml +
        '<button type="button" class="main-btn close-loan-info" style="margin-top:10px;">OK</button>' +
      '</div>';
    document.body.appendChild(modal);
    modal.addEventListener("click", function(e) { if (e.target === modal) modal.remove(); });
    modal.querySelector(".close-loan-info").addEventListener("click", function() { modal.remove(); });
  }

  if (saveLoanBtn) {
    saveLoanBtn.addEventListener("click", function() {
      calc();
      var summary = getLatestSummaryText();
      if (!summary) {
        alert("Please set a valid loan amount and tenure first.");
        return;
      }
      var p = parseFloat(lr1.value) || 0;
      var rate = parseFloat(lr2.value) || 0;
      var years = parseInt(lr3.value, 10) || 0;
      var months = parseInt(lr4.value, 10) || 0;
      var r = rate / 100 / 12;
      var n = years * 12 + months;
      var emi = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      var tot = emi * n;
      var intr = tot - p;
      saveHist(summary, {
        loanAmount: p, rate: rate, years: years, months: months,
        emi: emi, totalInterest: intr, totalPayment: tot
      });
      showToast("Saved to History ✓");
      addUserActivity("Save Loan Calculation", summary.substring(0, 40), "");
    });
  }

  if (previewLoanBtn) {
    previewLoanBtn.addEventListener("click", function() {
      var summary = getLatestSummaryText();
      if (!summary) return;
      var p = parseFloat(lr1.value) || 0;
      var rate = parseFloat(lr2.value) || 0;
      var years = parseInt(lr3.value, 10) || 0;
      var months = parseInt(lr4.value, 10) || 0;
      var r = rate / 100 / 12;
      var n = years * 12 + months;
      var emi = r > 0 ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      var tot = emi * n;
      var intr = tot - p;
      openLoanPreviewFromItem({
        loanAmount: p, rate: rate, years: years, months: months,
        emi: emi, totalInterest: intr, totalPayment: tot
      });
    });
  }

  function renderHist() {
    if (!historyList) return;
    loadStorage();
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      var blob = (item.text || "") + " " + (item.loanAmount || "") + " " + (item.emi || "");
      return blob.toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:16px;">History empty' + (searchTerm ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var titleLine = item.loanAmount != null
        ? ("Loan " + formatMoney(item.loanAmount) + "  |  EMI " + formatMoney2(item.emi) + "  |  " + (item.rate != null ? item.rate + "%" : ""))
        : String(item.text || "").replace(/\n/g, " - ");
      var highlightedText = highlightSearchTerm(titleLine, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + "</div>" +
            '<div class="hist-time-line">' + dateStr + (item.years != null ? ("  •  Tenure " + item.years + "Y " + (item.months || 0) + "M") : "") + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-preview>Preview</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn" data-info>Info</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        openLoanPreviewFromItem(item);
      });
      div.querySelector("[data-preview]").addEventListener("click", function(e) {
        e.stopPropagation();
        openLoanPreviewFromItem(item);
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var rawShare = item.loanAmount != null
          ? ("Loan: \u20B9" + Number(item.loanAmount).toLocaleString("en-IN") +
             " | Rate: " + (item.rate != null ? item.rate + "%" : "—") +
             " | Tenure: " + (item.years != null ? item.years : 0) + "Y " + (item.months || 0) + "M" +
             " | EMI: " + formatMoney2(item.emi) +
             " | Total: " + formatMoney2(item.totalPayment))
          : decodePlainText(item.text || "");
        var shareText = decodePlainText(rawShare);
        var shareUrl = window.location.href.split("#")[0];
        if (navigator.share) {
          navigator.share({ title: "Israr Tool Zone Loan Calculator", text: shareText, url: shareUrl }).catch(function() {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(shareText + " " + shareUrl).then(function() {
            showToast("Loan details copied!");
          });
        }
      });
      div.querySelector("[data-info]").addEventListener("click", function(e) {
        e.stopPropagation();
        showLoanInfo(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this history item?")) {
          loadStorage();
          var rem = history.find(function(h) { return Number(h.id) === Number(item.id); });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_loancalc_recovery_v2", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return Number(h.id) !== Number(item.id); });
          localStorage.setItem("israr_loancalc_history_v2", JSON.stringify(history));
          renderHist();
          showToast("Moved to Recovery");
        }
      });

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (historySearch) historySearch.addEventListener("input", renderHist);

  if (deleteAllBtn) {
    deleteAllBtn.addEventListener("click", function() {
      loadStorage();
      if (history.length === 0) return;
      var modal = document.getElementById("vgThemedConfirmModal");
      var titleEl = document.getElementById("vgConfirmTitle");
      var msgEl = document.getElementById("vgConfirmMsg");
      var okBtn = document.getElementById("vgConfirmOkBtn");
      var cancelBtn = document.getElementById("vgConfirmCancelBtn");
      var doDeleteAll = function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_loancalc_recovery_v2", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_loancalc_history_v2");
        renderHist();
        showToast("All moved to Recovery");
      };
      if (!modal || !okBtn || !cancelBtn) {
        if (confirm("Delete ALL history records?")) doDeleteAll();
        return;
      }
      titleEl.textContent = "All Delete Confirm";
      msgEl.textContent = "Kya aap Loan Calculation History ke sabhi " + history.length + " records ko delete karna chahte hain?";
      okBtn.textContent = "OK";
      okBtn.className = "sec-btn danger";
      modal.classList.add("active");
      var cleanup = function() {
        modal.classList.remove("active");
        okBtn.onclick = null; cancelBtn.onclick = null; modal.onclick = null;
      };
      cancelBtn.onclick = cleanup;
      modal.onclick = function(ev) { if (ev.target === modal) cleanup(); };
      okBtn.onclick = function() { cleanup(); doDeleteAll(); };
    });
  }

  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Loan Calculator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Loan Calculator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Loan Calculator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Loan Calculator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Loan Calculator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ फ़ाइनेंशियल प्लानिंग, होम बाइंग, कार परचेज़ और पर्सनल लोन कम्पैरिज़न के दौर में किसी भी लोन की एग्ज़ैक्ट मंथली EMI, टोटल इंटरेस्ट और महीने-वार रीपेमेंट शेड्यूल को पहले से समझना बेहद ज़रूरी है. बैंक या फ़ाइनेंस कंपनी के एजेंट जो रफ़ एस्टीमेट बताते हैं उसमें अक्सर टेन्योर और इंटरेस्ट के हिसाब से कन्फ़्यूज़न रहता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Loan Calculator PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र EMI कैलकुलेटर के रूप में तैयार किया गया है.",
    "आज के तेज़ वित्तीय नियोजन, गृह क्रय, वाहन खरीद और व्यक्तिगत ऋण तुलना के युग में किसी भी ऋण की सटीक मासिक EMI, कुल ब्याज और मासिक भुगतान अनुसूची को पहले से समझना अत्यंत आवश्यक है। बैंक या वित्त कंपनी के प्रतिनिधि जो अनुमान बताते हैं उसमें अक्सर अवधि और ब्याज दर को लेकर भ्रम रहता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Loan Calculator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र EMI कैलकुलेटर के रूप में तैयार किया गया है।",
    "In today's fast-paced financial planning, home-buying, car-purchase, and personal-loan comparison landscape, knowing the exact monthly EMI, total interest payable, and month-by-month amortization schedule before signing a loan agreement is essential. Agent estimates often leave confusion around tenure and interest splits. To solve this effortlessly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Loan Calculator PRO</strong> as a 100% free, ultra-fast, client-side browser EMI calculator with interactive sliders, live Indian bank interest rates, and a complete monthly payment schedule.",
    "آج کے تیز رفتار مالی منصوبہ بندی، گھر خریدنے، گاڑی لینے اور پرسنل لون کے موازنے کے دور میں کسی بھی قرض کی درست ماہانہ EMI، کل سود اور ماہانہ ادائیگی کے شیڈول کو پہلے سے سمجھنا بے حد ضروری ہے۔ بینک یا فنانس کمپنی کے اندازوں میں اکثر مدت اور شرحِ سود کے حوالے سے الجھن رہتی ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Loan Calculator PRO</strong> کو ایک 100% مفت اور تیز رفتار EMI کیلکولیٹر کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Loan Calculator PRO क्या है और EMI कैलकुलेशन फ़ॉर्मूला कैसे काम करता है?",
    "1. Loan Calculator PRO क्या है और EMI गणना सूत्र कैसे कार्य करता है?",
    "1. What Is Loan Calculator PRO and How Does the EMI Formula Work?",
    "1. Loan Calculator PRO کیا ہے اور EMI فارمولہ کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक लोन शीट्स या मैनुअल कैलकुलेशन्स में हर महीने के घटते हुए प्रिंसिपल और इंटरेस्ट का हिसाब लगाना काफ़ी मुश्किल होता है. लेकिन हमारा यह एडवांस्ड <strong>Loan Calculator PRO</strong> स्टैंडर्ड बैंकिंग रिड्यूसिंग-बैलेंस फ़ॉर्मूला <code>EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]</code> पर सीधा आपके ब्राउज़र में काम करता है. बिजली बिल या उम्र निकालने के लिए आप हमारा <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Bijli Calculator PRO</a> और <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Age Calculator PRO</a> भी यूज़ कर सकते हैं.",
    "पारंपरिक ऋण तालिकाओं या हस्तलिखित गणनाओं में प्रत्येक माह के घटते हुए मूलधन और ब्याज का विवरण निकालना कठिन होता है। परंतु हमारा यह उन्नत <strong>Loan Calculator PRO</strong> मानक बैंकिंग सूत्र <code>EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]</code> पर सीधे आपके ब्राउज़र में कार्य करता है। बिजली बिल या आयु गणना के लिए आप <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Bijli Calculator PRO</a> और <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Age Calculator PRO</a> भी देख सकते हैं।",
    "Manual spreadsheets make tracking declining monthly principal and interest balances tedious. Our advanced <strong>Loan Calculator PRO</strong> computes exact reducing-balance installments using <code>EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]</code> directly inside your browser — and you can also check <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Bijli Calculator PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Age Calculator PRO</a> for everyday Indian utilities.",
    "روایتی حساب کتاب میں ہر ماہ گھٹتے ہوئے اصل زر اور سود کا حساب لگانا مشکل ہوتا ہے۔ ہمارا جدید <strong>Loan Calculator PRO</strong> معیاری بینکنگ فارمولے <code>EMI = [P × R × (1+R)^N] / [(1+R)^N − 1]</code> پر براہِ راست آپ کے براؤزر میں کام کرتا ہے، جبکہ بجلی بل یا عمر کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Bijli Calculator PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Age Calculator PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "इस टूल में चार स्मूद रेंज स्लाइडर्स दिए गए हैं: <strong>Loan Amount</strong> (₹50,000 से ₹1,00,00,000 तक), <strong>Interest Rate (% p.a)</strong> (1% से 25% तक), <strong>Tenure Years</strong> (0 से 30 साल तक) और <strong>Tenure Months</strong> (0 से 11 महीने तक). जैसे ही आप किसी भी स्लाइडर को मूव करते हैं, Loan Summary कार्ड्स और नीचे मौजूद Monthly Payment Schedule टेबल तुरंत लाइव अपडेट हो जाते हैं.",
    "इस उपकरण में चार सहज स्लाइडर दिए गए हैं: <strong>Loan Amount</strong> (₹50,000 से ₹1,00,00,000 तक), <strong>Interest Rate (% p.a)</strong> (1% से 25% तक), <strong>Tenure Years</strong> (0 से 30 वर्ष तक) और <strong>Tenure Months</strong> (0 से 11 माह तक)। किसी भी स्लाइडर को खिसकाते ही Loan Summary कार्ड्स और मासिक भुगतान तालिका तुरंत अद्यतन हो जाती हैं।",
    "Four smooth range sliders let you adjust <strong>Loan Amount</strong> (₹50,000 to ₹1,00,00,000), <strong>Interest Rate (% p.a.)</strong> (1% to 25%), <strong>Tenure Years</strong> (0 to 30 years), and <strong>Tenure Months</strong> (0 to 11 months) with instantaneous updates across the Loan Summary cards and Monthly Payment Schedule.",
    "اس ٹول میں چار سلائیڈرز دیے گئے ہیں: <strong>Loan Amount</strong> (₹50,000 سے ₹1,00,00,000 تک)، <strong>Interest Rate</strong> (1% سے 25% تک)، <strong>Tenure Years</strong> (0 سے 30 سال) اور <strong>Tenure Months</strong> (0 سے 11 ماہ) جنہیں حرکت دیتے ہی EMI اور شیڈول فوری اپ ڈیٹ ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप Loan Summary में <strong>Monthly EMI</strong>, <strong>Principal Amount</strong>, <strong>Total Interest</strong> और <strong>Total Payment</strong> देखते हैं, तो आपको साफ़ पता चल जाता है कि पूरी लोन अवधि में बैंक को कितना एक्स्ट्रा इंटरेस्ट देना होगा.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप Loan Summary में <strong>Monthly EMI</strong>, <strong>Principal Amount</strong>, <strong>Total Interest</strong> और <strong>Total Payment</strong> देखते हैं, तो आपको स्पष्ट ज्ञात हो जाता है कि संपूर्ण ऋण अवधि में बैंक को कितना अतिरिक्त ब्याज देना होगा।",
    "Following workflow 1.1, inspecting <strong>Monthly EMI</strong>, <strong>Principal Amount</strong>, <strong>Total Interest</strong>, and <strong>Total Payment</strong> side by side shows immediately how much total interest you will pay over the full loan tenure.",
    "ورک فلو 1.1 کے مطابق Loan Summary میں <strong>Monthly EMI</strong>، <strong>Principal Amount</strong>، <strong>Total Interest</strong> اور <strong>Total Payment</strong> دیکھ کر صاف اندازہ ہو جاتا ہے کہ پوری مدت میں کل کتنا سود ادا کرنا ہوگا۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी कैलकुलेशन आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपके पर्सनल फ़ाइनेंशियल फ़िगर्स किसी एक्सटर्नल सर्वर पर अपलोड नहीं होते और आप बिना लॉगिन के अनलिमिटेड सिनारियो टेस्ट कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण गणना आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपके व्यक्तिगत वित्तीय आँकड़े किसी बाहरी सर्वर पर अपलोड नहीं होते और आप बिना लॉगिन के असीमित परिदृश्य जाँच सकते हैं।",
    "Following workflow 1.2, because every calculation runs locally inside your browser, personal loan figures never leave your device and you can test unlimited scenarios with zero sign-up.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام حساب آپ کے براؤزر کے اندر ہوتا ہے، اس لیے آپ کی مالی تفصیلات کسی بیرونی سرور پر اپ لوڈ نہیں ہوتیں اور آپ بغیر لاگ ان کے لامحدود حساب لگا سکتے ہیں۔"
  ],
  [
    "<strong>4 प्रीसिज़न स्लाइडर्स (Amount, Rate, Years, Months):</strong> ₹50,000 से ₹1 करोड़ तक और एग्ज़ैक्ट ईयर्स + मंथ्स टेन्योर एक साथ सेट करें.",
    "<strong>4 सटीक स्लाइडर (Amount, Rate, Years, Months):</strong> ₹50,000 से ₹1 करोड़ तक तथा सटीक वर्ष और माह अवधि एक साथ निर्धारित करें।",
    "<strong>4 Precision Sliders (Amount, Rate, Years, Months):</strong> Configure loan amounts from ₹50,000 to ₹1 Crore alongside exact year-and-month tenures.",
    "<strong>4 درست سلائیڈرز:</strong> ₹50,000 سے ₹1 کروڑ تک رقم اور درست سال و ماہ کی مدت ایک ساتھ سیٹ کریں۔"
  ],
  [
    "<strong>4 लाइव समरी कार्ड्स:</strong> Monthly EMI (ग्रीन हाईलाइट), Principal Amount, Total Interest और Total Payment तुरंत दिखते हैं.",
    "<strong>4 लाइव सारांश कार्ड:</strong> Monthly EMI (हरा हाईलाइट), Principal Amount, Total Interest और Total Payment तुरंत दिखाई देते हैं।",
    "<strong>4 Live Summary Cards:</strong> View Monthly EMI, Principal Amount, Total Interest, and Total Payment in clean summary cards.",
    "<strong>4 لائیو سمری کارڈز:</strong> Monthly EMI، Principal Amount، Total Interest اور Total Payment فوری نظر آتے ہیں۔"
  ],
  [
    "<strong>360-महीने की अमॉर्टाइज़ेशन टेबल:</strong> हर महीने का प्रिंसिपल, इंटरेस्ट और रिमेनिंग बैलेंस स्क्रॉलेबल टेबल में देखें.",
    "<strong>360-माह की भुगतान अनुसूची:</strong> प्रत्येक माह का मूलधन, ब्याज और शेष राशि स्क्रॉल करने योग्य तालिका में देखें।",
    "<strong>360-Month Amortization Table:</strong> Scroll through month-by-month Principal, Interest, and Remaining Balance breakdowns.",
    "<strong>360 ماہ کا امارٹائزیشن شیڈول:</strong> ہر مہینے کا اصل زر، سود اور بقایا بیلنس جدول میں دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> पहले Loan Amount स्लाइडर से अपनी ज़रूरत की राशि चुनें और फिर Years + Months सेट करें.",
    "<strong>जाँच सूची 1.1:</strong> पहले Loan Amount स्लाइडर से आवश्यक राशि चुनें और फिर Years + Months निर्धारित करें।",
    "<strong>Checklist 1.1:</strong> Set your desired loan amount on the top slider, then adjust Tenure Years and Months.",
    "<strong>چیک لسٹ 1.1:</strong> پہلے Loan Amount سلائیڈر سے رقم منتخب کریں اور پھر سال و ماہ سیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> Total Interest कार्ड पर ध्यान दें ताकि आपको लोन की असली लागत का सही अंदाज़ा हो सके.",
    "<strong>जाँच सूची 1.2:</strong> Total Interest कार्ड पर ध्यान दें ताकि आपको ऋण की वास्तविक लागत का सही अनुमान हो सके।",
    "<strong>Checklist 1.2:</strong> Review the Total Interest card to understand the true borrowing cost over the full term.",
    "<strong>چیک لسٹ 1.2:</strong> قرض کی اصل لاگت سمجھنے کے لیے Total Interest کارڈ ضرور دیکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बैंक अप्लाई करने से पहले अलग-अलग टेन्योर और इंटरेस्ट रेट्स पर EMI कम्पेयर करना आपको हज़ारों रुपये के इंटरेस्ट से बचा सकता है.",
    "<strong>मुख्य लाभ:</strong> बैंक में आवेदन करने से पहले विभिन्न अवधियों और ब्याज दरों पर EMI की तुलना करना आपको हज़ारों रुपये के ब्याज से बचा सकता है।",
    "<strong>Core Advantage:</strong> Comparing EMIs across tenures and bank rates before applying can save you thousands of rupees in total interest.",
    "<strong>بنیادی فائدہ:</strong> بینک میں درخواست دینے سے پہلے مختلف مدت اور شرحِ سود پر EMI کا موازنہ کرنا آپ کو ہزاروں روپے کے سود سے بچا سکتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Loan Calculator PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Loan Calculator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Loan Calculator PRO</strong> above a compact single-line subtitle engineered never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Loan Calculator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line menu toggle that opens a slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और सभी बटनों और टेबल बॉर्डर्स की आउटलाइन करंट थीम से ऑटोमैटिकली मैच होती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों तथा तालिका बॉर्डर की आउटलाइन वर्तमान थीम से स्वतः मेल खाती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where button and table borders automatically match the active theme, while Dark Mode toggles between dark and light views.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Loan Calculation History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Loan Calculation History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Loan Calculation History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Loan Calculation History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में लोन सिनारियो कम्पेयर करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में ऋण परिदृश्यों की तुलना करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On when comparing loan scenarios at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں قرض کے حساب کتاب کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. लाइव बैंक इंटरेस्ट रेट्स ड्रॉपडाउन, बैंक गाइडलाइंस मोडल और Loan Preview",
    "3. लाइव बैंक ब्याज दर ड्रॉपडाउन, बैंक दिशानिर्देश मोडल और Loan Preview",
    "3. Live Bank Interest Rates Dropdown, Bank Guidelines Modal, and Loan Preview",
    "3. لائیو بینک شرحِ سود ڈراپ ڈاؤن، بینک گائیڈ لائنز اور Loan Preview"
  ],
  [
    "Loan Summary बॉक्स के अंदर एक कस्टम <strong>Select Bank Interest Rate (Live)</strong> ड्रॉपडाउन दिया गया है जिसमें 20 इंडियन बैंक्स और लोन कैटेगरीज़ (SBI, Bank of Baroda, Canara Bank, HDFC, PNB, Kotak, Axis, ICICI, Car Loan और Personal Loan) लोएस्ट इंटरेस्ट रेट के ऑर्डर में लिस्ट की गई हैं. किसी भी बैंक पर क्लिक करते ही Interest Rate स्लाइडर ऑटोमैटिकली उस बैंक के रेट पर सेट हो जाता है. यूनिट्स कन्वर्ट करने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी ओपन कर सकते हैं.",
    "Loan Summary बॉक्स के भीतर एक कस्टम <strong>Select Bank Interest Rate (Live)</strong> ड्रॉपडाउन दिया गया है जिसमें 20 भारतीय बैंक और ऋण श्रेणियाँ (SBI, Bank of Baroda, Canara Bank, HDFC, PNB, Kotak, Axis, ICICI, Car Loan और Personal Loan) न्यूनतम ब्याज दर के क्रम में सूचीबद्ध हैं। किसी भी बैंक पर क्लिक करते ही Interest Rate स्लाइडर स्वतः उस बैंक की दर पर सेट हो जाता है। इकाइयाँ बदलने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें।",
    "Inside Loan Summary sits a custom <strong>Select Bank Interest Rate (Live)</strong> dropdown listing 20 Indian banks and loan types (SBI, Bank of Baroda, Canara Bank, HDFC, PNB, Kotak, Axis, ICICI, Car Loan, and Personal Loan) sorted from lowest rate upward — and for measurement math, open <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.",
    "Loan Summary باکس کے اندر <strong>Select Bank Interest Rate (Live)</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 20 بھارتی بینک اور لون کیٹیگریز کم شرحِ سود کی ترتیب سے شامل ہیں، جبکہ پیمائش کی تبدیلی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "हर बैंक आइटम के राइट साइड में एक इन्फ़ो आइकन (<code>i</code>) बटन दिया गया है. इस पर टैप करने से उस बैंक के लोन रूल्स, डिफ़ॉल्ट कॉन्सिक्वेंसेज़, SARFAESI Act और RBI गाइडलाइंस पर एक रोमन गाइड मोडल खुलता है. साथ ही <strong>Save</strong> बटन से कैलकुलेशन हिस्ट्री में सेव होती है और <strong>Loan Preview</strong> बटन से फ़ुल-पेज प्रिंटेबल अमॉर्टाइज़ेशन शेड्यूल खुलता है.",
    "प्रत्येक बैंक विकल्प के दाईं ओर एक सूचना चिह्न (<code>i</code>) बटन दिया गया है। इस पर टैप करने से उस बैंक के ऋण नियमों, SARFAESI Act और RBI दिशानिर्देशों पर एक गाइड मोडल खुलता है। साथ ही <strong>Save</strong> बटन से गणना इतिहास में सहेजी जाती है और <strong>Loan Preview</strong> बटन से पूर्ण-पृष्ठ भुगतान अनुसूची खुलती है।",
    "Each bank row includes an info button (<code>i</code>) opening a Roman guidelines modal covering loan rules, default impacts, SARFAESI Act, and RBI norms, while <strong>Save</strong> stores your scenario and <strong>Loan Preview</strong> opens a printable full-page schedule.",
    "ہر بینک کے ساتھ معلومات کا بٹن (<code>i</code>) دیا گیا ہے جس پر کلک کرنے سے بینک کے قواعد و ضوابط اور RBI گائیڈ لائنز کھلتی ہیں، جبکہ <strong>Save</strong> اور <strong>Loan Preview</strong> بٹنز سے مکمل شیڈول محفوظ اور دیکھا جا سکتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ आप अलग-अलग बैंक्स के रेट्स ड्रॉपडाउन से सेलेक्ट करके तुरंत देख सकते हैं कि 0.25% या 0.50% रेट डिफ़रेंस से आपकी EMI और टोटल इंटरेस्ट पर क्या असर पड़ता है.",
    "कार्यप्रवाह 3.1 के अनुसार आप विभिन्न बैंकों की दरें ड्रॉपडाउन से चुनकर तुरंत देख सकते हैं कि 0.25% या 0.50% दर अंतर से आपकी EMI और कुल ब्याज पर क्या प्रभाव पड़ता है।",
    "Following workflow 3.1, selecting different banks from the dropdown lets you see immediately how a 0.25% or 0.50% rate difference changes your monthly EMI and total interest.",
    "ورک فلو 3.1 کے مطابق مختلف بینکوں کے ریٹس منتخب کر کے فوری دیکھیں کہ 0.25% یا 0.50% کے فرق سے EMI اور کل سود پر کتنا اثر پڑتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ <strong>Loan Preview</strong> बटन दबाने पर एक क्लीन समरी पेज खुलता है जिसमें Principal, Rate, Tenure, Monthly EMI, Total Interest, Total Payment, पूरी Amortization Table और Bank Guidelines एक साथ प्रिंट या सेव की जा सकती हैं.",
    "कार्यप्रवाह 3.2 के अनुसार <strong>Loan Preview</strong> बटन दबाने पर एक स्वच्छ सारांश पृष्ठ खुलता है जिसमें Principal, Rate, Tenure, Monthly EMI, Total Interest, Total Payment, संपूर्ण Amortization Table और Bank Guidelines एक साथ प्रिंट या सहेजी जा सकती हैं।",
    "Following workflow 3.2, tapping <strong>Loan Preview</strong> opens a clean report page combining Principal, Rate, Tenure, Monthly EMI, Total Interest, Total Payment, the full Amortization Table, and Bank Guidelines ready for printing.",
    "ورک فلو 3.2 کے مطابق <strong>Loan Preview</strong> بٹن دبانے سے ایک صاف رپورٹ صفحہ کھلتا ہے جس میں مکمل حساب، امارٹائزیشن شیڈول اور بینک گائیڈ لائنز ایک ساتھ دیکھی جا سکتی ہیں۔"
  ],
  [
    "<strong>20 इंडियन बैंक्स सॉर्टेड बाय लोएस्ट रेट:</strong> SBI, BOB, Canara, HDFC, PNB, Kotak, Axis, ICICI, Car Loan और Personal Loan रेट्स एक क्लिक में अप्लाई करें.",
    "<strong>न्यूनतम दर के क्रम में 20 भारतीय बैंक:</strong> SBI, BOB, Canara, HDFC, PNB, Kotak, Axis, ICICI, Car Loan और Personal Loan दरें एक क्लिक में लागू करें।",
    "<strong>20 Indian Banks Sorted by Lowest Rate:</strong> Apply live rates across SBI, BOB, Canara, HDFC, PNB, Kotak, Axis, ICICI, Car Loans, and Personal Loans in one tap.",
    "<strong>کم شرحِ سود کی ترتیب سے 20 بھارتی بینک:</strong> SBI، BOB، Canara، HDFC، PNB، Kotak، Axis، ICICI، Car Loan اور Personal Loan ریٹس ایک کلک میں لگائیں۔"
  ],
  [
    "<strong>बिल्ट-इन बैंक गाइडलाइंस इन्फ़ो पॉपअप:</strong> हर बैंक के बग़ल में लगे <code>i</code> बटन से लोन रूल्स, CIBIL इम्पैक्ट और RBI गाइडलाइंस पढ़ें.",
    "<strong>अंतर्निहित बैंक दिशानिर्देश पॉपअप:</strong> प्रत्येक बैंक के बगल में लगे <code>i</code> बटन से ऋण नियम, CIBIL प्रभाव और RBI दिशानिर्देश पढ़ें।",
    "<strong>Built-in Bank Guidelines Info Popup:</strong> Tap the <code>i</code> icon beside any bank to read loan rules, CIBIL impacts, and RBI guidelines.",
    "<strong>بینک گائیڈ لائنز انفو پاپ اپ:</strong> ہر بینک کے ساتھ موجود <code>i</code> بٹن سے قرض کے اصول، CIBIL اثرات اور RBI گائیڈ لائنز پڑھیں۔"
  ],
  [
    "<strong>वन-क्लिक Save और फ़ुल Loan Preview:</strong> अपने लोन एस्टीमेट को हिस्ट्री में सेव करें या फ़ुल-पेज शेड्यूल प्रीव्यू खोलें.",
    "<strong>एक-क्लिक Save और पूर्ण Loan Preview:</strong> अपने ऋण अनुमान को इतिहास में सहेजें या पूर्ण-पृष्ठ अनुसूची पूर्वावलोकन खोलें।",
    "<strong>One-Click Save &amp; Full Loan Preview:</strong> Save your loan calculation to history or open a full-page amortization schedule preview.",
    "<strong>ون کلک Save اور مکمل Loan Preview:</strong> اپنے قرض کا تخمینہ ہسٹری میں محفوظ کریں یا فل پیج شیڈول پری ویو کھولیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> बैंक ड्रॉपडाउन खोलकर कम इंटरेस्ट रेट वाले होम लोन बैंक्स को कम्पेयर करें.",
    "<strong>जाँच सूची 3.1:</strong> बैंक ड्रॉपडाउन खोलकर कम ब्याज दर वाले गृह ऋण बैंकों की तुलना करें।",
    "<strong>Checklist 3.1:</strong> Open the bank dropdown to compare lower-rate home loan banks side by side.",
    "<strong>چیک لسٹ 3.1:</strong> بینک ڈراپ ڈاؤن کھول کر کم شرحِ سود والے بینکوں کا موازنہ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> लोन फ़ाइनल करने से पहले Save बटन दबाकर एस्टीमेट को हिस्ट्री में रिकॉर्ड करें.",
    "<strong>जाँच सूची 3.2:</strong> ऋण अंतिम रूप देने से पहले Save बटन दबाकर अनुमान को इतिहास में दर्ज करें।",
    "<strong>Checklist 3.2:</strong> Tap Save to record your loan estimate in history before finalizing your application.",
    "<strong>چیک لسٹ 3.2:</strong> قرض فائنل کرنے سے پہلے Save بٹن دبا کر تخمینہ ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> शुरू के महीनों में EMI का बड़ा हिस्सा इंटरेस्ट में जाता है — Monthly Payment Schedule टेबल देख कर आप प्रीपेमेंट प्लानिंग आसानी से कर सकते हैं.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रारंभिक महीनों में EMI का बड़ा भाग ब्याज में जाता है — Monthly Payment Schedule तालिका देखकर आप पूर्व-भुगतान योजना सरलता से बना सकते हैं।",
    "<strong>Best Practice:</strong> Early installments carry a higher interest share — reviewing the Monthly Payment Schedule helps you plan smart prepayments.",
    "<strong>بہترین طریقہ:</strong> ابتدائی مہینوں میں EMI کا بڑا حصہ سود میں جاتا ہے — شیڈول دیکھ کر آپ پیشگی ادائیگی کی بہتر منصوبہ بندی کر سکتے ہیں۔"
  ],
  [
    "4. Loan Calculation History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Loan Calculation History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Loan Calculation History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Loan Calculation History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "जब भी आप Save बटन दबाते हैं, तो आपका लोन कैलकुलेशन रिकॉर्ड (200 लेटेस्ट एंट्रीज़ तक) नीचे मौजूद <strong>Loan Calculation History</strong> बॉक्स में सेव हो जाता है. हर कार्ड पर <strong>Preview</strong>, <strong>Share</strong>, <strong>Info</strong> और <strong>Delete</strong> बटन मिलते हैं. टेक्स्ट कंटेंट एनालाइज़ करने के लिए आप <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी यूज़ कर सकते हैं.",
    "जब भी आप Save बटन दबाते हैं, तो आपका ऋण गणना अभिलेख (200 नवीनतम प्रविष्टियों तक) नीचे स्थित <strong>Loan Calculation History</strong> बॉक्स में सहेजा जाता है। प्रत्येक कार्ड पर <strong>Preview</strong>, <strong>Share</strong>, <strong>Info</strong> और <strong>Delete</strong> बटन मिलते हैं। पाठ विश्लेषण के लिए आप <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देख सकते हैं।",
    "Every time you tap Save, your loan scenario (up to 200 records) is stored in <strong>Loan Calculation History</strong> below with <strong>Preview</strong>, <strong>Share</strong>, <strong>Info</strong>, and <strong>Delete</strong> buttons on every card — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "جب بھی آپ Save بٹن دباتے ہیں تو آپ کا قرض کا ریکارڈ (200 تازہ اندراجات تک) نیچے موجود <strong>Loan Calculation History</strong> باکس میں محفوظ ہو جاتا ہے جہاں <strong>Preview</strong>، <strong>Share</strong>، <strong>Info</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Loan Calculation History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Loan Calculation History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Loan Calculation History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Loan Calculation History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> लोन अमाउंट या EMI सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> ऋण राशि या EMI खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching by loan amount or EMI highlights every matching term with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> قرض کی رقم یا EMI سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Loan Calculation History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Loan Calculation History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Loan Calculation History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Loan Calculation History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी लोन एस्टीमेट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण ऋण अनुमानों का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important loan estimates using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم قرض تخمینوں کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए लोन रिकॉर्ड्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए ऋण अभिलेखों को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted loan records individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے قرض ریکارڈز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि Loan Calculation History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि Loan Calculation History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since Loan Calculation History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ Loan Calculation History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे टेक्स्ट और शेड्यूल टेबल्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे पाठ और अनुसूची तालिकाओं के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with wide schedule tables and long text, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> طویل متن اور شیڈول ٹیبل کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर स्लाइडर, समरी कार्ड, शेड्यूल टेबल और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक स्लाइडर, सारांश कार्ड, अनुसूची तालिका और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every slider, summary card, schedule table, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر سلائیڈر، سمری کارڈ، شیڈول ٹیبل اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स और अपडेट्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स और टच-फ़्रेंडली स्लाइडर्स की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा और टच-अनुकूल स्लाइडर्स के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS guards and touch-friendly sliders keep the entire workspace aligned on any smartphone screen.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز اور ٹچ فرینڈلی سلائیڈرز کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Loan Calculator PRO</strong> हर होमबायर, कार बायर, स्टूडेंट, बिज़नेस ओनर और डेली यूज़र के लिए एक भरोसेमंद EMI और अमॉर्टाइज़ेशन प्लानिंग वर्कस्पेस है. अपना लोन सिनारियो टेस्ट करें, Save और Loan Preview यूज़ करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Loan Calculator PRO</strong> प्रत्येक गृह क्रेता, वाहन क्रेता, छात्र, व्यवसाय स्वामी और दैनिक उपयोगकर्ता के लिए एक विश्वसनीय EMI और भुगतान योजना कार्यक्षेत्र है। अपना ऋण परिदृश्य जाँचें, Save और Loan Preview उपयोग करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Loan Calculator PRO</strong> is a dependable EMI and amortization planning workspace for homebuyers, car buyers, students, business owners, and everyday users — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Loan Calculator PRO</strong> ہر خریدار، طالب علم اور کاروباری صارف کے لیے ایک قابلِ اعتماد EMI پلاننگ ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन EMI और अमॉर्टाइज़ेशन सूट:</strong> 4 स्लाइडर्स, 20 इंडियन बैंक्स ड्रॉपडाउन + गाइडलाइंस, 360-महीने का शेड्यूल, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन EMI और भुगतान सूट:</strong> 4 स्लाइडर, 20 भारतीय बैंक ड्रॉपडाउन + दिशानिर्देश, 360-माह अनुसूची, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One EMI &amp; Amortization Suite:</strong> Four sliders, 20 Indian banks dropdown + guidelines, 360-month schedule, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون EMI اور شیڈول سوٹ:</strong> 4 سلائیڈرز، 20 بھارتی بینک ڈراپ ڈاؤن + گائیڈ لائنز، 360 ماہ کا شیڈول، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा बैंक रेट और टेन्योर वेरिफ़ाई करने के बाद Monthly EMI और Total Interest कार्ड्स चेक करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव बैंक दर और अवधि सत्यापित करने के बाद Monthly EMI और Total Interest कार्ड जाँचें।",
    "<strong>Checklist 6.1:</strong> Always verify the bank interest rate and tenure before reviewing Monthly EMI and Total Interest.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ بینک ریٹ اور مدت چیک کرنے کے بعد Monthly EMI اور Total Interest کارڈز دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी लोन कैलकुलेशन हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण ऋण गणना इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important loan calculation history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم قرض ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा लोन अमाउंट, बैंक इंटरेस्ट रेट और टेन्योर वेरिफ़ाई करके EMI और शेड्यूल चेक करें और अपनी लोन हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव ऋण राशि, बैंक ब्याज दर और अवधि सत्यापित करके EMI और अनुसूची जाँचें तथा अपने ऋण इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify the loan amount, bank interest rate, and tenure when checking EMI and amortization schedules, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ قرض کی رقم، بینک شرحِ سود اور مدت چیک کر کے EMI اور شیڈول دیکھیں اور اپنی لون ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_loancalc_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_loancalc_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_loancalc_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_loancalc_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Loan Calculation History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Loan Calculation History!");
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
          a.download = "loancalc_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_LoanCalculator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Loan Calculation History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_LoanCalculator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Loan Calculator PRO",
          backupType: "Loan Calculation History",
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
            alert("Loan Calculation History backup successfully imported and restored!");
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



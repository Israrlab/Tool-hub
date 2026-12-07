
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
  try { idx = parseInt(localStorage.getItem("israr_pwd_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_pwd_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_pwd_theme_idx", String(idx)); localStorage.setItem("israr_pwd_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_pwd_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_pwd_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. STRONG PASSWORD GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initStrongPasswordGeneratorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStrongPasswordGeneratorTool);
    return;
  }

  var lengthSlider = document.getElementById("lengthSlider");
  var lengthValue = document.getElementById("lengthValue");
  var passwordResult = document.getElementById("passwordResult");
  var generateBtn = document.getElementById("generateBtn");
  var copyBtn = document.getElementById("copyBtn");
  var saveBtn = document.getElementById("saveBtn");
  var clearBtn = document.getElementById("clearBtn");
  var includeWordInput = document.getElementById("includeWordInput");
  var strengthIndicatorBox = document.getElementById("strengthIndicatorBox");
  var strengthLabelText = document.getElementById("strengthLabelText");
  var strengthPercent = document.getElementById("strengthPercent");
  var strengthBarFill = document.getElementById("strengthBarFill");
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var options = {
    symbols: document.getElementById("allowSymbols"),
    numbers: document.getElementById("allowNumbers"),
    lowercase: document.getElementById("allowLowercase"),
    uppercase: document.getElementById("allowUppercase"),
    excludeDuplicate: document.getElementById("excludeDuplicate"),
    excludeSimilar: document.getElementById("excludeSimilar"),
    otherSymbols: document.getElementById("allowOtherSymbols")
  };

  var charSets = {
    symbols: "!@#$%^&*()_+-=",
    numbers: "0123456789",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    otherSymbols: "~`[]{}|;:,.<>/?",
    similar: "iI1loO0"
  };

  var HISTORY_LIMIT = 200;
  var currentGenMode = "password";
  var passwordHistory = [];
  var recoveryTrash = [];

  try { passwordHistory = JSON.parse(localStorage.getItem("passwordHistoryV4") || "[]") || []; } catch (e) { passwordHistory = []; }
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_pwd_recovery_v3") || "[]") || []; } catch (e) { recoveryTrash = []; }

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

  function updateLengthValue() {
    if (lengthValue && lengthSlider) lengthValue.textContent = String(lengthSlider.value);
  }

  function secureRandom() {
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint32Array(1);
      window.crypto.getRandomValues(arr);
      return arr[0] / (0xffffffff + 1);
    }
    return Math.random();
  }

  function shuffleString(str) {
    var arr = str.split("");
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(secureRandom() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr.join("");
  }

  function pickChar(charset) {
    return charset.charAt(Math.floor(secureRandom() * charset.length));
  }

  var usernamePrefixes = ["cool", "pro", "tech", "dark", "neon", "cyber", "pixel", "nova", "blaze", "swift", "silent", "rapid", "ultra", "mega", "hyper", "astro", "lunar", "solar", "frost", "storm"];
  var usernameSuffixes = ["user", "dev", "gamer", "ninja", "wolf", "fox", "hawk", "king", "star", "hero", "coder", "wiz", "byte", "flux", "wave", "core", "lab", "hub", "zone", "max"];

  function generateUsername(len) {
    len = Math.max(4, Math.min(len || 12, 30));
    var base = usernamePrefixes[Math.floor(secureRandom() * usernamePrefixes.length)] +
      usernameSuffixes[Math.floor(secureRandom() * usernameSuffixes.length)];
    if (secureRandom() > 0.4) base += String(Math.floor(secureRandom() * 900) + 100);
    if (base.length > len) base = base.substring(0, len);
    while (base.length < len) base += pickChar("abcdefghijklmnopqrstuvwxyz0123456789");
    if (secureRandom() > 0.5) base = base.charAt(0).toUpperCase() + base.slice(1);
    return base;
  }

  function generateKey(len) {
    len = Math.max(8, Math.min(len || 32, 64));
    var hex = "abcdef0123456789";
    var full = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    var charset = (options.excludeSimilar && options.excludeSimilar.checked) ? full : (hex + "ABCDEFghkmnpqrstuvwxyz");
    if (options.numbers && options.numbers.checked === false) charset = charset.replace(/[0-9]/g, "");
    if (!charset) charset = hex;
    var key = "";
    for (var i = 0; i < len; i++) key += pickChar(charset);
    return key;
  }

  function updateStrength(password) {
    var val = String(password || "");
    var len = val.length;
    var levels = [
      { text: "Strength", cls: "", percent: 0 },
      { text: "Very Weak", cls: "very-weak", percent: 20 },
      { text: "Weak", cls: "weak", percent: 40 },
      { text: "Strong", cls: "strong", percent: 65 },
      { text: "Very Strong", cls: "very-strong", percent: 85 },
      { text: "Full Strong", cls: "full-strong", percent: 100 }
    ];
    var score = 0;
    var percent = 0;
    if (len > 0) {
      var hasLower = /[a-z]/.test(val);
      var hasUpper = /[A-Z]/.test(val);
      var hasNum = /[0-9]/.test(val);
      var hasSym = /[!@#$%^&*()_+\-=\[\]{}|;:,.<>\/?~`]/.test(val);
      var varietyCount = (hasLower ? 1 : 0) + (hasUpper ? 1 : 0) + (hasNum ? 1 : 0) + (hasSym ? 1 : 0);

      var raw = Math.min(100, len * 3.5 + varietyCount * 15);
      if (varietyCount === 1 && len < 10) raw = Math.min(raw, 35);
      else if (varietyCount === 2 && len < 10) raw = Math.min(raw, 55);

      percent = Math.max(10, Math.min(100, Math.round(raw)));
      if (percent <= 25) score = 1;
      else if (percent <= 45) score = 2;
      else if (percent <= 70) score = 3;
      else if (percent < 95) score = 4;
      else score = 5;
    }
    var cur = levels[score] || levels[0];
    if (strengthLabelText) strengthLabelText.textContent = cur.text;
    if (strengthPercent) strengthPercent.textContent = percent + "%";
    if (strengthBarFill) strengthBarFill.style.width = percent + "%";
    if (strengthIndicatorBox) {
      strengthIndicatorBox.className = "strength-nobg-row";
      if (cur.cls) strengthIndicatorBox.classList.add(cur.cls);
    }
  }

  function generatePassword() {
    var length = parseInt(lengthSlider.value, 10) || 20;
    var result = "";
    var includeWord = (includeWordInput && includeWordInput.value ? includeWordInput.value : "").trim();

    if (currentGenMode === "username") {
      result = generateUsername(length);
      if (includeWord) {
        var clean = includeWord.replace(/[^a-zA-Z0-9_]/g, "");
        if (clean) result = (clean + result).substring(0, Math.max(length, clean.length));
      }
      passwordResult.value = result;
      updateStrength(result);
      addUserActivity("Generate Username", result, "");
      return;
    }

    if (currentGenMode === "key") {
      result = generateKey(length);
      passwordResult.value = result;
      updateStrength(result);
      addUserActivity("Generate Key", "Secret Key Generated", "");
      return;
    }

    var charset = "";
    if (options.symbols && options.symbols.checked) charset += charSets.symbols;
    if (options.numbers && options.numbers.checked) charset += charSets.numbers;
    if (options.lowercase && options.lowercase.checked) charset += charSets.lowercase;
    if (options.uppercase && options.uppercase.checked) charset += charSets.uppercase;
    if (options.otherSymbols && options.otherSymbols.checked) charset += charSets.otherSymbols;
    if (options.excludeSimilar && options.excludeSimilar.checked) {
      charset = charset.split("").filter(function(ch) { return !charSets.similar.includes(ch); }).join("");
    }
    if (!charset && !includeWord) {
      passwordResult.value = "Select options!";
      updateStrength("");
      return;
    }
    var randomPartLength = length - includeWord.length;
    if (randomPartLength < 0) {
      result = includeWord.substring(0, length);
    } else {
      var randomPart = "";
      var tempCharset = charset;
      if (options.excludeDuplicate && options.excludeDuplicate.checked) {
        tempCharset = tempCharset.split("").filter(function(c) { return !includeWord.includes(c); }).join("");
        if (randomPartLength > tempCharset.length) randomPartLength = tempCharset.length;
        randomPart = shuffleString(tempCharset).substring(0, randomPartLength);
      } else {
        for (var i = 0; i < randomPartLength; i++) {
          if (tempCharset.length > 0) randomPart += pickChar(tempCharset);
        }
      }
      result = shuffleString(includeWord + randomPart);
    }
    passwordResult.value = result;
    updateStrength(result);
    addUserActivity("Generate Password", "Secure Password Generated", "");
  }

  function copyText(txt, btnEl) {
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(function() {});
    }
    showToast("Copied ✓");
    if (btnEl) {
      var old = btnEl.innerHTML;
      btnEl.innerHTML = '<i class="fas fa-check"></i> Copied';
      setTimeout(function() { btnEl.innerHTML = old; }, 1400);
    }
  }

  function saveToHistory(val, type) {
    if (!val || val === "Select options!") return;
    try { passwordHistory = JSON.parse(localStorage.getItem("passwordHistoryV4") || "[]") || []; } catch (e) {}
    type = type || currentGenMode || "password";
    if (passwordHistory.some(function(it) { return it.password === val && (it.type || "password") === type; })) return;
    if (passwordHistory.length >= HISTORY_LIMIT) passwordHistory.pop();
    passwordHistory.unshift({ id: Date.now() + Math.floor(Math.random() * 1000), password: val, type: type, timestamp: new Date().toISOString() });
    try { localStorage.setItem("passwordHistoryV4", JSON.stringify(passwordHistory)); } catch (e) {}
    renderHist();
  }

  function movePwdToRecovery(item) {
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_pwd_recovery_v3") || "[]") || []; } catch (e) {}
    recoveryTrash.unshift(Object.assign({}, item, { id: item.id || Date.now(), text: item.password || "", timestamp: new Date().toISOString() }));
    try { localStorage.setItem("israr_pwd_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHist() {
    if (!historyList) return;
    try { passwordHistory = JSON.parse(localStorage.getItem("passwordHistoryV4") || "[]") || []; } catch (e) {}
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + passwordHistory.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = passwordHistory.filter(function(it) {
      if (!q) return true;
      return String(it.password || "").toLowerCase().includes(q) || String(it.type || "").toLowerCase().includes(q);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = passwordHistory.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line" style="font-family:monospace;color:var(--accent, var(--orange-light));">' + highlightHist(item.password, q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml((item.type || "password").toUpperCase()) + " · " + escapeHtml(dt) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy</button>' +
          '<button type="button" class="h-btn" data-use>Use</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        passwordResult.value = item.password || "";
        updateStrength(item.password || "");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        copyText(item.password || "", e.currentTarget);
      });
      div.querySelector("[data-use]").addEventListener("click", function(e) {
        e.stopPropagation();
        passwordResult.value = item.password || "";
        updateStrength(item.password || "");
        showToast("Loaded into box");
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var msg = (item.type || "password").toUpperCase() + ": " + (item.password || "");
        if (navigator.share) navigator.share({ title: "Israr Tool Zone", text: msg }).catch(function() {});
        else copyText(msg, e.currentTarget);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this item? It will move to Recovery.")) return;
        movePwdToRecovery(item);
        passwordHistory = passwordHistory.filter(function(x) { return String(x.timestamp) !== String(item.timestamp); });
        try { localStorage.setItem("passwordHistoryV4", JSON.stringify(passwordHistory)); } catch (err) {}
        renderHist();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = passwordHistory.length === 0;
  }
  window.renderHistoryList = renderHist;

  document.querySelectorAll(".pwd-mode-tab").forEach(function(tab) {
    tab.addEventListener("click", function() {
      document.querySelectorAll(".pwd-mode-tab").forEach(function(t) { t.classList.remove("active"); });
      tab.classList.add("active");
      currentGenMode = tab.dataset.mode || "password";
      if (currentGenMode === "password") {
        generateBtn.innerHTML = '<i class="fas fa-bolt"></i> Generate Password';
        if (includeWordInput) { includeWordInput.style.display = ""; includeWordInput.placeholder = "Include a word (optional)"; }
        passwordResult.placeholder = "P4$5W0rD!";
      } else if (currentGenMode === "username") {
        generateBtn.innerHTML = '<i class="fas fa-user"></i> Generate Username';
        if (includeWordInput) { includeWordInput.style.display = ""; includeWordInput.placeholder = "Include name part (letters/numbers only)"; }
        passwordResult.placeholder = "CoolUser123";
      } else {
        generateBtn.innerHTML = '<i class="fas fa-key"></i> Generate Key';
        if (includeWordInput) includeWordInput.style.display = "none";
        passwordResult.placeholder = "a1b2c3d4e5f6...";
      }
      generatePassword();
    });
  });

  if (copyBtn) copyBtn.addEventListener("click", function() { copyText(passwordResult.value || "", copyBtn); });
  if (saveBtn) saveBtn.addEventListener("click", function() {
    var v = (passwordResult.value || "").trim();
    if (!v || v === "Select options!") { showToast("Pehle Generate karein"); return; }
    saveToHistory(v, currentGenMode);
    showToast("Saved to History ✓");
  });
  if (clearBtn) clearBtn.addEventListener("click", function() {
    passwordResult.value = "";
    if (includeWordInput) includeWordInput.value = "";
    updateStrength("");
    showToast("Cleared");
  });
  if (generateBtn) generateBtn.addEventListener("click", generatePassword);
  if (includeWordInput) includeWordInput.addEventListener("input", function() {
    generatePassword();
  });

  function onLengthChange() {
    updateLengthValue();
    generatePassword();
  }
  var minusBtn = document.getElementById("minusBtn");
  var plusBtn = document.getElementById("plusBtn");
  if (minusBtn) minusBtn.addEventListener("click", function() {
    if (Number(lengthSlider.value) > 1) { lengthSlider.value = Number(lengthSlider.value) - 1; onLengthChange(); }
  });
  if (plusBtn) plusBtn.addEventListener("click", function() {
    if (Number(lengthSlider.value) < 50) { lengthSlider.value = Number(lengthSlider.value) + 1; onLengthChange(); }
  });
  if (lengthSlider) lengthSlider.addEventListener("input", onLengthChange);
  Object.keys(options).forEach(function(k) {
    var cb = options[k];
    if (cb) cb.addEventListener("change", function() { generatePassword(); });
  });

  if (historySearch) historySearch.addEventListener("input", renderHist);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!passwordHistory.length) return;
    if (!confirm("Delete all password history? Items will move to Recovery.")) return;
    passwordHistory.forEach(function(it) { movePwdToRecovery(it); });
    passwordHistory = [];
    try { localStorage.removeItem("passwordHistoryV4"); } catch (e) {}
    renderHist();
    showToast("All moved to Recovery");
  });

  updateLengthValue();
  generatePassword();
  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Strong Password Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Strong Password Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Strong Password Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Strong Password Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Strong Password Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के डिजिटल ज़माने में ईमेल, बैंकिंग, सोशल मीडिया, होस्टिंग और डेवलपर अकाउंट्स को सुरक्षित रखने के लिए एक मज़बूत और अनोखा पासवर्ड बनाना सबसे ज़रूरी काम बन चुका है. अगर आप आसान नाम, फ़ोन नंबर या पुराना पासवर्ड बार-बार इस्तेमाल करते हैं, तो अकाउंट हैक होने का ख़तरा काफ़ी बढ़ जाता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Strong Password Generator PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र सिक्योरिटी टूल के रूप में तैयार किया गया है.",
    "आज के डिजिटल युग में ईमेल, बैंकिंग, सोशल मीडिया, होस्टिंग और डेवलपर खातों को सुरक्षित रखने के लिए एक सुदृढ़ और अद्वितीय पासवर्ड बनाना अत्यंत आवश्यक हो गया है। यदि आप सरल नाम, फ़ोन नंबर या पुराना पासवर्ड बार-बार उपयोग करते हैं, तो खाता हैक होने का जोखिम बढ़ जाता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Strong Password Generator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र सुरक्षा उपकरण के रूप में तैयार किया गया है।",
    "In today's digital era, generating strong, unpredictable passwords and usernames for email, banking, social accounts, hosting, and developer consoles is essential for staying safe online. Reusing simple words, birthdates, or weak passwords exposes accounts to credential stuffing and brute-force attacks. To make strong security effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Strong Password Generator PRO</strong> as a 100% free, client-side browser generator for <strong>Password</strong>, <strong>Username</strong>, and <strong>Key</strong> creation with a live strength meter.",
    "آج کے ڈیجیٹل دور میں ای میل، بینکنگ، سوشل میڈیا اور دیگر اکاؤنٹس کو محفوظ رکھنے کے لیے مضبوط اور منفرد پاس ورڈ بنانا انتہائی ضروری ہو چکا ہے۔ اگر آپ آسان نام یا پرانا پاس ورڈ استعمال کرتے ہیں تو اکاؤنٹ ہیک ہونے کا خطرہ بڑھ جاتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Strong Password Generator PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Strong Password Generator PRO क्या है और Password, Username और Key कैसे बनते हैं?",
    "1. Strong Password Generator PRO क्या है और Password, Username और Key कैसे बनते हैं?",
    "1. What Is Strong Password Generator PRO and How Are Passwords, Usernames, and Keys Created?",
    "1. Strong Password Generator PRO کیا ہے اور Password، Username اور Key کیسے بنتے ہیں؟"
  ],
  [
    "पारंपरिक पासवर्ड क्रिएटर्स अक्सर प्रिडिक्टेबल पैटर्न बनाते हैं या सर्वर पर डेटा भेजते हैं. लेकिन हमारा यह एडवांस्ड <strong>Strong Password Generator PRO</strong> ब्राउज़र के <code>crypto.getRandomValues</code> रैंडम नंबर जनरेटर और कैरेक्टर शफ़लिंग के ज़रिए तुरंत स्ट्रॉन्ग <strong>Password</strong>, क्लीन <strong>Username</strong> और हाई-एंट्रॉपी <strong>Key</strong> तैयार करता है. मेज़रमेंट कन्वर्ज़न के लिए हमारा <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक पासवर्ड जनरेटर अक्सर अनुमानित पैटर्न बनाते हैं या सर्वर पर डेटा भेजते हैं। परंतु हमारा यह उन्नत <strong>Strong Password Generator PRO</strong> ब्राउज़र के <code>crypto.getRandomValues</code> रैंडम जनरेटर और कैरेक्टर शफ़लिंग के माध्यम से तुरंत मज़बूत <strong>Password</strong>, स्वच्छ <strong>Username</strong> और उच्च-एंट्रॉपी <strong>Key</strong> बनाता है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें।",
    "Basic generators often produce predictable sequences or send values over network requests. Our client-side <strong>Strong Password Generator PRO</strong> leverages browser cryptographic randomness (<code>crypto.getRandomValues</code>) and Fisher-Yates shuffling to generate strong <strong>Password</strong> strings, clean <strong>Username</strong> handles, and long <strong>Key</strong> values locally — while unit conversions are just a click away on <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.",
    "عام ٹولز اکثر کمزور پیٹرن بناتے ہیں، جبکہ ہمارا جدید <strong>Strong Password Generator PRO</strong> براؤزر کے محفوظ رینڈم جنریٹر کے ذریعے مضبوط <strong>Password</strong>، صاف <strong>Username</strong> اور طاقتور <strong>Key</strong> تیار کرتا ہے۔ یونٹ کنورژن کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دیکھا جا سکتا ہے۔"
  ],
  [
    "स्ट्रेंथ मीटर बॉक्स में जैसे ही आप पासवर्ड या वर्ड बनाते हैं, तो लेंथ और कैरेक्टर वैरायटी के हिसाब से स्कोर 0% से 100% तक और Very Weak से Full Strong तक लाइव अपडेट होता है. इससे आपको तुरंत समझ आ जाता है कि आपका पासवर्ड कितना सुरक्षित है.",
    "स्ट्रेंथ मीटर बॉक्स में जैसे ही आप पासवर्ड या शब्द बनाते हैं, लंबाई और अक्षर विविधता के आधार पर स्कोर 0% से 100% तक और Very Weak से Full Strong तक लाइव अपडेट होता है। इससे आपको तुरंत स्पष्ट हो जाता है कि पासवर्ड कितना सुरक्षित है।",
    "Whenever a value appears in the output box, the strength meter evaluates length and character variety in real time — scaling from 0% to 100% across levels from Very Weak up to Full Strong.",
    "جیسے ہی کوئی پاس ورڈ بنتا ہے، اسٹرینتھ میٹر لمبائی اور حروف کے تنوع کے مطابق 0% سے 100% تک اور Very Weak سے Full Strong تک فوری اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप टॉप टैब्स से Password, Username या Key मोड चुन सकते हैं, लेंथ स्लाइडर (1 से 50) या <code>−</code> / <code>+</code> बटनों से लंबाई सेट कर सकते हैं, और Generate बटन दबाते ही नया कोड तुरंत बॉक्स में आ जाता है.",
    "कार्यप्रवाह 1.1 के अनुसार आप शीर्ष टैब से Password, Username या Key मोड चुन सकते हैं, लंबाई स्लाइडर (1 से 50) या <code>−</code> / <code>+</code> बटनों से लंबाई निर्धारित कर सकते हैं, और Generate बटन दबाते ही नया कोड तुरंत बॉक्स में दिखता है।",
    "Following workflow 1.1, select Password, Username, or Key from the top tabs, set your length between 1 and 50 via the slider or <code>−</code> / <code>+</code> controls, and click Generate to produce a fresh value immediately.",
    "ورک فلو 1.1 کے مطابق اوپر ٹیبز سے Password، Username یا Key منتخب کریں، لمبائی 1 سے 50 تک سیٹ کریں اور Generate بٹن دبا کر نیا کوڈ حاصل کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी जनरेशन आपके डिवाइस के ब्राउज़र में होती है, इसलिए आपके जनरेटेड पासवर्ड्स या कीज़ किसी सर्वर पर सेव नहीं होते. आप बिना किसी अकाउंट या फ़ीस के अनलिमिटेड पासवर्ड्स बना सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण निर्माण आपके डिवाइस के ब्राउज़र में होता है, इसलिए जनरेटेड पासवर्ड या कीज़ किसी सर्वर पर सहेजे नहीं जाते। आप बिना किसी खाते या शुल्क के असीमित पासवर्ड बना सकते हैं।",
    "Following workflow 1.2, because every password, username, and key is generated locally in your browser, nothing is sent to external servers — giving you free, unlimited generation with zero sign-up.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام جنریشن آپ کے براؤزر میں ہوتی ہے، اس لیے کوئی ڈیٹا سرور پر نہیں جاتا اور آپ مفت لامحدود پاس ورڈز بنا سکتے ہیں۔"
  ],
  [
    "<strong>3 जनरेटर मोड्स (Password / Username / Key):</strong> एक ही वर्कस्पेस में स्ट्रॉन्ग पासवर्ड्स, क्लीन यूज़रनेम्स और सीक्रेट कीज़ बनाएँ.",
    "<strong>3 जनरेटर मोड (Password / Username / Key):</strong> एक ही कार्यक्षेत्र में मज़बूत पासवर्ड, स्वच्छ यूज़रनेम और सीक्रेट कीज़ बनाएँ।",
    "<strong>3 Generator Modes (Password / Username / Key):</strong> Generate strong passwords, clean usernames, and keys inside one tool.",
    "<strong>3 جنریٹر موڈز (Password / Username / Key):</strong> ایک ہی جگہ مضبوط پاس ورڈز، یوزر نیمز اور کیز بنائیں۔"
  ],
  [
    "<strong>लाइव 0%–100% स्ट्रेंथ बार:</strong> लेंथ और कैरेक्टर टाइप्स के हिसाब से स्ट्रेंथ परसेंटेज और स्टेटस तुरंत बदलता है.",
    "<strong>लाइव 0%–100% स्ट्रेंथ बार:</strong> लंबाई और अक्षर प्रकारों के अनुसार स्ट्रेंथ प्रतिशत और स्थिति तुरंत बदलती है।",
    "<strong>Live 0%–100% Strength Bar:</strong> Strength percentage and rating update live as you adjust length and character sets.",
    "<strong>لائیو 0%–100% اسٹرینتھ بار:</strong> لمبائی اور حروف کے مطابق اسٹرینتھ فیصد اور اسٹیٹس فوری بدلتا ہے۔"
  ],
  [
    "<strong>कस्टम वर्ड इन्क्लूज़न:</strong> अपना कोई वर्ड या नाम डाल कर उसके साथ रैंडम कैरेक्टर्स जोड़ें.",
    "<strong>कस्टम शब्द समावेश:</strong> अपना कोई शब्द या नाम दर्ज करके उसके साथ रैंडम अक्षर जोड़ें।",
    "<strong>Custom Word Inclusion:</strong> Include an optional word or name blended with randomized characters.",
    "<strong>کسٹم لفظ شامل کریں:</strong> اپنا کوئی لفظ لکھ کر اس کے ساتھ رینڈم حروف شامل کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> Password मोड में 16 या उससे ज़्यादा लेंथ रखें और symbols, numbers, lowercase और uppercase ऑन रखें.",
    "<strong>जाँच सूची 1.1:</strong> Password मोड में 16 या उससे अधिक लंबाई रखें और symbols, numbers, lowercase और uppercase सक्रिय रखें।",
    "<strong>Checklist 1.1:</strong> Aim for 16+ characters with symbols, numbers, lowercase, and uppercase enabled for high-security accounts.",
    "<strong>چیک لسٹ 1.1:</strong> محفوظ اکاؤنٹس کے لیے کم از کم 16 حروف اور تمام آپشنز فعال رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> कन्फ़्यूज़िंग कैरेक्टर्स से बचने के लिए ज़रूरत पड़ने पर Exclude Similar ऑप्शन ऑन करें.",
    "<strong>जाँच सूची 1.2:</strong> भ्रमित करने वाले अक्षरों से बचने के लिए आवश्यकतानुसार Exclude Similar विकल्प सक्रिय करें।",
    "<strong>Checklist 1.2:</strong> Toggle Exclude Similar whenever you want to avoid look-alike characters like <code>i</code>, <code>l</code>, <code>1</code>, <code>o</code>, and <code>0</code>.",
    "<strong>چیک لسٹ 1.2:</strong> ملتے جلتے حروف سے بچنے کے لیے Exclude Similar آپشن آن کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> हर इम्पोर्टेन्ट अकाउंट के लिए अलग और 16+ कैरेक्टर स्ट्रॉन्ग पासवर्ड रखने से अकाउंट हैक होने का ख़तरा काफ़ी कम हो जाता है.",
    "<strong>मुख्य लाभ:</strong> प्रत्येक महत्वपूर्ण खाते के लिए अलग और 16+ अक्षरों का मज़बूत पासवर्ड रखने से खाता हैक होने का जोखिम काफ़ी कम हो जाता है।",
    "<strong>Core Advantage:</strong> Using a unique 16+ character password per account greatly reduces the risk of compromise from credential leaks.",
    "<strong>بنیادی فائدہ:</strong> ہر اہم اکاؤنٹ کے لیے الگ اور 16+ حروف کا مضبوط پاس ورڈ رکھنے سے اکاؤنٹ محفوظ رہتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Strong Password Generator PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Strong Password Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Strong Password Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Strong Password Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और आपका kaam beech mein nahi rukta.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Password History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Password History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Password History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Password History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में काम करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में कार्य करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On during late-night sessions and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. कैरेक्टर सेट्स, Exclude Duplicates, Exclude Similar और Clear / Copy / Save कंट्रोल्स",
    "3. कैरेक्टर सेट, Exclude Duplicates, Exclude Similar और Clear / Copy / Save नियंत्रण",
    "3. Character Sets, Exclude Duplicates, Exclude Similar, and Clear / Copy / Save Controls",
    "3. کیریکٹر سیٹس، Exclude Duplicates، Exclude Similar اور Clear / Copy / Save کنٹرولز"
  ],
  [
    "सेटिंग्स कार्ड में आपको <strong>Symbols</strong>, <strong>Numbers</strong>, <strong>Lowercase</strong>, <strong>Uppercase</strong>, <strong>Exclude Duplicates</strong>, <strong>Exclude Similar</strong> और <strong>Other Symbols</strong> के टॉगल स्विच मिलते हैं. टेक्स्ट वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी देख सकते हैं.",
    "सेटिंग्स कार्ड में आपको <strong>Symbols</strong>, <strong>Numbers</strong>, <strong>Lowercase</strong>, <strong>Uppercase</strong>, <strong>Exclude Duplicates</strong>, <strong>Exclude Similar</strong> और <strong>Other Symbols</strong> के टॉगल स्विच मिलते हैं। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी देखें।",
    "The options grid provides switches for <strong>Symbols</strong>, <strong>Numbers</strong>, <strong>Lowercase</strong>, <strong>Uppercase</strong>, <strong>Exclude Duplicates</strong>, <strong>Exclude Similar</strong>, and <strong>Other Symbols</strong> — while companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> are ready whenever you need them.",
    "سیٹنگز کارڈ میں <strong>Symbols</strong>، <strong>Numbers</strong>، <strong>Lowercase</strong>، <strong>Uppercase</strong>، <strong>Exclude Duplicates</strong>، <strong>Exclude Similar</strong> اور <strong>Other Symbols</strong> کے آپشنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "रिज़ल्ट बॉक्स के नीचे तीन क्लियर बटन — <strong>Clear</strong>, <strong>Copy</strong> और <strong>Save</strong> — दिए गए हैं. Copy से आप पासवर्ड एक क्लिक में क्लिपबोर्ड पर ले सकते हैं, Save से हिस्ट्री में स्टोर कर सकते हैं, और Clear से बॉक्स साफ़ कर सकते हैं.",
    "परिणाम बॉक्स के नीचे तीन स्पष्ट बटन — <strong>Clear</strong>, <strong>Copy</strong> और <strong>Save</strong> — दिए गए हैं। Copy से आप पासवर्ड एक क्लिक में क्लिपबोर्ड पर ले सकते हैं, Save से इतिहास में सहेज सकते हैं, और Clear से बॉक्स साफ़ कर सकते हैं।",
    "Directly beneath the output field sit three action buttons — <strong>Clear</strong>, <strong>Copy</strong>, and <strong>Save</strong> — letting you wipe the box, copy to clipboard, or save an entry into history in one tap.",
    "رزلٹ باکس کے نیچے تین بٹنز — <strong>Clear</strong>، <strong>Copy</strong> اور <strong>Save</strong> — دیے گئے ہیں جن سے آپ کاپی، محفوظ یا صاف کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप Exclude Duplicates ऑन करते हैं तो पासवर्ड में एक ही कैरेक्टर बार-बार रिपीट होने से बचता है, जबकि Exclude Similar से मिलते-जुलते कैरेक्टर्स हट जाते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Exclude Duplicates सक्रिय करते हैं तो पासवर्ड में एक ही अक्षर बार-बार दोहराए जाने से बचता है, जबकि Exclude Similar से मिलते-जुलते अक्षर हट जाते हैं।",
    "Following workflow 3.1, enabling Exclude Duplicates prevents repeating characters within a generated value, while Exclude Similar filters out visually ambiguous characters.",
    "ورک فلو 3.1 کے مطابق Exclude Duplicates آن کرنے سے حروف بار بار نہیں دہرائے جاتے اور Exclude Similar سے ملتے جلتے حروف ہٹ جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ जब आप किसी अकाउंट के लिए नया पासवर्ड बनाएँ तो Save दबाकर हिस्ट्री में रखें ताकि भूलने की सूरत में आप उसे आसानी से देख सकें.",
    "कार्यप्रवाह 3.2 के अनुसार जब आप किसी खाते के लिए नया पासवर्ड बनाएँ तो Save दबाकर इतिहास में रखें ताकि भूलने की स्थिति में आप उसे सरलता से देख सकें।",
    "Following workflow 3.2, tap Save after creating a password so you can review or copy it again from history while setting up your account.",
    "ورک فلو 3.2 کے مطابق پاس ورڈ بنانے کے بعد Save دبا کر ہسٹری میں محفوظ رکھیں تاکہ ضرورت پڑنے پر فوراً مل سکے۔"
  ],
  [
    "<strong>7 ग्रैनुलर कैरेक्टर स्विच:</strong> Symbols, Numbers, Lowercase, Uppercase, Other Symbols, Exclude Duplicates और Exclude Similar.",
    "<strong>7 विस्तृत अक्षर विकल्प:</strong> Symbols, Numbers, Lowercase, Uppercase, Other Symbols, Exclude Duplicates और Exclude Similar।",
    "<strong>7 Granular Character Switches:</strong> Combine Symbols, Numbers, Lowercase, Uppercase, Other Symbols, Exclude Duplicates, and Exclude Similar.",
    "<strong>7 تفصیلی آپشنز:</strong> Symbols، Numbers، Lowercase، Uppercase، Other Symbols، Exclude Duplicates اور Exclude Similar شامل ہیں۔"
  ],
  [
    "<strong>Clear, Copy और Save टूलबार:</strong> एक ही लाइन में Clear, Copy और Save बटन फ़ास्ट वर्कफ़्लो देते हैं.",
    "<strong>Clear, Copy और Save टूलबार:</strong> एक ही पंक्ति में Clear, Copy और Save बटन त्वरित कार्यप्रवाह देते हैं।",
    "<strong>Clear, Copy &amp; Save Toolbar:</strong> Clear, Copy, and Save buttons sit in one row for quick actions.",
    "<strong>Clear، Copy اور Save ٹول بار:</strong> ایک ہی لائن میں Clear، Copy اور Save بٹنز تیز کام دیتے ہیں۔"
  ],
  [
    "<strong>लेंथ स्लाइडर + स्टेप बटन:</strong> 1 से 50 तक स्लाइडर और <code>−</code> / <code>+</code> बटनों से एग्ज़ैक्ट लेंथ चुनें.",
    "<strong>लंबाई स्लाइडर और चरण बटन:</strong> 1 से 50 तक स्लाइडर और <code>−</code> / <code>+</code> बटनों से सटीक लंबाई चुनें।",
    "<strong>Length Slider + Step Buttons:</strong> Fine-tune length from 1 to 50 with the range slider or <code>−</code> / <code>+</code> buttons.",
    "<strong>لمبائی سلائیڈر اور بٹنز:</strong> 1 سے 50 تک سلائیڈر اور <code>−</code> / <code>+</code> بٹنز سے درست لمبائی منتخب کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Generate दबाने के बाद स्ट्रेंथ मीटर चेक करें और Copy बटन से पेस्ट करें.",
    "<strong>जाँच सूची 3.1:</strong> Generate दबाने के बाद स्ट्रेंथ मीटर जाँचें और Copy बटन से पेस्ट करें।",
    "<strong>Checklist 3.1:</strong> Check the strength bar after generating and copy directly with the Copy button.",
    "<strong>چیک لسٹ 3.1:</strong> Generate دبانے کے بعد اسٹرینتھ میٹر چیک کریں اور Copy بٹن سے کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी पासवर्ड्स को Save बटन से हिस्ट्री में स्टोर करें और काम के बाद क्लिपबोर्ड क्लियर रखें.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण पासवर्ड Save बटन से इतिहास में सहेजें और कार्य के बाद क्लिपबोर्ड साफ़ रखें।",
    "<strong>Checklist 3.2:</strong> Save important items to history and clear your clipboard after pasting into sensitive portals.",
    "<strong>چیک لسٹ 3.2:</strong> اہم پاس ورڈز ہسٹری میں محفوظ کریں اور کام کے بعد کلپ بورڈ صاف رکھیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> बैंकिंग या ईमेल जैसे मेन अकाउंट्स में कम से कम 16–20 कैरेक्टर्स और symbols + numbers का इस्तेमाल करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> बैंकिंग या ईमेल जैसे मुख्य खातों में कम से कम 16–20 अक्षर और symbols + numbers का उपयोग करें।",
    "<strong>Best Practice:</strong> Use at least 16–20 characters combining uppercase, lowercase, numbers, and symbols for critical accounts.",
    "<strong>بہترین طریقہ:</strong> اہم اکاؤنٹس کے لیے کم از کم 16–20 حروف اور symbols + numbers ضرور استعمال کریں۔"
  ],
  [
    "4. Password History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Password History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Password History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Password History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Password History</strong> बॉक्स में आपके सेव्ड पासवर्ड्स, यूज़रनेम्स और कीज़ (200 लेटेस्ट रिकॉर्ड्स तक) दिखते हैं. हर कार्ड पर <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. HTML कोड प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "नीचे <strong>Password History</strong> बॉक्स में आपके सहेजे गए पासवर्ड, यूज़रनेम और कीज़ (200 नवीनतम रिकॉर्ड्स तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। HTML कोड प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Password History</strong> storing up to 200 records with <strong>Copy</strong>, <strong>Use</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Password History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>Copy</strong>، <strong>Use</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Password History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Password History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Password History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Password History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Password History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Password History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Password History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Password History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी पासवर्ड हिस्ट्री का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण पासवर्ड इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important password history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم پاس ورڈ ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए रिकॉर्ड्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए रिकॉर्ड्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted records individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے ریکارڈز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, ऑप्शन्स कार्ड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, विकल्प कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, option card, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، آپشنز کارڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Strong Password Generator PRO</strong> हर यूज़र, ब्लॉगर, डेवलपर और स्टूडेंट के लिए एक भरोसेमंद डेली सिक्योरिटी टूल है. अपने पासवर्ड्स जनरेट करें, स्ट्रेंथ चेक करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Strong Password Generator PRO</strong> प्रत्येक उपयोगकर्ता, ब्लॉगर, डेवलपर और छात्र के लिए एक विश्वसनीय दैनिक सुरक्षा उपकरण है। पासवर्ड बनाएँ, शक्ति जाँचें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Strong Password Generator PRO</strong> is a dependable daily security utility for users, bloggers, developers, and students — and you can explore more free utilities at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Strong Password Generator PRO</strong> ہر صارف، بلاگر اور ڈویلپر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन सिक्योरिटी सूट:</strong> Password, Username और Key मोड्स, लाइव स्ट्रेंथ मीटर, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन सुरक्षा सूट:</strong> Password, Username और Key मोड, लाइव स्ट्रेंथ मीटर, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Security Suite:</strong> Password, Username, and Key generators, live strength meter, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون سیکیورٹی سوٹ:</strong> Password، Username اور Key موڈز، اسٹرینتھ میٹر، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हर नए अकाउंट के लिए अलग और मज़बूत पासवर्ड जनरेट करके सेव करें.",
    "<strong>जाँच सूची 6.1:</strong> प्रत्येक नए खाते के लिए अलग और मज़बूत पासवर्ड बनाकर सहेजें।",
    "<strong>Checklist 6.1:</strong> Generate and save a unique strong password for every account you create.",
    "<strong>چیک لسٹ 6.1:</strong> ہر نئے اکاؤنٹ کے لیے الگ اور مضبوط پاس ورڈ بنا کر محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी पासवर्ड हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण पासवर्ड इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important password history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم پاس ورڈ ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा स्ट्रॉन्ग लेंथ और कैरेक्टर वैरायटी के साथ पासवर्ड बनाएँ और अपनी पासवर्ड हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव मज़बूत लंबाई और अक्षर विविधता के साथ पासवर्ड बनाएँ और अपने पासवर्ड इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always generate passwords with strong length and character variety, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ مضبوط لمبائی اور مختلف حروف کے ساتھ پاس ورڈ بنائیں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("passwordHistoryV4") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("passwordHistoryV4", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_pwd_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_pwd_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Password History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Password History!");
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
          a.download = "password_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_PasswordGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Password History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_PasswordGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Strong Password Generator PRO",
          backupType: "Password History",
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
            alert("Password History backup successfully imported and restored!");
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



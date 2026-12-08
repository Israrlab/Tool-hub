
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
  try { idx = parseInt(localStorage.getItem("israr_grad_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_grad_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_grad_theme_idx", String(idx)); localStorage.setItem("israr_grad_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_grad_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_grad_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. PRO GRADIENT GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
var recoveryTrash = [];
try { recoveryTrash = JSON.parse(localStorage.getItem('israr_grad_recovery_v3') || '[]') || []; } catch (e) { recoveryTrash = []; }
function getRelatedActivity() { try { return JSON.parse(localStorage.getItem('israr_lab_related_activity') || '[]') || []; } catch (e) { return []; } }
function addUserActivity(action, title, url) {
  try {
    var list = getRelatedActivity();
    var cleanTitle = String(title || '').trim();
    if (!cleanTitle) return;
    list.unshift({ action: String(action || 'Activity'), title: cleanTitle, url: String(url || ''), time: Date.now() });
    if (list.length > 200) list = list.slice(0, 200);
    localStorage.setItem('israr_lab_related_activity', JSON.stringify(list));
  } catch (e) {}
}

// PRO GRADIENT GENERATOR LOGIC - RUNS IMMEDIATELY (no DOMContentLoaded dependency)
(function() {
  function initGradientTool() {
    const color1Input = document.querySelector(".color-input[name='color1']");
    const color2Input = document.querySelector(".color-input[name='color2']");
    const color3Input = document.querySelector(".color-input[name='color3']");
    const codeOutput = document.getElementById("cssCodeOutput");
    const copyButton = document.getElementById("copyButton");
    const shareButton = document.getElementById("shareButton");
    const generateButton = document.getElementById("generateButton");
    const gradientTypeSelect = document.getElementById('gradient-type');
    const effectSelect = document.getElementById('effect-select');
    const directionSelect = document.getElementById('direction-select');
    const sliderContainer = document.getElementById('slider-container');
    const stopSlider = document.getElementById('stop-slider');
    const sliderValueSpan = document.getElementById('slider-value');
    const liveDisplayBox = document.getElementById('liveDisplayBox');

    if (!color1Input || !generateButton || !liveDisplayBox) {
      // Elements not ready yet, try again shortly
      setTimeout(initGradientTool, 50);
      return;
    }

    const directions = {
      'linear-gradient': {
        'to right': 'to right',
        'to left': 'to left',
        'to top': 'to top',
        'to bottom': 'to bottom',
        'to top right': 'to top right',
        '45deg': '45deg'
      },
      'radial-gradient': {
        'circle': 'Circle',
        'ellipse': 'Ellipse'
      },
      'repeating-linear-gradient': {
        'to right': 'to right',
        '45deg': '45deg',
        '135deg': '135deg'
      }
    };

    function updateDirectionOptions() {
      if (!directionSelect || !gradientTypeSelect) return;
      const type = gradientTypeSelect.value || 'linear-gradient';
      const current = directions[type] || directions['linear-gradient'];
      const prev = directionSelect.value;
      directionSelect.innerHTML = '';
      Object.keys(current).forEach(function(key) {
        const opt = document.createElement('option');
        opt.value = key;
        opt.textContent = current[key];
        directionSelect.appendChild(opt);
      });
      if (prev && current[prev]) {
        directionSelect.value = prev;
      }
    }

    function manageUIAndSetGradient() {
      const type = gradientTypeSelect ? gradientTypeSelect.value : 'linear-gradient';
      const effect = effectSelect ? effectSelect.value : 'normal';

      if (color3Input) {
        color3Input.style.display = (effect === 'multi-color') ? 'inline-block' : 'none';
      }
      if (color2Input) {
        color2Input.style.display = (effect === 'transparent') ? 'none' : 'inline-block';
      }

      const showSlider = (type === 'repeating-linear-gradient' || effect === 'hard-stops');
      if (sliderContainer) {
        sliderContainer.style.display = showSlider ? 'block' : 'none';
      }
      if (showSlider && sliderValueSpan && stopSlider) {
        const labelEl = document.getElementById('slider-label');
        if (labelEl && labelEl.childNodes[0]) {
          if (type === 'repeating-linear-gradient') {
            labelEl.childNodes[0].nodeValue = 'Repeat Size: ';
            sliderValueSpan.textContent = stopSlider.value + 'px';
          } else {
            labelEl.childNodes[0].nodeValue = 'Stop Position: ';
            sliderValueSpan.textContent = stopSlider.value + '%';
          }
        }
      }
      setGradient();
    }

    function buildBaseGradientString() {
      const type = (gradientTypeSelect && gradientTypeSelect.value) || 'linear-gradient';
      const effect = (effectSelect && effectSelect.value) || 'normal';
      // If VIP color anim on, prefer color angle for linear
      var direction = (directionSelect && directionSelect.value) || 'to right';
      if (typeof colorEnabled !== 'undefined' && colorEnabled && typeof colorAngleDeg !== 'undefined') {
        if (type === 'linear-gradient' || type === 'repeating-linear-gradient') {
          direction = colorAngleDeg + 'deg';
        }
      }
      const sliderValue = (stopSlider && stopSlider.value) || '50';
      const c1 = (color1Input && color1Input.value) || '#FF7D00';
      const c2 = (color2Input && color2Input.value) || '#FFEA00';
      const c3 = (color3Input && color3Input.value) || '#00BFFF';

      let directionPart = '';
      if (type === 'linear-gradient' || type === 'repeating-linear-gradient') {
        directionPart = direction + ', ';
      } else if (type === 'radial-gradient') {
        directionPart = direction + ' at center, ';
      }

      let colorPart = '';
      if (type === 'repeating-linear-gradient') {
        colorPart = c1 + ', ' + c2 + ' ' + sliderValue + 'px';
      } else {
        switch (effect) {
          case 'multi-color':
            colorPart = c1 + ', ' + c2 + ', ' + c3;
            break;
          case 'hard-stops':
            colorPart = c1 + ' ' + sliderValue + '%, ' + c2 + ' ' + sliderValue + '%';
            break;
          case 'transparent':
            colorPart = c1 + ', transparent';
            break;
          default:
            colorPart = c1 + ', ' + c2;
            break;
        }
      }
      return type + '(' + directionPart + colorPart + ')';
    }

    function getAnimPreset(index) {
      if (typeof vipGradients === 'undefined' || index < 0 || index >= vipGradients.length) return null;
      return vipGradients[index];
    }

    function applyColorAnimToBox(gradient) {
      if (!liveDisplayBox) return;
      liveDisplayBox.style.background = gradient;
      liveDisplayBox.style.backgroundImage = gradient;
      liveDisplayBox.style.filter = '';
      liveDisplayBox.style.opacity = '';
      liveDisplayBox.style.transform = '';
      liveDisplayBox.style.boxShadow = '';

      if (!(typeof colorEnabled !== 'undefined' && colorEnabled && currentVipIndex >= 0)) {
        liveDisplayBox.classList.remove('animated-gradient');
        liveDisplayBox.style.animation = '';
        liveDisplayBox.style.animationName = '';
        liveDisplayBox.style.backgroundSize = '';
        applyIntensityToBox();
        return;
      }
      var preset = getAnimPreset(currentVipIndex);
      if (!preset) return;
      var dur = (typeof colorAnimDuration !== 'undefined' ? colorAnimDuration : 7) + 's';
      liveDisplayBox.classList.add('animated-gradient');
      if (preset.bgSize) liveDisplayBox.style.backgroundSize = preset.bgSize;
      else liveDisplayBox.style.backgroundSize = '300% 300%';
      liveDisplayBox.style.animation = preset.anim + ' ' + dur + ' ' + (preset.timing || 'ease') + ' infinite';
      // intensity: 0=transparent, 1=normal, 2=dark
      applyIntensityToBox();
    }

    function applyIntensityToBox() {
      if (!liveDisplayBox) return;
      var v = (typeof colorIntensity !== 'undefined') ? colorIntensity : 1;
      if (v <= 1) {
        liveDisplayBox.style.opacity = String(Math.max(0, Math.min(1, v)));
        // keep existing animation filters; only strip our brightness if any
        var f = liveDisplayBox.style.filter || '';
        f = f.replace(/brightness\([^)]*\)/g, '').trim();
        liveDisplayBox.style.filter = f;
      } else {
        liveDisplayBox.style.opacity = '1';
        // 1..2 maps brightness 1 → ~0.35 (darker)
        var bright = Math.max(0.3, 1 - (v - 1) * 0.65);
        var f2 = liveDisplayBox.style.filter || '';
        f2 = f2.replace(/brightness\([^)]*\)/g, '').trim();
        liveDisplayBox.style.filter = (f2 ? f2 + ' ' : '') + 'brightness(' + bright.toFixed(2) + ')';
      }
    }

    function writeUnifiedCode(gradient) {
      if (!codeOutput) return;
      var cssRules = [];
      cssRules.push('  margin: 0;');
      cssRules.push('  min-height: 100vh;');
      cssRules.push('  background: ' + gradient + ';');
      if (typeof colorIntensity !== 'undefined') {
        if (colorIntensity < 1) {
          cssRules.push('  opacity: ' + Math.max(0, colorIntensity).toFixed(2) + ';');
        } else if (colorIntensity > 1) {
          var bright0 = Math.max(0.3, 1 - (colorIntensity - 1) * 0.65);
          cssRules.push('  filter: brightness(' + bright0.toFixed(2) + ');');
        }
      }
      var extraCss = [];
      if (typeof colorEnabled !== 'undefined' && colorEnabled && currentVipIndex >= 0) {
        var preset = getAnimPreset(currentVipIndex);
        if (preset) {
          var dur = (typeof colorAnimDuration !== 'undefined' ? colorAnimDuration : 7) + 's';
          cssRules.push('  background-size: ' + (preset.bgSize || '300% 300%') + ';');
          cssRules.push('  animation: ' + preset.anim + ' ' + dur + ' ' + (preset.timing || 'ease') + ' infinite;');
          if (preset.keyframes) extraCss.push(preset.keyframes);
        }
      }
      var fxJs = '';
      if (typeof effectEnabled !== 'undefined' && effectEnabled && currentEffectIndex >= 0 && typeof vipEffects !== 'undefined') {
        var fx = vipEffects[currentEffectIndex];
        if (fx) {
          extraCss.push('.fx-p{position:fixed;pointer-events:none;border-radius:50%;background:rgba(255,255,255,0.75);}');
          fxJs = '\n<script>\n(function(){for(var i=0;i<' + Math.min(60, fx.count || 30) + ';i++){var d=document.createElement("div");d.className="fx-p";var s=' + ((fx.size || 3) * (typeof effectSizeMul !== 'undefined' ? effectSizeMul : 1)).toFixed(1) + ';d.style.width=s+"px";d.style.height=s+"px";d.style.left=(Math.random()*100)+"%";d.style.top=(Math.random()*100)+"%";document.body.appendChild(d);}})();\n<\/script>';
        }
      }
      var fullDoc = [
        '<!DOCTYPE html>',
        '<html lang="en">',
        '<head>',
        '<meta charset="UTF-8">',
        '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
        '<title>Gradient Preview - Israr Tool Zone</title>',
        '<style>',
        'body {',
        cssRules.join('\n'),
        '}',
        extraCss.join('\n'),
        '</style>',
        '</head>',
        '<body>' + fxJs,
        '</body>',
        '</html>'
      ].join('\n');
      codeOutput.textContent = fullDoc;
    }

    function setGradient() {
      const gradient = buildBaseGradientString();
      applyColorAnimToBox(gradient);
      writeUnifiedCode(gradient);
    }

    function generateRandomColor() {
      return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    }

    function generateRandomGradient() {
      if (color1Input) color1Input.value = generateRandomColor();
      if (color2Input) color2Input.value = generateRandomColor();
      if (color3Input) color3Input.value = generateRandomColor();
      setGradient();
      if (typeof addUserActivity === 'function') {
        try { addUserActivity('Generate Random Gradient', 'Random CSS Gradient Created', ''); } catch(e){}
      }
    }

    function fallbackCopy(str, btn, okHtml, resetHtml) {
      var ta = document.createElement('textarea');
      ta.value = str;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch(e){}
      document.body.removeChild(ta);
      if (btn) {
        btn.innerHTML = okHtml || '<i class="fas fa-check"></i> Copied!';
        setTimeout(function() {
          btn.innerHTML = resetHtml || btn.getAttribute('data-reset') || 'Copy';
        }, 1600);
      }
    }

    function flashBtn(btn, okHtml, resetHtml) {
      if (!btn) return;
      btn.innerHTML = okHtml;
      setTimeout(function() { btn.innerHTML = resetHtml; }, 1600);
    }

    function copyText(str, btn, okHtml, resetHtml) {
      if (!str) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(str).then(function() {
          flashBtn(btn, okHtml, resetHtml);
        }).catch(function() { fallbackCopy(str, btn, okHtml, resetHtml); });
      } else {
        fallbackCopy(str, btn, okHtml, resetHtml);
      }
    }

    function buildFullHtmlSnippet(cssCode) {
      return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Gradient Preview - Israr Tool Zone</title>\n<style>\nhtml,body{margin:0;height:100%;}\nbody{\n' + cssCode + '\n}\n</style>\n</head>\n<body></body>\n</html>';
    }

    // COPY only
    if (copyButton) {
      copyButton.setAttribute('data-reset', '<i class="fas fa-copy"></i> Copy');
      copyButton.onclick = function() {
        if (!codeOutput) return;
        copyText(codeOutput.textContent.trim(), copyButton, '<i class="fas fa-check"></i> Copied!', '<i class="fas fa-copy"></i> Copy');
      };
    }

    // PREVIEW full page with top Close button
    const fullCopyButton = document.getElementById('fullCopyButton');
    if (fullCopyButton) {
      fullCopyButton.onclick = function() {
        var previewOverlay = document.getElementById('histPreviewOverlay');
        var previewStage = document.getElementById('histPreviewStage');
        if (!previewOverlay || !previewStage) return;
        var old = document.getElementById('histPreviewStyle');
        if (old) old.remove();
        if (typeof previewOverlay._stopPv === 'function') previewOverlay._stopPv();
        previewStage.innerHTML = '';
        previewStage.style.cssText = 'width:100%;height:100%;min-height:100%;position:relative;overflow:hidden;';

        var g = buildBaseGradientString();
        var style = document.createElement('style');
        style.id = 'histPreviewStyle';
        var stageCss = 'background:' + g + ';';
        if (typeof colorIntensity !== 'undefined') {
          if (colorIntensity < 1) stageCss += 'opacity:' + Math.max(0, colorIntensity).toFixed(2) + ';';
          else if (colorIntensity > 1) stageCss += 'filter:brightness(' + Math.max(0.3, 1 - (colorIntensity - 1) * 0.65).toFixed(2) + ');';
        }
        var kfBlocks = [];
        if (typeof colorEnabled !== 'undefined' && colorEnabled && currentVipIndex >= 0) {
          var preset = getAnimPreset(currentVipIndex);
          if (preset) {
            var dur = (typeof colorAnimDuration !== 'undefined' ? colorAnimDuration : 7) + 's';
            stageCss += 'background-size:' + (preset.bgSize || '300% 300%') + ';animation:' + preset.anim + ' ' + dur + ' ' + (preset.timing || 'ease') + ' infinite;';
            if (preset.keyframes) kfBlocks.push(preset.keyframes);
          }
        }
        stageCss += 'width:100%;height:100%;position:relative;overflow:hidden;';
        style.textContent = '#histPreviewStage{' + stageCss + '}' + kfBlocks.join('\n') +
          '#histPreviewStage .pv-particle{position:absolute;pointer-events:none;will-change:transform,opacity;}';
        document.head.appendChild(style);

        if (typeof effectEnabled !== 'undefined' && effectEnabled && currentEffectIndex >= 0 && typeof vipEffects !== 'undefined') {
          var fx = vipEffects[currentEffectIndex];
          if (fx) {
            var layer = document.createElement('div');
            layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
            previewStage.appendChild(layer);
            var colors = ['#ffffff','#a5f3fc','#fce7f3','#fef08a','#bbf7d0','#c4b5fd','#fda4af'];
            var parts = [];
            var w = window.innerWidth, h = window.innerHeight;
            for (var i = 0; i < Math.min(80, fx.count || 40); i++) {
              var p = document.createElement('div');
              p.className = 'pv-particle';
              var sz = (fx.size || 3) * (typeof effectSizeMul !== 'undefined' ? effectSizeMul : 1) * (0.6 + Math.random() * 0.7);
              p.style.width = sz + 'px';
              p.style.height = sz + 'px';
              p.style.borderRadius = (fx.type === 'petals' || fx.type === 'leaves') ? '30% 70% 70% 30%' : '50%';
              p.style.background = colors[Math.floor(Math.random() * colors.length)];
              p.style.opacity = 0.45 + Math.random() * 0.45;
              p.style.boxShadow = '0 0 ' + (sz * 2) + 'px ' + p.style.background;
              layer.appendChild(p);
              parts.push({
                el: p,
                x: Math.random() * w,
                y: Math.random() * h,
                vy: (0.5 + Math.random() * 1.4) * (typeof effectSpeedMul !== 'undefined' ? effectSpeedMul : 1),
                vx: (Math.random() - 0.5) * 1.2 * (typeof effectSpeedMul !== 'undefined' ? effectSpeedMul : 1),
                rot: Math.random() * 360
              });
            }
            var raf = null;
            function tickPv() {
              parts.forEach(function(pt) {
                pt.y += pt.vy;
                pt.x += pt.vx * 0.5;
                if (pt.y > h + 20) { pt.y = -10; pt.x = Math.random() * w; }
                pt.el.style.transform = 'translate(' + pt.x + 'px,' + pt.y + 'px)';
              });
              raf = requestAnimationFrame(tickPv);
            }
            tickPv();
            previewOverlay._pvRaf = raf;
            previewOverlay._stopPv = function() {
              if (previewOverlay._pvRaf) cancelAnimationFrame(previewOverlay._pvRaf);
              previewOverlay._pvRaf = null;
            };
          }
        }
        previewOverlay.classList.add('open');
      };
    }

    // SAVE to history
    const saveHistoryBtn = document.getElementById('saveHistoryBtn');
    if (saveHistoryBtn) {
      saveHistoryBtn.onclick = function() {
        if (!codeOutput) return;
        var code = codeOutput.textContent.trim();
        if (!code) return;
        if (typeof window.saveGradHistoryItem === 'function') {
          window.saveGradHistoryItem(code);
        }
        flashBtn(saveHistoryBtn, '<i class="fas fa-check"></i> Saved!', '<i class="fas fa-save"></i> Save');
      };
    }

    // RANDOM - use both onclick and addEventListener for maximum reliability
    if (generateButton) {
      generateButton.onclick = generateRandomGradient;
      generateButton.addEventListener('click', generateRandomGradient);
    }

    // Color / control listeners
    [color1Input, color2Input, color3Input, effectSelect, directionSelect, stopSlider].forEach(function(el) {
      if (el) {
        el.addEventListener('input', manageUIAndSetGradient);
        el.addEventListener('change', manageUIAndSetGradient);
      }
    });

    if (gradientTypeSelect) {
      gradientTypeSelect.addEventListener('change', function() {
        updateDirectionOptions();
        manageUIAndSetGradient();
      });
      gradientTypeSelect.addEventListener('input', function() {
        updateDirectionOptions();
        manageUIAndSetGradient();
      });
    }

    // ========== VIP COLOR ANIMATIONS (100) + EFFECTS (100) ==========
    // Each item is a COLOR ANIMATION style applied on current picker colors
    const animStyleSeed = [
      { name: "Glow Pulse", anim: "vipGlowPulse", timing: "ease-in-out", bgSize: null,
        keyframes: "@keyframes vipGlowPulse {\n  0%,100% { filter: brightness(1) drop-shadow(0 0 0 transparent); }\n  50% { filter: brightness(1.25) drop-shadow(0 0 16px rgba(255,255,255,0.55)); }\n}" },
      { name: "Soft Blink", anim: "vipBlink", timing: "steps(2,end)", bgSize: null,
        keyframes: "@keyframes vipBlink {\n  0%,100% { opacity: 1; }\n  50% { opacity: 0.25; }\n}" },
      { name: "Hue Spin", anim: "vipHueSpin", timing: "linear", bgSize: null,
        keyframes: "@keyframes vipHueSpin {\n  0% { filter: hue-rotate(0deg); }\n  100% { filter: hue-rotate(360deg); }\n}" },
      { name: "Breath Glow", anim: "vipBreath", timing: "ease-in-out", bgSize: null,
        keyframes: "@keyframes vipBreath {\n  0%,100% { filter: brightness(0.9); }\n  50% { filter: brightness(1.25); }\n}" },
      { name: "Shimmer Flow", anim: "vipShimmer", timing: "linear", bgSize: "200% 200%",
        keyframes: "@keyframes vipShimmer {\n  0% { background-position: -100% 50%; }\n  100% { background-position: 200% 50%; }\n}" },
      { name: "Wave Drift", anim: "vipWave", timing: "ease-in-out", bgSize: "300% 300%",
        keyframes: "@keyframes vipWave {\n  0% { background-position: 0% 0%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 100%; }\n}" },
      { name: "Flash Burst", anim: "vipFlash", timing: "ease", bgSize: null,
        keyframes: "@keyframes vipFlash {\n  0%,100% { filter: brightness(1); }\n  10% { filter: brightness(1.8); }\n  20% { filter: brightness(1); }\n}" },
      { name: "Soft Pulse", anim: "vipSoftPulse", timing: "ease-in-out", bgSize: null,
        keyframes: "@keyframes vipSoftPulse {\n  0%,100% { filter: brightness(1); }\n  50% { filter: brightness(1.15); }\n}" },
      { name: "Saturate Pop", anim: "vipSaturate", timing: "ease-in-out", bgSize: null,
        keyframes: "@keyframes vipSaturate {\n  0%,100% { filter: saturate(0.7); }\n  50% { filter: saturate(1.6); }\n}" },
      { name: "Fade Swap", anim: "vipFadeSwap", timing: "ease-in-out", bgSize: null,
        keyframes: "@keyframes vipFadeSwap {\n  0%,100% { opacity: 1; }\n  50% { opacity: 0.55; }\n}" },
      { name: "Gradient Shift", anim: "vipGradientShift", timing: "ease", bgSize: "300% 300%",
        keyframes: "@keyframes vipGradientShift {\n  0% { background-position: 0% 50%; }\n  50% { background-position: 100% 50%; }\n  100% { background-position: 0% 50%; }\n}" },
      { name: "Diagonal Flow", anim: "vipGradientShiftAlt", timing: "ease-in-out", bgSize: "300% 300%",
        keyframes: "@keyframes vipGradientShiftAlt {\n  0% { background-position: 0% 0%; }\n  50% { background-position: 100% 100%; }\n  100% { background-position: 0% 0%; }\n}" }
    ];
    const vipGradients = [];
    for (let i = 0; i < 100; i++) {
      const seed = animStyleSeed[i % animStyleSeed.length];
      const n = String(i + 1).padStart(2, "0");
      // slight timing variety
      const timing = (i % 5 === 0) ? "linear" : seed.timing;
      vipGradients.push({
        name: n + ". " + seed.name + (i >= animStyleSeed.length ? " " + (Math.floor(i / animStyleSeed.length) + 1) : ""),
        anim: seed.anim,
        timing: timing,
        bgSize: seed.bgSize,
        keyframes: seed.keyframes
      });
    }

    // 100 effects - realistic weather / particles
    const effectTypes = [
      {type:"rain",label:"Soft Rain"},{type:"rain",label:"Heavy Rain"},{type:"rain",label:"Drizzle"},
      {type:"rain",label:"Storm Rain"},{type:"rain",label:"Side Rain"},{type:"stars",label:"Falling Stars"},
      {type:"stars",label:"Shooting Stars"},{type:"stars",label:"Twinkling Stars"},{type:"stars",label:"Meteor Shower"},
      {type:"stars",label:"Star Rain"},{type:"snow",label:"Soft Snow"},{type:"snow",label:"Heavy Snow"},
      {type:"snow",label:"Snow Flurry"},{type:"snow",label:"Crystal Snow"},{type:"snow",label:"Blizzard"},
      {type:"petals",label:"Cherry Petals"},{type:"petals",label:"Rose Petals"},{type:"petals",label:"Pink Petals"},
      {type:"petals",label:"Flower Fall"},{type:"petals",label:"Petal Wind"},{type:"confetti",label:"Confetti Burst"},
      {type:"confetti",label:"Golden Confetti"},{type:"confetti",label:"Color Confetti"},{type:"confetti",label:"Party Mix"},
      {type:"bubbles",label:"Floating Bubbles"},{type:"bubbles",label:"Soap Bubbles"},{type:"bubbles",label:"Ocean Bubbles"},
      {type:"bubbles",label:"Bubble Rise"},{type:"bubbles",label:"Burst Bubbles"},{type:"fireflies",label:"Fireflies"},
      {type:"fireflies",label:"Soft Fireflies"},{type:"fireflies",label:"Night Glow"},{type:"sparks",label:"Magic Sparks"},
      {type:"sparks",label:"Neon Sparks"},{type:"sparks",label:"Fire Spark"},{type:"sparks",label:"Sparkle Dust"},
      {type:"leaves",label:"Falling Leaves"},{type:"leaves",label:"Autumn Leaves"},{type:"leaves",label:"Leaf Storm"},
      {type:"leaves",label:"Wind Leaves"},{type:"orbs",label:"Light Orbs"},{type:"orbs",label:"Glow Particles"},
      {type:"orbs",label:"Golden Orbs"},{type:"orbs",label:"Magic Orbs"},{type:"dust",label:"Wind Dust"},
      {type:"dust",label:"Side Wind"},{type:"dust",label:"Dust Storm"},{type:"dust",label:"Cosmic Dust"},
      {type:"rise",label:"Rising Sparks"},{type:"rise",label:"Upward Bubbles"},{type:"rise",label:"Rising Lights"},
      {type:"lightning",label:"Lightning Flash"},{type:"lightning",label:"Thunder Storm"},{type:"lightning",label:"Sky Flash"},
      {type:"ash",label:"Volcanic Ash"},{type:"ash",label:"Smoke Drift"},{type:"ember",label:"Fire Embers"},
      {type:"ember",label:"Glowing Embers"},{type:"hail",label:"Hail Storm"},{type:"hail",label:"Ice Hail"}
    ];
    const vipEffects = [];
    for (let i = 0; i < 100; i++) {
      const base = effectTypes[i % effectTypes.length];
      const n = String(i + 1).padStart(2, "0");
      const count = 25 + (i % 8) * 12;
      const speed = 0.4 + (i % 10) * 0.18;
      const size = 1.5 + (i % 7) * 1.2;
      vipEffects.push({ name: n + ". " + base.label, type: base.type, count: count, speed: speed, size: size });
    }

    const vipSelect = document.getElementById("vipAnimatedSelect");
    const vipEffectSelect = document.getElementById("vipEffectSelect");
    const vipRandomBtn = document.getElementById("vipRandomBtn");
    const applyToBgBtn = null;
    const effectLayer = document.getElementById("vip-effect-layer");
    const colorSpeedSlider = document.getElementById("vipColorSpeed");
    const effectSpeedSlider = document.getElementById("vipEffectSpeed");
    const colorSpeedVal = document.getElementById("vipColorSpeedVal");
    const effectSpeedVal = document.getElementById("vipEffectSpeedVal");
    const colorAngleSlider = document.getElementById("vipColorAngle");
    const effectAngleSlider = document.getElementById("vipEffectAngle");
    const colorAngleVal = document.getElementById("vipColorAngleVal");
    const effectAngleVal = document.getElementById("vipEffectAngleVal");
    const effectSizeSlider = document.getElementById("vipEffectSize");
    const effectSizeVal = document.getElementById("vipEffectSizeVal");
    const colorIntensitySlider = document.getElementById("vipColorIntensity");
    const colorIntensityVal = document.getElementById("vipColorIntensityVal");
    const colorToggle = document.getElementById("vipColorToggle");
    const effectToggle = document.getElementById("vipEffectToggle");

    let currentVipIndex = -1;
    let currentEffectIndex = -1;
    let effectAnimId = null;
    let effectParticles = [];
    let effectSpeedMul = 1;
    let colorAnimDuration = 7;
    let colorAngleDeg = 90;
    let effectAngleDeg = 180;
    let colorIntensity = 1;
    let colorEnabled = false;
    let effectEnabled = false;
    let effectSizeMul = 1;
    try {
      colorEnabled = localStorage.getItem('israr_grad_color_on') === 'true';
      effectEnabled = localStorage.getItem('israr_grad_effect_on') === 'true';
    } catch(e) {}
    if (colorToggle) colorToggle.checked = colorEnabled;
    if (effectToggle) effectToggle.checked = effectEnabled;

    // Populate dropdowns
    if (vipSelect) {
      vipGradients.forEach(function(g, i) {
        var opt = document.createElement("option");
        opt.value = i;
        opt.textContent = g.name;
        vipSelect.appendChild(opt);
      });
    }
    if (vipEffectSelect) {
      vipEffects.forEach(function(e, i) {
        var opt = document.createElement("option");
        opt.value = i;
        opt.textContent = e.name;
        vipEffectSelect.appendChild(opt);
      });
    }

    function getGradientString(index) {
      // Always based on current color pickers + controls
      return buildBaseGradientString();
    }

    function previewVipGradient(index) {
      if (index === "" || index === null || isNaN(index) || index < 0) return;
      index = parseInt(index, 10);
      currentVipIndex = index;
      // Do NOT overwrite user color pickers — animation applies on current colors
      setGradient();
      // re-apply effect particles if on
      if (effectEnabled && currentEffectIndex >= 0) {
        // keep effect running
      }
    }

    function updateVipCodeBox() {
      var g = buildBaseGradientString();
      applyColorAnimToBox(g);
      writeUnifiedCode(g);
    }

    function clearEffectLayer() {
      if (effectAnimId) {
        cancelAnimationFrame(effectAnimId);
        effectAnimId = null;
      }
      effectParticles = [];
      if (effectLayer) effectLayer.innerHTML = "";
    }

    function getLayerSize() {
      if (!effectLayer) return { w: 300, h: 140 };
      return { w: effectLayer.clientWidth || 300, h: effectLayer.clientHeight || 140 };
    }

    function startEffect(index) {
      clearEffectLayer();
      if (index === "" || index === null || isNaN(index) || index < 0) return;
      index = parseInt(index, 10);
      currentEffectIndex = index;
      if (!effectEnabled) {
        updateVipCodeBox();
        return;
      }
      var fx = vipEffects[index];
      if (!fx || !effectLayer) return;

      var sizeInfo = getLayerSize();
      var w = sizeInfo.w;
      var h = sizeInfo.h;
      var colors = ["#ffffff","#a5f3fc","#fce7f3","#fef08a","#bbf7d0","#c4b5fd","#fda4af","#fde68a","#e0f2fe","#fef3c7"];

      for (var i = 0; i < fx.count; i++) {
        var p = document.createElement("div");
        p.className = "vip-particle";
        var size = fx.size * effectSizeMul * (0.5 + Math.random() * 0.9);
        var x = Math.random() * w;
        var y = Math.random() * h;
        var color = colors[Math.floor(Math.random() * colors.length)];
        var opacity = 0.35 + Math.random() * 0.55;

        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = "0px";
        p.style.top = "0px";
        p.style.opacity = opacity;
        p.style.borderRadius = (fx.type === "petals" || fx.type === "leaves") ? "30% 70% 70% 30%" : "50%";
        p.style.background = color;
        p.style.boxShadow = (fx.type === "stars" || fx.type === "fireflies" || fx.type === "orbs" || fx.type === "sparks" || fx.type === "ember" || fx.type === "lightning")
          ? ("0 0 " + (size * 2) + "px " + color) : "none";

        if (fx.type === "confetti" || fx.type === "hail") {
          p.style.borderRadius = "2px";
          p.style.width = (size * 1.3) + "px";
          p.style.height = (size * 0.65) + "px";
        }
        if (fx.type === "lightning") {
          p.style.width = (1 + Math.random() * 2) + "px";
          p.style.height = (20 + Math.random() * 40) + "px";
          p.style.borderRadius = "1px";
          p.style.opacity = 0;
        }

        effectLayer.appendChild(p);
        effectParticles.push({
          el: p, x: x, y: y,
          vx: (Math.random() - 0.5) * 1.8,
          vy: (0.4 + Math.random()) * fx.speed,
          size: size, type: fx.type,
          rot: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 5,
          life: Math.random(),
          flash: 0
        });
      }

      function animate() {
        var si = getLayerSize();
        var ww = si.w;
        var hh = si.h;
        var mul = effectSpeedMul;
        // Effect angle: 0=right, 90=down, 180=left, 270=up
        var rad = (effectAngleDeg * Math.PI) / 180;
        var dirX = Math.sin(rad);
        var dirY = Math.cos(rad);

        effectParticles.forEach(function(pt) {
          if (pt.type === "rain" || pt.type === "stars" || pt.type === "snow" || pt.type === "petals" || pt.type === "leaves" || pt.type === "confetti" || pt.type === "hail" || pt.type === "ash") {
            pt.x += (dirX * pt.vy + pt.vx * 0.3) * mul;
            pt.y += (dirY * pt.vy) * mul;
            if (pt.type === "snow" || pt.type === "petals" || pt.type === "leaves" || pt.type === "ash") {
              pt.x += Math.sin(pt.y * 0.02 + pt.life) * 0.9 * mul;
            }
            pt.rot += pt.rotSpeed * mul;
            if (pt.y > hh + 15 || pt.y < -15 || pt.x > ww + 15 || pt.x < -15) {
              // respawn opposite to direction
              if (dirY > 0.3) { pt.y = -15; pt.x = Math.random() * ww; }
              else if (dirY < -0.3) { pt.y = hh + 15; pt.x = Math.random() * ww; }
              else if (dirX > 0.3) { pt.x = -15; pt.y = Math.random() * hh; }
              else { pt.x = ww + 15; pt.y = Math.random() * hh; }
            }
          } else if (pt.type === "bubbles" || pt.type === "rise" || pt.type === "fireflies" || pt.type === "orbs" || pt.type === "ember") {
            pt.x += (-dirX * pt.vy * 0.6) * mul;
            pt.y += (-dirY * pt.vy * 0.75) * mul;
            pt.x += Math.sin(pt.y * 0.025 + pt.life) * 1.0 * mul;
            if (pt.y < -20 || pt.y > hh + 20 || pt.x < -20 || pt.x > ww + 20) {
              pt.y = hh + 15; pt.x = Math.random() * ww;
            }
          } else if (pt.type === "dust" || pt.type === "sparks") {
            pt.x += (dirX * 2.0 + pt.vx) * mul;
            pt.y += (dirY * 0.5 + pt.vy * 0.3) * mul;
            if (pt.x > ww + 15 || pt.x < -15 || pt.y > hh + 15 || pt.y < -15) {
              pt.x = dirX > 0 ? -10 : ww + 10;
              pt.y = Math.random() * hh;
            }
          } else if (pt.type === "lightning") {
            pt.flash -= 0.04 * mul;
            if (pt.flash <= 0 && Math.random() < 0.008 * mul) {
              pt.flash = 1;
              pt.x = Math.random() * ww;
              pt.y = Math.random() * (hh * 0.5);
            }
            pt.el.style.opacity = Math.max(0, pt.flash);
          }

          pt.el.style.transform = "translate(" + pt.x + "px," + pt.y + "px) rotate(" + pt.rot + "deg)";
        });
        effectAnimId = requestAnimationFrame(animate);
      }
      effectAnimId = requestAnimationFrame(animate);
      updateVipCodeBox();
    }

    // Speed + Angle sliders
    if (colorSpeedSlider) {
      colorSpeedSlider.addEventListener("input", function() {
        colorAnimDuration = parseFloat(this.value) || 7;
        if (colorSpeedVal) colorSpeedVal.textContent = colorAnimDuration + "s";
        if (liveDisplayBox && currentVipIndex >= 0 && colorEnabled) {
          liveDisplayBox.style.animationDuration = colorAnimDuration + "s";
          // force restart animation so speed change is visible
          liveDisplayBox.classList.remove("animated-gradient");
          void liveDisplayBox.offsetWidth;
          liveDisplayBox.classList.add("animated-gradient");
          liveDisplayBox.style.animationDuration = colorAnimDuration + "s";
        }
        updateVipCodeBox();
      });
    }
    if (effectSpeedSlider) {
      effectSpeedSlider.addEventListener("input", function() {
        effectSpeedMul = parseFloat(this.value) || 1;
        if (effectSpeedVal) effectSpeedVal.textContent = effectSpeedMul.toFixed(1) + "x";
        updateVipCodeBox();
      });
    }
    if (colorAngleSlider) {
      colorAngleSlider.addEventListener("input", function() {
        colorAngleDeg = parseInt(this.value, 10) || 90;
        if (colorAngleVal) colorAngleVal.textContent = colorAngleDeg + "°";
        setGradient();
      });
    }
    if (colorIntensitySlider) {
      colorIntensitySlider.addEventListener("input", function() {
        var iv = parseFloat(this.value);
        colorIntensity = isNaN(iv) ? 1 : iv;
        if (colorIntensityVal) colorIntensityVal.textContent = colorIntensity.toFixed(2);
        setGradient();
      });
    }
    if (effectAngleSlider) {
      effectAngleSlider.addEventListener("input", function() {
        effectAngleDeg = parseInt(this.value, 10) || 180;
        if (effectAngleVal) effectAngleVal.textContent = effectAngleDeg + "°";
        updateVipCodeBox();
      });
    }
    // Toggles
    if (colorToggle) {
      colorToggle.addEventListener("change", function() {
        colorEnabled = !!this.checked;
        try { localStorage.setItem('israr_grad_color_on', String(colorEnabled)); } catch(e) {}
        if (currentVipIndex >= 0) previewVipGradient(currentVipIndex);
        else updateVipCodeBox();
      });
    }
    if (effectToggle) {
      effectToggle.addEventListener("change", function() {
        effectEnabled = !!this.checked;
        try { localStorage.setItem('israr_grad_effect_on', String(effectEnabled)); } catch(e) {}
        if (!effectEnabled) {
          clearEffectLayer();
          updateVipCodeBox();
        } else if (currentEffectIndex >= 0) {
          startEffect(currentEffectIndex);
        }
      });
    }
    if (effectSizeSlider) {
      effectSizeSlider.addEventListener("input", function() {
        effectSizeMul = parseFloat(this.value) || 1;
        if (effectSizeVal) effectSizeVal.textContent = effectSizeMul.toFixed(1) + "x";
        if (effectEnabled && currentEffectIndex >= 0) startEffect(currentEffectIndex);
        updateVipCodeBox();
      });
    }

    // Dropdowns → preview + live code
    if (vipSelect) {
      vipSelect.addEventListener("change", function() {
        if (this.value !== "") previewVipGradient(this.value);
      });
    }
    if (vipEffectSelect) {
      vipEffectSelect.addEventListener("change", function() {
        if (this.value !== "") startEffect(this.value);
        else { clearEffectLayer(); currentEffectIndex = -1; updateVipCodeBox(); }
      });
    }

    // Random VIP → random colors + animation style + effect, one unified code
    if (vipRandomBtn) {
      vipRandomBtn.addEventListener("click", function() {
        // random picker colors so upper + VIP stay in sync
        if (color1Input) color1Input.value = generateRandomColor();
        if (color2Input) color2Input.value = generateRandomColor();
        if (color3Input) color3Input.value = generateRandomColor();
        var gIdx = Math.floor(Math.random() * vipGradients.length);
        var eIdx = Math.floor(Math.random() * vipEffects.length);
        if (vipSelect) vipSelect.value = gIdx;
        if (vipEffectSelect) vipEffectSelect.value = eIdx;
        currentVipIndex = gIdx;
        currentEffectIndex = eIdx;
        // turn toggles on for random experience
        colorEnabled = true; effectEnabled = true;
        if (colorToggle) colorToggle.checked = true;
        if (effectToggle) effectToggle.checked = true;
        try {
          localStorage.setItem('israr_grad_color_on', 'true');
          localStorage.setItem('israr_grad_effect_on', 'true');
        } catch(e) {}
        setGradient();
        startEffect(eIdx);
        if (typeof addUserActivity === "function") {
          try { addUserActivity("Random VIP", vipGradients[gIdx].name + " + " + vipEffects[eIdx].name, ""); } catch(e){}
        }
      });
    }

    // Initial setup
    updateDirectionOptions();
    manageUIAndSetGradient();
    setGradient();
  }

  // Run now if DOM ready, otherwise wait
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGradientTool);
  } else {
    initGradientTool();
  }
})();


// ========== GRADIENT CODE HISTORY (200 limit) ==========
(function() {
  const HIST_KEY = 'israr_grad_code_history_v1';
  const MAX_HIST = 200;
  const listEl = document.getElementById('histList');
  const searchEl = document.getElementById('histSearchInput');
  const allDelBtn = document.getElementById('histAllDeleteBtn');
  const previewOverlay = document.getElementById('histPreviewOverlay');
  const previewStage = document.getElementById('histPreviewStage');
  const previewBack = document.getElementById('histPreviewBack');
  function isBadUrl(u) {
    if (!u) return true;
    u = String(u);
    return (
      u.indexOf('about:') === 0 ||
      u.indexOf('srcdoc') !== -1 ||
      u.indexOf('blob:') === 0 ||
      u.indexOf('null') === 0 ||
      u === 'about:blank'
    );
  }
  function getShareUrl() {
    // 1) explicit data attribute on tool root
    try {
      var root = document.getElementById('tool') || document.body;
      var forced = root && root.getAttribute('data-share-url');
      if (forced && !isBadUrl(forced)) return forced.split('#')[0];
    } catch (e0) {}

    // 2) canonical / og:url (set by host page)
    try {
      var can = document.querySelector('link[rel="canonical"]');
      if (can && can.href && !isBadUrl(can.href)) return can.href.split('#')[0];
      var og = document.querySelector('meta[property="og:url"]');
      if (og && og.content && !isBadUrl(og.content)) return og.content.split('#')[0];
    } catch (e1) {}

    // 3) ancestorOrigins (Chrome) — parent frame real URL
    try {
      if (window.location.ancestorOrigins && window.location.ancestorOrigins.length) {
        var ao = String(window.location.ancestorOrigins[0]);
        if (!isBadUrl(ao)) return ao.split('#')[0];
      }
    } catch (e2) {}

    // 4) parent / top location (same-origin embeds)
    try {
      if (window.top && window.top !== window) {
        var th = window.top.location.href;
        if (!isBadUrl(th)) return th.split('#')[0];
      }
    } catch (e3) {}
    try {
      if (window.parent && window.parent !== window) {
        var ph = window.parent.location.href;
        if (!isBadUrl(ph)) return ph.split('#')[0];
      }
    } catch (e4) {}

    // 5) referrer
    try {
      if (document.referrer && !isBadUrl(document.referrer) && document.referrer.indexOf('http') === 0) {
        return document.referrer.split('#')[0];
      }
    } catch (e5) {}

    // 6) current location only if real http(s)
    try {
      var href = window.location.href || '';
      if (!isBadUrl(href) && href.indexOf('http') === 0) return href.split('#')[0];
    } catch (e6) {}

    // 7) never return about:srcdoc
    return 'https://www.technoisrar.in';
  }
  const SITE_SHARE_URL = getShareUrl();
  window.getShareUrl = getShareUrl;

  function loadHist() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); } catch(e) { return []; }
  }
  function saveHist(arr) {
    try { localStorage.setItem(HIST_KEY, JSON.stringify(arr.slice(0, MAX_HIST))); } catch(e) {}
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function highlightText(text, query) {
    var original = String(text || '');
    if (!query || !query.trim()) return escapeHtml(original);
    var terms = query.trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return escapeHtml(original);
    var escaped = terms.map(function(t){ return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); });
    try {
      var re = new RegExp('(' + escaped.join('|') + ')', 'ig');
      var out = '', last = 0, m;
      while ((m = re.exec(original)) !== null) {
        out += escapeHtml(original.slice(last, m.index));
        out += '<mark>' + escapeHtml(m[0]) + '</mark>';
        last = m.index + m[0].length;
        if (!m[0].length) re.lastIndex++;
      }
      out += escapeHtml(original.slice(last));
      return out;
    } catch(e) { return escapeHtml(original); }
  }

  function copyRaw(str, btn) {
    if (!str) return;
    var ok = '<i class="fas fa-check"></i>';
    var reset = btn ? btn.innerHTML : '';
    function done() {
      if (btn) { btn.innerHTML = ok + ' Copied'; setTimeout(function(){ btn.innerHTML = reset; }, 1400); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done).catch(function(){
        var ta = document.createElement('textarea');
        ta.value = str; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch(e){}
        document.body.removeChild(ta); done();
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = str; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch(e){}
      document.body.removeChild(ta); done();
    }
  }

  function pushToRecovery(item) {
    try {
      if (typeof recoveryTrash === 'undefined') return;
      var ts = item.time || Date.now();
      recoveryTrash.unshift({
        id: item.id || ts,
        time: ts,
        timestamp: ts,
        title: 'Gradient Code',
        detail: (item.code || '').slice(0, 180),
        code: item.code || '',
        type: 'gradient-code'
      });
      if (recoveryTrash.length > 300) recoveryTrash = recoveryTrash.slice(0, 300);
      localStorage.setItem('israr_grad_recovery_v3', JSON.stringify(recoveryTrash));
    } catch(e) {}
  }

  window.saveGradHistoryItem = function(code) {
    var arr = loadHist();
    arr.unshift({ id: Date.now() + Math.random(), time: Date.now(), code: String(code || '') });
    if (arr.length > MAX_HIST) arr = arr.slice(0, MAX_HIST);
    saveHist(arr);
    renderHist(searchEl ? searchEl.value : '');
  };

  // Restore gradient codes from recovery back to history
  window.restoreGradientHistoryFromRecovery = function(item) {
    if (!item || !item.code) return;
    window.saveGradHistoryItem(item.code);
  };

  function renderHist(query) {
    if (!listEl) return;
    var arr = loadHist();
    var q = (query || '').trim().toLowerCase();
    var filtered = !q ? arr : arr.filter(function(it) {
      return String(it.code || '').toLowerCase().indexOf(q) !== -1;
    });
    if (!filtered.length) {
      listEl.innerHTML = '<div class="hist-empty">' + (q ? 'No matching history.' : 'No saved gradients yet. Click Save to add.') + '</div>';
      return;
    }
    var html = '';
    filtered.forEach(function(it) {
      var dt = new Date(it.time || Date.now());
      var timeStr = dt.toLocaleString();
      var codeStr = String(it.code || '');
      var chars = codeStr.length;
      var words = codeStr.trim() ? codeStr.trim().split(/\s+/).length : 0;
      var lines = codeStr ? codeStr.split('\n').length : 0;
      var statsRaw = 'Characters: ' + chars + '  |  Words: ' + words + '  |  Lines: ' + lines;
      var statsHtml = highlightText(statsRaw, query);
      // also allow search match on code without showing code
      html += '<div class="hist-item" data-id="' + escapeHtml(String(it.id)) + '">' +
        '<div class="hist-meta"><time>' + escapeHtml(timeStr) + '</time><span>Saved</span></div>' +
        '<div class="hist-stats">' + statsHtml + '</div>' +
        '<div class="hist-btns">' +
          '<button type="button" data-act="copy">Code Copy</button>' +
          '<button type="button" data-act="preview">Preview</button>' +
          '<button type="button" data-act="share">Share</button>' +
          '<button type="button" class="hist-del" data-act="delete">Delete</button>' +
        '</div></div>';
    });
    listEl.innerHTML = html;
    var hCnt = document.getElementById('history-count');
    if (hCnt) hCnt.textContent = 'Total: ' + arr.length;

    listEl.querySelectorAll('.hist-item').forEach(function(row) {
      var id = row.getAttribute('data-id');
      var item = arr.find(function(x){ return String(x.id) === String(id); });
      if (!item) return;
      row.querySelectorAll('button[data-act]').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          var act = btn.getAttribute('data-act');
          if (act === 'copy') {
            copyRaw(item.code || '', btn);
          } else if (act === 'preview') {
            openPreview(item.code || '');
          } else if (act === 'share') {
            var shareUrl = (typeof window.getShareUrl === 'function') ? window.getShareUrl() : ((typeof getShareUrl === 'function') ? getShareUrl() : SITE_SHARE_URL);
            if (!shareUrl || shareUrl.indexOf('about:') === 0) shareUrl = 'https://www.technoisrar.in';
            var shareData = {
              title: 'Pro Gradient Generator - Israr Tool Zone',
              text: 'Pro Gradient Generator: ' + shareUrl,
              url: shareUrl
            };
            if (navigator.share) {
              navigator.share(shareData).then(function(){
                if (btn) { var r = btn.innerHTML; btn.innerHTML = '<i class="fas fa-check"></i>'; setTimeout(function(){ btn.innerHTML = r; }, 1200); }
              }).catch(function(){ copyRaw(shareUrl, btn); });
            } else {
              copyRaw(shareUrl, btn);
            }
          } else if (act === 'delete') {
            // move to recovery then remove from history
            pushToRecovery(item);
            var next = loadHist().filter(function(x){ return String(x.id) !== String(id); });
            saveHist(next);
            renderHist(searchEl ? searchEl.value : '');
          }
        });
      });
    });
  }

  function openPreview(cssCode) {
    if (!previewOverlay || !previewStage) return;
    var old = document.getElementById('histPreviewStyle');
    if (old) old.remove();
    if (typeof previewOverlay._stopPv === 'function') previewOverlay._stopPv();
    previewStage.innerHTML = '';
    previewStage.style.cssText = 'width:100%;height:100%;min-height:100%;position:relative;overflow:hidden;';

    var code = String(cssCode || '');
    var bgMatch = code.match(/background\s*:\s*([^;\n]+);?/i);
    var bg = bgMatch ? bgMatch[1].trim() : 'linear-gradient(to right, #FF7D00, #FFEA00)';

    var bgSizeMatch = code.match(/background-size\s*:\s*([^;\n]+);?/i);
    var bgSize = bgSizeMatch ? bgSizeMatch[1].trim() : '';

    var animMatch = code.match(/animation\s*:\s*([^;\n]+);?/i);
    var animation = animMatch ? animMatch[1].trim() : '';

    var filterMatch = code.match(/filter\s*:\s*([^;\n]+);?/i);
    var filter = filterMatch ? filterMatch[1].trim() : '';

    var opacityMatch = code.match(/opacity\s*:\s*([^;\n]+);?/i);
    var opacity = opacityMatch ? opacityMatch[1].trim() : '';

    var keyframesBlocks = [];
    var kfRe = /@keyframes\s+[a-zA-Z0-9_-]+\s*\{[\s\S]*?\}\s*\}/gi;
    var km;
    while ((km = kfRe.exec(code)) !== null) {
      keyframesBlocks.push(km[0]);
    }

    var effectSpeed = 1;
    var effectSize = 1;
    var hasFx = false;
    var sCountMatch = code.match(/var\s+s\s*=\s*([0-9.]+)/i);
    if (sCountMatch) { effectSize = parseFloat(sCountMatch[1]) || 1; hasFx = true; }
    if (/\.fx-p|fx-p/i.test(code)) hasFx = true;

    // Also include active live effect state if present
    var liveFxLayer = document.getElementById('vip-effect-layer');
    var liveFxToggle = document.getElementById('vipEffectToggle');
    var hasLiveParticles = !!(liveFxLayer && liveFxLayer.children.length > 0 && (!liveFxToggle || liveFxToggle.checked));

    var style = document.createElement('style');
    style.id = 'histPreviewStyle';
    var stageCss = 'background:' + bg + ' !important;';
    if (bgSize) stageCss += 'background-size:' + bgSize + ' !important;';
    if (animation) stageCss += 'animation:' + animation + ' !important;';
    if (filter) stageCss += 'filter:' + filter + ' !important;';
    if (opacity !== '') stageCss += 'opacity:' + opacity + ' !important;';
    stageCss += 'width:100%;height:100%;position:relative;overflow:hidden;';
    style.textContent = '#histPreviewStage{' + stageCss + '}' + keyframesBlocks.join('\n') +
      '#histPreviewStage .pv-particle{position:absolute;pointer-events:none;will-change:transform,opacity;}';
    document.head.appendChild(style);

    if (hasFx || hasLiveParticles) {
      var layer = document.createElement('div');
      layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;';
      previewStage.appendChild(layer);
      var colors = ['#ffffff','#a5f3fc','#fce7f3','#fef08a','#bbf7d0','#c4b5fd','#fda4af'];
      var parts = [];
      var w = window.innerWidth, h = window.innerHeight;
      var count = 55;
      for (var i = 0; i < count; i++) {
        var p = document.createElement('div');
        p.className = 'pv-particle';
        var sz = Math.max(2, (2.2 + Math.random() * 4.5) * effectSize);
        p.style.width = sz + 'px';
        p.style.height = sz + 'px';
        p.style.borderRadius = '50%';
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.opacity = 0.45 + Math.random() * 0.45;
        p.style.boxShadow = '0 0 ' + (sz * 2) + 'px ' + p.style.background;
        layer.appendChild(p);
        parts.push({
          el: p,
          x: Math.random() * w,
          y: Math.random() * h,
          vy: (0.6 + Math.random() * 1.5) * effectSpeed,
          vx: (Math.random() - 0.5) * 1.2 * effectSpeed
        });
      }
      var raf = null;
      function tick() {
        parts.forEach(function(pt) {
          pt.y += pt.vy;
          pt.x += pt.vx * 0.5;
          if (pt.y > h + 20) { pt.y = -10; pt.x = Math.random() * w; }
          pt.el.style.transform = 'translate(' + pt.x + 'px,' + pt.y + 'px)';
        });
        raf = requestAnimationFrame(tick);
      }
      tick();
      previewOverlay._pvRaf = raf;
      previewOverlay._stopPv = function() {
        if (previewOverlay._pvRaf) cancelAnimationFrame(previewOverlay._pvRaf);
        previewOverlay._pvRaf = null;
      };
    }

    previewOverlay.classList.add('open');
  }

  function closePreview() {
    if (previewOverlay) {
      if (typeof previewOverlay._stopPv === 'function') previewOverlay._stopPv();
      previewOverlay.classList.remove('open');
    }
    if (previewStage) previewStage.innerHTML = '';
    var old = document.getElementById('histPreviewStyle');
    if (old) old.remove();
  }

  if (previewBack) previewBack.addEventListener('click', closePreview);

  if (searchEl) {
    searchEl.addEventListener('input', function() {
      renderHist(this.value);
    });
  }

  if (allDelBtn) {
    allDelBtn.addEventListener('click', function() {
      var arr = loadHist();
      arr.forEach(function(it){ pushToRecovery(it); });
      saveHist([]);
      renderHist('');
      if (searchEl) searchEl.value = '';
    });
  }

  // Patch recovery restore to also restore gradient codes
  var _origRestoreAll = window.restoreAllRecovery;
  window.restoreAllRecovery = function() {
    try {
      if (typeof recoveryTrash !== 'undefined') {
        recoveryTrash.filter(function(it){ return it && it.type === 'gradient-code' && it.code; })
          .forEach(function(it){ window.saveGradHistoryItem(it.code); });
      }
    } catch(e) {}
    if (typeof _origRestoreAll === 'function') _origRestoreAll();
    else {
      // fallback: clear selected restore behavior from original if present
      try {
        if (typeof recoveryTrash !== 'undefined') {
          var keep = recoveryTrash.filter(function(it){ return !(it && it.type === 'gradient-code'); });
          // original restore restores all - we still call if available
        }
      } catch(e) {}
    }
    renderHist(searchEl ? searchEl.value : '');
  };

  renderHist('');
})();



// ISRAR - Sahi Page Ka Link Share Fix - Home Page Nahi, Wahi Page
  (function() {
    function getRealPageLink() {
      // 1. SABSE PEHLE - Parent Blogger Page ka asli URL (yehi sahi wala hai)
      try {
        if (window.parent && window.parent !== window) {
          // Parent ka location - yahi tumhari Post/Page ka URL hai
          var pLoc = window.parent.location.href;
          if (pLoc && pLoc.indexOf('http') === 0 && pLoc.indexOf('about:') === -1) {
            return pLoc.split('#')[0];
          }
          // Parent ke andar canonical tag
          var pc = window.parent.document.querySelector('link[rel="canonical"]');
          if (pc && pc.href && pc.href.indexOf('http') === 0) return pc.href.split('#')[0];
          // Parent ke andar og:url
          var po = window.parent.document.querySelector('meta[property="og:url"]');
          if (po && po.content && po.content.indexOf('http') === 0) return po.content.split('#')[0];
        }
      } catch (e) {}
      
      // 2. Agar parent na mile to ancestorOrigins
      try {
        if (window.location.ancestorOrigins && window.location.ancestorOrigins.length) {
          var a = window.location.ancestorOrigins[0];
          if (a.indexOf('http') === 0) return a.split('#')[0];
        }
      } catch (e) {}
      
      // 3. Last me apne page ka canonical
      try {
        var c = document.querySelector('link[rel="canonical"]');
        if (c && c.href.indexOf('http') === 0) return c.href.split('#')[0];
        if (document.referrer.indexOf('http') === 0) return document.referrer.split('#')[0];
      } catch (e) {}
      
      return window.location.href;
    }
    
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('button[data-act="share"]');
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      
      var link = getRealPageLink();
      // Home page ka / ya ?m=1 wala kachra hatao
      link = link.split('?')[0].split('#')[0];
      
      var msg = 'Pro Gradient Generator - Israr Tool Zone\n\nTry Here: ' + link;
      
      if (navigator.share) {
        navigator.share({ title: 'Israr Tool Zone', text: msg, url: link }).catch(function() {
          navigator.clipboard.writeText(link);
          alert('Link Copy Ho Gaya! Isi Page ka link hai.');
        });
      } else {
        navigator.clipboard.writeText(link);
        alert('Link Copy Ho Gaya! Isi Page ka link hai.');
      }
    }, true);
  })();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Pro Gradient Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Pro Gradient Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Pro Gradient Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Pro Gradient Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Pro Gradient Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के मॉडर्न वेब डिज़ाइन, लैंडिंग पेजेज़, मोबाइल ऐप्स, बैनर्स और UI कॉम्पोनेंट्स के दौर में स्मूद और अट्रैक्टिव CSS ग्रेडिएंट्स बनाना हर डिज़ाइनर और ब्लॉगर की ज़रूरत बन चुका है. अगर आप ख़ुद हेक्स कलर्स और एंगल्स लिखकर ग्रेडिएंट बनाते हैं तो बार-बार रीफ़्रेश और ट्रायल-एरर में काफ़ी वक़्त लगता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Pro Gradient Generator PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र ग्रेडिएंट स्टूडियो के रूप में तैयार किया गया है.",
    "आज के आधुनिक वेब डिज़ाइन, लैंडिंग पृष्ठ, मोबाइल ऐप, बैनर और UI अवयवों के युग में आकर्षक और सुगम CSS ग्रेडिएंट बनाना प्रत्येक डिज़ाइनर और ब्लॉगर की आवश्यकता बन चुका है। यदि आप स्वयं रंग कोड और कोण लिखकर ग्रेडिएंट बनाते हैं तो बार-बार रीफ़्रेश और परीक्षण में अधिक समय लगता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Pro Gradient Generator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र ग्रेडिएंट स्टूडियो के रूप में तैयार किया गया है।",
    "In today's modern web design, landing pages, banners, and UI interfaces, creating smooth, eye-catching CSS gradients has become an everyday need for designers and bloggers. Hand-coding color stops, angles, and keyframe animations through repeated refreshes slows down creative momentum. To make styling effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Pro Gradient Generator PRO</strong> as a 100% free, client-side browser studio with a live preview stage, 100 color animations, and 100 visual particle effects.",
    "آج کے جدید ویب ڈیزائن، لینڈنگ پیجز اور UI ایپس کے دور میں خوبصورت CSS گریڈینٹس بنانا ہر ڈیزائنر اور بلاگر کی ضرورت بن چکا ہے۔ اگر آپ خود رنگ اور زاویہ لکھ کر تجربہ کرتے ہیں تو وقت ضائع ہوتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Pro Gradient Generator PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Pro Gradient Generator PRO क्या है और Live Gradient Studio कैसे काम करता है?",
    "1. Pro Gradient Generator PRO क्या है और Live Gradient Studio कैसे कार्य करता है?",
    "1. What Is Pro Gradient Generator PRO and How Does the Live Gradient Studio Work?",
    "1. Pro Gradient Generator PRO کیا ہے اور Live Gradient Studio کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक कलर पिकर्स अक्सर सिर्फ़ स्टैटिक लीनियर ग्रेडिएंट्स देते हैं या प्रीव्यू नहीं दिखाते. लेकिन हमारा यह एडवांस्ड <strong>Pro Gradient Generator PRO</strong> सबसे ऊपर एक डेडिकेटेड लाइव प्रीव्यू बॉक्स देता है जिसमें आपके चुने हुए कलर्स, <strong>Linear</strong>, <strong>Radial</strong> और <strong>Repeating Linear</strong> टाइप्स, <strong>Normal</strong>, <strong>Multi-color</strong>, <strong>Hard Stops</strong> और <strong>Transparent</strong> इफ़ेक्ट्स तुरंत दिखते हैं. स्ट्रॉन्ग पासवर्ड्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक रंग चयनकर्ता अक्सर केवल स्थिर लीनियर ग्रेडिएंट देते हैं या त्वरित पूर्वावलोकन नहीं दिखाते। परंतु हमारा यह उन्नत <strong>Pro Gradient Generator PRO</strong> सबसे ऊपर एक लाइव पूर्वावलोकन बॉक्स देता है जिसमें आपके चुने गए रंग, <strong>Linear</strong>, <strong>Radial</strong> और <strong>Repeating Linear</strong> प्रकार तथा <strong>Normal</strong>, <strong>Multi-color</strong>, <strong>Hard Stops</strong> और <strong>Transparent</strong> प्रभाव तुरंत दिखते हैं। मज़बूत पासवर्ड के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी देखें।",
    "Basic gradient makers often limit you to static two-color blends without live visual feedback. Our <strong>Pro Gradient Generator PRO</strong> places a dedicated live preview box right at the top so you immediately see your picked colors across <strong>Linear</strong>, <strong>Radial</strong>, and <strong>Repeating Linear</strong> modes as well as <strong>Normal</strong>, <strong>Multi-color</strong>, <strong>Hard Stops</strong>, and <strong>Transparent</strong> styles — and when you need secure passwords, check out <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a>.",
    "عام ٹولز صرف سادہ گریڈینٹس دیتے ہیں، جبکہ ہمارا جدید <strong>Pro Gradient Generator PRO</strong> سب سے اوپر لائیو پریویو باکس میں <strong>Linear</strong>، <strong>Radial</strong> اور <strong>Repeating Linear</strong> کے ساتھ <strong>Normal</strong>، <strong>Multi-color</strong>، <strong>Hard Stops</strong> اور <strong>Transparent</strong> فوری دکھاتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप Hard Stops या Repeating Linear चुनते हैं तो नीचे स्लाइडर खुल जाता है जिससे आप स्टॉप पोज़िशन (%) या रिपीट साइज़ (px) आसानी से सेट कर सकते हैं. Multi-color इफ़ेक्ट चुनते ही तीसरा कलर पिकर भी दिखने लगता है.",
    "जब आप Hard Stops या Repeating Linear चुनते हैं तो नीचे स्लाइडर खुल जाता है जिससे आप स्टॉप स्थिति (%) या रिपीट आकार (px) सरलता से निर्धारित कर सकते हैं। Multi-color प्रभाव चुनते ही तीसरा रंग चयनकर्ता भी दिखाई देने लगता है।",
    "Selecting Hard Stops or Repeating Linear reveals an interactive slider to adjust stop positions (%) or repeat spacing (px), while Multi-color reveals a third color picker automatically.",
    "Hard Stops یا Repeating Linear منتخب کرنے پر سلائیڈر ظاہر ہوتا ہے جس سے آپ سائز یا پوزیشن سیٹ کر سکتے ہیں، اور Multi-color میں تیسرا کلر پکر آ جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप कलर पिकर्स बदल कर या Generate Random दबाकर नए कलर कॉम्बिनेशन्स बना सकते हैं और नीचे CSS कोड बॉक्स में तुरंत अपडेट होता कोड देख सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप रंग चयनकर्ता बदलकर या Generate Random दबाकर नए रंग संयोजन बना सकते हैं और नीचे CSS कोड बॉक्स में तुरंत अद्यतन होता कोड देख सकते हैं।",
    "Following workflow 1.1, picking colors or clicking Generate Random refreshes the preview stage and updates the generated CSS code block below in real time.",
    "ورک فلو 1.1 کے مطابق کلر پکرز تبدیل کر کے یا Generate Random دبا کر نئے کلرز بنائیں اور نیچے CSS کوڈ باکس میں فوری نتیجہ دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी ग्रेडिएंट जनरेशन आपके ब्राउज़र में होती है, इसलिए आपका कोई डिज़ाइन डेटा सर्वर पर नहीं जाता. आप बिना किसी लॉगिन के अनलिमिटेड ग्रेडिएंट्स बना सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण ग्रेडिएंट निर्माण आपके ब्राउज़र में होता है, इसलिए आपका कोई डिज़ाइन डेटा सर्वर पर नहीं जाता। आप बिना किसी लॉगिन के असीमित ग्रेडिएंट बना सकते हैं।",
    "Following workflow 1.2, all gradient generation and animation previews run locally in your browser with zero server uploads and unlimited free usage.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام کام آپ کے براؤزر میں ہوتا ہے، اس لیے کوئی ڈیٹا سرور پر نہیں جاتا اور آپ لامحدود گریڈینٹس بنا سکتے ہیں۔"
  ],
  [
    "<strong>3 ग्रेडिएंट टाइप्स और 4 मोड्स:</strong> Linear, Radial और Repeating Linear के साथ Normal, Multi-color, Hard Stops और Transparent.",
    "<strong>3 ग्रेडिएंट प्रकार और 4 मोड:</strong> Linear, Radial और Repeating Linear के साथ Normal, Multi-color, Hard Stops और Transparent।",
    "<strong>3 Gradient Types &amp; 4 Modes:</strong> Combine Linear, Radial, and Repeating Linear types with Normal, Multi-color, Hard Stops, and Transparent modes.",
    "<strong>3 گریڈینٹ اقسام اور 4 موڈز:</strong> Linear، Radial اور Repeating Linear کے ساتھ چار اسٹائلز شامل ہیں۔"
  ],
  [
    "<strong>लाइव प्रीव्यू + स्टॉप स्लाइडर:</strong> हर बदलाव लाइव प्रीव्यू बॉक्स में तुरंत दिखता है और ज़रूरत पड़ने पर स्टॉप/रिपीट स्लाइडर खुलता है.",
    "<strong>लाइव पूर्वावलोकन और स्टॉप स्लाइडर:</strong> प्रत्येक परिवर्तन लाइव प्रीव्यू बॉक्स में तुरंत दिखता है और आवश्यकतानुसार स्लाइडर खुलता है।",
    "<strong>Live Preview &amp; Stop Slider:</strong> Changes appear immediately in the live preview box with an automatic stop/repeat slider when needed.",
    "<strong>لائیو پریویو اور سلائیڈر:</strong> ہر تبدیلی لائیو باکس میں فوری نظر آتی ہے اور ضرورت کے مطابق سلائیڈر کھلتا ہے۔"
  ],
  [
    "<strong>वन-टैप रैंडम कलर्स:</strong> Generate Random बटन से नए कलर कॉम्बिनेशन्स एक क्लिक में बनाएँ.",
    "<strong>एक-क्लिक रैंडम रंग:</strong> Generate Random बटन से नए रंग संयोजन एक क्लिक में बनाएँ।",
    "<strong>One-Tap Random Colors:</strong> Generate fresh color combinations in a single tap with Generate Random.",
    "<strong>فوری رینڈم کلرز:</strong> Generate Random بٹن سے ایک کلک میں نئے رنگ بنائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपने कलर्स और डायरेक्शन चुनने के बाद लाइव प्रीव्यू बॉक्स में लुक वेरिफ़ाई करें.",
    "<strong>जाँच सूची 1.1:</strong> अपने रंग और दिशा चुनने के बाद लाइव प्रीव्यू बॉक्स में रूप सत्यापित करें।",
    "<strong>Checklist 1.1:</strong> Verify your colors and direction inside the live preview stage before copying the CSS.",
    "<strong>چیک لسٹ 1.1:</strong> اپنے رنگ اور زاویہ منتخب کرنے کے بعد لائیو پریویو باکس میں نتیجہ دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> 3 कलर्स का ब्लेंड चाहिए तो Effect में Multi-color चुनें और color3 पिकर से तीसरा रंग सेट करें.",
    "<strong>जाँच सूची 1.2:</strong> 3 रंगों के मिश्रण के लिए Effect में Multi-color चुनें और color3 पिकर से तीसरा रंग निर्धारित करें।",
    "<strong>Checklist 1.2:</strong> Switch Effect to Multi-color to enable the third color picker for rich three-stop blends.",
    "<strong>چیک لسٹ 1.2:</strong> تین رنگوں کے لیے Effect میں Multi-color منتخب کر کے تیسرا رنگ سیٹ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> लाइव प्रीव्यू, कलर पिकर्स और इंस्टेंट CSS आउटपुट मिलने से वेब डिज़ाइन और UI स्टाइलिंग में वक़्त काफ़ी बचता है.",
    "<strong>मुख्य लाभ:</strong> लाइव पूर्वावलोकन, रंग चयनकर्ता और त्वरित CSS आउटपुट मिलने से वेब डिज़ाइन और UI स्टाइलिंग में समय की बचत होती है।",
    "<strong>Core Advantage:</strong> Live visual feedback and instant CSS output speed up UI styling and web layout experiments.",
    "<strong>بنیادی فائدہ:</strong> لائیو پریویو اور فوری CSS کوڈ سے ویب ڈیزائن اور UI کا کام نہایت تیز ہو جاتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Gradient Code History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Gradient Code History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Gradient Code History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Gradient Code History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में ग्रेडिएंट और इफ़ेक्ट्स डिज़ाइन करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में ग्रेडिएंट और प्रभाव तैयार करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while styling gradients and effects at night, and pick your preferred accent with Theme (1/30).",
    "<strong>UI ٹپ:</strong> رات میں ڈیزائننگ کے دوران Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. VIP Theme + Effects (100 Color Animations + 100 Effects), Copy CSS और Full Copy",
    "3. VIP Theme + Effects (100 Color Animations + 100 Effects), Copy CSS और Full Copy",
    "3. VIP Theme + Effects (100 Color Animations + 100 Effects), Copy CSS, and Full Copy",
    "3. VIP Theme + Effects (100 کلر اینی میشنز اور 100 ایفیکٹس)، Copy CSS اور Full Copy"
  ],
  [
    "<strong>VIP Theme + Effects</strong> सेक्शन में आपको 100 Color Animations और 100 Effects के साथ Color ON / Effect ON स्विच, Speed, Angle, Intensity और Size स्लाइडर मिलते हैं. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देख सकते हैं.",
    "<strong>VIP Theme + Effects</strong> अनुभाग में आपको 100 Color Animations और 100 Effects के साथ Color ON / Effect ON स्विच, Speed, Angle, Intensity और Size स्लाइडर मिलते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "The <strong>VIP Theme + Effects</strong> panel includes 100 color animations and 100 visual particle effects with Color ON / Effect ON toggles plus sliders for Speed, Angle, Intensity, and Size — alongside tools like <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "<strong>VIP Theme + Effects</strong> سیکشن میں 100 کلر اینی میشنز اور 100 ایفیکٹس کے ساتھ Color ON / Effect ON ٹوگلز اور اسپیڈ/زاویہ/سائز سلائیڈرز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "CSS कोड बॉक्स के नीचे तीन बटन — <strong>Copy CSS</strong>, <strong>Full Copy</strong> और <strong>Save</strong> — दिए गए हैं. Copy CSS से सिर्फ़ CSS रूल्स कॉपी होती हैं, Full Copy से पूरा स्टैंडअलोन HTML + CSS स्निपेट कॉपी होता है, और Save से कोड हिस्ट्री में सेव होता है.",
    "CSS कोड बॉक्स के नीचे तीन बटन — <strong>Copy CSS</strong>, <strong>Full Copy</strong> और <strong>Save</strong> — दिए गए हैं। Copy CSS से केवल CSS नियम कॉपी होते हैं, Full Copy से संपूर्ण HTML + CSS कोड कॉपी होता है, और Save से कोड इतिहास में सहेजा जाता है।",
    "Below the CSS code area sit three buttons — <strong>Copy CSS</strong>, <strong>Full Copy</strong>, and <strong>Save</strong> — letting you copy CSS rules alone, copy a complete standalone HTML + CSS document, or save to history.",
    "CSS کوڈ باکس کے نیچے تین بٹنز — <strong>Copy CSS</strong>، <strong>Full Copy</strong> اور <strong>Save</strong> — دیے گئے ہیں جن سے آپ CSS، مکمل HTML+CSS یا ہسٹری میں محفوظ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप Random VIP पर क्लिक करते हैं तो नए कलर्स, कलर एनिमेशन और विज़ुअल इफ़ेक्ट के साथ लाइव बॉक्स और CSS कोड दोनों तुरंत अपडेट हो जाते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Random VIP पर क्लिक करते हैं तो नए रंग, रंग एनिमेशन और दृश्य प्रभाव के साथ लाइव बॉक्स और CSS कोड दोनों तुरंत अद्यतन हो जाते हैं।",
    "Following workflow 3.1, tapping Random VIP picks fresh colors, a color animation, and a particle effect together while updating both the live preview and CSS output.",
    "ورک فلو 3.1 کے مطابق Random VIP دبانے سے نئے رنگ، اینی میشن اور ایفیکٹ کے ساتھ لائیو باکس اور CSS کوڈ فوری اپ ڈیٹ ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ स्लाइडर्स (Speed, Angle, Intensity, Size) मूव करने पर एनिमेशन की गति, दिशा या चमक लाइव प्रीव्यू के साथ-साथ कोड में भी तुरंत दिखती है.",
    "कार्यप्रवाह 3.2 के अनुसार स्लाइडर (Speed, Angle, Intensity, Size) बदलने पर एनिमेशन की गति, दिशा या प्रभाव लाइव प्रीव्यू के साथ-साथ कोड में भी तुरंत दिखाई देता है।",
    "Following workflow 3.2, moving Speed, Angle, Intensity, or Size sliders updates the live preview and CSS code immediately.",
    "ورک فلو 3.2 کے مطابق سلائیڈرز بدلنے سے اسپیڈ، زاویہ اور سائز لائیو پریویو اور کوڈ میں فوری نظر آتے ہیں۔"
  ],
  [
    "<strong>100 कलर एनिमेशन + 100 इफ़ेक्ट्स:</strong> Glow Pulse, Shimmer Flow, Rain, Snow, Stars, Petals, Bubbles और Sparks जैसे कई ऑप्शन.",
    "<strong>100 रंग एनिमेशन और 100 प्रभाव:</strong> Glow Pulse, Shimmer Flow, Rain, Snow, Stars, Petals, Bubbles और Sparks जैसे अनेक विकल्प।",
    "<strong>100 Color Animations &amp; 100 Effects:</strong> Includes Glow Pulse, Shimmer Flow, Rain, Snow, Stars, Petals, Bubbles, Sparks, and more.",
    "<strong>100 کلر اینی میشنز اور 100 ایفیکٹس:</strong> Glow Pulse، Shimmer Flow، Rain، Snow، Stars اور Bubbles شامل ہیں۔"
  ],
  [
    "<strong>Copy CSS और Full Copy:</strong> सिर्फ़ CSS रूल्स या पूरा HTML प्रीव्यू टेम्पलेट एक क्लिक में कॉपी करें.",
    "<strong>Copy CSS और Full Copy:</strong> केवल CSS नियम या संपूर्ण HTML पूर्वावलोकन कोड एक क्लिक में कॉपी करें।",
    "<strong>Copy CSS &amp; Full Copy:</strong> Copy CSS properties alone or grab a full standalone HTML preview document in one tap.",
    "<strong>Copy CSS اور Full Copy:</strong> صرف CSS کوڈ یا مکمل HTML کوڈ ایک کلک میں کاپی کریں۔"
  ],
  [
    "<strong>फ़ाइन-ट्यून स्लाइडर्स:</strong> Color Speed, Angle, Intensity और Effect Speed, Angle, Size से एग्ज़ैक्ट लुक सेट करें.",
    "<strong>सूक्ष्म समायोजन स्लाइडर:</strong> Color Speed, Angle, Intensity और Effect Speed, Angle, Size से सटीक रूप सेट करें।",
    "<strong>Fine-Tune Sliders:</strong> Adjust Color Speed, Angle, Intensity, and Effect Speed, Angle, and Size for exact control.",
    "<strong>سلائڈرز کنٹرول:</strong> Color Speed، Angle، Intensity اور Effect Speed، Angle، Size سے درست اسٹائل سیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Color ON और Effect ON स्विच को ज़रूरत के हिसाब से ऑन/ऑफ़ करके प्रीव्यू देखें.",
    "<strong>जाँच सूची 3.1:</strong> आवश्यकतानुसार Color ON और Effect ON स्विच ऑन/ऑफ़ करके पूर्वावलोकन देखें।",
    "<strong>Checklist 3.1:</strong> Toggle Color ON and Effect ON independently to test layered or standalone visuals.",
    "<strong>چیک لسٹ 3.1:</strong> ضرورت کے مطابق Color ON اور Effect ON آن/آف کر کے پریویو دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> अपनी वेबसाइट में डायरेक्ट पेस्ट करने के लिए Full Copy या Copy CSS बटन दबाएँ.",
    "<strong>जाँच सूची 3.2:</strong> अपनी वेबसाइट में सीधे पेस्ट करने के लिए Full Copy या Copy CSS बटन दबाएँ।",
    "<strong>Checklist 3.2:</strong> Use Copy CSS for stylesheets or Full Copy for a complete standalone HTML page.",
    "<strong>چیک لسٹ 3.2:</strong> اپنی ویب سائٹ میں استعمال کے لیے Full Copy یا Copy CSS بٹن دبا کر کوڈ کاپی کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> प्रोडक्शन CSS में सिर्फ़ वही एनिमेशन और इफ़ेक्ट ऑन रखें जो आपके पेज डिज़ाइन और स्पीड के लिए बेस्ट हो.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रोडक्शन CSS में केवल वही एनिमेशन और प्रभाव सक्रिय रखें जो आपके पृष्ठ डिज़ाइन और गति के लिए उपयुक्त हों।",
    "<strong>Best Practice:</strong> Keep only the animations and effects that fit your layout and motion goals when copying production CSS.",
    "<strong>بہترین طریقہ:</strong> صرف وہی اینی میشن یا ایفیکٹ منتخب رکھیں جو آپ کے ڈیزائن کے لیے بہترین ہو۔"
  ],
  [
    "4. Gradient Code History, फ़ुलस्क्रीन प्रीव्यू, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Gradient Code History, पूर्णस्क्रीन पूर्वावलोकन, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Gradient Code History, Fullscreen Preview, 30-Day Recovery, and Custom Backup",
    "4. Gradient Code History، فل اسکرین پریویو، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Gradient Code History</strong> बॉक्स में आपके सेव्ड ग्रेडिएंट कोड्स (200 रिकॉर्ड्स तक) कैरेक्टर्स, वर्ड्स और लाइन्स स्टैट्स के साथ दिखते हैं. हर कार्ड पर <strong>Code Copy</strong>, <strong>Preview</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. लाइव HTML टेस्टिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी चेक कर सकते हैं.",
    "नीचे <strong>Gradient Code History</strong> बॉक्स में आपके सहेजे गए ग्रेडिएंट कोड (200 रिकॉर्ड्स तक) अक्षर, शब्द और पंक्ति विवरण के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Code Copy</strong>, <strong>Preview</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। HTML परीक्षण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Gradient Code History</strong> storing up to 200 saved snippets with character, word, and line counts, plus <strong>Code Copy</strong>, <strong>Preview</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card — alongside <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> for live code previews.",
    "نیچے <strong>Gradient Code History</strong> باکس میں محفوظ کوڈز کے ساتھ <strong>Code Copy</strong>، <strong>Preview</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Gradient Code History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Gradient Code History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Gradient Code History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Gradient Code History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>फ़ुलस्क्रीन लाइव कोड प्रीव्यू:</strong> किसी भी सेव्ड ग्रेडिएंट का Preview दबाकर फ़ुल-स्क्रीन बैकग्राउंड और पार्टिकल्स देखें.",
    "<strong>पूर्णस्क्रीन लाइव कोड पूर्वावलोकन:</strong> किसी भी सहेजे गए ग्रेडिएंट का Preview दबाकर पूर्णस्क्रीन बैकग्राउंड और कण देखें।",
    "<strong>Fullscreen Live Code Preview:</strong> Tap Preview on any history item to view its full-screen gradient and animation.",
    "<strong>فل اسکرین لائیو پریویو:</strong> کسی بھی محفوظ گریڈینٹ کا Preview دبا کر فل اسکرین منظر دیکھیں۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Gradient Code History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Gradient Code History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Gradient Code History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Gradient Code History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी ग्रेडिएंट कोड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण ग्रेडिएंट कोड का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important gradient codes using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم گریڈینٹ کوڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, ग्रेडिएंट बॉक्स और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, ग्रेडिएंट बॉक्स और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, gradient box, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، گریڈینٹ باکس اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> हर डिज़ाइनर, ब्लॉगर और डेवलपर के लिए एक भरोसेमंद ग्रेडिएंट स्टूडियो है. अपने ग्रेडिएंट्स बनाएँ, प्रीव्यू देखें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> प्रत्येक डिज़ाइनर, ब्लॉगर और डेवलपर के लिए एक विश्वसनीय ग्रेडिएंट स्टूडियो है। ग्रेडिएंट बनाएँ, पूर्वावलोकन देखें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> is a dependable gradient studio for designers, bloggers, and developers — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Pro Gradient Generator PRO</strong> ہر ڈیزائنر، بلاگر اور ڈویلپر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन ग्रेडिएंट सूट:</strong> Linear/Radial/Repeating ग्रेडिएंट्स, 100 एनिमेशन, 100 इफ़ेक्ट्स, फ़ुलस्क्रीन प्रीव्यू, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन ग्रेडिएंट सूट:</strong> Linear/Radial/Repeating ग्रेडिएंट, 100 एनिमेशन, 100 प्रभाव, पूर्णस्क्रीन प्रीव्यू, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Gradient Suite:</strong> Linear/Radial/Repeating gradients, 100 animations, 100 effects, fullscreen preview, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون گریڈینٹ سوٹ:</strong> Linear/Radial/Repeating، 100 اینی میشنز، 100 ایفیکٹس، فل اسکرین پریویو، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> कोड कॉपी करने से पहले लाइव प्रीव्यू बॉक्स और स्लाइडर्स से कलर/एनिमेशन वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> कोड कॉपी करने से पहले लाइव प्रीव्यू बॉक्स और स्लाइडर से रंग/एनिमेशन सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Verify your live preview and slider settings before copying CSS or full HTML code.",
    "<strong>چیک لسٹ 6.1:</strong> کوڈ کاپی کرنے سے پہلے لائیو پریویو اور سلائیڈرز سے نتیجہ چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी ग्रेडिएंट कोड्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण ग्रेडिएंट कोड का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important gradient codes using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم گریڈینٹ کوڈز کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा अपनी डिज़ाइन ज़रूरत के हिसाब से ग्रेडिएंट और इफ़ेक्ट चुन कर कोड कॉपी करें और हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव अपनी डिज़ाइन आवश्यकता के अनुसार ग्रेडिएंट और प्रभाव चुनकर कोड कॉपी करें और इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always pick the right gradient and effect for your layout before copying code, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ اپنے ڈیزائن کے مطابق گریڈینٹ اور ایفیکٹ منتخب کر کے کوڈ کاپی کریں اور ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_grad_code_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_grad_code_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_grad_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_grad_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Gradient Code History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Gradient Code History!");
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
          a.download = "gradient_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_GradientGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Gradient Code History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_GradientGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Pro Gradient Generator PRO",
          backupType: "Gradient Code History",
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
            alert("Gradient Code History backup successfully imported and restored!");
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



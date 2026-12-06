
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
  try { idx = parseInt(localStorage.getItem("israr_agecalc_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_agecalc_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_agecalc_theme_idx", String(idx)); localStorage.setItem("israr_agecalc_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_agecalc_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_agecalc_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. AGE CALCULATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initAgeCalculatorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAgeCalculatorTool);
    return;
  }

  var __ageAudioCtx = null;
  function getAgeAudioCtx() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!__ageAudioCtx) __ageAudioCtx = new AC();
      if (__ageAudioCtx.state === "suspended") __ageAudioCtx.resume();
      return __ageAudioCtx;
    } catch (e) { return null; }
  }

  function playToneAt(ctx, freq, start, dur, type, vol) {
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(vol || 0.35, start + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(start);
    o.stop(start + dur + 0.02);
  }

  function playHappyBirthdayTone(id) {
    try {
      var ctx = getAgeAudioCtx();
      if (!ctx) return;
      var n = ctx.currentTime;
      var base = [
        [262,0],[262,0.25],[294,0.5],[262,0.75],[349,1.0],[330,1.35],
        [262,1.8],[262,2.05],[294,2.3],[262,2.55],[392,2.8],[349,3.15],
        [262,3.6],[262,3.85],[523,4.1],[440,4.45],[349,4.8],[330,5.15],[294,5.5]
      ];
      var style = parseInt(String(id || "1").replace(/\D/g, ""), 10) || 1;
      var speed = 0.85 + (style % 5) * 0.05;
      var types = ["sine", "triangle", "square", "sawtooth", "sine"];
      var typ = types[style % types.length];
      var transpose = [0, 2, -2, 5, 7, -5, 3, 4, -3, 12, 0, 2, -7, 5, 7, 0, -2, 3, 4, 12][(style - 1) % 20];
      var vol = 0.28 + (style % 4) * 0.04;
      base.forEach(function(pair) {
        var f = pair[0];
        var t = pair[1];
        var freq = f * Math.pow(2, transpose / 12);
        playToneAt(ctx, freq, n + t * speed, 0.28 * speed, typ, vol);
        if (style % 3 === 0) playToneAt(ctx, freq * 2, n + t * speed, 0.2 * speed, "sine", vol * 0.25);
      });
    } catch (e) {}
  }

  function playSelectedRingtone() {
    var sel = document.getElementById("ringtoneSelect");
    playHappyBirthdayTone((sel && sel.value) || "hb1");
  }

  var editingHistoryId = null;
  var __pendingCustomRingtone = null;
  var __pendingCustomName = null;
  var __previewAudio = null;
  var __alarmTimers = {};
  var __alarmRingTimer = null;
  var __customAlarmAudio = null;

  function stopAgeAlarmRing() {
    if (__alarmRingTimer) { clearInterval(__alarmRingTimer); __alarmRingTimer = null; }
    try { if (__customAlarmAudio) { __customAlarmAudio.pause(); __customAlarmAudio = null; } } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    window.__ageAlarmRinging = false;
  }

  function startAgeAlarmRing(item) {
    stopAgeAlarmRing();
    window.__ageAlarmRinging = true;
    var maxMs = Math.max(15000, (Number(item.ringDurationSec) || 120) * 1000);
    var msg = item.customMsg || item.text || ("Happy Birthday " + (item.name || "Guest") + "!");

    var speakMessage = function(callback) {
      var called = false;
      var done = function() { if (called) return; called = true; if (callback) callback(); };
      try {
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
          var u = new SpeechSynthesisUtterance(msg);
          u.lang = "en-IN";
          u.rate = 0.95;
          u.pitch = 1.05;
          u.volume = 1;
          u.onend = done;
          u.onerror = done;
          window.speechSynthesis.speak(u);
          setTimeout(done, 7000);
          return;
        }
      } catch (e) {}
      done();
    };

    var startRingAndVibrate = function() {
      if (!window.__ageAlarmRinging) return;
      var start = Date.now();
      var playOnce = function() {
        if (item.customRingtone) {
          try {
            __customAlarmAudio = new Audio(item.customRingtone);
            __customAlarmAudio.loop = true;
            __customAlarmAudio.volume = 1;
            __customAlarmAudio.play().catch(function() { playHappyBirthdayTone(item.ringtone || "hb1"); });
          } catch (e) { playHappyBirthdayTone(item.ringtone || "hb1"); }
        } else {
          playHappyBirthdayTone(item.ringtone || "hb1");
        }
      };
      playOnce();

      if (!item.customRingtone) {
        __alarmRingTimer = setInterval(function() {
          if (!window.__ageAlarmRinging || Date.now() - start > maxMs) { stopAgeAlarmRing(); return; }
          playHappyBirthdayTone(item.ringtone || "hb1");
        }, 5500);
      }
      setTimeout(function() { stopAgeAlarmRing(); }, maxMs);

      try {
        if (navigator.vibrate) {
          navigator.vibrate([500, 200, 500, 200, 800, 300, 500, 200, 500]);
          var vibInterval = setInterval(function() {
            if (!window.__ageAlarmRinging) { clearInterval(vibInterval); return; }
            try { navigator.vibrate([400, 150, 400, 150, 600]); } catch (e) {}
          }, 4000);
          setTimeout(function() { clearInterval(vibInterval); }, maxMs + 500);
        }
      } catch (e) {}
    };

    try {
      if ("Notification" in window && Notification.permission === "granted") {
        var n = new Notification("Birthday / Age Alarm", { body: msg, requireInteraction: true });
        n.onclick = function() { window.focus(); n.close(); };
      }
    } catch (e) {}

    speakMessage(startRingAndVibrate);
    try { setTimeout(function() { if (window.__ageAlarmRinging) alert("ALARM: " + msg); }, 900); } catch (e) {}
  }

  function scheduleAgeAlarm(item) {
    if (!item || !item.alarmTime || !item.reminderActive) return;
    var id = item.id;
    if (__alarmTimers[id]) { clearTimeout(__alarmTimers[id]); delete __alarmTimers[id]; }
    var delay = item.alarmTime - Date.now();
    if (delay <= 0) {
      if (!item.alarmFired) fireAgeAlarm(id);
      return;
    }
    if (delay > 2147483647) return;
    __alarmTimers[id] = setTimeout(function() { fireAgeAlarm(id); }, delay);
  }

  function fireAgeAlarm(id) {
    try {
      var list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]");
      var idx = list.findIndex(function(h) { return Number(h.id) === Number(id); });
      if (idx < 0) return;
      var item = list[idx];
      if (!item.reminderActive || item.alarmFired) return;
      item.alarmFired = true;
      list[idx] = item;
      history = list;
      localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
      startAgeAlarmRing(item);
      renderHist();
    } catch (e) {}
  }

  function rescheduleAllAgeAlarms() {
    try {
      var list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]");
      history = list;
      list.forEach(function(item) {
        if (item.reminderActive && item.alarmTime && !item.alarmFired) scheduleAgeAlarm(item);
      });
    } catch (e) {}
  }

  setInterval(function() {
    try {
      var list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]");
      var changed = false;
      list.forEach(function(item) {
        if (item.reminderActive && item.alarmTime && !item.alarmFired && item.alarmTime <= Date.now()) {
          item.alarmFired = true;
          changed = true;
          startAgeAlarmRing(item);
        }
      });
      if (changed) {
        history = list;
        localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
        renderHist();
      }
      document.querySelectorAll(".hist-alarm-cd[data-target]").forEach(function(el) {
        var t = parseInt(el.getAttribute("data-target"), 10);
        var left = t - Date.now();
        if (left <= 0) {
          el.textContent = "Ringing / Done";
          el.style.color = "#22c55e";
        } else {
          var d = Math.floor(left / 86400000);
          var h = Math.floor((left % 86400000) / 3600000);
          var m = Math.floor((left % 3600000) / 60000);
          var s = Math.floor((left % 60000) / 1000);
          el.textContent = d + "d " + h + "h " + m + "m " + s + "s";
          el.style.color = "#ff5364";
        }
      });
    } catch (e) {}
  }, 1000);

  function toDatetimeLocalValue(ms) {
    var d = new Date(ms);
    var pad = function(n) { return String(n).padStart(2, "0"); };
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  window.openEditModal = function(id, currentMsg, currentTone) {
    editingHistoryId = id;
    __pendingCustomRingtone = null;
    __pendingCustomName = null;
    var list = [];
    try { list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]"); } catch (e) {}
    if (Array.isArray(history) && history.length) list = history;
    var item = list.find(function(h) { return Number(h.id) === Number(id); }) || {};
    var label = document.getElementById("editDateLabel");
    if (label) label.textContent = (item.name || "") + " · DOB: " + (item.dob || "") + (item.ageString ? " · " + item.ageString : "");
    document.getElementById("editMsgInput").value = currentMsg || item.customMsg || ("Happy Birthday " + (item.name || "") + "!");
    var ringSel = document.getElementById("ringtoneSelect");
    if (ringSel) ringSel.value = currentTone || item.ringtone || "hb1";
    var dur = document.getElementById("editRingDuration");
    if (dur) dur.value = String(item.ringDurationSec || 120);

    var timeEl = document.getElementById("editAlarmTime");
    var base = (item.alarmTime && item.alarmTime > Date.now()) ? item.alarmTime : (Date.now() + 5 * 60 * 1000);
    timeEl.value = toDatetimeLocalValue(base);
    var info = document.getElementById("editRingtoneInfo");
    if (item.customRingtone) {
      __pendingCustomRingtone = item.customRingtone;
      __pendingCustomName = item.customRingtoneName || "Custom";
      if (info) info.textContent = "Custom: " + __pendingCustomName;
    } else if (info) {
      info.textContent = "Built-in: Happy Birthday Tone";
    }
    var fileEl = document.getElementById("editCustomFile");
    if (fileEl) fileEl.value = "";
    document.getElementById("editModal").style.display = "flex";
  };

  window.closeEditModal = function() {
    document.getElementById("editModal").style.display = "none";
    editingHistoryId = null;
    try { if (__previewAudio) { __previewAudio.pause(); __previewAudio = null; } } catch (e) {}
    try { renderHist(); } catch (e) {}
  };

  window.saveEditModal = function() {
    if (!editingHistoryId) { alert("Edit session missing."); return; }
    var newMsg = document.getElementById("editMsgInput").value.trim();
    var ringSel = document.getElementById("ringtoneSelect");
    var newTone = ringSel ? ringSel.value : "hb1";
    var timeVal = document.getElementById("editAlarmTime").value;
    var ringDurationSec = Number(document.getElementById("editRingDuration").value) || 120;
    if (!newMsg) { alert("Message likho"); return; }
    if (!timeVal) { alert("Alarm time set karo"); return; }
    var ts = new Date(timeVal).getTime();
    if (isNaN(ts)) { alert("Invalid time."); return; }
    if (ts < Date.now() + 5000) { alert("Future time lagao (kam se kam 5 sec baad)."); return; }

    var list = [];
    try { list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]"); } catch (e) {}
    if (Array.isArray(history) && history.length) list = history;
    var idx = list.findIndex(function(h) { return Number(h.id) === Number(editingHistoryId); });
    if (idx === -1) { window.closeEditModal(); return; }

    list[idx].customMsg = newMsg.slice(0, 500);
    list[idx].ringtone = newTone;
    list[idx].alarmTime = ts;
    list[idx].reminderActive = true;
    list[idx].alarmFired = false;
    list[idx].ringDurationSec = ringDurationSec;
    list[idx].customRingtone = __pendingCustomRingtone || null;
    list[idx].customRingtoneName = __pendingCustomName || null;
    try {
      localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
    } catch (e) {
      list[idx].customRingtone = null;
      localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
    }
    history = list;
    stopAgeAlarmRing();
    scheduleAgeAlarm(list[idx]);
    if ("Notification" in window && Notification.permission === "default") Notification.requestPermission();
    renderHist();
    alert("Alarm set!");
    window.closeEditModal();
  };

  var playB = document.getElementById("playBuiltinBtn");
  if (playB) playB.onclick = function() { playSelectedRingtone(); };
  var playC = document.getElementById("playCustomBtn");
  if (playC) playC.onclick = function() {
    if (!__pendingCustomRingtone) { alert("Pehle custom file choose karo"); return; }
    try {
      if (__previewAudio) __previewAudio.pause();
      __previewAudio = new Audio(__pendingCustomRingtone);
      __previewAudio.play();
    } catch (e) {}
  };
  var clearC = document.getElementById("clearCustomBtn");
  if (clearC) clearC.onclick = function() {
    __pendingCustomRingtone = null;
    __pendingCustomName = null;
    var f = document.getElementById("editCustomFile");
    if (f) f.value = "";
    var info = document.getElementById("editRingtoneInfo");
    if (info) info.textContent = "Built-in: Happy Birthday Tone";
  };
  var fileEl = document.getElementById("editCustomFile");
  if (fileEl) fileEl.onchange = function() {
    var f = fileEl.files && fileEl.files[0];
    if (!f) return;
    if (f.size > 2.5 * 1024 * 1024) { alert("Max ~2.5 MB"); fileEl.value = ""; return; }
    var reader = new FileReader();
    reader.onload = function() {
      __pendingCustomRingtone = reader.result;
      __pendingCustomName = f.name;
      var info = document.getElementById("editRingtoneInfo");
      if (info) info.textContent = "Custom: " + f.name;
    };
    reader.readAsDataURL(f);
  };
  setTimeout(rescheduleAllAgeAlarms, 900);

  var daySelect = document.getElementById("daySelect");
  for (var i = 1; i <= 31; i++) {
    var o = document.createElement("option");
    o.value = i;
    o.textContent = i;
    if (i === 1) o.selected = true;
    daySelect.appendChild(o);
  }
  var monthSelect = document.getElementById("monthSelect");
  var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  months.forEach(function(m, idxM) {
    var om = document.createElement("option");
    om.value = idxM;
    om.textContent = m;
    if (idxM === 0) om.selected = true;
    monthSelect.appendChild(om);
  });
  var yearSelect = document.getElementById("yearSelect");
  for (var y = new Date().getFullYear(); y >= new Date().getFullYear() - 121; y--) {
    var oy = document.createElement("option");
    oy.value = y;
    oy.textContent = y;
    if (y === 1992) oy.selected = true;
    yearSelect.appendChild(oy);
  }

  function detectNameProfile(rawName) {
    var clean = String(rawName || "").trim();
    var isGuest = !clean || clean.toLowerCase() === "guest" || clean.toLowerCase() === "user";
    var parts = clean.split(/\s+/).filter(Boolean);
    var firstWord = parts[0] || "Guest";
    var displayName = isGuest ? "Guest" : clean;
    var low = clean.toLowerCase();

    if (isGuest) {
      return {
        isGuest: true,
        displayName: "Guest",
        firstWord: "Guest",
        community: "guest",
        gender: "neutral"
      };
    }

    var muslimFemale = /\b(sabina|shabana|sana|zoya|ayesha|aisha|fatima|ruksana|rubina|farhana|shahnaz|parveen|salma|saima|nazia|hina|amna|amina|zainab|maryam|hafsa|khadija|sania|mahira|alisha|aqsa|bushra|fiza|gulshan|heena|iqra|jasmin|jasmine|mehreen|nadia|nikhat|noor|rabia|reshma|saba|sadia|shazia|tabassum|yasmin|zarina|zehra|rubi|ruby|shama|parvin|gulnaz|afroz|farida|taslima|nasreen|shabnam|munni|rehana|arifa|suraiya|uzma|misbah|sidra|sumaiya|huda|iffat|arzoo|kausar|tahira)\b/i;
    var muslimMale = /\b(israr|ahmad|ahmed|umar|omar|ali|hassan|hasan|hussain|husain|imran|irfan|salman|farhan|rizwan|zishan|zeeshan|tariq|sohail|saif|adil|arshad|asif|bilal|danish|faizan|faisal|hamza|junaid|kamran|kashif|mazhar|moin|muhammad|mohammad|mustafa|nadeem|naeem|qasim|rashid|shahid|shakil|shoaib|sufiyan|usman|waqar|yusuf|zaid|zubair|akbar|anwar|azhar|bashir|dawood|firoz|haider|ikram|javed|khaled|khalid|mahmood|mansoor|mubarak|munir|noman|rafiq|raihan|sajid|samir|sameer|shafiq|sultan|tanveer|waseem|yasir|zafar|arman|irshad|ajmal|afzal|akram|aslam|habib|hamid|idris|ilyas|iqbal|karim|majid|maqbool|mehboob|mirza|murtaza|nawaz|parvez|pervez|qadir|rafi|rahman|rauf|salim|sarfaraz|shadab|shamim|sharif|tabrez|tahir|wahid|yaqoob|yunus)\b/i;
    var hinduFemale = /\b(priya|pooja|puja|neha|anjali|kavita|sunita|anita|rekha|suman|meena|seema|jyoti|divya|sneha|swati|nidhi|ritu|monika|sonia|aarti|arti|bharti|deepika|gauri|kajal|komal|mansi|nisha|payal|pallavi|radha|rani|rashmi|shilpa|shruti|simran|tanvi|tanya|usha|vandana|varsha|vidya|yogita|mamta|alka|archana|asha|babita|beena|bina|chitra|dimple|geeta|gita|harsha|heetal|indira|jaya|kalpana|kanchan|karishma|kiran|kriti|lata|madhu|madhuri|malini|manisha|megha|minakshi|meenakshi|nandini|nikita|parul|pratibha|preeti|priti|rachna|rakhi|reena|rina|rohini|ruchi|rupa|sapna|sarita|savita|shanti|sheetal|shweta|snehal|sonal|sudha|sushma|trisha|vaishali|veena|vidhi)\b/i;
    var hinduMale = /\b(rahul|rohit|amit|sumit|ankit|vikas|vikram|aman|ajay|vijay|sanjay|manoj|rajesh|ramesh|suresh|mahesh|dinesh|naresh|mukesh|rakesh|ashok|deepak|pradeep|sandeep|vivek|abhishek|akash|arjun|arun|ashish|avinash|ayush|bhavesh|chetan|chirag|dev|devendra|dhiraj|dhruv|gaurav|girish|harish|harsh|hemant|hitesh|ishaan|ishan|jagdish|jatin|jitendra|kapil|karan|kartik|kaushal|kishor|kishore|krishna|kuldeep|lalit|madhav|mahendra|manish|mayank|mohan|mohit|narendra|naveen|neeraj|nikhil|nilesh|nitin|pankaj|parag|param|pawan|prakash|pranav|prashant|pravin|praveen|prem|punit|puneet|raghav|raj|rajan|rajeev|rajendra|ravi|ravindra|rishabh|ritesh|rohan|sachin|sagar|sahil|sanjeev|santosh|satish|saurabh|shailesh|shankar|sharad|shiv|shivam|shubham|siddharth|subhash|sudhir|sumeet|sunil|surya|sushil|tarun|tushar|uday|ujjwal|umesh|uttam|vaibhav|varun|vinay|vineet|vinod|vishal|yash|yogesh)\b/i;

    var community = "general";
    if (muslimFemale.test(low) || muslimMale.test(low) || /(khan|shaikh|sheikh|ansari|qureshi|siddiqui|mirza|pathan|syed|rizvi|farooqui|baig|beg)\b/i.test(low)) {
      community = "muslim";
    } else if (hinduFemale.test(low) || hinduMale.test(low) || /(sharma|verma|gupta|yadav|singh|patel|mishra|tiwari|pandey|dubey|chauhan|rathore|joshi|kumar|rajput|kulkarni|nair|reddy|rao|trivedi|bhatt|acharya|agarwal|agrawal|khandelwal|malhotra|kapoor|khanna|mehta|shah|desai|iyer|menon|pillai|shetty|hegde|kamat|chatterjee|banerjee|mukherjee|sen|das|bose|roy)\b/i.test(low)) {
      community = "hindu";
    }

    var gender = "male";
    if (muslimFemale.test(low) || hinduFemale.test(low) || /(begum|khatoon|bano|devi|kumari|bai)$/i.test(low)) {
      gender = "female";
    } else if (muslimMale.test(low) || hinduMale.test(low) || /(kumar|singh|sharma|verma|gupta|yadav|khan|ansari|ali|umar|israr|ahmad|ahmed)$/i.test(low)) {
      gender = "male";
    }

    return {
      isGuest: false,
      displayName: displayName,
      firstWord: firstWord,
      community: community,
      gender: gender
    };
  }

  function getGreetingAndRelation(age, prof) {
    if (prof.isGuest) {
      return { greeting: "", rel: "aapko" };
    }
    var who = prof.firstWord;
    var rel = who;
    var greeting = "Namaste " + who + "!";

    if (prof.community === "muslim") {
      if (age <= 12) {
        rel = prof.gender === "female" ? ("nanhi bitiya " + who) : ("pyare bete " + who);
        greeting = "Assalamu Alaikum, " + (prof.gender === "female" ? ("bitiya " + who) : ("beta " + who)) + "!";
      } else if (age <= 19) {
        rel = prof.gender === "female" ? ("bitiya " + who) : (who + " bhai");
        greeting = "Assalamu Alaikum, " + (prof.gender === "female" ? ("bitiya " + who) : (who + " bhai")) + "!";
      } else if (age <= 39) {
        rel = prof.gender === "female" ? (who + " behan") : (who + " bhai");
        greeting = "Assalamu Alaikum " + (prof.gender === "female" ? (who + " behan") : (who + " bhai")) + "!";
      } else if (age <= 59) {
        rel = prof.gender === "female" ? ("amma/badi behan " + who) : (who + " bhai/chacha");
        greeting = "Assalamu Alaikum " + (prof.gender === "female" ? ("amma " + who) : (who + " bhai")) + "!";
      } else {
        rel = prof.gender === "female" ? ("dadi/nani amma " + who) : ("buzurg/dada " + who);
        greeting = "Assalamu Alaikum " + (prof.gender === "female" ? ("dadi/nani amma " + who) : ("dada/buzurg " + who)) + "!";
      }
    } else if (prof.community === "hindu") {
      if (age <= 12) {
        rel = prof.gender === "female" ? ("pyari beti " + who) : ("pyare bete " + who);
        greeting = "Namaste " + (prof.gender === "female" ? ("beti " + who) : ("beta " + who)) + "!";
      } else if (age <= 19) {
        rel = prof.gender === "female" ? ("beti/behen " + who) : (who + " bhai");
        greeting = "Namaste " + (prof.gender === "female" ? ("beti " + who) : (who + " bhai")) + "!";
      } else if (age <= 39) {
        rel = prof.gender === "female" ? (who + " behen") : (who + " bhai");
        greeting = "Namaskar " + (prof.gender === "female" ? (who + " behen") : (who + " bhai")) + "!";
      } else if (age <= 59) {
        rel = prof.gender === "female" ? ("maa/didi " + who) : (who + " ji");
        greeting = "Namaskar " + (prof.gender === "female" ? ("maa/didi " + who) : (who + " ji")) + "!";
      } else {
        rel = prof.gender === "female" ? ("dadi/nani maa " + who) : ("dada/buzurg " + who);
        greeting = "Pranam / Namaskar " + (prof.gender === "female" ? ("dadi/nani maa " + who) : ("dada ji " + who)) + "!";
      }
    } else {
      if (age <= 12) {
        rel = prof.gender === "female" ? ("pyari beti " + who) : ("pyare bete " + who);
        greeting = "Namaste " + who + "!";
      } else if (age <= 19) {
        rel = prof.gender === "female" ? ("behen " + who) : (who + " bhai");
        greeting = "Namaste " + who + "!";
      } else if (age <= 39) {
        rel = prof.gender === "female" ? (who + " behen") : (who + " bhai");
        greeting = "Namaste " + who + "!";
      } else {
        rel = who + " ji";
        greeting = "Namaskar " + who + " ji!";
      }
    }
    return { greeting: greeting, rel: rel };
  }

  function guideData(age) {
    var a = Math.max(0, Math.min(120, Number(age) || 0));
    var nameInp = document.getElementById("nameInput");
    var prof = detectNameProfile(nameInp ? nameInp.value : "Guest");
    var gr = getGreetingAndRelation(a, prof);

    var specificFocusByAge = [
      "abhi chhoti umar hai, isliye maa-baap ki dekhbhal, achhi neend aur saaf-safai par sabse zyada dhyan dena chahiye.",
      "har nayi cheez seekhne, bolne aur achhi aadat dalne ka waqt hai.",
      "khel-kood ke saath rangon, ginti aur achhe sanskar seekhne chahiye.",
      "school ki shuruaat, samay par sona aur ghar ka poshtik khana zaroori hai.",
      "padhai mein dil lagana, sach bolna aur bade-buzurgon ki baat manna seekhna chahiye.",
      "rozana homework poora karna, bahar khelna aur mobile-TV se door rehna chahiye.",
      "kitabein padhne, achhe dost banane aur sharir ko mazboot rakhne ka waqt hai.",
      "apni daily routine (subah jaldi uthna aur waqt par padhna) pakki karni chahiye.",
      "school ki padhai ke saath drawing, sports ya kisi achhi kala mein hissa lena chahiye.",
      "10 saal ki is umar mein samajhdari, anushasan aur ghar ke chhote kaamon mein madad karni chahiye."
    ];
    var yearNote = specificFocusByAge[a % specificFocusByAge.length];

    var worshipDo = "";
    if (prof.community === "muslim") {
      worshipDo = "Subah fajr ke waqt uth kar wuzu karein, paanch waqt ki namaz aur Quran ki tilawat karein.";
    } else if (prof.community === "hindu") {
      worshipDo = "Subah snan ke baad mandir mein diya jala kar puja-path, prarthana aur dhyan karein.";
    } else {
      worshipDo = "Subah jaldi uth kar apni aastha ke mutabik puja-path ya namaz/ibadat zaroor karein.";
    }

    var doList = "";
    var dontList = "";
    var scheduleText = "";
    var familyText = "";
    var titleStr = "";

    if (a <= 12) {
      titleStr = a + " Saal Ki Umar Ka Complete Guide" + (prof.isGuest ? "" : (" – " + prof.displayName));
      scheduleText = "Subah 6:00 baje uthna chahiye aur raat 9:00 baje tak so jana chahiye. " + worshipDo;
      doList = "Kya Karna Chahiye: " + a + " saal ki is umar mein " + yearNote + " Rozana doodh, phal, hari sabzi aur ghar ka taaza khana khayein aur shaam ko 1 ghanta bahar khel-kood ya exercise karein.";
      dontList = "Kya Nahi Karna Chahiye: Der raat tak mobile ya TV na dekhein, junk food aur cold drink se bachein, aur kabhi jhooth ya zidd na karein.";
      familyText = "Ghar mein maa-baap, bhai-behan aur rishtedaron ka adab karein.";
    } else if (a <= 19) {
      titleStr = a + " Saal Ki Umar Ka Complete Guide" + (prof.isGuest ? "" : (" – " + prof.displayName));
      scheduleText = "Subah 5:30 baje uthna chahiye aur raat 10:00 baje tak so jana chahiye. " + worshipDo;
      doList = "Kya Karna Chahiye: " + a + " saal ki is umar mein " + yearNote + " Padhai ke saath koi naya hunar (skill) seekhein, rozana 35 minute exercise ya running karein aur santulit diet lein.";
      dontList = "Kya Nahi Karna Chahiye: Galat sangat, nasha, fuzool mobile scrolling aur aalas bilkul na karein, aur dieting ke naam par bhukhe na rahein.";
      familyText = "Maa-baap ki baat maanein aur rishtedaron ke saath achha bartav rakhein.";
    } else if (a <= 39) {
      titleStr = a + " Saal Ki Umar Ka Complete Guide" + (prof.isGuest ? "" : (" – " + prof.displayName));
      scheduleText = "Subah 5:00 se 6:00 baje ke beech uthna chahiye aur raat 10:30 baje tak so jana chahiye. " + worshipDo;
      doList = "Kya Karna Chahiye: " + a + " saal ki is umar mein " + yearNote + " Mehnat se apna kaam-kaaj ya naukri sambhalein, ghar-parivar aur bachhon ki parvarish ka poora khayal rakhein, aur rozana 30-40 minute walk ya exercise karein.";
      dontList = "Kya Nahi Karna Chahiye: Bahar ka tala-bhuna aur zyada cheeni-namak wala khana na khayein, gussa ya tension na palein, aur kamai ko fuzool kharch na karein.";
      familyText = "Apni rishtedari nibhayein, sabke sukh-dukh mein shaamil hon aur ghar mein mohabbat banaye rakhein.";
    } else if (a <= 59) {
      titleStr = a + " Saal Ki Umar Ka Complete Guide" + (prof.isGuest ? "" : (" – " + prof.displayName));
      scheduleText = "Subah 5:00 baje uthna chahiye aur raat 10:00 baje tak so jana chahiye. " + worshipDo;
      doList = "Kya Karna Chahiye: " + a + " saal ki is umar mein " + yearNote + " Kaam ke saath bachhon ke aage ke faislon aur parivar ki zimmedariyon ko samajhdari se sambhalein, subah brisk walk aur halka poshtik khana lein.";
      dontList = "Kya Nahi Karna Chahiye: Zyada bhag-daud ya bhari tension na lein, doctor ki salah ke bina dawai na chhoden, aur chhoti baaton par narazgi na rakhein.";
      familyText = "Rishtedariyon ko mazboot rakhein aur ghar ke chhote-badon ko sahi rasta dikhayein.";
    } else {
      titleStr = a + " Saal Ki Umar Ka Complete Guide" + (prof.isGuest ? "" : (" – " + prof.displayName));
      scheduleText = "Subah 5:30 baje uthna chahiye aur raat 9:30 baje tak so jana chahiye. " + worshipDo;
      doList = "Kya Karna Chahiye: " + a + " saal ki is umar mein " + yearNote + " Ab ghar par sukoon se rahein, aaram karein, narm aur halka khana khayein, aangan ya chhat par halki walk karein aur bachhon ko apni duaon se sambhalein.";
      dontList = "Kya Nahi Karna Chahiye: Zyada mehnat ya bhaag-daud wale kaam na karein, thanda ya bhari khana na khayein, aur akelapan mehsoos na karein.";
      familyText = "Parivar aur rishtedaron ke saath pyar, dua aur khair-khwahi banaye rakhein.";
    }

    var prefix = prof.isGuest
      ? ("Umar " + a + " saal ke hisab se yeh poori jankari hai: ")
      : (gr.greeting + " " + gr.rel.charAt(0).toUpperCase() + gr.rel.slice(1) + " ki umar ab " + a + " saal hai: ");

    var fullBody = prefix + scheduleText + " " + doList + " " + dontList + " " + familyText;
    var wArr = fullBody.trim().split(/\s+/).filter(Boolean);
    if (wArr.length > 205) {
      fullBody = wArr.slice(0, 198).join(" ") + ".";
    }

    return {
      title: titleStr,
      text: fullBody
    };
  }
  var LIFE_MILESTONES = [
    { years: 20, name: "China Anniversary" },
    { years: 25, name: "Silver Jubilee" },
    { years: 30, name: "Pearl Anniversary" },
    { years: 35, name: "Coral Anniversary" },
    { years: 40, name: "Ruby Anniversary" },
    { years: 45, name: "Sapphire Anniversary" },
    { years: 50, name: "Golden Jubilee" },
    { years: 55, name: "Emerald Anniversary" },
    { years: 60, name: "Diamond Jubilee" },
    { years: 65, name: "Blue Sapphire Anniversary" },
    { years: 70, name: "Platinum Jubilee" },
    { years: 75, name: "Diamond Jubilee" },
    { years: 80, name: "Oak Anniversary" },
    { years: 85, name: "Wine Anniversary" },
    { years: 90, name: "Granite Anniversary" },
    { years: 100, name: "Centenary" }
  ];

  function formatMsCountdown(ms) {
    if (ms <= 0) return "Reached ✓";
    var s = Math.floor(ms / 1000);
    var d = Math.floor(s / 86400);
    var h = Math.floor((s % 86400) / 3600);
    var m = Math.floor((s % 3600) / 60);
    var sec = s % 60;
    return d + "d " + h + "h " + m + "m " + sec + "s";
  }

  var __msTimer = null;
  function renderMilestones(data) {
    var section = document.getElementById("milestoneSection");
    var grid = document.getElementById("milestoneGrid");
    if (!section || !grid || !data) return;
    section.style.display = "block";
    grid.innerHTML = "";
    var now = Date.now();
    var dob = new Date(data.dobMs);
    LIFE_MILESTONES.forEach(function(ms) {
      var target = new Date(dob.getFullYear() + ms.years, dob.getMonth(), dob.getDate());
      var targetMs = target.getTime();
      var reached = now >= targetMs || data.years >= ms.years;
      var box = document.createElement("div");
      box.className = "ms-box" + (reached ? " reached" : "");
      var dateStr = target.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      box.innerHTML =
        '<div class="ms-left">' +
          '<div class="ms-years">' + ms.years + " Years</div>" +
          '<div class="ms-name">' + escapeHtml(ms.name) + "</div>" +
        "</div>" +
        '<div class="ms-right">' +
          '<div class="ms-status">' + (reached ? "Milestone complete" : "Upcoming") + "</div>" +
          '<div class="ms-cd" data-target="' + targetMs + '">' + formatMsCountdown(targetMs - now) + "</div>" +
          '<div class="ms-date">Date: ' + dateStr + "</div>" +
        "</div>";
      grid.appendChild(box);
    });
    if (__msTimer) clearInterval(__msTimer);
    __msTimer = setInterval(function() {
      var n = Date.now();
      grid.querySelectorAll(".ms-cd").forEach(function(el) {
        var t = Number(el.dataset.target);
        el.textContent = formatMsCountdown(t - n);
        var parent = el.closest(".ms-box");
        if (parent && t - n <= 0) parent.classList.add("reached");
      });
    }, 1000);
  }

  function calculate(dobStr) {
    var N;
    if (dobStr) {
      var parts = dobStr.split("/").map(Number);
      N = new Date(parts[2], parts[1] - 1, parts[0]);
    } else {
      N = new Date(parseInt(yearSelect.value, 10), parseInt(monthSelect.value, 10), parseInt(daySelect.value, 10));
    }
    if (isNaN(N.getTime())) { alert("Invalid date"); return null; }
    var now = new Date();
    if (N > now) { alert("DOB cannot be in the future"); return null; }

    var years = now.getFullYear() - N.getFullYear();
    var monthsDiff = now.getMonth() - N.getMonth();
    var daysDiff = now.getDate() - N.getDate();
    if (daysDiff < 0) {
      monthsDiff--;
      daysDiff += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (monthsDiff < 0) {
      years--;
      monthsDiff += 12;
    }
    var totalDays = Math.floor((now - N) / 86400000);
    var nextBD = new Date(now.getFullYear(), N.getMonth(), N.getDate());
    if (now > nextBD) nextBD.setFullYear(now.getFullYear() + 1);
    var nextDays = Math.ceil((nextBD - now) / 86400000);

    return {
      name: document.getElementById("nameInput").value.trim() || "User",
      dob: N.toLocaleDateString("en-GB"),
      dobMs: N.getTime(),
      years: years,
      monthsDiff: monthsDiff,
      daysDiff: daysDiff,
      ageString: years + " years, " + monthsDiff + " months, " + daysDiff + " days",
      totalMonths: years * 12 + monthsDiff,
      totalWeeks: Math.floor(totalDays / 7),
      totalDays: totalDays,
      totalHours: totalDays * 24,
      totalMinutes: totalDays * 24 * 60,
      totalSeconds: totalDays * 24 * 60 * 60,
      nextBirthday: nextDays + " days",
      nextBDMs: nextBD.getTime(),
      guide: guideData(years)
    };
  }

  function openAgeInfoPage(item) {
    var page = document.getElementById("ageInfoPage");
    if (!page) {
      page = document.createElement("div");
      page.id = "ageInfoPage";
      page.className = "info-page-wrap";
      page.innerHTML =
        '<div class="info-page-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<h3 style="margin:0;font-size:15px;"><i class="fas fa-info-circle"></i> Age Info</h3>' +
            '<button type="button" class="sec-btn" id="ageInfoClose" style="width:auto;padding:0 12px;">Close</button>' +
          '</div>' +
          '<div id="ageInfoBody" style="font-size:12.5px;line-height:1.65;"></div>' +
        '</div>';
      document.body.appendChild(page);
      document.getElementById("ageInfoClose").onclick = function() { page.style.display = "none"; };
      page.addEventListener("click", function(e) { if (e.target === page) page.style.display = "none"; });
    }
    document.getElementById("ageInfoBody").innerHTML =
      "<div><b>Name:</b> " + escapeHtml(item.name || "") + "</div>" +
      '<div style="margin-top:6px;"><b>Date of Birth:</b> ' + escapeHtml(item.dob || "") + "</div>" +
      '<div style="margin-top:6px;"><b>Age:</b> ' + escapeHtml(item.ageString || item.text || "") + "</div>" +
      '<div style="margin-top:6px;"><b>Saved:</b> ' + escapeHtml(new Date(item.timestamp || Date.now()).toLocaleString()) + "</div>" +
      (item.guideTitle ? '<div class="age-glow-msg" style="margin-top:12px;"><h4>' + escapeHtml(item.guideTitle) + "</h4><p>" + escapeHtml(item.guideText || "") + "</p></div>" : "");
    page.style.display = "flex";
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

  var history = [];
  var recoveryTrash = [];
  window.getAgeHistory = function() { return history; };
  window.setAgeHistory = function(h) { history = h; };

  function loadStorage() {
    try {
      var savedHist = localStorage.getItem("israr_agecalc_history_v3");
      history = savedHist ? JSON.parse(savedHist) : [];
      if (!Array.isArray(history)) history = [];
      var savedTrash = localStorage.getItem("israr_agecalc_recovery_v3");
      recoveryTrash = savedTrash ? JSON.parse(savedTrash) : [];
      if (!Array.isArray(recoveryTrash)) recoveryTrash = [];
    } catch (e) {
      history = [];
      recoveryTrash = [];
    }
  }
  loadStorage();

  function saveHist(name, dob, text, data) {
    loadStorage();
    if (history.length > 0 && history[0].name === name && history[0].dob === dob) {
      history.shift();
    }
    var nextBDMs = (data && data.nextBDMs) ? data.nextBDMs : null;
    if (!nextBDMs && data && data.dobMs) {
      var dobDate = new Date(data.dobMs);
      var now = new Date();
      var nextBD = new Date(now.getFullYear(), dobDate.getMonth(), dobDate.getDate());
      if (now > nextBD) nextBD.setFullYear(now.getFullYear() + 1);
      nextBDMs = nextBD.getTime();
    }
    var e = {
      id: Date.now(),
      name: name,
      dob: dob,
      text: text,
      timestamp: new Date().toISOString(),
      customMsg: "Happy Birthday " + (name || "Guest") + "!",
      ageString: data ? data.ageString : "",
      years: data ? data.years : 0,
      guideTitle: data && data.guide ? data.guide.title : "",
      guideText: data && data.guide ? data.guide.text : "",
      dobMs: data ? data.dobMs : null,
      nextBDMs: nextBDMs,
      reminderActive: true,
      alarmTime: nextBDMs,
      alarmFired: false,
      ringtone: "hb1",
      ringDurationSec: 120
    };
    history.unshift(e);
    if (history.length > 200) history.pop();
    localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(history));
    scheduleAgeAlarm(e);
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

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function loadHist() {
    loadStorage();
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    historyList = document.getElementById("history-list");
    historyCount = document.getElementById("history-count");
    historySearch = document.getElementById("history-search");
    deleteAllBtn = document.getElementById("delete-all-btn");
    if (!historyList) return;
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = ((historySearch && historySearch.value) || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.name || "").toLowerCase().includes(searchTerm) ||
             String(item.dob || "").includes(searchTerm) ||
             (item.customMsg && String(item.customMsg).toLowerCase().includes(searchTerm));
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var lineText = item.name + " (DOB: " + item.dob + ")" + (item.customMsg ? " - " + item.customMsg : "");
      var highlightedText = highlightSearchTerm(lineText, searchTerm);
      var isAlarmOn = !!(item.reminderActive && item.alarmTime && !item.alarmFired);
      var secondLine = item.ageString || "";
      if (isAlarmOn) {
        secondLine += (secondLine ? " · " : "") + '<span class="hist-alarm-cd" data-target="' + item.alarmTime + '" style="color:#ff5364;font-weight:700;">--</span>';
      } else if (item.alarmFired) {
        secondLine += (secondLine ? " · " : "") + '<span style="color:#22c55e;font-weight:700;">Alarm Done</span>';
      }

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;min-width:0;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + '</div>' +
            '<div class="hist-time-line">' + secondLine + '</div>' +
          '</div>' +
          '<div class="hist-alarm-toggle-wrap" title="Alarm ON/OFF">' +
            '<label>Alarm</label>' +
            '<label class="hist-toggle">' +
              '<input type="checkbox" class="hist-alarm-toggle" data-id="' + item.id + '" ' + (isAlarmOn ? "checked" : "") + '>' +
              '<span class="hist-toggle-slider"></span>' +
            '</label>' +
          '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-edit>Edit</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn" data-info>Info</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        document.getElementById("nameInput").value = item.name;
        var parts = String(item.dob || "").split(/[\/-]/).map(Number);
        if (parts[0] && parts[1] && parts[2]) {
          daySelect.value = parts[0];
          monthSelect.value = parts[1] - 1;
          yearSelect.value = parts[2];
        }
        doCalc(item.dob);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-edit]").addEventListener("click", function(e) {
        e.stopPropagation();
        window.openEditModal(item.id, item.customMsg || "", item.ringtone || "hb1");
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var shareUrl = window.location.href.split("#")[0].split("?")[0];
        var txt = item.text || (item.name + " - " + item.ageString);
        if (navigator.share) {
          navigator.share({ title: "Age Result – " + item.name, text: txt, url: shareUrl }).catch(function() {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(shareUrl).catch(function() {});
          alert("Share link copied!");
        }
      });

      div.querySelector("[data-info]").addEventListener("click", function(e) {
        e.stopPropagation();
        openAgeInfoPage(item);
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_agecalc_recovery_v3", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(history));
          renderHist();
        }
      });

      var toggleEl = div.querySelector(".hist-alarm-toggle");
      if (toggleEl) {
        toggleEl.addEventListener("click", function(e) { e.stopPropagation(); });
        toggleEl.addEventListener("change", function(e) {
          e.stopPropagation();
          var checked = toggleEl.checked;
          var list = [];
          try { list = JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]"); } catch (err) {}
          var idx = list.findIndex(function(h) { return Number(h.id) === Number(item.id); });
          if (idx < 0) return;
          if (checked) {
            var nextBDMs = list[idx].nextBDMs || list[idx].alarmTime;
            if (!nextBDMs || nextBDMs <= Date.now()) {
              var parts = String(list[idx].dob || "").split(/[\/-]/).map(Number);
              if (parts.length >= 3) {
                var now = new Date();
                var nextBD = new Date(now.getFullYear(), parts[1] - 1, parts[0]);
                if (now > nextBD) nextBD.setFullYear(now.getFullYear() + 1);
                nextBDMs = nextBD.getTime();
              } else {
                nextBDMs = Date.now() + 365 * 24 * 60 * 60 * 1000;
              }
            }
            list[idx].reminderActive = true;
            list[idx].alarmTime = nextBDMs;
            list[idx].alarmFired = false;
            list[idx].nextBDMs = nextBDMs;
            localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
            history = list;
            scheduleAgeAlarm(list[idx]);
            renderHist();
          } else {
            list[idx].reminderActive = false;
            list[idx].alarmFired = false;
            if (__alarmTimers[list[idx].id]) { clearTimeout(__alarmTimers[list[idx].id]); delete __alarmTimers[list[idx].id]; }
            stopAgeAlarmRing();
            localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(list));
            history = list;
            renderHist();
          }
        });
      }

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });

  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Age Calculation History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_agecalc_recovery_v3", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_agecalc_history_v3");
        renderHist();
      }
    );
  });

  loadHist();

  var generateBtn = document.getElementById("generateBtn");
  var loaderCont = document.getElementById("loaderCont");
  var loaderNum = document.getElementById("loaderNum");
  var resultsArea = document.getElementById("resultsArea");
  var resultName = document.getElementById("resultName");
  var rAge = document.getElementById("rAge");
  var rMonths = document.getElementById("rMonths");
  var rWeeks = document.getElementById("rWeeks");
  var rDays = document.getElementById("rDays");
  var rHours = document.getElementById("rHours");
  var rMins = document.getElementById("rMins");
  var rSecs = document.getElementById("rSecs");
  var rNext = document.getElementById("rNext");
  var guideBox = document.getElementById("guideBox");
  var __ageLiveTimer = null;

  function startLiveAgeTimers(data) {
    if (__ageLiveTimer) clearInterval(__ageLiveTimer);
    var rLive = document.getElementById("rLiveAge");
    var tick = function() {
      var now = Date.now();
      var left = (data.nextBDMs || 0) - now;
      if (left < 0) left = 0;
      var d = Math.floor(left / 86400000);
      var h = Math.floor((left % 86400000) / 3600000);
      var m = Math.floor((left % 3600000) / 60000);
      var s = Math.floor((left % 60000) / 1000);
      if (rNext) rNext.textContent = d + "d " + h + "h " + m + "m " + s + "s";
      if (rLive && data.dobMs) {
        var sec = Math.floor((now - data.dobMs) / 1000);
        rLive.textContent = sec.toLocaleString() + " sec alive";
      }
      if (rSecs && data.dobMs) {
        rSecs.textContent = Math.floor((now - data.dobMs) / 1000).toLocaleString();
      }
    };
    tick();
    __ageLiveTimer = setInterval(tick, 1000);
  }

  function doCalc(dobStr) {
    var data = calculate(dobStr);
    if (!data) return;
    generateBtn.disabled = true;
    var btnTextSpan = generateBtn.querySelector(".btn-text");
    if (btnTextSpan) btnTextSpan.style.visibility = "hidden";
    if (loaderCont) loaderCont.style.display = "flex";

    var p = 1;
    if (loaderNum) loaderNum.textContent = p;
    var start = Date.now();
    var iv = setInterval(function() {
      p = Math.min(99, Math.floor(1 + ((Date.now() - start) / 1400) * 98));
      if (loaderNum) loaderNum.textContent = p;
      if (p >= 99) clearInterval(iv);
    }, 40);

    setTimeout(function() {
      clearInterval(iv);
      if (loaderNum) loaderNum.textContent = "99";
      setTimeout(function() {
        generateBtn.disabled = false;
        if (btnTextSpan) btnTextSpan.style.visibility = "visible";
        if (loaderCont) loaderCont.style.display = "none";

        resultName.textContent = data.name + "'s Age Result";
        rAge.textContent = data.ageString;
        rMonths.textContent = data.totalMonths.toLocaleString();
        rWeeks.textContent = data.totalWeeks.toLocaleString();
        rDays.textContent = data.totalDays.toLocaleString();
        rHours.textContent = data.totalHours.toLocaleString();
        rMins.textContent = data.totalMinutes.toLocaleString();
        rSecs.textContent = data.totalSeconds.toLocaleString();
        guideBox.innerHTML = "<h4>" + escapeHtml(data.guide.title) + "</h4><p>" + escapeHtml(data.guide.text) + "</p>";
        window._lastAgeCalcData = data;
        resultsArea.style.display = "block";
        startLiveAgeTimers(data);
        renderMilestones(data);

        var summaryText = data.name + " is " + data.ageString + " old (DOB: " + data.dob + ")";
        saveHist(data.name, data.dob, summaryText, data);
        addUserActivity("Calculate Age", data.name + " (" + data.dob + ")", "");
      }, 120);
    }, 1400);
  }


  function fmtNum(n) {
    if (n >= 10000000) return (n / 10000000).toFixed(2) + " Crore (" + Math.round(n).toLocaleString("en-IN") + ")";
    if (n >= 100000) return (n / 100000).toFixed(2) + " Lakh (" + Math.round(n).toLocaleString("en-IN") + ")";
    if (n >= 10) return Math.round(n).toLocaleString("en-IN");
    if (n >= 0.01) return n.toFixed(2);
    return n.toFixed(4);
  }

  function getAgePhysiologyRates(ageYears) {
    var y = Math.max(0, Number(ageYears) || 0);
    if (y <= 2) {
      return {
        stageLabel: "Chhote Bachche (0–2 Saal)",
        blinksPerDay: 4500,      // Infants blink ~2–4 times/min
        heartsPerDay: 170000,    // ~115–125 bpm
        breathsPerDay: 43000,    // ~28–32 breaths/min
        brainCalLow: 250, brainCalHigh: 350,
        bodyCalLow: 800, bodyCalHigh: 1200,
        plateletsArab: 80,
        nailMm: 0.12,
        hairMmLow: 0.35, hairMmHigh: 0.45,
        spermActive: false,
        spermNote: "Bachpan (0–2 saal) ki umar mein shukranu (sperm) aur veerya nahi bante; yeh prakriya jawani (puberty) ke baad shuru hoti hai."
      };
    }
    if (y <= 12) {
      return {
        stageLabel: "Bachpan (" + y + " Saal · 3–12 Saal)",
        blinksPerDay: 9500,      // Kids blink ~6–8 times/min (less than adults)
        heartsPerDay: 130000,    // ~85–95 bpm
        breathsPerDay: 30000,    // ~20–22 breaths/min
        brainCalLow: 320, brainCalHigh: 420,
        bodyCalLow: 1400, bodyCalHigh: 2000,
        plateletsArab: 100,
        nailMm: 0.11,
        hairMmLow: 0.35, hairMmHigh: 0.42,
        spermActive: false,
        spermNote: "Bachpan (" + y + " saal) ki umar mein shukranu (sperm) nahi bante; yeh prakriya 13–14 saal ki umar (puberty) ke baad shuru hoti hai."
      };
    }
    if (y <= 19) {
      return {
        stageLabel: "Kishor Umar (" + y + " Saal · 13–19 Saal)",
        blinksPerDay: 15500,     // ~11–13 blinks/min
        heartsPerDay: 108000,    // ~72–80 bpm
        breathsPerDay: 23000,    // ~15–17 breaths/min
        brainCalLow: 350, brainCalHigh: 430,
        bodyCalLow: 2000, bodyCalHigh: 2800,
        plateletsArab: 100,
        nailMm: 0.11,
        hairMmLow: 0.35, hairMmHigh: 0.42,
        spermActive: true,
        spermLow: 10, spermHigh: 20
      };
    }
    if (y <= 55) {
      return {
        stageLabel: "Yuva / Adult Umar (" + y + " Saal)",
        blinksPerDay: 17500,     // ~15–20 blinks/min
        heartsPerDay: 100000,    // ~70–72 bpm
        breathsPerDay: 22000,    // ~14–16 breaths/min
        brainCalLow: 300, brainCalHigh: 400,
        bodyCalLow: 1800, bodyCalHigh: 2500,
        plateletsArab: 100,
        nailMm: 0.10,
        hairMmLow: 0.30, hairMmHigh: 0.40,
        spermActive: true,
        spermLow: 10, spermHigh: 20
      };
    }
    return {
      stageLabel: "Buzurg Umar (" + y + " Saal · 56+ Saal)",
      blinksPerDay: 16000,
      heartsPerDay: 96000,
      breathsPerDay: 20500,
      brainCalLow: 270, brainCalHigh: 350,
      bodyCalLow: 1500, bodyCalHigh: 2000,
      plateletsArab: 95,
      nailMm: 0.08,
      hairMmLow: 0.25, hairMmHigh: 0.32,
      spermActive: true,
      spermLow: 6, spermHigh: 12
    };
  }

  function openAgeUnitDetailPage(unitKey) {
    var page = document.getElementById("ageStatDetailPage");
    var titleEl = document.getElementById("ageStatPageTitle");
    var bodyEl = document.getElementById("ageStatPageBody");
    if (!page || !bodyEl) return;

    var d = window._lastAgeCalcData || {
      name: "Guest",
      years: 34,
      totalMonths: 419,
      totalWeeks: 1822,
      totalDays: 12759,
      totalHours: 306216,
      totalMinutes: 18372960,
      totalSeconds: 1102388872,
      ageString: "34 years",
      nextBirthday: "24 days"
    };

    var rates = getAgePhysiologyRates(d.years);
    var totalLifeDays = Math.max(1, Number(d.totalDays) || 1);
    var multDays = 1;
    var periodWord = "1 Din";
    var pageHeading = "Sharir Aur Samay Ki Poori Jankari";

    if (unitKey === "seconds") {
      multDays = 1 / 86400;
      periodWord = "1 Second";
      pageHeading = "1 Second Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "minutes") {
      multDays = 1 / 1440;
      periodWord = "1 Minute";
      pageHeading = "1 Minute Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "hours") {
      multDays = 1 / 24;
      periodWord = "1 Ghante (1 Hour)";
      pageHeading = "1 Ghante Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "days") {
      multDays = 1;
      periodWord = "1 Din (24 Hours)";
      pageHeading = "1 Din Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "weeks") {
      multDays = 7;
      periodWord = "1 Hafte (7 Days)";
      pageHeading = "1 Hafte Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "months") {
      multDays = 30;
      periodWord = "1 Mahine (30 Days)";
      pageHeading = "1 Mahine Mein Sharir Mein Kya Hota Hai (" + d.years + " Saal Ki Umar)";
    } else if (unitKey === "years" || unitKey === "live") {
      // Clicking Age (`34 years, 11 months, 6 days`) OR Live Age shows FULL LIFETIME (`totalDays`) adjusted by their age!
      multDays = totalLifeDays;
      periodWord = "Poori Zindagi (" + d.ageString + " · " + totalLifeDays.toLocaleString("en-IN") + " Din)";
      pageHeading = d.ageString + " Ki Poori Zindagi Ka Hisab";
    } else if (unitKey === "next") {
      var nextMatch = String(d.nextBirthday || "1").match(/\d+/);
      var nextD = nextMatch ? Math.max(1, parseInt(nextMatch[0], 10)) : 1;
      multDays = nextD;
      periodWord = "Agle Birthday Tak (" + nextD + " Din)";
      pageHeading = "Agle " + nextD + " Din Mein Sharir Mein Kya Hoga";
    }

    if (titleEl) titleEl.textContent = pageHeading;

    var blinks = multDays * rates.blinksPerDay;
    var hearts = multDays * rates.heartsPerDay;
    var breaths = multDays * rates.breathsPerDay;
    var brainCalLow = multDays * rates.brainCalLow;
    var brainCalHigh = multDays * rates.brainCalHigh;
    var bodyCalLow = multDays * rates.bodyCalLow;
    var bodyCalHigh = multDays * rates.bodyCalHigh;
    var plateletsArab = multDays * rates.plateletsArab;
    var nailMm = multDays * rates.nailMm;
    var hairMmLow = multDays * rates.hairMmLow;
    var hairMmHigh = multDays * rates.hairMmHigh;

    // For sperm in full lifetime, only count days after age 13 (~4745 days)
    var fertileDays = (unitKey === "years" || unitKey === "live")
      ? Math.max(0, totalLifeDays - 4745)
      : multDays;

    function fmtSmallOrBig(val, unitStr) {
      if (val >= 10000000) return "lagbhag " + (val / 10000000).toFixed(2) + " Crore (" + Math.round(val).toLocaleString("en-IN") + ") " + unitStr;
      if (val >= 100000) return "lagbhag " + (val / 100000).toFixed(2) + " Lakh (" + Math.round(val).toLocaleString("en-IN") + ") " + unitStr;
      if (val >= 10) return "lagbhag " + Math.round(val).toLocaleString("en-IN") + " " + unitStr;
      if (val >= 0.01) return "lagbhag " + val.toFixed(2) + " " + unitStr;
      return "lagbhag " + val.toFixed(5) + " " + unitStr;
    }

    var rows = [
      {
        emoji: "⏳",
        k: "Umar Aur Chuni Gayi Unit",
        v: rates.stageLabel + " ke hisab se " + periodWord + " ka poora hisab neeche diya gaya hai (chhoti umar aur badi umar mein palkein jhapkne aur dil dhadakne ki raftaar alag hoti hai)."
      },
      {
        emoji: "👁️",
        k: "Palkein Jhapkna (Eye Blinks)",
        v: periodWord + " mein aankhein " + fmtSmallOrBig(blinks, "baar jhapakti hain (is umar mein roz lagbhag " + rates.blinksPerDay.toLocaleString("en-IN") + " baar).")
      },
      {
        emoji: "❤️",
        k: "Dil Ki Dhadkan (Heartbeats)",
        v: periodWord + " mein dil " + fmtSmallOrBig(hearts, "baar dhadakta hai (is umar mein roz lagbhag " + rates.heartsPerDay.toLocaleString("en-IN") + " baar).")
      },
      {
        emoji: "🫁",
        k: "Saans Lena (Breathing)",
        v: periodWord + " mein insaan " + fmtSmallOrBig(breaths, "baar saans leta hai (is umar mein roz lagbhag " + rates.breathsPerDay.toLocaleString("en-IN") + " baar).")
      },
      {
        emoji: "🧠",
        k: "Dimag Urja Istemal Karta Hai",
        v: periodWord + " mein dimag " + fmtSmallOrBig(brainCalLow, "") + " se " + fmtSmallOrBig(brainCalHigh, "calorie urja istemal karta hai.")
      },
      {
        emoji: "⚡",
        k: "Sharir Urja Kharch Karta Hai",
        v: periodWord + " mein poora sharir " + fmtSmallOrBig(bodyCalLow, "") + " se " + fmtSmallOrBig(bodyCalHigh, "calorie urja kharch karta hai.")
      },
      {
        emoji: "🩸",
        k: "Naye Platelets Bante Hain",
        v: periodWord + " mein khoon mein " + fmtSmallOrBig(plateletsArab, "Arab naye platelets bante hain.")
      },
      {
        emoji: "💅",
        k: "Nakhun Badhte Hain",
        v: periodWord + " mein haath-pair ke nakhun " + fmtSmallOrBig(nailMm, "mm badhte hain.")
      },
      {
        emoji: "💇",
        k: "Sir Ke Baal Badhte Hain",
        v: periodWord + " mein sir ke baal " + fmtSmallOrBig(hairMmLow, "") + " se " + fmtSmallOrBig(hairMmHigh, "mm badhte hain.")
      }
    ];

    var spermLineV = rates.spermActive
      ? (periodWord + " mein " + fmtSmallOrBig(fertileDays * rates.spermLow, "") + " se " + fmtSmallOrBig(fertileDays * rates.spermHigh, "Crore shukranu bante hain."))
      : rates.spermNote;

    var semenRows = [
      {
        emoji: "💧",
        k: "Veerya (Semen) Banta Hai",
        v: rates.spermActive
          ? "Sharir mein veerya lagatar banta rehta hai, lekin roz banne wali matra ka koi ek pakka aankda nahi hota."
          : rates.spermNote
      },
      {
        emoji: "🔬",
        k: "Shukranu (Sperm) Bante Hain",
        v: spermLineV
      },
      {
        emoji: "🗓️",
        k: "Shukranu Banne Aur Tayyar Hone Ka Samay",
        v: "Naye shukranu banne aur poori tarah paripakwa (mature) hone ki prakriya mein lagbhag 2 se 3 mahine lagte hain."
      },
      {
        emoji: "🧪",
        k: "Ek Baar Skhalan Mein Veerya Ki Matra",
        v: "Ek baar skhalan (ejaculation) mein veerya ki matra lagbhag 1.5 se 5 ml hoti hai."
      }
    ];

    var cardsHtml = rows.map(function(r) {
      return '<div style="background:var(--card-bg);border:1px solid var(--border);border-radius:11px;padding:11px 13px;display:flex;flex-direction:column;gap:4px;">' +
        '<div style="font-size:12.5px;font-weight:800;color:var(--accent,var(--orange-light));">' + r.emoji + " " + escapeHtml(r.k) + '</div>' +
        '<div style="font-size:12.5px;line-height:1.6;color:var(--text);">' + escapeHtml(r.v) + '</div>' +
      '</div>';
    }).join("");

    var semenHtml =
      '<div style="margin-top:6px;padding:12px 13px;border-radius:12px;background:var(--panel-bg);border:1.5px solid var(--accent,var(--orange-light));">' +
        '<div style="font-size:13.5px;font-weight:800;color:var(--orange-light);margin-bottom:8px;">🧬 Veerya (Semen) Se Judi Jankari:</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;">' +
          semenRows.map(function(sr) {
            return '<div style="background:var(--btn-bg);border:1px solid var(--border);border-radius:9px;padding:9px 11px;">' +
              '<div style="font-size:12px;font-weight:800;color:var(--accent,var(--orange-light));">' + sr.emoji + " " + escapeHtml(sr.k) + '</div>' +
              '<div style="font-size:12px;line-height:1.55;color:var(--text);margin-top:2px;">' + escapeHtml(sr.v) + '</div>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div>';

    bodyEl.innerHTML = cardsHtml + semenHtml;
    page.style.display = "flex";
    page.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  var ageStatBackBtn = document.getElementById("ageStatBackBtn");
  if (ageStatBackBtn) {
    ageStatBackBtn.addEventListener("click", function() {
      var page = document.getElementById("ageStatDetailPage");
      if (page) page.style.display = "none";
      document.body.style.overflow = "";
    });
  }

  var ageResultGrid = document.getElementById("ageResultGrid");
  if (ageResultGrid) {
    ageResultGrid.addEventListener("click", function(e) {
      var item = e.target && e.target.closest(".age-result-item[data-unit]");
      if (!item) return;
      openAgeUnitDetailPage(item.getAttribute("data-unit"));
    });
  }

  if (generateBtn) {
    generateBtn.addEventListener("click", function() {
      var nameInput = document.getElementById("nameInput");
      if (nameInput && !nameInput.value.trim()) nameInput.value = "Guest";
      doCalc(null);
    });
  }
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Age Calculator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Age Calculator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Age Calculator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Age Calculator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Age Calculator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल ज़माने में स्कूल एडमिशन, जॉब एप्लिकेशन फ़ॉर्म, सरकारी योजना, पासपोर्ट, ड्राइविंग लाइसेंस या बर्थडे प्लानिंग के लिए अपनी एग्ज़ैक्ट एज को ईयर्स, मंथ्स, डेज़, आवर्स और सेकंड्स तक जानना रोज़मर्रा की ज़रूरत बन चुका है. जब आपको अपनी या किसी फ़ैमिली मेंबर की बर्थ डेट से आज तक का पूरा हिसाब चाहिए हो, तो हाथ से कैलेंडर गिनना बहुत मुश्किल और ग़लती वाला काम लगता है. इस मुश्किल को आसान बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र टूल के रूप में तैयार किया गया है.",
    "आज के तेज़ डिजिटल युग में विद्यालय प्रवेश, नौकरी आवेदन पत्र, सरकारी योजना, पासपोर्ट, ड्राइविंग लाइसेंस या जन्मदिन नियोजन के लिए अपनी सटीक आयु को वर्षों, महीनों, दिनों, घंटों और सेकंडों तक जानना दैनिक आवश्यकता बन चुका है। जब आपको अपनी या किसी परिवार के सदस्य की जन्मतिथि से आज तक का पूरा विवरण चाहिए हो, तो हाथ से कैलेंडर गिनना अत्यंत कठिन और त्रुटिपूर्ण प्रतीत होता है। इस समस्या को सरल बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> को एक 100% निःशुल्क, तेज़ और क्लाइंट-साइड ब्राउज़र टूल के रूप में तैयार किया गया है।",
    "In today's fast digital routine, knowing your exact age down to years, months, days, hours, and seconds for school admissions, job forms, exams, passports, or birthday planning has become an everyday necessity. Counting uneven months and leap years by hand is slow and prone to mistakes. To make this effortless, <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> is built as a 100% free, fast, client-side browser tool where entering a name and birth date immediately reveals full age breakdowns, live birthday countdowns, and life milestones.",
    "آج کے تیز ڈیجیٹل دور میں اسکول داخلے، ملازمت کے فارم، سرکاری اسکیم، پاسپورٹ، ڈرائیونگ لائسنس یا سالگرہ کی تیاری کے لیے درست عمر کو سالوں، مہینوں، دنوں، گھنٹوں اور سیکنڈز تک جاننا روزمرہ کی ضرورت بن چکا ہے۔ جب آپ کو اپنی یا کسی عزیز کی تاریخ پیدائش سے آج تک کا مکمل حساب چاہیے ہو تو ہاتھ سے کیلنڈر گننا مشکل ہوتا ہے۔ اس آسانی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> کو ایک 100% مفت، تیز اور کلائنٹ سائیڈ ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Age Calculator PRO क्या है और DOB कैलकुलेशन कैसे काम करता है?",
    "1. Age Calculator PRO क्या है और जन्मतिथि गणना कैसे काम करती है?",
    "1. What Is Age Calculator PRO and How Does DOB Calculation Work?",
    "1. Age Calculator PRO کیا ہے اور تاریخ پیدائش کا حساب کیسے کام کرتا ہے؟"
  ],
  [
    "हर महीने के दिन एक जैसे नहीं होते — किसी महीने में 28 या 29 दिन होते हैं, किसी में 30 और किसी में 31 दिन, और हर चार साल में लीप ईयर भी आता है. जब हम ख़ुद से एज निकालते हैं तो अक्सर डेज़ बोरो करते वक़्त महीने का ग़लत दिन जोड़ लेते हैं. हमारा <strong>Age Calculator PRO</strong> सीधा ब्राउज़र के अंदर कैलेंडर मैथ से ईयर्स, मंथ्स और डेज़ का बिल्कुल सही फ़र्क़ निकालता है.",
    "प्रत्येक महीने के दिन समान नहीं होते — किसी महीने में 28 या 29 दिन होते हैं, किसी में 30 और किसी में 31 दिन, तथा हर चार वर्ष में लीप वर्ष भी आता है। जब हम स्वयं आयु निकालते हैं तो अक्सर दिन घटाते समय महीने के दिनों की गलत गिनती कर लेते हैं। हमारा <strong>Age Calculator PRO</strong> सीधे ब्राउज़र के भीतर कैलेंडर गणना से वर्षों, महीनों और दिनों का सटीक अंतर निकालता है।",
    "Because months vary between 28, 29, 30, and 31 days alongside leap years, calculating exact age by hand often leads to borrowing errors. Our <strong>Age Calculator PRO</strong> computes exact calendar differences in years, months, and days right inside your browser while also showing total months, weeks, days, hours, minutes, and seconds.",
    "چونکہ ہر مہینے کے دن 28، 29، 30 یا 31 ہوتے ہیں اور لیپ سال بھی آتا ہے، اس لیے زبانی حساب میں غلطی ہو سکتی ہے۔ ہمارا <strong>Age Calculator PRO</strong> براؤزر کے اندر درست کیلنڈر حساب سے سال، مہینے اور دن نکالنے کے ساتھ کل مہینے، ہفتے، دن، گھنٹے، منٹ اور سیکنڈز بھی دکھاتا ہے۔"
  ],
  [
    "इस टूल का इस्तेमाल सिर्फ़ अपनी उमर देखने तक सीमित नहीं है, बल्कि आप बच्चों, भाई-बहन, पेरेंट्स या दोस्तों की बर्थ डेट डाल कर उनकी एग्ज़ैक्ट एज और अगला बर्थडे कब आ रहा है यह भी आसानी से चेक कर सकते हैं. अगर आपको और भी फ़्री वेब यूटिलिटीज़ और टेक गाइड्स देखने हैं, तो आप हमारी वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर ज़रूर विज़िट करें.",
    "इस उपकरण का उपयोग केवल अपनी आयु देखने तक सीमित नहीं है, बल्कि आप बच्चों, भाई-बहन, माता-पिता या मित्रों की जन्मतिथि दर्ज करके उनकी सटीक आयु और अगला जन्मदिन कब आ रहा है यह भी सरलता से देख सकते हैं। यदि आपको अन्य निःशुल्क वेब उपकरण और मार्गदर्शिकाएँ देखनी हैं, तो हमारी वेबसाइट <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर अवश्य जाएँ।",
    "Beyond checking your own age, you can enter birth dates for children, siblings, parents, or friends to see exact age breakdowns and upcoming birthday dates in seconds. To explore additional free utilities and technical guides, visit our site <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.",
    "اس ٹول کا فائدہ صرف اپنی عمر دیکھنے تک محدود نہیں بلکہ آپ بچوں، بہن بھائیوں، والدین یا دوستوں کی تاریخ پیدائش ڈال کر ان کی درست عمر اور اگلی سالگرہ کا وقت بھی دیکھ سکتے ہیں۔ مزید ٹولز کے لیے ہماری ویب سائٹ <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> وزٹ کریں۔"
  ],
  [
    "Calculate बटन दबाते ही एक छोटा सर्कुलर प्रोग्रेस लोडर चलता है और फिर रिज़ल्ट कार्ड खुलता है जिसमें हर यूनिट क्लीन बॉक्स में दिखती है. इसके साथ ही एक लाइव टिकिंग सेकंड काउंटर भी चलता रहता है जिससे आप हर सेकंड अपनी चलती हुई उमर को लाइव फ़ील कर सकते हैं.",
    "Calculate बटन दबाते ही एक छोटा गोलाकार प्रगति लोडर चलता है और उसके बाद परिणाम कार्ड खुलता है जिसमें प्रत्येक इकाई स्पष्ट बॉक्स में दिखती है। इसके साथ ही एक लाइव सेकंड काउंटर भी चलता रहता है जिससे आप हर सेकंड अपनी बढ़ती हुई आयु देख सकते हैं।",
    "Tapping Calculate runs a quick circular progress loader before opening a structured result grid with a live ticking seconds counter so you can watch your age update second by second.",
    "Calculate بٹن دبانے پر ایک مختصر لوڈر چلتا ہے اور پھر نتیجہ کارڈ کھلتا ہے جس میں ہر اکائی واضح باکس میں نظر آتی ہے اور لائیو سیکنڈ کاؤنٹر بھی چلتا رہتا ہے۔"
  ],
  [
    "चूँकि यह पूरा टूल क्लाइंट-साइड JavaScript से चलता है, इसलिए आपका नाम और बर्थ डेट किसी बाहरी सर्वर पर स्टोर नहीं होती. आप बिना साइन-अप या किसी फ़ीस के जितनी बार चाहें उतनी बार कैलकुलेशन्स कर सकते हैं.",
    "चूँकि यह संपूर्ण उपकरण क्लाइंट-साइड JavaScript से संचालित होता है, इसलिए आपका नाम और जन्मतिथि किसी बाहरी सर्वर पर संग्रहीत नहीं होती। आप बिना पंजीकरण या शुल्क के जितनी बार चाहें उतनी बार गणना कर सकते हैं।",
    "Because the entire calculator runs client-side in your browser, your name and birth date are never sent to an external server, letting you calculate as often as needed with zero sign-up or cost.",
    "چونکہ یہ پورا ٹول کلائنٹ سائیڈ JavaScript سے چلتا ہے، اس لیے آپ کا نام اور تاریخ پیدائش کسی بیرونی سرور پر محفوظ نہیں ہوتی اور آپ بغیر رجسٹریشن کے جتنی بار چاہیں استعمال کر سکتے ہیں۔"
  ],
  [
    "<strong>एग्ज़ैक्ट ईयर्स, मंथ्स और डेज़ ब्रेकडाउन:</strong> लीप ईयर और महीनों के अलग-अलग दिनों का सही हिसाब करके बिल्कुल एग्ज़ैक्ट एज निकालता है.",
    "<strong>सटीक वर्ष, माह और दिन विवरण:</strong> लीप वर्ष और महीनों के विभिन्न दिनों की सही गणना करके बिल्कुल सटीक आयु निकालता है।",
    "<strong>Exact Years, Months &amp; Days Breakdown:</strong> Accounts for uneven month lengths and leap years to calculate accurate calendar age.",
    "<strong>درست سال، مہینے اور دن:</strong> لیپ سال اور مختلف مہینوں کے دنوں کا درست حساب کر کے بالکل صحیح عمر نکالتا ہے۔"
  ],
  [
    "<strong>टोटल मंथ्स, वीक्स, डेज़, आवर्स, मिनट्स और सेकंड्स:</strong> एक ही जगह आपकी कुल उमर अलग-अलग टाइम यूनिट्स में साफ़ दिखाई देती है.",
    "<strong>कुल माह, सप्ताह, दिन, घंटे, मिनट और सेकंड:</strong> एक ही स्थान पर आपकी कुल आयु विभिन्न समय इकाइयों में स्पष्ट दिखाई देती है।",
    "<strong>Total Months, Weeks, Days, Hours, Minutes &amp; Seconds:</strong> View your total elapsed time across multiple units in one organized grid.",
    "<strong>کل مہینے، ہفتے، دن، گھنٹے، منٹ اور سیکنڈز:</strong> ایک ہی جگہ آپ کی عمر مختلف اکائیوں میں واضح نظر آتی ہے۔"
  ],
  [
    "<strong>लाइव टिकिंग सेकंड्स काउंटर:</strong> हर सेकंड चलने वाला लाइव काउंटर आपकी एज को रियल-टाइम में अपडेट करता रहता है.",
    "<strong>लाइव सेकंड काउंटर:</strong> प्रत्येक सेकंड चलने वाला लाइव काउंटर आपकी आयु को वास्तविक समय में अद्यतन रखता है।",
    "<strong>Live Ticking Seconds Counter:</strong> A real-time seconds counter ticks continuously so you can see live elapsed time.",
    "<strong>لائیو سیکنڈ کاؤنٹر:</strong> ہر سیکنڈ چلنے والا کاؤنٹر آپ کی عمر کو فوری اپ ڈیٹ کرتا رہتا ہے۔"
  ],
  [
    "<strong>सिंपल टिप:</strong> फ़ॉर्म भरने या डॉक्यूमेंट वेरिफ़ाई करने से पहले Day, Month और Year ड्रॉपडाउन्स को ध्यान से चेक करके Calculate बटन दबाएँ.",
    "<strong>सरल सुझाव:</strong> फ़ॉर्म भरने या दस्तावेज़ सत्यापित करने से पहले Day, Month और Year ड्रॉपडाउन को ध्यान से जाँचकर Calculate बटन दबाएँ।",
    "<strong>Helpful Tip:</strong> Double-check the Day, Month, and Year dropdowns before clicking Calculate whenever you are filling out an official form.",
    "<strong>مشورہ:</strong> فارم بھرنے یا دستاویز چیک کرنے سے پہلے Day، Month اور Year ڈراپ ڈاؤن درست منتخب کر کے Calculate بٹن دبائیں۔"
  ],
  [
    "2. हेडर बार, एनिमेशन, सिंगल-लाइन सबटाइटल और चार VIP बटन",
    "2. हेडर बार, एनिमेशन, एक-पंक्ति उपशीर्षक और चार VIP बटन",
    "2. Header Bar, Animation, Single-Line Subtitle, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میشن، سنگل لائن سب ٹائٹل اور چار VIP بٹنز"
  ],
  [
    "टूल के सबसे ऊपर एक कलरफ़ुल हेडर बार दिया गया है जिसके अंदर छोटे स्क्वेयर्स की फ़्लोटिंग एनिमेशन चलती रहती है. बीच में मेन हेडिंग साफ़ दिखती है और उसके बिल्कुल नीचे छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल लिखी गई है जो मोबाइल स्क्रीन पर भी एक ही लाइन में रहती है और नीचे नहीं टूटती.",
    "उपकरण के सबसे ऊपर एक रंगीन हेडर बार दिया गया है जिसके भीतर छोटे वर्गों की तैरती हुई एनिमेशन चलती रहती है। मध्य में मुख्य शीर्षक स्पष्ट दिखता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक लिखी गई है जो मोबाइल स्क्रीन पर भी एक ही पंक्ति में रहती है।",
    "At the top sits an animated header bar with floating square accents, displaying the main title above a compact single-line subtitle engineered never to wrap onto a second line on mobile devices.",
    "سب سے اوپر اینی میٹڈ ہیڈر بار دیا گیا ہے جس میں چھوٹے اسکوائرز کی حرکت چلتی رہتی ہے، درمیان میں عنوان اور نیچے ایک لائن کا سب ٹائٹل رکھا گیا ہے جو دوسری لائن میں نہیں آتا۔"
  ],
  [
    "हेडर के लेफ़्ट में थ्री-लाइन मेनू बटन दिया गया है जिस पर टैप करते ही स्लाइड ड्रॉअर खुलता है. इस ड्रॉअर में Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, पॉलिसी लिंक्स और सोशल आइकन्स मिलते हैं. साथ ही अगर आपको वर्ड या कैरेक्टर लिमिट भी चेक करनी हो तो <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Word Counter</a> भी आसानी से काम आता है.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू बटन दिया गया है जिस पर टैप करते ही स्लाइड ड्रॉअर खुलता है। इस ड्रॉअर में Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति लिंक और सोशल आइकन मिलते हैं। साथ ही यदि आपको शब्द या अक्षर सीमा भी जाँचनी हो तो <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Word Counter</a> भी उपयोगी रहता है।",
    "On the left of the header sits a three-line menu toggle opening a drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy pages, and social icons. Whenever you also need character or word checks for form text, <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Word Counter</a> pairs naturally with your workflow.",
    "ہیڈر کے بائیں جانب تھری لائن مینو بٹن سے سلائیڈ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore اور سوشل آئیکنز ملتے ہیں، اور الفاظ یا حروف گننے کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Word Counter</a> بھی کام آتا ہے۔"
  ],
  [
    "हेडर के नीचे चार बटन — <strong>Theme</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक ही लाइन में दिए गए हैं. Theme बटन से आप 30 थीम्स बदल सकते हैं और Dark Mode बटन से डार्क या लाइट व्यू चुन सकते हैं, और सभी बटनों की आउटलाइन करंट थीम के रंग के हिसाब से आती है.",
    "हेडर के नीचे चार बटन — <strong>Theme</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक ही पंक्ति में दिए गए हैं। Theme बटन से आप 30 थीम बदल सकते हैं और Dark Mode बटन से डार्क या लाइट दृश्य चुन सकते हैं, तथा सभी बटनों की आउटलाइन वर्तमान थीम के रंग के अनुसार आती है।",
    "Directly beneath the header sit four single-row buttons — <strong>Theme</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>. Theme cycles across 30 color palettes, Dark Mode switches between dark and light views, and button outlines follow the active theme.",
    "ہیڈر کے نیچے چار بٹنز — <strong>Theme</strong>، <strong>Dark Mode</strong>، <strong>Recovery</strong> اور <strong>Backup</strong> — ایک ہی لائن میں دیے گئے ہیں جن سے 30 تھیمز اور ڈارک/لائٹ موڈ بدلا جا سکتا ہے۔"
  ],
  [
    "मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर ड्रॉअर या कोई सब-पेज खुला हो तो टूल स्मूद तरीक़े से मेन स्क्रीन पर वापस आ जाता है. इससे बार-बार पेज रीलोड करने की ज़रूरत नहीं पड़ती.",
    "मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि ड्रॉअर या कोई सब-पेज खुला हो तो उपकरण सहज रूप से मुख्य स्क्रीन पर वापस आ जाता है। इससे बार-बार पृष्ठ रीलोड करने की आवश्यकता नहीं पड़ती।",
    "Pressing back while the drawer or a subview is open returns cleanly to the main calculator screen without forcing a full page reload.",
    "موبائل یا براؤزر کا بیک بٹن دبانے پر اگر ڈراور یا کوئی سب ویو کھلا ہو تو ٹول آسانی سے واپس مین اسکرین پر لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन हेडर सबटाइटल:</strong> छोटे फ़ॉन्ट और क्लीन लेआउट की वजह से सबटाइटल एक ही लाइन में रहता है और नीचे नहीं आता.",
    "<strong>एक-पंक्ति हेडर उपशीर्षक:</strong> छोटे फ़ॉन्ट और स्वच्छ लेआउट के कारण उपशीर्षक एक ही पंक्ति में रहता है और नीचे नहीं आता।",
    "<strong>Single-Line Header Subtitle:</strong> Compact sizing keeps the subtitle neatly on a single line without wrapping.",
    "<strong>سنگل لائن سب ٹائٹل:</strong> مناسب سائز کی وجہ سے سب ٹائٹل ہمیشہ ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 थीम्स और मैचिंग आउटलाइन्स:</strong> हर थीम के साथ बटनों और कार्ड्स का बॉर्डर/आउटलाइन उसी थीम के रंग में दिखता है.",
    "<strong>30 थीम और मेल खाती आउटलाइन:</strong> प्रत्येक थीम के साथ बटनों और कार्ड्स की आउटलाइन उसी थीम के रंग में दिखाई देती है।",
    "<strong>30 Themes &amp; Matching Outlines:</strong> Button borders and highlights adapt cleanly to each of the 30 themes.",
    "<strong>30 تھیمز اور مماثل آؤٹ لائنز:</strong> ہر تھیم کے ساتھ بٹنز اور کارڈز کی آؤٹ لائن اسی تھیم کے مطابق رہتی ہے۔"
  ],
  [
    "<strong>स्लाइड ड्रॉअर नेविगेशन:</strong> थ्री-लाइन बटन से ड्रॉअर खोलकर आप हिस्ट्री, रिकवरी, बैकअप या पॉलिसी पेजेज़ पर जा सकते हैं.",
    "<strong>स्लाइड ड्रॉअर नेविगेशन:</strong> थ्री-लाइन बटन से ड्रॉअर खोलकर आप इतिहास, रिकवरी, बैकअप या नीति पृष्ठों पर जा सकते हैं।",
    "<strong>Slide Drawer Navigation:</strong> Open the slide-out drawer anytime to jump to history, recovery, backup, or policy pages.",
    "<strong>سلائیڈ ڈراور نیویگیشن:</strong> تھری لائن بٹن سے ڈراور کھول کر ہسٹری، ریکوری، بیک اپ یا پالیسی صفحات پر جائیں۔"
  ],
  [
    "<strong>हेडर टिप:</strong> अपनी पसंद की थीम चुनने के लिए Theme बटन दबाएँ और दिन या रात के हिसाब से Dark Mode On या Off रखें.",
    "<strong>हेडर सुझाव:</strong> अपनी पसंद की थीम चुनने के लिए Theme बटन दबाएँ और दिन या रात के अनुसार Dark Mode On या Off रखें।",
    "<strong>Header Tip:</strong> Tap Theme to pick your favorite look and toggle Dark Mode On or Off for daytime or night viewing.",
    "<strong>ہیڈر ٹپ:</strong> اپنی پسند کی تھیم کے لیے Theme بٹن دبائیں اور دن یا رات کے مطابق Dark Mode آن یا آف رکھیں۔"
  ],
  [
    "3. नेक्स्ट बर्थडे काउंटडाउन, लाइफ़ माइलस्टोन्स और बर्थडे अलार्म",
    "3. अगला जन्मदिन काउंटडाउन, जीवन मील के पत्थर और जन्मदिन अलार्म",
    "3. Next Birthday Countdown, Life Milestones, and Birthday Alarm",
    "3. اگلی سالگرہ کا کاؤنٹر، لائف مائل اسٹونز اور برتھ ڈے الارم"
  ],
  [
    "रिज़ल्ट कार्ड में आपको <strong>Next Birthday Countdown</strong> दिखता है जो डेज़, आवर्स, मिनट्स और सेकंड्स में लाइव चलता रहता है. इसके साथ ही <strong>Life Anniversary Milestones</strong> सेक्शन में 20 साल से 100 साल तक के माइलस्टोन्स — जैसे China Anniversary, Silver Jubilee, Golden Jubilee, Diamond Jubilee और Centenary — की तारीख़ और काउंटडाउन दिखता है.",
    "परिणाम कार्ड में आपको <strong>Next Birthday Countdown</strong> दिखता है जो दिनों, घंटों, मिनटों और सेकंडों में लाइव चलता रहता है। इसके साथ ही <strong>Life Anniversary Milestones</strong> अनुभाग में 20 वर्ष से 100 वर्ष तक के मील के पत्थर — जैसे China Anniversary, Silver Jubilee, Golden Jubilee, Diamond Jubilee और Centenary — की तिथि और काउंटडाउन दिखता है।",
    "The result section displays a live <strong>Next Birthday Countdown</strong> ticking in days, hours, minutes, and seconds alongside <strong>Life Anniversary Milestones</strong> from 20 to 100 years — including China, Silver, Golden, Diamond, and Centenary milestones with exact dates and countdowns.",
    "نتیجہ کارڈ میں <strong>Next Birthday Countdown</strong> دن، گھنٹے، منٹ اور سیکنڈز میں لائیو چلتا ہے اور <strong>Life Anniversary Milestones</strong> میں 20 سے 100 سال تک کے سنگِ میل اور ان کی تاریخیں نظر آتی ہیں۔"
  ],
  [
    "हर हिस्ट्री एंट्री के साथ एक <strong>Alarm</strong> स्विच और <strong>Edit</strong> बटन दिया गया है. Edit बटन पर क्लिक करके आप अलार्म की डेट और टाइम सेट कर सकते हैं, अपना कस्टम बर्थडे मैसेज लिख सकते हैं, और 20 Happy Birthday रिंगटोन्स या मोबाइल की कस्टम ऑडियो फ़ाइल चुन सकते हैं.",
    "प्रत्येक इतिहास प्रविष्टि के साथ एक <strong>Alarm</strong> स्विच और <strong>Edit</strong> बटन दिया गया है। Edit बटन पर क्लिक करके आप अलार्म की तिथि और समय निर्धारित कर सकते हैं, अपना कस्टम जन्मदिन संदेश लिख सकते हैं, और 20 Happy Birthday रिंगटोन या मोबाइल की कस्टम ऑडियो फ़ाइल चुन सकते हैं।",
    "Each history item includes an <strong>Alarm</strong> toggle and an <strong>Edit</strong> button where you can set the alarm date and time, customize your birthday message, and choose from 20 Happy Birthday melodies or a custom audio file.",
    "ہر ہسٹری آئٹم کے ساتھ <strong>Alarm</strong> سوئچ اور <strong>Edit</strong> بٹن دیا گیا ہے جہاں سے آپ الارم کی تاریخ، وقت، پیغام اور 20 ہیپی برتھ ڈے رنگ ٹونز یا کسٹم آڈیو منتخب کر سکتے ہیں۔"
  ],
  [
    "जब सेट किया गया अलार्म टाइम आता है, तो पहले आपका लिखा हुआ मैसेज आवाज़ में बोला जाता है और उसके बाद चुनी हुई Happy Birthday रिंगटोन और वाइब्रेशन शुरू होती है. अगर आपको अपनी एज के साथ-साथ Islamic या Hijri कैलेंडर डेट्स भी देखनी हों तो <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Hijri Date Converter</a> भी काफ़ी मददगार रहता है.",
    "जब निर्धारित अलार्म समय आता है, तो पहले आपका लिखा हुआ संदेश आवाज़ में बोला जाता है और उसके बाद चुनी हुई Happy Birthday रिंगटोन और कंपन शुरू होता है। यदि आपको अपनी आयु के साथ-साथ हिजरी कैलेंडर तिथियाँ भी देखनी हों तो <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Hijri Date Converter</a> भी सहायक रहता है।",
    "When the scheduled alarm time arrives, your custom message is spoken aloud first before the selected Happy Birthday melody and vibration begin. If you also check Hijri dates alongside birthdays, <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Hijri Date Converter</a> is another handy tool in the collection.",
    "مقررہ وقت آنے پر پہلے آپ کا پیغام آواز میں سنایا جاتا ہے اور پھر منتخب ہیپی برتھ ڈے رنگ ٹون اور وائبریشن شروع ہوتی ہے، جبکہ ہجری تاریخوں کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Hijri Date Converter</a> بھی کارآمد ہے۔"
  ],
  [
    "हिस्ट्री के अंदर किसी भी नाम या डेट पर क्लिक करने से वह DOB वापस ऊपर मेन पैनल में लोड हो जाती है और लाइव काउंटडाउन फिर से चलने लगता है.",
    "इतिहास के भीतर किसी भी नाम या तिथि पर क्लिक करने से वह जन्मतिथि पुनः ऊपर मुख्य पैनल में लोड हो जाती है और लाइव काउंटडाउन फिर से चलने लगता है।",
    "Clicking any saved entry in history reloads that name and birth date into the main calculator panel and resumes its live countdowns.",
    "ہسٹری میں کسی بھی اندراج پر کلک کرنے سے وہ تاریخ پیدائش اوپر مین پینل میں لوڈ ہو جاتی ہے اور لائیو کاؤنٹ ڈاؤن دوبارہ چلنے لگتا ہے۔"
  ],
  [
    "<strong>लाइव नेक्स्ट बर्थडे काउंटडाउन:</strong> अगले बर्थडे में बचे दिन, घंटे, मिनट और सेकंड लाइव अपडेट होते रहते हैं.",
    "<strong>लाइव अगला जन्मदिन काउंटडाउन:</strong> अगले जन्मदिन में शेष दिन, घंटे, मिनट और सेकंड लाइव अपडेट होते रहते हैं।",
    "<strong>Live Next Birthday Countdown:</strong> Tracks remaining days, hours, minutes, and seconds until the next birthday.",
    "<strong>لائیو اگلی سالگرہ کاؤنٹ ڈاؤن:</strong> اگلی سالگرہ تک باقی دن، گھنٹے، منٹ اور سیکنڈز لائیو دکھاتا ہے۔"
  ],
  [
    "<strong>20 Happy Birthday रिंगटोन्स + कस्टम ऑडियो:</strong> बिल्ट-इन 20 मेलोडीज़ के अलावा अपनी ऑडियो फ़ाइल भी सेट की जा सकती है.",
    "<strong>20 Happy Birthday रिंगटोन + कस्टम ऑडियो:</strong> बिल्ट-इन 20 धुनों के अतिरिक्त अपनी ऑडियो फ़ाइल भी सेट की जा सकती है।",
    "<strong>20 Happy Birthday Ringtones + Custom Audio:</strong> Pick from 20 built-in birthday tunes or upload your own audio file.",
    "<strong>20 ہیپی برتھ ڈے رنگ ٹونز اور کسٹم آڈیو:</strong> 20 بلٹ ان دھنوں کے علاوہ اپنی آڈیو فائل بھی لگائی جا سکتی ہے۔"
  ],
  [
    "<strong>लाइफ़ एनिवर्सरी माइलस्टोन्स (20–100 ईयर्स):</strong> हर बड़े माइलस्टोन की टारगेट डेट और काउंटडाउन आसानी से देखें.",
    "<strong>जीवन वर्षगाँठ मील के पत्थर (20–100 वर्ष):</strong> प्रत्येक प्रमुख मील के पत्थर की लक्ष्य तिथि और काउंटडाउन सरलता से देखें।",
    "<strong>Life Anniversary Milestones (20–100 Years):</strong> View target dates and live countdowns for major life milestones up to 100 years.",
    "<strong>لائف مائل اسٹونز (20–100 سال):</strong> ہر بڑے سنگِ میل کی تاریخ اور کاؤنٹ ڈاؤن آسانی سے دیکھیں۔"
  ],
  [
    "<strong>अलार्म टिप:</strong> अलार्म सेट करने के बाद ब्राउज़र नोटिफ़िकेशन परमिशन अलाउ रखें ताकि वक़्त आने पर अलर्ट और रिंगटोन दोनों सही काम करें.",
    "<strong>अलार्म सुझाव:</strong> अलार्म सेट करने के बाद ब्राउज़र नोटिफ़िकेशन अनुमति चालू रखें ताकि समय आने पर अलर्ट और रिंगटोन दोनों ठीक से कार्य करें।",
    "<strong>Alarm Tip:</strong> Keep browser notifications enabled when setting an alarm so alerts and ringtones trigger cleanly on schedule.",
    "<strong>الارم ٹپ:</strong> الارم سیٹ کرنے کے بعد براؤزر نوٹیفکیشن کی اجازت دیں تاکہ وقت پر الرٹ اور رنگ ٹون درست کام کریں۔"
  ],
  [
    "4. एज हिस्ट्री सर्च, All Delete, 30-दिन रिकवरी और JSON बैकअप",
    "4. आयु इतिहास खोज, All Delete, 30-दिन रिकवरी और JSON बैकअप",
    "4. Age History Search, All Delete, 30-Day Recovery, and JSON Backup",
    "4. ایج ہسٹری سرچ، All Delete، 30 دن ریکوری اور JSON بیک اپ"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर दिए गए सर्च इनपुट से आप किसी भी सेव्ड नाम या डेट को तुरंत ढूँढ सकते हैं और मिलने वाले वर्ड्स ग्रीन बैज के साथ हाईलाइट होते हैं. उसके बिल्कुल बग़ल में बराबर हाइट का <strong>All Delete</strong> बटन दिया गया है जो थीम्ड कन्फ़र्मेशन पॉपअप के बाद रिकॉर्ड्स को रिकवरी में भेजता है.",
    "इतिहास बॉक्स के ऊपर दिए गए खोज बॉक्स से आप किसी भी सहेजे गए नाम या तिथि को तुरंत खोज सकते हैं और मेल खाते शब्द हरे बैज के साथ हाईलाइट होते हैं। उसके ठीक बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है जो थीम्ड पुष्टिकरण पॉपअप के बाद रिकॉर्ड्स को रिकवरी में भेजता है।",
    "Use the search bar above the history list to filter saved names or dates with bright green match highlights, or click the matching-height <strong>All Delete</strong> button to move records into Recovery after confirming in the themed popup.",
    "ہسٹری باکس کے اوپر موجود سرچ بار سے نام یا تاریخ تلاش کریں اور سبز ہائی لائٹ دیکھیں، یا ساتھ لگے <strong>All Delete</strong> بٹن سے ریکارڈز ریکوری میں منتقل کریں۔"
  ],
  [
    "डिलीट किए गए रिकॉर्ड्स <strong>Recovery</strong> स्क्रीन पर <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. वहाँ एक ही लाइन में <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> बटन दिए गए हैं, और Mark दबाने पर गोल टिक (<code>●</code>) से आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं.",
    "हटाए गए रिकॉर्ड्स <strong>Recovery</strong> स्क्रीन पर <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। वहाँ एक ही पंक्ति में <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> बटन दिए गए हैं, और Mark दबाने पर गोल टिक (<code>●</code>) से आप चयनित आइटम्स को Confirm Delete या Restore कर सकते हैं।",
    "Deleted entries remain in <strong>Recovery</strong> for <strong>30 days</strong> with four single-row buttons — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong> — where Mark reveals round dot ticks (<code>●</code>) for selecting items to Confirm Delete or Restore.",
    "ڈیلیٹ شدہ ریکارڈز <strong>Recovery</strong> اسکرین پر <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> بٹنز ملتے ہیں اور Mark سے گول ٹک (<code>●</code>) ظاہر ہوتا ہے۔"
  ],
  [
    "<strong>Backup</strong> बटन खोलने पर आपको <strong>Backup File Name (.json)</strong> का बॉक्स मिलता है जिसमें डिफ़ॉल्ट नाम पहले से भरा रहता है. आप चाहें तो अपना कोई भी नाम लिख कर सिर्फ़ अपने Age Calculation History बॉक्स का JSON बैकअप सेव और इम्पोर्ट कर सकते हैं.",
    "<strong>Backup</strong> बटन खोलने पर आपको <strong>Backup File Name (.json)</strong> का बॉक्स मिलता है जिसमें डिफ़ॉल्ट नाम पहले से भरा रहता है। आप चाहें तो अपना कोई भी नाम लिख कर केवल अपने Age Calculation History बॉक्स का JSON बैकअप सहेज और आयात कर सकते हैं।",
    "Opening <strong>Backup</strong> gives you an editable <strong>Backup File Name (.json)</strong> input prefilled with a default name so you can export and restore JSON backups of your Age Calculation History under any filename you choose.",
    "<strong>Backup</strong> کھولنے پر <strong>Backup File Name (.json)</strong> کا باکس ملتا ہے جس میں ڈیفالٹ نام درج ہوتا ہے اور آپ اپنی مرضی کا نام دے کر صرف Age Calculation History کا JSON بیک اپ محفوظ اور امپورٹ کر سکتے ہیں۔"
  ],
  [
    "अगर आप किसी और टूल का इस्तेमाल भी करते हैं जैसे <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Text to Speech</a>, तो हर टूल अपने अलग डेटा को क्लीन और ऑर्गनाइज़्ड रखता है.",
    "यदि आप किसी अन्य उपकरण का भी उपयोग करते हैं जैसे <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Text to Speech</a>, तो प्रत्येक उपकरण अपना डेटा स्वच्छ और व्यवस्थित रखता है।",
    "Even when you also use companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Text to Speech</a>, each tool keeps its saved records neatly organized.",
    "اگر آپ <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Text to Speech</a> جیسے ٹولز بھی استعمال کرتے ہیں تب بھی ہر ٹول اپنا ڈیٹا صاف رکھتا ہے۔"
  ],
  [
    "<strong>फ़ास्ट हिस्ट्री सर्च और हाईलाइट:</strong> नाम या बर्थ डेट लिखते ही मैचिंग एंट्रीज़ तुरंत फ़िल्टर और ग्रीन हाईलाइट होती हैं.",
    "<strong>त्वरित इतिहास खोज और हाईलाइट:</strong> नाम या जन्मतिथि लिखते ही मेल खाने वाली प्रविष्टियाँ तुरंत फ़िल्टर और हरे रंग में हाईलाइट होती हैं।",
    "<strong>Fast History Search &amp; Highlight:</strong> Filter saved names or dates immediately with green match highlighting.",
    "<strong>فوری ہسٹری سرچ اور ہائی لائٹ:</strong> نام یا تاریخ پیدائش لکھتے ہی متعلقہ ریکارڈز فوری فلٹر اور سبز ہائی لائٹ ہوتے ہیں۔"
  ],
  [
    "<strong>30-दिन रिकवरी और 4-बटन बार:</strong> एक ही रो में Back, Mark, All Delete और Restore बटनों से रिकवरी आसान होती है.",
    "<strong>30-दिन रिकवरी और 4-बटन बार:</strong> एक ही पंक्ति में Back, Mark, All Delete और Restore बटनों से रिकवरी सरल होती है।",
    "<strong>30-Day Recovery &amp; 4-Button Bar:</strong> Manage 30-day deleted records cleanly using Back, Mark, All Delete, and Restore in one row.",
    "<strong>30 دن ریکوری اور 4 بٹنز بار:</strong> ایک ہی لائن میں Back، Mark، All Delete اور Restore بٹنز سے ریکوری آسان ہوتی ہے۔"
  ],
  [
    "<strong>एडिटेबल बैकअप फ़ाइल नेम (.json):</strong> डिफ़ॉल्ट नाम के साथ अपना कस्टम फ़ाइल नेम डाल कर JSON बैकअप डाउनलोड और रिस्टोर करें.",
    "<strong>संपादन योग्य बैकअप फ़ाइल नाम (.json):</strong> डिफ़ॉल्ट नाम के साथ अपना कस्टम फ़ाइल नाम डालकर JSON बैकअप डाउनलोड और पुनर्स्थापित करें।",
    "<strong>Editable Backup File Name (.json):</strong> Save and import JSON backups using the prefilled default name or your own custom filename.",
    "<strong>کسٹم بیک اپ فائل نیم (.json):</strong> ڈیفالٹ نام یا اپنی مرضی کے نام کے ساتھ JSON بیک اپ محفوظ اور امپورٹ کریں۔"
  ],
  [
    "<strong>बैकअप टिप:</strong> ज़रूरी बर्थ डेट्स और रिमाइंडर्स का JSON बैकअप अपने कस्टम फ़ाइल नेम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>बैकअप सुझाव:</strong> महत्वपूर्ण जन्मतिथियों और रिमाइंडर का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Backup Tip:</strong> Download a JSON backup with a custom filename to keep important birth dates and reminders safe across browser resets.",
    "<strong>بیک اپ ٹپ:</strong> اہم تاریخ پیدائش اور ریمائنڈرز کا JSON بیک اپ کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, राउंडेड फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, गोल कोनों वाला फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Rounded Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، گول کناروں والا فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन में Israr Tool Zone के दूसरे फ़्री टूल्स के कार्ड्स मिलते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस, सॉर्ट बटन्स (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन का पूरा सिस्टम काम करता है.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग में Israr Tool Zone के अन्य निःशुल्क टूल्स के कार्ड्स मिलते हैं। यहाँ खोज बार, हालिया खोज सुझाव, क्रमबद्ध बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन प्रणाली कार्य करती है।",
    "Below the history section, <strong>Explore More Free Tools</strong> presents interactive cards for companion Israr Tool Zone utilities with search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن میں Israr Tool Zone کے دیگر ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز اور پیجینیشن موجود ہیں۔"
  ],
  [
    "सबसे नीचे राउंडेड कॉर्नर्स वाला रिस्पॉन्सिव फ़ुटर दिया गया है जिसमें सोशल आइकन्स और पॉलिसी लिंक्स मौजूद हैं. साथ ही <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर नए अपडेट्स और टूल्स रेगुलरली पब्लिश किए जाते हैं.",
    "सबसे नीचे गोल कोनों वाला उत्तरदायी फ़ुटर दिया गया है जिसमें सोशल आइकन और नीति लिंक उपस्थित हैं। साथ ही <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर नए अपडेट और टूल्स नियमित रूप से प्रकाशित किए जाते हैं।",
    "At the bottom sits a rounded-corner responsive footer with social icons and policy links, while new tools and updates continue to roll out on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "سب سے نیچے گول کناروں والا ریسپانسیو فوٹر دیا گیا ہے جس میں سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> پر نئے ٹولز اور اپ ڈیٹس آتے رہتے ہیں۔"
  ],
  [
    "पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> का ध्यान रखा गया है ताकि मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> का ध्यान रखा गया है ताकि मोबाइल या डेस्कटॉप पर पृष्ठ कभी दाईं ओर न खिसके।",
    "Strict box-sizing, flex/grid minimum-width rules, and horizontal overflow guards prevent any right-side drift on both mobile and desktop screens.",
    "مکمل لے آؤٹ میں اوور فلو کنٹرول رکھا گیا ہے تاکہ موبائل یا ڈیسک ٹاپ پر صفحہ کبھی دائیں جانب نہ کھنچے۔"
  ],
  [
    "Light Mode और Dark Mode दोनों में फ़ुटर और ड्रॉअर के सोशल आइकन्स और टेक्स्ट साफ़ दिखते हैं ताकि पढ़ने में कोई दिक़्क़त न आए.",
    "Light Mode और Dark Mode दोनों में फ़ुटर और ड्रॉअर के सोशल आइकन और टेक्स्ट स्पष्ट दिखते हैं ताकि पढ़ने में कोई कठिनाई न आए।",
    "Social icons and footer text remain clear and legible across both Light Mode and Dark Mode.",
    "لائٹ اور ڈارک دونوں موڈز میں فوٹر اور ڈراور کے سوشل آئیکنز اور متن بالکل واضح نظر آتے ہیں۔"
  ],
  [
    "<strong>रिलेटेड टूल्स कार्ड्स ग्रिड:</strong> सर्च और सॉर्ट टैब्स के साथ कम्पेनियन टूल्स एक ही जगह आसानी से मिल जाते हैं.",
    "<strong>संबंधित टूल्स कार्ड ग्रिड:</strong> खोज और क्रमबद्ध टैब के साथ सहायक उपकरण एक ही स्थान पर सरलता से मिल जाते हैं।",
    "<strong>Related Tools Cards Grid:</strong> Browse and filter companion tools effortlessly using search and sort tabs.",
    "<strong>ریلیٹڈ ٹولز کارڈز گرڈ:</strong> سرچ اور سورٹ ٹیبز کے ساتھ ساتھی ٹولز آسانی سے مل جاتے ہیں۔"
  ],
  [
    "<strong>राउंडेड रिस्पॉन्सिव फ़ुटर:</strong> ऊपर से गोल कोनों वाला फ़ुटर और क्लीन सोशल बटन्स पेज को बैलेंस्ड फ़िनिश देते हैं.",
    "<strong>गोल कोनों वाला रिस्पॉन्सिव फ़ुटर:</strong> ऊपर से गोल कोनों वाला फ़ुटर और स्वच्छ सोशल बटन पृष्ठ को संतुलित रूप देते हैं।",
    "<strong>Rounded Responsive Footer:</strong> Smooth rounded corners and crisp social icons give the page a clean bottom finish.",
    "<strong>گول کناروں والا فوٹر:</strong> ہموار گول کنارے اور سوشل آئیکنز صفحے کو متوازن شکل دیتے ہیں۔"
  ],
  [
    "<strong>नो राइट-साइड ड्रिफ़्ट:</strong> छोटी स्क्रीन पर भी हर रो, ड्रॉपडाउन और कार्ड व्यूपोर्ट के अंदर फ़िट रहता है.",
    "<strong>दाईं ओर फैलाव नहीं:</strong> छोटी स्क्रीन पर भी प्रत्येक पंक्ति, ड्रॉपडाउन और कार्ड व्यूपोर्ट के भीतर फिट रहता है।",
    "<strong>No Right-Side Drift:</strong> Rows, selects, and cards stay contained within the viewport on narrow screens.",
    "<strong>دائیں جانب کھنچاؤ نہیں:</strong> چھوٹی اسکرین پر بھی ہر قطار اور کارڈ اسکرین کے اندر رہتا ہے۔"
  ],
  [
    "<strong>लेआउट टिप:</strong> नए टूल्स और अपडेट्स के लिए फ़ुटर के सोशल आइकन्स से जुड़ें और किसी भी पेज पर हॉरिज़ॉन्टल स्क्रॉल न आने दें.",
    "<strong>लेआउट सुझाव:</strong> नए टूल्स और अपडेट के लिए फ़ुटर के सोशल आइकन से जुड़ें और किसी भी पृष्ठ पर क्षैतिज स्क्रॉल न आने दें।",
    "<strong>Layout Tip:</strong> Follow the footer social icons for tool updates and enjoy clean, drift-free mobile viewing.",
    "<strong>لے آؤٹ ٹپ:</strong> نئے ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز سے جڑیں اور صاف ویو کا لطف اٹھائیں۔"
  ],
  [
    "6. 5-लैंग्वेज इंस्टेंट आर्टिकल स्विचर और फ़ाइनल कन्क्लूज़न",
    "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष",
    "6. 5-Language Instant Article Switcher and Final Conclusion",
    "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ"
  ],
  [
    "आर्टिकल के ऊपर दिए गए <strong>Language</strong> ड्रॉपडाउन से आप Roman, Roman Hindi, Only Hindi, English और Urdu के बीच तुरंत भाषा बदल सकते हैं. जैसे ही आप भाषा चुनते हैं, बिना पेज रीलोड किए पूरा आर्टिकल उसी भाषा में बदल जाता है और उर्दू चुनते ही टेक्स्ट डायरेक्शन RTL हो जाती है.",
    "लेख के ऊपर दिए गए <strong>Language</strong> ड्रॉपडाउन से आप Roman, Roman Hindi, Only Hindi, English और Urdu के बीच तुरंत भाषा बदल सकते हैं। जैसे ही आप भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा लेख उसी भाषा में बदल जाता है और उर्दू चुनते ही टेक्स्ट दिशा RTL हो जाती है।",
    "Using the <strong>Language</strong> dropdown above the guide, you can switch across Roman, Roman Hindi, Only Hindi, English, and Urdu instantaneously without reloading, with Urdu automatically enabling RTL alignment.",
    "آرٹیکل کے اوپر موجود <strong>Language</strong> ڈراپ ڈاؤن سے آپ Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان فوری زبان بدل سکتے ہیں اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "हर भाषा में पूरे आर्टिकल की लंबाई और सभी सेक्शन्स बराबर रखे गए हैं ताकि भाषा बदलने पर कोई हिस्सा कम या ग़ायब न हो.",
    "प्रत्येक भाषा में पूरे लेख की लंबाई और सभी अनुभाग समान रखे गए हैं ताकि भाषा बदलने पर कोई भाग कम या लुप्त न हो।",
    "Every language keeps all sections and full article length intact so switching languages never trims or shortens the guide.",
    "ہر زبان میں پورے آرٹیکل کی لمبائی اور تمام حصے برابر رکھے گئے ہیں تاکہ زبان بدلنے پر کوئی حصہ کم نہ ہو۔"
  ],
  [
    "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML में बिना iframe के स्मूदली चलता है और हर डिवाइस पर फ़ास्ट रिस्पॉन्स देता है.",
    "यह उपकरण ब्लॉगर पर सीधे स्टैंडअलोन HTML में बिना iframe के सुचारू रूप से चलता है और प्रत्येक डिवाइस पर तेज़ प्रतिक्रिया देता है।",
    "Designed to run directly as standalone HTML on Blogger without an outer iframe wrapper, the calculator delivers fast, reliable performance across devices.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML میں بغیر iframe کے آسانی سے چلتا ہے اور تیز رسپانس دیتا ہے۔"
  ],
  [
    "अंत में <strong>Israr Tool Zone Age Calculator PRO</strong> अपनी या अपनों की एग्ज़ैक्ट एज, बर्थडे काउंटडाउन और माइलस्टोन्स जानने का एक आसान और भरोसेमंद तरीक़ा है.",
    "अंत में <strong>Israr Tool Zone Age Calculator PRO</strong> अपनी या अपनों की सटीक आयु, जन्मदिन काउंटडाउन और मील के पत्थर जानने का एक सरल और विश्वसनीय माध्यम है।",
    "In short, <strong>Israr Tool Zone Age Calculator PRO</strong> gives you a simple, reliable way to check exact age, birthday countdowns, and milestones anytime.",
    "آخر میں <strong>Israr Tool Zone Age Calculator PRO</strong> اپنی یا عزیزوں کی درست عمر، سالگرہ کاؤنٹ ڈاؤن اور سنگِ میل جاننے کا ایک آسان ذریعہ ہے۔"
  ],
  [
    "<strong>इंस्टेंट 5-लैंग्वेज स्विच:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu में एक क्लिक से पूरा आर्टिकल बदलें.",
    "<strong>त्वरित 5-भाषा स्विच:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu में एक क्लिक से पूरा लेख बदलें।",
    "<strong>Instant 5-Language Switch:</strong> Translate the entire article in one tap across Roman, Roman Hindi, Only Hindi, English, and Urdu.",
    "<strong>5 زبانوں کا فوری سوئچ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu میں ایک کلک سے پورا آرٹیکل بدلیں۔"
  ],
  [
    "<strong>फ़ुल आर्टिकल लेंथ प्रिजर्व्ड:</strong> भाषा बदलने पर पूरा आर्टिकल सेम लेंथ और स्ट्रक्चर के साथ दिखता है.",
    "<strong>पूर्ण लेख लंबाई सुरक्षित:</strong> भाषा बदलने पर पूरा लेख समान लंबाई और संरचना के साथ दिखाई देता है।",
    "<strong>Full Article Length Preserved:</strong> Switching languages keeps the complete guide intact without shortening any section.",
    "<strong>مکمل لمبائی برقرار:</strong> زبان بدلنے پر پورا آرٹیکل مکمل لمبائی کے ساتھ نظر آتا ہے۔"
  ],
  [
    "<strong>फ़ास्ट स्टैंडअलोन ब्लॉगर सेटअप:</strong> बिना iframe के डायरेक्ट HTML में तेज़ लोड होता है और काम करता है.",
    "<strong>तेज़ स्टैंडअलोन ब्लॉगर सेटअप:</strong> बिना iframe के सीधे HTML में तेज़ लोड होता है और कार्य करता है।",
    "<strong>Fast Standalone Blogger Setup:</strong> Loads quickly as direct standalone HTML with zero iframe overhead.",
    "<strong>تیز اسٹینڈ الون سیٹ اپ:</strong> بغیر iframe کے براہِ راست HTML میں تیزی سے لوڈ ہوتا ہے۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> अपनी DOB डाल कर एग्ज़ैक्ट एज देखें, अलार्म सेट करें और ज़रूरी रिकॉर्ड्स का JSON बैकअप सेफ़ रखें.",
    "<strong>अंतिम नोट:</strong> अपनी जन्मतिथि दर्ज करके सटीक आयु देखें, अलार्म सेट करें और महत्वपूर्ण रिकॉर्ड्स का JSON बैकअप सुरक्षित रखें।",
    "<strong>Final Note:</strong> Check exact age from your birth date, set birthday alarms when helpful, and keep a JSON backup of saved history.",
    "<strong>حتمی نوٹ:</strong> تاریخ پیدائش سے درست عمر چیک کریں، ضرورت پر الارم لگائیں اور JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_agecalc_history_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_agecalc_history_v3", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_agecalc_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_agecalc_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Age Calculation History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Age Calculation History!");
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
          a.download = "agecalc_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_AgeCalc_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Age Calculation History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_AgeCalc_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Age Calculator PRO",
          backupType: "Age Calculation History",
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
            alert("Age Calculation History backup successfully imported and restored!");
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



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

/* 4. IFRAME GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initIsrarIframeTool() {
  var HISTORY_KEY = "israr_iframe_history_v2";
  var RECOVERY_KEY = "israr_iframe_recovery_v3";

  function getEls() {
    return {
      url: document.getElementById("iframe-url"),
      name: document.getElementById("iframe-name"),
      widthSlider: document.getElementById("width-slider"),
      widthValue: document.getElementById("width-value"),
      heightSlider: document.getElementById("height-slider"),
      heightValue: document.getElementById("height-value"),
      radiusSlider: document.getElementById("radius-slider"),
      radiusValue: document.getElementById("radius-value"),
      sizeSlider: document.getElementById("size-slider"),
      sizeValue: document.getElementById("size-value"),
      borderColor: document.getElementById("border-color"),
      randomColorBtn: document.getElementById("random-color-btn"),
      generateBtn: document.getElementById("generate-btn"),
      previewBox: document.getElementById("preview-box"),
      codeOutput: document.getElementById("code-output"),
      copyBtn: document.getElementById("copy-btn"),
      openTabBtn: document.getElementById("open-tab-btn"),
      saveHistoryBtn: document.getElementById("save-history-btn"),
      resetToolBtn: document.getElementById("reset-tool-btn"),
      historyContainer: document.getElementById("historyContainer"),
      historyCount: document.getElementById("history-count"),
      historySearchInput: document.getElementById("historySearchInput"),
      historyAllDeleteBtn: document.getElementById("historyAllDeleteBtn"),
      toast: document.getElementById("toast")
    };
  }

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.style.bottom = "22px";
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(function() { t.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function copyTextSafe(text) {
    var val = String(text || "");
    if (!val) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).catch(function() {});
      }
    } catch (e) {}
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, val.length);
      document.execCommand("copy");
      ta.remove();
    } catch (e) {}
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

  function sanitizeUrl(raw) {
    var u = String(raw || "").trim();
    if (!u) return "https://isrartoolzone.blogspot.com";
    if (!/^https?:\/\//i.test(u)) u = "https://" + u;
    return u;
  }

  function buildIframeData() {
    var els = getEls();
    var url = sanitizeUrl(els.url ? els.url.value : "");
    var name = (els.name && els.name.value.trim()) ? els.name.value.trim() : "IsrarToolZoneFrame";
    var w = els.widthSlider ? els.widthSlider.value : "1000";
    var h = els.heightSlider ? els.heightSlider.value : "600";
    var r = els.radiusSlider ? els.radiusSlider.value : "12";
    var bs = els.sizeSlider ? els.sizeSlider.value : "1";
    var col = els.borderColor ? els.borderColor.value : "#3882F6";

    var rNum = parseInt(r, 10) || 0;
    var overflowRule = rNum > 0 ? " overflow: hidden;" : "";
    var style = "width: " + w + "px; height: " + h + "px; border: " + bs + "px solid " + col + "; border-radius: " + r + "px;" + overflowRule + " max-width: 100%; box-sizing: border-box;";
    var sandboxAttr = "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation";
    var code = "<iframe src=\"" + escapeHtml(url) + "\" name=\"" + escapeHtml(name) + "\" style=\"" + escapeHtml(style) + "\" title=\"" + escapeHtml(name) + "\" sandbox=\"" + sandboxAttr + "\" scrolling=\"yes\" frameborder=\"0\" allowfullscreen=\"true\" loading=\"lazy\"></iframe>";
    return { url: url, name: name, w: w, h: h, r: r, bs: bs, col: col, style: style, code: code };
  }

  function syncSliderLabels() {
    var els = getEls();
    if (els.widthSlider && els.widthValue) els.widthValue.textContent = els.widthSlider.value + "px";
    if (els.heightSlider && els.heightValue) els.heightValue.textContent = els.heightSlider.value + "px";
    if (els.radiusSlider && els.radiusValue) els.radiusValue.textContent = els.radiusSlider.value + "px";
    if (els.sizeSlider && els.sizeValue) els.sizeValue.textContent = els.sizeSlider.value + "px";
  }

  function updatePreview() {
    syncSliderLabels();
    var els = getEls();
    var data = buildIframeData();
    if (els.previewBox) {
      els.previewBox.innerHTML = "";
      var rPx = parseInt(data.r, 10) || 0;
      var bPx = parseInt(data.bs, 10) || 0;
      var clipWrap = document.createElement("div");
      clipWrap.className = "if-preview-clip";
      var wrapStyle = "width: " + data.w + "px; height: " + data.h + "px; max-width: 100%; box-sizing: border-box; overflow: hidden;";
      if (bPx > 0) {
        wrapStyle += " border: " + bPx + "px solid " + data.col + ";";
      }
      if (rPx > 0) {
        wrapStyle += " border-radius: " + rPx + "px; clip-path: inset(0 round " + rPx + "px); -webkit-clip-path: inset(0 round " + rPx + "px);";
      } else {
        wrapStyle += " border-radius: 0px;";
      }
      clipWrap.setAttribute("style", wrapStyle);

      var iframeEl = document.createElement("iframe");
      iframeEl.src = data.url;
      iframeEl.name = data.name;
      iframeEl.title = data.name;
      var innerR = Math.max(0, rPx - bPx);
      var innerStyle = "width: 100%; height: 100%; display: block; border: 0; background: transparent; overflow: hidden;";
      if (innerR > 0) {
        innerStyle += " border-radius: " + innerR + "px; clip-path: inset(0 round " + innerR + "px); -webkit-clip-path: inset(0 round " + innerR + "px);";
      } else {
        innerStyle += " border-radius: 0px;";
      }
      iframeEl.setAttribute("style", innerStyle);
      iframeEl.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation");
      iframeEl.setAttribute("scrolling", "yes");
      iframeEl.setAttribute("frameborder", "0");
      iframeEl.setAttribute("allowfullscreen", "true");
      iframeEl.setAttribute("loading", "lazy");
      clipWrap.appendChild(iframeEl);
      els.previewBox.appendChild(clipWrap);
    }
    if (els.codeOutput) els.codeOutput.value = data.code;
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

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function loadHistoryToControls(item) {
    var els = getEls();
    if (els.url) els.url.value = item.url || "https://isrartoolzone.blogspot.com";
    if (els.name) els.name.value = item.name || "IsrarToolZoneFrame";
    if (els.widthSlider) els.widthSlider.value = item.width || "1000";
    if (els.heightSlider) els.heightSlider.value = item.height || "600";
    if (els.radiusSlider) els.radiusSlider.value = item.radius || "12";
    if (els.sizeSlider) els.sizeSlider.value = item.size || "1";
    if (els.borderColor) els.borderColor.value = item.color || "#3882F6";
    updatePreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded preset ✓");
  }

  function downloadHistoryHtml(item) {
    var safeTitle = escapeHtml(item.title || item.url || "iFrame Embed");
    var out = "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><title>" + safeTitle + "</title></head><body><h2>" + safeTitle + "</h2><div>" + (item.code || "") + "</div></body></html>";
    var blob = new Blob([out], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
    var u = URL.createObjectURL(blob);
    a.href = u;
    a.download = "iframe_" + String(item.title || "embed").replace(/[\\/:*?"<>|]+/g, "_").slice(0, 35) + ".html";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
    showToast("HTML downloaded ✓");
  }

  function downloadHistoryText(item) {
    var txt = item.code || "";
    if (!txt) return;
    var blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
    var a = document.createElement("a");
    var u = URL.createObjectURL(blob);
    a.href = u;
    a.download = "iframe_" + String(item.title || "embed").replace(/[\\/:*?"<>|]+/g, "_").slice(0, 35) + ".txt";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
    showToast("Code downloaded ✓");
  }

  function getHostWebsiteLink() {
    var candidates = [];
    try {
      if (window.top && window.top.location && window.top.location.href) candidates.push(window.top.location.href);
    } catch (e) {}
    try {
      if (document.referrer) candidates.push(document.referrer);
    } catch (e) {}
    try {
      if (window.location && window.location.href) candidates.push(window.location.href);
    } catch (e) {}

    for (var i = 0; i < candidates.length; i++) {
      var u = String(candidates[i] || "").trim();
      if (/^https?:\/\//i.test(u) && u.indexOf("blob:") !== 0 && u.indexOf("data:") !== 0 && u.indexOf("about:") !== 0) {
        return u;
      }
    }
    return "https://isrartoolzone.blogspot.com";
  }

  function shareHistoryWebsite(item) {
    var hostLink = getHostWebsiteLink();
    var codeVal = (item && (item.code || item.text)) ? String(item.code || item.text).trim() : "";
    var combinedText = codeVal ? (hostLink + "\n\n" + codeVal) : hostLink;

    if (navigator.share) {
      navigator.share({
        title: (item && item.title) ? String(item.title) : "Israr Tool Zone iFrame Generator PRO",
        text: combinedText,
        url: hostLink
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        copyTextSafe(combinedText);
        showToast("Link & code copied ✓");
      });
    } else {
      copyTextSafe(combinedText);
      showToast("Link & code copied ✓");
    }
  }

  function deleteHistoryItem(item) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    var rec = readRec();
    rec.unshift({
      id: item.id,
      title: item.title || item.url,
      text: item.code || item.title || "",
      url: item.url,
      name: item.name,
      width: item.width,
      height: item.height,
      radius: item.radius,
      size: item.size,
      color: item.color,
      code: item.code,
      timestamp: new Date().toISOString()
    });
    if (rec.length > 200) rec = rec.slice(0, 200);
    writeRec(rec);

    var hist = readHist().filter(function(h) { return String(h.id) !== String(item.id); });
    writeHist(hist);
    renderHistory();
    showToast("Moved to Recovery");
  }

  function renderHistory() {
    var els = getEls();
    if (!els.historyContainer) return;
    var hist = readHist();
    if (els.historyCount) els.historyCount.textContent = "Total: " + hist.length;
    if (els.historyAllDeleteBtn) els.historyAllDeleteBtn.disabled = hist.length === 0;

    els.historyContainer.innerHTML = "";
    var q = (els.historySearchInput && els.historySearchInput.value ? els.historySearchInput.value : "").toLowerCase().trim();
    var list = hist.filter(function(item) {
      if (!q) return true;
      return String(item.title || "").toLowerCase().includes(q) ||
             String(item.url || "").toLowerCase().includes(q) ||
             String(item.code || "").toLowerCase().includes(q);
    });

    if (!list.length) {
      els.historyContainer.innerHTML = "<p style=\"text-align:center;color:var(--muted);font-size:11.5px;padding:15px;\">History empty" + (q ? " (no match)" : "") + ".</p>";
      return;
    }

    list.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dStr = new Date(item.timestamp).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var metaLine = (item.width || "1000") + "x" + (item.height || "600") + " · Radius:" + (item.radius || "12") + "px · Border:" + (item.size || "1") + "px";

      div.innerHTML =
        "<div class=\"hist-click-area\">" +
          "<div class=\"hist-text-line\">" + highlightHist(item.title || item.url || "iFrame", q) + "</div>" +
          "<div class=\"hist-time-line\">" + escapeHtml(dStr) + " · " + escapeHtml(metaLine) + "</div>" +
        "</div>" +
        "<div class=\"hist-btn-row\">" +
          "<button type=\"button\" class=\"h-btn\" data-html>HTML</button>" +
          "<button type=\"button\" class=\"h-btn\" data-download>Download</button>" +
          "<button type=\"button\" class=\"h-btn\" data-share>Share</button>" +
          "<button type=\"button\" class=\"h-btn del\" data-del>Delete</button>" +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() { loadHistoryToControls(item); });
      div.querySelector("[data-html]").addEventListener("click", function(e) { e.stopPropagation(); downloadHistoryHtml(item); });
      div.querySelector("[data-download]").addEventListener("click", function(e) { e.stopPropagation(); downloadHistoryText(item); });
      div.querySelector("[data-share]").addEventListener("click", function(e) { e.stopPropagation(); shareHistoryWebsite(item); });
      div.querySelector("[data-del]").addEventListener("click", function(e) { e.stopPropagation(); deleteHistoryItem(item); });
      els.historyContainer.appendChild(div);
    });
  }
  window.renderHistoryList = renderHistory;

  document.addEventListener("input", function(e) {
    var target = e.target;
    if (!target) return;
    if (target.matches("#iframe-url, #iframe-name, #width-slider, #height-slider, #radius-slider, #size-slider, #border-color")) {
      updatePreview();
    } else if (target.id === "historySearchInput") {
      renderHistory();
    }
  });

  document.addEventListener("click", function(e) {
    var target = e.target;
    if (!target) return;
    var btn = target.closest("button");
    if (!btn) return;
    var els = getEls();

    if (btn.id === "random-color-btn") {
      e.preventDefault();
      var rnd = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
      if (els.borderColor) els.borderColor.value = rnd;
      updatePreview();
      showToast("Color: " + rnd);
    } else if (btn.id === "generate-btn") {
      e.preventDefault();
      if (els.url && !els.url.value.trim()) els.url.value = "https://isrartoolzone.blogspot.com";
      if (btn._genBusy) return;
      btn._genBusy = true;
      btn.disabled = true;
      var origHtml = btn.innerHTML;
      btn.innerHTML = '<span class="if-gen-ring-wrap"><span class="if-gen-ring-circle"></span><span class="if-gen-ring-num" id="ifGenCounterNum">1</span></span><span>Generating...</span>';
      var numEl = btn.querySelector("#ifGenCounterNum");
      var durationMs = 1000;
      var startTs = (window.performance && performance.now) ? performance.now() : Date.now();
      var finished = false;
      function finishGen() {
        if (finished) return;
        finished = true;
        if (numEl) numEl.textContent = "✓";
        var labelSpan = btn.querySelectorAll("span")[2];
        if (labelSpan) labelSpan.textContent = "Generated";
        updatePreview();
        addUserActivity("Generated iFrame Code", buildIframeData().url, "");
        showToast("iFrame code generated ✓");
        setTimeout(function() {
          btn.innerHTML = origHtml;
          btn.disabled = false;
          btn._genBusy = false;
        }, 220);
      }
      function stepCounter(now) {
        var curNow = (typeof now === "number" && now > 0) ? now : ((window.performance && performance.now) ? performance.now() : Date.now());
        var elapsed = curNow - startTs;
        var progress = Math.min(1, Math.max(0, elapsed / durationMs));
        var currentCount = Math.min(99, Math.max(1, Math.floor(progress * 98) + 1));
        if (numEl) numEl.textContent = String(currentCount);
        if (progress < 1) {
          requestAnimationFrame(stepCounter);
        } else {
          if (numEl) numEl.textContent = "99";
          setTimeout(finishGen, 40);
        }
      }
      requestAnimationFrame(stepCounter);
      setTimeout(finishGen, 1120);
    } else if (btn.id === "copy-btn") {
      e.preventDefault();
      if (!els.codeOutput || !els.codeOutput.value) updatePreview();
      copyTextSafe(els.codeOutput ? els.codeOutput.value : buildIframeData().code);
      showToast("Code copied ✓");
    } else if (btn.id === "open-tab-btn") {
      e.preventDefault();
      window.open(buildIframeData().url, "_blank", "noopener,noreferrer");
    } else if (btn.id === "reset-tool-btn") {
      e.preventDefault();
      if (els.url) els.url.value = "https://isrartoolzone.blogspot.com";
      if (els.name) els.name.value = "IsrarToolZoneFrame";
      if (els.widthSlider) els.widthSlider.value = "1000";
      if (els.heightSlider) els.heightSlider.value = "600";
      if (els.radiusSlider) els.radiusSlider.value = "12";
      if (els.sizeSlider) els.sizeSlider.value = "1";
      if (els.borderColor) els.borderColor.value = "#3882F6";
      updatePreview();
      showToast("Reset complete ✓");
    } else if (btn.id === "save-history-btn") {
      e.preventDefault();
      var data = buildIframeData();
      var hist = readHist();
      var entry = {
        id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 6),
        title: data.name || data.url,
        url: data.url,
        name: data.name,
        width: data.w,
        height: data.h,
        radius: data.r,
        size: data.bs,
        color: data.col,
        code: data.code,
        timestamp: Date.now()
      };
      hist.unshift(entry);
      if (hist.length > 200) hist = hist.slice(0, 200);
      writeHist(hist);
      addUserActivity("Saved iFrame Preset", entry.title, "");
      renderHistory();
      showToast("Saved to history ✓");
    } else if (btn.id === "historyAllDeleteBtn") {
      e.preventDefault();
      var curHist = readHist();
      if (!curHist.length) return;
      if (!confirm("Delete ALL history? Items will move to Recovery.")) return;
      var rec = readRec();
      var moved = curHist.map(function(item) {
        return {
          id: item.id,
          title: item.title || item.url,
          text: item.code || item.title || "",
          url: item.url,
          name: item.name,
          width: item.width,
          height: item.height,
          radius: item.radius,
          size: item.size,
          color: item.color,
          code: item.code,
          timestamp: new Date().toISOString()
        };
      });
      writeRec(moved.concat(rec));
      writeHist([]);
      renderHistory();
      showToast("All moved to Recovery");
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      updatePreview();
      renderHistory();
    });
  } else {
    updatePreview();
    renderHistory();
  }
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone iFrame Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन iFrame Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन iFrame Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone iFrame Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون iFrame Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "अपनी वेबसाइट या ब्लॉग पोस्ट के अंदर किसी एक्सटर्नल पेज, वीडियो, मैप या वेब टूल को एम्बेड करने के लिए क्लीन iframe कोड का होना बहुत ज़रूरी होता है. हाथ से width, height, border radius aur border color लिखने में अक्सर टाइपिंग मिस्टेक ya लेआउट ब्रेक हो जाता है. इसी काम ko फ़ास्ट और एरर-फ़्री बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>iFrame Generator PRO</strong> बनाया गया है.",
    "अपनी वेबसाइट या ब्लॉग पोस्ट के भीतर किसी बाह्य पृष्ठ, वीडियो, मानचित्र या वेब टूल को एम्बेड करने के लिए स्वच्छ iframe कोड का होना अत्यंत आवश्यक होता है। मैन्युअल रूप से चौड़ाई, ऊँचाई, बॉर्डर रेडियस और बॉर्डर रंग लिखने में प्रायः त्रुटि या लेआउट टूटने की समस्या आती है। इसी कार्य को तीव्र और त्रुटि-रहित बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>iFrame Generator PRO</strong> बनाया गया है।",
    "Embedding external pages, videos, maps, or web utilities inside a blog post or site requires clean HTML iframe markup. Hand-coding dimensions, border radius, and border colors often introduces typos or layout breaks, so <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>iFrame Generator PRO</strong>.",
    "اپنی ویب سائٹ یا بلاگ پوسٹ میں بیرونی صفحات، ویڈیوز، نقشے یا ٹولز ایمبیڈ کرنے کے لیے صاف iframe کوڈ ضروری ہوتا ہے، اور اسی سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>iFrame Generator PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. iFrame Generator PRO क्या है और Responsive Embed Code कैसे बनता है?",
    "1. iFrame Generator PRO क्या है और Responsive Embed Code कैसे बनता है?",
    "1. What Is iFrame Generator PRO and How Does Embed Code Generation Work?",
    "1. iFrame Generator PRO کیا ہے اور Responsive Embed Code کیسے بنتا ہے؟"
  ],
  [
    "आप टारगेट URL और फ़्रेम टाइटल डालकर स्लाइडर्स के ज़रिए width, height, border radius और border size एडजस्ट कर सकते हैं और लाइव प्रीव्यू में तुरंत आउटपुट देख सकते हैं. हमारा यह एडवांस्ड <strong>iFrame Generator PRO</strong> loading=lazy aur allowfullscreen=true के साथ ready-to-paste HTML iframe टैग बनाता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "आप लक्ष्य URL और फ़्रेम शीर्षक डालकर स्लाइडर के माध्यम से चौड़ाई, ऊँचाई, बॉर्डर रेडियस और बॉर्डर आकार समायोजित कर सकते हैं तथा लाइव प्रीव्यू में तुरंत परिणाम देख सकते हैं। हमारा यह उन्नत <strong>iFrame Generator PRO</strong> loading=lazy और allowfullscreen=true सहित तैयार HTML iframe टैग बनाता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Enter a target URL and frame title, adjust width, height, border radius, and border size via sliders, and preview the frame live — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available whenever you need stylish text shadows.",
    "مطلوبہ URL اور ٹائٹل درج کر کے سلائیڈرز کے ذریعے چوڑائی، اونچائی، ریڈیس اور بارڈر سیٹ کریں اور لائیو پریویو دیکھیں، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "यहाँ आपको <strong>Random</strong> कलर पिकर बटन मिलता है जिससे आप एक टैप में नया बॉर्डर कलर चुन सकते हैं और <strong>0px</strong> सेट करके बॉर्डरलेस फ़्रेम बना सकते हैं.",
    "यहाँ आपको <strong>Random</strong> रंग चयन बटन मिलता है जिससे आप एक टैप में नया बॉर्डर रंग चुन सकते हैं और <strong>0px</strong> निर्धारित करके बॉर्डर-रहित फ़्रेम बना सकते हैं।",
    "A built-in <strong>Random</strong> color button lets you pick a fresh border color in one tap, or set Border Size to <strong>0px</strong> for a clean borderless frame.",
    "یہاں <strong>Random</strong> کلر بٹن موجود ہے جس سے ایک کلک میں نیا بارڈر کلر منتخب کیا جا سکتا ہے یا <strong>0px</strong> کر کے بارڈر کے بغیر فریم بنایا جا سکتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप <strong>Test Live</strong> बटन पर क्लिक करके टारगेट URL को नए ब्राउज़र टैब में खोल कर चेक कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप <strong>Test Live</strong> बटन पर क्लिक करके लक्ष्य URL को नए ब्राउज़र टैब में खोलकर जाँच सकते हैं।",
    "Following workflow 1.1, click <strong>Test Live</strong> to open the target URL in a new browser tab anytime.",
    "ورک فلو 1.1 کے مطابق <strong>Test Live</strong> بٹن دبا کر مطلوبہ URL کو نئے ٹیب میں چیک کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ <strong>Copy Code</strong> दबाकर आप जेनरेटेड iframe टैग को तुरंत कॉपी कर सकते हैं और अपने ब्लॉग या वेबसाइट एडिटर में पेस्ट कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार <strong>Copy Code</strong> दबाकर आप बने हुए iframe टैग को तुरंत कॉपी कर सकते हैं और अपने ब्लॉग या वेबसाइट एडिटर में पेस्ट कर सकते हैं।",
    "Following workflow 1.2, tap <strong>Copy Code</strong> to copy the generated iframe tag and paste it straight into your post or page.",
    "ورک فلو 1.2 کے مطابق <strong>Copy Code</strong> دبا کر تیار شدہ iframe کوڈ کاپی کریں اور اپنی ویب سائٹ یا بلاگ میں پیسٹ کریں۔"
  ],
  [
    "<strong>लाइव स्लाइडर्स और इंस्टेंट प्रीव्यू:</strong> Width, Height, Border Radius और Border Size बदलते ही प्रीव्यू और कोड तुरंत अपडेट होते हैं.",
    "<strong>लाइव स्लाइडर और त्वरित प्रीव्यू:</strong> चौड़ाई, ऊँचाई, बॉर्डर रेडियस और बॉर्डर आकार बदलते ही प्रीव्यू और कोड तुरंत अपडेट होते हैं।",
    "<strong>Live Sliders &amp; Instant Preview:</strong> Both the live preview and embed code update immediately as you drag width, height, radius, and border sliders.",
    "<strong>لائیو سلائیڈرز اور فوری پریویو:</strong> چوڑائی، اونچائی، ریڈیس اور بارڈر بدلتے ہی پریویو اور کوڈ فوراً اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "<strong>लेज़ी लोडिंग और फ़ुलस्क्रीन रेडी:</strong> जेनरेटेड कोड में loading=lazy aur allowfullscreen=true एट्रिब्यूट्स पहले से शामिल रहते हैं.",
    "<strong>लेज़ी लोडिंग और फ़ुलस्क्रीन तैयार:</strong> बने हुए कोड में loading=lazy और allowfullscreen=true विशेषताएँ पहले से सम्मिलित रहती हैं।",
    "<strong>Lazy Loading &amp; Fullscreen Ready:</strong> Generated embed snippets include loading=lazy and allowfullscreen=true by default.",
    "<strong>لیزی لوڈنگ اور فل اسکرین:</strong> تیار شدہ کوڈ میں loading=lazy اور allowfullscreen=true پہلے سے شامل ہوتے ہیں۔"
  ],
  [
    "<strong>वन-टैप रैंडम कलर और Reset:</strong> नया बॉर्डर कलर तुरंत ट्राई करें या Reset से डिफ़ॉल्ट सेटिंग्स पर वापस आएँ.",
    "<strong>एक-टैप रैंडम रंग और Reset:</strong> नया बॉर्डर रंग तुरंत आज़माएँ या Reset से डिफ़ॉल्ट सेटिंग्स पर वापस आएँ।",
    "<strong>One-Tap Random Color &amp; Reset:</strong> Cycle border colors with Random or restore defaults anytime with Reset.",
    "<strong>فوری رینڈم کلر اور Reset:</strong> نیا بارڈر کلر آزمائیں یا Reset سے ابتدائی سیٹنگ بحال کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना टारगेट URL और फ़्रेम टाइटल डालकर width और height स्लाइडर्स सेट करें.",
    "<strong>जाँच सूची 1.1:</strong> अपना लक्ष्य URL और फ़्रेम शीर्षक डालकर चौड़ाई और ऊँचाई स्लाइडर सेट करें।",
    "<strong>Checklist 1.1:</strong> Enter your target URL and frame title, then adjust width and height sliders.",
    "<strong>چیک لسٹ 1.1:</strong> مطلوبہ URL اور ٹائٹل درج کر کے چوڑائی اور اونچائی سلائیڈرز سیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> बॉर्डर रेडियस और बॉर्डर कलर सेट करने के बाद Generate iFrame Code दबाएँ और Copy Code करें.",
    "<strong>जाँच सूची 1.2:</strong> बॉर्डर रेडियस और बॉर्डर रंग सेट करने के बाद Generate iFrame Code दबाएँ और Copy Code करें।",
    "<strong>Checklist 1.2:</strong> Set border radius and color, click Generate iFrame Code, and tap Copy Code.",
    "<strong>چیک لسٹ 1.2:</strong> بارڈر ریڈیس اور کلر سیٹ کر کے Generate iFrame Code دبائیں اور کوڈ کاپی کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> max-width: 100% और loading=lazy की वजह से आपका एम्बेडेड फ़्रेम रिस्पॉन्सिव रहता है और पेज लोड स्पीड पर बोझ नहीं पड़ता.",
    "<strong>मुख्य लाभ:</strong> max-width: 100% और loading=lazy के कारण आपका एम्बेडेड फ़्रेम उत्तरदायी रहता है और पृष्ठ लोड गति पर अतिरिक्त भार नहीं पड़ता।",
    "<strong>Core Advantage:</strong> Built-in max-width: 100% and loading=lazy keep embedded frames responsive without slowing initial page load.",
    "<strong>بنیادی فائدہ:</strong> max-width: 100% اور loading=lazy کی بدولت ایمبیڈڈ فریم ریسپانسیو رہتا ہے اور صفحہ تیزی سے کھلتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone iFrame Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone iFrame Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone iFrame Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone iFrame Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Saved iFrame History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Saved iFrame History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Saved iFrame History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Saved iFrame History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Custom Dimensions, Border Styling और Embed Code Export का स्मार्ट उपयोग",
    "3. Custom Dimensions, Border Styling और Embed Code Export का स्मार्ट उपयोग",
    "3. Smart Use of Dimensions, Border Styling, and Embed Export",
    "3. سائز، بارڈر اسٹائلنگ اور کوڈ ایکسپورٹ کا اسمارٹ استعمال"
  ],
  [
    "Width aur Height स्लाइडर्स se aap डेस्कटॉप ya कॉम्पैक्ट कार्ड ke हिसाब se सटीक पिक्सेल साइज़ सेट kar sakte hain. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "चौड़ाई और ऊँचाई स्लाइडर से आप डेस्कटॉप या कॉम्पैक्ट कार्ड के अनुसार सटीक पिक्सेल आकार निर्धारित कर सकते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Use the width and height sliders to dial in exact pixel dimensions for your layout, while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> are handy whenever you need unit conversions or text counts.",
    "چوڑائی اور اونچائی سلائیڈرز سے مطلوبہ سائز سیٹ کریں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "रिज़ल्ट्स पैनल के नीचे <strong>Copy Code</strong>, <strong>Save</strong> और <strong>Reset</strong> बटन दिए गए हैं जिससे आप कोड कॉपी करने या प्रीसेट सेव करने का कार्य तुरंत कर सकते हैं.",
    "परिणाम पैनल के नीचे <strong>Copy Code</strong>, <strong>Save</strong> और <strong>Reset</strong> बटन दिए गए हैं जिससे आप कोड कॉपी करने या प्रीसेट सहेजने का कार्य तुरंत कर सकते हैं।",
    "Below the embed code box sit <strong>Copy Code</strong>, <strong>Save</strong>, and <strong>Reset</strong> so you can copy snippets or store presets in one tap.",
    "کوڈ باکس کے نیچے <strong>Copy Code</strong>، <strong>Save</strong> اور <strong>Reset</strong> بٹنز دیے گئے ہیں جن سے کوڈ کاپی یا محفوظ کرنا آسان ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ किसी प्रीसेट को दोबारा एडिट करने के लिए नीचे हिस्ट्री कार्ड पर टैप करें — वह तुरंत ऊपर स्लाइडर और इनपुट में लोड हो जाता है.",
    "कार्यप्रवाह 3.1 के अनुसार किसी प्रीसेट को पुनः संपादित करने के लिए नीचे हिस्ट्री कार्ड पर टैप करें — वह तुरंत ऊपर स्लाइडर और इनपुट में लोड हो जाता है।",
    "Following workflow 3.1, tap any history item below to reload its URL, dimensions, and border settings back into the top controls.",
    "ورک فلو 3.1 کے مطابق کسی بھی ہسٹری آئٹم پر کلک کرنے سے اس کی سیٹنگز دوبارہ اوپر لوڈ ہو جاتی ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ आप हर सेव्ड प्रीसेट का स्टैंडअलोन .html टेस्ट पेज या .txt कोड फ़ाइल भी डाउनलोड कर सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार आप प्रत्येक सहेजे गए प्रीसेट का स्टैंडअलोन .html टेस्ट पृष्ठ या .txt कोड फ़ाइल भी डाउनलोड कर सकते हैं।",
    "Following workflow 3.2, download a standalone .html preview file or .txt code snippet for any saved preset.",
    "ورک فلو 3.2 کے مطابق ہر محفوظ پری سیٹ کی .html یا .txt فائل ڈاؤن لوڈ کی جا سکتی ہے۔"
  ],
  [
    "<strong>त्वरित नियंत्रण रीलोड:</strong> हिस्ट्री कार्ड पर टैप करते ही सभी स्लाइडर और इनपुट स्वतः निर्धारित हो जाते हैं.",
    "<strong>त्वरित नियंत्रण रीलोड:</strong> हिस्ट्री कार्ड पर टैप करते ही सभी स्लाइडर और इनपुट स्वतः निर्धारित हो जाते हैं।",
    "<strong>Instant Control Reload:</strong> Clicking a saved history card loads all sliders and fields back into the editor.",
    "<strong>فوری سیٹنگ لوڈ:</strong> ہسٹری کارڈ پر کلک کرتے ہی تمام سلائیڈرز اور ان پٹس خود بخود اپ ڈیٹ ہو جاتے ہیں۔"
  ],
  [
    "<strong>HTML और TXT फ़ाइल निर्यात:</strong> अपने एम्बेड कोड को .html टेस्ट पृष्ठ या .txt फ़ाइल के रूप में सहेजें.",
    "<strong>HTML और TXT फ़ाइल निर्यात:</strong> अपने एम्बेड कोड को .html टेस्ट पृष्ठ या .txt फ़ाइल के रूप में सहेजें।",
    "<strong>HTML &amp; TXT File Export:</strong> Export your iframe snippet as a ready-to-view .html file or .txt file.",
    "<strong>HTML اور TXT ایکسپورٹ:</strong> ایمبیڈ کوڈ کو .html یا .txt فائل میں محفوظ کریں۔"
  ],
  [
    "<strong>कस्टम रंग चयन + रैंडमाइज़र:</strong> Hex रंग चयन या Random बटन से बॉर्डर का रंग तुरंत बदलें.",
    "<strong>कस्टम रंग चयन + रैंडमाइज़र:</strong> Hex रंग चयन या Random बटन से बॉर्डर का रंग तुरंत बदलें।",
    "<strong>Custom Color Picker + Randomizer:</strong> Pick exact hex colors or generate random border colors in one click.",
    "<strong>کسٹم کلر اور Random بٹن:</strong> ایک کلک میں بارڈر کا نیا رنگ منتخب کریں۔"
  ],
  [
    "<strong>जाँच सूची 3.1:</strong> प्रकाशित करने से पहले प्रीव्यू बॉक्स में iframe का संरेखण और आकार अवश्य जाँचें.",
    "<strong>जाँच सूची 3.1:</strong> प्रकाशित करने से पहले प्रीव्यू बॉक्स में iframe का संरेखण और आकार अवश्य जाँचें।",
    "<strong>Checklist 3.1:</strong> Check frame sizing and border styling in the live preview before publishing.",
    "<strong>چیک لسٹ 3.1:</strong> شائع کرنے سے پہلے لائیو پریویو میں فریم کا سائز اور اسٹائل چیک کریں۔"
  ],
  [
    "<strong>जाँच सूची 3.2:</strong> आवश्यक iframe प्रीसेट को Save बटन से इतिहास में संग्रहीत करें.",
    "<strong>जाँच सूची 3.2:</strong> आवश्यक iframe प्रीसेट को Save बटन से इतिहास में संग्रहीत करें।",
    "<strong>Checklist 3.2:</strong> Click Save to keep frequently used iframe configurations in history.",
    "<strong>چیک لسٹ 3.2:</strong> اہم سیٹنگز کو Save بٹن سے ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>सर्वोत्तम अभ्यास:</strong> किसी बाह्य साइट को एम्बेड करते समय जाँचें कि वह साइट X-Frame-Options के माध्यम से एम्बेडिंग की अनुमति देती हो.",
    "<strong>सर्वोत्तम अभ्यास:</strong> किसी बाह्य साइट को एम्बेड करते समय जाँचें कि वह साइट X-Frame-Options के माध्यम से एम्बेडिंग की अनुमति देती हो।",
    "<strong>Best Practice:</strong> Ensure the target site permits framing (X-Frame-Options / CSP) when embedding external pages.",
    "<strong>بہترین طریقہ:</strong> کسی بھی بیرونی سائٹ کو ایمبیڈ کرتے وقت دیکھ لیں کہ وہ فریم کی اجازت دیتی ہو۔"
  ],
  [
    "4. Saved iFrame History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Saved iFrame History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Saved iFrame History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Saved iFrame History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Saved iFrame History</strong> बॉक्स mein aapke saved presets (200 latest entries tak) आयाम और समय विवरण के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "नीचे <strong>Saved iFrame History</strong> बॉक्स में आपके सहेजे गए प्रीसेट (200 नवीनतम प्रविष्टियों तक) आयाम और समय विवरण के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Saved iFrame History</strong> storing up to 200 presets with dimensions, timestamps, and <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Saved iFrame History</strong> باکس میں محفوظ پری سیٹس کے ساتھ <strong>HTML</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Saved iFrame History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Saved iFrame History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Saved iFrame History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Saved iFrame History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Saved iFrame History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Saved iFrame History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Saved iFrame History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Saved iFrame History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी saved हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण सहेजे गए इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important saved history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "पेज ke sabse neeche ek rounded-corner full-width responsive footer lagaya gaya hai jisme Facebook, Telegram, Instagram, YouTube aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> ke SVG सोशल आइकन aur पॉलिसी लिंक maujood hain. Poori layout mein box-sizing: border-box, min-width: 0 aur overflow-x: hidden lagaya gaya hai taaki mobile ya desktop par page kabhi right side ki taraf na bhage.",
    "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में box-sizing: border-box, min-width: 0 और overflow-x: hidden लगाया गया है ताकि पृष्ठ कभी दाईं ओर न खिसके।",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone iFrame Generator PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apne iframe codes generate karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone iFrame Generator PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपने iframe कोड जनरेट करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone iFrame Generator PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone iFrame Generator PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन iFrame Generator सूट:</strong> लाइव स्लाइडर्स, रैंडम कलर, HTML/TXT एक्सपोर्ट, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन iFrame Generator सूट:</strong> लाइव स्लाइडर, रैंडम रंग, HTML/TXT निर्यात, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One iFrame Generator Suite:</strong> Live sliders, random color, HTML/TXT export, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون iFrame Generator سوٹ:</strong> لائیو سلائیڈرز، رینڈم کلر، HTML/TXT ایکسپورٹ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा एम्बेड कोड कॉपी करने से पहले लाइव प्रीव्यू में डाइमेंशन्स और रेडियस वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव एम्बेड कोड कॉपी करने से पहले लाइव प्रीव्यू में आयाम और रेडियस सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Always verify dimensions and border radius in the live preview before copying the embed code.",
    "<strong>چیک لسٹ 6.1:</strong> کوڈ کاپی کرنے سے پہلے لائیو پریویو میں سائز اور ریڈیس چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी saved हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण सहेजे गए इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important saved history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन aur रिस्पॉन्सिव iframe कोड ke saath काम karein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ और उत्तरदायी iframe कोड के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always work with clean, responsive iframe embed code and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور ریسپانسیو iframe کوڈ کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
  function isFullPreviewOpen() {
    var fp = document.getElementById("ifFullPreviewOverlay");
    return !!(fp && fp.classList.contains("active"));
  }
  function closeFullPreviewIfOpen() {
    var fp = document.getElementById("ifFullPreviewOverlay");
    var fw = document.getElementById("ifFullPreviewFrameWrap");
    if (fp && fp.classList.contains("active")) {
      fp.classList.remove("active");
      if (fw) fw.innerHTML = "";
      return true;
    }
    return false;
  }
  function isSubViewOpen() {
    var sub = document.getElementById("subPageView"), drawer = document.getElementById("vg-drawer");
    return !!(sub && sub.style.display && sub.style.display !== "none") || !!(drawer && drawer.classList.contains("open")) || isFullPreviewOpen();
  }
  function goToHomePageCleanly() {
    vgHandlingPop = true;
    closeFullPreviewIfOpen();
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
      try { return JSON.parse(localStorage.getItem("israr_iframe_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_iframe_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_iframe_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_iframe_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Saved iFrame History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Saved iFrame History!");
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
          a.download = "iframe_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_iFrameGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Saved iFrame History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_iFrameGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone iFrame Generator PRO",
          backupType: "Saved iFrame History",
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
            alert("Saved iFrame History backup successfully imported and restored!");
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
  var ids = ["engine", "countrySelect", "categorySelect"];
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


(function initIframeModeSwitcher() {
  var activeTab = "preview";
  var fullPushedState = false;

  function buildVipFullCode(d) {
    var safeTitle = d.title.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    var innerIframe = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>' + safeTitle + '</title>\n<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#ffffff;display:flex;align-items:center;justify-content:center;}</style>\n</head>\n<body>\n' + d.code + '\n</body>\n</html>';
    var vipTemplate = [
      '<style>',
      'html, body {',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  width: 100% !important;',
      '  height: 100% !important;',
      '}',
      '',
      '#fullScreenBuilder {',
      '  position: fixed !important;',
      '  inset: 0 !important;',
      '  width: 100vw !important;',
      '  height: 100vh !important;',
      '  height: 100dvh !important;',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  border: 0 !important;',
      '  z-index: 2147483647 !important;',
      '  background: #ffffff !important;',
      '  overflow: hidden !important;',
      '}',
      '',
      '#fullScreenBuilder iframe {',
      '  display: block !important;',
      '  width: 100% !important;',
      '  height: 100% !important;',
      '  margin: 0 !important;',
      '  padding: 0 !important;',
      '  border: 0 !important;',
      '  background: #ffffff !important;',
      '}',
      '</style>',
      '',
      '<div id="fullScreenBuilder">',
      '  <iframe',
      '    id="builderFrame"',
      '    title="HTML Builder"',
      '    sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"',
      '    allow="fullscreen">',
      '  </iframe>',
      '</div>',
      '',
      '<template id="builderCode">',
      '',
      innerIframe,
      '',
      '</template>',
      '',
      '<script>',
      '(function () {',
      '  var template = document.getElementById("builderCode");',
      '  var frame = document.getElementById("builderFrame");',
      '',
      '  if (!template || !frame) return;',
      '',
      '  var html = template.innerHTML;',
      '',
      '  var parser = new DOMParser();',
      '  var doc = parser.parseFromString(html, "text/html");',
      '',
      '  doc.querySelectorAll("script").forEach(function (script) {',
      '    var code = script.textContent || "";',
      '',
      '    if (',
      '      code.includes("ecto:usercontent-link-click") ||',
      '      code.includes("ecto:artifact-focus-request")',
      '    ) {',
      '      script.remove();',
      '    }',
      '  });',
      '',
      '  var finalDoc = "<!DOCTYPE html>\\n" + doc.documentElement.outerHTML;',
      '  try {',
      '    frame.srcdoc = finalDoc;',
      '  } catch (e) {',
      '    try {',
      '      var fDoc = frame.contentDocument || (frame.contentWindow && frame.contentWindow.document);',
      '      if (fDoc) { fDoc.open(); fDoc.write(finalDoc); fDoc.close(); }',
      '    } catch (e2) {}',
      '  }',
      '',
      '})();',
      '<' + '/script>'
    ].join('\n');
    return vipTemplate;
  }

  function copyAnyText(txt) {
    if (!txt) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(function() {});
      }
    } catch (e) {}
    try {
      var ta = document.createElement("textarea");
      ta.value = txt;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, txt.length);
      document.execCommand("copy");
      ta.remove();
    } catch (e) {}
  }

  function showMsg(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.style.bottom = "22px";
    clearTimeout(t._hideTimer);
    t._hideTimer = setTimeout(function() { t.style.bottom = "-100px"; }, 2200);
  }

  function getDataSafe() {
    var urlInput = document.getElementById("iframe-url");
    var nameInput = document.getElementById("iframe-name");
    var wSlider = document.getElementById("width-slider");
    var hSlider = document.getElementById("height-slider");
    var rSlider = document.getElementById("radius-slider");
    var sSlider = document.getElementById("size-slider");
    var colPick = document.getElementById("border-color");

    var rawUrl = urlInput ? String(urlInput.value || "").trim() : "";
    if (!rawUrl) rawUrl = "https://isrartoolzone.blogspot.com";
    if (!/^https?:\/\//i.test(rawUrl)) rawUrl = "https://" + rawUrl;

    var title = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : "IsrarToolZoneFrame";
    var w = wSlider ? wSlider.value : "1000";
    var h = hSlider ? hSlider.value : "600";
    var r = parseInt(rSlider ? rSlider.value : "12", 10) || 0;
    var bs = parseInt(sSlider ? sSlider.value : "1", 10) || 0;
    var col = colPick ? colPick.value : "#3882F6";

    var overflowRule = r > 0 ? " overflow: hidden;" : "";
    var style = "width: " + w + "px; height: " + h + "px; border: " + bs + "px solid " + col + "; border-radius: " + r + "px;" + overflowRule + " max-width: 100%; box-sizing: border-box;";
    var esc = function(s) {
      return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    };
    var code = '<iframe src="' + esc(rawUrl) + '" name="' + esc(title) + '" style="' + esc(style) + '" title="' + esc(title) + '" scrolling="yes" frameborder="0" allowfullscreen="true" loading="lazy"></iframe>';
    return { url: rawUrl, title: title, w: w, h: h, r: r, bs: bs, col: col, code: code };
  }

  function openFullPreviewModal() {
    var overlay = document.getElementById("ifFullPreviewOverlay");
    var wrap = document.getElementById("ifFullPreviewFrameWrap");
    var titleEl = document.getElementById("ifFullPreviewTitle");
    if (!overlay || !wrap) return;
    var d = getDataSafe();
    if (titleEl) titleEl.textContent = "Full Preview · " + d.title;

    wrap.innerHTML = "";
    var clipWrap = document.createElement("div");
    clipWrap.className = "if-preview-clip";
    var wrapStyle = "width: " + d.w + "px; height: " + d.h + "px; max-width: 100%; max-height: 100%; box-sizing: border-box; overflow: hidden;";
    if (d.bs > 0) wrapStyle += " border: " + d.bs + "px solid " + d.col + ";";
    if (d.r > 0) {
      wrapStyle += " border-radius: " + d.r + "px; clip-path: inset(0 round " + d.r + "px); -webkit-clip-path: inset(0 round " + d.r + "px);";
    } else {
      wrapStyle += " border-radius: 0px;";
    }
    clipWrap.setAttribute("style", wrapStyle);

    var fr = document.createElement("iframe");
    fr.src = d.url;
    fr.name = d.title;
    fr.title = d.title;
    var innerR = Math.max(0, d.r - d.bs);
    var innerStyle = "width: 100%; height: 100%; display: block; border: 0; background: transparent; overflow: hidden;";
    if (innerR > 0) innerStyle += " border-radius: " + innerR + "px; clip-path: inset(0 round " + innerR + "px); -webkit-clip-path: inset(0 round " + innerR + "px);";
    else innerStyle += " border-radius: 0px;";
    fr.setAttribute("style", innerStyle);
    fr.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation");
    fr.setAttribute("scrolling", "yes");
    fr.setAttribute("frameborder", "0");
    fr.setAttribute("allowfullscreen", "true");
    fr.setAttribute("loading", "lazy");
    clipWrap.appendChild(fr);
    wrap.appendChild(clipWrap);

    overlay.classList.add("active");
    try {
      history.pushState({ ifFullPreview: 1 }, "", window.location.href);
      fullPushedState = true;
    } catch (e) {}
  }

  function closeFullPreviewModal() {
    var overlay = document.getElementById("ifFullPreviewOverlay");
    var wrap = document.getElementById("ifFullPreviewFrameWrap");
    if (overlay) overlay.classList.remove("active");
    if (wrap) wrap.innerHTML = "";
    setOutputTab("preview");
    if (fullPushedState) {
      fullPushedState = false;
      try { history.back(); } catch (e) {}
    }
  }

  var activeCodeType = "normal";

  function renderPreviewForActiveType(d) {
    var prevBox = document.getElementById("preview-box");
    if (!prevBox) return;
    var rPx = parseInt(d.r, 10) || 0;
    var bPx = parseInt(d.bs, 10) || 0;

    prevBox.innerHTML = "";
    var clipWrap = document.createElement("div");
    clipWrap.className = "if-preview-clip";
    var wrapStyle = "width: " + d.w + "px; height: " + d.h + "px; max-width: 100%; box-sizing: border-box; overflow: hidden;";
    if (bPx > 0) wrapStyle += " border: " + bPx + "px solid " + d.col + ";";
    if (rPx > 0) {
      wrapStyle += " border-radius: " + rPx + "px; clip-path: inset(0 round " + rPx + "px); -webkit-clip-path: inset(0 round " + rPx + "px);";
    } else {
      wrapStyle += " border-radius: 0px;";
    }
    clipWrap.setAttribute("style", wrapStyle);

    if (activeCodeType === "vip") {
      var vipShell = document.createElement("div");
      vipShell.setAttribute("style", "width:100%;height:100%;display:flex;flex-direction:column;background:#ffffff;border-radius:inherit;overflow:hidden;");
      var vipInnerFrame = document.createElement("iframe");
      vipInnerFrame.src = d.url;
      vipInnerFrame.name = d.name;
      vipInnerFrame.title = d.name;
      vipInnerFrame.setAttribute("style", "flex:1;width:100%;height:100%;display:block;border:0;background:#ffffff;");
      vipInnerFrame.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation");
      vipInnerFrame.setAttribute("scrolling", "yes");
      vipInnerFrame.setAttribute("frameborder", "0");
      vipInnerFrame.setAttribute("allowfullscreen", "true");
      vipInnerFrame.setAttribute("loading", "lazy");
      vipShell.appendChild(vipInnerFrame);
      clipWrap.appendChild(vipShell);
    } else {
      var fr = document.createElement("iframe");
      fr.src = d.url;
      fr.name = d.name;
      fr.title = d.name;
      var innerR = Math.max(0, rPx - bPx);
      var innerStyle = "width: 100%; height: 100%; display: block; border: 0; background: transparent; overflow: hidden;";
      if (innerR > 0) {
        innerStyle += " border-radius: " + innerR + "px; clip-path: inset(0 round " + innerR + "px); -webkit-clip-path: inset(0 round " + innerR + "px);";
      } else {
        innerStyle += " border-radius: 0px;";
      }
      fr.setAttribute("style", innerStyle);
      fr.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation");
      fr.setAttribute("scrolling", "yes");
      fr.setAttribute("frameborder", "0");
      fr.setAttribute("allowfullscreen", "true");
      fr.setAttribute("loading", "lazy");
      clipWrap.appendChild(fr);
    }

    prevBox.appendChild(clipWrap);
  }

  function syncCodeBoxByType() {
    var codeOut = document.getElementById("code-output");
    var nBtn = document.getElementById("ifCodeNormalBtn");
    var vBtn = document.getElementById("ifCodeVipBtn");
    var d = getDataSafe();
    if (codeOut) {
      codeOut.value = (activeCodeType === "vip") ? buildVipFullCode(d) : d.code;
    }
    if (nBtn) nBtn.classList.toggle("active", activeCodeType !== "vip");
    if (vBtn) vBtn.classList.toggle("active", activeCodeType === "vip");
    if (activeTab !== "code") {
      renderPreviewForActiveType(d);
    }
  }

  function setOutputTab(tabName) {
    activeTab = tabName || "preview";
    var previewBox = document.getElementById("preview-box");
    var codePanel = document.getElementById("ifCodePanel");

    syncCodeBoxByType();

    if (activeTab === "code") {
      if (previewBox) previewBox.style.display = "none";
      if (codePanel) codePanel.classList.add("active");
    } else {
      if (codePanel) codePanel.classList.remove("active");
      if (previewBox) previewBox.style.display = "flex";
    }

    ["ifTabPreviewBtn", "ifTabCodeBtn", "ifTabFullBtn"].forEach(function(id) {
      var b = document.getElementById(id);
      if (!b) return;
      var bTab = b.getAttribute("data-if-tab");
      b.classList.toggle("active", bTab === activeTab);
    });
  }

  document.addEventListener("click", function(e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    if (btn.id === "ifTabPreviewBtn") {
      e.preventDefault();
      setOutputTab("preview");
    } else if (btn.id === "ifTabCodeBtn") {
      e.preventDefault();
      setOutputTab("code");
    } else if (btn.id === "ifCodeNormalBtn") {
      e.preventDefault();
      activeCodeType = "normal";
      syncCodeBoxByType();
    } else if (btn.id === "ifCodeVipBtn") {
      e.preventDefault();
      activeCodeType = "vip";
      syncCodeBoxByType();
    } else if (btn.id === "ifTabFullBtn") {
      e.preventDefault();
      openFullPreviewModal();
    } else if (btn.id === "ifFullCloseBtn") {
      e.preventDefault();
      closeFullPreviewModal();
    } else if (btn.id === "vip-copy-btn") {
      e.preventDefault();
      var d = getDataSafe();
      var vipCode = buildVipFullCode(d);
      copyAnyText(vipCode);
      showMsg("VIP code copied ✓");
    }
  });

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
      var overlay = document.getElementById("ifFullPreviewOverlay");
      if (overlay && overlay.classList.contains("active")) {
        closeFullPreviewModal();
      }
    }
  });

document.addEventListener("input", function(e) {
    var t = e.target;
    if (t && t.matches && t.matches("#iframe-url, #iframe-name, #width-slider, #height-slider, #radius-slider, #size-slider, #border-color")) {
      setTimeout(syncCodeBoxByType, 10);
    }
  });
  document.addEventListener("click", function(e) {
    var b = e.target && e.target.closest ? e.target.closest("button") : null;
    if (b && (b.id === "generate-btn" || b.id === "reset-tool-btn" || b.id === "random-color-btn")) {
      setTimeout(syncCodeBoxByType, 1060);
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() { setOutputTab("preview"); });
  } else {
    setOutputTab("preview");
  }
})();

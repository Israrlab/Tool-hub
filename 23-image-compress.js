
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

/* 4. COMPRESS IMAGE PRO CORE LOGIC (FAST SLIDER KB COMPRESSION + ALL PRESERVED FUNCTIONS) */
(function initCompressImageProTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCompressImageProTool);
    return;
  }

  let recoveryTrash = [];
  try {
    const savedTrash = localStorage.getItem('israr_compress_recovery_v3');
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash) || [];
  } catch (e) { recoveryTrash = []; }

  function getRelatedActivity() {
    try { return JSON.parse(localStorage.getItem('israr_lab_related_activity') || '[]'); } catch (e) { return []; }
  }

  function addUserActivity(action, title, url) {
    try {
      let list = getRelatedActivity();
      const cleanTitle = String(title || '').trim();
      if (!cleanTitle) return;
      list.unshift({ action: String(action || 'Activity'), title: cleanTitle, url: String(url || ''), time: Date.now() });
      if (list.length > 200) list = list.slice(0, 200);
      localStorage.setItem('israr_lab_related_activity', JSON.stringify(list));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str || '').replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

// COMPRESSION HISTORY SYSTEM & STORAGE
function getCompressionHistory(){
  try { return JSON.parse(localStorage.getItem('israr_compress_image_history_v1') || '[]'); } catch(e){ return []; }
}

window._historyMediaStore = window._historyMediaStore || {};
window._historyBlobStore = window._historyBlobStore || {};

function openHistIDB() {
  return new Promise(function(resolve, reject) {
    try {
      if (!window.indexedDB) { reject(new Error('no idb')); return; }
      var req = indexedDB.open('israr_compress_hist_media_v1', 1);
      req.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains('images')) {
          db.createObjectStore('images', { keyPath: 'id' });
        }
      };
      req.onsuccess = function(e) { resolve(e.target.result); };
      req.onerror = function() { reject(req.error || new Error('idb open fail')); };
    } catch (err) { reject(err); }
  });
}

function idbPutHistoryMedia(id, compUrl, origUrl, blob) {
  if (!id) return Promise.resolve();
  return openHistIDB().then(function(db) {
    return new Promise(function(resolve) {
      try {
        var tx = db.transaction('images', 'readwrite');
        var store = tx.objectStore('images');
        store.put({
          id: id,
          compressedDataUrl: compUrl || '',
          originalDataUrl: origUrl || '',
          blob: blob || null,
          ts: Date.now()
        });
        tx.oncomplete = function() { try { db.close(); } catch(e){} resolve(true); };
        tx.onerror = function() { try { db.close(); } catch(e){} resolve(false); };
      } catch (e) { resolve(false); }
    });
  }).catch(function() { return false; });
}

function idbGetHistoryMedia(id) {
  if (!id) return Promise.resolve(null);
  return openHistIDB().then(function(db) {
    return new Promise(function(resolve) {
      try {
        var tx = db.transaction('images', 'readonly');
        var store = tx.objectStore('images');
        var req = store.get(id);
        req.onsuccess = function() {
          try { db.close(); } catch(e){}
          resolve(req.result || null);
        };
        req.onerror = function() { try { db.close(); } catch(e){} resolve(null); };
      } catch (e) { resolve(null); }
    });
  }).catch(function() { return null; });
}

function idbDeleteHistoryMedia(id) {
  if (!id) return Promise.resolve();
  return openHistIDB().then(function(db) {
    return new Promise(function(resolve) {
      try {
        var tx = db.transaction('images', 'readwrite');
        tx.objectStore('images').delete(id);
        tx.oncomplete = function() { try { db.close(); } catch(e){} resolve(); };
        tx.onerror = function() { try { db.close(); } catch(e){} resolve(); };
      } catch (e) { resolve(); }
    });
  }).catch(function() {});
}

function dataUrlToBlobLocal(dataUrl) {
  try {
    var parts = String(dataUrl || '').split(',');
    if (parts.length < 2) return null;
    var mimeMatch = parts[0].match(/:(.*?);/);
    var mime = mimeMatch ? mimeMatch[1] : 'image/png';
    var byteStr = atob(parts[1]);
    var ab = new ArrayBuffer(byteStr.length);
    var ia = new Uint8Array(ab);
    for (var i = 0; i < byteStr.length; i++) ia[i] = byteStr.charCodeAt(i);
    return new Blob([ab], { type: mime });
  } catch (e) { return null; }
}

function cacheHistoryMedia(id, compUrl, origUrl, blobOpt) {
  if (!id) return;
  try {
    window._historyMediaStore[id] = {
      compressedDataUrl: compUrl || '',
      originalDataUrl: origUrl || ''
    };
  } catch (e) {}
  var blob = blobOpt || null;
  if (!blob && compUrl) blob = dataUrlToBlobLocal(compUrl);
  if (blob) {
    try { window._historyBlobStore[id] = blob; } catch (e) {}
  }
  try {
    if (compUrl && compUrl.length < 1800000) {
      sessionStorage.setItem('israr_hist_img_' + id, compUrl);
    }
  } catch (e) {}
  // Persist in IndexedDB so download/share work after reload
  idbPutHistoryMedia(id, compUrl, origUrl, blob);
}

function getHistoryMedia(id) {
  if (!id) return null;
  if (window._historyMediaStore && window._historyMediaStore[id]) {
    return window._historyMediaStore[id];
  }
  try {
    const s = sessionStorage.getItem('israr_hist_img_' + id);
    if (s) return { compressedDataUrl: s, originalDataUrl: '' };
  } catch (e) {}
  return null;
}

async function resolveHistoryMedia(id) {
  if (!id) return null;
  var mem = getHistoryMedia(id);
  if (mem && mem.compressedDataUrl) return mem;
  if (window._historyBlobStore && window._historyBlobStore[id]) {
    return { blob: window._historyBlobStore[id], compressedDataUrl: '', originalDataUrl: '' };
  }
  var fromIdb = await idbGetHistoryMedia(id);
  if (fromIdb) {
    if (fromIdb.compressedDataUrl) {
      try {
        window._historyMediaStore[id] = {
          compressedDataUrl: fromIdb.compressedDataUrl,
          originalDataUrl: fromIdb.originalDataUrl || ''
        };
      } catch (e) {}
    }
    if (fromIdb.blob) {
      try { window._historyBlobStore[id] = fromIdb.blob; } catch (e) {}
    }
    return fromIdb;
  }
  return null;
}

function saveCompressionHistoryItem(item){
  try {
    if (item && item.id) {
      var blobForCache = null;
      try {
        if (item._blob) blobForCache = item._blob;
        else if (item.compressedDataUrl) blobForCache = dataUrlToBlobLocal(item.compressedDataUrl);
      } catch (e) {}
      cacheHistoryMedia(item.id, item.compressedDataUrl, item.originalDataUrl, blobForCache);
      try { delete item._blob; } catch (e) {}
    }
    let list = getCompressionHistory();
    list.unshift(item);
    // Keep history smaller when items carry image data (localStorage ~5MB limit)
    const maxItems = 30;
    if(list.length > maxItems) {
      const overflow = list.splice(maxItems);
      overflow.forEach(oldItem => {
        const recoveryRec = {
          ...oldItem,
          type: 'history_item',
          title: 'History (auto): ' + (oldItem.name || 'Image') + ' (' + (oldItem.compressedSizeKB || '?') + ' KB)',
          timestamp: Date.now()
        };
        // recovery me dataURL mat rakho – quota bachao
        delete recoveryRec.originalDataUrl;
        delete recoveryRec.compressedDataUrl;
        recoveryTrash.unshift(recoveryRec);
      });
      if(recoveryTrash.length > 200) recoveryTrash = recoveryTrash.slice(0, 200);
      try { localStorage.setItem('israr_compress_recovery_v3', JSON.stringify(recoveryTrash)); } catch(e){}
    }

    function tryWrite(arr) {
      localStorage.setItem('israr_compress_image_history_v1', JSON.stringify(arr));
    }

    try {
      tryWrite(list);
    } catch (quotaErr) {
      // 1) Drop originalDataUrl from all items (biggest saver)
      list = list.map(it => {
        const copy = { ...it };
        delete copy.originalDataUrl;
        return copy;
      });
      try {
        tryWrite(list);
      } catch (e2) {
        // 2) Keep only compressedDataUrl on newest item; strip images from older
        list = list.map((it, idx) => {
          const copy = { ...it };
          if (idx > 0) {
            delete copy.originalDataUrl;
            delete copy.compressedDataUrl;
          } else {
            delete copy.originalDataUrl;
          }
          return copy;
        });
        try {
          tryWrite(list);
        } catch (e3) {
          // 3) Drop oldest until it fits
          while (list.length > 1) {
            const dropped = list.pop();
            if (dropped) {
              recoveryTrash.unshift({
                id: dropped.id,
                name: dropped.name,
                type: 'history_item',
                title: 'History (storage): ' + (dropped.name || 'Image'),
                originalSizeKB: dropped.originalSizeKB,
                compressedSizeKB: dropped.compressedSizeKB,
                savedPercent: dropped.savedPercent,
                timestamp: Date.now()
              });
            }
            try {
              tryWrite(list);
              break;
            } catch (e4) {}
          }
          // 4) Last resort: metadata only for newest
          if (list.length) {
            const onlyMeta = list.map(it => ({
              id: it.id,
              name: it.name,
              originalSizeKB: it.originalSizeKB,
              compressedSizeKB: it.compressedSizeKB,
              savedPercent: it.savedPercent,
              dateStr: it.dateStr,
              timestamp: it.timestamp
            }));
            try { tryWrite(onlyMeta); list = onlyMeta; } catch (e5) {
              console.error('History storage full', e5);
              throw e5;
            }
          }
        }
      }
      try { localStorage.setItem('israr_compress_recovery_v3', JSON.stringify(recoveryTrash.slice(0, 200))); } catch(e){}
    }
    renderCompressionHistory(document.getElementById('historySearchInput')?.value || '');
    return true;
  } catch(e){
    console.error('History save error', e);
    return false;
  }
}

window.clearAllHistory = function(){
  if(confirm("Delete all compression history records?")){
    let list = getCompressionHistory();
    if(list.length > 0){
      list.forEach(item => {
        item.timestamp = Date.now();
        recoveryTrash.unshift(item);
      });
      if(recoveryTrash.length > 500) recoveryTrash = recoveryTrash.slice(0, 500);
      try { localStorage.setItem('israr_compress_recovery_v3', JSON.stringify(recoveryTrash)); } catch(e){}
    }
    localStorage.removeItem('israr_compress_image_history_v1');
    renderCompressionHistory('');
    alert("All history moved to recovery.");
  }
};

window.deleteHistoryItem = function(id){
  let list = getCompressionHistory();
  let item = list.find(h => h.id === id);
  if(item){
    let recoveryRec = {
      ...item,
      type: 'history_item',
      title: 'History: ' + (item.name || 'Image') + ' (' + item.compressedSizeKB + ' KB)',
      timestamp: Date.now()
    };
    recoveryTrash.unshift(recoveryRec);
    if(recoveryTrash.length > 500) recoveryTrash = recoveryTrash.slice(0, 500);
    try { localStorage.setItem('israr_compress_recovery_v3', JSON.stringify(recoveryTrash)); } catch(e){}
  }
  list = list.filter(h => h.id !== id);
  try { localStorage.setItem('israr_compress_image_history_v1', JSON.stringify(list)); } catch(e){}
  try { delete window._historyMediaStore[id]; } catch(e){}
  try { delete window._historyBlobStore[id]; } catch(e){}
  try { sessionStorage.removeItem('israr_hist_img_' + id); } catch(e){}
  try { idbDeleteHistoryMedia(id); } catch(e){}
  renderCompressionHistory(document.getElementById('historySearchInput')?.value || '');
};

function getSiteShareUrl() {
  var candidates = [];
  try {
    var can = document.querySelector('link[rel="canonical"]');
    if (can && can.href) candidates.push(can.href);
  } catch (e) {}
  try {
    var og = document.querySelector('meta[property="og:url"]');
    if (og && og.content) candidates.push(og.content);
  } catch (e) {}
  try { if (window.top && window.top.location && window.top.location.href) candidates.push(window.top.location.href); } catch (e) {}
  try { if (window.parent && window.parent.location && window.parent.location.href) candidates.push(window.parent.location.href); } catch (e) {}
  try { if (window.location && window.location.href) candidates.push(window.location.href); } catch (e) {}
  try { if (document.referrer) candidates.push(document.referrer); } catch (e) {}

  function isBad(u) {
    if (!/^https?:\/\//i.test(u)) return true;
    if (u.indexOf('googleusercontent.com') !== -1) return true;
    if (u.indexOf('jsdelivr.net') !== -1) return true;
    if (u.indexOf('www.blogger.com') !== -1) return true;
    if (u.indexOf('draft.blogger.com') !== -1) return true;
    if (u.indexOf('about:srcdoc') !== -1) return true;
    if (/^https?:\/\/(www\.)?blogger\.com\/?$/i.test(u)) return true;
    if (/^file:/i.test(u)) return true;
    return false;
  }

  for (var i = 0; i < candidates.length; i++) {
    var u = String(candidates[i] || '').trim();
    if (isBad(u)) continue;
    return u.split('#')[0];
  }
  return 'https://isrartoolzone.blogspot.com/';
}

window.downloadHistoryItem = async function(id){
  let list = getCompressionHistory();
  let rawItem = list.find(h => String(h.id) === String(id));
  let item = hydrateHistoryItemMedia(rawItem ? Object.assign({}, rawItem) : null);
  let outName = (item && item.name) ? item.name : 'compressed_image.png';
  let blob = null;
  try {
    if (window._historyBlobStore && window._historyBlobStore[id]) {
      blob = window._historyBlobStore[id];
    }
  } catch (e) {}
  if (!blob && item && item.compressedDataUrl) {
    blob = (typeof dataUrlToBlobSync === 'function')
      ? dataUrlToBlobSync(item.compressedDataUrl)
      : dataUrlToBlobLocal(item.compressedDataUrl);
  }
  if (!blob && item && item.originalDataUrl) {
    blob = (typeof dataUrlToBlobSync === 'function')
      ? dataUrlToBlobSync(item.originalDataUrl)
      : dataUrlToBlobLocal(item.originalDataUrl);
  }
  if (!blob) {
    try {
      const media = await resolveHistoryMedia(id);
      if (media) {
        if (media.blob) blob = media.blob;
        else if (media.compressedDataUrl) {
          blob = (typeof dataUrlToBlobSync === 'function')
            ? dataUrlToBlobSync(media.compressedDataUrl)
            : dataUrlToBlobLocal(media.compressedDataUrl);
          if (media.compressedDataUrl && item) item.compressedDataUrl = media.compressedDataUrl;
        } else if (media.originalDataUrl) {
          blob = (typeof dataUrlToBlobSync === 'function')
            ? dataUrlToBlobSync(media.originalDataUrl)
            : dataUrlToBlobLocal(media.originalDataUrl);
        }
      }
    } catch (e) {}
  }
  if (blob) {
    if (blob.type && outName && outName.indexOf('.') === -1) {
      if (blob.type.indexOf('jpeg') >= 0) outName += '.jpg';
      else if (blob.type.indexOf('webp') >= 0) outName += '.webp';
      else if (blob.type.indexOf('png') >= 0) outName += '.png';
    }
    downloadBlob(new Blob([blob], { type: blob.type || 'image/png' }), outName);
    try { addUserActivity('History Download', outName, ''); } catch (e) {}
    return;
  }
  if (item && (item.compressedDataUrl || item.originalDataUrl)) {
    downloadBlob(item.compressedDataUrl || item.originalDataUrl, outName);
    try { addUserActivity('History Download', outName, ''); } catch (e) {}
    return;
  }
  alert('Compressed image data not found. Page reload ke baad image data clear ho sakta hai – image dobara compress karke Save karein.');
};

window.shareHistoryItem = async function(id){
  let list = getCompressionHistory();
  let rawItem = list.find(h => String(h.id) === String(id));
  let item = hydrateHistoryItemMedia(rawItem ? Object.assign({}, rawItem) : null);
  const shareUrl = getSiteShareUrl();
  function plainShareText(s) {
    return String(s || '')
      .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
      .replace(/&#8594;|&rarr;|→/g, '->')
      .replace(/&#183;|&middot;|·/g, '-')
      .replace(/&#\d+;/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const titleLine = item
    ? plainShareText((item.name || 'Compressed Image') + ' (' + (item.originalSizeKB || '?') + ' KB -> ' + (item.compressedSizeKB || '?') + ' KB - ' + (item.savedPercent || 0) + '% saved)')
    : 'Israr Tool Zone Compress Image PRO';
  const fullShareMessage = shareUrl ? (titleLine + '\nLink: ' + shareUrl) : titleLine;

  let blob = null;
  try {
    if (window._historyBlobStore && window._historyBlobStore[id]) blob = window._historyBlobStore[id];
  } catch (e) {}
  if (!blob && item && item.compressedDataUrl) {
    blob = (typeof dataUrlToBlobSync === 'function')
      ? dataUrlToBlobSync(item.compressedDataUrl)
      : dataUrlToBlobLocal(item.compressedDataUrl);
  }
  if (!blob && item && item.originalDataUrl) {
    blob = (typeof dataUrlToBlobSync === 'function')
      ? dataUrlToBlobSync(item.originalDataUrl)
      : dataUrlToBlobLocal(item.originalDataUrl);
  }
  if (!blob) {
    try {
      const media = await resolveHistoryMedia(id);
      if (media) {
        if (media.blob) blob = media.blob;
        else if (media.compressedDataUrl) {
          blob = (typeof dataUrlToBlobSync === 'function')
            ? dataUrlToBlobSync(media.compressedDataUrl)
            : dataUrlToBlobLocal(media.compressedDataUrl);
        } else if (media.originalDataUrl) {
          blob = (typeof dataUrlToBlobSync === 'function')
            ? dataUrlToBlobSync(media.originalDataUrl)
            : dataUrlToBlobLocal(media.originalDataUrl);
        }
      }
    } catch (e) {}
  }

  let shareFile = null;
  const fname = (item && item.name) ? item.name : 'compressed_image.png';
  if (blob && typeof File === 'function') {
    const ftype = blob.type || (/\.jpe?g$/i.test(fname) ? 'image/jpeg' : /\.webp$/i.test(fname) ? 'image/webp' : /\.png$/i.test(fname) ? 'image/png' : 'image/png');
    try {
      shareFile = new File([blob], fname, { type: ftype });
    } catch (e) {
      try { shareFile = new File([blob], fname); } catch (e2) {}
    }
  }

  // Copy link + details to clipboard quietly as backup in case target app drops text when sharing a file
  if (shareUrl && navigator.clipboard && navigator.clipboard.writeText) {
    try { await navigator.clipboard.writeText(fullShareMessage); } catch (e) {}
  }

  if (navigator.share && shareFile) {
    try {
      var canFiles = true;
      try {
        if (navigator.canShare && !navigator.canShare({ files: [shareFile] })) canFiles = false;
      } catch (e) { canFiles = true; }
      if (canFiles) {
        try {
          await navigator.share({
            files: [shareFile],
            title: titleLine,
            text: fullShareMessage,
            url: shareUrl
          });
        } catch (shareComboErr) {
          if (shareComboErr && shareComboErr.name === 'AbortError') return;
          await navigator.share({
            files: [shareFile],
            title: titleLine,
            text: fullShareMessage
          });
        }
        addUserActivity('History Share (Image + URL)', fname, shareUrl || '');
        return;
      }
    } catch (fileErr) {
      if (fileErr && fileErr.name === 'AbortError') return;
    }
  }

  if (navigator.share) {
    try {
      await navigator.share({
        title: titleLine,
        text: fullShareMessage,
        url: shareUrl || undefined
      });
      addUserActivity('History Share (URL)', fname, shareUrl || '');
      return;
    } catch (textErr) {
      if (textErr && textErr.name === 'AbortError') return;
      try {
        await navigator.share({
          title: titleLine,
          text: fullShareMessage
        });
        addUserActivity('History Share (URL)', fname, shareUrl || '');
        return;
      } catch (e2) {
        if (e2 && e2.name === 'AbortError') return;
      }
    }
  }

  if (blob) {
    downloadBlob(blob, fname);
    alert('Image download ho gayi aur link copy ho gaya:\n' + (shareUrl || ''));
    addUserActivity('History Share Fallback', fname, shareUrl || '');
    return;
  }

  if (shareUrl && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(fullShareMessage);
      alert('Link copy ho gaya:\n' + fullShareMessage);
      return;
    } catch (e) {}
  }
  alert('Share link: ' + fullShareMessage);
};

window.previewHistoryItem = function(id){
  let list = getCompressionHistory();
  let item = list.find(h => h.id === id);
  if(!item) return;
  const sp = document.getElementById('subPageView');
  const spTitle = document.getElementById('subPageTitle');
  const spBtns = document.getElementById('subPageActionButtons');
  const spBody = document.getElementById('subPageContentBody');
  const ma = document.getElementById('mainAppContainer');
  if(!sp || !spTitle || !spBtns || !spBody) return;
  spTitle.textContent = "Image Preview & Comparison (" + (item.name || 'Image') + ")";
  spBtns.className = "sec-actions";
  spBtns.innerHTML = `<button type="button" class="sec-btn" id="histPrevBackBtn" style="width:auto;padding:0 14px;">← Back</button>`;
  spBody.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;align-items:start;">
      <div class="box" style="text-align:center;">
        <h4 style="margin:0 0 10px;font-size:13px;color:var(--muted);">Original Image (${item.originalSizeKB || 0} KB)</h4>
        <div style="width:100%;height:220px;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;margin-bottom:10px;background-color:#ffffff;background-image:repeating-conic-gradient(#dedede 0% 25%, #ffffff 0% 50%);background-size:24px 24px;">
          <img src="${item.originalDataUrl || item.compressedDataUrl || ''}" alt="Original" style="max-width:100%;max-height:100%;object-fit:contain;" />
        </div>
        <a href="${item.originalDataUrl || item.compressedDataUrl || '#'}" download="original_${item.name || 'image.jpg'}" class="action-btn" style="width:100%;"><i class="fas fa-download"></i> Download Original</a>
      </div>
      <div class="box" style="text-align:center;">
        <h4 style="margin:0 0 10px;font-size:13px;color:#22c55e;">Compressed Image (${item.compressedSizeKB || 0} KB)</h4>
        <div style="width:100%;height:220px;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;margin-bottom:10px;background-color:#ffffff;background-image:repeating-conic-gradient(#dedede 0% 25%, #ffffff 0% 50%);background-size:24px 24px;">
          <img src="${item.compressedDataUrl || ''}" alt="Compressed" style="max-width:100%;max-height:100%;object-fit:contain;" />
        </div>
        <a href="${item.compressedDataUrl || '#'}" download="compressed_${item.name || 'image.jpg'}" class="action-btn" style="width:100%;"><i class="fas fa-download"></i> Download Compressed</a>
      </div>
    </div>
  `;
  if(ma) ma.style.display = 'none';
  sp.style.display = 'flex';
  document.getElementById('histPrevBackBtn').onclick = function(){
    sp.style.display = 'none';
    if(ma) ma.style.display = '';
  };
};

function highlightHistoryText(text, query){
  const original = String(text || '');
  const q = String(query || '').trim().toLowerCase();
  if(!q) return escapeHtml(original);
  try {
    const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const matcher = new RegExp('(' + escaped + ')', 'ig');
    let result = '';
    let lastIndex = 0;
    let match;
    while((match = matcher.exec(original)) !== null){
      result += escapeHtml(original.slice(lastIndex, match.index));
      result += '<mark>' + escapeHtml(match[0]) + '</mark>';
      lastIndex = match.index + match[0].length;
      if(match[0].length === 0) matcher.lastIndex++;
    }
    result += escapeHtml(original.slice(lastIndex));
    return result;
  } catch(e){
    return escapeHtml(original);
  }
}

window.loadHistoryIntoResults = function(id){
  let list = getCompressionHistory();
  let item = list.find(h => h.id === id);
  if(!item) return;
  
  fetch(item.compressedDataUrl)
    .then(res => res.blob())
    .then(blob => {
      const compFile = new File([blob], item.name || 'compressed.jpg', { type: blob.type || 'image/jpeg', lastModified: Date.now() });
      fetch(item.originalDataUrl || item.compressedDataUrl)
        .then(resOrig => resOrig.blob())
        .then(blobOrig => {
          const origFile = new File([blobOrig], item.name || 'original.jpg', { type: blobOrig.type || 'image/jpeg', lastModified: Date.now() });

          if (typeof window.resetToEmptyState === 'function') {
            window.resetToEmptyState();
          } else if (elements.previewContainer) {
            elements.previewContainer.innerHTML = '';
          }

          const newList = [{
            originalFile: origFile,
            compressedFile: compFile,
            originalDataUrl: item.originalDataUrl || item.compressedDataUrl,
            compressedDataUrl: item.compressedDataUrl,
            compressedObjectUrl: item.compressedDataUrl
          }];
          if (typeof window.setFilesToProcess === 'function') {
            window.setFilesToProcess(newList);
          }

          if (elements.emptyState) elements.emptyState.style.display = 'none';
          if (elements.dropZone) elements.dropZone.style.display = 'none';
          if (elements.settingsBox) elements.settingsBox.style.display = 'block';
          if (elements.leftActions) elements.leftActions.style.display = 'block';
          if (elements.finalActionsBox) elements.finalActionsBox.style.display = 'flex';

          if (typeof window.createPreviewCard === 'function') {
            window.createPreviewCard(origFile, 0);
          }

          setTimeout(() => {
            const card = document.querySelector('.card-main[data-index="0"]');
            if (card) {
              const previewImg = card.querySelector('.preview-img');
              const compressedP = card.querySelector('.size-info.compressed');
              const dl = card.querySelector('.card-download-btn');
              const toggleBtn = card.querySelector('.view-toggle-btn');
              const loader = card.querySelector('.loader-overlay');
              if (loader) loader.style.display = 'none';
              if (previewImg) previewImg.src = item.compressedDataUrl;
              if (compressedP) compressedP.textContent = `Compressed: ${item.compressedSizeKB} KB (${item.savedPercent || 0}% saved)`;
              if (dl) {
                dl.style.display = 'inline-flex';
                dl.disabled = false;
              }
              const previewBtn = card.querySelector('.preview-btn');
              if (previewBtn) previewBtn.style.display = 'inline-flex';
              if (toggleBtn) {
                toggleBtn.dataset.mode = 'compressed';
                toggleBtn.style.background = 'rgba(34,197,94,0.95)';
                toggleBtn.textContent = 'COMPRESSED';
              }
            }
            if (typeof window.updateLiveSizeDisplay === 'function') {
              window.updateLiveSizeDisplay();
            }
          }, 200);

          const panel = document.querySelector('.results-panel');
          if (panel) panel.scrollIntoView({ behavior: 'smooth' });
        });
    });
};

function hydrateHistoryItemMedia(item) {
  if (!item) return item;
  if (!item.compressedDataUrl && item.id) {
    const m = getHistoryMedia(item.id);
    if (m && m.compressedDataUrl) {
      item.compressedDataUrl = m.compressedDataUrl;
    }
  }
  if (!item.originalDataUrl && item.id) {
    const m = getHistoryMedia(item.id);
    if (m && m.originalDataUrl) {
      item.originalDataUrl = m.originalDataUrl;
    }
  }
  return item;
}

function renderCompressionHistory(searchQuery){
  const container = document.getElementById('historyListContainer');
  const countBadge = document.getElementById('history-count');
  const delAllBtn = document.getElementById('historyAllDeleteBtn');
  if(!container) return;
  const list = getCompressionHistory().map(hydrateHistoryItemMedia);
  if(countBadge) countBadge.textContent = 'Total: ' + list.length;
  if(delAllBtn) delAllBtn.disabled = list.length === 0;
  const q = String(searchQuery || '').trim().toLowerCase();
  const filtered = list.filter(item => {
    if(!q) return true;
    const txt = `${item.name} ${item.id} ${item.originalSizeKB}KB ${item.compressedSizeKB}KB ${item.dateStr}`.toLowerCase();
    return txt.includes(q);
  });

  if(filtered.length === 0){
    container.innerHTML = list.length === 0
      ? '<p style="text-align:center;color:var(--muted);padding:15px;font-size:11.5px;">History empty.</p>'
      : '<p style="text-align:center;color:var(--muted);padding:15px;font-size:11.5px;">History empty (no match).</p>';
    return;
  }

  let html = '';
  filtered.forEach(item => {
    const titleHtml = highlightHistoryText(item.name || 'Image Item', q);
    const origHtml = highlightHistoryText(item.originalSizeKB + ' KB', q);
    const compHtml = highlightHistoryText(item.compressedSizeKB + ' KB', q);
    const dateHtml = highlightHistoryText(item.dateStr || '', q);
    const thumbHtml = item.compressedDataUrl
      ? `<img src="${item.compressedDataUrl}" alt="Compressed" class="hist-thumb-img">`
      : `<div class="hist-thumb-img" style="display:flex;align-items:center;justify-content:center;color:var(--accent);"><i class="fas fa-compress-alt"></i></div>`;

    html += `
      <div class="hist-item" onclick="loadHistoryIntoResults('${item.id}')" title="Click to load into results">
        <div class="hist-thumb-row">
          ${thumbHtml}
          <div style="overflow:hidden;flex:1;min-width:0;">
            <div class="hist-text-line">${titleHtml} (${origHtml} → ${compHtml} · ${item.savedPercent || 0}% saved)</div>
            <div class="hist-time-line">${dateHtml} · ID: ${escapeHtml(item.id || '')}</div>
          </div>
        </div>
        <div class="hist-btn-row" onclick="event.stopPropagation()">
          <button type="button" class="h-btn" onclick="previewHistoryItem('${item.id}')">Preview</button>
          <button type="button" class="h-btn" onclick="downloadHistoryItem('${item.id}')">Download</button>
          <button type="button" class="h-btn" onclick="shareHistoryItem('${item.id}')">Share</button>
          <button type="button" class="h-btn del" onclick="deleteHistoryItem('${item.id}')">Delete</button>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}
window.renderHistoryList = function() {
  renderCompressionHistory(document.getElementById('historySearchInput')?.value || '');
};

const histSearchInp = document.getElementById('historySearchInput');
if(histSearchInp){
  histSearchInp.addEventListener('input', e => {
    renderCompressionHistory(e.target.value);
  });
}
renderCompressionHistory('');

// Prefetch history image blobs from IndexedDB so Download/Share work after reload
(function prefetchHistoryMediaFromIDB() {
  try {
    var list = getCompressionHistory();
    if (!list || !list.length) return;
    list.slice(0, 20).forEach(function(it) {
      if (!it || !it.id) return;
      resolveHistoryMedia(it.id).then(function(media) {
        if (!media) return;
        if (media.compressedDataUrl || media.blob) {
          // Re-render once media is available so thumbnails appear
          try {
            renderCompressionHistory(document.getElementById('historySearchInput')?.value || '');
          } catch (e) {}
        }
      }).catch(function(){});
    });
  } catch (e) {}
})();

// COMPRESS IMAGE TOOL LOGIC
  const elements = {
    fileInput: document.getElementById('file-input'),
    dropZone: document.getElementById('drop-zone'),
    previewContainer: document.getElementById('preview-container'),
    settingsBox: document.getElementById('settings-box'),
    finalActionsBox: document.getElementById('final-actions-box'),
    downloadAllBtn: document.getElementById('download-all-btn'),
    qualitySlider: document.getElementById('quality-slider'),
    qualityValueSpan: document.getElementById('quality-value'),
    formatDownloadBtns: document.querySelectorAll('.format-download-btn'),
    emptyState: document.getElementById('empty-state'),
    leftActions: document.getElementById('left-actions'),
    addMoreBtn: document.getElementById('add-more-btn'),
  };

  let filesToProcess = [];
  let isCompressing = false;
  let queuedCompressOptions = null;
  let queuedCompressIndices = null;
  window.getFilesToProcess = () => filesToProcess;
  window.setFilesToProcess = (arr) => { filesToProcess = arr; };

  function getSavedSliderPercent() {
    try {
      const saved = parseInt(localStorage.getItem('israr_compress_slider_pct') || '5', 10);
      if (Number.isInteger(saved) && saved >= 5 && saved <= 99) return saved;
    } catch (e) {}
    return 5;
  }
  function saveSliderPercent(val) {
    const v = Math.max(5, Math.min(99, parseInt(val, 10) || 5));
    try { localStorage.setItem('israr_compress_slider_pct', String(v)); } catch (e) {}
    return v;
  }

  (function() {
    const initPct = getSavedSliderPercent();
    if (elements.qualitySlider) elements.qualitySlider.value = initPct;
    if (elements.qualityValueSpan) elements.qualityValueSpan.textContent = String(initPct);
  })();

  function resetToEmptyState() {
    filesToProcess.forEach(fd => {
      if (fd && fd.compressedObjectUrl) {
        try { URL.revokeObjectURL(fd.compressedObjectUrl); } catch(e){}
      }
    });
    filesToProcess = [];
    if (elements.previewContainer) elements.previewContainer.innerHTML = '';
    if (elements.emptyState) elements.emptyState.style.display = 'block';
    if (elements.settingsBox) elements.settingsBox.style.display = 'none';
    if (elements.leftActions) elements.leftActions.style.display = 'none';
    if (elements.finalActionsBox) elements.finalActionsBox.style.display = 'none';
    if (elements.dropZone) elements.dropZone.style.display = 'flex';
    const liveInfo = document.getElementById('live-size-info');
    if (liveInfo) liveInfo.style.display = 'none';
    const keepPct = getSavedSliderPercent();
    if (elements.qualitySlider) {
      elements.qualitySlider.value = keepPct;
      if (elements.qualityValueSpan) elements.qualityValueSpan.textContent = String(keepPct);
    }
  }
  window.resetToEmptyState = resetToEmptyState;

  function buildCRC32Table() {
    const tbl = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[n] = c >>> 0;
    }
    return tbl;
  }
  const CRC32_TABLE = buildCRC32Table();
  function crc32(buf, start, len) {
    let c = 0xFFFFFFFF;
    for (let i = start; i < start + len; i++) c = CRC32_TABLE[(c ^ buf[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  async function deflateData(rawBytes) {
    if (typeof CompressionStream === 'function') {
      try {
        const cs = new CompressionStream('deflate');
        const writer = cs.writable.getWriter();
        writer.write(rawBytes);
        writer.close();
        const out = await new Response(cs.readable).arrayBuffer();
        return new Uint8Array(out);
      } catch (e) {}
    }
    let s1 = 1, s2 = 0;
    for (let i = 0; i < rawBytes.length; i++) {
      s1 = (s1 + rawBytes[i]) % 65521;
      s2 = (s2 + s1) % 65521;
    }
    const adler = ((s2 << 16) | s1) >>> 0;
    const maxBlock = 65535;
    const numBlocks = Math.max(1, Math.ceil(rawBytes.length / maxBlock));
    const out = new Uint8Array(2 + rawBytes.length + numBlocks * 5 + 4);
    out[0] = 0x78; out[1] = 0x01;
    let pos = 2, srcPos = 0;
    for (let b = 0; b < numBlocks; b++) {
      const len = Math.min(maxBlock, rawBytes.length - srcPos);
      const isLast = (b === numBlocks - 1) ? 1 : 0;
      out[pos++] = isLast;
      out[pos++] = len & 0xFF;
      out[pos++] = (len >>> 8) & 0xFF;
      const nlen = (~len) & 0xFFFF;
      out[pos++] = nlen & 0xFF;
      out[pos++] = (nlen >>> 8) & 0xFF;
      out.set(rawBytes.subarray(srcPos, srcPos + len), pos);
      pos += len; srcPos += len;
    }
    out[pos++] = (adler >>> 24) & 0xFF;
    out[pos++] = (adler >>> 16) & 0xFF;
    out[pos++] = (adler >>> 8) & 0xFF;
    out[pos++] = adler & 0xFF;
    return out;
  }

  function medianCutPalette(rgba, maxColors) {
    const pixelCount = rgba.length >>> 2;
    const step = pixelCount > 14000 ? Math.ceil(pixelCount / 14000) : 1;
    const samples = [];
    let hasTransparent = false;
    for (let i = 0; i < pixelCount; i += step) {
      const idx = i << 2;
      const a = rgba[idx + 3];
      if (a < 16) { hasTransparent = true; continue; }
      samples.push((rgba[idx] << 24 >>> 0) | (rgba[idx + 1] << 16) | (rgba[idx + 2] << 8) | a);
    }
    if (samples.length === 0) return [[0, 0, 0, 0]];
    const targetN = Math.max(2, Math.min(256, maxColors - (hasTransparent ? 1 : 0)));

    function getRange(box) {
      let rMin = 255, rMax = 0, gMin = 255, gMax = 0, bMin = 255, bMax = 0, aMin = 255, aMax = 0;
      for (let i = 0; i < box.length; i++) {
        const p = box[i];
        const r = (p >>> 24) & 255, g = (p >>> 16) & 255, b = (p >>> 8) & 255, a = p & 255;
        if (r < rMin) rMin = r; if (r > rMax) rMax = r;
        if (g < gMin) gMin = g; if (g > gMax) gMax = g;
        if (b < bMin) bMin = b; if (b > bMax) bMax = b;
        if (a < aMin) aMin = a; if (a > aMax) aMax = a;
      }
      const dr = rMax - rMin, dg = gMax - gMin, db = bMax - bMin, da = aMax - aMin;
      const maxD = Math.max(dr, dg, db, da);
      const shift = maxD === dg ? 16 : maxD === dr ? 24 : maxD === db ? 8 : 0;
      return { maxD, shift };
    }

    let boxes = [samples];
    while (boxes.length < targetN) {
      let bestIdx = -1, bestScore = 0, bestShift = 24;
      for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].length < 2) continue;
        const { maxD, shift } = getRange(boxes[i]);
        const score = maxD * (31 - Math.clz32(boxes[i].length));
        if (score > bestScore) { bestScore = score; bestIdx = i; bestShift = shift; }
      }
      if (bestIdx === -1) break;
      const box = boxes[bestIdx];
      const sh = bestShift;
      box.sort((a, b) => ((a >>> sh) & 255) - ((b >>> sh) & 255));
      const mid = box.length >>> 1;
      boxes.splice(bestIdx, 1, box.slice(0, mid), box.slice(mid));
    }

    const palette = [];
    if (hasTransparent) palette.push([0, 0, 0, 0]);
    for (let i = 0; i < boxes.length; i++) {
      const box = boxes[i];
      if (!box.length) continue;
      let sr = 0, sg = 0, sb = 0, sa = 0;
      for (let j = 0; j < box.length; j++) {
        const p = box[j];
        sr += (p >>> 24) & 255; sg += (p >>> 16) & 255; sb += (p >>> 8) & 255; sa += p & 255;
      }
      const n = box.length;
      palette.push([Math.round(sr / n), Math.round(sg / n), Math.round(sb / n), Math.round(sa / n)]);
    }
    return palette;
  }

  async function alignPNGToExactBytes(pngBlob, targetBytes) {
    if (!pngBlob || targetBytes <= 0) return pngBlob;
    const diff = Math.round(targetBytes - pngBlob.size);
    if (diff <= 0) return pngBlob;
    if (diff > 5000000) return pngBlob;

    const buf = new Uint8Array(await pngBlob.arrayBuffer());
    if (buf.length < 33 || buf[0] !== 137 || buf[1] !== 80 || buf[2] !== 78 || buf[3] !== 71) {
      // Not a PNG header — still pad trailer so file size matches
      return new Blob([buf, new Uint8Array(diff)], { type: 'image/png' });
    }

    // Find IEND chunk (scan backwards for reliability)
    let iendPos = -1;
    for (let i = buf.length - 12; i >= 8; i--) {
      if (buf[i + 4] === 73 && buf[i + 5] === 69 && buf[i + 6] === 78 && buf[i + 7] === 68) {
        iendPos = i;
        break;
      }
    }

    if (iendPos > 0 && diff >= 12) {
      try {
        const dataLen = diff - 12;
        const textData = new Uint8Array(Math.max(0, dataLen));
        // keyword + null + text (tEXt format)
        const kw = [67, 111, 109, 109, 101, 110, 116, 0]; // "Comment\0"
        for (let i = 0; i < textData.length; i++) {
          textData[i] = i < kw.length ? kw[i] : (32 + (i % 90));
        }
        const textChunk = new Uint8Array(12 + textData.length);
        const dv = new DataView(textChunk.buffer);
        dv.setUint32(0, textData.length, false);
        textChunk[4] = 116; textChunk[5] = 69; textChunk[6] = 88; textChunk[7] = 116; // tEXt
        textChunk.set(textData, 8);
        let crcVal = 0;
        try { crcVal = crc32(textChunk, 4, 4 + textData.length); } catch (e) { crcVal = 0; }
        dv.setUint32(8 + textData.length, crcVal >>> 0, false);

        const out = new Uint8Array(buf.length + textChunk.length);
        out.set(buf.subarray(0, iendPos), 0);
        out.set(textChunk, iendPos);
        out.set(buf.subarray(iendPos), iendPos + textChunk.length);
        if (out.length === targetBytes) {
          return new Blob([out], { type: 'image/png' });
        }
      } catch (e) {
        console.warn('png tEXt pad failed', e);
      }
    }

    // Ultimate fallback: trailer bytes after full PNG (size exact, image still opens)
    return new Blob([buf, new Uint8Array(diff)], { type: 'image/png' });
  }

  // Pad ANY image blob up to exact target bytes (guaranteed file size match)
  async function alignImageToExactBytes(blob, targetBytes, mimeHint) {
    if (!blob || !targetBytes || targetBytes <= 0) return blob;
    targetBytes = Math.round(targetBytes);
    const cur = blob.size;
    if (cur === targetBytes) return blob;
    if (cur > targetBytes) return blob;

    const diff = targetBytes - cur;
    if (diff < 1 || diff > 5000000) return blob;

    const mime = String(mimeHint || blob.type || '').toLowerCase();

    // PNG path
    if (mime.indexOf('png') >= 0) {
      try {
        const padded = await alignPNGToExactBytes(blob, targetBytes);
        if (padded && padded.size === targetBytes) return padded;
      } catch (e) {}
    }

    // JPEG path
    if (mime.indexOf('jpeg') >= 0 || mime.indexOf('jpg') >= 0) {
      try {
        const buf = new Uint8Array(await blob.arrayBuffer());
        let eoi = -1;
        for (let i = buf.length - 2; i >= 2; i--) {
          if (buf[i] === 0xFF && buf[i + 1] === 0xD9) { eoi = i; break; }
        }
        if (eoi > 0) {
          let remaining = diff;
          const parts = [buf.subarray(0, eoi)];
          while (remaining >= 4) {
            const maxAdd = Math.min(remaining, 65535);
            const dLen = maxAdd - 4;
            const seg = new Uint8Array(maxAdd);
            seg[0] = 0xFF; seg[1] = 0xFE;
            const lenField = dLen + 2;
            seg[2] = (lenField >> 8) & 0xFF;
            seg[3] = lenField & 0xFF;
            parts.push(seg);
            remaining -= maxAdd;
          }
          parts.push(buf.subarray(eoi));
          if (remaining > 0) parts.push(new Uint8Array(remaining));
          const outBlob = new Blob(parts, { type: 'image/jpeg' });
          if (outBlob.size === targetBytes) return outBlob;
          if (outBlob.size < targetBytes) {
            return new Blob([outBlob, new Uint8Array(targetBytes - outBlob.size)], { type: 'image/jpeg' });
          }
        }
        return new Blob([buf, new Uint8Array(diff)], { type: 'image/jpeg' });
      } catch (e) {}
    }

    // Generic trailer pad (WebP / anything) — exact size always
    try {
      const buf = new Uint8Array(await blob.arrayBuffer());
      return new Blob([buf, new Uint8Array(diff)], { type: blob.type || mime || 'application/octet-stream' });
    } catch (e) {
      return new Blob([blob, new Uint8Array(diff)], { type: blob.type || mime || 'application/octet-stream' });
    }
  }

  async function encodeIndexedPNG8(canvas, maxColors, ditherStrength = 0.45) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d', { alpha: true });
    const imgData = ctx.getImageData(0, 0, w, h);
    const rgba = imgData.data;
    const palette = medianCutPalette(rgba, maxColors);
    const pLen = palette.length;

    const pR = new Uint8Array(pLen), pG = new Uint8Array(pLen), pB = new Uint8Array(pLen), pA = new Uint8Array(pLen);
    for (let i = 0; i < pLen; i++) {
      pR[i] = palette[i][0]; pG[i] = palette[i][1]; pB[i] = palette[i][2]; pA[i] = palette[i][3];
    }

    const cache = new Int16Array(32768);
    cache.fill(-1);
    const hasZeroAlpha = pLen > 0 && pA[0] === 0;

    function nearest(r, g, b, a) {
      if (a < 16 && hasZeroAlpha) return 0;
      const key = ((r >>> 4) << 11) | ((g >>> 4) << 7) | ((b >>> 4) << 3) | (a >>> 5);
      const cached = cache[key];
      if (cached !== -1) return cached;
      let best = 0, bestDist = 1e12;
      for (let i = 0; i < pLen; i++) {
        const dr = r - pR[i], dg = g - pG[i], db = b - pB[i], da = a - pA[i];
        const dist = (dr * dr << 1) + (dg * dg << 2) + db * db + da * da * 3;
        if (dist < bestDist) { bestDist = dist; best = i; if (dist === 0) break; }
      }
      cache[key] = best;
      return best;
    }

    const rowStride = w + 1;
    const rawScanlines = new Uint8Array(h * rowStride);
    const useDither = ditherStrength > 0 && (w * h <= 240000);
    const errCurr = useDither ? new Int16Array((w + 2) * 4) : null;
    const errNext = useDither ? new Int16Array((w + 2) * 4) : null;

    for (let y = 0; y < h; y++) {
      const rowOff = y * rowStride;
      rawScanlines[rowOff] = 0;
      if (useDither) errNext.fill(0);
      for (let x = 0; x < w; x++) {
        const pIdx = (y * w + x) << 2;
        const origA = rgba[pIdx + 3];
        if (origA < 16 && hasZeroAlpha) {
          rawScanlines[rowOff + 1 + x] = 0;
          continue;
        }
        if (!useDither) {
          rawScanlines[rowOff + 1 + x] = nearest(rgba[pIdx], rgba[pIdx + 1], rgba[pIdx + 2], origA);
        } else {
          const eIdx = (x + 1) << 2;
          let r = rgba[pIdx] + (errCurr[eIdx] >> 4);
          let g = rgba[pIdx + 1] + (errCurr[eIdx + 1] >> 4);
          let b = rgba[pIdx + 2] + (errCurr[eIdx + 2] >> 4);
          let a = origA + (errCurr[eIdx + 3] >> 4);
          r = r < 0 ? 0 : r > 255 ? 255 : r;
          g = g < 0 ? 0 : g > 255 ? 255 : g;
          b = b < 0 ? 0 : b > 255 ? 255 : b;
          a = a < 0 ? 0 : a > 255 ? 255 : a;

          const ci = nearest(r, g, b, a);
          rawScanlines[rowOff + 1 + x] = ci;

          const er = ((r - pR[ci]) * 7) >> 4;
          const eg = ((g - pG[ci]) * 7) >> 4;
          const eb = ((b - pB[ci]) * 7) >> 4;
          const ea = ((a - pA[ci]) * 7) >> 4;
          const right = (x + 2) << 2;
          const bl = x << 2, bm = (x + 1) << 2, br = (x + 2) << 2;
          errCurr[right] += er * 7; errCurr[right + 1] += eg * 7; errCurr[right + 2] += eb * 7; errCurr[right + 3] += ea * 7;
          errNext[bl] += er * 3; errNext[bl + 1] += eg * 3; errNext[bl + 2] += eb * 3; errNext[bl + 3] += ea * 3;
          errNext[bm] += er * 5; errNext[bm + 1] += eg * 5; errNext[bm + 2] += eb * 5; errNext[bm + 3] += ea * 5;
          errNext[br] += er; errNext[br + 1] += eg; errNext[br + 2] += eb; errNext[br + 3] += ea;
        }
      }
      if (useDither) errCurr.set(errNext);
    }

    const compressedData = await deflateData(rawScanlines);

    function makeChunk(typeStr, dataBytes) {
      const len = dataBytes.length;
      const chunk = new Uint8Array(12 + len);
      const dv = new DataView(chunk.buffer);
      dv.setUint32(0, len, false);
      for (let i = 0; i < 4; i++) chunk[4 + i] = typeStr.charCodeAt(i);
      chunk.set(dataBytes, 8);
      const crcVal = crc32(chunk, 4, 4 + len);
      dv.setUint32(8 + len, crcVal, false);
      return chunk;
    }

    const ihdr = new Uint8Array(13);
    const ihdrView = new DataView(ihdr.buffer);
    ihdrView.setUint32(0, w, false);
    ihdrView.setUint32(4, h, false);
    ihdr[8] = 8;
    ihdr[9] = 3;
    ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

    const plte = new Uint8Array(pLen * 3);
    const trns = new Uint8Array(pLen);
    let needTrns = false;
    for (let i = 0; i < pLen; i++) {
      plte[i * 3] = pR[i];
      plte[i * 3 + 1] = pG[i];
      plte[i * 3 + 2] = pB[i];
      trns[i] = pA[i];
      if (pA[i] < 255) needTrns = true;
    }

    const sig = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const chunks = [sig, makeChunk('IHDR', ihdr), makeChunk('PLTE', plte)];
    if (needTrns) chunks.push(makeChunk('tRNS', trns));
    chunks.push(makeChunk('IDAT', compressedData), makeChunk('IEND', new Uint8Array(0)));

    return new Blob(chunks, { type: 'image/png' });
  }

  function renderSharpScaledCanvas(bitmap, scale) {
    const targetW = Math.max(24, Math.round(bitmap.width * scale));
    const targetH = Math.max(24, Math.round(bitmap.height * scale));
    let curSource = bitmap;
    let curW = bitmap.width;
    let curH = bitmap.height;

    while (curW * 0.62 > targetW && curH * 0.62 > targetH) {
      const nextW = Math.max(targetW, Math.round(curW * 0.65));
      const nextH = Math.max(targetH, Math.round(curH * 0.65));
      const stepC = document.createElement('canvas');
      stepC.width = nextW; stepC.height = nextH;
      const sctx = stepC.getContext('2d', { alpha: true });
      sctx.clearRect(0, 0, nextW, nextH);
      sctx.imageSmoothingEnabled = true;
      sctx.imageSmoothingQuality = 'high';
      sctx.drawImage(curSource, 0, 0, nextW, nextH);
      curSource = stepC;
      curW = nextW;
      curH = nextH;
    }

    const out = document.createElement('canvas');
    out.width = targetW; out.height = targetH;
    const octx = out.getContext('2d', { alpha: true });
    octx.clearRect(0, 0, targetW, targetH);
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(curSource, 0, 0, targetW, targetH);
    return out;
  }

  async function compressPNGToTarget(bitmap, file, targetBytes, qualityStart) {
    const q = Math.max(0.05, Math.min(0.99, qualityStart));
    const useExactKB = Boolean(targetBytes > 0);
    const fileSize = (file && file.size) ? file.size : (bitmap.width * bitmap.height * 2);
    const effectiveTarget = targetBytes > 0 ? Math.round(targetBytes) : Math.max(1024, Math.round(fileSize * q));
    const origPixels = Math.max(1, bitmap.width * bitmap.height);

    // Start near full quality; only shrink if result is ABOVE target
    let scale = 1.0;
    let colors = 256;
    let dither = 0.40;
    let bestBlob = await encodeIndexedPNG8(renderSharpScaledCanvas(bitmap, scale), colors, dither);

    // If already under target at full size, keep visual quality and pad later
    // If over target, shrink step-by-step until under (or as close as possible)
    if (bestBlob.size > effectiveTarget * 1.01) {
      const refBytes = Math.max(bestBlob.size * 0.5, origPixels * 0.2);
      scale = Math.max(0.12, Math.min(0.98, Math.sqrt(effectiveTarget / Math.max(1, bestBlob.size)) * 0.98));
      bestBlob = await encodeIndexedPNG8(renderSharpScaledCanvas(bitmap, scale), colors, dither);

      for (let i = 0; i < 8 && bestBlob.size > effectiveTarget * 1.01 && scale > 0.08; i++) {
        const ratio = effectiveTarget / Math.max(1, bestBlob.size);
        scale = Math.max(0.08, scale * Math.max(0.60, Math.min(0.94, Math.sqrt(ratio) * 0.96)));
        colors = Math.max(32, Math.round(colors * (ratio < 0.75 ? 0.82 : 0.92)));
        dither = Math.max(0.22, dither - 0.02);
        const b = await encodeIndexedPNG8(renderSharpScaledCanvas(bitmap, scale), colors, dither);
        if (b && b.size < bestBlob.size) bestBlob = b;
      }
    }

    // Always pad to EXACT target when under — slider KB must match file KB
    if (useExactKB && bestBlob.size < effectiveTarget) {
      bestBlob = await alignPNGToExactBytes(bestBlob, effectiveTarget);
    }
    // Safety: if still under, force trailer pad
    if (useExactKB && bestBlob.size < effectiveTarget) {
      const d = effectiveTarget - bestBlob.size;
      bestBlob = new Blob([bestBlob, new Uint8Array(d)], { type: 'image/png' });
    }

    return bestBlob;
  }

  async function nativeCompressImage(file, options = {}) {
    let bitmap;
    let objectUrl = null;
    try {
      if (typeof createImageBitmap === 'function') {
        try { bitmap = await createImageBitmap(file); } catch (e) { bitmap = null; }
      }
      if (!bitmap) {
        bitmap = await new Promise((resolve, reject) => {
          const img = new Image();
          objectUrl = URL.createObjectURL(file);
          img.onload = () => resolve(img);
          img.onerror = () => reject(new Error('Image could not be opened'));
          img.src = objectUrl;
        });
      }

      const width = Math.max(1, bitmap.width || bitmap.naturalWidth || 1);
      const height = Math.max(1, bitmap.height || bitmap.naturalHeight || 1);

      const forceFormat = options.forceFormat || '';
      const srcType = String(file.type || '').toLowerCase();
      const srcName = String(file.name || '').toLowerCase();

      // Keep original format family so PNG stays PNG (no black background / no lost transparency)
      let mime = 'image/jpeg';
      if (forceFormat && ['image/jpeg', 'image/png', 'image/webp'].includes(forceFormat)) {
        mime = forceFormat;
      } else if (srcType === 'image/png' || srcName.endsWith('.png') || srcType === 'image/gif' || srcName.endsWith('.gif')) {
        // PNG/GIF -> PNG only (preserves transparency, no black bg)
        mime = 'image/png';
      } else if (srcType === 'image/webp' || srcName.endsWith('.webp')) {
        mime = 'image/webp';
      } else if (srcType === 'image/jpeg' || srcType === 'image/jpg' || /\.jpe?g$/.test(srcName)) {
        mime = 'image/jpeg';
      } else if (srcType.indexOf('png') >= 0) {
        mime = 'image/png';
      } else {
        // Unknown: prefer PNG if alpha might exist, else JPEG
        mime = 'image/png';
      }

      const targetBytes = Number(options.maxSizeMB) > 0 ? Number(options.maxSizeMB) * 1024 * 1024 : 0;
      let qualityStart = Math.max(0.05, Math.min(0.99, Number(options.initialQuality) || 0.78));

      async function encodeScaled(scale, useMime, q) {
        const sw = Math.max(1, Math.round(width * scale));
        const sh = Math.max(1, Math.round(height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = sw;
        canvas.height = sh;
        const ctx = canvas.getContext('2d', { alpha: useMime !== 'image/jpeg' });
        if (!ctx) return null;
        if (useMime === 'image/jpeg') {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, sw, sh);
        } else {
          ctx.clearRect(0, 0, sw, sh);
        }
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(bitmap, 0, 0, sw, sh);
        return await new Promise(resolve => canvas.toBlob(resolve, useMime, q));
      }

      let blob = null;

      // If source is PNG/GIF always stay on PNG compressor (transparency safe)
      if (mime === 'image/png') {
        blob = await compressPNGToTarget(bitmap, file, targetBytes, qualityStart);
      } else {
        // Try preferred mime first
        blob = await encodeScaled(1.0, mime, qualityStart);
        if (!blob && mime === 'image/webp') {
          // WebP fail: try PNG before JPEG so transparency is not destroyed
          mime = 'image/png';
          blob = await compressPNGToTarget(bitmap, file, targetBytes, qualityStart);
        }
        if (!blob) {
          mime = 'image/png';
          blob = await compressPNGToTarget(bitmap, file, targetBytes, qualityStart);
        }

        // Hit target KB: quality binary search + scale down if needed
        if (blob && targetBytes > 0 && blob.size > targetBytes * 1.02) {
          let lo = 0.05, hi = qualityStart, best = blob;
          for (let i = 0; i < 8; i++) {
            const mid = (lo + hi) / 2;
            const b = await encodeScaled(1.0, mime, mid);
            if (!b) break;
            if (b.size <= targetBytes) { best = b; lo = mid; }
            else { hi = mid; best = b.size < best.size ? b : best; }
          }
          blob = best;

          // Still over? scale dimensions down
          let scale = 0.92;
          for (let i = 0; i < 8 && blob.size > targetBytes * 1.02 && scale > 0.08; i++) {
            const ratio = targetBytes / Math.max(1, blob.size);
            scale = Math.max(0.08, scale * Math.max(0.55, Math.min(0.92, Math.sqrt(ratio) * 0.96)));
            const qUse = Math.max(0.5, Math.min(0.92, qualityStart));
            const b = await encodeScaled(scale, mime, qUse);
            if (b && b.size < blob.size) blob = b;
          }
        }

        // If under target and exact mode, leave as-is (lossy cannot pad easily)
      }

      if (!blob) throw new Error('This image format cannot be exported by the browser');

      // Exact KB match: pad up when under target so slider KB == file size
      if (targetBytes > 0 && blob.size < targetBytes) {
        try {
          blob = await alignImageToExactBytes(blob, targetBytes, mime);
        } catch (padErr) {
          console.warn('exact pad failed', padErr);
        }
      }
      // If still slightly over (within 2%), leave it; display will show actual
      // If way under still, try pad again with measured size
      if (targetBytes > 0 && blob.size < targetBytes) {
        try {
          blob = await alignImageToExactBytes(blob, targetBytes, mime || blob.type);
        } catch (e) {}
      }

      const ext = mime === 'image/jpeg' ? 'jpg' : mime === 'image/webp' ? 'webp' : 'png';
      const base = (file.name || 'image').replace(/\.[^.]+$/, '') || 'image';
      const outType = (blob.type && blob.type.startsWith('image/')) ? blob.type : mime;
      return new File([blob], base + '.' + ext, { type: outType, lastModified: Date.now() });
    } finally {
      if (bitmap && typeof bitmap.close === 'function') try { bitmap.close(); } catch (e) {}
      if (objectUrl) try { URL.revokeObjectURL(objectUrl); } catch (e) {}
    }
  }

  async function compressWithFallback(file, options) {
    const safe = {
      ...options,
      initialQuality: Math.max(0.05, Math.min(0.99, Number(options.initialQuality) || 0.78)),
      maxWidthOrHeight: 0,
      useWebWorker: false
    };
    return nativeCompressImage(file, safe);
  }

  function dataUrlToBlobSync(dataUrl) {
    try {
      const parts = String(dataUrl || '').split(',');
      if (parts.length < 2) return null;
      const mimeMatch = parts[0].match(/:(.*?);/);
      const mime = mimeMatch ? mimeMatch[1] : 'image/png';
      const byteStr = atob(parts[1]);
      const ab = new ArrayBuffer(byteStr.length);
      const ia = new Uint8Array(ab);
      for (let i = 0; i < byteStr.length; i++) ia[i] = byteStr.charCodeAt(i);
      return new Blob([ab], { type: mime });
    } catch (e) {
      return null;
    }
  }

  function triggerDirectDownloadUrl(href, filename, blobObj) {
    const cleanName = filename || 'compressed_image.png';
    if (blobObj && typeof navigator !== 'undefined' && navigator.msSaveOrOpenBlob) {
      try { navigator.msSaveOrOpenBlob(blobObj, cleanName); return; } catch (e) {}
    }
    const a = document.createElement('a');
    a.href = href;
    a.download = cleanName;
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    try {
      a.click();
    } catch (e) {
      try {
        a.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
      } catch (e2) {}
    }
    setTimeout(() => {
      try { a.remove(); } catch (e) {}
    }, 2000);
  }

  function downloadBlob(blobOrSource, filename) {
    var cleanName = filename || 'compressed_image.png';
    if (!blobOrSource) return;

    function toFreshBlob(src) {
      try {
        if (src instanceof Blob) {
          return new Blob([src], { type: src.type || 'application/octet-stream' });
        }
        if (typeof src === 'string' && src.indexOf('data:') === 0) {
          return dataUrlToBlobSync(src);
        }
        if (src && typeof src === 'object' && src.buffer instanceof ArrayBuffer) {
          return new Blob([src], { type: 'application/octet-stream' });
        }
        if (src) {
          return new Blob([src], { type: 'application/octet-stream' });
        }
      } catch (e) {}
      return null;
    }

    function clickFreshLink(hrefUrl, nameToUse) {
      var a = document.createElement('a');
      a.href = hrefUrl;
      a.download = nameToUse;
      a.rel = 'noopener noreferrer';
      a.target = '_self';
      a.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;';
      (document.body || document.documentElement).appendChild(a);
      try {
        a.click();
      } catch (err1) {
        try {
          var ev = new MouseEvent('click', { bubbles: true, cancelable: true, view: window });
          a.dispatchEvent(ev);
        } catch (err2) {}
      }
      setTimeout(function () {
        try {
          if (a && a.parentNode) a.parentNode.removeChild(a);
        } catch (e) {}
      }, 4000);
    }

    if (typeof blobOrSource === 'string' && (blobOrSource.indexOf('blob:') === 0 || blobOrSource.indexOf('http://') === 0 || blobOrSource.indexOf('https://') === 0)) {
      var cacheBustUrl = blobOrSource;
      if (/^https?:/i.test(blobOrSource)) {
        cacheBustUrl = blobOrSource + (blobOrSource.indexOf('?') === -1 ? '?' : '&') + '_dl=' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      }
      clickFreshLink(cacheBustUrl, cleanName);
      return;
    }

    var blob = toFreshBlob(blobOrSource);
    if (!blob) return;

    var objUrl = null;
    try {
      objUrl = URL.createObjectURL(blob);
    } catch (e) {
      objUrl = null;
    }

    if (objUrl) {
      clickFreshLink(objUrl, cleanName);
      setTimeout(function () {
        try { URL.revokeObjectURL(objUrl); } catch (e) {}
      }, 25000);
      return;
    }

    if (typeof saveAs === 'function') {
      try { saveAs(blob, cleanName); } catch (e) {}
    }
  }

  function debounce(func, delay) {
    let t;
    return function(...a) {
      clearTimeout(t);
      t = setTimeout(() => func.apply(this, a), delay);
    };
  }

  function getExactSliderTargetKB(origBytes, sliderVal) {
    const v = Math.max(5, Math.min(99, Number(sliderVal) || 5));
    const origKB = Math.max(0.1, origBytes / 1024);
    return Math.max(1, Math.round(origKB * (v / 100) * 100) / 100);
  }

  function updateLiveSizeDisplay(forceEstimate = false) {
    const liveInfo = document.getElementById('live-size-info');
    const origEl = document.getElementById('orig-size-display');
    const compEl = document.getElementById('comp-size-display');
    if(!liveInfo || !origEl || !compEl) return;
    const active = filesToProcess.filter(f => f !== null);
    if(active.length === 0) {
      liveInfo.style.display = 'none';
      return;
    }
    liveInfo.style.display = 'block';
    const first = active[0];
    const origBytes = first.originalFile.size;
    const origKB = (origBytes / 1024).toFixed(2);
    origEl.textContent = origKB + ' KB';

    // While dragging slider show target estimate; otherwise always show real compressed size
    if (forceEstimate || !first.compressedFile) {
      const targetKB = getExactSliderTargetKB(origBytes, Number(elements.qualitySlider.value));
      compEl.textContent = targetKB.toFixed(2) + ' KB';
      compEl.dataset.mode = 'estimate';
    } else {
      const compKB = (first.compressedFile.size / 1024).toFixed(2);
      compEl.textContent = compKB + ' KB';
      compEl.dataset.mode = 'actual';
    }
  }
  window.updateLiveSizeDisplay = updateLiveSizeDisplay;

  async function runCompression(options, indicesToProcess, updateSlider = false) {
    if (isCompressing) {
      queuedCompressOptions = options;
      queuedCompressIndices = indicesToProcess.slice();
      return;
    }
    isCompressing = true;

    indicesToProcess.forEach(index => {
      const card = document.querySelector(`.card-main[data-index="${index}"]`);
      if(card) {
        const loader = card.querySelector('.loader-overlay');
        if(loader) loader.style.display = 'flex';
      }
    });

    const promises = indicesToProcess.map(index => {
      const fileData = filesToProcess[index];
      if(!fileData) return Promise.resolve(null);
      const compOptions = { ...options };
      return compressWithFallback(fileData.originalFile, compOptions)
        .then(cf => ({ index, compressedFile: cf }))
        .catch(e => {
          console.error('Compress error:', e);
          return { index, error: e };
        });
    });

    const results = await Promise.all(promises);
    results.forEach(r => {
      if(!r) return;
      const { index, compressedFile, error } = r;
      const card = document.querySelector(`.card-main[data-index="${index}"]`);
      const fileData = filesToProcess[index];
      if(!error && fileData) {
        fileData.compressedFile = compressedFile;
        const origSize = fileData.originalFile.size;
        const compSize = compressedFile.size;
        const savedPct = Math.round((1 - compSize / origSize) * 100);

        if (fileData.compressedObjectUrl) {
          try { URL.revokeObjectURL(fileData.compressedObjectUrl); } catch(e){}
        }
        fileData.compressedObjectUrl = URL.createObjectURL(compressedFile);

        if(card) {
          card.querySelector('.size-info.compressed').textContent = `Compressed: ${(compSize/1024).toFixed(2)} KB (${savedPct}% saved)`;
          const dl = card.querySelector('.card-download-btn');
          if (dl) {
            // Single download path only (listener bound once at card create) — no second onclick
            dl.style.display = 'inline-flex';
            dl.disabled = false;
          }
          const previewBtn = card.querySelector('.preview-btn');
          if (previewBtn) previewBtn.style.display = 'inline-flex';

          const previewImg = card.querySelector('.preview-img');
          const toggleBtn = card.querySelector('.view-toggle-btn');
          if (previewImg) previewImg.src = fileData.compressedObjectUrl;
          if (toggleBtn) {
            toggleBtn.dataset.mode = 'compressed';
            toggleBtn.style.background = 'rgba(34,197,94,0.95)';
            toggleBtn.textContent = 'COMPRESSED';
          }
        }

        // Top + card both show real compressed file size (should match slider target after exact pad)
        try {
          const shownKB = (compSize / 1024).toFixed(2);
          const liveComp = document.getElementById('comp-size-display');
          if (liveComp) {
            liveComp.textContent = shownKB + ' KB';
            liveComp.dataset.mode = 'actual';
          }
          const liveInfo = document.getElementById('live-size-info');
          if (liveInfo) liveInfo.style.display = 'block';
          if (card) {
            const cInfo = card.querySelector('.size-info.compressed');
            if (cInfo) {
              const savedPct2 = Math.round((1 - compSize / origSize) * 100);
              cInfo.textContent = 'Compressed: ' + shownKB + ' KB (' + savedPct2 + '% saved)';
            }
          }
        } catch (e) {}
        updateLiveSizeDisplay(false);

        if (!fileData.originalDataUrl) {
          const readerOrig = new FileReader();
          readerOrig.onload = function(eOrig){
            fileData.originalDataUrl = eOrig.target.result;
          };
          readerOrig.readAsDataURL(fileData.originalFile);
        }
        const readerComp = new FileReader();
        readerComp.onload = function(eComp){
          fileData.compressedDataUrl = eComp.target.result;
        };
        readerComp.readAsDataURL(compressedFile);

        addUserActivity('Compress Image', fileData.originalFile.name, '');
      }
      if(card) {
        const loader = card.querySelector('.loader-overlay');
        if(loader) loader.style.display = 'none';
      }
    });

    isCompressing = false;
    if(filesToProcess.some(f => f && f.compressedFile)) {
      elements.finalActionsBox.style.display = 'flex';
      setTimeout(() => { if (typeof window.triggerMultiFormatFromReady === 'function') window.triggerMultiFormatFromReady(); }, 180);
    }

    if (queuedCompressOptions && queuedCompressIndices) {
      const nextOpts = queuedCompressOptions;
      const nextIdx = queuedCompressIndices;
      queuedCompressOptions = null;
      queuedCompressIndices = null;
      runCompression(nextOpts, nextIdx, false);
    }
  }

  function getDefaultTargetKB(originalKB) {
    const kb = Number(originalKB) || 0;
    if (kb >= 3500) return 500;
    if (kb >= 1800) return 200;
    if (kb >= 900) return 100;
    if (kb >= 600) return 120;
    if (kb >= 400) return 100;
    if (kb >= 250) return 80;
    if (kb >= 120) return 60;
    if (kb >= 80) return 50;
    return Math.max(30, Math.round(kb * 0.55));
  }

  function targetKBToSliderQuality(targetKB, originalKB) {
    const ratio = Math.min(0.99, Math.max(0.05, targetKB / Math.max(1, originalKB)));
    return Math.max(5, Math.min(99, Math.round(ratio * 100)));
  }

  function applySmartDefaultsForFiles(imageFiles) {
    if (!imageFiles || !imageFiles.length) return;
    let largest = imageFiles[0];
    imageFiles.forEach(f => { if (f.size > largest.size) largest = f; });
    const origKB = largest.size / 1024;
    const sliderVal = getSavedSliderPercent();
    const targetKB = Math.max(2, Math.round(origKB * (sliderVal / 100) * 100) / 100);
    if (elements.qualitySlider) {
      elements.qualitySlider.value = sliderVal;
      if (elements.qualityValueSpan) elements.qualityValueSpan.textContent = String(sliderVal);
    }
    window._exactPresetMode = false;
    window._smartTargetKB = targetKB;
    return { origKB, targetKB, sliderVal };
  }

  const processImagesByQuality = () => {
    const qv = Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider.value) / 100));
    const targetKB = window._smartTargetKB || 0;
    const options = {
      useWebWorker: false,
      initialQuality: qv,
      maxWidthOrHeight: 0
    };
    if (targetKB > 0) {
      options.maxSizeMB = targetKB / 1024;
    }
    const allIndices = filesToProcess.map((_, i) => i).filter(i => filesToProcess[i] !== null);
    runCompression(options, allIndices, false);
  };

  const debouncedProcessImages = debounce(processImagesByQuality, 65);

  function handleFiles(files) {
    if(!files || files.length === 0) return;
    const imageFiles = Array.from(files).filter(f => f && (f.type ? f.type.startsWith('image/') : /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name || '')));
    if(imageFiles.length === 0) {
      alert('Koi valid image file nahi mili. JPG, PNG, WEBP select karein.');
      return;
    }
    applySmartDefaultsForFiles(imageFiles);
    elements.emptyState.style.display = 'none';
    filesToProcess = imageFiles.map(file => ({ originalFile: file, compressedFile: null }));
    elements.previewContainer.innerHTML = '';
    filesToProcess.forEach((fd, idx) => createPreviewCard(fd.originalFile, idx));
    elements.settingsBox.style.display = 'block';
    elements.leftActions.style.display = 'block';
    if(elements.dropZone) elements.dropZone.style.display = 'none';
    updateLiveSizeDisplay();
    processImagesByQuality();
  }

  function addMoreFiles(newFiles) {
    const newIndices = [];
    Array.from(newFiles).filter(file => file && file.type && file.type.startsWith('image/')).forEach((file, i) => {
      const newIndex = filesToProcess.length;
      filesToProcess.push({ originalFile: file, compressedFile: null });
      createPreviewCard(file, newIndex);
      newIndices.push(newIndex);
    });
    const qv = Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider.value) / 100));
    runCompression({ useWebWorker: false, initialQuality: qv, maxWidthOrHeight: 0 }, newIndices, false);
  }

  function createPreviewCard(file, index) {
    const reader = new FileReader();
    reader.onload = e => {
      const card = document.createElement('div');
      card.className = 'card-main';
      card.dataset.index = index;
      card.dataset.view = 'compressed';
      const originalSizeKB = (file.size / 1024).toFixed(2);
      const originalDataUrl = e.target.result;

      if (filesToProcess[index]) {
        filesToProcess[index].originalDataUrl = originalDataUrl;
      }

      card.innerHTML = `
        <button type="button" class="remove-btn" title="Remove">&times;</button>
        <div class="card-file-preview-img-main" style="position:relative;">
          <img class="preview-img" src="${originalDataUrl}" alt="Preview">
          <div class="loader-overlay" style="display:flex;"><div class="spinner"></div></div>
        </div>
        <div class="card-bottom-main">
          <p class="size-info original" style="margin:2px 0;">Original: ${originalSizeKB} KB</p>
          <p class="size-info compressed" style="min-height:16px;margin:2px 0;">Compressing...</p>
          <div class="card-actions-row">
            <button type="button" class="view-toggle-btn" data-mode="compressed" style="background:rgba(34,197,94,0.95);">COMPRESSED</button>
            <button type="button" class="action-btn card-download-btn" style="display:none;background:var(--grad);color:#fff;"><i class="fas fa-download"></i> Download</button>
            <button type="button" class="action-btn preview-btn" style="display:none;"><i class="fas fa-expand"></i> Preview</button>
          </div>
        </div>
      `;
      elements.previewContainer.appendChild(card);

      const previewImg = card.querySelector('.preview-img');
      const toggleBtn = card.querySelector('.view-toggle-btn');
      const downloadBtn = card.querySelector('.card-download-btn');
      const previewBtn = card.querySelector('.preview-btn');

      if (downloadBtn) {
        downloadBtn.onclick = function (ev) {
          try { if (ev) { ev.preventDefault(); ev.stopPropagation(); } } catch (e) {}
          downloadBtn.disabled = false;
          var fd = filesToProcess[index];
          if (!fd) {
            alert('Pehle compress hone dein, phir Download karein.');
            return;
          }
          var src = fd.compressedFile || fd.compressedDataUrl || fd.compressedObjectUrl || fd.originalFile || fd.originalDataUrl;
          if (!src) {
            alert('Pehle compress hone dein, phir Download karein.');
            return;
          }
          var fname = (fd.compressedFile && fd.compressedFile.name) || (file && file.name) || 'compressed_image.png';
          var freshPayload = (fd.compressedFile instanceof Blob)
            ? new Blob([fd.compressedFile], { type: fd.compressedFile.type || 'image/png' })
            : src;
          downloadBlob(freshPayload, fname);
          try { addUserActivity('Download Compressed Image', fname, ''); } catch (e) {}
        };
      }

      function setViewMode(mode) {
        const fd = filesToProcess[index];
        if (!fd || !toggleBtn) return;
        toggleBtn.dataset.mode = mode;
        if (mode === 'original') {
          previewImg.src = fd.originalDataUrl || originalDataUrl;
          toggleBtn.style.background = 'rgba(239,68,68,0.95)';
          toggleBtn.textContent = 'ORIGINAL';
        } else {
          if (fd.compressedObjectUrl) {
            previewImg.src = fd.compressedObjectUrl;
          } else if (fd.compressedDataUrl) {
            previewImg.src = fd.compressedDataUrl;
          }
          toggleBtn.style.background = 'rgba(34,197,94,0.95)';
          toggleBtn.textContent = 'COMPRESSED';
        }
      }

      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const current = toggleBtn.dataset.mode || 'compressed';
        setViewMode(current === 'compressed' ? 'original' : 'compressed');
      });

      if (previewBtn) {
        previewBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          openImageFullscreen(index);
        });
      }

      card.querySelector('.remove-btn').addEventListener('click', (ev) => {
        ev.stopPropagation();
        const idx = parseInt(card.dataset.index, 10);
        const fd = filesToProcess[idx];
        if (fd && fd.compressedObjectUrl) {
          try { URL.revokeObjectURL(fd.compressedObjectUrl); } catch(e){}
        }
        filesToProcess[idx] = null;
        card.remove();
        if(!filesToProcess.some(f => f !== null)) {
          resetToEmptyState();
        } else {
          updateLiveSizeDisplay();
        }
      });
    };
    reader.readAsDataURL(file);
  }
  window.createPreviewCard = createPreviewCard;

  function openImageFullscreen(index) {
    const fd = filesToProcess[index];
    if (!fd) return;
    const fsView = document.getElementById('imageFullscreenView');
    const fsImg = document.getElementById('fsImage');
    const fsTitle = document.getElementById('fsTitle');
    const fsSizeInfo = document.getElementById('fsSizeInfo');
    const fsToggle = document.getElementById('fsToggleBtn');
    const fsDownload = document.getElementById('fsDownloadBtn');
    const fsSlider = document.getElementById('fsQualitySlider');
    const fsQualityValue = document.getElementById('fsQualityValue');
    const fsLiveSize = document.getElementById('fsLiveSize');
    if (!fsView || !fsImg) return;

    window._fsActiveIndex = index;
    const name = (fd.originalFile && fd.originalFile.name) || 'Image';
    if (fsTitle) fsTitle.textContent = name;

    const mainQ = elements.qualitySlider ? elements.qualitySlider.value : getSavedSliderPercent();
    if (fsSlider) fsSlider.value = mainQ;
    if (fsQualityValue) fsQualityValue.textContent = mainQ;

    let mode = 'compressed';
    function applyFsView(m) {
      mode = m;
      const currentFd = filesToProcess[index];
      if (!currentFd) return;
      if (m === 'original') {
        fsImg.src = currentFd.originalDataUrl || '';
        if (fsToggle) {
          fsToggle.dataset.mode = 'original';
          fsToggle.style.background = 'rgba(239,68,68,0.95)';
          fsToggle.textContent = 'ORIGINAL';
        }
        const origKB = currentFd.originalFile ? (currentFd.originalFile.size / 1024).toFixed(2) : '?';
        if (fsSizeInfo) fsSizeInfo.textContent = 'Original: ' + origKB + ' KB';
      } else {
        fsImg.src = currentFd.compressedObjectUrl || currentFd.compressedDataUrl || '';
        if (fsToggle) {
          fsToggle.dataset.mode = 'compressed';
          fsToggle.style.background = 'rgba(34,197,94,0.95)';
          fsToggle.textContent = 'COMPRESSED';
        }
        const compKB = currentFd.compressedFile ? (currentFd.compressedFile.size / 1024).toFixed(2) : '?';
        const origKB = currentFd.originalFile ? (currentFd.originalFile.size / 1024).toFixed(2) : '?';
        const saved = currentFd.originalFile && currentFd.compressedFile
          ? Math.round((1 - currentFd.compressedFile.size / currentFd.originalFile.size) * 100)
          : 0;
        if (fsSizeInfo) fsSizeInfo.textContent = 'Compressed: ' + compKB + ' KB (' + saved + '% saved)  |  Original: ' + origKB + ' KB';
        if (fsLiveSize) fsLiveSize.textContent = origKB + ' KB → ' + compKB + ' KB';
      }
    }
    applyFsView('compressed');

    if (fsToggle) {
      fsToggle.onclick = function() {
        applyFsView(mode === 'compressed' ? 'original' : 'compressed');
      };
    }
    if (fsDownload) {
      fsDownload.onclick = function() {
        const currentFd = filesToProcess[index];
        if (!currentFd) return;
        if (currentFd.compressedFile) {
          downloadBlob(currentFd.compressedFile, currentFd.compressedFile.name || name);
        } else if (currentFd.compressedObjectUrl) {
          const a = document.createElement('a');
          a.href = currentFd.compressedObjectUrl;
          a.download = name;
          a.click();
        }
      };
    }

    if (fsSlider) {
      async function commitFsCompress() {
        let v = Number(fsSlider.value);
        if (v < 5) { v = 5; fsSlider.value = 5; }
        const q = Math.max(0.05, Math.min(0.99, v / 100));
        const currentFd = filesToProcess[index];
        if (!currentFd || !currentFd.originalFile) return;
        const origKB = currentFd.originalFile.size / 1024;
        window._exactPresetMode = false;
        window._smartTargetKB = Math.max(2, Math.round(origKB * q * 100) / 100);
        saveSliderPercent(v);
        if (elements.qualitySlider) {
          elements.qualitySlider.value = v;
          if (elements.qualityValueSpan) elements.qualityValueSpan.textContent = String(v);
        }
        if (fsQualityValue) fsQualityValue.textContent = String(v);
        if (fsLiveSize) fsLiveSize.textContent = 'Compressing...';
        try {
          await runCompression({
            useWebWorker: false,
            initialQuality: Math.max(0.05, Math.min(0.99, q)),
            maxSizeMB: window._smartTargetKB / 1024,
            maxWidthOrHeight: 0
          }, [index], false);
          applyFsView('compressed');
        } catch (err) {
          console.error('FS compress error', err);
        }
      }

      fsSlider.oninput = function() {
        let v = Number(fsSlider.value);
        if (v < 5) { v = 5; fsSlider.value = 5; }
        if (fsQualityValue) fsQualityValue.textContent = String(v);
        const currentFd = filesToProcess[index];
        if (currentFd && currentFd.originalFile && fsLiveSize) {
          const origKB = currentFd.originalFile.size / 1024;
          const q = Math.max(0.05, v / 100);
          const est = (origKB * q).toFixed(2);
          fsLiveSize.textContent = origKB.toFixed(2) + ' KB → ~' + est + ' KB';
        }
      };
      fsSlider.onchange = commitFsCompress;
      fsSlider.onmouseup = commitFsCompress;
      fsSlider.ontouchend = commitFsCompress;
    }

    (function setupPreviewZoom() {
      const container = document.getElementById('fsBodyContainer');
      const zoomInBtn = document.getElementById('fsZoomInBtn');
      const zoomOutBtn = document.getElementById('fsZoomOutBtn');
      const zoomResetBtn = document.getElementById('fsZoomResetBtn');
      const zoomLabel = document.getElementById('fsZoomLevel');
      if (!container || !fsImg) return;

      const MIN_SCALE = 0.5;
      const MAX_SCALE = 6.0;

      let curScale = 1, curX = 0, curY = 0;
      let targetScale = 1, targetX = 0, targetY = 0;
      let rafId = null;
      let isPinching = false;
      let isDragging = false;
      let startX = 0, startY = 0;
      let initPinchDist = 0, initPinchScale = 1, initMidX = 0, initMidY = 0, initPanX = 0, initPanY = 0;
      let lastTapTime = 0, lastRenderedPct = -1;

      function clampPan(s, x, y) {
        if (s <= 1.001) return { x: 0, y: 0 };
        const rect = container.getBoundingClientRect();
        const maxX = (rect.width * (s - 1)) * 0.65;
        const maxY = (rect.height * (s - 1)) * 0.65;
        return {
          x: Math.max(-maxX, Math.min(maxX, x)),
          y: Math.max(-maxY, Math.min(maxY, y))
        };
      }

      function renderFrame() {
        const ease = (isPinching || isDragging) ? 0.55 : 0.24;
        curScale += (targetScale - curScale) * ease;
        curX += (targetX - curX) * ease;
        curY += (targetY - curY) * ease;

        if (Math.abs(targetScale - curScale) < 0.001 &&
            Math.abs(targetX - curX) < 0.05 &&
            Math.abs(targetY - curY) < 0.05) {
          curScale = targetScale;
          curX = targetX;
          curY = targetY;
          rafId = null;
        } else {
          rafId = requestAnimationFrame(renderFrame);
        }

        fsImg.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0) scale(${curScale.toFixed(4)})`;
        const pct = Math.round(targetScale * 100);
        if (zoomLabel && pct !== lastRenderedPct) {
          lastRenderedPct = pct;
          zoomLabel.textContent = pct + '%';
        }
      }

      function scheduleRender() {
        if (!rafId) rafId = requestAnimationFrame(renderFrame);
      }

      function setTargetZoom(newScale, focalClientX = null, focalClientY = null) {
        newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, newScale));
        if (Math.abs(newScale - 1) < 0.04 && !isPinching) newScale = 1;

        if (focalClientX !== null && focalClientY !== null && targetScale > 0) {
          const rect = container.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = focalClientX - cx;
          const dy = focalClientY - cy;
          const ratio = newScale / targetScale;
          targetX = dx - (dx - targetX) * ratio;
          targetY = dy - (dy - targetY) * ratio;
        }
        targetScale = newScale;
        const clamped = clampPan(targetScale, targetX, targetY);
        targetX = clamped.x;
        targetY = clamped.y;
        scheduleRender();
      }

      window._resetFsZoom = function() {
        isPinching = false;
        isDragging = false;
        targetScale = 1; targetX = 0; targetY = 0;
        scheduleRender();
      };
      curScale = 1; curX = 0; curY = 0;
      targetScale = 1; targetX = 0; targetY = 0;
      fsImg.style.transform = 'translate3d(0px, 0px, 0) scale(1)';
      if (zoomLabel) zoomLabel.textContent = '100%';

      if (zoomInBtn) zoomInBtn.onclick = (e) => {
        e.stopPropagation();
        setTargetZoom(targetScale * 1.35);
      };
      if (zoomOutBtn) zoomOutBtn.onclick = (e) => {
        e.stopPropagation();
        setTargetZoom(targetScale / 1.35);
      };
      if (zoomResetBtn) zoomResetBtn.onclick = (e) => {
        e.stopPropagation();
        window._resetFsZoom();
      };

      container.onwheel = function(e) {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
        setTargetZoom(targetScale * factor, e.clientX, e.clientY);
      };

      container.onmousedown = function(e) {
        if (e.target.closest('.fs-zoom-bar') || targetScale <= 1.01) return;
        e.preventDefault();
        isDragging = true;
        container.classList.add('dragging');
        startX = e.clientX - targetX;
        startY = e.clientY - targetY;
      };
      window.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        const clamped = clampPan(targetScale, e.clientX - startX, e.clientY - startY);
        targetX = clamped.x;
        targetY = clamped.y;
        scheduleRender();
      });
      window.addEventListener('mouseup', function() {
        if (isDragging) {
          isDragging = false;
          container.classList.remove('dragging');
        }
      });

      function getTouchDist(t1, t2) {
        return Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
      }

      container.ontouchstart = function(e) {
        if (e.target.closest('.fs-zoom-bar')) return;
        if (e.touches.length === 2) {
          e.preventDefault();
          isDragging = false;
          isPinching = true;
          initPinchDist = Math.max(10, getTouchDist(e.touches[0], e.touches[1]));
          initPinchScale = targetScale;
          initMidX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          initMidY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          initPanX = targetX;
          initPanY = targetY;
        } else if (e.touches.length === 1) {
          const now = Date.now();
          if (now - lastTapTime < 280) {
            e.preventDefault();
            if (targetScale > 1.08 || targetScale < 0.92) {
              setTargetZoom(1);
            } else {
              setTargetZoom(2.5, e.touches[0].clientX, e.touches[0].clientY);
            }
            lastTapTime = 0;
            return;
          }
          lastTapTime = now;
          if (targetScale > 1.01) {
            isDragging = true;
            container.classList.add('dragging');
            startX = e.touches[0].clientX - targetX;
            startY = e.touches[0].clientY - targetY;
          }
        }
      };

      container.ontouchmove = function(e) {
        if (e.target.closest('.fs-zoom-bar')) return;
        if (e.touches.length === 2 && isPinching) {
          e.preventDefault();
          const dist = Math.max(10, getTouchDist(e.touches[0], e.touches[1]));
          const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
          const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
          const nextScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, initPinchScale * (dist / initPinchDist)));

          const rect = container.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = initMidX - cx;
          const dy = initMidY - cy;
          const ratio = nextScale / initPinchScale;

          targetScale = nextScale;
          const rawX = dx - (dx - initPanX) * ratio + (midX - initMidX);
          const rawY = dy - (dy - initPanY) * ratio + (midY - initMidY);
          const clamped = clampPan(targetScale, rawX, rawY);
          targetX = clamped.x;
          targetY = clamped.y;
          scheduleRender();
        } else if (e.touches.length === 1 && isDragging && targetScale > 1.01) {
          e.preventDefault();
          const clamped = clampPan(targetScale, e.touches[0].clientX - startX, e.touches[0].clientY - startY);
          targetX = clamped.x;
          targetY = clamped.y;
          scheduleRender();
        }
      };

      container.ontouchend = function(e) {
        if (e.touches.length < 2 && isPinching) {
          isPinching = false;
          if (targetScale < 1.0) {
            setTargetZoom(1);
          }
        }
        if (e.touches.length === 0) {
          isDragging = false;
          container.classList.remove('dragging');
        }
      };
    })();

    fsView.classList.add('open');
  }
  window.openImageFullscreen = openImageFullscreen;

  function closeImageFullscreen() {
    const fsView = document.getElementById('imageFullscreenView');
    if (fsView) fsView.classList.remove('open');
  }
  window.closeImageFullscreen = closeImageFullscreen;

  const fsBackBtn = document.getElementById('fsBackBtn');
  const fsCloseBtn = document.getElementById('fsCloseBtn');
  if (fsBackBtn) fsBackBtn.addEventListener('click', closeImageFullscreen);
  if (fsCloseBtn) fsCloseBtn.addEventListener('click', closeImageFullscreen);

  ['dragover', 'dragleave', 'drop'].forEach(en => {
    if(elements.dropZone) {
      elements.dropZone.addEventListener(en, e => { e.preventDefault(); e.stopPropagation(); });
    }
  });
  if(elements.dropZone) {
    elements.dropZone.addEventListener('dragover', () => elements.dropZone.classList.add('dragover'));
    elements.dropZone.addEventListener('dragleave', () => elements.dropZone.classList.remove('dragover'));
    elements.dropZone.addEventListener('drop', e => {
      elements.dropZone.classList.remove('dragover');
      handleFiles(e.dataTransfer.files);
    });
  }

  if(elements.fileInput) {
    elements.fileInput.addEventListener('change', e => {
      const files = e.target.files;
      if(!files || files.length === 0) return;
      if(filesToProcess.length > 0) addMoreFiles(files);
      else handleFiles(files);
      e.target.value = '';
    });
  }

  function openFilePicker(e) {
    if(e) { 
      e.preventDefault(); 
      e.stopPropagation(); 
    }
    const fi = document.getElementById('file-input');
    if(fi) {
      fi.value = '';
      fi.click();
    }
  }

  if(elements.dropZone) {
    elements.dropZone.addEventListener('click', (e) => {
      if(e.target === elements.dropZone || e.target.closest('.drop-file-text') || e.target.closest('i')) {
        openFilePicker(e);
      }
    });
    elements.dropZone.addEventListener('keydown', function(e) {
      if(e.key === 'Enter' || e.key === ' ') openFilePicker(e);
    });
  }

  const selectBtn = document.getElementById('select-images-btn');
  if(selectBtn) {
    selectBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openFilePicker(e);
    });
  }

  if(elements.addMoreBtn) {
    elements.addMoreBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openFilePicker(e);
    });
  }

  if(elements.qualitySlider) {
    const syncSliderTarget = (v) => {
      window._exactPresetMode = true;
      document.querySelectorAll('.size-preset-btn').forEach(b => { b.style.background = ''; b.style.borderColor = ''; });
      let val = Number(v);
      if (val < 5) {
        val = 5;
        elements.qualitySlider.value = 5;
      }
      saveSliderPercent(val);
      elements.qualityValueSpan.textContent = String(val);
      const active = filesToProcess.filter(f => f && f.originalFile);
      if (active.length) {
        const targetKB = getExactSliderTargetKB(active[0].originalFile.size, val);
        window._smartTargetKB = targetKB;
        const compEl = document.getElementById('comp-size-display');
        if (compEl) compEl.textContent = targetKB.toFixed(2) + ' KB';
      }
      return val;
    };

    // While dragging: ONLY update estimate KB (no compress) — avoids random jumps
    elements.qualitySlider.addEventListener('input', () => {
      syncSliderTarget(elements.qualitySlider.value);
      updateLiveSizeDisplay(true);
    });

    // On release / change: compress to EXACT target KB shown on slider
    const commitSliderCompress = () => {
      const val = syncSliderTarget(elements.qualitySlider.value);
      updateLiveSizeDisplay(true);
      // Mark that we want exact size matching
      window._exactPresetMode = true;
      processImagesByQuality();
    };
    elements.qualitySlider.addEventListener('change', commitSliderCompress);
    elements.qualitySlider.addEventListener('mouseup', commitSliderCompress);
    elements.qualitySlider.addEventListener('touchend', commitSliderCompress);
  }

  document.querySelectorAll('.size-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetSizeKB = parseInt(btn.dataset.size, 10);
      window._smartTargetKB = targetSizeKB;
      window._exactPresetMode = true;

      document.querySelectorAll('.size-preset-btn').forEach(b => {
        b.style.background = '';
        b.style.borderColor = '';
      });
      btn.style.background = 'var(--grad)';
      btn.style.borderColor = 'transparent';

      let sliderVal = 35;
      const active = filesToProcess.filter(f => f && f.originalFile);
      if (active.length) {
        const origKB = active[0].originalFile.size / 1024;
        sliderVal = targetKBToSliderQuality(targetSizeKB, origKB);
        const compEl = document.getElementById('comp-size-display');
        if (compEl) compEl.textContent = '~' + targetSizeKB.toFixed(2) + ' KB';
      } else {
        if(targetSizeKB <= 50) sliderVal = 15;
        else if(targetSizeKB <= 100) sliderVal = 30;
        else if(targetSizeKB <= 150) sliderVal = 45;
        else if(targetSizeKB <= 200) sliderVal = 60;
      }

      if(elements.qualitySlider){
        saveSliderPercent(sliderVal);
        elements.qualitySlider.value = sliderVal;
        elements.qualityValueSpan.textContent = sliderVal;
      }

      const allIndices = filesToProcess.map((_, i) => i).filter(i => filesToProcess[i] !== null);
      if (!allIndices.length) return;
      runCompression({
        maxSizeMB: targetSizeKB / 1024,
        useWebWorker: false,
        maxWidthOrHeight: 0,
        initialQuality: Math.max(0.05, Math.min(0.99, sliderVal / 100))
      }, allIndices, true);
    });
  });

  const saveToHistoryBtn = document.getElementById('save-to-history-btn');
  if (saveToHistoryBtn) {
    saveToHistoryBtn.addEventListener('click', async () => {
      const ready = filesToProcess.filter(fd => fd && fd.compressedFile);
      if (!ready.length) {
        alert('Pehle images compress hone dein, phir Save karein.');
        return;
      }

      saveToHistoryBtn.disabled = true;
      const prevLabel = saveToHistoryBtn.innerHTML;
      saveToHistoryBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';

      let savedCount = 0;
      try {
        for (const fd of ready) {
          try {
            let originalDataUrl = fd.originalDataUrl || null;
            let compressedDataUrl = fd.compressedDataUrl || null;

            if (!compressedDataUrl && fd.compressedFile) {
              compressedDataUrl = await new Promise((resolve, reject) => {
                const r = new FileReader();
                r.onload = () => resolve(r.result);
                r.onerror = reject;
                r.readAsDataURL(fd.compressedFile);
              });
              fd.compressedDataUrl = compressedDataUrl;
            }
            if (!originalDataUrl && fd.originalFile) {
              try {
                originalDataUrl = await new Promise((resolve, reject) => {
                  const r = new FileReader();
                  r.onload = () => resolve(r.result);
                  r.onerror = reject;
                  r.readAsDataURL(fd.originalFile);
                });
                fd.originalDataUrl = originalDataUrl;
              } catch (eOrig) {
                originalDataUrl = null;
              }
            }

            if (!compressedDataUrl) {
              console.error('No compressed data for history save');
              continue;
            }

            const origSize = fd.originalFile.size;
            const compSize = fd.compressedFile.size;
            const savedPct = Math.round((1 - compSize / origSize) * 100);

            const historyItem = {
              id: 'IMG_' + Math.random().toString(36).substring(2, 9).toUpperCase(),
              name: fd.originalFile.name || 'image.jpg',
              originalSizeKB: (origSize / 1024).toFixed(2),
              compressedSizeKB: (compSize / 1024).toFixed(2),
              savedPercent: savedPct,
              dateStr: new Date().toLocaleString(),
              timestamp: Date.now(),
              compressedDataUrl: compressedDataUrl
            };
            if (originalDataUrl && origSize < 900 * 1024) {
              historyItem.originalDataUrl = originalDataUrl;
            }
            // Keep real Blob for download/share + IndexedDB (survives localStorage quota strip)
            try {
              if (fd.compressedFile instanceof Blob) historyItem._blob = fd.compressedFile;
              else if (compressedDataUrl) historyItem._blob = dataUrlToBlobLocal(compressedDataUrl);
            } catch (eBlob) {}

            const ok = saveCompressionHistoryItem(historyItem);
            if (ok) savedCount++;
          } catch (err) {
            console.error('Save to history failed:', err);
          }
        }

        renderCompressionHistory(document.getElementById('historySearchInput')?.value || '');

        if (savedCount > 0) {
          alert(savedCount + ' image(s) History me save ho gayi!');
          const histSec = document.getElementById('compression-history-section');
          if (histSec) histSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          alert('Save nahi ho saka. Storage full ho sakta hai – purani history delete karke try karein.');
        }
        addUserActivity('Save to History', savedCount + ' images', '');
      } finally {
        saveToHistoryBtn.disabled = false;
        saveToHistoryBtn.innerHTML = prevLabel;
      }
    });
  }

  // ========== MULTI-FORMAT ENGINE ==========
  const FORMAT_SPECS = [
    { key: 'jpeg', label: 'JPG Compression', mime: 'image/jpeg', ext: 'jpg', badge: 'Lossy' },
    { key: 'png', label: 'PNG Compression', mime: 'image/png', ext: 'png', badge: 'Lossless' },
    { key: 'webp', label: 'WebP Compression', mime: 'image/webp', ext: 'webp', badge: 'Modern' },
    { key: 'gif', label: 'GIF Compression', mime: 'image/gif', ext: 'gif', badge: 'Indexed' },
    { key: 'avif', label: 'AVIF Compression Advanced', mime: 'image/avif', ext: 'avif', badge: 'Advanced' },
    { key: 'bmp', label: 'BMP Conversion Optional', mime: 'image/bmp', ext: 'bmp', badge: 'Optional' },
    { key: 'tiff', label: 'TIFF Compression', mime: 'image/tiff', ext: 'tif', badge: 'Archive' }
  ];

  const FORMAT_INFO = {
    jpeg: {
      title: 'JPG Compression – Format Info',
      body: `<h2>JPG / JPEG Compression</h2>
<p>JPG (JPEG) sabse common lossy image format hai. Ye photos ke liye best hai jahan thoda quality trade-off acceptable ho.</p>
<ul>
<li><b>Khasiyat:</b> Chhoti file size, har device par support, social media aur websites ke liye ideal.</li>
<li><b>Kab use karein:</b> Photos, banners, blog images – jahan transparent background zaroori nahi.</li>
<li><b>Limitation:</b> Har save par quality thodi kam ho sakti hai (lossy). Transparency support nahi karta.</li>
<li><b>Tip:</b> 70–85% quality aksar best balance deti hai size aur clarity ke beech.</li>
</ul>
<p>Is tool me JPG encode canvas se hota hai. White background fill kiya jata hai taaki transparent PNG se convert clean rahe.</p>`
    },
    png: {
      title: 'PNG Compression – Format Info',
      body: `<h2>PNG Compression</h2>
<p>PNG lossless format hai – matlab pixels same rehte hain, sirf file packaging optimize hoti hai.</p>
<ul>
<li><b>Khasiyat:</b> Full transparency (alpha), sharp edges, logos, icons, screenshots ke liye perfect.</li>
<li><b>Kab use karein:</b> UI graphics, text wali images, transparent background wali photos.</li>
<li><b>Limitation:</b> Photos me JPG/WebP se size bada ho sakta hai.</li>
<li><b>Tip:</b> Agar image pehle se PNG hai to default download bhi PNG rakha gaya hai.</li>
</ul>
<p>Browser PNG encode quality parameter ignore karta hai (lossless), lekin re-encode se kuch cases me size improve ho sakta hai.</p>`
    },
    webp: {
      title: 'WebP Compression – Format Info',
      body: `<h2>WebP Compression</h2>
<p>WebP Google ka modern format hai jo lossy aur lossless dono support karta hai, aksar JPG/PNG se chhota.</p>
<ul>
<li><b>Khasiyat:</b> Excellent size reduction, transparency support, modern browsers me wide support.</li>
<li><b>Kab use karein:</b> Website performance, Core Web Vitals improve karne ke liye.</li>
<li><b>Limitation:</b> Bahut purane browsers me fallback chahiye ho sakta hai.</li>
<li><b>Tip:</b> Is tool ka default internal compress aksar WebP use karta hai best size ke liye.</li>
</ul>`
    },
    gif: {
      title: 'GIF Compression – Format Info',
      body: `<h2>GIF Compression</h2>
<p>GIF traditional format hai short animations aur simple graphics ke liye. Is tool me static frame export focus hai.</p>
<ul>
<li><b>Khasiyat:</b> Wide compatibility, simple graphics, basic transparency (1-bit).</li>
<li><b>Kab use karein:</b> Simple icons, stickers, jahan animation library available na ho.</li>
<li><b>Limitation:</b> Sirf 256 colors; photos me banding ho sakti hai. True animated multi-frame GIF browser canvas se limited hai.</li>
<li><b>Note:</b> Yahan single-frame best-effort encode / PNG fallback use ho sakta hai browser support ke hisaab se.</li>
</ul>`
    },
    avif: {
      title: 'AVIF Compression Advanced – Format Info',
      body: `<h2>AVIF Compression (Advanced)</h2>
<p>AVIF next-gen format hai (AV1 based) jo bahut high compression deta hai same visual quality par.</p>
<ul>
<li><b>Khasiyat:</b> JPG/WebP se bhi better size, HDR support potential, modern browsers me growing support.</li>
<li><b>Kab use karein:</b> Cutting-edge web delivery jahan browser support confirm ho.</li>
<li><b>Limitation:</b> Encode slow ho sakta hai; kuch browsers me <code>toBlob('image/avif')</code> support nahi.</li>
<li><b>Tip:</b> Agar encode fail ho to tool aapko clearly batata hai – WebP/JPG use karein.</li>
</ul>`
    },
    bmp: {
      title: 'BMP Conversion Optional – Format Info',
      body: `<h2>BMP Conversion (Optional)</h2>
<p>BMP uncompressed (ya lightly packed) bitmap format hai, mainly Windows ecosystem me use hota hai.</p>
<ul>
<li><b>Khasiyat:</b> Simple, lossless raw-ish pixels, editing tools me easy open.</li>
<li><b>Kab use karein:</b> Legacy software, print pipelines, jahan compression na chahiye.</li>
<li><b>Limitation:</b> File size bahut badi hoti hai – web ke liye recommend nahi.</li>
<li><b>Note:</b> Yahan client-side simple 24-bit BMP encoder use hota hai (optional conversion).</li>
</ul>`
    },
    tiff: {
      title: 'TIFF Compression – Format Info',
      body: `<h2>TIFF Compression</h2>
<p>TIFF professional / archival format hai – print, scanning, high-quality storage ke liye.</p>
<ul>
<li><b>Khasiyat:</b> High fidelity, multiple pages/layers support (full TIFF features advanced software me).</li>
<li><b>Kab use karein:</b> Design/print workflow, archival masters.</li>
<li><b>Limitation:</b> Browser me native TIFF encode limited hai. Is tool me best-effort minimal TIFF / PNG fallback diya gaya hai.</li>
<li><b>Tip:</b> Web publish ke liye WebP/JPG better; archive ke liye desktop tools stronger TIFF dete hain.</li>
</ul>`
    }
  };

  let multiFormatCache = {};
  let multiFormatSourceFile = null;
  let multiFormatOriginalSize = 0;
  let activeFmtKey = 'png';

  function revokeMultiUrls() {
    Object.values(multiFormatCache).forEach(v => {
      if (v && v.objectUrl) { try { URL.revokeObjectURL(v.objectUrl); } catch(e){} }
    });
  }

  function encodeBMP(canvas) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d');
    const img = ctx.getImageData(0, 0, w, h);
    const rowSize = Math.floor((24 * w + 31) / 32) * 4;
    const pixelSize = rowSize * h;
    const fileSize = 54 + pixelSize;
    const buf = new ArrayBuffer(fileSize);
    const view = new DataView(buf);
    const u8 = new Uint8Array(buf);
    u8[0] = 0x42; u8[1] = 0x4D;
    view.setUint32(2, fileSize, true);
    view.setUint32(10, 54, true);
    view.setUint32(14, 40, true);
    view.setInt32(18, w, true);
    view.setInt32(22, h, true);
    view.setUint16(26, 1, true);
    view.setUint16(28, 24, true);
    view.setUint32(34, pixelSize, true);
    let offset = 54;
    for (let y = h - 1; y >= 0; y--) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        u8[offset++] = img.data[i + 2];
        u8[offset++] = img.data[i + 1];
        u8[offset++] = img.data[i];
      }
      offset += rowSize - w * 3;
    }
    return new Blob([buf], { type: 'image/bmp' });
  }

  async function canvasToFormatBlob(canvas, spec, quality, sourceFile) {
    const q = Math.max(0.05, Math.min(0.99, quality));
    const refSize = sourceFile ? sourceFile.size : (canvas.width * canvas.height * 2);
    const targetBytes = Math.max(1024, Math.round(refSize * q));

    function makeScaled(scale, whiteBg) {
      const sw = Math.max(16, Math.round(canvas.width * scale));
      const sh = Math.max(16, Math.round(canvas.height * scale));
      const c2 = document.createElement('canvas');
      c2.width = sw; c2.height = sh;
      const cx = c2.getContext('2d', { alpha: !whiteBg });
      if (whiteBg) {
        cx.fillStyle = '#ffffff';
        cx.fillRect(0, 0, sw, sh);
      } else {
        cx.clearRect(0, 0, sw, sh);
      }
      cx.imageSmoothingEnabled = true;
      cx.imageSmoothingQuality = 'high';
      cx.drawImage(canvas, 0, 0, sw, sh);
      return c2;
    }

    if (spec.key === 'png') {
      return await compressPNGToTarget(canvas, sourceFile || { size: refSize }, targetBytes, q);
    }

    if (spec.key === 'jpeg' || spec.key === 'webp') {
      const isJpeg = spec.key === 'jpeg';
      const mime = isJpeg ? 'image/jpeg' : 'image/webp';
      const fullC = makeScaled(1.0, isJpeg);
      let blob = await new Promise(r => fullC.toBlob(r, mime, q));
      if (!blob && !isJpeg) {
        const fbC = makeScaled(1.0, true);
        blob = await new Promise(r => fbC.toBlob(r, 'image/jpeg', q));
      }
      if (!blob) throw new Error(spec.label + ' encode failed');
      if (blob.size > targetBytes && q < 0.85) {
        let scale = 0.88;
        for (let i = 0; i < 6 && blob.size > targetBytes; i++) {
          const ratio = targetBytes / blob.size;
          scale = Math.max(0.12, scale * Math.max(0.68, Math.min(0.90, Math.sqrt(ratio) * 0.96)));
          const sc = makeScaled(scale, isJpeg);
          const b = await new Promise(r => sc.toBlob(r, mime, Math.max(0.82, q)));
          if (b && b.size < blob.size) blob = b;
        }
      }
      return blob;
    }

    if (spec.key === 'gif') {
      const maxColors = Math.max(8, Math.min(256, Math.round(8 + q * 248)));
      let fullC = makeScaled(1.0, false);
      let blob = await encodeIndexedPNG8(fullC, maxColors, q >= 0.4 ? 0.50 : 0.35);
      let scale = 0.88;
      let cols = maxColors;
      for (let i = 0; i < 6 && blob.size > targetBytes; i++) {
        const ratio = targetBytes / blob.size;
        scale = Math.max(0.12, scale * Math.max(0.68, Math.min(0.90, Math.sqrt(ratio) * 0.96)));
        cols = Math.max(8, Math.round(cols * 0.85));
        const sc = makeScaled(scale, false);
        const b = await encodeIndexedPNG8(sc, cols, 0.35);
        if (b && b.size < blob.size) blob = b;
      }
      return new Blob([blob], { type: 'image/gif' });
    }

    if (spec.key === 'bmp') {
      let scale = q >= 0.95 ? 1.0 : Math.max(0.10, Math.sqrt(targetBytes / Math.max(1, canvas.width * canvas.height * 3)));
      scale = Math.min(1.0, scale);
      let sc = makeScaled(scale, true);
      let blob = encodeBMP(sc);
      for (let i = 0; i < 4 && blob.size > targetBytes && scale > 0.10; i++) {
        scale = Math.max(0.08, scale * Math.max(0.65, Math.sqrt(targetBytes / blob.size) * 0.95));
        sc = makeScaled(scale, true);
        blob = encodeBMP(sc);
      }
      return blob;
    }

    if (spec.key === 'tiff') {
      let scale = q >= 0.95 ? 1.0 : Math.max(0.10, Math.sqrt(targetBytes / Math.max(1, canvas.width * canvas.height * 3)));
      scale = Math.min(1.0, scale);
      let sc = makeScaled(scale, true);
      let blob = encodeTIFF24(sc);
      for (let i = 0; i < 4 && blob.size > targetBytes && scale > 0.10; i++) {
        scale = Math.max(0.08, scale * Math.max(0.65, Math.sqrt(targetBytes / blob.size) * 0.95));
        sc = makeScaled(scale, true);
        blob = encodeTIFF24(sc);
      }
      return blob;
    }

    if (spec.key === 'avif') {
      let fullC = makeScaled(1.0, false);
      let blob = await new Promise(r => fullC.toBlob(r, 'image/avif', q));
      if (!blob) throw new Error('AVIF not supported in this browser');
      if (blob.size > targetBytes && q < 0.85) {
        let scale = 0.88;
        for (let i = 0; i < 6 && blob.size > targetBytes; i++) {
          scale = Math.max(0.12, scale * Math.max(0.68, Math.min(0.90, Math.sqrt(targetBytes / blob.size) * 0.96)));
          const sc = makeScaled(scale, false);
          const b = await new Promise(r => sc.toBlob(r, 'image/avif', Math.max(0.78, q)));
          if (b && b.size < blob.size) blob = b;
        }
      }
      return blob;
    }

    return await new Promise(r => canvas.toBlob(r, spec.mime || 'image/png', q));
  }

  function encodeTIFF24(canvas) {
    const w = canvas.width, h = canvas.height;
    const ctx = canvas.getContext('2d');
    const data = ctx.getImageData(0, 0, w, h).data;
    const rgb = new Uint8Array(w * h * 3);
    for (let i = 0, j = 0; i < data.length; i += 4, j += 3) {
      rgb[j] = data[i]; rgb[j+1] = data[i+1]; rgb[j+2] = data[i+2];
    }
    const bitsPerSampleOffset = 8 + 2 + 12 * 10 + 4;
    const stripOffset = bitsPerSampleOffset + 6;
    const buf = new ArrayBuffer(stripOffset + rgb.length);
    const view = new DataView(buf);
    const u8 = new Uint8Array(buf);
    view.setUint16(0, 0x4949, true);
    view.setUint16(2, 42, true);
    view.setUint32(4, 8, true);
    let p = 8;
    view.setUint16(p, 10, true); p += 2;
    function entry(tag, type, count, val) {
      view.setUint16(p, tag, true); p += 2;
      view.setUint16(p, type, true); p += 2;
      view.setUint32(p, count, true); p += 4;
      view.setUint32(p, val, true); p += 4;
    }
    entry(256, 3, 1, w);
    entry(257, 3, 1, h);
    entry(258, 3, 3, bitsPerSampleOffset);
    entry(259, 3, 1, 1);
    entry(262, 3, 1, 2);
    entry(273, 4, 1, stripOffset);
    entry(277, 3, 1, 3);
    entry(278, 3, 1, h);
    entry(279, 4, 1, rgb.length);
    entry(284, 3, 1, 1);
    view.setUint32(p, 0, true);
    view.setUint16(bitsPerSampleOffset, 8, true);
    view.setUint16(bitsPerSampleOffset + 2, 8, true);
    view.setUint16(bitsPerSampleOffset + 4, 8, true);
    u8.set(rgb, stripOffset);
    return new Blob([buf], { type: 'image/tiff' });
  }

  async function loadImageToCanvas(fileOrUrl) {
    // Accept File/Blob, data URL string, or object URL string
    let objectUrl = null;
    let createdUrl = false;

    function drawToCanvas(imgLike) {
      const w = Math.max(1, imgLike.naturalWidth || imgLike.width || 1);
      const h = Math.max(1, imgLike.naturalHeight || imgLike.height || 1);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { alpha: true });
      if (!ctx) throw new Error('Canvas unavailable');
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(imgLike, 0, 0, w, h);
      return canvas;
    }

    async function fromSrc(src) {
      return await new Promise((resolve, reject) => {
        const img = new Image();
        // Only set crossOrigin for http(s) remote URLs, not blob/data/file
        if (/^https?:/i.test(String(src))) {
          try { img.crossOrigin = 'anonymous'; } catch (e) {}
        }
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Image load failed'));
        img.src = src;
      });
    }

    try {
      // 1) Already a data/blob URL string
      if (typeof fileOrUrl === 'string' && fileOrUrl) {
        const img = await fromSrc(fileOrUrl);
        return drawToCanvas(img);
      }

      const file = fileOrUrl;
      if (!file) throw new Error('No image source');

      // 2) createImageBitmap (best)
      if (typeof createImageBitmap === 'function' && (file instanceof Blob || file instanceof File)) {
        try {
          const bitmap = await createImageBitmap(file);
          const canvas = drawToCanvas(bitmap);
          if (typeof bitmap.close === 'function') try { bitmap.close(); } catch (e) {}
          return canvas;
        } catch (bmErr) { /* continue */ }
      }

      // 3) Object URL
      if (file instanceof Blob || file instanceof File) {
        objectUrl = URL.createObjectURL(file);
        createdUrl = true;
        try {
          const img = await fromSrc(objectUrl);
          return drawToCanvas(img);
        } catch (e) { /* continue to dataURL */ }
      }

      // 4) FileReader data URL (works on file:// and Android WebView)
      if (file instanceof Blob || file instanceof File) {
        const dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('FileReader failed'));
          reader.readAsDataURL(file);
        });
        const img2 = await fromSrc(dataUrl);
        return drawToCanvas(img2);
      }

      throw new Error('Unsupported image source');
    } finally {
      if (createdUrl && objectUrl) {
        try { URL.revokeObjectURL(objectUrl); } catch (e) {}
      }
    }
  }

  async function buildAllFormatCards(sourceFile, qualityPct) {
    const grid = document.getElementById('format-results-grid');
    if (!grid || !sourceFile) return;
    multiFormatSourceFile = sourceFile;
    multiFormatOriginalSize = sourceFile.size;
    const q = Math.max(0.05, Math.min(0.99, (qualityPct || 78) / 100));
    revokeMultiUrls();
    multiFormatCache = {};
    grid.innerHTML = '<div style="text-align:center;color:var(--text2);padding:12px;font-size:11.5px;"><i class="fas fa-spinner fa-spin"></i> Saare formats generate ho rahe hain...</div>';

    let canvas;
    try {
      canvas = await loadImageToCanvas(sourceFile);
    } catch (err1) {
      try {
        if (window._multiFormatFallbackDataUrl) {
          canvas = await loadImageToCanvas(window._multiFormatFallbackDataUrl);
        } else {
          throw err1;
        }
      } catch (err2) {
        try {
          if (window._multiFormatFallbackObjectUrl) {
            canvas = await loadImageToCanvas(window._multiFormatFallbackObjectUrl);
          } else {
            throw err2;
          }
        } catch (err3) {
          console.error('multi-format load failed', err1, err2, err3);
          grid.innerHTML = '<div style="color:#ef4444;padding:12px;font-size:12px;">Image load nahi ho saki multi-format ke liye. Image dubara select karke try karein.</div>';
          return;
        }
      }
    }
    if (!canvas || !canvas.width) {
      grid.innerHTML = '<div style="color:#ef4444;padding:12px;font-size:12px;">Image load nahi ho saki multi-format ke liye.</div>';
      return;
    }

    let defaultKey = 'png';
    activeFmtKey = defaultKey;

    const frag = document.createDocumentFragment();
    for (const spec of FORMAT_SPECS) {
      const card = document.createElement('div');
      card.className = 'format-result-card';
      card.dataset.format = spec.key;
      const origKB = (sourceFile.size / 1024).toFixed(2);
      card.innerHTML = `
        <div class="format-result-head">
          <span class="format-result-name">${spec.label}</span>
          <span class="format-result-badge">${spec.badge}${spec.key===defaultKey?' · Default':''}</span>
        </div>
        <div class="format-size-row">
          <span class="orig">Original: ${origKB} KB</span>
          <span class="comp" data-role="comp-size">Compressed: ...</span>
        </div>
        <div class="format-slider-wrap">
          <label>Quality: <b data-role="qval">${Math.round(q*100)}</b>%</label>
          <input type="range" min="5" max="99" value="${Math.round(q*100)}" data-role="qslider" />
        </div>
        <div class="format-btn-row">
          <button type="button" class="sec-btn" data-act="preview"><i class="fas fa-expand"></i> Preview</button>
          <button type="button" class="action-btn" data-act="download"><i class="fas fa-download"></i> Download</button>
          <button type="button" class="sec-btn" data-act="info"><i class="fas fa-info-circle"></i> Info</button>
        </div>
      `;
      frag.appendChild(card);

      const compEl = card.querySelector('[data-role="comp-size"]');
      const slider = card.querySelector('[data-role="qslider"]');
      const qval = card.querySelector('[data-role="qval"]');

      async function generateForSlider(qq) {
        const c2 = document.createElement('canvas');
        c2.width = canvas.width; c2.height = canvas.height;
        const cx = c2.getContext('2d', { alpha: true });
        if (spec.key === 'jpeg' || spec.key === 'bmp' || spec.key === 'tiff') {
          cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, c2.width, c2.height);
        } else {
          cx.clearRect(0, 0, c2.width, c2.height);
        }
        cx.drawImage(canvas, 0, 0);
        let blob = await canvasToFormatBlob(c2, spec, qq, sourceFile);
        if (!blob) throw new Error('empty blob');
        const prev = multiFormatCache[spec.key];
        if (prev && prev.objectUrl) try { URL.revokeObjectURL(prev.objectUrl); } catch (e) {}
        const url = URL.createObjectURL(blob);
        let dataUrl = null;
        try { dataUrl = await blobToDataUrl(blob); } catch (e) {}
        multiFormatCache[spec.key] = { blob, size: blob.size, objectUrl: url, dataUrl, quality: qq, canvas: c2 };
        const kb = (blob.size / 1024).toFixed(2);
        const saved = Math.round((1 - blob.size / sourceFile.size) * 100);
        const savedLabel = saved >= 0 ? (saved + '% saved') : (Math.abs(saved) + '% larger');
        if (compEl) {
          compEl.textContent = `Compressed: ${kb} KB (${savedLabel})`;
          compEl.style.color = blob.size <= sourceFile.size ? '#22c55e' : '#f59e0b';
        }
        return blob;
      }

      const reencode = async () => {
        const qq = Math.max(0.05, Math.min(0.99, Number(slider ? slider.value : (q * 100)) / 100));
        if (qval) qval.textContent = String(Math.round(qq * 100));
        if (compEl) compEl.textContent = 'Compressing...';
        try {
          await generateForSlider(qq);
        } catch (e) {
          if (compEl) {
            compEl.textContent = 'Encode failed';
            compEl.style.color = '#ef4444';
          }
        }
      };

      let t = null;
      if (slider) {
        slider.addEventListener('input', () => { if (qval) qval.textContent = slider.value; });
        slider.addEventListener('change', () => { clearTimeout(t); t = setTimeout(reencode, 40); });
        slider.addEventListener('mouseup', () => { clearTimeout(t); t = setTimeout(reencode, 25); });
        slider.addEventListener('touchend', () => { clearTimeout(t); t = setTimeout(reencode, 25); });
      }

      const dlBtn = card.querySelector('[data-act="download"]');
      if (dlBtn) {
        dlBtn.onclick = async (ev) => {
          try { if (ev) { ev.preventDefault(); ev.stopPropagation(); } } catch (e) {}
          dlBtn.disabled = false;
          const base = (sourceFile.name || 'image').replace(/\.[^.]+$/, '') || 'image';
          const outName = base + '.' + spec.ext;
          const curQ = Math.max(0.05, Math.min(0.99, Number(slider ? slider.value : (q * 100)) / 100));
          let entry = multiFormatCache[spec.key];
          if (entry && entry.blob && Math.abs((entry.quality || q) - curQ) < 0.005) {
            downloadBlob(new Blob([entry.blob], { type: entry.blob.type || spec.mime || 'image/png' }), outName);
            try { addUserActivity('Download Format', spec.label, ''); } catch (e) {}
            return;
          }
          try {
            if (compEl) compEl.textContent = 'Preparing download...';
            const blob = await generateForSlider(curQ);
            downloadBlob(new Blob([blob], { type: blob.type || spec.mime || 'image/png' }), outName);
            try { addUserActivity('Download Format', spec.label, ''); } catch (e) {}
          } catch (err) {
            try {
              const fbBlob = await encodeFormatFromSource(spec, curQ);
              downloadBlob(new Blob([fbBlob], { type: fbBlob.type || spec.mime || 'image/png' }), outName);
              try { addUserActivity('Download Format', spec.label, ''); } catch (e) {}
            } catch (err2) {
              try {
                const cFallback = await loadImageToCanvas(sourceFile);
                const pngFallback = await new Promise(r => cFallback.toBlob(r, 'image/png', curQ));
                if (pngFallback) {
                  downloadBlob(pngFallback, base + '.png');
                  try { addUserActivity('Download Format', spec.label + ' (PNG fallback)', ''); } catch (e) {}
                  return;
                }
              } catch (err3) {}
              console.error('format download error', err2);
              alert(spec.label + ' download fail. Thoda wait karke phir try karein, ya dusra format choose karein.');
            }
          }
        };
      }

      const prevBtn = card.querySelector('[data-act="preview"]');
      if (prevBtn) prevBtn.onclick = () => openFormatPreview(spec.key);
      const infoBtn = card.querySelector('[data-act="info"]');
      if (infoBtn) infoBtn.onclick = () => openFormatInfo(spec.key);

      setTimeout(async () => {
        try {
          await generateForSlider(q);
        } catch (err) {
          console.warn(spec.key, err);
          if (compEl) {
            compEl.textContent = 'Not supported / encode failed';
            compEl.style.color = '#ef4444';
          }
          multiFormatCache[spec.key] = null;
        }
      }, FORMAT_SPECS.indexOf(spec) * 20);
    }
    grid.innerHTML = '';
    grid.appendChild(frag);
  }

  function openFormatInfo(key) {
    const info = FORMAT_INFO[key];
    if (!info) return;
    document.getElementById('fmtInfoTitle').textContent = info.title;
    document.getElementById('fmtInfoBody').innerHTML = info.body;
    document.getElementById('formatInfoView').classList.add('open');
  }
  function closeFormatInfo() {
    document.getElementById('formatInfoView').classList.remove('open');
  }
  document.getElementById('fmtInfoCloseBtn')?.addEventListener('click', closeFormatInfo);

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  async function encodeFormatFromSource(spec, quality) {
    if (!multiFormatSourceFile) throw new Error('No source');
    const canvas = await loadImageToCanvas(multiFormatSourceFile);
    const c2 = document.createElement('canvas');
    c2.width = canvas.width;
    c2.height = canvas.height;
    const cx = c2.getContext('2d', { alpha: true });
    if (spec.key === 'jpeg' || spec.key === 'bmp' || spec.key === 'tiff') {
      cx.fillStyle = '#ffffff';
      cx.fillRect(0, 0, c2.width, c2.height);
    } else {
      cx.clearRect(0, 0, c2.width, c2.height);
    }
    cx.drawImage(canvas, 0, 0);
    const blob = await canvasToFormatBlob(c2, spec, quality, multiFormatSourceFile);
    if (!blob || blob.size < 32) throw new Error('Encode produced empty file');
    return blob;
  }

  let previewFmtKey = null;
  async function openFormatPreview(key) {
    previewFmtKey = key;
    const spec = FORMAT_SPECS.find(s => s.key === key);
    const view = document.getElementById('formatPreviewView');
    const img = document.getElementById('fmtPreviewImg');
    const compEl = document.getElementById('fmtPreviewComp');
    const slider = document.getElementById('fmtPreviewSlider');
    const qval = document.getElementById('fmtPreviewQVal');
    document.getElementById('fmtPreviewTitle').textContent = (spec ? spec.label : key) + ' Preview';
    document.getElementById('fmtPreviewOrig').textContent = 'Original: ' + (multiFormatOriginalSize/1024).toFixed(2) + ' KB';
    view.classList.add('open');
    img.removeAttribute('src');
    compEl.textContent = 'Loading...';

    let entry = multiFormatCache[key];
    let q = entry && entry.quality ? entry.quality : Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider?.value || 78) / 100));
    slider.value = Math.round(q * 100);
    qval.textContent = slider.value;

    try {
      const blob = await encodeFormatFromSource(spec, q);
      const dataUrl = await blobToDataUrl(blob);
      const prev = multiFormatCache[key];
      if (prev && prev.objectUrl) try { URL.revokeObjectURL(prev.objectUrl); } catch (e) {}
      const objectUrl = URL.createObjectURL(blob);
      multiFormatCache[key] = { blob, size: blob.size, objectUrl, dataUrl, quality: q };
      img.onload = function() { img.onload = null; };
      img.onerror = function() {
        compEl.textContent = 'Preview load failed (format may not be supported in this browser)';
      };
      img.src = dataUrl;
      compEl.textContent = 'Compressed: ' + (blob.size / 1024).toFixed(2) + ' KB';
      const card = document.querySelector('.format-result-card[data-format="' + key + '"]');
      if (card) {
        const cEl = card.querySelector('[data-role="comp-size"]');
        const sEl = card.querySelector('[data-role="qslider"]');
        const qEl = card.querySelector('[data-role="qval"]');
        if (sEl) sEl.value = Math.round(q * 100);
        if (qEl) qEl.textContent = String(Math.round(q * 100));
        if (cEl) {
          const saved = Math.round((1 - blob.size / multiFormatOriginalSize) * 100);
          const label = saved >= 0 ? (saved + '% saved') : (Math.abs(saved) + '% larger');
          cEl.textContent = 'Compressed: ' + (blob.size / 1024).toFixed(2) + ' KB (' + label + ')';
          cEl.style.color = blob.size <= multiFormatOriginalSize ? '#22c55e' : '#f59e0b';
        }
      }
    } catch (err) {
      console.warn('preview failed', key, err);
      img.removeAttribute('src');
      compEl.textContent = 'Preview failed: ' + (err && err.message ? err.message : 'encode error');
    }
  }
  function closeFormatPreview() {
    document.getElementById('formatPreviewView').classList.remove('open');
  }
  document.getElementById('fmtPreviewCloseBtn')?.addEventListener('click', closeFormatPreview);

  document.getElementById('fmtPreviewInfoBtn')?.addEventListener('click', () => {
    if (previewFmtKey) openFormatInfo(previewFmtKey);
  });
  document.getElementById('fmtPreviewDownloadBtn')?.addEventListener('click', () => {
    if (!previewFmtKey) return;
    const entry = multiFormatCache[previewFmtKey];
    const spec = FORMAT_SPECS.find(s => s.key === previewFmtKey);
    if (!entry || !entry.blob) { alert('File ready nahi hai.'); return; }
    const base = (multiFormatSourceFile?.name || 'image').replace(/\.[^.]+$/, '');
    downloadBlob(entry.blob, base + '.' + (spec ? spec.ext : 'bin'));
  });

  let previewSliderTimer = null;
  document.getElementById('fmtPreviewSlider')?.addEventListener('input', e => {
    document.getElementById('fmtPreviewQVal').textContent = e.target.value;
  });
  document.getElementById('fmtPreviewSlider')?.addEventListener('change', async e => {
    if (!previewFmtKey || !multiFormatSourceFile) return;
    clearTimeout(previewSliderTimer);
    previewSliderTimer = setTimeout(async () => {
      const spec = FORMAT_SPECS.find(s => s.key === previewFmtKey);
      const qq = Math.max(0.05, Math.min(0.99, Number(e.target.value) / 100));
      const img = document.getElementById('fmtPreviewImg');
      const compEl = document.getElementById('fmtPreviewComp');
      compEl.textContent = 'Compressing...';
      try {
        const blob = await encodeFormatFromSource(spec, qq);
        const dataUrl = await blobToDataUrl(blob);
        const prev = multiFormatCache[previewFmtKey];
        if (prev && prev.objectUrl) try { URL.revokeObjectURL(prev.objectUrl); } catch (err) {}
        const objectUrl = URL.createObjectURL(blob);
        multiFormatCache[previewFmtKey] = { blob, size: blob.size, objectUrl, dataUrl, quality: qq };
        img.src = dataUrl;
        compEl.textContent = 'Compressed: ' + (blob.size / 1024).toFixed(2) + ' KB';
        const card = document.querySelector('.format-result-card[data-format="' + previewFmtKey + '"]');
        if (card) {
          const cEl = card.querySelector('[data-role="comp-size"]');
          const sEl = card.querySelector('[data-role="qslider"]');
          const qEl = card.querySelector('[data-role="qval"]');
          if (sEl) sEl.value = Math.round(qq * 100);
          if (qEl) qEl.textContent = String(Math.round(qq * 100));
          if (cEl) {
            const saved = Math.round((1 - blob.size / multiFormatOriginalSize) * 100);
            const label = saved >= 0 ? (saved + '% saved') : (Math.abs(saved) + '% larger');
            cEl.textContent = 'Compressed: ' + (blob.size / 1024).toFixed(2) + ' KB (' + label + ')';
            cEl.style.color = blob.size <= multiFormatOriginalSize ? '#22c55e' : '#f59e0b';
          }
        }
      } catch (err) {
        compEl.textContent = 'Encode failed';
      }
    }, 60);
  });

  function triggerMultiFormatFromReady() {
    const ready = filesToProcess.filter(fd => fd && fd.originalFile);
    if (!ready.length) return;
    const fd = ready[0];
    // Prefer sources that load most reliably across file:// / Android / Blogger
    const src = fd.originalFile || fd.compressedFile;
    const qPct = Number(elements.qualitySlider?.value || 5);
    // Stash dataURL helpers for buildAllFormatCards fallback
    window._multiFormatFallbackDataUrl = fd.originalDataUrl || fd.compressedDataUrl || '';
    window._multiFormatFallbackObjectUrl = fd.compressedObjectUrl || '';
    buildAllFormatCards(src, qPct);
  }
  window.triggerMultiFormatFromReady = triggerMultiFormatFromReady;

  let lastMultiSig = '';
  let multiSyncTimer = null;
  function scheduleMultiSync() {
    clearTimeout(multiSyncTimer);
    multiSyncTimer = setTimeout(() => {
      const ready = filesToProcess.filter(fd => fd && fd.originalFile);
      if (!ready.length) return;
      if (!elements.finalActionsBox || elements.finalActionsBox.style.display === 'none') return;
      const sig = ready.map(f => (f.originalFile && f.originalFile.name) || '').join('|') + '|' + (elements.qualitySlider?.value || '') + '|' + (window._smartTargetKB || '');
      lastMultiSig = sig;
      triggerMultiFormatFromReady();
    }, 120);
  }

  if (elements.qualitySlider) {
    elements.qualitySlider.addEventListener('change', scheduleMultiSync);
    elements.qualitySlider.addEventListener('mouseup', scheduleMultiSync);
    elements.qualitySlider.addEventListener('touchend', scheduleMultiSync);
  }
  document.querySelectorAll('.size-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => setTimeout(scheduleMultiSync, 300));
  });

  setInterval(() => {
    const ready = filesToProcess.filter(fd => fd && fd.compressedFile);
    if (!ready.length) return;
    if (!elements.finalActionsBox || elements.finalActionsBox.style.display === 'none') return;
    const sig = ready.map(f => f.compressedFile.size + ':' + f.originalFile.name).join('|') + '|' + (elements.qualitySlider?.value || '');
    if (sig !== lastMultiSig) {
      lastMultiSig = sig;
      triggerMultiFormatFromReady();
    }
  }, 1200);

  if(elements.downloadAllBtn) {
    elements.downloadAllBtn.addEventListener('click', async () => {
      const ready = filesToProcess.filter(fd => fd && fd.compressedFile);
      if (!ready.length) { alert('Pehle images select karke compress hone dein.'); return; }

      if (typeof JSZip !== 'undefined' && typeof saveAs === 'function') {
        const zip = new JSZip();
        ready.forEach(fd => {
          const name = fd.compressedFile.name || fd.originalFile.name || 'compressed.bin';
          zip.file('compressed/' + name, fd.compressedFile);
        });
        const folder = zip.folder('all-formats');
        for (const spec of FORMAT_SPECS) {
          const entry = multiFormatCache[spec.key];
          if (entry && entry.blob) {
            const base = (multiFormatSourceFile?.name || ready[0].originalFile.name || 'image').replace(/\.[^.]+$/, '');
            folder.file(base + '.' + spec.ext, entry.blob);
          }
        }
        if (!Object.keys(multiFormatCache).length && ready[0]) {
          try {
            const canvas = await loadImageToCanvas(ready[0].originalFile);
            const q = Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider.value)/100));
            for (const spec of FORMAT_SPECS) {
              try {
                const c2 = document.createElement('canvas');
                c2.width = canvas.width; c2.height = canvas.height;
                const cx = c2.getContext('2d');
                if (spec.key === 'jpeg' || spec.key === 'bmp' || spec.key === 'tiff') {
                  cx.fillStyle = '#ffffff'; cx.fillRect(0,0,c2.width,c2.height);
                } else cx.clearRect(0,0,c2.width,c2.height);
                cx.drawImage(canvas, 0, 0);
                const blob = await canvasToFormatBlob(c2, spec, q);
                if (blob) {
                  const base = (ready[0].originalFile.name || 'image').replace(/\.[^.]+$/, '');
                  folder.file(base + '.' + spec.ext, blob);
                }
              } catch(e){}
            }
          } catch(e){}
        }
        const blob = await zip.generateAsync({ type: 'blob' });
        saveAs(blob, 'compressed_all_formats_israr_tool_zone.zip');
      } else {
        ready.forEach((fd, i) => setTimeout(() => downloadBlob(fd.compressedFile, fd.compressedFile.name || fd.originalFile.name), i * 350));
        alert('ZIP library load nahi hui, isliye images alag-alag download hongi.');
      }
      addUserActivity('Download Images', `${ready.length} images + formats ZIP`, '');
    });
  }

  elements.formatDownloadBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
      const format = e.currentTarget.dataset.format;
      const ready = filesToProcess.filter(fd => fd);
      if (!ready.length) { alert('Pehle images select karein.'); return; }
      const mapKey = format === 'jpeg' ? 'jpeg' : format;
      if (ready.length === 1 && multiFormatCache[mapKey] && multiFormatCache[mapKey].blob) {
        const base = (ready[0].originalFile.name || 'image').replace(/\.[^.]+$/, '');
        const ext = mapKey === 'jpeg' ? 'jpg' : mapKey;
        downloadBlob(multiFormatCache[mapKey].blob, base + '.' + ext);
        addUserActivity('Convert & Download', format.toUpperCase(), '');
        return;
      }
      const mime = format === 'jpeg' ? 'image/jpeg' : `image/${format}`;
      const converted = [];
      for (const fd of ready) {
        try {
          if (format === 'gif' || format === 'bmp' || format === 'tiff' || format === 'avif') {
            const canvas = await loadImageToCanvas(fd.originalFile);
            const spec = FORMAT_SPECS.find(s => s.key === (format === 'jpeg' ? 'jpeg' : format)) || { key: format, mime, ext: format };
            const c2 = document.createElement('canvas');
            c2.width = canvas.width; c2.height = canvas.height;
            const cx = c2.getContext('2d');
            if (format === 'jpeg' || format === 'bmp' || format === 'tiff') {
              cx.fillStyle = '#ffffff'; cx.fillRect(0,0,c2.width,c2.height);
            } else cx.clearRect(0,0,c2.width,c2.height);
            cx.drawImage(canvas, 0, 0);
            const q = Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider.value) / 100));
            const blob = await canvasToFormatBlob(c2, spec, q);
            const base = fd.originalFile.name.replace(/\.[^.]+$/, '') || 'image';
            const ext = format === 'jpeg' ? 'jpg' : format;
            if (blob) converted.push({ name: `${base}.${ext}`, blob });
          } else {
            const result = await compressWithFallback(fd.originalFile, {
              initialQuality: Math.max(0.05, Math.min(0.99, Number(elements.qualitySlider.value) / 100)),
              useWebWorker: false,
              maxWidthOrHeight: 0,
              forceFormat: mime
            });
            const base = fd.originalFile.name.replace(/\.[^.]+$/, '') || 'image';
            const ext = format === 'jpeg' ? 'jpg' : format;
            converted.push({ name: `${base}.${ext}`, blob: result });
          }
        } catch (err) { console.error('Format conversion failed:', err); }
      }
      if (!converted.length) { alert('Image convert nahi ho saki. Dusri image / format try karein.'); return; }
      if (typeof JSZip !== 'undefined' && typeof saveAs === 'function') {
        const zip = new JSZip();
        converted.forEach(item => zip.file(item.name, item.blob));
        const archive = await zip.generateAsync({ type: 'blob' });
        saveAs(archive, `converted-${format}-israr_tool_zone.zip`);
      } else {
        converted.forEach((item, i) => setTimeout(() => downloadBlob(item.blob, item.name), i * 400));
        alert('ZIP library load nahi hui, converted images alag-alag download hongi.');
      }
      addUserActivity('Convert & Download', format.toUpperCase(), '');
    });
  });

})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Compress Image PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Compress Image PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Compress Image PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Compress Image PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Compress Image PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "वेबसाइट की स्पीड बढ़ाने, SEO रैंकिंग सुधारने और ऑनलाइन फ़ॉर्म में सटीक KB साइज़ की फ़ोटो अपलोड करने के लिए इमेज कम्प्रेशन सबसे ज़रूरी स्टेप होता है. बिना भारी सॉफ़्टवेयर इंस्टॉल किए ब्राउज़र के अंदर ही JPG, PNG और WEBP फ़ोटो का साइज़ तेज़ी से कम करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Compress Image PRO</strong> बनाया गया है.",
    "वेबसाइट की गति बढ़ाने, SEO रैंकिंग सुधारने और ऑनलाइन फ़ॉर्म में सटीक KB आकार की फ़ोटो अपलोड करने के लिए छवि संपीड़न सबसे आवश्यक चरण होता है। बिना भारी सॉफ़्टवेयर स्थापित किए ब्राउज़र के भीतर ही JPG, PNG और WEBP फ़ोटो का आकार तेज़ी से कम करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Compress Image PRO</strong> बनाया गया है।",
    "Compressing images is essential for faster website loading, stronger SEO performance, and meeting strict KB upload limits on online portals. Built to shrink JPG, PNG, and WEBP files directly inside your browser without installing heavy software, <strong>Compress Image PRO</strong> is available on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone.",
    "ویب سائٹ کی رفتار بڑھانے، SEO رینکنگ بہتر بنانے اور آن لائن فارمز میں درست KB سائز کی تصویر اپ لوڈ کرنے کے لیے امیج کمپریشن نہایت ضروری ہے، اسی لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Compress Image PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. Compress Image PRO क्या है और Target KB Size कैसे काम करता है?",
    "1. Compress Image PRO क्या है और Target KB Size कैसे कार्य करता है?",
    "1. What Is Compress Image PRO and How Does Target KB Compression Work?",
    "1. Compress Image PRO کیا ہے اور Target KB کمپریشن کیسے کام کرتا ہے؟"
  ],
  [
    "फ़ोटो सेलेक्ट करते ही यह टूल तुरंत इमेज को कम्प्रेस करके Original साइज़ और Compressed साइज़ का लाइव कम्पैरिज़न दिखाता है. आप क्वालिटी स्लाइडर (5% से 99%) को एडजस्ट करके या <strong>50 KB</strong>, <strong>100 KB</strong>, <strong>150 KB</strong> और <strong>200 KB</strong> के क्विक टारगेट बटनों पर क्लिक करके अपनी पसंद का साइज़ पा सकते हैं. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "फ़ोटो चुनते ही यह टूल तुरंत छवि को संपीड़ित करके मूल आकार और संपीड़ित आकार की लाइव तुलना दिखाता है। आप क्वालिटी स्लाइडर (5% से 99%) को समायोजित करके या <strong>50 KB</strong>, <strong>100 KB</strong>, <strong>150 KB</strong> और <strong>200 KB</strong> के त्वरित लक्ष्य बटनों पर क्लिक करके अपना वांछित आकार प्राप्त कर सकते हैं। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "As soon as you select photos, the tool compresses them immediately and displays live Original vs. Compressed size savings. Use the quality slider (5%–99%) or quick target buttons — <strong>50 KB</strong>, <strong>100 KB</strong>, <strong>150 KB</strong>, and <strong>200 KB</strong> — and explore <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> for typography effects.",
    "تصویر منتخب کرتے ہی یہ ٹول فوری طور پر کمپریس کر کے اصل اور نئے سائز کا موازنہ دکھاتا ہے، جبکہ آپ کوالٹی سلائیڈر یا <strong>50 KB</strong>، <strong>100 KB</strong>، <strong>150 KB</strong> اور <strong>200 KB</strong> کے بٹنز استعمال کر سکتے ہیں اور <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "हर इमेज कार्ड पर एक स्मार्ट टॉगल बटन दिया गया है जिससे आप एक क्लिक में <strong>COMPRESSED</strong> (ग्रीन) और <strong>ORIGINAL</strong> (रेड) इमेज के बीच फ़र्क चेक कर सकते हैं.",
    "प्रत्येक छवि कार्ड पर एक स्मार्ट टॉगल बटन दिया गया है जिससे आप एक क्लिक में <strong>COMPRESSED</strong> (हरा) और <strong>ORIGINAL</strong> (लाल) छवि के बीच अंतर देख सकते हैं।",
    "Every result card includes a one-tap toggle button to switch between the <strong>COMPRESSED</strong> (green) and <strong>ORIGINAL</strong> (red) preview.",
    "ہر رزلٹ کارڈ پر ایک ٹوگل بٹن دیا گیا ہے جس سے آپ ایک کلک میں <strong>COMPRESSED</strong> اور <strong>ORIGINAL</strong> تصویر کا فرق دیکھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप सिंगल या मल्टीपल इमेजेज़ को ड्रैग-एंड-ड्रॉप या Select Images बटन से अपलोड करके एक साथ कम्प्रेस कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप एकल या अनेक छवियों को ड्रैग-एंड-ड्रॉप या Select Images बटन से अपलोड करके एक साथ संपीड़ित कर सकते हैं।",
    "Following workflow 1.1, upload single or multiple images via drag-and-drop or Select Images for instant batch compression.",
    "ورک فلو 1.1 کے مطابق ایک یا متعدد تصاویر ڈریگ اینڈ ڈراپ یا Select Images بٹن سے اپ لوڈ کر کے ایک ساتھ کمپریس کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ फ़ुलस्क्रीन प्रीव्यू मोड में आप पिंच-टू-ज़ूम, माउस व्हील ज़ूम और लाइव क्वालिटी स्लाइडर से इमेज की क्लैरिटी बारीकी से चेक करके डाउनलोड कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार फ़ुलस्क्रीन प्रीव्यू मोड में आप पिंच-टू-ज़ूम, माउस व्हील ज़ूम और लाइव क्वालिटी स्लाइडर से छवि की स्पष्टता बारीकी से जाँच कर डाउनलोड कर सकते हैं।",
    "Following workflow 1.2, Fullscreen Preview lets you pinch-zoom, pan, adjust quality live, and download directly.",
    "ورک فلو 1.2 کے مطابق فل اسکرین پریویو موڈ میں آپ زوم ان/آؤٹ اور لائیو کوالٹی سلائیڈر سے تصویر کی کوالٹی چیک کر کے ڈاؤن لوڈ کر سکتے ہیں۔"
  ],
  [
    "<strong>क्विक टारगेट KB बटन (50KB–200KB):</strong> सरकारी फ़ॉर्म और पोर्टल अपलोड के लिए सटीक KB टारगेट एक टैप में हिट करें.",
    "<strong>त्वरित लक्ष्य KB बटन (50KB–200KB):</strong> सरकारी फ़ॉर्म और पोर्टल अपलोड के लिए सटीक KB लक्ष्य एक टैप में प्राप्त करें।",
    "<strong>Quick Target KB Buttons (50KB–200KB):</strong> Hit exact KB file-size targets for forms and portals in one tap.",
    "<strong>فوری ٹارگٹ KB بٹنز (50KB–200KB):</strong> آن لائن فارمز اور پورٹلز کے لیے مطلوبہ KB سائز ایک کلک میں حاصل کریں۔"
  ],
  [
    "<strong>Compressed बनाम Original टॉगल:</strong> ग्रीन और रेड टॉगल बटन से रिज़ल्ट कार्ड पर ही क्वालिटी कम्पैरिज़न देखें.",
    "<strong>Compressed बनाम Original टॉगल:</strong> हरे और लाल टॉगल बटन से परिणाम कार्ड पर ही गुणवत्ता तुलना देखें।",
    "<strong>Compressed vs Original Toggle:</strong> Compare compressed and original clarity directly on each result card.",
    "<strong>Compressed بمقابلہ Original ٹوگل:</strong> رزلٹ کارڈ پر ہی ایک کلک میں کوالٹی کا موازنہ دیکھیں۔"
  ],
  [
    "<strong>ऑल फ़ॉर्मेट्स रिज़ल्ट बॉक्स:</strong> एक ही इमेज के JPG, PNG, WebP, GIF, AVIF, BMP और TIFF वर्ज़न एक साथ देखें और डाउनलोड करें.",
    "<strong>सभी प्रारूप परिणाम बॉक्स:</strong> एक ही छवि के JPG, PNG, WebP, GIF, AVIF, BMP और TIFF संस्करण एक साथ देखें और डाउनलोड करें।",
    "<strong>All Formats Result Box:</strong> Generate and download JPG, PNG, WebP, GIF, AVIF, BMP, and TIFF outputs side by side.",
    "<strong>آل فارمیٹس رزلٹ باکس:</strong> ایک ہی تصویر کے JPG، PNG، WebP، GIF، AVIF، BMP اور TIFF فارمیٹس ایک ساتھ دیکھیں اور ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> Select Images दबाएँ और अपनी फ़ोटो लोड करके लाइव KB रिडक्शन देखें.",
    "<strong>जाँच सूची 1.1:</strong> Select Images दबाएँ और अपनी फ़ोटो लोड करके लाइव KB कमी देखें।",
    "<strong>Checklist 1.1:</strong> Tap Select Images to load your photos and view live KB savings.",
    "<strong>چیک لسٹ 1.1:</strong> Select Images دبائیں اور تصاویر لوڈ کر کے لائیو KB بچت دیکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरत के हिसाब से Save बटन से हिस्ट्री में स्टोर करें या ZIP बटन से सारी फ़ाइलें एक साथ डाउनलोड करें.",
    "<strong>जाँच सूची 1.2:</strong> आवश्यकता अनुसार Save बटन से इतिहास में सहेजें या ZIP बटन से सभी फ़ाइलें एक साथ डाउनलोड करें।",
    "<strong>Checklist 1.2:</strong> Save compressed results to history or export everything together as a ZIP archive.",
    "<strong>چیک لسٹ 1.2:</strong> ضرورت کے مطابق Save بٹن سے ہسٹری میں محفوظ کریں یا ZIP بٹن سے تمام فائلیں ایک ساتھ ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> पूरा इमेज कम्प्रेशन आपके ब्राउज़र के अंदर क्लाइंट-साइड पर चलता है, जिससे फ़ोटो किसी बाहरी सर्वर पर अपलोड नहीं होती.",
    "<strong>मुख्य लाभ:</strong> संपूर्ण छवि संपीड़न आपके ब्राउज़र के भीतर क्लाइंट-साइड पर चलता है, जिससे फ़ोटो किसी बाहरी सर्वर पर अपलोड नहीं होती।",
    "<strong>Core Advantage:</strong> All image compression runs client-side in your browser so your photos never leave your device.",
    "<strong>بنیادی فائدہ:</strong> امیج کمپریشن کا پورا عمل براؤزر کے اندر ہوتا ہے اس لیے آپ کی تصاویر کسی سرور پر اپ لوڈ نہیں ہوتیں۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Compress Image PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Compress Image PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Compress Image PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Compress Image PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Compression History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Compression History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Compression History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Compression History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. All Formats Result Box (JPG, PNG, WebP, GIF, AVIF, BMP, TIFF) और ZIP डाउनलोड",
    "3. All Formats Result Box (JPG, PNG, WebP, GIF, AVIF, BMP, TIFF) और ZIP डाउनलोड",
    "3. All Formats Result Box (JPG, PNG, WebP, GIF, AVIF, BMP, and TIFF) and ZIP Export",
    "3. آل فارمیٹس رزلٹ باکس (JPG, PNG, WebP, GIF, AVIF, BMP, TIFF) اور ZIP ڈاؤن لوڈ"
  ],
  [
    "मेन कम्प्रेशन के नीचे <strong>All Formats Result Box</strong> मिलता है जिसमें एक ही इमेज के 7 फ़ॉर्मेट्स — <strong>JPG</strong>, <strong>PNG</strong>, <strong>WebP</strong>, <strong>GIF</strong>, <strong>AVIF</strong>, <strong>BMP</strong> और <strong>TIFF</strong> — अलग-अलग कार्ड्स में जेनरेट होते हैं. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी चेक कर सकते हैं.",
    "मुख्य संपीड़न के नीचे <strong>All Formats Result Box</strong> मिलता है जिसमें एक ही छवि के 7 प्रारूप — <strong>JPG</strong>, <strong>PNG</strong>, <strong>WebP</strong>, <strong>GIF</strong>, <strong>AVIF</strong>, <strong>BMP</strong> और <strong>TIFF</strong> — अलग-अलग कार्ड्स में बनते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Below the main preview sits the <strong>All Formats Result Box</strong>, generating 7 formats — <strong>JPG</strong>, <strong>PNG</strong>, <strong>WebP</strong>, <strong>GIF</strong>, <strong>AVIF</strong>, <strong>BMP</strong>, and <strong>TIFF</strong> — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> remain available for conversions and word counts.",
    "مین رزلٹ کے نیچے <strong>All Formats Result Box</strong> موجود ہے جس میں ایک ہی تصویر کے 7 فارمیٹس تیار ہوتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "हर फ़ॉर्मेट कार्ड पर अपना इंडिपेंडेंट क्वालिटी स्लाइडर, <strong>Preview</strong>, <strong>Download</strong> और <strong>Info</strong> बटन मिलता है जिससे आप किसी भी फ़ॉर्मेट का सटीक साइज़ और गाइड पढ़ सकते हैं.",
    "प्रत्येक प्रारूप कार्ड पर अपना स्वतंत्र क्वालिटी स्लाइडर, <strong>Preview</strong>, <strong>Download</strong> और <strong>Info</strong> बटन मिलता है जिससे आप किसी भी प्रारूप का सटीक आकार और विवरण पढ़ सकते हैं।",
    "Each format card includes its own quality slider plus <strong>Preview</strong>, <strong>Download</strong>, and <strong>Info</strong> buttons.",
    "ہر فارمیٹ کارڈ پر علیحدہ کوالٹی سلائیڈر، <strong>Preview</strong>، <strong>Download</strong> اور <strong>Info</strong> بٹن ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ वेबसाइट स्पीड और Core Web Vitals के लिए <strong>WebP</strong> या <strong>JPG</strong> फ़ॉर्मेट चुनें, और ट्रांसपेरेंट ग्राफ़िक्स के लिए <strong>PNG</strong> फ़ॉर्मेट डाउनलोड करें.",
    "कार्यप्रवाह 3.1 के अनुसार वेबसाइट गति और Core Web Vitals के लिए <strong>WebP</strong> या <strong>JPG</strong> प्रारूप चुनें, तथा पारदर्शी ग्राफ़िक्स के लिए <strong>PNG</strong> प्रारूप डाउनलोड करें।",
    "Following workflow 3.1, choose <strong>WebP</strong> or <strong>JPG</strong> for web performance, or <strong>PNG</strong> for transparent graphics.",
    "ورک فلو 3.1 کے مطابق ویب اسپیڈ کے لیے <strong>WebP</strong> یا <strong>JPG</strong> منتخب کریں اور شفاف گرافکس کے لیے <strong>PNG</strong> ڈاؤن لوڈ کریں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ <strong>ZIP</strong> बटन दबाकर आप अपनी सभी कम्प्रेस्ड इमेजेज़ और जेनरेटेड फ़ॉर्मेट्स को एक ही ZIP आर्काइव में डाउनलोड कर सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार <strong>ZIP</strong> बटन दबाकर आप अपनी सभी संपीड़ित छवियों और निर्मित प्रारूपों को एक ही ZIP संग्रह में डाउनलोड कर सकते हैं।",
    "Following workflow 3.2, tap <strong>ZIP</strong> to bundle all compressed files and format variants into a single archive.",
    "ورک فلو 3.2 کے مطابق <strong>ZIP</strong> بٹن دبا کر تمام کمپریسڈ تصاویر اور فارمیٹس کو ایک ہی ZIP فائل میں ڈاؤن لوڈ کریں۔"
  ],
  [
    "<strong>7-फ़ॉर्मेट मल्टी-कन्वर्टर:</strong> JPG, PNG, WebP, GIF, AVIF, BMP और TIFF के अलग-अलग कार्ड्स एक क्लिक में मिलते हैं.",
    "<strong>7-प्रारूप मल्टी-कन्वर्टर:</strong> JPG, PNG, WebP, GIF, AVIF, BMP और TIFF के अलग-अलग कार्ड्स एक क्लिक में मिलते हैं।",
    "<strong>7-Format Multi-Converter:</strong> Dedicated cards for JPG, PNG, WebP, GIF, AVIF, BMP, and TIFF.",
    "<strong>7 فارمیٹ ملٹی کنورٹر:</strong> JPG، PNG، WebP، GIF، AVIF، BMP اور TIFF کے علیحدہ کارڈز دستیاب ہیں۔"
  ],
  [
    "<strong>प्रति-फ़ॉर्मेट क्वालिटी स्लाइडर और इन्फ़ो गाइड:</strong> हर फ़ॉर्मेट के लिए अलग क्वालिटी एडजस्टमेंट और रोमन भाषा इन्फ़ो गाइड दी गई है.",
    "<strong>प्रति-प्रारूप क्वालिटी स्लाइडर और जानकारी गाइड:</strong> प्रत्येक प्रारूप के लिए अलग गुणवत्ता समायोजन और विस्तृत गाइड दी गई है।",
    "<strong>Per-Format Quality Slider &amp; Info Guide:</strong> Adjust quality independently per format and open detailed format notes.",
    "<strong>ہر فارمیٹ کا علیحدہ سلائیڈر اور گائیڈ:</strong> ہر فارمیٹ کے لیے الگ کوالٹی ایڈجسٹمنٹ اور معلوماتی گائیڈ دی گئی ہے۔"
  ],
  [
    "<strong>वन-क्लिक ZIP आर्काइव एक्सपोर्ट:</strong> मल्टीपल कम्प्रेस्ड इमेजेज़ और ऑल-फ़ॉर्मेट फ़ाइलों को एक ZIP फ़ाइल में सेव करें.",
    "<strong>वन-क्लिक ZIP संग्रह निर्यात:</strong> अनेक संपीड़ित छवियों और सभी प्रारूप फ़ाइलों को एक ZIP फ़ाइल में सहेजें।",
    "<strong>One-Click ZIP Archive Export:</strong> Save multiple compressed images and format outputs into one ZIP file.",
    "<strong>ون کلک ZIP ایکسپورٹ:</strong> متعدد کمپریسڈ تصاویر کو ایک ہی ZIP آرکائیو میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> All Formats Result Box में जिस फ़ॉर्मेट का साइज़ सबसे बेहतर लगे उसका Download बटन दबाएँ.",
    "<strong>जाँच सूची 3.1:</strong> All Formats Result Box में जिस प्रारूप का आकार सबसे उपयुक्त लगे उसका Download बटन दबाएँ।",
    "<strong>Checklist 3.1:</strong> Pick the format with the best size-to-clarity ratio in All Formats Result Box and tap Download.",
    "<strong>چیک لسٹ 3.1:</strong> All Formats Result Box میں جس فارمیٹ کا سائز بہتر لگے اس کا Download بٹن دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Add More Images बटन से किसी भी वक़्त और फ़ोटो बैच में शामिल करें.",
    "<strong>जाँच सूची 3.2:</strong> Add More Images बटन से किसी भी समय और फ़ोटो बैच में जोड़ें।",
    "<strong>Checklist 3.2:</strong> Use Add More Images anytime to append additional photos to your batch.",
    "<strong>چیک لسٹ 3.2:</strong> Add More Images بٹن سے کسی بھی وقت مزید تصاویر بیچ میں شامل کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> ब्लॉग पोस्ट्स और वेबसाइट्स के लिए WebP फ़ॉर्मेट सबसे कम KB में शार्प क्वालिटी देता है.",
    "<strong>सर्वोत्तम अभ्यास:</strong> ब्लॉग पोस्ट और वेबसाइटों के लिए WebP प्रारूप सबसे कम KB में स्पष्ट गुणवत्ता देता है।",
    "<strong>Best Practice:</strong> WebP delivers sharp visual quality at the smallest KB footprint for blogs and websites.",
    "<strong>بہترین طریقہ:</strong> ویب سائٹس اور بلاگز کے لیے WebP فارمیٹ کم ترین KB میں بہترین کوالٹی دیتا ہے۔"
  ],
  [
    "4. Compression History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Compression History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Compression History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Compression History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "<strong>Save</strong> बटन दबाते ही आपकी कम्प्रेस्ड इमेजेज़ नीचे <strong>Compression History</strong> बॉक्स में सेव हो जाती हैं. हर हिस्ट्री कार्ड पर <strong>Preview</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं और किसी भी कार्ड पर क्लिक करके आप उसे वापस रिज़ल्ट्स पैनल में लोड कर सकते हैं. लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "<strong>Save</strong> बटन दबाते ही आपकी संपीड़ित छवियाँ नीचे <strong>Compression History</strong> बॉक्स में सहेजी जाती हैं। प्रत्येक इतिहास कार्ड पर <strong>Preview</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं और किसी भी कार्ड पर क्लिक करके आप उसे पुनः परिणाम पैनल में लोड कर सकते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Tapping <strong>Save</strong> stores your compressed images inside <strong>Compression History</strong> below with <strong>Preview</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "<strong>Save</strong> بٹن دباتے ہی آپ کی کمپریسڈ تصاویر نیچے <strong>Compression History</strong> باکس میں محفوظ ہو جاتی ہیں جہاں <strong>Preview</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी इतिहास कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पेज का लिंक शेयर होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Compression History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Compression History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Compression History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Compression History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Compression History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Compression History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Compression History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Compression History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी compression हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण संपीड़न इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important compression history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Israr Tool Zone Compress Image PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apni photos compress karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Compress Image PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपनी फ़ोटो संपीड़ित करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Compress Image PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Compress Image PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Compress Image सूट:</strong> क्वालिटी स्लाइडर, 50KB–200KB प्रीसेट्स, 7-फ़ॉर्मेट कन्वर्टर, ZIP एक्सपोर्ट, हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Compress Image सूट:</strong> क्वालिटी स्लाइडर, 50KB–200KB प्रीसेट, 7-प्रारूप कन्वर्टर, ZIP निर्यात, इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Compress Image Suite:</strong> Quality slider, 50KB–200KB presets, 7-format converter, ZIP export, history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Compress Image سوٹ:</strong> کوالٹی سلائیڈر، 50KB–200KB پری سیٹس، 7 فارمیٹ کنورٹر، ZIP ایکسپورٹ، ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा क्वालिटी स्लाइडर aur टारगेट KB प्रीसेट सेट करके लाइव साइज़ रिडक्शन वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव क्वालिटी स्लाइडर या लक्ष्य KB प्रीसेट सेट करके लाइव आकार कमी की पुष्टि करें।",
    "<strong>Checklist 6.1:</strong> Always check live size savings after adjusting the quality slider or target KB preset.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ کوالٹی سلائیڈر یا ٹارگٹ KB پری سیٹ سیٹ کر کے لائیو سائز بچت چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी compression हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण संपीड़न इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important compression history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा ऑप्टिमाइज़्ड aur लाइटवेट इमेजेज़ ke saath अपनी वेबसाइट की स्पीड फ़ास्ट rakhein aur apni history ka JSON backup save rakhein.",
    "<strong>अंतिम नोट:</strong> सदैव अनुकूलित और हल्की छवियों के साथ अपनी वेबसाइट की गति तेज़ रखें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Keep your website fast with lightweight optimized images and maintain a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ ہلکی اور آپٹمائزڈ تصاویر کے ساتھ اپنی ویب سائٹ کی رفتار تیز رکھیں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_compress_image_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_compress_image_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_compress_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_compress_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Compression History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Compression History!");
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
        var snip = String(item.title || item.name || item.text || "").substring(0, 65).replace(/\n/g, " ");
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
          a.download = "compressimage_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_CompressImage_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Compression History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_CompressImage_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[/\\:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Compress Image PRO",
          backupType: "Compression History",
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
            alert("Compression History backup successfully imported and restored!");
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

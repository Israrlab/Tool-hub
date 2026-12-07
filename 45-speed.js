
/* 1. THREELINE DRAWER MENU */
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
  try { idx = parseInt(localStorage.getItem("israr_speedtest_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_speedtest_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_speedtest_theme_idx", String(idx)); localStorage.setItem("israr_speedtest_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_speedtest_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_speedtest_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. INTERNET SPEED TEST PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initInternetSpeedTestTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInternetSpeedTestTool);
    return;
  }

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

  async function israrCopyText(text) {
    var val = String(text || "");
    if (!val) return false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(val);
        return true;
      }
    } catch (e) {}
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      ta.remove();
      if (ok) return true;
    } catch (e) {}
    return false;
  }

  var mainSpeedEl = document.getElementById("mainSpeed");
  var speedStatusEl = document.getElementById("speedStatus");
  var downloadSpeedEl = document.getElementById("downloadSpeed");
  var uploadSpeedEl = document.getElementById("uploadSpeed");
  var pingEl = document.getElementById("pingValue");
  var jitterEl = document.getElementById("jitterValue");
  var downloadBar = document.getElementById("downloadBar");
  var uploadBar = document.getElementById("uploadBar");
  var downloadProgressText = document.getElementById("downloadProgressText");
  var uploadProgressText = document.getElementById("uploadProgressText");
  var pingStatusText = document.getElementById("pingStatusText");
  var startBtn = document.getElementById("startTestBtn");
  var speedCanvas = document.getElementById("speedCanvas");
  var speedCtx = speedCanvas ? speedCanvas.getContext("2d") : null;
  var gaugeAnimId = null;

  function drawSpeedometer(speed) {
    if (!speedCtx || !speedCanvas) return;
    var ctx = speedCtx;
    var W = speedCanvas.width;
    var H = speedCanvas.height;
    ctx.clearRect(0, 0, W, H);

    var cx = W / 2;
    var cy = H * 0.68;
    var radius = Math.min(W * 0.42, H * 0.55);
    var startAngle = Math.PI * 0.78;
    var endAngle = Math.PI * 2.22;
    var totalArc = endAngle - startAngle;

    var segments = 60;
    for (var i = 0; i < segments; i++) {
      var t1 = i / segments;
      var t2 = (i + 1) / segments;
      var a1 = startAngle + totalArc * t1;
      var a2 = startAngle + totalArc * t2;
      var r, g, b;
      if (t1 < 0.45) {
        var p = t1 / 0.45;
        r = Math.round(80 * p);
        g = Math.round(210 - 30 * p);
        b = Math.round(255 - 20 * p);
      } else if (t1 < 0.7) {
        var p2 = (t1 - 0.45) / 0.25;
        r = Math.round(80 + 175 * p2);
        g = Math.round(180 - 80 * p2);
        b = Math.round(235 - 180 * p2);
      } else {
        var p3 = (t1 - 0.7) / 0.3;
        r = 255;
        g = Math.round(100 - 70 * p3);
        b = Math.round(55 - 40 * p3);
      }
      ctx.beginPath();
      ctx.arc(cx, cy, radius, a1, a2, false);
      ctx.lineWidth = 14;
      ctx.strokeStyle = "rgb(" + r + "," + g + "," + b + ")";
      ctx.stroke();
    }

    var labels = [
      { v: 0, p: 0.00 }, { v: 1, p: 0.08 }, { v: 5, p: 0.18 },
      { v: 10, p: 0.28 }, { v: 20, p: 0.42 }, { v: 30, p: 0.55 },
      { v: 50, p: 0.70 }, { v: 75, p: 0.85 }, { v: 100, p: 1.00 }
    ];

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    labels.forEach(function(lab) {
      var ang = startAngle + totalArc * lab.p;
      var cos = Math.cos(ang);
      var sin = Math.sin(ang);
      ctx.beginPath();
      ctx.moveTo(cx + cos * (radius - 6), cy + sin * (radius - 6));
      ctx.lineTo(cx + cos * (radius - 20), cy + sin * (radius - 20));
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(255,255,255,0.6)";
      ctx.stroke();

      ctx.font = "bold 19px IBM Plex Sans Condensed, system-ui, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.fillText(lab.v + "M", cx + cos * (radius - 40), cy + sin * (radius - 40));
    });

    function speedToPct(s) {
      if (s <= 0) return 0;
      if (s >= 100) return 1;
      for (var k = 0; k < labels.length - 1; k++) {
        if (s >= labels[k].v && s <= labels[k + 1].v) {
          var t = (s - labels[k].v) / (labels[k + 1].v - labels[k].v);
          return labels[k].p + t * (labels[k + 1].p - labels[k].p);
        }
      }
      return 1;
    }

    var needleAng = startAngle + totalArc * Math.min(1, speedToPct(speed));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(needleAng);
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(radius - 50, -3.5);
    ctx.lineTo(radius - 30, 0);
    ctx.lineTo(radius - 50, 3.5);
    ctx.closePath();
    ctx.fillStyle = "#ff3b3b";
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#0b1220";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#22d3ee";
    ctx.stroke();
  }

  function updateGauge(speed) {
    var displaySpeed = Math.max(0, speed);
    if (mainSpeedEl) mainSpeedEl.textContent = displaySpeed.toFixed(1);
    if (gaugeAnimId) cancelAnimationFrame(gaugeAnimId);
    var target = displaySpeed;
    var startVal = parseFloat((mainSpeedEl && mainSpeedEl.dataset.current) || "0") || 0;
    var startTime = performance.now();
    var duration = Math.min(1200, Math.max(400, Math.abs(target - startVal) * 10));

    function animate(now) {
      var t = Math.min(1, (now - startTime) / duration);
      var ease = 1 - Math.pow(1 - t, 4);
      var current = startVal + (target - startVal) * ease;
      if (mainSpeedEl) mainSpeedEl.dataset.current = String(current);
      drawSpeedometer(current);
      if (t < 1) gaugeAnimId = requestAnimationFrame(animate);
      else {
        drawSpeedometer(target);
        if (mainSpeedEl) mainSpeedEl.dataset.current = String(target);
      }
    }
    gaugeAnimId = requestAnimationFrame(animate);
  }

  if (speedCtx) drawSpeedometer(0);

  async function measurePing() {
    var pings = [];
    var endpoints = [
      "https://www.cloudflare.com/cdn-cgi/trace",
      "https://1.1.1.1/cdn-cgi/trace",
      "https://speed.cloudflare.com/__down?bytes=1000"
    ];
    for (var i = 0; i < 6; i++) {
      var base = endpoints[i % endpoints.length];
      var url = base + (base.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now() + i;
      var start = performance.now();
      try {
        await fetch(url, { cache: "no-store", mode: "no-cors", credentials: "omit" });
        pings.push(Math.max(3, performance.now() - start));
      } catch (err) {
        pings.push(20 + i * 2);
      }
      await new Promise(function(r) { setTimeout(r, 80); });
    }
    var avg = pings.reduce(function(a, b) { return a + b; }, 0) / pings.length;
    var jitter = Math.max.apply(null, pings) - Math.min.apply(null, pings);
    return { ping: avg, jitter: jitter };
  }

  function fetchWithTimeout(url, opts, ms) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = null;
    opts = opts || {};
    if (ctrl) opts.signal = ctrl.signal;
    return new Promise(function(resolve, reject) {
      timer = setTimeout(function() {
        try { if (ctrl) ctrl.abort(); } catch (err) {}
        reject(new Error("timeout"));
      }, ms || 12000);
      fetch(url, opts).then(function(res) {
        clearTimeout(timer);
        resolve(res);
      }).catch(function(err) {
        clearTimeout(timer);
        reject(err);
      });
    });
  }

  async function measureDownload() {
    if (speedStatusEl) speedStatusEl.textContent = "Testing Download Speed...";
    if (downloadProgressText) downloadProgressText.textContent = "Testing...";
    var speeds = [];
    var lastShown = 0;
    var progress = 0;
    var total = 9;

    async function oneDownload(url, expectedSize) {
      var start = performance.now();
      var sep = url.indexOf("?") >= 0 ? "&" : "?";
      var res = await fetchWithTimeout(url + sep + "nocache=" + Date.now(), { cache: "no-store", credentials: "omit", mode: "cors" }, 15000);
      if (!res || !res.ok) throw new Error("bad status");
      var buf = await res.arrayBuffer();
      var duration = (performance.now() - start) / 1000;
      var bytes = buf.byteLength || expectedSize || 0;
      if (duration < 0.04 || bytes < 500) return 0;
      return (bytes * 8) / duration / 1000000;
    }

    function showProgress(instant) {
      if (instant > 0) {
        speeds.push(instant);
        var avgSoFar = speeds.reduce(function(a, b) { return a + b; }, 0) / speeds.length;
        var show = lastShown > 0 ? lastShown + (avgSoFar - lastShown) * 0.55 : avgSoFar;
        lastShown = show;
        updateGauge(show);
        if (downloadProgressText) downloadProgressText.textContent = show.toFixed(1) + " Mbps";
      }
      progress++;
      if (downloadBar) downloadBar.style.width = Math.min(100, (progress / total) * 100) + "%";
    }

    var cfSizes = [250000, 500000, 1000000, 2000000, 4000000];
    for (var i = 0; i < cfSizes.length; i++) {
      try {
        var inst = await oneDownload("https://speed.cloudflare.com/__down?bytes=" + cfSizes[i], cfSizes[i]);
        showProgress(inst);
      } catch (err) {
        showProgress(0);
      }
      await new Promise(function(r) { setTimeout(r, 100); });
    }

    if (speeds.length < 2) {
      var fallbacks = [
        { url: "https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js", size: 87533 },
        { url: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css", size: 232803 },
        { url: "https://cdnjs.cloudflare.com/ajax/libs/lodash.js/4.17.21/lodash.min.js", size: 72441 },
        { url: "https://cdn.jsdelivr.net/npm/axios@1.6.8/dist/axios.min.js", size: 18000 }
      ];
      for (var j = 0; j < fallbacks.length; j++) {
        try {
          var inst2 = await oneDownload(fallbacks[j].url, fallbacks[j].size);
          showProgress(inst2);
          var inst3 = await oneDownload(fallbacks[j].url, fallbacks[j].size);
          showProgress(inst3);
        } catch (err2) {
          showProgress(0);
        }
      }
    } else {
      if (downloadBar) downloadBar.style.width = "100%";
    }

    if (downloadBar) downloadBar.style.width = "100%";
    if (!speeds.length) return 0;
    speeds.sort(function(a, b) { return a - b; });
    var slice = speeds.slice(Math.floor(speeds.length / 2));
    var finalSpeed = slice.reduce(function(a, b) { return a + b; }, 0) / slice.length;
    return finalSpeed > 0.3 ? finalSpeed : 0;
  }

  async function measureUpload() {
    if (speedStatusEl) speedStatusEl.textContent = "Testing Upload Speed...";
    if (uploadProgressText) uploadProgressText.textContent = "Testing...";
    var sizes = [64 * 1024, 128 * 1024, 256 * 1024, 512 * 1024, 768 * 1024];
    var speeds = [];
    var lastShown = 0;

    for (var i = 0; i < sizes.length; i++) {
      var chunkSize = sizes[i];
      var blob = new Blob([new Uint8Array(chunkSize)]);
      var start = performance.now();
      var ok = false;
      try {
        await fetchWithTimeout("https://speed.cloudflare.com/__up", { method: "POST", body: blob, cache: "no-store", mode: "no-cors", credentials: "omit" }, 15000);
        ok = true;
      } catch (err) {
        try {
          await fetchWithTimeout("https://httpbin.org/post", { method: "POST", body: blob, cache: "no-store", mode: "cors", credentials: "omit" }, 12000);
          ok = true;
        } catch (err2) {}
      }
      var duration = (performance.now() - start) / 1000;
      if (ok && duration > 0.05) {
        var instant = (chunkSize * 8) / duration / 1000000;
        if (instant > 0.05 && instant < 5000) {
          speeds.push(instant);
          var avgSoFar = speeds.reduce(function(a, b) { return a + b; }, 0) / speeds.length;
          var show = lastShown > 0 ? lastShown + (avgSoFar - lastShown) * 0.5 : avgSoFar;
          lastShown = show;
          if (uploadProgressText) uploadProgressText.textContent = show.toFixed(1) + " Mbps";
        }
      }
      if (uploadBar) uploadBar.style.width = ((i + 1) / sizes.length * 100) + "%";
      await new Promise(function(r) { setTimeout(r, 90); });
    }

    if (!speeds.length) return 0;
    speeds.sort(function(a, b) { return a - b; });
    var slice = speeds.slice(Math.floor(speeds.length / 2));
    var finalSpeed = slice.reduce(function(a, b) { return a + b; }, 0) / slice.length;
    return finalSpeed > 0.2 ? finalSpeed : 0;
  }

  async function fetchIPInfo() {
    try {
      var res = await fetchWithTimeout("https://ipapi.co/json/", { cache: "no-store" }, 8000);
      var data = await res.json();
      var ipEl = document.getElementById("ipAddress");
      var ispEl = document.getElementById("ispName");
      var locEl = document.getElementById("location");
      if (ipEl) ipEl.textContent = data.ip || "-";
      if (ispEl) ispEl.textContent = data.org || data.asn || "-";
      if (locEl) {
        var city = data.city || "";
        var country = data.country_name || "";
        locEl.textContent = city && country ? (city + ", " + country) : (city || country || "-");
      }
    } catch (err) {
      try {
        var res2 = await fetchWithTimeout("https://api.ipify.org?format=json", { cache: "no-store" }, 6000);
        var data2 = await res2.json();
        var ipEl2 = document.getElementById("ipAddress");
        if (ipEl2) ipEl2.textContent = data2.ip || "-";
      } catch (err2) {}
    }
    var brEl = document.getElementById("browserInfo");
    if (brEl) {
      var ua = navigator.userAgent || "";
      var short = ua.match(/(Chrome|Firefox|Safari|Edg|OPR)\/[\d.]+/);
      brEl.textContent = short ? short[0] : ua.slice(0, 42);
    }
  }
  fetchIPInfo();

  var history = [];
  var recoveryTrash = [];

  function loadHistoryFromStorage() {
    try {
      var raw = localStorage.getItem("israr_speedtest_history_v2");
      history = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(history)) history = [];
    } catch (e) { history = []; }
  }

  function loadRecoveryFromStorage() {
    try {
      var raw = localStorage.getItem("israr_speedtest_recovery_v2");
      recoveryTrash = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(recoveryTrash)) recoveryTrash = [];
    } catch (e) { recoveryTrash = []; }
  }

  loadHistoryFromStorage();
  loadRecoveryFromStorage();

  function saveSpeedRecord(dl, ul, pg, jt) {
    try {
      loadHistoryFromStorage();
      var ipTxt = (document.getElementById("ipAddress") && document.getElementById("ipAddress").textContent) || "-";
      var ispTxt = (document.getElementById("ispName") && document.getElementById("ispName").textContent) || "-";
      var summary = "↓ " + dl.toFixed(1) + " Mbps | ↑ " + ul.toFixed(1) + " Mbps | Ping " + Math.round(pg) + " ms | Jitter " + Math.round(jt) + " ms (" + ispTxt + " · " + ipTxt + ")";
      var entry = {
        id: Date.now() + Math.floor(Math.random() * 1000),
        text: summary,
        download: Number(dl.toFixed(1)),
        upload: Number(ul.toFixed(1)),
        ping: Math.round(pg),
        jitter: Math.round(jt),
        timestamp: new Date().toISOString()
      };
      history.unshift(entry);
      if (history.length > 200) history = history.slice(0, 200);
      localStorage.setItem("israr_speedtest_history_v2", JSON.stringify(history));
      renderHist();
    } catch (e) {}
  }

  function moveToRecovery(ids) {
    try {
      loadHistoryFromStorage();
      loadRecoveryFromStorage();
      var idSet = new Set((ids || []).map(Number));
      var toMove = history.filter(function(h) { return idSet.has(Number(h.id)); });
      if (!toMove.length) return;
      recoveryTrash = toMove.concat(recoveryTrash);
      history = history.filter(function(h) { return !idSet.has(Number(h.id)); });
      localStorage.setItem("israr_speedtest_history_v2", JSON.stringify(history));
      localStorage.setItem("israr_speedtest_recovery_v2", JSON.stringify(recoveryTrash));
      renderHist();
    } catch (e) {}
  }

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safeText.replace(new RegExp("(" + escapedTerm + ")", "gi"), "<mark>$1</mark>");
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function renderHist() {
    if (!historyList) return;
    loadHistoryFromStorage();
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm);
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
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      div.innerHTML =
        '<div class="hist-click-area" style="cursor:pointer;overflow:hidden;width:100%;">' +
          '<div class="hist-text-line">' + highlightSearchTerm(item.text, searchTerm) + "</div>" +
          '<div class="hist-time-line">' + dateStr + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy-code>Copy</button>' +
          '<button type="button" class="h-btn" data-retest>Retest</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (typeof item.download === "number") {
          if (downloadSpeedEl) downloadSpeedEl.textContent = item.download.toFixed(1) + " Mbps";
          if (uploadSpeedEl) uploadSpeedEl.textContent = item.upload.toFixed(1) + " Mbps";
          if (pingEl) pingEl.textContent = item.ping + " ms";
          if (jitterEl) jitterEl.textContent = item.jitter + " ms";
          updateGauge(item.download);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });

      div.querySelector("[data-copy-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        israrCopyText(item.text).then(function(ok) {
          if (ok) {
            btn.textContent = "Copied";
            setTimeout(function() { btn.textContent = "Copy"; }, 1500);
          }
        });
      });

      div.querySelector("[data-retest]").addEventListener("click", function(e) {
        e.stopPropagation();
        window.scrollTo({ top: 0, behavior: "smooth" });
        startSpeedTest();
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var shareText = item.text + "\nhttps://isrartoolzone.blogspot.com/p/internet-speed-test-real-speed-check.html";
        if (typeof navigator.share === "function") {
          navigator.share({ title: "Israr Tool Zone Internet Speed Test PRO", text: shareText }).catch(function() {});
        } else {
          israrCopyText(shareText).then(function() { showToast("Result copied — paste anywhere"); });
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item? It will move to Recovery.")) {
          moveToRecovery([item.id]);
          showToast("Moved to Recovery");
        }
      });

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    if (confirm("Move all " + history.length + " speed test history records to Recovery?")) {
      moveToRecovery(history.map(function(h) { return h.id; }));
      showToast("All moved to Recovery");
    }
  });
  renderHist();

  async function startSpeedTest() {
    if (!startBtn) return;
    if (startBtn.disabled) return;
    startBtn.disabled = true;
    startBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> TESTING...';
    try {
      if (downloadBar) downloadBar.style.width = "0%";
      if (uploadBar) uploadBar.style.width = "0%";
      if (downloadSpeedEl) downloadSpeedEl.textContent = "-- Mbps";
      if (uploadSpeedEl) uploadSpeedEl.textContent = "-- Mbps";
      if (pingEl) pingEl.textContent = "-- ms";
      if (jitterEl) jitterEl.textContent = "-- ms";
      if (downloadProgressText) downloadProgressText.textContent = "Waiting...";
      if (uploadProgressText) uploadProgressText.textContent = "Waiting...";
      if (pingStatusText) pingStatusText.textContent = "Measuring...";
      if (speedStatusEl) speedStatusEl.textContent = "Starting test...";
      updateGauge(0);

      var pingResult = await measurePing();
      var pingVal = Math.round(pingResult.ping);
      var jitterVal = Math.round(pingResult.jitter);
      if (pingEl) pingEl.textContent = pingVal + " ms";
      if (jitterEl) jitterEl.textContent = jitterVal + " ms";
      var gPing = document.getElementById("gaugePing");
      var gJitter = document.getElementById("gaugeJitter");
      if (gPing) gPing.textContent = String(pingVal);
      if (gJitter) gJitter.textContent = String(jitterVal);
      if (pingStatusText) {
        if (pingResult.ping < 20) pingStatusText.textContent = "Excellent - Gaming Ready";
        else if (pingResult.ping < 50) pingStatusText.textContent = "Good - Smooth Browsing";
        else if (pingResult.ping < 100) pingStatusText.textContent = "Average - OK for Streaming";
        else pingStatusText.textContent = "High - May lag";
      }

      var download = await measureDownload();
      if (downloadSpeedEl) downloadSpeedEl.textContent = download > 0 ? download.toFixed(1) + " Mbps" : "Failed";
      if (downloadProgressText) downloadProgressText.textContent = download > 0 ? "Completed ✓" : "Error";
      updateGauge(Math.max(download, 0));

      var upload = await measureUpload();
      if (uploadSpeedEl) uploadSpeedEl.textContent = upload > 0 ? upload.toFixed(1) + " Mbps" : "Failed";
      if (uploadProgressText) uploadProgressText.textContent = upload > 0 ? "Completed ✓" : "Error";

      if (speedStatusEl) {
        if (download > 0 || upload > 0) {
          speedStatusEl.textContent = "Test Completed! — DL " + (download > 0 ? download.toFixed(1) : "--") + " / UL " + (upload > 0 ? upload.toFixed(1) : "--") + " Mbps";
        } else {
          speedStatusEl.textContent = "Test failed — check network / adblock and retry";
        }
      }

      if (download > 0 || upload > 0) {
        saveSpeedRecord(download, upload, pingResult.ping, pingResult.jitter);
        addUserActivity("Speed Test", "DL " + download.toFixed(1) + " / UL " + upload.toFixed(1) + " Mbps", "");
        showToast("Speed test saved ✓");
      } else {
        showToast("Could not measure speed");
      }
    } catch (err) {
      if (speedStatusEl) speedStatusEl.textContent = "Test error — try again";
      showToast("Speed test error");
    } finally {
      startBtn.disabled = false;
      startBtn.innerHTML = '<i class="fas fa-bolt"></i> START SPEED TEST';
    }
  }

  if (startBtn) startBtn.addEventListener("click", startSpeedTest);
  var retestBtnEl = document.getElementById("retestBtn");
  if (retestBtnEl) retestBtnEl.addEventListener("click", startSpeedTest);
  var copyBtnEl = document.getElementById("copyResultBtn");
  if (copyBtnEl) copyBtnEl.addEventListener("click", function() {
    var txt = "Download: " + (downloadSpeedEl ? downloadSpeedEl.textContent : "--") + ", Upload: " + (uploadSpeedEl ? uploadSpeedEl.textContent : "--") + ", Ping: " + (pingEl ? pingEl.textContent : "--") + " - Israr Tool Zone Internet Speed Test PRO";
    israrCopyText(txt).then(function(ok) {
      if (ok) {
        copyBtnEl.innerHTML = '<i class="fas fa-check"></i> Copied!';
        setTimeout(function() { copyBtnEl.innerHTML = '<i class="fas fa-copy"></i> Copy Result'; }, 2000);
      }
    });
  });
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Internet Speed Test PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Internet Speed Test PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Internet Speed Test PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Internet Speed Test PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Internet Speed Test PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल स्ट्रीमिंग, ऑनलाइन गेमिंग, वीडियो कॉल्स, क्लाउड अपलोड्स और डेली ब्राउज़िंग के दौर में अपने इंटरनेट कनेक्शन की असली डाउनलोड स्पीड, अपलोड स्पीड, पिंग और जिटर चेक करना रोज़मर्रा की ज़रूरत बन चुका है. अक्सर ब्रॉडबैंड या मोबाइल डेटा प्लान्स में काग़ज़ पर हाई स्पीड लिखी होती है, लेकिन रियल-टाइम में नेटवर्क कंजेशन, सिग्नल ड्रॉप या सर्वर लेटेंसी की वजह से स्पीड कम मिलती है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Internet Speed Test PRO</strong> को एक 100% फ़्री, फ़ास्ट और ब्राउज़र-बेस्ड स्पीड टेस्टिंग टूल के रूप में तैयार किया गया है.",
    "आज के तेज़ डिजिटल स्ट्रीमिंग, ऑनलाइन गेमिंग, वीडियो कॉल, क्लाउड अपलोड और दैनिक ब्राउज़िंग के युग में अपने इंटरनेट कनेक्शन की वास्तविक डाउनलोड गति, अपलोड गति, पिंग और जिटर की जाँच करना दैनिक आवश्यकता बन चुका है। प्रायः ब्रॉडबैंड या मोबाइल डेटा योजनाओं में उच्च गति का दावा किया जाता है, परंतु नेटवर्क भीड़, सिग्नल गिरावट या विलंब के कारण वास्तविक गति कम प्राप्त होती है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Internet Speed Test PRO</strong> को एक 100% निःशुल्क, तीव्र और ब्राउज़र-आधारित गति परीक्षण उपकरण के रूप में तैयार किया गया है।",
    "In today's world of HD streaming, online gaming, video meetings, cloud backups, and daily browsing, checking your real download speed, upload speed, ping, and jitter has become an everyday necessity. Broadband and mobile plans often advertise headline speeds that differ from real-world throughput due to congestion, signal conditions, or routing latency. To solve this effortlessly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Internet Speed Test PRO</strong> as a 100% free, fast browser tool featuring a live speedometer gauge, progress bars, connection details, and local test history.",
    "آج کے تیز رفتار اسٹریمنگ، آن لائن گیمنگ، ویڈیو کالز اور روزمرہ انٹرنیٹ کے دور میں اپنے کنکشن کی اصلی ڈاؤن لوڈ اسپیڈ، اپ لوڈ اسپیڈ، پنگ اور جٹر چیک کرنا روزمرہ کی ضرورت بن چکا ہے۔ اکثر پیکجز میں تیز اسپیڈ کا دعویٰ ہوتا ہے مگر عملی طور پر نیٹ ورک لوڈ یا سگنل کی وجہ سے رفتار مختلف ملتی ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Internet Speed Test PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Internet Speed Test PRO क्या है और Download, Upload, Ping और Jitter कैसे मापता है?",
    "1. Internet Speed Test PRO क्या है और Download, Upload, Ping और Jitter कैसे मापता है?",
    "1. What Is Internet Speed Test PRO and How Does It Measure Download, Upload, Ping, and Jitter?",
    "1. Internet Speed Test PRO کیا ہے اور Download، Upload، Ping اور Jitter کیسے ناپتا ہے؟"
  ],
  [
    "पारंपरिक स्पीड टेस्ट पेज अक्सर हेवी ऐड्स, स्लो स्क्रिप्ट ब्लोट या कन्फ़्यूज़िंग मेनू के साथ आते हैं. लेकिन हमारा यह एडवांस्ड <strong>Internet Speed Test PRO</strong> तीन क्लियर फ़ेज़ में काम करता है: पहले <strong>Ping और Jitter</strong> मेज़र होता है, फिर <strong>Upload Speed</strong> टेस्ट होती है, और आख़िर में <strong>Download Speed</strong> माप कर लाइव गेज पर अपडेट होती है. अगर आपको फ़ाइल या डेटा साइज़ यूनिट्स कन्वर्ट करनी हों तो आप हमारा <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक गति परीक्षण पृष्ठ अक्सर भारी विज्ञापनों, धीमी स्क्रिप्ट या उलझे हुए मेनू के साथ आते हैं। परंतु हमारा यह उन्नत <strong>Internet Speed Test PRO</strong> तीन स्पष्ट चरणों में कार्य करता है: पहले <strong>Ping और Jitter</strong> मापा जाता है, फिर <strong>Upload Speed</strong> परीक्षित होती है, और अंत में <strong>Download Speed</strong> मापकर लाइव गेज पर अद्यतन होती है। डेटा इकाइयों के रूपांतरण के लिए आप <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देख सकते हैं।",
    "Traditional speed checkers often weigh down pages with heavy ads or clutter. Our advanced <strong>Internet Speed Test PRO</strong> runs through three clear phases — measuring <strong>Ping &amp; Jitter</strong> first, testing <strong>Upload Speed</strong> next, and measuring <strong>Download Speed</strong> last while updating the live speedometer canvas. Whenever you convert file sizes or units, you can also check <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.",
    "روایتی اسپیڈ ٹیسٹ صفحات اکثر بھاری اشتہارات یا الجھے ہوئے مینو کے ساتھ آتے ہیں، جبکہ ہمارا <strong>Internet Speed Test PRO</strong> تین واضح مراحل میں Ping اور Jitter، Upload اور Download ناپتا ہے۔ ڈیٹا یونٹس کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دیکھا جا سکتا ہے۔"
  ],
  [
    "इसके साथ-साथ टूल आपकी IP Address, ISP Name, Location और Browser डिटेल्स फ़ेच करता है और राइट साइड पैनल में Download Test और Upload Test प्रोग्रेस बार्स के साथ Quality Standard (25+ Mbps HD / 50+ Mbps 4K) और Ping Status दिखाता है.",
    "इसके साथ-साथ यह उपकरण आपकी IP Address, ISP Name, Location और Browser विवरण प्राप्त करता है तथा पैनल में Download Test और Upload Test प्रगति पट्टियों के साथ Quality Standard (25+ Mbps HD / 50+ Mbps 4K) और Ping Status प्रदर्शित करता है।",
    "It also retrieves your IP address, ISP name, location, and browser info while showing real-time Download and Upload progress bars alongside Quality Standard benchmarks (25+ Mbps HD / 50+ Mbps 4K) and Ping Status.",
    "اس کے ساتھ ٹول آپ کا IP Address، ISP Name، Location اور Browser دکھاتا ہے اور Download و Upload پروگریس بارز کے ساتھ کوالٹی اور پنگ اسٹیٹس بھی واضح کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप <strong>START SPEED TEST</strong> बटन पर क्लिक करते हैं तो तीनों फ़ेज़ ऑर्डरली चलते हैं और टेस्ट पूरा होते ही रिज़ल्ट ऑटोमैटिकली Speed Test History में सेव हो जाता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप <strong>START SPEED TEST</strong> बटन पर क्लिक करते हैं तो तीनों चरण क्रमबद्ध रूप से चलते हैं और परीक्षण पूर्ण होते ही परिणाम स्वतः Speed Test History में सहेजा जाता है।",
    "Following workflow 1.1, tapping <strong>START SPEED TEST</strong> executes each phase in order and saves the completed metrics automatically to Speed Test History.",
    "ورک فلو 1.1 کے مطابق <strong>START SPEED TEST</strong> بٹن دبانے پر تینوں مراحل ترتیب سے چلتے ہیں اور ٹیسٹ مکمل ہوتے ہی نتیجہ Speed Test History میں محفوظ ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि टेस्ट डायरेक्ट आपके ब्राउज़र से चलता है, इसलिए आप किसी भी Wi-Fi, 5G/4G मोबाइल डेटा या ब्रॉडबैंड कनेक्शन को आसानी से कम्पेयर कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि परीक्षण सीधे आपके ब्राउज़र से चलता है, इसलिए आप किसी भी Wi-Fi, 5G/4G मोबाइल डेटा या ब्रॉडबैंड कनेक्शन की तुलना सरलता से कर सकते हैं।",
    "Following workflow 1.2, because tests run straight from your browser, you can easily compare Wi-Fi, 5G/4G mobile data, or broadband connections side by side.",
    "ورک فلو 1.2 کے مطابق چونکہ ٹیسٹ براہِ راست آپ کے براؤزر سے چلتا ہے، اس لیے آپ Wi-Fi، 5G/4G یا براڈبینڈ کا آسانی سے موازنہ کر سکتے ہیں۔"
  ],
  [
    "<strong>लाइव स्पीडोमीटर गेज:</strong> स्पीड के हिसाब से नीडल स्मूदली मूव करती है और मेन Mbps रीडआउट साफ़ दिखता है.",
    "<strong>लाइव स्पीडोमीटर गेज:</strong> गति के अनुसार सुई सहजता से घूमती है और मुख्य Mbps मान स्पष्ट दिखाई देता है।",
    "<strong>Live Speedometer Gauge:</strong> The gauge needle animates smoothly with a clear central Mbps readout.",
    "<strong>لائیو اسپیڈو میٹر گیج:</strong> اسپیڈ کے مطابق سوئی رواں حرکت کرتی ہے اور Mbps واضح نظر آتا ہے۔"
  ],
  [
    "<strong>Download, Upload, Ping और Jitter कार्ड्स:</strong> चारों मेन मेट्रिक्स अलग कार्ड्स और टॉप गेज स्टैट्स में दिखते हैं.",
    "<strong>Download, Upload, Ping और Jitter कार्ड:</strong> चारों मुख्य मान अलग-अलग कार्ड तथा गेज आँकड़ों में दिखाई देते हैं।",
    "<strong>Download, Upload, Ping &amp; Jitter Cards:</strong> All four metrics appear in dedicated cards as well as the top gauge summary.",
    "<strong>Download، Upload، Ping اور Jitter کارڈز:</strong> چاروں اہم قدریں الگ کارڈز اور گیج اسٹیٹس میں نظر آتی ہیں۔"
  ],
  [
    "<strong>Copy Result और Retest कंट्रोल्स:</strong> टेस्ट के बाद एक क्लिक में रिज़ल्ट कॉपी करें या Retest से दोबारा टेस्ट चलाएँ.",
    "<strong>Copy Result और Retest नियंत्रण:</strong> परीक्षण के बाद एक क्लिक में परिणाम कॉपी करें या Retest से पुनः परीक्षण करें।",
    "<strong>Copy Result &amp; Retest Controls:</strong> Copy your summary in one tap or run Retest anytime to re-check connection quality.",
    "<strong>Copy Result اور Retest کنٹرولز:</strong> ٹیسٹ کے بعد ایک کلک میں نتیجہ کاپی کریں یا Retest سے دوبارہ ٹیسٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> टेस्ट चलाने से पहले हेवी डाउनलोड्स या बैकग्राउंड स्ट्रीमिंग पॉज़ करें.",
    "<strong>जाँच सूची 1.1:</strong> परीक्षण शुरू करने से पहले बड़े डाउनलोड या बैकग्राउंड स्ट्रीमिंग रोकें।",
    "<strong>Checklist 1.1:</strong> Pause heavy downloads or background streams before starting a test for accurate results.",
    "<strong>چیک لسٹ 1.1:</strong> ٹیسٹ چلانے سے پہلے بھاری ڈاؤن لوڈز یا اسٹریمنگ روکیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> गेमिंग और वीडियो कॉल्स के लिए Ping और Jitter दोनों को ज़रूर चेक करें.",
    "<strong>जाँच सूची 1.2:</strong> गेमिंग और वीडियो कॉल के लिए Ping और Jitter दोनों की जाँच अवश्य करें।",
    "<strong>Checklist 1.2:</strong> Check both Ping and Jitter for smooth gaming and low-latency video calls.",
    "<strong>چیک لسٹ 1.2:</strong> گیمنگ اور ویڈیو کالز کے لیے Ping اور Jitter دونوں ضرور چیک کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना किसी ऐप इंस्टॉल किए डाउनलोड, अपलोड, पिंग, जिटर, कनेक्शन इन्फ़ो और हिस्ट्री एक ही टूल में मिलना इसकी सबसे बड़ी ख़ासियत है.",
    "<strong>मुख्य लाभ:</strong> बिना कोई ऐप इंस्टॉल किए डाउनलोड, अपलोड, पिंग, जिटर, कनेक्शन विवरण और इतिहास एक ही उपकरण में मिलना इसकी प्रमुख विशेषता है।",
    "<strong>Core Advantage:</strong> Getting download, upload, ping, jitter, connection info, and history without installing any app is this tool's standout advantage.",
    "<strong>بنیادی فائدہ:</strong> بغیر کسی ایپ کے ڈاؤن لوڈ، اپ لوڈ، پنگ، جٹر، کنکشن معلومات اور ہسٹری ایک ہی ٹول میں ملنا اس کی بڑی خوبی ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Internet Speed Test PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Internet Speed Test PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Internet Speed Test PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Internet Speed Test PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Speed Test History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Speed Test History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Speed Test History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Speed Test History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में नेटवर्क टेस्ट्स चलाते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में नेटवर्क परीक्षण चलाते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On during low-light testing and tap Theme (1/30) to pick your preferred theme accent.",
    "<strong>UI ٹپ:</strong> رات میں ٹیسٹ چلاتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Connection Info, लाइव प्रोग्रेस बार्स और क्वालिटी बेंचमार्क्स",
    "3. Connection Info, लाइव प्रगति पट्टियाँ और गुणवत्ता मानक",
    "3. Connection Info, Live Progress Bars, and Quality Benchmarks",
    "3. Connection Info، لائیو پروگریس بارز اور کوالٹی معیار"
  ],
  [
    "Connection Info कार्ड में आपको IP Address, ISP Name, Location और Browser की जानकारी मिलती है ताकि आपको पता चले कि आप किस नेटवर्क नोड से कनेक्ट हैं. कंटेंट काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी विज़िट कर सकते हैं.",
    "Connection Info कार्ड में आपको IP Address, ISP Name, Location और Browser की जानकारी प्राप्त होती है ताकि यह ज्ञात रहे कि आप किस नेटवर्क से जुड़े हैं। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी देखें।",
    "The Connection Info card displays your IP address, ISP name, location, and browser details so you know which network path was tested — alongside companion tools like <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a>.",
    "Connection Info کارڈ میں آپ کا IP Address، ISP Name، Location اور Browser نظر آتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "राइट साइड के पैनल में Download Test और Upload Test के अलग प्रोग्रेस बार्स चलते हैं. साथ ही 25+ Mbps HD और 50+ Mbps 4K स्ट्रीमिंग बेंचमार्क और Ping Status (गेमिंग, ब्राउज़िंग या स्ट्रीमिंग के हिसाब से) तुरंत अपडेट होता है.",
    "पैनल में Download Test और Upload Test के अलग प्रगति बार चलते हैं। साथ ही 25+ Mbps HD और 50+ Mbps 4K स्ट्रीमिंग मानक तथा Ping Status तुरंत अद्यतन होता है।",
    "Separate progress bars track Download and Upload tests in real time while displaying 25+ Mbps HD and 50+ Mbps 4K quality standards along with live Ping Status guidance.",
    "Download اور Upload کے الگ پروگریس بارز چلتے ہیں اور 25+ Mbps HD / 50+ Mbps 4K کے ساتھ پنگ اسٹیٹس بھی فوری ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ टेस्ट ख़त्म होते ही Copy Result बटन से आप एक क्लिक में अपनी डाउनलोड, अपलोड और पिंग समरी कॉपी कर सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार परीक्षण समाप्त होते ही Copy Result बटन से आप एक क्लिक में अपनी डाउनलोड, अपलोड और पिंग रिपोर्ट कॉपी कर सकते हैं।",
    "Following workflow 3.1, tapping Copy Result copies your download, upload, and ping summary to the clipboard in one click after a test finishes.",
    "ورک فلو 3.1 کے مطابق ٹیسٹ مکمل ہوتے ہی Copy Result بٹن سے آپ ایک کلک میں اپنی رپورٹ کاپی کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर राउटर रीस्टार्ट करने या Wi-Fi बदलने के बाद दोबारा चेक करना हो तो Retest बटन दबाकर तुरंत नया टेस्ट चलाया जा सकता है.",
    "कार्यप्रवाह 3.2 के अनुसार यदि राउटर रीस्टार्ट करने या Wi-Fi बदलने के बाद पुनः जाँच करनी हो तो Retest बटन दबाकर तुरंत नया परीक्षण चलाया जा सकता है।",
    "Following workflow 3.2, tap Retest whenever you switch networks or restart your router to verify fresh speed readings immediately.",
    "ورک فلو 3.2 کے مطابق راؤٹر ری اسٹارٹ کرنے یا نیٹ ورک بدلنے کے بعد Retest بٹن سے فوری نیا ٹیسٹ چلائیں۔"
  ],
  [
    "<strong>लाइव Download और Upload प्रोग्रेस बार्स:</strong> हर स्टेप का परसेंटेज और Mbps रीडआउट रियल-टाइम अपडेट होता है.",
    "<strong>लाइव Download और Upload प्रगति बार:</strong> प्रत्येक चरण की स्थिति और Mbps मान वास्तविक समय में अद्यतन होता है।",
    "<strong>Live Download &amp; Upload Progress Bars:</strong> Real-time progress bars track each test stage from waiting to completion.",
    "<strong>لائیو Download اور Upload پروگریس بارز:</strong> ہر مرحلے کی پیش رفت اور Mbps ریڈنگ فوری اپ ڈیٹ ہوتی ہے۔"
  ],
  [
    "<strong>कनेक्शन और ISP डिटेल्स:</strong> IP address, ISP, location और browser info एक ही बॉक्स में दिखती है.",
    "<strong>कनेक्शन और ISP विवरण:</strong> IP address, ISP, location और browser जानकारी एक ही बॉक्स में दिखाई देती है।",
    "<strong>Connection &amp; ISP Details:</strong> Inspect IP address, ISP provider, location, and browser details in one card.",
    "<strong>کنکشن اور ISP تفصیلات:</strong> IP address، ISP، location اور browser ایک ہی باکس میں نظر آتے ہیں۔"
  ],
  [
    "<strong>क्वालिटी और पिंग स्टेटस गाइड:</strong> HD/4K स्पीड स्टैंडर्ड और पिंग स्टेटस से कनेक्शन स्टेबिलिटी समझना आसान होता है.",
    "<strong>गुणवत्ता और पिंग स्थिति मार्गदर्शिका:</strong> HD/4K गति मानक और पिंग स्थिति से कनेक्शन की स्थिरता सरलता से समझ आती है।",
    "<strong>Quality &amp; Ping Status Guide:</strong> Clear HD/4K speed benchmarks and ping ratings help judge call, gaming, and video stability.",
    "<strong>کوالٹی اور پنگ گائیڈ:</strong> HD/4K معیار اور پنگ اسٹیٹس سے نیٹ ورک کی حالت سمجھنا آسان ہو جاتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> टेस्ट पूरा होने के बाद Copy Result से समरी कॉपी करके सपोर्ट या दोस्तों के साथ शेयर करें.",
    "<strong>जाँच सूची 3.1:</strong> परीक्षण पूर्ण होने के बाद Copy Result से रिपोर्ट कॉपी करके साझा करें।",
    "<strong>Checklist 3.1:</strong> Tap Copy Result once testing completes to share your speed summary effortlessly.",
    "<strong>چیک لسٹ 3.1:</strong> ٹیسٹ مکمل ہونے کے بعد Copy Result سے رپورٹ کاپی کر کے شیئر کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> अलग-अलग कमरों या नेटवर्क बैंड्स पर कम्पेयर करने के लिए Retest बटन का इस्तेमाल करें.",
    "<strong>जाँच सूची 3.2:</strong> विभिन्न स्थानों या नेटवर्क पर तुलना करने के लिए Retest बटन का उपयोग करें।",
    "<strong>Checklist 3.2:</strong> Use Retest across different rooms or network bands to compare signal strength.",
    "<strong>چیک لسٹ 3.2:</strong> مختلف مقامات یا نیٹ ورکس پر موازنے کے لیے Retest بٹن استعمال کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> सुबह और रात के अलग-अलग समय स्पीड टेस्ट करके अपने कनेक्शन की पीक और ऑफ़-पीक स्पीड का सही अंदाज़ा लगाएँ.",
    "<strong>सर्वोत्तम अभ्यास:</strong> दिन और रात के विभिन्न समय गति परीक्षण करके अपने कनेक्शन की वास्तविक स्थिति का आकलन करें।",
    "<strong>Best Practice:</strong> Run speed checks at different times of day to spot peak-hour slowdowns versus normal throughput.",
    "<strong>بہترین طریقہ:</strong> دن اور رات کے مختلف اوقات میں اسپیڈ ٹیسٹ کر کے نیٹ ورک کی اصل کارکردگی چیک کریں۔"
  ],
  [
    "4. Speed Test History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Speed Test History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Speed Test History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Speed Test History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "हर टेस्ट पूरा होते ही रिज़ल्ट ऑटोमैटिकली नीचे मौजूद <strong>Speed Test History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर <strong>Copy</strong>, <strong>Retest</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. HTML कोड प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "प्रत्येक परीक्षण पूर्ण होते ही परिणाम स्वतः नीचे स्थित <strong>Speed Test History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Retest</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। HTML पूर्वावलोकन के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Every completed test is saved automatically in <strong>Speed Test History</strong> below (up to 200 records), with <strong>Copy</strong>, <strong>Retest</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on each card — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "ہر ٹیسٹ مکمل ہوتے ہی نتیجہ خود بخود نیچے موجود <strong>Speed Test History</strong> باکس میں محفوظ ہو جاتا ہے جہاں <strong>Copy</strong>، <strong>Retest</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Speed Test History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Speed Test History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Speed Test History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Speed Test History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> स्पीड हिस्ट्री सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> स्पीड इतिहास खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching speed history highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> اسپیڈ ہسٹری سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Speed Test History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Speed Test History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Speed Test History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Speed Test History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी स्पीड लॉग्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण गति रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important speed logs using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم اسپیڈ ریکارڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए रिकॉर्ड्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए रिकॉर्ड्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted records individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے ریکارڈز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि स्पीड हिस्ट्री ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि स्पीड इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since speed history is saved in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ اسپیڈ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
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
    "<strong>Locked Responsive Alignment:</strong> Even with wide gauges or long text, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے متن کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, गेज और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, गेज और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, gauge, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، گیج اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Internet Speed Test PRO</strong> हर इंटरनेट यूज़र, गेमर, स्ट्रीमर और रिमोट वर्कर के लिए एक भरोसेमंद डेली स्पीड टेस्ट स्टूडियो है. अपनी स्पीड टेस्ट करें, रिज़ल्ट कॉपी करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Internet Speed Test PRO</strong> प्रत्येक इंटरनेट उपयोगकर्ता, गेमर, स्ट्रीमर और रिमोट वर्कर के लिए एक विश्वसनीय दैनिक गति परीक्षण स्टूडियो है। अपनी गति जाँचें, परिणाम कॉपी करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Internet Speed Test PRO</strong> is a dependable daily speed testing studio for everyday users, gamers, streamers, and remote workers — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Internet Speed Test PRO</strong> ہر صارف، گیمر اور اسٹریمر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन स्पीड टेस्ट सूट:</strong> गेज, डाउनलोड/अपलोड बार्स, पिंग/जिटर, IP इन्फ़ो, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन गति परीक्षण सूट:</strong> गेज, डाउनलोड/अपलोड बार, पिंग/जिटर, IP विवरण, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Speed Test Suite:</strong> Speedometer gauge, progress bars, ping/jitter metrics, IP info, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون اسپیڈ ٹیسٹ سوٹ:</strong> گیج، ڈاؤن لوڈ/اپ لوڈ بارز، پنگ/جٹر، IP معلومات، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> टेस्ट पूरा होने के बाद डाउनलोड, अपलोड और पिंग वैल्यूज़ वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> परीक्षण पूर्ण होने के बाद डाउनलोड, अपलोड और पिंग मानों की पुष्टि करें।",
    "<strong>Checklist 6.1:</strong> Verify download, upload, and ping values once the speed test completes.",
    "<strong>چیک لسٹ 6.1:</strong> ٹیسٹ مکمل ہونے کے بعد ڈاؤن لوڈ، اپ لوڈ اور پنگ قدریں چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी स्पीड लॉग्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण गति रिकॉर्ड्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important speed logs using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم اسپیڈ ریکارڈز کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा सही नेटवर्क कंडीशन में स्पीड टेस्ट चलाएँ और अपनी स्पीड हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव उचित नेटवर्क स्थिति में गति परीक्षण चलाएँ और अपने गति इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Run speed checks under clear network conditions and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ درست نیٹ ورک حالت میں اسپیڈ ٹیسٹ چلائیں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_speedtest_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_speedtest_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_speedtest_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_speedtest_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Speed Test History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Speed Test History!");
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
          a.download = "speedtest_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_SpeedTest_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Speed Test History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_SpeedTest_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Internet Speed Test PRO",
          backupType: "Speed Test History",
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
            alert("Speed Test History backup successfully imported and restored!");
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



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
  try { idx = parseInt(localStorage.getItem("israr_stdbtn_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_stdbtn_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_stdbtn_theme_idx", String(idx)); localStorage.setItem("israr_stdbtn_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_stdbtn_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_stdbtn_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. STANDARD CSS BUTTONS PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initStandardCssButtonsTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStandardCssButtonsTool);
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
      if (typeof window.renderHistoryList === "function") window.renderHistoryList();
    } catch (e) {}
  }

  const allUniqueButtons = [
    { credits: "AI Design", css: ".button-{index}{background:#0d1a2e;color:#5a9cff;border:2px solid #5a9cff;padding:1em 2em;border-radius:8px;font-weight:bold;transition:all .3s ease}.button-{index}:hover{box-shadow:0 0 15px #5a9cff,inset 0 0 10px #5a9cff;color:white;text-shadow:0 0 10px white;}" },
    { credits: "AI Design", css: ".button-{index}{background:#1e001e;color:#ff00ff;border:2px solid #ff00ff;padding:1em 2em;border-radius:8px;font-weight:bold;transition:all .3s ease}.button-{index}:hover{box-shadow:0 0 20px #ff00ff,0 0 30px #ff00ff;text-shadow:0 0 10px #fff;}" },
    { credits: "AI Design", css: ".button-{index}{background:#e74c3c;color:white;border:none;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 5px 0 #c0392b;transition:all .2s ease}.button-{index}:active{transform:translateY(5px);box-shadow:0 0 0 #c0392b;}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(145deg,#ffd700,#f0c000);color:#333;border:none;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 4px 10px rgba(0,0,0,.2);transition:all .3s ease}.button-{index}:hover{transform:translateY(-2px);box-shadow:0 6px 15px rgba(0,0,0,.3);}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(45deg,#ff8c00,#e83e8c,#6f42c1);color:white;border:none;padding:1em 2em;border-radius:50px;font-weight:bold;transition:all .3s ease}.button-{index}:hover{transform:scale(1.05);}" },
    { credits: "AI Design", css: ".button-{index}{background:#003c46;color:#29d9d5;border:2px solid #29d9d5;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 0 15px #29d9d5;transition:all .3s ease}.button-{index}:hover{color:white;text-shadow:0 0 10px white;}" },
    { credits: "AI Design", css: ".button-{index}{background:#f0f0f0;color:#333;border:none;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 3px 0 #ccc;transition:all .2s ease}.button-{index}:active{transform:translateY(3px);box-shadow:none;}" },
    { credits: "AI Design", css: ".button-{index}{background:#3882F6;color:white;border:none;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 10px 20px rgba(0,0,0,.2);transition:all .3s ease}.button-{index}:hover{transform:translateY(-5px);box-shadow:0 15px 25px rgba(0,0,0,.3);}" },
    { credits: "AI Design", css: ".button-{index}{background:#333;color:#3882F6;border:2px solid #3882F6;padding:1em 2em;border-radius:8px;font-weight:bold;box-shadow:0 0 10px #3882F6;transition:all .3s ease}.button-{index}:hover{box-shadow:0 0 20px #3882F6;}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(90deg,red,orange,yellow,green,blue,indigo,violet);color:white;border:none;padding:1em 2em;border-radius:8px;font-weight:bold;background-size:200% 200%;animation:rainbow-{index} 3s linear infinite}@keyframes rainbow-{index}{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}" },
    { credits: "AI Design", css: ".button-{index}{background:black;color:white;border:2px solid white;padding:1em 2em;border-radius:8px;font-weight:bold;transition:all .3s ease}.button-{index}:hover{box-shadow:0 0 15px white;}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to top,#d90429,#ef233c);color:white;border:none;padding:1em 2em;border-radius:50px;font-weight:bold;box-shadow:0 4px 8px rgba(0,0,0,.3)}" },
    { credits: "AI Design", css: ".button-{index}{background:#343a40;color:#f8f9fa;border:none;padding:1em 2em;border-radius:50px;box-shadow:0 8px 15px rgba(0,0,0,.3);transition:all .3s}.button-{index}:hover{transform:translateY(-3px)}" },
    { credits: "AI Design", css: ".button-{index}{background:#121212;color:#a020f0;border:2px solid #a020f0;padding:1em 2em;border-radius:8px;box-shadow:0 0 10px #a020f0;transition:all .3s}.button-{index}:hover{background:#a020f0;color:#121212}" },
    { credits: "AI Design", css: ".button-{index}{background:#f0f2f5;color:#555;border:none;padding:1em 2em;border-radius:8px;box-shadow:inset 2px 2px 5px #babecc,inset -5px -5px 10px #fff}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(45deg,#0ff,#f0f);color:white;border:none;padding:1em 2em;border-radius:50px;font-weight:bold}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to right,#39ff14,#0ff);color:#111;border:none;padding:1em 2em;border-radius:8px;font-weight:bold}" },
    { credits: "AI Design", css: ".button-{index}{background:#ff9a00;color:white;border:none;padding:1em 2em;border-radius:8px;box-shadow:0 0 10px #ff9a00,0 0 20px #ff9a00}" },
    { credits: "AI Design", css: ".button-{index}{background:transparent;color:#3882F6;border:3px solid #3882F6;padding:1em 2em;border-radius:8px;box-shadow:0 0 15px #3882F6}" },
    { credits: "AI Design", css: ".button-{index}{background:#495057;color:white;border:none;padding:1em 2em;border-radius:8px;box-shadow:0 6px 0 #212529}.button-{index}:active{transform:translateY(6px);box-shadow:none}" },
    { credits: "AI Design", css: ".button-{index}{background:black;color:#ffd700;border:2px solid #ffd700;padding:1em 2em;border-radius:8px;transition:all .3s}.button-{index}:hover{background:#ffd700;color:black}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(180deg,#ff8a00,#e52e71);color:white;border:none;padding:1em 2em;border-radius:8px;font-weight:bold}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to right,#f7ff00,#db36a4);color:#111;border:none;padding:1em 2em;border-radius:8px;box-shadow:0 0 20px rgba(219,54,164,.5)}" },
    { credits: "AI Design", css: ".button-{index}{background:#00f;color:white;border:2px solid #00f;padding:1em 2em;border-radius:8px;box-shadow:0 0 10px #00f;animation:pulse-blue-{index} 2s infinite}@keyframes pulse-blue-{index}{0%{box-shadow:0 0 10px #00f}50%{box-shadow:0 0 25px #00f}100%{box-shadow:0 0 10px #00f}}" },
    { credits: "AI Design", css: ".button-{index}{background:transparent;color:#3882F6;border:2px solid #3882F6;padding:1em 2em;border-radius:8px;transition:all .3s}.button-{index}:hover{background:#3882F6;color:white}" },
    { credits: "AI Design", css: ".button-{index}{background:#0d1117;color:#58a6ff;border:2px solid #58a6ff;padding:1em 2em;border-radius:8px;box-shadow:0 0 15px #58a6ff}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to top,#ff0084,#ff4d4d);color:white;border:none;padding:1em 2em;border-radius:50px}" },
    { credits: "AI Design", css: ".button-{index}{background:#212121;color:white;border:none;padding:1em 2em;border-radius:8px;box-shadow:0 10px 25px rgba(0,0,0,.5)}" },
    { credits: "AI Design", css: ".button-{index}{background:transparent;color:#0f0;border:1px solid #0f0;padding:1em 2em;border-radius:0;box-shadow:0 0 5px #0f0,inset 0 0 5px #0f0;text-shadow:0 0 5px #0f0}" },
    { credits: "AI Design", css: ".button-{index}{background:#ffc107;color:#111;border:2px solid #111;padding:1em 2em;border-radius:0;font-weight:bold;box-shadow:5px 5px 0 #111}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to right,#ff416c,#ff4b2b);color:white;border:none;padding:1em 2em;border-radius:8px;box-shadow:0 0 10px #ff416c}" },
    { credits: "AI Design", css: ".button-{index}{background:#121212;color:#ff00e6;border:2px solid #ff00e6;padding:1em 2em;border-radius:8px;box-shadow:0 0 15px #ff00e6}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(45deg,#1d2b64,#f8cdda);color:white;border:none;padding:1em 2em;border-radius:8px}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(90deg,#ff5f6d,#ffc371);color:white;border:none;padding:1em 2em;border-radius:8px;background-size:200%;transition:background-position .5s}.button-{index}:hover{background-position:right center}" },
    { credits: "AI Design", css: ".button-{index}{background:linear-gradient(to right,#c33764,#1d2671);color:white;border:none;padding:1em 2em;border-radius:8px}" },
    { credits: "AI Design", css: ".button-{index}{background:#000;color:#0ff;border:2px solid #0ff;padding:1em 2em;border-radius:0;box-shadow:0 0 10px #0ff;font-family:monospace}" },
  ];

  // Generate more unique buttons (total ~200)
  // Premium styles inspired by popular CSS button galleries (liquid, 3D, outline)
  const premiumButtons = [
    { credits: "Liquid Style", css: ".button-{index}{position:relative;overflow:hidden;background:#111;color:#fff;border:none;padding:1em 2.2em;border-radius:50px;font-weight:700;z-index:1}.button-{index}::before{content:'';position:absolute;left:50%;top:120%;width:180%;height:180%;background:#8BC34A;border-radius:40%;transform:translate(-50%,0) rotate(0);animation:liq-{index} 6s linear infinite;z-index:-1}.button-{index}::after{content:'';position:absolute;left:50%;top:120%;width:180%;height:180%;background:#689F38;border-radius:42%;opacity:.7;transform:translate(-50%,0) rotate(0);animation:liq-{index} 8s linear infinite reverse;z-index:-1}@keyframes liq-{index}{0%{transform:translate(-50%,0) rotate(0)}100%{transform:translate(-50%,-80%) rotate(360deg)}}" },
    { credits: "Liquid Style", css: ".button-{index}{position:relative;overflow:hidden;background:#0d1b2a;color:#fff;border:none;padding:1em 2.2em;border-radius:50px;font-weight:700;z-index:1}.button-{index}::before{content:'';position:absolute;left:50%;top:120%;width:180%;height:180%;background:#00bcd4;border-radius:40%;transform:translate(-50%,0);animation:liq2-{index} 5s linear infinite;z-index:-1}.button-{index}::after{content:'';position:absolute;left:50%;top:125%;width:170%;height:170%;background:#0288d1;border-radius:45%;opacity:.65;animation:liq2-{index} 7s linear infinite reverse;z-index:-1}@keyframes liq2-{index}{0%{transform:translate(-50%,0) rotate(0)}100%{transform:translate(-50%,-85%) rotate(360deg)}}" },
    { credits: "Liquid Style", css: ".button-{index}{position:relative;overflow:hidden;background:#1a001a;color:#fff;border:none;padding:1em 2.2em;border-radius:50px;font-weight:700;z-index:1}.button-{index}::before{content:'';position:absolute;left:50%;top:120%;width:190%;height:190%;background:#e91e63;border-radius:40%;animation:liq3-{index} 6s linear infinite;z-index:-1}.button-{index}::after{content:'';position:absolute;left:50%;top:125%;width:180%;height:180%;background:#9c27b0;border-radius:42%;opacity:.7;animation:liq3-{index} 9s linear infinite reverse;z-index:-1}@keyframes liq3-{index}{0%{transform:translate(-50%,0) rotate(0)}100%{transform:translate(-50%,-80%) rotate(360deg)}}" },
    { credits: "3D Button", css: ".button-{index}{background:#9c27b0;color:#fff;border:none;padding:1em 2em;border-radius:12px;font-weight:700;box-shadow:0 8px 0 #6a1b9a,0 12px 18px rgba(0,0,0,.25);transition:all .15s}.button-{index}:active{transform:translateY(6px);box-shadow:0 2px 0 #6a1b9a,0 4px 8px rgba(0,0,0,.2)}" },
    { credits: "3D Button", css: ".button-{index}{background:#ffc107;color:#333;border:none;padding:1em 2em;border-radius:8px;font-weight:700;transform:perspective(600px) rotateX(12deg);box-shadow:0 10px 0 #f57f17,0 14px 20px rgba(0,0,0,.25);transition:.2s}.button-{index}:hover{transform:perspective(600px) rotateX(0);box-shadow:0 6px 0 #f57f17,0 10px 16px rgba(0,0,0,.2)}" },
    { credits: "3D Button", css: ".button-{index}{background:#f5f5f5;color:#333;border:none;padding:1em 2em;border-radius:12px;font-weight:700;box-shadow:0 6px 0 #bdbdbd,0 10px 16px rgba(0,0,0,.15);transition:.15s}.button-{index}:active{transform:translateY(5px);box-shadow:0 1px 0 #bdbdbd}" },
    { credits: "3D Button", css: ".button-{index}{background:linear-gradient(180deg,#66bb6a,#43a047);color:#fff;border:none;padding:1em 2em;border-radius:10px;font-weight:700;box-shadow:0 8px 0 #2e7d32,inset 0 1px 0 rgba(255,255,255,.3);transition:.15s}.button-{index}:active{transform:translateY(6px);box-shadow:0 2px 0 #2e7d32}" },
    { credits: "3D Button", css: ".button-{index}{background:#2196f3;color:#fff;border:none;padding:1em 2em;border-radius:8px;font-weight:700;box-shadow:6px 6px 0 #0d47a1;transition:.2s}.button-{index}:hover{transform:translate(3px,3px);box-shadow:3px 3px 0 #0d47a1}.button-{index}:active{transform:translate(6px,6px);box-shadow:0 0 0 #0d47a1}" },
    { credits: "Hover Outline", css: ".button-{index}{background:transparent;color:#1976d2;border:2px solid #1976d2;padding:1em 2em;border-radius:8px;font-weight:700;position:relative;overflow:hidden;z-index:1;transition:color .3s}.button-{index}::before{content:'';position:absolute;inset:0;background:#1976d2;transform:scaleX(0);transform-origin:left;transition:transform .35s ease;z-index:-1}.button-{index}:hover{color:#fff}.button-{index}:hover::before{transform:scaleX(1)}" },
    { credits: "Hover Outline", css: ".button-{index}{background:transparent;color:#111;border:2px solid #111;padding:1em 2em;border-radius:6px;font-weight:700;position:relative;z-index:1;transition:color .3s}.button-{index}::before{content:'';position:absolute;inset:0;background:#111;transform:scaleY(0);transform-origin:bottom;transition:transform .3s ease;z-index:-1}.button-{index}:hover{color:#fff}.button-{index}:hover::before{transform:scaleY(1)}" },
    { credits: "Hover Outline", css: ".button-{index}{background:#fff;color:#e91e63;border:2px solid #e91e63;padding:1em 2em;border-radius:50px;font-weight:700;box-shadow:0 0 0 0 #e91e6333;transition:all .3s}.button-{index}:hover{background:#e91e63;color:#fff;box-shadow:0 0 0 8px #e91e6322}" },
    { credits: "Soft 3D", css: ".button-{index}{background:#e0e5ec;color:#555;border:none;padding:1em 2em;border-radius:12px;font-weight:700;box-shadow:6px 6px 12px #a3b1c6,-6px -6px 12px #fff;transition:.25s}.button-{index}:active{box-shadow:inset 4px 4px 8px #a3b1c6,inset -4px -4px 8px #fff}" },
    { credits: "Soft 3D", css: ".button-{index}{background:#1e1e2e;color:#cdd6f4;border:none;padding:1em 2em;border-radius:14px;font-weight:700;box-shadow:5px 5px 12px #111,-3px -3px 10px #2a2a3d;transition:.25s}.button-{index}:hover{box-shadow:inset 3px 3px 8px #111,inset -2px -2px 6px #2a2a3d}" },
    { credits: "Split Plus", css: ".button-{index}{display:inline-flex;align-items:center;gap:0;background:#8BC34A;color:#fff;border:none;padding:0;border-radius:10px;font-weight:700;overflow:hidden}.button-{index} span,.button-{index}{padding:1em 1.4em}.button-{index}::after{content:'+';display:inline-flex;align-items:center;justify-content:center;background:#7CB342;padding:1em 1em;font-size:1.2em;font-weight:700}" },
    { credits: "Background Blur", css: ".button-{index}{background:linear-gradient(120deg,#f093fb,#f5576c,#4facfe);background-size:200% 200%;color:#fff;border:none;padding:1em 2em;border-radius:14px;font-weight:700;animation:bgmove-{index} 4s ease infinite;box-shadow:0 8px 24px rgba(0,0,0,.2)}@keyframes bgmove-{index}{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}" },
    { credits: "Disabled Style", css: ".button-{index}{background:#1565c0;color:#fff;border:none;padding:1em 2em;border-radius:8px;font-weight:700;opacity:.55;cursor:not-allowed;box-shadow:none}" },
    { credits: "Hover Animated", css: ".button-{index}{background:#fff;color:#333;border:2px solid #333;padding:1em 2em;border-radius:8px;font-weight:700;position:relative;transition:all .3s}.button-{index}:hover{letter-spacing:2px;background:#333;color:#fff}" },
    { credits: "Hover Animated", css: ".button-{index}{background:transparent;color:#2196f3;border:2px solid #2196f3;padding:1em 2em;border-radius:8px;font-weight:700;transition:all .35s}.button-{index}:hover{background:#2196f3;color:#fff;letter-spacing:1.5px;box-shadow:0 8px 20px #2196f355}" },
    { credits: "Glass", css: ".button-{index}{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.35);padding:1em 2em;border-radius:14px;font-weight:700;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:0 8px 24px rgba(0,0,0,.2);transition:.3s}.button-{index}:hover{background:rgba(255,255,255,.22);transform:translateY(-2px)}" },
    { credits: "Shine Sweep", css: ".button-{index}{position:relative;overflow:hidden;background:#ff5722;color:#fff;border:none;padding:1em 2em;border-radius:8px;font-weight:700}.button-{index}::after{content:'';position:absolute;top:0;left:-100%;width:60%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-20deg);animation:shine-{index} 2.5s infinite}@keyframes shine-{index}{0%{left:-100%}40%,100%{left:120%}}" }
  ];
  premiumButtons.forEach(b => allUniqueButtons.push(b));

  for (let k = 0; k < 165; k++) {
    const h1 = Math.floor(Math.random() * 360);
    const h2 = (h1 + 30 + Math.floor(Math.random() * 90)) % 360;
    const radius = [6, 8, 12, 16, 24, 50][k % 6];
    const t = k % 5;
    let css = "";
    if (t === 0) {
      css = `.button-{index}{background:linear-gradient(45deg,hsl(${h1},75%,50%),hsl(${h2},70%,45%));color:#fff;border:none;padding:1em 2em;border-radius:${radius}px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,.2);transition:.3s}.button-{index}:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.3)}`;
    } else if (t === 1) {
      css = `.button-{index}{background:hsl(${h1},70%,45%);color:#fff;border:2px solid hsl(${h1},70%,30%);padding:1em 2em;border-radius:${radius}px;font-weight:700;box-shadow:0 0 12px hsl(${h1},70%,45%);transition:.3s}.button-{index}:hover{box-shadow:0 0 22px hsl(${h1},70%,55%)}`;
    } else if (t === 2) {
      css = `.button-{index}{position:relative;overflow:hidden;background:linear-gradient(135deg,hsl(${h1},88%,52%),hsl(${h2},86%,46%));color:#fff;border:2px solid hsl(${h2},92%,65%);padding:1em 2em;border-radius:${radius}px;font-weight:800;box-shadow:0 5px 0 hsl(${h2},80%,26%),0 0 16px hsl(${h1},90%,55%)88,inset 0 2px 3px rgba(255,255,255,0.45);animation:shine3dA-{index} 2.6s ease-in-out infinite;transition:.2s}.button-{index}::after{content:'';position:absolute;top:-20%;left:-80%;width:50%;height:140%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.65),transparent);transform:skewX(-20deg);animation:sweep3dA-{index} 2.6s infinite;pointer-events:none}.button-{index}:active{transform:translateY(4px);box-shadow:0 1px 0 hsl(${h2},80%,26%)}@keyframes shine3dA-{index}{0%,100%{filter:brightness(1)}50%{filter:brightness(1.16)}}@keyframes sweep3dA-{index}{0%{left:-80%}55%,100%{left:135%}}`;
    } else if (t === 3) {
      css = `.button-{index}{background:linear-gradient(135deg,hsl(${h1},82%,55%),hsl(${h2},78%,42%));color:#fff;border:1.5px solid rgba(255,255,255,0.35);padding:1em 2.2em;border-radius:${radius}px;font-weight:800;box-shadow:0 6px 0 hsl(${h2},72%,26%),0 0 14px hsl(${h1},85%,55%)66,inset 0 2px 2px rgba(255,255,255,0.4);transition:.15s}.button-{index}:hover{transform:translateY(-2px);box-shadow:0 8px 0 hsl(${h2},72%,26%),0 0 22px hsl(${h2},90%,60%)}.button-{index}:active{transform:translateY(4px);box-shadow:0 1px 0 hsl(${h2},72%,26%)}`;
    } else {
      css = `.button-{index}{position:relative;overflow:hidden;background:linear-gradient(125deg,hsl(${h2},86%,48%),hsl(${h1},90%,54%));color:#fff;border:2px solid hsl(${h1},90%,68%);padding:1em 2em;border-radius:${radius}px;font-weight:800;box-shadow:0 5px 0 hsl(${h1},78%,26%),0 0 18px hsl(${h2},88%,55%)77,inset 0 2px 3px rgba(255,255,255,0.42);animation:shine3dB-{index} 3s ease-in-out infinite;transition:.2s}.button-{index}:hover{transform:translateY(-2px)}@keyframes shine3dB-{index}{0%,100%{box-shadow:0 5px 0 hsl(${h1},78%,26%),0 0 14px hsl(${h2},88%,55%)66}50%{box-shadow:0 5px 0 hsl(${h1},78%,26%),0 0 26px hsl(${h1},92%,62%)}}`;
    }
    allUniqueButtons.push({ credits: "AI Design", css });
  }

  // Keep all original 221 buttons untouched above, and add 279 distinct buttons (222 to 500)
  // with varied 3D depth, folded/angled corners, traveling border outlines & distinct animations
  var cornerShapes = [
    "24px 4px 24px 4px",
    "4px 24px 4px 24px",
    "28px 28px 4px 4px",
    "4px 4px 28px 28px",
    "28px 4px 4px 28px",
    "4px 28px 28px 4px",
    "30px 6px 14px 22px",
    "6px 30px 22px 14px",
    "50px 10px 50px 10px",
    "10px 50px 10px 50px",
    "20px 6px 20px 26px",
    "6px 20px 26px 20px"
  ];
  var styleLabels = ["3D Lift", "Border Run", "Fold Corner", "Glow Frame", "Shimmer 3D"];

  for (var addIdx = 0; addIdx < 279; addIdx++) {
    var numLabel = 222 + addIdx;
    var h1 = (addIdx * 31 + 12) % 360;
    var h2 = (h1 + 52 + (addIdx % 40)) % 360;
    var h3 = (h2 + 64 + ((addIdx * 2) % 45)) % 360;

    var c1 = "hsl(" + h1 + ", 90%, 54%)";
    var c2 = "hsl(" + h2 + ", 88%, 50%)";
    var c3 = "hsl(" + h3 + ", 92%, 56%)";
    var cBase = "hsl(" + h1 + ", 84%, 25%)";
    var cEdge = "hsl(" + h2 + ", 82%, 28%)";

    var rad = cornerShapes[addIdx % cornerShapes.length];
    var dur = (1.7 + ((addIdx % 11) * 0.24)).toFixed(2) + "s";
    var deg = (addIdx * 21) % 360;
    var vType = addIdx % 5;
    var bCss = "";

    if (vType === 0) {
      // 3D raised button with asymmetric corners & layered bottom/glow shadow
      var dOff = 4 + (addIdx % 4);
      bCss =
        ".button-{index}{position:relative;background:linear-gradient(135deg," + c1 + "," + c2 + "," + c3 + ");color:#ffffff;border:1px solid rgba(255,255,255,0.35);padding:0.88em 1.9em;border-radius:" + rad + ";font-weight:800;box-shadow:0 " + dOff + "px 0 " + cBase + ",0 " + (dOff + 8) + "px 18px " + c2 + "66;transition:transform .16s ease,box-shadow .16s ease}" +
        ".button-{index}:hover{transform:translateY(-2px);box-shadow:0 " + (dOff + 2) + "px 0 " + cBase + ",0 0 22px " + c3 + "99}" +
        ".button-{index}:active{transform:translateY(" + dOff + "px);box-shadow:0 1px 0 " + cBase + "}";
    } else if (vType === 1) {
      // Border-hugging traveling multi-color outline along the button border
      var bW = 2 + (addIdx % 2);
      bCss =
        ".button-{index}{position:relative;z-index:1;background:linear-gradient(145deg,#080a14,#13182e);color:#ffffff;border:" + bW + "px solid transparent;padding:0.88em 1.9em;border-radius:" + rad + ";font-weight:800;box-shadow:0 0 12px " + c1 + "55;transition:transform .2s ease}" +
        ".button-{index}::before{content:'';position:absolute;inset:-" + bW + "px;border-radius:inherit;padding:" + bW + "px;background:conic-gradient(from " + deg + "deg," + c1 + "," + c2 + "," + c3 + "," + c1 + ");-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;animation:outTravel-{index} " + dur + " linear infinite}" +
        ".button-{index}:hover{transform:translateY(-2px)}" +
        "@keyframes outTravel-{index}{0%{filter:hue-rotate(0deg)}100%{filter:hue-rotate(360deg)}}";
    } else if (vType === 2) {
      // Folded / slanted edge design with 3D border & glow
      var sAngle = ((addIdx % 2 === 0 ? 1 : -1) * (5 + (addIdx % 6))).toFixed(1);
      bCss =
        ".button-{index}{position:relative;background:linear-gradient(" + deg + "deg," + c2 + "," + c1 + ");color:#ffffff;border:2px solid " + c3 + ";padding:0.88em 1.9em;border-radius:" + rad + ";font-weight:800;box-shadow:4px 5px 0 " + cEdge + ",0 0 14px " + c2 + "66;transition:transform .2s ease}" +
        ".button-{index}:hover{transform:skewX(" + sAngle + "deg) translateY(-2px);box-shadow:5px 7px 0 " + cEdge + ",0 0 22px " + c3 + "}";
    } else if (vType === 3) {
      // Animated glowing border + smooth scale/glow pulse
      var sc = (1.02 + ((addIdx % 4) * 0.012)).toFixed(3);
      bCss =
        ".button-{index}{position:relative;background:linear-gradient(135deg,#0c0f1d," + cBase + ");color:#ffffff;border:2px solid " + c1 + ";padding:0.88em 1.9em;border-radius:" + rad + ";font-weight:800;box-shadow:0 0 10px " + c1 + "77,inset 0 0 8px " + c2 + "33;animation:glowEdge-{index} " + dur + " ease-in-out infinite}" +
        "@keyframes glowEdge-{index}{0%,100%{transform:scale(1);border-color:" + c1 + ";box-shadow:0 0 10px " + c1 + "77}50%{transform:scale(" + sc + ");border-color:" + c3 + ";box-shadow:0 0 22px " + c3 + ",0 0 32px " + c2 + "77}}";
    } else {
      // Shimmer beam across gradient + 3D base
      var sk = -18 - (addIdx % 12);
      bCss =
        ".button-{index}{position:relative;overflow:hidden;background:linear-gradient(120deg," + c1 + "," + c2 + "," + c3 + ");color:#ffffff;border:1px solid rgba(255,255,255,0.3);padding:0.88em 1.9em;border-radius:" + rad + ";font-weight:800;box-shadow:0 4px 0 " + cBase + ",0 0 16px " + c3 + "66;transition:transform .2s ease}" +
        ".button-{index}::after{content:'';position:absolute;top:-25%;left:-80%;width:50%;height:150%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.72),transparent);transform:skewX(" + sk + "deg);pointer-events:none;animation:shimPass-{index} " + dur + " ease-in-out infinite}" +
        ".button-{index}:hover{transform:translateY(-2px)}" +
        "@keyframes shimPass-{index}{0%{left:-80%}60%,100%{left:135%}}";
    }

    allUniqueButtons.push({ credits: styleLabels[vType] + " #" + numLabel, css: bCss });
  }

  var CLICK_ANIMS = (function() {
    var list = [
      { name: "None Anim", kf: null }
    ];
    var vipPal = [
      "#00f5ff","#ff00e6","#39ff14","#ff9a00","#3882f6",
      "#ffd700","#a855f7","#ec4899","#14b8a6","#f43f5e",
      "#84cc16","#6366f1","#f97316","#06b6d4","#e879f9"
    ];

    // 1..25: Unique Gradient & Color Waves inside button
    for (var i = 1; i <= 25; i++) {
      var ca = vipPal[i % vipPal.length];
      var cb = vipPal[(i + 3) % vipPal.length];
      var cc = vipPal[(i + 7) % vipPal.length];
      var deg = (i * 15) % 360;
      var sz = 160 + ((i * 12) % 140);
      var kfA =
        "0%{background-image:linear-gradient(" + deg + "deg," + ca + "," + cb + "," + cc + ");background-size:" + sz + "% " + sz + "%;background-position:0% 50%;}" +
        "50%{background-image:linear-gradient(" + ((deg + 90) % 360) + "deg," + cb + "," + cc + "," + ca + ");background-size:" + (sz + 40) + "% " + (sz + 40) + "%;background-position:100% 50%;}" +
        "100%{background-image:linear-gradient(" + deg + "deg," + ca + "," + cb + "," + cc + ");background-size:" + sz + "% " + sz + "%;background-position:0% 50%;}";
      list.push({ name: "VIP Color Wave " + i, kf: kfA });
    }

    // 26..50: Unique Inner Bubbles & Micro Particles
    for (var j = 26; j <= 50; j++) {
      var bCol = vipPal[j % vipPal.length];
      var bRad = 1.5 + ((j % 4) * 0.6);
      var bSp = 8 + (j % 12);
      var bDirX = (j % 2 === 0 ? 1 : -1) * (2 + (j % 6));
      var bDirY = -4 - (j % 8);
      var kfB =
        "0%{background-image:radial-gradient(" + bCol + "99 " + bRad + "px,transparent " + (bRad + 0.8) + "px);background-size:" + bSp + "px " + (bSp + 2) + "px;background-position:0px 0px;}" +
        "100%{background-image:radial-gradient(" + bCol + "99 " + bRad + "px,transparent " + (bRad + 0.8) + "px);background-size:" + bSp + "px " + (bSp + 2) + "px;background-position:" + bDirX + "px " + bDirY + "px;}";
      list.push({ name: "VIP Bubble Stream " + (j - 25), kf: kfB });
    }

    // 51..75: Unique Real Rain Streaks & Shimmer Lines
    for (var r = 51; r <= 75; r++) {
      var rAng = 98 + (r % 22);
      var rGap = 7 + (r % 11);
      var rLen = 12 + ((r * 3) % 24);
      var rDriftX = -3 - (r % 8);
      var rDriftY = rLen;
      var kfR =
        "0%{background-image:repeating-linear-gradient(" + rAng + "deg,rgba(224,242,254,0.45) 0px,rgba(224,242,254,0.45) 1.2px,transparent 1.2px,transparent " + rGap + "px);background-size:100% " + rLen + "px;background-position:0px 0px;}" +
        "100%{background-image:repeating-linear-gradient(" + rAng + "deg,rgba(224,242,254,0.45) 0px,rgba(224,242,254,0.45) 1.2px,transparent 1.2px,transparent " + rGap + "px);background-size:100% " + rLen + "px;background-position:" + rDriftX + "px " + rDriftY + "px;}";
      list.push({ name: "VIP Rain Shower " + (r - 50), kf: kfR });
    }

    // 76..100: Unique Bijli Spark, Elastic & Smooth Motion Effects (each distinct)
    var motionBuilders = [
      function(k, n) { return "@keyframes " + k + "{0%,100%{transform:translateY(0)}50%{transform:translateY(-" + (2 + (n % 5)) + "px)}}"; },
      function(k, n) { return "@keyframes " + k + "{0%,100%{transform:translateX(0)}50%{transform:translateX(" + ((n % 2 === 0 ? 1 : -1) * (2 + (n % 5))) + "px)}}"; },
      function(k, n) { var s = (1.02 + ((n % 5) * 0.015)).toFixed(3); return "@keyframes " + k + "{0%,100%{transform:scale(1)}50%{transform:scale(" + s + ")}}"; },
      function(k, n) { var rot = ((n % 2 === 0 ? 1 : -1) * (1 + (n % 4))).toFixed(1); return "@keyframes " + k + "{0%,100%{transform:rotate(0deg)}50%{transform:rotate(" + rot + "deg)}}"; },
      function(k, n) { var ls = (0.5 + ((n % 4) * 0.5)).toFixed(1); return "@keyframes " + k + "{0%,100%{letter-spacing:0px}50%{letter-spacing:" + ls + "px}}"; }
    ];
    var mTitles = ["VIP Float","VIP Glide","VIP Zoom","VIP Tilt","VIP Spacing"];
    for (var m = 76; m <= 100; m++) {
      var mbIdx = (m - 76) % motionBuilders.length;
      var bColM = vipPal[m % vipPal.length];
      var kfM =
        motionBuilders[mbIdx]("mSub" + m, m) +
        "@keyframes " + ("vipAnim" + m) + "{0%{filter:brightness(1);}25%{filter:brightness(" + (1.12 + (m % 4) * 0.06).toFixed(2) + ") drop-shadow(0 0 6px " + bColM + "88);}50%{filter:brightness(1);}75%{filter:brightness(" + (1.18 + (m % 3) * 0.06).toFixed(2) + ") drop-shadow(0 0 10px " + bColM + "aa);}100%{filter:brightness(1);}}";
      // Combine transform/letter-spacing with brightness in a single keyframe so both work together seamlessly
      var rawInner = kfM.replace(/@keyframes mSub\d+\{/, "").replace(/\}@keyframes vipAnim\d+\{/, ";").replace(/\}$/, "");
      var parts = rawInner.split(";");
      var p0 = parts[0] || "0%{transform:none}";
      var p50 = parts[1] || "50%{transform:none}";
      var p100 = parts[2] || "100%{transform:none}";
      var b0 = (parts[3] || "0%{filter:none}").replace(/^\d+%/, "");
      var b25 = (parts[4] || "25%{filter:none}").replace(/^\d+%/, "");
      var b50 = (parts[5] || "50%{filter:none}").replace(/^\d+%/, "");
      var b75 = (parts[6] || "75%{filter:none}").replace(/^\d+%/, "");
      var b100 = (parts[7] || "100%{filter:none}").replace(/^\d+%/, "");
      function mergePct(pctRule, extraDecl) {
        var mMatch = pctRule.match(/^(\d+%)\{([^}]+)\}/);
        if (!mMatch) return pctRule;
        var eMatch = extraDecl.match(/^\{([^}]+)\}/);
        var eBody = eMatch ? eMatch[1] : "";
        return mMatch[1] + "{" + mMatch[2] + (mMatch[2].endsWith(";") ? "" : ";") + eBody + "}";
      }
      var mergedKf =
        "@keyframes vipAnim" + m + "{" +
        mergePct(p0, b0) +
        "25%" + b25 +
        mergePct(p50, b50) +
        "75%" + b75 +
        mergePct(p100, b100) +
        "}";
      list.push({ name: mTitles[mbIdx] + " " + (m - 75), kf: mergedKf });
    }

    return list;
  })();

  var GLOW_STYLES = (function() {
    var list = [
      { name: "None Glow", build: null }
    ];
    var vipCols = [
      "#00f5ff","#ff00e6","#39ff14","#ff9a00","#3882f6",
      "#ffd700","#a855f7","#ec4899","#14b8a6","#f43f5e",
      "#84cc16","#6366f1","#f97316","#06b6d4","#e879f9",
      "#22c55e","#eab308","#ef4444","#0ea5e9","#d946ef"
    ];
    var patterns = [
      function(k, c, i) {
        var b = 10 + (i % 14);
        return "@keyframes " + k + "{0%,100%{box-shadow:0 0 " + b + "px " + c + "88,0 0 " + (b * 2) + "px " + c + "44}50%{box-shadow:0 0 " + (b + 10) + "px " + c + ",0 0 " + (b * 2 + 16) + "px " + c + "99}}";
      },
      function(k, c, i) {
        var r = 2 + (i % 4);
        return "@keyframes " + k + "{0%,100%{box-shadow:0 0 0 " + r + "px " + c + "66,0 0 12px " + c + "55}50%{box-shadow:0 0 0 " + (r + 3) + "px " + c + "aa,0 0 24px " + c + "99}}";
      },
      function(k, c, i) {
        var y = -3 - (i % 5);
        return "@keyframes " + k + "{0%,100%{box-shadow:0 " + y + "px 10px " + c + "88}50%{box-shadow:0 " + (y - 3) + "px 22px " + c + "dd}}";
      },
      function(k, c, i) {
        var y = 3 + (i % 5);
        return "@keyframes " + k + "{0%,100%{box-shadow:0 " + y + "px 10px " + c + "88}50%{box-shadow:0 " + (y + 3) + "px 22px " + c + "dd}}";
      },
      function(k, c, i) {
        var x = -3 - (i % 5);
        return "@keyframes " + k + "{0%,100%{box-shadow:" + x + "px 0 10px " + c + "88}50%{box-shadow:" + (x - 3) + "px 0 22px " + c + "dd}}";
      },
      function(k, c, i) {
        var x = 3 + (i % 5);
        return "@keyframes " + k + "{0%,100%{box-shadow:" + x + "px 0 10px " + c + "88}50%{box-shadow:" + (x + 3) + "px 0 22px " + c + "dd}}";
      },
      function(k, c, i) {
        var d = 4 + (i % 5);
        return "@keyframes " + k + "{0%{box-shadow:-" + d + "px -" + d + "px 14px " + c + "aa}50%{box-shadow:" + d + "px " + d + "px 20px " + c + "dd}100%{box-shadow:-" + d + "px -" + d + "px 14px " + c + "aa}}";
      },
      function(k, c, i) {
        var o = 2 + (i % 4);
        return "@keyframes " + k + "{0%{box-shadow:0 -" + o + "px 10px " + c + "aa}25%{box-shadow:" + o + "px 0 12px " + c + "bb}50%{box-shadow:0 " + o + "px 14px " + c + "cc}75%{box-shadow:-" + o + "px 0 12px " + c + "bb}100%{box-shadow:0 -" + o + "px 10px " + c + "aa}}";
      },
      function(k, c, i) {
        var ib = 8 + (i % 10);
        return "@keyframes " + k + "{0%,100%{box-shadow:inset 0 0 " + ib + "px " + c + "66,0 0 10px " + c + "55}50%{box-shadow:inset 0 0 " + (ib + 8) + "px " + c + "cc,0 0 20px " + c + "aa}}";
      },
      function(k, c, i) {
        var sp = 1 + (i % 4);
        return "@keyframes " + k + "{0%{box-shadow:0 0 0 0 " + c + "88}70%{box-shadow:0 0 0 " + (sp * 4) + "px " + c + "00}100%{box-shadow:0 0 0 0 " + c + "00}}";
      }
    ];
    var names = [
      "VIP Neon Aura","Silk Halo Ring","Top Sheen Glow","Bottom Tide Glow","Left Beam Glow",
      "Right Beam Glow","Diagonal Sweep","Perimeter Orbit","Inner Mist Glow","Pulse Radar Ring"
    ];

    for (var gIdx = 1; gIdx < 100; gIdx++) {
      var pIdx = (gIdx - 1) % patterns.length;
      var c1 = vipCols[(gIdx - 1) % vipCols.length];
      var c2 = vipCols[(gIdx + 4) % vipCols.length];
      var kfName = "vipGlow" + gIdx;
      var labelName = names[pIdx] + " " + gIdx;
      (function(kName, fn, colA, colB, idxVal) {
        list.push({
          name: labelName,
          build: function(d, userCol) {
            var activeCol = userCol || (idxVal % 3 === 0 ? colB : colA);
            return fn(kName, activeCol, idxVal) + ".CLS{animation:" + kName + " " + d + " ease-in-out infinite;}";
          }
        });
      })(kfName, patterns[pIdx], c1, c2, gIdx);
    }
    return list;
  })();

  var currentView = "all";
  var savedMarkMode = false;
  var editingSavedId = null;
  var originalCustomizeCss = null;
  var useOriginalPreview = false;
  var userTouchedColors = false;
  var userTouchedShadow = false;
  var userTouchedLayout = false;

  var customState = {
    width: 160, height: 42, radius: 8, border: 0, shadow: 8, shadowBlur: 12,
    fontSize: 13, fontWeight: 700, padX: 18, padY: 10, letter: 0, opacity: 100,
    animType: 1, animSpeed: 6, animEnabled: false,
    glowType: 1, glowSpeed: 8, glowColor: "#3882F6", glowEnabled: false,
    color1: "#3882F6", color2: "#60a5fa", textColor: "#ffffff", borderColor: "#1e40af", shadowColor: "#000000",
    text: "My Button", url: "https://isrartoolzone.blogspot.com"
  };

  function animSpeedSec(v) {
    var num = Number(v);
    if (isNaN(num)) num = 6;
    var clamped = Math.max(2, Math.min(20, num));
    // Map 2 -> 2.4s (slow), 6 -> 1.6s, 11 -> 1.1s, 20 -> 0.2s (fast)
    var sec = (2.6 - (clamped * 0.12));
    if (sec < 0.2) sec = 0.2;
    return sec.toFixed(1) + "s";
  }

  function getClickAnimCss(cls, type, speedVal) {
    if (customState.animEnabled !== true) return "";
    var idxNum = Number(type) || 0;
    var item = CLICK_ANIMS[idxNum];
    if (!item || !item.kf) return "";
    var dur = animSpeedSec(speedVal || 6);
    var kfName = "caAct" + idxNum;
    var kfBlock = item.kf.indexOf("@keyframes") === 0
      ? item.kf.replace(/@keyframes\s+[A-Za-z0-9_-]+/, "@keyframes " + kfName)
      : ("@keyframes " + kfName + "{" + item.kf + "}");
    return (
      kfBlock +
      "." + cls + "{animation:" + kfName + " " + dur + " ease-in-out infinite;}" +
      "." + cls + ".is-click-animating{animation:" + kfName + " " + dur + " ease-in-out infinite;}"
    );
  }

  function getGlowCss(cls, glowType, glowSpeed, glowColor) {
    if (customState.glowEnabled !== true) return "";
    var g = GLOW_STYLES[Number(glowType) || 0];
    if (!g || !g.build) return "";
    return g.build(animSpeedSec(glowSpeed || 8), glowColor || "#3882F6").replace(/\.CLS/g, "." + cls);
  }

  function getSavedButtons() {
    try { return JSON.parse(localStorage.getItem("israr_stdbtn_saved_v1") || "[]") || []; } catch (e) { return []; }
  }
  function setSavedButtons(arr) {
    try { localStorage.setItem("israr_stdbtn_saved_v1", JSON.stringify(arr || [])); } catch (e) {}
  }

  function copyText(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function() {});
    }
    showToast("Code Copied ✓");
  }

  function makeClass() {
    return "btn-style-" + Date.now() + "-" + Math.floor(Math.random() * 9999);
  }

  function buildCode(cssTemplate, label, url) {
    var cls = makeClass();
    var finalCss = String(cssTemplate || "").replace(/\.button-\{index\}|\.button-X|\.button-\d+/g, "." + cls);
    var text = label || "Button";
    var link = String(url || "").trim();
    var html = link
      ? '<a href="' + escapeHtml(link) + '" class="' + cls + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(text) + "</a>"
      : '<button class="' + cls + '" type="button">' + escapeHtml(text) + "</button>";
    return "<!-- HTML -->\n" + html + "\n\n/* CSS */\n<style>\n" + finalCss.trim() + "\n</style>";
  }

  function generateCustomCss() {
    var s = customState;
    if (originalCustomizeCss) {
      var css = String(originalCustomizeCss)
        .replace(/\.button-\d+/g, ".button-X")
        .replace(/\.button-\{index\}/g, ".button-X");
      function upsert(prop, value) {
        var re = new RegExp(prop + "\\s*:\\s*[^;}]+;?", "gi");
        if (re.test(css)) css = css.replace(re, prop + ":" + value + ";");
        else css = css.replace(/\{/, "{" + prop + ":" + value + ";");
      }
      upsert("width", s.width + "px");
      upsert("min-height", s.height + "px");
      upsert("border-radius", s.radius + "px");
      upsert("font-size", s.fontSize + "px");
      upsert("font-weight", String(s.fontWeight));
      upsert("letter-spacing", s.letter + "px");
      upsert("opacity", String(s.opacity / 100));
      upsert("padding", s.padY + "px " + s.padX + "px");
      if (s.border > 0) upsert("border", s.border + "px solid " + (s.borderColor || "#333"));
      if (userTouchedColors) {
        upsert("background", "linear-gradient(135deg," + s.color1 + "," + s.color2 + ")");
        upsert("color", s.textColor || "#ffffff");
      }
      if (userTouchedShadow && (s.shadow > 0 || s.shadowBlur > 0)) {
        upsert("box-shadow", "0 " + Math.max(1, s.shadow / 2) + "px " + s.shadowBlur + "px " + (s.shadowColor || "#000000") + "55");
      }
      return css;
    }
    var sc = s.shadowColor || "#000000";
    var bc = s.borderColor || "#1e40af";
    var borderPart = "border:" + s.border + "px solid " + bc + ";";
    var shadowPart = (s.shadow > 0 || s.shadowBlur > 0) ? ("box-shadow:0 " + Math.max(0, s.shadow) + "px " + Math.max(0, s.shadowBlur) + "px " + sc + ";") : "box-shadow:none;";
    return ".button-X{width:" + s.width + "px;min-height:" + s.height + "px;border-radius:" + s.radius + "px;" + borderPart + "background:linear-gradient(135deg," + s.color1 + "," + s.color2 + ");color:" + s.textColor + ";font-weight:" + s.fontWeight + ";font-size:" + s.fontSize + "px;letter-spacing:" + s.letter + "px;padding:" + s.padY + "px " + s.padX + "px;" + shadowPart + "opacity:" + (s.opacity / 100) + ";display:inline-flex;align-items:center;justify-content:center;cursor:pointer;}";
  }

  function getCurrentCssForCode() {
    var css = (originalCustomizeCss && useOriginalPreview && !userTouchedColors && !userTouchedShadow)
      ? originalCustomizeCss.replace(/\.button-\d+/g, ".button-X").replace(/\.button-\{index\}/g, ".button-X")
      : generateCustomCss();
    var gPart = (Number(customState.glowType) > 0) ? getGlowCss("button-X", customState.glowType, customState.glowSpeed, customState.glowColor) : "";
    var aPart = (Number(customState.animType) > 0) ? getClickAnimCss("button-X", customState.animType, customState.animSpeed) : "";
    var kfsOut = "";
    var listAnim = [];
    if (aPart) {
      var aRule = aPart.match(/\.button-X\{[^}]*animation:([^;}]+)/);
      if (aRule && aRule[1]) {
        listAnim.push(aRule[1].trim());
        var aName = aRule[1].trim().split(/\s+/)[0];
        var aStart = aPart.indexOf("@keyframes " + aName);
        if (aStart !== -1) {
          var ob = aPart.indexOf("{", aStart);
          var d = 0, eb = -1;
          for (var p = ob; p < aPart.length; p++) {
            if (aPart.charAt(p) === "{") d++;
            else if (aPart.charAt(p) === "}") { d--; if (d === 0) { eb = p; break; } }
          }
          if (eb !== -1) kfsOut += aPart.slice(aStart, eb + 1).trim() + "\n";
        }
      }
    }
    if (gPart) {
      var gRule = gPart.match(/\.button-X\{[^}]*animation:([^;}]+)/);
      if (gRule && gRule[1]) {
        listAnim.push(gRule[1].trim());
        var gName = gRule[1].trim().split(/\s+/)[0];
        var gStart = gPart.indexOf("@keyframes " + gName);
        if (gStart !== -1) {
          var gob = gPart.indexOf("{", gStart);
          var gd = 0, geb = -1;
          for (var gp = gob; gp < gPart.length; gp++) {
            if (gPart.charAt(gp) === "{") gd++;
            else if (gPart.charAt(gp) === "}") { gd--; if (gd === 0) { geb = gp; break; } }
          }
          if (geb !== -1) kfsOut += gPart.slice(gStart, geb + 1).trim() + "\n";
        }
      }
    }
    if (listAnim.length) {
      css += "\n" + kfsOut + ".button-X{animation:" + listAnim.join(", ") + ";}";
    }
    return css;
  }

  function updateLiveCode() {
    var box = document.getElementById("liveCodeBox");
    if (!box) return;
    var urlEl = document.getElementById("ctrlButtonUrl");
    var url = (urlEl && urlEl.value) || customState.url || "";
    customState.url = url;
    box.textContent = buildCode(getCurrentCssForCode(), customState.text || "Button", url);
  }

  function updatePreview() {
    var box = document.getElementById("previewBox");
    if (box) {
      Array.from(box.childNodes).forEach(function(nd) {
        if (nd.nodeType === 3 && /\/\*\s*CSS\s*\*\//i.test(nd.nodeValue || "")) {
          nd.nodeValue = "";
        }
      });
    }
    var btn = document.getElementById("previewBtn");
    if (!btn) return;
    var s = customState;
    var st = document.getElementById("previewExactStyle");
    if (!st) {
      st = document.createElement("style");
      st.id = "previewExactStyle";
      document.head.appendChild(st);
    }

    var gOn = (s.glowEnabled === true) && (Number(s.glowType) > 0);
    var aOn = (s.animEnabled === true) && (Number(s.animType) > 0);
    var gc = s.glowColor || s.color1 || "#00f5ff";

    if (originalCustomizeCss) {
      var cls = "preview-exact-btn";
      var rawOrig = String(originalCustomizeCss).replace(/\.button-X|\.button-\{index\}|\.button-\d+/g, "." + cls);
      var extraRules = "";
      if (userTouchedLayout) {
        extraRules +=
          "." + cls + "{" +
          "width:" + s.width + "px !important;" +
          "min-height:" + s.height + "px !important;" +
          "border-radius:" + s.radius + "px !important;" +
          "font-size:" + s.fontSize + "px !important;" +
          "font-weight:" + s.fontWeight + " !important;" +
          "letter-spacing:" + s.letter + "px !important;" +
          "padding:" + s.padY + "px " + s.padX + "px !important;" +
          "opacity:" + (s.opacity / 100) + " !important;" +
          "}";
        if (s.border > 0) {
          extraRules += "." + cls + "{border:" + s.border + "px solid " + (s.borderColor || "#1e40af") + " !important;}";
        }
      }
      if (userTouchedColors) {
        extraRules += "." + cls + "{background:linear-gradient(135deg," + s.color1 + "," + s.color2 + ") !important;color:" + s.textColor + " !important;}";
      }
      if (userTouchedShadow && !gOn && (s.shadow > 0 || s.shadowBlur > 0)) {
        extraRules += "." + cls + "{box-shadow:0 " + Math.max(0, s.shadow) + "px " + Math.max(0, s.shadowBlur) + "px " + (s.shadowColor || "#000000") + " !important;}";
      }
      st.textContent = rawOrig + "\n" + extraRules;
      btn.className = cls;
      btn.removeAttribute("style");
      btn.textContent = s.text || "Button";
    } else {
      var bStyle = s.border > 0 ? ("border:" + s.border + "px solid " + (s.borderColor || "#1e40af") + " !important;") : ("border:0px solid " + (s.borderColor || "#1e40af") + " !important;");
      var shVal = (!gOn && (s.shadow > 0 || s.shadowBlur > 0))
        ? ("box-shadow:0 " + Math.max(0, s.shadow) + "px " + Math.max(0, s.shadowBlur) + "px " + (s.shadowColor || "#000000") + " !important;")
        : "";
      var livePropsRule =
        ".preview-btn{" +
        "width:" + s.width + "px !important;" +
        "min-height:" + s.height + "px !important;" +
        "border-radius:" + s.radius + "px !important;" +
        bStyle +
        "background:linear-gradient(135deg," + s.color1 + "," + s.color2 + ") !important;" +
        "color:" + s.textColor + " !important;" +
        "font-weight:" + s.fontWeight + " !important;" +
        "font-size:" + s.fontSize + "px !important;" +
        "letter-spacing:" + s.letter + "px !important;" +
        "padding:" + s.padY + "px " + s.padX + "px !important;" +
        shVal +
        "opacity:" + (s.opacity / 100) + " !important;" +
        "cursor:pointer;display:inline-flex;align-items:center;justify-content:center;" +
        "}";
      st.textContent = livePropsRule;
      btn.className = "preview-btn";
      btn.removeAttribute("style");
      btn.textContent = s.text || "My Button";
    }

    // Run Glow & Animation simultaneously using Web Animations API
    try {
      if (window.__previewGlowAnim) { try { window.__previewGlowAnim.cancel(); } catch (e) {} window.__previewGlowAnim = null; }
      if (window.__previewMotionAnim) { try { window.__previewMotionAnim.cancel(); } catch (e) {} window.__previewMotionAnim = null; }

      var gDurMs = Math.max(250, Math.round(parseFloat(animSpeedSec(s.glowSpeed || 8)) * 1000));
      var aDurMs = Math.max(250, Math.round(parseFloat(animSpeedSec(s.animSpeed || 6)) * 1000));

      if (gOn) {
        var gIdxNum = Number(s.glowType) || 1;
        var gFrames = [];
        if (gIdxNum % 3 === 1) {
          gFrames = [
            { boxShadow: "0 0 10px " + gc + ", 0 0 22px " + gc + ", 0 0 34px " + gc + "aa" },
            { boxShadow: "0 0 18px " + gc + ", 0 0 36px " + gc + ", 0 0 56px " + gc + "dd" },
            { boxShadow: "0 0 10px " + gc + ", 0 0 22px " + gc + ", 0 0 34px " + gc + "aa" }
          ];
        } else if (gIdxNum % 3 === 2) {
          gFrames = [
            { boxShadow: "0 0 0 3px " + gc + "cc, 0 0 16px " + gc + ", 0 0 28px " + gc + "aa" },
            { boxShadow: "0 0 0 6px " + gc + ", 0 0 28px " + gc + ", 0 0 48px " + gc + "dd" },
            { boxShadow: "0 0 0 3px " + gc + "cc, 0 0 16px " + gc + ", 0 0 28px " + gc + "aa" }
          ];
        } else {
          gFrames = [
            { boxShadow: "inset 0 0 12px " + gc + "aa, 0 0 14px " + gc + ", 0 0 28px " + gc + "bb" },
            { boxShadow: "inset 0 0 22px " + gc + ", 0 0 26px " + gc + ", 0 0 46px " + gc + "ee" },
            { boxShadow: "inset 0 0 12px " + gc + "aa, 0 0 14px " + gc + ", 0 0 28px " + gc + "bb" }
          ];
        }
        window.__previewGlowAnim = btn.animate(gFrames, { duration: gDurMs, iterations: Infinity, easing: "ease-in-out" });
      }

      if (aOn) {
        var aIdxNum = Number(s.animType) || 1;
        var aFrames = [];
        if (aIdxNum >= 1 && aIdxNum <= 25) {
          aFrames = [
            { transform: "translateY(0px) scale(1)", filter: "brightness(1) hue-rotate(0deg)" },
            { transform: "translateY(-3px) scale(1.03)", filter: "brightness(1.18) hue-rotate(35deg)" },
            { transform: "translateY(0px) scale(1)", filter: "brightness(1) hue-rotate(0deg)" }
          ];
        } else if (aIdxNum >= 26 && aIdxNum <= 50) {
          aFrames = [
            { transform: "translateX(0px) scale(1)", filter: "brightness(1)" },
            { transform: "translateX(3px) scale(1.025)", filter: "brightness(1.16)" },
            { transform: "translateX(-3px) scale(1.025)", filter: "brightness(1.16)" },
            { transform: "translateX(0px) scale(1)", filter: "brightness(1)" }
          ];
        } else if (aIdxNum >= 51 && aIdxNum <= 75) {
          aFrames = [
            { transform: "rotate(0deg) scale(1)", filter: "brightness(1)" },
            { transform: "rotate(1.8deg) scale(1.025)", filter: "brightness(1.18)" },
            { transform: "rotate(-1.8deg) scale(1.025)", filter: "brightness(1.18)" },
            { transform: "rotate(0deg) scale(1)", filter: "brightness(1)" }
          ];
        } else {
          var dy = (aIdxNum % 2 === 0) ? 4 : -4;
          var scVal = 1 + ((aIdxNum % 4) * 0.02);
          aFrames = [
            { transform: "translateY(0px) scale(1)", filter: "brightness(1)" },
            { transform: "translateY(" + dy + "px) scale(" + scVal.toFixed(2) + ")", filter: "brightness(1.2)" },
            { transform: "translateY(0px) scale(1)", filter: "brightness(1)" }
          ];
        }
        window.__previewMotionAnim = btn.animate(aFrames, { duration: aDurMs, iterations: Infinity, easing: "ease-in-out" });
      }
    } catch (fxErr) {}

    updateLiveCode();
  }

  function switchView(view) {
    currentView = view;
    document.querySelectorAll(".view-tab").forEach(function(t) { t.classList.toggle("active", t.dataset.view === view); });
    var container = document.getElementById("button-collection-container");
    var panel = document.getElementById("customizePanel");
    var toolbar = document.getElementById("savedToolbar");
    if (toolbar) toolbar.classList.toggle("show", view === "saved");
    if (view !== "saved") {
      savedMarkMode = false;
      var g = document.getElementById("button-grid");
      if (g) g.classList.remove("mark-mode");
    }
    if (view === "customize") {
      if (container) container.style.display = "none";
      if (panel) panel.style.display = "flex";
      updatePreview();
    } else {
      if (container) container.style.display = "block";
      if (panel) panel.style.display = "none";
      if (view === "all") renderAllButtons();
      else renderSavedButtons();
    }
  }

  function toHexSafe(colStr, fallback) {
    try {
      if (window.tinycolor) {
        var tc = tinycolor(String(colStr || "").trim());
        if (tc && tc.isValid()) return tc.toHexString();
      }
    } catch (e) {}
    return fallback || "#3882F6";
  }

  function openCustomizeDirect(item) {
    editingSavedId = item.id || null;
    customState.text = item.label || "My Button";
    customState.url = item.url || "";
    customState.animType = Number(item.animType) || 1;
    customState.animSpeed = Number(item.animSpeed) || 6;
    customState.glowType = Number(item.glowType) || 1;
    customState.glowSpeed = Number(item.glowSpeed) || 8;
    originalCustomizeCss = item.css || "";
    useOriginalPreview = true;
    userTouchedColors = false;
    userTouchedShadow = false;
    userTouchedLayout = false;

    var rawCss = String(item.css || "");
    var radMatch = rawCss.match(/border-radius\s*:\s*(\d+)px/i);
    if (radMatch) customState.radius = Math.max(0, Math.min(50, Number(radMatch[1])));

    var bwMatch = rawCss.match(/border\s*:\s*(\d+)px/i);
    if (bwMatch) customState.border = Math.max(0, Math.min(8, Number(bwMatch[1])));

    var fwMatch = rawCss.match(/font-weight\s*:\s*(\d+|bold)/i);
    if (fwMatch) {
      customState.fontWeight = (fwMatch[1] === "bold") ? 700 : Math.max(400, Math.min(800, Number(fwMatch[1])));
    }

    var fsMatch = rawCss.match(/font-size\s*:\s*(\d+)px/i);
    if (fsMatch) customState.fontSize = Math.max(11, Math.min(22, Number(fsMatch[1])));

    var hexList = rawCss.match(/#[0-9a-fA-F]{3,8}|hsl\([^)]+\)|rgba?\([^)]+\)/g) || [];
    if (hexList.length >= 1) customState.color1 = toHexSafe(hexList[0], customState.color1);
    if (hexList.length >= 2) customState.color2 = toHexSafe(hexList[1], customState.color2);
    customState.glowColor = customState.color1;
    customState.borderColor = (hexList.length >= 2) ? toHexSafe(hexList[1], customState.borderColor) : customState.color1;

    var colorPropMatch = rawCss.match(/(?:^|[;{])\s*color\s*:\s*([^;}]+)/i);
    if (colorPropMatch && colorPropMatch[1]) {
      customState.textColor = toHexSafe(colorPropMatch[1], "#ffffff");
    }

    if (customState.glowEnabled !== true) customState.glowEnabled = true;
    if (customState.animEnabled !== true) customState.animEnabled = true;
    syncToggleButtonsUi();
    applySliderValuesToUi(customState);
    if (typeof window.__syncButtonLabelField === "function") window.__syncButtonLabelField(customState.text);
    var urlEl = document.getElementById("ctrlButtonUrl");
    if (urlEl) urlEl.value = customState.url || "";
    switchView("customize");
  }

  function renderAllButtons() {
    var grid = document.getElementById("button-grid");
    if (!grid) return;
    grid.innerHTML = "";
    allUniqueButtons.forEach(function(data, i) {
      var index = i + 1;
      var li = document.createElement("li");
      var css = data.css.replace(/\{index\}/g, index);
      li.innerHTML =
        '<div class="button-wrapper"><button class="button-' + index + '" type="button">Button ' + index + "</button></div>" +
        '<span class="credits">' + escapeHtml(data.credits) + "</span>" +
        '<div class="card-actions">' +
          '<button type="button" class="card-act-btn copy-btn"><i class="fas fa-copy"></i> Copy</button>' +
          '<button type="button" class="card-act-btn edit-btn"><i class="fas fa-pen"></i> Edit</button>' +
        "</div>" +
        "<style>" + css + "</style>";

      li.querySelector(".copy-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        copyText(buildCode(data.css, "Button " + index));
        addUserActivity("Copy CSS Button", "Button " + index + " (" + data.credits + ")", "");
        li.classList.add("copied");
        setTimeout(function() { li.classList.remove("copied"); }, 900);
      });

      li.querySelector(".edit-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        openCustomizeDirect({ css: data.css.replace(/\{index\}/g, "X"), label: "Button " + index, id: null });
      });

      grid.appendChild(li);
    });
  }

  function renderSavedButtons() {
    var grid = document.getElementById("button-grid");
    if (!grid) return;
    var saved = getSavedButtons();
    grid.innerHTML = "";
    grid.classList.toggle("mark-mode", !!savedMarkMode);
    if (!saved.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;color:var(--muted);padding:32px;font-size:12px;">Abhi koi button saved nahi hai. Customize me Save dabayein.</div>';
      return;
    }
    saved.forEach(function(item, idx) {
      var cls = "saved-btn-" + idx;
      var css = String(item.css || "").replace(/\.button-X|\.button-\{index\}|\.button-\d+/g, "." + cls);
      var label = item.label || "Saved Button";
      var li = document.createElement("li");
      li.innerHTML =
        '<input class="saved-check" type="checkbox" data-id="' + escapeHtml(item.id || idx) + '" />' +
        '<div class="button-wrapper"><button class="' + cls + '" type="button">' + escapeHtml(label) + "</button></div>" +
        '<span class="credits">' + escapeHtml(new Date(item.created || Date.now()).toLocaleDateString()) + "</span>" +
        '<div class="card-actions">' +
          '<button type="button" class="card-act-btn copy-btn"><i class="fas fa-copy"></i> Copy</button>' +
          '<button type="button" class="card-act-btn edit-btn"><i class="fas fa-pen"></i> Edit</button>' +
        "</div>" +
        "<style>" + css + "</style>";

      li.querySelector(".copy-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        copyText(buildCode(item.css, label, item.url || ""));
        addUserActivity("Copy Saved Button", label, item.url || "");
      });
      li.querySelector(".edit-btn").addEventListener("click", function(e) {
        e.stopPropagation();
        openCustomizeDirect(item);
      });
      grid.appendChild(li);
    });
  }

  document.querySelectorAll(".view-tab").forEach(function(tab) {
    tab.addEventListener("click", function() { switchView(tab.dataset.view); });
  });

  var ranges = [
    ["ctrlWidth", "width", "valWidth", "px"],
    ["ctrlHeight", "height", "valHeight", "px"],
    ["ctrlRadius", "radius", "valRadius", "px"],
    ["ctrlBorder", "border", "valBorder", "px"],
    ["ctrlShadow", "shadow", "valShadow", "px"],
    ["ctrlShadowBlur", "shadowBlur", "valShadowBlur", "px"],
    ["ctrlFontSize", "fontSize", "valFontSize", "px"],
    ["ctrlFontWeight", "fontWeight", "valFontWeight", ""],
    ["ctrlPadX", "padX", "valPadX", "px"],
    ["ctrlPadY", "padY", "valPadY", "px"],
    ["ctrlLetter", "letter", "valLetter", "px"],
    ["ctrlOpacity", "opacity", "valOpacity", "%"]
  ];
  var lastSliderTouchTime = 0;
  ranges.forEach(function(row) {
    var el = document.getElementById(row[0]);
    var lab = document.getElementById(row[2]);
    if (!el) return;
    function markSliderInteraction() {
      lastSliderTouchTime = Date.now();
      try {
        if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") && document.activeElement.type !== "range") {
          document.activeElement.blur();
        }
      } catch (e) {}
    }
    el.addEventListener("pointerdown", markSliderInteraction, { passive: true });
    el.addEventListener("touchstart", markSliderInteraction, { passive: true });
    el.addEventListener("input", function() {
      lastSliderTouchTime = Date.now();
      useOriginalPreview = false;
      userTouchedLayout = true;
      customState[row[1]] = Number(el.value);
      if (lab) lab.textContent = el.value + row[3];
      updatePreview();
    });
    el.addEventListener("change", function() {
      lastSliderTouchTime = Date.now();
      try { el.blur(); } catch (e) {}
    });
  });
  // Guard against stray synthetic focus on text inputs right after slider release on mobile
  document.addEventListener("focusin", function(ev) {
    var t = ev.target;
    if (t && (t.id === "ctrlAboveUrlText" || t.id === "ctrlText" || t.id === "ctrlButtonUrl")) {
      if (Date.now() - lastSliderTouchTime < 650) {
        try { t.blur(); } catch (e) {}
      }
    }
  }, true);

  var animPanel = document.getElementById("animDdPanel");
  if (animPanel) {
    CLICK_ANIMS.forEach(function(a, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fx-dd-item" + (customState.animType === i ? " active" : "");
      b.textContent = (i === 0 ? "" : i + ". ") + a.name;
      b.onclick = function(e) {
        e.stopPropagation();
        customState.animType = i;
        animPanel.querySelectorAll(".fx-dd-item").forEach(function(el, idx) { el.classList.toggle("active", idx === i); });
        var lab = document.getElementById("animDdLabel");
        if (lab) lab.textContent = "Anim: " + a.name;
        document.querySelectorAll(".fx-dd").forEach(function(d) { d.classList.remove("open"); });
        updatePreview();
      };
      animPanel.appendChild(b);
    });
  }

  var glowPanel = document.getElementById("glowDdPanel");
  if (glowPanel) {
    GLOW_STYLES.forEach(function(g, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "fx-dd-item" + (customState.glowType === i ? " active" : "");
      b.textContent = (i === 0 ? "" : i + ". ") + g.name;
      b.onclick = function(e) {
        e.stopPropagation();
        customState.glowType = i;
        glowPanel.querySelectorAll(".fx-dd-item").forEach(function(el, idx) { el.classList.toggle("active", idx === i); });
        var lab = document.getElementById("glowDdLabel");
        if (lab) lab.textContent = "Glow: " + g.name;
        document.querySelectorAll(".fx-dd").forEach(function(d) { d.classList.remove("open"); });
        updatePreview();
      };
      glowPanel.appendChild(b);
    });
  }

  function bindDd(btnId, wrapId) {
    var btn = document.getElementById(btnId);
    var wrap = document.getElementById(wrapId);
    if (!btn || !wrap) return;
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      var openNow = !wrap.classList.contains("open");
      document.querySelectorAll(".fx-dd").forEach(function(d) { d.classList.remove("open"); });
      if (openNow) wrap.classList.add("open");
    });
  }
  bindDd("animDdBtn", "animDdWrap");
  var glowTogBtn = document.getElementById("glowToggleBtn");
  var animTogBtn = document.getElementById("animToggleBtn");
  function syncToggleButtonsUi() {
    if (glowTogBtn) {
      var gOn = customState.glowEnabled !== false;
      glowTogBtn.textContent = gOn ? "ON" : "OFF";
      glowTogBtn.classList.toggle("is-on", gOn);
      glowTogBtn.classList.toggle("is-off", !gOn);
    }
    if (animTogBtn) {
      var aOn = customState.animEnabled !== false;
      animTogBtn.textContent = aOn ? "ON" : "OFF";
      animTogBtn.classList.toggle("is-on", aOn);
      animTogBtn.classList.toggle("is-off", !aOn);
    }
  }
  if (glowTogBtn) {
    glowTogBtn.addEventListener("click", function(e) {
      e.preventDefault(); e.stopPropagation();
      customState.glowEnabled = !(customState.glowEnabled !== false);
      syncToggleButtonsUi();
      updatePreview();
    });
  }
  if (animTogBtn) {
    animTogBtn.addEventListener("click", function(e) {
      e.preventDefault(); e.stopPropagation();
      customState.animEnabled = !(customState.animEnabled !== false);
      syncToggleButtonsUi();
      updatePreview();
    });
  }
  syncToggleButtonsUi();
  var prevBtnEl = document.getElementById("previewBtn");
  if (prevBtnEl) {
    prevBtnEl.addEventListener("click", function() {
      prevBtnEl.classList.remove("is-click-animating");
      void prevBtnEl.offsetWidth;
      prevBtnEl.classList.add("is-click-animating");
    });
  }
  bindDd("glowDdBtn", "glowDdWrap");
  document.addEventListener("click", function() {
    document.querySelectorAll(".fx-dd").forEach(function(d) { d.classList.remove("open"); });
  });

  [["ctrlColor1", "color1"], ["ctrlColor2", "color2"], ["ctrlTextColor", "textColor"], ["ctrlBorderColor", "borderColor"], ["ctrlShadowColor", "shadowColor"], ["ctrlGlowColor", "glowColor"]].forEach(function(pair) {
    var el = document.getElementById(pair[0]);
    if (!el) return;
    el.addEventListener("input", function() {
      useOriginalPreview = false;
      if (pair[1] === "shadowColor") userTouchedShadow = true;
      else userTouchedColors = true;
      customState[pair[1]] = el.value;
      updatePreview();
    });
  });

  var txtInp = document.getElementById("ctrlText");
  var aboveUrlTxtInp = document.getElementById("ctrlAboveUrlText");
  function syncButtonTextInputs(val, fromAbove) {
    useOriginalPreview = false;
    customState.text = val;
    if (txtInp && !fromAbove) txtInp.value = val;
    if (aboveUrlTxtInp && fromAbove) aboveUrlTxtInp.value = val;
    updatePreview();
  }
  if (txtInp) txtInp.addEventListener("input", function() { syncButtonTextInputs(txtInp.value, false); });
  if (aboveUrlTxtInp) aboveUrlTxtInp.addEventListener("input", function() { syncButtonTextInputs(aboveUrlTxtInp.value, true); });
  window.__syncButtonLabelField = function(val) {
    if (txtInp) txtInp.value = val;
    if (aboveUrlTxtInp) aboveUrlTxtInp.value = val;
  };

  var urlInp = document.getElementById("ctrlButtonUrl");
  if (urlInp) urlInp.addEventListener("input", function() {
    customState.url = urlInp.value.trim();
    updateLiveCode();
  });

  function hslToHex(h, s, l) {
    s /= 100; l /= 100;
    var k = function(n) { return (n + h / 30) % 12; };
    var a = s * Math.min(l, 1 - l);
    var f = function(n) {
      var val = l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
      return Math.round(255 * val).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  }

  function applySliderValuesToUi(s) {
    var map = [
      ["ctrlWidth", "valWidth", s.width + "px"],
      ["ctrlHeight", "valHeight", s.height + "px"],
      ["ctrlRadius", "valRadius", s.radius + "px"],
      ["ctrlBorder", "valBorder", s.border + "px"],
      ["ctrlShadow", "valShadow", s.shadow + "px"],
      ["ctrlShadowBlur", "valShadowBlur", s.shadowBlur + "px"],
      ["ctrlFontSize", "valFontSize", s.fontSize + "px"],
      ["ctrlFontWeight", "valFontWeight", String(s.fontWeight)],
      ["ctrlPadX", "valPadX", s.padX + "px"],
      ["ctrlPadY", "valPadY", s.padY + "px"],
      ["ctrlLetter", "valLetter", s.letter + "px"],
      ["ctrlOpacity", "valOpacity", s.opacity + "%"],
      ["ctrlGlowSpeed", "valGlowSpeed", animSpeedSec(s.glowSpeed)],
      ["ctrlAnimSpeed", "valAnimSpeed", animSpeedSec(s.animSpeed)]
    ];
    map.forEach(function(item) {
      var inp = document.getElementById(item[0]);
      var lbl = document.getElementById(item[1]);
      var key = item[0].replace(/^ctrl/, "");
      key = key.charAt(0).toLowerCase() + key.slice(1);
      if (inp && s[key] !== undefined) inp.value = String(s[key]);
      if (lbl) lbl.textContent = item[2];
    });
    var cMap = [
      ["ctrlColor1", s.color1],
      ["ctrlColor2", s.color2],
      ["ctrlTextColor", s.textColor],
      ["ctrlBorderColor", s.borderColor],
      ["ctrlShadowColor", s.shadowColor],
      ["ctrlGlowColor", s.glowColor]
    ];
    cMap.forEach(function(cm) {
      var ci = document.getElementById(cm[0]);
      if (ci && cm[1]) ci.value = cm[1];
    });
    var gLab = document.getElementById("glowDdLabel");
    if (gLab && GLOW_STYLES[s.glowType]) gLab.textContent = "Glow: " + GLOW_STYLES[s.glowType].name;
    var aLab = document.getElementById("animDdLabel");
    if (aLab && CLICK_ANIMS[s.animType]) aLab.textContent = "Anim: " + CLICK_ANIMS[s.animType].name;
  }

  var randBtn = document.getElementById("randomButtonBtn");
  if (randBtn) randBtn.addEventListener("click", function() {
    var designId = Math.floor(Math.random() * 10000) + 1;
    var h1 = Math.floor(Math.random() * 360);
    var h2 = (h1 + 45 + Math.floor(Math.random() * 120)) % 360;
    var h3 = (h2 + 55 + Math.floor(Math.random() * 110)) % 360;
    var hex1 = hslToHex(h1, 82, 52);
    var hex2 = hslToHex(h2, 80, 50);
    var hex3 = hslToHex(h3, 78, 48);
    var glowHex = hslToHex((h1 + 120) % 360, 90, 55);
    var borderHex = hslToHex((h2 + 40) % 360, 85, 42);

    var shadowDirs = [
      { x: 0, y: 0 },
      { x: -7, y: 0 },
      { x: 7, y: 0 },
      { x: 0, y: -7 },
      { x: 0, y: 7 },
      { x: -6, y: -6 },
      { x: 6, y: 6 }
    ];
    var sd = shadowDirs[designId % shadowDirs.length];
    var sBlur = (designId % 3 === 0) ? 26 : ((designId % 2 === 0) ? 14 : 6);
    var sSpread = (designId % 4 === 0) ? 14 : 7;

    customState.width = 130 + ((designId * 17) % 165);
    customState.height = 36 + ((designId * 7) % 38);
    customState.radius = [4, 8, 12, 18, 28, 50][designId % 6];
    customState.border = [0, 1, 2, 3, 4][designId % 5];
    customState.shadow = sSpread;
    customState.shadowBlur = sBlur;
    customState.fontSize = 12 + (designId % 9);
    customState.fontWeight = [500, 600, 700, 800][designId % 4];
    customState.padX = 12 + ((designId * 5) % 24);
    customState.padY = 6 + ((designId * 3) % 14);
    customState.letter = (designId % 5) * 0.5;
    customState.opacity = 85 + (designId % 16);
    customState.glowType = designId % GLOW_STYLES.length;
    customState.animType = designId % CLICK_ANIMS.length;
    customState.glowSpeed = 3 + (designId % 16);
    customState.animSpeed = 3 + ((designId * 3) % 16);
    customState.color1 = hex1;
    customState.color2 = hex2;
    customState.textColor = "#ffffff";
    customState.borderColor = borderHex;
    customState.shadowColor = glowHex;
    customState.glowColor = glowHex;
    customState.text = "Design #" + designId;

    var orbitKf = "@keyframes randOrbit" + designId + "{0%{box-shadow:-4px -4px 12px " + glowHex + "88,0 0 8px " + hex1 + "66}50%{box-shadow:4px 4px 18px " + glowHex + ",0 0 18px " + hex2 + "99}100%{box-shadow:-4px -4px 12px " + glowHex + "88,0 0 8px " + hex1 + "66}}";
    var borderSideCss = (designId % 2 === 0)
      ? ("border-top:2px solid " + hex1 + ";border-left:2px solid " + hex1 + ";border-right:2px solid " + hex2 + ";border-bottom:2px solid " + hex3 + ";")
      : (customState.border > 0 ? ("border:" + customState.border + "px solid " + borderHex + ";") : "border:none;");

    originalCustomizeCss =
      orbitKf +
      ".button-X{background:linear-gradient(135deg," + hex1 + "," + hex2 + "," + hex3 + ");color:#ffffff;" + borderSideCss +
      "box-shadow:" + sd.x + "px " + sd.y + "px " + sBlur + "px " + glowHex + "99;" +
      "animation:randOrbit" + designId + " " + animSpeedSec(customState.glowSpeed) + " linear infinite;}";

    useOriginalPreview = false;
    userTouchedColors = true;
    userTouchedShadow = true;

    applySliderValuesToUi(customState);
    if (typeof window.__syncButtonLabelField === "function") window.__syncButtonLabelField(customState.text);
    updatePreview();
  });

  var resetBtn = document.getElementById("customizeResetBtn");
  if (resetBtn) resetBtn.addEventListener("click", function() {
    originalCustomizeCss = null;
    useOriginalPreview = false;
    userTouchedColors = false;
    userTouchedShadow = false;
    customState.text = "My Button";
    customState.url = "https://isrartoolzone.blogspot.com";
    if (typeof window.__syncButtonLabelField === "function") window.__syncButtonLabelField("My Button");
    if (urlInp) urlInp.value = "https://isrartoolzone.blogspot.com";
    updatePreview();
  });

  var saveCustomBtn = document.getElementById("customizeSaveBtn");
  if (saveCustomBtn) saveCustomBtn.addEventListener("click", function() {
    var saved = getSavedButtons();
    var entry = {
      id: editingSavedId || (Date.now() + "-btn"),
      label: customState.text || "Custom Button",
      css: getCurrentCssForCode(),
      url: customState.url || "",
      created: Date.now()
    };
    saved.unshift(entry);
    if (saved.length > 80) saved = saved.slice(0, 80);
    setSavedButtons(saved);
    addUserActivity("Save Custom Button", entry.label, entry.url || "");
    showToast("Saved ✓");
    switchView("saved");
  });

  var copyCustomBtn = document.getElementById("customizeCopyBtn");
  if (copyCustomBtn) copyCustomBtn.addEventListener("click", function() {
    copyText(buildCode(getCurrentCssForCode(), customState.text || "Button", customState.url || ""));
    addUserActivity("Copy Custom Button", customState.text || "Button", customState.url || "");
  });

  var savedMarkBtn = document.getElementById("savedMarkBtn");
  if (savedMarkBtn) savedMarkBtn.addEventListener("click", function() {
    if (!savedMarkMode) {
      savedMarkMode = true;
      renderSavedButtons();
      savedMarkBtn.innerHTML = '<i class="fas fa-trash"></i> Delete Marked';
      return;
    }
    var checkedIds = new Set(Array.from(document.querySelectorAll("#button-grid .saved-check:checked")).map(function(c) { return String(c.dataset.id); }));
    var saved = getSavedButtons();
    setSavedButtons(saved.filter(function(s) { return !checkedIds.has(String(s.id)); }));
    savedMarkMode = false;
    savedMarkBtn.innerHTML = '<i class="fas fa-check-square"></i> Mark';
    renderSavedButtons();
  });

  var savedDelAllBtn = document.getElementById("savedDeleteAllBtn");
  if (savedDelAllBtn) savedDelAllBtn.addEventListener("click", function() {
    var curSaved = getSavedButtons();
    if (!curSaved.length) return;
    if (!confirm("Delete all saved buttons? Unko Recovery me bhej diya jayega.")) return;
    try {
      var rec = JSON.parse(localStorage.getItem("israr_pwd_recovery_v3") || "[]") || [];
      curSaved.forEach(function(b) {
        rec.unshift({ id: b.id || Date.now(), text: b.label || "Saved Button", label: b.label || "Saved Button", css: b.css || "", timestamp: new Date().toISOString() });
      });
      localStorage.setItem("israr_pwd_recovery_v3", JSON.stringify(rec));
    } catch (e) {}
    setSavedButtons([]);
    savedMarkMode = false;
    renderSavedButtons();
    showToast("Moved to Recovery");
  });

  var savedRestoreBtn = document.getElementById("savedRestoreBtn");
  if (savedRestoreBtn) savedRestoreBtn.addEventListener("click", function() {
    try {
      var rec = JSON.parse(localStorage.getItem("israr_pwd_recovery_v3") || "[]") || [];
      var btns = rec.filter(function(r) { return r && r.css; });
      if (!btns.length) { showToast("Recovery me koi saved button nahi hai"); return; }
      var saved = getSavedButtons();
      btns.forEach(function(b) {
        saved.unshift({ id: b.id || (Date.now() + "-rest"), label: b.label || b.text || "Restored Button", css: b.css, created: Date.now() });
      });
      setSavedButtons(saved.slice(0, 80));
      localStorage.setItem("israr_pwd_recovery_v3", JSON.stringify(rec.filter(function(r) { return !r || !r.css; })));
      renderSavedButtons();
      showToast(btns.length + " button(s) restored ✓");
    } catch (e) {}
  });

  var animSpeedEl = document.getElementById("ctrlAnimSpeed");
  if (animSpeedEl) {
    animSpeedEl.addEventListener("pointerdown", function() { lastSliderTouchTime = Date.now(); }, { passive: true });
    animSpeedEl.addEventListener("touchstart", function() { lastSliderTouchTime = Date.now(); }, { passive: true });
    animSpeedEl.addEventListener("input", function() {
      lastSliderTouchTime = Date.now();
      customState.animSpeed = Number(animSpeedEl.value);
      var lab = document.getElementById("valAnimSpeed");
      if (lab) lab.textContent = animSpeedSec(customState.animSpeed);
      updatePreview();
    });
    animSpeedEl.addEventListener("change", function() { lastSliderTouchTime = Date.now(); try { animSpeedEl.blur(); } catch (e) {} });
  }
  var glowSpeedEl = document.getElementById("ctrlGlowSpeed");
  if (glowSpeedEl) {
    glowSpeedEl.addEventListener("pointerdown", function() { lastSliderTouchTime = Date.now(); }, { passive: true });
    glowSpeedEl.addEventListener("touchstart", function() { lastSliderTouchTime = Date.now(); }, { passive: true });
    glowSpeedEl.addEventListener("input", function() {
      lastSliderTouchTime = Date.now();
      customState.glowSpeed = Number(glowSpeedEl.value);
      var lab = document.getElementById("valGlowSpeed");
      if (lab) lab.textContent = animSpeedSec(customState.glowSpeed);
      updatePreview();
    });
    glowSpeedEl.addEventListener("change", function() { lastSliderTouchTime = Date.now(); try { glowSpeedEl.blur(); } catch (e) {} });
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function renderActivityHistory() {
    if (!historyList) return;
    var actList = getRelatedActivity();
    if (historyCount) historyCount.textContent = "Total: " + actList.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = actList.filter(function(a) {
      if (!q) return true;
      return String(a.title || "").toLowerCase().includes(q) || String(a.action || "").toLowerCase().includes(q);
    });
    historyList.innerHTML = "";
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = actList.length === 0;
      return;
    }
    filtered.slice(0, 50).forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var snip = String(item.title || "");
      var highlighted = q ? escapeHtml(snip).replace(new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>") : escapeHtml(snip);
      div.innerHTML =
        '<div style="overflow:hidden;width:100%;">' +
          '<div class="hist-text-line">' + highlighted + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(item.action || "Activity") + " · " + escapeHtml(new Date(item.time || Date.now()).toLocaleString()) + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy</button>' +
          '<button type="button" class="h-btn" data-open>Customize</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector("[data-copy]").addEventListener("click", function(e) { e.stopPropagation(); copyText(snip); });
      div.querySelector("[data-open]").addEventListener("click", function(e) { e.stopPropagation(); switchView("customize"); window.scrollTo({ top: 0, behavior: "smooth" }); });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (navigator.share) navigator.share({ title: "Israr Tool Zone", text: snip }).catch(function() {});
        else copyText(snip);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        var cur = getRelatedActivity().filter(function(x) { return String(x.time) !== String(item.time) || String(x.title) !== String(item.title); });
        try { localStorage.setItem("israr_lab_related_activity", JSON.stringify(cur)); } catch (err) {}
        renderActivityHistory();
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = actList.length === 0;
  }
  window.renderHistoryList = renderActivityHistory;

  if (historySearch) historySearch.addEventListener("input", renderActivityHistory);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!getRelatedActivity().length) return;
    if (!confirm("Delete all button activity history?")) return;
    try { localStorage.setItem("israr_lab_related_activity", "[]"); } catch (e) {}
    renderActivityHistory();
  });

  renderAllButtons();
  renderActivityHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Standard CSS Buttons PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Standard CSS Buttons PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Standard CSS Buttons PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Standard CSS Buttons PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Standard CSS Buttons PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के मॉडर्न वेब डिज़ाइन, ब्लॉगर कस्टमाइज़ेशन, लैंडिंग पेजेस और UI डेवलपमेंट के दौर में अट्रैक्टिव और रिस्पॉन्सिव कॉल-टू-एक्शन बटन बनाना हर क्रिएटर और डेवलपर की ज़रूरत बन चुका है. हर नए बटन के लिए शुरू से CSS ग्रेडिएंट्स, होवर इफ़ेक्ट्स, बॉर्डर्स और शैडोज़ लिखना काफ़ी वक़्त लेता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Standard CSS Buttons PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र बटन लाइब्रेरी और कस्टमाइज़र के रूप में तैयार किया गया है.",
    "आज के आधुनिक वेब डिज़ाइन, ब्लॉगर अनुकूलन, लैंडिंग पृष्ठों और UI विकास के युग में आकर्षक और उत्तरदायी कॉल-टू-एक्शन बटन बनाना प्रत्येक निर्माता और डेवलपर की आवश्यकता बन चुका है। प्रत्येक नए बटन के लिए आरंभ से CSS ग्रेडिएंट, होवर प्रभाव, बॉर्डर और शैडो लिखना अधिक समय लेता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Standard CSS Buttons PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र बटन लाइब्रेरी और कस्टमाइज़र के रूप में तैयार किया गया है।",
    "In today's web design, Blogger customization, landing page, and UI development workflows, crafting polished, responsive call-to-action buttons is a daily priority. Writing gradients, hover states, borders, and shadows from scratch for every button takes valuable time. To make button styling effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Standard CSS Buttons PRO</strong> as a 100% free, client-side library and live customizer featuring 200+ ready-to-use button styles with instant HTML + CSS copy.",
    "آج کے جدید ویب ڈیزائن، بلاگر کسٹمائزیشن اور UI ڈیولپمنٹ کے دور میں دلکش اور ریسپانسیو بٹنز بنانا ہر ڈویلپر اور بلاگر کی ضرورت بن چکا ہے۔ ہر بٹن کے لیے الگ سے CSS لکھنا وقت طلب ہوتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Standard CSS Buttons PRO</strong> کو ایک 100% مفت اور تیز رفتار بٹن لائبریری اور کسٹمائزر کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Standard CSS Buttons PRO क्या है और 200+ Button Designs कैसे काम करते हैं?",
    "1. Standard CSS Buttons PRO क्या है और 200+ बटन डिज़ाइन कैसे काम करते हैं?",
    "1. What Is Standard CSS Buttons PRO and How Do the 200+ Button Designs Work?",
    "1. Standard CSS Buttons PRO کیا ہے اور 200+ بٹن ڈیزائنز کیسے کام کرتے ہیں؟"
  ],
  [
    "पारंपरिक कोड स्निपेट्स अक्सर कॉपी करते वक़्त क्लास क्लैश या ब्रोकन लेआउट पैदा करते हैं. लेकिन हमारा यह एडवांस्ड <strong>Standard CSS Buttons PRO</strong> हर कॉपीड कोड के लिए यूनीक क्लास नेम जनरेट करता है और 200+ ग्रेडिएंट, आउटलाइन, 3D और ग्लोइंग स्टाइल्स के साथ आता है. स्ट्रॉन्ग पासवर्ड्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> और यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देख सकते हैं.",
    "पारंपरिक कोड स्निपेट अक्सर कॉपी करते समय क्लास टकराव या लेआउट समस्या उत्पन्न करते हैं। परंतु हमारा यह उन्नत <strong>Standard CSS Buttons PRO</strong> प्रत्येक कॉपी किए गए कोड के लिए अद्वितीय क्लास नाम बनाता है और 200+ ग्रेडिएंट, आउटलाइन, 3D और ग्लोइंग शैलियों के साथ आता है। पासवर्ड जनरेटर के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> और यूनिट कन्वर्टर के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें।",
    "Copy-pasted snippets from random blogs often introduce class collisions or broken rules. Our <strong>Standard CSS Buttons PRO</strong> generates unique class names automatically across 200+ gradient, outline, 3D, and glowing button styles — while companion tools like <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> are always handy.",
    "عام کوڈ اسنیپٹس اکثر کلاس ٹکراؤ پیدا کرتے ہیں، جبکہ ہمارا <strong>Standard CSS Buttons PRO</strong> ہر کوڈ کے لیے منفرد کلاس بناتا ہے اور 200+ اسٹائلز فراہم کرتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "All Buttons टैब में आपको स्क्रॉल कंटेनर के अंदर 200+ बटन कार्ड्स मिलते हैं. हर कार्ड के नीचे Copy और Edit बटन दिए गए हैं जिससे आप कोड तुरंत क्लिपबोर्ड पर कॉपी कर सकते हैं या सीधा Customize एडिटर में खोल सकते हैं.",
    "All Buttons टैब में आपको स्क्रॉल कंटेनर के भीतर 200+ बटन कार्ड मिलते हैं। प्रत्येक कार्ड के नीचे Copy और Edit बटन दिए गए हैं जिनसे आप कोड तुरंत क्लिपबोर्ड पर कॉपी कर सकते हैं या सीधे Customize संपादक में खोल सकते हैं।",
    "The All Buttons tab displays 200+ button cards inside a scrollable container, each equipped with Copy and Edit buttons so you can copy ready HTML + CSS in one tap or load any style straight into Customize.",
    "All Buttons ٹیب میں 200+ بٹن کارڈز ملتے ہیں جن کے نیچے Copy اور Edit بٹنز دیے گئے ہیں جن سے آپ کوڈ کاپی یا کسٹمائز کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ किसी भी बटन कार्ड पर Copy दबाते ही पूरा HTML + CSS कोड कॉपी हो जाता है और कार्ड पर ग्रीन बॉर्डर हाईलाइट आता है.",
    "कार्यप्रवाह 1.1 के अनुसार किसी भी बटन कार्ड पर Copy दबाते ही संपूर्ण HTML + CSS कोड कॉपी हो जाता है और कार्ड पर ग्रीन बॉर्डर हाईलाइट दिखाई देता है।",
    "Following workflow 1.1, tapping Copy on any card copies the complete HTML + CSS snippet immediately and highlights the card with a green border.",
    "ورک فلو 1.1 کے مطابق کسی بھی کارڈ پر Copy دبانے سے مکمل HTML + CSS کوڈ کاپی ہو جاتا ہے اور کارڈ پر گرین بارڈر نمایاں ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि यह टूल पूरी तरह क्लाइंट-साइड पर चलता है, इसलिए आप बिना किसी लॉगिन या सब्सक्रिप्शन के सभी 200+ बटन डिज़ाइन्स फ़्री यूज़ कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि यह उपकरण पूर्णतः क्लाइंट-साइड पर चलता है, इसलिए आप बिना किसी लॉगिन या सदस्यता के सभी 200+ बटन डिज़ाइन निःशुल्क उपयोग कर सकते हैं।",
    "Following workflow 1.2, because everything runs client-side in your browser, all 200+ button styles are free to use with zero login or subscription walls.",
    "ورک فلو 1.2 کے مطابق چونکہ یہ ٹول براؤزر کے اندر چلتا ہے، اس لیے تمام 200+ ڈیزائنز بغیر لاگ ان یا فیس کے مفت استعمال کیے جا سکتے ہیں۔"
  ],
  [
    "<strong>200+ यूनीक बटन स्टाइल्स:</strong> ग्रेडिएंट्स, आउटलाइन्स, 3D बटन्स और ग्लोइंग कार्ड्स एक ही ग्रिड में मिलते हैं.",
    "<strong>200+ अद्वितीय बटन शैलियाँ:</strong> ग्रेडिएंट, आउटलाइन, 3D बटन और ग्लोइंग कार्ड एक ही ग्रिड में मिलते हैं।",
    "<strong>200+ Unique Button Styles:</strong> Browse gradients, outlines, 3D buttons, and glowing styles in one grid.",
    "<strong>200+ منفرد بٹن اسٹائلز:</strong> گریڈینٹس، آؤٹ لائنز، 3D بٹنز اور گلوئنگ کارڈز ایک ہی گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>वन-क्लिक Copy और Edit:</strong> हर कार्ड पर Copy और Edit बटनों से इंस्टेंट कोड कॉपी या कस्टमाइज़ेशन शुरू करें.",
    "<strong>वन-क्लिक Copy और Edit:</strong> प्रत्येक कार्ड पर Copy और Edit बटनों से त्वरित कोड कॉपी या कस्टमाइज़ेशन प्रारंभ करें।",
    "<strong>One-Click Copy &amp; Edit:</strong> Copy code in one tap or click Edit to customize any style live.",
    "<strong>ون کلک Copy اور Edit:</strong> ہر کارڈ پر Copy اور Edit بٹنز سے فوری کوڈ کاپی یا ایڈٹ کریں۔"
  ],
  [
    "<strong>क्लैश-फ़्री जनरेटेड क्लासेस:</strong> हर एक्सपोर्टेड कोड के साथ यूनीक क्लास नेम बनता है ताकि आपकी साइट के दूसरे स्टाइल्स न बिगड़ें.",
    "<strong>टकराव-रहित जनरेटेड क्लास:</strong> प्रत्येक निर्यातित कोड के साथ अद्वितीय क्लास नाम बनता है ताकि अन्य शैलियाँ प्रभावित न हों।",
    "<strong>Clash-Free Generated Classes:</strong> Every exported snippet uses a unique class name to avoid collisions with existing page CSS.",
    "<strong>ٹکراؤ سے پاک کلاسز:</strong> ہر ایکسپورٹ شدہ کوڈ کے لیے منفرد کلاس نام بنتا ہے تاکہ دیگر اسٹائلز متاثر نہ ہوں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपनी वेबसाइट या ब्लॉग के रंग के मुताबिक़ बटन कार्ड चुनें और Copy बटन दबाएँ.",
    "<strong>जाँच सूची 1.1:</strong> अपनी वेबसाइट या ब्लॉग के रंग के अनुसार बटन कार्ड चुनें और Copy बटन दबाएँ।",
    "<strong>Checklist 1.1:</strong> Pick a button card that matches your site's palette and tap Copy.",
    "<strong>چیک لسٹ 1.1:</strong> اپنی ویب سائٹ یا بلاگ کے مطابق بٹن کارڈ منتخب کریں اور Copy دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> अपनी मर्ज़ी का टेक्स्ट, साइज़ या ग्लो लगाने के लिए कार्ड पर Edit बटन दबाएँ.",
    "<strong>जाँच सूची 1.2:</strong> अपनी इच्छा का टेक्स्ट, आकार या ग्लो लगाने के लिए कार्ड पर Edit बटन दबाएँ।",
    "<strong>Checklist 1.2:</strong> Click Edit on any card to adjust text, dimensions, or glow effects live.",
    "<strong>چیک لسٹ 1.2:</strong> اپنی مرضی کا ٹیکسٹ، سائز یا گلو لگانے کے لیے Edit بٹن دبائیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> रेडी-मेड 200+ बटन स्टाइल्स और लाइव कस्टमाइज़र मिलने से वेबसाइट या ब्लॉगर बटन्स बनाना काफ़ी तेज़ और आसान हो जाता है.",
    "<strong>मुख्य लाभ:</strong> तैयार 200+ बटन शैलियाँ और लाइव कस्टमाइज़र मिलने से वेबसाइट या ब्लॉगर बटन बनाना अत्यंत सरल हो जाता है।",
    "<strong>Core Advantage:</strong> Combining 200+ ready-made button styles with a live customizer speeds up button design for blogs and web apps.",
    "<strong>بنیادی فائدہ:</strong> 200+ تیار بٹن اسٹائلز اور لائیو کسٹمائزر سے ویب سائٹ یا بلاگر بٹنز بنانا نہایت تیز ہو جاتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो to tool aapko seedha home screen par wapas le aata hai. Isse navigation smooth rehta hai aur aapka kaam beech mein nahi rukta.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Button Activity History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Button Activity History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Button Activity History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Button Activity History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में UI डिज़ाइन करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में UI डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On during late-night UI work and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں ڈیزائننگ کے دوران Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Live Customize Studio, Random Button, Glow और Animation ड्रॉपडाउन्स और Saved टैब",
    "3. Live Customize Studio, Random Button, Glow और Animation ड्रॉपडाउन और Saved टैब",
    "3. Live Customize Studio, Random Button, Glow &amp; Animation Dropdowns, and Saved Tab",
    "3. Live Customize Studio، Random Button، Glow اور Animation ڈراپ ڈاؤنز اور Saved ٹیب"
  ],
  [
    "<strong>Customize</strong> टैब में आपको <strong>Random Button</strong>, लाइव प्रीव्यू बॉक्स, 14 साइज़/फ़ॉन्ट/शैडो स्लाइडर्स, 6 कलर सर्कल्स, <strong>Glow</strong> और <strong>Anim</strong> ड्रॉपडाउन्स, ऑप्शनल लिंक फ़ील्ड और लाइव HTML + CSS कोड बॉक्स मिलता है. वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देख सकते हैं.",
    "<strong>Customize</strong> टैब में आपको <strong>Random Button</strong>, लाइव पूर्वावलोकन बॉक्स, 14 आकार/फ़ॉन्ट/शैडो स्लाइडर, 6 रंग विकल्प, <strong>Glow</strong> और <strong>Anim</strong> ड्रॉपडाउन, वैकल्पिक लिंक फ़ील्ड और लाइव HTML + CSS कोड बॉक्स मिलता है। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> और HTML पूर्वावलोकन के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "The <strong>Customize</strong> tab gives you a <strong>Random Button</strong> trigger, live preview area, 14 dimension/typography/shadow sliders, 6 color pickers, <strong>Glow</strong> and <strong>Anim</strong> dropdowns, optional link input, and live HTML + CSS code output — alongside <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "<strong>Customize</strong> ٹیب میں <strong>Random Button</strong>، لائیو پریویو، 14 سلائیڈرز، 6 کلرز، <strong>Glow</strong> اور <strong>Anim</strong> ڈراپ ڈاؤنز اور لائیو HTML + CSS کوڈ ملتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "जब आप अपना बटन कस्टमाइज़ करके <strong>Save</strong> दबाते हैं, तो वह <strong>Saved</strong> टैब में सेव हो जाता है जहाँ से आप Mark, Delete All या Edit करके दोबारा यूज़ कर सकते हैं.",
    "जब आप अपना बटन कस्टमाइज़ करके <strong>Save</strong> दबाते हैं, तो वह <strong>Saved</strong> टैब में सहेजा जाता है जहाँ से आप Mark, Delete All या Edit करके पुनः उपयोग कर सकते हैं।",
    "Tapping <strong>Save</strong> stores your customized button inside the <strong>Saved</strong> tab, complete with Mark selection, Delete All, and Edit actions.",
    "کسٹمائز کرنے کے بعد <strong>Save</strong> دبانے سے بٹن <strong>Saved</strong> ٹیب میں محفوظ ہو جاتا ہے جہاں سے آپ اسے دوبارہ ایڈٹ یا کاپی کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ Random Button दबाने पर नया बटन स्टाइल प्रीव्यू और लाइव कोड बॉक्स दोनों में तुरंत दिखता है.",
    "कार्यप्रवाह 3.1 के अनुसार Random Button दबाने पर नई बटन शैली पूर्वावलोकन और लाइव कोड बॉक्स दोनों में तुरंत दिखाई देती है।",
    "Following workflow 3.1, clicking Random Button updates both the live visual preview and the generated HTML + CSS code immediately.",
    "ورک فلو 3.1 کے مطابق Random Button دبانے سے نیا بٹن پریویو اور لائیو کوڈ باکس دونوں میں فوری نظر آتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आप बटन के साथ कोई URL डालते हैं तो एक्सपोर्टेड कोड में <code>&lt;a href=\"...\"&gt;</code> लिंक के रूप में तैयार होता है.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आप बटन के साथ कोई URL दर्ज करते हैं तो निर्यातित कोड में <code>&lt;a href=\"...\"&gt;</code> लिंक के रूप में तैयार होता है।",
    "Following workflow 3.2, entering a destination URL wraps the exported button cleanly as an <code>&lt;a href=\"...\"&gt;</code> link.",
    "ورک فلو 3.2 کے مطابق اگر آپ کوئی URL شامل کرتے ہیں تو کوڈ <code>&lt;a href=\"...\"&gt;</code> لنک کی صورت میں تیار ہوتا ہے۔"
  ],
  [
    "<strong>लाइव HTML + CSS कोड प्रीव्यू:</strong> हर स्लाइडर, कलर और एनिमेशन बदलने पर कोड बॉक्स तुरंत अपडेट होता है.",
    "<strong>लाइव HTML + CSS कोड पूर्वावलोकन:</strong> प्रत्येक स्लाइडर, रंग और एनिमेशन बदलने पर कोड बॉक्स तुरंत अद्यतन होता है।",
    "<strong>Live HTML + CSS Code Preview:</strong> The code output updates in real time as you adjust sliders, colors, or animations.",
    "<strong>لائیو HTML + CSS کوڈ پریویو:</strong> ہر تبدیلی کے ساتھ کوڈ باکس فوری اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "<strong>Glow और Animation ड्रॉपडाउन्स:</strong> कस्टम ग्लो कलर और एनिमेशन स्पीड्स के साथ स्मूद विज़ुअल इफ़ेक्ट्स चुनें.",
    "<strong>Glow और Animation ड्रॉपडाउन:</strong> कस्टम ग्लो रंग और एनिमेशन गति के साथ आकर्षक दृश्य प्रभाव चुनें।",
    "<strong>Glow &amp; Animation Dropdowns:</strong> Pick glow styles, glow colors, and animation speeds directly from the dropdowns.",
    "<strong>Glow اور Animation ڈراپ ڈاؤنز:</strong> کسٹم گلو کلر اور اینی میشن کے ساتھ بہترین اثرات منتخب کریں۔"
  ],
  [
    "<strong>Saved टैब मैनेजर:</strong> अपने पसंदीदा बटन्स को सेव करें और ज़रूरत पड़ने पर Edit या Delete करें.",
    "<strong>Saved टैब प्रबंधक:</strong> अपने पसंदीदा बटन सहेजें और आवश्यकता पड़ने पर Edit या Delete करें।",
    "<strong>Saved Tab Manager:</strong> Bookmark favorite buttons and edit or remove them anytime from the Saved tab.",
    "<strong>Saved ٹیب مینیجر:</strong> پسندیدہ بٹنز محفوظ کریں اور ضرورت پڑنے پر ایڈٹ یا ڈیلیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Customize टैब में टेक्स्ट, कलर्स और रेडियस सेट करके Copy बटन से कोड कॉपी करें.",
    "<strong>जाँच सूची 3.1:</strong> Customize टैब में टेक्स्ट, रंग और रेडियस निर्धारित करके Copy बटन से कोड कॉपी करें।",
    "<strong>Checklist 3.1:</strong> Configure text, colors, and radius in Customize, then tap Copy to grab the code.",
    "<strong>چیک لسٹ 3.1:</strong> Customize ٹیب میں ٹیکسٹ، رنگ اور ریڈیس سیٹ کر کے Copy دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> बार-बार काम आने वाले बटन्स को Save करके Saved टैब में सुरक्षित रखें.",
    "<strong>जाँच सूची 3.2:</strong> बार-बार उपयोग होने वाले बटन Save करके Saved टैब में सुरक्षित रखें।",
    "<strong>Checklist 3.2:</strong> Save frequently reused buttons to the Saved tab for quick future access.",
    "<strong>چیک لسٹ 3.2:</strong> بار بار استعمال ہونے والے بٹنز محفوظ کر کے Saved ٹیب میں رکھیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> अपनी वेबसाइट के प्राइमरी एक्शन बटन्स के लिए हाई-कॉन्ट्रास्ट टेक्स्ट और रीडेबल फ़ॉन्ट साइज़ (13px–16px) रखें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> अपनी वेबसाइट के मुख्य क्रिया बटनों के लिए स्पष्ट टेक्स्ट और पठनीय फ़ॉन्ट आकार (13px–16px) रखें।",
    "<strong>Best Practice:</strong> Keep strong contrast and readable sizing (13px–16px) on primary action buttons across your site.",
    "<strong>بہترین طریقہ:</strong> اہم بٹنز کے لیے واضح رنگ اور مناسب سائز (13px–16px) رکھیں۔"
  ],
  [
    "4. Button Activity History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Button Activity History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Button Activity History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Button Activity History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Button Activity History</strong> बॉक्स में आपकी कॉपीड और सेव्ड बटन एक्टिविटीज़ शो होती हैं. हर कार्ड पर <strong>Copy</strong>, <strong>Customize</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं.",
    "नीचे <strong>Button Activity History</strong> बॉक्स में आपकी कॉपी और सहेजी गई बटन गतिविधियाँ दिखाई देती हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Customize</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं।",
    "Below sits <strong>Button Activity History</strong> tracking your copied and saved button actions with <strong>Copy</strong>, <strong>Customize</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons on every card.",
    "نیچے <strong>Button Activity History</strong> باکس میں محفوظ سرگرمیوں کے ساتھ <strong>Copy</strong>، <strong>Customize</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Button Activity History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Button Activity History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Button Activity History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Button Activity History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Button Activity History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Button Activity History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Button Activity History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Button Activity History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण अभिलेखों का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important records using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم ریکارڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड बिना किसी सेक्शन के कम हुए तुरंत उसी भाषा में अपडेट हो jaata hai.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड बिना किसी भाग को कम किए तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ بغیر کسی کمی کے اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> हर डेवलपर, ब्लॉगर और डिज़ाइनर के लिए एक भरोसेमंद बटन लाइब्रेरी और कस्टमाइज़र है. अपने बटन्स बनाएँ, कॉपी करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> प्रत्येक डेवलपर, ब्लॉगर और डिज़ाइनर के लिए एक विश्वसनीय बटन लाइब्रेरी और कस्टमाइज़र है। अपने बटन बनाएँ, कॉपी करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> is a dependable button library and customizer for developers, bloggers, and designers — and you can explore more free tools at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Standard CSS Buttons PRO</strong> ہر ڈویلپر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन बटन सूट:</strong> 200+ बटन्स, लाइव कस्टमाइज़र, सेव्ड वॉल्ट, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन बटन सूट:</strong> 200+ बटन, लाइव कस्टमाइज़र, सेव्ड वॉल्ट, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Button Suite:</strong> 200+ button styles, live customizer, saved vault, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون بٹن سوٹ:</strong> 200+ بٹنز، لائیو کسٹمائزر، سیوڈ والٹ، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> अपनी वेबसाइट या ब्लॉग की डिज़ाइन लैंग्वेज के हिसाब से बटन्स चुनें और टेस्ट करें.",
    "<strong>जाँच सूची 6.1:</strong> अपनी वेबसाइट या ब्लॉग की डिज़ाइन शैली के अनुसार बटन चुनें और परीक्षण करें।",
    "<strong>Checklist 6.1:</strong> Choose buttons that fit your site's design language and preview them before publishing.",
    "<strong>چیک لسٹ 6.1:</strong> اپنی ویب سائٹ کے ڈیزائن کے مطابق بٹنز منتخب کریں اور ٹیسٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी बटन एक्टिविटी और बैकअप का JSON फ़ाइल कस्टम नाम से सेव रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण बटन गतिविधि और बैकअप की JSON फ़ाइल कस्टम नाम से सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups of your activity using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم بٹن سرگرمی کا JSON بیک اپ کسٹم فائل نام کے ساتھ محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन कोड और रिस्पॉन्सिव बटन्स का इस्तेमाल करें और अपनी एक्टिविटी का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव स्वच्छ कोड और उत्तरदायी बटन का उपयोग करें और अपनी गतिविधि का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Keep button code clean and responsive, and save a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور ریسپانسیو بٹن کوڈ استعمال کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
          alert(toRest.length + " marked items restored to Button Activity History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Button Activity History!");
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
          a.download = "cssbuttons_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_CSSButtons_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Button Activity History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_CSSButtons_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Standard CSS Buttons PRO",
          backupType: "Button Activity History",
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
            alert("Button Activity History backup successfully imported and restored!");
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



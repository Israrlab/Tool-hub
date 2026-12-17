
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
  try { idx = parseInt(localStorage.getItem("israr_htmlviewer_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_htmlviewer_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_htmlviewer_theme_idx", String(idx)); localStorage.setItem("israr_htmlviewer_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_htmlviewer_theme_idx", String(idx)); } catch (e) {}
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = String(idx);
    var st = document.getElementById("darkmodeStatus");
    if (st) st.textContent = darkOn ? "On" : "Off";

    var lightLinkColors = ["#4f46e5","#9333ea","#059669","#7e22ce","#dc2626","#0284c7","#d97706","#374151","#0d9488","#a21caf","#4d7c0f","#ea580c","#e95a00","#be185d","#0369a1","#b45309","#0284c7","#db2777","#0f766e","#2563eb","#c2410c","#7c3aed","#047857","#e11d48","#d97706","#475569","#65a30d","#9333ea","#ea580c","#0891b2"];
    document.documentElement.style.setProperty("--link-light-accent", lightLinkColors[idx - 1] || "#4f46e5");

    if (!darkOn) {
      document.body.classList.add("light-mode"); try { if (window.__htmlViewerEditor) window.__htmlViewerEditor.setOption("theme", "eclipse"); } catch (e) {} ["__sec2Html","__sec2Css","__sec2Js"].forEach(function(k){ try{ if(window[k]) window[k].setOption("theme","eclipse"); }catch(e){} });
      ["--bg","--panel-bg","--card-bg","--btn-bg","--header-bg","--footer-bg","--accent","--border"].forEach(function(v) { document.documentElement.style.removeProperty(v); });
      return;
    }
    document.body.classList.remove("light-mode"); try { if (window.__htmlViewerEditor) window.__htmlViewerEditor.setOption("theme", "dracula"); } catch (e) {} ["__sec2Html","__sec2Css","__sec2Js"].forEach(function(k){ try{ if(window[k]) window[k].setOption("theme","dracula"); }catch(e){} });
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_htmlviewer_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. SMART HTML VIEWER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initSmartHtmlViewerTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSmartHtmlViewerTool);
    return;
  }

  var urlInput = document.getElementById("urlInput");
  var fetchBtn = document.getElementById("fetchBtn");
  var searchInput = document.getElementById("searchInput");
  var clearSearchBtn = document.getElementById("clearSearchBtn");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var resultBox = document.getElementById("resultBox");
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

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

  var isDarkNow = !document.body.classList.contains("light-mode");
  var editor = CodeMirror.fromTextArea(document.getElementById("htmlCodeEditor"), {
    mode: "htmlmixed",
    lineNumbers: true,
    lineWrapping: true,
    theme: isDarkNow ? "dracula" : "eclipse",
    autoCloseTags: true,
    matchBrackets: true,
    historyEventDelay: 1,
    undoDepth: 1000
  });
  window.__htmlViewerEditor = editor;
  setTimeout(function() {
    try { editor.refresh(); } catch (e) {}
  }, 60);
  window.addEventListener("resize", function() {
    try { editor.refresh(); } catch (e) {}
  });

  /* SMOOTH AUTO-SCROLL WHEN DRAGGING SELECTION HANDLES FOR COPY */
  (function enableSmoothSelectionScroll() {
    var scrollEl = editor.getScrollerElement();
    if (!scrollEl) return;
    var scrollTimer = null;
    var scrollSpeed = 0;

    function startAutoScroll(spd) {
      scrollSpeed = spd;
      if (scrollTimer) return;
      scrollTimer = setInterval(function() {
        if (!scrollSpeed) return;
        var prevTop = scrollEl.scrollTop;
        scrollEl.scrollTop = Math.max(0, Math.min(scrollEl.scrollHeight - scrollEl.clientHeight, scrollEl.scrollTop + scrollSpeed));
        if (scrollEl.scrollTop !== prevTop) {
          editor.refresh();
        }
      }, 24);
    }

    function stopAutoScroll() {
      scrollSpeed = 0;
      if (scrollTimer) {
        clearInterval(scrollTimer);
        scrollTimer = null;
      }
    }

    function handleMovePoint(clientY) {
      var rect = scrollEl.getBoundingClientRect();
      var edgeZone = 46;
      if (clientY < rect.top + edgeZone) {
        var dist = Math.max(4, (rect.top + edgeZone) - clientY);
        startAutoScroll(-Math.min(12, Math.ceil(dist / 5)));
      } else if (clientY > rect.bottom - edgeZone) {
        var dist2 = Math.max(4, clientY - (rect.bottom - edgeZone));
        startAutoScroll(Math.min(12, Math.ceil(dist2 / 5)));
      } else {
        stopAutoScroll();
      }
    }

    scrollEl.addEventListener("touchmove", function(e) {
      if (e.touches && e.touches.length === 1) {
        var sel = window.getSelection && window.getSelection();
        var hasTextSel = !!(sel && sel.toString && sel.toString().length > 0);
        if (hasTextSel || editor.somethingSelected()) {
          handleMovePoint(e.touches[0].clientY);
        }
      }
    }, { passive: true });

    scrollEl.addEventListener("mousemove", function(e) {
      if ((e.buttons & 1) === 1 && (editor.somethingSelected() || (window.getSelection && window.getSelection().toString().length > 0))) {
        handleMovePoint(e.clientY);
      }
    });

    ["touchend", "touchcancel", "mouseup"].forEach(function(evName) {
      document.addEventListener(evName, stopAutoScroll, { passive: true });
    });
  })();

  var defaultCode1 =
    "<!DOCTYPE html>\n" +
    "<html lang=\"en\">\n" +
    "<head>\n" +
    "    <title>Welcome!<\/title>\n" +
    "    <style> body { font-family: sans-serif; text-align: center; background: #f0f0f0; } h1 { color: #333; } <\/style>\n" +
    "<\/head>\n" +
    "<body>\n" +
    "    <h1>Welcome to the VIP HTML Viewer!<\/h1>\n" +
    "    <p>Write your code in the editor and see the live preview below.<\/p>\n" +
    "<\/body>\n" +
    "<\/html>";

  var windowsData = [];
  var activeWindowId = null;
  var winCounter = 1;
  var isSwitchingWindow = false;

  try {
    var savedWins = JSON.parse(localStorage.getItem("israr_htmlviewer_windows_v1") || "null");
    if (Array.isArray(savedWins) && savedWins.length > 0) {
      windowsData = savedWins;
      winCounter = windowsData.length;
    }
  } catch (e) {}

  if (windowsData.length === 0) {
    windowsData = [{ id: "win_" + Date.now(), title: "Window 1", code: defaultCode1 }];
  }
  try {
    var savedActiveId = localStorage.getItem("israr_htmlviewer_active_win_v1");
    if (savedActiveId && windowsData.some(function(w) { return w.id === savedActiveId; })) {
      activeWindowId = savedActiveId;
    } else {
      activeWindowId = windowsData[0].id;
    }
  } catch (e) {
    activeWindowId = windowsData[0].id;
  }

  function persistWindows() {
    try {
      var serializedWins = JSON.stringify(windowsData);
      try { localStorage.setItem("israr_htmlviewer_windows_v1", serializedWins); } catch (lsErr) {}
      try {
        var prevName = String(window.name || "");
        var prefix = "__ISRAR_HV_STATE__:";
        var stateObj = {};
        if (prevName.indexOf(prefix) === 0) {
          try { stateObj = JSON.parse(prevName.slice(prefix.length)) || {}; } catch (pErr) {}
        }
        stateObj.windows = windowsData;
        if (activeWindowId) stateObj.activeWin = String(activeWindowId);
        var namePayload = prefix + JSON.stringify(stateObj);
        if (namePayload.length < 4500000) {
          window.name = namePayload;
        }
      } catch (wnErr) {}
      if (activeWindowId) {
        try { localStorage.setItem("israr_htmlviewer_active_win_v1", String(activeWindowId)); } catch (actErr) {}
      }
    } catch (e) {}
  }

  function detectTitleFromCode(code, fallback) {
    try {
      var m = String(code || "").match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (m && m[1]) {
        var clean = m[1].replace(/\s+/g, " ").trim();
        if (clean && clean !== "Welcome!") return clean.substring(0, 28);
      }
    } catch (e) {}
    return fallback;
  }

  function getActiveWindowObj() {
    return windowsData.find(function(w) { return w.id === activeWindowId; }) || windowsData[0];
  }

  var drawerInlineRenameWinId = null;

  function openThemedRenamePopup(winObj, insideDrawer) {
    if (insideDrawer) {
      var dr = document.getElementById("vg-drawer");
      var ov = document.getElementById("vg-overlay");
      if (dr) dr.classList.add("open");
      if (ov) ov.classList.add("active");
      drawerInlineRenameWinId = winObj.id;
      renderWindowsUI();
      setTimeout(function() {
        var dInp = document.getElementById("drawerInlineRenameInput");
        if (dInp) {
          dInp.value = winObj.title || "";
          try { dInp.focus(); dInp.select(); } catch (e) {}
        }
      }, 30);
      return;
    }

    var modal = document.getElementById("vgThemedRenameModal");
    var inp = document.getElementById("vgRenameInput");
    var saveBtn = document.getElementById("vgRenameSaveBtn");
    var cancelBtn = document.getElementById("vgRenameCancelBtn");
    if (!modal || !inp || !saveBtn || !cancelBtn) return;

    inp.value = winObj.title || "";
    modal.classList.add("active");
    setTimeout(function() {
      try { inp.focus(); inp.select(); } catch (e) {}
    }, 30);

    function closeRenameModal() {
      modal.classList.remove("active");
      saveBtn.onclick = null;
      cancelBtn.onclick = null;
      modal.onclick = null;
      inp.onkeydown = null;
    }

    function commitRename() {
      var val = inp.value ? inp.value.trim() : "";
      if (val) {
        winObj.title = val.substring(0, 32);
        persistWindows();
        renderWindowsUI();
      }
      closeRenameModal();
    }

    cancelBtn.onclick = closeRenameModal;
    modal.onclick = function(ev) { if (ev.target === modal) closeRenameModal(); };
    saveBtn.onclick = commitRename;
    inp.onkeydown = function(ev) {
      if (ev.key === "Enter") { ev.preventDefault(); commitRename(); }
      else if (ev.key === "Escape") { ev.preventDefault(); closeRenameModal(); }
    };
  }

  function closeWinPopover() {
    var pop = document.getElementById("drawerWinPopover");
    if (pop) pop.classList.remove("open");
  }

  document.addEventListener("pointerdown", function(ev) {
    var pop = document.getElementById("drawerWinPopover");
    if (!pop || !pop.classList.contains("open")) return;
    if (pop.contains(ev.target) || (ev.target && ev.target.closest && ev.target.closest("[data-d-settings]"))) return;
    closeWinPopover();
  }, true);

  function openWindowSettingsPopup(winObj, triggerBtn) {
    var pop = document.getElementById("drawerWinPopover");
    var renBtn = document.getElementById("vgWinActRename");
    var delBtn = document.getElementById("vgWinActDelete");
    var copyBtn = document.getElementById("vgWinActCopy");
    var dlBtn = document.getElementById("vgWinActDownload");
    if (!pop) return;

    if (delBtn) {
      delBtn.disabled = (windowsData.length <= 1);
    }
    if (copyBtn) copyBtn.innerHTML = '<i class="fas fa-copy" style="width:14px;"><\/i> Copy';

    pop.classList.add("open");
    if (triggerBtn && triggerBtn.getBoundingClientRect) {
      var rect = triggerBtn.getBoundingClientRect();
      var popW = 155;
      var popH = pop.offsetHeight || 156;
      var leftPos = Math.max(12, Math.min(rect.right - popW, window.innerWidth - popW - 12));
      var topPos = rect.bottom + 4;
      if (topPos + popH > window.innerHeight - 12) {
        topPos = Math.max(12, rect.top - popH - 4);
      }
      pop.style.left = leftPos + "px";
      pop.style.top = topPos + "px";
    }

    if (renBtn) {
      renBtn.onclick = function(e) {
        e.stopPropagation();
        closeWinPopover();
        openThemedRenamePopup(winObj, true);
      };
    }

    if (delBtn) {
      delBtn.onclick = function(e) {
        e.stopPropagation();
        if (windowsData.length <= 1) return;
        closeWinPopover();
        closeWindowById(winObj.id);
      };
    }

    if (copyBtn) {
      copyBtn.onclick = function(e) {
        e.stopPropagation();
        var codeStr = (winObj.id === activeWindowId) ? editor.getValue() : (winObj.code || "");
        israrCopyText(codeStr).then(function(ok) {
          if (ok) {
            copyBtn.innerHTML = '<i class="fas fa-check" style="width:14px;"><\/i> Copied!';
            setTimeout(function() { closeWinPopover(); }, 550);
          }
        });
      };
    }

    if (dlBtn) {
      dlBtn.onclick = function(e) {
        e.stopPropagation();
        var codeStr = (winObj.id === activeWindowId) ? editor.getValue() : (winObj.code || "");
        var safeName = String(winObj.title || "code").replace(/[\/:*?"<>|]+/g, "_").trim() || "code";
        if (!/\.html?$/i.test(safeName)) safeName += ".html";
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([codeStr], { type: "text/html;charset=utf-8" }));
        a.href = u;
        a.download = safeName;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        closeWinPopover();
      };
    }
  }

  function renderWindowsUI() {
    var strip = document.getElementById("winTabsScroll");
    var drawerList = document.getElementById("drawerWindowsList");
    var drawerCount = document.getElementById("drawerWinCount");
    var q = (searchInput && searchInput.value ? searchInput.value.trim().toLowerCase() : "");
    var matchCount = 0;

    if (strip) strip.innerHTML = "";
    if (drawerList) drawerList.innerHTML = "";
    if (drawerCount) drawerCount.textContent = String(windowsData.length);

    windowsData.forEach(function(win, idx) {
      var isActive = (win.id === activeWindowId);
      var isMatch = (q.length > 0 && win.title.toLowerCase().indexOf(q) !== -1);
      if (isMatch) matchCount++;

      if (strip) {
        var chip = document.createElement("div");
        chip.className = "win-tab-chip" + (isActive ? " active" : "") + (isMatch ? " win-match-highlight" : "");
        chip.dataset.winId = win.id;
        chip.innerHTML =
          '<span class="win-tab-title" title="' + escapeHtml(win.title) + '">' + escapeHtml(win.title) + '<\/span>' +
          '<span class="win-tab-rename" title="Rename Title"><i class="fas fa-pen"><\/i><\/span>' +
          (windowsData.length > 1 ? '<span class="win-tab-close" title="Close Window">&times;<\/span>' : '');

        (function bindLongPressDrag(chipEl, winObj, winIdx) {
          var holdTimer = null;
          var isDragging = false;
          var startX = 0, startY = 0;
          var suppressNextClick = false;

          function clearHold() {
            if (holdTimer) {
              clearTimeout(holdTimer);
              holdTimer = null;
            }
          }

          function beginDrag(clientX, clientY) {
            isDragging = true;
            suppressNextClick = true;
            chipEl.style.position = "relative";
            chipEl.style.zIndex = "999";
            chipEl.style.boxShadow = "0 6px 18px rgba(255, 133, 0, 0.55)";
            chipEl.style.transition = "none";
            chipEl.dataset.dragStartX = String(clientX);
            chipEl.dataset.dragStartY = String(clientY);
          }

          function moveDrag(clientX, clientY) {
            if (!isDragging) return;
            var dx = clientX - parseFloat(chipEl.dataset.dragStartX || clientX);
            var dy = clientY - parseFloat(chipEl.dataset.dragStartY || clientY);
            chipEl.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0) scale(1.04)";

            // Reorder window tab position when dragged horizontally across sibling chips
            var parentScroll = chipEl.parentElement;
            if (parentScroll) {
              var siblings = Array.from(parentScroll.querySelectorAll(".win-tab-chip"));
              var myRect = chipEl.getBoundingClientRect();
              var myCenter = myRect.left + myRect.width / 2;
              for (var s = 0; s < siblings.length; s++) {
                var sib = siblings[s];
                if (sib === chipEl) continue;
                var sibRect = sib.getBoundingClientRect();
                var sibCenter = sibRect.left + sibRect.width / 2;
                var sibId = sib.dataset.winId;
                var curPos = windowsData.findIndex(function(w) { return w.id === winObj.id; });
                var targetPos = windowsData.findIndex(function(w) { return w.id === sibId; });
                if (curPos !== -1 && targetPos !== -1 && curPos !== targetPos) {
                  if ((dx > 0 && myCenter > sibCenter && curPos < targetPos) ||
                      (dx < 0 && myCenter < sibCenter && curPos > targetPos)) {
                    var moved = windowsData.splice(curPos, 1)[0];
                    windowsData.splice(targetPos, 0, moved);
                    persistWindows();
                    chipEl.dataset.dragStartX = String(clientX);
                    chipEl.dataset.dragStartY = String(clientY);
                    chipEl.style.transform = "translate3d(0px, 0px, 0) scale(1.04)";
                    renderWindowsUI();
                    var reChip = document.querySelector('#winTabsScroll .win-tab-chip[data-win-id="' + winObj.id + '"]');
                    if (reChip) {
                      reChip.style.position = "relative";
                      reChip.style.zIndex = "999";
                      reChip.style.transform = "scale(1.04)";
                      reChip.style.boxShadow = "0 6px 18px rgba(255, 133, 0, 0.55)";
                      reChip.dataset.dragStartX = String(clientX);
                      reChip.dataset.dragStartY = String(clientY);
                      chipEl = reChip;
                    }
                    break;
                  }
                }
              }
            }
          }

          function endDrag() {
            clearHold();
            if (isDragging) {
              isDragging = false;
              chipEl.style.position = "";
              chipEl.style.zIndex = "";
              chipEl.style.transform = "";
              chipEl.style.boxShadow = "";
              chipEl.style.transition = "";
              setTimeout(function() { suppressNextClick = false; }, 120);
            }
          }

          chipEl.addEventListener("touchstart", function(e) {
            if (e.target.closest(".win-tab-close") || e.target.closest(".win-tab-rename")) return;
            if (!e.touches || e.touches.length !== 1) return;
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            clearHold();
            holdTimer = setTimeout(function() {
              beginDrag(startX, startY);
            }, 380);
          }, { passive: true });

          chipEl.addEventListener("touchmove", function(e) {
            if (!e.touches || e.touches.length !== 1) return;
            var tx = e.touches[0].clientX;
            var ty = e.touches[0].clientY;
            if (!isDragging && holdTimer) {
              if (Math.abs(tx - startX) > 10 || Math.abs(ty - startY) > 10) {
                clearHold();
              }
              return;
            }
            if (isDragging) {
              if (e.cancelable) e.preventDefault();
              moveDrag(tx, ty);
            }
          }, { passive: false });

          chipEl.addEventListener("touchend", endDrag, { passive: true });
          chipEl.addEventListener("touchcancel", endDrag, { passive: true });

          chipEl.addEventListener("mousedown", function(e) {
            if (e.button !== 0) return;
            if (e.target.closest(".win-tab-close") || e.target.closest(".win-tab-rename")) return;
            startX = e.clientX;
            startY = e.clientY;
            clearHold();
            holdTimer = setTimeout(function() {
              beginDrag(startX, startY);
            }, 380);
          });

          window.addEventListener("mousemove", function(e) {
            if (isDragging) {
              moveDrag(e.clientX, e.clientY);
            } else if (holdTimer && (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10)) {
              clearHold();
            }
          });

          window.addEventListener("mouseup", endDrag);

          chipEl.addEventListener("click", function(e) {
            if (suppressNextClick) {
              e.preventDefault();
              e.stopPropagation();
              return;
            }
            if (e.target.closest(".win-tab-close") || e.target.closest(".win-tab-rename")) return;
            switchToWindow(win.id);
          });
        })(chip, win, idx);

        var renBtn = chip.querySelector(".win-tab-rename");
        if (renBtn) {
          renBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            openThemedRenamePopup(win);
          });
        }

        var clsBtn = chip.querySelector(".win-tab-close");
        if (clsBtn) {
          clsBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            closeWindowById(win.id);
          });
        }

        strip.appendChild(chip);
        if (isMatch && matchCount === 1) {
          setTimeout(function() { try { chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (ex) {} }, 30);
        }
      }

      if (drawerList) {
        var dItem = document.createElement("div");
        dItem.className = "drawer-win-item" + (isActive ? " active" : "") + (isMatch ? " win-match-highlight" : "");
        dItem.innerHTML =
          '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + (idx + 1) + '. ' + escapeHtml(win.title) + '<\/span>' +
          '<button type="button" data-d-settings="1" title="Window Settings" style="background:rgba(255,255,255,0.08); border:1px solid var(--border); color:var(--accent, var(--orange-light)); border-radius:5px; width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; cursor:pointer; padding:0;">' +
            '<i class="fas fa-cog" style="font-size:10.5px;"><\/i>' +
          '<\/button>';
        dItem.addEventListener("click", function(e) {
          var gearBtn = e.target.closest("[data-d-settings]");
          if (gearBtn) {
            e.stopPropagation();
            openWindowSettingsPopup(win, gearBtn);
            return;
          }
          switchToWindow(win.id);
          var dr2 = document.getElementById("vg-drawer");
          var ov2 = document.getElementById("vg-overlay");
          if (dr2) dr2.classList.remove("open");
          if (ov2) ov2.classList.remove("active");
        });
        drawerList.appendChild(dItem);

        if (drawerInlineRenameWinId === win.id) {
          var renRow = document.createElement("div");
          renRow.className = "drawer-inline-win-box";
          renRow.innerHTML =
            '<input type="text" id="drawerInlineRenameInput" class="drawer-inline-win-input" value="' + escapeHtml(win.title) + '" maxlength="32" />' +
            '<button type="button" id="drawerInlineRenameSave" class="drawer-inline-win-ok">OK<\/button>';
          renRow.addEventListener("click", function(ev) { ev.stopPropagation(); });
          var rInp = renRow.querySelector("#drawerInlineRenameInput");
          var rOk = renRow.querySelector("#drawerInlineRenameSave");
          function commitDrawerRename() {
            var v = rInp && rInp.value ? rInp.value.trim() : "";
            if (v) win.title = v.substring(0, 32);
            drawerInlineRenameWinId = null;
            persistWindows();
            renderWindowsUI();
          }
          if (rOk) rOk.addEventListener("click", function(ev) { ev.stopPropagation(); commitDrawerRename(); });
          if (rInp) {
            rInp.addEventListener("keydown", function(ev) {
              ev.stopPropagation();
              if (ev.key === "Enter") { ev.preventDefault(); commitDrawerRename(); }
              else if (ev.key === "Escape") { ev.preventDefault(); drawerInlineRenameWinId = null; renderWindowsUI(); }
            });
          }
          drawerList.appendChild(renRow);
        }
      }
    });
  }

  function switchToWindow(winId) {
    var curWin = getActiveWindowObj();
    if (curWin) curWin.code = editor.getValue();
    activeWindowId = winId;
    var nextWin = getActiveWindowObj();
    isSwitchingWindow = true;
    editor.setValue(nextWin ? nextWin.code : "");
    isSwitchingWindow = false;
    persistWindows();
    renderWindowsUI();
    if (activeDrawerSec === "sec2") {
      if (typeof setInlinePreviewMode === "function" && isInlinePreviewOpen) {
        setInlinePreviewMode(false);
        if (smartEditorWrap) smartEditorWrap.style.display = "none";
        var thW = document.getElementById("sec2ThreeBoxesWrap");
        if (thW) thW.style.display = "flex";
      }
      loadActiveWindowIntoSec2();
    }
    renderPreview();
  }

  function createNewWindow(initialCode, customTitle) {
    var curWin = getActiveWindowObj();
    if (curWin) curWin.code = editor.getValue();
    winCounter++;
    var newId = "win_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    var defaultBlank =
      "<!DOCTYPE html>\n" +
      "<html lang=\"en\">\n" +
      "<head>\n" +
      "    <title>Window " + winCounter + "<\/title>\n" +
      "<\/head>\n" +
      "<body>\n" +
      "    <h2>Window " + winCounter + " Ready!<\/h2>\n" +
      "<\/body>\n" +
      "<\/html>";
    var codeToUse = (typeof initialCode === "string") ? initialCode : defaultBlank;
    var titleToUse = customTitle || detectTitleFromCode(codeToUse, "Window " + winCounter);
    windowsData.push({
      id: newId,
      title: titleToUse,
      code: codeToUse,
      sec2: {
        html: "<h2>" + titleToUse + "<\/h2>\n<p>HTML, CSS aur JS yahan likhein.<\/p>",
        css: "body {\n  font-family: sans-serif;\n  padding: 20px;\n}",
        js: "// JS code here"
      }
    });
    activeWindowId = newId;
    isSwitchingWindow = true;
    editor.setValue(codeToUse);
    isSwitchingWindow = false;
    persistWindows();
    renderWindowsUI();
    renderPreview();
    setTimeout(function() {
      var strip = document.getElementById("winTabsScroll");
      if (strip) strip.scrollLeft = strip.scrollWidth;
    }, 40);
  }

  function closeWindowById(winId) {
    if (windowsData.length <= 1) return;
    var idx = windowsData.findIndex(function(w) { return w.id === winId; });
    if (idx === -1) return;
    var targetWin = windowsData[idx];
    showThemedConfirm(
      "Close Window Confirm",
      "Kya aap '" + (targetWin.title || "Window") + "' ko band (delete) karna chahte hain?",
      "OK",
      true,
      function() {
        var curIdx = windowsData.findIndex(function(w) { return w.id === winId; });
        if (curIdx === -1 || windowsData.length <= 1) return;
        windowsData.splice(curIdx, 1);
        if (activeWindowId === winId) {
          var nextObj = windowsData[Math.max(0, curIdx - 1)];
          activeWindowId = nextObj.id;
          isSwitchingWindow = true;
          editor.setValue(nextObj.code);
          isSwitchingWindow = false;
        }
        persistWindows();
        renderWindowsUI();
        renderPreview();
      }
    );
  }

  function promptNewWindowName(fromDrawer) {
    var suggestedName = "Window " + (windowsData.length + 1);
    if (fromDrawer) {
      var dr = document.getElementById("vg-drawer");
      var ov = document.getElementById("vg-overlay");
      if (dr) dr.classList.add("open");
      if (ov) ov.classList.add("active");
      var pBox = document.getElementById("drawerNewWinPrompt");
      if (pBox) {
        pBox.style.display = "block";
        pBox.innerHTML =
          '<div class="drawer-inline-win-box">' +
            '<input type="text" id="drawerCreateWinNameInput" class="drawer-inline-win-input" value="' + escapeHtml(suggestedName) + '" placeholder="Window naam..." maxlength="32" />' +
            '<button type="button" id="drawerCreateWinNameOk" class="drawer-inline-win-ok">Create<\/button>' +
          '<\/div>';
        var cInp = document.getElementById("drawerCreateWinNameInput");
        var cOk = document.getElementById("drawerCreateWinNameOk");
        setTimeout(function() { if (cInp) { try { cInp.focus(); cInp.select(); } catch (e) {} } }, 25);
        function finishDrawerCreate() {
          var chosen = (cInp && cInp.value ? cInp.value.trim() : "") || suggestedName;
          pBox.style.display = "none";
          pBox.innerHTML = "";
          createNewWindow(undefined, chosen.substring(0, 32));
        }
        if (cOk) cOk.addEventListener("click", function(e) { e.stopPropagation(); finishDrawerCreate(); });
        if (cInp) {
          cInp.addEventListener("keydown", function(e) {
            e.stopPropagation();
            if (e.key === "Enter") { e.preventDefault(); finishDrawerCreate(); }
            else if (e.key === "Escape") { e.preventDefault(); pBox.style.display = "none"; pBox.innerHTML = ""; }
          });
        }
      }
      return;
    }

    var existingBar = document.getElementById("topCreateWinPromptBar");
    if (existingBar) { existingBar.remove(); return; }
    var bar = document.createElement("div");
    bar.id = "topCreateWinPromptBar";
    bar.className = "win-search-bar";
    bar.style.marginBottom = "8px";
    bar.innerHTML =
      '<input type="text" id="topCreateWinNameInput" value="' + escapeHtml(suggestedName) + '" placeholder="Window naam likhein..." maxlength="32" autocomplete="off" />' +
      '<button type="button" id="topCreateWinNameOk" class="drawer-inline-win-ok" style="height:26px; padding:0 10px;">Create<\/button>' +
      '<button type="button" id="topCreateWinNameCancel" class="win-search-close" title="Cancel">&times;<\/button>';
    var winTopBarEl = document.getElementById("winTopBar");
    if (winTopBarEl && winTopBarEl.parentNode) {
      winTopBarEl.parentNode.insertBefore(bar, winTopBarEl.nextSibling);
    }
    var tInp = document.getElementById("topCreateWinNameInput");
    var tOk = document.getElementById("topCreateWinNameOk");
    var tCancel = document.getElementById("topCreateWinNameCancel");
    setTimeout(function() { if (tInp) { try { tInp.focus(); tInp.select(); } catch (e) {} } }, 25);
    function finishTopCreate() {
      var chosen = (tInp && tInp.value ? tInp.value.trim() : "") || suggestedName;
      if (bar && bar.parentNode) bar.remove();
      createNewWindow(undefined, chosen.substring(0, 32));
    }
    if (tOk) tOk.addEventListener("click", finishTopCreate);
    if (tCancel) tCancel.addEventListener("click", function() { if (bar && bar.parentNode) bar.remove(); });
    if (tInp) {
      tInp.addEventListener("keydown", function(e) {
        if (e.key === "Enter") { e.preventDefault(); finishTopCreate(); }
        else if (e.key === "Escape") { e.preventDefault(); if (bar && bar.parentNode) bar.remove(); }
      });
    }
  }

  var addWinBtn = document.getElementById("addWindowBtn");
  if (addWinBtn) addWinBtn.addEventListener("click", function() { promptNewWindowName(false); });

  var drawerAddWinBtn = document.getElementById("drawerAddWinBtn");
  if (drawerAddWinBtn) drawerAddWinBtn.addEventListener("click", function(e) { e.stopPropagation(); promptNewWindowName(true); });

  var playPreviewBtn = document.getElementById("playPreviewBtn");
  var smartEditorWrap = document.getElementById("smartEditorWrap");
  var isInlinePreviewOpen = false;

  function setInlinePreviewMode(show) {
    isInlinePreviewOpen = !!show;
    if (smartEditorWrap) {
      smartEditorWrap.classList.toggle("preview-active", isInlinePreviewOpen);
    }
    if (playPreviewBtn) {
      if (isInlinePreviewOpen) {
        playPreviewBtn.innerHTML = '<i class="fas fa-code"><\/i> <span>Code<\/span>';
        playPreviewBtn.style.background = 'linear-gradient(120deg, #10b981, #059669)';
      } else {
        playPreviewBtn.innerHTML = '<i class="fas fa-play"><\/i> <span>Play<\/span>';
        playPreviewBtn.style.background = '';
        try { editor.refresh(); } catch (e) {}
      }
    }
    if (isInlinePreviewOpen) {
      renderPreview();
    }
  }

  if (playPreviewBtn) playPreviewBtn.addEventListener("click", function() {
    var nextShow = !isInlinePreviewOpen;
    setInlinePreviewMode(nextShow);
    var threeWrapEl = document.getElementById("sec2ThreeBoxesWrap");
    if (activeDrawerSec === "sec2" && threeWrapEl) {
      if (nextShow) {
        threeWrapEl.style.display = "none";
        if (smartEditorWrap) {
          smartEditorWrap.style.display = "block";
          smartEditorWrap.classList.add("preview-active");
        }
        renderPreview();
      } else {
        if (smartEditorWrap) {
          smartEditorWrap.classList.remove("preview-active");
          smartEditorWrap.style.display = "none";
        }
        threeWrapEl.style.display = "flex";
        ensureSec2Editors();
        setTimeout(function() {
          try {
            if (cmHtml) cmHtml.refresh();
            if (cmCss) cmCss.refresh();
            if (cmJs) cmJs.refresh();
          } catch (e) {}
        }, 30);
      }
    }
  });

  var winSearchToggleBtn = document.getElementById("winSearchToggleBtn");
  var codeSearchSectionWrap = document.getElementById("codeSearchSectionWrap");

  if (winSearchToggleBtn && codeSearchSectionWrap) {
    winSearchToggleBtn.addEventListener("click", function() {
      var isHidden = (codeSearchSectionWrap.style.display === "none" || !codeSearchSectionWrap.style.display);
      codeSearchSectionWrap.style.display = isHidden ? "block" : "none";
      if (isHidden) {
        if (activeDrawerSec === "sec2") {
          activeSec2EditorKey = "html";
          if (searchInput && searchInput.value.trim()) updateSearch();
        }
        if (searchInput) searchInput.focus();
      } else {
        if (searchInput && searchInput.value) {
          searchInput.value = "";
          updateSearch();
        }
        renderWindowsUI();
      }
    });
  }

  editor.setValue(getActiveWindowObj().code);
  renderWindowsUI();

  function flushActiveWindowNow() {
    try {
      if (typeof syncSec2EditorsToWin === "function" && activeDrawerSec === "sec2") {
        syncSec2EditorsToWin();
      }
      var cw = getActiveWindowObj();
      if (cw && editor) {
        cw.code = editor.getValue();
        persistWindows();
      }
    } catch (e) {}
  }
  window.addEventListener("beforeunload", flushActiveWindowNow);
  window.addEventListener("pagehide", flushActiveWindowNow);
  document.addEventListener("visibilitychange", function() {
    if (document.visibilityState === "hidden") flushActiveWindowNow();
  });

  var activeDrawerSec = "sec1";
  var cmHtml = null, cmCss = null, cmJs = null;
  var activeSec2EditorKey = "html";

  var defaultSec2Template = {
    html: "<h2>Hello Section 2!<\/h2>\n<p>HTML, CSS aur JavaScript 3 alag boxes me likhein.<\/p>\n<button id=\"demoBtn\">Click Test<\/button>\n<p id=\"demoOut\"><\/p>",
    css: "body {\n  font-family: sans-serif;\n  padding: 20px;\n  background: #f8fafc;\n  color: #0f172a;\n}\nbutton {\n  padding: 8px 16px;\n  background: #ff8500;\n  color: #fff;\n  border: 0;\n  border-radius: 6px;\n  font-weight: bold;\n  cursor: pointer;\n}",
    js: "document.getElementById('demoBtn').onclick = function() {\n  document.getElementById('demoOut').textContent = '3-Box Preview Running!';\n};"
  };

  var sec2WindowsData = [];
  var sec2ActiveWindowId = null;
  var sec2WinCounter = 1;
  var sec2InlineRenameWinId = null;

  try {
    var savedS2Wins = JSON.parse(localStorage.getItem("israr_htmlviewer_sec2_windows_v1") || "null");
    if (Array.isArray(savedS2Wins) && savedS2Wins.length > 0) {
      sec2WindowsData = savedS2Wins;
      sec2WinCounter = sec2WindowsData.length;
    }
  } catch (e) {}

  if (sec2WindowsData.length === 0) {
    sec2WindowsData = [{
      id: "s2win_" + Date.now(),
      title: "Sec2 Window 1",
      html: defaultSec2Template.html,
      css: defaultSec2Template.css,
      js: defaultSec2Template.js
    }];
  }

  try {
    var savedS2Active = localStorage.getItem("israr_htmlviewer_sec2_active_win_v1");
    if (savedS2Active && sec2WindowsData.some(function(w) { return w.id === savedS2Active; })) {
      sec2ActiveWindowId = savedS2Active;
    } else {
      sec2ActiveWindowId = sec2WindowsData[0].id;
    }
  } catch (e) {
    sec2ActiveWindowId = sec2WindowsData[0].id;
  }

  function persistSec2Windows() {
    try {
      localStorage.setItem("israr_htmlviewer_sec2_windows_v1", JSON.stringify(sec2WindowsData));
      if (sec2ActiveWindowId) localStorage.setItem("israr_htmlviewer_sec2_active_win_v1", String(sec2ActiveWindowId));
    } catch (e) {}
  }

  function getActiveSec2WindowObj() {
    return sec2WindowsData.find(function(w) { return w.id === sec2ActiveWindowId; }) || sec2WindowsData[0];
  }

  function syncSec2EditorsToWin() {
    var sw = getActiveSec2WindowObj();
    if (!sw) return;
    if (cmHtml) sw.html = cmHtml.getValue();
    if (cmCss) sw.css = cmCss.getValue();
    if (cmJs) sw.js = cmJs.getValue();
    persistSec2Windows();
  }

  function loadActiveSec2WinIntoEditors() {
    ensureSec2Editors();
    var sw = getActiveSec2WindowObj();
    if (!sw) return;
    if (cmHtml && cmHtml.getValue() !== (sw.html || "")) cmHtml.setValue(sw.html || "");
    if (cmCss && cmCss.getValue() !== (sw.css || "")) cmCss.setValue(sw.css || "");
    if (cmJs && cmJs.getValue() !== (sw.js || "")) cmJs.setValue(sw.js || "");
  }

  function ensureSec2Editors() {
    if (cmHtml && cmCss && cmJs) return;
    var themeNow = document.body.classList.contains("light-mode") ? "eclipse" : "dracula";
    var hEl = document.getElementById("sec2HtmlEditor");
    var cEl = document.getElementById("sec2CssEditor");
    var jEl = document.getElementById("sec2JsEditor");
    var initWin = getActiveSec2WindowObj() || defaultSec2Template;
    if (hEl && !cmHtml) {
      cmHtml = CodeMirror.fromTextArea(hEl, { mode: "htmlmixed", lineNumbers: true, lineWrapping: true, theme: themeNow, autoCloseTags: true });
      window.__sec2Html = cmHtml;
      cmHtml.setValue(initWin.html || "");
      cmHtml.on("focus", function() { activeSec2EditorKey = "html"; });
      cmHtml.on("change", function() { syncSec2EditorsToWin(); });
    }
    if (cEl && !cmCss) {
      cmCss = CodeMirror.fromTextArea(cEl, { mode: "css", lineNumbers: true, lineWrapping: true, theme: themeNow });
      window.__sec2Css = cmCss;
      cmCss.setValue(initWin.css || "");
      cmCss.on("focus", function() { activeSec2EditorKey = "css"; });
      cmCss.on("change", function() { syncSec2EditorsToWin(); });
    }
    if (jEl && !cmJs) {
      cmJs = CodeMirror.fromTextArea(jEl, { mode: "javascript", lineNumbers: true, lineWrapping: true, theme: themeNow });
      window.__sec2Js = cmJs;
      cmJs.setValue(initWin.js || "");
      cmJs.on("focus", function() { activeSec2EditorKey = "js"; });
      cmJs.on("change", function() { syncSec2EditorsToWin(); });
    }
  }

  function getCombinedSec2Html() {
    syncSec2EditorsToWin();
    var sw = getActiveSec2WindowObj() || defaultSec2Template;
    var hVal = sw.html || "";
    var cVal = sw.css || "";
    var jVal = sw.js || "";
    var styleOpen = "<" + "style>";
    var styleClose = "<" + "/style>";
    var scriptOpen = "<" + "script>";
    var scriptClose = "<" + "/script>";
    var hasFullDoc = /<!doctype|<html[\s>]/i.test(hVal);
    if (hasFullDoc) {
      var out = hVal;
      if (cVal.trim()) {
        if (/<\/head>/i.test(out)) out = out.replace(/<\/head>/i, styleOpen + "\n" + cVal + "\n" + styleClose + "\n</head>");
        else out = styleOpen + "\n" + cVal + "\n" + styleClose + "\n" + out;
      }
      if (jVal.trim()) {
        if (/<\/body>/i.test(out)) out = out.replace(/<\/body>/i, scriptOpen + "\n" + jVal + "\n" + scriptClose + "\n</body>");
        else out = out + "\n" + scriptOpen + "\n" + jVal + "\n" + scriptClose;
      }
      return out;
    }
    return "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" + styleOpen + "\n" + cVal + "\n" + styleClose + "\n</head>\n<body>\n" + hVal + "\n" + scriptOpen + "\n" + jVal + "\n" + scriptClose + "\n</body>\n</html>";
  }

  function switchToSec2Window(winId) {
    syncSec2EditorsToWin();
    sec2ActiveWindowId = winId;
    persistSec2Windows();
    renderSec2WindowsUI();
    if (typeof setInlinePreviewMode === "function" && isInlinePreviewOpen) {
      setInlinePreviewMode(false);
      if (smartEditorWrap) smartEditorWrap.style.display = "none";
      var thW = document.getElementById("sec2ThreeBoxesWrap");
      if (thW) thW.style.display = "flex";
    }
    loadActiveSec2WinIntoEditors();
  }

  function createNewSec2Window(customTitle) {
    syncSec2EditorsToWin();
    sec2WinCounter++;
    var newId = "s2win_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
    var titleToUse = (customTitle && customTitle.trim()) ? customTitle.trim().substring(0, 32) : ("Sec2 Window " + sec2WinCounter);
    sec2WindowsData.push({
      id: newId,
      title: titleToUse,
      html: "<h2>" + escapeHtml(titleToUse) + "<\/h2>\n<p>HTML box code...<\/p>",
      css: "body {\n  font-family: sans-serif;\n  padding: 16px;\n}",
      js: "// JavaScript code..."
    });
    sec2ActiveWindowId = newId;
    persistSec2Windows();
    renderSec2WindowsUI();
    loadActiveSec2WinIntoEditors();
    setTimeout(function() {
      var strip = document.getElementById("winTabsScroll");
      if (strip) strip.scrollLeft = strip.scrollWidth;
    }, 40);
  }

  function closeSec2WindowById(winId) {
    if (sec2WindowsData.length <= 1) return;
    var idx = sec2WindowsData.findIndex(function(w) { return w.id === winId; });
    if (idx === -1) return;
    var targetWin = sec2WindowsData[idx];
    showThemedConfirm(
      "Close Window Confirm",
      "Kya aap '" + (targetWin.title || "Window") + "' ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        var curIdx = sec2WindowsData.findIndex(function(w) { return w.id === winId; });
        if (curIdx === -1 || sec2WindowsData.length <= 1) return;
        sec2WindowsData.splice(curIdx, 1);
        if (sec2ActiveWindowId === winId) {
          sec2ActiveWindowId = sec2WindowsData[Math.max(0, curIdx - 1)].id;
        }
        persistSec2Windows();
        renderSec2WindowsUI();
        loadActiveSec2WinIntoEditors();
      }
    );
  }

  function renderSec2WindowsUI() {
    var strip = document.getElementById("winTabsScroll");
    var drawerList = document.getElementById("sec2DrawerWindowsList");
    var drawerCount = document.getElementById("sec2DrawerWinCount");
    var q = (searchInput && searchInput.value ? searchInput.value.trim().toLowerCase() : "");

    if (strip) strip.innerHTML = "";
    if (drawerList) drawerList.innerHTML = "";
    if (drawerCount) drawerCount.textContent = String(sec2WindowsData.length);

    sec2WindowsData.forEach(function(win, idx) {
      var isActive = (win.id === sec2ActiveWindowId);
      var isMatch = (q.length > 0 && win.title.toLowerCase().indexOf(q) !== -1);

      if (strip) {
        var chip = document.createElement("div");
        chip.className = "win-tab-chip" + (isActive ? " active" : "") + (isMatch ? " win-match-highlight" : "");
        chip.innerHTML =
          '<span class="win-tab-title" title="' + escapeHtml(win.title) + '">' + escapeHtml(win.title) + '<\/span>' +
          '<span class="win-tab-rename" title="Rename Title"><i class="fas fa-pen"><\/i><\/span>' +
          (sec2WindowsData.length > 1 ? '<span class="win-tab-close" title="Close Window">&times;<\/span>' : '');
        chip.addEventListener("click", function(e) {
          if (e.target.closest(".win-tab-close") || e.target.closest(".win-tab-rename")) return;
          switchToSec2Window(win.id);
        });
        var renBtn = chip.querySelector(".win-tab-rename");
        if (renBtn) {
          renBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            openThemedRenamePopup(win);
          });
        }
        var clsBtn = chip.querySelector(".win-tab-close");
        if (clsBtn) {
          clsBtn.addEventListener("click", function(e) {
            e.stopPropagation();
            closeSec2WindowById(win.id);
          });
        }
        strip.appendChild(chip);
      }

      if (drawerList) {
        var dItem = document.createElement("div");
        dItem.className = "drawer-win-item" + (isActive ? " active" : "") + (isMatch ? " win-match-highlight" : "");
        dItem.innerHTML =
          '<span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">' + (idx + 1) + '. ' + escapeHtml(win.title) + '<\/span>' +
          '<button type="button" data-d-settings="1" title="Window Settings" style="background:rgba(255,255,255,0.08); border:1px solid var(--border); color:var(--accent, var(--orange-light)); border-radius:5px; width:22px; height:22px; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0; cursor:pointer; padding:0;">' +
            '<i class="fas fa-cog" style="font-size:10.5px;"><\/i>' +
          '<\/button>';
        dItem.addEventListener("click", function(e) {
          var gearBtn = e.target.closest("[data-d-settings]");
          if (gearBtn) {
            e.stopPropagation();
            closeWinPopover();
            var pop = document.getElementById("drawerWinPopover");
            var renB = document.getElementById("vgWinActRename");
            var delB = document.getElementById("vgWinActDelete");
            var cpB = document.getElementById("vgWinActCopy");
            var dlB = document.getElementById("vgWinActDownload");
            if (pop) {
              if (delB) delB.disabled = (sec2WindowsData.length <= 1);
              pop.classList.add("open");
              var rect = gearBtn.getBoundingClientRect();
              var popW = 155;
              var popH = pop.offsetHeight || 156;
              var leftPos = Math.max(12, Math.min(rect.right - popW, window.innerWidth - popW - 12));
              var topPos = rect.bottom + 4;
              if (topPos + popH > window.innerHeight - 12) topPos = Math.max(12, rect.top - popH - 4);
              pop.style.left = leftPos + "px";
              pop.style.top = topPos + "px";
              if (renB) renB.onclick = function(ev2) {
                ev2.stopPropagation(); closeWinPopover();
                sec2InlineRenameWinId = win.id; renderSec2WindowsUI();
                setTimeout(function() { var ri = document.getElementById("sec2DrawerInlineRenameInput"); if (ri) { ri.focus(); ri.select(); } }, 25);
              };
              if (delB) delB.onclick = function(ev2) { ev2.stopPropagation(); if (sec2WindowsData.length > 1) { closeWinPopover(); closeSec2WindowById(win.id); } };
              if (cpB) cpB.onclick = function(ev2) { ev2.stopPropagation(); israrCopyText(getCombinedSec2Html()).then(function() { closeWinPopover(); }); };
              if (dlB) dlB.onclick = function(ev2) {
                ev2.stopPropagation();
                var a = document.createElement("a");
                var u = URL.createObjectURL(new Blob([getCombinedSec2Html()], { type: "text/html;charset=utf-8" }));
                a.href = u; a.download = (win.title || "sec2_code") + ".html"; a.click();
                setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
                closeWinPopover();
              };
            }
            return;
          }
          switchToSec2Window(win.id);
          var dr2 = document.getElementById("vg-drawer");
          var ov2 = document.getElementById("vg-overlay");
          if (dr2) dr2.classList.remove("open");
          if (ov2) ov2.classList.remove("active");
        });
        drawerList.appendChild(dItem);

        if (sec2InlineRenameWinId === win.id) {
          var renRow = document.createElement("div");
          renRow.className = "drawer-inline-win-box";
          renRow.innerHTML =
            '<input type="text" id="sec2DrawerInlineRenameInput" class="drawer-inline-win-input" value="' + escapeHtml(win.title) + '" maxlength="32" />' +
            '<button type="button" id="sec2DrawerInlineRenameSave" class="drawer-inline-win-ok">OK<\/button>';
          renRow.addEventListener("click", function(ev) { ev.stopPropagation(); });
          var rInp = renRow.querySelector("#sec2DrawerInlineRenameInput");
          var rOk = renRow.querySelector("#sec2DrawerInlineRenameSave");
          function commitS2Ren() {
            var v = rInp && rInp.value ? rInp.value.trim() : "";
            if (v) win.title = v.substring(0, 32);
            sec2InlineRenameWinId = null;
            persistSec2Windows();
            renderSec2WindowsUI();
          }
          if (rOk) rOk.addEventListener("click", function(ev) { ev.stopPropagation(); commitS2Ren(); });
          if (rInp) rInp.addEventListener("keydown", function(ev) {
            ev.stopPropagation();
            if (ev.key === "Enter") { ev.preventDefault(); commitS2Ren(); }
            else if (ev.key === "Escape") { ev.preventDefault(); sec2InlineRenameWinId = null; renderSec2WindowsUI(); }
          });
          drawerList.appendChild(renRow);
        }
      }
    });
  }

  function promptNewSec2WindowName(fromDrawer) {
    var suggestedName = "Sec2 Window " + (sec2WindowsData.length + 1);
    if (fromDrawer) {
      var pBox = document.getElementById("sec2DrawerNewWinPrompt");
      if (pBox) {
        pBox.style.display = "block";
        pBox.innerHTML =
          '<div class="drawer-inline-win-box">' +
            '<input type="text" id="sec2DrawerCreateWinNameInput" class="drawer-inline-win-input" value="' + escapeHtml(suggestedName) + '" maxlength="32" />' +
            '<button type="button" id="sec2DrawerCreateWinNameOk" class="drawer-inline-win-ok">Create<\/button>' +
          '<\/div>';
        var cInp = document.getElementById("sec2DrawerCreateWinNameInput");
        var cOk = document.getElementById("sec2DrawerCreateWinNameOk");
        setTimeout(function() { if (cInp) { try { cInp.focus(); cInp.select(); } catch (e) {} } }, 25);
        function finishS2DrawerCreate() {
          var chosen = (cInp && cInp.value ? cInp.value.trim() : "") || suggestedName;
          pBox.style.display = "none"; pBox.innerHTML = "";
          createNewSec2Window(chosen);
        }
        if (cOk) cOk.addEventListener("click", function(e) { e.stopPropagation(); finishS2DrawerCreate(); });
        if (cInp) cInp.addEventListener("keydown", function(e) {
          e.stopPropagation();
          if (e.key === "Enter") { e.preventDefault(); finishS2DrawerCreate(); }
          else if (e.key === "Escape") { e.preventDefault(); pBox.style.display = "none"; pBox.innerHTML = ""; }
        });
      }
      return;
    }
    var existingBar = document.getElementById("topCreateWinPromptBar");
    if (existingBar) { existingBar.remove(); return; }
    var bar = document.createElement("div");
    bar.id = "topCreateWinPromptBar";
    bar.className = "win-search-bar";
    bar.style.marginBottom = "8px";
    bar.innerHTML =
      '<input type="text" id="topCreateWinNameInput" value="' + escapeHtml(suggestedName) + '" maxlength="32" autocomplete="off" />' +
      '<button type="button" id="topCreateWinNameOk" class="drawer-inline-win-ok" style="height:26px; padding:0 10px;">Create<\/button>' +
      '<button type="button" id="topCreateWinNameCancel" class="win-search-close" title="Cancel">&times;<\/button>';
    var winTopBarEl = document.getElementById("winTopBar");
    if (winTopBarEl && winTopBarEl.parentNode) winTopBarEl.parentNode.insertBefore(bar, winTopBarEl.nextSibling);
    var tInp = document.getElementById("topCreateWinNameInput");
    var tOk = document.getElementById("topCreateWinNameOk");
    var tCancel = document.getElementById("topCreateWinNameCancel");
    setTimeout(function() { if (tInp) { try { tInp.focus(); tInp.select(); } catch (e) {} } }, 25);
    function finishS2TopCreate() {
      var chosen = (tInp && tInp.value ? tInp.value.trim() : "") || suggestedName;
      if (bar && bar.parentNode) bar.remove();
      createNewSec2Window(chosen);
    }
    if (tOk) tOk.addEventListener("click", finishS2TopCreate);
    if (tCancel) tCancel.addEventListener("click", function() { if (bar && bar.parentNode) bar.remove(); });
    if (tInp) tInp.addEventListener("keydown", function(e) {
      if (e.key === "Enter") { e.preventDefault(); finishS2TopCreate(); }
      else if (e.key === "Escape") { e.preventDefault(); if (bar && bar.parentNode) bar.remove(); }
    });
  }

  var s2DrawerAddBtn = document.getElementById("sec2DrawerAddWinBtn");
  if (s2DrawerAddBtn) s2DrawerAddBtn.addEventListener("click", function(e) { e.stopPropagation(); promptNewSec2WindowName(true); });

  var origAddWinBtn = document.getElementById("addWindowBtn");
  if (origAddWinBtn) {
    var clonedAdd = origAddWinBtn.cloneNode(true);
    origAddWinBtn.parentNode.replaceChild(clonedAdd, origAddWinBtn);
    clonedAdd.addEventListener("click", function() {
      if (activeDrawerSec === "sec2") promptNewSec2WindowName(false);
      else promptNewWindowName(false);
    });
  }

  function getActiveCodeForPlay() {
    if (activeDrawerSec === "sec2") return getCombinedSec2Html();
    return editor.getValue();
  }

  function switchDrawerSection(secKey) {
    activeDrawerSec = (secKey === "sec2") ? "sec2" : "sec1";
    var b1 = document.getElementById("drawerSec1Btn");
    var b2 = document.getElementById("drawerSec2Btn");
    var d1Box = document.getElementById("drawerSection1Box");
    var d2Box = document.getElementById("drawerSection2Box");
    var winBar = document.getElementById("winTopBar");
    var singleWrap = document.getElementById("smartEditorWrap");
    var threeWrap = document.getElementById("sec2ThreeBoxesWrap");
    if (b1) b1.classList.toggle("active", activeDrawerSec === "sec1");
    if (b2) b2.classList.toggle("active", activeDrawerSec === "sec2");
    if (typeof setInlinePreviewMode === "function" && isInlinePreviewOpen) {
      setInlinePreviewMode(false);
      if (smartEditorWrap) smartEditorWrap.classList.remove("preview-active");
    }
    if (activeDrawerSec === "sec2") {
      if (d1Box) d1Box.style.display = "none";
      if (d2Box) d2Box.style.display = "block";
      if (winBar) winBar.style.display = "flex";
      if (singleWrap) singleWrap.style.display = "none";
      if (threeWrap) threeWrap.style.display = "flex";
      renderSec2WindowsUI();
      loadActiveSec2WinIntoEditors();
      setTimeout(function() {
        try { if (cmHtml) cmHtml.refresh(); if (cmCss) cmCss.refresh(); if (cmJs) cmJs.refresh(); } catch (e) {}
      }, 40);
    } else {
      if (d1Box) d1Box.style.display = "block";
      if (d2Box) d2Box.style.display = "none";
      if (winBar) winBar.style.display = "flex";
      if (threeWrap) threeWrap.style.display = "none";
      if (singleWrap) singleWrap.style.display = "block";
      renderWindowsUI();
      setTimeout(function() { try { editor.refresh(); } catch (e) {} }, 40);
    }
  }

  var dSec1Btn = document.getElementById("drawerSec1Btn");
  var dSec2Btn = document.getElementById("drawerSec2Btn");
  if (dSec1Btn) dSec1Btn.addEventListener("click", function(e) { e.stopPropagation(); switchDrawerSection("sec1"); });
  if (dSec2Btn) dSec2Btn.addEventListener("click", function(e) { e.stopPropagation(); switchDrawerSection("sec2"); });

  function renderPreview() {
    try {
      var codeStr = (typeof getActiveCodeForPlay === "function") ? getActiveCodeForPlay() : editor.getValue();
      var d = resultBox.contentWindow.document;
      d.open();
      d.write(codeStr);
      d.close();
    } catch (e) {}
  }
  renderPreview();

  var history = [];
  var recoveryTrash = [];

  function loadHistoryFromStorage() {
    try {
      var savedHist = localStorage.getItem("israr_htmlviewer_history_v2");
      if (savedHist) {
        var parsed = JSON.parse(savedHist);
        if (Array.isArray(parsed)) history = parsed;
      }
      var savedTrash = localStorage.getItem("israr_htmlviewer_recovery_v2");
      if (savedTrash) {
        var parsedTrash = JSON.parse(savedTrash);
        if (Array.isArray(parsedTrash)) recoveryTrash = parsedTrash;
      }
    } catch (e) {
      history = [];
      recoveryTrash = [];
    }
  }
  loadHistoryFromStorage();

  var autoHistTimer = null;
  var lastAutoHistText = "";
  function scheduleAutoHistory() {
    if (autoHistTimer) clearTimeout(autoHistTimer);
    autoHistTimer = setTimeout(function() {
      try {
        var cur = (editor.getValue() || "").trim();
        if (cur.length < 40) return;
        if (cur === lastAutoHistText) return;
        if (history.length > 0 && history[0].text === cur) return;
        if (cur.indexOf("Welcome to the VIP HTML Viewer") !== -1 && cur.length < 400) return;
        lastAutoHistText = cur;
        saveHistFromFetch(cur, "");
      } catch (e) {}
    }, 1800);
  }

  editor.on("change", function() {
    if (!isSwitchingWindow) {
      var curW = getActiveWindowObj();
      if (curW) {
        curW.code = editor.getValue();
        if (/^Window \d+$/.test(curW.title)) {
          var detected = detectTitleFromCode(curW.code, "");
          if (detected) {
            curW.title = detected;
            renderWindowsUI();
          }
        }
        persistWindows();
      }
    }
    renderPreview();
    scheduleAutoHistory();
  });
  editor.getWrapperElement().addEventListener("keyup", flushActiveWindowNow, { passive: true });
  editor.getWrapperElement().addEventListener("touchend", flushActiveWindowNow, { passive: true });

  var searchMarkers = [];
  var selectedSearchMarkers = [];
  var activeMarker = null;
  var selectedMatchIndexes = [];
  var selectModeEnabled = false;
  var curIdx = -1;
  var total = 0;
  var searchMatchCountEl = document.getElementById("searchMatchCount");
  var selectedMatchCountEl = document.getElementById("selectedMatchCount");
  var selectMatchesBtn = document.getElementById("selectMatchesBtn");
  var boundSearchEditors = [];

  function updateSelectedCount() {
    var n = selectedMatchIndexes.length;
    if (selectMatchesBtn) {
      selectMatchesBtn.textContent = "Select (" + n + ")";
      selectMatchesBtn.disabled = total === 0;
      selectMatchesBtn.classList.toggle("active", n > 0);
      selectMatchesBtn.setAttribute("aria-pressed", n > 0 ? "true" : "false");
      selectMatchesBtn.title = "Select the currently highlighted search match. Use Next/Previous to move to another match, then press Select again.";
    }
  }

  function clearSelectedMarkers() {
    selectedSearchMarkers.forEach(function(m) { m.clear(); });
    selectedSearchMarkers = [];
  }

  function refreshSelectedMarkers() {
    clearSelectedMarkers();
    var targetCm = getSearchTargetEditor();
    if (!targetCm) return;
    selectedMatchIndexes.forEach(function(index) {
      var marker = searchMarkers[index];
      var range = marker && marker.find();
      if (range) selectedSearchMarkers.push(targetCm.markText(range.from, range.to, { className: "code-selected-match" }));
    });
    updateSelectedCount();
  }

  function handleSearchEditorClick(cm, event) {
    if (true) return; // Selection is performed with the Select button on the active match.
    if (event.target && event.target.closest && event.target.closest(".CodeMirror-gutters")) return;

    var clientX = event.clientX;
    var clientY = event.clientY;
    if ((clientX == null || clientY == null) && event.changedTouches && event.changedTouches.length) {
      clientX = event.changedTouches[0].clientX;
      clientY = event.changedTouches[0].clientY;
    }
    if (clientX == null || clientY == null) return;

    var pos;
    try { pos = cm.coordsChar({ left:clientX, top:clientY }, "window"); } catch (e) { return; }
    if (!pos) return;

    var hitIndex = -1;
    for (var i = 0; i < searchMarkers.length; i++) {
      var range = searchMarkers[i] && searchMarkers[i].find();
      if (!range) continue;

      // Include the final character position, but avoid selecting a match
      // when the tap is merely on an adjacent character/blank area.
      var fromCoords = cm.charCoords(range.from, "window");
      var lastPos = range.to;
      if (CodeMirror.cmpPos(range.from, range.to) < 0) {
        lastPos = CodeMirror.Pos(range.to.line, Math.max(0, range.to.ch - 1));
      }
      var toCoords = cm.charCoords(lastPos, "window");
      var top = Math.min(fromCoords.top, toCoords.top) - 3;
      var bottom = Math.max(fromCoords.bottom, toCoords.bottom) + 3;
      var left = Math.min(fromCoords.left, toCoords.left) - 3;
      var right = Math.max(fromCoords.right, toCoords.right) + 3;

      var insideVisualRange = clientY >= top && clientY <= bottom &&
        clientX >= left && clientX <= right;
      var insideTextRange = CodeMirror.cmpPos(pos, range.from) >= 0 &&
        CodeMirror.cmpPos(pos, range.to) <= 0;

      if (insideVisualRange || insideTextRange) {
        hitIndex = i;
        break;
      }
    }

    if (hitIndex < 0) return;
    var selectedAt = selectedMatchIndexes.indexOf(hitIndex);
    if (selectedAt >= 0) selectedMatchIndexes.splice(selectedAt, 1);
    else selectedMatchIndexes.push(hitIndex);

    refreshSelectedMarkers();
    if (event.preventDefault) event.preventDefault();
    if (event.stopPropagation) event.stopPropagation();
  }

  function bindSearchSelection(cm) {
    if (!cm || boundSearchEditors.indexOf(cm) !== -1) return;
    boundSearchEditors.push(cm);
    cm.getWrapperElement().addEventListener("click", function(e) { handleSearchEditorClick(cm, e); }, true);
  }

  function getSearchTargetEditor() {
    var target = editor;
    if (activeDrawerSec === "sec2") {
      if (typeof ensureSec2Editors === "function") ensureSec2Editors();
      if (activeSec2EditorKey === "css" && cmCss) target = cmCss;
      else if (activeSec2EditorKey === "js" && cmJs) target = cmJs;
      else if (cmHtml) target = cmHtml;
    }
    bindSearchSelection(target);
    return target;
  }

  function clearSearch() {
    searchMarkers.forEach(function(m) { m.clear(); });
    clearSelectedMarkers();
    if (activeMarker) activeMarker.clear();
    searchMarkers = [];
    selectedMatchIndexes = [];
    selectModeEnabled = false;
    activeMarker = null;
    curIdx = -1;
    total = 0;
    if (prevBtn) prevBtn.disabled = true;
    if (nextBtn) nextBtn.disabled = true;
    if (searchInput) searchInput.placeholder = "Search and Highlight...";
    if (searchMatchCountEl) searchMatchCountEl.textContent = "0 matches";
    if (clearSearchBtn) clearSearchBtn.style.display = "none";
    updateSelectedCount();
    renderWindowsUI();
  }

  function updateSearch() {
    clearSearch();
    var q = searchInput.value.trim();
    if (clearSearchBtn) clearSearchBtn.style.display = q ? "inline-block" : "none";
    if (!q) return;
    var targetCm = getSearchTargetEditor();
    if (!targetCm) return;
    var cur = targetCm.getSearchCursor(q, 0, { caseFold: true });
    while (cur.findNext()) {
      searchMarkers.push(targetCm.markText(cur.from(), cur.to(), { className: "CodeMirror-search-match" }));
    }
    total = searchMarkers.length;
    if (searchMatchCountEl) searchMatchCountEl.textContent = String(total);
    if (selectMatchesBtn) selectMatchesBtn.disabled = total === 0;
    searchInput.placeholder = total ? (total + " matches found") : "No matches";
    if (total > 0) {
      prevBtn.disabled = false;
      nextBtn.disabled = false;
      var beforeY = window.scrollY;
      navigate("next");
      if (window.scrollY !== beforeY) window.scrollTo(0, beforeY);
    } else {
      prevBtn.disabled = true;
      nextBtn.disabled = true;
    }
    updateSelectedCount();
    renderWindowsUI();
  }

  function navigate(dir) {
    if (total === 0) return;
    var targetCm = getSearchTargetEditor();
    if (!targetCm) return;
    var savedWinY = window.scrollY;
    var savedDocTop = document.documentElement.scrollTop;
    if (activeMarker) activeMarker.clear();
    curIdx = dir === "next" ? (curIdx + 1) % total : (curIdx - 1 + total) % total;
    var pos = searchMarkers[curIdx] && searchMarkers[curIdx].find();
    if (pos) {
      activeMarker = targetCm.markText(pos.from, pos.to, { className: "cm-active-match" });
      try {
        var coords = targetCm.charCoords(pos.from, "local");
        var scroller = targetCm.getScrollerElement();
        if (scroller && coords) scroller.scrollTop = Math.max(0, coords.top - (scroller.clientHeight / 3));
      } catch (e) {}
    }
    if (window.scrollY !== savedWinY) window.scrollTo(0, savedWinY);
    if (document.documentElement.scrollTop !== savedDocTop) document.documentElement.scrollTop = savedDocTop;
  }

  function bindSec2BoxSearchClicks() {
    var boxes = document.querySelectorAll("#sec2ThreeBoxesWrap .sec2-sub-box");
    var keys = ["html", "css", "js"];
    boxes.forEach(function(bEl, idx) {
      var k = keys[idx] || "html";
      bEl.addEventListener("click", function() {
        activeSec2EditorKey = k;
        if (searchInput && searchInput.value.trim()) {
          updateSearch();
        }
      });
    });
  }
  bindSec2BoxSearchClicks();

  function bindSec2IndividualBoxControls() {
    var configs = [
      { key: "html", getCm: function() { return cmHtml; }, resetId: "sec2HtmlResetBtn", undoId: "sec2HtmlUndoBtn", dlId: "sec2HtmlDownloadBtn", ext: ".html", mime: "text/html;charset=utf-8" },
      { key: "css",  getCm: function() { return cmCss; },  resetId: "sec2CssResetBtn",  undoId: "sec2CssUndoBtn",  dlId: "sec2CssDownloadBtn",  ext: ".css",  mime: "text/css;charset=utf-8" },
      { key: "js",   getCm: function() { return cmJs; },   resetId: "sec2JsResetBtn",   undoId: "sec2JsUndoBtn",   dlId: "sec2JsDownloadBtn",   ext: ".js",   mime: "application/javascript;charset=utf-8" }
    ];
    var backupBeforeReset = { html: "", css: "", js: "" };

    configs.forEach(function(cfg) {
      var rBtn = document.getElementById(cfg.resetId);
      var uBtn = document.getElementById(cfg.undoId);
      var dBtn = document.getElementById(cfg.dlId);

      if (rBtn) {
        rBtn.addEventListener("click", function(e) {
          e.stopPropagation();
          ensureSec2Editors();
          var cm = cfg.getCm();
          if (!cm) return;
          var curVal = cm.getValue();
          if (curVal && curVal.trim()) {
            backupBeforeReset[cfg.key] = curVal;
          }
          cm.setValue("");
          syncSec2EditorsToWin();
        });
      }

      if (uBtn) {
        uBtn.addEventListener("click", function(e) {
          e.stopPropagation();
          ensureSec2Editors();
          var cm = cfg.getCm();
          if (!cm) return;
          if (!cm.getValue().trim() && backupBeforeReset[cfg.key]) {
            cm.setValue(backupBeforeReset[cfg.key]);
            backupBeforeReset[cfg.key] = "";
            syncSec2EditorsToWin();
            return;
          }
          cm.undo();
          syncSec2EditorsToWin();
        });
      }

      if (dBtn) {
        dBtn.addEventListener("click", function(e) {
          e.stopPropagation();
          ensureSec2Editors();
          var cm = cfg.getCm();
          var codeText = cm ? cm.getValue() : "";
          if (!codeText.trim()) {
            alert("Download karne ke liye code likhein.");
            return;
          }
          var sw = getActiveSec2WindowObj();
          var baseName = ((sw && sw.title) ? sw.title : cfg.key).replace(/[\/:*?"<>|]+/g, "_").trim() || cfg.key;
          var a = document.createElement("a");
          var blobUrl = URL.createObjectURL(new Blob([codeText], { type: cfg.mime }));
          a.href = blobUrl;
          a.download = baseName + "_" + cfg.key + cfg.ext;
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function() { URL.revokeObjectURL(blobUrl); }, 1500);
        });
      }
    });
  }
  bindSec2IndividualBoxControls();


  var progressInterval = null;
  var CORS_PROXIES = [
    function(u) { return "https://proxy.cors.dev/" + u; },
    function(u) { return "https://api.allorigins.win/raw?url=" + encodeURIComponent(u); },
    function(u) { return "https://api.allorigins.win/get?url=" + encodeURIComponent(u); },
    function(u) { return "https://api.codetabs.com/v1/proxy?quest=" + encodeURIComponent(u); },
    function(u) { return "https://cors.eu.org/" + u; },
    function(u) { return "https://thingproxy.freeboard.io/fetch/" + u; },
    function(u) { return "https://yacdn.org/proxy/" + u; },
    function(u) { return "https://corx.envx.cn/fetch?url=" + encodeURIComponent(u) + "&corx-key=corx_wurhkSx9Z5GkXBs85bu8iyqJ-963qATW"; }
  ];

  function isRealHtmlSource(text) {
    if (!text || text.length < 80) return false;
    var t = text.trim();
    var low = t.toLowerCase();
    if (/^title:\s/i.test(t) && !low.includes("<html")) return false;
    if (/^markdown content:/i.test(t)) return false;
    if ((t.match(/^#{1,6}\s/gm) || []).length >= 3 && !low.includes("<html") && !low.includes("<!doctype")) return false;
    var hasDoctype = low.includes("<!doctype");
    var hasHtml = low.includes("<html");
    var hasHead = low.includes("<head");
    var hasBody = low.includes("<body");
    var tagCount = (t.match(/<\/?[a-zA-Z][^>]*>/g) || []).length;
    if (hasDoctype || hasHtml) return true;
    if (hasHead && hasBody) return true;
    if (tagCount >= 15 && (low.includes("<div") || low.includes("<script") || low.includes("<style"))) return true;
    return false;
  }

  function scoreHtmlCandidate(text) {
    if (!text || !isRealHtmlSource(text)) return -1;
    var s = Math.min(text.length, 500000);
    var lower = text.toLowerCase();
    if (lower.includes("<!doctype")) s += 80000;
    if (lower.includes("<html")) s += 60000;
    if (lower.includes("<\/html>")) s += 120000;
    if (lower.includes("<\/body>")) s += 40000;
    if (lower.includes("<head") && lower.includes("<body")) s += 30000;
    if (lower.includes("<script")) s += 5000;
    return s;
  }

  async function tryOneProxy(proxyFn, targetUrl, timeoutMs) {
    timeoutMs = timeoutMs || 28000;
    var proxyUrl = proxyFn(targetUrl);
    var controller = new AbortController();
    var timer = setTimeout(function() { controller.abort(); }, timeoutMs);
    try {
      var res = await fetch(proxyUrl, {
        signal: controller.signal,
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        headers: {
          "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"
        }
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("HTTP " + res.status);
      var ct = (res.headers.get("content-type") || "").toLowerCase();
      if (ct.includes("application/json") || String(proxyUrl).includes("allorigins.win/get") || String(proxyUrl).includes("allorigins")) {
        try {
          var data = await res.json();
          if (data && data.contents) return String(data.contents);
          if (data && data.data) return String(data.data);
        } catch (je) {}
      }
      var text = await res.text();
      if (text.trim().startsWith("{") && (text.includes('"contents"') || text.includes('"data"'))) {
        try {
          var data2 = JSON.parse(text);
          if (data2 && data2.contents) return String(data2.contents);
          if (data2 && data2.data) return String(data2.data);
        } catch (e) {}
      }
      if (!text || text.length < 40) throw new Error("Empty or too short response");
      return text;
    } catch (e) {
      clearTimeout(timer);
      if (e && e.name === "AbortError") throw new Error("Timeout - proxy slow or blocked");
      throw e;
    }
  }

  async function fetchViaProxies(targetUrl) {
    var lastErr = null;
    var candidates = [];
    var parallelCount = Math.min(4, CORS_PROXIES.length);
    var parallel = CORS_PROXIES.slice(0, parallelCount).map(function(fn, idx) {
      return tryOneProxy(fn, targetUrl, 28000)
        .then(function(text) { return { idx: idx, text: text }; })
        .catch(function(e) { lastErr = e; return null; });
    });

    var results = await Promise.all(parallel);
    results.forEach(function(r) {
      if (!r || !r.text || r.text.length < 80) return;
      if (!isRealHtmlSource(r.text)) return;
      candidates.push(r.text);
    });

    if (candidates.length) {
      candidates.sort(function(a, b) { return scoreHtmlCandidate(b) - scoreHtmlCandidate(a); });
      var best = candidates[0];
      var low = best.toLowerCase();
      if ((low.includes("<!doctype") || low.includes("<html")) &&
          (low.includes("<\/html>") || low.includes("<\/body>") || best.length > 3000)) {
        return best;
      }
    }

    for (var i = parallelCount; i < CORS_PROXIES.length; i++) {
      try {
        var text = await tryOneProxy(CORS_PROXIES[i], targetUrl, 25000);
        if (!text || text.length < 80) continue;
        if (!isRealHtmlSource(text)) continue;
        candidates.push(text);
        var low2 = text.toLowerCase();
        if ((low2.includes("<!doctype") || low2.includes("<html")) &&
            (low2.includes("<\/html>") || low2.includes("<\/body>")) && text.length > 1200) {
          break;
        }
      } catch (e) {
        lastErr = e;
      }
    }

    if (!candidates.length) {
      throw lastErr || new Error("HTML source nahi mil saka. Proxies blocked ya network issue.");
    }
    candidates.sort(function(a, b) { return scoreHtmlCandidate(b) - scoreHtmlCandidate(a); });
    return candidates[0];
  }

  async function handleFetch() {
    var url = urlInput.value.trim();
    if (!url) {
      alert("Please enter a website URL first.");
      return;
    }
    if (!/^https?:\/\//i.test(url)) url = "https://" + url;

    fetchBtn.disabled = true;
    fetchBtn.innerHTML = '<div class="loader-cont"><div class="loader"><\/div><span class="loader-num">0<\/span><\/div><span>Fetching...<\/span>';
    var p = 0;
    var ln = fetchBtn.querySelector(".loader-num");

    progressInterval = setInterval(function() {
      if (p < 96) {
        if (p < 25) p += 2;
        else if (p < 55) p += 1;
        else p += 0.5;
        if (ln) ln.textContent = Math.floor(p);
      }
    }, 180);

    try {
      var contents = await fetchViaProxies(url);
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      while (p < 100) {
        p += 3;
        if (ln) ln.textContent = Math.min(100, Math.floor(p));
        await new Promise(function(r) { setTimeout(r, 40); });
      }
      if (ln) ln.textContent = "100";
      await new Promise(function(r) { setTimeout(r, 150); });

      fetchBtn.innerHTML = '<span class="btn-text">Fetch Code<\/span>';
      fetchBtn.disabled = false;

      var code = contents || "<!-- Could not fetch -->";
      var cw = getActiveWindowObj();
      if (cw) {
        cw.code = code;
        cw.title = detectTitleFromCode(code, cw.title);
        persistWindows();
        renderWindowsUI();
      }
      editor.setValue(code);
      saveHistFromFetch(code, url);
      addUserActivity("Fetch HTML URL", url, url);
      var drEl = document.getElementById("vg-drawer");
      var ovEl = document.getElementById("vg-overlay");
      if (drEl) drEl.classList.remove("open");
      if (ovEl) ovEl.classList.remove("active");
    } catch (err) {
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      fetchBtn.innerHTML = '<span class="btn-text">Fetch Code<\/span>';
      fetchBtn.disabled = false;
      var reason = (err && err.message) ? err.message : "Network / CORS issue";
      editor.setValue("<!-- Oops! Code fetch failed\nReason: " + reason + " -->");
    }
  }

  searchInput.addEventListener("input", updateSearch);
  if (clearSearchBtn) clearSearchBtn.addEventListener("click", function() {
    searchInput.value = "";
    updateSearch();
    searchInput.focus();
  });
  nextBtn.addEventListener("click", function() { navigate("next"); });
  prevBtn.addEventListener("click", function() { navigate("prev"); });

  var replaceInputEl = document.getElementById("replaceInput");
  var replaceApplyBtnEl = document.getElementById("replaceApplyBtn");

  if (selectMatchesBtn) {
    selectMatchesBtn.addEventListener("click", function() {
      if (!total || curIdx < 0 || curIdx >= searchMarkers.length) return;
      var currentRange = searchMarkers[curIdx] && searchMarkers[curIdx].find();
      if (!currentRange) return;

      var selectedAt = selectedMatchIndexes.indexOf(curIdx);
      if (selectedAt >= 0) selectedMatchIndexes.splice(selectedAt, 1);
      else selectedMatchIndexes.push(curIdx);

      refreshSelectedMarkers();
      updateSelectedCount();
    });
  }

  function applySearchReplace() {
    var findStr = (searchInput && searchInput.value) ? searchInput.value.trim() : "";
    var repStr = (replaceInputEl && typeof replaceInputEl.value === "string") ? replaceInputEl.value : "";
    var targetCm = getSearchTargetEditor();

    if (!targetCm || !findStr || !total) {
      if (searchInput) searchInput.focus();
      return;
    }

    // If the user selected specific matches, replace only those.
    // If nothing is selected, preserve the convenient Replace All behavior.
    var indexesToReplace = selectedMatchIndexes.length
      ? selectedMatchIndexes.slice()
      : searchMarkers.map(function(marker, index) { return index; });

    var ranges = [];
    indexesToReplace.forEach(function(index) {
      var marker = searchMarkers[index];
      var range = marker && marker.find();
      if (range) ranges.push({ from:range.from, to:range.to });
    });

    if (!ranges.length) return;
    ranges.sort(function(a, b) { return CodeMirror.cmpPos(b.from, a.from); });

    targetCm.operation(function() {
      ranges.forEach(function(range) {
        targetCm.replaceRange(repStr, range.from, range.to, "+input");
      });
    });

    if (typeof syncSec2EditorsToWin === "function" && activeDrawerSec === "sec2") {
      syncSec2EditorsToWin();
    }
    if (!isSwitchingWindow && activeDrawerSec !== "sec2") {
      var curW = getActiveWindowObj();
      if (curW) {
        curW.code = targetCm.getValue();
        persistWindows();
      }
    }

    renderPreview();
    updateSearch();
    if (replaceApplyBtnEl) {
      var oldTxt = replaceApplyBtnEl.textContent;
      replaceApplyBtnEl.textContent = "Done!";
      setTimeout(function() { replaceApplyBtnEl.textContent = oldTxt; }, 900);
    }
  }
  if (replaceApplyBtnEl) replaceApplyBtnEl.addEventListener("click", applySearchReplace);
  if (replaceInputEl) replaceInputEl.addEventListener("keydown", function(e) {
    if (e.key === "Enter") { e.preventDefault(); applySearchReplace(); }
  });
  fetchBtn.addEventListener("click", handleFetch);
  urlInput.addEventListener("keydown", function(e) { if (e.key === "Enter") handleFetch(); });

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

  var lastClearedCode = "";
  var stepStacksByWin = {};
  var isApplyingStepUndoRedo = false;

  function ensureWinStepStack(winId) {
    var key = String(winId || "default");
    if (!stepStacksByWin[key]) {
      stepStacksByWin[key] = {
        past: [],
        future: [],
        lastVal: editor.getValue(),
        lastCur: editor.getCursor()
      };
    }
    return stepStacksByWin[key];
  }

  function recordEditorStepSnapshot() {
    if (isApplyingStepUndoRedo || isSwitchingWindow) return;
    var cw = getActiveWindowObj();
    var st = ensureWinStepStack(cw ? cw.id : "default");
    var nowVal = editor.getValue();
    var nowCur = editor.getCursor();
    if (nowVal === st.lastVal) {
      st.lastCur = { line: nowCur.line, ch: nowCur.ch };
      return;
    }
    st.past.push({
      val: st.lastVal,
      cur: st.lastCur ? { line: st.lastCur.line, ch: st.lastCur.ch } : { line: 0, ch: 0 }
    });
    if (st.past.length > 1000) st.past.shift();
    st.future = [];
    st.lastVal = nowVal;
    st.lastCur = { line: nowCur.line, ch: nowCur.ch };
  }

  function pinRealCodeMirrorCursor() {
    try {
      var doc = editor.getDoc();
      var cur = doc.getCursor();
      var wrap = editor.getWrapperElement();
      if (!wrap) return;
      var stray = wrap.querySelector("#cmVisibleCaretPin");
      if (stray && stray.parentNode) stray.parentNode.removeChild(stray);

      var cursorsLayer = wrap.querySelector(".CodeMirror-cursors");
      var realCursor = cursorsLayer && cursorsLayer.querySelector(".CodeMirror-cursor");
      if (cursorsLayer) {
        cursorsLayer.style.display = "block";
        cursorsLayer.style.visibility = "visible";
        cursorsLayer.style.opacity = "1";
      }
      var coords = editor.charCoords(cur, "local");
      if (realCursor && coords) {
        realCursor.style.display = "block";
        realCursor.style.visibility = "visible";
        realCursor.style.opacity = "1";
        realCursor.style.top = coords.top + "px";
        realCursor.style.left = coords.left + "px";
        realCursor.style.height = Math.max(14, (coords.bottom - coords.top) || 18) + "px";
        realCursor.style.borderLeft = "2px solid " + (document.body.classList.contains("light-mode") ? "#0f172a" : "#ffffff");
      }
    } catch (e) {}
  }

  function keepCursorVisibleAfterAction(targetCursor) {
    try {
      var doc = editor.getDoc();
      if (targetCursor && typeof targetCursor.line === "number") {
        var lineCount = doc.lineCount();
        var safeLine = Math.max(0, Math.min(lineCount - 1, targetCursor.line));
        var lineText = doc.getLine(safeLine) || "";
        var safeCh = Math.max(0, Math.min(lineText.length, targetCursor.ch || 0));
        doc.setCursor({ line: safeLine, ch: safeCh });
      }
      var cur = doc.getCursor();
      editor.scrollIntoView({ line: cur.line, ch: cur.ch }, 90);
      editor.refresh();
      try {
        var cmTa = editor.getInputField && editor.getInputField();
        if (cmTa && typeof cmTa.blur === "function") cmTa.blur();
        if (document.activeElement && typeof document.activeElement.blur === "function") {
          document.activeElement.blur();
        }
      } catch (blurErr) {}
      pinRealCodeMirrorCursor();
      setTimeout(pinRealCodeMirrorCursor, 20);
      setTimeout(pinRealCodeMirrorCursor, 80);
    } catch (e) {}
  }

  editor.on("change", function() {
    recordEditorStepSnapshot();
  });

  var clearBtnEl = document.getElementById("clearBtn");
  if (clearBtnEl) clearBtnEl.addEventListener("click", function() {
    var prevVal = editor.getValue();
    var prevCur = editor.getCursor();
    if (prevVal) lastClearedCode = prevVal;
    var cw = getActiveWindowObj();
    var st = ensureWinStepStack(cw ? cw.id : "default");
    if (prevVal !== st.lastVal) {
      st.past.push({ val: st.lastVal, cur: st.lastCur ? { line: st.lastCur.line, ch: st.lastCur.ch } : { line: 0, ch: 0 } });
      st.future = [];
    }
    isApplyingStepUndoRedo = true;
    editor.setValue("");
    st.lastVal = "";
    st.lastCur = { line: 0, ch: 0 };
    isApplyingStepUndoRedo = false;
    updateSearch();
    keepCursorVisibleAfterAction({ line: 0, ch: 0 });
  });

  var undoBtnEl = document.getElementById("undoBtn");
  if (undoBtnEl) undoBtnEl.addEventListener("click", function() {
    var cw = getActiveWindowObj();
    var st = ensureWinStepStack(cw ? cw.id : "default");
    var curVal = editor.getValue();
    var curPos = editor.getCursor();

    if (!st.past.length && lastClearedCode && curVal === "") {
      st.past.push({ val: "", cur: { line: 0, ch: 0 } });
      st.lastVal = lastClearedCode;
      st.lastCur = prevCursorOrEnd(lastClearedCode);
      isApplyingStepUndoRedo = true;
      editor.setValue(lastClearedCode);
      isApplyingStepUndoRedo = false;
      lastClearedCode = "";
      keepCursorVisibleAfterAction(st.lastCur);
      return;
    }

    if (!st.past.length) {
      editor.undo();
      keepCursorVisibleAfterAction(editor.getCursor());
      return;
    }

    var prevSnap = st.past.pop();
    st.future.push({
      val: curVal,
      cur: curPos ? { line: curPos.line, ch: curPos.ch } : { line: 0, ch: 0 }
    });
    if (st.future.length > 1000) st.future.shift();

    isApplyingStepUndoRedo = true;
    editor.setValue(prevSnap.val);
    st.lastVal = prevSnap.val;
    st.lastCur = prevSnap.cur || { line: 0, ch: 0 };
    if (cw) {
      cw.code = prevSnap.val;
      persistWindows();
    }
    isApplyingStepUndoRedo = false;
    renderPreview();
    keepCursorVisibleAfterAction(st.lastCur);
  });

  function prevCursorOrEnd(str) {
    var lines = String(str || "").split("\n");
    var lastL = Math.max(0, lines.length - 1);
    return { line: lastL, ch: lines[lastL].length };
  }

  var redoBtnEl = document.getElementById("redoBtn");
  if (redoBtnEl) redoBtnEl.addEventListener("click", function() {
    var cw = getActiveWindowObj();
    var st = ensureWinStepStack(cw ? cw.id : "default");
    var curVal = editor.getValue();
    var curPos = editor.getCursor();

    if (!st.future.length) {
      editor.redo();
      keepCursorVisibleAfterAction(editor.getCursor());
      return;
    }

    var nextSnap = st.future.pop();
    st.past.push({
      val: curVal,
      cur: curPos ? { line: curPos.line, ch: curPos.ch } : { line: 0, ch: 0 }
    });
    if (st.past.length > 1000) st.past.shift();

    isApplyingStepUndoRedo = true;
    editor.setValue(nextSnap.val);
    st.lastVal = nextSnap.val;
    st.lastCur = nextSnap.cur || { line: 0, ch: 0 };
    if (cw) {
      cw.code = nextSnap.val;
      persistWindows();
    }
    isApplyingStepUndoRedo = false;
    renderPreview();
    keepCursorVisibleAfterAction(st.lastCur);
  });

  var copyBtnEl = document.getElementById("copyBtn");
  if (copyBtnEl) copyBtnEl.addEventListener("click", function() {
    var val = editor.getValue();
    if (!val) return;
    israrCopyText(val).then(function(ok) {
      if (ok) {
        var o = copyBtnEl.innerHTML;
        copyBtnEl.innerHTML = '<i class="fas fa-check"><\/i> Copied';
        setTimeout(function() { copyBtnEl.innerHTML = o; }, 2000); keepCursorVisibleAfterAction(editor.getCursor());
      }
    });
  });

  var pasteBtnEl = document.getElementById("pasteBtn");
  if (pasteBtnEl) pasteBtnEl.addEventListener("click", function() {
    navigator.clipboard.readText().then(function(t) {
      editor.replaceSelection(t);
      keepCursorVisibleAfterAction(editor.getCursor());
    }).catch(function() {
      alert("Paste permission not available.");
    });
  });

  var cutBtnEl = document.getElementById("cutBtn");
  if (cutBtnEl) cutBtnEl.addEventListener("click", function() {
    var sel = editor.getSelection();
    var targetText = sel ? sel : editor.getValue();
    if (!targetText) return;
    israrCopyText(targetText).then(function(ok) {
      if (ok) {
        if (sel) {
          editor.replaceSelection("");
        } else {
          lastClearedCode = targetText;
          editor.setValue("");
        }
        var o = cutBtnEl.innerHTML;
        cutBtnEl.innerHTML = '<i class="fas fa-check"><\/i> Cut!';
        setTimeout(function() { cutBtnEl.innerHTML = o; }, 1600); keepCursorVisibleAfterAction(editor.getCursor());
      }
    });
  });

  /* 50 HTML / CSS / JAVASCRIPT OPEN & CLOSE TAGS */
  var FIFTY_TAGS = [
    { label: "<html><\/html>", desc: "HTML Root Document Tag", code: "<!DOCTYPE html>\n<html lang=\"en\">\n\n<\/html>" },
    { label: "<head><\/head>", desc: "Document Head Metadata", code: "<head>\n  <meta charset=\"UTF-8\">\n  <title>Page Title<\/title>\n<\/head>" },
    { label: "<body><\/body>", desc: "Main Visible Body", code: "<body>\n  \n<\/body>" },
    { label: "<style><\/style>", desc: "Internal CSS Stylesheet", code: "<style>\n  body {\n    margin: 0;\n    font-family: sans-serif;\n  }\n<\/style>" },
    { label: "<script><\/script>", desc: "JavaScript Code Block", code: "<script>\n  console.log('Hello Israr Tool Zone');\n<\/script>" },
    { label: "<title><\/title>", desc: "Browser Tab Title", code: "<title>My Web Page<\/title>" },
    { label: "<div><\/div>", desc: "Block Container Division", code: "<div class=\"box\">\n  Content here\n<\/div>" },
    { label: "<span><\/span>", desc: "Inline Text Wrapper", code: "<span class=\"badge\">Text<\/span>" },
    { label: "<h1><\/h1>", desc: "Main Heading Level 1", code: "<h1>Main Heading<\/h1>" },
    { label: "<h2><\/h2>", desc: "Sub Heading Level 2", code: "<h2>Section Heading<\/h2>" },
    { label: "<h3><\/h3>", desc: "Card Heading Level 3", code: "<h3>Card Title<\/h3>" },
    { label: "<p><\/p>", desc: "Paragraph Text Block", code: "<p>Write your paragraph text here.<\/p>" },
    { label: "<a href=\"\"><\/a>", desc: "Hyperlink Anchor Tag", code: "<a href=\"https://www.technoisrar.in/\" target=\"_blank\">Visit Link<\/a>" },
    { label: "<img src=\"\" alt=\"\">", desc: "Responsive Image Tag", code: "<img src=\"https://via.placeholder.com/300x160\" alt=\"Sample Image\" style=\"max-width:100%;height:auto;\">" },
    { label: "<button><\/button>", desc: "Interactive Click Button", code: "<button type=\"button\" onclick=\"alert('Clicked!')\">Click Me<\/button>" },
    { label: "<form><\/form>", desc: "HTML User Input Form", code: "<form action=\"#\" method=\"post\">\n  <input type=\"text\" placeholder=\"Enter name\" required>\n  <button type=\"submit\">Submit<\/button>\n<\/form>" },
    { label: "<input type=\"text\">", desc: "Text Input Field", code: "<input type=\"text\" placeholder=\"Type here...\">" },
    { label: "<textarea><\/textarea>", desc: "Multi-line Text Box", code: "<textarea rows=\"4\" placeholder=\"Write message...\"><\/textarea>" },
    { label: "<select><option><\/option><\/select>", desc: "Dropdown Select Menu", code: "<select>\n  <option value=\"1\">Option 1<\/option>\n  <option value=\"2\">Option 2<\/option>\n<\/select>" },
    { label: "<label><\/label>", desc: "Form Input Label", code: "<label for=\"inp1\">Your Name:<\/label>" },
    { label: "<ul><li><\/li><\/ul>", desc: "Unordered Bullet List", code: "<ul>\n  <li>Item One<\/li>\n  <li>Item Two<\/li>\n<\/ul>" },
    { label: "<ol><li><\/li><\/ol>", desc: "Ordered Numbered List", code: "<ol>\n  <li>Step One<\/li>\n  <li>Step Two<\/li>\n<\/ol>" },
    { label: "<table><tr><td><\/td><\/tr><\/table>", desc: "HTML Data Table", code: "<table border=\"1\" cellpadding=\"8\">\n  <tr><th>Name<\/th><th>Role<\/th><\/tr>\n  <tr><td>Israr<\/td><td>Developer<\/td><\/tr>\n<\/table>" },
    { label: "<header><\/header>", desc: "Semantic Page Header", code: "<header>\n  <h1>Website Header<\/h1>\n<\/header>" },
    { label: "<nav><\/nav>", desc: "Navigation Links Bar", code: "<nav>\n  <a href=\"#home\">Home<\/a> | <a href=\"#about\">About<\/a>\n<\/nav>" },
    { label: "<main><\/main>", desc: "Main Content Area", code: "<main>\n  <p>Primary page content<\/p>\n<\/main>" },
    { label: "<section><\/section>", desc: "Content Section Block", code: "<section>\n  <h2>Section Title<\/h2>\n  <p>Details here.<\/p>\n<\/section>" },
    { label: "<article><\/article>", desc: "Blog / Article Container", code: "<article>\n  <h2>Article Headline<\/h2>\n  <p>Article body text.<\/p>\n<\/article>" },
    { label: "<aside><\/aside>", desc: "Sidebar / Note Box", code: "<aside>\n  <p>Quick Tip or Sidebar<\/p>\n<\/aside>" },
    { label: "<footer><\/footer>", desc: "Semantic Page Footer", code: "<footer>\n  <p>&copy; 2026 Israr Tool Zone<\/p>\n<\/footer>" },
    { label: "<video controls><\/video>", desc: "HTML5 Video Player", code: "<video width=\"320\" controls>\n  <source src=\"movie.mp4\" type=\"video/mp4\">\n<\/video>" },
    { label: "<audio controls><\/audio>", desc: "HTML5 Audio Player", code: "<audio controls>\n  <source src=\"audio.mp3\" type=\"audio/mpeg\">\n<\/audio>" },
    { label: "<canvas><\/canvas>", desc: "2D/3D Drawing Canvas", code: "<canvas id=\"myCanvas\" width=\"300\" height=\"150\"><\/canvas>" },
    { label: "<svg><\/svg>", desc: "Vector SVG Graphic", code: "<svg width=\"60\" height=\"60\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#ff8500\"/><\/svg>" },
    { label: "<iframe src=\"\"><\/iframe>", desc: "Embedded Frame", code: "<iframe src=\"https://example.com\" width=\"100%\" height=\"250\" style=\"border:0;\"><\/iframe>" },
    { label: "<strong><\/strong>", desc: "Bold Important Text", code: "<strong>Bold Text<\/strong>" },
    { label: "<em><\/em>", desc: "Italic Emphasized Text", code: "<em>Italic Text<\/em>" },
    { label: "<code><\/code>", desc: "Inline Code Snippet", code: "<code>console.log(123);<\/code>" },
    { label: "<pre><\/pre>", desc: "Preformatted Code Block", code: "<pre>\nLine 1\n  Line 2\n<\/pre>" },
    { label: "<blockquote><\/blockquote>", desc: "Highlighted Quote Block", code: "<blockquote>Important quote goes here.<\/blockquote>" },
    { label: "<details><summary><\/summary><\/details>", desc: "Expandable Accordion", code: "<details>\n  <summary>Click to Expand<\/summary>\n  <p>Hidden details revealed!<\/p>\n<\/details>" },
    { label: "<dialog><\/dialog>", desc: "Native Modal Dialog", code: "<dialog open>\n  <p>Popup Dialog Box<\/p>\n<\/dialog>" },
    { label: "<progress><\/progress>", desc: "Progress Bar Indicator", code: "<progress value=\"70\" max=\"100\">70%<\/progress>" },
    { label: "<link rel=\"stylesheet\">", desc: "External CSS Link", code: "<link rel=\"stylesheet\" href=\"style.css\">" },
    { label: "<meta name=\"viewport\">", desc: "Mobile Responsive Meta", code: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">" },
    { label: "/* CSS Flexbox */", desc: "CSS Flex Center Layout", code: ".flex-box {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n}" },
    { label: "/* CSS Grid */", desc: "CSS Responsive Grid", code: ".grid-box {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 10px;\n}" },
    { label: "/* CSS Gradient & Shadow */", desc: "Modern Card Styling", code: ".vip-card {\n  background: linear-gradient(135deg, #4f46e5, #06b6d4);\n  border-radius: 12px;\n  padding: 16px;\n  box-shadow: 0 8px 20px rgba(0,0,0,0.25);\n}" },
    { label: "document.getElementById()", desc: "JS DOM Element Selector", code: "const el = document.getElementById('demo');\nel.textContent = 'Updated by JS!';" },
    { label: "addEventListener('click')", desc: "JS Click Event Handler", code: "document.querySelector('button').addEventListener('click', () => {\n  alert('Button Pressed!');\n});" }
  ];

  /* 50 MINI CODING COURSES (~200 WORDS / COMPLETE HTML + CSS + JS WORKING LESSONS) */
  var FIFTY_COURSES = [
    { title: "Course 1: HTML + CSS + JS Basic Structure", topic: "Complete starter webpage with interactive button & styling" },
    { title: "Course 2: Responsive Profile Card Design", topic: "Flexbox card layout, avatar circle & follow toggle JS" },
    { title: "Course 3: Interactive Counter App", topic: "Increment, decrement, reset buttons with live DOM update" },
    { title: "Course 4: Live Digital Clock & Date", topic: "setInterval real-time clock formatted with CSS neon glow" },
    { title: "Course 5: Dark & Light Theme Switcher", topic: "CSS variables & classList.toggle theme button" },
    { title: "Course 6: Simple To-Do Task List", topic: "Add, complete & delete tasks dynamically in JavaScript" },
    { title: "Course 7: Gradient Button Hover Effects", topic: "CSS transitions, linear-gradient & click ripple feedback" },
    { title: "Course 8: Instant Password Generator", topic: "Random strong password creator with copy button" },
    { title: "Course 9: Live Word & Character Counter", topic: "Textarea input listener calculating words & letters" },
    { title: "Course 10: Responsive Navigation Bar", topic: "Mobile-friendly flex navbar with active link highlight" },
    { title: "Course 11: Simple Calculator (Add/Sub/Mul/Div)", topic: "Two-number math operations with clean grid UI" },
    { title: "Course 12: Random Hex Color Generator", topic: "Generate & preview background colors with hex code" },
    { title: "Course 13: FAQ Accordion Toggle Box", topic: "Expand/collapse question answers smoothly with JS" },
    { title: "Course 14: Live Search Filter List", topic: "Filter items instantaneously as user types in input" },
    { title: "Course 15: Modal Popup Box Example", topic: "Open & close centered overlay popup with backdrop" },
    { title: "Course 16: Star Rating Widget", topic: "Interactive 1-to-5 star selector with feedback text" },
    { title: "Course 17: BMI Health Calculator", topic: "Height & weight inputs computing BMI category" },
    { title: "Course 18: Image Gallery Lightbox", topic: "Click thumbnail cards to preview enlarged image" },
    { title: "Course 19: Animated Progress Bar", topic: "Smooth percentage bar controlled by buttons" },
    { title: "Course 20: Contact Form Validation", topic: "Check empty fields & email format before submit" },
    { title: "Course 21: Temperature Converter (C to F)", topic: "Live Celsius and Fahrenheit conversion inputs" },
    { title: "Course 22: Random Quote Generator", topic: "Array of motivational quotes with Next Quote button" },
    { title: "Course 23: Stopwatch Timer (Start/Stop/Reset)", topic: "Millisecond timer built with JavaScript intervals" },
    { title: "Course 24: Tabbed Content Switcher", topic: "Switch between Home, About & Contact tabs cleanly" },
    { title: "Course 25: Show / Hide Password Toggle", topic: "Switch input type between password and text" },
    { title: "Course 26: Discount & GST Price Calculator", topic: "Calculate final payable price after discount & tax" },
    { title: "Course 27: CSS Grid 3-Column Pricing Table", topic: "Responsive Basic, Pro & VIP plan cards" },
    { title: "Course 28: Toast Notification Alert", topic: "Slide-in bottom notification banner with auto-hide" },
    { title: "Course 29: Dice Roller Mini Game", topic: "Random 1-6 dice roll with score tracker" },
    { title: "Course 30: Tip & Bill Splitter App", topic: "Split restaurant bill among friends easily" },
    { title: "Course 31: Typing Speed Test Mini", topic: "Measure words per minute on a sample sentence" },
    { title: "Course 32: CSS Glassmorphism Card", topic: "Backdrop-filter blur card over colorful background" },
    { title: "Course 33: Age Calculator from Birth Year", topic: "Compute exact age in years from DOB input" },
    { title: "Course 34: Digital Sticky Notes Board", topic: "Create colorful quick notes in browser grid" },
    { title: "Course 35: Text Case Converter", topic: "Convert text to UPPERCASE, lowercase & Title Case" },
    { title: "Course 36: Countdown Timer (Seconds)", topic: "Set seconds and count down to zero with alert" },
    { title: "Course 37: Rock Paper Scissors Game", topic: "Play against computer with win/loss scoreboard" },
    { title: "Course 38: CSS Loading Spinner Animations", topic: "Pure CSS rotating ring & pulsing dots loaders" },
    { title: "Course 39: Simple Quiz App (3 Questions)", topic: "Multiple choice quiz with instant score result" },
    { title: "Course 40: RGB Color Slider Mixer", topic: "Red, Green, Blue range sliders updating live color" },
    { title: "Course 41: Palindrome Word Checker", topic: "Check if a word reads the same backward" },
    { title: "Course 42: Multiplication Table Generator", topic: "Enter any number to print 1 to 10 table" },
    { title: "Course 43: Reading Progress Indicator", topic: "Top scroll bar showing article scroll percentage" },
    { title: "Course 44: Currency INR to USD Converter", topic: "Quick rupee to dollar calculator with rate input" },
    { title: "Course 45: Even / Odd & Prime Number Checker", topic: "Math helper checking number properties" },
    { title: "Course 46: CSS Custom Checkbox & Toggle Switch", topic: "Styled iOS-like ON/OFF toggle switch" },
    { title: "Course 47: Copy to Clipboard Utility", topic: "One-click text copy with Copied! confirmation" },
    { title: "Course 48: Simple Expense Tracker", topic: "Add income/expense items and view net balance" },
    { title: "Course 49: Responsive Footer with Social Links", topic: "Clean 3-column website footer layout" },
    { title: "Course 50: Complete Mini Landing Page", topic: "Hero section, feature cards, CTA button & JS alert" }
  ];

  function buildCourseCode(courseObj, index) {
    var num = index + 1;
    var samples = {
      1: {
        css: "body{font-family:Arial,sans-serif;background:#0f172a;color:#fff;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.card{background:#1e293b;padding:22px;border-radius:14px;max-width:360px;text-align:center;border:1px solid #38bdf8}button{background:#ff8500;color:#fff;border:none;padding:10px 18px;border-radius:8px;font-weight:bold;cursor:pointer}",
        body: "<div class=\"card\"><h2>Course 1: Web Basics<\/h2><p>HTML builds structure, CSS adds colors and layout, and JavaScript makes buttons interactive.<\/p><button id=\"btn1\">Run Action<\/button><p id=\"msg1\"><\/p><\/div>",
        js: "document.getElementById('btn1').onclick=function(){document.getElementById('msg1').textContent='Great! JavaScript is working live!';};"
      },
      2: {
        css: "body{font-family:sans-serif;background:#111827;color:#f9fafb;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.p-card{background:#1f2937;padding:24px;border-radius:16px;text-align:center;width:300px;box-shadow:0 8px 24px rgba(0,0,0,.4)}.avatar{width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,#ff5e00,#ffb347);margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:bold}button{background:#4f46e5;color:#fff;border:none;padding:9px 20px;border-radius:20px;cursor:pointer;font-weight:bold}",
        body: "<div class=\"p-card\"><div class=\"avatar\">IT<\/div><h3>Israr Tool Zone<\/h3><p>Frontend Web Creator &amp; Blogger<\/p><button id=\"fBtn\">Follow<\/button><\/div>",
        js: "var f=false;document.getElementById('fBtn').onclick=function(){f=!f;this.textContent=f?'Following ✓':'Follow';this.style.background=f?'#059669':'#4f46e5';};"
      },
      3: {
        css: "body{font-family:sans-serif;background:#0a0a1a;color:#fff;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.box{background:#171738;padding:24px;border-radius:14px;text-align:center;border:1px solid #6366f1}.num{font-size:44px;font-weight:800;color:#ffb347;margin:10px 0}button{padding:8px 14px;margin:4px;border:none;border-radius:8px;font-weight:bold;cursor:pointer;background:#343473;color:#fff}",
        body: "<div class=\"box\"><h3>Course 3: Live Counter<\/h3><div class=\"num\" id=\"cnt\">0<\/div><button onclick=\"upd(-1)\">- Minus<\/button><button onclick=\"upd(0)\">Reset<\/button><button onclick=\"upd(1)\">+ Plus<\/button><\/div>",
        js: "var c=0;function upd(v){c=(v===0)?0:c+v;document.getElementById('cnt').textContent=c;}"
      },
      4: {
        css: "body{font-family:monospace;background:#02101a;color:#38bdf8;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0}.clk{background:#0a2538;padding:24px 30px;border-radius:14px;border:1px solid #0ea5e9;text-align:center}.time{font-size:32px;font-weight:bold;letter-spacing:2px}",
        body: "<div class=\"clk\"><div>LIVE DIGITAL CLOCK<\/div><div class=\"time\" id=\"tm\">00:00:00<\/div><small id=\"dt\"><\/small><\/div>",
        js: "function tick(){var d=new Date();document.getElementById('tm').textContent=d.toLocaleTimeString();document.getElementById('dt').textContent=d.toDateString();}tick();setInterval(tick,1000);"
      }
    };

    var chosen = samples[num] || {
      css: "body{font-family:Arial,sans-serif;background:#0f172a;color:#f8fafc;padding:20px;margin:0}.lesson-card{max-width:440px;margin:20px auto;background:#1e293b;border:1px solid #ff8500;border-radius:14px;padding:18px;box-shadow:0 8px 22px rgba(0,0,0,.35)}h2{color:#ffb347;margin:0 0 8px;font-size:18px}p{font-size:13.5px;line-height:1.6;color:#cbd5e1}input{width:100%;padding:9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;margin:8px 0;box-sizing:border-box}button{background:linear-gradient(120deg,#ff5e00,#ff8500);color:#fff;border:none;padding:10px 16px;border-radius:8px;font-weight:bold;cursor:pointer;width:100%}.out{margin-top:10px;padding:10px;border-radius:8px;background:rgba(16,185,129,.15);color:#34d399;font-weight:bold;font-size:13px}",
      body: "<div class=\"lesson-card\"><h2>" + escapeHtml(courseObj.title) + "<\/h2><p><strong>Lesson Goal:<\/strong> " + escapeHtml(courseObj.topic) + ". Is mini project me HTML structure, CSS card design aur JavaScript DOM logic ek saath seekhein.<\/p><input id=\"uInp\" type=\"text\" placeholder=\"Apna text ya value likhein...\"><button id=\"runLessonBtn\">Test Live Code<\/button><div class=\"out\" id=\"lessonOut\">Output yahan dikhega...<\/div><\/div>",
      js: "document.getElementById('runLessonBtn').addEventListener('click',function(){var v=document.getElementById('uInp').value.trim()||'Sample Demo Value';document.getElementById('lessonOut').textContent='Course " + num + " Output: '+v+' ('+new Date().toLocaleTimeString()+')';});"
    };

    return "<!DOCTYPE html>\n" +
      "<html lang=\"en\">\n" +
      "<head>\n" +
      "  <meta charset=\"UTF-8\">\n" +
      "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
      "  <title>" + courseObj.title + "<\/title>\n" +
      "  <style>\n    " + chosen.css + "\n  <\/style>\n" +
      "<\/head>\n" +
      "<body>\n" +
      "  " + chosen.body + "\n" +
      "  <script>\n    " + chosen.js + "\n  <\/script>\n" +
      "<\/body>\n" +
      "<\/html>";
  }

  var tagsDdBtn = document.getElementById("tagsDdBtn");
  var tagsDdMenu = document.getElementById("tagsDdMenu");
  var tagsDdList = document.getElementById("tagsDdList");
  var tagsDdSearch = document.getElementById("tagsDdSearch");

  var courseDdBtn = document.getElementById("courseDdBtn");
  var courseDdMenu = document.getElementById("courseDdMenu");
  var courseDdList = document.getElementById("courseDdList");
  var courseDdSearch = document.getElementById("courseDdSearch");
  var ctrlDdBackdrop = document.getElementById("ctrlDdBackdrop");

  var eTagsBtn = document.getElementById("editorTagsDdBtn");
  var eCourseBtn = document.getElementById("editorCourseDdBtn");

  function closeAllCtrlDropdowns() {
    if (tagsDdMenu) tagsDdMenu.classList.remove("open");
    if (courseDdMenu) courseDdMenu.classList.remove("open");
    if (ctrlDdBackdrop) ctrlDdBackdrop.classList.remove("open");
    if (tagsDdBtn) tagsDdBtn.setAttribute("aria-expanded", "false");
    if (courseDdBtn) courseDdBtn.setAttribute("aria-expanded", "false");
    if (eTagsBtn) eTagsBtn.setAttribute("aria-expanded", "false");
    if (eCourseBtn) eCourseBtn.setAttribute("aria-expanded", "false");
  }

  if (eTagsBtn && tagsDdMenu) {
    eTagsBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var willOpen = !tagsDdMenu.classList.contains("open");
      closeAllCtrlDropdowns();
      if (willOpen) {
        renderTagsDropdown("");
        if (tagsDdSearch) tagsDdSearch.value = "";
        tagsDdMenu.classList.add("open");
        if (ctrlDdBackdrop) ctrlDdBackdrop.classList.add("open");
        eTagsBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  if (eCourseBtn && courseDdMenu) {
    eCourseBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var willOpen = !courseDdMenu.classList.contains("open");
      closeAllCtrlDropdowns();
      if (willOpen) {
        renderCoursesDropdown("");
        if (courseDdSearch) courseDdSearch.value = "";
        courseDdMenu.classList.add("open");
        if (ctrlDdBackdrop) ctrlDdBackdrop.classList.add("open");
        eCourseBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  if (ctrlDdBackdrop) {
    ctrlDdBackdrop.addEventListener("click", closeAllCtrlDropdowns);
  }
  var tagsDdCloseBtn = document.getElementById("tagsDdCloseBtn");
  if (tagsDdCloseBtn) tagsDdCloseBtn.addEventListener("click", closeAllCtrlDropdowns);
  var courseDdCloseBtn = document.getElementById("courseDdCloseBtn");
  if (courseDdCloseBtn) courseDdCloseBtn.addEventListener("click", closeAllCtrlDropdowns);

  function renderTagsDropdown(filterText) {
    if (!tagsDdList) return;
    var q = (filterText || "").toLowerCase().trim();
    tagsDdList.innerHTML = "";
    FIFTY_TAGS.forEach(function(item, i) {
      if (q && item.label.toLowerCase().indexOf(q) === -1 && item.desc.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ctrl-dd-item";
      btn.innerHTML =
        '<span class="ctrl-dd-item-title">' + (i + 1) + '. ' + escapeHtml(item.label) + '<\/span>' +
        '<span class="ctrl-dd-item-sub">' + escapeHtml(item.desc) + '<\/span>';
      btn.addEventListener("click", function() {
        closeAllCtrlDropdowns();
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var doc = editor.getDoc();
        var cursor = doc.getCursor();
        if (doc.somethingSelected()) {
          doc.replaceSelection(item.code + "\n");
        } else {
          doc.replaceRange(item.code + "\n", cursor);
        }
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = editor.getValue();
          persistWindows();
        }
        renderPreview();
        setTimeout(function() { try { editor.focus(); } catch (e) {} }, 30);
      });
      tagsDdList.appendChild(btn);
    });
  }

  function renderCoursesDropdown(filterText) {
    if (!courseDdList) return;
    var q = (filterText || "").toLowerCase().trim();
    courseDdList.innerHTML = "";
    FIFTY_COURSES.forEach(function(cItem, i) {
      if (q && cItem.title.toLowerCase().indexOf(q) === -1 && cItem.topic.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ctrl-dd-item";
      btn.innerHTML =
        '<span class="ctrl-dd-item-title">' + escapeHtml(cItem.title) + '<\/span>' +
        '<span class="ctrl-dd-item-sub">' + escapeHtml(cItem.topic) + '<\/span>';
      btn.addEventListener("click", function() {
        var fullCode = buildCourseCode(cItem, i);
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = fullCode;
          cw.title = "Course " + (i + 1);
          persistWindows();
          renderWindowsUI();
        }
        editor.setValue(fullCode);
        editor.focus();
        closeAllCtrlDropdowns();
      });
      courseDdList.appendChild(btn);
    });
  }

  var dTagsBtn = document.getElementById("drawerTagsAccBtn");
  var dTagsPanel = document.getElementById("drawerTagsAccPanel");
  var dTagsList = document.getElementById("drawerTagsScrollList");
  var dTagsInp = document.getElementById("drawerTagsSearchInput");

  var dCourseBtn = document.getElementById("drawerCourseAccBtn");
  var dCoursePanel = document.getElementById("drawerCourseAccPanel");
  var dCourseList = document.getElementById("drawerCourseScrollList");
  var dCourseInp = document.getElementById("drawerCourseSearchInput");

  function fillDrawerTags(filterStr) {
    if (!dTagsList) return;
    var q = (filterStr || "").toLowerCase().trim();
    dTagsList.innerHTML = "";
    FIFTY_TAGS.forEach(function(item, i) {
      if (q && item.label.toLowerCase().indexOf(q) === -1 && item.desc.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-slim-item";
      btn.innerHTML =
        '<span class="drawer-slim-item-t">' + (i + 1) + '. ' + escapeHtml(item.label) + '<\/span>' +
        '<span class="drawer-slim-item-s">' + escapeHtml(item.desc) + '<\/span>';
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        closeDrawerAfterPick();
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var doc = editor.getDoc();
        var cursor = doc.getCursor();
        if (doc.somethingSelected()) {
          doc.replaceSelection(item.code + "\n");
        } else {
          doc.replaceRange(item.code + "\n", cursor);
        }
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = editor.getValue();
          persistWindows();
        }
        renderPreview();
        setTimeout(function() { try { editor.focus(); } catch (err) {} }, 40);
      });
      dTagsList.appendChild(btn);
    });
  }

  function fillDrawerCourses(filterStr) {
    if (!dCourseList) return;
    var q = (filterStr || "").toLowerCase().trim();
    dCourseList.innerHTML = "";
    FIFTY_COURSES.forEach(function(cItem, i) {
      if (q && cItem.title.toLowerCase().indexOf(q) === -1 && cItem.topic.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-slim-item";
      btn.innerHTML =
        '<span class="drawer-slim-item-t">' + escapeHtml(cItem.title) + '<\/span>' +
        '<span class="drawer-slim-item-s">' + escapeHtml(cItem.topic) + '<\/span>';
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var fullCode = buildCourseCode(cItem, i);
        closeDrawerAfterPick();
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = fullCode;
          cw.title = "Course " + (i + 1);
          persistWindows();
          renderWindowsUI();
        }
        editor.setValue(fullCode);
        renderPreview();
        setTimeout(function() { try { editor.focus(); } catch (err) {} }, 40);
      });
      dCourseList.appendChild(btn);
    });
  }

  if (dTagsBtn && dTagsPanel) {
    dTagsBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var openNow = (dTagsPanel.style.display === "none" || !dTagsPanel.style.display);
      dTagsPanel.style.display = openNow ? "flex" : "none";
      dTagsBtn.classList.toggle("open", openNow);
      dTagsBtn.setAttribute("aria-expanded", String(openNow));
      if (openNow) {
        if (dTagsInp) dTagsInp.value = "";
        fillDrawerTags("");
      }
    });
  }
  if (dTagsInp) {
    dTagsInp.addEventListener("input", function() { fillDrawerTags(dTagsInp.value); });
  }

  if (dCourseBtn && dCoursePanel) {
    dCourseBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var openNow = (dCoursePanel.style.display === "none" || !dCoursePanel.style.display);
      dCoursePanel.style.display = openNow ? "flex" : "none";
      dCourseBtn.classList.toggle("open", openNow);
      dCourseBtn.setAttribute("aria-expanded", String(openNow));
      if (openNow) {
        if (dCourseInp) dCourseInp.value = "";
        fillDrawerCourses("");
      }
    });
  }
  if (dCourseInp) {
    dCourseInp.addEventListener("input", function() { fillDrawerCourses(dCourseInp.value); });
  }

  /* DRAWER SCROLLABLE TAGS & COURSE DROPDOWNS */
  var drawerTagsToggle = document.getElementById("drawerTagsToggle");
  var drawerTagsBody = document.getElementById("drawerTagsBody");
  var drawerTagsList = document.getElementById("drawerTagsList");
  var drawerTagsSearch = document.getElementById("drawerTagsSearch");

  var drawerCourseToggle = document.getElementById("drawerCourseToggle");
  var drawerCourseBody = document.getElementById("drawerCourseBody");
  var drawerCourseList = document.getElementById("drawerCourseList");
  var drawerCourseSearch = document.getElementById("drawerCourseSearch");

  function closeDrawerAfterPick() {
    var dr = document.getElementById("vg-drawer");
    var ov = document.getElementById("vg-overlay");
    var mt = document.getElementById("vg-menu-toggle");
    if (dr) dr.classList.remove("open");
    if (ov) ov.classList.remove("active");
    if (mt) mt.setAttribute("aria-expanded", "false");
  }

  function renderDrawerTags(filterText) {
    if (!drawerTagsList) return;
    var q = (filterText || "").toLowerCase().trim();
    drawerTagsList.innerHTML = "";
    FIFTY_TAGS.forEach(function(item, i) {
      if (q && item.label.toLowerCase().indexOf(q) === -1 && item.desc.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-dd-item";
      btn.innerHTML =
        '<span class="drawer-dd-item-t">' + (i + 1) + '. ' + escapeHtml(item.label) + '<\/span>' +
        '<span class="drawer-dd-item-s">' + escapeHtml(item.desc) + '<\/span>';
      btn.addEventListener("click", function() {
        closeDrawerAfterPick();
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var doc = editor.getDoc();
        var cursor = doc.getCursor();
        if (doc.somethingSelected()) {
          doc.replaceSelection(item.code + "\n");
        } else {
          doc.replaceRange(item.code + "\n", cursor);
        }
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = editor.getValue();
          persistWindows();
        }
        renderPreview();
        setTimeout(function() { try { editor.focus(); } catch (e) {} }, 40);
      });
      drawerTagsList.appendChild(btn);
    });
  }

  function renderDrawerCourses(filterText) {
    if (!drawerCourseList) return;
    var q = (filterText || "").toLowerCase().trim();
    drawerCourseList.innerHTML = "";
    FIFTY_COURSES.forEach(function(cItem, i) {
      if (q && cItem.title.toLowerCase().indexOf(q) === -1 && cItem.topic.toLowerCase().indexOf(q) === -1) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "drawer-dd-item";
      btn.innerHTML =
        '<span class="drawer-dd-item-t">' + escapeHtml(cItem.title) + '<\/span>' +
        '<span class="drawer-dd-item-s">' + escapeHtml(cItem.topic) + '<\/span>';
      btn.addEventListener("click", function() {
        var fullCode = buildCourseCode(cItem, i);
        closeDrawerAfterPick();
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        var cw = getActiveWindowObj();
        if (cw) {
          cw.code = fullCode;
          cw.title = "Course " + (i + 1);
          persistWindows();
          renderWindowsUI();
        }
        editor.setValue(fullCode);
        renderPreview();
        setTimeout(function() { try { editor.focus(); } catch (e) {} }, 40);
      });
      drawerCourseList.appendChild(btn);
    });
  }

  if (drawerTagsToggle && drawerTagsBody) {
    drawerTagsToggle.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isHidden = (drawerTagsBody.style.display === "none" || !drawerTagsBody.style.display);
      drawerTagsBody.style.display = isHidden ? "flex" : "none";
      drawerTagsToggle.classList.toggle("open", isHidden);
      drawerTagsToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        if (drawerTagsSearch) drawerTagsSearch.value = "";
        renderDrawerTags("");
      }
    });
  }
  if (drawerTagsSearch) {
    drawerTagsSearch.addEventListener("input", function() {
      renderDrawerTags(drawerTagsSearch.value);
    });
  }

  if (drawerCourseToggle && drawerCourseBody) {
    drawerCourseToggle.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isHidden = (drawerCourseBody.style.display === "none" || !drawerCourseBody.style.display);
      drawerCourseBody.style.display = isHidden ? "flex" : "none";
      drawerCourseToggle.classList.toggle("open", isHidden);
      drawerCourseToggle.setAttribute("aria-expanded", String(isHidden));
      if (isHidden) {
        if (drawerCourseSearch) drawerCourseSearch.value = "";
        renderDrawerCourses("");
      }
    });
  }
  if (drawerCourseSearch) {
    drawerCourseSearch.addEventListener("input", function() {
      renderDrawerCourses(drawerCourseSearch.value);
    });
  }


  function triggerReliableCodeDownload(contentStr, fileName) {
    var text = String(contentStr || "");
    if (!text.trim()) {
      alert("Code box me koi code nahi hai.");
      return;
    }
    var fname = fileName || "code.html";
    try {
      var blob = new Blob([text], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = fname;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(function() {
        try { a.remove(); } catch (e) {}
        try { URL.revokeObjectURL(url); } catch (e) {}
      }, 2000);
    } catch (err) {
      try {
        var dataUri = "data:text/html;charset=utf-8," + encodeURIComponent(text);
        var a2 = document.createElement("a");
        a2.href = dataUri;
        a2.download = fname;
        a2.style.display = "none";
        document.body.appendChild(a2);
        a2.click();
        setTimeout(function() { try { a2.remove(); } catch (e) {} }, 1200);
      } catch (err2) {
        alert("Download start nahi ho saka.");
      }
    }
  }

  var downloadBtnEl = document.getElementById("downloadBtn");
  if (downloadBtnEl) {
    downloadBtnEl.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var codeToSave = "";
      if (typeof activeDrawerSec !== "undefined" && activeDrawerSec === "sec2" && typeof getCombinedSec2Html === "function") {
        codeToSave = getCombinedSec2Html();
      } else {
        var curWin = (typeof getActiveWindowObj === "function") ? getActiveWindowObj() : null;
        codeToSave = (editor && typeof editor.getValue === "function") ? editor.getValue() : (curWin ? (curWin.code || "") : "");
      }
      var baseTitle = "code";
      try {
        var activeW = (typeof activeDrawerSec !== "undefined" && activeDrawerSec === "sec2")
          ? ((typeof getActiveSec2WindowObj === "function") ? getActiveSec2WindowObj() : null)
          : ((typeof getActiveWindowObj === "function") ? getActiveWindowObj() : null);
        if (activeW && activeW.title) {
          baseTitle = String(activeW.title).replace(/[\/:*?"<>|]+/g, "_").trim() || "code";
        }
      } catch (ex) {}
      if (!/\.html?$/i.test(baseTitle)) baseTitle += ".html";
      triggerReliableCodeDownload(codeToSave, baseTitle);
    });
  }

  function extractPageTitle(code) {
    try {
      var m = String(code || "").match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      if (m && m[1]) return m[1].replace(/\s+/g, " ").trim().substring(0, 80);
    } catch (e) {}
    return "";
  }

  function saveHistFromFetch(code, sourceUrl) {
    loadHistoryFromStorage();
    var cur = (code || "").trim();
    if (!cur) return;
    if (history.length > 0 && history[0].text === cur) {
      renderHist();
      return;
    }
    var title = extractPageTitle(cur);
    var e = {
      id: Date.now(),
      text: cur,
      words: cur.split(/\s+/).filter(Boolean).length,
      chars: cur.length,
      timestamp: new Date().toISOString(),
      url: sourceUrl || "",
      title: title || ""
    };
    history.unshift(e);
    if (history.length > 200) history.pop();
    try { localStorage.setItem("israr_htmlviewer_history_v2", JSON.stringify(history)); } catch (ex) {}
    renderHist();
  }

  function saveCode() {
    loadHistoryFromStorage();
    var isSec2 = (activeDrawerSec === "sec2");
    var sec2Parts = null;
    var cur = "";
    if (isSec2) {
      if (typeof ensureSec2Editors === "function") ensureSec2Editors();
      sec2Parts = {
        html: cmHtml ? cmHtml.getValue() : "",
        css: cmCss ? cmCss.getValue() : "",
        js: cmJs ? cmJs.getValue() : ""
      };
      cur = ((typeof getCombinedSec2Html === "function") ? getCombinedSec2Html() : (sec2Parts.html + "\n" + sec2Parts.css + "\n" + sec2Parts.js)).trim();
    } else {
      cur = editor.getValue().trim();
    }
    if (!cur) {
      alert("Editor is empty. Nothing to save.");
      return;
    }
    if (!isSec2 && history.length > 0 && history[0].text === cur && history[0].sectionType !== "sec2") {
      alert("This code is already the latest in history.");
      return;
    }
    var e = {
      id: Date.now(),
      text: cur,
      sectionType: isSec2 ? "sec2" : "sec1",
      sec2Parts: sec2Parts,
      words: cur.split(/\s+/).filter(Boolean).length,
      chars: cur.length,
      timestamp: new Date().toISOString(),
      url: (urlInput && urlInput.value.trim()) || "",
      title: extractPageTitle(cur)
    };
    history.unshift(e);
    if (history.length > 200) history.pop();
    try { localStorage.setItem("israr_htmlviewer_history_v2", JSON.stringify(history)); } catch (ex) {}
    renderHist();
    alert("Code successfully saved to history!"); keepCursorVisibleAfterAction(editor.getCursor());
    addUserActivity("Save Code", (isSec2 ? "Section 2" : "Section 1") + ": " + cur.substring(0, 30) + "...", "");
  }
  var saveBtnEl = document.getElementById("saveBtn");
  if (saveBtnEl) saveBtnEl.addEventListener("click", saveCode);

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
    return safeText.replace(regex, "<mark>$1<\/mark>");
  }

  function loadHist() {
    loadHistoryFromStorage();
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    if (!historyList) return;
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = ((historySearch && historySearch.value) || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      var hay = ((item.text || "") + " " + (item.url || "") + " " + (item.title || "")).toLowerCase();
      return hay.includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty. Fetch or Save code to add items.<\/p>';
      updDelAll();
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: true });
      var secLabel = (item.sectionType === "sec2") ? "Section 2" : "Section 1";
      var snippet = (item.text || "").substring(0, 60).replace(/\n/g, " ");
      var highlightedSec = highlightSearchTerm(secLabel, searchTerm);
      var highlightedText = highlightSearchTerm(snippet, searchTerm);
      var urlLine = item.url ? '<div class="hist-time-line hist-url-line" style="color:var(--accent, var(--orange-light));text-decoration:underline;">URL: ' + escapeHtml(item.url) + '<\/div>' : "";

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line"><span style="color:var(--accent, var(--orange-light))">' + highlightedSec + '<\/span> · ' + (item.title ? escapeHtml(item.title) + ' · ' : "") + highlightedText + '<\/div>' +
            '<div class="hist-time-line">' + dateStr + ' · Words: ' + (item.words || 0) + ' · Chars: ' + (item.chars || 0) + '<\/div>' +
            urlLine +
          '<\/div>' +
        '<\/div>' +
        '<div class="hist-btn-row-5">' +
          '<button type="button" class="h-btn" data-url-copy title="Copy source URL">URL Copy<\/button>' +
          '<button type="button" class="h-btn" data-copy-code>Code Copy<\/button>' +
          '<button type="button" class="h-btn" data-download-code>Download<\/button>' +
          '<button type="button" class="h-btn" data-share>Share<\/button>' +
          '<button type="button" class="h-btn del" data-del>Delete<\/button>' +
        '<\/div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (typeof setInlinePreviewMode === "function") setInlinePreviewMode(false);
        if (item.sectionType === "sec2") {
          if (typeof switchDrawerSection === "function") switchDrawerSection("sec2");
          if (typeof ensureSec2Editors === "function") ensureSec2Editors();
          var parts = item.sec2Parts || {};
          if (cmHtml) cmHtml.setValue(parts.html || "");
          if (cmCss) cmCss.setValue(parts.css || "");
          if (cmJs) cmJs.setValue(parts.js || "");
          if (typeof syncSec2EditorsToWin === "function") syncSec2EditorsToWin();
        } else {
          if (typeof switchDrawerSection === "function") switchDrawerSection("sec1");
          editor.setValue(item.text || "");
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-url-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        var u = (item.url || "").trim() || (urlInput && urlInput.value.trim()) || "";
        if (!u) {
          alert("Is item ke saath koi URL save nahi hai.");
          return;
        }
        israrCopyText(u).then(function(ok) {
          if (ok) {
            btn.textContent = "Copied!";
            setTimeout(function() { btn.textContent = "URL Copy"; }, 1500);
          }
        });
      });

      div.querySelector("[data-copy-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        israrCopyText(item.text || "").then(function(ok) {
          if (ok) {
            btn.textContent = "Copied!";
            setTimeout(function() { btn.textContent = "Code Copy"; }, 1500);
          }
        });
      });

      div.querySelector("[data-download-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([item.text], { type: "text/html" }));
        a.href = u;
        a.download = "code_" + item.id + ".html";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var shareUrl = window.location.href;
        try { if (window.parent && window.parent !== window) shareUrl = window.parent.location.href; } catch (ex) {}
        shareUrl = shareUrl.split("#")[0];
        var shareText = item.url ? ("Fetched from: " + item.url) : "HTML code from Israr Tool Zone";
        if (navigator.share) {
          navigator.share({ title: "Israr Tool Zone Smart HTML Viewer PRO", text: shareText, url: shareUrl }).catch(function() {});
        } else {
          israrCopyText(shareUrl + "\n" + shareText).then(function() {
            alert("Link + info clipboard me copy ho gaya!");
          });
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item? It will move to Recovery.")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            try { localStorage.setItem("israr_htmlviewer_recovery_v2", JSON.stringify(recoveryTrash)); } catch (ex) {}
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          try { localStorage.setItem("israr_htmlviewer_history_v2", JSON.stringify(history)); } catch (ex) {}
          renderHist();
        }
      });

      historyList.appendChild(div);
    });
    updDelAll();
  }

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });

  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Code History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        try { localStorage.setItem("israr_htmlviewer_recovery_v2", JSON.stringify(recoveryTrash)); } catch (ex) {}
        history = [];
        try { localStorage.removeItem("israr_htmlviewer_history_v2"); } catch (ex) {}
        renderHist();
      }
    );
  });

  function updDelAll() {
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  loadHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Smart HTML Viewer PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Smart HTML Viewer PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Smart HTML Viewer PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Smart HTML Viewer PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Smart HTML Viewer PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ वेब डेवलपमेंट, ब्लॉगिंग और डिजिटल डिज़ाइन के दौर में HTML, CSS और JavaScript कोड स्निपेट्स को तुरंत लिखना, एडिट करना, किसी लाइव वेबसाइट का सोर्स कोड फ़ेच करना और रियल-टाइम विज़ुअल प्रीव्यू देखना रोज़ाना की ज़रूरत बन चुका है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone<\/a> पर <strong>Smart HTML Viewer PRO<\/strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र कोडिंग स्टूडियो के रूप में तैयार किया गया है.",
    "आज के तेज़ वेब डेवलपमेंट, ब्लॉगिंग और डिजिटल डिज़ाइन के युग में HTML, CSS और JavaScript कोड स्निपेट्स को तुरंत लिखना, संपादित करना, किसी लाइव वेबसाइट का सोर्स कोड फ़ेच करना और वास्तविक समय में पूर्वावलोकन देखना दैनिक आवश्यकता बन चुका है। इस समस्या को समाप्त करने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone<\/a> पर <strong>Smart HTML Viewer PRO<\/strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र कोडिंग स्टूडियो के रूप में तैयार किया गया है।",
    "In today's fast-paced web development, blogging, and digital design workflow, writing and editing HTML, CSS, and JavaScript snippets, fetching source code from live websites, and viewing real-time visual previews have become daily essentials. To solve this effortlessly, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone<\/a> built <strong>Smart HTML Viewer PRO<\/strong> as a 100% free, ultra-fast, client-side browser coding studio.",
    "آج کے تیز رفتار ویب ڈویلپمنٹ، بلاگنگ اور ڈیجیٹل ڈیزائن کے دور میں HTML، CSS اور JavaScript کوڈ اسنیپٹس کو فوری لکھنا، ایڈٹ کرنا، کسی لائیو ویب سائٹ کا سورس کوڈ فیچ کرنا اور براہِ راست رزلٹ دیکھنا روزمرہ کی ضرورت بن چکا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون<\/a> پر <strong>Smart HTML Viewer PRO<\/strong> کو ایک 100% مفت، تیز رفتار اور کلائنٹ سائیڈ براؤزر کوडिंग اسٹوڈیو کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Smart HTML Viewer PRO क्या है और लाइव सैंडबॉक्स्ड प्रीव्यू कैसे काम करता है?",
    "1. Smart HTML Viewer PRO क्या है और लाइव सैंडबॉक्स्ड प्रीव्यू कैसे काम करता है?",
    "1. What Is Smart HTML Viewer PRO and How Does Live Sandboxed Preview Work?",
    "1. Smart HTML Viewer PRO کیا ہے اور لائیو سینڈ باکسڈ پری ویو کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक ऑनलाइन HTML एडिटर्स अक्सर स्लो सर्वर राउंडट्रिप्स पर निर्भर करते हैं या उनमें सिंटैक्स हाइलाइटिंग और मल्टी-प्रॉक्सी URL फ़ेचिंग जैसी ज़रूरी सुविधाएँ नहीं होतीं. हमारा यह एडवांस्ड <strong>Smart HTML Viewer PRO<\/strong> पूरी तरह क्लाइंट-साइड ब्राउज़र आर्किटेक्चर पर काम करता है जिसमें प्रोफ़ेशनल <strong>CodeMirror<\/strong> एडिटर दिया गया है.",
    "पारंपरिक ऑनलाइन HTML संपादक अक्सर धीमे सर्वर पर निर्भर करते हैं या उनमें सिंटैक्स हाइलाइटिंग और मल्टी-प्रॉक्सी URL फ़ेचिंग जैसी आवश्यक सुविधाएँ नहीं होतीं। हमारा यह उन्नत <strong>Smart HTML Viewer PRO<\/strong> पूर्णतः क्लाइंट-साइड ब्राउज़र संरचना पर कार्य करता है जिसमें प्रोफ़ेशनल <strong>CodeMirror<\/strong> संपादक दिया गया है।",
    "Traditional online HTML editors often rely on slow server roundtrips or lack syntax highlighting, auto-closing tags, and multi-proxy URL fetching. Our advanced <strong>Smart HTML Viewer PRO<\/strong> runs entirely on client-side browser architecture powered by a professional <strong>CodeMirror<\/strong> editor.",
    "روایتی آن لائن HTML ایڈیٹرز اکثر سست سرورز پر انحصار کرتے ہیں یا ان میں سنٹیکس ہائی لائٹنگ اور ملٹی پراکسی URL فیچنگ جیسی سہولیات نہیں ہوتیں۔ ہمارا جدید <strong>Smart HTML Viewer PRO<\/strong> مکمل طور پر کلائنٹ سائیڈ براؤزر آرکیٹیکچر پر کام کرتا ہے جس میں پروفیشنل <strong>CodeMirror<\/strong> ایڈیٹر شامل ہے۔"
  ],
  [
    "वेब डेवलपर्स, ब्लॉगर टेम्पलेट डिज़ाइनर्स, स्टूडेंट्स और टीचर्स सभी के लिए यह एक कम्प्लीट ऑल-इन-वन कोडिंग वर्कस्पेस है. जैसे ही आप एडिटर में कोई बदलाव करते हैं, टूल का लाइव रेंडरिंग इंजन तुरंत सैंडबॉक्स्ड iframe को अपडेट कर देता है. अधिक फ़्री यूटिलिटीज़ के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> पर विज़िट करें.",
    "वेब डेवलपर्स, ब्लॉगर टेम्पलेट डिज़ाइनर्स, छात्रों और शिक्षकों सभी के लिए यह एक संपूर्ण कोडिंग कार्यक्षेत्र है। जैसे ही आप संपादक में कोई परिवर्तन करते हैं, टूल का लाइव रेंडरिंग इंजन तुरंत सैंडबॉक्स्ड iframe को अपडेट कर देता है। अधिक निःशुल्क टूल्स के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> पर जाएँ।",
    "It is a complete all-in-one coding workspace for web developers, Blogger template designers, students, and teachers. Whenever you edit code, the live rendering engine immediately updates the sandboxed iframe preview. Explore more free tools on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a>.",
    "ویب ڈویلپرز، بلاگر ٹیمپلیٹ ڈیزائنرز، طلبہ اور اساتذہ سب کے لیے یہ ایک مکمل آل ان ون کوڈنگ ورک اسپیس ہے۔ جیسے ہی آپ ایڈیٹر میں تبدیلی کرتے ہیں، لائیو رینڈرنگ انجن فوری طور پر سینڈ باکسڈ iframe کو اپ ڈیٹ کر دیتا ہے۔ مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> وزٹ کریں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप Smart HTML Viewer PRO में कोई ब्लॉगर विजेट, लैंडिंग पेज टेम्पलेट या कस्टम CSS पेस्ट करते हैं, तो फ़िक्स्ड-हाइट CodeMirror एडिटर बॉक्स कभी स्क्रीन से बाहर नहीं फैलता बल्कि अंदर स्मूदली स्क्रॉल होता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप Smart HTML Viewer PRO में कोई ब्लॉगर विजेट, लैंडिंग पेज टेम्पलेट या कस्टम CSS पेस्ट करते हैं, तो निश्चित ऊँचाई वाला CodeMirror संपादक बॉक्स कभी स्क्रीन से बाहर नहीं फैलता बल्कि भीतर सहजता से स्क्रॉल होता है।",
    "Following workflow 1.1, when pasting a Blogger widget, landing page template, or custom CSS into Smart HTML Viewer PRO, the fixed-height CodeMirror box never expands past your screen and scrolls smoothly inside.",
    "ورک فلو 1.1 کے مطابق جب آپ کوئی بلاگر وجٹ، لینڈنگ پیج ٹیمپلیٹ یا کسٹم CSS پیسٹ کرتے ہیں تو فکسڈ ہائٹ CodeMirror ایڈیٹر باکس کبھی اسکرین سے باہر نہیں پھیلتا بلکہ اندر ہمواری سے اسکرول ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी प्रोसेसिंग आपके अपने ब्राउज़र के अंदर होती है, इसलिए आपका कॉन्फ़िडेंशियल सोर्स कोड किसी थर्ड-पार्टी डेटाबेस पर परमानेंट स्टोर नहीं होता.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण प्रोसेसिंग आपके अपने ब्राउज़र के भीतर होती है, इसलिए आपका गोपनीय सोर्स कोड किसी तृतीय-पक्ष डेटाबेस पर स्थायी रूप से संग्रहीत नहीं होता।",
    "Following workflow 1.2, because all processing runs inside your browser, your confidential source code is never permanently stored on any third-party database.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام عمل آپ کے اپنے براؤزر کے اندر ہوتا ہے، اس لیے آپ کا خفیہ سورس کوڈ کسی بیرونی ڈیٹا بیس پر محفوظ نہیں ہوتا۔"
  ],
  [
    "<strong>CodeMirror सिंटैक्स हाइलाइटिंग और ऑटो-क्लोज़ टैग्स:<\/strong> HTML टैग्स लिखते ही क्लोज़िंग टैग्स ऑटोमैटिकली कम्प्लीट होते हैं और कलर कोडिंग से एरर तुरंत पकड़ में आते हैं.",
    "<strong>CodeMirror सिंटैक्स हाइलाइटिंग और ऑटो-क्लोज़ टैग्स:<\/strong> HTML टैग्स लिखते ही क्लोज़िंग टैग्स स्वतः पूर्ण होते हैं और रंग कोडिंग से त्रुटियाँ तुरंत पकड़ में आती हैं।",
    "<strong>CodeMirror Syntax Highlighting &amp; Auto-Close Tags:<\/strong> Closing tags complete automatically while color coding makes syntax errors easy to spot.",
    "<strong>CodeMirror سنٹیکس ہائی لائٹنگ اور آٹو کلوز ٹیگز:<\/strong> HTML ٹیگز لکھتے ہی کلوزنگ ٹیگز خود بخود مکمل ہوتے ہیں اور کلر کوڈنگ سے غلطیاں فوراً نظر آتی ہیں۔"
  ],
  [
    "<strong>इंस्टेंट सैंडबॉक्स्ड लाइव रिज़ल्ट:<\/strong> Editor टैब से Result टैब पर क्लिक करते ही आपका वेबपेज असली ब्राउज़र व्यूपोर्ट में रेंडर होकर दिखता है.",
    "<strong>त्वरित सैंडबॉक्स्ड लाइव परिणाम:<\/strong> Editor टैब से Result टैब पर क्लिक करते ही आपका वेबपेज वास्तविक ब्राउज़र व्यूपोर्ट में रेंडर होकर दिखाई देता है।",
    "<strong>Instant Sandboxed Live Result:<\/strong> Switching from Editor to Result renders your webpage immediately inside a live browser viewport.",
    "<strong>فوری سینڈ باکسڈ لائیو رزلٹ:<\/strong> Editor ٹیب سے Result ٹیب پر کلک کرتے ہی آپ کا ویب پیج فوری طور پر لائیو رینڈر ہو کر نظر آتا ہے۔"
  ],
  [
    "<strong>फ़िक्स्ड-हाइट स्क्रॉलेबल वर्कस्पेस:<\/strong> बड़ा से बड़ा HTML कोड पेस्ट करने पर भी एडिटर बॉक्स की हाइट फ़िक्स्ड रहती है और पेज लेआउट नहीं बिगड़ती.",
    "<strong>निश्चित-ऊँचाई स्क्रॉलेबल कार्यक्षेत्र:<\/strong> बड़े से बड़ा HTML कोड पेस्ट करने पर भी संपादक बॉक्स की ऊँचाई स्थिर रहती है और पृष्ठ लेआउट नहीं बिगड़ता।",
    "<strong>Fixed-Height Scrollable Workspace:<\/strong> Even when pasting massive HTML files, the editor box keeps a fixed height without breaking page layout.",
    "<strong>فکسڈ ہائٹ اسکرول ایبل ورک اسپیس:<\/strong> بڑا سے بڑا HTML کوڈ پیسٹ کرنے پر بھی ایڈیٹر باکس کی اونچائی مقرر رہتی ہے اور لے آؤٹ خراب نہیں ہوتا۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:<\/strong> अपना HTML कोड एडिटर में पेस्ट करें और Result टैब पर टैप करके तुरंत विज़ुअल लेआउट वेरिफ़ाई करें.",
    "<strong>जाँच सूची 1.1:<\/strong> अपना HTML कोड संपादक में पेस्ट करें और Result टैब पर टैप करके तुरंत दृश्य लेआउट सत्यापित करें।",
    "<strong>Checklist 1.1:<\/strong> Paste your HTML code into the editor and tap Result to verify your visual layout immediately.",
    "<strong>چیک لسٹ 1.1:<\/strong> اپنا HTML کوڈ ایڈیٹر میں پیسٹ کریں اور Result ٹیب پر کلک کر کے فوری لائیو رزلٹ چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:<\/strong> फ़ाइनल टेस्टेड कोड को Download बटन से सीधा <code>index.html<\/code> फ़ाइल के रूप में अपने डिवाइस पर सेव करें.",
    "<strong>जाँच सूची 1.2:<\/strong> अंतिम परीक्षित कोड को Download बटन से सीधे <code>index.html<\/code> फ़ाइल के रूप में अपने डिवाइस पर सहेजें।",
    "<strong>Checklist 1.2:<\/strong> Save your final tested code directly as an <code>index.html<\/code> file using the Download button.",
    "<strong>چیک لسٹ 1.2:<\/strong> ٹیسٹ شدہ حتمی کوڈ کو Download بٹن سے براہِ راست <code>index.html<\/code> فائل کے طور پر محفوظ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:<\/strong> बिना किसी सॉफ़्टवेयर इंस्टॉलेशन और बिना सर्वर देरी के CodeMirror एडिटर और लाइव iframe प्रीव्यू का इस्तेमाल करना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:<\/strong> बिना किसी सॉफ़्टवेयर इंस्टॉलेशन और बिना सर्वर विलंब के CodeMirror संपादक और लाइव iframe पूर्वावलोकन का उपयोग करना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:<\/strong> Combining a CodeMirror editor and live iframe preview with zero software installation or server delay is the core strength of this tool.",
    "<strong>بنیادی فائدہ:<\/strong> بغیر کسی سافٹ ویئر انسٹالیشن اور بغیر سرور تاخیر کے CodeMirror ایڈیٹر اور لائیو iframe پری ویو استعمال کرنا اس ٹول کی سب سے بڑی طاقت ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Smart HTML Viewer PRO<\/strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है जो छोटी मोबाइल स्क्रीन पर भी एक ही लाइन में रहती है.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Smart HTML Viewer PRO<\/strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Smart HTML Viewer PRO<\/strong> above a compact single-line subtitle engineered never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Smart HTML Viewer PRO<\/strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है जिससे स्मूद ड्रॉअर खुलता है और हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)<\/strong>, <strong>Dark Mode<\/strong>, <strong>Recovery<\/strong> और <strong>Backup<\/strong> — एक टैप में काम करते हैं. सभी लिंक और सोशल आइकन <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> से जुड़े हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है जिससे सहज ड्रॉअर खुलता है और हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)<\/strong>, <strong>Dark Mode<\/strong>, <strong>Recovery<\/strong> और <strong>Backup<\/strong> — एक क्लिक में कार्य करते हैं। सभी लिंक <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> से जुड़े हैं।",
    "On the left sits a three-line menu toggle that opens a slide-out drawer with pages and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a>, while four instant action buttons — <strong>Theme (1/30)<\/strong>, <strong>Dark Mode<\/strong>, <strong>Recovery<\/strong>, and <strong>Backup<\/strong> — sit directly below.",
    "ہیڈر کے بائیں جانب تھری لائن مینو بٹن سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں تمام صفحات اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr<\/a> کے SVG سوشل آئیکنز موجود ہیں، اور ہیڈر کے نیچے چار VIP بٹنز دیے گئے ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ Theme बटन 30 कलर पैलेट्स साइकिल करता है और Dark Mode बटन पूरे इंटरफ़ेस के साथ CodeMirror एडिटर को भी Dracula (Dark) और Eclipse (Light) थीम के बीच स्विच करता है.",
    "कार्यप्रवाह 2.1 के अनुसार Theme बटन 30 रंग पैलेट्स बदलता है और Dark Mode बटन संपूर्ण इंटरफ़ेस के साथ CodeMirror संपादक को भी Dracula और Eclipse थीम के मध्य परिवर्तित करता है।",
    "Following workflow 2.1, Theme cycles across 30 palettes while Dark Mode switches both the page UI and the CodeMirror editor between Dracula and Eclipse themes.",
    "ورک فلو 2.1 کے مطابق Theme بٹن 30 کلر پیلیٹس بدلتا ہے اور Dark Mode بٹن پورے انٹرفیس کے ساتھ CodeMirror ایڈیٹر کو بھی Dracula اور Eclipse تھیم کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है।",
    "Following workflow 2.2, pressing your device back button while the drawer or Recovery/Backup view is open returns cleanly to the main editor screen.",
    "ورک فلو 2.2 کے مطابق موبائل کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:<\/strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:<\/strong> संक्षिप्त टाइपोग्राफ़ी के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:<\/strong> Compact typography keeps the header subtitle cleanly on one line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:<\/strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स + एडिटर थीम सिंक:<\/strong> 30 कलर पैलेट्स के साथ Dark Mode में Dracula और Light Mode में Eclipse CodeMirror थीम ऑटोमैटिकली स्विच होती है.",
    "<strong>30 VIP थीम + संपादक थीम सिंक:<\/strong> 30 रंग पैलेट्स के साथ Dark Mode में Dracula और Light Mode में Eclipse थीम स्वतः बदलती है।",
    "<strong>30 VIP Themes + Editor Sync:<\/strong> Switching Dark Mode automatically syncs the CodeMirror editor between Dracula and Eclipse themes.",
    "<strong>30 VIP تھیمز اور ایڈیٹر سنک:<\/strong> 30 کلر پیلیٹس کے ساتھ Dark Mode اور Light Mode میں CodeMirror تھیم خود بخود بدلتی ہے۔"
  ],
  [
    "<strong>इंस्टेंट ड्रॉअर और एक्शन बार:<\/strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी लैग के तुरंत खुलते हैं.",
    "<strong>त्वरित ड्रॉअर और एक्शन बार:<\/strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी देरी के तुरंत खुलते हैं।",
    "<strong>Instant Drawer &amp; Action Bar:<\/strong> The three-line drawer menu and four header buttons open instantaneously without lag.",
    "<strong>فوری ڈراور اور ایکشن بار:<\/strong> تھری لائن ڈراور مینو اور چار VIP بٹنز بغیر کسی تاخیر کے فوری کام کرتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:<\/strong> दिन की रोशनी में कोडिंग करने के लिए Dark Mode Off करें ताकि Light Mode और Eclipse एडिटर थीम एक्टिव हो जाए.",
    "<strong>जाँच सूची 2.1:<\/strong> दिन के प्रकाश में कोडिंग करने के लिए Dark Mode Off करें ताकि Light Mode और Eclipse संपादक थीम सक्रिय हो जाए।",
    "<strong>Checklist 2.1:<\/strong> Turn Dark Mode Off during daytime coding to switch to Light Mode and the Eclipse editor theme.",
    "<strong>چیک لسٹ 2.1:<\/strong> دن کی روشنی میں کوڈنگ کے لیے Dark Mode Off کریں تاکہ Eclipse ایڈیٹر تھیم فعال ہو جائے۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:<\/strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Code History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:<\/strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Code History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:<\/strong> Jump directly to Code History, Recovery Trash Bin, or Backup Manager via the three-line drawer menu.",
    "<strong>چیک لسٹ 2.2:<\/strong> تھری لائن ڈراور مینو سے براہِ راست Code History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:<\/strong> रात में लंबी कोडिंग के लिए Dark Mode On रखें और अपनी पसंदीदा एक्सेंट थीम चुनने के लिए Theme (1/30) बटन दबाएं.",
    "<strong>UI सुझाव:<\/strong> रात्रि में लंबी कोडिंग के लिए Dark Mode On रखें और अपनी पसंदीदा एक्सेंट थीम चुनने के लिए Theme (1/30) बटन दबाएँ।",
    "<strong>UI Tip:<\/strong> Keep Dark Mode On for late-night coding and tap Theme (1/30) to pick your favorite accent.",
    "<strong>UI ٹپ:<\/strong> رات میں کوڈنگ کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. मल्टी-प्रॉक्सी URL HTML फ़ेचर, कोड सर्च नेविगेटर और क्विक टूलबार",
    "3. मल्टी-प्रॉक्सी URL HTML फ़ेचर, कोड सर्च नेविगेटर और क्विक टूलबार",
    "3. Multi-Proxy URL HTML Fetcher, Code Search Navigator, and Quick Toolbar",
    "3. ملٹی پراکسی URL HTML فیچر، کوڈ سرچ نیویگیٹر اور کوئیک ٹول بار"
  ],
  [
    "कई बार डेवलपर्स और ब्लॉगर्स को किसी लाइव वेबपेज का HTML स्ट्रक्चर देखना होता है, लेकिन CORS रिस्ट्रिक्शंस की वजह से नॉर्मल फ़ेच फ़ेल हो जाता है. Smart HTML Viewer PRO में <strong>Multi-Proxy HTML Fetcher<\/strong> दिया गया है जो AllOrigins, CodeTabs, ThingProxy और Corsproxy फ़ॉलबैक्स के ज़रिए किसी भी URL का HTML कोड फ़ेच करके सीधा एडिटर में लोड कर देता है.",
    "कई बार डेवलपर्स और ब्लॉगर्स को किसी लाइव वेबपेज का HTML ढाँचा देखना होता है, परंतु CORS प्रतिबंधों के कारण सामान्य फ़ेच विफल हो जाता है। Smart HTML Viewer PRO में <strong>Multi-Proxy HTML Fetcher<\/strong> दिया गया है जो किसी भी URL का HTML कोड फ़ेच करके संपादक में लोड कर देता है।",
    "Because browser CORS policies often block direct source fetching, Smart HTML Viewer PRO includes a <strong>Multi-Proxy HTML Fetcher<\/strong> using AllOrigins, CodeTabs, ThingProxy, and Corsproxy fallbacks to pull any public webpage's HTML directly into the editor.",
    "بعض اوقات CORS پابندیوں کی وجہ سے لائیو ویب پیج کا HTML کوڈ براہِ راست فیچ نہیں ہوتا، اس لیے Smart HTML Viewer PRO میں <strong>Multi-Proxy HTML Fetcher<\/strong> دیا گیا ہے جو کسی بھی URL کا کوڈ فیچ کر کے ایڈیٹر میں لوڈ کر دیتا ہے۔"
  ],
  [
    "इसके बिल्कुल नीचे एक डेडिकेटेड <strong>Code Search Navigator<\/strong> बार दिया गया है. जैसे ही आप सर्च बॉक्स में कोई टैग, क्लास या वर्ड लिखते हैं, पूरे एडिटर में मैचिंग कीवर्ड्स हाईलाइट हो जाते हैं, टोटल मैच काउंट दिखता है और लेफ़्ट/राइट एरो बटन से आप हर मैच पर जंप कर सकते हैं. साथ ही <strong>Clear<\/strong>, <strong>Undo<\/strong>, <strong>Redo<\/strong>, <strong>Copy<\/strong>, <strong>Paste<\/strong> और <strong>Download<\/strong> बटन एक क्लीन ग्रिड में मिलते हैं.",
    "इसके ठीक नीचे एक समर्पित <strong>Code Search Navigator<\/strong> बार दिया गया है। खोज बॉक्स में कोई टैग या शब्द लिखते ही संपादक में मेल खाने वाले शब्द हाईलाइट हो जाते हैं और तीर बटनों से आप प्रत्येक परिणाम पर जा सकते हैं। साथ ही <strong>Clear<\/strong>, <strong>Undo<\/strong>, <strong>Redo<\/strong>, <strong>Copy<\/strong>, <strong>Paste<\/strong> और <strong>Download<\/strong> बटन उपलब्ध हैं।",
    "Directly below sits a dedicated <strong>Code Search Navigator<\/strong> that highlights matching tags or keywords inside CodeMirror, shows total match counts, and lets you step through matches with prev/next arrows alongside <strong>Clear<\/strong>, <strong>Undo<\/strong>, <strong>Redo<\/strong>, <strong>Copy<\/strong>, <strong>Paste<\/strong>, and <strong>Download<\/strong> buttons.",
    "اس کے نیچے <strong>Code Search Navigator<\/strong> دیا گیا ہے جو کوڈ کے اندر الفاظ یا ٹیگز کو ہائی لائٹ کرتا ہے اور تیر والے بٹنز سے ہر نتیجے پر جانے کی سہولت دیتا ہے، ساتھ ہی <strong>Clear<\/strong>، <strong>Undo<\/strong>، <strong>Redo<\/strong>، <strong>Copy<\/strong>، <strong>Paste<\/strong> اور <strong>Download<\/strong> بٹنز موجود ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप किसी वेबसाइट का URL डाल कर Fetch HTML दबाते हैं, तो फ़ेच किया गया कोड एडिटर में लोड होने के साथ-साथ ऑटोमैटिकली Code History में भी सेव हो जाता है.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप किसी वेबसाइट का URL डालकर Fetch HTML दबाते हैं, तो फ़ेच किया गया कोड संपादक में लोड होने के साथ-साथ स्वतः Code History में भी सहेजा जाता है।",
    "Following workflow 3.1, fetched HTML is both loaded into the editor and automatically saved in Code History.",
    "ورک فلو 3.1 کے مطابق Fetch HTML دبانے پر حاصل ہونے والا کوڈ ایڈیٹر میں لوڈ ہونے کے ساتھ خود بخود Code History میں بھی محفوظ ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आप ग़लती से Clear बटन दबा दें तो Undo बटन आपके पूरे क्लियर किए गए कोड को एक क्लिक में वापस एडिटर में ला देता है.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आप गलती से Clear बटन दबा दें तो Undo बटन आपके पूरे साफ़ किए गए कोड को एक क्लिक में पुनः संपादक में ले आता है।",
    "Following workflow 3.2, if you accidentally press Clear, clicking Undo restores your entire cleared HTML document immediately.",
    "ورک فلو 3.2 کے مطابق اگر غلطی سے Clear دب جائے تو Undo بٹن آپ کا پورا صاف کیا گیا کوڈ واپس ایڈیٹر میں لے آتا ہے۔"
  ],
  [
    "<strong>4-प्रॉक्सी फ़ॉलबैक HTML फ़ेचर:<\/strong> CORS बैरियर्स को पार करके किसी भी पब्लिक वेबपेज का सोर्स कोड सेकंड्स में फ़ेच करें.",
    "<strong>4-प्रॉक्सी फ़ॉलबैक HTML फ़ेचर:<\/strong> CORS बाधाओं को पार करके किसी भी सार्वजनिक वेबपेज का सोर्स कोड सेकंडों में फ़ेच करें।",
    "<strong>4-Proxy Fallback HTML Fetcher:<\/strong> Bypass CORS blocks to fetch source code from any public webpage in seconds.",
    "<strong>4 پراکسی فال بیک HTML فیچر:<\/strong> CORS رکاوٹوں کو عبور کر کے کسی بھی عوامی ویب پیج کا سورس کوڈ سیکنڈوں میں فیچ کریں۔"
  ],
  [
    "<strong>लाइव कोड सर्च और मैच जंप:<\/strong> बड़ी HTML फ़ाइल्स में किसी भी टैग या ID को हाईलाइट करके prev/next बटन से तुरंत नेविगेट करें.",
    "<strong>लाइव कोड खोज और मैच जंप:<\/strong> बड़ी HTML फ़ाइलों में किसी भी टैग या ID को हाईलाइट करके prev/next बटनों से तुरंत नेविगेट करें।",
    "<strong>Live Code Search &amp; Match Jump:<\/strong> Highlight any tag or ID in large HTML files and jump across matches with prev/next buttons.",
    "<strong>لائیو کوڈ سرچ اور میچ جمپ:<\/strong> بڑی HTML فائلوں میں کسی بھی ٹیگ یا ID کو ہائی لائٹ کر کے تیر والے بٹنز سے فوراً تلاش کریں۔"
  ],
  [
    "<strong>6-बटन एडिटिंग टूलबार:<\/strong> Clear, Undo, Redo, Copy, Paste और Download बटन से कोडिंग वर्कफ़्लो बेहद तेज़ रहता है.",
    "<strong>6-बटन संपादन टूलबार:<\/strong> Clear, Undo, Redo, Copy, Paste और Download बटनों से कोडिंग कार्यप्रवाह अत्यंत तेज़ रहता है।",
    "<strong>6-Button Editing Toolbar:<\/strong> Clear, Undo, Redo, Copy, Paste, and Download keep your editing workflow fast.",
    "<strong>6 بٹنز والا ایڈیٹنگ ٹول بار:<\/strong> Clear، Undo، Redo، Copy، Paste اور Download بٹنز سے کوڈنگ نہایت تیز رہتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:<\/strong> URL फ़ेच करने से पहले सही वेब एड्रेस लिखें और Fetch HTML दबाकर लोडर कम्प्लीट होने दें.",
    "<strong>जाँच सूची 3.1:<\/strong> URL फ़ेच करने से पहले सही वेब पता लिखें और Fetch HTML दबाकर लोडर पूर्ण होने दें।",
    "<strong>Checklist 3.1:<\/strong> Enter a valid webpage address and click Fetch HTML to load its source code.",
    "<strong>چیک لسٹ 3.1:<\/strong> URL فیچ کرنے سے پہلے درست ویب ایڈریس لکھیں اور Fetch HTML دبا کر مکمل ہونے دیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:<\/strong> बड़े HTML टेम्पलेट में किसी सेक्शन को ढूँढने के लिए Search बॉक्स और एरो नेविगेशन बटन का उपयोग करें.",
    "<strong>जाँच सूची 3.2:<\/strong> बड़े HTML टेम्पलेट में किसी अनुभाग को खोजने के लिए Search बॉक्स और तीर नेविगेशन बटनों का उपयोग करें।",
    "<strong>Checklist 3.2:<\/strong> Use the Search box and arrow buttons to locate specific sections inside large HTML templates.",
    "<strong>چیک لسٹ 3.2:<\/strong> بڑے HTML ٹیمپلیٹ میں کسی حصے کو تلاش کرنے کے لیے Search باکس اور تیر والے بٹنز استعمال کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:<\/strong> किसी भी लाइव पेज का HTML फ़ेच करने के बाद उसके CSS और स्क्रिप्ट टैग्स को एडिटर में इंस्पेक्ट करके अपने प्रोजेक्ट के हिसाब से कस्टमाइज़ करें.",
    "<strong>सर्वोत्तम अभ्यास:<\/strong> किसी भी लाइव पृष्ठ का HTML फ़ेच करने के बाद उसके CSS और स्क्रिप्ट टैग्स का संपादक में निरीक्षण करके अपने प्रोजेक्ट के अनुसार अनुकूलित करें।",
    "<strong>Best Practice:<\/strong> Inspect fetched CSS and script blocks inside the editor and customize them cleanly for your own project.",
    "<strong>بہترین طریقہ:<\/strong> کسی لائیو صفحے کا HTML فیچ کرنے کے بعد اس کے CSS اور اسکرپٹ ٹیگز کا معائنہ کر کے اپنے پروجیکٹ کے مطابق تبدیل کریں۔"
  ],
  [
    "4. कोड हिस्ट्री, हाईलाइट सर्च, 30-दिन रिकवरी (4 बटन) और कस्टम बैकअप",
    "4. कोड इतिहास, हाईलाइट खोज, 30-दिन रिकवरी (4 बटन) और कस्टम बैकअप",
    "4. Code History, Highlight Search, 30-Day Recovery (4 Buttons), and Custom Backup",
    "4. کوڈ ہسٹری، ہائی لائٹ سرچ، 30 دن ریکوری (4 بٹنز) اور کسٹم بیک اپ"
  ],
  [
    "हर बार जब आप एडिटर में कोड लिखते या फ़ेच करते हैं, तो वह ऑटोमैटिकली नीचे मौजूद <strong>Code History<\/strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर कोड का स्निपेट प्रीव्यू, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन मिलते हैं: <strong>Code Copy<\/strong>, <strong>Download<\/strong>, <strong>Share<\/strong> और <strong>Delete<\/strong>. किसी भी हिस्ट्री कार्ड के टेक्स्ट पर क्लिक करने से उसका पूरा HTML कोड वापस ऊपर CodeMirror एडिटर में लोड हो जाता है.",
    "प्रत्येक बार जब आप संपादक में कोड लिखते या फ़ेच करते हैं, तो वह स्वतः नीचे स्थित <strong>Code History<\/strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर कोड का पूर्वावलोकन, दिनांक-समय, शब्द/अक्षर गणना और चार उपयोगी बटन मिलते हैं: <strong>Code Copy<\/strong>, <strong>Download<\/strong>, <strong>Share<\/strong> और <strong>Delete<\/strong>।",
    "Every time you edit or fetch HTML, it is automatically saved in <strong>Code History<\/strong> below (up to 200 records). Each card shows a snippet preview, timestamp, word/character counts, and four buttons: <strong>Code Copy<\/strong>, <strong>Download<\/strong>, <strong>Share<\/strong>, and <strong>Delete<\/strong>. Tapping any card reloads the full HTML code into CodeMirror.",
    "ہر بار جب آپ ایڈیٹر میں کوڈ لکھتے یا فیچ کرتے ہیں تو وہ خود بخود نیچے موجود <strong>Code History<\/strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر کارڈ پر کوڈ کا نمونہ، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار بٹنز ملتے ہیں: <strong>Code Copy<\/strong>، <strong>Download<\/strong>، <strong>Share<\/strong> اور <strong>Delete<\/strong>۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का <strong>All Delete<\/strong> बटन दिया गया है. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager<\/strong> में चले जाते हैं जहाँ वह <strong>30 दिनों<\/strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back<\/strong>, <strong>Mark<\/strong>, <strong>All Delete<\/strong> और <strong>Restore<\/strong> — मिलते हैं. Mark दबाने पर गोल टिक (<code>●<\/code>) का ऑप्शन आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete<\/strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager<\/strong> में <strong>30 दिनों<\/strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back<\/strong>, <strong>Mark<\/strong>, <strong>All Delete<\/strong> और <strong>Restore<\/strong> — मिलते हैं। Mark दबाने पर गोल टिक (<code>●<\/code>) का विकल्प आता है।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete<\/strong> button. Deleted records move to <strong>Recovery Manager<\/strong> for <strong>30 days<\/strong>, featuring four equal-size buttons in one row — <strong>Back<\/strong>, <strong>Mark<\/strong>, <strong>All Delete<\/strong>, and <strong>Restore<\/strong>. Tapping Mark reveals round dot ticks (<code>●<\/code>) to Confirm Delete or Restore selected items.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete<\/strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager<\/strong> میں <strong>30 دن<\/strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back<\/strong>، <strong>Mark<\/strong>، <strong>All Delete<\/strong> اور <strong>Restore<\/strong> — ملتے ہیں اور Mark دبانے پر گول ٹک (<code>●<\/code>) ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK deletes the records cleanly.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ڈیلیٹ ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)<\/strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Code History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)<\/strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Code History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager includes an editable <strong>Backup File Name (.json)<\/strong> field prefilled with a default name so you can save and restore your Code History box under any filename you prefer.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)<\/strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Code History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:<\/strong> Code History सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:<\/strong> Code History खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:<\/strong> Searching Code History highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:<\/strong> Code History سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:<\/strong> एक ही रो में Back, Mark (गोल टिक <code>●<\/code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:<\/strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●<\/code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:<\/strong> Back, Mark (with round dot tick <code>●<\/code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:<\/strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●<\/code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:<\/strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Code History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:<\/strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Code History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:<\/strong> Export and import clean JSON backups of your Code History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:<\/strong> اپنی مرضی کا فائل نام دے کر صرف Code History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:<\/strong> ज़रूरी HTML टेम्पलेट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:<\/strong> महत्वपूर्ण HTML टेम्पलेट्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:<\/strong> Download JSON backups of important HTML templates using a custom filename.",
    "<strong>چیک لسٹ 4.1:<\/strong> اہم HTML ٹیمپلیٹس کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:<\/strong> ग़लती से डिलीट हुए कोड को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:<\/strong> गलती से हटाए गए कोड को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:<\/strong> Restore deleted code snippets individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:<\/strong> غلطی سے ڈیلیٹ ہونے والے کوڈ کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:<\/strong> चूँकि Code History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:<\/strong> चूँकि Code History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:<\/strong> Since Code History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:<\/strong> چونکہ Code History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools<\/strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent<\/strong>, <strong>Top<\/strong>, <strong>Ranking<\/strong>, <strong>Activity<\/strong>) और पेजिनेशन बटन दिए गए हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools<\/strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent<\/strong>, <strong>Top<\/strong>, <strong>Ranking<\/strong>, <strong>Activity<\/strong>) और पेजिनेशन बटन दिए गए हैं।",
    "Below the history section sits <strong>Explore More Free Tools<\/strong> showcasing interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort modes (<strong>Recent<\/strong>, <strong>Top<\/strong>, <strong>Ranking<\/strong>, <strong>Activity<\/strong>), and pagination.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools<\/strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent<\/strong>، <strong>Top<\/strong>، <strong>Ranking<\/strong>، <strong>Activity<\/strong>) اور پیجینیشن موجود ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in<\/a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में सख़्त ओवरफ़्लो गार्ड्स लगाए गए हैं ताकि मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in<\/a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में सख्त ओवरफ़्लो सुरक्षा लगाई गई है।",
    "At the bottom sits a full-width responsive footer with SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in<\/a> plus policy links, while strict overflow guards prevent any horizontal drift.",
    "صفحے کے سب سے نیچے فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in<\/a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing in the Related Tools search box filters cards immediately and the Activity tab tracks your recent tool interactions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching vector SVG social icons and high-contrast footer typography keep credits readable in both Light Mode and Dark Mode.",
    "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے۔"
  ],
  [
    "<strong>लाइव रिलेटेड टूल्स हब:<\/strong> सर्च, सॉर्ट टैब्स और पेजिनेशन के साथ सारे कम्पेनियन टूल्स एक ही कार्ड ग्रिड में मिलते हैं.",
    "<strong>लाइव संबंधित टूल्स हब:<\/strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।",
    "<strong>Live Related Tools Hub:<\/strong> Browse all companion tools with instant search, sort tabs, and pagination.",
    "<strong>لائیو ریلیٹڈ ٹولز حب:<\/strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>कंसिस्टेंट SVG सोशल आइकन्स:<\/strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में क्लीन वेक्टर SVG सोशल बटन दिए गए हैं.",
    "<strong>समान SVG सोशल आइकन:<\/strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में स्वच्छ वेक्टर SVG सोशल बटन दिए गए हैं।",
    "<strong>Consistent SVG Social Icons:<\/strong> Clean vector SVG social buttons appear in both the drawer menu and footer.",
    "<strong>یکساں SVG سوشل آئیکنز:<\/strong> ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"
  ],
  [
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:<\/strong> लंबे HTML कोड स्निपेट्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:<\/strong> लंबे HTML कोड स्निपेट्स के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:<\/strong> Even with wide HTML lines, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:<\/strong> لمبی HTML کوڈ لائنوں کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:<\/strong> मोबाइल व्यू में हर बटन ग्रिड, CodeMirror एडिटर और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:<\/strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, CodeMirror संपादक और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:<\/strong> Every button grid, CodeMirror editor, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:<\/strong> موبائل ویو میں ہر بٹن گرڈ، CodeMirror ایڈیٹر اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:<\/strong> नए वेब टूल्स और अपडेट्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:<\/strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:<\/strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:<\/strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:<\/strong> रिस्पॉन्सिव CSS गार्ड्स और फ़िक्स्ड एडिटर कंटेनर की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:<\/strong> उत्तरदायी CSS सुरक्षा और निश्चित संपादक कंटेनर के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:<\/strong> Responsive CSS guards and a fixed editor container keep the entire workspace aligned on any smartphone screen.",
    "<strong>موبائل تجربہ:<\/strong> ریسپانسیو CSS گارڈز اور فکسڈ ایڈیٹر کنٹینر کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
  ],
  [
    "6. 5-लैंग्वेज इंस्टेंट आर्टिकल स्विचर और फ़ाइनल कन्क्लूज़न",
    "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष",
    "6. 5-Language Instant Article Switcher and Final Conclusion",
    "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ"
  ],
  [
    "इस यूज़र गाइड के बिल्कुल ऊपर एक कस्टम <strong>Language<\/strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का ऑप्शन मिलता है: <strong>Roman<\/strong>, <strong>Roman Hindi<\/strong>, <strong>Only Hindi<\/strong>, <strong>English<\/strong> और <strong>Urdu<\/strong>. जैसे ही आप ड्रॉपडाउन खोलकर कोई दूसरी भाषा चुनते हैं, बिना पेज रीलोड किए पूरा गाइड तुरंत उसी भाषा में बदल जाता है और उर्दू चुनते ही टेक्स्ट डायरेक्शन ऑटोमैटिकली RTL सेट हो जाती है.",
    "इस उपयोगकर्ता गाइड के ठीक ऊपर एक कस्टम <strong>Language<\/strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>Roman<\/strong>, <strong>Roman Hindi<\/strong>, <strong>Only Hindi<\/strong>, <strong>English<\/strong> और <strong>Urdu<\/strong>। जैसे ही आप ड्रॉपडाउन खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा गाइड तुरंत उसी भाषा में परिवर्तित हो जाता है और उर्दू चुनते ही टेक्स्ट दिशा स्वतः RTL निर्धारित हो जाती है।",
    "Directly above this guide sits a custom <strong>Language<\/strong> dropdown with five languages: <strong>Roman<\/strong>, <strong>Roman Hindi<\/strong>, <strong>Only Hindi<\/strong>, <strong>English<\/strong>, and <strong>Urdu<\/strong>. Selecting any language translates the entire guide instantaneously without reloading, and Urdu automatically enables RTL alignment.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language<\/strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman<\/strong>، <strong>Roman Hindi<\/strong>، <strong>Only Hindi<\/strong>، <strong>English<\/strong> اور <strong>Urdu<\/strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML मोड में पूरी तरह कम्पैटिबल है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे हर डिवाइस पर ज़ीरो लैग और इंस्टेंट बटन रिस्पॉन्स मिलता है.",
    "यह टूल ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे प्रत्येक डिवाइस पर शून्य विलंब और त्वरित बटन प्रतिक्रिया मिलती है।",
    "Designed for direct standalone HTML compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to run like a clean full-screen web app with zero lag and instant button response.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے جس سے ہر ڈیوائس پر فوری بٹن رسپانس ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड तुरंत उसी भाषा में अपडेट हो जाता है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire 2,500+ word guide into their preferred language with a single tap.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Smart HTML Viewer PRO<\/strong> हर वेब डेवलपर, ब्लॉगर डिज़ाइनर, स्टूडेंट और क्रिएटर के लिए एक भरोसेमंद डेली कोडिंग स्टूडियो है. अपना HTML कोड लिखें या URL से फ़ेच करें, Editor और Result टैब्स से लाइव आउटपुट देखें और अपना काम सेव या शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Smart HTML Viewer PRO<\/strong> प्रत्येक वेब डेवलपर, ब्लॉगर डिज़ाइनर, छात्र और क्रिएटर के लिए एक विश्वसनीय दैनिक कोडिंग स्टूडियो है। अपना HTML कोड लिखें या URL से फ़ेच करें, Editor और Result टैब्स से लाइव आउटपुट देखें और अपना कार्य सहेजें या साझा करें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Smart HTML Viewer PRO<\/strong> is a dependable daily coding studio for web developers, Blogger designers, students, and creators. Write or fetch HTML, inspect live output via Editor and Result tabs, and save or share your work.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Smart HTML Viewer PRO<\/strong> ہر ویب ڈویلپر، بلاگر ڈیزائنر، طالب علم اور کریئیٹر کے لیے ایک قابلِ اعتماد روزمرہ کوڈنگ اسٹوڈیو ہے۔ اپنا HTML کوڈ لکھیں یا URL سے فیچ کریں، Editor اور Result ٹیبز سے لائیو رزلٹ دیکھیں اور اپنا کام محفوظ یا شیئر کریں۔"
  ],
  [
    "<strong>5-लैंग्वेज इंस्टेंट ट्रांसलेशन:<\/strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद पाएं.",
    "<strong>5-भाषा त्वरित अनुवाद:<\/strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद प्राप्त करें।",
    "<strong>Instant 5-Language Translation:<\/strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:<\/strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:<\/strong> ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता है.",
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर संगतता:<\/strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Standalone Full-Screen Blogger Compatibility:<\/strong> Hides unwanted Blogger template elements for a pure app-like experience.",
    "<strong>اسٹینڈ الون فل اسکرین بلاگر مطابقت:<\/strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन HTML प्रोडक्टिविटी सूट:<\/strong> CodeMirror एडिटर, मल्टी-प्रॉक्सी HTML फ़ेचर, 200-रिकॉर्ड कोड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन HTML उत्पादकता सूट:<\/strong> CodeMirror संपादक, मल्टी-प्रॉक्सी HTML फ़ेचर, 200-रिकॉर्ड कोड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One HTML Productivity Suite:<\/strong> CodeMirror editor, multi-proxy HTML fetcher, 200-record code history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون HTML پروڈکٹیوٹی سوٹ:<\/strong> CodeMirror ایڈیٹر، ملٹی پراکسی HTML فیچر، 200 ریکارڈ کوڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:<\/strong> हमेशा अपना HTML कोड एडिट करने के बाद Result टैब पर टैप करके लाइव आउटपुट वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:<\/strong> सदैव अपना HTML कोड संपादित करने के बाद Result टैब पर टैप करके लाइव आउटपुट सत्यापित करें।",
    "<strong>Checklist 6.1:<\/strong> Always verify your live output via the Result tab after editing HTML code.",
    "<strong>چیک لسٹ 6.1:<\/strong> ہمیشہ اپنا HTML کوڈ ایڈٹ کرنے کے بعد Result ٹیب پر کلک کر کے لائیو رزلٹ ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:<\/strong> ज़रूरी HTML टेम्पलेट्स और स्निपेट्स का JSON बैकअप कस्टम फ़ाइल नाम के साथ एक्सपोर्ट करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:<\/strong> महत्वपूर्ण HTML टेम्पलेट्स और स्निपेट्स का JSON बैकअप कस्टम फ़ाइल नाम के साथ निर्यात करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:<\/strong> Export JSON backups of important HTML templates and snippets using a custom filename.",
    "<strong>چیک لسٹ 6.2:<\/strong> اہم HTML ٹیمپلیٹس اور اسنیپٹس کا JSON بیک اپ کسٹم فائل نام کے ساتھ ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:<\/strong> हमेशा कोड लिखने या फ़ेच करने के बाद Result टैब पर टैप करके लाइव प्रीव्यू चेक करें और अपने इम्पोर्टेन्ट HTML स्निपेट्स का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:<\/strong> सदैव कोड लिखने या फ़ेच करने के बाद Result टैब पर टैप करके लाइव पूर्वावलोकन जाँचें और अपने महत्वपूर्ण HTML स्निपेट्स का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:<\/strong> Always verify the live preview via the Result tab after writing or fetching code, and keep a JSON backup of important HTML snippets.",
    "<strong>حتمی نوٹ:<\/strong> ہمیشہ کوڈ لکھنے یا فیچ کرنے کے بعد Result ٹیب پر کلک کر کے لائیو پری ویو چیک کریں اور اپنے اہم HTML اسنیپٹس کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_htmlviewer_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_htmlviewer_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_htmlviewer_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_htmlviewer_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
        '<button type="button" class="sec-btn" id="recGoBackBtn">← Back<\/button>' +
        '<button type="button" class="' + markCls + '" id="recDoMarkBtn">' + markLabel + '<\/button>' +
        '<button type="button" class="sec-btn danger" id="recDoAllDelBtn">All Delete<\/button>' +
        '<button type="button" class="sec-btn" id="recDoRestoreBtn">' + restLabel + '<\/button>';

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
          alert(toRest.length + " marked items restored to Code History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Code History!");
      };
    }

    function renderRecList() {
      var recArr = readRecSafe();
      if (!recArr.length) {
        markMode = false;
        subPageContentBody.innerHTML = '<p style="text-align:center; color:var(--muted); padding:40px;">No deleted items in recovery.<\/p>';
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
              '<div class="rec-tick-wrap" aria-hidden="true"><span class="rec-dot-circle">●<\/span><\/div>' +
              '<div style="flex-grow:1;overflow:hidden;">' +
                '<div class="hist-text-line">' + esc(snip) + '<\/div>' +
                '<div class="hist-time-line">' + esc(dStr) + ' | Permanent delete in: <strong>' + remDays(item.timestamp) + ' days<\/strong><\/div>' +
              '<\/div>' +
            '<\/div>' +
            '<div class="hist-btn-row">' +
              '<button type="button" class="h-btn" data-rec-one-restore="' + esc(item.id) + '" style="color:#00ff66 !important; border-color:#00ff66;">Restore<\/button>' +
              '<button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.text || "") + '">Code Copy<\/button>' +
              '<button type="button" class="h-btn" data-rec-dl-code="' + encodeURIComponent(item.text || "") + '" data-rec-dl-id="' + esc(item.id) + '">Download<\/button>' +
              '<button type="button" class="h-btn del" data-rec-one-del="' + esc(item.id) + '">Delete<\/button>' +
            '<\/div>' +
          '<\/div>';
      });
      html += "<\/div>";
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
          setTimeout(function() { b.textContent = "Code Copy"; }, 1500);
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
          a.download = "recovered_" + fid + ".html";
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
      subPageTitle.innerHTML = '<i class="fas fa-trash-restore"><\/i> Recovery Manager (30 Days Auto-Delete)';
      renderRecList();
      showSubOverlay();
    }

    function openBackupView() {
      var defName = "IsrarToolZone_SmartHTMLViewer_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"><\/i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back<\/button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup<\/button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"><\/label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Code History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:<\/p>' +
          '<div>' +
            '<label for="backupFileNameInput" style="font-size:11.5px; color:var(--muted); margin-bottom:5px;">Backup File Name (.json):<\/label>' +
            '<input type="text" id="backupFileNameInput" value="' + esc(defName) + '" placeholder="Backup file name likhein..." />' +
          '<\/div>' +
          '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
            '<button type="button" id="bakMainSaveBtn" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Backup (Save JSON)<\/button>' +
            '<label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;"><i class="fas fa-upload" style="margin-right:6px;"><\/i> Import Backup <input type="file" id="bakMainImportInput" accept=".json" style="display:none;"><\/label>' +
          '<\/div>' +
        '<\/div>';

      showSubOverlay();

      document.getElementById("bakGoBackBtn").onclick = function() {
        hideSubOverlay();
      };

      function doExport() {
        var inp = document.getElementById("backupFileNameInput");
        var raw = inp && inp.value ? inp.value.trim() : "";
        if (!raw) raw = "IsrarToolZone_SmartHTMLViewer_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Smart HTML Viewer PRO",
          backupType: "Code History",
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
            alert("Code History backup successfully imported and restored!");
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






/* LONG-PRESS / HOLD-TO-PASTE SMOOTH SUPPORT FOR CODEMIRROR EDITOR */
(function enableSmoothLongPressPaste() {
  if (window.__smoothLongPressPasteBound) return;
  window.__smoothLongPressPasteBound = true;

  function attachPasteSupportToCm(cmInstance) {
    if (!cmInstance || cmInstance.__pasteSmoothReady) return;
    cmInstance.__pasteSmoothReady = true;
    var wrapEl = cmInstance.getWrapperElement();
    if (!wrapEl) return;

    wrapEl.style.webkitUserSelect = "text";
    wrapEl.style.userSelect = "text";
    wrapEl.style.webkitTouchCallout = "default";

    var cmTextarea = wrapEl.querySelector("textarea");
    if (cmTextarea) {
      cmTextarea.style.webkitUserSelect = "text";
      cmTextarea.style.userSelect = "text";
      cmTextarea.style.webkitTouchCallout = "default";
    }

    // Keep editor focused on long-press / touch hold so mobile Paste popup stays accessible
    var holdTimer = null;
    wrapEl.addEventListener("touchstart", function(e) {
      if (!e.touches || e.touches.length !== 1) return;
      if (holdTimer) clearTimeout(holdTimer);
      holdTimer = setTimeout(function() {
        try {
          if (!cmInstance.hasFocus()) {
            cmInstance.focus();
          }
        } catch (err) {}
      }, 280);
    }, { passive: true });

    ["touchmove", "touchend", "touchcancel"].forEach(function(evName) {
      wrapEl.addEventListener(evName, function() {
        if (holdTimer) {
          clearTimeout(holdTimer);
          holdTimer = null;
        }
      }, { passive: true });
    });

    // Ensure native paste inserts cleanly at cursor/selection
    wrapEl.addEventListener("paste", function(e) {
      try {
        var clip = (e.clipboardData && e.clipboardData.getData) ? e.clipboardData.getData("text/plain") : "";
        if (clip && cmInstance) {
          e.preventDefault();
          cmInstance.replaceSelection(clip);
          cmInstance.focus();
        }
      } catch (err) {}
    }, true);
  }

  function scanAndBind() {
    var candidates = [window.__htmlViewerEditor, window.__sec2Html, window.__sec2Css, window.__sec2Js];
    candidates.forEach(function(inst) {
      if (inst && typeof inst.getWrapperElement === "function") {
        attachPasteSupportToCm(inst);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      scanAndBind();
      setTimeout(scanAndBind, 400);
      setTimeout(scanAndBind, 1200);
    });
  } else {
    scanAndBind();
    setTimeout(scanAndBind, 400);
    setTimeout(scanAndBind, 1200);
  }
})();


/* DURABLE WINDOW & CODE PERSISTENCE ACROSS REFRESH (LOCALSTORAGE + WINDOW.NAME FALLBACK) */
(function enableDurableWindowPersistence() {
  if (window.__durableWinPersistBound) return;
  window.__durableWinPersistBound = true;

  var WIN_KEY = "israr_htmlviewer_windows_v1";
  var ACT_KEY = "israr_htmlviewer_active_win_v1";
  var S2_WIN_KEY = "israr_htmlviewer_sec2_windows_v1";
  var S2_ACT_KEY = "israr_htmlviewer_sec2_active_win_v1";
  var NAME_PREFIX = "__ISRAR_HV_STATE__:";

  function readNameState() {
    try {
      var raw = String(window.name || "");
      if (raw.indexOf(NAME_PREFIX) === 0) {
        return JSON.parse(raw.slice(NAME_PREFIX.length)) || {};
      }
    } catch (e) {}
    return {};
  }

  function writeNameState(patch) {
    try {
      var cur = readNameState();
      Object.keys(patch).forEach(function(k) { cur[k] = patch[k]; });
      var serialized = NAME_PREFIX + JSON.stringify(cur);
      if (serialized.length < 4500000) {
        window.name = serialized;
      }
    } catch (e) {}
  }

  function safeGetLS(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }

  function safeSetLS(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  // Hydrate localStorage from window.name if localStorage is missing or empty
  try {
    var ns = readNameState();
    if (ns.windows && !safeGetLS(WIN_KEY)) {
      safeSetLS(WIN_KEY, JSON.stringify(ns.windows));
    }
    if (ns.activeWin && !safeGetLS(ACT_KEY)) {
      safeSetLS(ACT_KEY, String(ns.activeWin));
    }
    if (ns.sec2Windows && !safeGetLS(S2_WIN_KEY)) {
      safeSetLS(S2_WIN_KEY, JSON.stringify(ns.sec2Windows));
    }
    if (ns.sec2ActiveWin && !safeGetLS(S2_ACT_KEY)) {
      safeSetLS(S2_ACT_KEY, String(ns.sec2ActiveWin));
    }
  } catch (e) {}

  // Periodically snapshot live editor + all windows to both localStorage and window.name
  setInterval(function() {
    try {
      var cm = window.__htmlViewerEditor;
      var curCode = cm && typeof cm.getValue === "function" ? cm.getValue() : null;
      var rawWins = safeGetLS(WIN_KEY);
      var wins = null;
      if (rawWins) {
        try { wins = JSON.parse(rawWins); } catch (e) {}
      }
      if (!Array.isArray(wins) || !wins.length) {
        var ns2 = readNameState();
        if (Array.isArray(ns2.windows) && ns2.windows.length) wins = ns2.windows;
      }
      var actId = safeGetLS(ACT_KEY) || readNameState().activeWin || (wins && wins[0] && wins[0].id) || null;
      if (Array.isArray(wins) && wins.length && typeof curCode === "string") {
        var idx = wins.findIndex(function(w) { return w && w.id === actId; });
        if (idx === -1) idx = 0;
        if (wins[idx] && wins[idx].code !== curCode) {
          wins[idx].code = curCode;
        }
        var winsStr = JSON.stringify(wins);
        safeSetLS(WIN_KEY, winsStr);
        if (actId) safeSetLS(ACT_KEY, String(actId));
        writeNameState({ windows: wins, activeWin: actId });
      }
    } catch (e) {}
  }, 600);
})();


/* OPEN KEYBOARD ONLY WHEN TAPPING INSIDE THE CODE BOX */
(function enableTapInsideCodeBoxFocus() {
  if (window.__tapInsideCodeBoxFocusBound) return;
  window.__tapInsideCodeBoxFocusBound = true;

  function bindContainerTapFocus(selector, getCmFn) {
    var boxEl = document.querySelector(selector);
    if (!boxEl) return;
    boxEl.addEventListener("pointerdown", function() {
      try {
        var cm = getCmFn();
        if (cm && typeof cm.focus === "function") {
          setTimeout(function() {
            try { cm.focus(); } catch (e) {}
          }, 0);
        }
      } catch (e) {}
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      bindContainerTapFocus("#smartEditorWrap", function() { return window.__htmlViewerEditor; });
      bindContainerTapFocus('[data-sec2-box="html"] .sec2-cm-wrap', function() { return window.__sec2Html; });
      bindContainerTapFocus('[data-sec2-box="css"] .sec2-cm-wrap', function() { return window.__sec2Css; });
      bindContainerTapFocus('[data-sec2-box="js"] .sec2-cm-wrap', function() { return window.__sec2Js; });
    });
  } else {
    bindContainerTapFocus("#smartEditorWrap", function() { return window.__htmlViewerEditor; });
    bindContainerTapFocus('[data-sec2-box="html"] .sec2-cm-wrap', function() { return window.__sec2Html; });
    bindContainerTapFocus('[data-sec2-box="css"] .sec2-cm-wrap', function() { return window.__sec2Css; });
    bindContainerTapFocus('[data-sec2-box="js"] .sec2-cm-wrap', function() { return window.__sec2Js; });
  }
})();


/* curser point*/
(function(){
  function getEd(){
    var el=document.querySelector('.CodeMirror');
    if(el && el.CodeMirror) return el.CodeMirror;
    if(window.editor && window.editor.focus) return window.editor;
    if(window.cm && window.cm.focus) return window.cm;
    return null;
  }
  function doAct(type){
    var ed=getEd(); if(!ed) return;
    if(type==='undo') ed.undo(); else ed.redo();
    ed.focus();
    try{ ed.setCursor(ed.getCursor()); ed.scrollIntoView(ed.getCursor(),20); }catch(e){}
    // mobile keyboard wapas lane ke liye
    setTimeout(function(){ ed.focus(); },80);
  }
  function isBtn(el){
    if(!el) return null;
    var t=(el.innerText||'')+' '+(el.id||'')+' '+(el.className||'');
    if(/undo/i.test(t)) return 'undo';
    if(/redo/i.test(t)) return 'redo';
    return null;
  }
  // touch + mouse dono pakdo, click ka wait mat karo
  ['touchstart','mousedown'].forEach(function(ev){
    document.addEventListener(ev,function(e){
      var btn=e.target.closest('button, a, div, span, li');
      var type=isBtn(btn);
      if(type){
        e.preventDefault();
        e.stopPropagation();
        doAct(type);
      }
    },{passive:false, capture:true});
  });
})();

  (function() {
    var s = document.createElement('style');
    s.innerHTML = '::selection{background:#ff8500 !important;color:#fff !important} .CodeMirror-selected{background:#ff8500 !important;opacity:1 !important} .CodeMirror-selectedtext{color:#fff !important}';
    document.head.appendChild(s);
  })();

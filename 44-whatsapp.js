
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
  try { idx = parseInt(localStorage.getItem("israr_wa_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_wa_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_wa_theme_idx", String(idx)); localStorage.setItem("israr_wa_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_wa_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_wa_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. WHATSAPP DIRECT MESSAGE PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initWhatsAppDirectTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initWhatsAppDirectTool);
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

  var allCountries = [
    { name: "Afghanistan", code: "93", flag: "🇦🇫" }, { name: "Albania", code: "355", flag: "🇦🇱" }, { name: "Algeria", code: "213", flag: "🇩🇿" },
    { name: "Argentina", code: "54", flag: "🇦🇷" }, { name: "Australia", code: "61", flag: "🇦🇺" }, { name: "Austria", code: "43", flag: "🇦🇹" },
    { name: "Bahrain", code: "973", flag: "🇧🇭" }, { name: "Bangladesh", code: "880", flag: "🇧🇩" }, { name: "Belgium", code: "32", flag: "🇧🇪" },
    { name: "Brazil", code: "55", flag: "🇧🇷" }, { name: "Canada", code: "1", flag: "🇨🇦" }, { name: "China", code: "86", flag: "🇨🇳" },
    { name: "Egypt", code: "20", flag: "🇪🇬" }, { name: "France", code: "33", flag: "🇫🇷" }, { name: "Germany", code: "49", flag: "🇩🇪" },
    { name: "Hong Kong", code: "852", flag: "🇭🇰" }, { name: "India", code: "91", flag: "🇮🇳" }, { name: "Indonesia", code: "62", flag: "🇮🇩" },
    { name: "Iran", code: "98", flag: "🇮🇷" }, { name: "Iraq", code: "964", flag: "🇮🇶" }, { name: "Ireland", code: "353", flag: "🇮🇪" },
    { name: "Italy", code: "39", flag: "🇮🇹" }, { name: "Japan", code: "81", flag: "🇯🇵" }, { name: "Kuwait", code: "965", flag: "🇰🇼" },
    { name: "Malaysia", code: "60", flag: "🇲🇾" }, { name: "Maldives", code: "960", flag: "🇲🇻" }, { name: "Mexico", code: "52", flag: "🇲🇽" },
    { name: "Nepal", code: "977", flag: "🇳🇵" }, { name: "Netherlands", code: "31", flag: "🇳🇱" }, { name: "New Zealand", code: "64", flag: "🇳🇿" },
    { name: "Nigeria", code: "234", flag: "🇳🇬" }, { name: "Oman", code: "968", flag: "🇴🇲" }, { name: "Pakistan", code: "92", flag: "🇵🇰" },
    { name: "Philippines", code: "63", flag: "🇵🇭" }, { name: "Qatar", code: "974", flag: "🇶🇦" }, { name: "Russia", code: "7", flag: "🇷🇺" },
    { name: "Saudi Arabia", code: "966", flag: "🇸🇦" }, { name: "Singapore", code: "65", flag: "🇸🇬" }, { name: "South Africa", code: "27", flag: "🇿🇦" },
    { name: "South Korea", code: "82", flag: "🇰🇷" }, { name: "Spain", code: "34", flag: "🇪🇸" }, { name: "Sri Lanka", code: "94", flag: "🇱🇰" },
    { name: "Thailand", code: "66", flag: "🇹🇭" }, { name: "Turkey", code: "90", flag: "🇹🇷" }, { name: "United Arab Emirates", code: "971", flag: "🇦🇪" },
    { name: "United Kingdom", code: "44", flag: "🇬🇧" }, { name: "United States", code: "1", flag: "🇺🇸" }
  ];

  var countryModal = document.getElementById("country-modal");
  var openCountryBtn = document.getElementById("country-code-btn");
  var closeCountryBtn = document.getElementById("countryModalClose");
  var countryList = document.getElementById("country-list");
  var countrySearchInput = document.getElementById("country-search");
  var phoneInput = document.getElementById("phone-number-input");
  var messageInput = document.getElementById("message-text");
  var liveLinkPreview = document.getElementById("liveLinkPreview");
  var previewLinkBox = document.getElementById("previewLinkBox");
  var copyLinkBtn = document.getElementById("copyLinkBtn");
  var selectedCountryCode = "91";

  function populateCountryList(filter) {
    var q = String(filter || "").toLowerCase();
    countryList.innerHTML = "";
    allCountries.filter(function(c) {
      return c.name.toLowerCase().indexOf(q) !== -1 || c.code.indexOf(q) !== -1;
    }).forEach(function(c) {
      var li = document.createElement("li");
      li.textContent = c.flag + " " + c.name + " (+" + c.code + ")";
      li.onclick = function() {
        selectedCountryCode = c.code;
        openCountryBtn.innerHTML = c.flag + " +" + c.code;
        countryModal.style.display = "none";
        updateLivePreview();
      };
      countryList.appendChild(li);
    });
  }

  if (openCountryBtn) openCountryBtn.onclick = function() {
    populateCountryList(countrySearchInput ? countrySearchInput.value : "");
    countryModal.style.display = "flex";
    if (countrySearchInput) countrySearchInput.focus();
  };
  if (closeCountryBtn) closeCountryBtn.onclick = function() { countryModal.style.display = "none"; };
  if (countrySearchInput) countrySearchInput.onkeyup = function() { populateCountryList(countrySearchInput.value); };

  function updateLivePreview() {
    var phone = String(phoneInput.value || "").replace(/\D+/g, "");
    var msg = String(messageInput.value || "");
    if (phone) {
      var fullNumber = selectedCountryCode + phone;
      var url = "https://wa.me/" + fullNumber + (msg ? "?text=" + encodeURIComponent(msg) : "");
      liveLinkPreview.textContent = url;
      previewLinkBox.style.display = "block";
      previewLinkBox.textContent = url;
      copyLinkBtn.style.display = "inline-flex";
    } else {
      liveLinkPreview.textContent = "Enter phone number to generate link...";
      previewLinkBox.style.display = "none";
      copyLinkBtn.style.display = "none";
    }
  }

  if (phoneInput) phoneInput.addEventListener("input", updateLivePreview);
  if (messageInput) messageInput.addEventListener("input", updateLivePreview);

  if (copyLinkBtn) copyLinkBtn.addEventListener("click", function() {
    var val = liveLinkPreview.textContent || "";
    if (!val) return;
    if (navigator.clipboard) navigator.clipboard.writeText(val).catch(function() {});
    copyLinkBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
    setTimeout(function() { copyLinkBtn.innerHTML = '<i class="fas fa-copy"></i> Copy Link'; }, 1800);
    showToast("Link copied!");
    addUserActivity("Copy WhatsApp Link", val, "");
  });

  var undoBtn = document.getElementById("undo-btn");
  var redoBtn = document.getElementById("redo-btn");
  var historyArr = [phoneInput.value];
  var historyIndex = 0;
  var isUndoingRedoing = false;

  function updateButtonStates() {
    if (undoBtn) undoBtn.disabled = historyIndex <= 0;
    if (redoBtn) redoBtn.disabled = historyIndex >= historyArr.length - 1;
  }

  phoneInput.addEventListener("input", function() {
    if (isUndoingRedoing) return;
    historyArr = historyArr.slice(0, historyIndex + 1);
    historyArr.push(phoneInput.value);
    historyIndex++;
    updateButtonStates();
  });

  if (undoBtn) undoBtn.addEventListener("click", function() {
    if (historyIndex > 0) {
      isUndoingRedoing = true;
      historyIndex--;
      phoneInput.value = historyArr[historyIndex];
      isUndoingRedoing = false;
      updateButtonStates();
      updateLivePreview();
    }
  });

  if (redoBtn) redoBtn.addEventListener("click", function() {
    if (historyIndex < historyArr.length - 1) {
      isUndoingRedoing = true;
      historyIndex++;
      phoneInput.value = historyArr[historyIndex];
      isUndoingRedoing = false;
      updateButtonStates();
      updateLivePreview();
    }
  });

  var clearPhoneBtn = document.getElementById("clear-phone-btn");
  if (clearPhoneBtn) clearPhoneBtn.onclick = function() {
    if (phoneInput) {
      phoneInput.value = "";
      phoneInput.focus();
    }
    historyArr = [""];
    historyIndex = 0;
    updateButtonStates();
    updateLivePreview();
    showToast("Phone number cleared");
  };

  var cleanMsgBtn = document.getElementById("clean-message-btn");
  if (cleanMsgBtn) cleanMsgBtn.onclick = function() {
    messageInput.value = "";
    messageInput.focus();
    updateLivePreview();
  };

  var randomMessages = [
    "Kaise ho aap?", "Umeed hai aapka din achha guzre.", "Kya haal chaal?",
    "Hello! Just wanted to say hi!", "Hi, I saw your ad.", "Hello, is this available?",
    "Hi, I need your service.", "Order ke baare me baat karni thi."
  ];
  var randMsgBtn = document.getElementById("random-message-btn");
  if (randMsgBtn) randMsgBtn.onclick = function() {
    messageInput.value = randomMessages[Math.floor(Math.random() * randomMessages.length)];
    updateLivePreview();
  };

  var contactBtn = document.getElementById("contact-picker-btn");
  var LOCAL_CONTACTS_KEY = "israr_wa_local_contacts_v1";

  function readLocalContacts() {
    try { return JSON.parse(localStorage.getItem(LOCAL_CONTACTS_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function writeLocalContacts(arr) {
    try { localStorage.setItem(LOCAL_CONTACTS_KEY, JSON.stringify((arr || []).slice(0, 500))); } catch (e) {}
  }
  function saveLocalContact(name, tel) {
    var list = readLocalContacts();
    var cleaned = String(tel || "").replace(/[^0-9]/g, "");
    if (!cleaned) return;
    list = list.filter(function(c) { return String(c.tel) !== cleaned; });
    list.unshift({ name: String(name || "").trim() || cleaned, tel: cleaned, time: Date.now() });
    writeLocalContacts(list);
  }

  function applyPickedPhone(telRaw, name) {
    var tel = String(telRaw || "").replace(/[^0-9+]/g, "");
    if (tel.startsWith("+")) tel = tel.slice(1);
    if (selectedCountryCode && tel.startsWith(selectedCountryCode)) tel = tel.slice(selectedCountryCode.length);
    if (tel.charAt(0) === "0") tel = tel.slice(1);
    if (!tel) { showToast("No phone number found"); return false; }
    if (phoneInput) {
      phoneInput.value = tel;
      phoneInput.dispatchEvent(new Event("input"));
      try { phoneInput.focus(); } catch (e) {}
    }
    updateLivePreview();
    saveLocalContact(name || "", tel);
    showToast(name ? ("Selected: " + name) : "Contact number added");
    return true;
  }

  function parseVCardContacts(text) {
    var cards = String(text || "").split(/BEGIN:VCARD/i);
    var out = [];
    cards.forEach(function(chunk) {
      if (!/END:VCARD/i.test(chunk)) return;
      var name = "";
      var tels = [];
      var lines = chunk.replace(/\r/g, "").split("\n");
      // unfold continued lines
      var unfolded = [];
      lines.forEach(function(line) {
        if (/^[ \t]/.test(line) && unfolded.length) unfolded[unfolded.length - 1] += line.trim();
        else unfolded.push(line);
      });
      unfolded.forEach(function(line) {
        var L = line.trim();
        if (!L) return;
        if (/^FN[:;]/i.test(L)) {
          name = L.split(/[:]/).slice(1).join(":").trim();
        } else if (/^N[:;]/i.test(L) && !name) {
          var parts = L.split(/[:]/).slice(1).join(":").split(";");
          name = [parts[1] || "", parts[0] || ""].join(" ").trim();
        } else if (/^TEL/i.test(L)) {
          var t = L.split(/[:]/).slice(1).join(":").replace(/[^\d+]/g, "");
          if (t) tels.push(t);
        }
      });
      tels.forEach(function(t) {
        out.push({ name: name || t, tel: t });
      });
    });
    return out;
  }

  function getHistoryAsContacts() {
    var hist = [];
    try { hist = readWaHist(); } catch (e) { hist = []; }
    var map = {};
    (hist || []).forEach(function(it) {
      var local = String(it.localPhone || "").replace(/\D+/g, "");
      var full = String(it.phone || "").replace(/\D+/g, "");
      var tel = local || full;
      if (!tel) return;
      if (selectedCountryCode && tel.startsWith(selectedCountryCode)) tel = tel.slice(selectedCountryCode.length);
      if (!map[tel]) map[tel] = { name: tel, tel: tel, source: "history" };
    });
    return Object.keys(map).map(function(k) { return map[k]; });
  }

  var deviceContactsCache = [];

  function renderContactPickerList(filter) {
    var box = document.getElementById("waContactListBox");
    if (!box) return;
    var q = String(filter || "").toLowerCase().trim();
    var merged = [];
    var seen = {};
    function addAll(arr, source) {
      (arr || []).forEach(function(c) {
        var tel = String(c.tel || "").replace(/\D+/g, "");
        if (!tel || seen[tel]) return;
        seen[tel] = true;
        merged.push({ name: c.name || tel, tel: tel, source: source || c.source || "" });
      });
    }
    addAll(deviceContactsCache, "device");
    addAll(readLocalContacts(), "saved");
    addAll(getHistoryAsContacts(), "history");
    if (q) {
      merged = merged.filter(function(c) {
        return (c.name + " " + c.tel).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (!merged.length) {
      box.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:12px;padding:24px 10px;line-height:1.55;">No contacts yet.<br><br>1) <b>Phone List</b> dabayein (Chrome/Opera/Edge Android)<br>2) ya <b>Import .vcf</b> se contacts load karein<br>3) ya neeche number type karein</p>';
      return;
    }
    box.innerHTML = merged.map(function(c) {
      var badge = c.source === "device" ? "Phone" : (c.source === "saved" ? "Saved" : "Recent");
      return '<button type="button" class="wa-contact-item" data-tel="' + escapeHtml(c.tel) + '" data-name="' + escapeHtml(c.name) + '" style="width:100%;text-align:left;display:flex;align-items:center;gap:10px;padding:10px 10px;margin:0 0 6px;border-radius:10px;border:1px solid var(--border);background:var(--btn-bg);color:var(--text);cursor:pointer;">' +
        '<span style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#ff5e00,#ffb347);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:800;flex-shrink:0;">' + escapeHtml(String(c.name).charAt(0).toUpperCase() || "#") + '</span>' +
        '<span style="flex:1;min-width:0;overflow:hidden;">' +
          '<span style="display:block;font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(c.name) + '</span>' +
          '<span style="display:block;font-size:11px;color:var(--muted);">+' + escapeHtml(selectedCountryCode + c.tel) + '</span>' +
        '</span>' +
        '<span style="font-size:9px;font-weight:800;color:var(--accent,var(--orange-light));flex-shrink:0;">' + badge + '</span>' +
      '</button>';
    }).join("");
    box.querySelectorAll(".wa-contact-item").forEach(function(btn) {
      btn.onclick = function() {
        applyPickedPhone(btn.getAttribute("data-tel"), btn.getAttribute("data-name"));
        closeContactFallback();
      };
    });
  }

  function openContactFallback(reason) {
    var modal = document.getElementById("waContactFallbackModal");
    var msg = document.getElementById("waContactFallbackMsg");
    var inp = document.getElementById("waContactFallbackInput");
    if (msg) msg.textContent = reason || "Phone List, Import .vcf, saved/recent contacts, ya number type karke choose karein.";
    if (inp) inp.value = phoneInput ? String(phoneInput.value || "") : "";
    var search = document.getElementById("waContactSearchInput");
    if (search) search.value = "";
    renderContactPickerList("");
    if (modal) modal.style.display = "flex";
  }

  function closeContactFallback() {
    var modal = document.getElementById("waContactFallbackModal");
    if (modal) modal.style.display = "none";
  }

  async function pickFromDeviceContacts() {
    if (!((window.isSecureContext === true) || (location.protocol === "https:"))) {
      throw new Error("HTTPS required for phone contact list");
    }
    if (!navigator.contacts || typeof navigator.contacts.select !== "function") {
      throw new Error("Contact Picker not supported in this browser");
    }
    var props = ["name", "tel"];
    try {
      if (typeof navigator.contacts.getProperties === "function") {
        var avail = await navigator.contacts.getProperties();
        if (Array.isArray(avail) && avail.length) {
          props = ["name", "tel"].filter(function(p) { return avail.indexOf(p) !== -1; });
          if (props.indexOf("tel") === -1 && avail.indexOf("tel") !== -1) props.push("tel");
          if (props.indexOf("tel") === -1) props = ["tel"];
        }
      }
    } catch (e0) {}
    // Opens Android/iOS system contact picker with full list
    var selected = await navigator.contacts.select(props.length ? props : ["tel", "name"], { multiple: true });
    if (!selected || !selected.length) return [];
    var out = [];
    selected.forEach(function(c) {
      var name = (c.name && c.name[0]) ? String(c.name[0]) : "";
      var tels = (c.tel && c.tel.length) ? c.tel : [];
      if (!tels.length) return;
      tels.forEach(function(t) {
        var tel = String(t || "").replace(/[^0-9+]/g, "");
        if (tel.startsWith("+")) tel = tel.slice(1);
        if (selectedCountryCode && tel.startsWith(selectedCountryCode)) tel = tel.slice(selectedCountryCode.length);
        if (tel.charAt(0) === "0") tel = tel.slice(1);
        if (tel) out.push({ name: name || tel, tel: tel });
      });
    });
    return out;
  }

  var cfClose = document.getElementById("waContactFallbackClose");
  var cfOk = document.getElementById("waContactFallbackOk");
  var pickDeviceBtn = document.getElementById("waPickDeviceContactsBtn");
  var vcfInput = document.getElementById("waVcfImportInput");
  var contactSearch = document.getElementById("waContactSearchInput");
  if (cfClose) cfClose.onclick = closeContactFallback;
  if (cfOk) cfOk.onclick = function() {
    var inp = document.getElementById("waContactFallbackInput");
    if (applyPickedPhone(inp ? inp.value : "", "")) closeContactFallback();
  };
  if (contactSearch) contactSearch.addEventListener("input", function() {
    renderContactPickerList(contactSearch.value);
  });
  if (pickDeviceBtn) pickDeviceBtn.addEventListener("click", async function() {
    pickDeviceBtn.disabled = true;
    pickDeviceBtn.textContent = "Opening...";
    try {
      var list = await pickFromDeviceContacts();
      if (!list.length) {
        showToast("No contact selected");
      } else if (list.length === 1) {
        applyPickedPhone(list[0].tel, list[0].name);
        closeContactFallback();
      } else {
        deviceContactsCache = list.concat(deviceContactsCache);
        // also persist
        var local = readLocalContacts();
        list.forEach(function(c) { saveLocalContact(c.name, c.tel); });
        renderContactPickerList(contactSearch ? contactSearch.value : "");
        showToast(list.length + " contacts loaded — tap to use");
      }
    } catch (err) {
      showToast((err && err.message) ? err.message : "Phone contact list not available");
    } finally {
      pickDeviceBtn.disabled = false;
      pickDeviceBtn.innerHTML = '<i class="fas fa-mobile-alt"></i> Phone List';
    }
  });
  if (vcfInput) vcfInput.addEventListener("change", function(ev) {
    var file = ev.target.files && ev.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function() {
      try {
        var parsed = parseVCardContacts(String(reader.result || ""));
        if (!parsed.length) { showToast("No numbers found in VCF"); return; }
        parsed.forEach(function(c) { saveLocalContact(c.name, c.tel); });
        deviceContactsCache = parsed.concat(deviceContactsCache);
        renderContactPickerList(contactSearch ? contactSearch.value : "");
        showToast(parsed.length + " contacts imported");
      } catch (e) {
        showToast("Invalid VCF file");
      }
      vcfInput.value = "";
    };
    reader.readAsText(file);
  });

  if (contactBtn) contactBtn.addEventListener("click", async function() {
    var isSecure = (window.isSecureContext === true) || (location.protocol === "https:");
    var canPick = isSecure && navigator.contacts && typeof navigator.contacts.select === "function";

    // Always show panel so EVERY browser has a working path
    openContactFallback(canPick
      ? "Phone List dabayein — mobile contacts khulenge. Select karte hi number input mein aa jayega."
      : "Is browser mein system Phone List API nahi hai. Import .vcf se poori contact list load karein (sab browsers), ya number type karein.");

    // On capable browsers, also auto-open system contact list immediately
    if (canPick) {
      try {
        var list = await pickFromDeviceContacts();
        if (list && list.length === 1) {
          applyPickedPhone(list[0].tel, list[0].name);
          closeContactFallback();
          return;
        }
        if (list && list.length > 1) {
          list.forEach(function(c) { saveLocalContact(c.name, c.tel); });
          deviceContactsCache = list.concat(deviceContactsCache);
          renderContactPickerList("");
          var msg = document.getElementById("waContactFallbackMsg");
          if (msg) msg.textContent = list.length + " contacts loaded — list se tap karein, number input mein add ho jayega.";
          showToast(list.length + " contacts ready");
        }
      } catch (err) {
        var msg2 = document.getElementById("waContactFallbackMsg");
        if (msg2) msg2.textContent = "Phone List block ho gayi. Import .vcf use karein — kisi bhi browser mein kaam karega.";
      }
    }
  });

  var waMsgHistory = [];
  function readWaHist() {
    try { return JSON.parse(localStorage.getItem("israr_wa_msg_history") || "[]") || []; } catch (e) { return []; }
  }
  function writeWaHist(arr) {
    waMsgHistory = (arr || []).slice(0, 300);
    try { localStorage.setItem("israr_wa_msg_history", JSON.stringify(waMsgHistory)); } catch (e) {}
  }
  function readWaRec() {
    try { return JSON.parse(localStorage.getItem("israr_wa_recovery_v3") || "[]") || []; } catch (e) { return []; }
  }
  function writeWaRec(arr) {
    try { localStorage.setItem("israr_wa_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
  }

  function addWaHistory(item) {
    var list = readWaHist();
    list.unshift(item);
    writeWaHist(list);
    renderWaHistory();
  }

  function formatWaTime(ts) {
    try { return new Date(ts).toLocaleString(); } catch (e) { return String(ts || ""); }
  }

  function highlightWaHist(text, query) {
    var original = String(text || "");
    var q = String(query || "").trim();
    if (!q) return escapeHtml(original);
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return escapeHtml(original);
    try {
      var escaped = Array.from(new Set(terms)).sort(function(a, b) { return b.length - a.length; }).map(function(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); })
      var matcher = new RegExp("(" + escaped.join("|") + ")", "ig");
      return escapeHtml(original).replace(matcher, "<mark>$1</mark>");
    } catch (e) {
      return escapeHtml(original);
    }
  }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function renderWaHistory() {
    if (!historyList) return;
    waMsgHistory = readWaHist();
    var q = ((historySearch && historySearch.value) || "").trim().toLowerCase();
    var items = waMsgHistory.slice();
    if (q) {
      items = items.filter(function(it) {
        return ("+" + (it.phone || "") + " " + (it.message || "") + " " + formatWaTime(it.time)).toLowerCase().indexOf(q) !== -1;
      });
    }
    if (historyCount) historyCount.textContent = "Total: " + waMsgHistory.length;
    if (!items.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">' + (q ? "No matching history found." : "History empty.") + "</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = waMsgHistory.length === 0;
      return;
    }
    historyList.innerHTML = items.map(function(it) {
      var snippet = it.message ? (it.message.length > 75 ? it.message.slice(0, 75) + "..." : it.message) : "(No message)";
      return (
        '<div class="hist-item" data-id="' + escapeHtml(it.id) + '">' +
          '<div class="hist-text-line">+' + highlightWaHist(it.phone, q) + " — " + highlightWaHist(snippet, q) + "</div>" +
          '<div class="hist-time-line">' + highlightWaHist(formatWaTime(it.time), q) + (it.important ? " ★ Important" : "") + "</div>" +
          '<div class="hist-btn-row">' +
            '<button type="button" class="h-btn" onclick="waHistEdit(\'' + escapeHtml(it.id) + '\')">Edit</button>' +
            '<button type="button" class="h-btn" onclick="waHistShare(\'' + escapeHtml(it.id) + '\')">Share</button>' +
            '<button type="button" class="h-btn" onclick="waHistInfo(\'' + escapeHtml(it.id) + '\')">Info</button>' +
            '<button type="button" class="h-btn del" onclick="waHistDelete(\'' + escapeHtml(it.id) + '\')">Delete</button>' +
          "</div>" +
        "</div>"
      );
    }).join("");
    if (deleteAllBtn) deleteAllBtn.disabled = waMsgHistory.length === 0;
  }
  window.renderHistoryList = renderWaHistory;

  window.waHistEdit = function(id) {
    var it = readWaHist().find(function(x) { return String(x.id) === String(id); });
    if (!it) return;
    selectedCountryCode = it.countryCode || selectedCountryCode;
    if (openCountryBtn) openCountryBtn.innerHTML = "+" + selectedCountryCode;
    phoneInput.value = it.localPhone || String(it.phone || "").replace(new RegExp("^" + selectedCountryCode), "");
    messageInput.value = it.message || "";
    updateLivePreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded in form");
  };

  window.getWaSharePayload = function(it) {
    var chatUrl = (it && (it.url || ("https://wa.me/" + it.phone))) || "";
    var msg = (it && it.message) ? String(it.message) : "";
    var phone = (it && it.phone) ? ("+" + it.phone) : "";
    var site = "https://www.technoisrar.in/";
    var toolPage = (typeof window !== "undefined" && window.location && window.location.href) ? window.location.href.split("#")[0] : site;
    var lines = [];
    lines.push("WhatsApp Direct Message — Israr Tool Zone");
    if (phone) lines.push("Number: " + phone);
    if (msg) lines.push("Message: " + msg);
    if (chatUrl) lines.push("Chat link: " + chatUrl);
    lines.push("");
    lines.push("Open free tool:");
    lines.push(toolPage);
    lines.push("More tools: " + site);
    return {
      title: "WhatsApp Link — Israr Tool Zone",
      text: lines.join("\n"),
      url: toolPage,
      chatUrl: chatUrl
    };
  };

  window.waHistShare = async function(id) {
    var list = readWaHist();
    var it = list.find(function(x) { return String(x.id) === String(id); });
    if (!it) return;
    var payload = window.getWaSharePayload(it);

    // Prefer native mobile share sheet (Android/iOS system share UI)
    if (navigator.share) {
      try {
        await navigator.share({
          title: payload.title,
          text: payload.text,
          url: payload.url
        });
        showToast("Shared ✓");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return; // user cancelled
        // fall through to modal
      }
    }

    var shareModal = document.getElementById("waShareModal");
    var preview = document.getElementById("waSharePreview");
    var opts = document.getElementById("waShareOptions");
    if (preview) preview.textContent = payload.chatUrl || payload.url;
    if (opts) {
      opts.innerHTML =
        '<div class="wa-share-opt" onclick="waDoShare(\'system\',\'' + escapeHtml(id) + '\')"><i class="fas fa-share-alt" style="color:#60a5fa"></i>System Share</div>' +
        '<div class="wa-share-opt" onclick="waDoShare(\'whatsapp\',\'' + escapeHtml(id) + '\')"><i class="fab fa-whatsapp" style="color:#25D366"></i>WhatsApp</div>' +
        '<div class="wa-share-opt" onclick="waDoShare(\'telegram\',\'' + escapeHtml(id) + '\')"><i class="fab fa-telegram-plane" style="color:#2AABEE"></i>Telegram</div>' +
        '<div class="wa-share-opt" onclick="waDoShare(\'copy\',\'' + escapeHtml(id) + '\')"><i class="fas fa-copy"></i>Copy Link</div>' +
        '<div class="wa-share-opt" onclick="waDoShare(\'important\',\'' + escapeHtml(id) + '\')"><i class="fas fa-star" style="color:#f59e0b"></i>' + (it.important ? "Unmark Star" : "Mark Star") + "</div>";
    }
    if (shareModal) shareModal.style.display = "flex";
  };

  window.waDoShare = async function(type, id) {
    var list = readWaHist();
    var it = list.find(function(x) { return String(x.id) === String(id); });
    if (!it) return;
    var payload = window.getWaSharePayload(it);
    var chatUrl = payload.chatUrl;
    var fullText = payload.text;

    if (type === "system") {
      if (navigator.share) {
        try {
          await navigator.share({ title: payload.title, text: fullText, url: payload.url });
          showToast("Shared ✓");
        } catch (err) {
          if (!(err && err.name === "AbortError")) showToast("Share cancelled");
        }
      } else {
        try {
          if (navigator.clipboard) await navigator.clipboard.writeText(fullText);
          showToast("Share text copied");
        } catch (e2) { showToast("Share not supported"); }
      }
    } else if (type === "whatsapp") {
      window.open("https://api.whatsapp.com/send?text=" + encodeURIComponent(fullText), "_blank");
    } else if (type === "telegram") {
      window.open("https://t.me/share/url?url=" + encodeURIComponent(payload.url) + "&text=" + encodeURIComponent(fullText), "_blank");
    } else if (type === "copy") {
      var toCopy = fullText;
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText(toCopy);
        else {
          var ta = document.createElement("textarea");
          ta.value = toCopy; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
        }
        showToast("Link + website copied!");
      } catch (e) { showToast("Copy failed"); }
    } else if (type === "important") {
      it.important = !it.important;
      writeWaHist(list);
      renderWaHistory();
      showToast(it.important ? "Marked important" : "Unmarked");
    }
    var shareModal = document.getElementById("waShareModal");
    if (shareModal) shareModal.style.display = "none";
  };

  window.waHistInfo = function(id) {
    var it = readWaHist().find(function(x) { return String(x.id) === String(id); });
    if (!it) return;
    var infoModal = document.getElementById("waInfoModal");
    var body = document.getElementById("waInfoBody");
    if (body) {
      body.innerHTML =
        "<p><strong>Phone:</strong> +" + escapeHtml(it.phone) + "</p>" +
        "<p><strong>Date &amp; Time:</strong> " + escapeHtml(formatWaTime(it.time)) + "</p>" +
        "<p><strong>Message:</strong><br>" + escapeHtml(it.message || "(empty)") + "</p>" +
        "<p><strong>Link:</strong><br>" + escapeHtml(it.url || "") + "</p>";
    }
    if (infoModal) infoModal.style.display = "flex";
  };

  window.waHistDelete = function(id) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    var list = readWaHist();
    var idx = list.findIndex(function(x) { return String(x.id) === String(id); });
    if (idx === -1) return;
    var removed = list.splice(idx, 1)[0];
    writeWaHist(list);
    var rec = readWaRec();
    rec.unshift({
      id: removed.id || Date.now(),
      text: "+" + removed.phone + " — " + (removed.message || "(no msg)"),
      timestamp: Date.now(),
      waData: removed
    });
    writeWaRec(rec);
    renderWaHistory();
    showToast("Moved to Recovery");
  };

  window.prepareAndSendMessage = function(event) {
    if (event) event.preventDefault();
    var phoneNumber = String(phoneInput.value || "").replace(/\D+/g, "");
    var message = String(messageInput.value || "");
    if (!phoneNumber) { alert("Please enter a valid phone number."); return false; }
    var fullNumber = selectedCountryCode + phoneNumber;
    var whatsappUrl = "https://api.whatsapp.com/send?phone=" + fullNumber + "&text=" + encodeURIComponent(message);
    addWaHistory({
      id: Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      phone: fullNumber,
      countryCode: selectedCountryCode,
      localPhone: phoneNumber,
      message: message,
      url: whatsappUrl,
      time: Date.now(),
      important: false
    });
    addUserActivity("Send WhatsApp", "+" + fullNumber, whatsappUrl);
    window.open(whatsappUrl, "_blank");
    return false;
  };

  var saveBtn = document.getElementById("waSaveHistoryBtn");
  if (saveBtn) saveBtn.addEventListener("click", function() {
    var phoneNumber = String(phoneInput.value || "").replace(/\D+/g, "");
    var message = String(messageInput.value || "");
    if (!phoneNumber) { alert("Please enter a valid phone number first."); return; }
    var fullNumber = selectedCountryCode + phoneNumber;
    var whatsappUrl = "https://api.whatsapp.com/send?phone=" + fullNumber + "&text=" + encodeURIComponent(message);
    addWaHistory({
      id: Date.now() + "_" + Math.random().toString(36).slice(2, 7),
      phone: fullNumber,
      countryCode: selectedCountryCode,
      localPhone: phoneNumber,
      message: message,
      url: whatsappUrl,
      time: Date.now(),
      important: false
    });
    showToast("Saved to History ✓");
  });

  if (historySearch) historySearch.addEventListener("input", renderWaHistory);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    var list = readWaHist();
    if (!list.length) return;
    var modal = document.getElementById("vgThemedConfirmModal");
    var tEl = document.getElementById("vgConfirmTitle");
    var mEl = document.getElementById("vgConfirmMsg");
    var okBtn = document.getElementById("vgConfirmOkBtn");
    var cBtn = document.getElementById("vgConfirmCancelBtn");
    if (!modal || !okBtn || !cBtn) {
      if (confirm("Move all history items to Recovery?")) {
        var rec0 = readWaRec();
        list.forEach(function(r) { rec0.unshift({ id: r.id || Date.now(), text: "+" + r.phone + " — " + (r.message || ""), timestamp: Date.now(), waData: r }); });
        writeWaRec(rec0);
        writeWaHist([]);
        renderWaHistory();
      }
      return;
    }
    tEl.textContent = "All Delete Confirm";
    mEl.textContent = "Kya aap WhatsApp History ke sabhi " + list.length + " records ko delete karna chahte hain?";
    okBtn.textContent = "OK";
    okBtn.className = "sec-btn danger";
    modal.classList.add("active");
    function cleanup() { modal.classList.remove("active"); okBtn.onclick = null; cBtn.onclick = null; modal.onclick = null; }
    cBtn.onclick = cleanup;
    modal.onclick = function(e) { if (e.target === modal) cleanup(); };
    okBtn.onclick = function() {
      cleanup();
      var rec = readWaRec();
      list.forEach(function(r) {
        rec.unshift({ id: r.id || Date.now(), text: "+" + r.phone + " — " + (r.message || ""), timestamp: Date.now(), waData: r });
      });
      writeWaRec(rec);
      writeWaHist([]);
      renderWaHistory();
      showToast("All moved to Recovery");
    };
  });

  var shareClose = document.getElementById("waShareClose");
  var infoClose = document.getElementById("waInfoClose");
  if (shareClose) shareClose.onclick = function() { document.getElementById("waShareModal").style.display = "none"; };
  if (infoClose) infoClose.onclick = function() { document.getElementById("waInfoModal").style.display = "none"; };

  populateCountryList("");
  updateButtonStates();
  updateLivePreview();
  renderWaHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone WhatsApp Direct Message PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन WhatsApp Direct Message PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन WhatsApp Direct Message PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone WhatsApp Direct Message PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون WhatsApp Direct Message PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ कम्युनिकेशन, बिज़नेस इन्क्वायरीज़, ऑनलाइन बाइंग-सेलिंग और कस्टमर सपोर्ट के दौर में किसी नए नंबर पर WhatsApp मैसेज भेजने के लिए उसका नंबर फ़ोनबुक में सेव करना एक बड़ा झमेला बन चुका है. चाहे किसी डिलीवरी पार्टनर से बात करनी हो, किसी सेलर को मैसेज भेजना हो, या किसी क्लाइंट को तुरंत ग्रीट करना हो, हर बार कॉन्टैक्ट सेव करने से कॉन्टैक्ट लिस्ट भर जाती है और प्राइवेसी भी डिस्टर्ब होती है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>WhatsApp Direct Message PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र टूल के रूप में तैयार किया गया है.",
    "आज के तेज़ संवाद, व्यावसायिक पूछताछ, ऑनलाइन क्रय-विक्रय और ग्राहक सहायता के युग में किसी नए नंबर पर WhatsApp संदेश भेजने के लिए उसका नंबर फ़ोनबुक में सहेजना एक बड़ी समस्या बन चुका है। चाहे डिलीवरी पार्टनर से संपर्क करना हो, विक्रेता को संदेश भेजना हो या ग्राहक को तुरंत संदेश भेजना हो, बार-बार नंबर सहेजने से संपर्क सूची भर जाती है और गोपनीयता भी प्रभावित होती है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>WhatsApp Direct Message PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र उपकरण के रूप में तैयार किया गया है।",
    "In today's fast-paced communication, business inquiries, online buying and selling, and customer support routines, saving every temporary phone number just to send a WhatsApp message clutters your address book and exposes personal profile details. Whether you are coordinating with a delivery partner, messaging a marketplace seller, or replying to a quick inquiry, saving contacts for one-off chats is inconvenient. To solve this effortlessly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>WhatsApp Direct Message PRO</strong> as a 100% free, client-side browser tool that opens direct WhatsApp chats without saving numbers and generates shareable <code>wa.me</code> links on the spot.",
    "آج کے تیز رفتار رابطوں، کاروباری سوالات اور آن لائن خرید و فروخت کے دور میں کسی نئے نمبر پر WhatsApp میسج بھیجنے کے لیے نمبر فون بک میں محفوظ کرنا ایک بڑا مسئلہ بن چکا ہے۔ خواہ ڈیلیوری پارٹنر سے بات کرنی ہو یا کسی سیلر کو میسج بھیجنا ہو، ہر بار نمبر سیو کرنے سے کانٹیکٹ لسٹ بھر جاتی ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>WhatsApp Direct Message PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. WhatsApp Direct Message PRO क्या है और डायरेक्ट चैट कैसे काम करती है?",
    "1. WhatsApp Direct Message PRO क्या है और डायरेक्ट चैट कैसे कार्य करती है?",
    "1. What Is WhatsApp Direct Message PRO and How Does Direct Chat Work?",
    "1. WhatsApp Direct Message PRO کیا ہے اور ڈائریکٹ چیٹ کیسے کام کرتی ہے؟"
  ],
  [
    "पारंपरिक ऐप्स या पेड लिंक बिल्डर्स अक्सर एक्स्ट्रा रीडायरेक्ट्स, ऐड्स या रजिस्ट्रेशन माँगते हैं. लेकिन हमारा यह एडवांस्ड <strong>WhatsApp Direct Message PRO</strong> आपके सिलेक्टेड कंट्री कोड, फ़ोन नंबर और ऑप्शनल मैसेज को कंबाइन करके ऑफ़िशियल WhatsApp क्लिक-टू-चैट URL बनाता है. जैसे ही आप नंबर और मैसेज लिखते हैं, राइट साइड के Live wa.me Link Preview बॉक्स में लिंक तुरंत दिखने लगता है. शॉर्ट लिंक्स के लिए आप हमारा <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक ऐप या सशुल्क लिंक जनरेटर अक्सर अतिरिक्त रीडायरेक्ट या पंजीकरण माँगते हैं। परंतु हमारा यह उन्नत <strong>WhatsApp Direct Message PRO</strong> आपके चयनित देश कोड, फ़ोन नंबर और वैकल्पिक संदेश को जोड़कर आधिकारिक WhatsApp क्लिक-टू-चैट URL तैयार करता है। जैसे ही आप नंबर और संदेश लिखते हैं, लाइव पूर्वावलोकन बॉक्स में लिंक तुरंत दिखाई देता है। छोटे लिंक के लिए <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी देखें।",
    "Unlike bloated apps or tools that force sign-ups, <strong>WhatsApp Direct Message PRO</strong> combines your chosen country code, phone number, and optional pre-filled message into a clean WhatsApp chat link while updating the Live wa.me Link Preview box instantaneously. For shortened links, you can also explore <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a>.",
    "ہمارا جدید <strong>WhatsApp Direct Message PRO</strong> آپ کے منتخب کردہ کنٹری کوڈ، فون نمبر اور پیغام کو ملا کر فوری واٹس ایپ چیٹ لنک تیار کرتا ہے اور لائیو لنک پریویو میں دکھاتا ہے۔ مختصر لنکس کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> بھی استعمال کیا جا سکتا ہے۔"
  ],
  [
    "इस टूल का सबसे बड़ा फ़ायदा यह है कि आपको किसी टेम्पररी नंबर को फ़ोन कॉन्टैक्ट्स में सेव नहीं करना पड़ता. आपकी कॉन्टैक्ट लिस्ट साफ़ रहती है और आप सिर्फ़ ज़रूरी लोगों के नंबर्स ही सेव रखते हैं.",
    "इस उपकरण का सबसे बड़ा लाभ यह है कि आपको किसी अस्थायी नंबर को फ़ोन संपर्कों में सहेजना नहीं पड़ता। आपकी संपर्क सूची स्वच्छ रहती है और केवल आवश्यक संपर्क ही सुरक्षित रहते हैं।",
    "The biggest advantage is keeping temporary numbers out of your phonebook altogether, keeping your contact list organized and reserved for people you actually want to save.",
    "اس ٹول کا سب سے بڑا فائدہ یہ ہے کہ عارضی نمبرز کو فون کانٹیکٹس میں محفوظ کرنے کی ضرورت نہیں رہتی اور آپ کی کانٹیکٹ لسٹ صاف رہتی ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप कंट्री कोड सिलेक्टर से कंट्री चुनते हैं (डिफ़ॉल्ट 🇮🇳 +91) और फ़ोन नंबर एंटर करते हैं, तो लाइव प्रीव्यू और Copy Link बटन तुरंत एक्टिव हो जाते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप देश कोड चयनकर्ता से देश चुनते हैं (डिफ़ॉल्ट 🇮🇳 +91) और फ़ोन नंबर दर्ज करते हैं, तो लाइव पूर्वावलोकन और Copy Link बटन तुरंत सक्रिय हो जाते हैं।",
    "Following workflow 1.1, selecting a country code (defaulting to 🇮🇳 +91) and typing a phone number immediately activates the live link preview and Copy Link button.",
    "ورک فلو 1.1 کے مطابق کنٹری کوڈ منتخب کر کے فون نمبر لکھتے ہی لائیو لنک پریویو اور Copy Link بٹن فوری فعال ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी लिंक जनरेशन और हिस्ट्री मैनेजमेंट आपके ब्राउज़र में होती है, इसलिए आपके नंबर्स और मैसेजेज़ किसी एक्सटर्नल सर्वर पर अपलोड नहीं होते.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण लिंक निर्माण और इतिहास प्रबंधन आपके ब्राउज़र में होता है, इसलिए आपके नंबर और संदेश किसी बाहरी सर्वर पर अपलोड नहीं होते।",
    "Following workflow 1.2, because all link generation and history storage stay local inside your browser, your phone numbers and messages are never uploaded to external servers.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام لنک جنریشن اور ہسٹری آپ کے براؤزر میں ہوتی ہے، اس لیے آپ کے نمبرز اور پیغامات کسی بیرونی سرور پر نہیں جاتے۔"
  ],
  [
    "<strong>No Save Needed डायरेक्ट चैट:</strong> बिना फ़ोनबुक में नंबर सेव किए सीधे WhatsApp चैट ओपन करें.",
    "<strong>बिना सेव किए डायरेक्ट चैट:</strong> बिना फ़ोनबुक में नंबर सहेजे सीधे WhatsApp चैट खोलें।",
    "<strong>No Save Needed Direct Chat:</strong> Launch WhatsApp chats directly without cluttering your contacts list.",
    "<strong>بغیر نمبر سیو کیے ڈائریکٹ چیٹ:</strong> فون بک میں نمبر محفوظ کیے بغیر سیدھا واٹس ایپ چیٹ کھولیں۔"
  ],
  [
    "<strong>सर्चबल कंट्री कोड मोडल:</strong> कंट्री कोड बटन पर क्लिक करके नाम या कोड से देश तुरंत चुनें.",
    "<strong>खोजने योग्य देश कोड मोडल:</strong> देश कोड बटन पर क्लिक करके नाम या कोड से देश तुरंत चुनें।",
    "<strong>Searchable Country Code Modal:</strong> Tap the country code button to filter countries quickly by name or dial code.",
    "<strong>سرچ ایبل کنٹری کوڈ مینو:</strong> کنٹری کوڈ بٹن پر کلک کر کے نام یا کوڈ سے ملک فوری منتخب کریں۔"
  ],
  [
    "<strong>Live wa.me लिंक प्रीव्यू और कॉपी:</strong> नंबर और मैसेज लिखते ही लिंक बन जाता है जिसे एक क्लिक में कॉपी किया जा सकता है.",
    "<strong>लाइव wa.me लिंक पूर्वावलोकन और कॉपी:</strong> नंबर और संदेश लिखते ही लिंक तैयार हो जाता है जिसे एक क्लिक में कॉपी किया जा सकता है।",
    "<strong>Live wa.me Link Preview &amp; Copy:</strong> Watch the WhatsApp URL build live as you type and copy it in one tap.",
    "<strong>لائیو wa.me لنک پریویو اور کاپی:</strong> نمبر اور پیغام لکھتے ہی لنک بن جاتا ہے جسے ایک کلک میں کاپی کیا جا سکتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> सही कंट्री कोड और वैलिड मोबाइल नंबर एंटर करके लाइव लिंक प्रीव्यू चेक करें.",
    "<strong>जाँच सूची 1.1:</strong> सही देश कोड और मान्य मोबाइल नंबर दर्ज करके लाइव लिंक पूर्वावलोकन जाँचें।",
    "<strong>Checklist 1.1:</strong> Select the right country code, enter a valid phone number, and confirm the live link preview.",
    "<strong>چیک لسٹ 1.1:</strong> درست کنٹری کوڈ اور فون نمبر درج کر کے لائیو لنک پریویو چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरत पड़ने पर Copy Link बटन दबाकर लिंक क्लिपबोर्ड में कॉपी करें.",
    "<strong>जाँच सूची 1.2:</strong> आवश्यकता पड़ने पर Copy Link बटन दबाकर लिंक क्लिपबोर्ड में कॉपी करें।",
    "<strong>Checklist 1.2:</strong> Tap Copy Link whenever you want to paste the generated URL elsewhere.",
    "<strong>چیک لسٹ 1.2:</strong> ضرورت پڑنے پر Copy Link بٹن دبا کر لنک کاپی کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना नंबर सेव किए फ़ास्ट चैट और इंस्टेंट wa.me लिंक शेयरिंग एक ही जगह मिलना डेली कम्युनिकेशन को बेहद आसान बनाता है.",
    "<strong>मुख्य लाभ:</strong> बिना नंबर सहेजे त्वरित चैट और wa.me लिंक साझाकरण एक ही स्थान पर मिलना दैनिक संवाद को अत्यंत सरल बनाता है।",
    "<strong>Core Advantage:</strong> Instant number-free messaging and live wa.me link copying in one place make everyday communication effortless.",
    "<strong>بنیادی فائدہ:</strong> بغیر نمبر سیو کیے فوری چیٹ اور لائیو لنک شیئرنگ ایک ہی جگہ ملنا روزمرہ رابطے کو نہایت آسان بناتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> above a compact single-line subtitle engineered never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा WhatsApp Message History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे WhatsApp Message History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to WhatsApp Message History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست WhatsApp Message History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में मैसेजिंग और लिंक शेयरिंग के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में संदेश भेजने और लिंक साझा करने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for comfortable evening use and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں استعمال کے لیے Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Contacts, Undo/Redo, Random Messages और Send / Save कंट्रोल्स",
    "3. Contacts, Undo/Redo, Random Messages और Send / Save नियंत्रण",
    "3. Contacts, Undo/Redo, Random Messages, and Send / Save Controls",
    "3. Contacts، Undo/Redo، Random Messages اور Send / Save کنٹرولز"
  ],
  [
    "फ़ोन इनपुट के नीचे चार क्विक कंट्रोल्स मिलते हैं: <strong>Contacts</strong>, <strong>Undo</strong>, <strong>Redo</strong> और <strong>Clear</strong>. मैसेज बॉक्स के नीचे <strong>Clean</strong>, <strong>Random</strong>, <strong>Send Now</strong> और <strong>Save</strong> बटन दिए गए हैं जिससे आप क्विक ग्रीटिंग्स डाल सकते हैं या बिना भेजे भी एंट्री हिस्ट्री में सेफ़ कर सकते हैं. टेक्स्ट एनालिसिस के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें.",
    "फ़ोन इनपुट के नीचे चार त्वरित नियंत्रण मिलते हैं: <strong>Contacts</strong>, <strong>Undo</strong>, <strong>Redo</strong> और <strong>Clear</strong>। संदेश बॉक्स के नीचे <strong>Clean</strong>, <strong>Random</strong>, <strong>Send Now</strong> और <strong>Save</strong> बटन दिए गए हैं जिससे आप तुरंत संदेश भर सकते हैं या बिना भेजे भी इतिहास में सहेज सकते हैं। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Below the phone field sit four helper controls — <strong>Contacts</strong>, <strong>Undo</strong>, <strong>Redo</strong>, and <strong>Clear</strong> — while below the message box sit <strong>Clean</strong>, <strong>Random</strong>, <strong>Send Now</strong>, and <strong>Save</strong> for sample greetings and instant history saving. You can also check out <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> for text counting.",
    "فون فیلڈ کے نیچے چار بٹنز ملتے ہیں: <strong>Contacts</strong>، <strong>Undo</strong>، <strong>Redo</strong> اور <strong>Clear</strong>، جبکہ پیغام کے نیچے <strong>Clean</strong>، <strong>Random</strong>، <strong>Send Now</strong> اور <strong>Save</strong> بٹنز موجود ہیں، اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دیکھا جا سکتا ہے۔"
  ],
  [
    "जब आप Send Now या Save दबाते हैं, तो नंबर, कंट्री कोड, मैसेज, जनरेटेड URL और एग्ज़ैक्ट डेट-टाइम के साथ रिकॉर्ड WhatsApp Message History में ऐड हो जाता है.",
    "जब आप Send Now या Save दबाते हैं, तो नंबर, देश कोड, संदेश, जनरेटेड URL और सटीक दिनांक-समय के साथ रिकॉर्ड WhatsApp Message History में जुड़ जाता है।",
    "Tapping Send Now or Save logs the phone number, country code, message, generated link, and timestamp into WhatsApp Message History.",
    "Send Now یا Save دبانے پر نمبر، کنٹری کوڈ، پیغام، لنک اور تاریخ و وقت کے ساتھ ریکارڈ WhatsApp Message History میں شامل ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ Random बटन दबाने पर अलग-अलग डेली और बिज़नेस मैसेजेज़ रोटेट होते हैं और लाइव प्रीव्यू ऑटोमैटिकली अपडेट हो जाता है.",
    "कार्यप्रवाह 3.1 के अनुसार Random बटन दबाने पर विभिन्न दैनिक और व्यावसायिक संदेश बदलते हैं और लाइव पूर्वावलोकन स्वतः अद्यतन होता है।",
    "Following workflow 3.1, tapping Random cycles through handy everyday and inquiry templates and updates the live link preview immediately.",
    "ورک فلو 3.1 کے مطابق Random بٹن دبانے سے مختلف پیغامات آتے ہیں اور لائیو لنک پریویو خود بخود اپ ڈیٹ ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ ग़लती से नंबर या मैसेज चेंज हो जाए तो Undo और Redo बटनों से आसानी से पिछले या अगले स्टेट पर जा सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार गलती से नंबर या संदेश बदल जाए तो Undo और Redo बटनों से सरलता से पिछली या अगली स्थिति पर जाया जा सकता है।",
    "Following workflow 3.2, Undo and Redo let you step backward or forward effortlessly while editing phone numbers.",
    "ورک فلو 3.2 کے مطابق Undo اور Redo بٹنز سے نمبر ایڈٹ کرتے وقت آسانی سے پیچھے یا آگے جا سکتے ہیں۔"
  ],
  [
    "<strong>Undo, Redo और Clear कंट्रोल्स:</strong> फ़ोन नंबर टाइप करते वक़्त ग़लती सुधारने के लिए फ़ास्ट कंट्रोल्स मिलते हैं.",
    "<strong>Undo, Redo और Clear नियंत्रण:</strong> फ़ोन नंबर लिखते समय सुधार के लिए तेज़ नियंत्रण मिलते हैं।",
    "<strong>Undo, Redo &amp; Clear Controls:</strong> Fast controls for stepping through edits or clearing the number field in one tap.",
    "<strong>Undo، Redo اور Clear بٹنز:</strong> فون نمبر لکھتے وقت تیزی سے ایڈٹ یا صاف کرنے کی سہولت۔"
  ],
  [
    "<strong>Random क्विक मैसेजेज़:</strong> एक क्लिक में तैयार ग्रीटिंग या इन्क्वायरी मैसेज फ़िल करें.",
    "<strong>Random त्वरित संदेश:</strong> एक क्लिक में तैयार संदेश भरें।",
    "<strong>Random Quick Messages:</strong> Populate ready-to-use greetings or inquiry text in a single tap.",
    "<strong>فوری Random پیغامات:</strong> ایک کلک میں تیار پیغام شامل کریں۔"
  ],
  [
    "<strong>Send Now और Save एक्शन्स:</strong> WhatsApp चैट खोलें या बिना ओपन किए मैसेज को हिस्ट्री में सेव करें.",
    "<strong>Send Now और Save क्रियाएँ:</strong> WhatsApp चैट खोलें या बिना खोले संदेश इतिहास में सहेजें।",
    "<strong>Send Now &amp; Save Actions:</strong> Open the WhatsApp chat immediately or save the entry to history for later.",
    "<strong>Send Now اور Save بٹنز:</strong> فوری واٹس ایپ چیٹ کھولیں یا پیغام ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> अपना मैसेज लिखें या Random दबाएँ और लाइव लिंक के text पैरामीटर को वेरिफ़ाई करें.",
    "<strong>जाँच सूची 3.1:</strong> अपना संदेश लिखें या Random दबाएँ और लाइव लिंक का टेक्स्ट सत्यापित करें।",
    "<strong>Checklist 3.1:</strong> Type a custom message or tap Random and verify the encoded text inside the preview link.",
    "<strong>چیک لسٹ 3.1:</strong> اپنا پیغام لکھیں یا Random دبا کر لائیو لنک چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Send Now या Save दबाकर रिकॉर्ड को WhatsApp Message History में देखें.",
    "<strong>जाँच सूची 3.2:</strong> Send Now या Save दबाकर रिकॉर्ड को WhatsApp Message History में देखें।",
    "<strong>Checklist 3.2:</strong> Tap Send Now or Save and confirm the record appears in WhatsApp Message History.",
    "<strong>چیک لسٹ 3.2:</strong> Send Now یا Save دبا کر ریکارڈ WhatsApp Message History میں دیکھیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> बार-बार भेजे जाने वाले मैसेजेज़ को Save करके हिस्ट्री में रखें ताकि बाद में Edit से तुरंत दोबारा यूज़ किया जा सके.",
    "<strong>सर्वोत्तम अभ्यास:</strong> बार-बार भेजे जाने वाले संदेशों को Save करके इतिहास में रखें ताकि बाद में Edit से तुरंत पुनः उपयोग हो सके।",
    "<strong>Best Practice:</strong> Save frequently used messages to history so you can reload and send them anytime with Edit.",
    "<strong>بہترین طریقہ:</strong> بار بار استعمال ہونے والے پیغامات Save کر کے رکھیں تاکہ بعد میں Edit سے فوراً استعمال ہو سکیں۔"
  ],
  [
    "4. WhatsApp Message History, Edit/Share/Info/Delete, 30-दिन रिकवरी और बैकअप",
    "4. WhatsApp Message History, Edit/Share/Info/Delete, 30-दिन रिकवरी और बैकअप",
    "4. WhatsApp Message History, Edit/Share/Info/Delete, 30-Day Recovery, and Backup",
    "4. WhatsApp Message History، Edit/Share/Info/Delete، 30 دن ریکوری اور بیک اپ"
  ],
  [
    "<strong>WhatsApp Message History</strong> बॉक्स में हर सेव्ड एंट्री के साथ <strong>Edit</strong>, <strong>Share</strong>, <strong>Info</strong> और <strong>Delete</strong> बटन मिलते हैं. सर्च बार से नंबर, मैसेज या डेट सर्च करने पर मैचिंग टेक्स्ट हाईलाइट होता है. कोड प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> और यूनिट कन्वर्ज़न्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें.",
    "<strong>WhatsApp Message History</strong> बॉक्स में प्रत्येक प्रविष्टि के साथ <strong>Edit</strong>, <strong>Share</strong>, <strong>Info</strong> और <strong>Delete</strong> बटन मिलते हैं। खोज बार से नंबर, संदेश या दिनांक खोजने पर मेल खाता पाठ हाईलाइट होता है। कोड पूर्वावलोकन के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> और इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें।",
    "Each entry in <strong>WhatsApp Message History</strong> includes <strong>Edit</strong>, <strong>Share</strong>, <strong>Info</strong>, and <strong>Delete</strong> actions, with live search highlighting matches across numbers, messages, and timestamps — alongside utilities like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.",
    "<strong>WhatsApp Message History</strong> باکس میں ہر ریکارڈ کے ساتھ <strong>Edit</strong>، <strong>Share</strong>، <strong>Info</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं जहाँ एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं.",
    "हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं जहाँ एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं।",
    "Deleted records remain in <strong>Recovery Manager</strong> for <strong>30 days</strong> with four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>.",
    "ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने WhatsApp Message History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने WhatsApp Message History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your WhatsApp Message History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف WhatsApp Message History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>Edit, Share, Info और Delete बटन:</strong> हर हिस्ट्री रिकॉर्ड को दोबारा फ़ॉर्म में लोड करें, शेयर करें, डिटेल्स देखें या डिलीट करें.",
    "<strong>Edit, Share, Info और Delete बटन:</strong> प्रत्येक इतिहास रिकॉर्ड को पुनः फ़ॉर्म में लोड करें, साझा करें, विवरण देखें या हटाएँ।",
    "<strong>Edit, Share, Info &amp; Delete Buttons:</strong> Reload entries into the form, share links, inspect details, or move items to recovery.",
    "<strong>Edit، Share، Info اور Delete بٹنز:</strong> ریکارڈ دوبارہ فارم میں لائیں، شیئر کریں، تفصیل دیکھیں یا ڈیلیٹ کریں۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ WhatsApp Message History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल WhatsApp Message History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your WhatsApp Message History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف WhatsApp Message History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी नंबर्स और मैसेजेज़ का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण नंबरों और संदेशों का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important contacts and messages using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم نمبرز اور پیغامات کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए रिकॉर्ड्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए रिकॉर्ड्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted entries individually or in bulk from Recovery Manager within 30 days.",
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, इनपुट रो और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, इनपुट पंक्ति और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, input row, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، ان پٹ رو اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> हर यूज़र, बिज़नेस ओनर और मार्केटर के लिए एक भरोसेमंद मैसेजिंग और लिंक टूल है. अपना नंबर और मैसेज लिखें, चैट ओपन करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> प्रत्येक उपयोगकर्ता, व्यावसायिक स्वामी और मार्केटर के लिए एक विश्वसनीय संदेश और लिंक उपकरण है। नंबर और संदेश लिखें, चैट खोलें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> is a dependable messaging and link utility for everyday users, business owners, and marketers — and you can explore more free tools at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone WhatsApp Direct Message PRO</strong> ہر صارف کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन डायरेक्ट मैसेजिंग सूट:</strong> कंट्री कोड मोडल, लाइव wa.me प्रीव्यू, हिस्ट्री एक्शन्स, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन डायरेक्ट मैसेजिंग सूट:</strong> देश कोड मोडल, लाइव wa.me पूर्वावलोकन, इतिहास क्रियाएँ, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Direct Messaging Suite:</strong> Country code picker, live wa.me preview, history tools, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون ڈائریکٹ میسجنگ سوٹ:</strong> کنٹری کوڈ مینو، لائیو لنک پریویو، ہسٹری ٹولز، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा कंट्री कोड और फ़ोन नंबर वेरिफ़ाई करने के बाद Send Now या Copy Link दबाएँ.",
    "<strong>जाँच सूची 6.1:</strong> सदैव देश कोड और फ़ोन नंबर सत्यापित करने के बाद Send Now या Copy Link दबाएँ।",
    "<strong>Checklist 6.1:</strong> Always verify the country code and phone number before tapping Send Now or Copy Link.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ کنٹری کوڈ اور فون نمبر چیک کرنے کے بعد Send Now یا Copy Link دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी WhatsApp हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण WhatsApp इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important WhatsApp history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم WhatsApp ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> बिना नंबर सेव किए फ़ास्ट चैट और लिंक शेयरिंग के लिए WhatsApp Direct Message PRO का इस्तेमाल करें और अपनी हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> बिना नंबर सहेजे त्वरित चैट और लिंक साझा करने के लिए WhatsApp Direct Message PRO का उपयोग करें और अपने इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Use WhatsApp Direct Message PRO for quick number-free chats and link sharing, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> بغیر نمبر سیو کیے فوری چیٹ اور لنک شیئرنگ کے لیے WhatsApp Direct Message PRO استعمال کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_wordcount_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_wordcount_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_wordcount_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_wordcount_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to WhatsApp Message History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to WhatsApp Message History!");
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
          a.download = "whatsapp_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_WhatsApp_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne WhatsApp Message History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_WhatsApp_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone WhatsApp Direct Message PRO",
          backupType: "WhatsApp Message History",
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
            alert("WhatsApp Message History backup successfully imported and restored!");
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



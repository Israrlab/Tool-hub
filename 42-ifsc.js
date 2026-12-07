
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
  try { idx = parseInt(localStorage.getItem("israr_ifsc_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_ifsc_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_ifsc_theme_idx", String(idx)); localStorage.setItem("israr_ifsc_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_ifsc_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_ifsc_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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


(function() {
  try {
    if (!navigator.clipboard) {
      navigator.clipboard = {
        writeText: function(t) {
          return new Promise(function(resolve) {
            try {
              var ta = document.createElement("textarea");
              ta.value = String(t || "");
              ta.style.position = "fixed";
              ta.style.left = "-9999px";
              document.body.appendChild(ta);
              ta.select();
              document.execCommand("copy");
              ta.remove();
            } catch (e) {}
            resolve();
          });
        }
      };
    }
  } catch (e) {}
})();

/* 4. IFSC CODE FINDER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initIfscCodeFinderTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initIfscCodeFinderTool);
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

  var allSelectWrappers = document.querySelectorAll(".custom-select-wrapper");
  allSelectWrappers.forEach(function(wrapper) {
    var trigger = wrapper.querySelector(".custom-select-trigger");
    var searchInput = wrapper.querySelector(".custom-select-search");
    if (trigger) {
      trigger.addEventListener("click", function(e) {
        e.stopPropagation();
        allSelectWrappers.forEach(function(other) { if (other !== wrapper) other.classList.remove("open"); });
        wrapper.classList.toggle("open");
        if (wrapper.classList.contains("open") && searchInput && searchInput.style.display !== "none") {
          searchInput.focus();
        }
      });
    }
  });
  window.addEventListener("click", function(e) {
    if (!e.target.closest(".custom-select-wrapper")) {
      allSelectWrappers.forEach(function(w) { w.classList.remove("open"); });
    }
  });

  document.querySelectorAll(".custom-select-search").forEach(function(input) {
    input.addEventListener("keyup", function(e) {
      var term = e.target.value.toLowerCase();
      var optsBox = e.target.closest(".custom-options");
      if (!optsBox) return;
      optsBox.querySelectorAll(".custom-option").forEach(function(opt) {
        opt.style.display = opt.textContent.toLowerCase().includes(term) ? "block" : "none";
      });
    });
  });

  var selectedValues = { bank: "", bankCode: "", state: "", district: "", city: "", center: "", branch: "" };
  var apiBaseUrl = "https://bank-apis.justinclicks.com/API/V1/STATE/";

  var popularBanks = [
    { name: "State Bank of India", code: "SBIN" },
    { name: "HDFC Bank", code: "HDFC" },
    { name: "ICICI Bank", code: "ICIC" },
    { name: "Axis Bank", code: "UTIB" },
    { name: "Punjab National Bank", code: "PUNB" },
    { name: "Bank of Baroda", code: "BARB" },
    { name: "Canara Bank", code: "CNRB" },
    { name: "Union Bank of India", code: "UBIN" },
    { name: "Kotak Mahindra Bank", code: "KKBK" },
    { name: "IndusInd Bank", code: "INDB" },
    { name: "Bank of India", code: "BKID" },
    { name: "Indian Bank", code: "IDIB" },
    { name: "Central Bank of India", code: "CBIN" },
    { name: "Yes Bank", code: "YESB" },
    { name: "IDBI Bank", code: "IBKL" },
    { name: "Indian Overseas Bank", code: "IOBA" },
    { name: "UCO Bank", code: "UCBA" },
    { name: "Bank of Maharashtra", code: "MAHB" },
    { name: "Federal Bank", code: "FDRL" },
    { name: "South Indian Bank", code: "SIBL" },
    { name: "RBL Bank", code: "RATN" },
    { name: "Bandhan Bank", code: "BDBL" },
    { name: "IDFC First Bank", code: "IDFB" },
    { name: "Punjab & Sind Bank", code: "PSIB" },
    { name: "AU Small Finance Bank", code: "AUBL" }
  ];

  var bankCodeToSwift = {
    "SBIN": "SBININBBXXX", "HDFC": "HDFCINBBXXX", "ICIC": "ICICINBBXXX", "UTIB": "UTIBINBBXXX",
    "PUNB": "PUNBINBBXXX", "BARB": "BARBINBBXXX", "CNRB": "CNRBINBBXXX", "UBIN": "UBININBBXXX",
    "KKBK": "KKBKINBBXXX", "INDB": "INDBINBBXXX", "BKID": "BKIDINBBXXX", "IDIB": "IDIBINBBXXX",
    "CBIN": "CBININBBXXX", "YESB": "YESBINBBXXX", "IBKL": "IBKLINBBXXX", "IOBA": "IOBAINBBXXX",
    "UCBA": "UCBAINBBXXX", "MAHB": "MAHBINBBXXX", "FDRL": "FDRLINBBXXX", "SIBL": "SIBLINBBXXX",
    "RATN": "RATNINBBXXX", "BDBL": "BDBLINBBXXX", "IDFB": "IDFBINBBXXX", "PSIB": "PSIBINBBXXX",
    "AUBL": "AUBLINBBXXX"
  };

  var bankContactFallback = {
    "SBIN": "1800 11 2211 / 1800 425 3800", "HDFC": "1800 202 6161 / 1800 266 4332",
    "ICIC": "1800 1080 / 1860 120 7777", "UTIB": "1860 419 5555 / 1860 500 5555",
    "PUNB": "1800 180 2222 / 1800 103 2222", "BARB": "1800 5700 / 1800 102 4455",
    "CNRB": "1800 425 0018", "UBIN": "1800 2222 44 / 1800 208 2244",
    "KKBK": "1860 266 2666", "INDB": "1860 267 7777", "BKID": "1800 103 1906",
    "IDIB": "1800 425 00 000", "CBIN": "1800 22 1911", "YESB": "1800 1200",
    "IBKL": "1800 209 4324", "IOBA": "1800 425 4445", "UCBA": "1800 274 0123",
    "MAHB": "1800 233 4526", "FDRL": "1800 425 1199", "SIBL": "1800 425 1800",
    "RATN": "1800 123 10 20", "BDBL": "1800 258 8181", "IDFB": "1800 10 888",
    "PSIB": "1800 419 8300", "AUBL": "1800 1200 1200"
  };

  var allBankContacts = [
    { name: "State Bank of India (SBI)", code: "SBIN", cat: "Public Sector Bank", toll: "1800 11 2211", alt: "1800 425 3800", hours: "24×7 Toll-free" },
    { name: "HDFC Bank", code: "HDFC", cat: "Private Bank", toll: "1800 202 6161", alt: "1800 266 4332", hours: "24×7 Toll-free" },
    { name: "ICICI Bank", code: "ICIC", cat: "Private Bank", toll: "1800 1080", alt: "1860 120 7777", hours: "24×7 Toll-free" },
    { name: "Axis Bank", code: "UTIB", cat: "Private Bank", toll: "1860 419 5555", alt: "1860 500 5555", hours: "24×7 Toll-free" },
    { name: "Punjab National Bank (PNB)", code: "PUNB", cat: "Public Sector Bank", toll: "1800 180 2222", alt: "1800 103 2222", hours: "24×7 Toll-free" },
    { name: "Bank of Baroda", code: "BARB", cat: "Public Sector Bank", toll: "1800 5700", alt: "1800 102 4455", hours: "24×7 Toll-free" },
    { name: "Canara Bank", code: "CNRB", cat: "Public Sector Bank", toll: "1800 425 0018", alt: "1800 1030", hours: "24×7 Toll-free" },
    { name: "Union Bank of India", code: "UBIN", cat: "Public Sector Bank", toll: "1800 2222 44", alt: "1800 208 2244", hours: "24×7 Toll-free" },
    { name: "Kotak Mahindra Bank", code: "KKBK", cat: "Private Bank", toll: "1860 266 2666", alt: "1860 266 2666", hours: "24×7 Toll-free" },
    { name: "IndusInd Bank", code: "INDB", cat: "Private Bank", toll: "1860 267 7777", alt: "1860 267 7777", hours: "24×7 Toll-free" },
    { name: "Bank of India", code: "BKID", cat: "Public Sector Bank", toll: "1800 103 1906", alt: "1800 220 229", hours: "24×7 Toll-free" },
    { name: "Indian Bank", code: "IDIB", cat: "Public Sector Bank", toll: "1800 425 00 000", alt: "1800 425 00000", hours: "24×7 Toll-free" },
    { name: "Central Bank of India", code: "CBIN", cat: "Public Sector Bank", toll: "1800 22 1911", alt: "1800 203 1911", hours: "24×7 Toll-free" },
    { name: "Yes Bank", code: "YESB", cat: "Private Bank", toll: "1800 1200", alt: "1800 1200", hours: "24×7 Toll-free" },
    { name: "IDBI Bank", code: "IBKL", cat: "Private Bank", toll: "1800 209 4324", alt: "1800 22 1070", hours: "24×7 Toll-free" },
    { name: "Indian Overseas Bank", code: "IOBA", cat: "Public Sector Bank", toll: "1800 425 4445", alt: "1800 425 4445", hours: "Mon–Sat 9:30 AM – 5:30 PM" },
    { name: "UCO Bank", code: "UCBA", cat: "Public Sector Bank", toll: "1800 274 0123", alt: "1800 103 0123", hours: "24×7 Toll-free" },
    { name: "Bank of Maharashtra", code: "MAHB", cat: "Public Sector Bank", toll: "1800 233 4526", alt: "1800 233 4526", hours: "Mon–Sat 9:30 AM – 5:30 PM" },
    { name: "Federal Bank", code: "FDRL", cat: "Private Bank", toll: "1800 425 1199", alt: "1800 425 1199", hours: "Mon–Sat 9:30 AM – 5:30 PM" },
    { name: "South Indian Bank", code: "SIBL", cat: "Private Bank", toll: "1800 425 1800", alt: "1800 425 1800", hours: "Mon–Sat 9:30 AM – 5 PM" },
    { name: "RBL Bank", code: "RATN", cat: "Private Bank", toll: "1800 123 10 20", alt: "1800 123 1020", hours: "24×7 Toll-free" },
    { name: "Bandhan Bank", code: "BDBL", cat: "Private Bank", toll: "1800 258 8181", alt: "1800 258 8181", hours: "Mon–Sat 9 AM – 6 PM" },
    { name: "IDFC First Bank", code: "IDFB", cat: "Private Bank", toll: "1800 10 888", alt: "1800 10 888", hours: "24×7 Toll-free" },
    { name: "Punjab & Sind Bank", code: "PSIB", cat: "Public Sector Bank", toll: "1800 419 8300", alt: "1800 419 8300", hours: "Mon–Sat 10 AM – 5 PM" },
    { name: "AU Small Finance Bank", code: "AUBL", cat: "Small Finance Bank", toll: "1800 1200 1200", alt: "1800 1200 1200", hours: "Mon–Sat 9 AM – 6 PM" }
  ];

  function titleCase(str) {
    if (!str) return "";
    return String(str).toLowerCase().split(" ").map(function(w) {
      return w.length ? w.charAt(0).toUpperCase() + w.slice(1) : "";
    }).join(" ");
  }
  function showLoader(id) { var el = document.querySelector("#" + id + "-group .ifsc-loader"); if (el) el.style.display = "inline-block"; }
  function hideLoader(id) { var el = document.querySelector("#" + id + "-group .ifsc-loader"); if (el) el.style.display = "none"; }

  function resolveSwiftCode(apiSwift, bankCode) {
    var s = apiSwift == null ? "" : String(apiSwift).trim();
    if (s && s.toLowerCase() !== "not found" && s !== "-" && s !== "null") return s.toUpperCase();
    var c = String(bankCode || "").trim().toUpperCase();
    if (c && bankCodeToSwift[c]) return bankCodeToSwift[c];
    if (c.length >= 4 && bankCodeToSwift[c.slice(0, 4)]) return bankCodeToSwift[c.slice(0, 4)];
    return "Not Found";
  }

  function resolveContact(apiContact, bankCode) {
    var c = apiContact == null ? "" : String(apiContact).trim();
    if (c && c !== "0" && c.toLowerCase() !== "not found" && c !== "-" && c !== "null") return c;
    var code = String(bankCode || "").trim().toUpperCase().slice(0, 4);
    if (code && bankContactFallback[code]) return bankContactFallback[code];
    return "Not Found";
  }

  var lastResultData = null;

  function showResponse(html) {
    var el = document.getElementById("response");
    if (!el) return;
    el.innerHTML = html || "";
    if (html && String(html).trim()) el.classList.add("has-result");
    else el.classList.remove("has-result");
  }

  var IFSC_HIST_KEY = "israr_ifsc_saved_history_v1";
  var IFSC_HIST_MAX = 200;
  var recoveryTrash = [];
  try { recoveryTrash = JSON.parse(localStorage.getItem("israr_ifsc_recovery_v3") || "[]") || []; } catch (e) {}

  function getIfscHistory() {
    try { return JSON.parse(localStorage.getItem(IFSC_HIST_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function setIfscHistory(list) {
    try { localStorage.setItem(IFSC_HIST_KEY, JSON.stringify((list || []).slice(0, IFSC_HIST_MAX))); } catch (e) {}
  }

  function saveItemToHistory(d) {
    if (!d || !d.ifsc) return;
    var list = getIfscHistory().filter(function(x) { return String(x.ifsc || "").toUpperCase() !== String(d.ifsc).toUpperCase(); });
    list.unshift(Object.assign({}, d, { id: String(Date.now()) + Math.random().toString(36).slice(2, 6), time: Date.now() }));
    setIfscHistory(list);
    renderIfscHistory();
    showToast("Saved to IFSC History ✓");
    addUserActivity("Save IFSC", (d.bank || "") + " (" + d.ifsc + ")", "");
  }

  function attachResultSave(html) {
    return String(html || "") + '<div style="display:flex;justify-content:center;margin-top:10px;"><button type="button" class="main-btn" id="ifscSaveBtnNow" style="max-width:220px;"><i class="fas fa-save"></i> Save to History</button></div>';
  }

  function renderDetailTable(title, rows) {
    var body = rows.map(function(pair) {
      var k = String(pair[0] || "");
      var v = pair[1] || "Not Found";
      var isCode = /^(IFSC|SWIFT)$/i.test(k.trim());
      var st = isCode ? ' style="color:#00ff66;font-weight:800;letter-spacing:0.5px;"' : "";
      return '<tr><th scope="row">' + escapeHtml(k) + '</th><td' + st + '>' + escapeHtml(v) + '</td></tr>';
    }).join("");
    return '<table class="table"><h5>' + escapeHtml(title) + "</h5><tbody>" + body + "</tbody></table>";
  }

  function renderBankDetailsFromObj(j, selectedBankLabel, selectedBankCode) {
    var _ifsc = j.IFSC || j.ifsc || "Not Found";
    var _bank = j.BANK || j.bank || "Not Found";
    var _bankcode = j.BANKCODE || j.bankcode || selectedBankCode || "Not Found";
    var _branch = j.BRANCH || j.branch || "Not Found";
    var _center = j.CENTRE || j.CENTER || j.centre || "Not Found";
    var _city = j.CITY || j.city || "Not Found";
    var _addr = j.ADDRESS || j.address || "Not Found";
    var _dist = j.DISTRICT || j.district || "Not Found";
    var _state = j.STATE || j.state || "Not Found";
    var _micr = j.MICR || j.micr || "Not Found";
    var _swift = resolveSwiftCode(j.SWIFT || j.swift, _bankcode);
    var _contact = resolveContact(j.CONTACT || j.contact, _bankcode);
    var yn = function(v) { return (v === true || v === "true") ? "Yes" : "No"; };

    lastResultData = {
      ifsc: _ifsc, swift: _swift, bank: _bank, bankcode: _bankcode, branch: _branch,
      center: _center, city: _city, address: _addr, district: _dist, state: _state,
      contact: _contact, micr: _micr, upi: yn(j.UPI), rtgs: yn(j.RTGS), neft: yn(j.NEFT), imps: yn(j.IMPS)
    };

    var note = selectedBankLabel ? '<p style="text-align:center;color:var(--accent, var(--orange-light));font-size:11px;margin:0 0 8px;font-weight:700;">Selected Bank: ' + escapeHtml(selectedBankLabel) + "</p>" : "";
    var tbl = renderDetailTable("Bank Details", [
      ["IFSC", _ifsc], ["Bank Name", _bank], ["Bank Code", _bankcode], ["Branch", _branch],
      ["Center", _center], ["City", _city], ["Address", _addr], ["District", _dist],
      ["State", _state], ["Contact No", _contact], ["MICR", _micr], ["SWIFT", _swift],
      ["UPI", yn(j.UPI)], ["RTGS", yn(j.RTGS)], ["NEFT", yn(j.NEFT)], ["IMPS", yn(j.IMPS)]
    ]);
    showResponse(attachResultSave(note + tbl));
    addUserActivity("Find IFSC Code", _bank + " - " + _branch + " (" + _ifsc + ")", "");
  }

  async function httpGet(u) {
    var res = await fetch(u, { method: "GET", mode: "cors", cache: "no-cache" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return await res.text();
  }

  function clearDownstream(fromLevel) {
    var levels = ["bank", "state", "district", "city", "center", "branch"];
    var idx = levels.indexOf(fromLevel);
    if (idx < 0) return;
    var labels = { state: "Select State", district: "Select District", city: "Select City", center: "Select Area", branch: "Select Branch" };
    for (var i = idx + 1; i < levels.length; i++) {
      var lv = levels[i];
      if (lv === "bank") continue;
      selectedValues[lv] = "";
      var wrap = document.querySelector('.custom-select-wrapper[data-target="' + lv + 'Select"]');
      if (wrap) {
        var tr = wrap.querySelector(".custom-select-trigger span");
        if (tr) tr.textContent = labels[lv] || ("Select " + titleCase(lv));
        var opts = wrap.querySelector(".custom-options");
        var inp = wrap.querySelector(".custom-select-search");
        if (opts && inp) {
          var noS = opts.classList.contains("no-search");
          opts.innerHTML = "";
          if (noS) opts.classList.add("no-search");
          opts.appendChild(inp);
          inp.value = "";
        }
      }
    }
    if (fromLevel === "bank") selectedValues.bankCode = "";
    showResponse("");
  }

  function addInCombo(targetId, jsonString, nextAction) {
    var wrapper = document.querySelector('.custom-select-wrapper[data-target="' + targetId + '"]');
    if (!wrapper) return;
    var opts = wrapper.querySelector(".custom-options");
    var inp = wrapper.querySelector(".custom-select-search");
    var keepNoSearch = opts.classList.contains("no-search");
    opts.innerHTML = "";
    if (keepNoSearch) opts.classList.add("no-search");
    opts.appendChild(inp);
    if (keepNoSearch || (inp && inp.style.display === "none")) inp.style.display = "none";
    inp.value = "";
    var data = [];
    try { data = JSON.parse(jsonString); } catch (e) { hideLoader(targetId.replace("Select", "")); return; }
    if (!Array.isArray(data)) { hideLoader(targetId.replace("Select", "")); return; }
    data.forEach(function(item) {
      var raw = String(item || "").replace(/\.json$/i, "");
      var clean = titleCase(raw);
      var optEl = document.createElement("div");
      optEl.className = "custom-option";
      optEl.textContent = clean;
      optEl.dataset.value = raw.toUpperCase();
      optEl.addEventListener("click", function() {
        var tr = wrapper.querySelector(".custom-select-trigger span");
        if (tr) tr.textContent = clean;
        wrapper.classList.remove("open");
        if (nextAction) nextAction(raw);
      });
      opts.appendChild(optEl);
    });
    hideLoader(targetId.replace("Select", ""));
  }

  function pickBestMatch(list, preferredName) {
    if (!Array.isArray(list) || !list.length) return null;
    var clean = list.map(function(x) { return String(x || "").replace(/\.json$/i, ""); });
    var pref = String(preferredName || "").toUpperCase().trim();
    var hit = clean.find(function(x) { return x.toUpperCase() === pref; });
    if (hit) return hit;
    hit = clean.find(function(x) { return x.toUpperCase().includes(pref) || pref.includes(x.toUpperCase()); });
    return hit || clean[0];
  }

  async function onSaherSelected(selectedDistrict) {
    clearDownstream("district");
    showLoader("district");
    showLoader("branch");
    selectedValues.district = selectedDistrict.toUpperCase().trim();
    try {
      var citiesRaw = await httpGet(apiBaseUrl + encodeURIComponent(selectedValues.state) + "/" + encodeURIComponent(selectedValues.district));
      var cities = JSON.parse(citiesRaw) || [];
      if (!cities.length) { hideLoader("district"); hideLoader("branch"); return; }
      selectedValues.city = String(pickBestMatch(cities, selectedValues.district) || cities[0]).toUpperCase().trim();

      var centersRaw = await httpGet(apiBaseUrl + encodeURIComponent(selectedValues.state) + "/" + encodeURIComponent(selectedValues.district) + "/" + encodeURIComponent(selectedValues.city));
      var centers = (JSON.parse(centersRaw) || []).filter(function(c) {
        var t = String(c).replace(/\.json$/i, "").trim();
        return t && t.toUpperCase() !== "NA";
      });
      if (!centers.length) centers = [selectedValues.city];
      selectedValues.center = String(pickBestMatch(centers, selectedValues.city) || centers[0]).toUpperCase().trim();

      var branchesRaw = await httpGet(apiBaseUrl + encodeURIComponent(selectedValues.state) + "/" + encodeURIComponent(selectedValues.district) + "/" + encodeURIComponent(selectedValues.city) + "/" + encodeURIComponent(selectedValues.center) + "/");
      var branches = JSON.parse(branchesRaw) || [];
      hideLoader("district");
      addInCombo("branchSelect", JSON.stringify(branches), async function(selectedBranch) {
        selectedValues.branch = selectedBranch.toUpperCase().trim();
        var dataUrl = apiBaseUrl + encodeURIComponent(selectedValues.state) + "/" + encodeURIComponent(selectedValues.district) + "/" + encodeURIComponent(selectedValues.city) + "/" + encodeURIComponent(selectedValues.center) + "/" + encodeURIComponent(selectedValues.branch) + ".json";
        try {
          var j = JSON.parse(await httpGet(dataUrl));
          renderBankDetailsFromObj(j, selectedValues.bank, selectedValues.bankCode);
        } catch (err) {
          showResponse('<p style="text-align:center;color:var(--muted);padding:10px;">Branch details load nahi ho paye.</p>');
        }
      });
    } catch (e) {
      hideLoader("district");
      hideLoader("branch");
    }
  }

  async function getDistricts(selectedState) {
    clearDownstream("state");
    showLoader("district");
    selectedValues.state = selectedState.toUpperCase().trim();
    try {
      var districts = await httpGet(apiBaseUrl + encodeURIComponent(selectedValues.state));
      addInCombo("districtSelect", districts, onSaherSelected);
    } catch (e) {
      hideLoader("district");
    }
  }

  async function loadStates() {
    showLoader("state");
    try {
      var states = await httpGet(apiBaseUrl);
      addInCombo("stateSelect", states, getDistricts);
    } catch (e) {
      hideLoader("state");
    }
  }

  function populateBankDropdown() {
    var wrapper = document.querySelector('.custom-select-wrapper[data-target="bankSelect"]');
    if (!wrapper) return;
    var opts = wrapper.querySelector(".custom-options");
    var inp = wrapper.querySelector(".custom-select-search");
    opts.innerHTML = "";
    opts.classList.remove("no-search");
    opts.appendChild(inp);
    if (inp) { inp.style.display = ""; inp.value = ""; }
    popularBanks.forEach(function(bank) {
      var optEl = document.createElement("div");
      optEl.className = "custom-option";
      optEl.textContent = bank.name + " (" + bank.code + ")";
      optEl.dataset.value = bank.code;
      optEl.addEventListener("click", function() {
        var tr = wrapper.querySelector(".custom-select-trigger span");
        if (tr) tr.textContent = bank.name;
        wrapper.classList.remove("open");
        clearDownstream("bank");
        selectedValues.bank = bank.name;
        selectedValues.bankCode = bank.code;
        loadStates();
      });
      opts.appendChild(optEl);
    });
  }
  populateBankDropdown();

  async function searchByIfsc() {
    var inp = document.getElementById("ifscInput");
    var code = (inp && inp.value ? inp.value : "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (inp) inp.value = code;
    if (code.length !== 11) {
      showResponse('<p style="text-align:center;color:var(--orange);padding:10px;font-size:12px;">Sahi 11 character IFSC code dalein (example: SBIN0005943)</p>');
      return;
    }
    showResponse('<p style="text-align:center;color:var(--muted);padding:10px;font-size:12px;"><i class="fas fa-spinner fa-spin"></i> Searching...</p>');
    try {
      var j = null;
      try {
        var r1 = await fetch("https://ifsc.razorpay.com/" + encodeURIComponent(code), { mode: "cors", cache: "no-cache" });
        if (r1.ok) j = await r1.json();
      } catch (e1) {}
      if (!j || !j.IFSC) {
        var r2 = await fetch("https://bank-apis.justinclicks.com/API/V1/IFSC/" + encodeURIComponent(code) + "/", { mode: "cors", cache: "no-cache" });
        if (r2.ok) j = await r2.json();
      }
      if (!j || (!j.IFSC && !j.BANK)) {
        showResponse('<p style="text-align:center;color:var(--orange);padding:10px;font-size:12px;">IFSC nahi mila. Code check karke dobara try karein.</p>');
        return;
      }
      renderBankDetailsFromObj(j, "", "");
    } catch (err) {
      showResponse('<p style="text-align:center;color:var(--orange);padding:10px;font-size:12px;">Search fail hua. Internet check karein.</p>');
    }
  }

  function renderBankContacts() {
    var listEl = document.getElementById("bankContactList");
    if (!listEl) return;
    var q = (document.getElementById("bankContactSearch") ? document.getElementById("bankContactSearch").value : "").trim().toLowerCase();
    var items = !q ? allBankContacts : allBankContacts.filter(function(b) {
      return (b.name + " " + b.code + " " + b.cat + " " + b.toll + " " + b.alt).toLowerCase().includes(q);
    });
    if (!items.length) {
      listEl.innerHTML = '<p style="text-align:center;color:var(--muted);padding:14px;font-size:11.5px;">Koi bank nahi mila.</p>';
      return;
    }
    listEl.innerHTML = items.map(function(b) {
      var dig1 = String(b.toll || "").replace(/[^0-9+]/g, "");
      var dig2 = String(b.alt || "").replace(/[^0-9+]/g, "");
      return '<div class="bc-card">' +
        '<div class="bc-name">' + escapeHtml(b.name) + "</div>" +
        '<div class="bc-cat">' + escapeHtml(b.cat) + " · Code: " + escapeHtml(b.code) + " · " + escapeHtml(b.hours) + "</div>" +
        '<div class="bc-num-row"><span class="bc-num">Toll-free: ' + escapeHtml(b.toll) + '</span><a class="bc-call" href="tel:' + escapeHtml(dig1) + '"><i class="fas fa-phone"></i> Call</a></div>' +
        '<div class="bc-num-row"><span class="bc-num">Alt Line: ' + escapeHtml(b.alt) + '</span><a class="bc-call" href="tel:' + escapeHtml(dig2) + '"><i class="fas fa-phone"></i> Call</a></div>' +
        '<div class="bc-actions">' +
          '<button type="button" class="h-btn" data-bc-copy="' + escapeHtml(b.name + " - " + b.toll) + '">Copy</button>' +
          '<button type="button" class="h-btn" data-bc-share="' + escapeHtml(b.name + ": Toll-free " + b.toll + " / Alt " + b.alt) + '">Share</button>' +
          '<a class="h-btn" href="tel:' + escapeHtml(dig1) + '">Dial</a>' +
        "</div>" +
      "</div>";
    }).join("");

    listEl.querySelectorAll("[data-bc-copy]").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var val = btn.getAttribute("data-bc-copy") || "";
        if (navigator.clipboard) navigator.clipboard.writeText(val);
        showToast("Copied ✓");
      });
    });
    listEl.querySelectorAll("[data-bc-share]").forEach(function(btn) {
      btn.addEventListener("click", function() {
        var val = btn.getAttribute("data-bc-share") || "";
        if (navigator.share) navigator.share({ title: "Bank Toll-Free", text: val }).catch(function() {});
        else if (navigator.clipboard) navigator.clipboard.writeText(val);
        showToast("Shared ✓");
      });
    });
  }

  document.querySelectorAll(".ifsc-mode-tab").forEach(function(tab) {
    tab.addEventListener("click", function() {
      document.querySelectorAll(".ifsc-mode-tab").forEach(function(t) { t.classList.remove("active"); });
      tab.classList.add("active");
      var m = tab.dataset.mode || "branch";
      document.getElementById("panelBranch").classList.toggle("active", m === "branch");
      document.getElementById("panelIfsc").classList.toggle("active", m === "ifsc");
      document.getElementById("panelSwift").classList.toggle("active", m === "swift");
      showResponse("");
      if (m === "swift") renderBankContacts();
    });
  });

  document.getElementById("ifscSearchBtn")?.addEventListener("click", searchByIfsc);
  document.getElementById("ifscInput")?.addEventListener("keydown", function(e) { if (e.key === "Enter") { e.preventDefault(); searchByIfsc(); } });
  document.getElementById("bankContactSearch")?.addEventListener("input", renderBankContacts);

  document.addEventListener("click", function(e) {
    if (e.target && e.target.closest("#ifscSaveBtnNow") && lastResultData) {
      saveItemToHistory(lastResultData);
    }
  });

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }


  function getToolPageUrl() {
    try {
      if (window.location && window.location.href) return String(window.location.href).split("#")[0];
    } catch (e) {}
    return "https://www.technoisrar.in/";
  }

  function buildIfscShareText(item) {
    var site = "https://www.technoisrar.in/";
    var page = getToolPageUrl();
    var lines = [];
    lines.push("IFSC Details — Israr Tool Zone");
    lines.push("Bank: " + (item.bank || item.BANK || "-"));
    lines.push("IFSC: " + (item.ifsc || item.IFSC || "-"));
    if (item.branch || item.BRANCH) lines.push("Branch: " + (item.branch || item.BRANCH));
    if (item.address || item.ADDRESS) lines.push("Address: " + (item.address || item.ADDRESS));
    if (item.city || item.CITY) lines.push("City: " + (item.city || item.CITY));
    if (item.district || item.DISTRICT) lines.push("District: " + (item.district || item.DISTRICT));
    if (item.state || item.STATE) lines.push("State: " + (item.state || item.STATE));
    if (item.swift || item.SWIFT) lines.push("SWIFT: " + (item.swift || item.SWIFT));
    if (item.contact || item.CONTACT) lines.push("Contact: " + (item.contact || item.CONTACT));
    lines.push("");
    lines.push("Open free IFSC tool:");
    lines.push(page);
    lines.push("More tools: " + site);
    return lines.join("\n");
  }

  async function shareIfscItem(item) {
    var text = buildIfscShareText(item);
    var page = getToolPageUrl();
    try {
      if (navigator.share) {
        await navigator.share({ title: "IFSC: " + (item.ifsc || item.IFSC || ""), text: text, url: page });
        showToast("Shared ✓");
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
      showToast("Share text copied ✓");
    } catch (e2) {
      showToast("Share failed");
    }
  }

  function openIfscPdf(item) {
    var bank = item.bank || item.BANK || "-";
    var ifsc = item.ifsc || item.IFSC || "-";
    var branch = item.branch || item.BRANCH || "-";
    var address = item.address || item.ADDRESS || "-";
    var city = item.city || item.CITY || "-";
    var district = item.district || item.DISTRICT || "-";
    var state = item.state || item.STATE || "-";
    var centre = item.centre || item.CENTER || item.CENTRE || "-";
    var contact = item.contact || item.CONTACT || "-";
    var micr = item.micr || item.MICR || "-";
    var swift = item.swift || item.SWIFT || "-";
    var iso = item.iso3166 || item.ISO3166 || "-";
    var neft = item.neft || item.NEFT;
    var rtgs = item.rtgs || item.RTGS;
    var imps = item.imps || item.IMPS;
    var upi = item.upi || item.UPI;
    function yn(v) {
      if (v === true || v === "true" || v === "Yes" || v === "YES" || v === 1 || v === "1") return "Yes";
      if (v === false || v === "false" || v === "No" || v === "NO" || v === 0 || v === "0") return "No";
      return (v == null || v === "") ? "-" : String(v);
    }
    var page = getToolPageUrl();
    var site = "https://www.technoisrar.in/";
    var when = item.time ? new Date(item.time).toLocaleString() : new Date().toLocaleString();

    function esc(s) {
      return String(s == null ? "" : s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }

    var rows = [
      ["Bank", bank],
      ["IFSC Code", ifsc, true],
      ["Branch", branch],
      ["Address", address],
      ["City", city],
      ["District", district],
      ["State", state],
      ["Centre", centre],
      ["Contact", contact],
      ["MICR", micr],
      ["SWIFT", swift],
      ["ISO3166", iso],
      ["NEFT", yn(neft)],
      ["RTGS", yn(rtgs)],
      ["IMPS", yn(imps)],
      ["UPI", yn(upi)]
    ];

    var rowsHtml = rows.map(function(r) {
      var label = esc(r[0]);
      var val = esc(r[1]);
      var isIfsc = !!r[2];
      if (isIfsc) {
        return '<tr><th>' + label + '</th><td class="ifsc-val">' + val + '</td></tr>';
      }
      return '<tr><th>' + label + '</th><td>' + val + '</td></tr>';
    }).join("");

    var doc = "<!DOCTYPE html><html><head><meta charset='UTF-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
      "<title>IFSC " + esc(ifsc) + " — Bank Details PDF</title>" +
      "<style>" +
      "@page{size:A4;margin:16mm}" +
      "*{box-sizing:border-box}" +
      "body{font-family:Segoe UI,Arial,sans-serif;color:#0f172a;background:#f8fafc;margin:0;padding:18px}" +
      ".sheet{max-width:800px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;box-shadow:0 10px 30px rgba(15,23,42,.08)}" +
      ".head{background:linear-gradient(115deg,#4f46e5,#6366f1,#a5b4fc);color:#fff;padding:18px 20px}" +
      ".head h1{margin:0;font-size:20px;font-weight:800}" +
      ".head p{margin:6px 0 0;opacity:.95;font-size:12px}" +
      ".badge{display:inline-block;margin-top:10px;background:#00ff66;color:#064e3b;font-weight:900;letter-spacing:.6px;padding:8px 12px;border-radius:8px;font-size:16px}" +
      ".body{padding:18px 20px 10px}" +
      "table{width:100%;border-collapse:collapse;font-size:13px}" +
      "th,td{padding:10px 12px;border-bottom:1px solid #e2e8f0;text-align:left;vertical-align:top}" +
      "th{width:34%;color:#475569;font-weight:700;background:#f8fafc}" +
      "td{color:#0f172a;font-weight:600}" +
      "td.ifsc-val{color:#059669;background:#ecfdf5;font-size:18px;font-weight:900;letter-spacing:1px}" +
      ".foot{padding:14px 20px 18px;font-size:11.5px;color:#64748b;border-top:1px solid #e2e8f0}" +
      ".foot a{color:#4f46e5;word-break:break-all}" +
      ".actions{display:flex;gap:8px;justify-content:center;padding:0 0 18px}" +
      ".actions button{border:none;border-radius:9px;padding:10px 16px;font-weight:800;cursor:pointer}" +
      ".print{background:linear-gradient(120deg,#ff5e00,#ffb347);color:#fff}" +
      ".close{background:#e2e8f0;color:#0f172a}" +
      "@media print{.actions{display:none!important}body{background:#fff;padding:0}.sheet{box-shadow:none;border:none}}" +
      "</style></head><body>" +
      "<div class='sheet'>" +
      "<div class='head'><h1>Israr Tool Zone — IFSC Bank Details</h1>" +
      "<p>Generated: " + esc(when) + "</p>" +
      "<div class='badge'>IFSC: " + esc(ifsc) + "</div></div>" +
      "<div class='body'><table>" + rowsHtml + "</table></div>" +
      "<div class='foot'>Tool page: <a href='" + esc(page) + "'>" + esc(page) + "</a><br>More tools: <a href='" + esc(site) + "'>" + esc(site) + "</a></div>" +
      "<div class='actions'><button class='print' onclick='window.print()'>Save / Print PDF</button>" +
      "<button class='close' onclick='window.close()'>Close</button></div>" +
      "</div>" +
      "<script>setTimeout(function(){try{window.print()}catch(e){}},350);<\/script>" +
      "</body></html>";

    var w = window.open("", "_blank");
    if (!w) {
      showToast("Popup blocked — allow popups for PDF");
      return;
    }
    w.document.open();
    w.document.write(doc);
    w.document.close();
    try { w.focus(); } catch (e) {}
    showToast("PDF page opened");
  }

  function renderIfscHistory() {
    if (!historyList) return;
    var list = getIfscHistory();
    if (historyCount) historyCount.textContent = "Total: " + list.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = list.filter(function(item) {
      if (!q) return true;
      var blob = [item.bank, item.ifsc, item.swift, item.city, item.branch, item.state, item.district].join(" ").toLowerCase();
      return q.split(/\s+/).every(function(t) { return blob.includes(t); });
    });
    historyList.innerHTML = "";
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      if (deleteAllBtn) deleteAllBtn.disabled = list.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dt = item.time ? new Date(item.time).toLocaleString() : "";
      var line = highlightHist(item.bank || "", q) + " · IFSC: <mark>" + highlightHist(item.ifsc || "", q) + "</mark>" + (item.city ? " · " + highlightHist(item.city, q) : "");
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line">' + line + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + (item.branch ? " · " + escapeHtml(item.branch) : "") + "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>IFSC Copy</button>' +
          '<button type="button" class="h-btn" data-dl>PDF</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        renderBankDetailsFromObj(item, "", "");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (navigator.clipboard) navigator.clipboard.writeText(item.ifsc || "");
        showToast("IFSC Copied ✓");
      });
      div.querySelector("[data-dl]").addEventListener("click", function(e) {
        e.stopPropagation();
        openIfscPdf(item);
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        shareIfscItem(item);
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this item? It will move to Recovery.")) return;
        recoveryTrash.unshift({ id: item.id || Date.now(), title: (item.bank || "") + " – " + (item.ifsc || ""), action: "IFSC History", timestamp: Date.now(), data: item });
        try { localStorage.setItem("israr_ifsc_recovery_v3", JSON.stringify(recoveryTrash)); } catch (err) {}
        var nextList = getIfscHistory().filter(function(x) { return String(x.id) !== String(item.id); });
        setIfscHistory(nextList);
        renderIfscHistory();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = list.length === 0;
  }
  window.renderHistoryList = renderIfscHistory;

  if (historySearch) historySearch.addEventListener("input", renderIfscHistory);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    var list = getIfscHistory();
    if (!list.length) return;
    if (!confirm("Delete all IFSC history? Items will move to Recovery.")) return;
    list.forEach(function(item) {
      recoveryTrash.unshift({ id: item.id || Date.now(), title: (item.bank || "") + " – " + (item.ifsc || ""), action: "IFSC History", timestamp: Date.now(), data: item });
    });
    try { localStorage.setItem("israr_ifsc_recovery_v3", JSON.stringify(recoveryTrash)); } catch (e) {}
    setIfscHistory([]);
    renderIfscHistory();
    showToast("All moved to Recovery");
  });

  renderIfscHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone IFSC Code Finder PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन IFSC Code Finder PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन IFSC Code Finder PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone IFSC Code Finder PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون IFSC Code Finder PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के ऑनलाइन बैंकिंग, NEFT, RTGS, IMPS और UPI ट्रांसफ़र के दौर में किसी भी बैंक ब्रांच का सही 11-कैरेक्टर IFSC कोड, MICR कोड, एड्रेस और टोल-फ़्री नंबर तुरंत ढूँढना रोज़मर्रा की ज़रूरत बन चुका है. अगर आप एक भी डिजिट ग़लत डाल देते हैं या पुराना मर्ज्ड-बैंक IFSC कोड इस्तेमाल करते हैं, तो पेमेंट डिले या फ़ेल हो सकती है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>IFSC Code Finder PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र बैंकिंग यूटिलिटी के रूप में तैयार किया गया है.",
    "आज के ऑनलाइन बैंकिंग, NEFT, RTGS, IMPS और UPI लेन-देन के युग में किसी भी बैंक शाखा का सही 11-अंकीय IFSC कोड, MICR कोड, पता और टोल-फ़्री नंबर तुरंत खोजना दैनिक आवश्यकता बन चुका है। यदि एक भी अंक गलत दर्ज हो जाए या पुराना कोड उपयोग किया जाए, तो भुगतान रुक या विफल हो सकता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>IFSC Code Finder PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र बैंकिंग उपकरण के रूप में तैयार किया गया है।",
    "In today's online banking, NEFT, RTGS, IMPS, and UPI transfer routine, looking up the exact 11-character IFSC code, MICR code, branch address, and customer care number for any bank branch is an everyday necessity. Entering a single wrong character or relying on an outdated code can delay or fail transfers. To make branch verification effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>IFSC Code Finder PRO</strong> as a 100% free, fast browser utility offering <strong>Branch</strong> lookup, direct <strong>IFSC Code</strong> search, and bank <strong>Contacts</strong>.",
    "آج کے آن لائن بینکنگ، NEFT، RTGS، IMPS اور UPI ٹرانسفر کے دور میں کسی بھی بینک برانچ کا درست 11 حروفی IFSC کوڈ، MICR کوڈ، پتہ اور ٹول فری نمبر فوری تلاش کرنا روزمرہ کی ضرورت بن چکا ہے۔ اگر ایک بھی ہندسہ غلط ہو جائے یا پرانا کوڈ استعمال ہو تو ادائیگی میں رکاوٹ آ سکتی ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>IFSC Code Finder PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. IFSC Code Finder PRO क्या है और Branch / IFSC Code / Contacts Modes कैसे काम करते हैं?",
    "1. IFSC Code Finder PRO क्या है और Branch / IFSC Code / Contacts मोड कैसे कार्य करते हैं?",
    "1. What Is IFSC Code Finder PRO and How Do Branch, IFSC Code, and Contacts Modes Work?",
    "1. IFSC Code Finder PRO کیا ہے اور Branch، IFSC Code اور Contacts موڈز کیسے کام کرتے ہیں؟"
  ],
  [
    "पारंपरिक बैंकिंग वेबसाइट्स पर ब्रांच ढूँढना अक्सर स्लो या कन्फ़्यूज़िंग होता है. लेकिन हमारा यह एडवांस्ड <strong>IFSC Code Finder PRO</strong> आपको तीन आसान मोड्स देता है: <strong>Branch</strong> (Bank → State → District/City → Branch), <strong>IFSC Code</strong> (सीधा 11-कैरेक्टर IFSC सर्च) और <strong>Contacts</strong> (बैंक टोल-फ़्री और अल्टरनेट नंबर्स). अपने अकाउंट्स के लिए मज़बूत पासवर्ड बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक बैंकिंग वेबसाइटों पर शाखा खोजना अक्सर धीमा या जटिल होता है। परंतु हमारा यह उन्नत <strong>IFSC Code Finder PRO</strong> तीन सरल मोड प्रदान करता है: <strong>Branch</strong> (Bank → State → District/City → Branch), <strong>IFSC Code</strong> (सीधी 11-अंकीय IFSC खोज) और <strong>Contacts</strong> (बैंक टोल-फ़्री और वैकल्पिक नंबर)। सुरक्षित पासवर्ड के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> भी देखें।",
    "Navigating crowded bank portals for branch codes can be slow and frustrating. Our <strong>IFSC Code Finder PRO</strong> provides three clean modes: <strong>Branch</strong> (Bank → State → District/City → Branch), <strong>IFSC Code</strong> (direct 11-character lookup), and <strong>Contacts</strong> (toll-free and alternate helpline numbers) — while you can generate strong account passwords anytime with <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a>.",
    "بینکوں کی ویب سائٹس پر برانچ کوڈ تلاش کرنا اکثر سست اور مشکل ہوتا ہے، جبکہ ہمارا <strong>IFSC Code Finder PRO</strong> تین آسان موڈز — <strong>Branch</strong>، <strong>IFSC Code</strong> اور <strong>Contacts</strong> — فراہم کرتا ہے، اور مضبوط پاس ورڈ کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> بھی استعمال کیا جا سکتا ہے۔"
  ],
  [
    "जब आप कोई ब्रांच चुनते हैं या IFSC सर्च करते हैं, तो रिज़ल्ट टेबल में IFSC, Bank Name, Bank Code, Branch, Center, City, Address, District, State, Contact No, MICR, SWIFT और UPI/RTGS/NEFT/IMPS अवेलेबिलिटी साफ़ दिखाई देती है.",
    "जब आप कोई शाखा चुनते हैं या IFSC खोजते हैं, तो परिणाम तालिका में IFSC, Bank Name, Bank Code, Branch, Center, City, Address, District, State, Contact No, MICR, SWIFT और UPI/RTGS/NEFT/IMPS उपलब्धता स्पष्ट दिखाई देती है।",
    "Selecting a branch or searching an 11-character IFSC displays a structured table containing IFSC, Bank Name, Bank Code, Branch, Center, City, Address, District, State, Contact No, MICR, SWIFT, and UPI/RTGS/NEFT/IMPS flags.",
    "کسی برانچ کو منتخب کرنے یا IFSC سرچ کرنے پر IFSC، Bank Name، Bank Code، Branch، Address، Contact No، MICR، SWIFT اور UPI/RTGS/NEFT/IMPS کی تفصیل واضح جدول میں نظر آتی ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ Branch मोड में पहले Bank चुनें, फिर State और District/City, और आख़िर में Branch सेलेक्ट करें — रिज़ल्ट टेबल तुरंत लोड हो जाएगी.",
    "कार्यप्रवाह 1.1 के अनुसार Branch मोड में पहले Bank चुनें, फिर State और District/City, और अंत में Branch चुनें — परिणाम तालिका तुरंत प्रदर्शित हो जाएगी।",
    "Following workflow 1.1, in Branch mode pick your Bank, then State and District/City, and finally choose your Branch to load the full detail card immediately.",
    "ورک فلو 1.1 کے مطابق Branch موڈ میں پہلے Bank، پھر State اور District/City اور آخر میں Branch منتخب کریں تو مکمل تفصیل فوری ظاہر ہو جائے گی۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि यह टूल सीधा ब्राउज़र से लाइव API क्वेरी करता है, इसलिए आपको किसी लॉगिन, साइनअप या पेड सब्सक्रिप्शन की ज़रूरत नहीं पड़ती.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि यह टूल सीधे ब्राउज़र से लाइव API क्वेरी करता है, इसलिए आपको किसी लॉगिन, साइनअप या सशुल्क सदस्यता की आवश्यकता नहीं होती।",
    "Following workflow 1.2, because lookups query live banking endpoints directly from your browser, no account, sign-up, or fee is required.",
    "ورک فلو 1.2 کے مطابق چونکہ یہ ٹول براہِ راست براؤزر سے کام کرتا ہے، اس لیے کسی لاگ ان یا فیس کی ضرورت نہیں پڑتی۔"
  ],
  [
    "<strong>3 लुकअप मोड्स (Branch / IFSC Code / Contacts):</strong> ब्रांच हायरार्की, डायरेक्ट 11-डिजिट IFSC सर्च और टोल-फ़्री नंबर्स एक ही जगह.",
    "<strong>3 खोज मोड (Branch / IFSC Code / Contacts):</strong> शाखा पदानुक्रम, सीधी 11-अंकीय IFSC खोज और टोल-फ़्री नंबर एक ही स्थान पर।",
    "<strong>3 Lookup Modes (Branch / IFSC Code / Contacts):</strong> Branch hierarchy, direct 11-character IFSC lookup, and customer care numbers in one place.",
    "<strong>3 تلاش کے موڈز (Branch / IFSC Code / Contacts):</strong> برانچ سرچ، 11 ہندسوں کا IFSC کوڈ اور ٹول فری نمبرز سب ایک جگہ۔"
  ],
  [
    "<strong>कम्प्लीट बैंकिंग और पेमेंट इन्फ़ो:</strong> IFSC, MICR, SWIFT, Address, Contact और UPI/NEFT/RTGS/IMPS स्टेटस साफ़ दिखता है.",
    "<strong>संपूर्ण बैंकिंग और भुगतान विवरण:</strong> IFSC, MICR, SWIFT, Address, Contact और UPI/NEFT/RTGS/IMPS स्थिति स्पष्ट दिखाई देती है।",
    "<strong>Complete Banking &amp; Payment Info:</strong> View IFSC, MICR, SWIFT, address, phone contact, and UPI/NEFT/RTGS/IMPS support clearly.",
    "<strong>مکمل بینکنگ تفصیل:</strong> IFSC، MICR، SWIFT، پتہ، رابطہ نمبر اور UPI/NEFT/RTGS/IMPS کی معلومات واضح ملتی ہیں۔"
  ],
  [
    "<strong>वन-टैप Save to IFSC History:</strong> किसी भी रिज़ल्ट कार्ड पर Save to History दबाकर रिकॉर्ड हिस्ट्री में सुरक्षित करें.",
    "<strong>त्वरित Save to IFSC History:</strong> किसी भी परिणाम कार्ड पर Save to History दबाकर विवरण इतिहास में सुरक्षित करें।",
    "<strong>One-Tap Save to IFSC History:</strong> Tap Save to History on any result to keep the branch record handy.",
    "<strong>فوری Save to IFSC History:</strong> کسی بھی رزلٹ کارڈ پر Save to History دبا کر ریکارڈ ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> पेमेंट भेजने से पहले रिज़ल्ट टेबल में IFSC कोड, बैंक नेम और ब्रांच नेम ज़रूर मैच करें.",
    "<strong>जाँच सूची 1.1:</strong> भुगतान भेजने से पहले परिणाम तालिका में IFSC कोड, बैंक नाम और शाखा नाम अवश्य मिलाएँ।",
    "<strong>Checklist 1.1:</strong> Verify the IFSC code, bank name, and branch name on the result table before initiating a transfer.",
    "<strong>چیک لسٹ 1.1:</strong> رقم بھیجنے سے پہلے رزلٹ ٹیبل میں IFSC کوڈ، بینک اور برانچ کا نام ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरी ब्रांच रिकॉर्ड्स को Save to History बटन से हिस्ट्री में सेफ़ रखें.",
    "<strong>जाँच सूची 1.2:</strong> महत्वपूर्ण शाखा विवरण Save to History बटन से इतिहास में सुरक्षित रखें।",
    "<strong>Checklist 1.2:</strong> Save frequent branch details to IFSC History so you can look them up quickly later.",
    "<strong>چیک لسٹ 1.2:</strong> اہم برانچ ریکارڈز Save to History بٹن سے ہسٹری میں محفوظ رکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> सही IFSC कोड और ब्रांच डिटेल चेक करके NEFT/RTGS/IMPS ट्रांज़ैक्शन्स को सेफ़ और फ़ास्ट बनाएँ.",
    "<strong>मुख्य लाभ:</strong> सही IFSC कोड और शाखा विवरण जाँचकर NEFT/RTGS/IMPS लेन-देन को सुरक्षित और तेज़ बनाएँ।",
    "<strong>Core Advantage:</strong> Confirming accurate IFSC and branch details keeps NEFT, RTGS, and IMPS transfers smooth and error-free.",
    "<strong>بنیادی فائدہ:</strong> درست IFSC کوڈ اور برانچ کی تفصیل چیک کر کے ٹرانسفر کو محفوظ اور تیز بنائیں۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone IFSC Code Finder PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone IFSC Code Finder PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone IFSC Code Finder PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone IFSC Code Finder PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और आपका काम beech mein nahi rukta.",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा IFSC History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे IFSC History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to IFSC History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست IFSC History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में बैंकिंग लुकअप करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में बैंकिंग खोज करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On during low-light lookup and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں سرچ کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. डायरेक्ट 11-डिजिट IFSC सर्च, Bank Contacts और टोल-फ़्री डायरेक्टरी",
    "3. सीधी 11-अंकीय IFSC खोज, Bank Contacts और टोल-फ़्री निर्देशिका",
    "3. Direct 11-Character IFSC Lookup, Bank Contacts, and Toll-Free Directory",
    "3. 11 ہندسوں کا IFSC سرچ، Bank Contacts اور ٹول فری ڈائریکٹری"
  ],
  [
    "अगर आपको ब्रांच लिस्ट के बजाय सीधा IFSC कोड मालूम है, तो <strong>IFSC Code</strong> टैब पर क्लिक करके 11-कैरेक्टर कोड (जैसे <code>SBIN0005943</code>) डालें और Search दबाएँ. मेज़रमेंट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "यदि आपको शाखा सूची के स्थान पर सीधे IFSC कोड ज्ञात है, तो <strong>IFSC Code</strong> टैब पर क्लिक करके 11-अंकीय कोड (जैसे <code>SBIN0005943</code>) दर्ज करें और Search दबाएँ। रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "When you already know an 11-character IFSC code such as <code>SBIN0005943</code>, switch to the <strong>IFSC Code</strong> tab and search directly — while companion tools like <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> remain one click away.",
    "اگر آپ کو 11 حروف کا IFSC کوڈ معلوم ہے تو <strong>IFSC Code</strong> ٹیب میں درج کر کے سرچ کریں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "<strong>Contacts</strong> टैब में आपको पब्लिक सेक्टर, प्राइवेट बैंक्स, स्मॉल फ़ाइनेंस बैंक्स और पेमेंट्स बैंक्स के कस्टमर केयर / टोल-फ़्री नंबर्स मिलते हैं. हर बैंक कार्ड पर डायरेक्ट <strong>Call</strong> लिंक, <strong>Copy</strong> और <strong>Share</strong> बटन दिए गए हैं.",
    "<strong>Contacts</strong> टैब में आपको सार्वजनिक क्षेत्र, निजी बैंक, स्मॉल फ़ाइनेंस बैंक और पेमेंट्स बैंक के ग्राहक सेवा / टोल-फ़्री नंबर मिलते हैं। प्रत्येक बैंक कार्ड पर <strong>Call</strong> लिंक, <strong>Copy</strong> और <strong>Share</strong> बटन उपलब्ध हैं।",
    "The <strong>Contacts</strong> tab lists toll-free and alternate helpline numbers across public, private, small finance, and payments banks with one-tap <strong>Call</strong>, <strong>Copy</strong>, and <strong>Share</strong> actions.",
    "<strong>Contacts</strong> ٹیب میں سرکاری، نجی، اسمال فنانس اور پیمنٹس بینکوں کے ٹول فری نمبرز کے ساتھ <strong>Call</strong>، <strong>Copy</strong> اور <strong>Share</strong> بٹنز ملتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ Contacts सर्च बॉक्स में बैंक का नाम या शॉर्ट कोड लिखकर आप तुरंत ज़रूरी हेल्पलाइन नंबर ढूँढ सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार Contacts खोज बॉक्स में बैंक का नाम या कोड लिखकर आप तुरंत आवश्यक हेल्पलाइन नंबर खोज सकते हैं।",
    "Following workflow 3.1, typing a bank name or code in the Contacts search box filters matching helpline cards immediately.",
    "ورک فلو 3.1 کے مطابق سرچ باکس میں بینک کا نام لکھ کر فوری ہیلپ لائن نمبر تلاش کریں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ किसी भी ब्रांच या IFSC रिज़ल्ट के नीचे दिए गए <strong>Save to History</strong> बटन से आप उस डिटेल को नीचे IFSC History में सेफ़ कर सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार किसी भी शाखा या IFSC परिणाम के नीचे दिए गए <strong>Save to History</strong> बटन से आप उस विवरण को नीचे IFSC History में सुरक्षित कर सकते हैं।",
    "Following workflow 3.2, tap <strong>Save to History</strong> beneath any result table to store that branch lookup in IFSC History below.",
    "ورک فلو 3.2 کے مطابق کسی بھی رزلٹ کے نیچے <strong>Save to History</strong> دبا کر تفصیل محفوظ کریں۔"
  ],
  [
    "<strong>इंस्टेंट 11-डिजिट IFSC सर्च:</strong> 11 कैरेक्टर IFSC डालते ही तुरंत बैंक, ब्रांच, MICR और एड्रेस दिखता है.",
    "<strong>त्वरित 11-अंकीय IFSC खोज:</strong> 11 अक्षरों का IFSC दर्ज करते ही तुरंत बैंक, शाखा, MICR और पता दिखाई देता है।",
    "<strong>Instant 11-Digit IFSC Search:</strong> Look up bank, branch, MICR, and address details directly from an 11-character IFSC code.",
    "<strong>فوری IFSC سرچ:</strong> 11 حروف کا IFSC کوڈ لکھتے ہی بینک، برانچ، MICR اور پتہ سامنے آ جاتا ہے۔"
  ],
  [
    "<strong>बैंक टोल-फ़्री और हेल्पलाइन डायरेक्टरी:</strong> सर्चबल बैंक नंबर्स के साथ Call, Copy और Share बटन मिलते हैं.",
    "<strong>बैंक टोल-फ़्री और हेल्पलाइन निर्देशिका:</strong> खोज योग्य बैंक नंबरों के साथ Call, Copy और Share बटन उपलब्ध हैं।",
    "<strong>Bank Toll-Free &amp; Helpline Directory:</strong> Searchable helpline directory with one-tap Call, Copy, and Share buttons.",
    "<strong>بینک ہیلپ لائن ڈائریکٹری:</strong> سرچ ایبل نمبرز کے ساتھ Call، Copy اور Share بٹنز موجود ہیں۔"
  ],
  [
    "<strong>वन-टैप Save to History:</strong> हर ब्रांच या IFSC रिज़ल्ट को आसानी से हिस्ट्री में सेव करें.",
    "<strong>त्वरित Save to History:</strong> प्रत्येक शाखा या IFSC परिणाम को सरलता से इतिहास में सहेजें।",
    "<strong>One-Tap Save to History:</strong> Save any branch or IFSC lookup to history with a single tap.",
    "<strong>فوری Save to History:</strong> ہر IFSC رزلٹ کو آسانی سے ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> IFSC कोड टाइप करते वक़्त 11 लेटर्स/डिजिट्स पूरे चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> IFSC कोड दर्ज करते समय सभी 11 अक्षर/अंक सही जाँचें।",
    "<strong>Checklist 3.1:</strong> Make sure your IFSC code contains all 11 valid alphanumeric characters before searching.",
    "<strong>چیک لسٹ 3.1:</strong> IFSC کوڈ لکھتے وقت تمام 11 حروف و ہندسے درست چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> कस्टमर केयर नंबर वेरिफ़ाई करने के लिए Contacts टैब से ऑफ़िशियल हेल्पलाइन कॉल करें.",
    "<strong>जाँच सूची 3.2:</strong> ग्राहक सेवा नंबर सत्यापित करने के लिए Contacts टैब से आधिकारिक हेल्पलाइन पर कॉल करें।",
    "<strong>Checklist 3.2:</strong> Use the Contacts tab to reach official bank helpline numbers quickly.",
    "<strong>چیک لسٹ 3.2:</strong> بینک ہیلپ لائن سے رابطے کے لیے Contacts ٹیب استعمال کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> नए बेनिफ़िशियरी ऐड करने से पहले IFSC और ब्रांच का नाम ज़रूर वेरिफ़ाई करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> नया लाभार्थी जोड़ने से पहले IFSC और शाखा का नाम अवश्य सत्यापित करें।",
    "<strong>Best Practice:</strong> Always verify the IFSC code and branch name before adding a new transfer beneficiary.",
    "<strong>بہترین طریقہ:</strong> نیا اکاؤنٹ شامل کرنے سے پہلے IFSC کوڈ اور برانچ کا نام ضرور چیک کریں۔"
  ],
  [
    "4. IFSC History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. IFSC History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. IFSC History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. IFSC History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>IFSC History</strong> बॉक्स में आपके सेव्ड IFSC रिकॉर्ड्स (200 लेटेस्ट एंट्रीज़ तक) शो होते हैं. हर कार्ड पर <strong>IFSC Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "नीचे <strong>IFSC History</strong> बॉक्स में आपके सहेजे गए IFSC अभिलेख (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>IFSC Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। वॉइस टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> भी देखें।",
    "Below sits <strong>IFSC History</strong> storing up to 200 saved records with <strong>IFSC Copy</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a>.",
    "نیچے <strong>IFSC History</strong> باکس میں محفوظ ریکارڈز کے ساتھ <strong>IFSC Copy</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने IFSC History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने IFSC History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your IFSC History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف IFSC History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ IFSC History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल IFSC History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your IFSC History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف IFSC History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी IFSC रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण IFSC अभिलेखों का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important IFSC records using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم IFSC ریکارڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, सेलेक्ट बॉक्स और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, चयन बॉक्स और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, dropdown, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، ڈراپ ڈاؤن اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone IFSC Code Finder PRO</strong> हर बैंकिंग यूज़र, बिज़नेस और डेली यूज़र के लिए एक भरोसेमंद IFSC और हेल्पलाइन टूल है. अपनी ब्रांच या IFSC चेक करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone IFSC Code Finder PRO</strong> प्रत्येक बैंकिंग उपयोगकर्ता, व्यवसाय और दैनिक उपयोगकर्ता के लिए एक विश्वसनीय IFSC और हेल्पलाइन उपकरण है। शाखा या IFSC जाँचें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>IFSC Code Finder PRO</strong> is a dependable daily lookup tool for banking users and businesses — and you can explore more free utilities at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>IFSC Code Finder PRO</strong> ہر صارف کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन बैंकिंग लुकअप सूट:</strong> ब्रांच फ़ाइंडर, 11-डिजिट IFSC सर्च, टोल-फ़्री डायरेक्टरी, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन बैंकिंग खोज सूट:</strong> शाखा खोज, 11-अंकीय IFSC खोज, टोल-फ़्री निर्देशिका, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Banking Lookup Suite:</strong> Branch finder, 11-character IFSC lookup, toll-free directory, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون بینکنگ سوٹ:</strong> برانچ سرچ، IFSC سرچ، ٹول فری ڈائریکٹری، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> ट्रांज़ैक्शन करने से पहले IFSC और ब्रांच का नाम ज़रूर वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> लेन-देन करने से पहले IFSC और शाखा का नाम अवश्य सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Verify the IFSC code and branch details before completing any transfer.",
    "<strong>چیک لسٹ 6.1:</strong> ٹرانسفر سے پہلے IFSC کوڈ اور برانچ کا نام ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी IFSC हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण IFSC इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important IFSC history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم IFSC ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा सही IFSC कोड और बैंक डिटेल चेक करके अपनी बैंकिंग एक्टिविटीज़ को सुरक्षित रखें.",
    "<strong>अंतिम नोट:</strong> सदैव सही IFSC कोड और बैंक विवरण जाँचकर अपनी बैंकिंग गतिविधियों को सुरक्षित रखें।",
    "<strong>Final Note:</strong> Always double-check IFSC codes and branch details before transferring funds, and keep a backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ درست IFSC کوڈ اور بینک کی تفصیل چیک کریں اور اپنی ہسٹری کا بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_ifsc_saved_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_ifsc_saved_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_ifsc_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_ifsc_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to IFSC History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to IFSC History!");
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
          a.download = "ifsc_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_IFSC_Finder_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne IFSC History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_IFSC_Finder_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone IFSC Code Finder PRO",
          backupType: "IFSC History",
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
            alert("IFSC History backup successfully imported and restored!");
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


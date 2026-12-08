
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
  try { idx = parseInt(localStorage.getItem("israr_btn_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_btn_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_btn_theme_idx", String(idx)); localStorage.setItem("israr_btn_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_btn_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_btn_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. STYLISH BUTTON GENERATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initStylishButtonGeneratorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initStylishButtonGeneratorTool);
    return;
  }

  var previewButton = document.getElementById("preview-button");
  var cssCodeElement = document.getElementById("css-code");
  var copyButton = document.getElementById("copy-button");
  var saveButton = document.getElementById("save-button");
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");
  var toast = document.getElementById("toast");

  var BTN_HIST_KEY = "israr_btn_css_history_v1";
  var BTN_REC_KEY = "israr_btn_recovery_v3";
  var HISTORY_LIMIT = 200;
  var recoveryTrash = [];
  try { recoveryTrash = JSON.parse(localStorage.getItem(BTN_REC_KEY) || "[]") || []; } catch (e) {}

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

  function getButtonHistory() {
    try { return JSON.parse(localStorage.getItem(BTN_HIST_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function setButtonHistory(list) {
    try { localStorage.setItem(BTN_HIST_KEY, JSON.stringify((list || []).slice(0, HISTORY_LIMIT))); } catch (e) {}
  }

  function getVal(id, fallback) {
    var el = document.getElementById(id);
    return el ? el.value : fallback;
  }
  function getChecked(id) {
    var el = document.getElementById(id);
    return !!(el && el.checked);
  }

  function hslToHex(h, s, l) {
    h = Number(h) / 360; s = Number(s) / 100; l = Number(l) / 100;
    var r, g, b;
    if (s === 0) { r = g = b = l; }
    else {
      var hue2rgb = function(p, q, t) {
        if (t < 0) t += 1; if (t > 1) t -= 1;
        if (t < 1 / 6) return p + (q - p) * 6 * t;
        if (t < 1 / 2) return q;
        if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
        return p;
      };
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h + 1 / 3);
      g = hue2rgb(p, q, h);
      b = hue2rgb(p, q, h - 1 / 3);
    }
    var toHex = function(x) { var hx = Math.round(x * 255).toString(16); return hx.length === 1 ? "0" + hx : hx; };
    return "#" + toHex(r) + toHex(g) + toHex(b);
  }

  function updateColorModeUI() {
    var type = getVal("bg-type", "solid");
    var solidSliders = document.getElementById("solidSliders");
    var gradientSliders = document.getElementById("gradientSliders");
    if (solidSliders) solidSliders.style.display = type === "solid" ? "block" : "none";
    if (gradientSliders) gradientSliders.style.display = type === "solid" ? "none" : "block";
  }

  var colorSourceMode = "picker"; // "picker" or "sliders"

  function hexToRgba(hex, alphaPct) {
    var clean = String(hex || "#f97316").replace("#", "");
    if (clean.length === 3) clean = clean[0]+clean[0]+clean[1]+clean[1]+clean[2]+clean[2];
    var num = parseInt(clean, 16) || 0;
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    var a = Math.max(0.05, Math.min(1, (Number(alphaPct) || 100) / 100));
    return a >= 1 ? ("#" + clean) : ("rgba(" + r + ", " + g + ", " + b + ", " + a.toFixed(2) + ")");
  }

  function syncColorFromSliders() {
    var solidHex = hslToHex(getVal("solid-hue", 25), getVal("solid-sat", 95), getVal("solid-light", 52));
    var c1 = hslToHex(getVal("g1-hue", 20), getVal("g1-sat", 100), getVal("g1-light", 50));
    var c2 = hslToHex(getVal("g2-hue", 36), getVal("g2-sat", 100), getVal("g2-light", 64));
    var bgHidden = document.getElementById("background-color");
    var g1Hidden = document.getElementById("grad-color1");
    var g2Hidden = document.getElementById("grad-color2");
    if (colorSourceMode === "sliders") {
      if (bgHidden) bgHidden.value = solidHex;
      var btnColInp = document.getElementById("button-bg-color");
      if (btnColInp) btnColInp.value = solidHex;
    } else {
      var pVal = getVal("button-bg-color", "#f97316");
      if (bgHidden) bgHidden.value = pVal;
    }
    if (g1Hidden) g1Hidden.value = c1;
    if (g2Hidden) g2Hidden.value = c2;
  }

  function buildBackgroundCSS() {
    syncColorFromSliders();
    var type = getVal("bg-type", "solid");
    if (type === "solid") {
      var hex = getVal("background-color", "#f97316");
      var alpha = getVal("solid-alpha", "100");
      return { prop: "background", value: hexToRgba(hex, alpha) };
    }
    var gAlpha = getVal("grad-alpha", "100");
    var c1 = hexToRgba(getVal("grad-color1", "#ff5e00"), gAlpha);
    var c2 = hexToRgba(getVal("grad-color2", "#ffb347"), gAlpha);
    var angle = getVal("grad-angle", "120");
    var grad = type === "radial" ? ("radial-gradient(circle, " + c1 + ", " + c2 + ")") : ("linear-gradient(" + angle + "deg, " + c1 + ", " + c2 + ")");
    return { prop: "background", value: grad };
  }

  function buildShadowCSS() {
    var x = getVal("shadow-x", "0");
    var y = getVal("shadow-y", "0");
    var blur = getVal("shadow-blur", "0");
    var spread = getVal("shadow-spread", "0");
    var color = getVal("shadow-color", "#000000");
    var inset = getChecked("shadow-inset") ? "inset " : "";
    return inset + x + "px " + y + "px " + blur + "px " + spread + "px " + color;
  }

  function updateButton() {
    if (!previewButton || !cssCodeElement) return;
    var borderWForCurve = Number(getVal("border-width", "2")) || 0;
    var cornerBoost = borderWForCurve > 0 ? borderWForCurve : 0;
    var brTl = (Number(getVal("br-tl", "8")) || 0) + cornerBoost;
    var brTr = (Number(getVal("br-tr", "8")) || 0) + cornerBoost;
    var brBl = (Number(getVal("br-bl", "8")) || 0) + cornerBoost;
    var brBr = (Number(getVal("br-br", "8")) || 0) + cornerBoost;
    var borderW = Number(getVal("border-width", "2")) || 0;
    var depth3D = Number(getVal("btn-3d", "0")) || 0;
    var totalBorderW = borderW;
    var animSpeed = Number(getVal("anim-speed", "3")) || 3;
    var borderAnimOn = getChecked("border-anim-toggle");
    var runLbl = document.getElementById("runToggleLabel");
    if (runLbl) runLbl.textContent = borderAnimOn ? "Run: On" : "Run: Off";
    var borderStyle = getVal("border-style", "solid");
    var borderColor = getVal("border-color", "#ffffff");
    var fontSize = getVal("font-size", "16");
    var fontColor = getVal("font-color", "#ffffff");
    var padX = getVal("padding-x", "28");
    var padY = getVal("padding-y", "10");

    var bg = buildBackgroundCSS();
    var baseShadow = buildShadowCSS();
    var shadow = baseShadow;
    if (depth3D > 0) {
      var layers = [];
      for (var d = 1; d <= depth3D; d++) {
        layers.push("0px " + d + "px 0px rgba(15, 23, 42, 0.72)");
      }
      layers.push("0px " + (depth3D + 5) + "px " + (depth3D + 10) + "px rgba(0, 0, 0, 0.35)");
      if (baseShadow !== "0px 0px 0px 0px #000000") {
        layers.push(baseShadow);
      }
      shadow = layers.join(", ");
    }

    var effectiveBorderWidth = borderAnimOn && totalBorderW === 0 ? 4 : totalBorderW;
    var runStyle = borderStyle === "none" ? "solid" : borderStyle;

    var dynStyle = document.getElementById("btnLivePreviewStyle");
    if (!dynStyle) {
      dynStyle = document.createElement("style");
      dynStyle.id = "btnLivePreviewStyle";
      document.head.appendChild(dynStyle);
    }

    var fillLayer = bg.value.indexOf("gradient") !== -1
      ? bg.value
      : ("linear-gradient(" + bg.value + ", " + bg.value + ")");

    var animHeader =
      "@property --israr-spin { syntax: '<angle>'; initial-value: 0deg; inherits: false; } " +
      "@keyframes israrBorderSpin { 0% { --israr-spin: 0deg; } 100% { --israr-spin: 360deg; } } ";

    var liveBgRule = borderAnimOn
      ? ("background-image: " + fillLayer + ", conic-gradient(from var(--israr-spin), " + borderColor + " 0deg 110deg, rgba(255,255,255,0.12) 110deg 360deg) !important; " +
         "background-origin: padding-box, border-box !important; " +
         "background-clip: padding-box, border-box !important; " +
         "border-style: " + runStyle + " !important; " +
         "border-color: transparent !important; " +
         "animation: israrBorderSpin " + animSpeed + "s linear infinite !important; ")
      : (bg.prop + ": " + bg.value + " !important; " +
         "border-style: " + borderStyle + " !important; " +
         "border-color: " + borderColor + " !important; " +
         "animation: none !important; ");

    dynStyle.textContent =
      animHeader +
      "#preview-button, #full-preview-cloned-btn { " +
      liveBgRule +
      "color: " + fontColor + " !important; " +
      "font-size: " + fontSize + "px !important; " +
      "padding: " + padY + "px " + padX + "px !important; " +
      "border-top-left-radius: " + brTl + "px !important; " +
      "border-top-right-radius: " + brTr + "px !important; " +
      "border-bottom-left-radius: " + brBl + "px !important; " +
      "border-bottom-right-radius: " + brBr + "px !important; " +
      "border-width: " + effectiveBorderWidth + "px !important; " +
      "box-shadow: " + shadow + " !important; " +
      (depth3D > 0 ? ("transform: perspective(600px) rotateX(" + Math.min(18, Math.round(depth3D * 0.85)) + "deg) translateY(-" + Math.round(depth3D * 0.25) + "px) !important; ") : "transform: none !important; ") +
      "font-weight: 700 !important; " +
      "cursor: pointer !important; " +
      "}";

    var cssBlock =
      "<style>\n" +
      (borderAnimOn ? "@property --israr-spin {\n  syntax: '<angle>';\n  initial-value: 0deg;\n  inherits: false;\n}\n\n" : "") +
      ".stylish-button {\n" +
      (borderAnimOn
        ? ("  background-image: " + fillLayer + ", conic-gradient(from var(--israr-spin), " + borderColor + " 0deg 110deg, transparent 110deg 360deg);\n" +
           "  background-origin: padding-box, border-box;\n" +
           "  background-clip: padding-box, border-box;\n" +
           "  border: " + effectiveBorderWidth + "px " + runStyle + " transparent;\n" +
           "  animation: israrBorderSpin " + animSpeed + "s linear infinite;\n")
        : ("  " + bg.prop + ": " + bg.value + ";\n" +
           "  border: " + effectiveBorderWidth + "px " + borderStyle + " " + borderColor + ";\n")) +
      "  color: " + fontColor + ";\n" +
      "  font-size: " + fontSize + "px;\n" +
      "  font-weight: 700;\n" +
      "  padding: " + padY + "px " + padX + "px;\n" +
      "  border-top-left-radius: " + brTl + "px;\n" +
      "  border-top-right-radius: " + brTr + "px;\n" +
      "  border-bottom-left-radius: " + brBl + "px;\n" +
      "  border-bottom-right-radius: " + brBr + "px;\n" +
      "  box-shadow: " + shadow + ";\n" +
      "  cursor: pointer;\n" +
      "  transition: transform 0.25s ease, filter 0.25s ease;\n" +
      "}\n\n" +
      ".stylish-button:hover {\n" +
      "  transform: translateY(-2px);\n" +
      "  filter: brightness(1.08);\n" +
      "}" +
      (depth3D > 0 ? ("\n\n.stylish-button:active {\n  transform: translateY(" + Math.max(2, Math.round(depth3D * 0.6)) + "px);\n  box-shadow: 0px 1px 0px rgba(15, 23, 42, 0.72);\n}") : "") +
      (borderAnimOn ? "\n\n@keyframes israrBorderSpin {\n  0% { --israr-spin: 0deg; }\n  100% { --israr-spin: 360deg; }\n}" : "") +
      "\n</style>\n\n" +
      "<button type=\"button\" class=\"stylish-button\">Stylish Button</button>";

    var generated = cssBlock;

    cssCodeElement.textContent = generated;

    var badgeMap = {
      "br-tl": "brTlVal", "br-tr": "brTrVal", "br-bl": "brBlVal", "br-br": "brBrVal",
      "border-width": "bwVal", "anim-speed": "animSpeedVal", "btn-3d": "btn3dVal",
      "font-size": "fsVal", "padding-x": "padXVal", "padding-y": "padYVal",
      "shadow-x": "shXVal", "shadow-y": "shYVal", "shadow-blur": "shBlurVal", "shadow-spread": "shSpreadVal",
      "grad-angle": "gradAngleVal", "grad-alpha": "gradAlphaVal",
      "solid-hue": "solidHueVal", "solid-sat": "solidSatVal", "solid-light": "solidLightVal", "solid-alpha": "solidAlphaVal",
      "g1-hue": "g1HueVal", "g1-sat": "g1SatVal", "g1-light": "g1LightVal",
      "g2-hue": "g2HueVal", "g2-sat": "g2SatVal", "g2-light": "g2LightVal"
    };
    Object.keys(badgeMap).forEach(function(inpId) {
      var sEl = document.getElementById(inpId);
      var bEl = document.getElementById(badgeMap[inpId]);
      if (sEl && bEl) bEl.textContent = sEl.value;
    });
  }

  document.querySelectorAll(".btn-mode-tab:not(.bg-type-btn)").forEach(function(tab) {
    tab.addEventListener("click", function() {
      document.querySelectorAll(".btn-mode-tab:not(.bg-type-btn)").forEach(function(t) { t.classList.remove("active"); });
      document.querySelectorAll(".mode-panel").forEach(function(p) { p.classList.remove("active"); });
      tab.classList.add("active");
      var panel = document.getElementById("panel-" + (tab.dataset.mode || "button"));
      if (panel) panel.classList.add("active");
      updateColorModeUI();
      updateButton();
    });
  });

  document.querySelectorAll(".bg-type-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".bg-type-btn").forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var bgTypeEl = document.getElementById("bg-type");
      if (bgTypeEl) bgTypeEl.value = btn.dataset.bg || "solid";
      updateColorModeUI();
      updateButton();
    });
  });

  document.querySelectorAll("#mainBox input, #mainBox select").forEach(function(el) {
    function onControlChange() {
      if (el.id === "button-bg-color") {
        colorSourceMode = "picker";
        var bgTypeEl = document.getElementById("bg-type");
        if (bgTypeEl) bgTypeEl.value = "solid";
        document.querySelectorAll(".bg-type-btn").forEach(function(b) {
          b.classList.toggle("active", b.dataset.bg === "solid");
        });
        updateColorModeUI();
      } else if (el.id && (el.id.indexOf("solid-") === 0 || el.id.indexOf("g1-") === 0 || el.id.indexOf("g2-") === 0 || el.id.indexOf("grad-") === 0)) {
        colorSourceMode = "sliders";
      }
      updateButton();
    }
    el.addEventListener("input", onControlChange);
    el.addEventListener("change", onControlChange);
    if (el.type === "range") {
      el.addEventListener("touchmove", onControlChange, { passive: true });
    }
  });

  function saveCssToHistory(codeText) {
    var clean = String(codeText || "").trim();
    if (!clean) return;
    var list = getButtonHistory();
    if (list.length && list[0].css === clean) return;
    list.unshift({ id: String(Date.now()) + Math.random().toString(36).slice(2, 6), css: clean, timestamp: Date.now() });
    setButtonHistory(list);
    renderButtonHistory();
  }

  if (copyButton) {
    copyButton.addEventListener("click", function() {
      var code = cssCodeElement ? (cssCodeElement.textContent || "") : "";
      if (!code.trim()) return;
      if (navigator.clipboard) navigator.clipboard.writeText(code).catch(function() {});
      saveCssToHistory(code);
      addUserActivity("Copy Button CSS", "Stylish Button CSS Copied", "");
      showToast("Copied & Saved ✓");
    });
  }

  if (saveButton) {
    saveButton.addEventListener("click", function() {
      var code = cssCodeElement ? (cssCodeElement.textContent || "") : "";
      if (!code.trim()) return;
      saveCssToHistory(code);
      addUserActivity("Save Button CSS", "Stylish Button CSS Saved", "");
      showToast("Saved to History ✓");
    });
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderButtonHistory() {
    if (!historyList) return;
    var list = getButtonHistory();
    if (historyCount) historyCount.textContent = "Total: " + list.length;
    var q = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();
    var filtered = list.filter(function(item) {
      if (!q) return true;
      var dtStr = new Date(item.timestamp || Date.now()).toLocaleString().toLowerCase();
      return String(item.css || "").toLowerCase().includes(q) || dtStr.includes(q);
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
      var dt = item.timestamp ? new Date(item.timestamp).toLocaleString() : "";
      var firstLine = String(item.css || "").split("\n")[0] || ".stylish-button";
      div.innerHTML =
        '<div style="cursor:pointer;overflow:hidden;width:100%;" class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightHist(firstLine, q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dt) + " · " + String((item.css || "").length) + " chars</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy>Copy</button>' +
          '<button type="button" class="h-btn" data-dl>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";
      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (cssCodeElement) cssCodeElement.textContent = item.css || "";
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      div.querySelector("[data-copy]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (navigator.clipboard) navigator.clipboard.writeText(item.css || "");
        showToast("CSS Copied ✓");
      });
      div.querySelector("[data-dl]").addEventListener("click", function(e) {
        e.stopPropagation();
        var a = document.createElement("a");
        var u = URL.createObjectURL(new Blob([item.css || ""], { type: "text/css" }));
        a.href = u;
        a.download = "stylish-button-" + (item.id || Date.now()) + ".css";
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
        showToast("Downloaded CSS");
      });
      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        var msg = item.css || "";
        if (navigator.share) navigator.share({ title: "Stylish Button CSS", text: msg }).catch(function() {});
        else if (navigator.clipboard) navigator.clipboard.writeText(msg);
        showToast("Shared ✓");
      });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this CSS item? It will move to Recovery.")) return;
        recoveryTrash.unshift({ id: item.id || Date.now(), title: "Button CSS", action: "Button CSS History", text: item.css || "", timestamp: item.timestamp || Date.now(), type: "button_css", css: item.css || "" });
        try { localStorage.setItem(BTN_REC_KEY, JSON.stringify(recoveryTrash)); } catch (err) {}
        setButtonHistory(getButtonHistory().filter(function(x) { return String(x.id) !== String(item.id); }));
        renderButtonHistory();
        showToast("Moved to Recovery");
      });
      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = list.length === 0;
  }
  window.renderHistoryList = renderButtonHistory;

  if (historySearch) historySearch.addEventListener("input", renderButtonHistory);
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    var list = getButtonHistory();
    if (!list.length) return;
    if (!confirm("Delete all Button CSS history? Items will move to Recovery.")) return;
    list.forEach(function(item) {
      recoveryTrash.unshift({ id: item.id || Date.now(), title: "Button CSS", action: "Button CSS History", text: item.css || "", timestamp: item.timestamp || Date.now(), type: "button_css", css: item.css || "" });
    });
    try { localStorage.setItem(BTN_REC_KEY, JSON.stringify(recoveryTrash)); } catch (e) {}
    setButtonHistory([]);
    renderButtonHistory();
    showToast("All moved to Recovery");
  });


  var fullPrevBtn = document.getElementById("full-preview-btn");
  var fullPrevModal = document.getElementById("btnFullPreviewModal");
  var closeFullPrevBtn = document.getElementById("closeBtnFullPreview");
  var fullPrevStage = document.getElementById("btnFullPreviewStage");
  if (fullPrevBtn && fullPrevModal && fullPrevStage) {
    fullPrevBtn.addEventListener("click", function() {
      updateButton();
      var clone = previewButton ? previewButton.cloneNode(true) : document.createElement("button");
      clone.id = "full-preview-cloned-btn";
      fullPrevStage.innerHTML = "";
      fullPrevStage.appendChild(clone);
      fullPrevModal.style.display = "flex";
    });
  }
  if (closeFullPrevBtn && fullPrevModal) {
    closeFullPrevBtn.addEventListener("click", function() {
      fullPrevModal.style.display = "none";
    });
  }


  var resetBtn = document.getElementById("reset-button-style");
  if (resetBtn) {
    resetBtn.addEventListener("click", function() {
      var defaults = {
        "br-tl": "8", "br-tr": "8", "br-bl": "8", "br-br": "8",
        "border-width": "2", "anim-speed": "3", "btn-3d": "0", "font-size": "16", "padding-x": "28", "padding-y": "10",
        "button-bg-color": "#f97316", "font-color": "#ffffff", "border-color": "#ffffff", "border-style": "solid",
        "bg-type": "solid", "solid-hue": "25", "solid-sat": "95", "solid-light": "52", "solid-alpha": "100",
        "grad-angle": "120", "grad-alpha": "100",
        "g1-hue": "20", "g1-sat": "100", "g1-light": "50",
        "g2-hue": "36", "g2-sat": "100", "g2-light": "64",
        "shadow-x": "0", "shadow-y": "0", "shadow-blur": "0", "shadow-spread": "0",
        "shadow-color": "#000000"
      };
      Object.keys(defaults).forEach(function(k) {
        var el = document.getElementById(k);
        if (el) el.value = defaults[k];
      });
      var insEl = document.getElementById("shadow-inset");
      if (insEl) insEl.checked = false;
      var animEl = document.getElementById("border-anim-toggle");
      if (animEl) animEl.checked = false;
      document.querySelectorAll(".bg-type-btn").forEach(function(b) {
        b.classList.toggle("active", b.dataset.bg === "solid");
      });
      updateColorModeUI();
      updateButton();
      showToast("Button Reset ✓");
    });
  }

  updateColorModeUI();
  updateButton();
  renderButtonHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Stylish Button Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Stylish Button Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Stylish Button Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Stylish Button Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Stylish Button Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के मॉडर्न वेब डिज़ाइन, ब्लॉगर टेम्पलेट्स और इंटरैक्टिव लैंडिंग पेजेज़ में एक अट्रैक्टिव और रिस्पॉन्सिव बटन यूज़र क्लिक्स और एंगेजमेंट बढ़ाने के लिए सबसे ज़रूरी एलिमेंट होता है. अगर आपको हर बार CSS प्रॉपर्टीज़ लिखने में वक़्त लगता है या कॉर्नर रेडियस और शैडो के नंबर्स सेट करने में दिक़्क़त आती है, तो यह टूल आपका काम बेहद आसान बना देता है. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Stylish Button Generator PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र CSS बटन मेकर के रूप में तैयार किया गया है.",
    "आज के आधुनिक वेब डिज़ाइन, ब्लॉगर टेम्पलेट और इंटरैक्टिव पृष्ठों में एक आकर्षक और उत्तरदायी बटन उपयोगकर्ता क्लिक और सहभागिता बढ़ाने के लिए अत्यंत महत्वपूर्ण तत्व होता है। यदि हर बार CSS गुण लिखने में समय लगता है या कोनों की गोलाई व छाया निर्धारित करने में कठिनाई होती है, तो यह उपकरण कार्य को सरल बना देता है। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Stylish Button Generator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र CSS बटन निर्माता के रूप में तैयार किया गया है।",
    "In modern web design, Blogger templates, and landing pages, a crisp, responsive button is essential for clear call-to-action visibility and user engagement. Tuning border radii, gradients, and shadows manually for every button can slow down development. To make button styling effortless, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Stylish Button Generator PRO</strong> as a 100% free, client-side browser CSS maker with <strong>Button Make</strong>, <strong>Color Make</strong>, and <strong>Shadow Make</strong> modes and a live preview.",
    "آج کے جدید ویب ڈیزائن اور بلاگر پیجز میں ایک خوبصورت اور ریسپانسیو بٹن صارف کے کلکس بڑھانے کے لیے انتہائی اہم ہوتا ہے۔ اگر ہر بار CSS کوڈ لکھنے میں وقت لگتا ہے تو یہ ٹول کام کو آسان بنا دیتا ہے۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Stylish Button Generator PRO</strong> کو ایک 100% مفت اور تیز رفتار ٹول کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Stylish Button Generator PRO क्या है और Button Make / Color Make / Shadow Make कैसे काम करते हैं?",
    "1. Stylish Button Generator PRO क्या है और Button Make / Color Make / Shadow Make कैसे कार्य करते हैं?",
    "1. What Is Stylish Button Generator PRO and How Do Button Make, Color Make, and Shadow Make Work?",
    "1. Stylish Button Generator PRO کیا ہے اور Button Make، Color Make اور Shadow Make کیسے کام کرتے ہیں؟"
  ],
  [
    "पारंपरिक बटन मेकर्स में अक्सर सिर्फ़ एक ही रेडियस या लिमिटेड कलर्स मिलते हैं. लेकिन हमारा यह एडवांस्ड <strong>Stylish Button Generator PRO</strong> आपको <strong>Button Make</strong> (4-कॉर्नर बॉर्डर रेडियस, बॉर्डर विड्थ, बॉर्डर स्टाइल, फ़ॉन्ट साइज़, पैडिंग और फ़ॉन्ट/बॉर्डर कलर्स), <strong>Color Make</strong> (Solid HSL या Linear/Radial ग्रेडिएंट स्लाइडर्स) और <strong>Shadow Make</strong> (Offset X, Offset Y, Blur, Spread, Shadow Color और Inset) की पूरी आज़ादी देता है. बैंकिंग लुकअप के लिए <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a> भी चेक कर सकते हैं.",
    "पारंपरिक बटन निर्माताओं में प्रायः केवल एक ही गोलाई या सीमित रंग मिलते हैं। परंतु हमारा यह उन्नत <strong>Stylish Button Generator PRO</strong> आपको <strong>Button Make</strong> (चारों कोनों की गोलाई, बॉर्डर चौड़ाई, शैली, फ़ॉन्ट आकार, पैडिंग और रंग), <strong>Color Make</strong> (Solid HSL या Linear/Radial ग्रेडिएंट स्लाइडर) और <strong>Shadow Make</strong> (Offset X, Offset Y, Blur, Spread, छाया रंग और Inset) की पूर्ण सुविधा देता है। बैंकिंग खोज के लिए <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a> भी देखें।",
    "Basic button tools often restrict corners to a single uniform value or a narrow set of presets. Our <strong>Stylish Button Generator PRO</strong> gives you <strong>Button Make</strong> (4-corner radius, border width/style, font size, padding, and font/border colors), <strong>Color Make</strong> (Solid HSL plus Linear/Radial gradient sliders), and <strong>Shadow Make</strong> (X/Y offset, blur, spread, color, and inset) — while banking lookups are just a click away on <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a>.",
    "عام بٹن ٹولز میں آپشنز محدود ہوتے ہیں، جبکہ ہمارا <strong>Stylish Button Generator PRO</strong> آپ کو <strong>Button Make</strong>، <strong>Color Make</strong> اور <strong>Shadow Make</strong> کے ذریعے مکمل کنٹرول دیتا ہے، اور بینکنگ تفصیل کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a> بھی دیکھا جا سکتا ہے۔"
  ],
  [
    "जैसे ही आप किसी स्लाइडर को मूव करते हैं या कलर/स्टाइल बदलते हैं, तो ऊपर वाला प्रीव्यू बटन और नीचे वाला जनरेटेड CSS कोड दोनों तुरंत लाइव अपडेट होते हैं.",
    "जैसे ही आप किसी स्लाइडर को चलाते हैं या रंग/शैली बदलते हैं, ऊपर पूर्वावलोकन बटन और नीचे जनरेट किया गया CSS कोड दोनों तुरंत लाइव अपडेट होते हैं।",
    "Every slider drag, color pick, or style change immediately updates both the live preview button and the generated CSS snippet below.",
    "جیسے ہی آپ کوئی سلائیڈر بدلتے ہیں، پریویو بٹن اور نیچے موجود CSS کوڈ فوری اپ ڈیٹ ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ पहले Button Make में कॉर्नर्स और साइज़ सेट करें, फिर Color Make में सॉलिड या ग्रेडिएंट चुनें, और Shadow Make से डेप्थ देकर Copy Code या Save to History दबाएँ.",
    "कार्यप्रवाह 1.1 के अनुसार पहले Button Make में कोने और आकार निर्धारित करें, फिर Color Make में सॉलिड या ग्रेडिएंट चुनें, और Shadow Make से गहराई देकर Copy Code या Save to History दबाएँ।",
    "Following workflow 1.1, shape your corners and sizing in Button Make, pick solid or gradient tones in Color Make, dial in depth in Shadow Make, and tap Copy Code or Save to History.",
    "ورک فلو 1.1 کے مطابق پہلے Button Make، پھر Color Make اور Shadow Make سیٹ کریں اور Copy Code یا Save to History دبائیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरा CSS जनरेशन आपके ब्राउज़र में लोकल तौर पर चलता है, इसलिए आप अनलिमिटेड बटन्स बना सकते हैं और किसी सर्वर डिपेंडेंसी की ज़रूरत नहीं होती.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण CSS निर्माण आपके ब्राउज़र में स्थानीय रूप से चलता है, इसलिए आप असीमित बटन बना सकते हैं और किसी सर्वर पर निर्भरता नहीं रहती।",
    "Following workflow 1.2, all CSS generation runs locally in your browser so you can design unlimited buttons with zero server round-trips.",
    "ورک فلو 1.2 کے مطابق تمام CSS جنریشن آپ کے براؤزر میں ہوتی ہے اور آپ لامحدود بٹنز بنا سکتے ہیں۔"
  ],
  [
    "<strong>3 बिल्डर टैब्स (Button Make / Color Make / Shadow Make):</strong> शेप, ग्रेडिएंट/सॉलिड कलर और बॉक्स-शैडो के लिए अलग-अलग क्लीन पैनल्स.",
    "<strong>3 बिल्डर टैब (Button Make / Color Make / Shadow Make):</strong> आकार, ग्रेडिएंट/सॉलिड रंग और बॉक्स-शैडो के लिए अलग-अलग पैनल।",
    "<strong>3 Builder Tabs (Button Make / Color Make / Shadow Make):</strong> Dedicated panels for shape and sizing, solid/gradient colors, and box shadows.",
    "<strong>3 بلڈر ٹیبز (Button Make / Color Make / Shadow Make):</strong> شیپ، کلر اور شیڈو کے لیے الگ الگ صاف پینلز۔"
  ],
  [
    "<strong>4-कॉर्नर इंडिपेंडेंट बॉर्डर रेडियस:</strong> टॉप-लेफ़्ट, टॉप-राइट, बॉटम-लेफ़्ट और बॉटम-राइट को अलग-अलग सेट करें.",
    "<strong>4-कोने स्वतंत्र बॉर्डर रेडियस:</strong> शीर्ष-बायाँ, शीर्ष-दायाँ, निचला-बायाँ और निचला-दायाँ अलग-अलग निर्धारित करें।",
    "<strong>4-Corner Independent Border Radius:</strong> Control top-left, top-right, bottom-left, and bottom-right corner radii independently.",
    "<strong>چاروں کونوں کا الگ کنٹرول:</strong> ٹاپ لیفٹ، ٹاپ رائٹ، باٹم لیفٹ اور باٹم رائٹ کو الگ الگ سیٹ کریں۔"
  ],
  [
    "<strong>लाइव :hover CSS इन्क्लूडेड:</strong> जनरेटेड CSS में <code>.stylish-button</code> के साथ <code>.stylish-button:hover</code> रूल भी आता है.",
    "<strong>लाइव :hover CSS शामिल:</strong> जनरेट किए गए CSS में <code>.stylish-button</code> के साथ <code>.stylish-button:hover</code> नियम भी शामिल है।",
    "<strong>Live :hover CSS Included:</strong> Output includes both <code>.stylish-button</code> and a smooth <code>.stylish-button:hover</code> rule ready to paste.",
    "<strong>لائیو :hover CSS شامل:</strong> تیار شدہ CSS میں <code>.stylish-button</code> کے ساتھ <code>.stylish-button:hover</code> بھی شامل ہوتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपने ब्लॉग या साइट के बैकग्राउंड के मुताबिक़ फ़ॉन्ट कलर और बॉर्डर कलर का कॉन्ट्रास्ट साफ़ रखें.",
    "<strong>जाँच सूची 1.1:</strong> अपनी वेबसाइट या ब्लॉग की पृष्ठभूमि के अनुसार फ़ॉन्ट रंग और बॉर्डर रंग का कंट्रास्ट स्पष्ट रखें।",
    "<strong>Checklist 1.1:</strong> Maintain strong contrast between button text, background, and border colors for readability.",
    "<strong>چیک لسٹ 1.1:</strong> بٹن کے ٹیکسٹ، بیک گراؤنڈ اور بارڈر کے رنگوں میں واضح فرق رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> अपने पसंदीदा बटन CSS को Save to History बटन से हिस्ट्री में स्टोर करें.",
    "<strong>जाँच सूची 1.2:</strong> अपने पसंदीदा बटन CSS को Save to History बटन से इतिहास में सहेजें।",
    "<strong>Checklist 1.2:</strong> Save favorite button styles with Save to History so you can reuse or download them later.",
    "<strong>چیک لسٹ 1.2:</strong> اپنے پسندیدہ بٹن کا CSS ہسٹری میں محفوظ رکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना किसी मैनुअल कोड लिखने की लंबी मेहनत के सेकंड्स में स्टाइलिश और रिस्पॉन्सिव CSS बटन कोड तैयार करें.",
    "<strong>मुख्य लाभ:</strong> बिना किसी मैनुअल कोड लिखने की लंबी प्रक्रिया के कुछ ही सेकंड में आकर्षक और उत्तरदायी CSS बटन कोड तैयार करें।",
    "<strong>Core Advantage:</strong> Produce clean, responsive button CSS with hover states in seconds without hand-writing boilerplate.",
    "<strong>بنیادی فائدہ:</strong> بغیر لمبی محنت کے سیکنڈز میں خوبصورت اور ریسپانسیو بٹن CSS تیار کریں۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Stylish Button Generator PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Stylish Button Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Stylish Button Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Stylish Button Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Button CSS History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Button CSS History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Button CSS History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Button CSS History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में डिज़ाइन करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On during late-night styling and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. ग्रेडिएंट्स, बॉक्स-शैडो ट्यूनिंग और इंस्टेंट Copy / Save कंट्रोल्स",
    "3. ग्रेडिएंट, बॉक्स-शैडो समायोजन और त्वरित Copy / Save नियंत्रण",
    "3. Gradients, Box-Shadow Tuning, and Instant Copy & Save Controls",
    "3. گریڈینٹس، باکس شیڈو ایڈجسٹمنٹ اور فوری Copy / Save کنٹرولز"
  ],
  [
    "<strong>Color Make</strong> टैब में आप Solid, Linear और Radial बैकग्राउंड मोड्स के बीच स्विच कर सकते हैं, जबकि <strong>Shadow Make</strong> टैब में X/Y ऑफ़सेट, ब्लर, स्प्रेड और इनसेट ऑप्शन से बटन को डेप्थ दे सकते हैं. पासवर्ड्स बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> और कन्वर्ज़न्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देख सकते हैं.",
    "<strong>Color Make</strong> टैब में आप Solid, Linear और Radial पृष्ठभूमि मोड के बीच बदल सकते हैं, जबकि <strong>Shadow Make</strong> टैब में X/Y ऑफ़सेट, ब्लर, स्प्रेड और इनसेट विकल्प से बटन को गहराई दे सकते हैं। पासवर्ड के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> और रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> भी देखें।",
    "In <strong>Color Make</strong> you can switch between Solid, Linear, and Radial backgrounds, while <strong>Shadow Make</strong> tunes X/Y offset, blur, spread, and inset — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.",
    "<strong>Color Make</strong> ٹیب میں Solid، Linear اور Radial بیک گراؤنڈز منتخب کریں جبکہ <strong>Shadow Make</strong> سے شیڈو سیٹ کریں، اور <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> و <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> بھی دیکھیں۔"
  ],
  [
    "CSS बॉक्स के नीचे <strong>Copy Code</strong> और <strong>Save to History</strong> बटन दिए गए हैं. Copy Code दबाते ही CSS क्लिपबोर्ड पर कॉपी होती है और Save to History से CSS कोड हिस्ट्री में सेव हो जाता है.",
    "CSS बॉक्स के नीचे <strong>Copy Code</strong> और <strong>Save to History</strong> बटन उपलब्ध हैं। Copy Code दबाते ही CSS क्लिपबोर्ड पर कॉपी होती है और Save to History से CSS कोड इतिहास में सहेजा जाता है।",
    "Beneath the CSS box sit <strong>Copy Code</strong> and <strong>Save to History</strong> buttons so you can copy CSS to your clipboard or save it into history in one tap.",
    "CSS باکس کے نیچے <strong>Copy Code</strong> اور <strong>Save to History</strong> بٹنز دیے گئے ہیں جن سے کوڈ کاپی یا محفوظ کیا جا سکتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप Linear या Radial टैब चुनते हैं तो एंगल और Color 1 / Color 2 स्लाइडर्स से स्मूद ग्रेडिएंट बनता है.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप Linear या Radial टैब चुनते हैं तो कोण और Color 1 / Color 2 स्लाइडर से सहज ग्रेडिएंट बनता है।",
    "Following workflow 3.1, switching to Linear or Radial lets you blend Color 1 and Color 2 along any angle or radial spread.",
    "ورک فلو 3.1 کے مطابق Linear یا Radial منتخب کر کے رنگوں اور اینگل سے خوبصورت گریڈینٹ بنائیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ किसी भी बटन स्टाइल को फ़ाइनल करने के बाद Save to History दबाएँ ताकि बाद में आप उसे दोबारा डाउनलोड या शेयर कर सकें.",
    "कार्यप्रवाह 3.2 के अनुसार किसी भी बटन शैली को अंतिम रूप देने के बाद Save to History दबाएँ ताकि बाद में आप उसे पुनः डाउनलोड या साझा कर सकें।",
    "Following workflow 3.2, tap Save to History once your button looks right so you can re-open, download, or share the CSS later.",
    "ورک فلو 3.2 کے مطابق پسندیدہ اسٹائل بننے کے بعد Save to History دبائیں تاکہ بعد میں ڈاؤن لوڈ یا شیئر کر سکیں۔"
  ],
  [
    "<strong>Solid, Linear और Radial मोड्स:</strong> HSL स्लाइडर्स के साथ स्मूद सॉलिड और ग्रेडिएंट बटन बैकग्राउंड्स बनाएँ.",
    "<strong>Solid, Linear और Radial मोड:</strong> HSL स्लाइडर के साथ सहज सॉलिड और ग्रेडिएंट बटन पृष्ठभूमि बनाएँ।",
    "<strong>Solid, Linear &amp; Radial Modes:</strong> Craft solid or gradient button fills using smooth HSL sliders.",
    "<strong>Solid، Linear اور Radial موڈز:</strong> HSL سلائیڈرز کے ذریعے صاف اور گریڈینٹ بٹنز بنائیں۔"
  ],
  [
    "<strong>फ़ुल बॉक्स-शैडो कंट्रोल:</strong> X, Y, Blur, Spread, Color और Inset टॉगल से क्लीन डेप्थ सेट करें.",
    "<strong>पूर्ण बॉक्स-शैडो नियंत्रण:</strong> X, Y, Blur, Spread, Color और Inset टॉगल से स्पष्ट गहराई निर्धारित करें।",
    "<strong>Full Box-Shadow Control:</strong> Tune X, Y, blur, spread, color, and inset shadows with live feedback.",
    "<strong>مکمل باکس شیڈو کنٹرول:</strong> X، Y، Blur، Spread، Color اور Inset آپشنز سے بٹن کو ابھاریں۔"
  ],
  [
    "<strong>Copy Code और Save to History:</strong> एक क्लिक में कोड कॉपी और हिस्ट्री सेव करें.",
    "<strong>Copy Code और Save to History:</strong> एक क्लिक में कोड कॉपी और इतिहास सहेजें।",
    "<strong>Copy Code &amp; Save to History:</strong> Copy generated CSS or save it into history in one click.",
    "<strong>Copy Code اور Save to History:</strong> ایک کلک میں کوڈ کاپی اور محفوظ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> स्लाइडर्स बदलते वक़्त प्रीव्यू बटन और CSS बॉक्स दोनों को चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> स्लाइडर बदलते समय पूर्वावलोकन बटन और CSS बॉक्स दोनों को जाँचें।",
    "<strong>Checklist 3.1:</strong> Watch both the preview button and CSS output box as you adjust sliders.",
    "<strong>چیک لسٹ 3.1:</strong> سلائیڈرز بدلتے وقت پریویو بٹن اور CSS باکس دونوں کو چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> ज़रूरी बटन CSS को हिस्ट्री में सेव करें ताकि प्रोजेक्ट में आसानी से मिले.",
    "<strong>जाँच सूची 3.2:</strong> महत्वपूर्ण बटन CSS को इतिहास में सहेजें ताकि प्रोजेक्ट में सरलता से उपलब्ध रहे।",
    "<strong>Checklist 3.2:</strong> Save key button styles to history so they stay easy to find for your projects.",
    "<strong>چیک لسٹ 3.2:</strong> اہم بٹن CSS ہسٹری میں محفوظ رکھیں تاکہ بعد میں آسانی سے مل سکے۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हर बटन पर हल्का होवर लिफ़्ट और क्लियर बॉर्डर/कॉन्ट्रास्ट रखें ताकि यूज़र्स को क्लिक करने का क्लियर सिग्नल मिले.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रत्येक बटन पर हल्का होवर प्रभाव और स्पष्ट बॉर्डर/कंट्रास्ट रखें ताकि उपयोगकर्ताओं को क्लिक का स्पष्ट संकेत मिले।",
    "<strong>Best Practice:</strong> Pair subtle hover movement with high text contrast so buttons feel responsive and easy to tap.",
    "<strong>بہترین طریقہ:</strong> ہر بٹن پر واضح رنگ اور ہلکا hover اثر رکھیں تاکہ کلک کرنا آسان اور نمایاں لگے۔"
  ],
  [
    "4. Button CSS History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Button CSS History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Button CSS History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Button CSS History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Button CSS History</strong> बॉक्स में आपके सेव्ड CSS आइटम्स (200 लेटेस्ट एंट्रीज़ तक) दिखते हैं. हर कार्ड पर <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं. वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी एक्सप्लोर कर सकते हैं.",
    "नीचे <strong>Button CSS History</strong> बॉक्स में आपके सहेजे गए CSS आइटम (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Below sits <strong>Button CSS History</strong> storing up to 200 saved CSS snippets with <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside companion utilities like <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a>.",
    "نیچے <strong>Button CSS History</strong> باکس میں محفوظ CSS کوڈز کے ساتھ <strong>Copy</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Button CSS History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Button CSS History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Button CSS History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Button CSS History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Button CSS History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Button CSS History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Button CSS History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Button CSS History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी बटन CSS हिस्ट्री का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण बटन CSS इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important button CSS history using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم بٹن CSS ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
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
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी dekh sakte hain.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards immediately, while the Activity tab displays your recent actions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती hain.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching vector SVG social icons and high-contrast footer text keep copyright and credits crisp in both Light Mode and Dark Mode.",
    "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے۔"
  ],
  [
    "<strong>लाइव रिलेटेड टूल्स हब:</strong> सर्च, सॉर्ट टैब्स और पेजिनेशन के साथ सारे कम्पेनियन टूल्स एक ही कार्ड ग्रिड में मिलते hain.",
    "<strong>लाइव संबंधित टूल्स हब:</strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।",
    "<strong>Live Related Tools Hub:</strong> Browse all companion tools with instant search, sort tabs, and pagination.",
    "<strong>لائیو ریلیٹڈ ٹولز حب:</strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>कंसिस्टेंट SVG सोशल आइकन्स:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में क्लीन वेक्टर SVG सोशल बटन दिए गए hain.",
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, स्लाइडर कार्ड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता hai.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, स्लाइडर कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, slider card, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، سلائیڈر کارڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स और अपडेट्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स और टच-फ़्रेंडली बटन ग्रिड्स की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन dikhta hai.",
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
    "इस यूज़र गाइड के बिल्कुल ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का ऑप्शन मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>. जैसे ही आप ड्रॉपडाउन खोलकर कोई दूसरी भाषा चुनते hain, bina page reload kiye poora guide turant usi bhasha mein badal jaata hai aur Urdu chunte hi text direction automatically RTL set ho jaati hai.",
    "इस उपयोगकर्ता गाइड के ठीक ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>। जैसे ही आप ड्रॉपडाउन खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा गाइड तुरंत उसी भाषा में परिवर्तित हो जाता है और उर्दू चुनते ही टेक्स्ट दिशा स्वतः RTL निर्धारित हो जाती है।",
    "Directly above this guide sits a custom <strong>Language</strong> dropdown with five options: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. Selecting any language translates the entire guide instantaneously without reloading, and Urdu automatically enables RTL alignment.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"
  ],
  [
    "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML मोड में पूरी तरह कम्पैटिबल है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर ek clean full-screen web app ki tarah chalta hai, jisse har device par zero lag aur instant button response milta hai.",
    "यह टूल ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे प्रत्येक डिवाइस पर शून्य विलंब और त्वरित बटन प्रतिक्रिया मिलती है।",
    "Built for direct standalone HTML compatibility on Blogger, the tool hides default Blogger headers, sidebars, and footers to run like a clean full-screen web app with zero lag and instant button response.",
    "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے جس سے ہر ڈیوائس پر فوری بٹن رسپانس ملتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को jis bhasha mein guide padhana chahein, woh dropdown se ek click mein chun sakte hain aur poora 2,500+ word guide bina kisi section ke kam huye turant usi bhasha mein update ho jaata hai.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड बिना किसी भाग को कम किए तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, visitors can switch the entire guide into their preferred language in a single tap without losing any sections or length.",
    "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں پورا مکمل گائیڈ بغیر کسی کمی کے اپنی پسندیدہ زبان میں پڑھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Stylish Button Generator PRO</strong> हर डिज़ाइनर, डेवलपर और ब्लॉगर के लिए एक भरोसेमंद CSS बटन टूल है. अपने बटन्स बनाएँ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Stylish Button Generator PRO</strong> प्रत्येक डिज़ाइनर, डेवलपर और ब्लॉगर के लिए एक विश्वसनीय CSS बटन उपकरण है। बटन बनाएँ तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Stylish Button Generator PRO</strong> is a dependable CSS utility for designers, developers, and bloggers — and you can explore more free utilities at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Stylish Button Generator PRO</strong> ہر صارف کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
  ],
  [
    "<strong>इंस्टेंट 5-लैंग्वेज ट्रांसलेशन:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत स्विच करें.",
    "<strong>त्वरित 5-भाषा अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत बदलें।",
    "<strong>Instant 5-Language Translation:</strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:</strong> ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता hai.",
    "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Standalone Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements for a pure app-like experience.",
    "<strong>اسٹینڈ الون فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन बटन CSS सूट:</strong> Button Make, Color Make, Shadow Make, 200-आइटम हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन बटन CSS सूट:</strong> Button Make, Color Make, Shadow Make, 200-प्रविष्टि इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Button CSS Suite:</strong> Button Make, Color Make, Shadow Make, 200-item history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون بٹن CSS سوٹ:</strong> Button Make، Color Make، Shadow Make، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हर नए बटन CSS को लाइव प्रीव्यू में चेक करके Copy Code करें.",
    "<strong>जाँच सूची 6.1:</strong> प्रत्येक नए बटन CSS को लाइव पूर्वावलोकन में जाँचकर Copy Code करें।",
    "<strong>Checklist 6.1:</strong> Inspect the live preview button before copying generated CSS.",
    "<strong>چیک لسٹ 6.1:</strong> ہر نئے بٹن CSS کو لائیو پریویو میں چیک کر کے Copy Code کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी बटन CSS हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण बटन CSS इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important button CSS history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم بٹن CSS ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा क्लीन कॉन्ट्रास्ट और स्मूद स्टाइलिंग के साथ बटन CSS बनाएँ और अपनी हिस्ट्री का JSON बैकअप सेफ़ रखें.",
    "<strong>अंतिम नोट:</strong> सदैव स्पष्ट कंट्रास्ट और सहज शैली के साथ बटन CSS बनाएँ और अपने इतिहास का JSON बैकअप सुरक्षित रखें।",
    "<strong>Final Note:</strong> Build clean, high-contrast button CSS and keep a JSON backup of your saved history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور واضح بٹن CSS تیار کریں اور اپنی ہسٹری کا بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_btn_css_history_v1") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_btn_css_history_v1", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_btn_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_btn_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Button CSS History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Button CSS History!");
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
          a.download = "button_css_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_Stylish_Button_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Button CSS History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_Stylish_Button_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Stylish Button Generator PRO",
          backupType: "Button CSS History",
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
            alert("Button CSS History backup successfully imported and restored!");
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



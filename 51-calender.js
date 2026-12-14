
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
  try { idx = parseInt(localStorage.getItem("israr_hijri_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_hijri_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_hijri_theme_idx", String(idx)); localStorage.setItem("israr_hijri_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_hijri_theme_idx", String(idx)); } catch (e) {}
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = String(idx);
    var st = document.getElementById("darkmodeStatus");
    if (st) st.textContent = darkOn ? "On" : "Off";

    var lightLinkColors = ["#4f46e5","#9333ea","#059669","#7e22ce","#dc2626","#0284c7","#d97706","#374151","#0d9488","#a21caf","#4d7c0f","#ea580c","#e95a00","#be185d","#0369a1","#b45309","#0284c7","#db2777","#0f766e","#2563eb","#c2410c","#7c3aed","#047857","#e11d48","#d97706","#475569","#65a30d","#9333ea","#ea580c","#0891b2"];
    document.documentElement.style.setProperty("--link-light-accent", lightLinkColors[idx - 1] || "#4f46e5");

    function applySmoothThemeGlow(hexColor) {
      var col = hexColor || "#a5b4fc";
      var strongGlow = "rgba(165, 180, 252, 0.65)";
      var softGlow = "rgba(165, 180, 252, 0.22)";
      if (window.tinycolor) {
        var c1 = window.tinycolor(col);
        if (c1.isValid()) {
          strongGlow = c1.clone().setAlpha(0.68).toRgbString();
          softGlow = c1.clone().setAlpha(0.22).toRgbString();
        }
      }
      document.documentElement.style.setProperty("--hc-glow-strong", strongGlow);
      document.documentElement.style.setProperty("--hc-glow-soft", softGlow);
      document.querySelectorAll(".hc-result-box").forEach(function(box) {
        box.style.borderColor = col;
        box.style.outline = "none";
      });
    }

    if (!darkOn) {
      document.body.classList.add("light-mode"); 
      ["--bg","--panel-bg","--card-bg","--btn-bg","--header-bg","--footer-bg","--accent","--border"].forEach(function(v) { document.documentElement.style.removeProperty(v); });
      applySmoothThemeGlow(lightLinkColors[idx - 1] || "#4f46e5");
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
    applySmoothThemeGlow(t.accent || "#a5b4fc");
  }

  window.applyVipThemeMain = function() { idx++; if (idx > upperThemes.length) idx = 1; syncUpperTheme(idx); };
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_hijri_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. HIJRI DATE CONVERTER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initHijriDateConverterTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHijriDateConverterTool);
    return;
  }

  var toastEl = document.getElementById("toast");
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.bottom = "20px";
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(function() { toastEl.style.bottom = "-100px"; }, 2500);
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

  var __alarmAudioCtx = null;
  function getAlarmCtx() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!__alarmAudioCtx) __alarmAudioCtx = new AC();
      if (__alarmAudioCtx.state === "suspended") __alarmAudioCtx.resume();
      return __alarmAudioCtx;
    } catch (e) { return null; }
  }

  function playTone(freq, start, dur, type, vol) {
    try {
      var ctx = getAlarmCtx();
      if (!ctx) return;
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
    } catch (e) {}
  }

  function detectSpeechLang(text) {
    var t = String(text || "");
    if (/[\u0600-\u06FF]/.test(t)) return "ar-SA";
    if (/[\u0900-\u097F]/.test(t)) return "hi-IN";
    if (/\b(hai|nahi|karo|namaz|eid|allah|bhai|dosto)\b/i.test(t)) return "hi-IN";
    return "en-IN";
  }

  function speakAlarmMessage(text) {
    try {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      var raw = String(text || "Alarm reminder").slice(0, 400);
      var u = new SpeechSynthesisUtterance(raw);
      u.rate = 0.92;
      u.pitch = 1.05;
      u.volume = 1;
      var lang = detectSpeechLang(raw);
      u.lang = lang;
      var voices = window.speechSynthesis.getVoices() || [];
      var base = lang.split("-")[0].toLowerCase();
      var voice = voices.find(function(v) { return (v.lang || "").toLowerCase().startsWith(lang.toLowerCase()); });
      if (!voice) voice = voices.find(function(v) { return (v.lang || "").toLowerCase().startsWith(base); });
      if (voice) u.voice = voice;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function countWordsChars(str) {
    var t = String(str || "").trim();
    if (!t) return { words: 0, chars: 0 };
    return { words: t.split(/\s+/).filter(Boolean).length, chars: t.length };
  }

  var BUILTIN_RINGTONES = [
    { id: "soft", name: "1. Soft Chime" },
    { id: "melody", name: "2. Classic Melody" },
    { id: "rising", name: "3. Rising Bell" },
    { id: "pulse", name: "4. Pulse Beat" },
    { id: "calm", name: "5. Calm Waves" },
    { id: "alert", name: "6. Alert Tone" },
    { id: "digital", name: "7. Digital Beep" },
    { id: "marimba", name: "8. Marimba" },
    { id: "echo", name: "9. Echo Ring" },
    { id: "bright", name: "10. Bright Alarm" }
  ];
  var RING_DURATIONS = [
    { sec: 30, label: "30 seconds" },
    { sec: 60, label: "1 minute" },
    { sec: 120, label: "2 minutes" },
    { sec: 300, label: "5 minutes" },
    { sec: 600, label: "10 minutes" }
  ];
  var WEEK_DAYS = [
    { i: 0, name: "Sunday" },
    { i: 1, name: "Monday" },
    { i: 2, name: "Tuesday" },
    { i: 3, name: "Wednesday" },
    { i: 4, name: "Thursday" },
    { i: 5, name: "Friday" },
    { i: 6, name: "Saturday" }
  ];

  function playBuiltinRingtone(id) {
    try {
      var ctx = getAlarmCtx();
      if (!ctx) return;
      var n = ctx.currentTime;
      var tone = function(f, t, d, typ, v) { playTone(f, n + t, d, typ || "sine", v || 0.35); };
      if (id === "soft") {
        [523.25, 659.25, 783.99, 1046.5].forEach(function(f, i) { tone(f, i * 0.2, 0.35, "sine", 0.32); });
      } else {
        [[523, 0], [659, 0.22], [784, 0.44], [1047, 0.66], [784, 0.95], [659, 1.15], [523, 1.4]].forEach(function(pair) {
          tone(pair[0], pair[1], 0.3, "triangle", 0.4);
        });
      }
    } catch (e) {}
  }

  var tab1 = document.getElementById("tab1");
  var tab2 = document.getElementById("tab2");
  var tab3 = document.getElementById("tab3");
  var p1 = document.getElementById("panel1");
  var p2 = document.getElementById("panel2");
  var p3 = document.getElementById("panel3");

  function showPanel(panel) {
    p1.style.display = "none";
    p2.style.display = "none";
    p3.style.display = "none";
    tab1.classList.remove("active");
    tab2.classList.remove("active");
    tab3.classList.remove("active");
    if (panel === 1) { p1.style.display = "flex"; tab1.classList.add("active"); GregToIsl(); renderGregHolidayCountdown(parseInt(gYear.value, 10) || new Date().getFullYear()); }
    else if (panel === 2) { p2.style.display = "flex"; tab2.classList.add("active"); IslToGreg(); renderHijriHolidayCountdown(parseInt(hYear.value, 10) || (new Date().getFullYear() - 579)); }
    else if (panel === 3) { p3.style.display = "flex"; tab3.classList.add("active"); initFullCalendarControls(); renderFullCalendar(); renderHolidays("islamic"); }
  }
  tab1.addEventListener("click", function() { showPanel(1); });
  tab2.addEventListener("click", function() { showPanel(2); });
  tab3.addEventListener("click", function() { showPanel(3); });

  var gDay = document.getElementById("gregorianDay");
  var gMonth = document.getElementById("gregorianMonth");
  var gYear = document.getElementById("gregorianYear");
  var hDay = document.getElementById("hijriDay");
  var hMonth = document.getElementById("hijriMonth");
  var hYear = document.getElementById("hijriYear");
  var today = new Date();
  var cur = today.getFullYear();
  var hijriApprox = cur - 579;

  for (var d1 = 1; d1 <= 31; d1++) gDay.options[gDay.options.length] = new Option(d1, d1);
  for (var d2 = 1; d2 <= 30; d2++) hDay.options[hDay.options.length] = new Option(d2, d2);
  for (var y1 = cur - 100; y1 <= cur + 99; y1++) gYear.options[gYear.options.length] = new Option(y1, y1);
  for (var y2 = hijriApprox - 100; y2 <= hijriApprox + 99; y2++) hYear.options[hYear.options.length] = new Option(y2, y2);

  gYear.value = cur;
  gMonth.value = today.getMonth() + 1;
  gDay.value = today.getDate();

  function gregorianToJD(Y, M, D) {
    return Math.floor((1461 * (Y + 4800 + Math.floor((M - 14) / 12))) / 4)
         + Math.floor((367 * (M - 2 - 12 * Math.floor((M - 14) / 12))) / 12)
         - Math.floor((3 * Math.floor((Y + 4900 + Math.floor((M - 14) / 12)) / 100)) / 4)
         + D - 32075;
  }

  function kuwaitiCalendar(year, month, day, adjust) {
    var jd = gregorianToJD(year, month, day);
    if (adjust) jd += adjust;
    var l = jd - 1948440 + 10632;
    var n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    var j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719)
          + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50)
        - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    var m2 = Math.floor((24 * l) / 709);
    var d = l - Math.floor((709 * m2) / 24);
    var y2 = 30 * n + j - 30;
    return { day: d, month: m2, year: y2, jd: jd };
  }

  /*
   * Difference UI: −2 … +2, default 0 = 4 Rajab (local default).
   * Algorithm base (adjust 0) = 6 Rajab, isliye actual JD adjust = difference − 2.
   *   Difference  0 → adjust −2 → 4 Rajab
   *   Difference −2 → adjust −4 → 2 Rajab
   *   Difference +2 → adjust  0 → 6 Rajab
   */
  var DIFF_KEY = "israr_hijri_date_diff";
  var DIFF_DEFAULT = 0;
  var BASE_CAL_SHIFT = -2; /* 6 Rajab → 4 Rajab at Difference 0 */

  function getDifference() {
    try {
      var raw = localStorage.getItem(DIFF_KEY);
      if (raw === null || raw === "") return DIFF_DEFAULT;
      var v = parseInt(raw, 10);
      if (isNaN(v)) return DIFF_DEFAULT;
      return Math.max(-2, Math.min(2, v));
    } catch (e) { return DIFF_DEFAULT; }
  }
  function setDifference(v) {
    v = Math.max(-2, Math.min(2, (v | 0)));
    try { localStorage.setItem(DIFF_KEY, String(v)); } catch (e) {}
    return v;
  }
  /* Actual adjust passed into kuwaitiCalendar */
  function getMoonOffset() {
    return getDifference() + BASE_CAL_SHIFT;
  }
  function updateMoonOffsetUI() {
    var v = getDifference();
    var label = document.getElementById("moonOffsetLabel");
    if (label) {
      if (v === 0) label.textContent = "Difference: 0";
      else if (v > 0) label.textContent = "Difference: +" + v;
      else label.textContent = "Difference: " + v;
    }
    var minus = document.getElementById("moonOffsetMinus");
    var plus = document.getElementById("moonOffsetPlus");
    if (minus) minus.disabled = (v <= -2);
    if (plus) plus.disabled = (v >= 2);
  }
  function applyMoonAdjAndRefresh() {
    updateMoonOffsetUI();
    if (typeof GregToIsl === "function") GregToIsl();
    if (typeof renderFullCalendar === "function") {
      try { renderFullCalendar(); } catch (e) {}
    }
  }

  function islamicToJulian(hy, hm, hd) {
    return Math.floor((11 * hy + 3) / 30) + 354 * hy + 30 * hm
         - Math.floor((hm - 1) / 2) + hd + 1948440 - 385;
  }

  function julianToGregorian(jd) {
    var l = jd + 68569;
    var n = Math.floor((4 * l) / 146097);
    l = l - Math.floor((146097 * n + 3) / 4);
    var i = Math.floor((4000 * (l + 1)) / 1461001);
    l = l - Math.floor((1461 * i) / 4) + 31;
    var j = Math.floor((80 * l) / 2447);
    var d = l - Math.floor((2447 * j) / 80);
    l = Math.floor(j / 11);
    var m = j + 2 - 12 * l;
    var y = 100 * (n - 49) + i + l;
    return { year: y, month: m, day: d };
  }

  function hijriToGregExact(hy, hm, hd) {
    var jd = islamicToJulian(hy, hm, hd);
    for (var adj = -2; adj <= 3; adj++) {
      var g = julianToGregorian(jd + adj);
      var back = kuwaitiCalendar(g.year, g.month, g.day, 0);
      if (back.year === hy && back.month === hm && back.day === hd) return g;
    }
    return julianToGregorian(jd);
  }

  var hijriMonthNames = ["", "Muharram", "Safar", "Rabi Awwal", "Rabi Thani", "Jumada Awwal", "Jumada Thani", "Rajab", "Shaban", "Ramadan", "Shawwal", "Dhul Qadah", "Dhul Hijjah"];
  var gregMonthNames = ["", "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var fixedGregHolidays = [
    { name: "New Year's Day (Naya Saal)", m: 1, d: 1, desc: "Naye Gregorian saal (New Year) ki shuruaat." },
    { name: "National Startup Day (16 January)", m: 1, d: 16, desc: "16 January – Bharat mein National Startup Day." },
    { name: "Republic Day (Gantantra Diwas – 26 January)", m: 1, d: 26, desc: "26 January – Constitution of India came into effect." },
    { name: "Valentine's Day", m: 2, d: 14, desc: "14 February – Day of love and affection." },
    { name: "International Women's Day", m: 3, d: 8, desc: "8 March – Celebrating women's achievements." },
    { name: "May Day / Labour Day", m: 5, d: 1, desc: "1 May – International Workers' Day." },
    { name: "Independence Day (Swatantrata Diwas – 15 August)", m: 8, d: 15, desc: "15 August – India's independence from British rule." },
    { name: "Gandhi Jayanti (2 October)", m: 10, d: 2, desc: "2 October – Birthday of Mahatma Gandhi." },
    { name: "Christmas Day (25 December)", m: 12, d: 25, desc: "25 December – Celebration of Christmas." },
    { name: "New Year's Eve (31 December)", m: 12, d: 31, desc: "31 December – Last day of the Gregorian year." }
  ];

  var islamicHolidays = [
    // 1. MUHARRAM
    { name: "Islami Naya Saal", date: "1 Muharram", hm: 1, hd: 1, short: "1. Muharram – Islami Naya Saal.", countries: "Worldwide", type: "islamic", detail: "1 Muharram – Islami Naya Saal (1. Muharram)." },
    { name: "Imam Hussain ka Karbala pahunchna (riwayat)", date: "2 Muharram", hm: 1, hd: 2, short: "1. Muharram – Imam Hussain ka Karbala pahunchna (riwayat).", countries: "Worldwide", type: "islamic", detail: "2 Muharram – Imam Hussain ka Karbala pahunchna (riwayat) (1. Muharram)." },
    { name: "Karbala mein paani band hone ki yaad", date: "7 Muharram", hm: 1, hd: 7, short: "1. Muharram – Karbala mein paani band hone ki yaad.", countries: "Worldwide", type: "islamic", detail: "7 Muharram – Karbala mein paani band hone ki yaad (1. Muharram)." },
    { name: "Tasu'a", date: "9 Muharram", hm: 1, hd: 9, short: "1. Muharram – Tasu'a.", countries: "Worldwide", type: "islamic", detail: "9 Muharram – Tasu'a (1. Muharram)." },
    { name: "Yaum-e-Ashura", date: "10 Muharram", hm: 1, hd: 10, short: "1. Muharram – Yaum-e-Ashura.", countries: "Worldwide", type: "islamic", detail: "10 Muharram – Yaum-e-Ashura (1. Muharram)." },
    { name: "Shahadat Imam Hussain", date: "10 Muharram", hm: 1, hd: 10, short: "1. Muharram – Shahadat Imam Hussain.", countries: "Worldwide", type: "islamic", detail: "10 Muharram – Shahadat Imam Hussain (1. Muharram)." },
    { name: "Shahadat Hazrat Abbas aur Shuhada-e-Karbala", date: "10 Muharram", hm: 1, hd: 10, short: "1. Muharram – Shahadat Hazrat Abbas aur Shuhada-e-Karbala.", countries: "Worldwide", type: "islamic", detail: "10 Muharram – Shahadat Hazrat Abbas aur Shuhada-e-Karbala (1. Muharram)." },
    { name: "Aseeran-e-Karbala ki yaad", date: "11 Muharram", hm: 1, hd: 11, short: "1. Muharram – Aseeran-e-Karbala ki yaad.", countries: "Worldwide", type: "islamic", detail: "11 Muharram – Aseeran-e-Karbala ki yaad (1. Muharram)." },
    { name: "Gyarhwin Sharif (Muharram)", date: "11 Muharram", hm: 1, hd: 11, short: "1. Muharram – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Muharram – Gyarhwin Sharif (1. Muharram)." },
    { name: "Urs Waris Ali Shah (Deva Sharif, kuch calendars)", date: "13 Muharram", hm: 1, hd: 13, short: "1. Muharram – Urs Waris Ali Shah (Deva Sharif, kuch calendars).", countries: "Deva Sharif", type: "islamic", detail: "13 Muharram – Urs Waris Ali Shah (Deva Sharif, kuch calendars) (1. Muharram)." },
    { name: "Urs Shah Waliullah (riwayat)", date: "19 Muharram", hm: 1, hd: 19, short: "1. Muharram – Urs Shah Waliullah (riwayat).", countries: "Worldwide", type: "islamic", detail: "19 Muharram – Urs Shah Waliullah (riwayat) (1. Muharram)." },
    { name: "Ekiswin Sharif (Muharram)", date: "21 Muharram", hm: 1, hd: 21, short: "1. Muharram – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Muharram – Ekiswin Sharif (1. Muharram)." },
    { name: "Shahadat Imam Zain-ul-Abideen (riwayat)", date: "25 Muharram", hm: 1, hd: 25, short: "1. Muharram – Shahadat Imam Zain-ul-Abideen (riwayat).", countries: "Worldwide", type: "islamic", detail: "25 Muharram – Shahadat Imam Zain-ul-Abideen (riwayat) (1. Muharram)." },
    { name: "Urs Makhdoom Ashraf Jahangir Simnani (Kichaucha)", date: "26–28 Muharram", hm: 1, hd: 26, short: "1. Muharram – Urs Makhdoom Ashraf Jahangir Simnani (Kichaucha).", countries: "Kichaucha", type: "islamic", detail: "26–28 Muharram – Urs Makhdoom Ashraf Jahangir Simnani (Kichaucha) (1. Muharram)." },

    // 2. SAFAR
    { name: "Shahadat Imam Hasan (ek riwayat)", date: "7 Safar", hm: 2, hd: 7, short: "2. Safar – Shahadat Imam Hasan (ek riwayat).", countries: "Worldwide", type: "islamic", detail: "7 Safar – Shahadat Imam Hasan (ek riwayat) (2. Safar)." },
    { name: "Wisaal Bibi Sakina (riwayat)", date: "13 Safar", hm: 2, hd: 13, short: "2. Safar – Wisaal Bibi Sakina (riwayat).", countries: "Worldwide", type: "islamic", detail: "13 Safar – Wisaal Bibi Sakina (riwayat) (2. Safar)." },
    { name: "Shahadat Imam Ali Raza (ek riwayat)", date: "17 Safar", hm: 2, hd: 17, short: "2. Safar – Shahadat Imam Ali Raza (ek riwayat).", countries: "Worldwide", type: "islamic", detail: "17 Safar – Shahadat Imam Ali Raza (ek riwayat) (2. Safar)." },
    { name: "Arbaeen-e-Imam Hussain (Chahullum)", date: "20 Safar", hm: 2, hd: 20, short: "2. Safar – Arbaeen-e-Imam Hussain.", countries: "Worldwide", type: "islamic", detail: "20 Safar – Arbaeen-e-Imam Hussain (2. Safar)." },
    { name: "Wisaal Rasool Allah ﷺ (mashhoor riwayat)", date: "28 Safar", hm: 2, hd: 28, short: "2. Safar – Wisaal Rasool Allah ﷺ (mashhoor riwayat).", countries: "Worldwide", type: "islamic", detail: "28 Safar – Wisaal Rasool Allah ﷺ (mashhoor riwayat) (2. Safar)." },
    { name: "Shahadat Imam Hasan (doosri riwayat)", date: "28 Safar", hm: 2, hd: 28, short: "2. Safar – Shahadat Imam Hasan (doosri riwayat).", countries: "Worldwide", type: "islamic", detail: "28 Safar – Shahadat Imam Hasan (doosri riwayat) (2. Safar)." },
    { name: "Gyarhwin Sharif (Safar)", date: "11 Safar", hm: 2, hd: 11, short: "2. Safar – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Safar – Gyarhwin Sharif (2. Safar)." },
    { name: "Ekiswin Sharif (Safar)", date: "21 Safar", hm: 2, hd: 21, short: "2. Safar – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Safar – Ekiswin Sharif (2. Safar)." },
    { name: "Urs Data Ganj Bakhsh (Lahore)", date: "Safar", hm: 2, hd: 18, short: "2. Safar – Urs Data Ganj Bakhsh (Lahore).", countries: "Lahore", type: "islamic", detail: "Urs Data Ganj Bakhsh (Lahore) (2. Safar)." },
    { name: "Urs Mira Datar (Gujarat)", date: "Safar", hm: 2, hd: 15, short: "2. Safar – Urs Mira Datar (Gujarat).", countries: "Gujarat", type: "islamic", detail: "Urs Mira Datar (Gujarat) (2. Safar)." },
    { name: "Urs Ala Hazrat (Bareilly, tareekh local calendar se confirm)", date: "Safar", hm: 2, hd: 25, short: "2. Safar – Urs Ala Hazrat (Bareilly, tareekh local calendar se confirm).", countries: "Bareilly", type: "islamic", detail: "Urs Ala Hazrat (Bareilly, tareekh local calendar se confirm) (2. Safar)." },

    // 3. RABI-UL-AWWAL
    { name: "Shahadat Imam Hasan Askari (riwayat)", date: "8 Rabi-ul-Awwal", hm: 3, hd: 8, short: "3. Rabi-ul-Awwal – Shahadat Imam Hasan Askari (riwayat).", countries: "Worldwide", type: "islamic", detail: "8 Rabi-ul-Awwal – Shahadat Imam Hasan Askari (riwayat) (3. Rabi-ul-Awwal)." },
    { name: "Eid-e-Zehra (kuch riwayat)", date: "9 Rabi-ul-Awwal", hm: 3, hd: 9, short: "3. Rabi-ul-Awwal – Eid-e-Zehra (kuch riwayat).", countries: "Worldwide", type: "islamic", detail: "9 Rabi-ul-Awwal – Eid-e-Zehra (kuch riwayat) (3. Rabi-ul-Awwal)." },
    { name: "Wiladat Rasool Allah ﷺ (Sunni mashhoor riwayat)", date: "12 Rabi-ul-Awwal", hm: 3, hd: 12, short: "3. Rabi-ul-Awwal – Wiladat Rasool Allah ﷺ (Sunni mashhoor riwayat).", countries: "Worldwide", type: "islamic", detail: "12 Rabi-ul-Awwal – Wiladat Rasool Allah ﷺ (Sunni mashhoor riwayat) (3. Rabi-ul-Awwal)." },
    { name: "Eid Milad-un-Nabi ﷺ", date: "12 Rabi-ul-Awwal", hm: 3, hd: 12, short: "3. Rabi-ul-Awwal – Eid Milad-un-Nabi ﷺ.", countries: "Worldwide", type: "islamic", detail: "12 Rabi-ul-Awwal – Eid Milad-un-Nabi ﷺ (3. Rabi-ul-Awwal)." },
    { name: "Wiladat Imam Jafar Sadiq (riwayat)", date: "17 Rabi-ul-Awwal", hm: 3, hd: 17, short: "3. Rabi-ul-Awwal – Wiladat Imam Jafar Sadiq (riwayat).", countries: "Worldwide", type: "islamic", detail: "17 Rabi-ul-Awwal – Wiladat Imam Jafar Sadiq (riwayat) (3. Rabi-ul-Awwal)." },
    { name: "Gyarhwin Sharif (Rabi-ul-Awwal)", date: "11 Rabi-ul-Awwal", hm: 3, hd: 11, short: "3. Rabi-ul-Awwal – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Rabi-ul-Awwal – Gyarhwin Sharif (3. Rabi-ul-Awwal)." },
    { name: "Urs Sabir Pak (Piran Kaliyar, local calendar)", date: "13 Rabi-ul-Awwal", hm: 3, hd: 13, short: "3. Rabi-ul-Awwal – Urs Sabir Pak (Piran Kaliyar, local calendar).", countries: "Piran Kaliyar", type: "islamic", detail: "13 Rabi-ul-Awwal – Urs Sabir Pak (Piran Kaliyar, local calendar) (3. Rabi-ul-Awwal)." },
    { name: "Urs Qutbuddin Bakhtiyar Kaki (kuch calendars)", date: "14 Rabi-ul-Awwal", hm: 3, hd: 14, short: "3. Rabi-ul-Awwal – Urs Qutbuddin Bakhtiyar Kaki (kuch calendars).", countries: "Delhi", type: "islamic", detail: "14 Rabi-ul-Awwal – Urs Qutbuddin Bakhtiyar Kaki (kuch calendars) (3. Rabi-ul-Awwal)." },
    { name: "Ekiswin Sharif (Rabi-ul-Awwal)", date: "21 Rabi-ul-Awwal", hm: 3, hd: 21, short: "3. Rabi-ul-Awwal – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Rabi-ul-Awwal – Ekiswin Sharif (3. Rabi-ul-Awwal)." },
    { name: "Urs Nizamuddin Auliya (tareekh local calendar se confirm)", date: "Rabi-ul-Awwal", hm: 3, hd: 18, short: "3. Rabi-ul-Awwal – Urs Nizamuddin Auliya (tareekh local calendar se confirm).", countries: "Delhi", type: "islamic", detail: "Urs Nizamuddin Auliya (tareekh local calendar se confirm) (3. Rabi-ul-Awwal)." },

    // 4. RABI-US-SANI
    { name: "Wiladat Imam Hasan Askari (riwayat)", date: "8 Rabi-us-Sani", hm: 4, hd: 8, short: "4. Rabi-us-Sani – Wiladat Imam Hasan Askari (riwayat).", countries: "Worldwide", type: "islamic", detail: "8 Rabi-us-Sani – Wiladat Imam Hasan Askari (riwayat) (4. Rabi-us-Sani)." },
    { name: "Gyarhwin Sharif (Rabi-us-Sani)", date: "11 Rabi-us-Sani", hm: 4, hd: 11, short: "4. Rabi-us-Sani – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Rabi-us-Sani – Gyarhwin Sharif (4. Rabi-us-Sani)." },
    { name: "Urs Ghaus-e-Azam Abdul Qadir Jilani (mashhoor)", date: "11 Rabi-us-Sani", hm: 4, hd: 11, short: "4. Rabi-us-Sani – Urs Ghaus-e-Azam Abdul Qadir Jilani (mashhoor).", countries: "Baghdad / Worldwide", type: "islamic", detail: "11 Rabi-us-Sani – Urs Ghaus-e-Azam Abdul Qadir Jilani (mashhoor) (4. Rabi-us-Sani)." },
    { name: "Urs Haji Ali (kuch calendars)", date: "16 Rabi-us-Sani", hm: 4, hd: 16, short: "4. Rabi-us-Sani – Urs Haji Ali (kuch calendars).", countries: "Mumbai", type: "islamic", detail: "16 Rabi-us-Sani – Urs Haji Ali (kuch calendars) (4. Rabi-us-Sani)." },
    { name: "Urs Ghaus-e-Azam (kuch calendars mein alag riwayat)", date: "17 Rabi-us-Sani", hm: 4, hd: 17, short: "4. Rabi-us-Sani – Urs Ghaus-e-Azam (kuch calendars mein alag riwayat).", countries: "Worldwide", type: "islamic", detail: "17 Rabi-us-Sani – Urs Ghaus-e-Azam (kuch calendars mein alag riwayat) (4. Rabi-us-Sani)." },
    { name: "Ekiswin Sharif (Rabi-us-Sani)", date: "21 Rabi-us-Sani", hm: 4, hd: 21, short: "4. Rabi-us-Sani – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Rabi-us-Sani – Ekiswin Sharif (4. Rabi-us-Sani)." },
    { name: "Urs Hamiduddin Nagori", date: "Rabi-us-Sani", hm: 4, hd: 22, short: "4. Rabi-us-Sani – Urs Hamiduddin Nagori.", countries: "Nagaur", type: "islamic", detail: "Urs Hamiduddin Nagori (4. Rabi-us-Sani)." },
    { name: "Urs Nizamuddin Auliya (kuch calendars)", date: "Rabi-us-Sani", hm: 4, hd: 18, short: "4. Rabi-us-Sani – Urs Nizamuddin Auliya (kuch calendars).", countries: "Delhi", type: "islamic", detail: "Urs Nizamuddin Auliya (kuch calendars) (4. Rabi-us-Sani)." },

    // 5. JAMADI-UL-AWWAL
    { name: "Wiladat Bibi Zainab (riwayat)", date: "5 Jamadi-ul-Awwal", hm: 5, hd: 5, short: "5. Jamadi-ul-Awwal – Wiladat Bibi Zainab (riwayat).", countries: "Worldwide", type: "islamic", detail: "5 Jamadi-ul-Awwal – Wiladat Bibi Zainab (riwayat) (5. Jamadi-ul-Awwal)." },
    { name: "Shahadat Bibi Fatima Zahra (ek riwayat)", date: "13 Jamadi-ul-Awwal", hm: 5, hd: 13, short: "5. Jamadi-ul-Awwal – Shahadat Bibi Fatima Zahra (ek riwayat).", countries: "Worldwide", type: "islamic", detail: "13 Jamadi-ul-Awwal – Shahadat Bibi Fatima Zahra (ek riwayat) (5. Jamadi-ul-Awwal)." },
    { name: "Wiladat Imam Zain-ul-Abideen (ek riwayat)", date: "15 Jamadi-ul-Awwal", hm: 5, hd: 15, short: "5. Jamadi-ul-Awwal – Wiladat Imam Zain-ul-Abideen (ek riwayat).", countries: "Worldwide", type: "islamic", detail: "15 Jamadi-ul-Awwal – Wiladat Imam Zain-ul-Abideen (ek riwayat) (5. Jamadi-ul-Awwal)." },
    { name: "Gyarhwin Sharif (Jamadi-ul-Awwal)", date: "11 Jamadi-ul-Awwal", hm: 5, hd: 11, short: "5. Jamadi-ul-Awwal – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Jamadi-ul-Awwal – Gyarhwin Sharif (5. Jamadi-ul-Awwal)." },
    { name: "Ekiswin Sharif (Jamadi-ul-Awwal)", date: "21 Jamadi-ul-Awwal", hm: 5, hd: 21, short: "5. Jamadi-ul-Awwal – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Jamadi-ul-Awwal – Ekiswin Sharif (5. Jamadi-ul-Awwal)." },
    { name: "Urs Shah Badiuddin Madar (kuch calendars)", date: "Jamadi-ul-Awwal", hm: 5, hd: 17, short: "5. Jamadi-ul-Awwal – Urs Shah Badiuddin Madar (kuch calendars).", countries: "Makanpur", type: "islamic", detail: "Urs Shah Badiuddin Madar (kuch calendars) (5. Jamadi-ul-Awwal)." },
    { name: "Urs Khwaja Baqi Billah (Delhi, local calendar)", date: "Jamadi-ul-Awwal", hm: 5, hd: 25, short: "5. Jamadi-ul-Awwal – Urs Khwaja Baqi Billah (Delhi, local calendar).", countries: "Delhi", type: "islamic", detail: "Urs Khwaja Baqi Billah (Delhi, local calendar) (5. Jamadi-ul-Awwal)." },

    // 6. JAMADI-US-SANI
    { name: "Wisaal Bibi Fatima Zahra (mashhoor riwayat)", date: "3 Jamadi-us-Sani", hm: 6, hd: 3, short: "6. Jamadi-us-Sani – Wisaal Bibi Fatima Zahra (mashhoor riwayat).", countries: "Worldwide", type: "islamic", detail: "3 Jamadi-us-Sani – Wisaal Bibi Fatima Zahra (mashhoor riwayat) (6. Jamadi-us-Sani)." },
    { name: "Wiladat Bibi Fatima Zahra (riwayat)", date: "20 Jamadi-us-Sani", hm: 6, hd: 20, short: "6. Jamadi-us-Sani – Wiladat Bibi Fatima Zahra (riwayat).", countries: "Worldwide", type: "islamic", detail: "20 Jamadi-us-Sani – Wiladat Bibi Fatima Zahra (riwayat) (6. Jamadi-us-Sani)." },
    { name: "Wisaal Hazrat Abu Bakr Siddiq (mashhoor riwayat)", date: "22 Jamadi-us-Sani", hm: 6, hd: 22, short: "6. Jamadi-us-Sani – Wisaal Hazrat Abu Bakr Siddiq (mashhoor riwayat).", countries: "Worldwide", type: "islamic", detail: "22 Jamadi-us-Sani – Wisaal Hazrat Abu Bakr Siddiq (mashhoor riwayat) (6. Jamadi-us-Sani)." },
    { name: "Gyarhwin Sharif (Jamadi-us-Sani)", date: "11 Jamadi-us-Sani", hm: 6, hd: 11, short: "6. Jamadi-us-Sani – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Jamadi-us-Sani – Gyarhwin Sharif (6. Jamadi-us-Sani)." },
    { name: "Ekiswin Sharif (Jamadi-us-Sani)", date: "21 Jamadi-us-Sani", hm: 6, hd: 21, short: "6. Jamadi-us-Sani – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Jamadi-us-Sani – Ekiswin Sharif (6. Jamadi-us-Sani)." },
    { name: "Urs Shah Alam (Ahmedabad, local calendar)", date: "Jamadi-us-Sani", hm: 6, hd: 19, short: "6. Jamadi-us-Sani – Urs Shah Alam (Ahmedabad, local calendar).", countries: "Ahmedabad", type: "islamic", detail: "Urs Shah Alam (Ahmedabad, local calendar) (6. Jamadi-us-Sani)." },
    { name: "Urs Shah Niyaz Barelvi (local calendar)", date: "Jamadi-us-Sani", hm: 6, hd: 24, short: "6. Jamadi-us-Sani – Urs Shah Niyaz Barelvi (local calendar).", countries: "Bareilly", type: "islamic", detail: "Urs Shah Niyaz Barelvi (local calendar) (6. Jamadi-us-Sani)." },

    // 7. RAJAB
    { name: "Aaghaz-e-Rajab", date: "1 Rajab", hm: 7, hd: 1, short: "7. Rajab – Aaghaz-e-Rajab.", countries: "Worldwide", type: "islamic", detail: "1 Rajab – Aaghaz-e-Rajab (7. Rajab)." },
    { name: "Shahadat Imam Ali Naqi (riwayat)", date: "3 Rajab", hm: 7, hd: 3, short: "7. Rajab – Shahadat Imam Ali Naqi (riwayat).", countries: "Worldwide", type: "islamic", detail: "3 Rajab – Shahadat Imam Ali Naqi (riwayat) (7. Rajab)." },
    { name: "Chhatti Sharif", date: "6 Rajab", hm: 7, hd: 6, short: "7. Rajab – Chhatti Sharif.", countries: "Ajmer / Worldwide", type: "islamic", detail: "6 Rajab – Chhatti Sharif (7. Rajab)." },
    { name: "Urs Khwaja Moinuddin Chishti (Ajmer Sharif)", date: "6 Rajab", hm: 7, hd: 6, short: "7. Rajab – Urs Khwaja Moinuddin Chishti (Ajmer Sharif).", countries: "Ajmer Sharif", type: "islamic", detail: "6 Rajab – Urs Khwaja Moinuddin Chishti (Ajmer Sharif) (7. Rajab)." },
    { name: "Wiladat Imam Muhammad Baqir (riwayat)", date: "10 Rajab", hm: 7, hd: 10, short: "7. Rajab – Wiladat Imam Muhammad Baqir (riwayat).", countries: "Worldwide", type: "islamic", detail: "10 Rajab – Wiladat Imam Muhammad Baqir (riwayat) (7. Rajab)." },
    { name: "Wiladat Hazrat Ali", date: "13 Rajab", hm: 7, hd: 13, short: "7. Rajab – Wiladat Hazrat Ali.", countries: "Worldwide", type: "islamic", detail: "13 Rajab – Wiladat Hazrat Ali (7. Rajab)." },
    { name: "Kunda / Niyaz (ilaqai riwayat)", date: "22 Rajab", hm: 7, hd: 22, short: "7. Rajab – Kunda / Niyaz (ilaqai riwayat).", countries: "Regional", type: "islamic", detail: "22 Rajab – Kunda / Niyaz (ilaqai riwayat) (7. Rajab)." },
    { name: "Shahadat Imam Musa Kazim", date: "25 Rajab", hm: 7, hd: 25, short: "7. Rajab – Shahadat Imam Musa Kazim.", countries: "Worldwide", type: "islamic", detail: "25 Rajab – Shahadat Imam Musa Kazim (7. Rajab)." },
    { name: "Shab-e-Meraj", date: "27 Rajab", hm: 7, hd: 27, short: "7. Rajab – Shab-e-Meraj.", countries: "Worldwide", type: "islamic", detail: "27 Rajab – Shab-e-Meraj (7. Rajab)." },
    { name: "Gyarhwin Sharif (Rajab)", date: "11 Rajab", hm: 7, hd: 11, short: "7. Rajab – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Rajab – Gyarhwin Sharif (7. Rajab)." },
    { name: "Ekiswin Sharif (Rajab)", date: "21 Rajab", hm: 7, hd: 21, short: "7. Rajab – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Rajab – Ekiswin Sharif (7. Rajab)." },
    { name: "Urs Junayd Baghdadi (kuch calendars)", date: "Rajab", hm: 7, hd: 15, short: "7. Rajab – Urs Junayd Baghdadi (kuch calendars).", countries: "Baghdad", type: "islamic", detail: "Urs Junayd Baghdadi (kuch calendars) (7. Rajab)." },
    { name: "Urs Owais Qarni (kuch calendars)", date: "Rajab", hm: 7, hd: 18, short: "7. Rajab – Urs Owais Qarni (kuch calendars).", countries: "Worldwide", type: "islamic", detail: "Urs Owais Qarni (kuch calendars) (7. Rajab)." },

    // 8. SHABAN
    { name: "Wiladat Imam Hussain", date: "3 Shaban", hm: 8, hd: 3, short: "8. Shaban – Wiladat Imam Hussain.", countries: "Worldwide", type: "islamic", detail: "3 Shaban – Wiladat Imam Hussain (8. Shaban)." },
    { name: "Wiladat Hazrat Abbas", date: "4 Shaban", hm: 8, hd: 4, short: "8. Shaban – Wiladat Hazrat Abbas.", countries: "Worldwide", type: "islamic", detail: "4 Shaban – Wiladat Hazrat Abbas (8. Shaban)." },
    { name: "Wiladat Imam Zain-ul-Abideen (riwayat)", date: "5 Shaban", hm: 8, hd: 5, short: "8. Shaban – Wiladat Imam Zain-ul-Abideen (riwayat).", countries: "Worldwide", type: "islamic", detail: "5 Shaban – Wiladat Imam Zain-ul-Abideen (riwayat) (8. Shaban)." },
    { name: "Wiladat Ali Akbar (riwayat)", date: "11 Shaban", hm: 8, hd: 11, short: "8. Shaban – Wiladat Ali Akbar (riwayat).", countries: "Worldwide", type: "islamic", detail: "11 Shaban – Wiladat Ali Akbar (riwayat) (8. Shaban)." },
    { name: "Shab-e-Barat", date: "15 Shaban", hm: 8, hd: 15, short: "8. Shaban – Shab-e-Barat.", countries: "Worldwide", type: "islamic", detail: "15 Shaban – Shab-e-Barat (8. Shaban)." },
    { name: "Wiladat Imam Mahdi (Shia riwayat)", date: "15 Shaban", hm: 8, hd: 15, short: "8. Shaban – Wiladat Imam Mahdi (Shia riwayat).", countries: "Worldwide", type: "islamic", detail: "15 Shaban – Wiladat Imam Mahdi (Shia riwayat) (8. Shaban)." },
    { name: "Gyarhwin Sharif (Shaban)", date: "11 Shaban", hm: 8, hd: 11, short: "8. Shaban – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Shaban – Gyarhwin Sharif (8. Shaban)." },
    { name: "Ekiswin Sharif (Shaban)", date: "21 Shaban", hm: 8, hd: 21, short: "8. Shaban – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Shaban – Ekiswin Sharif (8. Shaban)." },
    { name: "Urs Khwaja Fakhruddin Chishti (local calendar)", date: "Shaban", hm: 8, hd: 20, short: "8. Shaban – Urs Khwaja Fakhruddin Chishti (local calendar).", countries: "Local", type: "islamic", detail: "Urs Khwaja Fakhruddin Chishti (local calendar) (8. Shaban)." },

    // 9. RAMZAN
    { name: "Aaghaz-e-Ramzan", date: "1 Ramzan", hm: 9, hd: 1, short: "9. Ramzan – Aaghaz-e-Ramzan.", countries: "Worldwide", type: "islamic", detail: "1 Ramzan – Aaghaz-e-Ramzan (9. Ramzan)." },
    { name: "Urs Bibi Fatima (kuch calendars)", date: "3 Ramzan", hm: 9, hd: 3, short: "9. Ramzan – Urs Bibi Fatima (kuch calendars).", countries: "Worldwide", type: "islamic", detail: "3 Ramzan – Urs Bibi Fatima (kuch calendars) (9. Ramzan)." },
    { name: "Wisaal Hazrat Khadija", date: "10 Ramzan", hm: 9, hd: 10, short: "9. Ramzan – Wisaal Hazrat Khadija.", countries: "Worldwide", type: "islamic", detail: "10 Ramzan – Wisaal Hazrat Khadija (9. Ramzan)." },
    { name: "Wiladat Imam Hasan", date: "15 Ramzan", hm: 9, hd: 15, short: "9. Ramzan – Wiladat Imam Hasan.", countries: "Worldwide", type: "islamic", detail: "15 Ramzan – Wiladat Imam Hasan (9. Ramzan)." },
    { name: "Ghazwa-e-Badr", date: "17 Ramzan", hm: 9, hd: 17, short: "9. Ramzan – Ghazwa-e-Badr.", countries: "Worldwide", type: "islamic", detail: "17 Ramzan – Ghazwa-e-Badr (9. Ramzan)." },
    { name: "Hazrat Ali par hamla", date: "19 Ramzan", hm: 9, hd: 19, short: "9. Ramzan – Hazrat Ali par hamla.", countries: "Worldwide", type: "islamic", detail: "19 Ramzan – Hazrat Ali par hamla (9. Ramzan)." },
    { name: "Shahadat Hazrat Ali", date: "21 Ramzan", hm: 9, hd: 21, short: "9. Ramzan – Shahadat Hazrat Ali.", countries: "Worldwide", type: "islamic", detail: "21 Ramzan – Shahadat Hazrat Ali (9. Ramzan)." },
    { name: "Shab-e-Qadr ki talash", date: "21, 23, 25, 27, 29 Ramzan", hm: 9, hd: 21, short: "9. Ramzan – Shab-e-Qadr ki talash.", countries: "Worldwide", type: "islamic", detail: "21, 23, 25, 27, 29 Ramzan – Shab-e-Qadr ki talash (9. Ramzan)." },
    { name: "Shab-e-Qadr (mashhoor riwayat)", date: "27 Ramzan", hm: 9, hd: 27, short: "9. Ramzan – Shab-e-Qadr (mashhoor riwayat).", countries: "Worldwide", type: "islamic", detail: "27 Ramzan – Shab-e-Qadr (mashhoor riwayat) (9. Ramzan)." },
    { name: "Jumu'at-ul-Wida", date: "Aakhri Juma, Ramzan", hm: 9, hd: 26, short: "9. Ramzan – Aakhri Juma: Jumu'at-ul-Wida.", countries: "Worldwide", type: "islamic", detail: "Aakhri Juma – Jumu'at-ul-Wida (9. Ramzan)." },
    { name: "Itikaf", date: "Aakhri Ashra, Ramzan", hm: 9, hd: 21, short: "9. Ramzan – Aakhri Ashra: Itikaf.", countries: "Worldwide", type: "islamic", detail: "Aakhri Ashra – Itikaf (9. Ramzan)." },
    { name: "Gyarhwin Sharif (Ramzan)", date: "11 Ramzan", hm: 9, hd: 11, short: "9. Ramzan – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Ramzan – Gyarhwin Sharif (9. Ramzan)." },
    { name: "Ekiswin Sharif (Ramzan)", date: "21 Ramzan", hm: 9, hd: 21, short: "9. Ramzan – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Ramzan – Ekiswin Sharif (9. Ramzan)." },
    { name: "Urs Bayazid Bistami (kuch calendars)", date: "Ramzan", hm: 9, hd: 14, short: "9. Ramzan – Urs Bayazid Bistami (kuch calendars).", countries: "Bastam", type: "islamic", detail: "Urs Bayazid Bistami (kuch calendars) (9. Ramzan)." },
    { name: "Urs Bu Ali Shah Qalandar (local calendar)", date: "Ramzan", hm: 9, hd: 13, short: "9. Ramzan – Urs Bu Ali Shah Qalandar (local calendar).", countries: "Panipat", type: "islamic", detail: "Urs Bu Ali Shah Qalandar (local calendar) (9. Ramzan)." },

    // 10. SHAWWAL
    { name: "Eid-ul-Fitr", date: "1 Shawwal", hm: 10, hd: 1, short: "10. Shawwal – Eid-ul-Fitr.", countries: "Worldwide", type: "islamic", detail: "1 Shawwal – Eid-ul-Fitr (10. Shawwal)." },
    { name: "Shash Eid", date: "6 Shawwal", hm: 10, hd: 6, short: "10. Shawwal – Shash Eid.", countries: "Worldwide", type: "islamic", detail: "6 Shawwal – Shash Eid (10. Shawwal)." },
    { name: "Jannat-ul-Baqi ki yaad", date: "8 Shawwal", hm: 10, hd: 8, short: "10. Shawwal – Jannat-ul-Baqi ki yaad.", countries: "Worldwide", type: "islamic", detail: "8 Shawwal – Jannat-ul-Baqi ki yaad (10. Shawwal)." },
    { name: "Gyarhwin Sharif (Shawwal)", date: "11 Shawwal", hm: 10, hd: 11, short: "10. Shawwal – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Shawwal – Gyarhwin Sharif (10. Shawwal)." },
    { name: "Urs Amir Khusro (mashhoor riwayat)", date: "18 Shawwal", hm: 10, hd: 18, short: "10. Shawwal – Urs Amir Khusro (mashhoor riwayat).", countries: "Delhi", type: "islamic", detail: "18 Shawwal – Urs Amir Khusro (mashhoor riwayat) (10. Shawwal)." },
    { name: "Ekiswin Sharif (Shawwal)", date: "21 Shawwal", hm: 10, hd: 21, short: "10. Shawwal – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Shawwal – Ekiswin Sharif (10. Shawwal)." },
    { name: "Shahadat Imam Jafar Sadiq (riwayat)", date: "25 Shawwal", hm: 10, hd: 25, short: "10. Shawwal – Shahadat Imam Jafar Sadiq (riwayat).", countries: "Worldwide", type: "islamic", detail: "25 Shawwal – Shahadat Imam Jafar Sadiq (riwayat) (10. Shawwal)." },
    { name: "Urs Ibrahim Adham (kuch calendars)", date: "Shawwal", hm: 10, hd: 12, short: "10. Shawwal – Urs Ibrahim Adham (kuch calendars).", countries: "Worldwide", type: "islamic", detail: "Urs Ibrahim Adham (kuch calendars) (10. Shawwal)." },
    { name: "Urs Khwaja Usman Harooni (local calendar)", date: "Shawwal", hm: 10, hd: 15, short: "10. Shawwal – Urs Khwaja Usman Harooni (local calendar).", countries: "Ajmer / Local", type: "islamic", detail: "Urs Khwaja Usman Harooni (local calendar) (10. Shawwal)." },

    // 11. ZIL-QADAH
    { name: "Wiladat Imam Ali Raza (riwayat)", date: "11 Zil-Qadah", hm: 11, hd: 11, short: "11. Zil-Qadah – Wiladat Imam Ali Raza (riwayat).", countries: "Worldwide", type: "islamic", detail: "11 Zil-Qadah – Wiladat Imam Ali Raza (riwayat) (11. Zil-Qadah)." },
    { name: "Dahw-ul-Arz (kuch riwayat)", date: "25 Zil-Qadah", hm: 11, hd: 25, short: "11. Zil-Qadah – Dahw-ul-Arz (kuch riwayat).", countries: "Worldwide", type: "islamic", detail: "25 Zil-Qadah – Dahw-ul-Arz (kuch riwayat) (11. Zil-Qadah)." },
    { name: "Shahadat Imam Muhammad Taqi (riwayat)", date: "29 Zil-Qadah", hm: 11, hd: 29, short: "11. Zil-Qadah – Shahadat Imam Muhammad Taqi (riwayat).", countries: "Worldwide", type: "islamic", detail: "29 Zil-Qadah – Shahadat Imam Muhammad Taqi (riwayat) (11. Zil-Qadah)." },
    { name: "Gyarhwin Sharif (Zil-Qadah)", date: "11 Zil-Qadah", hm: 11, hd: 11, short: "11. Zil-Qadah – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Zil-Qadah – Gyarhwin Sharif (11. Zil-Qadah)." },
    { name: "Urs Khwaja Bande Nawaz (16 Zil-Qadah)", date: "16 Zil-Qadah", hm: 11, hd: 16, short: "11. Zil-Qadah – Urs Khwaja Bande Nawaz (kuch calendars; mashhoor tareekh 16 Zil-Qadah).", countries: "Gulbarga", type: "islamic", detail: "16 Zil-Qadah – Urs Khwaja Bande Nawaz (kuch calendars; mashhoor tareekh 16 Zil-Qadah) (11. Zil-Qadah)." },
    { name: "Ekiswin Sharif (Zil-Qadah)", date: "21 Zil-Qadah", hm: 11, hd: 21, short: "11. Zil-Qadah – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Zil-Qadah – Ekiswin Sharif (11. Zil-Qadah)." },
    { name: "Urs Shah Fazlullah (Kalpi, local calendar)", date: "Zil-Qadah", hm: 11, hd: 19, short: "11. Zil-Qadah – Urs Shah Fazlullah (Kalpi, local calendar).", countries: "Kalpi", type: "islamic", detail: "Urs Shah Fazlullah (Kalpi, local calendar) (11. Zil-Qadah)." },
    { name: "Urs Shah Muhammad Shah Bhikari (Kakori, local calendar)", date: "Zil-Qadah", hm: 11, hd: 22, short: "11. Zil-Qadah – Urs Shah Muhammad Shah Bhikari (Kakori, local calendar).", countries: "Kakori", type: "islamic", detail: "Urs Shah Muhammad Shah Bhikari (Kakori, local calendar) (11. Zil-Qadah)." },

    // 12. ZIL-HIJJAH
    { name: "Ashra-e-Zil-Hijjah ka aaghaz", date: "1 Zil-Hijjah", hm: 12, hd: 1, short: "12. Zil-Hijjah – Ashra-e-Zil-Hijjah ka aaghaz.", countries: "Worldwide", type: "islamic", detail: "1 Zil-Hijjah – Ashra-e-Zil-Hijjah ka aaghaz (12. Zil-Hijjah)." },
    { name: "Shahadat Imam Muhammad Baqir (riwayat)", date: "7 Zil-Hijjah", hm: 12, hd: 7, short: "12. Zil-Hijjah – Shahadat Imam Muhammad Baqir (riwayat).", countries: "Worldwide", type: "islamic", detail: "7 Zil-Hijjah – Shahadat Imam Muhammad Baqir (riwayat) (12. Zil-Hijjah)." },
    { name: "Yaum-e-Tarwiyah", date: "8 Zil-Hijjah", hm: 12, hd: 8, short: "12. Zil-Hijjah – Yaum-e-Tarwiyah.", countries: "Worldwide", type: "islamic", detail: "8 Zil-Hijjah – Yaum-e-Tarwiyah (12. Zil-Hijjah)." },
    { name: "Yaum-e-Arafah", date: "9 Zil-Hijjah", hm: 12, hd: 9, short: "12. Zil-Hijjah – Yaum-e-Arafah.", countries: "Worldwide", type: "islamic", detail: "9 Zil-Hijjah – Yaum-e-Arafah (12. Zil-Hijjah)." },
    { name: "Eid-ul-Adha", date: "10 Zil-Hijjah", hm: 12, hd: 10, short: "12. Zil-Hijjah – Eid-ul-Adha.", countries: "Worldwide", type: "islamic", detail: "10 Zil-Hijjah – Eid-ul-Adha (12. Zil-Hijjah)." },
    { name: "Ayyam-e-Tashreeq", date: "11–13 Zil-Hijjah", hm: 12, hd: 11, short: "12. Zil-Hijjah – Ayyam-e-Tashreeq.", countries: "Worldwide", type: "islamic", detail: "11–13 Zil-Hijjah – Ayyam-e-Tashreeq (12. Zil-Hijjah)." },
    { name: "Eid-e-Ghadir (kuch riwayaton mein)", date: "18 Zil-Hijjah", hm: 12, hd: 18, short: "12. Zil-Hijjah – Eid-e-Ghadir (kuch riwayaton mein).", countries: "Worldwide", type: "islamic", detail: "18 Zil-Hijjah – Eid-e-Ghadir (kuch riwayaton mein) (12. Zil-Hijjah)." },
    { name: "Waqia-e-Mubahala", date: "24 Zil-Hijjah", hm: 12, hd: 24, short: "12. Zil-Hijjah – Waqia-e-Mubahala.", countries: "Worldwide", type: "islamic", detail: "24 Zil-Hijjah – Waqia-e-Mubahala (12. Zil-Hijjah)." },
    { name: "Gyarhwin Sharif (Zil-Hijjah)", date: "11 Zil-Hijjah", hm: 12, hd: 11, short: "12. Zil-Hijjah – Gyarhwin Sharif.", countries: "Worldwide", type: "islamic", detail: "11 Zil-Hijjah – Gyarhwin Sharif (12. Zil-Hijjah)." },
    { name: "Ekiswin Sharif (Zil-Hijjah)", date: "21 Zil-Hijjah", hm: 12, hd: 21, short: "12. Zil-Hijjah – Ekiswin Sharif.", countries: "Worldwide", type: "islamic", detail: "21 Zil-Hijjah – Ekiswin Sharif (12. Zil-Hijjah)." },
    { name: "Urs Sadruddin Arif (Multan, local calendar)", date: "Zil-Hijjah", hm: 12, hd: 15, short: "12. Zil-Hijjah – Urs Sadruddin Arif (Multan, local calendar).", countries: "Multan", type: "islamic", detail: "Urs Sadruddin Arif (Multan, local calendar) (12. Zil-Hijjah)." }
  ];

  var hinduHolidays = [
    // 1. Chaitra Maas
    { name: "Chaitra Navratri", date: "Chaitra Maas (Chaitra Shukla Pratipada–Navami)", hm: 1, hd: 1, short: "Chaitra Maas – Maa Shakti ke nau din ka vrat aur upasana.", countries: "India, Nepal", type: "hindu", detail: "Chaitra Navratri Chaitra Maas mein Maa Durga ke nau swaroopon ki puja, vrat aur kalash sthapana ke saath manayi jaati hai." },
    { name: "Gudi Padwa", date: "Chaitra Maas (Chaitra Shukla Pratipada)", hm: 1, hd: 1, short: "Chaitra Maas – Marathi aur Konkani nav varsh ka utsav.", countries: "Maharashtra, Goa", type: "hindu", detail: "Gudi Padwa Chaitra Shukla Pratipada ko manaya jaata hai, jisme ghar ke bahar gudi khadi karke naye saal ka swagat hota hai." },
    { name: "Ugadi", date: "Chaitra Maas (Chaitra Shukla Pratipada)", hm: 1, hd: 1, short: "Chaitra Maas – Telugu aur Kannada nav varsh parv.", countries: "Andhra Pradesh, Telangana, Karnataka", type: "hindu", detail: "Ugadi Chaitra Maas mein manaya jaane waala naya saal hai jisme ugadi pachadi aur parivarik puja hoti hai." },
    { name: "Hindu Nav Varsh", date: "Chaitra Maas (Chaitra Shukla Pratipada)", hm: 1, hd: 1, short: "Chaitra Maas – Vikram Samvat aur Hindu naye saal ki shuruaat.", countries: "India, Nepal", type: "hindu", detail: "Hindu Nav Varsh Chaitra Shukla Pratipada se aarambh hota hai aur prakruti, panchang aur naye sankalp se juda hai." },
    { name: "Matsya Jayanti", date: "Chaitra Maas (Chaitra Shukla Tritiya)", hm: 1, hd: 3, short: "Chaitra Maas – Bhagwan Vishnu ke Matsya avatar ki jayanti.", countries: "India", type: "hindu", detail: "Matsya Jayanti Chaitra Shukla Tritiya ko manayi jaati hai jo Bhagwan Vishnu ke Matsya avatar ki smriti mein hai." },
    { name: "Gangaur", date: "Chaitra Maas (Chaitra Shukla Tritiya)", hm: 1, hd: 3, short: "Chaitra Maas – Shiv-Parvati (Isar-Gauri) ka paramparik parv.", countries: "Rajasthan, Madhya Pradesh", type: "hindu", detail: "Gangaur Rajasthan aur aas-paas ke kshetron mein manaya jaane waala mahatvapurna parv hai jo sukh-samriddhi aur damapatya sukha se juda hai." },
    { name: "Ram Navami", date: "Chaitra Maas (Chaitra Shukla Navami)", hm: 1, hd: 9, short: "Chaitra Maas – Maryada Purushottam Bhagwan Ram ka janmotsav.", countries: "India, Nepal", type: "hindu", detail: "Ram Navami Chaitra Shukla Navami ko Bhagwan Shri Ram ke janmotsav ke roop mein bhakti, bhajan aur katha ke saath manayi jaati hai." },
    { name: "Kamada Ekadashi", date: "Chaitra Maas (Chaitra Shukla Ekadashi)", hm: 1, hd: 11, short: "Chaitra Maas – Bhagwan Vishnu ko samarpit pavitra vrat.", countries: "India", type: "hindu", detail: "Kamada Ekadashi Chaitra Shukla paksha ki ekadashi ko aati hai, jisme upvas aur Vishnu sahasranama ya puja ki jaati hai." },
    { name: "Hanuman Jayanti", date: "Chaitra Maas (Chaitra Purnima)", hm: 1, hd: 15, short: "Chaitra Maas – Sankatmochan Shri Hanuman ji ka janmotsav.", countries: "India, Nepal", type: "hindu", detail: "Hanuman Jayanti Chaitra Purnima ko manayi jaati hai aur mandiron mein Hanuman Chalisa, sundarkand, bhog aur prasad ka aayojan hota hai." },
    { name: "Mahavir Jayanti", date: "Chaitra Maas (Chaitra Trayodashi)", hm: 1, hd: 13, short: "Chaitra Maas – Bhagwan Mahavir ki jayanti (Jain parampara).", countries: "India", type: "hindu", detail: "Mahavir Jayanti ahimsa, satya aur aparigrah ke sandesh ke saath manayi jaati hai." },
    { name: "Sheetala Ashtami", date: "Chaitra Maas (Chaitra Krishna Ashtami)", hm: 1, hd: 8, short: "Chaitra Maas – Mata Sheetala ki puja aur basoda parampara.", countries: "North India", type: "hindu", detail: "Sheetala Ashtami par Mata Sheetala ki upasana aur taaza/sheetal bhog ki parampara nibhayi jaati hai." },
    { name: "Chaitra Purnima", date: "Chaitra Maas (Chaitra Purnima)", hm: 1, hd: 15, short: "Chaitra Maas – Purnima snan, daan aur satyanarayan puja.", countries: "India", type: "hindu", detail: "Chaitra Purnima par pavitra nadiyon mein snan, daan-punya aur vrat-katha ki parampara maani jaati hai." },

    // 2. Vaishakh Maas
    { name: "Akshaya Tritiya", date: "Vaishakh Maas (Vaishakh Shukla Tritiya)", hm: 2, hd: 3, short: "Vaishakh Maas – Shubh karyon, daan aur samriddhi ka din.", countries: "India", type: "hindu", detail: "Akshaya Tritiya Vaishakh Shukla Tritiya ko aati hai aur ise shubh kaam, daan, puja aur naye aarambh ke liye pavitra maana jaata hai." },
    { name: "Parshuram Jayanti", date: "Vaishakh Maas (Vaishakh Shukla Tritiya)", hm: 2, hd: 3, short: "Vaishakh Maas – Bhagwan Parshuram ji ki jayanti.", countries: "India", type: "hindu", detail: "Parshuram Jayanti Bhagwan Parshuram ke janmotsav ke roop mein poore desh mein shraddha ke saath manayi jaati hai." },
    { name: "Sita Navami", date: "Vaishakh Maas (Vaishakh Shukla Navami)", hm: 2, hd: 9, short: "Vaishakh Maas – Mata Sita ka prakatya / janmotsav.", countries: "India, Nepal", type: "hindu", detail: "Sita Navami Vaishakh Shukla Navami ko Mata Sita ki pavitrata, tyag aur bhakti ki smriti mein manayi jaati hai." },
    { name: "Ganga Saptami", date: "Vaishakh Maas (Vaishakh Shukla Saptami)", hm: 2, hd: 7, short: "Vaishakh Maas – Maa Ganga ke punah avatar ki tithi.", countries: "India", type: "hindu", detail: "Ganga Saptami Vaishakh Shukla Saptami ko Maa Ganga ke pujan aur snan-daan ke saath manayi jaati hai." },
    { name: "Mohini Ekadashi", date: "Vaishakh Maas (Vaishakh Shukla Ekadashi)", hm: 2, hd: 11, short: "Vaishakh Maas – Bhagwan Vishnu ko samarpit ekadashi vrat.", countries: "India", type: "hindu", detail: "Mohini Ekadashi Vaishakh maas mein aati hai aur bhakt is din vrat, kirtan aur daan-dharma karte hain." },
    { name: "Narasimha Jayanti", date: "Vaishakh Maas (Vaishakh Shukla Chaturdashi)", hm: 2, hd: 14, short: "Vaishakh Maas – Bhagwan Narasimha avatar ki jayanti.", countries: "India", type: "hindu", detail: "Narasimha Jayanti Vaishakh Shukla Chaturdashi ko bhakt Prahlad ki raksha aur dharm ki sthapana ki smriti mein manayi jaati hai." },
    { name: "Buddha Purnima", date: "Vaishakh Maas (Vaishakh Purnima)", hm: 2, hd: 15, short: "Vaishakh Maas – Bhagwan Buddha ki jayanti (Bauddh parampara).", countries: "India, Asia", type: "hindu", detail: "Buddha Purnima karuna, shanti aur gyan ke marg ko yaad karte hue manayi jaati hai." },
    { name: "Vaishakh Purnima", date: "Vaishakh Maas (Vaishakh Purnima)", hm: 2, hd: 15, short: "Vaishakh Maas – Purnima snan, jal-daan aur puja.", countries: "India", type: "hindu", detail: "Vaishakh Purnima garmi ke mausam mein jal-daan, pankha/chhatri daan aur pavitra snan ke liye khaas maani jaati hai." },
    { name: "Badrinath Dham Kapat Opening", date: "Vaishakh Maas (Akshaya Tritiya / Vaishakh)", hm: 2, hd: 3, short: "Vaishakh Maas – Uttarakhand ke Badrinath Dham ke kapat khulne ka aayojan.", countries: "Uttarakhand, India", type: "hindu", detail: "Badrinath Dham ke kapat Vaishakh maas mein shubh muhurat aur vedic mantron ke beech shraddhaluon ke liye khole jaate hain." },

    // 3. Jyeshtha Maas
    { name: "Ganga Dussehra", date: "Jyeshtha Maas (Jyeshtha Shukla Dashami)", hm: 3, hd: 10, short: "Jyeshtha Maas – Maa Ganga ke dharti par avtaran ka parv.", countries: "India", type: "hindu", detail: "Ganga Dussehra Jyeshtha Shukla Dashami ko manaya jaata hai, jisme Ganga snan, aarti aur daan ka vishesh mahatva hai." },
    { name: "Nirjala Ekadashi", date: "Jyeshtha Maas (Jyeshtha Shukla Ekadashi)", hm: 3, hd: 11, short: "Jyeshtha Maas – Bina jal ke kiya jaane waala kathor ekadashi vrat.", countries: "India", type: "hindu", detail: "Nirjala Ekadashi Jyeshtha maas mein aati hai aur is din sanyam, bhakti aur jal-daan ki vishesh parampara hai." },
    { name: "Vat Savitri Vrat", date: "Jyeshtha Maas (Jyeshtha Krishna Amavasya)", hm: 3, hd: 30, short: "Jyeshtha Maas – Vat vriksha ki puja aur sukh-samriddhi ka vrat.", countries: "India", type: "hindu", detail: "Vat Savitri Vrat mein bargad (vat) vriksha ki parikrama aur puja karke parivar ki sukhi zindagi ki kamna ki jaati hai." },
    { name: "Shani Jayanti", date: "Jyeshtha Maas (Jyeshtha Krishna Amavasya)", hm: 3, hd: 30, short: "Jyeshtha Maas – Shani dev ki jayanti aur puja.", countries: "India", type: "hindu", detail: "Shani Jayanti Jyeshtha Amavasya ko manayi jaati hai aur mandiron mein tail-deepak, til aur daan ka aayojan hota hai." },
    { name: "Apara Ekadashi", date: "Jyeshtha Maas (Jyeshtha Krishna Ekadashi)", hm: 3, hd: 11, short: "Jyeshtha Maas – Krishna paksha ki ekadashi vrat.", countries: "India", type: "hindu", detail: "Apara Ekadashi Jyeshtha Krishna paksha ki ekadashi ko aati hai, jisme Bhagwan Vishnu ki upasana ki jaati hai." },
    { name: "Yogini Ekadashi", date: "Ashadha Maas (Ashadha Krishna Ekadashi)", hm: 3, hd: 26, short: "Ashadha Krishna Ekadashi – Vrat aur dhyan ka pavitra din.", countries: "India", type: "hindu", detail: "Yogini Ekadashi par bhakt upvas, puja-path aur dhyan ke zariye apni bhakti ko dridh karte hain." },
    { name: "Jyeshtha Purnima", date: "Jyeshtha Maas (Jyeshtha Purnima)", hm: 3, hd: 15, short: "Jyeshtha Maas – Vat purnima vrat aur purnima snan.", countries: "India", type: "hindu", detail: "Jyeshtha Purnima par pavitra snan, daan aur satyanarayan katha ka aayojan kiya jaata hai." },
    { name: "Kabir Jayanti", date: "Jyeshtha Maas (Jyeshtha Purnima)", hm: 3, hd: 15, short: "Jyeshtha Maas – Sant Kabir Das ji ki jayanti.", countries: "India", type: "hindu", detail: "Kabir Jayanti Sant Kabir ke dohon, samta aur satya ke sandesh ko yaad karte hue manayi jaati hai." },
    { name: "Sheetala Mata Mela", date: "Jyeshtha / Ashadha Maas", hm: 3, hd: 20, short: "Sthaniya parampara ke anusaar Sheetala Mata ka mela.", countries: "North India", type: "hindu", detail: "Sheetala Mata Mela kshetra vishesh ki parampara ke anusaar shraddhaluon ke darshan aur bhakti ke saath aayojit hota hai." },

    // 4. Ashadha Maas
    { name: "Jagannath Rath Yatra", date: "Ashadha Maas (Ashadha Shukla Dwitiya)", hm: 4, hd: 2, short: "Ashadha Maas – Puri ki prasiddh Bhagwan Jagannath Rath Yatra.", countries: "Odisha, India", type: "hindu", detail: "Jagannath Rath Yatra Ashadha Shukla Dwitiya ko Puri mein Bhagwan Jagannath, Balabhadra aur Subhadra ji ke rathon ke saath nikalne waala maha-utsav hai." },
    { name: "Devshayani Ekadashi", date: "Ashadha Maas (Ashadha Shukla Ekadashi)", hm: 4, hd: 11, short: "Ashadha Maas – Chaturmas ka aarambh aur Vishnu shayan tithi.", countries: "India", type: "hindu", detail: "Devshayani Ekadashi Ashadha Shukla Ekadashi ko aati hai aur iske saath hi Chaturmas ki avadhi shuru hoti hai." },
    { name: "Ashadhi Ekadashi", date: "Ashadha Maas (Ashadha Shukla Ekadashi)", hm: 4, hd: 11, short: "Ashadha Maas – Maharashtra aur Pandharpur ki pavitra ekadashi.", countries: "Maharashtra, India", type: "hindu", detail: "Ashadhi Ekadashi Varkari sampraday aur Pandharpur Wari ke liye atyant mahatvapurna din hai." },
    { name: "Guru Purnima", date: "Ashadha Maas (Ashadha Purnima)", hm: 4, hd: 15, short: "Ashadha Maas – Guruon ke samman aur puja ka pavitra din.", countries: "India, Nepal", type: "hindu", detail: "Guru Purnima Ashadha Purnima ko guruon, shikshakon aur margdarshakon ke prati kritagyata prakat karne ke liye manayi jaati hai." },
    { name: "Vyas Purnima", date: "Ashadha Maas (Ashadha Purnima)", hm: 4, hd: 15, short: "Ashadha Maas – Maharshi Ved Vyas ji ki jayanti.", countries: "India, Nepal", type: "hindu", detail: "Vyas Purnima Vedon aur puranon ke rachayita Maharshi Ved Vyas ki smriti mein manayi jaati hai." },
    { name: "Gupt Navratri", date: "Ashadha Maas (Ashadha Shukla Paksha)", hm: 4, hd: 1, short: "Ashadha Maas – Gupt sadhna aur shakti upasana ke 9 din.", countries: "India", type: "hindu", detail: "Gupt Navratri Ashadha Shukla paksha mein sadhkon aur bhakton dwara gupt roop se shakti ki aradhana ke liye manayi jaati hai." },
    { name: "Chaturmas Aarambh", date: "Ashadha Maas (Devshayani Ekadashi)", hm: 4, hd: 11, short: "Ashadha Maas – Char mahine ke sanyam, vrat aur niyam ki shuruaat.", countries: "India", type: "hindu", detail: "Chaturmas Aarambh par bhakt aahar-niyam, satsang, parikrama aur dharmik anusthanon ka sankalp lete hain." },
    { name: "Bonalu Festival", date: "Ashadha Maas (Telangana parampara)", hm: 4, hd: 18, short: "Telangana ka paramparik Mahakali / Bonalu utsav.", countries: "Telangana, India", type: "hindu", detail: "Bonalu Festival Telangana mein devi maata ko bhog arpit karne aur sukh-shanti ki prarthana ka lok-utsav hai." },
    { name: "Hemis Festival", date: "Ashadha Maas (Ladakh parampara)", hm: 4, hd: 22, short: "Ladakh ke Hemis monastery mein aayojit sanskritik utsav.", countries: "Ladakh, India", type: "hindu", detail: "Hemis Festival Ladakh ki sanskritik virasat, paramparik nritya aur samuhik utsav ko darshata hai." },
    { name: "Pandharpur Wari", date: "Ashadha Maas (Ashadhi Ekadashi tak)", hm: 4, hd: 11, short: "Maharashtra ki prasiddh pad-yatra (Wari) parampara.", countries: "Maharashtra, India", type: "hindu", detail: "Pandharpur Wari mein lakhs varkari santon ki padukaon ke saath bhajan-kirtan karte hue Pandharpur pahunchte hain." },

    // 5. Shravan / Sawan Maas
    { name: "Sawan Somwar", date: "Shravan Maas (Har Somwar)", hm: 5, hd: 1, short: "Shravan Maas – Bhagwan Shiv ko samarpit pavitra somwar vrat.", countries: "India, Nepal", type: "hindu", detail: "Sawan Somwar par bhakt jalabhishek, belpatra, dhatura aur Shiv puja karke vrat aur aradhana karte hain." },
    { name: "Hariyali Teej", date: "Shravan Maas (Shravan Shukla Tritiya)", hm: 5, hd: 3, short: "Shravan Maas – Hariyali, jhoolon aur Shiv-Parvati puja ka tyohar.", countries: "North India", type: "hindu", detail: "Hariyali Teej varsha ritu ki hariyali ke beech manaya jaata hai, jisme jhoole, geet aur puja hoti hai." },
    { name: "Nag Panchami", date: "Shravan Maas (Shravan Shukla Panchami)", hm: 5, hd: 5, short: "Shravan Maas – Nag devta ki puja aur prakriti samman ka parv.", countries: "India, Nepal", type: "hindu", detail: "Nag Panchami Shravan Shukla Panchami ko manayi jaati hai aur mandiron mein nag devta ki upasana ki jaati hai." },
    { name: "Putrada Ekadashi", date: "Shravan Maas (Shravan Shukla Ekadashi)", hm: 5, hd: 11, short: "Shravan Maas – Santan sukha aur bhakti ke liye ekadashi vrat.", countries: "India", type: "hindu", detail: "Shravan Putrada Ekadashi par bhakt vrat aur Bhagwan Vishnu ki puja karke parivar ki khushhali ki dua karte hain." },
    { name: "Raksha Bandhan", date: "Shravan Maas (Shravan Purnima)", hm: 5, hd: 15, short: "Shravan Purnima – Bhai-behen ke sneh aur raksha ka tyohar.", countries: "India, Nepal", type: "hindu", detail: "Raksha Bandhan Shravan Purnima ko manaya jaata hai, jisme rakhi bandhkar sneh aur suraksha ka bhaav vyakt hota hai." },
    { name: "Narali Purnima", date: "Shravan Maas (Shravan Purnima)", hm: 5, hd: 15, short: "Shravan Purnima – Tatwarthi kshetron mein nariyal arpan ka parv.", countries: "Maharashtra, Coastal India", type: "hindu", detail: "Narali Purnima par samudra aur jal-sroton ko nariyal arpit karke surakshit yatra aur achhi aajeewika ki kamna ki jaati hai." },
    { name: "Kajari Teej", date: "Bhadrapada Maas (Bhadrapada Krishna Tritiya)", hm: 5, hd: 18, short: "Kajari geeton aur paramparik puja se juda Teej parv.", countries: "North India", type: "hindu", detail: "Kajari Teej par mahilayein kajari geet gaati hain aur paramparik shringar-puja ke saath tyohar manati hain." },
    { name: "Jhulan Yatra", date: "Shravan Maas (Shravan Shukla Ekadashi–Purnima)", hm: 5, hd: 12, short: "Shravan Maas – Radha-Krishna jhulan utsav.", countries: "Braj / India", type: "hindu", detail: "Jhulan Yatra Shravan maas mein mandiron mein sajaye gaye jhoolon aur bhajan-kirtan ke saath manayi jaati hai." },
    { name: "Kanwar Yatra", date: "Shravan Maas", hm: 5, hd: 7, short: "Shravan Maas – Shiv bhakton ki pavitra jal-yatra.", countries: "North India", type: "hindu", detail: "Kanwar Yatra mein Kanwariye pavitra nadiyon se jal laakar Shiv mandiron mein abhishek karte hain." },
    { name: "Shravan Shivratri", date: "Shravan Maas (Shravan Krishna Chaturdashi)", hm: 5, hd: 29, short: "Shravan Maas – Masik aur Shravan Shivratri ka mahatva.", countries: "India, Nepal", type: "hindu", detail: "Shravan Shivratri par Shiv bhakt upvas, jalabhishek aur raatri jagran-puja karte hain." },

    // 6. Bhadrapada / Bhado Maas
    { name: "Krishna Janmashtami", date: "Bhadrapada Maas (Bhadrapada Krishna Ashtami)", hm: 6, hd: 23, short: "Bhadrapada Maas – Bhagwan Shri Krishna ka janmotsav.", countries: "India, Nepal", type: "hindu", detail: "Krishna Janmashtami Bhadrapada Krishna Ashtami ki ardharatri ko Bhagwan Shri Krishna ke janmotsav ke roop mein bhakti aur jhankiyon ke saath manayi jaati hai." },
    { name: "Dahi Handi", date: "Bhadrapada Maas (Janmashtami ke agle din / utsav)", hm: 6, hd: 24, short: "Bhadrapada Maas – Bal Krishna ki leelaon se juda utsav.", countries: "Maharashtra, India", type: "hindu", detail: "Dahi Handi samuhik sahyog aur utsah ke saath manaya jaane waala janmashtami se juda paramparik khel-utsav hai." },
    { name: "Nandotsav", date: "Bhadrapada Maas (Bhadrapada Krishna Navami)", hm: 6, hd: 24, short: "Bhadrapada Maas – Nand baba ke ghar anand aur badhai utsav.", countries: "Braj / India", type: "hindu", detail: "Nandotsav Shri Krishna janm ke baad ki khushi, bhajan, badhai geet aur prasad vitaran ke roop mein manaya jaata hai." },
    { name: "Radha Ashtami", date: "Bhadrapada Maas (Bhadrapada Shukla Ashtami)", hm: 6, hd: 8, short: "Bhadrapada Maas – Shri Radharani ka janmotsav.", countries: "Braj / India", type: "hindu", detail: "Radha Ashtami Bhadrapada Shukla Ashtami ko Barsana aur Braj mandiron mein vishesh puja aur utsav ke saath manayi jaati hai." },
    { name: "Hartalika Teej", date: "Bhadrapada Maas (Bhadrapada Shukla Tritiya)", hm: 6, hd: 3, short: "Bhadrapada Maas – Shiv-Parvati vrat aur puja ka parv.", countries: "North & Central India", type: "hindu", detail: "Hartalika Teej Bhadrapada Shukla Tritiya ko manayi jaati hai, jisme Shiv-Parvati ki puja aur vrat ka vidhan hai." },
    { name: "Ganesh Chaturthi", date: "Bhadrapada Maas (Bhadrapada Shukla Chaturthi)", hm: 6, hd: 4, short: "Bhadrapada Maas – Vignaharta Bhagwan Ganesh ka agaman.", countries: "India, Nepal", type: "hindu", detail: "Ganesh Chaturthi Bhadrapada Shukla Chaturthi ko shuru hoti hai aur ghar-pandalon mein Bhagwan Ganesh ki sthapana ki jaati hai." },
    { name: "Ganesh Utsav", date: "Bhadrapada Maas (Ganesh Chaturthi–Anant Chaturdashi)", hm: 6, hd: 4, short: "Bhadrapada Maas – Bahudivasiya Ganesh puja aur sanskritik aayojan.", countries: "Maharashtra, India", type: "hindu", detail: "Ganesh Utsav mein pratidin aarti, modak bhog, samuhik prarthana aur samajik aayojan hote hain." },
    { name: "Ganesh Visarjan", date: "Bhadrapada Maas (Anant Chaturdashi)", hm: 6, hd: 14, short: "Bhadrapada Maas – Ganesh utsav ka samapan aur visarjan yatra.", countries: "India", type: "hindu", detail: "Ganesh Visarjan par bhakt bhav-bhini vidaai aur aarti ke saath pratimaon ka visarjan karte hain." },
    { name: "Rishi Panchami", date: "Bhadrapada Maas (Bhadrapada Shukla Panchami)", hm: 6, hd: 5, short: "Bhadrapada Maas – Saptarishiyon ke samman ka pavitra din.", countries: "India", type: "hindu", detail: "Rishi Panchami par rishiyon ke gyan aur tapobal ko yaad karte hue snan aur puja ki jaati hai." },
    { name: "Balaram Jayanti", date: "Bhadrapada Maas (Bhadrapada Krishna Shashthi)", hm: 6, hd: 21, short: "Bhadrapada Maas – Dauji / Bhagwan Balaram ki jayanti.", countries: "India", type: "hindu", detail: "Balaram Jayanti haldhar Bhagwan Balaram ji ke janmotsav ke roop mein shraddha ke saath manayi jaati hai." },
    { name: "Parsva Ekadashi", date: "Bhadrapada Maas (Bhadrapada Shukla Ekadashi)", hm: 6, hd: 11, short: "Bhadrapada Maas – Parivartini / Parsva Ekadashi vrat.", countries: "India", type: "hindu", detail: "Parsva Ekadashi Bhadrapada Shukla Ekadashi ko aati hai aur bhakt vrat-puja karke dharmik path karte hain." },
    { name: "Anant Chaturdashi", date: "Bhadrapada Maas (Bhadrapada Shukla Chaturdashi)", hm: 6, hd: 14, short: "Bhadrapada Maas – Anant Bhagwan ki puja aur anant sutra.", countries: "India", type: "hindu", detail: "Anant Chaturdashi par anant roop ki upasana, anant sutra bandhan aur Ganesh visarjan hota hai." },
    { name: "Onam", date: "Bhadrapada / Chingam Maas", hm: 6, hd: 12, short: "Kerala ka prasiddh fasal aur sanskritik tyohar.", countries: "Kerala, India", type: "hindu", detail: "Onam pookalam, sadhya, vallamkali aur parivarik milan ke saath manaya jaane waala pramukh tyohar hai." },
    { name: "Vishwakarma Puja (kuch paramparaon mein)", date: "Bhadrapada / Kanya Sankranti", hm: 6, hd: 27, short: "Shilp, takneek aur kaushal ke devta Bhagwan Vishwakarma puja.", countries: "India", type: "hindu", detail: "Vishwakarma Puja mein auzaron, yantron, karkhanon aur kaushal ke prati samman vyakt kiya jaata hai." },

    // 7. Ashwin Maas
    { name: "Pitru Paksha", date: "Ashwin Maas (Bhadrapada Purnima–Ashwin Amavasya)", hm: 7, hd: 1, short: "Ashwin Maas – Pitro ko shraddha, tarpana aur daan arpan ke din.", countries: "India, Nepal", type: "hindu", detail: "Pitru Paksha mein purvajon ki smriti mein tarpana, shraddh aur zarooratmand bhojan-daan ki parampara nibhayi jaati hai." },
    { name: "Mahalaya Amavasya", date: "Ashwin Maas (Ashwin Krishna Amavasya)", hm: 7, hd: 15, short: "Ashwin Maas – Sarva pitru amavasya aur Navratri aagaman.", countries: "India", type: "hindu", detail: "Mahalaya Amavasya pitru paksha ke samapan aur Maa Durga ke aagaman ka sangam din hai." },
    { name: "Sharadiya Navratri", date: "Ashwin Maas (Ashwin Shukla Pratipada–Navami)", hm: 7, hd: 16, short: "Ashwin Maas – Maa Durga ke nau roopon ka maha-parv.", countries: "India, Nepal", type: "hindu", detail: "Sharadiya Navratri Ashwin Shukla paksha mein nau dinon tak garba, dandiya, katha aur shakti upasana ke saath manayi jaati hai." },
    { name: "Durga Puja", date: "Ashwin Maas (Ashwin Shukla Shashthi–Dashami)", hm: 7, hd: 21, short: "Ashwin Maas – Maa Durga ka bhavya utsav aur pandal darshan.", countries: "West Bengal, East & North India", type: "hindu", detail: "Durga Puja mein Maa Durga ki pratima sthapana, pushpanjali, sindoor khela aur sanskritik utsav manaya jaata hai." },
    { name: "Kalparambh", date: "Ashwin Maas (Shashthi)", hm: 7, hd: 21, short: "Ashwin Maas – Durga Puja ke mukhya charan ka aarambh.", countries: "East India", type: "hindu", detail: "Kalparambh se Durga Puja ke mukhya anusthan aur bodhon-puja ki shuruaat hoti hai." },
    { name: "Saraswati Puja", date: "Ashwin Maas (Maha Saptami / Ashtami)", hm: 7, hd: 22, short: "Ashwin Maas – Vidya aur gyan ki devi Maa Saraswati puja.", countries: "India", type: "hindu", detail: "Saraswati Puja mein pustakon, kalom aur gyan ke sadhano ka pujan karke vidya ki kamna ki jaati hai." },
    { name: "Durga Ashtami", date: "Ashwin Maas (Ashwin Shukla Ashtami)", hm: 7, hd: 23, short: "Ashwin Maas – Maha-Ashtami, sandhi puja aur kanya puja.", countries: "India, Nepal", type: "hindu", detail: "Durga Ashtami Navratri ki aathwin tithi ko aati hai, jisme kanya pujan aur vishesh aarti hoti hai." },
    { name: "Maha Navami", date: "Ashwin Maas (Ashwin Shukla Navami)", hm: 7, hd: 24, short: "Ashwin Maas – Navratri ka navam din aur havan-pujan.", countries: "India, Nepal", type: "hindu", detail: "Maha Navami par havan, bhog aur kanya pujan ke saath Navratri vrat ka samapan hota hai." },
    { name: "Vijayadashami", date: "Ashwin Maas (Ashwin Shukla Dashami)", hm: 7, hd: 25, short: "Ashwin Maas – Satya aur dharm ki vijay ka mahatvapurna din.", countries: "India, Nepal", type: "hindu", detail: "Vijayadashami Ashwin Shukla Dashami ko manayi jaati hai aur burai par achhai ki jeet ko yaad kiya jaata hai." },
    { name: "Dussehra", date: "Ashwin Maas (Ashwin Shukla Dashami)", hm: 7, hd: 25, short: "Ashwin Maas – Ramlila samapan aur melo ka utsav.", countries: "India, Nepal", type: "hindu", detail: "Dussehra poore desh mein utsah, mela aur dharmik paramparaon ke saath manaya jaane waala bada tyohar hai." },
    { name: "Kojagari Purnima", date: "Ashwin Maas (Ashwin Purnima)", hm: 7, hd: 30, short: "Ashwin Maas – Sharad purnima ki raat Maa Lakshmi upasana.", countries: "Odisha, Bengal, India", type: "hindu", detail: "Kojagari Purnima par chandni raat aur Maa Lakshmi ki puja ke saath sukh-samriddhi ki prarthana hoti hai." },
    { name: "Sharad Purnima", date: "Ashwin Maas (Ashwin Purnima)", hm: 7, hd: 30, short: "Ashwin Maas – Chandni raat aur kheer prasad ki parampara.", countries: "India, Nepal", type: "hindu", detail: "Sharad Purnima Ashwin Purnima ko aati hai, jisme chandni raat mein kheer rakhne aur prasad baantne ki parampara hai." },
    { name: "Valmiki Jayanti", date: "Ashwin Maas (Ashwin Purnima)", hm: 7, hd: 30, short: "Ashwin Maas – Adikavi Maharshi Valmiki ji ki jayanti.", countries: "India, Nepal", type: "hindu", detail: "Valmiki Jayanti Ramayan rachayita Maharshi Valmiki ke gyan aur aadarshon ko yaad karte hue manayi jaati hai." },
    { name: "Papankusha Ekadashi", date: "Ashwin Maas (Ashwin Shukla Ekadashi)", hm: 7, hd: 26, short: "Ashwin Maas – Shukla paksha ki ekadashi vrat.", countries: "India", type: "hindu", detail: "Papankusha Ekadashi Ashwin Shukla Ekadashi ko aati hai, jisme bhakt vrat aur Bhagwan Vishnu ki puja karte hain." },

    // 8. Kartik Maas
    { name: "Karwa Chauth", date: "Kartik Maas (Kartik Krishna Chaturthi)", hm: 8, hd: 19, short: "Kartik Maas – Chand darshan aur sukh-samriddhi ka vrat.", countries: "North India", type: "hindu", detail: "Karwa Chauth Kartik Krishna Chaturthi ko aata hai, jisme dinbhar vrat rakhkar raat ko chand arghya diya jaata hai." },
    { name: "Ahoi Ashtami", date: "Kartik Maas (Kartik Krishna Ashtami)", hm: 8, hd: 23, short: "Kartik Maas – Ahoi mata puja aur santan ki mangal kamna.", countries: "North India", type: "hindu", detail: "Ahoi Ashtami Kartik Krishna Ashtami ko manayi jaati hai aur bhakt Ahoi mata ki puja karke vrat rakhte hain." },
    { name: "Govatsa Dwadashi", date: "Kartik Maas (Kartik Krishna Dwadashi)", hm: 8, hd: 27, short: "Kartik Maas – Gau aur bachhde ki seva-puja ka din.", countries: "India", type: "hindu", detail: "Govatsa Dwadashi par gau-mata aur bachhde ke prati karuna aur puja ka bhav rakha jaata hai." },
    { name: "Dhanteras", date: "Kartik Maas (Kartik Krishna Trayodashi)", hm: 8, hd: 28, short: "Kartik Maas – Deepawali parv ki shubh shuruaat aur Dhanvantari puja.", countries: "India, Nepal", type: "hindu", detail: "Dhanteras Kartik Krishna Trayodashi ko aata hai, jisme bhagwan Dhanvantari aur Maa Lakshmi ki puja hoti hai." },
    { name: "Kali Chaudas", date: "Kartik Maas (Kartik Krishna Chaturdashi)", hm: 8, hd: 29, short: "Kartik Maas – Maa Kali ki upasana aur raksha ka din.", countries: "Gujarat, East India", type: "hindu", detail: "Kali Chaudas par Maa Kali ki puja aur nakaratmak urja se suraksha ki prarthana ki jaati hai." },
    { name: "Narak Chaturdashi", date: "Kartik Maas (Kartik Krishna Chaturdashi)", hm: 8, hd: 29, short: "Kartik Maas – Chhoti Diwali ke saath judi paramparik tithi.", countries: "India", type: "hindu", detail: "Narak Chaturdashi par subah abhyang snan aur sandhya mein deep jalakar tyohar ki taiyari ki jaati hai." },
    { name: "Chhoti Diwali", date: "Kartik Maas (Kartik Krishna Chaturdashi)", hm: 8, hd: 29, short: "Kartik Maas – Deepawali se ek din pehle deepotsav.", countries: "India, Nepal", type: "hindu", detail: "Chhoti Diwali par gharon aur mandiron mein deep jalaye jaate hain aur parivarik milan hota hai." },
    { name: "Deepawali", date: "Kartik Maas (Kartik Amavasya)", hm: 8, hd: 30, short: "Kartik Maas – Prakash, deep, mithai aur anand ka maha-parv.", countries: "India, Nepal", type: "hindu", detail: "Deepawali Kartik Amavasya ko manayi jaati hai, jisme deep jalakar roshni, khushi aur sahaard ka utsav hota hai." },
    { name: "Lakshmi Puja", date: "Kartik Maas (Deepawali sandhya)", hm: 8, hd: 30, short: "Kartik Maas – Dhan, vaibhav aur samriddhi ki devi puja.", countries: "India, Nepal", type: "hindu", detail: "Lakshmi Puja Deepawali ki sandhya ko ghar-vyapar mein sukh-samriddhi aur barkat ki kamna ke saath ki jaati hai." },
    { name: "Govardhan Puja", date: "Kartik Maas (Kartik Shukla Pratipada)", hm: 8, hd: 1, short: "Kartik Maas – Govardhan parvat aur Shri Krishna ki puja.", countries: "North India, Braj", type: "hindu", detail: "Govardhan Puja Kartik Shukla Pratipada ko manayi jaati hai, jisme prakriti aur Shri Krishna ke prati kritagyata vyakt hoti hai." },
    { name: "Annakut", date: "Kartik Maas (Kartik Shukla Pratipada)", hm: 8, hd: 1, short: "Kartik Maas – Mandiron mein chhappan bhog / ann-koot mahotsav.", countries: "India", type: "hindu", detail: "Annakut mahotsav mein mandiron mein vividh vyanjanon ka bhog lagakar bhakton mein prasad baanta jaata hai." },
    { name: "Bhai Dooj", date: "Kartik Maas (Kartik Shukla Dwitiya)", hm: 8, hd: 2, short: "Kartik Maas – Bhai-behen ke rishte aur sneh ka parv.", countries: "India, Nepal", type: "hindu", detail: "Bhai Dooj Kartik Shukla Dwitiya ko aata hai, jisme tilak aur sneh ke saath bhai-behen ka parv manaya jaata hai." },
    { name: "Chhath Puja", date: "Kartik Maas (Kartik Shukla Chaturthi–Shashthi)", hm: 8, hd: 6, short: "Kartik Maas – Surya dev aur Chhathi maiya ki pavitra upasana.", countries: "Bihar, Jharkhand, Eastern UP, Nepal", type: "hindu", detail: "Chhath Puja mein ugte aur doobte surya ko arghya dekar parivar aur samaj ke swasthya-samriddhi ki prarthana ki jaati hai." },
    { name: "Gopashtami", date: "Kartik Maas (Kartik Shukla Ashtami)", hm: 8, hd: 8, short: "Kartik Maas – Gau mata aur Krishna-Balaram ki puja.", countries: "India", type: "hindu", detail: "Gopashtami Kartik Shukla Ashtami ko aati hai, jisme gau-seva aur puja ka vishesh mahatva hai." },
    { name: "Dev Uthani Ekadashi", date: "Kartik Maas (Kartik Shukla Ekadashi)", hm: 8, hd: 11, short: "Kartik Maas – Chaturmas samapan aur Dev-uthan tithi.", countries: "India", type: "hindu", detail: "Dev Uthani Ekadashi Kartik Shukla Ekadashi ko aati hai aur iske saath shubh-mangal karyon ki ritu aage badhti hai." },
    { name: "Tulsi Vivah", date: "Kartik Maas (Kartik Shukla Ekadashi–Dwadashi)", hm: 8, hd: 12, short: "Kartik Maas – Pavitrata ki pratik Tulsi mata ka utsav.", countries: "India", type: "hindu", detail: "Tulsi Vivah gharon aur mandiron mein bhakti geeton, deep-daan aur puja ke saath manaya jaata hai." },
    { name: "Kartik Purnima", date: "Kartik Maas (Kartik Purnima)", hm: 8, hd: 15, short: "Kartik Maas – Kartik snan samapan aur deep-daan ka din.", countries: "India", type: "hindu", detail: "Kartik Purnima par nadi snan, deep-daan aur dharmik melo ka aayojan hota hai." },
    { name: "Dev Deepawali", date: "Kartik Maas (Kartik Purnima)", hm: 8, hd: 15, short: "Kartik Maas – Ghaton aur mandiron par lakho deep jalane ka utsav.", countries: "Varanasi / India", type: "hindu", detail: "Dev Deepawali Kartik Purnima ko aati hai, jisme nadi ghaton aur mandiron ko deepakon se roshan kiya jaata hai." },
    { name: "Pushkar Mela", date: "Kartik Maas (Kartik Shukla Ashtami–Purnima)", hm: 8, hd: 14, short: "Pushkar mein aayojit prasiddh dharmik aur sanskritik mela.", countries: "Rajasthan, India", type: "hindu", detail: "Pushkar Mela Kartik maas mein Pushkar sarovar snan, bhajan aur sanskritik melo ke liye prasiddh hai." },
    { name: "Guru Nanak Jayanti", date: "Kartik Maas (Kartik Purnima)", hm: 8, hd: 15, short: "Kartik Maas – Guru Nanak Dev ji ka prakash parv (Sikh parampara).", countries: "India, Worldwide", type: "hindu", detail: "Guru Nanak Jayanti prabhat pheri, kirtan aur langar seva ke saath manayi jaati hai." },
    { name: "Tripurari Purnima", date: "Kartik Maas (Kartik Purnima)", hm: 8, hd: 15, short: "Kartik Maas – Bhagwan Shiv ki Tripurari roop mein upasana.", countries: "India", type: "hindu", detail: "Tripurari Purnima Kartik Purnima ko aati hai aur Shiv mandiron mein vishesh puja-archana ki jaati hai." },

    // 9. Margashirsha / Agahan Maas
    { name: "Kalabhairav Jayanti", date: "Margashirsha Maas (Margashirsha Krishna Ashtami)", hm: 9, hd: 23, short: "Margashirsha Maas – Kalashtami aur Bhagwan Kalabhairav puja.", countries: "India, Nepal", type: "hindu", detail: "Kalabhairav Jayanti Margashirsha Krishna Ashtami ko manayi jaati hai aur mandiron mein vishesh puja-path hota hai." },
    { name: "Utpanna Ekadashi", date: "Margashirsha Maas (Margashirsha Krishna Ekadashi)", hm: 9, hd: 26, short: "Margashirsha Maas – Ekadashi vrat ki utpatti se judi tithi.", countries: "India", type: "hindu", detail: "Utpanna Ekadashi Margashirsha Krishna Ekadashi ko aati hai, jisme bhakt vrat aur Bhagwan Vishnu ki puja karte hain." },
    { name: "Vivah Panchami", date: "Margashirsha Maas (Margashirsha Shukla Panchami)", hm: 9, hd: 5, short: "Margashirsha Maas – Shri Ram aur Mata Sita ke vivah ki smriti.", countries: "India, Nepal", type: "hindu", detail: "Vivah Panchami Margashirsha Shukla Panchami ko Ayodhya aur Janakpur mein vishesh utsav ke saath manayi jaati hai." },
    { name: "Gita Jayanti", date: "Margashirsha Maas (Margashirsha Shukla Ekadashi)", hm: 9, hd: 11, short: "Margashirsha Maas – Shrimad Bhagavad Gita prakatya tithi.", countries: "India", type: "hindu", detail: "Gita Jayanti Margashirsha Shukla Ekadashi ko aati hai, jisme Gita path, adhyayan aur satvikta ka mahatva bataya jaata hai." },
    { name: "Mokshada Ekadashi", date: "Margashirsha Maas (Margashirsha Shukla Ekadashi)", hm: 9, hd: 11, short: "Margashirsha Maas – Shukla paksha ki pavitra ekadashi vrat.", countries: "India", type: "hindu", detail: "Mokshada Ekadashi par upvas, bhakti aur dharmik granthon ke path ka aayojan kiya jaata hai." },
    { name: "Dattatreya Jayanti", date: "Margashirsha Maas (Margashirsha Purnima)", hm: 9, hd: 15, short: "Margashirsha Maas – Bhagwan Dattatreya ka janmotsav.", countries: "India", type: "hindu", detail: "Dattatreya Jayanti Margashirsha Purnima ko manayi jaati hai aur mandiron mein bhajan, gurucharitra path aur puja hoti hai." },
    { name: "Annapurna Jayanti", date: "Margashirsha Maas (Margashirsha Purnima)", hm: 9, hd: 15, short: "Margashirsha Maas – Anna aur poshan ki devi Maa Annapurna puja.", countries: "India", type: "hindu", detail: "Annapurna Jayanti par ann ke prati samman, rasoi-puja aur ann-daan ka vishesh mahatva hai." },
    { name: "Margashirsha Purnima", date: "Margashirsha Maas (Margashirsha Purnima)", hm: 9, hd: 15, short: "Margashirsha Maas – Purnima snan, satyanarayan puja aur daan.", countries: "India", type: "hindu", detail: "Margashirsha Purnima par pavitra snan, japa, tap aur daan-punya kiya jaata hai." },
    { name: "Sita-Ram Vivah Mahotsav", date: "Margashirsha Maas (Vivah Panchami)", hm: 9, hd: 5, short: "Margashirsha Maas – Ram-Janaki vivah utsav aur jhankiyan.", countries: "India, Nepal", type: "hindu", detail: "Sita-Ram Vivah Mahotsav mandiron aur sanskritik manchon par bhakti geeton aur utsahon ke saath manaya jaata hai." },

    // 10. Pausha Maas
    { name: "Saphala Ekadashi", date: "Pausha Maas (Pausha Krishna Ekadashi)", hm: 10, hd: 26, short: "Pausha Maas – Krishna paksha ki ekadashi vrat aur puja.", countries: "India", type: "hindu", detail: "Saphala Ekadashi Pausha Krishna Ekadashi ko aati hai, jisme bhakt vrat aur Bhagwan Vishnu ki upasana karte hain." },
    { name: "Pausha Putrada Ekadashi", date: "Pausha Maas (Pausha Shukla Ekadashi)", hm: 10, hd: 11, short: "Pausha Maas – Shukla paksha ki Putrada Ekadashi vrat.", countries: "India", type: "hindu", detail: "Pausha Putrada Ekadashi par upvas, bhakti aur parivar ke sukh-samriddhi ki prarthana ki jaati hai." },
    { name: "Pausha Purnima", date: "Pausha Maas (Pausha Purnima)", hm: 10, hd: 15, short: "Pausha Maas – Purnima snan aur Magh mela/snan parampara.", countries: "India", type: "hindu", detail: "Pausha Purnima par sangam aur pavitra nadiyon mein snan, til-gud daan aur puja hoti hai." },
    { name: "Shakambhari Navratri", date: "Pausha Maas (Pausha Shukla Ashtami–Purnima)", hm: 10, hd: 8, short: "Pausha Maas – Maa Shakambhari ko samarpit navratri.", countries: "Rajasthan, Uttar Pradesh, India", type: "hindu", detail: "Shakambhari Navratri shak-sabji, vanaspati aur ann-poshan ki devi Maa Shakambhari ki upasana se judi hai." },
    { name: "Dhanu Sankranti", date: "Pausha Maas (Surya ka Dhanu rashi pravesh)", hm: 10, hd: 16, short: "Pausha Maas – Dhanu sankranti snan aur daan tithi.", countries: "India, Odisha", type: "hindu", detail: "Dhanu Sankranti par pavitra snan, puja aur daan-punya ki parampara nibhayi jaati hai." },
    { name: "Lohri", date: "Pausha / Magha Maas (13 January ke aas-paas)", hm: 10, hd: 13, short: "Sardiyon ke tyohar mein alav, til-revdi aur bhangra-gidda.", countries: "Punjab, North India", type: "hindu", detail: "Lohri parivarik aur samudaayik milan, alav mein til-moongfali arpan aur khushi ke geeton ke saath manayi jaati hai." },
    { name: "Makar Sankranti", date: "Pausha / Magha Maas (14 January ke aas-paas)", hm: 10, hd: 14, short: "Surya ke Makar rashi pravesh ka pavitra utsav.", countries: "India, Nepal", type: "hindu", detail: "Makar Sankranti par snan, til-gud daan, patangbazi aur fasal-ritu ke swagat ka utsav manaya jaata hai." },
    { name: "Pongal", date: "Pausha / Magha Maas (Mid-January)", hm: 10, hd: 14, short: "Tamil nadu aur dakshin bharat ka char-divasiya fasal tyohar.", countries: "Tamil Nadu, South India", type: "hindu", detail: "Pongal bhogi, surya pongal, mattu pongal aur kanyaa pongal ke roop mein dharti aur pasudhan ke prati abhar vyakt karta hai." },
    { name: "Uttarayan", date: "Pausha / Magha Maas (January)", hm: 10, hd: 14, short: "Surya ki uttarayan gati se juda pavitra kal.", countries: "Gujarat, India", type: "hindu", detail: "Uttarayan par daan-dharma, snan aur utsav ke saath din ke lambe hone ka swagat kiya jaata hai." },
    { name: "Magh Mela Aarambh", date: "Pausha Purnima se shuru", hm: 10, hd: 15, short: "Prayagraj sangam tat par kalpvas aur Magh mela ka aarambh.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Magh Mela Pausha Purnima se aarambh hokar Magha Purnima/Mahashivratri tak kalpvas, snan aur dharmik pravachanon ke saath chalta hai." },

    // 11. Magha Maas
    { name: "Sakat Chauth", date: "Magha Maas (Magha Krishna Chaturthi)", hm: 11, hd: 19, short: "Magha Maas – Til-kut chauth / Sankashti chaturthi vrat.", countries: "North India", type: "hindu", detail: "Sakat Chauth Magha Krishna Chaturthi ko aati hai, jisme Bhagwan Ganesh ki puja aur til-kut bhog ki parampara hai." },
    { name: "Shattila Ekadashi", date: "Magha Maas (Magha Krishna Ekadashi)", hm: 11, hd: 26, short: "Magha Maas – Til snan aur til daan se judi ekadashi vrat.", countries: "India", type: "hindu", detail: "Shattila Ekadashi par til ka upyog, vrat aur Bhagwan Vishnu ki upasana ki jaati hai." },
    { name: "Mauni Amavasya", date: "Magha Maas (Magha Krishna Amavasya)", hm: 11, hd: 30, short: "Magha Maas – Maun vrat, pavitra snan aur daan ki amavasya.", countries: "India", type: "hindu", detail: "Mauni Amavasya Magha maas ki pramukh amavasya hai, jisme maun sadhna, snan aur daan-punya ka vishesh mahatva hai." },
    { name: "Vasant Panchami", date: "Magha Maas (Magha Shukla Panchami)", hm: 11, hd: 5, short: "Magha Maas – Maa Saraswati puja aur basant aagaman.", countries: "India, Nepal", type: "hindu", detail: "Vasant Panchami Magha Shukla Panchami ko gyan, kala, sangeet aur Maa Saraswati ki upasana ke saath manayi jaati hai." },
    { name: "Saraswati Puja", date: "Magha Maas (Vasant Panchami)", hm: 11, hd: 5, short: "Magha Maas – Vidyalayaon aur gharon mein Saraswati pujan.", countries: "India, Nepal", type: "hindu", detail: "Saraswati Puja par pustakon, vadya-yantro aur vidya ke prati samman ke saath puja ki jaati hai." },
    { name: "Ratha Saptami", date: "Magha Maas (Magha Shukla Saptami)", hm: 11, hd: 7, short: "Magha Maas – Surya jayanti / Surya rath saptami snan.", countries: "India", type: "hindu", detail: "Ratha Saptami Magha Shukla Saptami ko aati hai aur bhakt surya dev ki upasana aur jal-snan karte hain." },
    { name: "Bhishma Ashtami", date: "Magha Maas (Magha Shukla Ashtami)", hm: 11, hd: 8, short: "Magha Maas – Pitamah Bhishma ki smriti mein tarpana.", countries: "India", type: "hindu", detail: "Bhishma Ashtami Magha Shukla Ashtami ko aati hai aur dharm-nishtha aur tyag ki smriti mein tarpana kiya jaata hai." },
    { name: "Jaya Ekadashi", date: "Magha Maas (Magha Shukla Ekadashi)", hm: 11, hd: 11, short: "Magha Maas – Shukla paksha ki Jaya Ekadashi vrat.", countries: "India", type: "hindu", detail: "Jaya Ekadashi Magha Shukla Ekadashi ko aati hai, jisme bhakt vrat aur Bhagwan Vishnu ki puja karte hain." },
    { name: "Magha Purnima", date: "Magha Maas (Magha Purnima)", hm: 11, hd: 15, short: "Magha Maas – Sangam/nadi snan aur Magh mela samapan.", countries: "India", type: "hindu", detail: "Magha Purnima par snan, daan aur kalpvas ke samapan ke saath dharmik aayojan hote hain." },
    { name: "Ravidas Jayanti", date: "Magha Maas (Magha Purnima)", hm: 11, hd: 15, short: "Magha Maas – Sant Guru Ravidas ji ki jayanti.", countries: "India", type: "hindu", detail: "Ravidas Jayanti Sant Ravidas ji ke samta, bhakti aur satkarma ke sandesh ko yaad karte hue manayi jaati hai." },
    { name: "Surya Jayanti", date: "Magha Maas (Ratha Saptami)", hm: 11, hd: 7, short: "Magha Maas – Surya dev ke prakatya/janm ki tithi.", countries: "India", type: "hindu", detail: "Surya Jayanti par arghya, puja aur swasthya-urja ki prarthana ki jaati hai." },
    { name: "Magh Mela", date: "Magha Maas (January–February)", hm: 11, hd: 15, short: "Prayagraj aur pavitra nadi tat par aayojit dharmik mela.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Magh Mela mein shraddhalu snan, bhajan, katha aur sewa-karyaon mein bhag lete hain." },
    { name: "Kumbh Mela (jab aayojit ho)", date: "Kumbh / Ardh Kumbh nirdharit varsh", hm: 11, hd: 15, short: "Tirth-sthanon par nirdharit samay par aayojit maha-parv.", countries: "India", type: "hindu", detail: "Kumbh Mela nirdharit khagoliy yog aur sthan ke anusaar aayojit hota hai, jisme snan aur dharmik samagam hota hai." },

    // 12. Phalguna Maas
    { name: "Vijaya Ekadashi", date: "Phalguna Maas (Phalguna Krishna Ekadashi)", hm: 12, hd: 26, short: "Phalguna Maas – Krishna paksha ki Vijaya Ekadashi vrat.", countries: "India", type: "hindu", detail: "Vijaya Ekadashi Phalguna Krishna Ekadashi ko aati hai, jisme bhakt vrat aur Bhagwan Vishnu ki puja karte hain." },
    { name: "Maha Shivratri", date: "Phalguna Maas (Phalguna Krishna Chaturdashi)", hm: 12, hd: 29, short: "Phalguna Maas – Bhagwan Shiv ki upasana, abhishek aur jagran.", countries: "India, Nepal", type: "hindu", detail: "Maha Shivratri Phalguna Krishna Chaturdashi ko manayi jaati hai, jisme Shiv mandiron mein abhishek, vrat aur ratri puja hoti hai." },
    { name: "Amalaki Ekadashi", date: "Phalguna Maas (Phalguna Shukla Ekadashi)", hm: 12, hd: 11, short: "Phalguna Maas – Amla vriksha aur Vishnu puja ki ekadashi.", countries: "India", type: "hindu", detail: "Amalaki Ekadashi Phalguna Shukla Ekadashi ko aati hai, jisme amla vriksha aur Bhagwan Vishnu ki puja ki jaati hai." },
    { name: "Holashtak", date: "Phalguna Maas (Phalguna Shukla Ashtami–Holika Dahan)", hm: 12, hd: 8, short: "Phalguna Maas – Holi se pehle ke aath pavitra din.", countries: "North India", type: "hindu", detail: "Holashtak Phalguna Shukla Ashtami se shuru hokar Holika Dahan tak chalta hai aur bhakti-utsav ka mahol banata hai." },
    { name: "Holika Dahan", date: "Phalguna Maas (Phalguna Purnima ki sandhya)", hm: 12, hd: 14, short: "Phalguna Maas – Holi se pehle samuhik agni-puja aur dahan.", countries: "India, Nepal", type: "hindu", detail: "Holika Dahan samuhik roop se manaya jaata hai aur burai ke ant tatha naye utsah ka pratik hai." },
    { name: "Holi", date: "Phalguna Maas (Phalguna Purnima / Pratipada)", hm: 12, hd: 15, short: "Phalguna Maas – Rangon, gulal aur anand ka lok-parv.", countries: "India, Nepal", type: "hindu", detail: "Holi rangon, gulal, geet-sangeet aur apno se milne-julne ki khushi ke saath manayi jaati hai." },
    { name: "Rangwali Holi", date: "Phalguna Maas (Holi ke mukhya din)", hm: 12, hd: 15, short: "Phalguna Maas – Abir-gulal aur rangon se kheli jaane waali Holi.", countries: "India, Nepal", type: "hindu", detail: "Rangwali Holi mein log rang aur gulal lagakar purane gile-shikwe bhulate hue tyohar manate hain." },
    { name: "Dhulandi", date: "Phalguna Maas (Holi pratipada)", hm: 12, hd: 15, short: "Phalguna Maas – Gulal aur rangon ke saath Holi ka mukhya din.", countries: "North & West India", type: "hindu", detail: "Dhulandi par parivar aur doston ke saath gulal, mithai aur khushi ka aadan-pradan kiya jaata hai." },
    { name: "Lathmar Holi", date: "Phalguna Maas (Barsana / Nandgaon parampara)", hm: 12, hd: 10, short: "Braj kshetra ki prasiddh paramparik Lathmar Holi.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Lathmar Holi Barsana aur Nandgaon ki anokhi aur paramparik lok-shaili mein manayi jaati hai." },
    { name: "Phoolon ki Holi", date: "Phalguna Maas (Vrindavan / Braj parampara)", hm: 12, hd: 12, short: "Phoolon ki varsha ke saath manayi jaane waali pavitra Holi.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Phoolon ki Holi mein gulab aur gende ke phoolon se bhakti aur anand ke saath utsav manaya jaata hai." },
    { name: "Rang Panchami", date: "Phalguna Maas (Chaitra / Phalguna Krishna Panchami)", hm: 12, hd: 20, short: "Holi ke baad aane waala gulal aur rangon ka utsav.", countries: "Madhya Pradesh, Maharashtra, India", type: "hindu", detail: "Rang Panchami par gulal aur bhakti-utsav ke saath vasant ki khushi manayi jaati hai." },
    { name: "Phalguna Purnima", date: "Phalguna Maas (Phalguna Purnima)", hm: 12, hd: 15, short: "Phalguna Maas – Holika dahan aur purnima snan tithi.", countries: "India", type: "hindu", detail: "Phalguna Purnima par pavitra snan, daan aur Holi se jude paramparik anusthan kiye jaate hain." },
    { name: "Dol Yatra", date: "Phalguna Maas (Phalguna Purnima)", hm: 12, hd: 15, short: "Purvi bharat mein Dol purnima / Krishna-Chaitanya utsav.", countries: "West Bengal, Odisha, Assam", type: "hindu", detail: "Dol Yatra par dol-mandap, abir-gulal aur bhajan-kirtan ke saath utsav manaya jaata hai." },
    { name: "Yaoshang", date: "Phalguna Maas (Manipur parampara)", hm: 12, hd: 15, short: "Manipur mein paanch din tak chalne waala pramukh utsav.", countries: "Manipur, India", type: "hindu", detail: "Yaoshang Manipur ka mahatvapurna sanskritik aur samudaayik tyohar hai jo khel, sangeet aur utsah se bhara hota hai." },

    // BHAGWAN AUR DEVI-DEVTAAON KI JAYANTI / JANMOTSAV
    { name: "Ganesh Jayanti", date: "Magha Maas (Magha Shukla Chaturthi)", hm: 11, hd: 4, short: "Bhagwan Ganesh ke janmotsav se judi pavitra tithi.", countries: "India, Maharashtra", type: "hindu", detail: "Ganesh Jayanti par Bhagwan Ganesh ki vishesh puja, durva-modak arpan aur vrat kiya jaata hai." },
    { name: "Vaman Jayanti", date: "Bhadrapada Maas (Bhadrapada Shukla Dwadashi)", hm: 6, hd: 12, short: "Bhagwan Vishnu ke Vaman avatar ki jayanti.", countries: "India", type: "hindu", detail: "Vaman Jayanti Bhadrapada Shukla Dwadashi ko manayi jaati hai aur bhakti-katha ka aayojan hota hai." },
    { name: "Kalki Jayanti", date: "Shravan Maas (Shravan Shukla Shashthi)", hm: 5, hd: 6, short: "Bhagwan Kalki avatar se judi paramparik tithi.", countries: "India", type: "hindu", detail: "Kalki Jayanti par dharmik granthon aur bhakti-path ke saath smaran kiya jaata hai." },
    { name: "Skanda Shashthi", date: "Kartik / Margashirsha Maas (Shashthi)", hm: 8, hd: 6, short: "Bhagwan Kartikeya / Skanda ko samarpit shashthi vrat.", countries: "India", type: "hindu", detail: "Skanda Shashthi par Bhagwan Kartikeya ki upasana aur vrat ki parampara nibhayi jaati hai." },
    { name: "Ganga Jayanti", date: "Vaishakh Maas (Vaishakh Shukla Saptami)", hm: 2, hd: 7, short: "Maa Ganga ki jayanti aur pavitra snan.", countries: "India", type: "hindu", detail: "Ganga Jayanti par Ganga pujan, aarti aur nadi snan ka vishesh mahatva hai." },
    { name: "Lalita Jayanti", date: "Vaishakh Maas (Vaishakh Purnima)", hm: 2, hd: 15, short: "Maa Lalita Tripura Sundari ki jayanti.", countries: "India", type: "hindu", detail: "Lalita Jayanti par shakti upasana, path aur bhakti anusthan kiye jaate hain." },
    { name: "Shiv Jayanti (kuch kshetron mein)", date: "Kshetriya parampara ke anusaar", hm: 12, hd: 29, short: "Bhagwan Shiv se juda paramparik jayanti/utsav din.", countries: "India", type: "hindu", detail: "Shiv Jayanti kshetra vishesh ki parampara ke anusaar Shiv abhishek aur bhajan ke saath manayi jaati hai." },

    // SANT, GURU AUR MAHAPURUSHON KI JAYANTI
    { name: "Ravidas Jayanti", date: "Magha Maas (Magha Purnima)", hm: 11, hd: 15, short: "Sant Guru Ravidas ji ki jayanti.", countries: "India", type: "hindu", detail: "Ravidas Jayanti par samta, prem aur bhakti ke sandesh ke saath satsang aur kirtan hote hain." },
    { name: "Tulsidas Jayanti", date: "Shravan Maas (Shravan Shukla Saptami)", hm: 5, hd: 7, short: "Ramcharitmanas rachayita Goswami Tulsidas ji ki jayanti.", countries: "India", type: "hindu", detail: "Tulsidas Jayanti par Ramcharitmanas path, chaupai gayan aur sahitya-bhakti smaran hota hai." },
    { name: "Adi Shankaracharya Jayanti", date: "Vaishakh Maas (Vaishakh Shukla Panchami)", hm: 2, hd: 5, short: "Jagadguru Adi Shankaracharya ji ki jayanti.", countries: "India", type: "hindu", detail: "Adi Shankaracharya Jayanti par advait darshan, stotra path aur dharmik charchaon ka aayojan hota hai." },
    { name: "Swami Vivekananda Jayanti", date: "12 January (National Youth Day)", hm: 10, hd: 12, short: "Swami Vivekananda ji ki jayanti aur yuva prerna din.", countries: "India, Worldwide", type: "hindu", detail: "Swami Vivekananda Jayanti par aatmavishwas, sewa aur rashtriya-manaviy prernaon ko yaad kiya jaata hai." },
    { name: "Ramanujacharya Jayanti", date: "Chaitra / Vaishakh Maas (Tirunakshatram)", hm: 2, hd: 4, short: "Acharya Ramanujacharya ji ki jayanti.", countries: "India", type: "hindu", detail: "Ramanujacharya Jayanti par bhakti, samata aur darshanik taaleemat ko smaran kiya jaata hai." },
    { name: "Chaitanya Mahaprabhu Jayanti", date: "Phalguna Maas (Phalguna Purnima / Gaura Purnima)", hm: 12, hd: 15, short: "Shri Chaitanya Mahaprabhu ka janmotsav / Gaura Purnima.", countries: "India", type: "hindu", detail: "Chaitanya Mahaprabhu Jayanti par harinam sankirtan aur bhakti-utsav ka aayojan kiya jaata hai." },
    { name: "Gorakhnath Jayanti", date: "Falgun / Chaitra parampara", hm: 12, hd: 18, short: "Nath sampraday ke yogiraj Guru Gorakhnath ji ki jayanti.", countries: "India, Nepal", type: "hindu", detail: "Gorakhnath Jayanti par yoga, sanyam aur gurumukh parampara ka smaran kiya jaata hai." },
    { name: "Sant Tukaram Jayanti", date: "Phalguna Maas (Phalguna Krishna Dwitiya)", hm: 12, hd: 17, short: "Sant Tukaram Maharaj ji ki jayanti / abhang smaran.", countries: "Maharashtra, India", type: "hindu", detail: "Sant Tukaram Jayanti par abhang kirtan, bhakti aur lok-kalyan ke sandesh ko yaad kiya jaata hai." },
    { name: "Sant Dnyaneshwar Jayanti", date: "Bhadrapada / Kartik parampara", hm: 6, hd: 16, short: "Sant Dnyaneshwar Maharaj ji ka smaran utsav.", countries: "Maharashtra, India", type: "hindu", detail: "Sant Dnyaneshwar Jayanti par gyaneshwari path, kirtan aur bhakti parampara manayi jaati hai." },

    // BHAARAT KE PRAMUKH DHARMIK MELA AUR YATRA
    { name: "Maha Kumbh Mela", date: "Nirdharit Maha Kumbh varsh", hm: 11, hd: 15, short: "Bharat ka vishal dharmik snan aur samagam utsav.", countries: "India", type: "hindu", detail: "Maha Kumbh Mela pavitra sangam/nadi tat par aayojit hota hai, jisme duniya bhar se shraddhalu snan aur satsang ke liye aate hain." },
    { name: "Kumbh Mela", date: "Nirdharit Kumbh varsh", hm: 11, hd: 15, short: "Char pavitra tirth-sthanon par aayojit Kumbh parv.", countries: "India", type: "hindu", detail: "Kumbh Mela dharmik aastha, snan aur sant-samagam ka mahatvapurna aayojan hai." },
    { name: "Ardh Kumbh Mela", date: "Nirdharit Ardh Kumbh varsh", hm: 11, hd: 15, short: "Kumbh ke beech aane waala pavitra Ardh Kumbh samagam.", countries: "India", type: "hindu", detail: "Ardh Kumbh Mela mein pavitra snan, daan aur dharmik anusthanon ka aayojan hota hai." },
    { name: "Magh Mela, Prayagraj", date: "Magha Maas (January–February)", hm: 11, hd: 15, short: "Prayagraj mein har saal aayojit Magh mela.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Magh Mela Prayagraj mein kalpvasiyon aur shraddhaluon ke snan, bhajan aur seva ke saath sampann hota hai." },
    { name: "Gangasagar Mela", date: "Makar Sankranti ke aas-paas", hm: 10, hd: 14, short: "Ganga aur sagar sangam par aayojit pramukh mela.", countries: "West Bengal, India", type: "hindu", detail: "Gangasagar Mela Makar Sankranti ke samay kapil muni ashram aur sagar sangam snan ke liye aayojit hota hai." },
    { name: "Narmada Parikrama", date: "Paramparik yatra avadhi", hm: 7, hd: 10, short: "Maa Narmada ke tat par ki jaane waali pavitra parikrama.", countries: "Madhya Pradesh, Gujarat", type: "hindu", detail: "Narmada Parikrama bhakti, sanyam aur prakriti ke saath judi ek pavitra dharmik yatra hai." },
    { name: "Kailash Mansarovar Yatra", date: "Grishma / Varsha ritu window", hm: 4, hd: 20, short: "Pavitra Kailash parvat aur Mansarovar se judi dharmik yatra.", countries: "India / Tibet", type: "hindu", detail: "Kailash Mansarovar Yatra aadhyatmik aastha aur dhairyapoorvak ki jaane waali vishesh yatra hai." },
    { name: "Amarnath Yatra", date: "Shravan Maas (Raksha Bandhan tak)", hm: 5, hd: 10, short: "Himalaya sthit pavitra Amarnath gufa ki yatra.", countries: "Jammu & Kashmir, India", type: "hindu", detail: "Amarnath Yatra Shravan maas mein bhakton dwara darshan aur prarthana ke saath ki jaati hai." },
    { name: "Vaishno Devi Yatra", date: "Poore varsh (Navratri mein vishesh bheed)", hm: 7, hd: 20, short: "Trikuta parvat sthit Maa Vaishno Devi darbar ki yatra.", countries: "Jammu & Kashmir, India", type: "hindu", detail: "Vaishno Devi Yatra mein shraddhalu jaikaron aur bhakti ke saath darbar pahunchte hain." },
    { name: "Sabarimala Yatra", date: "Mandalam–Makaravilakku kal", hm: 10, hd: 14, short: "Kerala sthit Sabarimala dharmik yatra.", countries: "Kerala, India", type: "hindu", detail: "Sabarimala Yatra vrat-niyam aur bhakti ke saath nirdharit avadhi mein ki jaati hai." },
    { name: "Shravani Mela, Deoghar", date: "Shravan Maas", hm: 5, hd: 8, short: "Deoghar mein Shravan maas ka prasiddh dharmik mela.", countries: "Jharkhand, India", type: "hindu", detail: "Shravani Mela Deoghar mein bhakt jal chadhane aur bhakti-utsav ke liye aate hain." },
    { name: "Surajkund Mela", date: "February ke aas-paas", hm: 11, hd: 10, short: "Hastshilp, kala aur sanskritik paramparaon ka prasiddh mela.", countries: "Haryana, India", type: "hindu", detail: "Surajkund Mela mein desh-videsh ke shilpkar, kalakar aur lok-sanskriti ki jhalak dekhne ko milti hai." },
    { name: "Sonpur Mela", date: "Kartik Purnima ke aas-paas", hm: 8, hd: 15, short: "Kartik purnima par aayojit aihasik aur sanskritik mela.", countries: "Bihar, India", type: "hindu", detail: "Sonpur Mela Kartik Purnima ke samay aayojit hone waala lokaastha aur vyapar se juda prasiddh mela hai." },
    { name: "Baneshwar Mela", date: "Magha Maas (Magha Purnima ke aas-paas)", hm: 11, hd: 15, short: "Nadi sangam par aayojit aadivasi aur lok-sanskritik mela.", countries: "Rajasthan, India", type: "hindu", detail: "Baneshwar Mela kshetra ki sanskritik pehchan, lok-geet aur dharmik snan se juda utsav hai." },
    { name: "Kullu Dussehra", date: "Ashwin Maas (Vijayadashami se shuru)", hm: 7, hd: 25, short: "Himachal ki prasiddh rath-yatra aur Dussehra parampara.", countries: "Himachal Pradesh, India", type: "hindu", detail: "Kullu Dussehra mein sthaniya devi-devtaon ki rath-yatra aur pahadi sanskriti ka bhavya aayojan hota hai." },
    { name: "Tarnetar Mela", date: "Bhadrapada Maas (Bhadrapada Shukla Chaturthi–Shashthi)", hm: 6, hd: 5, short: "Saurashtra ka paramparik lok-mela aur sanskritik utsav.", countries: "Gujarat, India", type: "hindu", detail: "Tarnetar Mela lok-nritya, paramparik vesha-bhusha aur gramin sanskriti ka rangila aayojan hai." },
    { name: "Bateshwar Mela", date: "Kartik Maas", hm: 8, hd: 15, short: "Yamuna tat par aayojit paramparik dharmik aur lok mela.", countries: "Uttar Pradesh, India", type: "hindu", detail: "Bateshwar Mela dharmik snan, puja aur paramparik lok-utsav ke roop mein jaana jaata hai." },

    // PRAMUKH REGIONAL AUR SANSKRITIK FESTIVAL
    { name: "Baisakhi", date: "13 ya 14 April", hm: 1, hd: 13, short: "Fasal katai aur nav-utsav se juda pramukh tyohar.", countries: "Punjab, North India", type: "hindu", detail: "Baisakhi fasal ki khushi, kirtan, mela aur samudaayik utsah ke saath manayi jaati hai." },
    { name: "Bihu", date: "Assamese calendar ke anusaar (Rongali/Bohag आदि)", hm: 1, hd: 14, short: "Assam ka pramukh fasal aur sanskritik nav-utsav.", countries: "Assam, India", type: "hindu", detail: "Bihu Assam ki sanskriti, bihu nritya, dhol-pepawadan aur parivarik anand ka mahatvapurna tyohar hai." },
    { name: "Vishu", date: "Medam Maas (Mid-April)", hm: 1, hd: 14, short: "Kerala ka paramparik nav-varsh aur Vishukkani darshan.", countries: "Kerala, India", type: "hindu", detail: "Vishu par subah Vishukkani darshan, Vishukkaineettam aur parivarik sadhya ki parampara hai." },
    { name: "Puthandu", date: "Chithirai Maas (Mid-April)", hm: 1, hd: 14, short: "Tamil nav-varsh (Puthandu Vazhthukal).", countries: "Tamil Nadu, Worldwide", type: "hindu", detail: "Puthandu Tamil samuday ke naye saal ki shuruaat, mandir darshan aur shubhkamnaon ka din hai." },
    { name: "Nuakhai", date: "Bhadrapada Maas (Bhadrapada Shukla Panchami)", hm: 6, hd: 5, short: "Pashchimi Odisha aur dakshin kshetron ka naye anna ka tyohar.", countries: "Odisha, Chhattisgarh", type: "hindu", detail: "Nuakhai mein nayi fasal ka pehla anna devi-devtaon ko arpit karke parivar mein mil-baantkar khaya jaata hai." },
    { name: "Bathukamma", date: "Ashwin Maas (Mahalaya Amavasya–Durga Ashtami)", hm: 7, hd: 16, short: "Telangana ka phoolon aur bhakti geeton se juda utsav.", countries: "Telangana, India", type: "hindu", detail: "Bathukamma mein rang-birange phoolon se rachna banakar geet-nritya aur prakruti puja ki jaati hai." },
    { name: "Thrissur Pooram", date: "Medam Maas (Pooram nakshatra)", hm: 2, hd: 10, short: "Kerala ka prasiddh mandir aur paramparik utsav.", countries: "Kerala, India", type: "hindu", detail: "Thrissur Pooram paramparik vadya-yantro, alankaran aur samuhik utsah ke liye jaana jaata hai." },
    { name: "Attukal Pongala", date: "Kumbham / Phalguna Maas", hm: 12, hd: 15, short: "Thiruvananthapuram ka prasiddh devi bhakti aayojan.", countries: "Kerala, India", type: "hindu", detail: "Attukal Pongala bhakti, anushruti aur samuhik bhav ke saath manaya jaane waala pramukh aayojan hai." },
    { name: "Chitra Pournami", date: "Chaitra Purnima", hm: 1, hd: 15, short: "Chaitra purnima par manaya jaane waala pavitra utsav.", countries: "Tamil Nadu, South India", type: "hindu", detail: "Chitra Pournami par mandir darshan, snan aur daan-dharma ka aayojan hota hai." },
    { name: "Thaipusam", date: "Thai Maas (Poosam nakshatra)", hm: 10, hd: 15, short: "Bhagwan Murugan / Kartikeya ko samarpit pavitra utsav.", countries: "Tamil Nadu, Worldwide", type: "hindu", detail: "Thaipusam par bhakt kavadi, bhajan aur mandir darshan ke saath upasana karte hain." },
    { name: "Losar", date: "Tibetan / Himalayan calendar ke anusaar", hm: 11, hd: 1, short: "Himalayan kshetron ka paramparik nav-varsh utsav.", countries: "Ladakh, Sikkim, Arunachal, Himachal", type: "hindu", detail: "Losar naye saal ki shuruaat, parivarik milan aur sanskritik paramparaon ke saath manaya jaata hai." },
    { name: "Hornbill Festival", date: "December (Nagaland utsav)", hm: 6, hd: 1, short: "Nagaland ki vividh janjaatiyon ka sanskritik mahotsav.", countries: "Nagaland, India", type: "hindu", detail: "Hornbill Festival mein paramparik geet, nritya, kala aur sanskritik vibhinnata ka pradarshan hota hai." },
    { name: "Wangala Festival", date: "Autumn harvest season (Meghalaya)", hm: 8, hd: 10, short: "Garo samuday ka fasal katai aur dhol-utsav.", countries: "Meghalaya, India", type: "hindu", detail: "Wangala Festival surya aur fasal ke prati abhar vyakt karte hue paramparik vadya-yantro ke saath manaya jaata hai." }
  ];

  var internationalHolidays = [
    { name: "New Year's Day", date: "1 January", short: "Naye Gregorian saal ki shuruaat.", countries: "Worldwide", type: "international", detail: "New Year's Day 1 January ko naye saal ki shuruaat ke saath manaya jata hai." },
    { name: "Republic Day (India)", date: "26 January", short: "Bharat ka Samvidhan lagu hone ka din.", countries: "India", type: "international", detail: "Republic Day 26 January 1950 ko Bharat ka Samvidhan lagu hone ki yaad me manaya jata hai." },
    { name: "International Women's Day", date: "8 March", short: "Mahilaon ke huqooq aur achievement ka din.", countries: "Worldwide", type: "international", detail: "International Women's Day 8 March ko mahilaon ke samman aur samanta ke liye manaya jata hai." },
    { name: "Labour Day / May Day", date: "1 May", short: "Mazdooron ke huqooq ka din.", countries: "Worldwide", type: "international", detail: "Labour Day 1 May ko shramikon ki mehnat aur adhikaron ko samarpit hai." },
    { name: "Independence Day (India)", date: "15 August", short: "1947 – British rule se azadi.", countries: "India", type: "international", detail: "Independence Day 15 August ko desh ki azadi ki yaad me manaya jata hai." },
    { name: "Gandhi Jayanti", date: "2 October", short: "Mahatma Gandhi ki jayanti.", countries: "India", type: "international", detail: "Gandhi Jayanti 2 October ko Mahatma Gandhi ki jayanti aur ahimsa ke siddhant ki yaad me manayi jati hai." },
    { name: "Christmas Day", date: "25 December", short: "Christmas celebration worldwide.", countries: "Worldwide", type: "international", detail: "Christmas 25 December ko shanti, prem aur parivarik milan ke saath manaya jata hai." }
  ];

  var hinduMonthApprox = ["", "Pausha", "Magha", "Phalguna", "Chaitra", "Vaisakha", "Jyeshtha", "Ashadha", "Shravana", "Bhadrapada", "Ashwin", "Kartika", "Margashirsha"];

  function buildDayDescription(gy, gm, gd, hy, hm, hd, wd, mode) {
    var weekName = weekdayNames[wd];
    var calKind = (mode === "greg") ? "hindu" : "islamic";
    var summaryHtml = build100WordDateFestivalSummary(gy, gm, gd, hy, hm, hd, weekName, calKind);
    if (mode === "greg") {
      var hMaasLabel = hinduMonthApprox[gm] || "Panchang";
      return "Aaj <b>" + escapeHtml(weekName) + "</b> hai &ndash; English date <b>" + gd + " " + gregMonthNames[gm] + " " + gy + "</b> (Hindu Panchang: <b>" + gd + " " + escapeHtml(hMaasLabel) + "</b>).<br>" + summaryHtml;
    }
    return "Aaj <b>" + escapeHtml(weekName) + "</b> hai &ndash; chuni gayi Hijri date <b>" + hd + " " + hijriMonthNames[hm] + " " + hy + " AH</b> Gregorian mein <b>" + gd + " " + gregMonthNames[gm] + " " + gy + "</b> banti hai.<br>" + summaryHtml;
  }

  function formatRemain(ms) {
    if (ms < 0) return "Passed";
    var totalSec = Math.floor(ms / 1000);
    var d = Math.floor(totalSec / 86400);
    var h = Math.floor((totalSec % 86400) / 3600);
    var m = Math.floor((totalSec % 3600) / 60);
    var s = totalSec % 60;
    return d + "d " + h + "h " + m + "m " + s + "s";
  }

  function getUpcomingGregHolidays(year) {
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var list = [];
    [year, year + 1].forEach(function(y) {
      fixedGregHolidays.forEach(function(h) {
        var dt = new Date(y, h.m - 1, h.d);
        if (dt >= now) list.push({ name: h.name, m: h.m, d: h.d, desc: h.desc, dateObj: dt, year: y });
      });
    });
    list.sort(function(a, b) { return a.dateObj - b.dateObj; });
    return list.slice(0, 10);
  }

function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  var lastGregCdYear = new Date().getFullYear();
  var p1FestTab = "big"; // "big" | "national" | "small"
  var gregCdSearch = document.getElementById("gregHolidaySearchInput");
  var p1BigBtn = document.getElementById("p1BigFestBtn");
  var p1NatBtn = document.getElementById("p1NatFestBtn");
  var p1SmallBtn = document.getElementById("p1SmallFestBtn");

  function setP1Tab(tabName) {
    p1FestTab = tabName;
    if (p1BigBtn) p1BigBtn.classList.toggle("active", tabName === "big");
    if (p1NatBtn) p1NatBtn.classList.toggle("active", tabName === "national");
    if (p1SmallBtn) p1SmallBtn.classList.toggle("active", tabName === "small");
    renderGregHolidayCountdown(lastGregCdYear);
  }

  if (gregCdSearch) {
    gregCdSearch.addEventListener("input", function() { renderGregHolidayCountdown(lastGregCdYear); });
  }
  if (p1BigBtn) p1BigBtn.addEventListener("click", function() { setP1Tab("big"); });
  if (p1NatBtn) p1NatBtn.addEventListener("click", function() { setP1Tab("national"); });
  if (p1SmallBtn) p1SmallBtn.addEventListener("click", function() { setP1Tab("small"); });

  function getNextGregDateForHijri(hy, hm, hd) {
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var baseY = hy || (kuwaitiCalendar(now.getFullYear(), now.getMonth() + 1, now.getDate(), 0).year);
    for (var y = baseY - 1; y <= baseY + 3; y++) {
      var g = hijriToGregExact(y, hm || 1, hd || 1);
      var dt = new Date(g.year, g.month - 1, g.day);
      if (dt >= now) return { dateObj: dt, gYear: g.year, gMonth: g.month, gDay: g.day, hYear: y };
    }
    var gFallback = hijriToGregExact(baseY, hm || 1, hd || 1);
    return { dateObj: new Date(gFallback.year, gFallback.month - 1, gFallback.day), gYear: gFallback.year, gMonth: gFallback.month, gDay: gFallback.day, hYear: baseY };
  }

  function getNextGregDateForMonthDay(gm, gd) {
    var now = new Date();
    now.setHours(0, 0, 0, 0);
    var y = now.getFullYear();
    var m = Math.min(Math.max(Number(gm) || 1, 1), 12);
    var d = Math.min(Math.max(Number(gd) || 1, 1), 28);
    var dt = new Date(y, m - 1, d);
    if (dt < now) dt = new Date(y + 1, m - 1, d);
    return dt;
  }

  var BIG_ISLAMIC_NAMES = [
    "Islami Naya Saal",
    "Yaum-e-Ashura",
    "Eid Milad-un-Nabi ﷺ",
    "Shab-e-Meraj",
    "Shab-e-Barat",
    "Aaghaz-e-Ramzan",
    "Shab-e-Qadr (mashhoor riwayat)",
    "Jumu'at-ul-Wida",
    "Eid-ul-Fitr",
    "Yaum-e-Arafah",
    "Eid-ul-Adha"
  ];

  function renderGregHolidayCountdown(year) {
    lastGregCdYear = year || lastGregCdYear;
    var listEl = document.getElementById("gregHolidayList");
    var countEl = document.getElementById("gregHolidayCountText");
    if (!listEl) return;
    var q = (gregCdSearch && gregCdSearch.value) ? gregCdSearch.value.trim().toLowerCase() : "";
    listEl.innerHTML = "";

    var itemsToRender = [];
    if (p1FestTab === "big") {
      itemsToRender = islamicHolidays.filter(function(x) {
        return BIG_ISLAMIC_NAMES.indexOf(x.name) !== -1;
      }).map(function(h) {
        var nxt = getNextGregDateForHijri(null, h.hm, h.hd);
        return {
          name: h.name,
          dateText: h.date + " ≈ " + nxt.gDay + " " + gregMonthNames[nxt.gMonth] + " " + nxt.gYear,
          desc: h.short || h.detail || "",
          dateObj: nxt.dateObj,
          cat: "islamic"
        };
      }).sort(function(a, b) { return a.dateObj - b.dateObj; });
      if (countEl) countEl.textContent = "Big Festivals (" + itemsToRender.length + ") live countdown ke saath. Detail ke liye click karein:";
    } else if (p1FestTab === "national") {
      itemsToRender = getUpcomingGregHolidays(lastGregCdYear).map(function(h) {
        return {
          name: h.name,
          dateText: h.d + " " + gregMonthNames[h.m] + " " + h.year,
          desc: h.desc || "",
          dateObj: h.dateObj,
          cat: "international"
        };
      });
      if (countEl) countEl.textContent = "National Festivals & Dates (" + itemsToRender.length + ") live countdown. Detail ke liye click karein:";
    } else {
      var SMALL_EXTRA_KEEP = ["Shab-e-Barat", "Shab-e-Meraj", "Yaum-e-Ashura", "Eid Milad-un-Nabi ﷺ", "Islami Naya Saal"];
      itemsToRender = islamicHolidays.filter(function(x) {
        return BIG_ISLAMIC_NAMES.indexOf(x.name) === -1 || SMALL_EXTRA_KEEP.indexOf(x.name) !== -1;
      }).map(function(h) {
        var nxt = getNextGregDateForHijri(null, h.hm, h.hd);
        return {
          name: h.name,
          dateText: h.date + " ≈ " + nxt.gDay + " " + gregMonthNames[nxt.gMonth] + " " + nxt.gYear,
          desc: h.short || h.detail || "",
          dateObj: nxt.dateObj,
          cat: "islamic"
        };
      }).sort(function(a, b) { return a.dateObj - b.dateObj; });
      if (countEl) countEl.textContent = "Small Festivals, Urs & Wafat (" + itemsToRender.length + ") live countdown. Detail ke liye click karein:";
    }

    itemsToRender.forEach(function(itemData) {
      var hay = (itemData.name + " " + itemData.dateText + " " + itemData.desc).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      var item = document.createElement("div");
      item.className = "hc-holiday-item";
      item.innerHTML =
        '<div class="h-left">' +
          '<div class="h-name">' + highlightSearchTerm(itemData.name, q) + "</div>" +
          '<div class="h-date">' + highlightSearchTerm(itemData.dateText, q) + "</div>" +
          '<div class="h-desc">' + highlightSearchTerm(itemData.desc, q) + "</div>" +
        "</div>" +
        '<div class="h-remain" data-target="' + itemData.dateObj.getTime() + '"><span>Remaining</span><b class="live-remain">' + formatRemain(itemData.dateObj.getTime() - Date.now()) + "</b></div>";
      item.addEventListener("click", function() {
        openArticleFullPage(itemData.name, itemData.dateText, itemData.cat, itemData.desc, itemData.dateObj.getTime());
      });
      listEl.appendChild(item);
    });
  }

  var lastHijriCdYear = new Date().getFullYear() - 579;
  var p2HinduTab = "big"; // "big" | "national" | "small"
  var hijriCdSearch = document.getElementById("hijriHolidaySearchInput");
  var p2BigBtn = document.getElementById("p2HinduBigBtn");
  var p2NatBtn = document.getElementById("p2HinduNatBtn");
  var p2SmallBtn = document.getElementById("p2HinduSmallBtn");

  function setP2Tab(tabName) {
    p2HinduTab = tabName;
    if (p2BigBtn) p2BigBtn.classList.toggle("active", tabName === "big");
    if (p2NatBtn) p2NatBtn.classList.toggle("active", tabName === "national");
    if (p2SmallBtn) p2SmallBtn.classList.toggle("active", tabName === "small");
    renderHijriHolidayCountdown(lastHijriCdYear);
  }

  if (hijriCdSearch) {
    hijriCdSearch.addEventListener("input", function() { renderHijriHolidayCountdown(lastHijriCdYear); });
  }
  if (p2BigBtn) p2BigBtn.addEventListener("click", function() { setP2Tab("big"); });
  if (p2NatBtn) p2NatBtn.addEventListener("click", function() { setP2Tab("national"); });
  if (p2SmallBtn) p2SmallBtn.addEventListener("click", function() { setP2Tab("small"); });

  var BIG_HINDU_REGEX = /(navratri|gudi padwa|ugadi|ram navami|hanuman jayanti|mahavir jayanti|akshaya tritiya|buddha purnima|ganga dussehra|rath yatra|guru purnima|raksha bandhan|janmashtami|ganesh chaturthi|durga puja|vijayadashami|dussehra|karwa chauth|dhanteras|deepawali|lakshmi puja|govardhan puja|bhai dooj|chhath puja|dev deepawali|guru nanak|gita jayanti|lohri|makar sankranti|pongal|vasant panchami|maha shivratri|holi|baisakhi|onam|bihu|vishu|puthandu)/i;

  function renderHijriHolidayCountdown(hy) {
    lastHijriCdYear = hy || lastHijriCdYear;
    var listEl = document.getElementById("hijriHolidayList");
    var countEl = document.getElementById("hijriHolidayCountText");
    if (!listEl) return;
    var q = (hijriCdSearch && hijriCdSearch.value) ? hijriCdSearch.value.trim().toLowerCase() : "";
    listEl.innerHTML = "";

    var listToRender = [];
    if (p2HinduTab === "national") {
      listToRender = getUpcomingGregHolidays(new Date().getFullYear()).map(function(h) {
        return {
          name: h.name,
          dateText: h.d + " " + gregMonthNames[h.m] + " " + h.year,
          desc: h.desc || "",
          dateObj: h.dateObj
        };
      });
      if (countEl) countEl.textContent = "National Festivals & Dates (" + listToRender.length + ") live countdown:";
    } else {
      var MAAS_TO_GREG_M = { 1: 4, 2: 5, 3: 6, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 1, 11: 2, 12: 3 };
      function getAccurateHinduNextDate(h) {
        var dStr = String(h.date || "");
        var monthMatch = dStr.match(/(\d{1,2})\s*(?:ya\s*\d{1,2}\s*)?(January|February|March|April|May|June|July|August|September|October|November|December)/i);
        if (monthMatch) {
          var dayNum = parseInt(monthMatch[1], 10) || 1;
          var mIdx = gregMonthNames.findIndex(function(mn) { return mn.toLowerCase() === monthMatch[2].toLowerCase(); });
          if (mIdx > 0) return getNextGregDateForMonthDay(mIdx, dayNum);
        }
        if (/december/i.test(dStr)) return getNextGregDateForMonthDay(12, 1);
        if (/february/i.test(dStr)) return getNextGregDateForMonthDay(2, 10);
        if (/mid-january/i.test(dStr)) return getNextGregDateForMonthDay(1, 14);
        if (/mid-april/i.test(dStr)) return getNextGregDateForMonthDay(4, 14);
        var gM = MAAS_TO_GREG_M[h.hm] || h.hm || 1;
        var gD = Math.min(Math.max(Number(h.hd) || 1, 1), 28);
        return getNextGregDateForMonthDay(gM, gD);
      }
      listToRender = hinduHolidays.filter(function(h) {
        var isBig = BIG_HINDU_REGEX.test(h.name);
        return p2HinduTab === "big" ? isBig : !isBig;
      }).map(function(h) {
        var dt = getAccurateHinduNextDate(h);
        var approxGregStr = dt.getDate() + " " + gregMonthNames[dt.getMonth() + 1] + " " + dt.getFullYear();
        return {
          name: h.name,
          dateText: h.date + " ≈ " + approxGregStr,
          desc: h.short || h.detail || "",
          dateObj: dt
        };
      }).sort(function(a, b) { return a.dateObj - b.dateObj; });
      if (countEl) {
        countEl.textContent = (p2HinduTab === "big"
          ? "Hindu Big Festivals (" + listToRender.length + ") live countdown:"
          : "Hindu Small Festivals, Vrat & Melas (" + listToRender.length + ") live countdown:");
      }
    }

    listToRender.forEach(function(itemData) {
      var hay = (itemData.name + " " + itemData.dateText + " " + itemData.desc).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;
      var item = document.createElement("div");
      item.className = "hc-holiday-item";
      item.innerHTML =
        '<div class="h-left">' +
          '<div class="h-name">' + highlightSearchTerm(itemData.name, q) + "</div>" +
          '<div class="h-date">' + highlightSearchTerm(itemData.dateText, q) + "</div>" +
          '<div class="h-desc">' + highlightSearchTerm(itemData.desc, q) + "</div>" +
        "</div>" +
        '<div class="h-remain" data-target="' + itemData.dateObj.getTime() + '"><span>Remaining</span><b class="live-remain">' + formatRemain(itemData.dateObj.getTime() - Date.now()) + "</b></div>";
      item.addEventListener("click", function() {
        openArticleFullPage(itemData.name, itemData.dateText, "hindu", itemData.desc, itemData.dateObj.getTime());
      });
      listEl.appendChild(item);
    });
  }
  function getSpecificFestivalFacts(title, dateInfo, descInfo, catStr) {
    var s = (String(title || "") + " " + String(dateInfo || "") + " " + String(descInfo || "")).toLowerCase();
    var cat = String(catStr || "").toLowerCase();

    // 1. RAMZAN / SHAB-E-QADR / JUMUAT-UL-WIDA / ITIKAF
    if (s.indexOf("ramzan") !== -1 || s.indexOf("ramadan") !== -1 || s.indexOf("qadr") !== -1 || s.indexOf("wida") !== -1 || s.indexOf("itikaf") !== -1) {
      return {
        why: title + " isliye manaya jaata hai kyunki Ramzan-ul-Mubarak mein Quran-e-Pak naazil hua aur 2 Hijri mein roze farz hue. Quran Reference: Surah Al-Baqarah (2:183, 2:185) mein Allah farmata hai ke tum par roze farz kiye gaye taaki tum muttaqi bano, aur Surah Al-Qadr (97:1-3) mein Shab-e-Qadr ko hazar mahinon se behtar bataya gaya hai.",
        rulesAndBenefits: "Hadith Reference: Sahih Bukhari (Hadith 1901) aur Sahih Muslim mein Rasool Allah ﷺ ne farmaya ke jisne imaan aur sawab ki niyat se Ramzan ke roze rakhe aur Shab-e-Qadr mein ibadat ki uske pichhle gunah maaf kar diye jaate hain. Sehri se iftar tak roza rakhna farz hai, jisse taqwa, sabr aur roohani paakizgi milti hai."
      };
    }

    // 2. EID-UL-FITR / SHASH EID
    if (s.indexOf("eid-ul-fitr") !== -1 || s.indexOf("shash eid") !== -1) {
      return {
        why: title + " 1 Shawwal ko Ramzan ke roze mukammal hone par Allah ke shukr ke taur par 2 Hijri se manaya jaata hai. Quran Reference: Surah Al-Baqarah (2:185) mein hukm hai ke rozo ki ginti poori karo aur Allah ki badai (takbeer) bayan karo aur uska shukr ada karo.",
        rulesAndBenefits: "Hadith Reference: Sunan Abu Dawood (Hadith 1134) mein Rasool Allah ﷺ ne farmaya ke Allah ne tumhein do behtareen din (Eid-ul-Fitr aur Eid-ul-Adha) ata kiye hain, aur Sahih Bukhari (Hadith 1503) mein Eid ki namaz se pehle Sadqa-e-Fitr ada karne ka hukm hai taaki gareeb bhi khushi mein shamil hon."
      };
    }

    // 3. EID-UL-ADHA / YAUM-E-ARAFAH / TARWIYAH / TASHREEQ
    if (s.indexOf("eid-ul-adha") !== -1 || s.indexOf("arafah") !== -1 || s.indexOf("tarwiyah") !== -1 || s.indexOf("tashreeq") !== -1) {
      return {
        why: title + " 10 Zil-Hijjah ko Hazrat Ibrahim (AS) aur Hazrat Ismail (AS) ki azeem qurbani ki yaad mein manaya jaata hai. Quran Reference: Surah Al-Kawthar (108:2) mein hukm hai ke apne Rab ke liye namaz padho aur qurbani karo, aur Surah Al-Hajj (22:37) mein farmaya gaya ke Allah tak tumhara taqwa pahunchta hai.",
        rulesAndBenefits: "Hadith Reference: Sunan Ibn Majah (Hadith 3127) mein Rasool Allah ﷺ ne farmaya ke Qurbani ke din Allah ke nazdeek sabse pasandeeda amal qurbani karna hai, aur Sahih Muslim (Hadith 1162) mein 9 Zil-Hijjah (Yaum-e-Arafah) ke roze se do saal ke gunahon ki maghfirat ki basharat hai."
      };
    }

    // 4. MUHARRAM / ASHURA / KARBALA / CHAHULLUM / ISLAMI NAYA SAAL
    if (s.indexOf("ashura") !== -1 || s.indexOf("muharram") !== -1 || s.indexOf("karbala") !== -1 || s.indexOf("tasu") !== -1 || s.indexOf("islami naya saal") !== -1 || s.indexOf("arbaeen") !== -1 || s.indexOf("chahullum") !== -1 || s.indexOf("hussain") !== -1) {
      return {
        why: title + " Islami tareekh mein sabr, haq aur qurbani ki yaad dilata hai. Quran Reference: Surah At-Tawbah (9:36) mein chaar hurmat waale mahinon ka zikr hai jinmein Muharram bhi shamil hai, aur Surah Al-Fajr (89:1-2) mein das raaton ki qasam khai gayi hai.",
        rulesAndBenefits: "Hadith Reference: Sahih Muslim (Hadith 1163) mein Rasool Allah ﷺ ne Muharram ko Allah ka mahina aur iske roze ko Ramzan ke baad sabse afzal bataya, aur Sahih Muslim (Hadith 1162) mein 10 Muharram (Ashura) ke roze se ek saal ke gunah maaf hone ki fazilat aayi hai; saath hi Imam Hussain (RA) aur Shuhada-e-Karbala ke liye isal-e-sawab kiya jaata hai."
      };
    }

    // 5. EID MILAD-UN-NABI / RABI-UL-AWWAL
    if (s.indexOf("milad") !== -1 || s.indexOf("wiladat rasool") !== -1 || s.indexOf("rabi-ul-awwal") !== -1) {
      return {
        why: title + " 12 Rabi-ul-Awwal ko Aakhri Nabi Hazrat Muhammad Mustafa ﷺ ki wiladat aur rehmat-e-aalameen ban kar tashreef laane ki yaad mein manaya jaata hai. Quran Reference: Surah Al-Anbiya (21:107) mein Allah ne farmaya ke humne aapko tamaam jahanon ke liye rehmat banakar bheja hai, aur Surah Al-Ahzab (33:56) mein Durood-o-Salam bhejne ka hukm hai.",
        rulesAndBenefits: "Hadith Reference: Sahih Muslim (Hadith 1162) mein jab Aap ﷺ se Peer (Monday) ke roze ke baare mein poocha gaya to Aap ﷺ ne farmaya ke isi din meri paidaish hui aur isi din mujh par wahi naazil hui. Kasrat se Durood-o-Salam padhna aur Seerat par amal karna is din ka behtareen amal hai."
      };
    }

    // 6. SHAB-E-MERAJ & SHAB-E-BARAT
    if (s.indexOf("meraj") !== -1 || s.indexOf("barat") !== -1) {
      return {
        why: title + " Islami tareekh ki behad fazilat waali raat hai. Quran Reference: Shab-e-Meraj ke liye Surah Al-Isra (17:1) mein Masjid-e-Haram se Masjid-e-Aqsa ke aasmani safar ka zikr hai, aur Shab-e-Barat (15 Shaban) ke liye Surah Ad-Dukhan (44:3-4) aur Surah Az-Zumar (39:53) mein Allah ki rehmat aur maghfirat ka bayan hai.",
        rulesAndBenefits: "Hadith Reference: Sunan Ibn Majah (Hadith 1388) aur Sunan At-Tirmidhi (Hadith 739) mein aaya hai ke 15 Shaban ki raat Allah taala aasman-e-duniya par rehmat farmata hai aur maghfirat talab karne walon ko bakhsh deta hai, jabki Meraj ki raat panch waqt ki namaz ka tohfa mila (Sahih Bukhari 349)."
      };
    }

    // 7. GIYARHWIN SHARIF / CHHATTI SHARIF / AJMER URS / AULIYA URS / EKISWIN
    if (s.indexOf("chhatti") !== -1 || s.indexOf("moinuddin") !== -1 || s.indexOf("urs") !== -1 || s.indexOf("gyarhwin") !== -1 || s.indexOf("ekiswin") !== -1 || s.indexOf("wisaal") !== -1 || s.indexOf("shahadat") !== -1) {
      return {
        why: title + " (" + dateInfo + ") Allah ke nek bandon aur auliya-e-kiram ki deeni khidmat aur taaleemat ko yaad karne ke liye manaya jaata hai. Quran Reference: Surah Yunus (10:62-63) mein Allah farmata hai ke beshak Allah ke waliyon par na koi khauf hai aur na woh ghamgeen honge, aur Surah Al-Hashr (59:10) mein guzre hue momino ke liye maghfirat ki dua ka zikr hai.",
        rulesAndBenefits: "Hadith Reference: Sahih Bukhari (Hadith 6502, Hadith-e-Qudsi) mein Allah farmata hai ke jo mere kisi wali se dushmani rakhe main usse ailan-e-jung karta hoon, aur Sunan Abu Dawood (Hadith 2880) mein marhoomeen ke liye sadqa aur isal-e-sawab ko faydemand bataya gaya hai; isliye Quran khwani aur langar-o-niyaz kiya jaata hai."
      };
    }

    // 8. DIWALI / DHANTERAS / GOVARDHAN / BHAI DOOJ
    if (s.indexOf("deepawali") !== -1 || s.indexOf("diwali") !== -1 || s.indexOf("dhanteras") !== -1 || s.indexOf("lakshmi puja") !== -1 || s.indexOf("govardhan") !== -1 || s.indexOf("bhai dooj") !== -1) {
      return {
        why: title + " (" + dateInfo + ") andhere par roshni aur burai par achhai ki jeet ki khushi mein manaya jaata hai. Parampara ke anusaar Treta Yug mein Bhagwan Shri Ram 14 varsh ke vanvas ke baad Ayodhya laute the, jinke swagat mein ghar-ghar deep jalaye gaye.",
        rulesAndBenefits: "Is parv mein ghar ki safai, deepakon ki roshni, Maa Lakshmi aur Bhagwan Ganesh ki puja, mithai baantna aur parivar-mitron se milna mukhya parampara hai. Isse ghar mein sakaratmak urja, sukh-samriddhi aur aapsi prem badhta hai."
      };
    }

    // 9. HOLI / HOLIKA DAHAN / DHULANDI / RANG PANCHAMI
    if (s.indexOf("holi") !== -1 || s.indexOf("holika") !== -1 || s.indexOf("dhulandi") !== -1 || s.indexOf("rang panchami") !== -1) {
      return {
        why: title + " (" + dateInfo + ") vasant ritu ke aagaman aur bhakt Prahlad ki atoot bhakti ki vijay ki smriti mein manaya jaata hai. Iski shuruaat Satyayug mein Holika dahan ke waqiye se hui jo sikhata hai ki sachai aur shraddha ki hamesha jeet hoti hai.",
        rulesAndBenefits: "Is tyohar mein Holika Dahan ki puja, parikrama aur agle din abir-gulal aur rangon se mil-jul kar khushi manane ki parampara hai. Isse purane gile-shikwe door hote hain, samaj mein bhaichara badhta hai aur jeevan mein utsah aata hai."
      };
    }

    // 10. NAVRATRI / DURGA PUJA / DUSSEHRA / RAM NAVAMI
    if (s.indexOf("navratri") !== -1 || s.indexOf("durga") !== -1 || s.indexOf("dussehra") !== -1 || s.indexOf("vijayadashami") !== -1 || s.indexOf("ram navami") !== -1 || s.indexOf("hanuman") !== -1) {
      return {
        why: title + " (" + dateInfo + ") Maa Shakti ki upasana, Bhagwan Ram ke aadarshon aur adharm par dharm ki vijay ko yaad karne ke liye manaya jaata hai. Iski shuruaat Maa Durga dwara Mahishasur ke ant aur Shri Ram ki Ravan par vijay ki pauranik kathaon se judi hai.",
        rulesAndBenefits: "Is avadhi mein vrat-upvas, kalash sthapana, kanya pujan, Ramayan path aur satvik aahar ka palan kiya jaata hai. Isse mansik shanti, aatm-sanyam, sahas aur parivarik sukh-shanti ka laabh milta hai."
      };
    }

    // 11. JANMASHTAMI / GANESH CHATURTHI / SHIVRATRI / RAKSHA BANDHAN / CHHATH / MAKAR SANKRANTI
    if (s.indexOf("janmashtami") !== -1 || s.indexOf("ganesh") !== -1 || s.indexOf("shivratri") !== -1 || s.indexOf("raksha bandhan") !== -1 || s.indexOf("chhath") !== -1 || s.indexOf("sankranti") !== -1 || s.indexOf("pongal") !== -1 || s.indexOf("onam") !== -1 || s.indexOf("baisakhi") !== -1) {
      return {
        why: title + " (" + dateInfo + ") Bharatiya sanskriti aur Hindu panchang ka ek pavitra parv hai jo bhakti, prakriti ke prati kritagyata aur parivarik rishton ko mazboot karne ke liye manaya jaata hai. Iski shuruaat pauranik kathaon aur ritu-parivartan ki paramparaon se hui.",
        rulesAndBenefits: "Is din snan-daan, vrat-puja, bhajan-kirtan, surya ya dev arghya aur parivar ke saath prasad baantne ka vishesh vidhan hai. Isse jeevan mein anushasan, samajik ekta, swasthya aur sukhad parivarik mahaul banta hai."
      };
    }

    // 12. NATIONAL FESTIVALS
    if (s.indexOf("independence") !== -1 || s.indexOf("15 august") !== -1) {
      return {
        why: title + " 15 August 1947 ko Bharat ko British shasan se mili azadi aur un lakhon swatantrata senaniyon ki qurbani ko yaad karne ke liye manaya jaata hai jinhone desh ko azad karaya.",
        rulesAndBenefits: "Is din tiranga jhanda fehrana, rashtragan gaana, shaheedon ko shraddhanjali dena aur desh ki ekta-akhandta ki shapath lena mukhya kartavya hai. Isse nagrikon mein deshbhakti, zimmedari aur bhaichare ki bhavna mazboot hoti hai."
      };
    }
    if (s.indexOf("republic") !== -1 || s.indexOf("26 january") !== -1) {
      return {
        why: title + " 26 January 1950 ko Bharat ka Samvidhan lagu hone aur desh ke ek loktantrik ganatantra banne ki yaad mein har saal poore utsah se manaya jaata hai.",
        rulesAndBenefits: "Is din dhwajarohan, samvidhanik mulyon (nyay, samanta aur swatantrata) ka smaran aur rashtriya karyakramon mein bhag lena mahatvapurna hota hai. Isse har nagrik ko apne adhikaron aur kartavyon ka gyan aur samman milta hai."
      };
    }
    if (s.indexOf("gandhi") !== -1 || s.indexOf("2 october") !== -1) {
      return {
        why: title + " 2 October 1869 ko Rashtrapita Mahatma Gandhi ke janm aur unke satya, ahimsa aur swachhata ke siddhanton ko yaad karne ke liye manaya jaata hai.",
        rulesAndBenefits: "Is din safai abhiyan, shanti prarthana, khadi aur swadeshi ko badhava dena aur ahimsa ke marg par chalne ka sankalp liya jaata hai. Isse samaj mein shanti, safai aur manaviy mulyon ka vikas hota hai."
      };
    }
    if (s.indexOf("christmas") !== -1 || s.indexOf("25 december") !== -1) {
      return {
        why: title + " 25 December ko Isa Masih (Jesus Christ) ke janm aur duniya mein prem, daya aur shanti ke sandesh ki yaad mein duniya bhar mein manaya jaata hai.",
        rulesAndBenefits: "Is din prarthana, parivar aur doston ke saath khushi baantna, zarooratmand logon ko uphar aur madad dena mukhya parampara hai. Isse samaj mein karuna, khushi aur aapsi mel-jol badhta hai."
      };
    }
    if (s.indexOf("new year") !== -1 || s.indexOf("naya saal") !== -1 || s.indexOf("16 january") !== -1 || cat === "international") {
      return {
        why: title + " (" + dateInfo + ") naye aarambh, pragati aur samajik jagrukta ko samarpit ek mahatvapurna din hai jo nayi ummeed aur achhe sankalpon ke saath manaya jaata hai.",
        rulesAndBenefits: "Is din apne lakshyon ko tay karna, parivar aur samaj ke liye achhe kaam karna aur zarooratmand logon ki sahayata karna sabse behtar tareeqa hai. Isse jeevan mein nayi urja, sakaratmakta aur aage badhne ki prerna milti hai."
      };
    }

    // 13. FALLBACK FOR ANY OTHER HINDU / ISLAMIC FESTIVAL
    if (cat === "hindu") {
      return {
        why: title + " (" + dateInfo + ") Hindu panchang aur Bharatiya parampara ka ek pavitra parv hai jo bhakti, dharma aur sanskritik mulyon ko yaad karne ke liye manaya jaata hai. Iski shuruaat prachin pauranik kathaon aur ritu-panchang ke niyamon se hui.",
        rulesAndBenefits: "Is din subah pavitra snan, vrat-upvas, devi-devta puja, katha-path aur daan-punya karne ka vishesh mahatva hai. Isse mansik shanti, parivarik sukh-samriddhi aur jeevan mein satvikta ka laabh milta hai."
      };
    }

    return {
      why: title + " (" + dateInfo + ") Islami tareekh ka ek khaas din hai jo ibadat, sabr aur nek amaal ki yaad dilata hai. Quran Reference: Surah Al-Asr (103:1-3) mein waqt ki qadr, imaan aur nek amaal ki takeed ki gayi hai.",
      rulesAndBenefits: "Hadith Reference: Sahih Bukhari (Hadith 1) mein Rasool Allah ﷺ ne farmaya ke tamaam amaal ka daromadar niyaton par hai, aur Sunan At-Tirmidhi (Hadith 1987) mein har haal mein Allah se darne aur achhe akhlaq ki nasihat ki gayi hai; is din tilawat, durood aur sadqa-o-khairat kiya jaata hai."
    };
  }

  function buildRoman200WordArticle(title, dateInfo, descInfo, catStr) {
    var t = String(title || "Festival & Special Day").trim();
    var d = String(dateInfo || "Calendar Date").trim();
    var extra = String(descInfo || "").trim();
    var facts = getSpecificFestivalFacts(t, d, extra, catStr);

    var p1 = t + " (" + d + ") — " + facts.why + (extra ? " (" + extra + ")" : "");
    var p2 = facts.rulesAndBenefits;
    var p3 = "Israr Tool Zone Hijri Date Converter PRO se aap is din ki sahi tareekh aur live reminder dekh sakte hain; chand darshan ya sthaniya panchang ke mutabik 1 din ka farq ho sakta hai, isliye apne ilaqe ke calendar se zaroor confirm karein.";

    var full = p1 + "\n\n" + p2 + "\n\n" + p3;
    var words = full.trim().split(/\s+/).filter(Boolean);
    if (words.length > 205) {
      var trimmedP2 = p2.split(/\s+/).slice(0, Math.max(45, 198 - p1.split(/\s+/).length - p3.split(/\s+/).length)).join(" ") + ".";
      full = p1 + "\n\n" + trimmedP2 + "\n\n" + p3;
    }
    return full;
  }
  function build100WordDateFestivalSummary(gy, gm, gd, hy, hm, hd, modeLabel, calKind) {
    var gName = gregMonthNames[gm] || "";
    var mName = hijriMonthNames[hm] || "Hijri";
    var hMaas = hinduMonthApprox[gm] || "Panchang";

    // In `buildDayDescription`, mode === "greg" passes calKind = "hindu" and mode === "hijri" passes calKind = "islamic".
    // User requested: default ("Greg -> Hijri") shows Islamic date (`hd mName hy AH`) and what day/festival it is on that Islamic date;
    // when user switches/changes ("jab user badle", i.e., `Hijri -> Greg` / `mode === "hijri"`), show according to Hindu Panchang (`gd hMaas`).
    if (calKind === "islamic") {
      // User switched to Hijri -> Greg: show Hindu Panchang date & festivals
      var exactHindu = hinduHolidays.filter(function(x) { return x.hm === gm && x.hd === gd; });
      var monthHindu = hinduHolidays.filter(function(x) { return x.hm === gm; });
      var hinduList = exactHindu.length > 0 ? exactHindu : monthHindu;
      var hinduNames = hinduList.map(function(x) { return x.name; });
      var hinduLabelPrefix = exactHindu.length > 0
        ? ("Hindu Festival (" + gd + " " + hMaas + ")")
        : ("Hindu / " + hMaas + " Festivals");
      var hinduSingleBox = hinduNames.length > 0
        ? '<div style="margin:8px 0;padding:8px 10px;border-radius:9px;background:rgba(255,133,0,0.12);border:1px solid var(--accent,var(--orange-light));box-shadow:0 0 12px rgba(255,133,0,0.35);font-weight:800;">✦ ' + escapeHtml(hinduLabelPrefix) + ': ' + escapeHtml(hinduNames.join(", ")) + '</div>'
        : '<div style="margin:8px 0;padding:8px 10px;border-radius:9px;background:rgba(255,133,0,0.08);border:1px solid var(--border);font-weight:700;">✦ ' + escapeHtml(hinduLabelPrefix) + ': ' + gd + ' ' + escapeHtml(hMaas) + '</div>';
      var hSummary = "Aaj " + modeLabel + " hai · Hindu Panchang: " + gd + " " + hMaas + " (" + gd + " " + gName + " " + gy + "). Sthaniyatithi aur panchang ke anusaar 1 din ka farq ho sakta hai.";
      return hinduSingleBox + "<div>" + escapeHtml(hSummary) + "</div>";
    }

    // Default (`Greg -> Hijri`): show according to Islamic date (`hd mName hy AH`) & day/festival on that Islamic date (glowing green)
    var exactMuslim = islamicHolidays.filter(function(x) { return x.hm === hm && x.hd === hd; });
    var monthMuslim = islamicHolidays.filter(function(x) { return x.hm === hm; });
    var muslimList = exactMuslim.length > 0 ? exactMuslim : monthMuslim;
    var muslimNames = muslimList.map(function(x) { return x.name; });
    var muslimLabelPrefix = exactMuslim.length > 0
      ? ("Muslim Festival (" + hd + " " + mName + " " + hy + " AH)")
      : ("Islami Date: " + hd + " " + mName + " " + hy + " AH (" + mName + " Festivals)");
    var muslimSingleBox = muslimNames.length > 0
      ? '<div style="margin:8px 0;padding:8px 10px;border-radius:9px;background:rgba(0,255,102,0.14);border:1.5px solid #00ff66;box-shadow:0 0 14px rgba(0,255,102,0.55);color:#ffffff;font-weight:800;">✦ ' + escapeHtml(muslimLabelPrefix) + ': ' + escapeHtml(muslimNames.join(", ")) + '</div>'
      : '<div style="margin:8px 0;padding:8px 10px;border-radius:9px;background:rgba(0,255,102,0.12);border:1.5px solid #00ff66;box-shadow:0 0 12px rgba(0,255,102,0.45);color:#ffffff;font-weight:800;">✦ ' + escapeHtml(muslimLabelPrefix) + '</div>';
    var mSummary = "Aaj " + modeLabel + " hai · Islami tareekh " + hd + " " + mName + " " + hy + " AH (" + gd + " " + gName + " " + gy + "). Moon sighting se 1 din ka farq ho sakta hai.";
    return muslimSingleBox + "<div>" + escapeHtml(mSummary) + "</div>";
  }

  function openArticleFullPage(title, dateStr, catStr, descStr, targetMs) {
    var page = document.getElementById("holidayDetailPage");
    var content = document.getElementById("holidayDetailContent");
    if (!page || !content) return;
    var articleText = buildRoman200WordArticle(title, dateStr, descStr, catStr);
    var parasHtml = articleText.split("\n\n").map(function(par) {
      return '<p style="margin:0 0 13px 0; font-size:13.5px; line-height:1.78; color:var(--text); text-align:justify;">' + escapeHtml(par) + "</p>";
    }).join("");

    var ts = Number(targetMs) || 0;
    if (!ts) {
      var tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0, 0, 0, 0);
      ts = tomorrow.getTime();
    }
    var remDateFormatted = new Date(ts).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

    var reminderBoxHtml =
      '<div class="holiday-detail-rem-card">' +
        '<div>' +
          '<div style="font-size:11px; font-weight:800; color:var(--accent, var(--orange-light));"><i class="fas fa-bell"></i> Reminder</div>' +
          '<div style="font-size:11.5px; font-weight:700; color:var(--text); margin-top:2px;">' + escapeHtml(remDateFormatted) + '</div>' +
        '</div>' +
        '<div class="h-remain" data-target="' + ts + '" style="text-align:right;">' +
          '<span style="display:block; font-size:9.5px; font-weight:700;">Time (Sec)</span>' +
          '<b class="live-remain" style="font-size:12.5px;">' + formatRemain(ts - Date.now()) + '</b>' +
        '</div>' +
      '</div>';

    content.innerHTML =
      '<div class="holiday-detail-article-box">' +
        '<div class="holiday-title" style="font-size:17px; margin-bottom:6px; line-height:1.35;">' + escapeHtml(title) + "</div>" +
        '<div class="holiday-date" style="margin:0 0 12px; padding-bottom:10px; border-bottom:1px solid var(--border); font-size:11.5px;"><b>Date:</b> ' + escapeHtml(dateStr) + (catStr ? " · <b>Category:</b> " + escapeHtml(catStr) : "") + "</div>" +
        reminderBoxHtml +
        '<div>' + parasHtml + "</div>" +
      "</div>";
    page.style.display = "flex";
    page.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }

  function openCountdownHolidayDetail(h, cat) {
    var dateStr = h.dateObj ? h.dateObj.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : (h.date || "");
    var ts = h.dateObj ? h.dateObj.getTime() : 0;
    openArticleFullPage(h.name, dateStr, cat || "islamic", h.desc || h.short || "", ts);
  }

  function classifyIslamicEvent(hm, hd) {
    var exact = islamicHolidays.filter(function(x) { return x.hm === hm && x.hd === hd; });
    if (exact.length === 0) return { kind: "normal", items: [] };
    return { kind: "green", items: exact };
  }

  function applyDayBoxGlow(boxEl, kind) {
    if (!boxEl) return;
    var isLight = document.body.classList.contains("light-mode");
    var txtEl = boxEl.querySelector(".hc-day-info-text");
    if (kind === "green" || kind === "red") {
      boxEl.style.border = "1.8px solid #00ff66";
      boxEl.style.boxShadow = "0 0 22px rgba(0, 255, 102, 0.65), inset 0 0 10px rgba(0, 255, 102, 0.16)";
      boxEl.style.background = "#000000";
      boxEl.style.color = "#ffffff";
      if (txtEl) {
        txtEl.style.color = "#ffffff";
        txtEl.querySelectorAll("p").forEach(function(p) { p.style.color = "#ffffff"; });
      }
    } else {
      boxEl.style.border = "1px solid var(--accent, var(--orange-light))";
      boxEl.style.boxShadow = "0 3px 10px rgba(0, 0, 0, 0.16)";
      boxEl.style.background = isLight ? "#ffffff" : "var(--card-bg)";
      boxEl.style.color = "var(--text)";
      if (txtEl) {
        txtEl.style.color = "var(--muted)";
        txtEl.querySelectorAll("p").forEach(function(p) { p.style.color = "var(--muted)"; });
      }
    }
  }

  function getShortOneLineEventTag(hm, hd) {
    var exact = islamicHolidays.filter(function(x) { return x.hm === hm && x.hd === hd; });
    if (exact.length === 0) return "";
    var joined = exact.map(function(x) { return x.name; }).join(" ");
    if (/moinuddin|ajmer|chhatti/i.test(joined)) return "Garib Nawaz Urs";
    return exact.map(function(x) { return x.name; }).join(" · ");
  }

  function buildFullIslamicDateArticle(hm, hd, hy, g, wd) {
    var mName = hijriMonthNames[hm] || "Hijri";
    var weekName = weekdayNames[wd] || "";
    var gStr = g.day + " " + gregMonthNames[g.month] + " " + g.year;
    var cls = classifyIslamicEvent(hm, hd);

    if (cls.items.length > 0) {
      var seenBody = {};
      var evParts = [];
      cls.items.forEach(function(ev) {
        var facts = getSpecificFestivalFacts(ev.name, ev.date || (hd + " " + mName), ev.short || ev.detail || "", "islamic");
        var bodyPart = facts.why + " " + facts.rulesAndBenefits;
        var sig = facts.rulesAndBenefits.slice(0, 80).toLowerCase();
        if (!seenBody[sig]) {
          seenBody[sig] = true;
          evParts.push(bodyPart);
        }
      });
      var combined = evParts.join(" ") + " Aaj " + weekName + ", " + hd + " " + mName + " " + hy + " AH (" + gStr + ") ko aqeedatmand is yaadgar aur mubarak tareekh ke paigham ko samajhte hue apni zindagi mein sabr, bhaichare aur nek amaal ko apnane ki koshish karte hain.";
      var wArr = combined.trim().split(/\s+/).filter(Boolean).slice(0, 115);
      return {
        kind: cls.kind,
        html: '<p style="margin:0;font-size:12.5px;line-height:1.7;color:var(--text);">' + escapeHtml(wArr.join(" ")) + '</p>'
      };
    }

    var monthTheme = {
      1: "Muharram-ul-Haram ka mahina adab, sabr, qurbani aur sachai par dat jaane ki tarikh dilata hai.",
      2: "Safar-ul-Muzaffar ka mahina ahl-e-bait ki qurbaniyon, safar-e-gham aur sabr-o-shukr ki yaad se juda hai.",
      3: "Rabi-ul-Awwal ka mahina rehmat-e-aalameen, akhlaq, mohabbat aur deeni roshni ki yaad dilata hai.",
      4: "Rabi-us-Sani ka mahina auliya-e-kiram ki roohaniyat, khidmat aur deeni isteqamat ki yaad dilata hai.",
      5: "Jamadi-ul-Awwal ka mahina sabr, wafadari aur deeni waqiyat se sabq lene ka paigham deta hai.",
      6: "Jamadi-us-Sani ka mahina ibadat, taqwa, sabr aur khidmat-e-khalq ki yaad se roshan rehta hai.",
      7: "Rajab-ul-Murajjab hurmat aur ibadat ka mahina hai jisme dua, zikr aur roohani tayari ko ahmiyat milti hai.",
      8: "Shaban-ul-Muazzam aane waale Ramzan ki tayari, ibadat, durood aur tauba ka mahina mana jaata hai.",
      9: "Ramzan-ul-Mubarak rehmat, maghfirat, roze, Quran aur ibadat ka sabse barkat waala mahina hai.",
      10: "Shawwal-ul-Mukarram khushi, shukr, sadqa aur ibadat ke baad itminaan aur bhaichare ka mahina hai.",
      11: "Zil-Qadah hurmat waale mahinon mein se hai jo aman, sanyam aur deeni tiyaari ki yaad dilata hai.",
      12: "Zil-Hijjah hajj, qurbani, takbeer aur khuda ke aage sar jhukane ki mubarak ritu ka mahina hai."
    };
    var mLine = monthTheme[hm] || (mName + " ka mahina deeni ibadat aur achhe akhlaq ki yaad dilata hai.");

    var specificLine = hd + " " + mName + " " + hy + " AH (" + weekName + ", " + gStr + ") ko is mahine ki " + hd + " tareekh ke hisab se log apne rozmarra ke mamoolat, namaz, tilawat aur parivar ke saath sukh-shanti ki duaon mein guzarte hain. " + mLine + " Is khaas din par har insaan ko chahiye ki woh apne waqt ki qadr kare, zarooratmand ki madad kare, zuban aur kirdar ko paak rakhe aur aane waale kal ke liye achhe amaal jama kare. Chand darshan aur sthaniya calendar ke mutabik tareekh mein kabhi-kabhi ek din ka farq bhi ho sakta hai, isliye apne ilaqe ke calendar se bhi milan kar lein.";

    var words100 = specificLine.trim().split(/\s+/).filter(Boolean).slice(0, 100);
    return {
      kind: "normal",
      html: '<p style="margin:0;font-size:12.5px;line-height:1.7;color:var(--text);">' + escapeHtml(words100.join(" ")) + '</p>'
    };
  }

  function buildFullHinduDateArticle(gm, gd, gy, h, wd) {
    var hMaas = hinduMonthApprox[gm] || "Panchang";
    var weekName = weekdayNames[wd] || "";
    var gStr = gd + " " + gregMonthNames[gm] + " " + gy;
    var exactHindu = hinduHolidays.filter(function(x) { return x.hm === gm && x.hd === gd; });
    var kind = "normal";
    var rawText = "";

    if (exactHindu.length > 0) {
      var names = exactHindu.map(function(x) { return x.name; }).join(" · ");
      kind = "green";
      rawText = exactHindu.map(function(ev) {
        return ev.name + " (" + ev.date + "): " + (ev.detail || ev.short || ev.name);
      }).join(" ") + " Aaj " + weekName + ", " + gStr + " (" + gd + " " + hMaas + ") ko shraddhalu puja, bhakti aur parivarik mangal kamna ke saath is parv ko manate hain.";
    } else {
      rawText = gd + " " + hMaas + " (" + weekName + ", " + gStr + ") ko Hindu panchang ke anusaar nitya puja, surya arghya, daan-punya aur parivarik sukh-shanti ke saath yaad kiya jaata hai. " + hMaas + " maas ki is tithi par log apne rozmarra ke kaamon ke saath satvikta, achhe vichar aur samajik sahaard par dhyan dete hain. Sthaniya panchang aur tithi samay ke hisab se kabhi-kabhi ek din ka antar bhi dekhne ko mil sakta hai, isliye apne kshetra ke panchang ke mutabik bhi zaroor dekh lein aur parivar ke saath mangal kamna karein.";
    }

    var w100 = rawText.trim().split(/\s+/).filter(Boolean).slice(0, 100);
    return {
      kind: kind,
      html: '<p style="margin:0;font-size:12.5px;line-height:1.7;color:var(--text);">' + escapeHtml(w100.join(" ")) + '</p>'
    };
  }

  var p1InitDone = false;
  function syncPanel1DropdownsToHijri() {
    if (!gDay || !gMonth || !gYear || !hDay || !hMonth || !hYear) return;
    var curHd = parseInt(hDay.value, 10) || 1;
    var curHm = parseInt(hMonth.value, 10) || 1;
    var curHy = parseInt(hYear.value, 10) || (new Date().getFullYear() - 579);

    gDay.innerHTML = "";
    for (var d = 1; d <= 30; d++) gDay.options[gDay.options.length] = new Option(d, d);
    gMonth.innerHTML = "";
    for (var m = 1; m <= 12; m++) gMonth.options[gMonth.options.length] = new Option(hijriMonthNames[m], m);
    gYear.innerHTML = "";
    var hNow = kuwaitiCalendar(new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate(), 0);
    for (var y = hNow.year - 100; y <= hNow.year + 99; y++) gYear.options[gYear.options.length] = new Option(y, y);

    gDay.value = String(Math.min(Math.max(curHd, 1), 30));
    gMonth.value = String(Math.min(Math.max(curHm, 1), 12));
    gYear.value = String(curHy);
    p1InitDone = true;
  }

  var p2InitDone = false;
  function syncPanel2DropdownsToGregHindu() {
    if (!hDay || !hMonth || !hYear) return;
    var nowD = new Date();
    var curGd = nowD.getDate();
    var curGm = nowD.getMonth() + 1;
    var curGy = nowD.getFullYear();

    hDay.innerHTML = "";
    for (var d = 1; d <= 31; d++) hDay.options[hDay.options.length] = new Option(d, d);
    hMonth.innerHTML = "";
    for (var m = 1; m <= 12; m++) hMonth.options[hMonth.options.length] = new Option(gregMonthNames[m].slice(0, 3) + " (" + hinduMonthApprox[m] + ")", m);
    hYear.innerHTML = "";
    for (var y = curGy - 100; y <= curGy + 99; y++) hYear.options[hYear.options.length] = new Option(y, y);

    hDay.value = String(curGd);
    hMonth.value = String(curGm);
    hYear.value = String(curGy);
    p2InitDone = true;
  }

  function GregToIsl() {
    var gd = parseInt(gDay.value, 10) || today.getDate();
    var gm = parseInt(gMonth.value, 10) || (today.getMonth() + 1);
    var gy = parseInt(gYear.value, 10) || today.getFullYear();
    var maxDays = new Date(gy, gm, 0).getDate();
    if (gd > maxDays) {
      gd = maxDays;
      gDay.value = String(gd);
    }
    var moonAdj = getMoonOffset();
    var h = kuwaitiCalendar(gy, gm, gd, moonAdj);
    var wd = new Date(gy, gm - 1, gd).getDay();
    var gObj = { year: gy, month: gm, day: gd };
    var oneLineTag = getShortOneLineEventTag(h.month, h.day);
    var tagLineHtml = oneLineTag
      ? '<div style="font-size:12px;font-weight:800;color:#00ff66;margin:3px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + escapeHtml(oneLineTag) + '</div>'
      : '';
    var resultEl = document.getElementById("GregToIslResult");
    resultEl.innerHTML = "<b>" + h.day + " " + hijriMonthNames[h.month] + " " + h.year + " AH</b>" + tagLineHtml + "<span style=\x27font-size:11px;opacity:.9\x27>" + weekdayNames[wd] + " · " + gd + " " + gregMonthNames[gm] + " " + gy + "</span>";
    var infoBox = document.getElementById("gregDayInfoBox");
    var infoText = document.getElementById("gregDayInfoText");
    if (infoBox && infoText) {
      var built = buildFullIslamicDateArticle(h.month, h.day, h.year, gObj, wd);
      infoText.innerHTML = built.html;
      infoBox.style.display = "block";
      applyDayBoxGlow(infoBox, built.kind);
    }
    renderGregHolidayCountdown(gy);
    window._lastConvertedText = resultEl.innerText;
    updateMoonOffsetUI();
  }

  function IslToGreg() {
    if (!p2InitDone) syncPanel2DropdownsToGregHindu();
    var gd = parseInt(hDay.value, 10) || 1;
    var gm = parseInt(hMonth.value, 10) || 1;
    var gy = parseInt(hYear.value, 10) || new Date().getFullYear();
    var h = kuwaitiCalendar(gy, gm, gd, 0);
    var wd = new Date(gy, gm - 1, gd).getDay();
    var hMaas = hinduMonthApprox[gm] || "Panchang";
    var exactHindu = hinduHolidays.filter(function(x) { return x.hm === gm && x.hd === gd; });
    var hTag = exactHindu.length > 0 ? exactHindu.map(function(x) { return x.name; }).join(" · ") : "";
    var hTagHtml = hTag
      ? '<div style="font-size:12px;font-weight:800;color:#00ff66;margin:3px 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + escapeHtml(hTag) + '</div>'
      : '';
    var resultEl = document.getElementById("IslToGregResult");
    resultEl.innerHTML = "<b>" + gd + " " + gregMonthNames[gm] + " " + gy + " (" + hMaas + ")</b>" + hTagHtml + "<span style=\x27font-size:11px;opacity:.9\x27>" + weekdayNames[wd] + " · " + h.day + " " + hijriMonthNames[h.month] + " " + h.year + " AH</span>";
    var infoBox = document.getElementById("hijriDayInfoBox");
    var infoText = document.getElementById("hijriDayInfoText");
    if (infoBox && infoText) {
      var builtH = buildFullHinduDateArticle(gm, gd, gy, h, wd);
      infoText.innerHTML = builtH.html;
      infoBox.style.display = "block";
      applyDayBoxGlow(infoBox, builtH.kind);
    }
    renderHijriHolidayCountdown(h.year);
    window._lastConvertedText = resultEl.innerText;
  }
  gDay.addEventListener("change", GregToIsl);
  gMonth.addEventListener("change", GregToIsl);
  gYear.addEventListener("change", GregToIsl);
  hDay.addEventListener("change", IslToGreg);
  hMonth.addEventListener("change", IslToGreg);
  hYear.addEventListener("change", IslToGreg);

  try {
    var nowH = kuwaitiCalendar(today.getFullYear(), today.getMonth() + 1, today.getDate(), getMoonOffset());
    if (hYear) hYear.value = nowH.year;
    if (hMonth) hMonth.value = nowH.month;
    if (hDay) hDay.value = Math.min(nowH.day, 30);
  } catch (e) {}

  var moonMinusBtn = document.getElementById("moonOffsetMinus");
  var moonPlusBtn = document.getElementById("moonOffsetPlus");
  if (moonMinusBtn) {
    moonMinusBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      setDifference(getDifference() - 1);
      applyMoonAdjAndRefresh();
    });
  }
  if (moonPlusBtn) {
    moonPlusBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      setDifference(getDifference() + 1);
      applyMoonAdjAndRefresh();
    });
  }
  updateMoonOffsetUI();

  GregToIsl();
  renderGregHolidayCountdown(parseInt(gYear.value, 10) || new Date().getFullYear());

  var calViewYear = today.getFullYear();
  var calViewMonth = today.getMonth() + 1;
  var calMode = "muslim";
  var calHighlightDay = 0;
  var calSelectedDay = 0;
  var calControlsReady = false;

  function shortHijri(m) {
    var map = { 1: "Muharram", 2: "Safar", 3: "Rabi I", 4: "Rabi II", 5: "Jumada I", 6: "Jumada II", 7: "Rajab", 8: "Shaban", 9: "Ramadan", 10: "Shawwal", 11: "Dhul Qadah", 12: "Dhul Hijjah" };
    return map[m] || hijriMonthNames[m] || "";
  }

  function getHijriMonthBadge(gy, gm) {
    var daysInMonth = new Date(gy, gm, 0).getDate();
    var counts = {};
    var badgeAdj = getMoonOffset();
    for (var d = 1; d <= daysInMonth; d++) {
      var h = kuwaitiCalendar(gy, gm, d, badgeAdj);
      counts[h.month] = (counts[h.month] || 0) + 1;
    }
    var ordered = Object.keys(counts).map(Number).sort(function(a, b) { return a - b; });
    if (ordered.length === 0) return "";
    if (ordered.length === 1) return shortHijri(ordered[0]);
    return shortHijri(ordered[0]) + " / " + shortHijri(ordered[1]);
  }

  function getCellFestivalInfo(gy, gm, gd) {
    var h = kuwaitiCalendar(gy, gm, gd, getMoonOffset());
    var cellDateObj = new Date(gy, gm - 1, gd);
    var nowMidnight = new Date();
    nowMidnight.setHours(0, 0, 0, 0);
    if (cellDateObj < nowMidnight) {
      cellDateObj = new Date(gy + 1, gm - 1, gd);
    }
    var cellTs = cellDateObj.getTime();
    var gMatch = fixedGregHolidays.find(function(x) { return x.m === gm && x.d === gd; });

    if (calMode === "hindu") {
      if (gMatch) {
        return {
          isMajor: false,
          isHindu: false,
          isWorld: true,
          targetMs: cellTs,
          label: gMatch.name,
          detailText: gMatch.desc,
          dateText: gd + " " + gregMonthNames[gm] + " " + gy
        };
      }
      var hMatchedByDay = hinduHolidays.find(function(x) { return x.hm === gm && x.hd === gd; });
      if (hMatchedByDay) {
        return {
          isMajor: false,
          isHindu: true,
          isWorld: false,
          targetMs: cellTs,
          label: hMatchedByDay.name,
          detailText: hMatchedByDay.detail || hMatchedByDay.short || hMatchedByDay.name,
          dateText: gd + " " + gregMonthNames[gm] + " " + gy + " (" + hMatchedByDay.date + ")"
        };
      }
      var hApproxM = hinduMonthApprox[gm] || "Panchang";
      return {
        isMajor: false,
        isHindu: false,
        isWorld: false,
        targetMs: cellTs,
        label: gd + " " + hApproxM,
        detailText: gd + " " + gregMonthNames[gm] + " " + gy + " (" + hApproxM + ") Hindu panchang tithi.",
        dateText: gd + " " + gregMonthNames[gm] + " " + gy
      };
    }

    var mMatch = islamicHolidays.find(function(x) { return x.hm === h.month && x.hd === h.day; });
    if (mMatch) {
      return {
        isMajor: true,
        isWorld: false,
        targetMs: cellTs,
        label: mMatch.name,
        detailText: mMatch.short || mMatch.detail || mMatch.name,
        dateText: h.day + " " + hijriMonthNames[h.month] + " " + h.year + " AH (" + gd + " " + gregMonthNames[gm] + " " + gy + ")"
      };
    }
    if (gMatch) {
      return {
        isMajor: false,
        isWorld: true,
        targetMs: cellTs,
        label: gMatch.name,
        detailText: gMatch.desc,
        dateText: gd + " " + gregMonthNames[gm] + " " + gy + " (" + h.day + " " + hijriMonthNames[h.month] + " " + h.year + " AH)"
      };
    }
    var mName = hijriMonthNames[h.month] || "Hijri";
    return {
      isMajor: false,
      isWorld: false,
      targetMs: cellTs,
      label: h.day + " " + mName + " Festival",
      detailText: h.day + " " + mName + " (" + h.year + " AH) ka deeni aur calender mauqa.",
      dateText: h.day + " " + mName + " " + h.year + " AH (" + gd + " " + gregMonthNames[gm] + " " + gy + ")"
    };
  }

  function getHolidayLabelForGregDay(gy, gm, gd) {
    var info = getCellFestivalInfo(gy, gm, gd);
    return info ? info.label : "";
  }

  function fillHolidayDropdown() {
    var hSel = document.getElementById("calHolidaySelect");
    if (!hSel) return;
    hSel.innerHTML = '<option value="">Holiday jump...</option>';
    if (calMode === "hindu") {
      [
        { n: "Makar Sankranti", m: 1, d: 14 }, { n: "Holi (approx)", m: 3, d: 14 },
        { n: "Independence Day", m: 8, d: 15 }, { n: "Gandhi Jayanti", m: 10, d: 2 },
        { n: "Diwali (approx)", m: 11, d: 1 }
      ].forEach(function(x) { hSel.options[hSel.options.length] = new Option(x.n, "g-" + x.m + "-" + x.d); });
    } else {
      [
        { n: "Islamic New Year", hm: 1, hd: 1 }, { n: "Ashura", hm: 1, hd: 10 }, { n: "Mawlid al-Nabi", hm: 3, hd: 12 },
        { n: "Ramadan Start", hm: 9, hd: 1 }, { n: "Eid al-Fitr", hm: 10, hd: 1 }, { n: "Eid al-Adha", hm: 12, hd: 10 }
      ].forEach(function(x) { hSel.options[hSel.options.length] = new Option(x.n + " (Hijri)", "i-" + x.hm + "-" + x.hd); });
      fixedGregHolidays.forEach(function(h) { hSel.options[hSel.options.length] = new Option(h.name, "g-" + h.m + "-" + h.d); });
    }
  }

  function jumpToHoliday(val) {
    if (!val) { calHighlightDay = 0; renderFullCalendar(); return; }
    var parts = val.split("-");
    var mSel = document.getElementById("calMonthSelect");
    var ySel = document.getElementById("calYearSelect");
    if (parts[0] === "g") {
      calViewMonth = parseInt(parts[1], 10);
      calHighlightDay = parseInt(parts[2], 10);
      if (mSel) mSel.value = calViewMonth;
      renderFullCalendar();
    } else if (parts[0] === "i") {
      var hm = parseInt(parts[1], 10);
      var hd = parseInt(parts[2], 10);
      var now = new Date();
      var hy0 = kuwaitiCalendar(now.getFullYear(), now.getMonth() + 1, now.getDate(), 0).year;
      for (var y = hy0; y <= hy0 + 2; y++) {
        var g = hijriToGregExact(y, hm, hd);
        var dt = new Date(g.year, g.month - 1, g.day);
        if (dt >= new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
          calViewYear = g.year;
          calViewMonth = g.month;
          calHighlightDay = g.day;
          if (mSel) mSel.value = calViewMonth;
          if (ySel) ySel.value = calViewYear;
          renderFullCalendar();
          return;
        }
      }
    }
  }

  function animateCalChange(dir, cb) {
    var grid = document.getElementById("fullCalendarGrid");
    if (!grid) { if (cb) cb(); return; }
    grid.classList.remove("slide-left", "slide-right");
    void grid.offsetWidth;
    if (dir < 0) grid.classList.add("slide-right");
    else if (dir > 0) grid.classList.add("slide-left");
    setTimeout(function() {
      if (cb) cb();
      grid.classList.remove("slide-left", "slide-right");
    }, 180);
  }

  function shiftCalMonth(dir) {
    calViewMonth += dir;
    if (calViewMonth < 1) { calViewMonth = 12; calViewYear--; }
    if (calViewMonth > 12) { calViewMonth = 1; calViewYear++; }
    calHighlightDay = 0;
    var mSel = document.getElementById("calMonthSelect");
    var ySel = document.getElementById("calYearSelect");
    if (mSel) mSel.value = calViewMonth;
    if (ySel) ySel.value = calViewYear;
    animateCalChange(dir, function() { renderFullCalendar(); });
  }

  function initFullCalendarControls() {
    var mSel = document.getElementById("calMonthSelect");
    var ySel = document.getElementById("calYearSelect");
    var hSel = document.getElementById("calHolidaySelect");
    if (!mSel || !ySel) return;
    if (!calControlsReady) {
      mSel.innerHTML = "";
      for (var i = 1; i <= 12; i++) mSel.options[mSel.options.length] = new Option(gregMonthNames[i], i);
      var cy = new Date().getFullYear();
      ySel.innerHTML = "";
      for (var y = cy - 100; y <= cy + 100; y++) ySel.options[ySel.options.length] = new Option(y, y);
      fillHolidayDropdown();
      mSel.onchange = function() { calViewMonth = parseInt(mSel.value, 10); calHighlightDay = 0; renderFullCalendar(); };
      ySel.onchange = function() { calViewYear = parseInt(ySel.value, 10); calHighlightDay = 0; renderFullCalendar(); };
      if (hSel) hSel.onchange = function() { jumpToHoliday(hSel.value); };
      var prevB = document.getElementById("calPrevMonth");
      var nextB = document.getElementById("calNextMonth");
      var todB = document.getElementById("calTodayBtn");
      var musB = document.getElementById("calModeMuslim");
      var hinB = document.getElementById("calModeHindu");
      if (prevB) prevB.onclick = function() { shiftCalMonth(-1); };
      if (nextB) nextB.onclick = function() { shiftCalMonth(1); };
      if (todB) todB.onclick = function() {
        var n = new Date();
        calViewYear = n.getFullYear();
        calViewMonth = n.getMonth() + 1;
        calHighlightDay = 0;
        mSel.value = calViewMonth;
        ySel.value = calViewYear;
        animateCalChange(0, function() { renderFullCalendar(); });
      };
      if (musB) musB.onclick = function() {
        calMode = "muslim";
        musB.classList.add("active");
        if (hinB) hinB.classList.remove("active");
        fillHolidayDropdown();
        calHighlightDay = 0;
        renderFullCalendar();
      };
      if (hinB) hinB.onclick = function() {
        calMode = "hindu";
        hinB.classList.add("active");
        if (musB) musB.classList.remove("active");
        initFullCalendarControls();
        fillHolidayDropdown();
        calHighlightDay = 0;
        renderFullCalendar();
        if (typeof switchHolidayTab === "function") switchHolidayTab("hindu");
        else if (typeof renderHolidays === "function") renderHolidays("hindu");
      };
      calControlsReady = true;
    }
    mSel.value = calViewMonth;
    ySel.value = calViewYear;
    fillHolidayDropdown();
  }

  function renderFullCalendar() {
    var grid = document.getElementById("fullCalendarGrid");
    if (!grid) return;
    if (!calControlsReady) initFullCalendarControls();
    if (!calViewYear || isNaN(calViewYear)) calViewYear = new Date().getFullYear();
    if (!calViewMonth || isNaN(calViewMonth) || calViewMonth < 1 || calViewMonth > 12) calViewMonth = new Date().getMonth() + 1;
    var first = new Date(calViewYear, calViewMonth - 1, 1);
    var startWd = first.getDay();
    var daysInMonth = new Date(calViewYear, calViewMonth, 0).getDate();
    var nowDt = new Date();
    var prevHMonth = null;
    var modeLabel = calMode === "hindu" ? (hinduMonthApprox[calViewMonth] || "") : getHijriMonthBadge(calViewYear, calViewMonth);

    var html =
      '<div class="full-cal-titlebar">' +
        "<span>" + gregMonthNames[calViewMonth] + " " + calViewYear + "</span>" +
        (modeLabel ? '<span class="cal-title-mode">' + escapeHtml(modeLabel) + "</span>" : "") +
      "</div>" +
      '<div class="full-cal-header"><div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div></div>' +
      '<div class="full-cal-body">';

    var calMoonAdj = getMoonOffset();
    for (var e = 0; e < startWd; e++) html += '<div class="full-cal-cell empty"></div>';
    for (var d = 1; d <= daysInMonth; d++) {
      var isToday = (d === nowDt.getDate() && calViewMonth === nowDt.getMonth() + 1 && calViewYear === nowDt.getFullYear());
      var wd = new Date(calViewYear, calViewMonth - 1, d).getDay();
      var h = kuwaitiCalendar(calViewYear, calViewMonth, d, calMoonAdj);
      var hol = getHolidayLabelForGregDay(calViewYear, calViewMonth, d);
      var hLabel = String(h.day);
      if (calMode === "muslim") {
        if (prevHMonth !== h.month) {
          hLabel = h.day + " " + hijriMonthNames[h.month].slice(0, 3);
          prevHMonth = h.month;
        }
      } else {
        hLabel = weekdayNames[wd].slice(0, 3);
      }
      var cls = ["full-cal-cell"];
      if (isToday) cls.push("today");
      var festInfo = getCellFestivalInfo(calViewYear, calViewMonth, d);
      if (festInfo.isWorld) cls.push("has-world-holiday");
      else if (festInfo.isHindu) cls.push("has-hindu-holiday");
      else if (festInfo.isMajor) cls.push("has-holiday");
      if (calHighlightDay === d) cls.push("hol-glow");
      if (calSelectedDay === d) cls.push("selected-day");
      html +=
        '<div class="' + cls.join(" ") + '" data-day="' + d + '">' +
          '<div class="g-num">' + d + "</div>" +
          '<div class="h-num">' + escapeHtml(hLabel) + "</div>" +
          '<div class="cal-fest-label">' + escapeHtml(festInfo.label) + "</div>" +
        "</div>";
    }
    html += "</div>";
    grid.innerHTML = html;

    grid.querySelectorAll(".full-cal-cell[data-day]").forEach(function(cell) {
      var longPressTimer = null;
      var didLongPress = false;
      var day = parseInt(cell.dataset.day, 10);
      var festInfo = getCellFestivalInfo(calViewYear, calViewMonth, day);

      function triggerLongPressPage() {
        didLongPress = true;
        openArticleFullPage(festInfo.label, festInfo.dateText, festInfo.isWorld ? "international" : (calMode === "hindu" ? "hindu" : "islamic"), festInfo.detailText, festInfo.targetMs);
      }

      cell.addEventListener("contextmenu", function(ev) {
        ev.preventDefault();
        triggerLongPressPage();
      });
      cell.addEventListener("touchstart", function() {
        didLongPress = false;
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(triggerLongPressPage, 480);
      }, { passive: true });
      cell.addEventListener("touchend", function() { clearTimeout(longPressTimer); }, { passive: true });
      cell.addEventListener("touchmove", function() { clearTimeout(longPressTimer); }, { passive: true });

      cell.addEventListener("mousedown", function(ev) {
        if (ev.button !== 0) return;
        didLongPress = false;
        clearTimeout(longPressTimer);
        longPressTimer = setTimeout(triggerLongPressPage, 550);
      });
      cell.addEventListener("mouseup", function() { clearTimeout(longPressTimer); });
      cell.addEventListener("mouseleave", function() { clearTimeout(longPressTimer); });

      cell.addEventListener("click", function() {
        if (didLongPress) { didLongPress = false; return; }
        calSelectedDay = day;
        calHighlightDay = 0;
        var h = kuwaitiCalendar(calViewYear, calViewMonth, day, getMoonOffset());
        var wd = new Date(calViewYear, calViewMonth - 1, day).getDay();
        var hol = getHolidayLabelForGregDay(calViewYear, calViewMonth, day);
        var txt = day + " " + gregMonthNames[calViewMonth] + " " + calViewYear + " · " + weekdayNames[wd] + " · " + h.day + " " + hijriMonthNames[h.month] + " " + h.year + " AH";
        if (hol) txt += " · " + hol;
        window._lastConvertedText = txt;
        window._calSelectedDate = { gy: calViewYear, gm: calViewMonth, gd: day, text: txt };
        renderFullCalendar();
        showToast("Selected: " + day + " " + gregMonthNames[calViewMonth] + " " + calViewYear + " (Long press for article)");
      });
    });
  }

  function getHolidayList(type) {
    if (type === "islamic") return islamicHolidays;
    if (type === "hindu") return hinduHolidays;
    return internationalHolidays;
  }

  var currentHolidayTabType = "islamic";
  var holSearchInp = document.getElementById("holidayListSearchInput");
  if (holSearchInp) {
    holSearchInp.addEventListener("input", function() {
      renderHolidays(currentHolidayTabType);
    });
  }

  function openHolidayDetail(type, idx) {
    var list = getHolidayList(type);
    var h = list[idx];
    if (!h) return;
    var ts = 0;
    if (h.hm && h.hd) {
      ts = getNextGregDateForHijri(null, h.hm, h.hd).dateObj.getTime();
    }
    openArticleFullPage(h.name, h.date || "", type || "islamic", h.short || h.desc || h.detail || "", ts);
  }

  function renderHolidays(type) {
    currentHolidayTabType = type || "islamic";
    var container = document.getElementById("holidayListContainer");
    if (!container) return;
    container.innerHTML = "";
    var list = getHolidayList(currentHolidayTabType);
    var q = (holSearchInp && holSearchInp.value) ? holSearchInp.value.trim().toLowerCase() : "";

    list.forEach(function(h, idx) {
      var descStr = h.short || h.desc || "";
      var hay = ((h.name || "") + " " + (h.date || "") + " " + descStr).toLowerCase();
      if (q && hay.indexOf(q) === -1) return;

      var card = document.createElement("div");
      card.className = "holiday-card";
      var rightCountdownHtml = "";
      if (h.hm && h.hd) {
        var nextInfo = getNextGregDateForHijri(null, h.hm, h.hd);
        var dtShort = nextInfo.dateObj.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
        rightCountdownHtml =
          '<div class="h-remain" data-target="' + nextInfo.dateObj.getTime() + '">' +
            '<span class="h-rem-lbl">Reminder</span>' +
            '<span class="h-rem-dt">' + escapeHtml(dtShort) + '</span>' +
            '<b class="live-remain">' + formatRemain(nextInfo.dateObj.getTime() - Date.now()) + '</b>' +
          '</div>';
      }
      card.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">' +
          '<div style="flex:1;min-width:0;overflow:hidden;">' +
            '<div class="holiday-title">' + highlightSearchTerm(h.name, q) + "</div>" +
            '<div class="holiday-date">Timing / Date: ' + highlightSearchTerm(h.date, q) + "</div>" +
            '<div class="holiday-desc">' + highlightSearchTerm(descStr, q) + "</div>" +
          '</div>' +
          rightCountdownHtml +
        '</div>';
      card.addEventListener("click", function() { openHolidayDetail(currentHolidayTabType, idx); });
      container.appendChild(card);
    });
  }

  var holTab1 = document.getElementById("holTab1");
  var holTab2 = document.getElementById("holTab2");
  var holTab3 = document.getElementById("holTab3");
  function switchHolidayTab(type) {
    if (holTab1) holTab1.classList.toggle("active", type === "islamic");
    if (holTab2) holTab2.classList.toggle("active", type === "hindu");
    if (holTab3) holTab3.classList.toggle("active", type === "international");
    renderHolidays(type);
  }
  if (holTab1) holTab1.addEventListener("click", function() { switchHolidayTab("islamic"); });
  if (holTab2) holTab2.addEventListener("click", function() { switchHolidayTab("hindu"); });
  if (holTab3) holTab3.addEventListener("click", function() { switchHolidayTab("international"); });

  var holDetailBack = document.getElementById("holidayDetailBack");
  if (holDetailBack) {
    holDetailBack.addEventListener("click", function() {
      var page = document.getElementById("holidayDetailPage");
      if (page) page.style.display = "none";
      document.body.style.overflow = "";
    });
  }

  var history = [];
  var recoveryTrash = [];
  try {
    var savedHist = localStorage.getItem("israr_hijri_history_v2");
    if (savedHist) history = JSON.parse(savedHist);
    var savedTrash = localStorage.getItem("israr_hijri_recovery_v2");
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash);
  } catch (e) { history = []; recoveryTrash = []; }

  function saveHist(text) {
    text = String(text || "").trim();
    if (!text) return;
    try {
      var raw = localStorage.getItem("israr_hijri_history_v2");
      if (raw) { var p = JSON.parse(raw); if (Array.isArray(p)) history = p; }
    } catch (e) {}
    if (history.length > 0 && history[0].text === text) { renderHist(); return; }
    var words = text.split(/\s+/).filter(Boolean).length;
    var chars = text.length;
    var e = { id: Date.now() + Math.floor(Math.random() * 999), text: text, words: words, chars: chars, timestamp: new Date().toISOString(), reminderActive: true };
    history.unshift(e);
    if (history.length > 200) {
      var overflow = history.splice(200);
      recoveryTrash = overflow.concat(recoveryTrash);
      localStorage.setItem("israr_hijri_recovery_v2", JSON.stringify(recoveryTrash));
    }
    localStorage.setItem("israr_hijri_history_v2", JSON.stringify(history));
    renderHist();
  }

  var btnSaveDate = document.getElementById("btnSaveDate");
  if (btnSaveDate) {
    btnSaveDate.addEventListener("click", function(ev) {
      if (ev) { ev.preventDefault(); ev.stopPropagation(); }
      var textToSave = "";
      if (window._calSelectedDate && window._calSelectedDate.text) {
        textToSave = window._calSelectedDate.text;
      } else {
        var p1Active = !p1 || p1.style.display !== "none";
        var el = document.getElementById(p1Active ? "GregToIslResult" : "IslToGregResult");
        textToSave = el ? (el.innerText || el.textContent || "").trim() : "";
        if ((!textToSave || /Select a date/i.test(textToSave)) && window._lastConvertedText) {
          textToSave = String(window._lastConvertedText).trim();
        }
      }
      if (textToSave && !/Select a date/i.test(textToSave) && textToSave.length > 5) {
        saveHist(textToSave);
        showToast("Date saved to History + Reminder ON");
        addUserActivity("Save Date", textToSave.substring(0, 35), "");
      } else {
        showToast("Pehle date convert karo ya calendar se date select karo!");
      }
    });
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


  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function closeEditPage() {
    var page = document.getElementById("editAlarmPage");
    if (page) page.style.display = "none";
    document.body.style.overflow = "";
  }

  function openEditPage(id) {
    var item = history.find(function(h) { return String(h.id) === String(id); });
    if (!item) return;
    var page = document.getElementById("editAlarmPage");
    if (page) page.remove();
    page = document.createElement("div");
    page.id = "editAlarmPage";
    page.className = "edit-page-wrap";
    var dayChecks = WEEK_DAYS.map(function(d) {
      return '<label style="display:flex;align-items:center;gap:6px;font-size:12px;min-width:110px;"><input type="checkbox" class="edit-day-cb" value="' + d.i + '" style="width:16px;height:16px;" /> ' + d.name + "</label>";
    }).join("");
    var ringOpts = BUILTIN_RINGTONES.map(function(r) { return '<option value="' + r.id + '">' + r.name + "</option>"; }).join("");
    var durOpts = RING_DURATIONS.map(function(d) { return '<option value="' + d.sec + '">' + d.label + "</option>"; }).join("");
    function goBackToHistoryBox() {
      closeEditPage();
      var histBox = document.getElementById("historySectionBox");
      if (histBox) {
        setTimeout(function() {
          try { histBox.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
        }, 40);
      }
    }

    page.innerHTML =
      '<div class="edit-page-card" style="max-height:90vh;overflow-y:auto;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<h3 style="margin:0;font-size:15px;"><i class="fas fa-edit"></i> Edit Reminder</h3>' +
        "</div>" +
        '<div style="font-size:12px;opacity:.85;margin-bottom:10px;" id="editDateLabel"></div>' +
        '<label style="font-size:12px;display:block;margin-bottom:4px;">1. Date &amp; Time</label>' +
        '<input type="datetime-local" id="editAlarmTime" step="1" />' +
        '<label style="font-size:12px;display:block;margin:10px 0 4px;">2. Message</label>' +
        '<textarea id="editAlarmMsg" placeholder="Message likho..."></textarea>' +
        '<label style="font-size:12px;display:block;margin:10px 0 6px;">3. Repeat days</label>' +
        '<div id="editDaysRow" style="display:flex;flex-wrap:wrap;gap:8px 12px;margin-bottom:8px;">' + dayChecks + "</div>" +
        '<label style="font-size:12px;display:block;margin:10px 0 4px;">4. Ringtone &amp; Duration</label>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<select id="editRingtoneSelect" style="flex:1;min-width:140px;padding:8px;border-radius:8px;background:var(--btn-bg);color:var(--text);border:1px solid var(--border);">' + ringOpts + "</select>" +
          '<select id="editRingDuration" style="flex:1;min-width:120px;padding:8px;border-radius:8px;background:var(--btn-bg);color:var(--text);border:1px solid var(--border);">' + durOpts + "</select>" +
        "</div>" +
        '<div style="display:flex;gap:8px;margin-top:16px;">' +
          '<button class="sec-btn sec-btn-accent" id="editUpdateBtn" type="button" style="flex:1;">Update</button>' +
          '<button class="sec-btn" id="editCancelBtn" type="button" style="flex:1;">Cancel</button>' +
        "</div>" +
      "</div>";
    document.body.appendChild(page);
    document.getElementById("editCancelBtn").onclick = goBackToHistoryBox;
    document.getElementById("editDateLabel").textContent = item.text || "";
    var msgEl = document.getElementById("editAlarmMsg");
    var timeEl = document.getElementById("editAlarmTime");
    var ringSel = document.getElementById("editRingtoneSelect");
    var durSel = document.getElementById("editRingDuration");
    msgEl.value = item.message || "";
    ringSel.value = item.builtinRingtone || "melody";
    durSel.value = String(item.ringDurationSec || 120);
    var days = Array.isArray(item.repeatDays) ? item.repeatDays.map(Number) : [];
    page.querySelectorAll(".edit-day-cb").forEach(function(cb) { cb.checked = days.includes(Number(cb.value)); });
    var baseTs = (item.alarmTime && item.alarmTime > Date.now()) ? item.alarmTime : (Date.now() + 60000);
    var d = new Date(baseTs);
    timeEl.value = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

    document.getElementById("editUpdateBtn").onclick = function() {
      var msg = (msgEl.value || "").trim();
      if (!msg) { showToast("Message likho!"); try { msgEl.focus(); } catch (e) {} return; }
      var timeVal = timeEl.value;
      var ts = timeVal ? new Date(timeVal).getTime() : (Date.now() + 60000);
      if (isNaN(ts)) ts = Date.now() + 60000;
      var repeatDays = Array.from(page.querySelectorAll(".edit-day-cb:checked")).map(function(cb) { return Number(cb.value); });
      var idx = history.findIndex(function(h) { return String(h.id) === String(id); });
      if (idx > -1) {
        var wc = countWordsChars(msg);
        history[idx].message = msg.slice(0, 600);
        history[idx].msgWords = wc.words;
        history[idx].msgChars = wc.chars;
        history[idx].alarmTime = ts;
        history[idx].reminderActive = true;
        history[idx].alarmFired = false;
        history[idx].repeatDays = repeatDays;
        history[idx].ringDurationSec = Number(durSel.value) || 120;
        history[idx].builtinRingtone = ringSel.value || "melody";
        history[idx].updatedAt = new Date().toISOString();
        try { localStorage.setItem("israr_hijri_history_v2", JSON.stringify(history)); } catch (e) {}
        playBuiltinRingtone(history[idx].builtinRingtone);
      }
      renderHist();
      goBackToHistoryBox();
      showToast("Message update ho gaya ✓");
    };
    page.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function openInfoPage(id) {
    try {
      var list = JSON.parse(localStorage.getItem("israr_hijri_history_v2") || "[]");
      if (Array.isArray(list) && list.length > 0) history = list;
    } catch (e) {}
    var item = history.find(function(h) { return String(h.id) === String(id); });
    if (!item) return;
    var page = document.getElementById("infoAlarmPage");
    if (!page) {
      page = document.createElement("div");
      page.id = "infoAlarmPage";
      page.className = "info-page-wrap";
      page.innerHTML =
        '<div class="info-page-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<h3 style="margin:0;font-size:15px;"><i class="fas fa-info-circle"></i> Reminder Info</h3>' +
            '<button class="sec-btn" id="infoPageClose" type="button">&times; Close</button>' +
          "</div>" +
          '<div id="infoBody" style="font-size:12.5px;line-height:1.65;"></div>' +
          '<button class="sec-btn" id="infoSpeakBtn" type="button" style="width:100%;margin-top:14px;height:38px;">Speak Message</button>' +
        "</div>";
      document.body.appendChild(page);
      document.getElementById("infoPageClose").onclick = function() {
        try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
        page.style.display = "none";
        document.body.style.overflow = "";
      };
    }
    var msg = item.message || "(No custom message set)";
    var alarmStr = item.alarmTime ? new Date(item.alarmTime).toLocaleString() : "Not set";
    document.getElementById("infoBody").innerHTML =
      "<div><b>Date selected:</b><br>" + escapeHtml(item.text) + "</div>" +
      '<div style="margin-top:10px;"><b>Message:</b><br>' + escapeHtml(msg) + "</div>" +
      '<div style="margin-top:10px;"><b>Notification time:</b> ' + escapeHtml(alarmStr) + "</div>";
    document.getElementById("infoSpeakBtn").onclick = function() {
      speakAlarmMessage(msg);
    };
    page.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function shareAlarmLink(item) {
    var fullPageUrl = (window.location && window.location.href) ? window.location.href : "https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html";
    var pageTitle = document.title || "Israr Tool Zone Hijri Date Converter PRO";
    if (navigator.share) {
      navigator.share({
        title: pageTitle,
        url: fullPageUrl
      }).catch(function(err) {
        if (!err || err.name !== "AbortError") {
          israrCopyText(fullPageUrl).then(function() { showToast("Page link copied!"); });
        }
      });
    } else {
      israrCopyText(fullPageUrl).then(function() { showToast("Page link copied!"); });
    }
  }

  function loadHist() {
    try {
      var rawH = localStorage.getItem("israr_hijri_history_v2");
      if (rawH) history = JSON.parse(rawH);
      var rawR = localStorage.getItem("israr_hijri_recovery_v2");
      if (rawR) recoveryTrash = JSON.parse(rawR);
    } catch (e) {}
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    if (!historyList) return;
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch && historySearch.value ? historySearch.value : "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm);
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
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var snippet = String(item.text || "").replace(/\n/g, " - ");
      var highlightedText = highlightSearchTerm(snippet, searchTerm);
      var remOn = !!item.reminderActive;
      var hasAlarm = !!item.alarmTime;

      var msgPreviewHtml = item.message
        ? '<div style="font-size:11.5px;font-weight:700;color:#00e676;margin-top:3px;word-break:break-word;">Message: ' + escapeHtml(item.message) + '</div>'
        : "";
      div.innerHTML =
        '<div class="hist-click-area" style="cursor:pointer;overflow:hidden;width:100%;">' +
          '<div class="hist-text-line">' + highlightedText + "</div>" +
          msgPreviewHtml +
          '<div class="hist-time-line">' + dateStr + (hasAlarm ? " · " + new Date(item.alarmTime).toLocaleString() : "") + "</div>" +
        "</div>" +
        '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin:4px 0;">' +
          '<label class="reminder-toggle" onclick="event.stopPropagation()">' +
            '<input type="checkbox" data-reminder ' + (remOn ? "checked" : "") + "> Reminder " + (remOn ? "ON" : "OFF") +
          "</label>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-edit>Edit</button>' +
          '<button type="button" class="h-btn" data-alarm-share>Share</button>' +
          '<button type="button" class="h-btn" data-info>Info</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        showToast("Saved date: " + snippet.substring(0, 40));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      var remInput = div.querySelector("[data-reminder]");
      if (remInput) {
        remInput.addEventListener("change", function(e) {
          e.stopPropagation();
          var on = !!remInput.checked;
          var idx = history.findIndex(function(h) { return Number(h.id) === Number(item.id); });
          if (idx > -1) {
            history[idx].reminderActive = on;
            localStorage.setItem("israr_hijri_history_v2", JSON.stringify(history));
            showToast(on ? "Reminder ON" : "Reminder OFF");
            renderHist();
          }
        });
      }

      div.querySelector("[data-edit]").addEventListener("click", function(e) { e.stopPropagation(); openEditPage(item.id); });
      div.querySelector("[data-alarm-share]").addEventListener("click", function(e) { e.stopPropagation(); shareAlarmLink(item); });
      div.querySelector("[data-info]").addEventListener("click", function(e) { e.stopPropagation(); openInfoPage(item.id); });
      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item? It will move to Recovery.")) {
          var rem = history.find(function(h) { return Number(h.id) === Number(item.id); });
          if (rem) {
            rem.reminderActive = false;
            rem.alarmTime = null;
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_hijri_recovery_v2", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return Number(h.id) !== Number(item.id); });
          localStorage.setItem("israr_hijri_history_v2", JSON.stringify(history));
          renderHist();
        }
      });

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });

  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0) return;
    showThemedConfirm(
      "All Delete Confirm",
      "Kya aap Converted Date History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_hijri_recovery_v2", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_hijri_history_v2");
        renderHist();
      }
    );
  });

  setInterval(function() {
    document.querySelectorAll(".h-remain[data-target]").forEach(function(el) {
      var t = parseInt(el.getAttribute("data-target"), 10);
      var b = el.querySelector(".live-remain");
      if (b) b.textContent = formatRemain(t - Date.now());
    });
  }, 1000);

  if (historyList) {
    historyList.addEventListener("click", function(ev) {
      var btn = ev.target && ev.target.closest("button[data-edit], button[data-alarm-share], button[data-info]");
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();
      var card = btn.closest(".hist-item");
      var id = card ? card.dataset.id : "";
      if (!id) return;
      if (btn.hasAttribute("data-edit")) openEditPage(id);
      else if (btn.hasAttribute("data-alarm-share")) {
        var found = history.find(function(h) { return String(h.id) === String(id); });
        if (found) shareAlarmLink(found);
      } else if (btn.hasAttribute("data-info")) openInfoPage(id);
    }, true);
  }

  loadHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Hijri Date Converter PRO – Complete User Guide", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Hijri Date Converter PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Hijri Date Converter PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Hijri Date Converter PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Hijri Date Converter PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "रोज़मर्रा की ज़िंदगी में जब हमें किसी इस्लामिक महीने, रमज़ान, ईद, आशूरा या किसी आने वाली तारीख़ का सही हिसाब लगाना होता है, to Israr Tool Zone के <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> पर दिया गया Hijri Date Converter PRO आपके ब्राउज़र के अंदर ही तुरंत तारीख़ बदल देता है.",
    "दैनिक जीवन में जब हमें किसी इस्लामी महीने, रमज़ान, ईद, आशूरा या किसी आगामी तिथि का सही हिसाब लगाना होता है, तो Israr Tool Zone के <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> पर उपलब्ध Hijri Date Converter PRO आपके ब्राउज़र के भीतर ही तुरंत तिथि परिवर्तित कर देता है।",
    "In everyday life, whenever you need to check an Islamic month, Ramadan, Eid, Ashura, or an upcoming date, Israr Tool Zone's <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> runs inside your browser to convert Gregorian to Hijri and Hijri to Gregorian dates immediately. कार्य",
    "روزمرہ زندگی میں جب ہمیں کسی اسلامی مہینے، رمضان، عید یا کسی آنے والی تاریخ کا حساب لگانا ہو تو Israr Tool Zone کے <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> پر موجود Hijri Date Converter PRO براہِ راست آپ کے براؤزر میں تاریخ تبدیل کر دیتا ہے۔ कार्य"
  ],
  [
    "1. Hijri Date Converter PRO क्या है?",
    "1. Hijri Date Converter PRO क्या है?",
    "1. What Is Hijri Date Converter PRO?",
    "1. Hijri Date Converter PRO کیا ہے؟"
  ],
  [
    "एक लाइन इंट्रो: डेट कन्वर्ज़न का काम देखें.",
    "एक लाइन इंट्रो: तिथि रूपांतरण का कार्य देखें।",
    "One-line intro: see how date conversion works.",
    "ایک لائن تعارف: تاریخ کی تبدیلی کا کام دیکھیں۔"
  ],
  [
    "सेक्शन 1 में <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 1 में <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 1 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> with clear controls. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 1 میں <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ सरल گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 1.1:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 1.1:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 1.1:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 1.1:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 1.2:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 1.2:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 1.2:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 1.2:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 1.3:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 1.3:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 1.3:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 1.3:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 1.4:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 1.4:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 1.4:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 1.4:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "2. हेडर, मेनू और VIP बटन",
    "2. हेडर, मेनू और VIP बटन",
    "2. Header, Menu & VIP Buttons",
    "2. ہیڈر، مینو اور VIP بٹنز"
  ],
  [
    "एक लाइन इंट्रो: हेडर और बटन का इस्तेमाल देखें.",
    "एक लाइन इंट्रो: हेडर और बटन का उपयोग देखें।",
    "One-line intro: see header and action buttons.",
    "ایک لائن تعارف: ہیڈر اور بٹنز کا استعمال دیکھیں۔"
  ],
  [
    "एक लाइन का छोटा सा इंट्रो: सेक्शन 2 में टूल के इस हिस्से का काम आम बोलचाल में समझते हैं. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "एक पंक्ति का संक्षिप्त परिचय: अनुभाग 2 में टूल के इस भाग का कार्य सरल शब्दों में समझते हैं। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Quick one-line note: section 2 explains how this part of the tool works in everyday use. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "ایک لائن کا مختصر تعارف: سیکشن 2 میں اس حصے کا کام آسان الفاظ میں جانیں۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "सेक्शन 2 में <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. तेज़ बनाती इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 2 में <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। तेज़ बनाती इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 2 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> with clear controls. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 2 میں <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 2.1:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 2.1:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 2.1:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 2.1:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 2.2:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 2.2:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 2.2:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 2.2:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 2.3:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 2.3:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 2.3:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 2.3:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "3. कैलेंडर, काउंटडाउन और Save Date",
    "3. कैलेंडर, काउंटडाउन और Save Date",
    "3. Calendar, Countdown & Save Date",
    "3. کیلنڈر، کاؤنٹ ڈاؤن اور Save Date"
  ],
  [
    "एक लाइन इंट्रो: कैलेंडर और काउंटडाउन का इस्तेमाल देखें.",
    "एक लाइन इंट्रो: कैलेंडर और काउंटडाउन का उपयोग देखें।",
    "One-line intro: see calendar and live countdowns.",
    "ایک لائن تعارف: کیلنڈر اور کاؤنٹ ڈاؤن کا استعمال دیکھیں۔"
  ],
  [
    "3. फ़ुल कैलेंडर ग्रिड, हॉलिडे जंप, काउंटडाउन और Save Date का सही इस्तेमाल इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "3. पूर्ण कैलेंडर ग्रिड, अवकाश जंप, काउंटडाउन और Save Date का सही उपयोग इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "3. Full Calendar Grid, Holiday Jump, Live Countdowns, and Save Date Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "3. مکمل کیلنڈر گرڈ، ہالی ڈے جمپ، کاؤنٹ ڈاؤن اور Save Date کا استعمال گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "एक लाइन का छोटा सा इंट्रो: सेक्शन 3 में टूल के इस हिस्से का काम आम बोलचाल में समझते हैं. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "एक पंक्ति का संक्षिप्त परिचय: अनुभाग 3 में टूल के इस भाग का कार्य सरल शब्दों में समझते हैं। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Quick one-line note: section 3 explains how this part of the tool works in everyday use. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "ایک لائن کا مختصر تعارف: سیکشن 3 میں اس حصے کا کام آسان الفاظ میں جانیں۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "सेक्शन 3 में <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. तेज़ बनाती इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 3 में <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। तेज़ बनाती इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 3 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech Tool Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> with clear controls. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 3 میں <a href=\"https://isrartoolzone.blogspot.com/p/text-to-speech-speech-to-text-voice.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text to Speech Tool Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 3.1:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 3.1:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 3.1:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 3.1:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 3.2:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 3.2:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 3.2:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 3.2:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "4. हिस्ट्री, रिकवरी और JSON बैकअप",
    "4. हिस्ट्री, रिकवरी और JSON बैकअप",
    "4. History, Recovery & JSON Backup",
    "4. ہسٹری، ریکوری اور JSON بیک اپ"
  ],
  [
    "एक लाइन इंट्रो: हिस्ट्री, रिकवरी और बैकअप देखें.",
    "एक लाइन इंट्रो: इतिहास, रिकवरी और बैकअप देखें।",
    "One-line intro: see history, recovery, and backup.",
    "ایک لائن تعارف: ہسٹری، ریکوری اور بیک اپ دیکھیں۔"
  ],
  [
    "<strong>नोट 3:</strong> ज़रूरी तारीख़ें हमेशा ध्यान से चेक और सेव रखें. कार्य इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>सूचना 3:</strong> महत्वपूर्ण तिथियाँ सदैव ध्यान से जाँचें और सहेजें। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Note 3:</strong> Always double-check important dates and save them for easy access later. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نوٹ 3:</strong> اہم تاریخیں ہمیشہ چیک اور محفوظ رکھیں۔ यह گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "4. Converted Date History, सर्च हाईलाइट, रिकवरी और JSON बैकअप इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "4. Converted Date History, खोज हाईलाइट, रिकवरी और JSON बैकअप इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "4. Converted Date History, Search Highlight, Recovery, and JSON Backup Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "4. Converted Date History، سرچ ہائی لائٹ، ریکوری اور JSON بیک اپ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "एक लाइन का छोटा सा इंट्रो: सेक्शन 4 में टूल के इस हिस्से का काम आम बोलचाल में समझते हैं. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "एक पंक्ति का संक्षिप्त परिचय: अनुभाग 4 में टूल के इस भाग का कार्य सरल शब्दों में समझते हैं। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Quick one-line note: section 4 explains how this part of the tool works in everyday use. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "ایک لائن کا مختصر تعارف: سیکشن 4 میں اس حصے کا کام آسان الفاظ میں جانیں۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "सेक्शन 4 में <a href=\"https://isrartoolzone.blogspot.com/p/advance-html-viewer-code-live-preview.html\" target=\"_blank\" rel=\"noopener noreferrer\">Advance HTML Viewer Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. यह इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 4 में <a href=\"https://isrartoolzone.blogspot.com/p/advance-html-viewer-code-live-preview.html\" target=\"_blank\" rel=\"noopener noreferrer\">Advance HTML Viewer Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। यह इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 4 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/advance-html-viewer-code-live-preview.html\" target=\"_blank\" rel=\"noopener noreferrer\">Advance HTML Viewer Tool Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> with clear controls. कार्य Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 4 میں <a href=\"https://isrartoolzone.blogspot.com/p/advance-html-viewer-code-live-preview.html\" target=\"_blank\" rel=\"noopener noreferrer\">Advance HTML Viewer Tool Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 4.1:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 4.1:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 4.1:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 4.1:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "5. रिलेटेड टूल्स और फ़ुटर लेआउट",
    "5. रिलेटेड टूल्स और फ़ुटर लेआउट",
    "5. Related Tools & Footer Layout",
    "5. ریلیٹڈ ٹولز اور فوٹر لے آؤٹ"
  ],
  [
    "एक लाइन इंट्रो: रिलेटेड टूल्स और फ़ुटर देखें.",
    "एक लाइन इंट्रो: रिलेटेड टूल्स और फ़ुटर देखें।",
    "One-line intro: see related tools and footer.",
    "ایک لائن تعارف: ریلیٹڈ ٹولز اور فوٹر دیکھیں۔"
  ],
  [
    "<strong>पॉइंट 4.4:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 4.4:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 4.4:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 4.4:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>नोट 4:</strong> ज़रूरी तारीख़ें हमेशा ध्यान से चेक और सेव रखें. कार्य इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>सूचना 4:</strong> महत्वपूर्ण तिथियाँ सदैव ध्यान से जाँचें और सहेजें। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Note 4:</strong> Always double-check important dates and save them for easy access later. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نوٹ 4:</strong> اہم تاریخیں ہمیشہ چیک اور محفوظ رکھیں۔ यह گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, राउंडेड फ़ुटर और रिस्पॉन्सिव लेआउट इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "5. संबंधित टूल्स कार्ड्स, गोल कोनों वाला फ़ुटर और उत्तरदायी लेआउट इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "5. Related Tools Cards, Rounded Footer, and Responsive Layout Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "5. ریلیٹڈ ٹولز کارڈز، گول کناروں والا فوٹر اور ریسپانسیو لے آؤٹ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "एक लाइन का छोटा सा इंट्रो: सेक्शन 5 में टूल के इस हिस्से का काम आम बोलचाल में समझते हैं. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "एक पंक्ति का संक्षिप्त परिचय: अनुभाग 5 में टूल के इस भाग का कार्य सरल शब्दों में समझते हैं। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Quick one-line note: section 5 explains how this part of the tool works in everyday use. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "ایک لائن کا مختصر تعارف: سیکشن 5 میں اس حصے کا کام آسان الفاظ میں جانیں۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "सेक्शन 5 में <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 5 में <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 5 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> with clear controls. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 5 میں <a href=\"https://isrartoolzone.blogspot.com/p/hijri-date-converter-islamic-calendar.html\" target=\"_blank\" rel=\"noopener noreferrer\">Hijri Date Converter Islamic Calendar Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "6. 5-लैंग्वेज स्विचर और निष्कर्ष",
    "6. 5-भाषा स्विचर और निष्कर्ष",
    "6. 5-Language Switcher & Conclusion",
    "6. 5 زبانوں کا سوئچر اور نتیجہ"
  ],
  [
    "एक लाइन इंट्रो: भाषा बदलने का तरीक़ा देखें.",
    "एक लाइन इंट्रो: भाषा बदलने का तरीका देखें।",
    "One-line intro: see how 5-language switching works.",
    "ایک لائن تعارف: زبان تبدیل کرنے کا طریقہ دیکھیں۔"
  ],
  [
    "<strong>पॉइंट 5.3:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 5.3:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 5.3:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 5.3:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 5.4:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 5.4:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 5.4:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 5.4:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>नोट 5:</strong> ज़रूरी तारीख़ें हमेशा ध्यान से चेक और सेव रखें. कार्य इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>सूचना 5:</strong> महत्वपूर्ण तिथियाँ सदैव ध्यान से जाँचें और सहेजें। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Note 5:</strong> Always double-check important dates and save them for easy access later. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نوٹ 5:</strong> اہم تاریخیں ہمیشہ چیک اور محفوظ رکھیں۔ यह گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "6. 5-लैंग्वेज इंस्टेंट आर्टिकल स्विचर और फ़ाइनल कन्क्लूज़न इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "6. 5-Language Instant Article Switcher and Final Conclusion Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "एक लाइन का छोटा सा इंट्रो: सेक्शन 6 में टूल के इस हिस्से का काम आम बोलचाल में समझते हैं. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "एक पंक्ति का संक्षिप्त परिचय: अनुभाग 6 में टूल के इस भाग का कार्य सरल शब्दों में समझते हैं। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Quick one-line note: section 6 explains how this part of the tool works in everyday use. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "ایک لائن کا مختصر تعارف: سیکشن 6 میں اس حصے کا کام آسان الفاظ میں جانیں۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "सेक्शन 6 में <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> के साथ टूल की कार्यप्रणाली आसान शब्दों में बताई गई है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "अनुभाग 6 में <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> के साथ टूल की कार्यप्रणाली स्पष्ट रूप से समझाई गई है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "Section 6 covers how the tool works alongside <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> with clear controls. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "سیکشن 6 میں <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Word Counter Tool Page</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Portal</a> کے ساتھ ٹول کے استعمال کی تفصیل دی گئی ہے۔ सरल گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 6.1:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 6.1:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 6.1:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 6.1:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 6.2:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 6.2:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 6.2:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 6.2:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 6.3:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 6.3:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 6.3:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 6.3:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>पॉइंट 6.4:</strong> इस फ़ीचर से रोज़मर्रा का काम तेज़ और साफ़ होता है. इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>बिंदु 6.4:</strong> इस सुविधा से दैनिक कार्य तेज़ और सुव्यवस्थित होता है। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Point 6.4:</strong> This feature keeps daily date lookup, calendar browsing, and saving fast and clear. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نکتہ 6.4:</strong> اس سہولت سے روزمرہ کا کام تیز اور آسان رہتا ہے۔ گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
  ],
  [
    "<strong>नोट 6:</strong> ज़रूरी तारीख़ें हमेशा ध्यान से चेक और सेव रखें. कार्य इस्लामिक और ग्रेगोरियन तारीख़ों को मिलाना, कैलेंडर देखना और ज़रूरी तारीख़ें सेव रखना अब ब्राउज़र के अंदर ही आसान हो गया है। इससे आपको किसी बाहरी ऐप या भारी चार्ट की ज़रूरत नहीं पड़ती और हर जानकारी तुरंत मिल जाती है।",
    "<strong>सूचना 6:</strong> महत्वपूर्ण तिथियाँ सदैव ध्यान से जाँचें और सहेजें। इस्लामी और ग्रेगोरियन तिथियों का मिलान, कैलेंडर देखना और महत्वपूर्ण तिथियाँ सहेजना अब ब्राउज़र के भीतर ही सरल हो गया है। इससे आपको किसी बाहरी ऐप या चार्ट की आवश्यकता नहीं रहती और सभी विवरण तुरंत उपलब्ध रहते हैं।",
    "<strong>Note 6:</strong> Always double-check important dates and save them for easy access later. Matching Gregorian and Hijri dates, browsing monthly calendars, and saving key dates work right inside your browser without extra apps or slow lookups, keeping everyday date planning fast and organized.",
    "<strong>نوٹ 6:</strong> اہم تاریخیں ہمیشہ چیک اور محفوظ رکھیں۔ यह گریگورین اور ہجری تاریخوں کا حساب، کیلنڈر دیکھنا اور اہم تاریخیں محفوظ رکھنا اب براؤزر کے اندر ہی آسان ہو گیا ہے جس سے روزمرہ کا کام تیز اور منظم رہتا ہے۔"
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
      try { return JSON.parse(localStorage.getItem("israr_hijri_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_hijri_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_hijri_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_hijri_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Converted Date History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Converted Date History!");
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
          a.download = "hijri_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_HijriConverter_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Converted Date History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_HijriConverter_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Hijri Date Converter PRO",
          backupType: "Converted Date History",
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
            alert("Converted Date History backup successfully imported and restored!");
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


/* 7. FAST THEME-STYLED DATE / MONTH / YEAR POPUP PICKER + DARK GREEN DOT + NO STICKY TAP SHADOW */
(function() {
  function initThemeSelectPopups() {
    var modal = document.getElementById("hcThemeSelectModal");
    var titleEl = document.getElementById("hcThemePickerTitle");
    var closeBtn = document.getElementById("hcThemePickerClose");
    var searchWrap = document.getElementById("hcThemePickerSearchWrap");
    var searchInp = document.getElementById("hcThemePickerSearch");
    var listEl = document.getElementById("hcThemePickerList");
    if (!modal || !listEl) return;

    var activeSelect = null;
    var openedAt = 0;

    function lockBgScroll(lock) {
      try {
        document.documentElement.style.overflow = lock ? "hidden" : "";
        document.body.style.overflow = lock ? "hidden" : "";
      } catch (e) {}
    }

    modal.addEventListener("touchmove", function(ev) {
      if (!ev.target || !ev.target.closest(".hc-theme-picker-list")) {
        ev.preventDefault();
      }
    }, { passive: false });

    function closePicker() {
      modal.classList.remove("active");
      activeSelect = null;
      if (searchInp) searchInp.value = "";
      lockBgScroll(false);
    }

    function renderOptions(filterText) {
      if (!activeSelect) return;
      var q = String(filterText || "").trim().toLowerCase();
      var curVal = String(activeSelect.value);
      var frag = document.createDocumentFragment();
      var selectedBtn = null;

      Array.from(activeSelect.options).forEach(function(opt) {
        var label = opt.textContent || opt.label || opt.value;
        if (q && label.toLowerCase().indexOf(q) === -1) return;
        var isSel = String(opt.value) === curVal;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "hc-theme-picker-opt" + (isSel ? " selected" : "");
        btn.innerHTML = '<span>' + label.replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</span><span class="opt-dot">' + (isSel ? "●" : "") + '</span>';
        btn.onclick = function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (Date.now() - openedAt < 220) return;
          var selRef = activeSelect;
          closePicker();
          if (selRef) {
            selRef.value = opt.value;
            selRef.dispatchEvent(new Event("change", { bubbles: true }));
          }
        };
        frag.appendChild(btn);
        if (isSel) selectedBtn = btn;
      });

      listEl.innerHTML = "";
      listEl.appendChild(frag);

      if (selectedBtn) {
        try {
          listEl.scrollTop = Math.max(0, selectedBtn.offsetTop - listEl.clientHeight / 2 + selectedBtn.clientHeight / 2);
        } catch (e) {}
      }
    }

    function openPickerFor(sel) {
      activeSelect = sel;
      openedAt = Date.now();
      var lbl = "";
      if (sel.id) {
        var lblEl = document.querySelector('label[for="' + sel.id + '"]');
        if (lblEl) lbl = lblEl.textContent.trim();
      }
      if (!lbl) {
        if (sel.id === "calMonthSelect") lbl = "Select Month";
        else if (sel.id === "calYearSelect") lbl = "Select Year";
        else if (sel.id === "calHolidaySelect") lbl = "Holiday Jump";
        else lbl = "Select Option";
      } else {
        lbl = "Select " + lbl;
      }
      titleEl.textContent = lbl;
      if (searchWrap) {
        searchWrap.style.display = sel.options.length > 24 ? "block" : "none";
      }
      if (searchInp) searchInp.value = "";
      lockBgScroll(true);
      modal.classList.add("active");
      renderOptions("");
    }

    if (searchInp) {
      searchInp.addEventListener("input", function() {
        renderOptions(searchInp.value);
      });
    }
    if (closeBtn) closeBtn.onclick = closePicker;
    modal.onclick = function(ev) {
      if (ev.target === modal && Date.now() - openedAt >= 220) closePicker();
    };
    document.addEventListener("keydown", function(ev) {
      if (ev.key === "Escape" && modal.classList.contains("active")) closePicker();
    });

    function bindSelectElement(sel) {
      if (sel.dataset.themePickerBound) return;
      sel.dataset.themePickerBound = "1";
      sel.addEventListener("mousedown", function(ev) {
        ev.preventDefault();
        try { sel.blur(); } catch (e) {}
      });
      sel.addEventListener("click", function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        try { sel.blur(); } catch (e) {}
        openPickerFor(sel);
      });
      sel.addEventListener("keydown", function(ev) {
        if (ev.key === "Enter" || ev.key === " " || ev.key === "ArrowDown") {
          ev.preventDefault();
          openPickerFor(sel);
        }
      });
    }

    document.querySelectorAll("select.hc-select-field").forEach(bindSelectElement);

    document.addEventListener("click", function(ev) {
      var target = ev.target && ev.target.closest("button, .sec-btn, .h-btn, .bst-vip-btn, .hc-toggle-btn, .holiday-card, .hc-holiday-item, .full-cal-cell, .hist-item");
      if (target && typeof target.blur === "function") {
        try { target.blur(); } catch (e) {}
      }
    }, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeSelectPopups);
  } else {
    initThemeSelectPopups();
  }
})();

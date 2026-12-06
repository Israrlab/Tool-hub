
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
  try { idx = parseInt(localStorage.getItem("israr_tts_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tts_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_tts_theme_idx", String(idx)); localStorage.setItem("israr_tts_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_tts_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_tts_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. BIJLI CALCULATOR PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initBijliCalculatorTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initBijliCalculatorTool);
    return;
  }

  var locationData = {
    "India": {
      "Uttar Pradesh": [
        "Kanpur Nagar","Kanpur Dehat","Lucknow","Varanasi","Agra","Noida (Gautam Buddha Nagar)","Ghaziabad","Prayagraj","Meerut","Bareilly","Aligarh","Moradabad","Saharanpur","Gorakhpur","Firozabad","Jhansi","Muzaffarnagar","Mathura","Rampur","Shahjahanpur","Ayodhya","Ambedkar Nagar","Amethi","Amroha","Auraiya","Azamgarh","Baghpat","Bahraich","Ballia","Balrampur","Banda","Barabanki","Basti","Bhadohi","Bijnor","Budaun","Bulandshahr","Chandauli","Chitrakoot","Deoria","Etah","Etawah","Farrukhabad","Fatehpur","Gonda","Hamirpur","Hapur","Hardoi","Hathras","Jalaun","Jaunpur","Kannauj","Kasganj","Kaushambi","Kushinagar","Lakhimpur Kheri","Lalitpur","Maharajganj","Mahoba","Mainpuri","Mau","Mirzapur","Pilibhit","Pratapgarh","Raebareli","Sambhal","Sant Kabir Nagar","Shamli","Shravasti","Siddharthnagar","Sitapur","Sonbhadra","Sultanpur","Unnao"
      ],
      "Maharashtra": [
        "Mumbai City","Mumbai Suburban","Pune","Nagpur","Nashik","Thane","Chhatrapati Sambhajinagar","Solapur","Amravati","Kolhapur","Nanded","Sangli","Jalgaon","Akola","Latur","Ahmednagar","Dhule","Jalna","Parbhani","Beed","Osmanabad","Ratnagiri","Sindhudurg","Satara","Buldhana","Washim","Yavatmal","Wardha","Bhandara","Gondia","Chandrapur","Gadchiroli","Palghar","Raigad","Hingoli","Nandurbar"
      ],
      "Delhi": [
        "New Delhi","North Delhi","South Delhi","East Delhi","West Delhi","Central Delhi","North East Delhi","North West Delhi","South East Delhi","South West Delhi","Shahdara","Dwarka","Rohini","Karol Bagh","Saket","Janakpuri","Laxmi Nagar"
      ],
      "Karnataka": [
        "Bengaluru Urban","Bengaluru Rural","Mysuru","Hubballi-Dharwad","Mangaluru (Dakshina Kannada)","Belagavi","Kalaburagi","Davanagere","Ballari","Vijayapura","Shivamogga","Tumakuru","Mandya","Hassan","Chikkamagaluru","Udupi","Kodagu","Chitradurga","Kolar","Chikkaballapur","Bidar","Raichur","Koppal","Gadag","Haveri","Bagalkot","Uttara Kannada","Chamarajanagar","Ramanagara","Yadgir","Vijayanagara"
      ],
      "Tamil Nadu": [
        "Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tirunelveli","Tiruppur","Vellore","Erode","Thoothukudi","Thanjavur","Dindigul","Kanchipuram","Chengalpattu","Tiruvallur","Cuddalore","Villupuram","Kallakurichi","Nagapattinam","Mayiladuthurai","Tiruvarur","Ramanathapuram","Virudhunagar","Sivaganga","Theni","Kanniyakumari","Karur","Namakkal","Ariyalur","Perambalur","Krishnagiri","Dharmapuri","Tirupattur","Ranipet","Tenkasi","Nilgiris"
      ],
      "Gujarat": [
        "Ahmedabad","Surat","Vadodara","Rajkot","Gandhinagar","Bhavnagar","Jamnagar","Junagadh","Anand","Kheda","Bharuch","Navsari","Valsad","Vapi","Mehsana","Patan","Banaskantha","Sabarkantha","Aravalli","Panchmahal","Dahod","Mahisagar","Surendranagar","Morbi","Amreli","Gir Somnath","Porbandar","Botad","Kutch","Narmada","Tapi","Dang"
      ],
      "West Bengal": [
        "Kolkata","Howrah","North 24 Parganas","South 24 Parganas","Paschim Bardhaman","Purba Bardhaman","Darjeeling","Kalimpong","Jalpaiguri","Alipurduar","Cooch Behar","Uttar Dinajpur","Dakshin Dinajpur","Malda","Murshidabad","Nadia","Hooghly","Purba Medinipur","Paschim Medinipur","Jhargram","Bankura","Purulia","Birbhum"
      ],
      "Rajasthan": [
        "Jaipur","Jodhpur","Kota","Bikaner","Ajmer","Udaipur","Bhilwara","Alwar","Bharatpur","Sikar","Jhunjhunu","Churu","Nagaur","Pali","Jalore","Sirohi","Barmer","Jaisalmer","Banswara","Dungarpur","Pratapgarh","Rajsamand","Chittorgarh","Bundi","Jhalawar","Baran","Sawai Madhopur","Karauli","Dausa","Tonk","Hanumangarh","Sri Ganganagar"
      ],
      "Madhya Pradesh": [
        "Indore","Bhopal","Jabalpur","Gwalior","Ujjain","Sagar","Dewas","Satna","Ratlam","Rewa","Chhindwara","Morena","Bhind","Guna","Shivpuri","Vidisha","Raisen","Sehore","Hoshangabad (Narmadapuram)","Betul","Harda","Khargone","Khandwa","Barwani","Alirajpur","Jhabua","Dhar","Mandsaur","Neemuch","Shajapur","Agar Malwa","Rajgarh","Damoh","Panna","Tikamgarh","Niwari","Chhatarpur","Umaria","Shahdol","Anuppur","Sidhi","Singrauli","Seoni","Balaghat","Mandla","Dindori"
      ],
      "Bihar": [
        "Patna","Gaya","Bhagalpur","Muzaffarpur","Purnia","Darbhanga","Bihar Sharif (Nalanda)","Arrah (Bhojpur)","Begusarai","Katihar","Munger","Chapra (Saran)","Siwan","Gopalganj","Motihari (East Champaran)","Bettiah (West Champaran)","Sitamarhi","Sheohar","Madhubani","Samastipur","Khagaria","Saharsa","Supaul","Madhepura","Araria","Kishanganj","Banka","Jamui","Lakhisarai","Sheikhpura","Nawada","Jehanabad","Arwal","Aurangabad","Rohtas (Sasaram)","Buxar","Vaishali (Hajipur)"
      ],
      "Punjab": [
        "Ludhiana","Amritsar","Jalandhar","Patiala","Bathinda","Mohali (SAS Nagar)","Hoshiarpur","Pathankot","Gurdaspur","Kapurthala","Tarn Taran","Firozpur","Fazilka","Faridkot","Sri Muktsar Sahib","Moga","Barnala","Sangrur","Mansa","Fatehgarh Sahib","Rupnagar","SBS Nagar (Nawanshahr)","Malerkotla"
      ],
      "Haryana": [
        "Faridabad","Gurugram","Panipat","Ambala","Yamunanagar","Rohtak","Hisar","Karnal","Sonipat","Panchkula","Kurukshetra","Kaithal","Jind","Fatehabad","Sirsa","Bhiwani","Charkhi Dadri","Jhajjar","Rewari","Mahendragarh","Palwal","Nuh (Mewat)"
      ],
      "Telangana": [
        "Hyderabad","Warangal","Nizamabad","Karimnagar","Khammam","Nalgonda","Mahabubnagar","Adilabad","Mancherial","Nirmal","Jagtial","Peddapalli","Rajanna Sircilla","Kamareddy","Sangareddy","Medak","Siddipet","Yadadri Bhuvanagiri","Suryapet","Bhadradri Kothagudem","Mahabubabad","Mulugu","Jayashankar Bhupalpally","Narayanpet","Nagarkurnool","Wanaparthy","Jogulamba Gadwal","Vikarabad","Rangareddy","Medchal-Malkajgiri"
      ],
      "Andhra Pradesh": [
        "Visakhapatnam","Vijayawada (NTR)","Guntur","Nellore (Sri Potti Sriramulu)","Kurnool","Tirupati","Kakinada","East Godavari","West Godavari","Eluru","Krishna","Bapatla","Palnadu","Prakasam","YSR Kadapa","Annamayya","Chittoor","Anantapur","Sri Sathya Sai","Nandyal","Vizianagaram","Parvathipuram Manyam","Srikakulam"
      ],
      "Kerala": [
        "Thiruvananthapuram","Kochi (Ernakulam)","Kozhikode","Thrissur","Kollam","Kannur","Malappuram","Palakkad","Alappuzha","Kottayam","Idukki","Pathanamthitta","Wayanad","Kasaragod"
      ],
      "Jharkhand": [
        "Ranchi","Jamshedpur (East Singhbhum)","Dhanbad","Bokaro","Deoghar","Hazaribagh","Giridih","Koderma","Chatra","Ramgarh","Palamu (Medininagar)","Garhwa","Latehar","Lohardaga","Gumla","Simdega","Khunti","West Singhbhum (Chaibasa)","Seraikela Kharsawan","Jamtara","Dhumka","Godda","Sahibganj","Pakur"
      ],
      "Chhattisgarh": [
        "Raipur","Bhilai (Durg)","Bilaspur","Korba","Rajnandgaon","Raigarh","Ambikapur (Surguja)","Jagdalpur (Bastar)","Dhamtari","Mahasamund","Kanker","Dantewada","Bijapur","Sukma","Narayanpur","Kondagaon","Kabirdham","Bemetara","Balod","Baloda Bazar","Gariaband","Mungeli","Janjgir-Champa","Sakti","Surajpur","Balrampur","Jashpur"
      ],
      "Uttarakhand": [
        "Dehradun","Haridwar","Roorkee","Haldwani (Nainital)","Rudrapur (Udham Singh Nagar)","Rishikesh","Almora","Pithoragarh","Champawat","Bageshwar","Pauri Garhwal","Tehri Garhwal","Chamoli (Gopeshwar)","Rudraprayag","Uttarkashi"
      ],
      "Odisha": [
        "Bhubaneswar (Khordha)","Cuttack","Rourkela (Sundargarh)","Berhampur (Ganjam)","Sambalpur","Puri","Balasore","Bhadrak","Baripada (Mayurbhanj)","Kendujhar","Jajpur","Kendrapara","Jagatsinghpur","Nayagarh","Khordha","Angul","Dhenkanal","Bargarh","Jharsuguda","Deogarh","Subarnapur","Balangir","Nuapada","Kalahandi","Rayagada","Nabarangpur","Koraput","Malkangiri","Gajapati","Boudh","Kandhamal"
      ],
      "Assam": [
        "Guwahati (Kamrup Metropolitan)","Dibrugarh","Silchar (Cachar)","Jorhat","Tezpur (Sonitpur)","Nagaon","Tinsukia","Barpeta","Dhubri","Goalpara","Bongaigaon","Kokrajhar","Chirang","Baksa","Udalguri","Darrang","Morigaon","Hojai","Golaghat","Sibsagar","Charaideo","Majuli","Lakhimpur","Dhemaji","Karbi Anglong","West Karbi Anglong","Dima Hasao","Hailakandi","Karimganj"
      ]
    },
    "United States": {
      "California": ["Los Angeles","San Francisco","San Diego","San Jose","Sacramento","Fresno","Oakland","Long Beach","Bakersfield","Anaheim","Santa Ana","Riverside","Stockton","Irvine"],
      "Texas": ["Houston","San Antonio","Dallas","Austin","Fort Worth","El Paso","Arlington","Corpus Christi","Plano","Laredo","Lubbock","Irving"],
      "New York": ["New York City","Buffalo","Rochester","Yonkers","Syracuse","Albany","New Rochelle","Mount Vernon","Schenectady","Utica"],
      "Florida": ["Miami","Orlando","Tampa","Jacksonville","Tallahassee","Fort Lauderdale","St. Petersburg","Hialeah","Port St. Lucie","Cape Coral"],
      "Illinois": ["Chicago","Aurora","Naperville","Joliet","Rockford","Springfield","Elgin","Peoria"]
    },
    "United Kingdom": {
      "England": ["London","Manchester","Birmingham","Liverpool","Leeds","Sheffield","Bristol","Newcastle","Nottingham","Leicester","Coventry","Bradford","Southampton","Reading"],
      "Scotland": ["Glasgow","Edinburgh","Aberdeen","Dundee","Inverness","Stirling","Perth"],
      "Wales": ["Cardiff","Swansea","Newport","Wrexham","Bangor","Bridgend"],
      "Northern Ireland": ["Belfast","Derry / Londonderry","Lisburn","Newry","Bangor"]
    },
    "Pakistan": {
      "Punjab": ["Lahore","Faisalabad","Rawalpindi","Multan","Gujranwala","Sialkot","Bahawalpur","Sargodha","Sheikhupura","Rahim Yar Khan","Gujrat","Jhelum","Kasur","Okara","Sahiwal","Dera Ghazi Khan"],
      "Sindh": ["Karachi","Hyderabad","Sukkur","Larkana","Nawabshah (Shaheed Benazirabad)","Mirpur Khas","Jacobabad","Khairpur","Shikarpur","Thatta"],
      "Khyber Pakhtunkhwa": ["Peshawar","Mardan","Abbottabad","Swat (Mingora)","Kohat","Bannu","Dera Ismail Khan","Mansehra","Haripur","Nowshera","Charsadda"],
      "Balochistan": ["Quetta","Gwadar","Turbat","Khuzdar","Chaman","Hub","Zhob","Sibi","Loralai"],
      "Islamabad Capital Territory": ["Islamabad","Rawat","Bani Gala","Tarlai"]
    },
    "United Arab Emirates": {
      "Dubai": ["Dubai City","Deira","Jumeirah","Bur Dubai","Al Barsha","Business Bay","Marina","Mirdif","Jebel Ali"],
      "Abu Dhabi": ["Abu Dhabi City","Al Ain","Khalifa City","Mussafah","Al Dhafra","Yas Island","Reem Island"],
      "Sharjah": ["Sharjah City","Khor Fakkan","Kalba","Al Dhaid","Muwaileh"],
      "Ajman": ["Ajman City","Masfout","Manama"],
      "Ras Al Khaimah": ["Ras Al Khaimah City","Al Hamra","Digdaga"]
    }
  };

  var countrySelect = document.getElementById("countrySelect");
  var stateSelect = document.getElementById("stateSelect");
  var citySelect = document.getElementById("citySelect");
  var calcBtn = document.getElementById("calcBtn");
  var loaderCont = document.getElementById("loaderCont");
  var loaderNum = document.getElementById("loaderNum");
  var resultsArea = document.getElementById("resultsArea");
  var toast = document.getElementById("toast");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  var currentBillData = null;
  var dueTimerInterval = null;
  var history = [];
  var recoveryTrash = [];

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2500);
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

  Object.keys(locationData).forEach(function(c) {
    var o = document.createElement("option");
    o.value = c;
    o.textContent = c;
    if (c === "India") o.selected = true;
    countrySelect.appendChild(o);
  });

  function updateStates() {
    var states = locationData[countrySelect.value] ? Object.keys(locationData[countrySelect.value]) : [];
    stateSelect.innerHTML = "";
    states.forEach(function(s) {
      var o = document.createElement("option");
      o.value = s;
      o.textContent = s;
      stateSelect.appendChild(o);
    });
    updateCities();
  }

  function updateCities() {
    var c = countrySelect.value;
    var s = stateSelect.value;
    var cities = (locationData[c] && locationData[c][s]) ? locationData[c][s] : ["Main City", "North Zone", "South Zone"];
    citySelect.innerHTML = "";
    cities.forEach(function(ci) {
      var o = document.createElement("option");
      o.value = ci;
      o.textContent = ci;
      citySelect.appendChild(o);
    });
  }

  function getRatePerUnit(country, state, city, connType) {
    var rate = 6.5;
    if (country === "India") {
      var stRates = {
        "Uttar Pradesh": 6.20, "Maharashtra": 7.85, "Delhi": 6.50, "Karnataka": 7.10,
        "Tamil Nadu": 6.75, "Gujarat": 6.45, "West Bengal": 6.90, "Rajasthan": 6.80,
        "Madhya Pradesh": 6.55, "Bihar": 6.30, "Punjab": 6.40, "Haryana": 6.65,
        "Telangana": 6.85, "Andhra Pradesh": 6.70, "Kerala": 6.60, "Jharkhand": 6.45,
        "Chhattisgarh": 6.25, "Uttarakhand": 5.95
      };
      rate = stRates[state] || 6.50;
      if (["Mumbai", "Bengaluru", "Chennai", "New Delhi", "Hyderabad", "Pune"].indexOf(city) !== -1) rate += 0.30;
      if (["Lucknow", "Kanpur", "Varanasi", "Agra", "Moradabad", "Meerut"].indexOf(city) !== -1) rate -= 0.10;
    } else if (country === "United States") {
      rate = 12.50;
    } else if (country === "United Kingdom") {
      rate = 18.00;
    } else if (country === "Pakistan") {
      rate = 8.50;
    } else if (country === "United Arab Emirates") {
      rate = 9.50;
    }
    if (connType === "Commercial") rate = Math.round(rate * 1.35 * 100) / 100;
    return Math.round(rate * 100) / 100;
  }

  function getHelpline(country, state, city) {
    if (country === "India") {
      var stateHelp = {
        "Uttar Pradesh": "1912", "Maharashtra": "18001023435", "Delhi": "19123",
        "Karnataka": "1912", "Tamil Nadu": "1912", "Gujarat": "19120",
        "West Bengal": "18003453000", "Rajasthan": "18001806507", "Madhya Pradesh": "1912",
        "Bihar": "1912", "Punjab": "1912", "Haryana": "18001804334",
        "Telangana": "18004250028", "Andhra Pradesh": "1912", "Kerala": "1912",
        "Jharkhand": "18003456570", "Chhattisgarh": "18002334687", "Uttarakhand": "18004190405"
      };
      if (state === "Uttar Pradesh" && /lucknow|kanpur|varanasi|prayagraj|meerut|ghaziabad|noida/i.test(city || "")) return "18001803002";
      return stateHelp[state] || "1912";
    }
    if (country === "Pakistan") return "118";
    if (country === "United Arab Emirates") return "991";
    if (country === "United Kingdom") return "105";
    return "1912";
  }

  function getFixedAndMeterCharges(country, state, city, connType, meterType, loadKw) {
    loadKw = Math.max(1, parseInt(loadKw, 10) || 1);
    var fixedPerKw = 110;
    var meterRent = 15;
    if (country === "India") {
      var domesticUrban = { "Uttar Pradesh": 110, "Maharashtra": 130, "Delhi": 125, "Karnataka": 120, "Tamil Nadu": 100, "Gujarat": 115 };
      if (connType === "Domestic") {
        fixedPerKw = domesticUrban[state] || 110;
      } else {
        fixedPerKw = loadKw <= 4 ? 330 : 450;
      }
      if (meterType === "Smart Meter") {
        meterRent = state === "Uttar Pradesh" ? 40 : 50;
      } else {
        meterRent = state === "Maharashtra" ? 25 : 15;
      }
    } else {
      fixedPerKw = connType === "Commercial" ? 200 : 120;
      meterRent = meterType === "Smart Meter" ? 60 : 25;
    }
    return { fixedPerKw: fixedPerKw, fixedCharge: fixedPerKw * loadKw, meterRent: meterRent };
  }

  function updateLiveRate() {
    try {
      var country = countrySelect.value || "India";
      var state = stateSelect.value || "Uttar Pradesh";
      var city = citySelect.value || "";
      var connType = (document.getElementById("connTypeSelect") || {}).value || "Domestic";
      var meterType = (document.getElementById("meterTypeSelect") || {}).value || "Normal Meter";
      var loadKw = parseInt((document.getElementById("loadCapacitySelect") || {}).value, 10) || 1;
      var rate = getRatePerUnit(country, state, city, connType);
      var charges = getFixedAndMeterCharges(country, state, city, connType, meterType, loadKw);
      var helpline = getHelpline(country, state, city);

      var rateEl = document.getElementById("liveRateValue");
      var stateEl = document.getElementById("liveRateState");
      var meterEl = document.getElementById("liveMeterCharge");
      var fixedEl = document.getElementById("liveFixedCharge");
      var helpEl = document.getElementById("liveHelpline");
      var helpCall = document.getElementById("liveHelplineCall");

      if (rateEl) rateEl.textContent = "₹ " + rate.toFixed(2);
      if (stateEl) stateEl.textContent = "(" + state + (connType === "Commercial" ? " • Commercial" : " • Domestic") + ")";
      if (meterEl) meterEl.textContent = "₹ " + charges.meterRent + (meterType === "Smart Meter" ? " (Smart)" : " (Normal)");
      if (fixedEl) fixedEl.textContent = "₹ " + charges.fixedCharge + " (" + loadKw + "×₹" + charges.fixedPerKw + ")";
      if (helpEl) helpEl.textContent = helpline;
      if (helpCall) helpCall.href = "tel:" + helpline.replace(/[^\d+]/g, "");
    } catch (e) {}
  }

  countrySelect.addEventListener("change", function() { updateStates(); updateLiveRate(); });
  stateSelect.addEventListener("change", function() { updateCities(); updateLiveRate(); });
  citySelect.addEventListener("change", updateLiveRate);
  ["connTypeSelect", "meterTypeSelect", "loadCapacitySelect"].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", updateLiveRate);
  });

  updateStates();
  try {
    if (stateSelect.querySelector('option[value="Uttar Pradesh"]')) {
      stateSelect.value = "Uttar Pradesh";
      updateCities();
    }
    if (citySelect.querySelector('option[value="Kanpur"]')) {
      citySelect.value = "Kanpur";
    }
  } catch (e) {}
  updateLiveRate();

  function loadStorageData() {
    try {
      var sh = localStorage.getItem("israr_bijlicalc_history_v2");
      history = sh ? JSON.parse(sh) : [];
      var st = localStorage.getItem("israr_bijlicalc_recovery_v2");
      recoveryTrash = st ? JSON.parse(st) : [];
    } catch (e) {
      history = [];
      recoveryTrash = [];
    }
  }
  loadStorageData();

  function saveHist(entryText, detailsObj) {
    loadStorageData();
    var e = {
      id: Date.now(),
      text: entryText,
      details: detailsObj,
      words: entryText.split(/\s+/).filter(Boolean).length,
      chars: entryText.length,
      timestamp: new Date().toISOString()
    };
    history.unshift(e);
    if (history.length > 200) history.pop();
    localStorage.setItem("israr_bijlicalc_history_v2", JSON.stringify(history));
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

  function getAccountTransactions(accountNo) {
    return history.filter(function(h) { return h.details && String(h.details.accountNo) === String(accountNo); });
  }

  function renderTxnList(accountNo) {
    var txnSection = document.getElementById("txnSection");
    var txnList = document.getElementById("txnList");
    var txnTotal = document.getElementById("txnTotal");
    if (!txnSection || !txnList || !txnTotal) return;
    var txns = getAccountTransactions(accountNo);
    if (!txns.length) { txnSection.style.display = "none"; return; }
    txnSection.style.display = "block";
    var total = 0;
    txnList.innerHTML = "";
    txns.forEach(function(t, idx) {
      var d = t.details;
      var amt = Number(d.finalPayable) || 0;
      total += amt;
      var dateStr = d.dateTime || new Date(t.timestamp).toLocaleString();
      var row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:var(--btn-bg);border:1px solid var(--border);border-radius:6px;font-size:10.5px;";
      row.innerHTML =
        '<div style="min-width:0;overflow:hidden;">' +
          '<div style="font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#' + (txns.length - idx) + " • " + escapeHtml(dateStr) + "</div>" +
          '<div style="color:var(--muted);font-size:9.5px;">Units: ' + (d.units || 0).toFixed(1) + " • " + escapeHtml(d.city || "") + "</div>" +
        "</div>" +
        '<div style="font-weight:800;color:var(--green);flex-shrink:0;margin-left:8px;">₹ ' + amt.toFixed(2) + "</div>";
      txnList.appendChild(row);
    });
    txnTotal.textContent = "₹ " + total.toFixed(2);
  }

  function calcLateSurcharge(principal, months) {
    return Math.round((Number(principal) || 0) * 0.0125 * months * 100) / 100;
  }

  function startDueDateTimer(d) {
    if (dueTimerInterval) { clearInterval(dueTimerInterval); dueTimerInterval = null; }
    var wrap = document.getElementById("dueTimerWrap");
    var timerEl = document.getElementById("dueTimerText");
    var lateEl = document.getElementById("lateChargeText");
    if (!wrap || !timerEl || !lateEl) return;

    var dueMs = d.dueDateISO ? new Date(d.dueDateISO).getTime() : NaN;
    if (!dueMs || isNaN(dueMs)) {
      var base = new Date();
      base.setDate(base.getDate() + 15);
      dueMs = base.getTime();
    }

    var amt = Number(d.finalPayable) || 0;
    var s1 = calcLateSurcharge(amt, 1);
    var s3 = calcLateSurcharge(amt, 3);
    var s6 = calcLateSurcharge(amt, 6);
    lateEl.innerHTML =
      "1 mahine late (1.25%): +₹" + s1.toFixed(2) + " → kul ₹" + (amt + s1).toFixed(2) + "<br>" +
      "3 mahine late (3.75%): +₹" + s3.toFixed(2) + " → kul ₹" + (amt + s3).toFixed(2) + "<br>" +
      "6 mahine late (7.50%): +₹" + s6.toFixed(2) + " → kul ₹" + (amt + s6).toFixed(2);

    function tick() {
      var diff = dueMs - Date.now();
      if (diff <= 0) {
        timerEl.style.color = "#ff4d4d";
        timerEl.textContent = "Due date nikal gayi — ab late charge lagega (1 mahine me +₹" + s1.toFixed(2) + " extra)";
        wrap.style.display = "block";
        if (dueTimerInterval) { clearInterval(dueTimerInterval); dueTimerInterval = null; }
        return;
      }
      timerEl.style.color = "#ff9f1c";
      var totalSec = Math.floor(diff / 1000);
      var days = Math.floor(totalSec / 86400);
      var hours = Math.floor((totalSec % 86400) / 3600);
      var mins = Math.floor((totalSec % 3600) / 60);
      var secs = totalSec % 60;
      timerEl.textContent = "Bill pay karne ke liye: " + days + " din " + hours + " ghante " + mins + " min " + secs + " sec bache hain. Late hone par +₹" + s1.toFixed(2) + " se zyada dena padega";
      wrap.style.display = "block";
    }
    tick();
    dueTimerInterval = setInterval(tick, 1000);
  }

  function displayBillResults(d) {
    document.getElementById("resultTitle").textContent = (d.consumerName || "Consumer") + " • A/C: " + d.accountNo;
    document.getElementById("resAccountNo").textContent = d.accountNo || "—";
    document.getElementById("resLocation").textContent = (d.city || "") + ", " + (d.state || "");
    document.getElementById("resConnMeter").textContent = (d.connType || "Domestic") + " / " + (d.meterType || "Normal Meter");
    document.getElementById("resLoadKw").textContent = (d.loadKw || 1) + " KW";
    document.getElementById("resDateTime").textContent = d.dateTime;
    document.getElementById("resDueDate").textContent = d.dueDate;
    document.getElementById("resUnits").textContent = (d.units || 0).toFixed(2) + " kWh";
    document.getElementById("resRate").textContent = "₹ " + d.ratePerUnit.toFixed(2);
    document.getElementById("resFixed").textContent = "₹ " + d.fixedCharge.toFixed(2);
    document.getElementById("resMeter").textContent = "₹ " + d.meterCharge.toFixed(2);
    document.getElementById("resDuty").textContent = d.dutyPercent + "% (₹ " + ((d.totalEnergy * d.dutyPercent) / 100).toFixed(2) + ")";
    document.getElementById("resOther").textContent = "₹ " + d.otherCharges.toFixed(2);
    document.getElementById("resSubsidy").textContent = "- ₹ " + d.subsidy.toFixed(2);
    document.getElementById("resDues").textContent = "₹ " + (d.prevDues || 0).toFixed(2);
    document.getElementById("resLate").textContent = "₹ " + (d.lateFee || 0).toFixed(2);
    document.getElementById("resEnergyTot").textContent = "₹ " + d.totalEnergy.toFixed(2);
    document.getElementById("resAddTot").textContent = "₹ " + d.totalAdd.toFixed(2);
    document.getElementById("resDisc").textContent = "- ₹ " + d.totalDisc.toFixed(2);
    document.getElementById("resFinal").textContent = "₹ " + d.finalPayable.toFixed(2);
    resultsArea.style.display = "block";
    renderTxnList(d.accountNo);
    startDueDateTimer(d);
  }

  calcBtn.addEventListener("click", function() {
    var errBox = document.getElementById("formErrorBox");
    var nameVal = ((document.getElementById("consumerNameInput") || {}).value || "").trim() || "Guest";
    var unitsVal = parseFloat((document.getElementById("unitsInput") || {}).value);
    var accountNo = ((document.getElementById("accountNoInput") || {}).value || "").trim().replace(/\D/g, "");

    var missing = [];
    if (!nameVal) missing.push("Consumer Name");
    if (isNaN(unitsVal) || unitsVal <= 0) missing.push("Units (kWh) — 0 se zyada likhein");
    if (!accountNo) missing.push("Account Number");
    else if (accountNo.length < 8 || accountNo.length > 13) missing.push("Account Number (8-13 digits)");

    if (missing.length) {
      if (errBox) {
        errBox.style.display = "block";
        errBox.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please fill: <b>' + missing.join("</b>, <b>") + "</b>";
      }
      return;
    }
    if (errBox) { errBox.style.display = "none"; errBox.textContent = ""; }

    document.getElementById("accountNoInput").value = accountNo;
    var country = countrySelect.value;
    var state = stateSelect.value || "State";
    var city = citySelect.value || "City";
    var connType = document.getElementById("connTypeSelect").value;
    var meterType = document.getElementById("meterTypeSelect").value;
    var loadKw = parseInt(document.getElementById("loadCapacitySelect").value, 10) || 1;
    var units = unitsVal;

    calcBtn.disabled = true;
    var btnTextSpan = calcBtn.querySelector(".btn-text");
    btnTextSpan.style.visibility = "hidden";
    loaderCont.style.display = "flex";

    var p = 1;
    loaderNum.textContent = p;
    var iv = setInterval(function() {
      p += Math.floor(Math.random() * 25) + 10;
      if (p >= 99) { p = 99; loaderNum.textContent = p; }
    }, 20);

    setTimeout(function() {
      clearInterval(iv);
      loaderNum.textContent = "100";
      setTimeout(function() {
        calcBtn.disabled = false;
        btnTextSpan.style.visibility = "visible";
        loaderCont.style.display = "none";

        var prevTxns = getAccountTransactions(accountNo);
        var prevDues = 0;
        if (prevTxns.length > 0 && prevTxns[0].details) {
          prevDues = Math.round((Number(prevTxns[0].details.finalPayable) || 0) * 0.05 * 100) / 100;
        }

        var now = new Date();
        var dateTimeStr = now.toLocaleString();
        var due = new Date(now.getTime());
        due.setDate(due.getDate() + 15);
        var dueDateStr = due.toLocaleDateString();
        var dueDateISO = due.toISOString();

        var ratePerUnit = getRatePerUnit(country, state, city, connType);
        var totalEnergy = units * ratePerUnit;
        var chargeInfo = getFixedAndMeterCharges(country, state, city, connType, meterType, loadKw);
        var fixedCharge = chargeInfo.fixedCharge;
        var meterCharge = chargeInfo.meterRent;
        var dutyPercent = 5.0;
        var dutyCharge = (totalEnergy * dutyPercent) / 100;
        var otherCharges = 50.0;
        var subsidy = connType === "Domestic" ? 100.0 : 0.0;
        var lateFee = 0.0;

        var totalAdd = fixedCharge + meterCharge + dutyCharge + otherCharges + prevDues + lateFee;
        var totalDisc = subsidy;
        var finalPayable = Math.max(0, totalEnergy + totalAdd - totalDisc);

        currentBillData = {
          accountNo: accountNo, consumerName: nameVal, country: country, state: state, city: city,
          connType: connType, meterType: meterType, loadKw: loadKw, units: units,
          dateTime: dateTimeStr, dueDate: dueDateStr, dueDateISO: dueDateISO, ratePerUnit: ratePerUnit,
          fixedCharge: fixedCharge, meterCharge: meterCharge, dutyPercent: dutyPercent, otherCharges: otherCharges,
          subsidy: subsidy, prevDues: prevDues, lateFee: lateFee, totalEnergy: totalEnergy,
          totalAdd: totalAdd, totalDisc: totalDisc, finalPayable: finalPayable
        };

        displayBillResults(currentBillData);

        var summaryText = "Bijli Bill A/C: " + accountNo + " | " + nameVal + " | Units: " + units + " | Final: ₹" + finalPayable.toFixed(2) + " (" + city + ", " + state + ")";
        saveHist(summaryText, currentBillData);
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        addUserActivity("Generate Bill", city + " - ₹" + finalPayable.toFixed(2), "");
        showToast("Bill Generated & Saved!");
      }, 350);
    }, 850);
  });

  function loadHist() {
    loadStorageData();
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function renderHist() {
    if (!historyList) return;
    loadStorageData();
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = ((historySearch && historySearch.value) || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      if (!searchTerm) return true;
      return String(item.text || "").toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      updDelAll();
      return;
    }

    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var snippet = String(item.text || "").replace(/\n/g, " - ");
      var highlightedText = highlightSearchTerm(snippet, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + "</div>" +
            '<div class="hist-time-line">' + dateStr + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-share title="Share Bill"><i class="fas fa-share-alt"></i> Share</button>' +
          '<button type="button" class="h-btn" data-pdf title="Download PDF"><i class="fas fa-file-pdf"></i> PDF</button>' +
          '<button type="button" class="h-btn" data-info title="View Full Info"><i class="fas fa-info-circle"></i> Info</button>' +
          '<button type="button" class="h-btn del" data-del title="Delete"><i class="fas fa-trash"></i> Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        if (item.details) {
          countrySelect.value = item.details.country || "India";
          updateStates();
          stateSelect.value = item.details.state || "";
          updateCities();
          citySelect.value = item.details.city || "";
          document.getElementById("connTypeSelect").value = item.details.connType || "Domestic";
          document.getElementById("meterTypeSelect").value = item.details.meterType || "Normal Meter";
          document.getElementById("loadCapacitySelect").value = item.details.loadKw || "1";
          document.getElementById("unitsInput").value = item.details.units != null ? item.details.units : 100;
          document.getElementById("accountNoInput").value = item.details.accountNo || "9876543210";
          var nameEl = document.getElementById("consumerNameInput");
          if (nameEl) nameEl.value = item.details.consumerName || "Guest";
          displayBillResults(item.details);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!item.details) return;
        var d = item.details;
        var pageUrl = window.location.href.split("#")[0];
        var billText = "⚡ *Electricity Bill*\nName: " + (d.consumerName || "Consumer") + "\nA/C: " + d.accountNo + "\nLocation: " + d.city + ", " + d.state + "\nUnits: " + (d.units || 0).toFixed(2) + " kWh\nRate: ₹" + (d.ratePerUnit || 0).toFixed(2) + "\n*Payable: ₹" + (d.finalPayable || 0).toFixed(2) + "*\nDue: " + (d.dueDate || "") + "\n\nCalculate yours: " + pageUrl;
        if (navigator.share) {
          navigator.share({ title: "Israr Tool Zone Bijli Calculator PRO", text: billText, url: pageUrl }).catch(function() {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(billText).then(function() { showToast("Bill text copied!"); });
        }
      });

      div.querySelector("[data-pdf]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!item.details) return;
        var d = item.details;
        var dutyAmt = ((Number(d.totalEnergy) || 0) * (Number(d.dutyPercent) || 5)) / 100;
        var netAmt = Number(d.finalPayable) || 0;
        var s1 = calcLateSurcharge(netAmt, 1);
        var s3 = calcLateSurcharge(netAmt, 3);
        var s6 = calcLateSurcharge(netAmt, 6);
        var win = window.open("", "_blank");
        if (!win) { alert("Popup blocked. Allow popups to download/print PDF."); return; }
        win.document.write(
          '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Bill - ' + escapeHtml(d.accountNo) + '</title>' +
          '<style>body{font-family:Arial,sans-serif;background:#f4f6fb;color:#111827;margin:0;padding:18px;}' +
          '.sheet{max-width:720px;margin:0 auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;box-shadow:0 4px 16px rgba(0,0,0,0.08);}' +
          '.hdr{background:linear-gradient(120deg,#4f46e5,#6366f1);color:#fff;padding:16px 20px;display:flex;justify-content:space-between;align-items:center;}' +
          '.hdr h2{margin:2px 0 0;font-size:18px;}.meta{display:grid;grid-template-columns:1fr 1fr;background:#f8fafc;border-bottom:1px solid #e2e8f0;}' +
          '.mcell{padding:10px 16px;border-bottom:1px solid #e2e8f0;font-size:12.5px;}.mcell span{display:block;color:#64748b;font-size:10.5px;margin-bottom:2px;}' +
          'table{width:100%;border-collapse:collapse;font-size:13px;}td{padding:9px 16px;border-bottom:1px solid #e2e8f0;}td.val{text-align:right;font-weight:700;}' +
          '.netbox{margin:14px 16px;padding:14px 16px;border-radius:10px;background:#ecfdf5;border:1.5px solid #10b981;}' +
          '.nettop{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:800;color:#065f46;}' +
          '.late{margin-top:8px;font-size:11.5px;color:#374151;line-height:1.55;}' +
          '.ftr{padding:10px 16px;background:#f8fafc;text-align:center;font-size:11px;color:#64748b;}</style></head><body>' +
          '<div class="sheet">' +
            '<div class="hdr"><div><div style="font-size:11px;opacity:0.9;">ELECTRICITY BILL STATEMENT</div><h2>' + escapeHtml(d.consumerName || "Guest") + ' • A/C: ' + escapeHtml(d.accountNo) + '</h2></div>' +
            '<div style="text-align:right;font-size:12px;"><b>Israr Tool Zone</b><br>Bijli Calculator PRO</div></div>' +
            '<div class="meta">' +
              '<div class="mcell"><span>Consumer Name</span><b>' + escapeHtml(d.consumerName || "Guest") + '</b></div>' +
              '<div class="mcell"><span>Account Number</span><b>' + escapeHtml(d.accountNo || "—") + '</b></div>' +
              '<div class="mcell"><span>Location</span><b>' + escapeHtml((d.city || "") + ", " + (d.state || "") + ", " + (d.country || "India")) + '</b></div>' +
              '<div class="mcell"><span>Connection / Meter / Load</span><b>' + escapeHtml((d.connType || "Domestic") + " / " + (d.meterType || "Normal Meter") + " / " + (d.loadKw || 1) + " KW") + '</b></div>' +
            '</div>' +
            '<table>' +
              '<tr><td>Bill Date &amp; Time</td><td class="val">' + escapeHtml(d.dateTime || "") + '</td></tr>' +
              '<tr><td>Due Date</td><td class="val">' + escapeHtml(d.dueDate || "") + '</td></tr>' +
              '<tr><td>Units Consumed</td><td class="val">' + Number(d.units || 0).toFixed(2) + ' kWh</td></tr>' +
              '<tr><td>Rate Per Unit</td><td class="val">₹ ' + Number(d.ratePerUnit || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Energy Charges</td><td class="val">₹ ' + Number(d.totalEnergy || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Fixed Charge (' + escapeHtml(d.loadKw || 1) + ' KW)</td><td class="val">₹ ' + Number(d.fixedCharge || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Meter Rent (' + escapeHtml(d.meterType || "Normal Meter") + ')</td><td class="val">₹ ' + Number(d.meterCharge || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Electricity Duty (' + escapeHtml(d.dutyPercent || 5) + '%)</td><td class="val">₹ ' + dutyAmt.toFixed(2) + '</td></tr>' +
              '<tr><td>Other Charges</td><td class="val">₹ ' + Number(d.otherCharges || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Subsidy / Rebate</td><td class="val">- ₹ ' + Number(d.subsidy || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Previous Dues</td><td class="val">₹ ' + Number(d.prevDues || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Late Payment Fee</td><td class="val">₹ ' + Number(d.lateFee || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Total Additional Charges</td><td class="val">₹ ' + Number(d.totalAdd || 0).toFixed(2) + '</td></tr>' +
              '<tr><td>Total Discount / Subsidy</td><td class="val">- ₹ ' + Number(d.totalDisc || 0).toFixed(2) + '</td></tr>' +
            '</table>' +
            '<div class="netbox">' +
              '<div class="nettop"><span>NET PAYABLE AMOUNT</span><span>₹ ' + netAmt.toFixed(2) + '</span></div>' +
              '<div class="late">1 Month Late (1.25%): +₹' + s1.toFixed(2) + ' (Total ₹' + (netAmt + s1).toFixed(2) + ') • ' +
              '3 Months Late (3.75%): +₹' + s3.toFixed(2) + ' (Total ₹' + (netAmt + s3).toFixed(2) + ') • ' +
              '6 Months Late (7.50%): +₹' + s6.toFixed(2) + ' (Total ₹' + (netAmt + s6).toFixed(2) + ')</div>' +
            '</div>' +
            '<div class="ftr">Israr Tool Zone Bijli Calculator PRO • Complete Bill Statement</div>' +
          '</div></body></html>'
        );
        win.document.close();
        win.print();
      });

      div.querySelector("[data-info]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!item.details) return;
        var page = document.getElementById("billHistoryDetailPage");
        var titleEl = document.getElementById("billHistDetailTitle");
        var bodyEl = document.getElementById("billHistDetailBody");
        if (!page || !bodyEl) return;
        var d = item.details;
        var dutyAmt = ((Number(d.totalEnergy) || 0) * (Number(d.dutyPercent) || 5)) / 100;
        var netAmt = Number(d.finalPayable) || 0;
        var s1 = calcLateSurcharge(netAmt, 1);
        var s3 = calcLateSurcharge(netAmt, 3);
        var s6 = calcLateSurcharge(netAmt, 6);

        if (titleEl) titleEl.textContent = (d.consumerName || "Guest") + " • A/C: " + (d.accountNo || "");

        var items = [
          { k: "Consumer Name", v: d.consumerName || "Guest" },
          { k: "Account Number", v: d.accountNo || "—" },
          { k: "Location", v: (d.city || "") + ", " + (d.state || "") + ", " + (d.country || "India") },
          { k: "Connection Type", v: d.connType || "Domestic" },
          { k: "Meter Type", v: d.meterType || "Normal Meter" },
          { k: "Load Capacity", v: (d.loadKw || 1) + " KW" },
          { k: "Bill Date & Time", v: d.dateTime || dateStr },
          { k: "Due Date", v: d.dueDate || "—" },
          { k: "Units Consumed", v: Number(d.units || 0).toFixed(2) + " kWh" },
          { k: "Rate Per Unit", v: "₹ " + Number(d.ratePerUnit || 0).toFixed(2) },
          { k: "Energy Charges", v: "₹ " + Number(d.totalEnergy || 0).toFixed(2) },
          { k: "Fixed Charge", v: "₹ " + Number(d.fixedCharge || 0).toFixed(2) },
          { k: "Meter Rent", v: "₹ " + Number(d.meterCharge || 0).toFixed(2) },
          { k: "Electricity Duty (" + (d.dutyPercent || 5) + "%)", v: "₹ " + dutyAmt.toFixed(2) },
          { k: "Other Charges", v: "₹ " + Number(d.otherCharges || 0).toFixed(2) },
          { k: "Subsidy / Rebate", v: "- ₹ " + Number(d.subsidy || 0).toFixed(2) },
          { k: "Previous Dues", v: "₹ " + Number(d.prevDues || 0).toFixed(2) },
          { k: "Late Payment Fee", v: "₹ " + Number(d.lateFee || 0).toFixed(2) },
          { k: "Total Additional Charges", v: "₹ " + Number(d.totalAdd || 0).toFixed(2) },
          { k: "Total Discount", v: "- ₹ " + Number(d.totalDisc || 0).toFixed(2) },
          { k: "Net Payable Amount", v: "₹ " + netAmt.toFixed(2) },
          { k: "Late Payment Estimate", v: "1 Mahine (+₹" + s1.toFixed(2) + " -> ₹" + (netAmt + s1).toFixed(2) + ") | 3 Mahine (+₹" + s3.toFixed(2) + " -> ₹" + (netAmt + s3).toFixed(2) + ") | 6 Mahine (+₹" + s6.toFixed(2) + " -> ₹" + (netAmt + s6).toFixed(2) + ")" }
        ];

        bodyEl.innerHTML = items.map(function(row) {
          return '<div style="background:var(--card-bg);border:1px solid var(--border);border-radius:11px;padding:11px 13px;display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">' +
            '<div style="font-size:12px;font-weight:800;color:var(--accent,var(--orange-light));flex-shrink:0;">' + escapeHtml(row.k) + '</div>' +
            '<div style="font-size:12px;font-weight:700;color:var(--text);text-align:right;line-height:1.5;">' + escapeHtml(row.v) + '</div>' +
          '</div>';
        }).join("");

        page.style.display = "flex";
        page.scrollTop = 0;
        document.body.style.overflow = "hidden";
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_bijlicalc_recovery_v2", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_bijlicalc_history_v2", JSON.stringify(history));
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
      "Kya aap Electricity Bill History ke sabhi " + history.length + " records ko delete karna chahte hain?",
      "OK",
      true,
      function() {
        recoveryTrash = history.concat(recoveryTrash);
        localStorage.setItem("israr_bijlicalc_recovery_v2", JSON.stringify(recoveryTrash));
        history = [];
        localStorage.removeItem("israr_bijlicalc_history_v2");
        renderHist();
      }
    );
  });

  function updDelAll() {
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  window.openBillLegalInfo = function() {
    var page = document.getElementById("billLegalInfoPage");
    var body = document.getElementById("billLegalInfoBody");
    if (!page || !body) return;

    var d = currentBillData || {
      consumerName: "Guest",
      accountNo: "9876543210",
      city: "Kanpur Nagar",
      state: "Uttar Pradesh",
      finalPayable: 0,
      dueDate: "—"
    };

    var cards = [
      {
        icon: "⚡",
        title: "15 Din Ka Due Date Aur Late Surcharge Niyam",
        text: "Bill banne ke baad aam taur par 15 din ke andar bhugtan karna zaroori hota hai. Samay par bill na bharne par har mahine lagbhag 1.25% late payment surcharge jud sakta hai."
      },
      {
        icon: "🔌",
        title: "Connection Katne Ka Niyam (Electricity Act 2003)",
        text: "Electricity Act 2003 ke mutabik agar kaafi samay tak ya notice ke baad bhi bijli bill jama nahi kiya jaata, to vibhag (DISCOM) dwara connection disconnect kiya ja sakta hai."
      },
      {
        icon: "🚨",
        title: "Bijli Chori Aur Meter Tampering (Section 135)",
        text: "Direct hooking, bypass ya meter mein chhedchhad (tampering) karna Section 135 ke tahat kanooni apradh hai, jisme bhari jurmana aur karrawai ho sakti hai."
      },
      {
        icon: "📋",
        title: "Aapke Current Bill Ka Summary",
        text: "Naam: " + (d.consumerName || "Guest") + " | Account No.: " + (d.accountNo || "—") + " | Jagah: " + (d.city || "") + ", " + (d.state || "") + " | Due Date: " + (d.dueDate || "—") + " | Net Amount: ₹ " + Number(d.finalPayable || 0).toFixed(2) + "."
      }
    ];

    body.innerHTML = cards.map(function(c) {
      return '<div style="background:var(--card-bg);border:1px solid var(--border);border-radius:11px;padding:12px 14px;display:flex;flex-direction:column;gap:5px;">' +
        '<div style="font-size:13px;font-weight:800;color:var(--accent,var(--orange-light));">' + c.icon + " " + escapeHtml(c.title) + '</div>' +
        '<div style="font-size:12.5px;line-height:1.65;color:var(--text);">' + escapeHtml(c.text) + '</div>' +
      '</div>';
    }).join("");

    page.style.display = "flex";
    page.scrollTop = 0;
    document.body.style.overflow = "hidden";
  };

  var histDetailBackBtn = document.getElementById("billHistDetailBackBtn");
  if (histDetailBackBtn) {
    histDetailBackBtn.addEventListener("click", function() {
      var page = document.getElementById("billHistoryDetailPage");
      if (page) page.style.display = "none";
      document.body.style.overflow = "";
    });
  }

  var legalBackBtn = document.getElementById("billLegalBackBtn");
  if (legalBackBtn) {
    legalBackBtn.addEventListener("click", function() {
      var page = document.getElementById("billLegalInfoPage");
      if (page) page.style.display = "none";
      document.body.style.overflow = "";
    });
  }

  loadHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Bijli Calculator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Bijli Calculator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Bijli Calculator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Bijli Calculator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Bijli Calculator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के महँगे बिजली टैरिफ़, AC-कूलर-फ़्रिज के बढ़ते लोड और हर महीने आने वाले अनप्रेडिक्टेबल बिजली बिल के दौर में अपने घर या दुकान का संभावित बिल पहले से कैलकुलेट करना बहुत ज़रूरी हो गया है. जब आपको किसी नए अप्लायंस का ख़र्चा जानना हो, लोड कैपेसिटी (KW) के हिसाब से फ़िक्स्ड चार्ज समझना हो, या ड्यू डेट से पहले अपना बजट बनाना हो, तो एक फ़ास्ट ब्राउज़र कैलकुलेटर सबसे काम आता है. इस मुश्किल को आसान बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Bijli Calculator</a> पर <strong>Bijli Calculator PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र बिल एस्टिमेटर के रूप में तैयार किया गया है.",
    "आज के महँगे बिजली टैरिफ़, AC-कूलर-फ़्रिज के बढ़ते लोड और प्रति माह आने वाले अनिश्चित बिजली बिल के समय में अपने घर या दुकान का संभावित बिल पहले से परिकलित करना अत्यंत आवश्यक हो गया है। जब आपको किसी नए उपकरण का व्यय जानना हो, लोड क्षमता (KW) के अनुसार निश्चित शुल्क समझना हो, या नियत तिथि से पूर्व अपना बजट तैयार करना हो, तो एक तेज़ ब्राउज़र कैलकुलेटर सबसे अधिक उपयोगी रहता है। इस समस्या को सरल बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Bijli Calculator</a> पर <strong>Bijli Calculator PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र बिल अनुमानक के रूप में तैयार किया गया है।",
    "With rising electricity tariffs, heavy summer appliance loads, and monthly billing surprises, estimating your household or shop bill in advance has become essential. Whether you want to check how much an extra appliance adds, understand load-based fixed charges, or plan ahead before the due date, a fast browser estimator saves time and guesswork. To make this effortless, <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Bijli Calculator</a> offers <strong>Bijli Calculator PRO</strong> as a 100% free, ultra-fast, client-side bill estimator with live tariff previews, due-date countdowns, and late surcharge breakdowns.",
    "آج کے مہنگے بجلی ٹیرف، AC، کولر اور فریج کے بڑھتے ہوئے لوڈ اور ہر ماہ آنے والے بجلی بل کے دور میں اپنے گھر یا دکان کا متوقع بل پہلے سے حساب کرنا بہت ضروری ہو گیا ہے۔ جب آپ کو کسی نئے آلے کا خرچ جاننا ہو، لوڈ (KW) کے حساب سے فکسڈ چارج سمجھنا ہو، یا ڈیو ڈیٹ سے پہلے بجٹ بنانا ہو، تو یہ تیز براؤزر کیلکولیٹر نہایت کارآمد ہے۔ اس آسانی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/bijli-calculator-electricity-bill-india.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Bijli Calculator</a> پر <strong>Bijli Calculator PRO</strong> کو ایک 100% مفت اور تیز رفتار بل ایسٹیمیٹر کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Bijli Calculator PRO क्या है और स्टेट-वाइज़ टैरिफ़ एस्टिमेशन कैसे काम करता है?",
    "1. Bijli Calculator PRO क्या है और राज्य-वार टैरिफ़ अनुमान कैसे काम करता है?",
    "1. What Is Bijli Calculator PRO and How Does State-Wise Tariff Estimation Work?",
    "1. Bijli Calculator PRO کیا ہے اور اسٹیٹ وائز ٹیرف حساب کیسے کام کرتا ہے؟"
  ],
  [
    "आम बिजली बिल को समझना कई बार मुश्किल लगता है क्योंकि उसमें सिर्फ़ पर-यूनिट रेट ही नहीं बल्कि फ़िक्स्ड चार्ज, मीटर रेंट, इलेक्ट्रिसिटी ड्यूटी, अदर चार्जेज़ और सब्सिडी का हिसाब भी जुड़ा होता है. हमारा यह एडवांस्ड <strong>Bijli Calculator PRO</strong> आपके चुने गए Country, State, City, Connection Type, Meter Type और Load Capacity के हिसाब से तुरंत डिटेल्ड एस्टिमेट तैयार करता है.",
    "सामान्य बिजली बिल को समझना कई बार कठिन प्रतीत होता है क्योंकि उसमें केवल प्रति यूनिट दर ही नहीं बल्कि निश्चित शुल्क, मीटर किराया, विद्युत शुल्क, अन्य प्रभार और सब्सिडी का विवरण भी सम्मिलित होता है। हमारा यह उन्नत <strong>Bijli Calculator PRO</strong> आपके चयनित Country, State, City, Connection Type, Meter Type और Load Capacity के अनुसार तुरंत विस्तृत अनुमान तैयार करता है।",
    "Understanding a utility bill can feel confusing when energy charges are combined with load-based fixed charges, monthly meter rent, electricity duty, miscellaneous charges, and subsidies. Our advanced <strong>Bijli Calculator PRO</strong> calculates a clear item-by-item breakdown using your selected Country, State, City, Connection Type (Domestic or Commercial), Meter Type (Normal or Smart Meter), and Load Capacity (1 KW to 10 KW).",
    "عام بجلی بل کو سمجھنا بعض اوقات مشکل لگتا ہے کیونکہ اس میں صرف فی یونٹ ریٹ نہیں بلکہ فکسڈ چارج، میٹر رینٹ، بجلی ڈیوٹی، دیگر چارجز اور سبسڈی بھی شامل ہوتی ہے۔ ہمارا جدید <strong>Bijli Calculator PRO</strong> آپ کے منتخب کردہ ملک، اسٹیٹ، شہر، کنکشن کی قسم، میٹر کی قسم اور لوڈ (1 KW سے 10 KW) کے مطابق فوری تفصیلی تخمینہ تیار کرتا ہے۔"
  ],
  [
    "घर के परिवार, दुकान के मालिक, किरायेदार और स्टूडेंट्स सभी के लिए यह एक बहुत काम का टूल है. अगर आप अपने घर की टोटल kWh यूनिट्स और अप्लायंसेज़ की पावर लोड का अंदाज़ा और बेहतर तरीक़े से लगाना चाहते हैं, तो आप <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone All Unit Converter</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर दिए गए हेल्पफ़ुल गाइड्स भी देख सकते हैं.",
    "घर के परिवार, दुकान के स्वामी, किरायेदार और छात्रों सभी के लिए यह एक अत्यंत उपयोगी टूल है। यदि आप अपने घर की कुल kWh यूनिट्स और उपकरणों के पावर लोड का अनुमान और बेहतर ढंग से लगाना चाहते हैं, तो आप <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone All Unit Converter</a> और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> पर उपलब्ध मार्गदर्शिकाएँ भी देख सकते हैं।",
    "Households, shop owners, tenants, and students can all use this estimator to plan monthly utility budgets with confidence. For additional calculations and resources, you can also explore <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone All Unit Converter</a> and visit <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.",
    "گھریلو صارفین، دکانداروں، کرایہ داروں اور طلبہ سب کے لیے یہ ایک نہایت مفید ٹول ہے۔ مزید ٹولز اور رہنمائی کے لیے آپ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone All Unit Converter</a> اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> وزٹ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जैसे ही आप State, City, Connection Type, Meter Type या Load Capacity बदलते हैं, ऊपर दिया गया <strong>Current Tariffs</strong> बॉक्स तुरंत नया पर-यूनिट रेट, मंथली मीटर चार्ज, लोड-बेस्ड फ़िक्स्ड चार्ज और एरिया हेल्पलाइन नंबर दिखा देता है.",
    "कार्यप्रवाह 1.1 के अनुसार जैसे ही आप State, City, Connection Type, Meter Type या Load Capacity बदलते हैं, ऊपर दिया गया <strong>Current Tariffs</strong> बॉक्स तुरंत नई प्रति यूनिट दर, मासिक मीटर शुल्क, लोड-आधारित निश्चित शुल्क और क्षेत्र हेल्पलाइन नंबर प्रदर्शित करता है।",
    "Following workflow 1.1, whenever you change State, City, Connection Type, Meter Type, or Load Capacity, the <strong>Current Tariffs</strong> card updates immediately to show the per-unit rate, monthly meter rent, load-based fixed charge, and local helpline.",
    "ورک فلو 1.1 کے مطابق جیسے ہی آپ اسٹیٹ، شہر، کنکشن، میٹر یا لوڈ بدلتے ہیں، Current Tariffs باکس فوری طور پر نیا فی یونٹ ریٹ، میٹر چارج، فکسڈ چارج اور ہیلپ لائن نمبر دکھا دیتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी कैलकुलेशन आपके ब्राउज़र के अंदर होती है, इसलिए आपका Consumer Name या Account Number किसी एक्सटर्नल सर्वर पर नहीं भेजा जाता. आप जितनी बार चाहें उतनी बार अलग-अलग यूनिट्स और लोड डाल कर बिल टेस्ट कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण गणना आपके ब्राउज़र के भीतर होती है, इसलिए आपका Consumer Name या Account Number किसी बाहरी सर्वर पर नहीं भेजा जाता। आप जितनी बार चाहें उतनी बार भिन्न यूनिट्स और लोड दर्ज करके बिल की जाँच कर सकते हैं।",
    "Following workflow 1.2, because all calculations run locally inside your browser, your consumer details and account number are never transmitted to external servers, letting you run unlimited what-if scenarios.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام حساب کتاب آپ کے براؤزر میں ہوتا ہے، اس لیے آپ کا نام یا اکاؤنٹ نمبر کسی بیرونی سرور پر نہیں جاتا اور آپ جتنی بار چاہیں بل چیک کر سکتے ہیں۔"
  ],
  [
    "<strong>लाइव टैरिफ़ प्रीव्यू कार्ड:</strong> State, City, Connection, Meter और Load बदलते ही पर-यूनिट रेट, मीटर चार्ज, फ़िक्स्ड चार्ज और हेल्पलाइन तुरंत अपडेट होता है.",
    "<strong>लाइव टैरिफ़ पूर्वावलोकन कार्ड:</strong> State, City, Connection, Meter और Load बदलते ही प्रति यूनिट दर, मीटर शुल्क, निश्चित शुल्क और हेल्पलाइन तुरंत अपडेट होता है।",
    "<strong>Live Tariff Preview Card:</strong> Selecting State, City, Connection, Meter, or Load updates the unit rate, meter charge, fixed charge, and helpline live.",
    "<strong>لائیو ٹیرف کارڈ:</strong> اسٹیٹ، شہر، کنکشن، میٹر اور لوڈ تبدیل کرتے ہی ریٹ، میٹر چارج، فکسڈ چارج اور ہیلپ لائن فوری اپ ڈیٹ ہوتی ہے۔"
  ],
  [
    "<strong>Domestic बनाम Commercial स्लैब लॉजिक:</strong> Commercial कनेक्शन चुनते ही टैरिफ़ और फ़िक्स्ड चार्ज कमर्शियल स्लैब के हिसाब से एडजस्ट हो जाते हैं.",
    "<strong>Domestic बनाम Commercial स्लैब व्यवस्था:</strong> Commercial कनेक्शन चुनते ही टैरिफ़ और निश्चित शुल्क वाणिज्यिक स्लैब के अनुसार समायोजित हो जाते हैं।",
    "<strong>Domestic vs. Commercial Slab Logic:</strong> Switching to Commercial automatically applies commercial unit rates and load-based fixed charges.",
    "<strong>گھریلو اور کمرشل ٹیرف:</strong> کمرشل کنکشن منتخب کرتے ہی ریٹ اور فکسڈ چارج کمرشل سلیب کے مطابق ایڈجسٹ ہو جاتے ہیں۔"
  ],
  [
    "<strong>1 KW से 10 KW लोड सिलेक्टर:</strong> घर या दुकान के सैंक्शंड लोड (1 KW से 10 KW) के मुताबिक़ फ़िक्स्ड चार्ज का सही हिसाब मिलता है.",
    "<strong>1 KW से 10 KW लोड चयनकर्ता:</strong> घर या दुकान के स्वीकृत लोड (1 KW से 10 KW) के अनुसार निश्चित शुल्क का सटीक विवरण मिलता है।",
    "<strong>1 KW to 10 KW Load Selector:</strong> Choose any sanctioned load from 1 KW to 10 KW to compute accurate load-based fixed charges.",
    "<strong>1 KW سے 10 KW لوڈ انتخاب:</strong> گھر یا دکان کے لوڈ (1 KW سے 10 KW) کے مطابق فکسڈ چارج کا درست حساب ملتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> Country, State और City चुनने के बाद अपना Consumer Name, Units (kWh) और 8-13 डिजिट Account Number भरें.",
    "<strong>जाँच सूची 1.1:</strong> Country, State और City चुनने के बाद अपना Consumer Name, Units (kWh) और 8-13 अंकों का Account Number दर्ज करें।",
    "<strong>Checklist 1.1:</strong> Select Country, State, and City, then enter Consumer Name, Units (kWh), and an 8–13 digit Account Number.",
    "<strong>چیک لسٹ 1.1:</strong> ملک، اسٹیٹ اور شہر منتخب کر کے صارف کا نام، یونٹس اور 8 سے 13 ہندسوں کا اکاؤنٹ نمبر درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> Generate Bill बटन दबाकर 1 से 100 तक रिंग लोडर पूरा होने दें और नीचे बिल स्टेटमेंट देखें.",
    "<strong>जाँच सूची 1.2:</strong> Generate Bill बटन दबाकर 1 से 100 तक रिंग लोडर पूर्ण होने दें और नीचे बिल विवरण देखें।",
    "<strong>Checklist 1.2:</strong> Tap Generate Bill, let the progress ring reach 100, and inspect the complete bill breakdown below.",
    "<strong>چیک لسٹ 1.2:</strong> Generate Bill بٹن دبا کر لوڈر مکمل ہونے دیں اور نیچے بل کی تفصیل دیکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> हर स्टेट के टैरिफ़, लोड चार्ज और हेल्पलाइन नंबर के साथ एक ही जगह इंस्टेंट बिजली बिल एस्टिमेट मिलना इस टूल की सबसे बड़ी ख़ासियत है.",
    "<strong>मुख्य लाभ:</strong> प्रत्येक राज्य के टैरिफ़, लोड शुल्क और हेल्पलाइन नंबर के साथ एक ही स्थान पर त्वरित बिजली बिल अनुमान मिलना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Combining state-specific unit rates, load fixed charges, local helplines, and instant bill breakdowns in one screen is this tool's core strength.",
    "<strong>بنیادی فائدہ:</strong> ہر اسٹیٹ کے ٹیرف، لوڈ چارج اور ہیلپ لائن نمبر کے ساتھ فوری بجلی بل کا تخمینہ ایک ہی جگہ ملنا اس ٹول کی بڑی خوبی ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Bijli Calculator PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Bijli Calculator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Bijli Calculator PRO</strong> above a compact single-line subtitle engineered never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Bijli Calculator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "Following workflow 2.1, tapping Theme cycles across 30 color palettes where every button outline adapts to the active theme border color, while Dark Mode toggles between dark and light modes.",
    "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے، جبکہ Dark Mode بٹن ڈارک اور لائٹ موڈ کے درمیان سوئچ کرتا ہے۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और आपका काम बीच में नहीं रुकता.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन सहज रहता है और आपका कार्य बीच में नहीं रुकता।",
    "Following workflow 2.2, pressing the mobile or browser back button while the drawer or Recovery/Backup view is open returns you smoothly to the main workspace without interrupting your session.",
    "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:</strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी और ओवरफ़्लो नियंत्रण के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:</strong> Compact typography and overflow guards keep the header subtitle neatly on one line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स + थीम-मैच्ड आउटलाइन्स:</strong> हर थीम के साथ टॉप और बॉटम सभी बटनों की आउटलाइन करंट थीम के रंग में दिखती है.",
    "<strong>30 VIP थीम + थीम-अनुरूप आउटलाइन:</strong> प्रत्येक थीम के साथ ऊपर और नीचे सभी बटनों की आउटलाइन वर्तमान थीम के रंग में दिखाई देती है।",
    "<strong>30 VIP Themes + Theme-Matched Outlines:</strong> Every button outline across the top bar and workspace automatically matches the active theme.",
    "<strong>30 VIP تھیمز اور تھیم کے مطابق آؤٹ لائنز:</strong> ہر تھیم کے ساتھ اوپر اور نیچے تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے رنگ میں نظر آتی ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Electricity Bill History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Electricity Bill History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Electricity Bill History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Electricity Bill History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में बिल कैलकुलेट करते वक़्त Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में बिल परिकलित करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for low-light comfort and tap Theme (1/30) to select your preferred color palette.",
    "<strong>UI ٹپ:</strong> رات میں بل چیک کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. बिल ब्रेकडाउन, 15-दिन ड्यू काउंटडाउन, लेट सरचार्ज और ट्रांज़ैक्शन लिस्ट",
    "3. बिल विवरण, 15-दिन नियत काउंटडाउन, विलंब अधिभार और लेनदेन सूची",
    "3. Bill Breakdown, 15-Day Due Countdown, Late Surcharge, and Transaction List",
    "3. بل کی تفصیل، 15 دن کاؤنٹ ڈاؤن، لیٹ سرچارج اور ٹرانزیکشن لسٹ"
  ],
  [
    "Generate Bill दबाते ही नीचे एक साफ़ बिल कार्ड खुलता है जिसमें Bill Date, Due Date, Units Consumed, Rate Per Unit, Energy Charges, Fixed Charge, Meter Rent, Electricity Duty (5%), Other Charges, Subsidy/Rebate, Previous Dues और Net Payable Amount पूरी सफ़ाई के साथ दिखते हैं.",
    "Generate Bill दबाते ही नीचे एक स्वच्छ बिल कार्ड खुलता है जिसमें Bill Date, Due Date, Units Consumed, Rate Per Unit, Energy Charges, Fixed Charge, Meter Rent, Electricity Duty (5%), Other Charges, Subsidy/Rebate, Previous Dues और Net Payable Amount स्पष्ट रूप से प्रदर्शित होते हैं।",
    "Tapping Generate Bill opens a structured bill statement displaying Bill Date, Due Date, Units Consumed, Rate Per Unit, Energy Charges, Fixed Charge, Meter Rent, Electricity Duty (5%), Other Charges, Subsidy/Rebate, Previous Dues, and Net Payable Amount.",
    "Generate Bill دبانے پر نیچے ایک صاف بل کارڈ کھلتا ہے جس میں بل کی تاریخ، ڈیو ڈیٹ، یونٹس، فی یونٹ ریٹ، انرجی چارجز، فکسڈ چارج، میٹر رینٹ، ڈیوٹی، سبسڈی اور نیٹ قابلِ ادائیگی رقم نظر آتی ہے۔"
  ],
  [
    "Net Payable बॉक्स के अंदर एक लाइव 15-दिन ड्यू डेट काउंटडाउन टाइमर चलता है जो दिन, घंटे, मिनट और सेकंड दिखाता है. साथ ही 1 महीने (1.25%), 3 महीने (3.75%) और 6 महीने (7.50%) लेट पेमेंट पर लगने वाला एस्टिमेटेड सरचार्ज भी कैलकुलेट होकर दिखता है.",
    "Net Payable बॉक्स के भीतर एक लाइव 15-दिन नियत तिथि काउंटडाउन टाइमर चलता है जो दिन, घंटे, मिनट और सेकंड दर्शाता है। साथ ही 1 माह (1.25%), 3 माह (3.75%) और 6 माह (7.50%) विलंब भुगतान पर लगने वाला अनुमानित अधिभार भी प्रदर्शित होता है।",
    "Inside the Net Payable panel runs a live 15-day due-date countdown showing days, hours, minutes, and seconds, alongside estimated late payment surcharges for 1 month (1.25%), 3 months (3.75%), and 6 months (7.50%).",
    "Net Payable باکس کے اندر 15 دن کا لائیو کاؤنٹ ڈاؤن ٹائمر چلتا ہے اور 1، 3 اور 6 مہینے تاخیر پر متوقع لیٹ سرچارج بھی دکھایا جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ जब आप एक ही Account Number से दूसरी बार बिल जनरेट करते हैं, तो <strong>Account Transaction List</strong> सेक्शन में उस अकाउंट के पुराने बिल्स और कुल टोटल अमाउंट का हिसाब भी जुड़ कर दिखने लगता है.",
    "कार्यप्रवाह 3.1 के अनुसार जब आप एक ही Account Number से दूसरी बार बिल जनरेट करते हैं, तो <strong>Account Transaction List</strong> अनुभाग में उस खाते के पिछले बिल और कुल राशि का विवरण भी जुड़ कर दिखाई देने लगता है।",
    "Following workflow 3.1, generating additional bills for the same Account Number populates the <strong>Account Transaction List</strong> with prior entries and a running total for that account.",
    "ورک فلو 3.1 کے مطابق ایک ہی اکاؤنٹ نمبر سے دوبارہ بل بنانے پر Account Transaction List میں اس اکاؤنٹ کے پچھلے بل اور کل رقم بھی نظر آتی ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आपको बिल नहीं भरने पर कनेक्शन कटने या बिजली चोरी के क़ानूनी नियम जानने हों, तो Net Payable बॉक्स के कोने में दिए गए <code>i</code> बटन पर टैप करके पूरी जानकारी पढ़ सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आपको बिल न भरने पर कनेक्शन विच्छेद या बिजली चोरी के विधिक नियम जानने हों, तो Net Payable बॉक्स के कोने में स्थित <code>i</code> बटन पर टैप करके संपूर्ण जानकारी पढ़ सकते हैं।",
    "Following workflow 3.2, tapping the <code>i</code> button in the corner of the Net Payable panel opens general information regarding disconnection notices and electricity theft rules.",
    "ورک فلو 3.2 کے مطابق بل ادا نہ کرنے پر کنکشن کٹنے یا بجلی چوری کے قوانین جاننے کے لیے Net Payable باکس کے کونے میں موجود <code>i</code> بٹن پر کلک کریں۔"
  ],
  [
    "<strong>कम्प्लीट 14-लाइन बिल ब्रेकडाउन:</strong> Bill Date, Due Date, Units, Rate, Energy, Fixed, Meter, Duty, Other, Subsidy, Dues, Late Fee, Total Addl. और Discount सब अलग-अलग दिखते हैं.",
    "<strong>संपूर्ण 14-पंक्ति बिल विवरण:</strong> Bill Date, Due Date, Units, Rate, Energy, Fixed, Meter, Duty, Other, Subsidy, Dues, Late Fee, Total Addl. और Discount सभी स्पष्ट रूप से दिखते हैं।",
    "<strong>Complete 14-Row Bill Breakdown:</strong> View Bill Date, Due Date, Units, Rate, Energy Charges, Fixed Charge, Meter Rent, Duty, Other Charges, Subsidy, Previous Dues, Late Fee, Additions, and Discounts clearly.",
    "<strong>مکمل بل تفصیل:</strong> بل کی تاریخ، ڈیو ڈیٹ، یونٹس، ریٹ، انرجی چارجز، فکسڈ چارج، میٹر چارج، ڈیوٹی، سبسڈی اور نیٹ رقم سب الگ الگ نظر آتے ہیں۔"
  ],
  [
    "<strong>लाइव ड्यू काउंटडाउन और लेट फ़ी टेबल:</strong> Due date तक बचा समय और 1/3/6 महीने लेट होने पर एक्स्ट्रा चार्ज का हिसाब तुरंत मिलता है.",
    "<strong>लाइव नियत काउंटडाउन और विलंब शुल्क तालिका:</strong> नियत तिथि तक शेष समय और 1/3/6 माह विलंब पर अतिरिक्त शुल्क का विवरण तुरंत मिलता है।",
    "<strong>Live Due Countdown &amp; Late Surcharge Guide:</strong> Track exact remaining time until due date plus 1-, 3-, and 6-month late surcharge estimates.",
    "<strong>لائیو کاؤنٹ ڈاؤن اور لیٹ فیس:</strong> ڈیو ڈیٹ تک باقی وقت اور 1، 3 اور 6 مہینے تاخیر پر اضافی چارج کا فوری اندازہ ملتا ہے۔"
  ],
  [
    "<strong>पर-अकाउंट ट्रांज़ैक्शन ट्रैकर:</strong> एक ही अकाउंट नंबर के सभी जनरेटेड बिल्स की लिस्ट और कुल टोटल नीचे साथ में दिखता है.",
    "<strong>प्रति खाता लेनदेन ट्रैकर:</strong> एक ही खाता संख्या के सभी जनरेटेड बिलों की सूची और कुल योग नीचे साथ में दिखाई देता है।",
    "<strong>Per-Account Transaction Tracker:</strong> Review all bills generated under the same Account Number along with their combined total.",
    "<strong>اکاؤنٹ ٹرانزیکشن لسٹ:</strong> ایک ہی اکاؤنٹ نمبر کے تمام بلز اور ان کی کل رقم نیچے دکھائی دیتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Units (kWh) सही डालें क्योंकि Energy Charges और 5% Electricity Duty यूनिट्स और पर-यूनिट रेट पर डिपेंड करते हैं.",
    "<strong>जाँच सूची 3.1:</strong> Units (kWh) सही दर्ज करें क्योंकि Energy Charges और 5% Electricity Duty यूनिट्स और प्रति यूनिट दर पर आधारित होते हैं।",
    "<strong>Checklist 3.1:</strong> Enter accurate Units (kWh) since Energy Charges and 5% Electricity Duty scale directly with consumption and unit rate.",
    "<strong>چیک لسٹ 3.1:</strong> یونٹس درست لکھیں کیونکہ انرجی چارجز اور 5% ڈیوٹی یونٹس اور فی یونٹ ریٹ کے مطابق بنتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Due date से पहले बिल का अंदाज़ा लगा कर लेट पेमेंट सरचार्ज (1.25% per month) से बचें.",
    "<strong>जाँच सूची 3.2:</strong> नियत तिथि से पूर्व बिल का अनुमान लगाकर विलंब भुगतान अधिभार (1.25% प्रति माह) से बचें।",
    "<strong>Checklist 3.2:</strong> Estimate your bill ahead of the due date to plan payments and avoid monthly late surcharges.",
    "<strong>چیک لسٹ 3.2:</strong> ڈیو ڈیٹ سے پہلے بل کا اندازہ لگا کر تاخیر کے اضافی چارجز سے بچیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हर महीने अपना मीटर रीडिंग और यूनिट्स नोट करके Bijli Calculator PRO में चेक करें ताकि आपके घर का बिजली बजट कंट्रोल में रहे.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रति माह अपनी मीटर रीडिंग और यूनिट्स नोट करके Bijli Calculator PRO में जाँचें ताकि आपके घर का बिजली बजट नियंत्रित रहे।",
    "<strong>Best Practice:</strong> Check your monthly kWh units in Bijli Calculator PRO regularly to spot high-usage appliances early and keep monthly bills predictable.",
    "<strong>بہترین طریقہ:</strong> ہر ماہ اپنے یونٹس چیک کر کے بجلی کا بجٹ کنٹرول میں رکھیں تاکہ غیر متوقع بل سے بچا جا سکے۔"
  ],
  [
    "4. Electricity Bill History, सर्च फ़िल्टर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Electricity Bill History, खोज फ़िल्टर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Electricity Bill History, Search Filter, 30-Day Recovery, and Custom Backup",
    "4. Electricity Bill History، سرچ فلٹر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "हर बार जब आप कोई बिल जनरेट करते हैं, तो वह ऑटोमैटिकली नीचे मौजूद <strong>Electricity Bill History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर बिल समरी, डेट-टाइम और चार काम के बटन मिलते हैं: <strong>Share</strong>, <strong>PDF</strong>, <strong>Info</strong> और <strong>Delete</strong>.",
    "प्रत्येक बार जब आप कोई बिल जनरेट करते हैं, तो वह स्वतः नीचे स्थित <strong>Electricity Bill History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर बिल सारांश, दिनांक-समय और चार उपयोगी बटन मिलते हैं: <strong>Share</strong>, <strong>PDF</strong>, <strong>Info</strong> और <strong>Delete</strong>।",
    "Every time you generate a bill, it is automatically saved in <strong>Electricity Bill History</strong> below (up to 200 records). Each card shows the bill summary, timestamp, and four buttons: <strong>Share</strong>, <strong>PDF</strong>, <strong>Info</strong>, and <strong>Delete</strong>. Tapping any card reloads that bill at the top.",
    "ہر بار جب آپ بل بناتے ہیں تو وہ خود بخود نیچے موجود <strong>Electricity Bill History</strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر کارڈ پر سمری، تاریخ و وقت اور چار بٹنز ملتے ہیں: <strong>Share</strong>، <strong>PDF</strong>، <strong>Info</strong> اور <strong>Delete</strong>۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का <strong>All Delete</strong> बटन दिया गया है. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं. Mark दबाने पर गोल टिक (<code>●</code>) का ऑप्शन आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक बड़ा खोज बार और उसके बगल में समान ऊँचाई का <strong>All Delete</strong> बटन दिया गया है। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं। रिकवरी स्क्रीन पर एक ही पंक्ति में चार समान आकार के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — मिलते हैं। Mark दबाने पर गोल टिक (<code>●</code>) का विकल्प आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं।",
    "Above the history list sits a wide search bar beside a matching-height <strong>All Delete</strong> button. Deleted records move to <strong>Recovery Manager</strong> for <strong>30 days</strong>, featuring four equal-size buttons in one row — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong>, and <strong>Restore</strong>. Tapping Mark reveals round dot ticks (<code>●</code>) so you can Confirm Delete or Restore selected items.",
    "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا <strong>All Delete</strong> بٹن دیا گیا ہے۔ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں جہاں ایک ہی لائن میں چار برابر سائز کے بٹنز — <strong>Back</strong>، <strong>Mark</strong>، <strong>All Delete</strong> اور <strong>Restore</strong> — ملتے ہیں اور Mark دبانے پر گول ٹک (<code>●</code>) ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंगों से मिलता-जुलता एक कस्टम पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।",
    "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK moves the records safely into Recovery.",
    "ورک فلو 4.1 کے مطابق All Delete پر کلک کرنے سے موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ڈیلیٹ ہو جاتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Electricity Bill History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Electricity Bill History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Electricity Bill History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Electricity Bill History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>इंस्टेंट हिस्ट्री सर्च हाईलाइट:</strong> Account number, consumer name या city सर्च करते वक़्त मैचिंग टेक्स्ट ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>त्वरित इतिहास खोज हाईलाइट:</strong> Account number, consumer name या city खोजते समय मेल खाता टेक्स्ट हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Instant History Search Highlight:</strong> Searching by account number, consumer name, or city highlights matching text with a green badge.",
    "<strong>فوری ہسٹری سرچ ہائی لائٹ:</strong> اکاؤنٹ نمبر، نام یا شہر سرچ کرنے پر ملتا جلتا متن سبز ہائی لائٹ کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Electricity Bill History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Electricity Bill History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Electricity Bill History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Electricity Bill History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी बिल रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण बिल रिकॉर्ड्स का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important bill records using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم بل ریکارڈز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए बिल्स को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए बिलों को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted bills individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے بلز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि Electricity Bill History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि Electricity Bill History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since Electricity Bill History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ Electricity Bill History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, राउंडेड फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, गोल कोनों वाला फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Rounded Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، گول کناروں والا فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Explore More Free Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं. इससे एक ही पेज पर रहकर आप <a href=\"https://isrartoolzone.blogspot.com/p/loan-calculator-emi-calculator-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Loan &amp; EMI Calculator</a>, <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> और बाक़ी फ़्री टूल्स को आसानी से एक्सप्लोर कर सकते हैं.",
    "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं। इससे एक ही पृष्ठ पर रहकर आप <a href=\"https://isrartoolzone.blogspot.com/p/loan-calculator-emi-calculator-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Loan &amp; EMI Calculator</a> और <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> सरलता से देख सकते हैं।",
    "Below the history section sits <strong>Explore More Free Tools</strong> displaying interactive cards for companion utilities on Israr Tool Zone with live search, recent search suggestions, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination so you can also open <a href=\"https://isrartoolzone.blogspot.com/p/loan-calculator-emi-calculator-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Loan &amp; EMI Calculator</a> and <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a>.",
    "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز اور پیجینیشن موجود ہیں جہاں آپ <a href=\"https://isrartoolzone.blogspot.com/p/loan-calculator-emi-calculator-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Loan &amp; EMI Calculator</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/age-calculator-birthday-dob-calculator.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Age Calculator</a> بھی دیکھ سکتے ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक राउंडेड-कॉर्नर फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि मोबाइल या डेस्कटॉप पर पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom sits a full-width responsive footer with rounded corners, SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>, and policy links, backed by strict CSS overflow containment so the page never drifts to the right.",
    "صفحے کے سب سے نیچے گول کناروں والا فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں، اور اسکرین کبھی دائیں جانب باہر نہیں نکلتی۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards right away, and the Activity tab tracks your recent actions.",
    "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, matching SVG social icons and high-contrast footer text keep copyright and site credits crisp in both Light Mode and Dark Mode.",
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
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे टेक्स्ट और बिल डिटेल्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे विवरण के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with detailed bill rows, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> تفصیلی بل کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर ड्रॉपडाउन रो, बिल कार्ड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक ड्रॉपडाउन पंक्ति, बिल कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every input row, bill card, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر ان پٹ قطار، بل کارڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए वेब टूल्स और अपडेट्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.",
    "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स और क्लीन ग्रिड रोज़ की वजह से छोटी से छोटी स्मार्टफोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा और स्पष्ट ग्रिड पंक्तियों के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS guards and clean grid rows keep the entire estimator aligned on any smartphone screen.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز اور صاف گرڈ قطاروں کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Bijli Calculator PRO</strong> हर घर, दुकान और कंज्यूमर के लिए एक भरोसेमंद डेली बिल एस्टिमेशन टूल है. अपनी लोकेशन, लोड और यूनिट्स डालें, ड्यू डेट काउंटडाउन देखें और अपना बिल रिकॉर्ड सेव या शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Bijli Calculator PRO</strong> प्रत्येक घर, दुकान और उपभोक्ता के लिए एक विश्वसनीय दैनिक बिल अनुमान उपकरण है। अपना स्थान, लोड और यूनिट्स दर्ज करें, नियत तिथि काउंटडाउन देखें और अपना बिल रिकॉर्ड सहेजें या साझा करें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Bijli Calculator PRO</strong> is a dependable daily bill estimator for households, shops, and consumers. Enter your location, load, and units, track the due-date countdown, and save or share your bill record.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Bijli Calculator PRO</strong> ہر گھر، دکان اور صارف کے لیے ایک قابلِ اعتماد بل ایسٹیمیٹر ہے۔ اپنی لوکیشن، لوڈ اور یونٹس درج کریں، ڈیو ڈیٹ کاؤنٹ ڈاؤن دیکھیں اور بل محفوظ یا شیئر کریں۔"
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
    "<strong>ऑल-इन-वन बिजली बिल सूट:</strong> स्टेट-वाइज़ टैरिफ़ प्रीव्यू, 15-दिन ड्यू काउंटडाउन, लेट सरचार्ज, ट्रांज़ैक्शन लिस्ट, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन बिजली बिल सूट:</strong> राज्य-वार टैरिफ़ पूर्वावलोकन, 15-दिन नियत काउंटडाउन, विलंब अधिभार, लेनदेन सूची, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Bijli Bill Suite:</strong> State-wise tariff preview, 15-day due countdown, late surcharge guide, account transactions, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون بجلی بل سوٹ:</strong> اسٹیٹ وائز ٹیرف، 15 دن کاؤنٹ ڈاؤن، لیٹ سرچارج، ٹرانزیکشن لسٹ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा ऑफ़िशियल DISCOM बिल से फ़ाइनल अमाउंट मैच करें क्योंकि यह टूल एस्टिमेट के लिए है.",
    "<strong>जाँच सूची 6.1:</strong> सदैव आधिकारिक DISCOM बिल से अंतिम राशि का मिलान करें क्योंकि यह टूल अनुमान के लिए है।",
    "<strong>Checklist 6.1:</strong> Always cross-check against your official utility bill as this tool provides quick estimates for planning.",
    "<strong>چیک لسٹ 6.1:</strong> حتمی ادائیگی کے لیے ہمیشہ اپنے سرکاری بل سے تصدیق کریں کیونکہ یہ ٹول صرف اندازے کے لیے ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी बिल रिकॉर्ड्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण बिल रिकॉर्ड्स का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups of important bill records using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم بل ریکارڈز کا JSON بیک اپ کسٹم فائل نام کے ساتھ ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा अपना लोड, मीटर और यूनिट्स सही डाल कर बिल जनरेट करें और इम्पोर्टेन्ट बिल हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव अपना लोड, मीटर और यूनिट्स सही दर्ज करके बिल जनरेट करें और महत्वपूर्ण बिल इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always enter accurate load, meter, and unit details before generating a bill, and keep a JSON backup of your bill history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ درست لوڈ، میٹر اور یونٹس درج کر کے بل بنائیں اور اہم بل ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_bijlicalc_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_bijlicalc_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_bijlicalc_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_bijlicalc_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Electricity Bill History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Electricity Bill History!");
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
          a.download = "bijli_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_BijliCalculator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Electricity Bill History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_BijliCalculator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Bijli Calculator PRO",
          backupType: "Electricity Bill History",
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
            alert("Electricity Bill History backup successfully imported and restored!");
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



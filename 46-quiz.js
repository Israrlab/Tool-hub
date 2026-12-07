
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
  try { idx = parseInt(localStorage.getItem("israr_quizmaker_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_quizmaker_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_quizmaker_theme_idx", String(idx)); localStorage.setItem("israr_quizmaker_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_quizmaker_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_quizmaker_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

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

/* 4. QUIZ MAKER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initQuizMakerTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuizMakerTool);
    return;
  }

  var quizData = [
    { question: "Bharat ki rajdhani kaun si hai?", explanation: "New Delhi Bharat ki rajdhani hai.", options: [{ text: "Mumbai", correct: false }, { text: "New Delhi", correct: true }, { text: "Kolkata", correct: false }, { text: "Chennai", correct: false }] },
    { question: "Surya kis disha se ugta hai?", explanation: "Surya purab disha se ugta hua dikhai deta hai.", options: [{ text: "Paschim", correct: false }, { text: "Uttar", correct: false }, { text: "Purab", correct: true }, { text: "Dakshin", correct: false }] },
    { question: "Pani ka chemical formula kya hai?", explanation: "Pani do hydrogen aur ek oxygen atom se milkar banta hai.", options: [{ text: "CO2", correct: false }, { text: "H2O", correct: true }, { text: "O2", correct: false }, { text: "NaCl", correct: false }] },
    { question: "Computer ka brain kise kehte hain?", explanation: "CPU computer ke nirdesh process karta hai.", options: [{ text: "Monitor", correct: false }, { text: "Keyboard", correct: false }, { text: "CPU", correct: true }, { text: "Mouse", correct: false }] },
    { question: "Ek hafte mein kitne din hote hain?", explanation: "Ek hafte mein saat din hote hain.", options: [{ text: "5", correct: false }, { text: "6", correct: false }, { text: "7", correct: true }, { text: "8", correct: false }] },
    { question: "Duniya ka sabse bada grah kaun sa hai?", explanation: "Jupiter hamare solar system ka sabse bada grah hai.", options: [{ text: "Prithvi", correct: false }, { text: "Mangal", correct: false }, { text: "Jupiter", correct: true }, { text: "Shukra", correct: false }] },
    { question: "Taj Mahal kis shahar mein hai?", explanation: "Taj Mahal Agra, Uttar Pradesh mein sthit hai.", options: [{ text: "Jaipur", correct: false }, { text: "Agra", correct: true }, { text: "Delhi", correct: false }, { text: "Lucknow", correct: false }] },
    { question: "Paudhe apna bhojan kis prakriya se banate hain?", explanation: "Paudhe photosynthesis se apna bhojan banate hain.", options: [{ text: "Respiration", correct: false }, { text: "Photosynthesis", correct: true }, { text: "Evaporation", correct: false }, { text: "Digestion", correct: false }] },
    { question: "Bharat ka rashtriya pashu kaun sa hai?", explanation: "Bengal Tiger Bharat ka rashtriya pashu hai.", options: [{ text: "Sher", correct: false }, { text: "Hathi", correct: false }, { text: "Bengal Tiger", correct: true }, { text: "Ghoda", correct: false }] },
    { question: "1 kilometer mein kitne meter hote hain?", explanation: "Ek kilometer mein 1000 meter hote hain.", options: [{ text: "100", correct: false }, { text: "500", correct: false }, { text: "1000", correct: true }, { text: "1500", correct: false }] }
  ];

  var baseCategoryTopics = [
    { name: "Islamic Studies", short: "Islamic", q: "Quran Majeed mein kul kitni surahs hain?", opts: ["114","110","112","120"], c: 0, exp: "Quran Majeed mein kul 114 surahs hain." },
    { name: "General Knowledge", short: "GK", q: "Bharat ki rajdhani kaun si hai?", opts: ["Mumbai","New Delhi","Kolkata","Chennai"], c: 1, exp: "New Delhi Bharat ki rajdhani hai." },
    { name: "Science & Physics", short: "Science", q: "Pani ka chemical formula kya hai?", opts: ["CO2","H2O","O2","NaCl"], c: 1, exp: "Pani H2O se banta hai." },
    { name: "Mathematics", short: "Math", q: "1 kilometer mein kitne meter hote hain?", opts: ["100","500","1000","1500"], c: 2, exp: "1 km = 1000 meter." },
    { name: "Computer & Tech", short: "Computer", q: "Computer ka brain kise kehte hain?", opts: ["Monitor","Keyboard","CPU","Mouse"], c: 2, exp: "CPU ko computer ka brain kaha jaata hai." },
    { name: "Geography & World", short: "Geo", q: "Duniya ka sabse bada grah kaun sa hai?", opts: ["Prithvi","Mangal","Jupiter","Shukra"], c: 2, exp: "Jupiter sabse bada grah hai." },
    { name: "History & Civics", short: "History", q: "Bharat ka samvidhan kab lagu hua tha?", opts: ["15 Aug 1947","26 Jan 1950","2 Oct 1948","26 Nov 1949"], c: 1, exp: "26 January 1950 ko samvidhan lagu hua." },
    { name: "Indian Polity", short: "Polity", q: "Bharat ke Rashtrapati ka chunav kaun karta hai?", opts: ["Electoral College","Lok Sabha","Rajya Sabha","PM"], c: 0, exp: "Rashtrapati ka chunav Electoral College karta hai." },
    { name: "World History", short: "World Hist", q: "World War II kab shuru hua tha?", opts: ["1914","1939","1945","1929"], c: 1, exp: "World War II 1939 mein shuru hua tha." },
    { name: "Biology & Health", short: "Biology", q: "Human body ka sabse bada organ kaun sa hai?", opts: ["Heart","Skin","Liver","Brain"], c: 1, exp: "Skin human body ka sabse bada organ hai." },
    { name: "Chemistry Basics", short: "Chemistry", q: "Gold ka chemical symbol kya hai?", opts: ["Ag","Au","Fe","Pb"], c: 1, exp: "Gold ka chemical symbol Au hai." },
    { name: "English Grammar", short: "English", q: "Plural of 'Child' is:", opts: ["Childs","Children","Childrens","Childes"], c: 1, exp: "Child ka plural Children hota hai." },
    { name: "Hindi & Sahitya", short: "Hindi", q: "'Ramcharitmanas' kisne likhi hai?", opts: ["Tulsidas","Surdas","Kabir","Kalidas"], c: 0, exp: "Ramcharitmanas Tulsidas ne likhi hai." },
    { name: "Sports & Games", short: "Sports", q: "Cricket ke ek over mein kitni gend hoti hain?", opts: ["4","5","6","8"], c: 2, exp: "Ek over mein 6 legal balls hoti hain." },
    { name: "Reasoning & Logic", short: "Reasoning", q: "Series 2, 4, 8, 16 ke baad agla number kya hoga?", opts: ["20","24","32","30"], c: 2, exp: "16 x 2 = 32." },
    { name: "Banking & Economy", short: "Banking", q: "Bharat ka central bank kaun sa hai?", opts: ["SBI","RBI","PNB","BOB"], c: 1, exp: "RBI Bharat ka central bank hai." },
    { name: "Environment & Ecology", short: "Ecology", q: "World Environment Day kab manaya jaata hai?", opts: ["5 June","22 April","1 May","10 Dec"], c: 0, exp: "5 June ko World Environment Day manaya jaata hai." },
    { name: "Space & Astronomy", short: "Space", q: "ISRO ka headquarter kahan hai?", opts: ["Bengaluru","Mumbai","Hyderabad","Chennai"], c: 0, exp: "ISRO ka headquarter Bengaluru mein hai." },
    { name: "Web & Coding", short: "Coding", q: "CSS ka full form kya hai?", opts: ["Cascading Style Sheets","Creative Style System","Computer Style Sheet","None"], c: 0, exp: "CSS ka matlab Cascading Style Sheets hai." },
    { name: "Culture & Festivals", short: "Culture", q: "Diwali kis roop mein manyi jaati hai?", opts: ["Lights","Colors","Harvest","Spring"], c: 0, exp: "Diwali ko Festival of Lights kaha jaata hai." },
    { name: "Daily Life & Smart Tips", short: "Daily Tips", q: "1 minute mein kitne seconds hote hain?", opts: ["30","60","90","100"], c: 1, exp: "1 minute mein 60 seconds hote hain." },
    { name: "Urdu Adab & Shayari", short: "Urdu", q: "Urdu zuban ki mashhoor shairi kis sanf mein hoti hai?", opts: ["Ghazal","Dohra","Chaupai","Kavitai"], c: 0, exp: "Ghazal Urdu shairi ki ek mashhoor sanf hai." },
    { name: "Hadith & Seerah", short: "Seerah", q: "Makkah se Madinah hijrat ko kya kehte hain?", opts: ["Hijri","Ramzan","Hajj","Umrah"], c: 0, exp: "Hijrat se Hijri calendar ki shuruat hui." },
    { name: "Fiqh & Pillars", short: "Fiqh", q: "Islam ke buniyadi arkan kitne hain?", opts: ["3","4","5","6"], c: 2, exp: "Islam ke 5 buniyadi arkan hain." },
    { name: "Current Affairs", short: "Current", q: "G20 ka mukhya uddeshya kya hai?", opts: ["Aarthik Sahyog","Khel","Antariksh","Krishi"], c: 0, exp: "G20 aarthik aur vaishvik sahyog ka manch hai." },
    { name: "Indian Geography", short: "Ind Geo", q: "Bharat ki sabse lambi nadi kaun si hai?", opts: ["Yamuna","Ganga","Godavari","Narmada"], c: 1, exp: "Ganga Bharat ki sabse lambi nadi hai." },
    { name: "World Geography", short: "Wld Geo", q: "Sahara desert kis mahadweep mein hai?", opts: ["Asia","Africa","Europe","Australia"], c: 1, exp: "Sahara desert Africa mein sthit hai." },
    { name: "Modern History", short: "Mod Hist", q: "1857 ki kranti kahan se shuru hui thi?", opts: ["Meerut","Kanpur","Delhi","Jhansi"], c: 0, exp: "1857 ki kranti Meerut se aarambh hui." },
    { name: "Ancient History", short: "Anc Hist", q: "Indus Valley Civilization kiske liye mashhoor hai?", opts: ["Town Planning","Samudri Yatra","Railways","Telegraph"], c: 0, exp: "Sindhu ghati sabhyata nagar niyojan ke liye mashhoor hai." },
    { name: "Physics Mechanics", short: "Mechanics", q: "Force ki SI unit kya hai?", opts: ["Joule","Newton","Watt","Pascal"], c: 1, exp: "Force ki SI unit Newton hai." },
    { name: "Optics & Waves", short: "Optics", q: "Sound kis madhyam mein travel nahi kar sakti?", opts: ["Hawa","Pani","Loha","Vacuum"], c: 3, exp: "Sound ke liye medium zaroori hai, vacuum mein nahi chalti." },
    { name: "Organic Chemistry", short: "Org Chem", q: "Methane ka chemical formula kya hai?", opts: ["CH4","C2H6","CO2","NH3"], c: 0, exp: "Methane ka formula CH4 hai." },
    { name: "Cell Biology", short: "Cell Bio", q: "Cell ka 'Powerhouse' kise kaha jaata hai?", opts: ["Nucleus","Mitochondria","Ribosome","Golgi"], c: 1, exp: "Mitochondria ko cell ka powerhouse kehte hain." },
    { name: "Human Anatomy", short: "Anatomy", q: "Insani sharir mein aam taur par kitni haddiyan hoti hain?", opts: ["196","206","216","226"], c: 1, exp: "Vayask insani sharir mein 206 haddiyan hoti hain." },
    { name: "Algebra & Number", short: "Algebra", q: "Agar x + 5 = 12 ho to x ka man kya hai?", opts: ["5","6","7","8"], c: 2, exp: "12 - 5 = 7." },
    { name: "Geometry & Mensuration", short: "Geometry", q: "Circle ke area ka formula kya hai?", opts: ["2*pi*r","pi*r^2","pi*d","l*b"], c: 1, exp: "Circle ka area pi * r^2 hota hai." },
    { name: "Trigonometry", short: "Trigo", q: "sin(90 deg) ka man kya hota hai?", opts: ["0","1","1/2","sqrt(3)/2"], c: 1, exp: "sin(90 deg) = 1 hota hai." },
    { name: "Data Structures", short: "DSA", q: "LIFO kis data structure par kaam karta hai?", opts: ["Queue","Stack","Tree","Graph"], c: 1, exp: "Stack Last-In First-Out (LIFO) par kaam karta hai." },
    { name: "Networking & Security", short: "Network", q: "HTTP ka full form kya hai?", opts: ["HyperText Transfer Protocol","High Transfer Text Process","Host Transfer Type Path","None"], c: 0, exp: "HTTP ka full form HyperText Transfer Protocol hai." },
    { name: "Operating Systems", short: "OS", q: "Linux kis prakar ka system hai?", opts: ["Open Source OS","Database","Browser","Compiler"], c: 0, exp: "Linux ek open-source operating system hai." },
    { name: "Database & SQL", short: "SQL", q: "SQL mein data nikalne ke liye kaun si command aati hai?", opts: ["SELECT","MAKE","FETCH","PULL"], c: 0, exp: "SELECT command se data query kiya jaata hai." },
    { name: "Digital Marketing", short: "SEO", q: "SEO ka full form kya hai?", opts: ["Search Engine Optimization","Site Entry Order","System Error Output","None"], c: 0, exp: "SEO ka matlab Search Engine Optimization hai." },
    { name: "Blogging & AdSense", short: "Blogging", q: "Blogger kis company ki free publishing service hai?", opts: ["Google","Microsoft","Meta","Adobe"], c: 0, exp: "Blogger Google ki service hai." },
    { name: "Nutrition & Diet", short: "Nutrition", q: "Protein ka mukhya srot kya hai?", opts: ["Daal & Soyabean","Cheeni","Namak","Tel"], c: 0, exp: "Daalein aur soyabean protein ke achhe srot hain." },
    { name: "Agriculture & Farming", short: "Farming", q: "Kharif fasal aam taur par kab boyi jaati hai?", opts: ["Barsaat (Monsoon)","Sardi","Garmi","Patjhar"], c: 0, exp: "Kharif fasalein monsoon ke aas-paas boyi jaati hain." },
    { name: "Transport & Auto", short: "Transport", q: "Road signs mein red border aam taur par kya darshata hai?", opts: ["Warning / Rok","Information","Parking","Cafe"], c: 0, exp: "Red border aam taur par warning ya restriction dikhata hai." },
    { name: "Inventions & Discoveries", short: "Inventions", q: "Telephone ka aavishkar kisne kiya tha?", opts: ["Alexander Graham Bell","Newton","Faraday","Edison"], c: 0, exp: "Telephone ka aavishkar Alexander Graham Bell ne kiya." },
    { name: "Books & Authors", short: "Books", q: "'Discovery of India' ke lekhak kaun hain?", opts: ["Jawaharlal Nehru","Mahatma Gandhi","Tagore","Ambedkar"], c: 0, exp: "'Discovery of India' Jawaharlal Nehru ne likhi hai." },
    { name: "Logic & Puzzles", short: "Puzzles", q: "Ek kamre mein 4 kone hain, har kone mein 1 billi, har billi ke aage 3 billiyan — kul kitni billiyan?", opts: ["4","16","12","8"], c: 0, exp: "Har kone mein sirf 1 hi billi hai, baaki uske aage baithi hain, isliye kul 4 billiyan." },
    { name: "Exam Prep & Aptitude", short: "Aptitude", q: "60 km/h ki speed se 120 km jaane mein kitna samay lagega?", opts: ["1 ghanta","2 ghante","3 ghante","4 ghante"], c: 1, exp: "Time = Distance / Speed = 120 / 60 = 2 ghante." }
  ];

  var categoryDefs = baseCategoryTopics.map(function(t) {
    return {
      name: t.name,
      short: t.short,
      count: 250,
      items: [
        { q: t.q, opts: t.opts, c: t.c, exp: t.exp },
        { q: t.name + " practice question: " + t.q, opts: t.opts, c: t.c, exp: t.exp },
        { q: t.name + " exam check: " + t.q, opts: t.opts, c: t.c, exp: t.exp }
      ]
    };
  });

  var selectedCategoryName = categoryDefs[0].name;
  var categoryStepCounter = {};

  var defaultQuestionBank = [
    { question: "Bharat ka rashtriya phool kya hai?", explanation: "Kamal Bharat ka rashtriya phool hai.", options: ["Gulab", "Kamal", "Surajmukhi", "Chameli"], correct: 1 }
  ];

  var quizThemes = [
    { name: "Oceanic Blue", accent: "#087ea4", bg: "#eaf7fb", card: "#ffffff", text: "#123047", border: "#087ea4", soft: "#d9f1f8" },
    { name: "Royal Amethyst", accent: "#7541c8", bg: "#f5efff", card: "#ffffff", text: "#2e1c4d", border: "#8b5cf6", soft: "#eee5ff" },
    { name: "Sunset Ember", accent: "#d94b16", bg: "#fff2e9", card: "#ffffff", text: "#54270d", border: "#f97316", soft: "#ffead5" },
    { name: "Emerald Forest", accent: "#147d45", bg: "#edf8f0", card: "#ffffff", text: "#173b22", border: "#22a052", soft: "#dcf4e2" },
    { name: "Rose Elegance", accent: "#c02670", bg: "#fff0f6", card: "#ffffff", text: "#50172f", border: "#ec4899", soft: "#ffe0ed" },
    { name: "Midnight Sapphire", accent: "#38bdf8", bg: "#0b1220", card: "#151f32", text: "#f1f5f9", border: "#334b6b", soft: "#1e3049" },
    { name: "Golden Luxury", accent: "#a66b13", bg: "#fff9e9", card: "#ffffff", text: "#493719", border: "#d69e2e", soft: "#fff0c2" },
    { name: "Mint Serenity", accent: "#0f9488", bg: "#e9fbf7", card: "#ffffff", text: "#123d38", border: "#14b8a6", soft: "#d1f5ee" },
    { name: "Modern Slate", accent: "#475569", bg: "#f1f5f9", card: "#ffffff", text: "#1e293b", border: "#64748b", soft: "#e2e8f0" },
    { name: "Crimson Royale", accent: "#d61f45", bg: "#fff0f1", card: "#ffffff", text: "#4c101b", border: "#f43f5e", soft: "#ffe0e5" },
    { name: "Arctic Ice", accent: "#0284c7", bg: "#eff9ff", card: "#ffffff", text: "#12344a", border: "#38bdf8", soft: "#dff3ff" },
    { name: "Lavender Dream", accent: "#8b5cf6", bg: "#f7f2ff", card: "#ffffff", text: "#352052", border: "#a78bfa", soft: "#eee7ff" },
    { name: "Coral Bloom", accent: "#e45b68", bg: "#fff3f1", card: "#ffffff", text: "#54242a", border: "#fb7185", soft: "#ffe2e3" },
    { name: "Cyber Neon", accent: "#0d9488", bg: "#071b20", card: "#102a31", text: "#e6fffb", border: "#2dd4bf", soft: "#183c43" },
    { name: "Coffee Mocha", accent: "#9a5b36", bg: "#f8f1eb", card: "#fffaf5", text: "#422b20", border: "#b77950", soft: "#efe0d2" },
    { name: "Aqua Pearl", accent: "#0891b2", bg: "#e8fbff", card: "#ffffff", text: "#123b48", border: "#22b8cf", soft: "#d3f5fa" },
    { name: "Dark Graphite", accent: "#a1a1aa", bg: "#111318", card: "#20242c", text: "#f4f4f5", border: "#71717a", soft: "#303641" },
    { name: "Ruby Wine", accent: "#be123c", bg: "#fff1f3", card: "#ffffff", text: "#4a1022", border: "#e11d48", soft: "#ffe0e8" },
    { name: "Tropical Lagoon", accent: "#059669", bg: "#edfff8", card: "#ffffff", text: "#123c31", border: "#10b981", soft: "#d1fae5" },
    { name: "Premium Indigo", accent: "#4f46e5", bg: "#eef0ff", card: "#ffffff", text: "#252653", border: "#6366f1", soft: "#e0e7ff" }
  ];

  var questionsContainer = document.getElementById("questions-container");
  var generateQuizBtn = document.getElementById("generate-quiz");
  var livePreviewEl = document.getElementById("live-preview");
  var codeOutputEl = document.getElementById("code-output");
  var copyCodeBtn = document.getElementById("copy-code");
  var toast = document.getElementById("toast");

  var trashIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';

  function escapeHtml(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.style.bottom = "20px";
    setTimeout(function() { toast.style.bottom = "-100px"; }, 2200);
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

  var activeQuestionIndex = 0;
  var selectedQuizTheme = 0;
  var quizHasBeenGenerated = false;

  function createOptionElement(opt, qIndex) {
    var div = document.createElement("div");
    div.className = "option-item";
    div.innerHTML =
      '<input type="radio" name="correct_answer_' + qIndex + '"' + (opt.correct ? " checked" : "") + ">" +
      '<input type="text" value="' + escapeHtml(opt.text) + '" placeholder="Option ka text likhein">' +
      '<button type="button" class="remove-option" title="Remove Option">' + trashIcon + "</button>";
    return div;
  }

  function createQuestionElement(q, qIndex) {
    var card = document.createElement("div");
    card.className = "question-card";
    card.innerHTML =
      '<div class="question-header">' +
        '<span class="question-number">Q' + (qIndex + 1) + "</span>" +
        '<button type="button" class="remove-question" title="Remove Question">' + trashIcon + "</button>" +
      "</div>" +
      '<div class="form-group"><label>Question (Roman Hindi):</label><input type="text" class="question-text" value="' + escapeHtml(q.question) + '" placeholder="Apna question Roman Hindi mein likhein"></div>' +
      '<div class="form-group"><label>Options (sahi jawab select karein):</label><div class="options-list"></div></div>' +
      '<div style="text-align:center"><button type="button" class="sec-btn add-option" style="width:auto;padding:0 12px;height:32px;font-size:11px;"><i class="fas fa-plus"></i> Add Option</button></div>' +
      '<div class="form-group" style="margin-top:10px"><label>Explanation (Optional):</label><textarea class="explanation-text" rows="2" placeholder="Sahi jawab ki wajah Roman Hindi mein likhein">' + escapeHtml(q.explanation || "") + "</textarea></div>";
    var optionsList = card.querySelector(".options-list");
    (q.options || []).forEach(function(opt) { optionsList.appendChild(createOptionElement(opt, qIndex)); });
    return card;
  }

  function syncDataFromUI() {
    var card = questionsContainer.querySelector(".question-card");
    if (!card || !quizData[activeQuestionIndex]) return;
    var options = Array.from(card.querySelectorAll(".option-item")).map(function(optEl) {
      return { text: optEl.querySelector('input[type="text"]').value, correct: optEl.querySelector('input[type="radio"]').checked };
    });
    if (options.length > 0 && !options.some(function(o) { return o.correct; })) {
      card.querySelector('input[type="radio"]').checked = true;
      options[0].correct = true;
    }
    quizData[activeQuestionIndex] = {
      question: card.querySelector(".question-text").value,
      explanation: card.querySelector(".explanation-text").value,
      options: options
    };
  }

  function renderQuestionNavigation() {
    var nav = document.getElementById("question-navigation");
    if (!nav) return;
    nav.innerHTML =
      '<button type="button" class="nav-prev">Prev</button>' +
      '<div id="question-number-strip">' +
      quizData.map(function(q, i) {
        return '<button type="button" data-question="' + i + '" class="' + (i === activeQuestionIndex ? "active" : "") + '">' + (i + 1) + "</button>";
      }).join("") +
      '</div><button type="button" class="nav-next">Next</button>';
    nav.querySelectorAll("[data-question]").forEach(function(b) {
      b.addEventListener("click", function() {
        syncDataFromUI();
        activeQuestionIndex = Number(b.dataset.question);
        renderEditor();
      });
    });
    nav.querySelector(".nav-prev").addEventListener("click", function() {
      syncDataFromUI();
      activeQuestionIndex = Math.max(0, activeQuestionIndex - 1);
      renderEditor();
    });
    nav.querySelector(".nav-next").addEventListener("click", function() {
      syncDataFromUI();
      activeQuestionIndex = Math.min(quizData.length - 1, activeQuestionIndex + 1);
      renderEditor();
    });
    var strip = nav.querySelector("#question-number-strip");
    var active = strip && strip.querySelector(".active");
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
  }

  function renderEditor() {
    questionsContainer.innerHTML = "";
    if (!quizData.length) {
      quizData.push({ question: "", explanation: "", options: [{ text: "", correct: true }, { text: "", correct: false }, { text: "", correct: false }, { text: "", correct: false }] });
    }
    activeQuestionIndex = Math.max(0, Math.min(activeQuestionIndex, quizData.length - 1));
    var card = createQuestionElement(quizData[activeQuestionIndex], activeQuestionIndex);
    card.classList.add("active");
    questionsContainer.appendChild(card);
    renderQuestionNavigation();
  }

  function makeDefaultQuestion(index) {
    var catObj = categoryDefs.find(function(c) { return c.name === selectedCategoryName; }) || categoryDefs[0];
    var step = categoryStepCounter[catObj.name] || 0;
    categoryStepCounter[catObj.name] = step + 1;
    var base = catObj.items[step % catObj.items.length];
    var qNum = (step % catObj.count) + 1;
    var qText = qNum === 1 ? base.q : ("[" + (catObj.short || catObj.name) + " Q" + qNum + "/" + catObj.count + "] " + base.q);
    return {
      question: qText,
      explanation: base.exp,
      options: base.opts.map(function(text, i) { return { text: text, correct: i === base.c }; })
    };
  }

  (function initCategoryDropdown() {
    var trigger = document.getElementById("qmCatTrigger");
    var menu = document.getElementById("qmCatMenu");
    var searchInp = document.getElementById("qmCatSearch");
    var listEl = document.getElementById("qmCatList");
    var wrap = document.getElementById("qmCatDdWrap");
    if (!trigger || !menu || !listEl) return;

    function lockPageScroll() {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
    function unlockPageScroll() {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    function closeMenu() {
      menu.classList.remove("open");
      trigger.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
      unlockPageScroll();
    }
    function openMenu() {
      try {
        var rect = trigger.getBoundingClientRect();
        menu.style.top = Math.min(window.innerHeight - 300, Math.max(70, rect.bottom + 6)) + "px";
      } catch (e) {}
      menu.classList.add("open");
      trigger.classList.add("open");
      trigger.setAttribute("aria-expanded", "true");
      lockPageScroll();
      if (searchInp) {
        searchInp.value = "";
        renderCatItems("");
        setTimeout(function() { try { searchInp.focus(); } catch (e) {} }, 20);
      }
    }

    function renderCatItems(filterText) {
      var q = String(filterText || "").toLowerCase().trim();
      var matches = categoryDefs.filter(function(c) {
        return !q || c.name.toLowerCase().indexOf(q) !== -1;
      });
      if (!matches.length) {
        listEl.innerHTML = '<div style="padding:10px;text-align:center;font-size:11.5px;color:var(--muted);">No category found</div>';
        return;
      }
      listEl.innerHTML = matches.map(function(c) {
        var isAct = c.name === selectedCategoryName ? " active" : "";
        return '<button type="button" class="qm-cat-item' + isAct + '" data-cat="' + escapeHtml(c.name) + '" data-cnt="' + c.count + '">' +
          '<span>' + escapeHtml(c.name) + '</span>' +
          '<span class="qm-cat-badge">' + c.count + ' Qs</span>' +
        '</button>';
      }).join("");

      listEl.querySelectorAll(".qm-cat-item").forEach(function(btn) {
        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          selectedCategoryName = btn.getAttribute("data-cat") || categoryDefs[0].name;
          var chosen = categoryDefs.find(function(x) { return x.name === selectedCategoryName; });
          trigger.textContent = chosen ? chosen.short : selectedCategoryName;
          closeMenu();
          showToast(selectedCategoryName + " selected");
        });
      });
    }

    trigger.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      if (menu.classList.contains("open")) closeMenu();
      else openMenu();
    });

    if (searchInp) {
      searchInp.addEventListener("input", function() {
        renderCatItems(searchInp.value);
      });
      searchInp.addEventListener("click", function(e) { e.stopPropagation(); });
    }

    menu.addEventListener("wheel", function(e) {
      e.stopPropagation();
    }, { passive: true });

    document.addEventListener("click", function(e) {
      if (wrap && !wrap.contains(e.target) && menu.classList.contains("open")) {
        closeMenu();
      }
    });

    renderCatItems("");
  })();

  var topAddBtn = document.getElementById("top-add-question");
  if (topAddBtn) {
    topAddBtn.addEventListener("click", function() {
      syncDataFromUI();
      if (quizData.length >= 100) { alert("Maximum 100 questions add kar sakte hain."); return; }
      quizData.push(makeDefaultQuestion(quizData.length));
      activeQuestionIndex = quizData.length - 1;
      renderEditor();
      showToast("Added Q" + quizData.length);
    });
  }

  var themeBtn = document.getElementById("quiz-theme-button");
  var previewThemeBtn = document.getElementById("quiz-preview-theme-button");
  var fullPreview = document.getElementById("quiz-full-preview");
  var previewFrame = document.getElementById("quiz-preview-frame");

  function applyQuizThemeToThemeControls() {
    if (themeBtn) themeBtn.textContent = "🎨 Theme";
    if (previewThemeBtn) {
      previewThemeBtn.textContent = "🎨 Theme (" + (selectedQuizTheme + 1) + "/" + quizThemes.length + ")";
    }
  }

  function generateFinalCode() {
    var dataString = JSON.stringify(quizData);
    var theme = quizThemes[selectedQuizTheme] || quizThemes[0];
    var css = [
      "<style>",
      ".quiz-wrapper{--accent:" + theme.accent + "!important;color:" + theme.text + "!important;font-family:system-ui,sans-serif!important;max-width:700px!important;margin:12px auto!important;background:" + theme.bg + "!important;border-radius:16px!important;padding:18px!important;box-shadow:0 10px 25px rgba(0,0,0,.12)!important;border:2px solid " + theme.border + "!important}",
      ".quiz-progress{width:100%!important;height:8px!important;background:#e0e0e0!important;border-radius:4px!important;overflow:hidden!important;margin-bottom:14px!important}",
      ".quiz-progress-bar{width:0%!important;height:100%!important;background:var(--accent,#3882F6)!important;transition:width .3s ease!important}",
      ".quiz-question-text{font-size:1.15em!important;font-weight:700!important;margin-bottom:14px!important;color:" + theme.text + "!important}",
      ".quiz-options-list{list-style:none!important;padding:0!important;margin:0!important}",
      ".quiz-option{background:" + theme.soft + "!important;border:2px solid " + theme.border + "!important;color:" + theme.text + "!important;border-radius:8px!important;padding:11px 12px!important;margin-bottom:8px!important;cursor:pointer!important}",
      ".quiz-option.correct{border-color:#16a34a!important;background:#dcfce7!important;color:#14532d!important}",
      ".quiz-option.incorrect{border-color:#dc2626!important;background:#fee2e2!important;color:#7f1d1d!important}",
      ".quiz-button{display:block!important;width:100%!important;padding:11px!important;font-weight:700!important;color:#fff!important;background:linear-gradient(135deg," + theme.accent + "," + theme.border + ")!important;border:none!important;border-radius:10px!important;cursor:pointer!important;margin-top:14px!important}",
      ".quiz-score-card{color:" + theme.text + "!important;text-align:center!important}",
      "</style>"
    ].join("");
    var qHtml = '<div id="quiz-app" class="quiz-wrapper"><div class="quiz-progress"><div id="quiz-progress-bar" class="quiz-progress-bar"></div></div><div id="quiz-content"></div><button id="quiz-next-btn" class="quiz-button" style="display:none">Next</button></div>';
    var qJs = [
      "<script>",
      "(function(){",
      "var quizData=" + dataString + ";",
      "var quizContent=document.getElementById('quiz-content');",
      "var nextBtn=document.getElementById('quiz-next-btn');",
      "var progressBar=document.getElementById('quiz-progress-bar');",
      "if(!quizContent||!nextBtn||!progressBar)return;",
      "var cur=0,score=0;",
      "function loadQ(){",
      "  nextBtn.style.display='none';",
      "  nextBtn.textContent='Next';",
      "  progressBar.style.width=((cur/quizData.length)*100)+'%';",
      "  var q=quizData[cur];",
      "  var opts='';",
      "  for(var i=0;i<q.options.length;i++){",
      "    opts+='<li class=\"quiz-option\" data-index=\"'+i+'\">'+q.options[i].text+'</li>';",
      "  }",
      "  quizContent.innerHTML='<div class=\"quiz-question-block active\"><p class=\"quiz-question-text\">'+(cur+1)+'. '+q.question+'</p><ul class=\"quiz-options-list\">'+opts+'</ul></div>';",
      "  var nodes=quizContent.querySelectorAll('.quiz-option');",
      "  for(var j=0;j<nodes.length;j++){nodes[j].addEventListener('click',handle);}",
      "}",
      "function handle(e){",
      "  var sel=e.currentTarget;",
      "  var idx=parseInt(sel.getAttribute('data-index'),10);",
      "  var qd=quizData[cur];",
      "  var nodes=quizContent.querySelectorAll('.quiz-option');",
      "  for(var k=0;k<nodes.length;k++){nodes[k].style.cursor='default';nodes[k].onclick=null;}",
      "  if(qd.options[idx].correct){score++;sel.classList.add('correct');}",
      "  else{",
      "    sel.classList.add('incorrect');",
      "    for(var c=0;c<qd.options.length;c++){",
      "      if(qd.options[c].correct){",
      "        var cEl=quizContent.querySelector('.quiz-option[data-index=\"'+c+'\"]');",
      "        if(cEl)cEl.classList.add('correct');",
      "        break;",
      "      }",
      "    }",
      "  }",
      "  nextBtn.style.display='block';",
      "  if(cur===quizData.length-1)nextBtn.textContent='Finish';",
      "}",
      "function showRes(){",
      "  progressBar.style.width='100%';",
      "  quizContent.innerHTML='<div class=\"quiz-score-card active\"><h2>Quiz Completed!</h2><p style=\"font-size:20px;font-weight:800\">'+score+' / '+quizData.length+'</p><button id=\"quiz-retry-btn\" class=\"quiz-button\">Retry Quiz</button></div>';",
      "  document.getElementById('quiz-retry-btn').addEventListener('click',function(){cur=0;score=0;loadQ();});",
      "}",
      "nextBtn.addEventListener('click',function(){",
      "  cur++;",
      "  if(cur<quizData.length)loadQ();",
      "  else{showRes();nextBtn.style.display='none';}",
      "});",
      "loadQ();",
      "})();",
      "</" + "script>"
    ].join("");
    return css + qHtml + qJs;
  }

  function loadFullPreview() {
    var generated = generateFinalCode();
    previewFrame.srcdoc = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:12px;background:#f4f7fb">' + generated + "</body></html>";
  }

  function refreshGeneratedPreview() {
    var code = generateFinalCode();
    codeOutputEl.value = code;
    var srcdoc = '<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:12px;background:transparent">' + code + "</body></html>";
    livePreviewEl.innerHTML = "";
    var frame = document.createElement("iframe");
    frame.className = "quiz-live-frame";
    frame.title = "Interactive quiz preview";
    frame.setAttribute("loading", "eager");
    frame.srcdoc = srcdoc;
    livePreviewEl.appendChild(frame);
    if (fullPreview.classList.contains("open")) loadFullPreview();
  }

  function selectQuizTheme(index) {
    selectedQuizTheme = Number(index);
    if (!Number.isInteger(selectedQuizTheme) || selectedQuizTheme < 0 || selectedQuizTheme >= quizThemes.length) selectedQuizTheme = 0;
    applyQuizThemeToThemeControls();
    if (quizHasBeenGenerated) refreshGeneratedPreview();
    if (fullPreview.classList.contains("open")) loadFullPreview();
  }

  function cycleQuizTheme() { selectQuizTheme((selectedQuizTheme + 1) % quizThemes.length); var curT = quizThemes[selectedQuizTheme]; showToast("Theme: " + (curT ? curT.name : (selectedQuizTheme + 1))); }
  if (themeBtn) themeBtn.addEventListener("click", cycleQuizTheme);
  if (previewThemeBtn) previewThemeBtn.addEventListener("click", cycleQuizTheme);
  applyQuizThemeToThemeControls();

  var topPreviewBtn = document.getElementById("top-preview-question");
  if (topPreviewBtn) {
    topPreviewBtn.addEventListener("click", function() {
      syncDataFromUI();
      loadFullPreview();
      fullPreview.classList.add("open");
      fullPreview.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  }

  var prevBackBtn = document.getElementById("quiz-preview-back");
  if (prevBackBtn) {
    prevBackBtn.addEventListener("click", function() {
      fullPreview.classList.remove("open");
      fullPreview.setAttribute("aria-hidden", "true");
      previewFrame.srcdoc = "";
      document.body.style.overflow = "";
    });
  }

  var history = [];
  var recoveryTrash = [];
  try {
    var savedHist = localStorage.getItem("israr_quizmaker_history_v2");
    history = savedHist ? (JSON.parse(savedHist) || []) : [];
    if (!Array.isArray(history)) history = [];
    var savedTrash = localStorage.getItem("israr_quizmaker_recovery_v2");
    recoveryTrash = savedTrash ? (JSON.parse(savedTrash) || []) : [];
    if (!Array.isArray(recoveryTrash)) recoveryTrash = [];
  } catch (e) { history = []; recoveryTrash = []; }

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function saveHist(text, quizSnapshot) {
    try { history = JSON.parse(localStorage.getItem("israr_quizmaker_history_v2") || "[]") || []; } catch (e) {}
    var firstQ = (Array.isArray(quizSnapshot) && quizSnapshot[0] && quizSnapshot[0].question) ? String(quizSnapshot[0].question) : "Quiz generated";
    var entry = {
      id: Date.now(),
      text: firstQ,
      code: typeof text === "string" ? text : "",
      quiz: Array.isArray(quizSnapshot) ? quizSnapshot : [],
      questionCount: Array.isArray(quizSnapshot) ? quizSnapshot.length : 0,
      timestamp: new Date().toISOString()
    };
    history.unshift(entry);
    if (history.length > 50) history = history.slice(0, 50);
    try {
      localStorage.setItem("israr_quizmaker_history_v2", JSON.stringify(history));
    } catch (err) {
      history = history.slice(0, 15);
      try { localStorage.setItem("israr_quizmaker_history_v2", JSON.stringify(history)); } catch (e2) {}
    }
    renderHist();
  }

  function quizPlainText(item) {
    var qs = Array.isArray(item.quiz) ? item.quiz : [];
    var title = (item.text || "Quiz").replace(/\s+/g, " ").trim();
    return (title || "Quiz") + "\n\n" + qs.map(function(q, i) {
      var options = (q.options || []).map(function(o, j) { return String.fromCharCode(65 + j) + ". " + (o.text || "") + (o.correct ? " [Sahi Jawab]" : ""); }).join("\n");
      var answer = (q.options || []).find(function(o) { return o.correct; });
      return (i + 1) + ". " + (q.question || "") + "\n" + options + "\nSahi Jawab: " + (answer ? answer.text : "Not selected") + (q.explanation ? "\nExplanation: " + q.explanation : "") + "\n";
    }).join("\n");
  }

  function encodeQuizShareData(item) {
    var payload = {
      title: "Quiz - Israr Tool Zone",
      quiz: (Array.isArray(item.quiz) ? item.quiz : []).map(function(q) {
        return { question: String(q.question || ""), explanation: String(q.explanation || ""), options: (q.options || []).map(function(o) { return { text: String(o.text || ""), correct: !!o.correct }; }) };
      })
    };
    var bytes = new TextEncoder().encode(JSON.stringify(payload));
    var binary = "";
    bytes.forEach(function(b) { binary += String.fromCharCode(b); });
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeQuizShareData(value) {
    try {
      var base64 = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
      var padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
      var binary = atob(padded), bytes = Uint8Array.from(binary, function(c) { return c.charCodeAt(0); });
      var data = JSON.parse(new TextDecoder().decode(bytes));
      if (!data || !Array.isArray(data.quiz)) return null;
      return data;
    } catch (e) { return null; }
  }

  function getQuizShareUrl(item) {
    var base = "https://isrartoolzone.blogspot.com/p/free-quiz-maker-create-online-quiz.html";
    try {
      var href = String(window.location.href || "");
      if (href && href.indexOf("http") === 0 && href.indexOf("about:") !== 0 && href.indexOf("srcdoc") === -1) {
        base = href.split("#")[0];
      }
    } catch (e) {}
    return base + "#israrQuiz=" + encodeQuizShareData(item);
  }

  function showQuizShareView(data) {
    var existing = document.getElementById("shared-quiz-view");
    if (existing) existing.remove();
    var theme = quizThemes[selectedQuizTheme] || quizThemes[0];
    var overlay = document.createElement("div");
    overlay.id = "shared-quiz-view";
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483002;overflow:auto;background:" + theme.bg + ";color:" + theme.text + ";padding:16px;font-family:Arial,sans-serif;";
    overlay.innerHTML = '<div style="max-width:720px;margin:0 auto 14px;display:flex;align-items:center;gap:12px;justify-content:space-between;flex-wrap:wrap"><button id="shared-quiz-back" type="button" style="border:0;border-radius:9px;padding:10px 16px;background:linear-gradient(135deg,' + theme.accent + "," + theme.border + ');color:white;font-weight:800;cursor:pointer">← Back</button><strong>Israr Tool Zone Quiz</strong></div><main style="max-width:720px;margin:0 auto;padding:18px;background:' + theme.card + ";border:2px solid " + theme.border + ';border-radius:15px;"><div style="height:8px;background:#ddd;border-radius:8px;overflow:hidden;margin-bottom:18px"><div id="shared-quiz-progress" style="height:100%;width:0;background:' + theme.accent + '"></div></div><div id="shared-quiz-content"></div><button id="shared-quiz-next" type="button" style="display:none;width:100%;padding:12px;margin-top:16px;border:0;border-radius:9px;background:linear-gradient(135deg,' + theme.accent + "," + theme.border + ');color:#fff;font-weight:800;cursor:pointer">Next</button></main>';
    document.body.appendChild(overlay);
    overlay.querySelector("#shared-quiz-back").addEventListener("click", function() {
      overlay.remove();
      if (location.hash.indexOf("#israrQuiz=") === 0) history.replaceState(null, "", location.href.split("#")[0]);
    });
    var content = overlay.querySelector("#shared-quiz-content"), next = overlay.querySelector("#shared-quiz-next"), progress = overlay.querySelector("#shared-quiz-progress");
    var current = 0, score = 0, answered = false, questions = data.quiz;
    function showQuestion() {
      answered = false; next.style.display = "none"; next.textContent = current === questions.length - 1 ? "Finish" : "Next";
      progress.style.width = ((current / questions.length) * 100) + "%";
      var q = questions[current] || {};
      content.innerHTML = "";
      var heading = document.createElement("h2"); heading.textContent = (current + 1) + ". " + q.question; content.appendChild(heading);
      (q.options || []).forEach(function(opt, index) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = String.fromCharCode(65 + index) + ". " + opt.text;
        b.style.cssText = "display:block;width:100%;text-align:left;padding:13px;margin:8px 0;border:1px solid " + theme.border + ";border-radius:9px;background:" + theme.soft + ";color:" + theme.text + ";font-size:15px;cursor:pointer;";
        b.addEventListener("click", function() {
          if (answered) return; answered = true;
          var buttons = Array.from(content.querySelectorAll("button"));
          buttons.forEach(function(btn, i) { btn.disabled = true; if ((q.options || [])[i].correct) { btn.style.border = "2px solid #16a34a"; btn.style.background = "#dcfce7"; btn.style.color = "#14532d"; } });
          if (opt.correct) score++; else b.style.border = "2px solid #dc2626";
          if (q.explanation) { var exp = document.createElement("p"); exp.textContent = q.explanation; exp.style.cssText = "padding:10px;border-radius:8px;background:" + theme.soft; content.appendChild(exp); }
          next.style.display = "block";
        });
        content.appendChild(b);
      });
    }
    function showResult() {
      progress.style.width = "100%"; content.innerHTML = "";
      var h = document.createElement("h2"); h.textContent = "Quiz Completed!"; content.appendChild(h);
      var p = document.createElement("p"); p.textContent = "Your Score: " + score + " / " + questions.length; content.appendChild(p);
      var retry = document.createElement("button"); retry.type = "button"; retry.textContent = "Retry Quiz"; retry.style.cssText = next.style.cssText;
      retry.addEventListener("click", function() { current = 0; score = 0; showQuestion(); });
      content.appendChild(retry); next.style.display = "none";
    }
    next.addEventListener("click", function() { current++; if (current < questions.length) showQuestion(); else showResult(); });
    if (questions.length) showQuestion(); else content.textContent = "No questions found.";
  }

  function quizHtmlDocument(item) {
    var safeJson = JSON.stringify({ title: item.text || "Quiz - Israr Tool Zone", quiz: Array.isArray(item.quiz) ? item.quiz : [] }).replace(/</g, "\u003c").replace(/>/g, "\u003e").replace(/&/g, "\u0026");
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Interactive Quiz - Israr Tool Zone</title><style>*{box-sizing:border-box}body{margin:0;padding:20px;background:#07131c;color:#f8fafc;font:16px Arial,sans-serif}.wrap{max-width:760px;margin:24px auto;padding:24px;background:#0b3438;border:1px solid #087f8c;border-radius:18px}.q{font-size:20px;font-weight:700;margin:20px 0}.option{display:block;width:100%;text-align:left;padding:14px;margin:10px 0;border:1px solid #178a9a;border-radius:10px;background:#07505a;color:white;font-size:16px;cursor:pointer}.option.correct{background:#14532d;border:2px solid #22c55e}.option.wrong{background:#7f1d1d;border:2px solid #ef4444}.action{padding:12px 22px;border:0;border-radius:10px;background:linear-gradient(100deg,#075be8,#35a7ff);color:white;font-weight:700;font-size:16px;cursor:pointer;margin-top:14px}.progress{height:7px;background:#24444a;border-radius:8px;overflow:hidden}.bar{height:100%;width:0;background:#22c5dd}</style></head><body><main class="wrap"><h1 id="title"></h1><div class="progress"><div class="bar" id="bar"></div></div><section id="area"></section><button class="action" id="next" hidden>Next</button></main><script>const DATA=' + safeJson + ';let index=0,score=0,answered=false;const area=document.getElementById("area"),next=document.getElementById("next"),bar=document.getElementById("bar");document.getElementById("title").textContent=DATA.title;function render(){answered=false;next.hidden=true;next.textContent=index===DATA.quiz.length-1?"Finish":"Next";bar.style.width=((index/DATA.quiz.length)*100)+"%";area.innerHTML="";if(!DATA.quiz.length){area.textContent="No questions found.";return}const q=DATA.quiz[index];const heading=document.createElement("div");heading.className="q";heading.textContent=(index+1)+". "+(q.question||"");area.appendChild(heading);(q.options||[]).forEach((o,i)=>{const b=document.createElement("button");b.className="option";b.textContent=String.fromCharCode(65+i)+". "+(o.text||"");b.onclick=()=>{if(answered)return;answered=true;Array.from(area.querySelectorAll(".option")).forEach((el,j)=>{el.disabled=true;if(q.options[j].correct)el.classList.add("correct")});if(o.correct)score++;else b.classList.add("wrong");next.hidden=false};area.appendChild(b)})}next.onclick=()=>{index++;if(index<DATA.quiz.length)render();else{bar.style.width="100%";area.innerHTML="<div class=\"q\">Score: "+score+" / "+DATA.quiz.length+"</div>";next.textContent="Try Again";next.onclick=()=>{index=0;score=0;render()}}};render();<\/script></body></html>';
  }

  function openQuizPdf(item) {
    var qs = Array.isArray(item.quiz) ? item.quiz : [];
    var titleRaw = ((item.text || "").trim()) || ((qs[0] && qs[0].question) || "Quiz - Israr Tool Zone");
    var title = escapeHtml(String(titleRaw).slice(0, 120));
    var old = document.getElementById("israr-qa-overlay");
    if (old) old.remove();
    var bodyHtml = "";
    qs.forEach(function(q, i) {
      var opts = (q.options || []).map(function(o, j) {
        var ok = !!o.correct;
        return '<div style="padding:10px 12px;margin:6px 0;border:1.5px solid ' + (ok ? "#22c55e" : "#e5e7eb") + ";border-radius:9px;background:" + (ok ? "#ecfdf5" : "#ffffff") + ';color:#0f172a;font-size:13.5px;">' + String.fromCharCode(65 + j) + ". " + escapeHtml(o.text || "") + (ok ? ' <span style="color:#15803d;font-weight:800">✓ Correct</span>' : "") + "</div>";
      }).join("");
      var ans = (q.options || []).find(function(o) { return o.correct; });
      bodyHtml += '<section style="margin:0 0 14px;padding:14px;border:1px solid #e5e7eb;border-radius:12px;background:#fff;">' +
        '<h3 style="margin:0 0 10px;font-size:15px;color:#0f172a;font-weight:800">' + (i + 1) + ". " + escapeHtml(q.question || "") + "</h3>" +
        opts +
        '<p style="margin:10px 0 0;font-size:13px;color:#15803d;font-weight:700">Sahi Jawab: ' + escapeHtml(ans ? ans.text : "Not selected") + "</p>" +
        (q.explanation ? '<p style="margin:6px 0 0;padding:8px;background:#f8fafc;border-radius:8px;font-size:12.5px;color:#334155;"><b>Explanation:</b> ' + escapeHtml(q.explanation) + "</p>" : "") +
      "</section>";
    });
    var overlay = document.createElement("div");
    overlay.id = "israr-qa-overlay";
    overlay.style.cssText = "position:fixed;inset:0;z-index:2147483003;background:#ffffff;color:#0f172a;overflow:auto;font-family:Arial,sans-serif;";
    overlay.innerHTML =
      '<div style="position:sticky;top:0;z-index:2;display:flex;gap:8px;align-items:center;justify-content:space-between;padding:12px 14px;background:#fff;border-bottom:1px solid #e5e7eb;">' +
        '<div style="font-weight:800;font-size:14px;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + title + "</div>" +
        '<div style="display:flex;gap:8px">' +
          '<button type="button" id="israr-qa-close" style="border:0;border-radius:9px;padding:9px 13px;font-weight:800;font-size:12px;cursor:pointer;background:#e2e8f0;color:#0f172a">Close</button>' +
          '<button type="button" id="israr-qa-print" style="border:0;border-radius:9px;padding:9px 13px;font-weight:800;font-size:12px;cursor:pointer;background:#2563eb;color:#fff">Print / Save PDF</button>' +
        "</div>" +
      "</div>" +
      '<div style="max-width:820px;margin:0 auto;padding:16px 14px 40px">' + (bodyHtml || "<p>No questions found.</p>") + "</div>";
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";
    overlay.querySelector("#israr-qa-close").onclick = function() { overlay.remove(); document.body.style.overflow = ""; };
    overlay.querySelector("#israr-qa-print").onclick = function() { window.print(); };
  }

  function renderHist() {
    try {
      var sH = localStorage.getItem("israr_quizmaker_history_v2");
      history = sH ? (JSON.parse(sH) || []) : [];
      var sT = localStorage.getItem("israr_quizmaker_recovery_v2");
      recoveryTrash = sT ? (JSON.parse(sT) || []) : [];
    } catch (e) {}
    if (!historyList) return;
    historyList.innerHTML = "";
    if (historyCount) historyCount.textContent = "Total: " + history.length;
    var searchTerm = ((historySearch && historySearch.value) || "").toLowerCase().trim();
    var filtered = history.filter(function(item) {
      return (item.text || "").toLowerCase().includes(searchTerm) || quizPlainText(item).toLowerCase().includes(searchTerm);
    });
    if (!filtered.length) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
      return;
    }
    filtered.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
      var count = Number(item.questionCount) || (Array.isArray(item.quiz) ? item.quiz.length : 0);
      var qSnippet = (item.quiz && item.quiz[0] && item.quiz[0].question) || "Quiz generated";
      var highlighted = searchTerm ? escapeHtml(qSnippet).replace(new RegExp("(" + searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>") : escapeHtml(qSnippet);
      div.innerHTML =
        '<div style="width:100%;overflow:hidden;">' +
          '<div class="hist-text-line">' + highlighted + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dateStr) + " | " + count + " Questions</div>" +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn" data-pdf>PDF</button>' +
          '<button type="button" class="h-btn" data-download>Download</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector("[data-share]").addEventListener("click", async function(e) {
        e.stopPropagation();
        var qs = Array.isArray(item.quiz) ? item.quiz : [];
        var titleText = (qs[0] && qs[0].question) || "Quiz - Israr Tool Zone";
        var currentWebsiteLink = "https://isrartoolzone.blogspot.com/p/free-quiz-maker-create-online-quiz.html";
        try {
          var href = String(window.location.href || "");
          if (href && href.indexOf("http") === 0 && href.indexOf("about:") !== 0 && href.indexOf("srcdoc") === -1) {
            currentWebsiteLink = href.split("#")[0];
          }
        } catch (err) {}
        var shareText = "Israr Tool Zone Quiz\n" + String(titleText).slice(0, 140) + "\n\nQuestions: " + qs.length + "\n\nWebsite Link: " + currentWebsiteLink;
        try {
          if (navigator.share) {
            await navigator.share({ title: "Quiz - Israr Tool Zone", text: shareText, url: currentWebsiteLink });
            return;
          }
        } catch (err) { if (err && err.name === "AbortError") return; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(currentWebsiteLink).catch(function() {});
          showToast("Website link copied ✓");
        }
      });

      div.querySelector("[data-pdf]").addEventListener("click", function(e) {
        e.stopPropagation();
        openQuizPdf(item);
      });

      div.querySelector("[data-download]").addEventListener("click", function(e) {
        e.stopPropagation();
        openQuizPdf(item);
        try {
          var qDoc = quizHtmlDocument(item);
          var blob = new Blob([qDoc], { type: "text/html;charset=utf-8" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "Quiz_" + (item.id || Date.now()) + ".html";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function() { URL.revokeObjectURL(url); }, 60000);
        } catch (err) {}
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (!confirm("Delete this quiz?")) return;
        var rem = history.find(function(h) { return h.id === item.id; });
        if (rem) { recoveryTrash.unshift(Object.assign({}, rem, { timestamp: new Date().toISOString() })); localStorage.setItem("israr_quizmaker_recovery_v2", JSON.stringify(recoveryTrash)); }
        history = history.filter(function(h) { return h.id !== item.id; });
        localStorage.setItem("israr_quizmaker_history_v2", JSON.stringify(history));
        renderHist();
      });

      historyList.appendChild(div);
    });
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }
  window.renderHistoryList = renderHist;

  if (historySearch) historySearch.addEventListener("input", function() { renderHist(); });
  if (deleteAllBtn) deleteAllBtn.addEventListener("click", function() {
    if (!history.length || !confirm("Delete ALL history records?")) return;
    recoveryTrash = history.concat(recoveryTrash);
    localStorage.setItem("israr_quizmaker_recovery_v2", JSON.stringify(recoveryTrash));
    history = [];
    localStorage.removeItem("israr_quizmaker_history_v2");
    renderHist();
  });

  function finishQuizGeneration() {
    quizHasBeenGenerated = true;
    refreshGeneratedPreview();
    saveHist(codeOutputEl.value, JSON.parse(JSON.stringify(quizData)));
    addUserActivity("Generate Quiz", quizData.length + " Questions", "");
    showToast("Quiz Generated ✓");
  }

  if (generateQuizBtn) {
    generateQuizBtn.addEventListener("click", function(e) {
      e.preventDefault();
      if (generateQuizBtn.classList.contains("generating")) return;
      syncDataFromUI();
      generateQuizBtn.disabled = true;
      generateQuizBtn.classList.add("generating");
      var pct = document.getElementById("generate-percent");
      var ring = generateQuizBtn.querySelector(".generate-ring");
      var started = Date.now();
      var done = false;

      function stepProgress() {
        if (done) return;
        var value = Math.min(100, Math.round(((Date.now() - started) / 1200) * 100));
        if (ring) ring.style.setProperty("--progress", value + "%");
        if (pct) pct.textContent = value + "%";
        if (value >= 100) {
          done = true;
          clearInterval(timerIv);
          finishQuizGeneration();
          generateQuizBtn.classList.remove("generating");
          generateQuizBtn.disabled = false;
          var txtEl = generateQuizBtn.querySelector(".btn-text");
          if (txtEl) txtEl.textContent = "Generated ✓";
          setTimeout(function() {
            if (txtEl) txtEl.textContent = "Generate Quiz";
            if (ring) ring.style.setProperty("--progress", "0%");
            if (pct) pct.textContent = "0%";
          }, 1200);
        }
      }

      var timerIv = setInterval(stepProgress, 60);
      requestAnimationFrame(function rafLoop() {
        stepProgress();
        if (!done) requestAnimationFrame(rafLoop);
      });
    });
  }

  if (questionsContainer) {
    questionsContainer.addEventListener("click", function(e) {
      var card = e.target.closest(".question-card"); if (!card) return;
      syncDataFromUI();
      if (e.target.closest(".add-option")) { quizData[activeQuestionIndex].options.push({ text: "", correct: false }); renderEditor(); }
      if (e.target.closest(".remove-option")) {
        if (quizData[activeQuestionIndex].options.length <= 1) return alert("At least one option required");
        var oIndex = Array.from(card.querySelectorAll(".option-item")).indexOf(e.target.closest(".option-item"));
        quizData[activeQuestionIndex].options.splice(oIndex, 1);
        renderEditor();
      }
      if (e.target.closest(".remove-question")) {
        if (quizData.length <= 1) return alert("At least one question required");
        quizData.splice(activeQuestionIndex, 1);
        activeQuestionIndex = Math.min(activeQuestionIndex, quizData.length - 1);
        renderEditor();
      }
    });

    var swipeStartX = 0;
    questionsContainer.addEventListener("touchstart", function(e) { swipeStartX = e.changedTouches[0].screenX; }, { passive: true });
    questionsContainer.addEventListener("touchend", function(e) {
      var dx = e.changedTouches[0].screenX - swipeStartX;
      if (Math.abs(dx) < 45) return;
      syncDataFromUI();
      activeQuestionIndex = dx < 0 ? Math.min(activeQuestionIndex + 1, quizData.length - 1) : Math.max(activeQuestionIndex - 1, 0);
      renderEditor();
    }, { passive: true });
  }

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener("click", function() {
      if (!codeOutputEl.value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(codeOutputEl.value).then(function() { showToast("Code copied ✓"); });
      }
    });
  }

  document.querySelectorAll(".qm-tab-btn[data-tab]").forEach(function(btn) {
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      document.querySelectorAll(".qm-tab-btn[data-tab]").forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      document.querySelectorAll(".qm-tab-pane").forEach(function(p) { p.classList.remove("active"); });
      var pane = document.getElementById(btn.dataset.tab);
      if (pane) pane.classList.add("active");
      if (btn.dataset.tab === "code" && codeOutputEl && !codeOutputEl.value) {
        syncDataFromUI();
        codeOutputEl.value = generateFinalCode();
      }
    });
  });

  function openSharedQuizFromHash() {
    var match = location.hash.match(/^#israrQuiz=(.+)$/);
    if (!match) return;
    var payload = decodeQuizShareData(match[1]);
    if (payload) showQuizShareView(payload);
  }
  window.addEventListener("hashchange", openSharedQuizFromHash);
  openSharedQuizFromHash();

  renderEditor();
  renderHist();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Quiz Maker PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Quiz Maker PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Quiz Maker PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Quiz Maker PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Quiz Maker PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल एजुकेशन, ऑनलाइन टेस्ट्स, ब्लॉगिंग और ऑडियंस एंगेजमेंट के दौर में इंटरैक्टिव मल्टीपल-चॉइस क्विज़ेज़ बनाना एक ज़बरदस्त तरीक़ा बन चुका है. जब आपको अपने स्टूडेंट्स का प्रैक्टिस टेस्ट लेना हो, ब्लॉग रीडर्स को एंगेज रखना हो, या किसी टॉपिक पर इंटरैक्टिव क्विज़ एम्बेड करना हो, तो प्लेन स्टैटिक टेक्स्ट काम नहीं आता. इस मुश्किल को जड़ से ख़त्म करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Quiz Maker PRO</strong> को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र क्विज़ जनरेटर के रूप में तैयार किया गया है.",
    "आज के तेज़ डिजिटल शिक्षा, ऑनलाइन परीक्षण, ब्लॉगिंग और पाठक सहभागिता के युग में इंटरैक्टिव बहुविकल्पीय प्रश्नोत्तरी बनाना एक प्रभावी माध्यम बन चुका है। जब आपको विद्यार्थियों का अभ्यास परीक्षण लेना हो, ब्लॉग पाठकों को जोड़े रखना हो, या किसी विषय पर प्रश्नोत्तरी एम्बेड करनी हो, तो सामान्य स्थिर पाठ पर्याप्त नहीं होता। इस समस्या को समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Quiz Maker PRO</strong> को एक 100% निःशुल्क, अति-तीव्र और क्लाइंट-साइड ब्राउज़र प्रश्नोत्तरी जनरेटर के रूप में तैयार किया गया है।",
    "In today's fast-paced online learning, practice testing, blogging, and audience engagement world, creating interactive multiple-choice quizzes is one of the best ways to keep readers involved. Whether you are building study tests for students, adding interactive polls to articles, or embedding ready-to-play quizzes on a page, static text is far less engaging. To solve this effortlessly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Quiz Maker PRO</strong> as a 100% free, fast, client-side browser quiz builder with live preview and instant quiz code output.",
    "آج کے تیز رفتار آن لائن تعلیم، پریکٹس ٹیسٹس، بلاگنگ اور قارئین کی دلچسپی بڑھانے کے دور میں انٹرایکٹو کوئز بنانا ایک بہترین ذریعہ بن چکا ہے۔ جب آپ کو طلبہ کا ٹیسٹ لینا ہو، بلاگ پڑھنے والوں کو مصروف رکھنا ہو یا کوئز ایمبیڈ کرنا ہو تو سادہ تحریر کافی نہیں ہوتی۔ اس مشکل کو ختم کرنے کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Quiz Maker PRO</strong> کو ایک 100% مفت اور تیز رفتار کوئز جنریٹر کے طور پر تیار کیا گیا ہے۔"
  ],
  [
    "1. Quiz Maker PRO क्या है और Visual Quiz Builder कैसे काम करता है?",
    "1. Quiz Maker PRO क्या है और विज़ुअल क्विज़ बिल्डर कैसे कार्य करता है?",
    "1. What Is Quiz Maker PRO and How Does the Visual Quiz Builder Work?",
    "1. Quiz Maker PRO کیا ہے اور کوئز بلڈر کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक क्विज़ प्लेटफ़ॉर्म्स या हेवी प्लगिन्स अक्सर पेड प्लान्स माँगते हैं या वेबसाइट को स्लो कर देते हैं. लेकिन हमारा यह एडवांस्ड <strong>Quiz Maker PRO</strong> आपके ब्राउज़र के अंदर ही क्वेश्चन कार्ड्स, ऑप्शन रेडियो, एक्सप्लेनेशन्स और 20 क्विज़ कलर थीम्स के साथ काम करता है. जैसे ही आप <strong>Generate Quiz</strong> दबाते हैं, 2-सेकंड सर्कुलर प्रोग्रेस रिंग के बाद Live Preview और Generated Code दोनों तैयार हो जाते हैं. वर्ड काउंट के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी यूज़ कर सकते हैं.",
    "पारंपरिक क्विज़ प्लेटफ़ॉर्म या भारी प्लगइन अक्सर सशुल्क योजना माँगते हैं या वेबसाइट को धीमा कर देते हैं। परंतु हमारा यह उन्नत <strong>Quiz Maker PRO</strong> आपके ब्राउज़र के भीतर ही प्रश्न कार्ड, विकल्प चयन, व्याख्या और 20 रंग थीम के साथ कार्य करता है। जैसे ही आप <strong>Generate Quiz</strong> दबाते हैं, 2-सेकंड गोलाकार प्रगति संकेतक के बाद Live Preview और Generated Code दोनों तैयार हो जाते हैं। शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी उपयोग करें।",
    "Traditional quiz builders and heavy plugins often require paid plans or slow down pages. Our advanced <strong>Quiz Maker PRO</strong> runs directly inside your browser with question cards, answer radio selectors, optional explanations, and 20 quiz themes — generating both a playable Live Preview and ready-to-embed code after a smooth 2-second progress indicator. For checking word limits, try <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> as well.",
    "روایتی کوئز پلیٹ فارمز یا بھاری پلگ انز اکثر فیس مانگتے ہیں یا سائٹ کو سست کر دیتے ہیں۔ ہمارا جدید <strong>Quiz Maker PRO</strong> براہِ راست آپ کے براؤزر میں سوال کارڈز، درست جواب کے انتخاب، وضاحت اور 20 تھیمز کے ساتھ کام کرتا ہے۔ الفاظ کی گنتی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی استعمال کیا جا سکتا ہے۔"
  ],
  [
    "टूल में पहले से ही 10 रेडी-टू-एडिट क्वेश्चन्स मौजूद हैं ताकि आप तुरंत टेस्ट करके समझ सकें कि क्विज़ कैसे बनता और चलता है. आप किसी भी क्वेश्चन का टेक्स्ट बदल सकते हैं, नए ऑप्शन्स ऐड या रिमूव कर सकते हैं, सही जवाब का रेडियो बटन सेट कर सकते हैं, और एक्सप्लेनेशन भी लिख सकते हैं.",
    "टूल में पहले से ही 10 संपादन योग्य प्रश्न उपलब्ध हैं ताकि आप तुरंत परीक्षण करके समझ सकें कि प्रश्नोत्तरी कैसे बनती और चलती है। आप किसी भी प्रश्न का पाठ बदल सकते हैं, नए विकल्प जोड़ या हटा सकते हैं, सही उत्तर चुन सकते हैं और व्याख्या भी जोड़ सकते हैं।",
    "Ten sample questions come preloaded so you can test and customize right away — editing question wording, adding or removing choices, picking the right answer radio button, and adding explanations.",
    "ٹول میں پہلے سے 10 سوالات موجود ہیں تاکہ آپ فوراً چیک کر سکیں، اور کسی بھی سوال، آپشن، درست جواب یا وضاحت کو آسانی سے تبدیل کر سکیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप <strong>Prev</strong>, <strong>Next</strong> या क्वेश्चन नंबर बटन्स (1, 2, 3...) या मोबाइल स्वाइप से किसी भी क्वेश्चन पर जाकर एडिट कर सकते हैं, और <strong>＋ Add Question</strong> से नया क्वेश्चन जोड़ सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप <strong>Prev</strong>, <strong>Next</strong> या प्रश्न संख्या बटन (1, 2, 3...) या मोबाइल स्वाइप से किसी भी प्रश्न पर जाकर संपादन कर सकते हैं, और <strong>＋ Add Question</strong> से नया प्रश्न जोड़ सकते हैं।",
    "Following workflow 1.1, jump across questions using <strong>Prev</strong>, <strong>Next</strong>, numbered question buttons, or touch swipe, and add more items anytime with <strong>＋ Add Question</strong>.",
    "ورک فلو 1.1 کے مطابق <strong>Prev</strong>، <strong>Next</strong>، نمبر بٹنز یا سوائپ کے ذریعے کسی بھی سوال پر جائیں اور <strong>＋ Add Question</strong> سے نیا سوال شامل کریں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि पूरी क्विज़ जनरेशन आपके ब्राउज़र में होती है, इसलिए आपका क्विज़ डेटा किसी एक्सटर्नल सर्वर पर नहीं भेजा जाता और आपको किसी लॉगिन या सब्सक्रिप्शन की ज़रूरत नहीं पड़ती.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि संपूर्ण प्रश्नोत्तरी निर्माण आपके ब्राउज़र में होता है, इसलिए आपका डेटा किसी बाहरी सर्वर पर नहीं भेजा जाता और किसी लॉगिन या सदस्यता की आवश्यकता नहीं होती।",
    "Following workflow 1.2, because quiz generation runs locally in your browser, your questions stay private on your device with no login or subscription required.",
    "ورک فلو 1.2 کے مطابق چونکہ تمام عمل آپ کے براؤزر میں ہوتا ہے، اس لیے ڈیٹا محفوظ رہتا ہے اور کسی لاگ ان یا فیس کی ضرورت نہیں ہوتی۔"
  ],
  [
    "<strong>क्वेश्चन कैरोसेल और स्वाइप सपोर्ट:</strong> Prev, Next, नंबरड बटन्स और टच स्वाइप से क्वेश्चन्स आसान तरीक़े से स्विच होते हैं.",
    "<strong>प्रश्न कैरोसेल और स्वाइप समर्थन:</strong> Prev, Next, क्रमांकित बटन और टच स्वाइप से प्रश्न आसानी से बदलते हैं।",
    "<strong>Question Carousel &amp; Swipe Support:</strong> Navigate questions smoothly via Prev, Next, numbered tabs, or touch swipe.",
    "<strong>سوالات کی آسان نیویگیشن:</strong> Prev، Next، نمبر بٹنز اور سوائپ کے ذریعے سوالات آسانی سے بدلیں۔"
  ],
  [
    "<strong>20 क्विज़ कलर थीम्स + फ़ुल प्रीव्यू:</strong> 🎨 Themes से क्विज़ पैलेट बदलें और Preview बटन से फ़ुल-स्क्रीन क्विज़ टेस्ट करें.",
    "<strong>20 क्विज़ रंग थीम + पूर्ण पूर्वावलोकन:</strong> 🎨 Themes से प्रश्नोत्तरी रंग बदलें और Preview बटन से पूर्ण स्क्रीन पर परीक्षण करें।",
    "<strong>20 Quiz Color Themes + Full Preview:</strong> Cycle across 20 quiz palettes with 🎨 Themes and test the quiz full screen via Preview.",
    "<strong>20 کوئز تھیمز اور فل پریویو:</strong> 🎨 Themes سے رنگ تبدیل کریں اور Preview بٹن سے مکمل اسکرین پر کوئز آزمائیں۔"
  ],
  [
    "<strong>Live Preview और Generated Code टैब्स:</strong> एक क्लिक में खेलने लायक Live Preview देखें या Generated Code कॉपी करें.",
    "<strong>Live Preview और Generated Code टैब:</strong> एक क्लिक में खेलने योग्य Live Preview देखें या Generated Code कॉपी करें।",
    "<strong>Live Preview &amp; Generated Code Tabs:</strong> Play through the quiz in Live Preview or copy the ready code from Generated Code.",
    "<strong>Live Preview اور Generated Code ٹیبز:</strong> کوئز کا لائیو پریویو چلائیں یا Generated Code کاپی کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना क्वेश्चन, ऑप्शन्स और सही जवाब सेलेक्ट करें और ज़रूरत हो तो एक्सप्लेनेशन लिखें.",
    "<strong>जाँच सूची 1.1:</strong> अपना प्रश्न, विकल्प और सही उत्तर चुनें तथा आवश्यकता होने पर व्याख्या लिखें।",
    "<strong>Checklist 1.1:</strong> Enter your question text, choices, and correct answer radio selection, plus optional explanation.",
    "<strong>چیک لسٹ 1.1:</strong> اپنا سوال، آپشنز اور درست جواب منتخب کریں اور ضرورت ہو تو وضاحت لکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> Generate Quiz दबाकर Live Preview में स्कोर और रिज़ल्ट चेक करें.",
    "<strong>जाँच सूची 1.2:</strong> Generate Quiz दबाकर Live Preview में स्कोर और परिणाम जाँचें।",
    "<strong>Checklist 1.2:</strong> Click Generate Quiz and play through Live Preview to verify answer feedback and scoring.",
    "<strong>چیک لسٹ 1.2:</strong> Generate Quiz دبا کر Live Preview میں اسکور اور نتیجہ چیک کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना कोडिंग और बिना पेड प्लगइन के इंटरैक्टिव क्विज़ बनाना, प्रीव्यू करना और कोड कॉपी करना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:</strong> बिना कोडिंग और बिना सशुल्क प्लगइन के इंटरैक्टिव प्रश्नोत्तरी बनाना, पूर्वावलोकन करना और कोड कॉपी करना इस टूल کی सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Building, previewing, and exporting interactive quizzes without coding or paid plugins is this tool's core strength.",
    "<strong>بنیادی فائدہ:</strong> بغیر کوڈنگ یا فیس کے انٹرایکٹو کوئز بنانا، پریویو کرنا اور کوڈ کاپی کرنا اس ٹول کی سب سے بڑی خوبی ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Quiz Maker PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Quiz Maker PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Quiz Maker PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Quiz Maker PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा Quiz Generation History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Quiz Generation History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Quiz Generation History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Quiz Generation History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात में लंबे क्वेश्चन सेट्स बनाने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें.",
    "<strong>UI सुझाव:</strong> रात्रि में लंबे प्रश्न सेट बनाने के लिए Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On for late-night quiz building and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کوئز تیار کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Question Editor, Live Preview, Generated Code और Full Preview मोड",
    "3. प्रश्न संपादक, लाइव पूर्वावलोकन, जनरेटेड कोड और पूर्ण पूर्वावलोकन मोड",
    "3. Question Editor, Live Preview, Generated Code, and Full Preview Modes",
    "3. Question Editor، Live Preview، Generated Code اور Full Preview موڈ"
  ],
  [
    "पहले बॉक्स में आप क्वेश्चन लिखते हैं, चार या उससे ज़्यादा ऑप्शन्स देते हैं, सही ऑप्शन के आगे रेडियो बटन चुनते हैं और नीचे एक्सप्लेनेशन लिखते हैं. कैलकुलेशन्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और छोटे लिंक के लिए <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी चेक कर सकते हैं.",
    "पहले बॉक्स में आप प्रश्न लिखते हैं, चार या अधिक विकल्प देते हैं, सही विकल्प के आगे रेडियो बटन चुनते हैं और नीचे व्याख्या लिखते हैं। गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और छोटे लिंक के लिए <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> भी देखें।",
    "In the builder card, enter your question, add options, pick the right answer radio button, and add an explanation — while companion tools like <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> are always a click away.",
    "پہلے باکس میں سوال لکھیں، آپشنز درج کریں، درست جواب منتخب کریں اور وضاحت لکھیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/url-shortener-short-link-qr-generator.html\" target=\"_blank\" rel=\"noopener noreferrer\">URL Shortener PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "<strong>Generate Quiz</strong> दबाने पर 2 सेकंड के अंदर क्विज़ कोड जनरेट होता है, <strong>Live Preview</strong> में खेलने लायक क्विज़ दिखता है, और <strong>Generated Code</strong> टैब से आप पूरा कोड एक क्लिक में कॉपी कर सकते हैं. ऊपर वाला <strong>Preview</strong> बटन फ़ुल-स्क्रीन क्विज़ टेस्ट मोड खोलता है.",
    "<strong>Generate Quiz</strong> दबाने पर 2 सेकंड के भीतर प्रश्नोत्तरी कोड बनता है, <strong>Live Preview</strong> में खेलने योग्य क्विज़ दिखती है, और <strong>Generated Code</strong> टैब से पूरा कोड एक क्लिक में कॉपी किया जा सकता है। ऊपर वाला <strong>Preview</strong> बटन पूर्ण स्क्रीन परीक्षण खोलता है।",
    "Tapping <strong>Generate Quiz</strong> completes a 2-second progress sequence, updates the playable <strong>Live Preview</strong>, and populates <strong>Generated Code</strong> for one-click copying — while <strong>Preview</strong> opens a full-screen test view.",
    "<strong>Generate Quiz</strong> دبانے پر 2 سیکنڈ میں کوئز کوڈ تیار ہوتا ہے، <strong>Live Preview</strong> میں کوئز چلتا ہے اور <strong>Generated Code</strong> سے کوڈ کاپی کیا جا سکتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ क्विज़ खेलते वक़्त सही जवाब पर ग्रीन हाईलाइट और ग़लत जवाब पर रेड हाईलाइट के साथ सही उत्तर दिखता है, और अंत में स्कोर सर्कल परसेंटेज के साथ रिज़ल्ट दिखता है.",
    "कार्यप्रवाह 3.1 के अनुसार प्रश्नोत्तरी खेलते समय सही उत्तर पर हरा संकेत और गलत उत्तर पर लाल संकेत के साथ सही विकल्प दिखता है, तथा अंत में स्कोर चक्र के साथ परिणाम प्रस्तुत होता है।",
    "Following workflow 3.1, answering a question highlights correct and incorrect options clearly and displays a final score summary with a Retry Quiz button.",
    "ورک فلو 3.1 کے مطابق کوئز کھیلتے وقت درست اور غلط جواب واضح دکھائی دیتا ہے اور آخر میں مکمل اسکور ظاہر ہوتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ अगर आप ऑप्शन्स कम या ज़्यादा करना चाहें तो Add Option या डिलीट आइकन से तुरंत बदल सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार यदि आप विकल्प घटाना या बढ़ाना चाहें तो Add Option या हटाने के आइकन से तुरंत समायोजित कर सकते हैं।",
    "Following workflow 3.2, add extra choices or remove extra options anytime using Add Option or the option delete button.",
    "ورک فلو 3.2 کے مطابق آپشنز کم یا زیادہ کرنے کے لیے Add Option یا ڈیلیٹ آئیکن استعمال کریں۔"
  ],
  [
    "<strong>2-सेकंड सर्कुलर प्रोग्रेस रिंग:</strong> Generate Quiz दबाते ही स्मूद प्रोग्रेस रिंग के साथ लाइव प्रीव्यू और कोड अपडेट होता है.",
    "<strong>2-सेकंड गोलाकार प्रगति संकेतक:</strong> Generate Quiz दबाते ही सहज प्रगति के साथ लाइव पूर्वावलोकन और कोड अद्यतन होता है।",
    "<strong>2-Second Circular Progress Ring:</strong> Shows smooth generation progress before updating both Live Preview and Generated Code.",
    "<strong>2 سیکنڈ پروگریس رنگ:</strong> Generate Quiz دبانے پر لائیو پریویو اور کوڈ فوری اپ ڈیٹ ہوتا ہے۔"
  ],
  [
    "<strong>इंस्टेंट स्कोर और रिट्राई फ़्लो:</strong> हर सवाल का जवाब देने के बाद Next/Finish से फ़ाइनल स्कोर और रिट्राई क्विज़ बटन आता है.",
    "<strong>त्वरित स्कोर और पुनः प्रयास:</strong> प्रत्येक प्रश्न के उत्तर के बाद Next/Finish से अंतिम स्कोर और पुनः प्रयास बटन आता है।",
    "<strong>Instant Score &amp; Retry Flow:</strong> Guides learners question by question to a final score view with one-tap Retry Quiz.",
    "<strong>فوری اسکور اور دوبارہ کوشش:</strong> ہر سوال کے بعد Next/Finish سے حتمی اسکور اور Retry Quiz بٹن ملتا ہے۔"
  ],
  [
    "<strong>वन-क्लिक कोड कॉपी:</strong> Generated Code टैब से क्विज़ कोड कॉपी करके ब्लॉगर या किसी भी HTML पेज में पेस्ट करें.",
    "<strong>एक-क्लिक कोड प्रतिलिपि:</strong> Generated Code टैब से क्विज़ कोड कॉपी करके ब्लॉगर या किसी HTML पृष्ठ में पेस्ट करें।",
    "<strong>One-Click Code Copy:</strong> Copy the generated quiz snippet from Generated Code and paste it into Blogger or any HTML page.",
    "<strong>ون کلک کوڈ کاپی:</strong> Generated Code سے کوڈ کاپی کر کے بلاگر یا کسی بھی HTML پیج میں لگائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> हर सवाल में सही ऑप्शन का रेडियो बटन ज़रूर चेक करें.",
    "<strong>जाँच सूची 3.1:</strong> प्रत्येक प्रश्न में सही विकल्प का रेडियो बटन अवश्य जाँचें।",
    "<strong>Checklist 3.1:</strong> Verify that the correct answer radio button is selected on every question.",
    "<strong>چیک لسٹ 3.1:</strong> ہر سوال میں درست آپشن کا ریڈیو بٹن ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> कोड कॉपी करने से पहले Live Preview में सवाल और ऑप्शन ऑर्डर एक बार देख लें.",
    "<strong>जाँच सूची 3.2:</strong> कोड कॉपी करने से पहले Live Preview में प्रश्न और विकल्प क्रम एक बार अवश्य देखें।",
    "<strong>Checklist 3.2:</strong> Check Live Preview once before copying code to confirm question and option order.",
    "<strong>چیک لسٹ 3.2:</strong> کوڈ کاپی کرنے سے پہلے Live Preview میں سوالات اور آپشنز ضرور دیکھ لیں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हर सवाल के साथ छोटा एक्सप्लेनेशन लिखने से स्टूडेंट्स को जवाब समझने में ज़्यादा मदद मिलती है.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रत्येक प्रश्न के साथ संक्षिप्त व्याख्या लिखने से विद्यार्थियों को उत्तर समझने में अधिक सहायता मिलती है।",
    "<strong>Best Practice:</strong> Adding a brief explanation to each question helps learners understand why an answer is right.",
    "<strong>بہترین طریقہ:</strong> ہر سوال کے ساتھ مختصر وضاحت لکھنے سے طلبہ کو جواب سمجھنے میں زیادہ آسانی ہوتی ہے۔"
  ],
  [
    "4. Quiz Generation History, हाईलाइट सर्च, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Quiz Generation History, हाईलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Quiz Generation History, Highlight Search, 30-Day Recovery, and Custom Backup",
    "4. Quiz Generation History، ہائی لائٹ سرچ، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "हर बार जब आप Generate Quiz दबाते हैं, तो क्विज़ ऑटोमैटिकली नीचे मौजूद <strong>Quiz Generation History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर कार्ड पर <strong>Share</strong>, <strong>PDF</strong>, <strong>Download</strong> और <strong>Delete</strong> बटन मिलते हैं. लाइव कोड प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी चेक कर सकते हैं.",
    "प्रत्येक बार जब आप Generate Quiz दबाते हैं, तो प्रश्नोत्तरी स्वतः नीचे स्थित <strong>Quiz Generation History</strong> बॉक्स में सहेजी जाती है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक कार्ड पर <strong>Share</strong>, <strong>PDF</strong>, <strong>Download</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव कोड परीक्षण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Every generated quiz is saved automatically to <strong>Quiz Generation History</strong> below (up to 200 records), with <strong>Share</strong>, <strong>PDF</strong>, <strong>Download</strong>, and <strong>Delete</strong> buttons on every entry — and you can also try <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> for standalone code previews.",
    "ہر بار کوئز تیار ہونے پر وہ خود بخود <strong>Quiz Generation History</strong> باکس میں محفوظ ہو جاتا ہے جہاں <strong>Share</strong>، <strong>PDF</strong>، <strong>Download</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Quiz Generation History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Quiz Generation History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Quiz Generation History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Quiz Generation History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> Quiz Generation History सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाईलाइट बैज के साथ तुरंत दिखता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> Quiz Generation History खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट बैज के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching Quiz Generation History highlights every matching keyword with a bright green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> Quiz Generation History سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>4-बटन रिकवरी कंट्रोल:</strong> एक ही रो में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन मिलते हैं.",
    "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark (गोल टिक <code>●</code> के साथ), All Delete और Restore बटन मिलते हैं।",
    "<strong>4-Button Recovery Control:</strong> Back, Mark (with round dot tick <code>●</code>), All Delete (themed popup), and Restore sit in one aligned row.",
    "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark (گول ٹک <code>●</code> کے ساتھ)، All Delete اور Restore بٹنز موجود ہیں۔"
  ],
  [
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> अपनी मर्ज़ी का फ़ाइल नाम देकर सिर्फ़ Quiz Generation History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Quiz Generation History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Quiz Generation History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Quiz Generation History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी क्विज़ेज़ का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण प्रश्नोत्तरी का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important quizzes using a custom filename.",
    "<strong>چیک لسٹ 4.1:</strong> اہم کوئزز کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> ग़लती से डिलीट हुए क्विज़ेज़ को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क रिस्टोर करें.",
    "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए क्विज़ को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।",
    "<strong>Checklist 4.2:</strong> Restore deleted quizzes individually or in bulk from Recovery Manager within 30 days.",
    "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے کوئزز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि Quiz Generation History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि Quiz Generation History ब्राउज़र के localStorage में सहेजी जाती है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।",
    "<strong>Data Safety Rule:</strong> Since Quiz Generation History is stored in browser localStorage, save a JSON backup before clearing browser storage.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ Quiz Generation History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"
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
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड, क्वेश्चन कार्ड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, प्रश्न कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> Every button grid, question card, and panel stays centered cleanly within mobile viewport widths.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، سوال کارڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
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
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Quiz Maker PRO</strong> हर टीचर, स्टूडेंट, ब्लॉगर और क्रिएटर के लिए एक भरोसेमंद क्विज़ क्रिएशन स्टूडियो है. अपने क्विज़ेज़ बनाएँ, प्रीव्यू और कोड कॉपी करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और टूल्स देखें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Quiz Maker PRO</strong> प्रत्येक शिक्षक, छात्र, ब्लॉगर और निर्माता के लिए एक विश्वसनीय प्रश्नोत्तरी निर्माण स्टूडियो है। अपनी क्विज़ बनाएँ, पूर्वावलोकन और कोड कॉपी करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Quiz Maker PRO</strong> is a dependable quiz builder for teachers, students, bloggers, and creators — and you can explore more utilities anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Quiz Maker PRO</strong> ہر استاد، طالب علم اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन क्विज़ क्रिएशन सूट:</strong> क्वेश्चन बिल्डर, 20 क्विज़ थीम्स, लाइव प्रीव्यू, जनरेटेड कोड, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन क्विज़ निर्माण सूट:</strong> प्रश्न बिल्डर, 20 क्विज़ थीम, लाइव पूर्वावलोकन, जनरेटेड कोड, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Quiz Creation Suite:</strong> Question builder, 20 quiz themes, live preview, generated code, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون کوئز سوٹ:</strong> سوال بلڈر، 20 تھیمز، لائیو پریویو، کوڈ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा क्वेश्चन्स, ऑप्शन्स और सही जवाब वेरिफ़ाई करने के बाद Generate Quiz दबाएँ.",
    "<strong>जाँच सूची 6.1:</strong> सदैव प्रश्न, विकल्प और सही उत्तर की पुष्टि करने के बाद Generate Quiz दबाएँ।",
    "<strong>Checklist 6.1:</strong> Always verify your questions, options, and correct answers before clicking Generate Quiz.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ سوالات، آپشنز اور درست جواب چیک کرنے کے بعد Generate Quiz دبائیں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी क्विज़ हिस्ट्री का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सेफ़ रखें.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण क्विज़ इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important quiz history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم کوئز ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा सही जवाब और प्रीव्यू चेक करने के बाद क्विज़ कोड कॉपी करें और अपनी क्विज़ हिस्ट्री का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव सही उत्तर और पूर्वावलोकन जाँचने के बाद क्विज़ कोड कॉपी करें और अपने क्विज़ इतिहास का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify answers and preview your quiz before copying code, and keep a JSON backup of your history.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ درست جواب اور پریویو چیک کرنے کے بعد کوڈ کاپی کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_quizmaker_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_quizmaker_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_quizmaker_recovery_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_quizmaker_recovery_v2", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Quiz Generation History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Quiz Generation History!");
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
          a.download = "quizmaker_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_QuizMaker_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Quiz Generation History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_QuizMaker_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Quiz Maker PRO",
          backupType: "Quiz Generation History",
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
            alert("Quiz Generation History backup successfully imported and restored!");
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

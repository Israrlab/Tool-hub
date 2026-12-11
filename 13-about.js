

/* 1. THREE-LINE DRAWER MENU */
(function() {
  function openDrawer() {
    var drawer = document.getElementById("vg-drawer");
    var overlay = document.getElementById("vg-overlay");
    var menuToggle = document.getElementById("vg-menu-toggle");
    if (drawer) drawer.classList.add("open");
    if (overlay) overlay.classList.add("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    var drawer = document.getElementById("vg-drawer");
    var overlay = document.getElementById("vg-overlay");
    var menuToggle = document.getElementById("vg-menu-toggle");
    if (drawer) drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }
  document.addEventListener("click", function(e) {
    var t = e.target;
    if (!t) return;
    if (t.closest("#vg-menu-toggle")) {
      e.preventDefault();
      e.stopPropagation();
      var drawer = document.getElementById("vg-drawer");
      if (drawer && drawer.classList.contains("open")) closeDrawer();
      else openDrawer();
      return;
    }
    if (t.closest("#vg-drawer-close") || t.id === "vg-overlay") {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (t.closest("#vg-menu-history")) {
      e.preventDefault();
      closeDrawer();
      var sec = document.getElementById("historySectionBox");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.closest("#vg-menu-recovery")) {
      e.preventDefault();
      closeDrawer();
      var rBtn = document.getElementById("recoveryModalBtn");
      if (rBtn) rBtn.click();
      return;
    }
    if (t.closest("#vg-menu-backup")) {
      e.preventDefault();
      closeDrawer();
      var bBtn = document.getElementById("backupModalBtn");
      if (bBtn) bBtn.click();
      return;
    }
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeDrawer();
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

  window.applyVipThemeMain = function() {
    idx++;
    if (idx > upperThemes.length) idx = 1;
    syncUpperTheme(idx);
  };
  window.toggleDarkMode = function() {
    darkOn = !darkOn;
    try { localStorage.setItem("israr_tshadow_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  document.addEventListener("click", function(e) {
    if (!e.target) return;
    if (e.target.closest("#vipThemeCycleBtn")) {
      e.preventDefault();
      window.applyVipThemeMain();
      return;
    }
    if (e.target.closest("#themeToggleBtn")) {
      e.preventDefault();
      window.toggleDarkMode();
      return;
    }
  });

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

/* 4. ABOUT US GENERATOR PRO CORE LOGIC */
(function() {
  var HISTORY_KEY = "israr_aboutus_history_v2";
  var RECOVERY_KEY = "israr_aboutus_recovery_v3";

  var ABOUT_US_TOPICS = [
    "Blogger Tools","SEO","Web Development","Free Online Tools","Digital Marketing","Content Writing","Affiliate Marketing",
    "YouTube Growth","WordPress","HTML CSS","JavaScript","Python Programming","Mobile Apps","SaaS Tools","E-commerce",
    "Online Business","Startup","Finance","Cryptocurrency","Stock Market","Insurance","Education","Online Learning",
    "Language Learning","Career & Jobs","Health & Fitness","Beauty","Food & Recipes","Cooking","Travel","Real Estate",
    "Automotive","Fashion","Sports","Gaming","Entertainment","Movies","Music","Books","Photography","Science",
    "News","Legal","Parenting","Pets","Home Decor","DIY & Crafts","Gardening","Social Media","Productivity",
    "Technology","Artificial Intelligence","Cybersecurity","Data Science","Graphic Design","UI UX Design","Video Editing"
  ];

  var randomCycleIdx = {};

  function build50CategoryVariations(category, siteName) {
    var cat = category || "Blogger Tools";
    var site = siteName || "Israr Tool Zone";
    var list = [];
    var angles = [
      "step-by-step guides aur practical workflows",
      "fast browser utilities aur beginner-friendly tutorials",
      "real-world case studies aur actionable checklists",
      "clean templates aur time-saving digital resources",
      "honest reviews, tips aur structured learning paths"
    ];
    var closings = [
      "har reader ko aage badhne mein madad milti hai.",
      "naye aur purane creators dono ko real value milti hai.",
      "kaam aur tez, saaf aur bharosemand banta hai.",
      "har din naye ideas ko execute karna aasan hota hai.",
      "seekhne aur aage badhne ka ek saaf rasta milta hai."
    ];
    for (var n = 1; n <= 50; n++) {
      var ang = angles[(n - 1) % angles.length];
      var cls = closings[(n - 1) % closings.length];
      var missionText =
        site + " par hum " + ang + " provide karte hain taaki " + cls;
      var topicsLine =
        cat + ", " + cat + " Tips, " + cat + " Guides, Free Online Tools";
      list.push({ mission: missionText, topics: topicsLine, num: n });
    }
    return list;
  }

  function showToast(msg) {
    var toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.bottom = "20px";
    setTimeout(function() { toastEl.style.bottom = "-100px"; }, 2200);
  }

  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function readHist() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function writeHist(arr) {
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }
  function readRec() {
    try { return JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) { return []; }
  }
  function writeRec(arr) {
    try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(arr || [])); } catch (e) {}
  }

  function populateTopicSelect() {
    var sel = document.getElementById("topicSelect");
    if (!sel) return;
    var prevVal = sel.value || "Blogger Tools";
    sel.innerHTML = "";
    ABOUT_US_TOPICS.forEach(function(t) {
      var opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      if (t === prevVal) opt.selected = true;
      sel.appendChild(opt);
    });
    if (ABOUT_US_TOPICS.indexOf(prevVal) === -1) prevVal = "Blogger Tools";
    sel.value = prevVal;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function applyCategoryVariation(category, pickNext) {
    var cat = category || "Blogger Tools";
    var bNameEl = document.getElementById("blogName");
    var bMissEl = document.getElementById("blogMission");
    var bTopEl = document.getElementById("blogTopics");
    var site = (bNameEl && bNameEl.value.trim()) || "Israr Tool Zone";
    var variants = build50CategoryVariations(cat, site);

    if (randomCycleIdx[cat] === undefined) {
      randomCycleIdx[cat] = 0;
    } else if (pickNext) {
      randomCycleIdx[cat] = (randomCycleIdx[cat] + 1) % variants.length;
    }

    var chosen = variants[randomCycleIdx[cat]] || variants[0];
    if (bMissEl) bMissEl.value = chosen.mission;
    if (bTopEl) bTopEl.value = chosen.topics;
    return chosen;
  }

  function buildPageContent(blogName, authorName, blogMission, topics, contactEmail) {
    var yr = new Date().getFullYear();
    var tList = Array.isArray(topics) ? topics : String(topics || "").split(",");
    var cleanTopics = tList.map(function(s) { return String(s || "").trim(); }).filter(Boolean);
    if (!cleanTopics.length) cleanTopics = ["Blogger Tools", "Free Online Tools"];

    var topicsHtml = cleanTopics.map(function(topic) {
      return '<li style="padding-left:20px;position:relative;margin-bottom:10px;font-size:15px;"><strong>' + escapeHtml(topic) + ':</strong> Practical guides, tips aur useful information ke sath aapko is topic par clear clarity milti hai. Visit <a href="https://www.technoisrar.in/" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:bold;">www.technoisrar.in</a> for more resources.</li>';
    }).join("");

    return '<div class="about-us-wrapper" style="max-width:860px;margin:16px auto;padding:22px;background-color:#ffffff;box-shadow:0 4px 15px rgba(0,0,0,0.08);border-radius:12px;color:#334155;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;line-height:1.7;">' +
      '<header style="text-align:center;padding:20px 14px;border-bottom:1px solid #e2e8f0;margin-bottom:22px;">' +
        '<h1 style="font-size:28px;color:#0f172a;margin:0;">About ' + escapeHtml(blogName) + '</h1>' +
        '<p style="font-size:15px;color:#475569;margin-top:8px;">Welcome! I am ' + escapeHtml(authorName) + ', founder of ' + escapeHtml(blogName) + ' at <a href="https://www.technoisrar.in/" target="_blank" rel="noopener noreferrer" style="color:#0284c7;font-weight:bold;">www.technoisrar.in</a>.</p>' +
      '</header>' +
      '<section style="margin-bottom:24px;">' +
        '<h2 style="font-size:20px;color:#0f172a;border-bottom:2px solid #0ea5e9;padding-bottom:6px;margin-bottom:12px;">Our Mission</h2>' +
        '<p style="font-size:15px;margin-bottom:12px;">' + escapeHtml(blogMission) + '</p>' +
        '<blockquote style="border-left:4px solid #0ea5e9;padding:10px 16px;margin:14px 0;font-style:italic;color:#475569;background:#f8fafc;border-radius:6px;">"Hamara lakshya helpful, honest aur accessible digital resources har reader tak pahunchana hai."</blockquote>' +
      '</section>' +
      '<section style="margin-bottom:24px;">' +
        '<h2 style="font-size:20px;color:#0f172a;border-bottom:2px solid #0ea5e9;padding-bottom:6px;margin-bottom:12px;">What You Will Find Here</h2>' +
        '<ul style="list-style-type:none;padding-left:0;margin:0;">' + topicsHtml + '</ul>' +
      '</section>' +
      '<section style="margin-bottom:20px;">' +
        '<h2 style="font-size:20px;color:#0f172a;border-bottom:2px solid #0ea5e9;padding-bottom:6px;margin-bottom:12px;">Get In Touch</h2>' +
        '<p style="font-size:15px;margin:0;">Sawaal ya feedback ke liye sampark karein: <a href="mailto:' + escapeHtml(contactEmail) + '" style="color:#0284c7;font-weight:bold;">' + escapeHtml(contactEmail) + '</a>.</p>' +
      '</section>' +
      '<footer style="text-align:center;padding:14px;border-top:1px solid #e2e8f0;margin-top:20px;font-size:13px;color:#64748b;">' +
        '<p style="margin:0;">&copy; ' + yr + ' ' + escapeHtml(blogName) + '. All Rights Reserved. | Created by ' + escapeHtml(authorName) + '</p>' +
      '</footer>' +
    '</div>';
  }

  function buildPreviewHtml(pageContent) {
    var compactStyle =
      "<style>" +
      "html,body{margin:0;padding:8px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;overflow-x:hidden;}" +
      ".about-us-wrapper{max-width:100% !important;width:100% !important;margin:0 auto !important;padding:12px !important;border-radius:10px !important;box-sizing:border-box !important;}" +
      ".about-us-wrapper header{padding:12px 8px !important;margin-bottom:12px !important;}" +
      ".about-us-wrapper h1{font-size:18px !important;line-height:1.25 !important;margin:0 !important;}" +
      ".about-us-wrapper h2{font-size:14px !important;line-height:1.3 !important;margin:12px 0 6px !important;padding-bottom:4px !important;}" +
      ".about-us-wrapper p,.about-us-wrapper li{font-size:11.5px !important;line-height:1.45 !important;margin-bottom:6px !important;}" +
      ".about-us-wrapper blockquote{font-size:11px !important;padding:8px 12px !important;margin:10px 0 !important;}" +
      ".about-us-wrapper section{margin-bottom:12px !important;}" +
      ".about-us-wrapper footer{padding:10px 8px !important;margin-top:12px !important;font-size:10.5px !important;}" +
      "img{max-width:100%;height:auto;}" +
      "</style>";
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">' + compactStyle + "</head><body>" + (pageContent || "") + "</body></html>";
  }

  function setActiveViewTab(mode) {
    var prevIframe = document.getElementById("technoisrar-preview-output");
    var codeWrap = document.getElementById("code-view");
    var prevBtn = document.getElementById("show-preview-btn");
    var codeBtn = document.getElementById("show-code-btn");
    var fullBtn = document.getElementById("full-preview-btn");
    var isCode = mode === "code";
    if (prevIframe) prevIframe.style.display = isCode ? "none" : "block";
    if (codeWrap) codeWrap.style.display = isCode ? "flex" : "none";
    if (prevBtn) prevBtn.classList.toggle("active", !isCode);
    if (codeBtn) codeBtn.classList.toggle("active", isCode);
    if (fullBtn) fullBtn.classList.remove("active");
  }

  function generateAndDisplayPage() {
    var bName = (document.getElementById("blogName") ? document.getElementById("blogName").value.trim() : "") || "Israr Tool Zone";
    var aName = (document.getElementById("authorName") ? document.getElementById("authorName").value.trim() : "") || "Israr Ahmad";
    var bMiss = (document.getElementById("blogMission") ? document.getElementById("blogMission").value.trim() : "") || "";
    var bTopRaw = (document.getElementById("blogTopics") ? document.getElementById("blogTopics").value.trim() : "") || "Blogger Tools, SEO";
    var cEmail = (document.getElementById("contactEmail") ? document.getElementById("contactEmail").value.trim() : "") || "contact@technoisrar.in";

    var pageHtml = buildPageContent(bName, aName, bMiss, bTopRaw, cEmail);
    var resCodeEl = document.getElementById("technoisrar-result-code");
    var prevIframe = document.getElementById("technoisrar-preview-output");
    var resCont = document.getElementById("result-container");
    var empState = document.getElementById("empty-state");

    if (resCodeEl) resCodeEl.value = pageHtml.trim();
    if (prevIframe) prevIframe.srcdoc = buildPreviewHtml(pageHtml);
    if (resCont) resCont.style.display = "flex";
    if (empState) empState.style.display = "none";
    setActiveViewTab("preview");

    var hist = readHist();
    hist.unshift({
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
      title: bName,
      blogName: bName,
      authorName: aName,
      blogMission: bMiss,
      blogTopics: bTopRaw,
      contactEmail: cEmail,
      code: pageHtml.trim(),
      timestamp: Date.now()
    });
    if (hist.length > 200) hist = hist.slice(0, 200);
    writeHist(hist);
    renderHistory();
    showToast("About Us page generated ✓");
  }

  function getToolPageShareUrl() {
    var rawUrl = "";
    try {
      rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
    } catch (e) {
      rawUrl = window.location.href || "";
    }
    return (/^https?:\/\//i.test(rawUrl))
      ? rawUrl
      : "https://isrartoolzone.blogspot.com/p/free-about-us-page-generator-for.html";
  }

  function triggerNativePageShare(textBody, titleLabel) {
    var pageUrl = getToolPageShareUrl();
    if (navigator.share) {
      navigator.share({
        title: titleLabel || "Israr Tool Zone About Us Generator PRO",
        text: textBody + "\n\n" + pageUrl,
        url: pageUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pageUrl).catch(function() {});
          showToast("Page link copied ✓");
        }
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pageUrl).catch(function() {});
      showToast("Page link copied ✓");
    }
  }

  function openFullPreviewModal(item) {
    var subPage = document.getElementById("subPageView");
    var subPageTitle = document.getElementById("subPageTitle");
    var subPageActionButtons = document.getElementById("subPageActionButtons");
    var subPageContentBody = document.getElementById("subPageContentBody");
    var mainApp = document.getElementById("mainAppContainer");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;

    subPage.style.padding = "0";
    var hdrRow = subPage.querySelector(".subpage-header-row");
    var contDiv = subPage.querySelector(".subpage-content-container");
    if (hdrRow) {
      hdrRow.style.maxWidth = "100%";
      hdrRow.style.margin = "0";
      hdrRow.style.padding = "8px 10px";
      hdrRow.style.flexWrap = "nowrap";
    }
    if (contDiv) {
      contDiv.style.maxWidth = "100%";
      contDiv.style.margin = "0";
      contDiv.style.flex = "1";
      contDiv.style.display = "flex";
    }

    subPageTitle.innerHTML = '<i class="fas fa-eye"></i> ' + escapeHtml(item.blogName || item.title || "About Us");
    subPageActionButtons.className = "sec-actions";
    subPageActionButtons.innerHTML = '<button type="button" class="sec-btn" id="prevCloseBtn" style="width:auto;height:30px;padding:0 12px;font-size:11px;">✕ Close</button>';
    subPageContentBody.innerHTML =
      '<iframe id="fullAboutModalFrame" style="width:100%;height:calc(100dvh - 52px);border:0;background:#ffffff;display:block;"></iframe>';

    if (mainApp) mainApp.style.display = "none";
    subPage.style.display = "flex";
    var fFrame = document.getElementById("fullAboutModalFrame");
    if (fFrame) fFrame.srcdoc = buildPreviewHtml(item.code || "");

    document.getElementById("prevCloseBtn").onclick = function() {
      subPage.style.padding = "14px";
      if (hdrRow) {
        hdrRow.style.maxWidth = "1200px";
        hdrRow.style.margin = "0 auto 16px";
        hdrRow.style.padding = "0 0 12px 0";
        hdrRow.style.flexWrap = "wrap";
      }
      if (contDiv) {
        contDiv.style.maxWidth = "1200px";
        contDiv.style.margin = "0 auto";
        contDiv.style.flex = "";
        contDiv.style.display = "block";
      }
      subPage.style.display = "none";
      if (mainApp) mainApp.style.display = "";
    };
  }

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function renderHistory() {
    var historyList = document.getElementById("aboutus-historyList");
    var historyCountEl = document.getElementById("history-count");
    var historySearchInput = document.getElementById("historySearchInput");
    var historyAllDeleteBtn = document.getElementById("historyAllDeleteBtn");
    if (!historyList) return;

    var hist = readHist();
    if (historyCountEl) historyCountEl.textContent = "Total: " + hist.length;
    if (historyAllDeleteBtn) historyAllDeleteBtn.disabled = hist.length === 0;

    var q = (historySearchInput && historySearchInput.value ? historySearchInput.value : "").toLowerCase().trim();
    var list = hist.filter(function(item) {
      if (!q) return true;
      return String(item.title || "").toLowerCase().indexOf(q) !== -1 ||
             String(item.blogName || "").toLowerCase().indexOf(q) !== -1 ||
             String(item.authorName || "").toLowerCase().indexOf(q) !== -1 ||
             String(item.contactEmail || "").toLowerCase().indexOf(q) !== -1;
    });

    historyList.innerHTML = "";
    if (!list.length) {
      historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
      return;
    }

    list.forEach(function(item) {
      var div = document.createElement("div");
      div.className = "hist-item";
      var dateFormatted = new Date(item.timestamp || Date.now()).toLocaleString("en-US", {
        month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true
      });

      div.innerHTML =
        '<div class="hist-click-area">' +
          '<div class="hist-text-line">' + highlightHist(item.title || item.blogName || "About Us", q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dateFormatted) + "</div>" +
        "</div>" +
        '<div class="abt-hist-preview">' +
          "Author: <strong>" + highlightHist(item.authorName || "Founder", q) + "</strong> · " + highlightHist(item.contactEmail || "", q) +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-prev>Preview</button>' +
          '<button type="button" class="h-btn" data-copy>Code Copy</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        var bNameEl = document.getElementById("blogName");
        var aNameEl = document.getElementById("authorName");
        var bMissEl = document.getElementById("blogMission");
        var bTopEl = document.getElementById("blogTopics");
        var cMailEl = document.getElementById("contactEmail");
        var resCodeEl = document.getElementById("technoisrar-result-code");
        var prevIframe = document.getElementById("technoisrar-preview-output");
        var resCont = document.getElementById("result-container");
        var empState = document.getElementById("empty-state");

        if (bNameEl) bNameEl.value = item.blogName || "";
        if (aNameEl) aNameEl.value = item.authorName || "";
        if (bMissEl) bMissEl.value = item.blogMission || "";
        if (bTopEl) bTopEl.value = item.blogTopics || "";
        if (cMailEl) cMailEl.value = item.contactEmail || "";
        if (resCodeEl) resCodeEl.value = item.code || "";
        if (prevIframe) prevIframe.srcdoc = buildPreviewHtml(item.code || "");
        if (resCont) resCont.style.display = "flex";
        if (empState) empState.style.display = "none";
        setActiveViewTab("preview");
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast("Loaded About Us page ✓");
      });

      div.querySelector("[data-prev]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        openFullPreviewModal(item);
      });

      div.querySelector("[data-copy]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(item.code || "").catch(function() {});
        showToast("HTML code copied ✓");
      });

      div.querySelector("[data-share]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        triggerNativePageShare("About Us Page for " + (item.blogName || item.title || ""), "About Us Generator PRO");
      });

      div.querySelector("[data-del]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        if (!confirm("Delete this record? It will move to Recovery.")) return;
        var rec = readRec();
        rec.unshift({
          id: item.id || String(Date.now()),
          title: item.title || item.blogName,
          text: item.blogName || item.title,
          blogName: item.blogName,
          authorName: item.authorName,
          blogMission: item.blogMission,
          blogTopics: item.blogTopics,
          contactEmail: item.contactEmail,
          code: item.code,
          timestamp: Date.now()
        });
        if (rec.length > 200) rec = rec.slice(0, 200);
        writeRec(rec);
        writeHist(readHist().filter(function(h) { return String(h.id) !== String(item.id); }));
        renderHistory();
        showToast("Moved to Recovery");
      });

      historyList.appendChild(div);
    });
  }
  window.renderHistoryList = renderHistory;

  document.addEventListener("change", function(e) {
    if (e.target && e.target.id === "topicSelect") {
      applyCategoryVariation(e.target.value, false);
    }
  });

  document.addEventListener("input", function(e) {
    if (e.target && e.target.id === "historySearchInput") {
      renderHistory();
    }
  });

  document.addEventListener("click", function(e) {
    if (!e.target) return;

    if (e.target.closest("#randomTopicBtn")) {
      e.preventDefault();
      var sel = document.getElementById("topicSelect");
      var activeCat = (sel && sel.value) ? sel.value : "Blogger Tools";
      var chosen = applyCategoryVariation(activeCat, true);
      showToast(activeCat + " #" + chosen.num + "/50");
      return;
    }

    var genEl = e.target.closest("#generate-btn");
    if (genEl && !genEl.disabled) {
      e.preventDefault();
      var bNameInp = document.getElementById("blogName");
      var aNameInp = document.getElementById("authorName");
      var bMissInp = document.getElementById("blogMission");
      var cMailInp = document.getElementById("contactEmail");
      if (!bNameInp || !bNameInp.value.trim() || !aNameInp || !aNameInp.value.trim() || !bMissInp || !bMissInp.value.trim() || !cMailInp || !cMailInp.value.trim()) {
        showToast("Fill Website Name, Author, Mission & Email");
        return;
      }

      var btnText = genEl.querySelector(".technoisrar-btn-text");
      var prog = genEl.querySelector(".technoisrar-progress-circle");
      var num = genEl.querySelector(".technoisrar-progress-number");
      var circle = genEl.querySelector(".technoisrar-progress-ring__circle");
      var circ = 2 * Math.PI * 10.5;
      if (circle) {
        circle.style.strokeDasharray = circ + " " + circ;
        circle.style.strokeDashoffset = String(circ);
      }
      if (btnText) btnText.style.display = "none";
      if (prog) prog.style.display = "flex";
      genEl.disabled = true;

      var pct = 0;
      var timer = setInterval(function() {
        pct += 5;
        var clamped = Math.min(pct, 100);
        if (num) num.textContent = String(clamped);
        if (circle) circle.style.strokeDashoffset = String(circ - (clamped / 100) * circ);
        if (pct >= 100) {
          clearInterval(timer);
          generateAndDisplayPage();
          setTimeout(function() {
            if (btnText) btnText.style.display = "inline-flex";
            if (prog) prog.style.display = "none";
            if (num) num.textContent = "0";
            genEl.disabled = false;
          }, 180);
        }
      }, 18);
      return;
    }

    if (e.target.closest("#show-preview-btn")) {
      e.preventDefault();
      setActiveViewTab("preview");
      return;
    }
    if (e.target.closest("#full-preview-btn")) {
      e.preventDefault();
      var codeVal = (document.getElementById("technoisrar-result-code") ? document.getElementById("technoisrar-result-code").value.trim() : "");
      var bNm = (document.getElementById("blogName") ? document.getElementById("blogName").value.trim() : "About Us");
      if (!codeVal) { showToast("Generate About Us page first"); return; }
      openFullPreviewModal({ blogName: bNm, code: codeVal });
      return;
    }
    if (e.target.closest("#show-code-btn")) {
      e.preventDefault();
      setActiveViewTab("code");
      return;
    }
    if (e.target.closest("#technoisrar-save-btn")) {
      e.preventDefault();
      var cVal = (document.getElementById("technoisrar-result-code") ? document.getElementById("technoisrar-result-code").value.trim() : "");
      if (!cVal) { showToast("Generate About Us page first"); return; }
      var b1 = (document.getElementById("blogName") ? document.getElementById("blogName").value.trim() : "About Us");
      var a1 = (document.getElementById("authorName") ? document.getElementById("authorName").value.trim() : "Israr Ahmad");
      var m1 = (document.getElementById("blogMission") ? document.getElementById("blogMission").value.trim() : "");
      var t1 = (document.getElementById("blogTopics") ? document.getElementById("blogTopics").value.trim() : "");
      var e1 = (document.getElementById("contactEmail") ? document.getElementById("contactEmail").value.trim() : "");
      var hArr = readHist();
      hArr.unshift({
        id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
        title: b1,
        blogName: b1,
        authorName: a1,
        blogMission: m1,
        blogTopics: t1,
        contactEmail: e1,
        code: cVal,
        timestamp: Date.now()
      });
      if (hArr.length > 200) hArr = hArr.slice(0, 200);
      writeHist(hArr);
      renderHistory();
      showToast("Saved to history ✓");
      return;
    }
    if (e.target.closest("#technoisrar-copy-btn")) {
      e.preventDefault();
      var ta = document.getElementById("technoisrar-result-code");
      if (!ta || !ta.value.trim()) { showToast("Generate About Us page first"); return; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).catch(function() {});
      showToast("HTML code copied ✓");
      return;
    }

    if (e.target.closest("#historyAllDeleteBtn")) {
      e.preventDefault();
      var hist = readHist();
      if (!hist.length) return;
      if (!confirm("Delete ALL history? Items will move to Recovery.")) return;
      var rec = readRec();
      var moved = hist.map(function(item) {
        return {
          id: item.id || String(Date.now() + Math.random()),
          title: item.title || item.blogName,
          text: item.blogName || item.title,
          blogName: item.blogName,
          authorName: item.authorName,
          blogMission: item.blogMission,
          blogTopics: item.blogTopics,
          contactEmail: item.contactEmail,
          code: item.code,
          timestamp: Date.now()
        };
      });
      writeRec(moved.concat(rec).slice(0, 200));
      writeHist([]);
      renderHistory();
      showToast("All moved to Recovery");
      return;
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      populateTopicSelect();
      renderHistory();
    });
  } else {
    populateTopicSelect();
    renderHistory();
  }
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone About Us Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन About Us Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन About Us Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone About Us Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون About Us Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "जब भी कोई विज़िटर आपकी वेबसाइट या ब्लॉग पर पहली बार आता है, तो वह सबसे पहले About Us पेज देखता है ताकि समझ सके कि इस साइट के पीछे कौन है और इसका मिशन क्या है. एक साफ़ और भरोसेमंद About Us पेज विज़िटर्स के साथ-साथ सर्च इंजन ट्रस्ट और AdSense रेडीनेस के लिए भी ज़रूरी होता है. इस पेज को जल्दी और क्लीन HTML फ़ॉर्मेट में बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>About Us Generator PRO</strong> बनाया गया है.",
    "जब भी कोई आगंतुक आपकी वेबसाइट या ब्लॉग पर पहली बार आता है, तो वह सबसे पहले About Us पृष्ठ देखता है ताकि समझ सके कि इस साइट के पीछे कौन है और इसका उद्देश्य क्या है। एक स्पष्ट और विश्वसनीय About Us पृष्ठ आगंतुकों के साथ-साथ खोज इंजन विश्वास और AdSense तत्परता के लिए भी आवश्यक होता है। इस पृष्ठ को शीघ्र और स्वच्छ HTML स्वरूप में बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>About Us Generator PRO</strong> बनाया गया है।",
    "First-time visitors often check your About Us page to see who runs the site, what mission guides it, and why they can trust it — which also supports clarity and AdSense readiness. To build clean, structured About Us HTML quickly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone created <strong>About Us Generator PRO</strong>.",
    "جب بھی کوئی قاری پہلی بار ویب سائٹ پر آتا ہے تو وہ سب سے پہلے About Us صفحہ دیکھتا ہے، اور اسی مقصد کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>About Us Generator PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. About Us Generator PRO क्या है और Live Preview कैसे काम करता है?",
    "1. About Us Generator PRO क्या है और Live Preview कैसे कार्य करता है?",
    "1. What Is About Us Generator PRO and How Does Live Preview Work?",
    "1. About Us Generator PRO کیا ہے اور Live Preview کیسے کام کرتا ہے؟"
  ],
  [
    "वेबसाइट नेम, ओनर नेम, मिशन, टॉपिक और कॉन्टैक्ट ईमेल डालते ही यह टूल एक स्ट्रक्चर्ड About Us HTML पेज तैयार करता है. हमारा यह एडवांस्ड <strong>About Us Generator PRO</strong> <strong>Live Preview</strong> और <strong>HTML Code</strong> टैब्स के साथ <strong>Full Preview</strong>, <strong>Save</strong> और <strong>Copy</strong> बटन भी देता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "वेबसाइट नाम, संचालक नाम, उद्देश्य, विषय और संपर्क ईमेल डालते ही यह टूल एक सुव्यवस्थित About Us HTML पृष्ठ तैयार करता है। हमारा यह उन्नत <strong>About Us Generator PRO</strong> <strong>Live Preview</strong> और <strong>HTML Code</strong> टैब के साथ <strong>Full Preview</strong>, <strong>Save</strong> और <strong>Copy</strong> बटन भी देता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Enter your website name, founder name, mission, topic, and contact email to generate a structured About Us page with <strong>Live Preview</strong> and <strong>HTML Code</strong> tabs plus <strong>Full Preview</strong>, <strong>Save</strong>, and <strong>Copy</strong> actions — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available for stylish text shadows.",
    "ویب سائٹ کا نام، بانی، مشن، موضوع اور ای میل درج کرتے ہی مکمل About Us کوڈ اور لائیو پریویو تیار ہوتا ہے، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "<strong>Random</strong> बटन से आप अलग-अलग निशेस के हिसाब से मिशन और टॉपिक्स तुरंत सेलेक्ट कर सकते हैं.",
    "<strong>Random</strong> बटन से आप विभिन्न विषयों के अनुसार उद्देश्य और विषय तुरंत चुन सकते हैं।",
    "Use <strong>Random</strong> to pick a niche topic quickly and populate a matching mission statement.",
    "<strong>Random</strong> بٹن سے مختلف موضوعات کے مطابق مشن فوری منتخب کیا جا سکتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप फ़ील्ड्स फ़िल करके <strong>Generate My About Us Page</strong> बटन पर टैप कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप फ़ील्ड भरकर <strong>Generate My About Us Page</strong> बटन पर टैप कर सकते हैं।",
    "Following workflow 1.1, fill in the form fields and tap <strong>Generate My About Us Page</strong>.",
    "ورک فلو 1.1 کے مطابق تفصیلات درج کریں اور <strong>Generate My About Us Page</strong> بٹن دبائیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ प्रोग्रेस कम्प्लीट होते ही <strong>Live Preview</strong> दिखता है और <strong>HTML Code</strong> टैब से आप कोड कॉपी या सेव कर सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार प्रगति पूर्ण होते ही <strong>Live Preview</strong> दिखाई देता है और <strong>HTML Code</strong> टैब से आप कोड कॉपी या सहेज सकते हैं।",
    "Following workflow 1.2, once generation finishes, inspect the <strong>Live Preview</strong> or switch to <strong>HTML Code</strong> to copy or save.",
    "ورک فلو 1.2 کے مطابق مکمل ہوتے ہی لائیو پریویو اور HTML کوڈ ٹیب دستیاب ہو جاتا ہے۔"
  ],
  [
    "<strong>100+ टॉपिक और मिशन टेम्पलेट्स:</strong> निश चुनते ही मिशन और टॉपिक्स ऑटोमैटिकली अपडेट होते हैं.",
    "<strong>विषय और उद्देश्य टेम्पलेट:</strong> श्रेणी चुनते ही उद्देश्य और विषय स्वतः अपडेट होते हैं।",
    "<strong>Niche &amp; Mission Templates:</strong> Selecting a topic updates mission wording and topic tags automatically.",
    "<strong>موضوع اور مشن ٹیمپلیٹس:</strong> موضوع بدلتے ہی مشن خود بخود اپ ڈیٹ ہو جاتا ہے۔"
  ],
  [
    "<strong>लाइव प्रीव्यू + HTML कोड टैब्स:</strong> एक टैप में रेंडर्ड पेज और रॉ HTML कोड के बीच स्विच करें.",
    "<strong>लाइव प्रीव्यू + HTML कोड टैब:</strong> एक टैप में प्रस्तुत पृष्ठ और HTML कोड के बीच बदलें।",
    "<strong>Live Preview + HTML Code Tabs:</strong> Switch effortlessly between the rendered preview and raw HTML code.",
    "<strong>لائیو پریویو اور HTML کوڈ ٹیبز:</strong> ایک کلک میں پریویو اور کوڈ کے درمیان سوئچ کریں۔"
  ],
  [
    "<strong>फ़ुल प्रीव्यू, सेव और कॉपी:</strong> बड़ी स्क्रीन पर पेज देखने, हिस्ट्री में सेव करने और कोड कॉपी करने के बटन एक साथ मिलते हैं.",
    "<strong>पूर्ण प्रीव्यू, सहेजें और कॉपी:</strong> बड़ी स्क्रीन पर पृष्ठ देखने, इतिहास में सहेजने और कोड कॉपी करने के बटन एक साथ मिलते हैं।",
    "<strong>Full Preview, Save &amp; Copy:</strong> Open a full-screen preview, save to history, or copy HTML with one tap.",
    "<strong>فل پریویو، محفوظ اور کاپی:</strong> تمام ضروری بٹنز ایک ہی جگہ دستیاب ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> वेबसाइट नेम, ऑथर नेम, मिशन और ईमेल सही तरह डालें.",
    "<strong>जाँच सूची 1.1:</strong> वेबसाइट नाम, लेखक नाम, उद्देश्य और ईमेल सही प्रकार दर्ज करें।",
    "<strong>Checklist 1.1:</strong> Fill in your website name, author name, mission, and contact email.",
    "<strong>چیک لسٹ 1.1:</strong> ویب سائٹ کا نام، بانی، مشن اور ای میل درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> प्रीव्यू चेक करने के बाद HTML कोड कॉपी करके ब्लॉगर/वर्डप्रेस पेज में पेस्ट करें.",
    "<strong>जाँच सूची 1.2:</strong> प्रीव्यू जाँचने के बाद HTML कोड कॉपी करके ब्लॉगर/वर्डप्रेस पृष्ठ में पेस्ट करें।",
    "<strong>Checklist 1.2:</strong> Review the preview, copy the HTML code, and paste it into your About Us page.",
    "<strong>چیک لسٹ 1.2:</strong> پریویو دیکھ کر HTML کوڈ کاپی کریں اور پیج میں لگائیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> साफ़ और स्ट्रक्चर्ड About Us पेज रीडर्स और सर्च इंजन्स दोनों को आपकी साइट का परपज़ क्लियर बताता है.",
    "<strong>मुख्य लाभ:</strong> स्पष्ट और सुव्यवस्थित About Us पृष्ठ पाठकों और खोज इंजनों दोनों को आपकी साइट का उद्देश्य स्पष्ट बताता है।",
    "<strong>Core Advantage:</strong> A clear, structured About Us page communicates your site's purpose to both readers and search engines.",
    "<strong>بنیادی فائدہ:</strong> صاف اور مکمل About Us صفحہ قارئین اور سرچ انجنز کو واضح تعارف دیتا ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone About Us Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone About Us Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone About Us Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone About Us Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha About Us History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे About Us History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to About Us History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست About Us History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Blogger &amp; WordPress Setup, Mission Clarity aur Trust Signals का इस्तेमाल",
    "3. Blogger &amp; WordPress Setup, Mission Clarity और Trust Signals का उपयोग",
    "3. Blogger &amp; WordPress Setup, Mission Clarity, and Trust Signals",
    "3. بلاگر اور ورڈپریس سیٹ اپ، مشن کی وضاحت اور اعتماد کے نکات"
  ],
  [
    "About Us पेज mein apna asli mission, audience benefit aur contact detail likhne se site zyada genuine lagti hai. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "About Us पृष्ठ में अपना वास्तविक उद्देश्य, पाठक लाभ और संपर्क विवरण लिखने से साइट अधिक विश्वसनीय प्रतीत होती है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Clear mission statements, reader value, and contact details make an About Us page feel authentic — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> handle unit conversions and text metrics.",
    "واضح مشن، قارئین کا فائدہ اور رابطے کی تفصیل صفحے کو مؤثر بناتی ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "ब्लॉगर mein New Page kholkar HTML view mein code paste karein aur Publish karne ke baad menu ya footer mein link jodein.",
    "ब्लॉगर में New Page खोलकर HTML दृश्य में कोड पेस्ट करें और प्रकाशित करने के बाद मेनू या फ़ुटर में लिंक जोड़ें।",
    "In Blogger, create a new page, switch to HTML view, paste the code, publish, and link it from your menu or footer.",
    "بلاگر میں نیا صفحہ بنا کر HTML ویو میں کوڈ پیسٹ کریں اور شائع کر کے مینو یا فوٹر میں لنک شامل کریں۔"
  ],
  [
    "वर्कफ़्लो 3.1 ke मुताबिक़ aap <strong>Save</strong> बटन se generate kiya hua page history mein store kar sakte hain.",
    "कार्यप्रवाह 3.1 के अनुसार आप <strong>Save</strong> बटन से जनरेट किया गया पृष्ठ इतिहास में संग्रहीत कर सकते हैं।",
    "Following workflow 3.1, tap <strong>Save</strong> to store any generated version inside your history list.",
    "ورک فلو 3.1 کے مطابق <strong>Save</strong> بٹن سے تیار شدہ صفحہ ہسٹری میں محفوظ کریں۔"
  ],
  [
    "वर्कफ़्लो 3.2 ke मुताबिक़ history card par click karke aap purana About Us draft wapas editor aur preview mein load kar sakte hain.",
    "कार्यप्रवाह 3.2 के अनुसार इतिहास कार्ड पर क्लिक करके आप पुराना About Us ड्राफ़्ट पुनः संपादक और प्रीव्यू में लोड कर सकते हैं।",
    "Following workflow 3.2, tap any saved history card to reload its fields and HTML preview right back into the tool.",
    "ورک فلو 3.2 کے مطابق کسی بھی ہسٹری کارڈ پر کلک کر کے پرانا ڈرافٹ دوبارہ لوڈ کریں۔"
  ],
  [
    "<strong>क्लीन इनलाइन-स्टाइल्ड HTML:</strong> ब्लॉगर aur CMS pages mein paste karne par layout aasani se adjust hota hai.",
    "<strong>स्वच्छ इनलाइन-शैली HTML:</strong> ब्लॉगर और CMS पृष्ठों में पेस्ट करने पर लेआउट सरलता से समायोजित होता है।",
    "<strong>Clean Inline-Styled HTML:</strong> Generates self-contained inline-styled markup ready for Blogger and CMS pages.",
    "<strong>صاف ان لائن اسٹائلڈ HTML:</strong> بلاگر اور دیگر صفحات کے لیے تیار کوڈ فراہم کرتا ہے۔"
  ],
  [
    "<strong>मोबाइल और डेस्कटॉप प्रीव्यू:</strong> Generate karte hi preview box mein result turant dikhta hai.",
    "<strong>मोबाइल और डेस्कटॉप प्रीव्यू:</strong> जनरेट करते ही प्रीव्यू बॉक्स में परिणाम तुरंत दिखाई देता है।",
    "<strong>Mobile &amp; Desktop Preview:</strong> Preview your generated About Us page right beside the form.",
    "<strong>موبائل اور ڈیسک ٹاپ پریویو:</strong> تیار ہوتے ہی پریویو باکس میں نتیجہ نظر آتا ہے۔"
  ],
  [
    "<strong>क्विक एडिट और री-सेव:</strong> Kisi bhi saved entry ko load karke naam ya mission update karke dubara save karein.",
    "<strong>त्वरित संपादन और पुनः सहेजें:</strong> किसी भी सहेजी गई प्रविष्टि को लोड करके नाम या उद्देश्य अपडेट करें और पुनः सहेजें।",
    "<strong>Quick Edit &amp; Re-Save:</strong> Load any saved entry, refine the mission or contact info, and save again.",
    "<strong>فوری ترمیم اور دوبارہ محفوظ:</strong> کسی بھی محفوظ ریکارڈ کو لوڈ کر کے اپ ڈیٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> Apna working contact email aur real mission statement zaroor likhein.",
    "<strong>जाँच सूची 3.1:</strong> अपना सक्रिय संपर्क ईमेल और वास्तविक उद्देश्य विवरण अवश्य लिखें।",
    "<strong>Checklist 3.1:</strong> Include an active contact email and a clear, accurate mission statement.",
    "<strong>چیک لسٹ 3.1:</strong> فعال ای میل اور واضح مشن ضرور درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> Publish karne ke baad navigation ya footer mein About Us ka link add karein.",
    "<strong>जाँच सूची 3.2:</strong> प्रकाशित करने के बाद नेविगेशन या फ़ुटर में About Us का लिंक जोड़ें।",
    "<strong>Checklist 3.2:</strong> Link your published About Us page from your header navigation or footer.",
    "<strong>چیک لسٹ 3.2:</strong> شائع کرنے کے بعد مینو یا فوٹر میں لنک شامل کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> Jaise-jaise aapki site aur services badhein, waise-waise About Us page ko bhi time-to-time update karte rahein.",
    "<strong>सर्वोत्तम अभ्यास:</strong> जैसे-जैसे आपकी साइट और सेवाएँ बढ़ें, वैसे-वैसे About Us पृष्ठ को भी समय-समय पर अपडेट करते रहें।",
    "<strong>Best Practice:</strong> Keep your About Us page updated as your site, topics, and tools evolve.",
    "<strong>بہترین طریقہ:</strong> وقت کے ساتھ اپنی سائٹ اور خدمات کے مطابق About Us صفحہ اپ ڈیٹ رکھیں۔"
  ],
  [
    "4. About Us History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. About Us History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. About Us History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. About Us History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>About Us History</strong> बॉक्स mein aapke saved pages (200 latest entries tak) show hote hain. हर कार्ड par <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>About Us History</strong> बॉक्स में आपके सहेजे गए पृष्ठ (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>About Us History</strong> storing up to 200 saved pages with <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>About Us History</strong> باکس میں محفوظ صفحات کے ساتھ <strong>Preview</strong>، <strong>Code Copy</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "जब आप किसी हिस्ट्री कार्ड par <strong>Share</strong> बटन दबाते हैं to मोबाइल का नेटिव शेयर मेनू खुलता है aur जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पेज का लिंक शेयर होता है. डिलीट किए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं.",
    "जब आप किसी हिस्ट्री कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पृष्ठ का लिंक शेयर होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।",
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne About Us History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने About Us History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your About Us History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف About Us History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf About Us History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल About Us History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your About Us History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف About Us History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी about us हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण About Us इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important About Us history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>About Us Generator PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apna About Us page banayein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>About Us Generator PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपना About Us पृष्ठ बनाएँ तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>About Us Generator PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>About Us Generator PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन About Us सूट:</strong> मिशन/टॉपिक टेम्पलेट्स, लाइव प्रीव्यू, HTML कोड व्यू, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन About Us सूट:</strong> उद्देश्य/विषय टेम्पलेट, लाइव प्रीव्यू, HTML कोड दृश्य, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One About Us Suite:</strong> Mission and topic templates, live preview, HTML code view, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون About Us سوٹ:</strong> مشن اور موضوع ٹیمپلیٹس، لائیو پریویو، HTML کوڈ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> Apna working contact email aur real mission statement zaroor likhein.",
    "<strong>जाँच सूची 6.1:</strong> अपना सक्रिय संपर्क ईमेल और वास्तविक उद्देश्य विवरण अवश्य लिखें।",
    "<strong>Checklist 6.1:</strong> Include an active contact email and a clear, accurate mission statement.",
    "<strong>چیک لسٹ 6.1:</strong> فعال ای میل اور واضح مشن ضرور درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी about us हिस्ट्री ka JSON backup custom file name se download karke safe rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण About Us इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important About Us history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> Jaise-jaise aapki site aur services badhein, waise-waise About Us page ko bhi time-to-time update karte rahein.",
    "<strong>अंतिम नोट:</strong> जैसे-जैसे आपकी साइट और सेवाएँ बढ़ें, वैसे-वैसे About Us पृष्ठ को भी समय-समय पर अपडेट करते रहें।",
    "<strong>Final Note:</strong> Keep your About Us page updated as your site, topics, and tools evolve.",
    "<strong>حتمی نوٹ:</strong> وقت کے ساتھ اپنی سائٹ اور خدمات کے مطابق About Us صفحہ اپ ڈیٹ رکھیں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_aboutus_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_aboutus_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_aboutus_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_aboutus_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to About Us History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to About Us History!");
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
        var snip = String(item.title || item.text || "").substring(0, 65).replace(/\n/g, " ");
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
          a.download = "aboutus_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_AboutUsGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne About Us History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_AboutUsGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone About Us Generator PRO",
          backupType: "About Us History",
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
            alert("About Us History backup successfully imported and restored!");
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

/* THEME-MATCHED DROPDOWN ENHANCER */
(function initThemeMatchedDropdowns() {
  var ids = ["engine", "countrySelect", "categorySelect", "adsCountrySelect", "adsTrafficSelect", "topicSelect"];
  var registries = {};

  function buildForSelect(sel) {
    if (!sel || !sel.id || registries[sel.id]) return;
    var id = sel.id;
    var wrap = document.createElement("div");
    wrap.className = "kw-dd-wrap";
    wrap.id = "kw-dd-wrap-" + id;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kw-dd-btn";
    btn.id = "kw-dd-btn-" + id;
    btn.setAttribute("aria-haspopup", "listbox");
    btn.setAttribute("aria-expanded", "false");

    var list = document.createElement("div");
    list.className = "kw-dd-list";
    list.id = "kw-dd-list-" + id;
    list.setAttribute("role", "listbox");

    function rebuildItems() {
      list.innerHTML = "";
      var opts = Array.from(sel.options || []);
      var currentVal = sel.value;
      var activeLabel = opts.length ? (opts[0].textContent || opts[0].value) : "";

      opts.forEach(function(opt) {
        var item = document.createElement("button");
        item.type = "button";
        item.className = "kw-dd-item" + (opt.value === currentVal ? " active" : "");
        item.textContent = opt.textContent || opt.value;
        item.setAttribute("data-value", opt.value);
        item.onclick = function(ev) {
          ev.preventDefault();
          ev.stopPropagation();
          sel.value = opt.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          rebuildItems();
          closeAll();
        };
        list.appendChild(item);
        if (opt.value === currentVal) {
          activeLabel = opt.textContent || opt.value;
        }
      });
      btn.textContent = activeLabel;
    }

    sel.classList.add("kw-native-hidden");
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(btn);
    wrap.appendChild(list);
    wrap.appendChild(sel);

    btn.onclick = function(ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var willOpen = !list.classList.contains("open");
      closeAll();
      if (willOpen) {
        rebuildItems();
        list.classList.add("open");
        btn.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        var activeEl = list.querySelector(".kw-dd-item.active");
        if (activeEl) {
          activeEl.scrollIntoView({ block: "nearest" });
        }
      }
    };

    sel.addEventListener("change", rebuildItems);
    rebuildItems();
    registries[id] = { sel: sel, rebuild: rebuildItems, btn: btn, list: list };
  }

  function closeAll() {
    Object.keys(registries).forEach(function(k) {
      registries[k].list.classList.remove("open");
      registries[k].btn.classList.remove("open");
      registries[k].btn.setAttribute("aria-expanded", "false");
    });
  }

  function runInit() {
    ids.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) buildForSelect(el);
    });
  }

  document.addEventListener("click", function(e) {
    if (!e.target || !e.target.closest(".kw-dd-wrap")) {
      closeAll();
    }
  });
  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeAll();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runInit);
  } else {
    runInit();
  }
})();

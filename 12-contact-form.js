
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
  try { idx = parseInt(localStorage.getItem("israr_tshadow_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tshadow_darkmode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("israr_tshadow_theme_idx", String(idx)); localStorage.setItem("israr_tshadow_darkmode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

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

  window.applyVipThemeMain = function() { idx++; if (idx > upperThemes.length) idx = 1; syncUpperTheme(idx); };
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("israr_tshadow_darkmode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

  var themeBtn = document.getElementById("vipThemeCycleBtn");
  if (themeBtn) themeBtn.addEventListener("click", window.applyVipThemeMain);
  var darkBtn = document.getElementById("themeToggleBtn");
  if (darkBtn) darkBtn.addEventListener("click", window.toggleDarkMode);

  syncUpperTheme(idx);
  setTimeout(function() {
    document.querySelectorAll(".kw-dd-wrap select").forEach(function(s) {
      s.dispatchEvent(new Event("change"));
    });
  }, 50);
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

/* 4. CONTACT FORM GENERATOR PRO CORE LOGIC */
(function initContactFormGeneratorPro() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initContactFormGeneratorPro);
    return;
  }

  var HISTORY_KEY = "israr_contactform_history_v2";
  var RECOVERY_KEY = "israr_contactform_recovery_v3";

  var topicsList = [
    "Blogging & Content Writing", "SEO & Digital Marketing", "Web Development & Coding", "AI & Machine Learning",
    "Android & iOS Apps", "Affiliate Marketing", "YouTube Creators", "Graphic Design & UI/UX", "Freelancing & Remote Work",
    "WordPress & CMS", "Cybersecurity & Ethical Hacking", "Cloud Computing & DevOps", "E-Commerce & Dropshipping",
    "Cryptocurrency & Blockchain", "Finance & Stock Market", "Business & Startups", "Education & Online Courses",
    "Health & Wellness", "Fitness & Gym Workouts", "Travel & Tourism", "Food & Cooking Recipes", "Fashion & Lifestyle",
    "Beauty & Skincare", "Photography & Videography", "Gaming & Esports", "Science & Astronomy", "DIY Crafts & Home Decor",
    "Parenting & Family", "Pet Care & Animals", "Automotive & Electric Vehicles", "Real Estate & Property",
    "Career & Job Guidance", "Motivation & Self-Help", "Productivity & Time Management", "Software Reviews",
    "Gadgets & Consumer Tech", "Social Media Management", "Podcast & Audio Production", "Legal Advice & Law",
    "Event Management & Weddings", "Interior Design & Architecture", "Gardening & Farming", "News & Current Affairs",
    "Book Reviews & Literature", "Music & Instrument Learning", "Movie Reviews & Cinema", "Sports & Athletics",
    "Philosophy & Psychology", "History & Culture", "Languages & Linguistics", "Astrology & Horoscope",
    "Environmental & Solar Energy", "Non-Profit & NGO Support", "Hospitality & Restaurant", "Logistics & Supply Chain",
    "Consulting Services", "Mental Health Support", "Email Marketing & Copywriting", "SaaS & Cloud Software",
    "Medical & Healthcare", "Dental Care & Clinics", "Tax Preparation & Accounting", "Insurance Services",
    "Mortgage & Loans", "Hotel & Resort Bookings", "Plumbing & Handyman", "Electrician Services", "Cleaning & Maid Service",
    "Pest Control Services", "Painting & Renovation", "Moving & Relocation", "Carpentry & Woodwork", "Roofing & Construction",
    "HVAC & Air Conditioning", "Car Rental Services", "Bicycle Repair & Cycling", "Drone Videography",
    "3D Printing & Modeling", "Virtual Assistant Agency", "Public Relations & Media", "Influencer Marketing",
    "Dropservicing Agency", "Translation Services", "Voiceover Artist", "Data Analytics & Big Data", "Quantum Computing",
    "Mobile Repair & Hardware", "Computer Networking", "Video Game Development", "Robotics & Automation", "Biohacking",
    "Sustainable Living", "Craft Beer & Brewing", "Coffee Shop & Barista", "Bakery & Confectionery", "Jewelry & Accessories",
    "Tattoo & Body Art", "Martial Arts & Self Defense", "Scuba Diving & Water Sports", "Camping & Outdoor Adventures"
  ];

  var borderColorsList = [
    "#07FBFF", "#3882F6", "#10b981", "#ff8500", "#ec4899", "#ef4444",
    "#f59e0b", "#a855f7", "#14b8a6", "#84cc16", "#f43f5e", "#eab308",
    "#06b6d4", "#fb7185", "#34d399", "#fbbf24", "#60a5fa", "#c084fc"
  ];

  // Default Premium VIP theme (index 0) + 1000 mixed background themes
  var defaultPremiumTheme = {
    bg: "#120924",
    text: "#ffffff",
    sub: "#e9d5ff",
    inputBg: "#faf5ff",
    inputText: "#1e1b4b",
    grad: "linear-gradient(135deg,#7c3aed,#ec4899)",
    label: "Premium VIP"
  };

  // Weighted 1000-theme pool: mostly VIP & High-Quality Premium themes, very few Lite themes (~1-2 per cycle)
  var cardThemesList = (function buildWeightedThemes() {
    var list = [defaultPremiumTheme];
    var vipPool = [
      { bg: "#0c1220", text: "#ffffff", sub: "#bae6fd", inputBg: "#ffffff", inputText: "#0f172a", grad: "linear-gradient(135deg,#07FBFF,#2563eb)", label: "VIP Cyan" },
      { bg: "#17092b", text: "#ffffff", sub: "#e9d5ff", inputBg: "#faf5ff", inputText: "#1e1b4b", grad: "linear-gradient(135deg,#9333ea,#ec4899)", label: "VIP Violet" },
      { bg: "#052216", text: "#ffffff", sub: "#a7f3d0", inputBg: "#f0fdf4", inputText: "#052e16", grad: "linear-gradient(135deg,#059669,#10b981)", label: "Emerald VIP" },
      { bg: "#1c0b14", text: "#ffffff", sub: "#fbcfe8", inputBg: "#fdf2f8", inputText: "#1f1216", grad: "linear-gradient(135deg,#db2777,#f97316)", label: "Rose VIP" },
      { bg: "#071e30", text: "#ffffff", sub: "#bae6fd", inputBg: "#ffffff", inputText: "#082f49", grad: "linear-gradient(135deg,#0284c7,#06b6d4)", label: "Ocean VIP" },
      { bg: "#1c1305", text: "#ffffff", sub: "#fde68a", inputBg: "#fffbeb", inputText: "#1c1917", grad: "linear-gradient(135deg,#d97706,#fbbf24)", label: "Gold VIP" }
    ];
    var highPremiumPool = [
      { bg: "#110822", text: "#f8fafc", sub: "#ddd6fe", inputBg: "#ffffff", inputText: "#0f172a", grad: "linear-gradient(135deg,#6d28d9,#06b6d4)", label: "HQ Royal" },
      { bg: "#1f0912", text: "#fff1f2", sub: "#fecdd3", inputBg: "#ffffff", inputText: "#1f1216", grad: "linear-gradient(135deg,#e11d48,#f59e0b)", label: "HQ Crimson" },
      { bg: "#071a18", text: "#f0fdfa", sub: "#99f6e4", inputBg: "#ffffff", inputText: "#042f2e", grad: "linear-gradient(135deg,#0d9488,#38bdf8)", label: "HQ Teal" },
      { bg: "#1b1006", text: "#fffbeb", sub: "#fed7aa", inputBg: "#ffffff", inputText: "#1c1917", grad: "linear-gradient(135deg,#ea580c,#eab308)", label: "HQ Amber" },
      { bg: "#0d1024", text: "#eef2ff", sub: "#c7d2fe", inputBg: "#ffffff", inputText: "#0f172a", grad: "linear-gradient(135deg,#4f46e5,#ec4899)", label: "HQ Indigo" },
      { bg: "#161907", text: "#f7fee7", sub: "#d9f99d", inputBg: "#ffffff", inputText: "#1a2e05", grad: "linear-gradient(135deg,#65a30d,#10b981)", label: "HQ Lime" }
    ];
    var litePool = [
      { bg: "#f8fafc", text: "#0f172a", sub: "#334155", inputBg: "#ffffff", inputText: "#0f172a", grad: "linear-gradient(135deg,#2563eb,#0ea5e9)", label: "Clean Lite" },
      { bg: "#fefce8", text: "#1c1917", sub: "#44403c", inputBg: "#ffffff", inputText: "#1c1917", grad: "linear-gradient(135deg,#d97706,#eab308)", label: "Warm Lite" }
    ];

    // Ratio: 6 VIP -> 1 Lite -> 9 High-Quality Premium (~6% Lite, ~94% VIP & High-Quality Premium)
    for (var i = 1; i < 1000; i++) {
      var slot = i % 16;
      if (slot < 6) {
        var vBase = vipPool[i % vipPool.length];
        var vHue = (i * 41) % 360;
        var vSat = 36 + (i % 24);
        var vLig = 7 + (i % 7);
        list.push({
          bg: "hsl(" + vHue + ", " + vSat + "%, " + vLig + "%)",
          text: "#ffffff",
          sub: vBase.sub,
          inputBg: vBase.inputBg,
          inputText: vBase.inputText,
          grad: "linear-gradient(135deg, hsl(" + vHue + ", 84%, 54%), hsl(" + ((vHue + 45) % 360) + ", 86%, 58%))",
          label: "VIP #" + (i + 1)
        });
      } else if (slot === 6) {
        var lBase = litePool[i % litePool.length];
        var lHue = (i * 31) % 360;
        list.push({
          bg: "hsl(" + lHue + ", 38%, 94%)",
          text: "#0f172a",
          sub: "#334155",
          inputBg: lBase.inputBg,
          inputText: lBase.inputText,
          grad: "linear-gradient(135deg, hsl(" + lHue + ", 78%, 48%), hsl(" + ((lHue + 38) % 360) + ", 80%, 54%))",
          label: "Lite #" + (i + 1)
        });
      } else {
        var pBase = highPremiumPool[i % highPremiumPool.length];
        var pHue = (i * 59) % 360;
        var pSat = 45 + (i % 26);
        var pLig = 10 + (i % 8);
        list.push({
          bg: "hsl(" + pHue + ", " + pSat + "%, " + pLig + "%)",
          text: "#f8fafc",
          sub: pBase.sub,
          inputBg: pBase.inputBg,
          inputText: pBase.inputText,
          grad: "linear-gradient(135deg, hsl(" + pHue + ", 86%, 52%), hsl(" + ((pHue + 52) % 360) + ", 88%, 58%))",
          label: "Premium #" + (i + 1)
        });
      }
    }
    return list;
  })();

  // Index 0 starts with gently rounded all 4 corners ("9px"), followed by 500 varied border corner styles
  var borderRadiusPresets = (function build500Borders() {
    var list = [
      { radius: "9px", label: "Soft 4-Corner Curve" },
      { radius: "18px 0px 0px 0px", label: "Top-Left Curve" },
      { radius: "0px 0px 18px 0px", label: "Bottom-Right Curve" },
      { radius: "18px 18px 0px 0px", label: "Both Top Curve" },
      { radius: "0px 0px 18px 18px", label: "Both Bottom Curve" },
      { radius: "14px", label: "All 4 Curve" },
      { radius: "0px", label: "Sharp Corners" },
      { radius: "18px 0px 18px 0px", label: "Diagonal TL-BR" },
      { radius: "0px 18px 0px 18px", label: "Diagonal TR-BL" }
    ];
    for (var i = 0; i < 500; i++) {
      var r1 = 10 + ((i * 7) % 18);
      var r2 = 10 + ((i * 11) % 18);
      var r3 = 10 + ((i * 13) % 18);
      var r4 = 10 + ((i * 17) % 18);
      var k = i % 7;
      if (k === 0) list.push({ radius: r1 + "px 0px 0px 0px", label: "TL " + r1 + "px" });
      else if (k === 1) list.push({ radius: "0px 0px " + r2 + "px 0px", label: "BR " + r2 + "px" });
      else if (k === 2) list.push({ radius: r1 + "px " + r2 + "px 0px 0px", label: "Top Curve" });
      else if (k === 3) list.push({ radius: "0px 0px " + r3 + "px " + r4 + "px", label: "Bottom Curve" });
      else if (k === 4) list.push({ radius: r1 + "px", label: "All 4 (" + r1 + "px)" });
      else if (k === 5) list.push({ radius: "0px", label: "Sharp 0px" });
      else list.push({ radius: r1 + "px 0px " + r3 + "px 0px", label: "Diag Curve" });
    }
    return list;
  })();

  var borderStylesList = ["solid", "dashed", "double", "groove"];

  var designPresets = [
    { padding: "20px", gap: "12px", inputPad: "10px 12px", btnPad: "11px", bw: "2px", titleAlign: "center", labelWeight: "700", font: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" },
    { padding: "24px", gap: "14px", inputPad: "11px 14px", btnPad: "12px", bw: "2.5px", titleAlign: "left", labelWeight: "800", font: "'IBM Plex Sans Condensed', sans-serif" },
    { padding: "18px", gap: "10px", inputPad: "9px 11px", btnPad: "10px", bw: "1.5px", titleAlign: "center", labelWeight: "600", font: "Georgia, 'Times New Roman', serif" },
    { padding: "22px", gap: "13px", inputPad: "11px 13px", btnPad: "12px", bw: "2px", titleAlign: "left", labelWeight: "700", font: "'Segoe UI', Tahoma, Geneva, sans-serif" },
    { padding: "16px", gap: "9px", inputPad: "8px 10px", btnPad: "10px", bw: "1.5px", titleAlign: "center", labelWeight: "800", font: "system-ui, -apple-system, sans-serif" }
  ];

  var glowPresets = [
    {
      name: "Soft Cyan Glow",
      baseShadow: "0 0 12px rgba(7, 251, 255, 0.45), 0 0 24px rgba(56, 189, 248, 0.24)",
      lowShadow: "0 0 6px rgba(7, 251, 255, 0.24), 0 0 12px rgba(56, 189, 248, 0.12)",
      highShadow: "0 0 18px rgba(7, 251, 255, 0.68), 0 0 32px rgba(56, 189, 248, 0.36)",
      glowColor: "rgba(7, 251, 255, 0.55)"
    },
    {
      name: "Warm Amber Glow",
      baseShadow: "0 0 12px rgba(255, 133, 0, 0.48), 0 0 24px rgba(251, 191, 36, 0.24)",
      lowShadow: "0 0 6px rgba(255, 133, 0, 0.24), 0 0 12px rgba(251, 191, 36, 0.12)",
      highShadow: "0 0 18px rgba(255, 133, 0, 0.70), 0 0 32px rgba(251, 191, 36, 0.36)",
      glowColor: "rgba(255, 133, 0, 0.55)"
    },
    {
      name: "Violet Mist Glow",
      baseShadow: "0 0 12px rgba(168, 85, 247, 0.48), 0 0 24px rgba(192, 132, 252, 0.24)",
      lowShadow: "0 0 6px rgba(168, 85, 247, 0.24), 0 0 12px rgba(192, 132, 252, 0.12)",
      highShadow: "0 0 18px rgba(168, 85, 247, 0.70), 0 0 32px rgba(192, 132, 252, 0.36)",
      glowColor: "rgba(168, 85, 247, 0.55)"
    },
    {
      name: "Emerald Breeze Glow",
      baseShadow: "0 0 12px rgba(16, 185, 129, 0.48), 0 0 24px rgba(52, 211, 153, 0.24)",
      lowShadow: "0 0 6px rgba(16, 185, 129, 0.24), 0 0 12px rgba(52, 211, 153, 0.12)",
      highShadow: "0 0 18px rgba(16, 185, 129, 0.70), 0 0 32px rgba(52, 211, 153, 0.36)",
      glowColor: "rgba(16, 185, 129, 0.55)"
    },
    {
      name: "Rose Velvet Glow",
      baseShadow: "0 0 12px rgba(236, 72, 153, 0.48), 0 0 24px rgba(244, 114, 182, 0.24)",
      lowShadow: "0 0 6px rgba(236, 72, 153, 0.24), 0 0 12px rgba(244, 114, 182, 0.12)",
      highShadow: "0 0 18px rgba(236, 72, 153, 0.70), 0 0 32px rgba(244, 114, 182, 0.36)",
      glowColor: "rgba(236, 72, 153, 0.55)"
    },
    {
      name: "Sapphire Glow",
      baseShadow: "0 0 12px rgba(59, 130, 246, 0.48), 0 0 24px rgba(96, 165, 250, 0.24)",
      lowShadow: "0 0 6px rgba(59, 130, 246, 0.24), 0 0 12px rgba(96, 165, 250, 0.12)",
      highShadow: "0 0 18px rgba(59, 130, 246, 0.70), 0 0 32px rgba(96, 165, 250, 0.36)",
      glowColor: "rgba(59, 130, 246, 0.55)"
    },
    {
      name: "Gold Shimmer Glow",
      baseShadow: "0 0 12px rgba(250, 204, 21, 0.46), 0 0 24px rgba(251, 146, 60, 0.22)",
      lowShadow: "0 0 6px rgba(250, 204, 21, 0.22), 0 0 12px rgba(251, 146, 60, 0.12)",
      highShadow: "0 0 18px rgba(250, 204, 21, 0.68), 0 0 32px rgba(251, 146, 60, 0.34)",
      glowColor: "rgba(250, 204, 21, 0.52)"
    },
    {
      name: "Teal Wave Glow",
      baseShadow: "0 0 12px rgba(20, 184, 166, 0.48), 0 0 24px rgba(94, 234, 212, 0.24)",
      lowShadow: "0 0 6px rgba(20, 184, 166, 0.24), 0 0 12px rgba(94, 234, 212, 0.12)",
      highShadow: "0 0 18px rgba(20, 184, 166, 0.70), 0 0 32px rgba(94, 234, 212, 0.36)",
      glowColor: "rgba(20, 184, 166, 0.55)"
    }
  ];

  // Default VIP/Premium state on load: Premium VIP theme (0), soft 4-corner curve (0), subtle cyan glow (0)
  var state = {
    borderColor: "#07FBFF",
    borderStyle: "solid",
    themeIdx: 0,
    designIdx: 0,
    borderIdx: 0,
    shadowIdx: 0,
    glowSeed: 1,
    hasCustomDesign: false
  };

  function resetToNormalContactForm() {
    state.borderColor = "#3882F6";
    state.borderStyle = "solid";
    state.themeIdx = 0;
    state.designIdx = 0;
    state.borderIdx = 0;
    state.shadowIdx = 0;
    state.glowSeed = 1;
    state.hasCustomDesign = false;
  }

  function pickRandomDifferent(arr, currentVal, isIdx) {
    if (!arr || arr.length <= 1) return currentVal;
    var next;
    do {
      next = Math.floor(Math.random() * arr.length);
    } while (isIdx ? next === currentVal : arr[next] === currentVal);
    return isIdx ? next : arr[next];
  }

  function getEl(id) { return document.getElementById(id); }

  function showToast(msg) {
    var toastEl = getEl("toast");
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

  function generateTopicDescription(topic) {
    var templates = [
      "Welcome to our official " + topic + " portal! Have any inquiry, partnership proposal, or feedback regarding our " + topic + " services? Fill out the form below and our team will get back to you within 24 hours.",
      "Got questions or need professional assistance in " + topic + "? We are here to support your journey. Leave us your message and contact details below.",
      "Thank you for stopping by! Whether you want to collaborate, hire us for " + topic + ", or simply ask a question, send us a direct message right here.",
      "Have a query or request about " + topic + "? We value your time and will reply promptly. Please provide your details below to get in touch with us."
    ];
    return templates[Math.floor(Math.random() * templates.length)];
  }

  var topicDropdown = getEl("topicsDropdown");
  var descriptionTextarea = getEl("descriptionTextarea");
  if (topicDropdown) {
    topicDropdown.innerHTML = "";
    topicsList.forEach(function(topic, i) {
      var opt = document.createElement("option");
      opt.value = topic;
      opt.textContent = (i + 1) + ". " + topic;
      topicDropdown.appendChild(opt);
    });
    topicDropdown.value = "Blogging & Content Writing";
    topicDropdown.addEventListener("change", function() {
      var descEl = getEl("descriptionTextarea");
      if (descEl) descEl.value = generateTopicDescription(topicDropdown.value);
      renderGeneratedFormCode();
    });
  }

  function renderGeneratedFormCode() {
    var userNameInput = getEl("userNameInput");
    var ownerNameInput = getEl("ownerNameInput");
    var userEmailInput = getEl("userEmailInput");
    var userNumberInput = getEl("userNumberInput");
    var descEl = getEl("descriptionTextarea");
    var buttonTextSelect = getEl("buttonTextSelect");
    var formContainer = getEl("form-container");
    var codeDisplay = getEl("code-display");

    var websiteName = (userNameInput && userNameInput.value.trim()) || "Israr Tool Zone";
    var ownerName = (ownerNameInput && ownerNameInput.value.trim()) || "Israr Ahmad";
    var email = (userEmailInput && userEmailInput.value.trim()) || "support@technoisrar.in";
    var phone = (userNumberInput && userNumberInput.value.trim()) || "+91-98765-43210";
    var desc = (descEl && descEl.value.trim()) || "Welcome to Israr Tool Zone! Have any questions? Send us a message.";
    var btnTxt = (buttonTextSelect && buttonTextSelect.value) || "Send Message";

    var thm = state.hasCustomDesign ? cardThemesList[state.themeIdx % cardThemesList.length] : defaultPremiumTheme;
    var dsn = designPresets[state.designIdx % designPresets.length];
    var bObj = borderRadiusPresets[state.borderIdx % borderRadiusPresets.length];
    var bRad = bObj.radius;
    var bCol = state.borderColor;
    var bStyle = state.borderStyle || "solid";
    var glw = glowPresets[state.shadowIdx % glowPresets.length];
    var animName = "itzGlowPulse_" + state.glowSeed;
    var cardBoxShadow = state.hasCustomDesign ? glw.baseShadow : "0 4px 16px rgba(0, 0, 0, 0.25)";
    var inputBoxShadow = state.hasCustomDesign ? ("0 0 8px " + glw.glowColor) : "none";
    var animRule = state.hasCustomDesign ? ("animation: " + animName + " 2.6s ease-in-out infinite;") : "animation: none;";

    var formHTML =
      '<div class="itz-contact-form-card" style="background-color:' + thm.bg + ';border:' + dsn.bw + ' ' + bStyle + ' ' + bCol + ';border-radius:' + bRad + ';box-shadow:' + cardBoxShadow + ';padding:' + dsn.padding + ';color:' + thm.text + ';font-family:' + dsn.font + ';">\n' +
      '  <div class="itz-form-header">\n' +
      '    <h2>Contact ' + escapeHtml(websiteName) + '</h2>\n' +
      '    <p>' + escapeHtml(desc).replace(/\n/g, "<br>") + '</p>\n' +
      '  </div>\n' +
      '  <form action="https://formsubmit.co/' + encodeURIComponent(email) + '" method="POST">\n' +
      '    <div class="itz-form-group">\n' +
      '      <label>Full Name</label>\n' +
      '      <input type="text" name="name" placeholder="Your Full Name" style="border:' + dsn.bw + ' ' + bStyle + ' ' + bCol + ';border-radius:' + bRad + ';box-shadow:' + inputBoxShadow + ';" required>\n' +
      '    </div>\n' +
      '    <div class="itz-form-group">\n' +
      '      <label>Email Address</label>\n' +
      '      <input type="email" name="email" placeholder="Your Email Address" style="border:' + dsn.bw + ' ' + bStyle + ' ' + bCol + ';border-radius:' + bRad + ';box-shadow:' + inputBoxShadow + ';" required>\n' +
      '    </div>\n' +
      '    <div class="itz-form-group">\n' +
      '      <label>Phone Number (Optional)</label>\n' +
      '      <input type="tel" name="phone" placeholder="Your Phone Number" style="border:' + dsn.bw + ' ' + bStyle + ' ' + bCol + ';border-radius:' + bRad + ';box-shadow:' + inputBoxShadow + ';">\n' +
      '    </div>\n' +
      '    <div class="itz-form-group">\n' +
      '      <label>Your Message</label>\n' +
      '      <textarea name="message" placeholder="Write your message here..." style="border:' + dsn.bw + ' ' + bStyle + ' ' + bCol + ';border-radius:' + bRad + ';box-shadow:' + inputBoxShadow + ';" required></textarea>\n' +
      '    </div>\n' +
      '    <button type="submit" class="itz-submit-btn" style="border-radius:' + bRad + ';background:' + thm.grad + ';box-shadow:none;filter:none;animation:none;">' + escapeHtml(btnTxt) + '</button>\n' +
      '  </form>\n' +
      '  <div class="itz-info-footer">\n' +
      '    <span>Founder: <b>' + escapeHtml(ownerName) + '</b></span>\n' +
      '    <span>Email: <b>' + escapeHtml(email) + '</b></span>\n' +
      (phone ? '    <span>Phone: <b>' + escapeHtml(phone) + '</b></span>\n' : '') +
      '    <p>Powered by <a href="https://www.technoisrar.in/" target="_blank" rel="noopener noreferrer">Israr Tool Zone</a></p>\n' +
      '  </div>\n' +
      '</div>';

    var fullCSS =
      "<style>\n" +
      "@keyframes " + animName + " {\n" +
      "  0%, 100% { box-shadow: " + glw.lowShadow + "; }\n" +
      "  50% { box-shadow: " + glw.highShadow + "; }\n" +
      "}\n" +
      ".itz-contact-form-card { background-color: " + thm.bg + "; border: " + dsn.bw + " " + bStyle + " " + bCol + "; border-radius: " + bRad + "; box-shadow: " + cardBoxShadow + "; " + animRule + " padding: " + dsn.padding + "; color: " + thm.text + "; max-width: 560px; margin: 8px auto; font-family: " + dsn.font + "; line-height: 1.6; }\n" +
      ".itz-form-header h2 { font-size: 19px; margin: 0 0 6px 0; color: " + bCol + "; text-align: " + dsn.titleAlign + "; }\n" +
      ".itz-form-header p { font-size: 12.5px; color: " + thm.sub + "; margin: 0 0 14px 0; text-align: " + dsn.titleAlign + "; }\n" +
      ".itz-form-group { margin-bottom: " + dsn.gap + "; }\n" +
      ".itz-form-group label { display: block; font-size: 12px; font-weight: " + dsn.labelWeight + "; margin-bottom: 5px; color: " + thm.text + "; }\n" +
      ".itz-form-group input, .itz-form-group textarea { width: 100%; padding: " + dsn.inputPad + "; border: " + dsn.bw + " " + bStyle + " " + bCol + "; border-radius: " + bRad + "; background: " + thm.inputBg + "; color: " + thm.inputText + "; font-size: 12.5px; box-sizing: border-box; outline: none; box-shadow: " + inputBoxShadow + "; }\n" +
      ".itz-form-group input:focus, .itz-form-group textarea:focus { border-color: " + bCol + "; }\n" +
      ".itz-form-group textarea { min-height: 90px; resize: vertical; }\n" +
      ".itz-submit-btn { width: 100%; padding: " + dsn.btnPad + "; font-size: 13.5px; font-weight: bold; color: #ffffff; background: " + thm.grad + "; border: none; border-radius: " + bRad + "; box-shadow: none !important; filter: none !important; animation: none !important; cursor: pointer; }\n" +
      ".itz-info-footer { margin-top: 16px; padding-top: 10px; border-top: 1px dashed " + bCol + "; font-size: 11px; color: " + thm.sub + "; display: flex; flex-direction: column; gap: 3px; text-align: center; }\n" +
      ".itz-info-footer a { color: " + bCol + "; text-decoration: none; font-weight: bold; }\n" +
      "</style>";

    var finalCode = (fullCSS + "\n\n" + formHTML).trim();
    if (formContainer) {
      formContainer.innerHTML = fullCSS + formHTML;
      formContainer.style.display = "block";
    }
    if (codeDisplay) codeDisplay.textContent = finalCode;
    return finalCode;
  }

  function setActiveTab(btn) {
    document.querySelectorAll("#cfgActionGrid .cfg-tab-btn").forEach(function(b) { b.classList.remove("active"); });
    if (btn) btn.classList.add("active");
  }

  function switchToPreview() {
    var formContainer = getEl("form-container");
    var codeContainer = getEl("code-container");
    if (formContainer) formContainer.style.display = "block";
    if (codeContainer) codeContainer.style.display = "none";
    setActiveTab(getEl("previewBtn"));
  }

  function switchToCode() {
    var formContainer = getEl("form-container");
    var codeContainer = getEl("code-container");
    if (formContainer) formContainer.style.display = "none";
    if (codeContainer) codeContainer.style.display = "flex";
    setActiveTab(getEl("codeBtn"));
  }

  function saveGeneratedFormToHistory(notify) {
    var codeDisplay = getEl("code-display");
    var code = (codeDisplay && codeDisplay.textContent) ? codeDisplay.textContent.trim() : "";
    if (!code) return;
    var userNameInput = getEl("userNameInput");
    var ownerNameInput = getEl("ownerNameInput");
    var userEmailInput = getEl("userEmailInput");
    var userNumberInput = getEl("userNumberInput");
    var descEl = getEl("descriptionTextarea");
    var buttonTextSelect = getEl("buttonTextSelect");

    var item = {
      id: String(Date.now()) + "-" + Math.random().toString(36).slice(2, 7),
      title: (userNameInput && userNameInput.value.trim()) || "Contact Form",
      userName: userNameInput ? userNameInput.value.trim() : "",
      ownerName: ownerNameInput ? ownerNameInput.value.trim() : "",
      userEmail: userEmailInput ? userEmailInput.value.trim() : "",
      userNumber: userNumberInput ? userNumberInput.value.trim() : "",
      description: descEl ? descEl.value.trim() : "",
      buttonText: buttonTextSelect ? buttonTextSelect.value : "Send Message",
      cfgState: {
        borderColor: state.borderColor,
        borderStyle: state.borderStyle,
        themeIdx: state.themeIdx,
        designIdx: state.designIdx,
        borderIdx: state.borderIdx,
        shadowIdx: state.shadowIdx,
        glowSeed: state.glowSeed,
        hasCustomDesign: state.hasCustomDesign
      },
      code: code,
      timestamp: Date.now()
    };
    var hist = readHist();
    hist.unshift(item);
    if (hist.length > 200) hist = hist.slice(0, 200);
    writeHist(hist);
    renderHistory();
    if (notify) showToast("Saved to history ✓");
  }

  function openHistoryPreviewModal(item) {
    var subPage = getEl("subPageView");
    var subPageTitle = getEl("subPageTitle");
    var subPageActionButtons = getEl("subPageActionButtons");
    var subPageContentBody = getEl("subPageContentBody");
    var mainApp = getEl("mainAppContainer");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;

    subPageTitle.textContent = item.title || "Contact Form Preview";
    subPageActionButtons.className = "sec-actions";
    subPageActionButtons.innerHTML = '<button type="button" class="sec-btn" id="prevCloseBtn"><i class="fas fa-times"></i> Close</button>';

    var formCode = item.code || "";
    subPageContentBody.innerHTML =
      '<div style="width:100%;max-width:100%;margin:0 auto;padding:6px 4px;background:transparent;border:none;box-shadow:none;">' +
        formCode +
      "</div>";

    if (mainApp) mainApp.style.display = "none";
    subPage.style.display = "flex";
    var closeBtn = getEl("prevCloseBtn");
    if (closeBtn) {
      closeBtn.onclick = function() {
        subPage.style.display = "none";
        if (mainApp) mainApp.style.display = "";
      };
    }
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
      : "https://isrartoolzone.blogspot.com/p/free-contact-form-generator-for-blogger.html";
  }

  function triggerNativePageShare(textBody, titleLabel) {
    var pageUrl = getToolPageShareUrl();
    if (navigator.share) {
      navigator.share({
        title: titleLabel || "Israr Tool Zone Contact Form Generator PRO",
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

  function highlightHist(text, q) {
    if (!q) return escapeHtml(text);
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }

  function loadHistoryToTool(item) {
    var userNameInput = getEl("userNameInput");
    var ownerNameInput = getEl("ownerNameInput");
    var userEmailInput = getEl("userEmailInput");
    var userNumberInput = getEl("userNumberInput");
    var descEl = getEl("descriptionTextarea");
    var buttonTextSelect = getEl("buttonTextSelect");

    if (userNameInput) userNameInput.value = item.userName || "";
    if (ownerNameInput) ownerNameInput.value = item.ownerName || "";
    if (userEmailInput) userEmailInput.value = item.userEmail || "";
    if (userNumberInput) userNumberInput.value = item.userNumber || "";
    if (descEl) descEl.value = item.description || "";
    if (buttonTextSelect && item.buttonText) buttonTextSelect.value = item.buttonText;
    if (item.cfgState) {
      if (item.cfgState.borderColor) state.borderColor = item.cfgState.borderColor;
      if (item.cfgState.borderStyle) state.borderStyle = item.cfgState.borderStyle;
      if (typeof item.cfgState.themeIdx === "number") state.themeIdx = item.cfgState.themeIdx;
      if (typeof item.cfgState.designIdx === "number") state.designIdx = item.cfgState.designIdx;
      if (typeof item.cfgState.borderIdx === "number") state.borderIdx = item.cfgState.borderIdx;
      if (typeof item.cfgState.shadowIdx === "number") state.shadowIdx = item.cfgState.shadowIdx;
      if (typeof item.cfgState.glowSeed === "number") state.glowSeed = item.cfgState.glowSeed;
      state.hasCustomDesign = !!item.cfgState.hasCustomDesign;
    }
    renderGeneratedFormCode();
    switchToPreview();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Loaded form ✓");
  }

  function deleteHistoryItemToRecovery(item) {
    if (!confirm("Delete this contact form? It will move to Recovery.")) return;
    var rec = readRec();
    rec.unshift({
      id: item.id || String(Date.now()),
      title: item.title || item.userName || "Contact Form",
      text: item.title || item.userName || "Contact Form",
      userName: item.userName,
      ownerName: item.ownerName,
      userEmail: item.userEmail,
      userNumber: item.userNumber,
      description: item.description,
      buttonText: item.buttonText,
      cfgState: item.cfgState,
      code: item.code,
      timestamp: Date.now()
    });
    if (rec.length > 200) rec = rec.slice(0, 200);
    writeRec(rec);
    writeHist(readHist().filter(function(h) { return String(h.id) !== String(item.id); }));
    renderHistory();
    showToast("Moved to Recovery");
  }

  function renderHistory() {
    var historyList = getEl("contactform-historyList");
    var historyCountEl = getEl("history-count");
    var historySearchInput = getEl("historySearchInput");
    var historyAllDeleteBtn = getEl("historyAllDeleteBtn");
    if (!historyList) return;

    var hist = readHist();
    if (historyCountEl) historyCountEl.textContent = "Total: " + hist.length;
    if (historyAllDeleteBtn) historyAllDeleteBtn.disabled = hist.length === 0;

    var q = (historySearchInput && historySearchInput.value ? historySearchInput.value : "").toLowerCase().trim();
    var list = hist.filter(function(item) {
      if (!q) return true;
      return String(item.title || "").toLowerCase().includes(q) ||
             String(item.ownerName || "").toLowerCase().includes(q) ||
             String(item.userEmail || "").toLowerCase().includes(q);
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
          '<div class="hist-text-line">' + highlightHist(item.title || item.userName || "Contact Form", q) + "</div>" +
          '<div class="hist-time-line">' + escapeHtml(dateFormatted) + "</div>" +
        "</div>" +
        '<div class="cfg-hist-preview">' +
          "Owner: <strong>" + highlightHist(item.ownerName || "Admin", q) + "</strong> · Email: " + highlightHist(item.userEmail || "", q) +
        "</div>" +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-preview>Preview</button>' +
          '<button type="button" class="h-btn" data-copy>Code Copy</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        "</div>";

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        loadHistoryToTool(item);
      });
      div.querySelector("[data-preview]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        openHistoryPreviewModal(item);
      });
      div.querySelector("[data-copy]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(item.code || "").catch(function() {});
        showToast("Form code copied ✓");
      });
      div.querySelector("[data-share]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        triggerNativePageShare("Contact Form: " + (item.title || ""), "Contact Form Generator PRO");
      });
      div.querySelector("[data-del]").addEventListener("click", function(ev) {
        ev.stopPropagation();
        deleteHistoryItemToRecovery(item);
      });
      historyList.appendChild(div);
    });
  }
  window.renderHistoryList = renderHistory;

  document.addEventListener("click", function(e) {
    if (!e.target) return;

    if (e.target.closest("#randomTopicDescBtn")) {
      e.preventDefault();
      var dd = getEl("topicsDropdown");
      var descEl = getEl("descriptionTextarea");
      var tp = (dd && dd.value) ? dd.value : "Blogging & Content Writing";
      if (descEl) descEl.value = generateTopicDescription(tp);
      renderGeneratedFormCode();
      showToast("Random description applied ✓");
      return;
    }

    var genBtn = e.target.closest("#generateCodeBtn");
    if (genBtn && !genBtn.disabled) {
      e.preventDefault();
      var btnText = genBtn.querySelector(".btn-text");
      var prog = genBtn.querySelector(".technoisrar-progress-circle");
      var num = genBtn.querySelector(".technoisrar-progress-number");
      var circle = prog ? prog.querySelector(".technoisrar-progress-ring__circle") : null;
      var circ = 2 * Math.PI * 10.5;
      if (circle) {
        circle.style.strokeDasharray = circ + " " + circ;
        circle.style.strokeDashoffset = String(circ);
      }
      if (btnText) btnText.style.display = "none";
      if (prog) prog.style.display = "flex";
      genBtn.disabled = true;

      var pct = 0;
      var timer = setInterval(function() {
        pct += 4;
        var clamped = Math.min(pct, 100);
        if (num) num.textContent = String(clamped);
        if (circle) circle.style.strokeDashoffset = String(circ - (clamped / 100) * circ);
        if (pct >= 100) {
          clearInterval(timer);
          var hadCustom = state.hasCustomDesign;
          resetToNormalContactForm();
          renderGeneratedFormCode();
          saveGeneratedFormToHistory(false);
          switchToPreview();
          if (btnText) btnText.style.display = "inline-flex";
          if (prog) prog.style.display = "none";
          if (num) num.textContent = "0";
          genBtn.disabled = false;
          showToast(hadCustom ? "Normal Contact Form generated ✓" : "Contact Form generated ✓");
        }
      }, 20);
      return;
    }

    if (e.target.closest("#previewBtn")) {
      e.preventDefault();
      switchToPreview();
      return;
    }

    if (e.target.closest("#codeBtn")) {
      e.preventDefault();
      renderGeneratedFormCode();
      switchToCode();
      return;
    }

    if (e.target.closest("#changeColorBtn")) {
      e.preventDefault();
      state.hasCustomDesign = true;
      state.borderColor = pickRandomDifferent(borderColorsList, state.borderColor, false);
      renderGeneratedFormCode();
      switchToPreview();
      setActiveTab(getEl("changeColorBtn"));
      showToast("Border color changed ✓");
      return;
    }

    if (e.target.closest("#randomDesignBtn")) {
      e.preventDefault();
      state.hasCustomDesign = true;
      state.designIdx = pickRandomDifferent(designPresets, state.designIdx, true);
      renderGeneratedFormCode();
      switchToPreview();
      setActiveTab(getEl("randomDesignBtn"));
      showToast("Design changed ✓");
      return;
    }

    if (e.target.closest("#fullPreviewBtn")) {
      e.preventDefault();
      var codeDisp = getEl("code-display");
      var c = (codeDisp && codeDisp.textContent) ? codeDisp.textContent.trim() : renderGeneratedFormCode();
      openHistoryPreviewModal({
        title: (getEl("userNameInput") && getEl("userNameInput").value.trim()) || "Contact Form",
        code: c,
        timestamp: Date.now()
      });
      return;
    }

    if (e.target.closest("#borderDesignBtn")) {
      e.preventDefault();
      state.hasCustomDesign = true;
      state.borderIdx = pickRandomDifferent(borderRadiusPresets, state.borderIdx, true);
      state.borderStyle = pickRandomDifferent(borderStylesList, state.borderStyle, false);
      renderGeneratedFormCode();
      switchToPreview();
      setActiveTab(getEl("borderDesignBtn"));
      var bLabel = borderRadiusPresets[state.borderIdx % borderRadiusPresets.length].label;
      showToast(bLabel + " (" + state.borderStyle + ") ✓");
      return;
    }

    if (e.target.closest("#themesBtn")) {
      e.preventDefault();
      state.hasCustomDesign = true;
      state.themeIdx = pickRandomDifferent(cardThemesList, state.themeIdx, true);
      renderGeneratedFormCode();
      switchToPreview();
      setActiveTab(getEl("themesBtn"));
      showToast(cardThemesList[state.themeIdx].label + " ✓");
      return;
    }

    if (e.target.closest("#shadowBtn")) {
      e.preventDefault();
      state.hasCustomDesign = true;
      state.shadowIdx = pickRandomDifferent(glowPresets, state.shadowIdx, true);
      state.glowSeed = (state.glowSeed % 99999) + 1;
      renderGeneratedFormCode();
      switchToPreview();
      setActiveTab(getEl("shadowBtn"));
      showToast(glowPresets[state.shadowIdx % glowPresets.length].name + " ✓");
      return;
    }

    if (e.target.closest("#copyBtn")) {
      e.preventDefault();
      var cd = getEl("code-display");
      if (cd && cd.textContent && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cd.textContent).catch(function() {});
      }
      showToast("Form code copied ✓");
      return;
    }

    if (e.target.closest("#saveHistoryBtn")) {
      e.preventDefault();
      saveGeneratedFormToHistory(true);
      return;
    }

    if (e.target.closest("#historyAllDeleteBtn")) {
      e.preventDefault();
      var hist = readHist();
      if (!hist.length) return;
      if (!confirm("Delete ALL contact form history? Items will move to Recovery.")) return;
      var rec = readRec();
      var moved = hist.map(function(item) {
        return {
          id: item.id || String(Date.now() + Math.random()),
          title: item.title || item.userName || "Contact Form",
          text: item.title || item.userName || "Contact Form",
          userName: item.userName,
          ownerName: item.ownerName,
          userEmail: item.userEmail,
          userNumber: item.userNumber,
          description: item.description,
          buttonText: item.buttonText,
          cfgState: item.cfgState,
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

  document.addEventListener("input", function(e) {
    if (e.target && e.target.id === "historySearchInput") {
      renderHistory();
    }
  });

  if (descriptionTextarea && !descriptionTextarea.value) {
    descriptionTextarea.value = "Welcome to Israr Tool Zone! Have any question about our tools? Send us a message – we reply within 24 hours. Your privacy is safe with us.";
  }
  renderGeneratedFormCode();
  renderHistory();
})();

/* 5. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Contact Form Generator PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन Contact Form Generator PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन Contact Form Generator PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Contact Form Generator PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون Contact Form Generator PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "हर वेबसाइट और ब्लॉग के लिए एक साफ़, रिस्पॉन्सिव और स्पैम-सेफ़ Contact Us फ़ॉर्म होना बहुत ज़रूरी होता है ताकि विज़िटर्स आसानी से मैसेज भेज सकें. अगर आप रॉ ईमेल डायरेक्ट पेज पर लिखते हैं तो स्पैम बॉट्स एड्रेस उठा सकते हैं, जबकि फ़ॉर्म के ज़रिए मैसेजेस सीधे इनबॉक्स में आते हैं. इस काम को आसान बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Contact Form Generator PRO</strong> बनाया गया है.",
    "प्रत्येक वेबसाइट और ब्लॉग के लिए एक स्वच्छ, रिस्पॉन्सिव और स्पैम-सुरक्षित Contact Us फ़ॉर्म होना अत्यंत आवश्यक होता है ताकि आगंतुक सरलता से संदेश भेज सकें। यदि आप सीधा ईमेल पता पृष्ठ पर लिखते हैं तो स्पैम बॉट उसे एकत्र कर सकते हैं, जबकि फ़ॉर्म के माध्यम से संदेश सीधे इनबॉक्स में प्राप्त होते हैं। इस कार्य को सरल बनाने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>Contact Form Generator PRO</strong> बनाया गया है.",
    "Every blog or website needs a clean, responsive Contact Us form so visitors can reach you easily without exposing your raw email address to scraping bots. To generate ready-to-use form code quickly, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>Contact Form Generator PRO</strong>.",
    "ہر ویب سائٹ اور بلاگ کے لیے ایک صاف اور ریسپانسیو Contact Us فارم ضروری ہوتا ہے تاکہ صارفین آسانی سے پیغام بھیج سکیں، اور اسی سہولت کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>Contact Form Generator PRO</strong> تیار کیا گیا ہے۔"
  ],
  [
    "1. Contact Form Generator PRO क्या है और Responsive HTML Form कैसे बनता है?",
    "1. Contact Form Generator PRO क्या है और Responsive HTML Form कैसे बनता है?",
    "1. What Is Contact Form Generator PRO and How Is Responsive Form Code Generated?",
    "1. Contact Form Generator PRO کیا ہے اور ریسپانسیو فارم کوڈ کیسے بنتا ہے؟"
  ],
  [
    "वेबसाइट नेम, ओनर नेम, ईमेल, फ़ोन, वेलकम मैसेज और बटन टेक्स्ट सेट करते ही यह टूल HTML और CSS के साथ एक क्लीन कॉन्टैक्ट फ़ॉर्म तैयार करता है. हमारा यह एडवांस्ड <strong>Contact Form Generator PRO</strong> 100 टॉपिक्स का डिस्क्रिप्शन जेनरेटर, कलर स्विचर और डिज़ाइन स्विचर भी देता है. टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं.",
    "वेबसाइट नाम, स्वामी का नाम, ईमेल, फ़ोन, स्वागत संदेश और बटन टेक्स्ट सेट करते ही यह टूल HTML और CSS के साथ एक स्वच्छ संपर्क फ़ॉर्म तैयार करता है। हमारा यह उन्नत <strong>Contact Form Generator PRO</strong> 100 विषयों का विवरण जनरेटर, रंग स्विचर और डिज़ाइन स्विचर भी देता है। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।",
    "Set your site name, owner name, email, phone, welcome note, and submit button label to build a clean HTML and CSS contact form complete with 100 topic descriptions, color palettes, and style presets — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available for stylish text shadows.",
    "ویب سائٹ کا نام، ای میل، فون، خوش آمدید پیغام اور بٹن ٹیکسٹ درج کرتے ہی صاف HTML اور CSS فارم تیار ہوتا ہے، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"
  ],
  [
    "आप टॉपिक ड्रॉपडाउन से अपनी कैटेगरी चुन सकते हैं या <strong>Random</strong> बटन से नया वेलकम टेक्स्ट तुरंत जेनरेट कर सकते हैं.",
    "आप विषय ड्रॉपडाउन से अपनी श्रेणी चुन सकते हैं या <strong>Random</strong> बटन से नया स्वागत संदेश तुरंत जनरेट कर सकते हैं।",
    "Pick any category from the topic dropdown or tap <strong>Random</strong> to generate a fresh welcome message immediately.",
    "ٹاپک ڈراپ ڈاؤن سے کیٹیگری منتخب کریں یا <strong>Random</strong> بٹن سے نیا پیغام تیار کریں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ आप फ़ॉर्म डिटेल्स फ़िल करके <strong>Generate Contact Form</strong> बटन पर टैप कर सकते हैं.",
    "कार्यप्रवाह 1.1 के अनुसार आप फ़ॉर्म विवरण भरकर <strong>Generate Contact Form</strong> बटन पर टैप कर सकते हैं।",
    "Following workflow 1.1, fill in your website details and tap <strong>Generate Contact Form</strong>.",
    "ورک فلو 1.1 کے مطابق تفصیلات درج کریں اور <strong>Generate Contact Form</strong> بٹن دبائیں۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ सर्कुलर प्रोग्रेस 100% होते ही राइट पैनल में लाइव फ़ॉर्म प्रीव्यू दिखता है और <strong>Code</strong> टैब से HTML/CSS कोड कॉपी किया जा सकता है.",
    "कार्यप्रवाह 1.2 के अनुसार सर्कुलर प्रगति 100% होते ही दाएँ पैनल में लाइव फ़ॉर्म प्रीव्यू दिखाई देता है और <strong>Code</strong> टैब से HTML/CSS कोड कॉपी किया जा सकता है।",
    "Following workflow 1.2, once the circular counter hits 100%, the live preview renders immediately and the <strong>Code</strong> tab lets you copy the full HTML and CSS.",
    "ورک فلو 1.2 کے مطابق 100 فیصد مکمل ہوتے ہی لائیو فارم اور <strong>Code</strong> ٹیب تیار ہو جاتا ہے۔"
  ],
  [
    "<strong>100 टॉपिक वेलकम जेनरेटर:</strong> अलग-अलग निशेस के लिए रेडी-मेड वेलकम डिस्क्रिप्शन्स और रैंडम जेनरेटर मिलता है.",
    "<strong>100 विषय स्वागत जनरेटर:</strong> विभिन्न श्रेणियों के लिए तैयार स्वागत विवरण और रैंडम जनरेटर मिलता है।",
    "<strong>100 Topic Welcome Generator:</strong> Includes pre-written welcome messages across 100 niches with one-tap random generation.",
    "<strong>100 ٹاپکس خوش آمدید جنریٹر:</strong> مختلف کیٹیگریز کے لیے تیار تعارفی پیغامات ملتے ہیں۔"
  ],
  [
    "<strong>कलर और डिज़ाइन स्विचर:</strong> <strong>Color</strong> और <strong>Design</strong> बटन से फ़ॉर्म के रंग, बॉर्डर्स और स्पेसिंग एक टैप में बदलते हैं.",
    "<strong>रंग और डिज़ाइन स्विचर:</strong> <strong>Color</strong> और <strong>Design</strong> बटन से फ़ॉर्म के रंग, बॉर्डर और स्पेसिंग एक टैप में बदलते हैं।",
    "<strong>Color &amp; Design Switcher:</strong> Tap <strong>Color</strong> and <strong>Design</strong> to cycle color palettes, borders, and spacing live.",
    "<strong>کلر اور ڈیزائن سوئچر:</strong> ایک کلک میں فارم کے رنگ اور انداز تبدیل کریں۔"
  ],
  [
    "<strong>कोड, फ़ुल प्रीव्यू और सेव कंट्रोल्स:</strong> कोड बॉक्स के नीचे फ़ुल प्रीव्यू, कॉपी और सेव बटन मिलते हैं.",
    "<strong>कोड, पूर्ण प्रीव्यू और सहेजें नियंत्रण:</strong> कोड बॉक्स के नीचे पूर्ण प्रीव्यू, कॉपी और सहेजें बटन मिलते हैं।",
    "<strong>Code, Full Preview &amp; Save Controls:</strong> Includes Full Preview, Copy, and Save actions right beneath the generated code.",
    "<strong>کوڈ، مکمل پریویو اور محفوظ بٹنز:</strong> کوڈ کے نیچے Full Preview، Copy اور Save بٹنز موجود ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> वेबसाइट नेम, ओनर नेम, ईमेल, फ़ोन और वेलकम मैसेज डालें.",
    "<strong>जाँच सूची 1.1:</strong> वेबसाइट नाम, स्वामी नाम, ईमेल, फ़ोन और स्वागत संदेश डालें।",
    "<strong>Checklist 1.1:</strong> Enter your website name, owner name, email, phone, and welcome message.",
    "<strong>چیک لسٹ 1.1:</strong> ویب سائٹ کا نام، ای میل، فون اور خوش آمدید پیغام درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> प्रीव्यू चेक करके कोड टैब से कॉपी करें या हिस्ट्री में सेव करें.",
    "<strong>जाँच सूची 1.2:</strong> प्रीव्यू जाँचकर कोड टैब से कॉपी करें या इतिहास में सहेजें।",
    "<strong>Checklist 1.2:</strong> Inspect the live preview, then copy from the Code tab or save to history.",
    "<strong>چیک لسٹ 1.2:</strong> پریویو دیکھ کر کوڈ کاپی کریں یا ہسٹری میں محفوظ کریں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना बैकएंड कोडिंग के आप अपनी वेबसाइट या ब्लॉगर पेज के लिए साफ़ कॉन्टैक्ट फ़ॉर्म कोड तुरंत बना सकते हैं.",
    "<strong>मुख्य लाभ:</strong> बिना बैकएंड कोडिंग के आप अपनी वेबसाइट या ब्लॉगर पृष्ठ के लिए स्वच्छ संपर्क फ़ॉर्म कोड तुरंत बना सकते हैं।",
    "<strong>Core Advantage:</strong> Generate clean, self-contained HTML and CSS contact forms in seconds with zero backend setup.",
    "<strong>بنیادی فائدہ:</strong> بغیر بیک اینڈ کوڈنگ کے صاف کانٹیکٹ فارم کوڈ فوری تیار کریں۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के saath बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Contact Form Generator PRO</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Contact Form Generator PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है।",
    "The top bar features a modern animated header with floating square particles, centering <strong>Israr Tool Zone Contact Form Generator PRO</strong> above a compact single-line subtitle designed never to wrap onto a second line on narrow screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone Contact Form Generator PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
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
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन सहज रहता है और आपका कार्य बीच में नहीं रुकta।",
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
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू se aap seedha Contact Form History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Contact Form History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Jump directly to Contact Form History, Recovery Trash Bin, or Backup Manager via the drawer menu.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Contact Form History، Recovery Trash Bin یا Backup Manager پر جائیں۔"
  ],
  [
    "<strong>UI टिप:</strong> रात mein डिज़ाइन करते waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.",
    "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।",
    "<strong>UI Tip:</strong> Keep Dark Mode On while designing at night and tap Theme (1/30) to select your preferred accent.",
    "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"
  ],
  [
    "3. Form Fields, 100 Topics, Color Palettes aur Design Presets का स्मार्ट इस्तेमाल",
    "3. Form Fields, 100 Topics, Color Palettes और Design Presets का स्मार्ट उपयोग",
    "3. Smart Use of Form Fields, 100 Topics, Color Palettes, and Design Presets",
    "3. فارم فیلڈز، 100 ٹاپکس، رنگوں اور ڈیزائن کا درست استعمال"
  ],
  [
    "अपनी वेबसाइट के हिसाब से वेलकम मैसेज और बटन टेक्स्ट चुनने से विज़िटर्स का ट्रस्ट बढ़ता है. यूनिट कन्वर्ज़न के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> aur वर्ड/कैरेक्टर काउंटिंग के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi चेक kar sakte hain.",
    "अपनी वेबसाइट के अनुसार स्वागत संदेश और बटन टेक्स्ट चुनने से आगंतुकों का विश्वास बढ़ता है। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।",
    "Tailoring welcome messages and button text to your audience builds trust — while <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> help check metrics and text lengths.",
    "اپنی ویب سائٹ کے مطابق پیغام اور بٹن منتخب کرنے سے اعتماد بڑھتا ہے، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"
  ],
  [
    "हर जेनरेटेड फ़ॉर्म में फ़ुल नेम, ईमेल, ऑप्शनल फ़ोन और मैसेज फ़ील्ड्स के साथ नीचे ओनर डिटेल्स और लिंक दिया जाता है.",
    "प्रत्येक जनरेट किए गए फ़ॉर्म में पूरा नाम, ईमेल, वैकल्पिक फ़ोन और संदेश फ़ील्ड के साथ नीचे स्वामी विवरण और लिंक दिया जाता है।",
    "Every generated form includes name, email, optional phone, and message fields along with contact details below.",
    "ہر تیار شدہ فارم میں نام، ای میل، فون اور پیغام کے ساتھ تفصیلات شامل ہوتی ہیں۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ आप <strong>Color</strong> और <strong>Design</strong> बटन से फ़ॉर्म के विज़ुअल स्टाइल को एक क्लिक में बदल सकते हैं.",
    "कार्यप्रवाह 3.1 के अनुसार आप <strong>Color</strong> और <strong>Design</strong> बटन से फ़ॉर्म की दृश्य शैली को एक क्लिक में बदल सकते हैं।",
    "Following workflow 3.1, click <strong>Color</strong> and <strong>Design</strong> to switch form colors and layout styles effortlessly.",
    "ورک فلو 3.1 کے مطابق <strong>Color</strong> اور <strong>Design</strong> بٹنز سے انداز بدلیں۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ <strong>Save</strong> बटन या जेनरेट करने पर आपका फ़ॉर्म <strong>Contact Form History</strong> में सेव हो जाता है.",
    "कार्यप्रवाह 3.2 के अनुसार <strong>Save</strong> बटन या जनरेट करने पर आपका फ़ॉर्म <strong>Contact Form History</strong> में सहेजा जाता है।",
    "Following workflow 3.2, generating or tapping <strong>Save</strong> stores your form inside <strong>Contact Form History</strong> for quick reuse.",
    "ورک فلو 3.2 کے مطابق تیار شدہ فارم <strong>Contact Form History</strong> میں محفوظ ہو جاتا ہے۔"
  ],
  [
    "<strong>ब्लॉगर और वेबसाइट रेडी कोड:</strong> जेनरेटेड HTML + CSS कोड को ब्लॉगर पेज या कस्टम साइट में आसानी से पेस्ट करें.",
    "<strong>ब्लॉगर और वेबसाइट तैयार कोड:</strong> जनरेट किए गए HTML + CSS कोड को ब्लॉगर पृष्ठ या कस्टम साइट में सरलता से पेस्ट करें।",
    "<strong>Blogger &amp; Website Ready Code:</strong> Paste the generated HTML and CSS block directly into a Blogger page or custom site.",
    "<strong>بلاگر اور ویب سائٹ کے لیے تیار کوڈ:</strong> تیار شدہ HTML اور CSS کوڈ آسانی سے پیسٹ کریں۔"
  ],
  [
    "<strong>लाइव प्रीव्यू और फ़ुल प्रीव्यू:</strong> पहले लाइव प्रीव्यू देखें और ज़रूरत पड़ने पर फ़ुल प्रीव्यू में ओपन करें.",
    "<strong>लाइव प्रीव्यू और पूर्ण प्रीव्यू:</strong> पहले लाइव प्रीव्यू देखें और आवश्यकता होने पर पूर्ण प्रीव्यू में खोलें।",
    "<strong>Live Preview &amp; Full Preview:</strong> Check the form in the live preview pane or expand it in Full Preview.",
    "<strong>لائیو اور مکمل پریویو:</strong> فارم کا لائیو اور مکمل منظر دیکھیں۔"
  ],
  [
    "<strong>वन-टैप हिस्ट्री रीलोड:</strong> किसी भी सेव्ड फ़ॉर्म कार्ड पर क्लिक करके वैल्यूज़ वापस एडिटर में लोड करें.",
    "<strong>वन-टैप इतिहास रीलोड:</strong> किसी भी सहेजे गए फ़ॉर्म कार्ड पर क्लिक करके मान पुनः एडिटर में लोड करें।",
    "<strong>One-Tap History Reload:</strong> Tap any saved history card to reload its settings back into the form builder.",
    "<strong>ایک کلک میں ہسٹری لوڈ:</strong> کسی بھی محفوظ فارم پر کلک کر کے دوبارہ ایڈٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> अपना वैलिड कॉन्टैक्ट ईमेल और फ़ोन नंबर सही फ़ॉर्मेट में फ़िल करें.",
    "<strong>जाँच सूची 3.1:</strong> अपना मान्य संपर्क ईमेल और फ़ोन नंबर सही प्रारूप में भरें।",
    "<strong>Checklist 3.1:</strong> Verify your contact email, phone number, and submit button label before generating.",
    "<strong>چیک لسٹ 3.1:</strong> ای میل، فون نمبر اور بٹن ٹیکسٹ درست درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> कोड कॉपी करके अपने पेज में पेस्ट और पब्लिश करें.",
    "<strong>जाँच सूची 3.2:</strong> कोड कॉपी करके अपने पृष्ठ में पेस्ट और प्रकाशित करें।",
    "<strong>Checklist 3.2:</strong> Copy the generated code, paste it into your Contact page, and publish.",
    "<strong>چیک لسٹ 3.2:</strong> کوڈ کاپی کر کے اپنے صفحے میں پیسٹ اور شائع کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> पब्लिश करने के बाद एक टेस्ट मैसेज भेज कर चेक करें कि फ़ॉर्म सबमिशन सही काम कर रहा है या नहीं.",
    "<strong>सर्वोत्तम अभ्यास:</strong> प्रकाशित करने के बाद एक परीक्षण संदेश भेजकर जाँचें कि फ़ॉर्म सबमिशन सही कार्य कर रहा है या नहीं।",
    "<strong>Best Practice:</strong> Submit a quick test entry after publishing to confirm messages arrive as expected.",
    "<strong>بہترین طریقہ:</strong> شائع کرنے کے بعد ٹیسٹ میسج بھیج کر فارم چیک ضرور کریں۔"
  ],
  [
    "4. Contact Form History, नेटिव शेयर, 30-दिन रिकवरी aur कस्टम बैकअप",
    "4. Contact Form History, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप",
    "4. Contact Form History, Native Share, 30-Day Recovery, and Custom Backup",
    "4. Contact Form History، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"
  ],
  [
    "नीचे <strong>Contact Form History</strong> बॉक्स mein aapke saved forms (200 latest entries tak) show hote hain. हर कार्ड par <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> aur <strong>Delete</strong> बटन milte hain. लाइव HTML प्रीव्यू ke liye <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> bhi एक्सप्लोर kar sakte hain.",
    "नीचे <strong>Contact Form History</strong> बॉक्स में आपके सहेजे गए फ़ॉर्म (200 नवीनतम प्रविष्टियों तक) दिखाई देते हैं। प्रत्येक कार्ड पर <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।",
    "Below sits <strong>Contact Form History</strong> storing up to 200 saved forms with <strong>Preview</strong>, <strong>Code Copy</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.",
    "نیچے <strong>Contact Form History</strong> باکس میں محفوظ فارمز کے ساتھ <strong>Preview</strong>، <strong>Code Copy</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"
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
    "वर्कफ़्लो 4.2 ke मुताबिक़ Backup Manager mein ek <strong>Backup File Name (.json)</strong> बॉक्स diya gaya hai jisme डिफ़ॉल्ट नाम पहले se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Contact Form History बॉक्स ka JSON बैकअप save aur restore kar sakte hain.",
    "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने Contact Form History बॉक्स का JSON बैकअप सहेज और पुनर्स्थापित कर सकते हैं।",
    "Following workflow 4.2, Backup Manager provides an editable <strong>Backup File Name (.json)</strong> box prefilled with a default name so you can save and restore your Contact Form History under any filename you choose.",
    "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے اور آپ اپنی مرضی کا نام لکھ کر صرف Contact Form History باکس کا JSON بیک اپ محفوظ کر سکتے ہیں۔"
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
    "<strong>कस्टम फ़ाइलनेम JSON बैकअप:</strong> Apni marzi ka file name dekar sirf Contact Form History records ka clean JSON backup export aur import karein.",
    "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Contact Form History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।",
    "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Contact Form History using your own custom filename.",
    "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Contact Form History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ज़रूरी contact form हिस्ट्री ka JSON backup apne custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण संपर्क फ़ॉर्म इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 4.1:</strong> Download JSON backups of important contact form history using a custom filename.",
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
    "वर्कफ़्लो 6.2 ke मुताबिक़ ant mein <strong>Contact Form Generator PRO</strong> har creator, blogger aur student ke liye ek bharosemand tool hai. Apna form generate karein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Contact Form Generator PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपना फ़ॉर्म जनरेट करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।",
    "Following workflow 6.2, <strong>Contact Form Generator PRO</strong> is a dependable utility for creators, bloggers, and students — and you can explore more tools anytime at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Contact Form Generator PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"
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
    "<strong>ऑल-इन-वन Contact Form सूट:</strong> 100 टॉपिक्स, कलर और डिज़ाइन प्रीसेट्स, लाइव प्रीव्यू, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी aur कस्टम JSON बैकअप ek hi file mein.",
    "<strong>ऑल-इन-वन Contact Form सूट:</strong> 100 विषय, रंग और डिज़ाइन प्रीसेट, लाइव प्रीव्यू, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Contact Form Suite:</strong> 100 topics, color and design presets, live preview, 200-record history, 30-day recovery, and custom JSON backup in one file.",
    "<strong>آل ان ون Contact Form سوٹ:</strong> 100 ٹاپکس، رنگ اور ڈیزائن، لائیو پریویو، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> अपना वैलिड कॉन्टैक्ट ईमेल और फ़ोन नंबर सही फ़ॉर्मेट में फ़िल करें.",
    "<strong>जाँच सूची 6.1:</strong> अपना मान्य संपर्क ईमेल और फ़ोन नंबर सही प्रारूप में भरें।",
    "<strong>Checklist 6.1:</strong> Verify your contact email, phone number, and submit button label before generating.",
    "<strong>چیک لسٹ 6.1:</strong> ای میل، فون نمبر اور بٹن ٹیکسٹ درست درج کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> ज़रूरी contact form हिस्ट्री ka JSON backup custom file name se download karke surakshit rakhein.",
    "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण संपर्क फ़ॉर्म इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।",
    "<strong>Checklist 6.2:</strong> Download JSON backups of important contact form history using a custom filename.",
    "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> पब्लिश करने के बाद एक टेस्ट मैसेज भेज कर चेक करें कि फ़ॉर्म सबमिशन सही काम कर रहा है या नहीं.",
    "<strong>अंतिम नोट:</strong> प्रकाशित करने के बाद एक परीक्षण संदेश भेजकर जाँचें कि फ़ॉर्म सबमिशन सही कार्य कर रहा है या नहीं।",
    "<strong>Final Note:</strong> Submit a quick test entry after publishing to confirm messages arrive as expected.",
    "<strong>حتمی نوٹ:</strong> شائع کرنے کے بعد ٹیسٹ میسج بھیج کر فارم چیک ضرور کریں۔"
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
      try { return JSON.parse(localStorage.getItem("israr_contactform_history_v2") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_contactform_history_v2", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_contactform_recovery_v3") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_contactform_recovery_v3", JSON.stringify(arr || [])); } catch (e) {}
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
          alert(toRest.length + " marked items restored to Contact Form History!");
          return;
        }
        var total = recArr.length;
        writeHistSafe(recArr.concat(histArr));
        writeRecSafe([]);
        markMode = false;
        renderRecList();
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
        alert("All " + total + " items restored to Contact Form History!");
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
          a.download = "contactform_recovered_" + fid + ".html";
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
      var defName = "IsrarToolZone_ContactFormGenerator_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Contact Form History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_ContactFormGenerator_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Contact Form Generator PRO",
          backupType: "Contact Form History",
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
            alert("Contact Form History backup successfully imported and restored!");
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


/* THEME-MATCHED DROPDOWN ENHANCER (#engine, #countrySelect, #categorySelect) */
(function initThemeMatchedDropdowns() {
  var ids = ["engine", "countrySelect", "categorySelect", "adsCountrySelect", "adsTrafficSelect"];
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


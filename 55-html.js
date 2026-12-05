/* =====================================================================
   Israr Tool Zone Advance HTML Viewer PRO - JavaScript
   ===================================================================== */

(function() {
  var toolTitle = "Israr Tool Zone Advance HTML Viewer PRO – Free Live Code Tool";
  var toolDesc = "Israr Tool Zone Advance HTML Viewer PRO - Best html viewer, advance html viewer, live html viewer, html code viewer, free html preview perfect pill fixed - www.technoisrar.in";
  var toolIcon = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjz7TRgKRNUTZ7erfa7GjlBRWGFPhBMW6OZJnyBDKDpYbphEyAdDMcJ0vpImLlHvhBWbWMeWepqCFD2MufJTsYSK5nmZXsLimSOmKxot6iBdjxLmgCiCtRkd7RdOFfPHEAteKTNA9519NqYshn4Rb0bVLKau6Qdxuav39UHC12TStWhlh1Vm8pBeAiNhyphenhyphenA/s500/107123.jpg";
  var toolKeywords = "Israr Tool Zone Advance HTML Viewer, advance html viewer, html viewer, live html viewer, html code viewer, free html tester, html preview online";
  var toolUrl = window.location.href;
  document.title = toolTitle;
  function setMeta(name, content, isProperty) {
    var attr = isProperty ? 'property' : 'name';
    var el = document.querySelector('meta[' + attr + '="' + name + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  }
  setMeta('description', toolDesc, false);
  setMeta('keywords', toolKeywords, false);
  setMeta('author', 'Israr Tool Zone', false);
  setMeta('robots', 'index, follow', false);
  setMeta('og:title', toolTitle, true);
  setMeta('og:description', toolDesc, true);
  setMeta('og:image', toolIcon, true);
  setMeta('og:image:width', '1200', true);
  setMeta('og:image:height', '630', true);
  setMeta('og:site_name', 'Israr Tool Zone', true);
  setMeta('og:type', 'website', true);
  setMeta('og:url', toolUrl, true);
  setMeta('twitter:card', 'summary_large_image', false);
  setMeta('twitter:title', toolTitle, false);
  setMeta('twitter:description', toolDesc, false);
  setMeta('twitter:image', toolIcon, false);
  setMeta('application-name', 'Advance HTML Viewer PRO', false);
  setMeta('theme-color', '#0a0a1a', false);
  function setFavicon() {
    try {
      var head = document.head;
      head.querySelectorAll("link[rel*='icon'], link[rel='apple-touch-icon']").forEach(function(e) { e.remove(); });
      ["16","32","48","96","180","192","512"].forEach(function(s) {
        var l = document.createElement('link');
        l.rel = (s == "180" ? "apple-touch-icon" : "icon");
        l.href = toolIcon.replace("/s500/", "/s" + s + "/");
        l.setAttribute("sizes", s + "x" + s);
        head.appendChild(l);
      });
    } catch (e) {}
  }
  setFavicon();
  setTimeout(setFavicon, 1000);
  setTimeout(setFavicon, 2500);
})();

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
      document.body.classList.add("light-mode"); try { if (window.__htmlViewerEditor) window.__htmlViewerEditor.setOption("theme", "eclipse"); } catch (e) {}
      ["--bg","--panel-bg","--card-bg","--btn-bg","--header-bg","--footer-bg","--accent","--border"].forEach(function(v) { document.documentElement.style.removeProperty(v); });
      return;
    }
    document.body.classList.remove("light-mode"); try { if (window.__htmlViewerEditor) window.__htmlViewerEditor.setOption("theme", "dracula"); } catch (e) {}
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

/* 4. ADVANCE HTML VIEWER PRO CORE LOGIC (PRESERVED EXACTLY AS ORIGINAL) */
(function initAdvanceHtmlViewerTool() {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAdvanceHtmlViewerTool);
    return;
  }

  var editorTab = document.getElementById("tab1");
  var resultTab = document.getElementById("tab2");
  var editorContainer = document.getElementById("editor-container");
  var resultContainer = document.getElementById("result-container");
  var resultFrame = document.getElementById("result-frame");
  var urlInput = document.getElementById("url-input");
  var fetchBtn = document.getElementById("fetch-btn");
  var searchInput = document.getElementById("search-input");
  var matchCountEl = document.getElementById("match-count");
  var prevBtn = document.getElementById("prev-match-btn");
  var nextBtn = document.getElementById("next-match-btn");
  var panelTitle = document.getElementById("panelTitle");

  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  var markers = [];
  var curIdx = -1;
  var activeMark = null;
  var lastClearedCode = "";
  var progressInterval = null;

  var history = [];
  var recoveryTrash = [];

  try {
    var savedHist = localStorage.getItem("israr_htmlviewer_history");
    if (savedHist) history = JSON.parse(savedHist);
    var savedTrash = localStorage.getItem("israr_htmlviewer_recovery");
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash);
  } catch (e) {
    history = [];
    recoveryTrash = [];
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

  function debounce(fn, d) {
    var t;
    return function() {
      var ctx = this, args = arguments;
      clearTimeout(t);
      t = setTimeout(function() { fn.apply(ctx, args); }, d);
    };
  }

  var isDarkNow = !document.body.classList.contains("light-mode");
  var rawTextarea = document.getElementById("code-editor");
  var editor = null;
  if (typeof CodeMirror !== "undefined" && rawTextarea) {
    try {
      editor = CodeMirror.fromTextArea(rawTextarea, {
        mode: "htmlmixed",
        theme: isDarkNow ? "dracula" : "eclipse",
        lineNumbers: true,
        autoCloseTags: true,
        lineWrapping: true
      });
    } catch (cmErr) {
      editor = null;
    }
  }
  if (!editor) {
    var fallbackUndo = [];
    var fallbackRedo = [];
    if (rawTextarea) {
      rawTextarea.style.display = "block";
      rawTextarea.style.width = "100%";
      rawTextarea.style.height = "465px";
      rawTextarea.style.border = "0";
      rawTextarea.style.padding = "12px";
      rawTextarea.style.resize = "none";
      rawTextarea.style.background = "transparent";
      rawTextarea.style.color = "#f8f8f2";
      rawTextarea.style.fontFamily = "Consolas, 'Courier New', monospace";
      rawTextarea.style.fontSize = "12.5px";
      rawTextarea.style.lineHeight = "1.55";
      rawTextarea.addEventListener("input", function() {
        fallbackUndo.push(rawTextarea.value);
        if (typeof updatePreview === "function") updatePreview();
      });
    }
    editor = {
      getValue: function() { return rawTextarea ? rawTextarea.value : ""; },
      setValue: function(v) {
        if (rawTextarea) {
          fallbackUndo.push(rawTextarea.value);
          rawTextarea.value = String(v || "");
          if (typeof updatePreview === "function") updatePreview();
        }
      },
      replaceSelection: function(v) {
        if (!rawTextarea) return;
        fallbackUndo.push(rawTextarea.value);
        var s = rawTextarea.selectionStart || 0;
        var e = rawTextarea.selectionEnd || 0;
        var cur = rawTextarea.value;
        rawTextarea.value = cur.slice(0, s) + String(v || "") + cur.slice(e);
        if (typeof updatePreview === "function") updatePreview();
      },
      focus: function() { if (rawTextarea) rawTextarea.focus(); },
      refresh: function() {},
      setOption: function() {},
      getAllMarks: function() { return []; },
      getSearchCursor: function() { return { findNext: function() { return false; } }; },
      markText: function() { return { clear: function() {}, find: function() { return null; } }; },
      scrollIntoView: function() {},
      undo: function() {
        if (fallbackUndo.length > 1 && rawTextarea) {
          fallbackRedo.push(rawTextarea.value);
          fallbackUndo.pop();
          rawTextarea.value = fallbackUndo[fallbackUndo.length - 1] || "";
          if (typeof updatePreview === "function") updatePreview();
        }
      },
      redo: function() {
        if (fallbackRedo.length > 0 && rawTextarea) {
          var nextVal = fallbackRedo.pop();
          fallbackUndo.push(nextVal);
          rawTextarea.value = nextVal;
          if (typeof updatePreview === "function") updatePreview();
        }
      },
      on: function() {}
    };
  }
  window.__htmlViewerEditor = editor;

  editor.setValue(
    "<!DOCTYPE html>\n" +
    "<html>\n" +
    "<head>\n" +
    "    <title>Welcome to Israr Tool Zone!</title>\n" +
    "    <style>\n" +
    "      body { font-family: sans-serif; background: #f0f0f0; color: #333; padding: 2em; text-align: center; }\n" +
    "      h1 { color: #3882F6; }\n" +
    "    </style>\n" +
    "</head>\n" +
    "<body>\n" +
    "    <h1>⚡ Advance Live HTML Viewer ⚡</h1>\n" +
    "    <p>Write your code here and see the live result instantly!</p>\n" +
    "</body>\n" +
    "</html>"
  );

  function updatePreview() {
    try {
      resultFrame.srcdoc = editor.getValue();
    } catch (e) {}
  }

  editor.on("change", debounce(function() {
    updatePreview();
    var val = editor.getValue().trim();
    if (val && val.length > 20) {
      saveHist(val, val.split(/\s+/).filter(Boolean).length, val.length, "Editor", false);
    }
  }, 300));

  function showE() {
    editorContainer.style.display = "flex";
    resultContainer.style.display = "none";
    editorTab.classList.add("active");
    resultTab.classList.remove("active");
    panelTitle.innerHTML = '<i class="fas fa-code"></i> HTML Editor';
    setTimeout(function() { editor.refresh(); }, 50);
  }

  function showR() {
    editorContainer.style.display = "none";
    resultContainer.style.display = "flex";
    resultTab.classList.add("active");
    editorTab.classList.remove("active");
    panelTitle.innerHTML = '<i class="fas fa-eye"></i> Live Result';
    updatePreview();
  }

  editorTab.addEventListener("click", showE);
  resultTab.addEventListener("click", showR);

  function fetchOneWithTimeout(endpoint, ms) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var timer = setTimeout(function() {
        if (!done) {
          done = true;
          reject(new Error("timeout"));
        }
      }, ms || 5000);
      fetch(endpoint)
        .then(function(res) {
          if (!res.ok) throw new Error("status " + res.status);
          return res.text();
        })
        .then(function(txt) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            if (txt && txt.trim().length > 20) resolve(txt);
            else reject(new Error("empty"));
          }
        })
        .catch(function(err) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            reject(err);
          }
        });
    });
  }

  function extractHtmlPayload(rawText) {
    var s = String(rawText || "");
    var trimmed = s.trim();
    if (!trimmed || trimmed.length < 30 || trimmed.indexOf("URL Source:") !== -1) return "";
    if (trimmed.charAt(0) === "{") {
      try {
        var parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed.contents === "string" && parsed.contents.trim().length > 30) {
          return parsed.contents;
        }
      } catch (e) {}
    }
    return s;
  }

  function fetchRawHtmlEndpoint(endpoint, ms) {
    return new Promise(function(resolve, reject) {
      var done = false;
      var ctrl = (typeof AbortController !== "undefined") ? new AbortController() : null;
      var timer = setTimeout(function() {
        if (!done) {
          done = true;
          if (ctrl) { try { ctrl.abort(); } catch (e) {} }
          reject(new Error("timeout"));
        }
      }, ms || 3500);

      var opts = ctrl ? { signal: ctrl.signal } : {};
      fetch(endpoint, opts)
        .then(function(res) {
          if (!res.ok) throw new Error("status " + res.status);
          return res.text();
        })
        .then(function(txt) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            var extracted = extractHtmlPayload(txt);
            if (extracted) resolve(extracted);
            else reject(new Error("not full html"));
          }
        })
        .catch(function(err) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            reject(err);
          }
        });
    });
  }

  async function fetchWithFallbacks(targetUrl) {
    var parsedUrl;
    try {
      parsedUrl = new URL(targetUrl);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new Error("Only HTTP and HTTPS website URLs are supported.");
      }
    } catch (validationError) {
      throw new Error("Please enter a valid website URL, including its domain.");
    }

    var safeUrl = parsedUrl.href;
    var enc = encodeURIComponent(safeUrl);
    /* Public free CORS relays are best-effort services. Race them so the
       first healthy response wins instead of waiting for one proxy at a time. */
    var endpoints = [
      "https://proxy.cors.dev/" + safeUrl,
      "https://api.allorigins.win/raw?url=" + enc,
      "https://api.codetabs.com/v1/proxy?quest=" + enc,
      "https://corsproxy.io/?url=" + enc,
      "https://corsproxy.io/?" + enc,
      "https://cors.isomorphic-git.org/" + safeUrl,
      "https://cors.eu.org/" + safeUrl,
      "https://api.allorigins.win/get?url=" + enc
    ];

    var attempts = endpoints.map(function(endpoint) {
      return fetchRawHtmlEndpoint(endpoint, 15000);
    });

    try {
      return await Promise.any(attempts);
    } catch (e) {
      throw new Error("All free proxy services were unavailable, or the website blocked proxy access. Try again later or use another public URL.");
    }
  }

  fetchBtn.addEventListener("click", async function() {
    var url = urlInput.value.trim();
    if (!url) {
      alert("Please enter a website URL first.");
      return;
    }
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }
    try {
      var checkedUrl = new URL(url);
      if (!/^https?:$/.test(checkedUrl.protocol) || !checkedUrl.hostname.includes(".")) {
        throw new Error("invalid");
      }
      url = checkedUrl.href;
    } catch (urlError) {
      alert("Please enter a valid website URL, for example https://example.com");
      return;
    }

    fetchBtn.disabled = true;
    fetchBtn.innerHTML = '<div class="loader-cont"><div class="loader"></div><span class="loader-num">1</span></div><span>Fetching...</span>';
    var p = 1;
    var ln = fetchBtn.querySelector(".loader-num");
    if (progressInterval) clearInterval(progressInterval);
    progressInterval = setInterval(function() {
      if (p < 99) {
        p += 1;
        if (ln) ln.textContent = p;
      } else {
        clearInterval(progressInterval);
        progressInterval = null;
      }
    }, 24);

    try {
      var htmlFetched = await fetchWithFallbacks(url);
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      if (ln) ln.textContent = "99";
      fetchBtn.innerHTML = '<i class="fas fa-download"></i> Fetch';
      fetchBtn.disabled = false;
      editor.setValue(htmlFetched);
      showE();
      saveHist(htmlFetched, htmlFetched.split(/\s+/).filter(Boolean).length, htmlFetched.length, url, true);
      addUserActivity("Fetch HTML URL", url, url);
    } catch (e) {
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      fetchBtn.innerHTML = '<i class="fas fa-download"></i> Fetch';
      fetchBtn.disabled = false;
      alert((e && e.message) ? e.message : "Could not fetch this website. The website may block public proxies; please try again.");
    }
  });

  urlInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") fetchBtn.click();
  });

  function performSearch() {
    editor.getAllMarks().forEach(function(m) { m.clear(); });
    activeMark = null;
    markers = [];
    curIdx = -1;
    var q = searchInput.value;
    if (!q) {
      matchCountEl.textContent = "0 matches";
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }
    var cur = editor.getSearchCursor(q, 0, { caseFold: true });
    while (cur.findNext()) {
      markers.push(editor.markText(cur.from(), cur.to(), { className: "cm-matchhighlight" }));
    }
    matchCountEl.textContent = markers.length + " matches";
    var has = markers.length > 0;
    prevBtn.disabled = !has;
    nextBtn.disabled = !has;
    if (has) nav(0);
  }

  function nav(i) {
    if (activeMark) activeMark.clear();
    curIdx = i;
    var pos = markers[curIdx].find();
    if (pos) {
      activeMark = editor.markText(pos.from, pos.to, { className: "cm-active-match" });
      editor.scrollIntoView(pos.from, 50);
    }
  }

  searchInput.addEventListener("input", debounce(performSearch, 300));
  nextBtn.addEventListener("click", function() { if (markers.length > 0) nav((curIdx + 1) % markers.length); });
  prevBtn.addEventListener("click", function() { if (markers.length > 0) nav((curIdx - 1 + markers.length) % markers.length); });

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

  /* URL INPUT 4 BUTTONS: Clear, Redo, Undo, Copy */
  var urlUndoStack = [urlInput ? urlInput.value : ""];
  var urlRedoStack = [];
  var urlTrackTimer = null;

  function pushUrlSnapshot(val) {
    var v = String(val || "");
    if (urlUndoStack[urlUndoStack.length - 1] !== v) {
      urlUndoStack.push(v);
      if (urlUndoStack.length > 50) urlUndoStack.shift();
      urlRedoStack = [];
    }
  }

  if (urlInput) {
    urlInput.addEventListener("input", function() {
      clearTimeout(urlTrackTimer);
      urlTrackTimer = setTimeout(function() {
        pushUrlSnapshot(urlInput.value);
      }, 200);
    });
  }

  var urlClearBtn = document.getElementById("url-clear-btn");
  var urlRedoBtn = document.getElementById("url-redo-btn");
  var urlUndoBtn = document.getElementById("url-undo-btn");
    var urlPasteBtn = document.getElementById("url-paste-btn");

  function applyPastedUrlValue(txt) {
    if (!urlInput) return;
    pushUrlSnapshot(urlInput.value);
    urlInput.value = String(txt || "").trim();
    pushUrlSnapshot(urlInput.value);
    urlInput.focus();
  }

  if (urlClearBtn) {
    urlClearBtn.addEventListener("click", function() {
      if (!urlInput) return;
      if (urlInput.value !== "") {
        pushUrlSnapshot(urlInput.value);
        urlInput.value = "";
        pushUrlSnapshot("");
      }
      urlInput.focus();
    });
  }

  if (urlUndoBtn) {
    urlUndoBtn.addEventListener("click", function() {
      if (!urlInput) return;
      if (urlUndoStack.length > 1) {
        var currentVal = urlUndoStack.pop();
        urlRedoStack.push(currentVal);
        urlInput.value = urlUndoStack[urlUndoStack.length - 1] || "";
      }
      urlInput.focus();
    });
  }

  if (urlRedoBtn) {
    urlRedoBtn.addEventListener("click", function() {
      if (!urlInput) return;
      if (urlRedoStack.length > 0) {
        var nextVal = urlRedoStack.pop();
        urlUndoStack.push(nextVal);
        urlInput.value = nextVal;
      }
      urlInput.focus();
    });
  }

  if (urlPasteBtn) {
    urlPasteBtn.addEventListener("click", function() {
      if (!urlInput) return;
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function(t) {
          if (t != null && String(t).trim() !== "") {
            applyPastedUrlValue(t);
          } else {
            var manual = window.prompt("URL yahaan paste karein:");
            if (manual !== null) applyPastedUrlValue(manual);
          }
        }).catch(function() {
          var manual2 = window.prompt("URL yahaan paste karein:");
          if (manual2 !== null) applyPastedUrlValue(manual2);
        });
      } else {
        var manual3 = window.prompt("URL yahaan paste karein:");
        if (manual3 !== null) applyPastedUrlValue(manual3);
      }
    });
  }

  /* CODE BOX 4 BUTTONS: Copy, Download, Paste, Reset */
  document.getElementById("copy-btn").addEventListener("click", function() {
    var val = editor.getValue();
    if (!val) return;
    israrCopyText(val).then(function(ok) {
      if (ok) {
        var btn = document.getElementById("copy-btn");
        var o = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(function() { btn.innerHTML = o; }, 1600);
      }
    });
  });

  document.getElementById("download-btn").addEventListener("click", function() {
    var val = editor.getValue();
    if (!val) return;
    var a = document.createElement("a");
    var u = URL.createObjectURL(new Blob([val], { type: "text/html" }));
    a.href = u;
    a.download = "index.html";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function() { URL.revokeObjectURL(u); }, 1500);
  });

  document.getElementById("paste-btn").addEventListener("click", function() {
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function(t) {
        if (t != null) {
          editor.replaceSelection(t);
          editor.focus();
          updatePreview();
        }
      }).catch(function() {
        var manual = window.prompt("Copied code yahaan paste karein:");
        if (manual !== null) {
          editor.replaceSelection(manual);
          editor.focus();
          updatePreview();
        }
      });
    } else {
      var manual2 = window.prompt("Copied code yahaan paste karein:");
      if (manual2 !== null) {
        editor.replaceSelection(manual2);
        editor.focus();
        updatePreview();
      }
    }
  });

  var resetCodeBtn = document.getElementById("reset-code-btn");
  if (resetCodeBtn) {
    resetCodeBtn.addEventListener("click", function() {
      var curCode = editor.getValue();
      if (curCode) lastClearedCode = curCode;
      editor.setValue("");
      updatePreview();
      performSearch();
    });
  }

  var codeRedoBtn = document.getElementById("code-redo-btn");
  if (codeRedoBtn) {
    codeRedoBtn.addEventListener("click", function() {
      if (lastClearedCode) {
        editor.setValue(lastClearedCode);
        lastClearedCode = "";
        updatePreview();
        return;
      }
      if (editor && typeof editor.redo === "function") {
        editor.redo();
        if (!editor.getValue() && typeof editor.undo === "function") {
          editor.undo();
        }
        updatePreview();
      }
    });
  }

  /* FILE DROP / UPLOAD SECTION (HTML / TXT -> 1 SECOND LOAD INTO CODE BOX) */
  var dropZone = document.getElementById("htmlFileDropZone");
  var fileInput = document.getElementById("htmlFileInput");
  var dropText = document.getElementById("htmlFileDropText");

  function shortenFileLabel(name) {
    var s = String(name || "file.html");
    if (s.length <= 28) return s;
    return s.slice(0, 14) + "..." + s.slice(-10);
  }

  function loadUploadedCodeFile(file) {
    if (!file) return;
    var shortName = shortenFileLabel(file.name);
    if (dropText) {
      dropText.textContent = "Loading " + shortName + "...";
    }
    var reader = new FileReader();
    reader.onload = function(ev) {
      var content = String(ev.target && ev.target.result != null ? ev.target.result : "");
      setTimeout(function() {
        editor.setValue(content);
        showE();
        updatePreview();
        if (content.trim().length > 0) {
          saveHist(content.trim(), content.trim().split(/\s+/).filter(Boolean).length, content.trim().length, file.name, true);
        }
        addUserActivity("File Upload", file.name, "");
        if (dropText) {
          dropText.textContent = "Loaded: " + shortName + " (Select/Drop another)";
        }
      }, 650);
    };
    reader.onerror = function() {
      if (dropText) {
        dropText.textContent = "Click to Upload or Drop HTML / TXT File";
      }
      alert("File read nahi ho saki.");
    };
    reader.readAsText(file);
  }

  if (dropZone && fileInput) {
    dropZone.addEventListener("click", function(e) {
      if (e.target === fileInput) return;
      fileInput.value = "";
      fileInput.click();
    });
    dropZone.addEventListener("keydown", function(e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        fileInput.value = "";
        fileInput.click();
      }
    });
    fileInput.addEventListener("change", function(e) {
      var f = e.target && e.target.files && e.target.files[0];
      if (f) loadUploadedCodeFile(f);
    });
    ["dragenter", "dragover"].forEach(function(evtName) {
      dropZone.addEventListener(evtName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.add("drag-over");
      });
    });
    ["dragleave", "drop"].forEach(function(evtName) {
      dropZone.addEventListener(evtName, function(e) {
        e.preventDefault();
        e.stopPropagation();
        dropZone.classList.remove("drag-over");
      });
    });
    dropZone.addEventListener("drop", function(e) {
      var files = e.dataTransfer && e.dataTransfer.files;
      if (files && files[0]) loadUploadedCodeFile(files[0]);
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

  function saveHist(text, words, chars, sourceLabel, forceSave) {
    text = String(text || "");
    if (!text.trim()) return false;

    try {
      var stored = JSON.parse(localStorage.getItem("israr_htmlviewer_history") || "[]");
      if (Array.isArray(stored)) history = stored;
    } catch (e) {
      try {
        var sessionStored = JSON.parse(sessionStorage.getItem("israr_htmlviewer_history") || "[]");
        if (Array.isArray(sessionStored)) history = sessionStored;
      } catch (sessionError) {}
    }

    if (!forceSave && history.length && history[0].text === text) return true;

    var record = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      text: text,
      url: sourceLabel || "Editor",
      source: sourceLabel || "Editor",
      words: Number(words) || text.split(/\s+/).filter(Boolean).length,
      chars: Number(chars) || text.length,
      timestamp: new Date().toISOString()
    };
    history.unshift(record);
    if (history.length > 200) history = history.slice(0, 200);

    var saved = false;
    /* Large source files can exceed the browser's localStorage quota.
       Retry with fewer older records instead of silently losing the new item. */
    while (history.length && !saved) {
      try {
        localStorage.setItem("israr_htmlviewer_history", JSON.stringify(history));
        saved = true;
      } catch (storageError) {
        if (history.length > 1) history.pop();
        else break;
      }
    }
    try { sessionStorage.setItem("israr_htmlviewer_history", JSON.stringify(history)); } catch (sessionError) {}
    renderHist();
    return true;
  }

  function loadHist() {
    try {
      var storedHistory = JSON.parse(localStorage.getItem("israr_htmlviewer_history") || "[]");
      history = Array.isArray(storedHistory) ? storedHistory : [];
    } catch (e) {
      try {
        var sessionHistory = JSON.parse(sessionStorage.getItem("israr_htmlviewer_history") || "[]");
        history = Array.isArray(sessionHistory) ? sessionHistory : [];
      } catch (sessionError) { history = []; }
    }
    try { recoveryTrash = JSON.parse(localStorage.getItem("israr_htmlviewer_recovery") || "[]") || []; } catch (e) { recoveryTrash = []; }
    renderHist();
  }
  window.renderHistoryList = loadHist;

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  function renderHist() {
    historyList.innerHTML = "";
    historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch.value || "").toLowerCase().trim();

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
      var dateStr = new Date(item.timestamp || Date.now()).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var snippet = String(item.text || "").substring(0, 65).replace(/\n/g, " ");
      var highlightedText = highlightSearchTerm(snippet, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + '</div>' +
            '<div class="hist-time-line">' + dateStr + ' | Words: ' + item.words + ', Chars: ' + item.chars + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy-code>Code Copy</button>' +
          '<button type="button" class="h-btn" data-download-code>Download</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        editor.setValue(item.text);
        showE();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      div.querySelector("[data-copy-code]").addEventListener("click", function(e) {
        e.stopPropagation();
        var btn = e.currentTarget;
        israrCopyText(item.text).then(function(ok) {
          if (ok) {
            btn.textContent = "OK";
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
        var fallbackPageUrl = window.location.href;
        try { if (window.parent && window.parent !== window) fallbackPageUrl = window.parent.location.href; } catch (err) {}
        fallbackPageUrl = String(fallbackPageUrl || "").split("#")[0];

        var candidateUrl = "";
        if (item && typeof item.url === "string" && /^https?:\/\//i.test(item.url.trim())) {
          candidateUrl = item.url.trim();
        } else if (urlInput && typeof urlInput.value === "string" && /^https?:\/\//i.test(urlInput.value.trim())) {
          candidateUrl = urlInput.value.trim();
        }
        var shareUrl = candidateUrl || fallbackPageUrl;

        if (navigator.share) {
          navigator.share({
            title: document.title || "Israr Tool Zone Advance HTML Viewer PRO",
            text: "Check out this link: " + shareUrl,
            url: shareUrl
          }).catch(function(shareErr) {
            if (shareErr && shareErr.name !== "AbortError") {
              israrCopyText(shareUrl).then(function() {
                alert("Link copied: " + shareUrl);
              });
            }
          });
        } else {
          israrCopyText(shareUrl).then(function() {
            alert("Link copied: " + shareUrl);
          });
        }
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_htmlviewer_recovery", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_htmlviewer_history", JSON.stringify(history));
          renderHist();
        }
      });

      historyList.appendChild(div);
    });
    updDelAll();
  }

  historySearch.addEventListener("input", function() {
    renderHist();
  });

  if (deleteAllBtn) {
    deleteAllBtn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var curHist = [];
      try { curHist = JSON.parse(localStorage.getItem("israr_htmlviewer_history") || "[]") || []; } catch (err) { curHist = history || []; }
      if (!curHist.length && (!history || !history.length)) return;
      var countToDel = curHist.length || history.length;
      showThemedConfirm(
        "All Delete Confirm",
        "Kya aap Code History ke sabhi " + countToDel + " records ko delete karna chahte hain?",
        "OK",
        true,
        function() {
          var existingTrash = [];
          try { existingTrash = JSON.parse(localStorage.getItem("israr_htmlviewer_recovery") || "[]") || []; } catch (err) { existingTrash = recoveryTrash || []; }
          var sourceList = curHist.length ? curHist : history;
          recoveryTrash = sourceList.concat(existingTrash);
          try { localStorage.setItem("israr_htmlviewer_recovery", JSON.stringify(recoveryTrash)); } catch (err) {}
          history = [];
          try { localStorage.setItem("israr_htmlviewer_history", "[]"); } catch (err) {}
          if (historySearch) historySearch.value = "";
          renderHist();
        }
      );
    });
  }


  /* FULL SCREEN PREVIEW OPEN & CLOSE */
  var fullPreviewBtn = document.getElementById("fullPreviewBtn");
  var fullPreviewModal = document.getElementById("fullPagePreviewModal");
  var fullPreviewFrame = document.getElementById("fullPagePreviewFrame");
  var fullPreviewCloseBtn = document.getElementById("fullPreviewCloseBtn");
  var mainAppWrap = document.getElementById("mainAppContainer");

  if (fullPreviewBtn && fullPreviewModal && fullPreviewFrame) {
    fullPreviewBtn.addEventListener("click", function() {
      fullPreviewFrame.srcdoc = editor.getValue();
      if (mainAppWrap) mainAppWrap.style.display = "none";
      fullPreviewModal.classList.add("open");
    });
  }
  if (fullPreviewCloseBtn && fullPreviewModal) {
    fullPreviewCloseBtn.addEventListener("click", function() {
      fullPreviewModal.classList.remove("open");
      if (fullPreviewFrame) fullPreviewFrame.srcdoc = "";
      if (mainAppWrap) mainAppWrap.style.display = "";
      if (editor && typeof editor.refresh === "function") {
        setTimeout(function() { editor.refresh(); }, 50);
      }
    });
  }

  function decodeSharedPreviewHash() {
    var h = String(window.location.hash || "");
    var prefix = "#fullpreview=";
    var idx = h.indexOf(prefix);
    if (idx === -1) return "";
    var encoded = h.slice(idx + prefix.length).split("&")[0];
    if (!encoded) return "";
    try {
      var b64 = encoded.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var binStr = atob(b64);
      var bytes = new Uint8Array(binStr.length);
      for (var i = 0; i < binStr.length; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      return new TextDecoder().decode(bytes);
    } catch (decErr) {
      return "";
    }
  }

  function openSharedFullPreviewIfPresent() {
    var sharedHtml = decodeSharedPreviewHash();
    if (!sharedHtml) return;
    try { editor.setValue(sharedHtml); } catch (e) {}
    try { resultFrame.srcdoc = sharedHtml; } catch (e) {}
    if (fullPreviewModal && fullPreviewFrame) {
      fullPreviewFrame.srcdoc = sharedHtml;
      if (mainAppWrap) mainAppWrap.style.display = "none";
      fullPreviewModal.classList.add("open");
    }
  }

  openSharedFullPreviewIfPresent();
  window.addEventListener("hashchange", openSharedFullPreviewIfPresent);

  function updDelAll() {
    if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0;
  }

  loadHist();
})();

/* 5. COMPLETE 5-LANGUAGE ARTICLE SWITCHER (INSTANT FULL-ARTICLE SWITCHING) */
(function() {
  var ARTICLE_TRANSLATIONS = {"roman_hindi": {"langLabel": "भाषा:", "title": "इसरार टूल ज़ोन Advance HTML Viewer PRO – पूरी यूज़र गाइड (2,500+ शब्द)", "blocks": [{"type": "p", "text": "आज के तेज़ वेब डेवलपमेंट, ब्लॉगिंग और डिजिटल डिज़ाइन के दौर में HTML, CSS और JavaScript कोड स्निपेट्स को तुरंत लिखना, एडिट करना, किसी लाइव वेबसाइट का सोर्स कोड फ़ेच करना और रियल-टाइम विज़ुअल प्रीव्यू देखना रोज़ाना की ज़रूरत बन चुका है। जब आप किसी बेसिक नोटपैड या भारी डेस्कटॉप IDE में छोटा सा HTML टेम्पलेट टेस्ट करते हैं, तो बार-बार फ़ाइल सेव करके ब्राउज़र रीफ़्रेश करने में बहुत वक़्त बर्बाद होता है। इस मुश्किल को जड़ से ख़त्म करने के लिए Israr Tool Zone पर Advance HTML Viewer PRO को एक 100% फ़्री, अल्ट्रा-फ़ास्ट और क्लाइंट-साइड ब्राउज़र कोडिंग स्टूडियो के रूप में तैयार किया गया है। यहाँ आप CodeMirror सिंटैक्स हाइलाइटिंग के साथ अपना HTML कोड लिख या पेस्ट कर सकते हैं, एक टैप में Editor और Result टैब्स के बीच स्विच करके लाइव आउटपुट देख सकते हैं, और किसी भी लाइव URL का HTML कोड फ़ेच करके इंस्पेक्ट कर सकते हैं।"}, {"type": "img", "html": "<img alt=\"Israr Tool Zone Advance HTML Viewer PRO\" title=\"Israr Tool Zone Advance HTML Viewer PRO\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4PYeLobEwJzLtZT9pwrGIDlIddIsIyhtRvRNbuwHyJIJ1OzPNf4BMXbax3ARl1iQx5h__VDb-twFvy2355Hsr4DfDMTShyphenhyphenTIWQWOo6OdLM-4E4xcnnK72JC0bQTOQe3izH8CDPgMpMIVzjRiprgDzNl2z0g2IlSqRBGmFzf8hZERIf8wuVhNVGB5Njfk/s1672/107124.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />"}, {"type": "h3", "text": "1. Advance HTML Viewer PRO क्या है और लाइव सैंडबॉक्ड प्रीव्यू कैसे काम करता है?"}, {"type": "hr"}, {"type": "p", "text": "ट्रेडिशनल ऑनलाइन HTML एडिटर्स अक्सर स्लो सर्वर राउंडट्रिप्स पर डिपेंड करते हैं या उनमें सिंटैक्स हाइलाइटिंग, ऑटो-क्लोज़िंग टैग्स और मल्टी-प्रॉक्सी URL फ़ेचिंग जैसी ज़रूरी सहूलियतें नहीं होतीं। हमारा यह एडवांस्ड Advance HTML Viewer PRO पूरी तरह क्लाइंट-साइड ब्राउज़र आर्किटेक्चर पर काम करता है। इसमें प्रोफ़ेशनल CodeMirror एडिटर इंटीग्रेट किया गया है जो HTML, CSS और इनलाइन स्क्रिप्ट्स को रियल-टाइम कलर सिंटैक्स हाइलाइटिंग और लाइन नंबर्स के साथ डिस्प्ले करता है।"}, {"type": "p", "text": "वेब डेवलपर्स, ब्लॉगर टेम्पलेट डिज़ाइनर्स, स्टूडेंट्स और टीचर्स सभी के लिए यह एक कम्प्लीट ऑल-इन-वन कोडिंग वर्कस्पेस है। जैसे ही आप एडिटर में कोई बदलाव करते हैं, टूल का लाइव रेंडरिंग इंजन तुरंत सैंडबॉक्ड iframe (srcdoc) को अपडेट कर देता है। अगर आपको और भी फ़्री वेब यूटिलिटीज़ और SEO टूल्स एक्सप्लोर करने हैं, तो आप हमारी ऑफ़िशियल वेबसाइट Techno Israr पर विज़िट कर सकते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 1.1 के मुताबिक जब आप Advance HTML Viewer PRO में कोई ब्लॉगर विजेट, लैंडिंग पेज टेम्पलेट, कस्टम बटन CSS या रिस्पॉन्सिव फ़ॉर्म कोड पेस्ट करते हैं, तो फ़िक्स्ड-हाइट CodeMirror एडिटर बॉक्स कभी स्क्रीन से बाहर नहीं फैलता बल्कि अंदर स्मूथली स्क्रॉल होता है। इससे मोबाइल और डेस्कटॉप दोनों पर लेआउट बिल्कुल लॉक्ड और क्लीन रहता है।"}, {"type": "p", "text": "वर्कफ़्लो 1.2 के मुताबिक क्योंकि पूरी प्रोसेसिंग आपके अपने ब्राउज़र के अंदर होती है, इसलिए आपका कॉन्फ़िडेंशियल सोर्स कोड किसी थर्ड-पार्टी डेटाबेस पर परमानेंट स्टोर नहीं होता। आप बिना लॉगिन और बिना किसी सब्सक्रिप्शन के जितनी बार चाहें उतनी बार अपना कोड टेस्ट और डाउनलोड कर सकते हैं।"}, {"type": "li", "label": "CodeMirror सिंटैक्स हाइलाइटिंग और ऑटो-क्लोज़ टैग्स:", "text": "HTML टैग्स लिखते ही क्लोज़िंग टैग्स ऑटोमैटिकली कम्प्लीट होते हैं और कलर कोडिंग से एरर्स तुरंत पकड़ में आते हैं।"}, {"type": "li", "label": "इंस्टैंट सैंडबॉक्ड लाइव रिज़ल्ट:", "text": "Editor टैब से Result टैब पर क्लिक करते ही आपका वेबपेज असली ब्राउज़र व्यूपोर्ट में रेंडर होकर दिखता है।"}, {"type": "li", "label": "फ़िक्स्ड-हाइट स्क्रॉलेबल वर्कस्पेस:", "text": "बड़ा से बड़ा HTML कोड पेस्ट करने पर भी एडिटर बॉक्स की हाइट फ़िक्स्ड रहती है और पेज लेआउट नहीं बिगड़ती।"}, {"type": "li", "label": "चेकलिस्ट 1.1:", "text": "अपना HTML कोड एडिटर में पेस्ट करें और Result टैब पर टैप करके तुरंत विज़ुअल लेआउट वेरीफ़ाई करें।"}, {"type": "li", "label": "चेकलिस्ट 1.2:", "text": "फ़ाइनल टेस्टेड कोड को Download बटन से सीधा index.html फ़ाइल के रूप में अपने डिवाइस पर सेव करें।"}, {"type": "bq", "label": "मेन फ़ायदा:", "text": "बिना किसी सॉफ़्टवेयर इंस्टॉलेशन और बिना सर्वर डिले के CodeMirror एडिटर और लाइव iframe प्रीव्यू का इस्तेमाल करना इस टूल की सबसे बड़ी ताक़त है।"}, {"type": "h3", "text": "2. हेडर बार, एनिमेटेड स्क्वायर्स, थ्री-लाइन मेन्यू और चार VIP बटन्स"}, {"type": "hr"}, {"type": "p", "text": "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वायर एनिमेशन चलती रहती है। इसके बीच में साफ़-सुथरा टाइटल Advance HTML Viewer PRO दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है। यह सबटाइटल इस तरह डिज़ाइन की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती।"}, {"type": "p", "text": "हेडर के लेफ़्ट साइड में थ्री-लाइन मेन्यू टॉगल बटन दिया गया है। इस पर टैप करते ही एक स्मूथ स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup & Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और Techno Israr के क्लीन SVG सोशल आइकॉन्स मिलते हैं। हेडर के नीचे चार मेन एक्शन बटन्स — Theme (1/30), Dark Mode, Recovery और Backup — एक टैप में काम करते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 2.1 के मुताबिक जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सेव रहती है। इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क (Dracula एडिटर थीम) और लाइट मोड (Eclipse एडिटर थीम) के बीच स्विच करता है ताकि आप दिन और रात दोनों वक़्त आराम से कोडिंग कर सकें।"}, {"type": "p", "text": "वर्कफ़्लो 2.2 के मुताबिक मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेन्यू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन स्मूथ रहता है और आपका काम बीच में नहीं रुकता।"}, {"type": "li", "label": "सिंगल-लाइन सबटाइटल डिसिप्लिन:", "text": "कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है।"}, {"type": "li", "label": "30 VIP थीम्स + एडिटर थीम सिंक:", "text": "30 कलर पैलेट्स के साथ Dark Mode में Dracula और Light Mode में Eclipse CodeMirror थीम ऑटोमैटिकली स्विच होती है।"}, {"type": "li", "label": "इंस्टैंट ड्रॉअर और एक्शन बार:", "text": "थ्री-लाइन ड्रॉअर मेन्यू और हेडर के नीचे लगे चार VIP बटन्स बिना किसी लैग के तुरंत खुलते हैं।"}, {"type": "li", "label": "चेकलिस्ट 2.1:", "text": "दिन की रोशनी में कोडिंग करने के लिए Dark Mode Off करें ताकि Light Mode और Eclipse एडिटर थीम एक्टिव हो जाए।"}, {"type": "li", "label": "चेकलिस्ट 2.2:", "text": "थ्री-लाइन ड्रॉअर मेन्यू से आप सीधा Code History, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं।"}, {"type": "bq", "label": "UI टिप:", "text": "रात में लंबी कोडिंग के लिए Dark Mode On रखें और अपनी पसंदीदा एक्सेंट थीम चुनने के लिए Theme (1/30) बटन दबाएँ।"}, {"type": "h3", "text": "3. मल्टी-प्रॉक्सी URL HTML फ़ेचर, कोड सर्च नेविगेटर और क्विक टूलबार"}, {"type": "hr"}, {"type": "p", "text": "कई बार डेवलपर्स और ब्लॉगर्स को किसी लाइव वेबपेज का HTML स्ट्रक्चर देखना होता है, लेकिन ब्राउज़र के CORS रिस्ट्रिक्शन्स की वजह से नॉर्मल फ़ेच फ़ेल हो जाता है। Advance HTML Viewer PRO में Multi-Proxy HTML Fetcher दिया गया है जो AllOrigins, CodeTabs, ThingProxy और Corsproxy फ़ॉलबैक्स के ज़रिए किसी भी URL का HTML कोड फ़ेच करके सीधा एडिटर में लोड कर देता है। फ़ेच करते वक़्त बटन के अंदर एक सर्कुलर रिंग लोडर परसेंटेज काउंटर के साथ चलता है।"}, {"type": "p", "text": "इसके बिल्कुल नीचे एक डेडिकेटेड Code Search Navigator बार दिया गया है। जैसे ही आप सर्च बॉक्स में कोई टैग, क्लास या वर्ड लिखते हैं, पूरे एडिटर में मैचिंग कीवर्ड्स हाइलाइट हो जाते हैं, टोटल मैच काउंट दिखता है और लेफ़्ट/राइट एरो बटन्स से आप हर मैच पर जंप कर सकते हैं। साथ ही Clear, Undo, Redo, Copy, Paste और Download बटन्स एक क्लीन ग्रिड में मिलते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 3.1 के मुताबिक जब आप किसी वेबसाइट का URL डाल कर Fetch HTML दबाते हैं, तो फ़ेच किया गया कोड एडिटर में लोड होने के साथ-साथ ऑटोमैटिकली Code History में भी सेव हो जाता है।"}, {"type": "p", "text": "वर्कफ़्लो 3.2 के मुताबिक अगर आप ग़लती से Clear बटन दबा दें तो Undo बटन आपके पूरे क्लियर किए गए कोड को एक क्लिक में वापस एडिटर में ले आता है।"}, {"type": "li", "label": "4-प्रॉक्सी फ़ॉलबैक HTML फ़ेचर:", "text": "CORS बैरियर्स को पार करके किसी भी पब्लिक वेबपेज का सोर्स कोड सेकंड्स में फ़ेच करें।"}, {"type": "li", "label": "लाइव कोड सर्च और मैच जंप:", "text": "बड़ी HTML फ़ाइल्स में किसी भी टैग या ID को हाइलाइट करके prev/next बटन्स से तुरंत नेविगेट करें।"}, {"type": "li", "label": "6-बटन एडिटिंग टूलबार:", "text": "Clear, Undo, Redo, Copy, Paste और Download बटन्स से कोडिंग वर्कफ़्लो बेहद तेज़ रहता है।"}, {"type": "li", "label": "चेकलिस्ट 3.1:", "text": "URL फ़ेच करने से पहले सही वेब एड्रेस लिखें और Fetch HTML दबाकर लोडर कम्प्लीट होने दें।"}, {"type": "li", "label": "चेकलिस्ट 3.2:", "text": "बड़े HTML टेम्पलेट में किसी सेक्शन को ढूँढने के लिए Search बॉक्स और एरो नेविगेशन बटन्स का इस्तेमाल करें।"}, {"type": "bq", "label": "बेस्ट प्रैक्टिस:", "text": "किसी भी लाइव पेज का HTML फ़ेच करने के बाद उसके CSS और स्क्रिप्ट टैग्स को एडिटर में इंस्पेक्ट करके अपने प्रोजेक्ट के हिसाब से कस्टमाइज़ करें।"}, {"type": "h3", "text": "4. Code History, हाइलाइट सर्च, 30-दिन Recovery (4 बटन्स) और कस्टम Backup"}, {"type": "hr"}, {"type": "p", "text": "हर बार जब आप एडिटर में कोड लिखते या फ़ेच करते हैं, तो वह ऑटोमैटिकली नीचे मौजूद Code History बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक)। हर हिस्ट्री कार्ड पर कोड का स्निपेट प्रीव्यू, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन्स मिलते हैं: Code Copy, Download, Share और Delete। किसी भी हिस्ट्री कार्ड के टेक्स्ट पर क्लिक करने से उसका पूरा HTML कोड वापस ऊपर CodeMirror एडिटर में लोड हो जाता है।"}, {"type": "p", "text": "हिस्ट्री बॉक्स के ऊपर एक बड़ा सर्च बार और उसके बग़ल में बराबर हाइट का All Delete बटन दिया गया है। डिलीट किए गए सारे रिकॉर्ड्स Recovery Manager में चले जाते हैं जहाँ वह 30 दिनों तक सुरक्षित रहते हैं। Recovery स्क्रीन पर एक ही लाइन में चार बराबर साइज़ के बटन्स — Back, Mark, All Delete और Restore — मिलते हैं। Mark दबाने पर गोल टिक (●) का ऑप्शन आता है जिससे आप चुने हुए आइटम्स को Confirm Delete या Restore कर सकते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 4.1 के मुताबिक जब आप All Delete पर क्लिक करते हैं तो आपकी करंट थीम के कलर्स से मिलता-जुलता एक कस्टम कन्फ़र्मेशन पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सेफ़ली डिलीट होते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 4.2 के मुताबिक Backup Manager में एक Backup File Name (.json) बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर सिर्फ़ अपने Code History बॉक्स का JSON बैकअप सेव और रिस्टोर कर सकते हैं।"}, {"type": "li", "label": "स्मार्ट ग्रीन सर्च हाइलाइट:", "text": "Code History सर्च करते वक़्त हर मिलता-जुलता कीवर्ड ग्रीन हाइलाइट बैज के साथ तुरंत दिखता है।"}, {"type": "li", "label": "4-बटन Recovery कंट्रोल:", "text": "एक ही रो में Back, Mark (गोल टिक ● के साथ), All Delete (थीम्ड पॉपअप) और Restore बटन्स मिलते हैं।"}, {"type": "li", "label": "कस्टम फ़ाइलनेम JSON बैकअप:", "text": "अपनी मर्ज़ी का फ़ाइल नेम देकर सिर्फ़ Code History रिकॉर्ड्स का क्लीन JSON बैकअप एक्सपोर्ट और इम्पोर्ट करें।"}, {"type": "li", "label": "चेकलिस्ट 4.1:", "text": "ज़रूरी HTML टेम्पलेट्स का JSON बैकअप अपने कस्टम फ़ाइल नेम से डाउनलोड करके सुरक्षित रखें।"}, {"type": "li", "label": "चेकलिस्ट 4.2:", "text": "ग़लती से डिलीट हुए कोड को 30 दिनों के अंदर Recovery Manager से सिंगल या बल्क Restore करें।"}, {"type": "bq", "label": "डेटा सेफ़्टी रूल:", "text": "क्योंकि Code History ब्राउज़र के localStorage में सेव होती है, इसलिए ब्राउज़र डेटा क्लियर करने से पहले Backup बटन से अपनी JSON फ़ाइल ज़रूर सेव करें।"}, {"type": "h3", "text": "5. Related Tools कार्ड्स, सोशल आइकॉन्स, फ़ूटर और ज़ीरो राइट-साइड ड्रिफ़्ट"}, {"type": "hr"}, {"type": "p", "text": "हिस्ट्री बॉक्स के नीचे Explore More Free Tools सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं। यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन्स (Recent, Top, Ranking, Activity) और पेजिनेशन बटन्स दिए गए हैं। इससे एक ही पेज पर रहकर आप Paste Link PRO, VIP URL Shortener PRO, इमेज कम्प्रेसर्स, कैलकुलेटर्स, SEO टूल्स और कोड बिल्डर्स को आसानी से एक्सप्लोर कर सकते हैं।"}, {"type": "p", "text": "पेज के सबसे नीचे एक फ़ुल-विड्थ रिस्पॉन्सिव फ़ूटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और www.technoisrar.in के SVG सोशल आइकॉन्स और पॉलिसी लिंक्स मौजूद हैं। पूरी लेआउट में box-sizing: border-box, min-width: 0 और overflow-x: hidden लगाया गया है ताकि लंबी HTML कोड लाइन्स के बावजूद मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे।"}, {"type": "p", "text": "वर्कफ़्लो 5.1 के मुताबिक Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं।"}, {"type": "p", "text": "वर्कफ़्लो 5.2 के मुताबिक ड्रॉअर मेन्यू और फ़ूटर दोनों में एक जैसे SVG सोशल बटन्स और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं।"}, {"type": "li", "label": "लाइव Related Tools हब:", "text": "सर्च, सॉर्ट टैब्स और पेजिनेशन के साथ सारे कम्पैनियन टूल्स एक ही कार्ड ग्रिड में मिलते हैं।"}, {"type": "li", "label": "कंसिस्टेंट SVG सोशल आइकॉन्स:", "text": "हेडर मेन्यू ड्रॉअर और फ़ूटर दोनों में क्लीन वेक्टर SVG सोशल बटन्स दिए गए हैं।"}, {"type": "li", "label": "लॉक्ड रिस्पॉन्सिव अलाइनमेंट:", "text": "लंबे HTML कोड स्निपेट्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती।"}, {"type": "li", "label": "चेकलिस्ट 5.1:", "text": "मोबाइल व्यू में हर बटन ग्रिड, CodeMirror एडिटर और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइंड रहता है।"}, {"type": "li", "label": "चेकलिस्ट 5.2:", "text": "नए वेब टूल्स और अपडेट्स पाने के लिए फ़ूटर सोशल आइकॉन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें।"}, {"type": "bq", "label": "मोबाइल एक्सपीरियंस:", "text": "रिस्पॉन्सिव CSS गार्ड्स और फ़िक्स्ड एडिटर कंटेनर की वजह से छोटी से छोटी स्मार्टफ़ोन स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है।"}, {"type": "h3", "text": "6. 5-भाषा इंस्टैंट आर्टिकल स्विचर और फ़ाइनल कन्क्लूज़न"}, {"type": "hr"}, {"type": "p", "text": "इस यूज़र गाइड के बिल्कुल ऊपर एक कस्टम Language ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का ऑप्शन मिलता है: Roman, Roman Hindi, Only Hindi, English और Urdu। जैसे ही आप ड्रॉपडाउन खोलकर कोई दूसरी भाषा चुनते हैं, बिना पेज रीलोड किए पूरा गाइड तुरंत उसी भाषा में बदल जाता है और Urdu चुनते ही टेक्स्ट डायरेक्शन ऑटोमैटिकली RTL सेट हो जाती है।"}, {"type": "p", "text": "यह टूल ब्लॉगर पर डायरेक्ट स्टैंडअलोन HTML मोड में पूरी तरह कम्पैटिबल है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ूटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की तरह चलता है, जिससे हर डिवाइस पर ज़ीरो लैग और इंस्टैंट बटन रिस्पॉन्स मिलता है।"}, {"type": "p", "text": "वर्कफ़्लो 6.1 के मुताबिक आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड तुरंत उसी भाषा में अपडेट हो जाता है।"}, {"type": "p", "text": "वर्कफ़्लो 6.2 के मुताबिक अंत में Israr Tool Zone Advance HTML Viewer PRO हर वेब डेवलपर, ब्लॉगर डिज़ाइनर, स्टूडेंट और क्रिएटर के लिए एक भरोसेमंद डेली कोडिंग स्टूडियो है। अपना HTML कोड लिखें या URL से फ़ेच करें, Editor और Result टैब्स से लाइव आउटपुट देखें और अपना काम सेव या शेयर करें।"}, {"type": "li", "label": "इंस्टैंट 5-भाषा ट्रांसलेशन:", "text": "Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत स्विच करें।"}, {"type": "li", "label": "स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:", "text": "ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता है।"}, {"type": "li", "label": "ऑल-इन-वन HTML प्रोडक्टिविटी सूट:", "text": "CodeMirror एडिटर, मल्टी-प्रॉक्सी HTML फ़ेचर, 200-रिकॉर्ड कोड हिस्ट्री, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।"}, {"type": "li", "label": "चेकलिस्ट 6.1:", "text": "हमेशा अपना HTML कोड एडिट करने के बाद Result टैब पर टैप करके लाइव आउटपुट वेरीफ़ाई करें।"}, {"type": "li", "label": "चेकलिस्ट 6.2:", "text": "ज़रूरी HTML टेम्पलेट्स और स्निपेट्स का JSON बैकअप कस्टम फ़ाइल नेम के साथ एक्सपोर्ट करके सेफ़ रखें।"}, {"type": "bq", "label": "फ़ाइनल नोट:", "text": "हमेशा कोड लिखने या फ़ेच करने के बाद Result टैब पर टैप करके लाइव प्रीव्यू चेक करें और अपने इम्पोर्टेंट HTML स्निपेट्स का JSON बैकअप सेव रखें।"}]}, "only_hindi": {"langLabel": "भाषा:", "title": "इसरार टूल ज़ोन Advance HTML Viewer PRO – पूर्ण उपयोगकर्ता मार्गदर्शिका (2,500+ शब्द)", "blocks": [{"type": "p", "text": "आज के तीव्र वेब विकास, ब्लॉगिंग और डिजिटल अभिकल्पना के युग में HTML, CSS और JavaScript कोड अंशों को शीघ्र लिखना, संपादित करना, किसी सक्रिय संजाल पृष्ठ का स्रोत कोड प्राप्त करना और वास्तविक समय में दृश्य पूर्वावलोकन देखना दैनिक आवश्यकता बन चुका है। जब आप किसी सामान्य नोटपैड या भारी डेस्कटॉप IDE में लघु HTML प्रारूप का परीक्षण करते हैं, तो बार-बार संचिका सहेजकर ब्राउज़र पुनः लोड करने में अत्यधिक समय व्यतीत होता है। इस समस्या के स्थायी समाधान हेतु Israr Tool Zone पर Advance HTML Viewer PRO को एक 100% निःशुल्क, अत्यंत तीव्र और क्लाइंट-आधारित ब्राउज़र कोडिंग स्टूडियो के रूप में निर्मित किया गया है। यहाँ आप CodeMirror वाक्य-विन्यास रंगांकन के साथ अपना HTML कोड लिख या चिपका सकते हैं, एक स्पर्श में Editor और Result फलकों के मध्य परिवर्तन करके सजीव परिणाम देख सकते हैं, तथा किसी भी सक्रिय URL का HTML कोड प्राप्त करके उसका निरीक्षण कर सकते हैं।"}, {"type": "img", "html": "<img alt=\"Israr Tool Zone Advance HTML Viewer PRO\" title=\"Israr Tool Zone Advance HTML Viewer PRO\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4PYeLobEwJzLtZT9pwrGIDlIddIsIyhtRvRNbuwHyJIJ1OzPNf4BMXbax3ARl1iQx5h__VDb-twFvy2355Hsr4DfDMTShyphenhyphenTIWQWOo6OdLM-4E4xcnnK72JC0bQTOQe3izH8CDPgMpMIVzjRiprgDzNl2z0g2IlSqRBGmFzf8hZERIf8wuVhNVGB5Njfk/s1672/107124.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />"}, {"type": "h3", "text": "1. Advance HTML Viewer PRO क्या है और सजीव सैंडबॉक्ड पूर्वावलोकन कैसे कार्य करता है?"}, {"type": "hr"}, {"type": "p", "text": "पारंपरिक ऑनलाइन HTML संपादक प्रायः धीमी सर्वर प्रक्रियाओं पर निर्भर रहते हैं अथवा उनमें वाक्य-विन्यास रंगांकन, स्वतः समापन टैग्स और बहु-प्रॉक्सी URL प्राप्ति जैसी आवश्यक सुविधाएँ उपलब्ध नहीं होतीं। हमारा यह उन्नत Advance HTML Viewer PRO पूर्णतः क्लाइंट-आधारित ब्राउज़र संरचना पर कार्य करता है। इसमें व्यावसायिक CodeMirror संपादक समाहित किया गया है जो HTML, CSS और अंतर्निहित स्क्रिप्ट्स को वास्तविक समय में वर्ण रंगांकन तथा पंक्ति क्रमांक के साथ प्रदर्शित करता है।"}, {"type": "p", "text": "वेब विकासकर्ताओं, ब्लॉगर प्रारूप अभिकल्पकों, विद्यार्थियों और शिक्षकों सभी के लिए यह एक संपूर्ण सर्व-समावेशी कोडिंग कार्यक्षेत्र है। जैसे ही आप संपादक में कोई परिवर्तन करते हैं, उपकरण का सजीव प्रतिपादन तंत्र तुरंत सैंडबॉक्ड iframe (srcdoc) को अद्यतन कर देता है। यदि आपको अतिरिक्त निःशुल्क वेब उपकरण तथा SEO साधन देखने हैं, तो आप हमारे आधिकारिक संजाल स्थल Techno Israr पर पधार सकते हैं।"}, {"type": "p", "text": "कार्यप्रणाली 1.1 के अनुसार जब आप Advance HTML Viewer PRO में कोई ब्लॉगर घटक, अवतरण पृष्ठ प्रारूप, अनुकुलित बटन CSS अथवा प्रतिक्रियाशील प्रपत्र कोड चिपकाते हैं, तो स्थिर-ऊँचाई वाला CodeMirror संपादक फलक कभी प्रदर्शन क्षेत्र से बाहर नहीं फैलता अपितु भीतर सुचारु रूप से खिसकता है। इससे चलभाष और संगणक दोनों पर अभिन्यास पूर्णतः स्थिर एवं स्वच्छ रहता है।"}, {"type": "p", "text": "कार्यप्रणाली 1.2 के अनुसार चूँकि संपूर्ण संसाधन आपके अपने ब्राउज़र के भीतर संपन्न होता है, अतः आपका गोपनीय स्रोत कोड किसी तृतीय-पक्ष संग्रहालय में स्थायी रूप से संग्रहीत नहीं होता। आप बिना पंजीकरण और बिना किसी शुल्क के जितनी बार चाहें उतनी बार अपना कोड परीक्षित एवं डाउनलोड कर सकते हैं।"}, {"type": "li", "label": "CodeMirror वाक्य-विन्यास रंगांकन एवं स्वतः समापन टैग्स:", "text": "HTML टैग्स लिखते ही समापन टैग्स स्वतः पूर्ण होते हैं तथा वर्ण संकेतन से त्रुटियाँ तुरंत दृष्टिगोचर होती हैं।"}, {"type": "li", "label": "त्वरित सैंडबॉक्ड सजीव परिणाम:", "text": "Editor फलक से Result फलक पर क्लिक करते ही आपका संजाल पृष्ठ वास्तविक ब्राउज़र दृश्य क्षेत्र में प्रस्तुत होकर दिखाई देता है।"}, {"type": "li", "label": "स्थिर-ऊँचाई खिसकने योग्य कार्यक्षेत्र:", "text": "विशाल HTML कोड चिपकाने पर भी संपादक फलक की ऊँचाई अपरिवर्तित रहती है और पृष्ठ विन्यास विकृत नहीं होता।"}, {"type": "li", "label": "जाँच सूची 1.1:", "text": "अपना HTML कोड संपादक में चिपकाएँ और Result फलक पर स्पर्श करके तुरंत दृश्य विन्यास सत्यापित करें।"}, {"type": "li", "label": "जाँच सूची 1.2:", "text": "अंतिम परीक्षित कोड को Download बटन द्वारा सीधे index.html संचिका के रूप में अपने उपकरण में सहेजें।"}, {"type": "bq", "label": "मुख्य लाभ:", "text": "बिना किसी कार्यक्रम स्थापना तथा बिना सर्वर विलंब के CodeMirror संपादक एवं सजीव iframe पूर्वावलोकन का उपयोग करना इस साधन की सर्वोत्तम विशेषता है।"}, {"type": "h3", "text": "2. शीर्ष पट्टी, गतिशील वर्ग, त्रि-रेखीय सूची एवं चार VIP बटन"}, {"type": "hr"}, {"type": "p", "text": "उपकरण का शीर्ष भाग एक आधुनिक शीर्ष पट्टी के साथ रचित है जिसमें मंद तैरती वर्गाकार गतिशीलता निरंतर चलती रहती है। इसके मध्य में स्पष्ट शीर्षक Advance HTML Viewer PRO दिखाई देता है तथा ठीक नीचे लघु अक्षरों में एकल-पंक्ति उपशीर्षक रखी गई है। यह उपशीर्षक इस प्रकार निर्मित है कि लघु चलभाष पटल पर भी यह एक ही पंक्ति में रहती है और दूसरी पंक्ति में विभाजित होकर नीचे नहीं आती।"}, {"type": "p", "text": "शीर्ष पट्टी के वाम भाग में त्रि-रेखीय सूची विकल्प बटन प्रदान किया गया है। इस पर स्पर्श करते ही एक सुचारु पार्श्व दराज खुलती है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup & Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us तथा Techno Israr के स्वच्छ SVG सामाजिक चिह्न उपलब्ध हैं। शीर्ष पट्टी के नीचे चार प्रमुख क्रिया बटन — Theme (1/30), Dark Mode, Recovery और Backup — एक स्पर्श में कार्य करते हैं।"}, {"type": "p", "text": "कार्यप्रणाली 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विविध वर्ण संयोजन क्रमशः बदलते हैं तथा आपकी पसंद ब्राउज़र संग्रह में सुरक्षित रहती है। इसी प्रकार Dark Mode बटन संपूर्ण दृश्य पटल को गहरे (Dracula संपादक थीम) एवं प्रकाशमान मोड (Eclipse संपादक थीम) के मध्य परिवर्तित करता है ताकि आप दिन एवं रात्रि दोनों समय सुविधापूर्वक कोडिंग कर सकें।"}, {"type": "p", "text": "कार्यप्रणाली 2.2 के अनुसार चलभाष अथवा ब्राउज़र का पश्च बटन दबाने पर यदि सूची दराज या Recovery/Backup पृष्ठ खुला हो तो साधन आपको सीधे मुख्य पृष्ठ पर पुनः ले आता है। इससे संचालन सहज रहता है और आपका कार्य मध्य में बाधित नहीं होता।"}, {"type": "li", "label": "एकल-पंक्ति उपशीर्षक अनुशासन:", "text": "सुगठित अक्षर विन्यास एवं अतिप्रवाह नियंत्रण के कारण शीर्षक की उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहती है।"}, {"type": "li", "label": "30 VIP थीम्स + संपादक थीम समन्वय:", "text": "30 वर्ण संयोजनों के साथ Dark Mode में Dracula तथा Light Mode में Eclipse CodeMirror थीम स्वतः सक्रिय होती है।"}, {"type": "li", "label": "त्वरित दराज एवं क्रिया पट्टी:", "text": "त्रि-रेखीय दराज सूची एवं शीर्षक के नीचे स्थित चारों VIP बटन बिना किसी रुकावट के तुरंत खुलते हैं।"}, {"type": "li", "label": "जाँच सूची 2.1:", "text": "दिन के प्रकाश में कोडिंग करने हेतु Dark Mode Off करें ताकि Light Mode एवं Eclipse संपादक थीम सक्रिय हो जाए।"}, {"type": "li", "label": "जाँच सूची 2.2:", "text": "त्रि-रेखीय दराज सूची से आप सीधे Code History, Recovery Trash Bin अथवा Backup Manager पर जा सकते हैं।"}, {"type": "bq", "label": "दृश्य सुझाव:", "text": "रात्रि में दीर्घकालिक कोडिंग हेतु Dark Mode On रखें तथा अपनी रुचि के अनुसार रंग थीम चुनने हेतु Theme (1/30) बटन दबाएँ।"}, {"type": "h3", "text": "3. बहु-प्रॉक्सी URL HTML प्रापक, कोड खोज संचालक एवं त्वरित उपकरण पट्टी"}, {"type": "hr"}, {"type": "p", "text": "अनेक अवसरों पर विकासकर्ताओं एवं ब्लॉग लेखकों को किसी सक्रिय संजाल पृष्ठ की HTML संरचना देखनी होती है, किंतु ब्राउज़र के CORS प्रतिबंधों के कारण सामान्य प्राप्ति असफल हो जाती है। Advance HTML Viewer PRO में Multi-Proxy HTML Fetcher सम्मिलित किया गया है जो AllOrigins, CodeTabs, ThingProxy और Corsproxy विकल्पों के माध्यम से किसी भी URL का HTML कोड प्राप्त करके सीधे संपादक में स्थापित कर देता है। प्राप्ति के दौरान बटन के भीतर एक वृत्ताकार चक्र प्रतिशत गणक के साथ गतिशील रहता है।"}, {"type": "p", "text": "इसके ठीक नीचे एक समर्पित Code Search Navigator पट्टी दी गई है। जैसे ही आप खोज कोष्ठक में कोई टैग, वर्ग अथवा शब्द लिखते हैं, संपूर्ण संपादक में मेल खाते शब्द रंगांकित हो जाते हैं, कुल मेल संख्या दिखती है तथा वाम/दक्षिण तीर बटनों से आप प्रत्येक मिलान पर पहुँच सकते हैं। साथ ही Clear, Undo, Redo, Copy, Paste और Download बटन एक सुव्यवस्थित जाल में उपलब्ध हैं।"}, {"type": "p", "text": "कार्यप्रणाली 3.1 के अनुसार जब आप किसी संजाल स्थल का URL प्रविष्ट करके Fetch HTML दबाते हैं, तो प्राप्त कोड संपादक में स्थापित होने के साथ-साथ स्वतः Code History में भी सहेजा जाता है।"}, {"type": "p", "text": "कार्यप्रणाली 3.2 के अनुसार यदि आप भूलवश Clear बटन दबा दें तो Undo बटन आपके समस्त हटाए गए कोड को एक क्लिक में पुनः संपादक में ले आता है।"}, {"type": "li", "label": "4-प्रॉक्सी वैकल्पिक HTML प्रापक:", "text": "CORS अवरोधों को पार करके किसी भी सार्वजनिक संजाल पृष्ठ का स्रोत कोड क्षणों में प्राप्त करें।"}, {"type": "li", "label": "सजीव कोड खोज एवं मिलान गमन:", "text": "विशाल HTML संचिकाओं में किसी भी टैग अथवा पहचान को रंगांकित करके पूर्व/अगले बटनों से शीघ्र पहुँचें।"}, {"type": "li", "label": "6-बटन संपादन पट्टी:", "text": "Clear, Undo, Redo, Copy, Paste और Download बटनों से कोडिंग कार्यप्रवाह अत्यंत तीव्र रहता है।"}, {"type": "li", "label": "जाँच सूची 3.1:", "text": "URL प्राप्त करने से पूर्व सही संजाल पता लिखें तथा Fetch HTML दबाकर चक्र पूर्ण होने दें।"}, {"type": "li", "label": "जाँच सूची 3.2:", "text": "विशाल HTML प्रारूप में किसी खंड को खोजने हेतु Search कोष्ठक एवं तीर संचालन बटनों का उपयोग करें।"}, {"type": "bq", "label": "उत्तम अभ्यास:", "text": "किसी भी सक्रिय पृष्ठ का HTML प्राप्त करने के पश्चात उसके CSS एवं स्क्रिप्ट टैग्स का संपादक में निरीक्षण करके अपनी परियोजना के अनुसार अनुकूलित करें।"}, {"type": "h3", "text": "4. Code History, रंगांकित खोज, 30-दिवसीय Recovery (4 बटन) एवं अनुकुलित Backup"}, {"type": "hr"}, {"type": "p", "text": "प्रत्येक बार जब आप संपादक में कोड लिखते अथवा प्राप्त करते हैं, तो वह स्वतः नीचे स्थित Code History कोष्ठक में सुरक्षित हो जाता है (200 नवीनतम अभिलेखों तक)। प्रत्येक इतिहास पत्रक पर कोड का अंश पूर्वावलोकन, तिथि-समय, शब्द/वर्ण गणना तथा चार उपयोगी बटन मिलते हैं: Code Copy, Download, Share और Delete। किसी भी इतिहास पत्रक के पाठ पर क्लिक करने से उसका संपूर्ण HTML कोड पुनः ऊपर CodeMirror संपादक में खुल जाता है।"}, {"type": "p", "text": "इतिहास कोष्ठक के ऊपर एक विस्तृत खोज पट्टी तथा उसके पार्श्व में समान ऊँचाई का All Delete बटन दिया गया है। हटाए गए समस्त अभिलेख Recovery Manager में स्थानांतरित हो जाते हैं जहाँ वे 30 दिनों तक सुरक्षित रहते हैं। Recovery पटल पर एक ही पंक्ति में चार समान आकार के बटन — Back, Mark, All Delete और Restore — उपलब्ध हैं। Mark दबाने पर गोलाकार चिह्न (●) का विकल्प आता है जिससे आप चयनित वस्तुओं को Confirm Delete अथवा Restore कर सकते हैं।"}, {"type": "p", "text": "कार्यप्रणाली 4.1 के अनुसार जब आप All Delete पर क्लिक करते हैं तो आपकी वर्तमान थीम के वर्णों से मेल खाती एक विशेष पुष्टि सूचना खुलती है जिसमें OK दबाने पर अभिलेख सुरक्षित रूप से हटाए जाते हैं।"}, {"type": "p", "text": "कार्यप्रणाली 4.2 के अनुसार Backup Manager में एक Backup File Name (.json) कोष्ठक दिया गया है जिसमें पूर्वनिर्धारित नाम अंकित रहता है — आप चाहें तो अपनी इच्छानुसार कोई भी नाम लिखकर केवल अपने Code History कोष्ठक का JSON बैकअप सहेज व पुनः स्थापित कर सकते हैं।"}, {"type": "li", "label": "प्रभावशाली हरित खोज रंगांकन:", "text": "Code History खोजते समय प्रत्येक मेल खाता शब्द हरित रंगांकन चिह्न के साथ तुरंत दिखाई देता है।"}, {"type": "li", "label": "4-बटन Recovery नियंत्रण:", "text": "एक ही पंक्ति में Back, Mark (गोलाकार चिह्न ● सहित), All Delete (थीम अनुरूप सूचना) एवं Restore बटन मिलते हैं।"}, {"type": "li", "label": "अनुकुलित संचिका नाम JSON बैकअप:", "text": "अपनी इच्छा का संचिका नाम देकर केवल Code History अभिलेखों का स्वच्छ JSON बैकअप निर्यात एवं आयात करें।"}, {"type": "li", "label": "जाँच सूची 4.1:", "text": "महत्वपूर्ण HTML प्रारूपों का JSON बैकअप अपने अनुकुलित संचिका नाम से डाउनलोड करके सुरक्षित रखें।"}, {"type": "li", "label": "जाँच सूची 4.2:", "text": "भूलवश हटाए गए कोड को 30 दिनों के भीतर Recovery Manager से एकल अथवा सामूहिक Restore करें।"}, {"type": "bq", "label": "दत्त सुरक्षा नियम:", "text": "चूँकि Code History ब्राउज़र के localStorage में संग्रहीत होती है, अतः ब्राउज़र दत्त समाप्त करने से पूर्व Backup बटन द्वारा अपनी JSON संचिका अवश्य सहेजें।"}, {"type": "h3", "text": "5. Related Tools पत्रक, सामाजिक चिह्न, पाद लेख एवं शून्य दक्षिण-पार्श्व विचलन"}, {"type": "hr"}, {"type": "p", "text": "इतिहास कोष्ठक के नीचे Explore More Free Tools खंड दिया गया है जिसमें Israr Tool Zone के अन्य निःशुल्क वेब उपकरणों के अंतःक्रियात्मक पत्रक दिखाई देते हैं। यहाँ खोज पट्टी, हालिया खोज सुझाव सूची, क्रमबद्धता बटन (Recent, Top, Ranking, Activity) तथा पृष्ठांकन बटन दिए गए हैं। इससे एक ही पृष्ठ पर रहते हुए आप Paste Link PRO, VIP URL Shortener PRO, छवि संपीडक, गणक, SEO साधन एवं कोड निर्माता सहजता से देख सकते हैं।"}, {"type": "p", "text": "पृष्ठ के सबसे नीचे एक पूर्ण-चौड़ाई वाला प्रतिक्रियाशील पाद लेख स्थापित किया गया है जिसमें Facebook, Telegram, Instagram, YouTube और www.technoisrar.in के SVG सामाजिक चिह्न तथा नीति कड़ियाँ सम्मिलित हैं। संपूर्ण अभिन्यास में box-sizing: border-box, min-width: 0 एवं overflow-x: hidden लागू किया गया है ताकि लंबी HTML कोड पंक्तियों के बावजूद चलभाष या संगणक पर पृष्ठ कभी दाईं ओर न खिसके।"}, {"type": "p", "text": "कार्यप्रणाली 5.1 के अनुसार Related Tools खोज कोष्ठक में किसी भी उपकरण का नाम लिखकर आप तुरंत पत्रक छान सकते हैं तथा Activity फलक में अपनी हालिया गतिविधि भी देख सकते हैं।"}, {"type": "p", "text": "कार्यप्रणाली 5.2 के अनुसार दराज सूची एवं पाद लेख दोनों में एकसमान SVG सामाजिक बटन तथा सुस्पष्ट अक्षर विन्यास रखा गया है जिससे Light Mode और Dark Mode दोनों में सर्वाधिकार एवं श्रेय पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।"}, {"type": "li", "label": "सजीव Related Tools केंद्र:", "text": "खोज, क्रम फलकों एवं पृष्ठांकन के साथ सभी सहयोगी साधन एक ही पत्रक जाल में उपलब्ध हैं।"}, {"type": "li", "label": "समान SVG सामाजिक चिह्न:", "text": "शीर्ष सूची दराज एवं पाद लेख दोनों में स्वच्छ सदिश SVG सामाजिक बटन प्रदान किए गए हैं।"}, {"type": "li", "label": "स्थिर प्रतिक्रियाशील संरेखन:", "text": "लंबे HTML कोड अंशों के बावजूद पटल क्षैतिज खिसकाव अथवा दाईं ओर विचलन नहीं करता।"}, {"type": "li", "label": "जाँच सूची 5.1:", "text": "चलभाष दृश्य में प्रत्येक बटन जाल, CodeMirror संपादक एवं फलक दृश्य क्षेत्र की चौड़ाई के भीतर मध्य संरेखित रहता है।"}, {"type": "li", "label": "जाँच सूची 5.2:", "text": "नवीन वेब उपकरण एवं अद्यतन प्राप्त करने हेतु पाद लेख सामाजिक चिह्नों के माध्यम से आधिकारिक माध्यमों से जुड़ें।"}, {"type": "bq", "label": "चलभाष अनुभव:", "text": "प्रतिक्रियाशील CSS सुरक्षा एवं स्थिर संपादक धारक के कारण लघुतम चलभाष पटल पर भी संपूर्ण साधन सीधा एवं स्वच्छ प्रतीत होता है।"}, {"type": "h3", "text": "6. 5-भाषीय त्वरित लेख परिवर्तक एवं अंतिम निष्कर्ष"}, {"type": "hr"}, {"type": "p", "text": "इस उपयोगकर्ता मार्गदर्शिका के ठीक ऊपर एक अनुकुलित Language चयन सूची दी गई है जिसमें 5 भाषाओं का विकल्प उपलब्ध है: Roman, Roman Hindi, Only Hindi, English और Urdu। जैसे ही आप सूची खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ पुनः लोड किए संपूर्ण मार्गदर्शिका तुरंत उसी भाषा में परिवर्तित हो जाती है तथा Urdu चुनते ही लेख दिशा स्वतः RTL निर्धारित हो जाती है।"}, {"type": "p", "text": "यह उपकरण ब्लॉगर पर प्रत्यक्ष स्वतंत्र HTML प्रारूप में पूर्णतः संगत है तथा ब्लॉगर के पूर्वनिर्धारित शीर्ष, पार्श्व भाग एवं पाद लेख को छिपाकर एक स्वच्छ पूर्ण-पटल वेब अनुप्रयोग की भाँति कार्य करता है, जिससे प्रत्येक उपकरण पर शून्य विलंब एवं त्वरित प्रतिक्रिया प्राप्त होती है।"}, {"type": "p", "text": "कार्यप्रणाली 6.1 के अनुसार आप अपनी संजाल साइट अथवा ब्लॉग के आगंतुकों को जिस भाषा में मार्गदर्शिका पढ़ाना चाहें, वह चयन सूची से एक क्लिक में चुन सकते हैं और संपूर्ण 2,500+ शब्द मार्गदर्शिका तुरंत उसी भाषा में अद्यतन हो जाती है।"}, {"type": "p", "text": "कार्यप्रणाली 6.2 के अनुसार अंततः Israr Tool Zone Advance HTML Viewer PRO प्रत्येक वेब विकासकर्ता, ब्लॉगर प्रारूपकार, विद्यार्थी एवं सर्जक के लिए एक विश्वसनीय दैनिक कोडिंग स्टूडियो है। अपना HTML कोड लिखें अथवा URL से प्राप्त करें, Editor और Result फलकों से सजीव परिणाम देखें तथा अपना कार्य सहेजें या साझा करें।"}, {"type": "li", "label": "त्वरित 5-भाषीय अनुवाद:", "text": "Roman, Roman Hindi, Only Hindi, English और Urdu के मध्य एक स्पर्श में तुरंत परिवर्तन करें।"}, {"type": "li", "label": "स्वतंत्र पूर्ण-पटल ब्लॉगर अनुकूलता:", "text": "ब्लॉगर थीम के अनावश्यक घटकों को छिपाकर शुद्ध अनुप्रयोग जैसा अनुभव प्रदान करता है।"}, {"type": "li", "label": "सर्व-समावेशी HTML उत्पादकता समूह:", "text": "CodeMirror संपादक, बहु-प्रॉक्सी HTML प्रापक, 200-अभिलेख कोड इतिहास, 30-दिवसीय पुनः प्राप्ति एवं अनुकुलित JSON बैकअप एक ही संचिका में।"}, {"type": "li", "label": "जाँच सूची 6.1:", "text": "सदैव अपना HTML कोड संपादित करने के पश्चात Result फलक पर स्पर्श करके सजीव परिणाम सत्यापित करें।"}, {"type": "li", "label": "जाँच सूची 6.2:", "text": "महत्वपूर्ण HTML प्रारूपों एवं अंशों का JSON बैकअप अनुकुलित संचिका नाम के साथ निर्यात करके सुरक्षित रखें।"}, {"type": "bq", "label": "अंतिम टिप्पणी:", "text": "सदैव कोड लिखने अथवा प्राप्त करने के पश्चात Result फलक पर स्पर्श करके सजीव पूर्वावलोकन जाँचें तथा अपने महत्वपूर्ण HTML अंशों का JSON बैकअप सहेजकर रखें।"}]}, "en": {"langLabel": "Language:", "title": "Israr Tool Zone Advance HTML Viewer PRO – Complete User Guide (2,500+ Words)", "blocks": [{"type": "p", "text": "In today's fast-paced era of web development, blogging, and digital design, writing and editing HTML, CSS, and JavaScript snippets on the fly, fetching source code from live websites, and viewing real-time visual previews has become a daily necessity. When you test a small HTML template in a basic notepad or heavy desktop IDE, repeatedly saving files and refreshing your browser wastes valuable time. To eliminate that friction completely, Advance HTML Viewer PRO on Israr Tool Zone is built as a 100% free, ultra-fast, client-side browser coding studio. Here you can write or paste HTML code with CodeMirror syntax highlighting, switch between the Editor and Result tabs in a single tap to inspect live output, and fetch HTML source code from any live URL."}, {"type": "img", "html": "<img alt=\"Israr Tool Zone Advance HTML Viewer PRO\" title=\"Israr Tool Zone Advance HTML Viewer PRO\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4PYeLobEwJzLtZT9pwrGIDlIddIsIyhtRvRNbuwHyJIJ1OzPNf4BMXbax3ARl1iQx5h__VDb-twFvy2355Hsr4DfDMTShyphenhyphenTIWQWOo6OdLM-4E4xcnnK72JC0bQTOQe3izH8CDPgMpMIVzjRiprgDzNl2z0g2IlSqRBGmFzf8hZERIf8wuVhNVGB5Njfk/s1672/107124.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />"}, {"type": "h3", "text": "1. What Is Advance HTML Viewer PRO and How Does Live Sandboxed Preview Work?"}, {"type": "hr"}, {"type": "p", "text": "Traditional online HTML editors often rely on slow server roundtrips or lack essential features such as syntax highlighting, auto-closing tags, and multi-proxy URL fetching. Our Advance HTML Viewer PRO runs completely on a client-side browser architecture. It integrates a professional CodeMirror editor that displays HTML, CSS, and inline scripts with real-time color syntax highlighting and line numbers."}, {"type": "p", "text": "For web developers, Blogger template designers, students, and educators, it serves as a complete all-in-one coding workspace. As soon as you make edits in the editor, the live rendering engine updates the sandboxed iframe (srcdoc) right away. If you want to explore more free web utilities and SEO tools, you can visit our official website Techno Israr."}, {"type": "p", "text": "Per Workflow 1.1, when you paste a Blogger widget, landing page template, custom button CSS, or responsive form code into Advance HTML Viewer PRO, the fixed-height CodeMirror editor box never stretches outside the viewport and instead scrolls smoothly inside. This keeps the page layout locked and clean on both mobile and desktop screens."}, {"type": "p", "text": "Per Workflow 1.2, because all processing happens inside your own browser, your confidential source code is never stored permanently on a third-party database. You can test and download your code as often as needed without signing in or paying for a subscription."}, {"type": "li", "label": "CodeMirror Syntax Highlighting & Auto-Close Tags:", "text": "Closing tags complete automatically as you type HTML tags, and color coding makes syntax issues easy to spot."}, {"type": "li", "label": "Instant Sandboxed Live Result:", "text": "Clicking from the Editor tab to the Result tab renders your web page immediately inside a real browser viewport."}, {"type": "li", "label": "Fixed-Height Scrollable Workspace:", "text": "Even when pasting large HTML code blocks, the editor box maintains a steady height without breaking page layout."}, {"type": "li", "label": "Checklist 1.1:", "text": "Paste your HTML code into the editor and tap the Result tab to verify the visual layout right away."}, {"type": "li", "label": "Checklist 1.2:", "text": "Save your final tested code directly as an index.html file using the Download button."}, {"type": "bq", "label": "Core Advantage:", "text": "Using a CodeMirror editor and live iframe preview with zero software installation and zero server roundtrip delay is the defining strength of this tool."}, {"type": "h3", "text": "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons"}, {"type": "hr"}, {"type": "p", "text": "The top of the tool features a modern header bar with subtle floating square animations. Centered inside is the title Advance HTML Viewer PRO, paired with a compact single-line subtitle directly underneath. This subtitle is engineered to stay cleanly on one line even on narrow mobile screens without wrapping onto a second line."}, {"type": "p", "text": "On the left side of the header sits a three-line menu toggle button. Tapping it opens a smooth slide-out drawer containing Home, Generated History Vault, Recovery Trash Bin, Backup & Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us, and crisp SVG social icons for Techno Israr. Directly below the header, four primary action buttons—Theme (1/30), Dark Mode, Recovery, and Backup—respond in a single tap."}, {"type": "p", "text": "Per Workflow 2.1, clicking the Theme button cycles through 30 distinct color palettes and saves your selection in browser storage. Likewise, the Dark Mode button switches the interface between Dark Mode (Dracula editor theme) and Light Mode (Eclipse editor theme) for comfortable coding day and night."}, {"type": "p", "text": "Per Workflow 2.2, pressing the mobile or browser Back button while the navigation drawer or Recovery/Backup view is open brings you cleanly back to the home view. This keeps navigation predictable without interrupting your work."}, {"type": "li", "label": "Single-Line Subtitle Discipline:", "text": "Compact typography and overflow controls keep the header subtitle locked to a single clean line."}, {"type": "li", "label": "30 VIP Themes + Editor Theme Sync:", "text": "Automatically pairs 30 color palettes with Dracula in Dark Mode and Eclipse in Light Mode inside CodeMirror."}, {"type": "li", "label": "Instant Drawer & Action Bar:", "text": "The three-line slide-out menu and four top action buttons open smoothly without lag."}, {"type": "li", "label": "Checklist 2.1:", "text": "Turn Dark Mode Off when coding in bright daylight to activate Light Mode and the Eclipse editor theme."}, {"type": "li", "label": "Checklist 2.2:", "text": "Jump straight to Code History, Recovery Trash Bin, or Backup Manager from the three-line drawer menu."}, {"type": "bq", "label": "UI Tip:", "text": "Keep Dark Mode On during long night coding sessions and tap Theme (1/30) to pick your preferred accent palette."}, {"type": "h3", "text": "3. Multi-Proxy URL HTML Fetcher, Code Search Navigator, and Quick Toolbar"}, {"type": "hr"}, {"type": "p", "text": "Developers and bloggers frequently need to inspect the HTML structure of a live web page, yet browser CORS restrictions often block standard requests. Advance HTML Viewer PRO includes a Multi-Proxy HTML Fetcher that uses AllOrigins, CodeTabs, ThingProxy, and Corsproxy fallbacks to pull HTML source code from a URL straight into the editor, complete with a circular ring progress counter inside the button while fetching."}, {"type": "p", "text": "Right below sits a dedicated Code Search Navigator bar. As soon as you type a tag, class, or keyword into the search input, matching occurrences highlight across the editor, total match counts update live, and previous/next arrow buttons let you jump between matches. Clear, Undo, Redo, Copy, Paste, and Download buttons are also arranged for fast editing."}, {"type": "p", "text": "Per Workflow 3.1, entering a website URL and clicking Fetch HTML loads the retrieved markup into the editor and automatically records it in Code History."}, {"type": "p", "text": "Per Workflow 3.2, if you accidentally press Clear, the Undo button restores your cleared code back into the editor in a single click."}, {"type": "li", "label": "4-Proxy Fallback HTML Fetcher:", "text": "Fetch public web page HTML source code in seconds using multi-proxy fallbacks."}, {"type": "li", "label": "Live Code Search & Match Jump:", "text": "Highlight tags, IDs, or strings in large HTML files and jump across matches with arrow buttons."}, {"type": "li", "label": "6-Button Editing Toolbar:", "text": "Speed up daily markup editing with Clear, Undo, Redo, Copy, Paste, and Download controls."}, {"type": "li", "label": "Checklist 3.1:", "text": "Enter a valid website URL and click Fetch HTML while letting the fetch indicator complete."}, {"type": "li", "label": "Checklist 3.2:", "text": "Use the search box and arrow buttons to locate specific sections inside large HTML templates."}, {"type": "bq", "label": "Best Practice:", "text": "After fetching a live page's HTML, inspect its CSS and script blocks inside the editor and tailor them to your own project."}, {"type": "h3", "text": "4. Code History, Highlight Search, 30-Day Recovery (4 Buttons), and Custom Backup"}, {"type": "hr"}, {"type": "p", "text": "Whenever you write or fetch code in the editor, it is saved automatically to the Code History section below (up to 200 recent entries). Each history card displays a code snippet preview, timestamp, word/character counts, and four action buttons: Code Copy, Download, Share, and Delete. Clicking any history item's text loads its full HTML back into the CodeMirror editor above."}, {"type": "p", "text": "Above the history list sits a wide search input beside an equal-height All Delete button. Deleted items move to the Recovery Manager where they remain available for 30 days. On the Recovery screen, four equal-sized buttons—Back, Mark, All Delete, and Restore—sit cleanly on one row. Tapping Mark reveals round selection dots (●) so you can confirm deletion or restoration for marked items."}, {"type": "p", "text": "Per Workflow 4.1, clicking All Delete opens a themed confirmation dialog matching your current palette, where pressing OK moves the entries safely to recovery."}, {"type": "p", "text": "Per Workflow 4.2, the Backup Manager includes a Backup File Name (.json) field pre-filled with a default name—you can type any custom filename you prefer to export and restore your Code History JSON backup."}, {"type": "li", "label": "Smart Green Search Highlight:", "text": "Matching search terms inside Code History appear highlighted with a green badge as you type."}, {"type": "li", "label": "4-Button Recovery Control:", "text": "Access Back, Mark (with round ● selection dots), All Delete (themed dialog), and Restore on a single row."}, {"type": "li", "label": "Custom Filename JSON Backup:", "text": "Export and import Code History JSON backups using your own custom filename."}, {"type": "li", "label": "Checklist 4.1:", "text": "Download a JSON backup of essential HTML templates with a clear custom filename."}, {"type": "li", "label": "Checklist 4.2:", "text": "Restore accidentally deleted snippets individually or in bulk from Recovery Manager within 30 days."}, {"type": "bq", "label": "Data Safety Rule:", "text": "Because Code History is stored in browser localStorage, always export a JSON backup via Backup before clearing browser site data."}, {"type": "h3", "text": "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift"}, {"type": "hr"}, {"type": "p", "text": "Below the history section, Explore More Free Tools showcases interactive cards for other free utilities from Israr Tool Zone. It includes a search box, recent search suggestions popup, sort buttons (Recent, Top, Ranking, Activity), and pagination controls so you can browse Paste Link PRO, VIP URL Shortener PRO, image compressors, calculators, SEO utilities, and code builders right from the same page."}, {"type": "p", "text": "At the bottom of the page sits a full-width responsive footer with SVG social icons for Facebook, Telegram, Instagram, YouTube, and www.technoisrar.in alongside policy links. Box-sizing border-box, min-width: 0, and overflow-x: hidden prevent long HTML lines from pushing the page sideways on mobile or desktop."}, {"type": "p", "text": "Per Workflow 5.1, typing a tool name in the Related Tools search bar filters cards immediately, and the Activity tab lets you review your recent tool actions."}, {"type": "p", "text": "Per Workflow 5.2, matching SVG social icons and high-contrast typography across both the drawer and footer keep copyright and credit lines readable in Light Mode and Dark Mode."}, {"type": "li", "label": "Live Related Tools Hub:", "text": "Browse companion tools in one card grid complete with search, sort tabs, and pagination."}, {"type": "li", "label": "Consistent SVG Social Icons:", "text": "Clean vector SVG social buttons appear consistently in both the drawer menu and footer."}, {"type": "li", "label": "Locked Responsive Alignment:", "text": "Long HTML lines never trigger horizontal overflow or right-edge drift."}, {"type": "li", "label": "Checklist 5.1:", "text": "On mobile screens, every button grid, CodeMirror editor, and panel stays centered within the viewport."}, {"type": "li", "label": "Checklist 5.2:", "text": "Follow official social channels from the footer icons for new web tools and updates."}, {"type": "bq", "label": "Mobile Experience:", "text": "Responsive CSS guards and a fixed-height editor container keep the entire interface clean and aligned even on small phones."}, {"type": "h3", "text": "6. 5-Language Instant Article Switcher and Final Conclusion"}, {"type": "hr"}, {"type": "p", "text": "Directly above this guide sits a custom Language dropdown offering five options: Roman, Roman Hindi, Only Hindi, English, and Urdu. Selecting another language switches the entire guide immediately without reloading the page, and choosing Urdu automatically sets the article direction to RTL."}, {"type": "p", "text": "This tool is built for standalone HTML mode on Blogger, hiding default Blogger headers, sidebars, and footers so it runs like a clean full-screen web app with snappy controls on every device."}, {"type": "p", "text": "Per Workflow 6.1, visitors can pick whichever language they prefer from the dropdown and read the complete 2,500+ word guide in that language right away."}, {"type": "p", "text": "Per Workflow 6.2, Israr Tool Zone Advance HTML Viewer PRO gives web developers, Blogger designers, students, and creators a dependable daily coding workspace. Write or fetch HTML code, inspect live output across Editor and Result tabs, and save or share your work with ease."}, {"type": "li", "label": "Instant 5-Language Switching:", "text": "Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in a single tap."}, {"type": "li", "label": "Standalone Full-Screen Blogger Fit:", "text": "Hides theme chrome to deliver a focused, app-like experience."}, {"type": "li", "label": "All-in-One HTML Productivity Suite:", "text": "Combines CodeMirror editing, multi-proxy HTML fetching, up to 200 history items, 30-day recovery, and custom JSON backup in one place."}, {"type": "li", "label": "Checklist 6.1:", "text": "Always check the Result tab after editing HTML code to verify live rendering."}, {"type": "li", "label": "Checklist 6.2:", "text": "Export a JSON backup with a custom filename to keep important HTML templates safe."}, {"type": "bq", "label": "Final Note:", "text": "Always verify your live preview in the Result tab after writing or fetching code, and keep a JSON backup of your important HTML snippets."}]}, "ur": {"langLabel": "زبان:", "title": "اصرار ٹول زون Advance HTML Viewer PRO – مکمل صارف رہنما (2,500+ الفاظ)", "blocks": [{"type": "p", "text": "آج کے تیز رفتار ویب ڈویلپمنٹ، بلاگنگ اور ڈیجیٹل ڈیزائن کے دور میں HTML، CSS اور JavaScript کوڈ سنپٹس فوراً لکھنا، ایڈٹ کرنا، کسی لائیو ویب سائٹ کا سورس کوڈ فیچ کرنا اور ریئل ٹائم بصری پیش نظارہ دیکھنا روزمرہ کی ضرورت بن چکا ہے۔ جب آپ کسی عام نوٹ پیڈ یا بھاری ڈیسک ٹاپ IDE میں چھوٹا سا HTML ٹیمپلیٹ ٹیسٹ کرتے ہیں، تو بار بار فائل محفوظ کر کے براؤزر ریفریش کرنے میں کافی وقت ضائع ہوتا ہے۔ اس مشکل کو جڑ سے ختم کرنے کے لیے Israr Tool Zone پر Advance HTML Viewer PRO کو ایک 100% مفت، انتہائی تیز اور کلائنٹ سائیڈ براؤزر کوڈنگ اسٹوڈیو کے طور پر تیار کیا گیا ہے۔ یہاں آپ CodeMirror سنٹیکس ہائی لائٹنگ کے ساتھ اپنا HTML کوڈ لکھ یا پیسٹ کر سکتے ہیں، ایک ٹیپ میں Editor اور Result ٹیبز کے درمیان سوئچ کر کے لائیو آؤٹ پٹ دیکھ سکتے ہیں، اور کسی بھی لائیو URL کا HTML کوڈ فیچ کر کے معائنہ کر سکتے ہیں۔"}, {"type": "img", "html": "<img alt=\"Israr Tool Zone Advance HTML Viewer PRO\" title=\"Israr Tool Zone Advance HTML Viewer PRO\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh4PYeLobEwJzLtZT9pwrGIDlIddIsIyhtRvRNbuwHyJIJ1OzPNf4BMXbax3ARl1iQx5h__VDb-twFvy2355Hsr4DfDMTShyphenhyphenTIWQWOo6OdLM-4E4xcnnK72JC0bQTOQe3izH8CDPgMpMIVzjRiprgDzNl2z0g2IlSqRBGmFzf8hZERIf8wuVhNVGB5Njfk/s1672/107124.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />"}, {"type": "h3", "text": "1. Advance HTML Viewer PRO کیا ہے اور لائیو سینڈ باکسڈ پریویو کیسے کام کرتا ہے؟"}, {"type": "hr"}, {"type": "p", "text": "روایتی آن لائن HTML ایڈیٹرز اکثر سست سرور ریکویسٹس پر انحصار کرتے ہیں یا ان میں سنٹیکس ہائی لائٹنگ، آٹو کلوزنگ ٹیگز اور ملٹی پراکسی URL فیچنگ جیسی ضروری سہولیات موجود نہیں ہوتیں۔ ہمارا یہ جدید Advance HTML Viewer PRO مکمل طور پر کلائنٹ سائیڈ براؤزر آرکیٹیکچر پر کام کرتا ہے۔ اس میں پروفیشنل CodeMirror ایڈیٹر شامل کیا گیا ہے جو HTML، CSS اور ان لائن اسکرپٹس کو ریئل ٹائم رنگین سنٹیکس ہائی لائٹنگ اور لائن نمبرز کے ساتھ دکھاتا ہے۔"}, {"type": "p", "text": "ویب ڈویلپرز، بلاگر ٹیمپلیٹ ڈیزائنرز، طلبہ اور اساتذہ سب کے لیے یہ ایک مکمل آل ان ون کوڈنگ ورک اسپیس ہے۔ جیسے ہی آپ ایڈیٹر میں کوئی تبدیلی کرتے ہیں، ٹول کا لائیو رینڈرنگ انجن فوراً سینڈ باکسڈ iframe (srcdoc) کو اپ ڈیٹ کر دیتا ہے۔ اگر آپ مزید مفت ویب یوٹیلیٹیز اور SEO ٹولز دیکھنا چاہتے ہیں، تو آپ ہماری آفیشل ویب سائٹ Techno Israr ملاحظہ کر سکتے ہیں۔"}, {"type": "p", "text": "ورک فلو 1.1 کے مطابق جب آپ Advance HTML Viewer PRO میں کوئی بلاگر ویجٹ، لینڈنگ پیج ٹیمپلیٹ، کسٹم بٹن CSS یا ریسپانسیو فارم کوڈ پیسٹ کرتے ہیں، تو فکسڈ ہائٹ والا CodeMirror ایڈیٹر باکس کبھی اسکرین سے باہر نہیں پھیلتا بلکہ اندر ہموار انداز میں اسکرول ہوتا ہے۔ اس سے موبائل اور ڈیسک ٹاپ دونوں پر لے آؤٹ بالکل لاک اور صاف رہتا ہے۔"}, {"type": "p", "text": "ورک فلو 1.2 کے مطابق چونکہ تمام پراسیسنگ آپ کے اپنے براؤزر کے اندر ہوتی ہے، اس لیے آپ کا خفیہ سورس کوڈ کسی تھرڈ پارٹی ڈیٹا بیس پر مستقل محفوظ نہیں ہوتا۔ آپ بغیر لاگ ان اور بغیر کسی سبسکرپشن کے جتنی بار چاہیں اپنا کوڈ ٹیسٹ اور ڈاؤن لوڈ کر سکتے ہیں۔"}, {"type": "li", "label": "CodeMirror سنٹیکس ہائی لائٹنگ اور آٹو کلوز ٹیگز:", "text": "HTML ٹیگز لکھتے ہی کلوزنگ ٹیگز خود بخود مکمل ہوتے ہیں اور رنگ کوڈنگ سے غلطیاں فوراً نمایاں ہوتی ہیں۔"}, {"type": "li", "label": "فوری سینڈ باکسڈ لائیو رزلٹ:", "text": "Editor ٹیب سے Result ٹیب پر کلک کرتے ہی آپ کا ویب پیج اصلی براؤزر ویو پورٹ میں رینڈر ہو کر نظر آتا ہے۔"}, {"type": "li", "label": "فکسڈ ہائٹ اسکرول ایبل ورک اسپیس:", "text": "بڑا سے بڑا HTML کوڈ پیسٹ کرنے پر بھی ایڈیٹر باکس کی اونچائی برقرار رہتی ہے اور صفحہ کا لے آؤٹ خراب نہیں ہوتا۔"}, {"type": "li", "label": "چیک لسٹ 1.1:", "text": "اپنا HTML کوڈ ایڈیٹر میں پیسٹ کریں اور Result ٹیب پر ٹیپ کر کے فوراً بصری لے آؤٹ کی تصدیق کریں۔"}, {"type": "li", "label": "چیک لسٹ 1.2:", "text": "فائنل ٹیسٹ شدہ کوڈ کو Download بٹن کے ذریعے براہِ راست index.html فائل کے طور پر اپنے ڈیوائس میں محفوظ کریں۔"}, {"type": "bq", "label": "بنیادی فائدہ:", "text": "بغیر کسی سافٹ ویئر انسٹالیشن اور بغیر سرور تاخیر کے CodeMirror ایڈیٹر اور لائیو iframe پریویو استعمال کرنا اس ٹول کی سب سے بڑی خوبی ہے۔"}, {"type": "h3", "text": "2. ہیڈر بار، اینیمیٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"}, {"type": "hr"}, {"type": "p", "text": "ٹول کا بالائی حصہ ایک جدید ہیڈر بار کے ساتھ بنایا گیا ہے جس میں ہلکی تیرتی چوکور اینیمیشن چلتی رہتی ہے۔ اس کے درمیان صاف عنوان Advance HTML Viewer PRO دکھائی دیتا ہے اور ٹھیک نیچے چھوٹے فانٹ میں سنگل لائن سب ٹائٹل رکھی گئی ہے۔ یہ سب ٹائٹل اس طرح ڈیزائن کی گئی ہے کہ چھوٹی موبائل اسکرین پر بھی یہ ایک ہی لائن میں رہتی ہے اور دوسری لائن میں ٹوٹ کر نیچے نہیں آتی۔"}, {"type": "p", "text": "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے۔ اس پر ٹیپ کرتے ہی ایک ہموار سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup & Restore، Privacy Policy، Disclaimer، Terms of Service، About Us، Contact Us اور Techno Israr کے صاف SVG سوشل آئیکنز ملتے ہیں۔ ہیڈر کے نیچے چار اہم ایکشن بٹنز — Theme (1/30)، Dark Mode، Recovery اور Backup — ایک ٹیپ میں کام کرتے ہیں۔"}, {"type": "p", "text": "ورک فلو 2.1 کے مطابق جب آپ Theme بٹن پر کلک کرتے ہیں تو 30 مختلف رنگ پیلیٹس تبدیل ہوتے ہیں اور آپ کا انتخاب براؤزر اسٹوریج میں محفوظ رہتا ہے۔ اسی طرح Dark Mode بٹن پورے انٹرفیس کو ڈارک (Dracula ایڈیٹر تھیم) اور لائٹ موڈ (Eclipse ایڈیٹر تھیم) کے درمیان سوئچ کرتا ہے تاکہ آپ دن اور رات دونوں وقت آرام سے کوڈنگ کر سکیں۔"}, {"type": "p", "text": "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔ اس سے نیویگیشن رواں رہتا ہے اور آپ کا کام درمیان میں نہیں رکتا۔"}, {"type": "li", "label": "سنگل لائن سب ٹائٹل نظم:", "text": "مناسب ٹائپوگرافی اور اوور فلو کنٹرول کی وجہ سے ہیڈر کی سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتی ہے۔"}, {"type": "li", "label": "30 VIP تھیمز + ایڈیٹر تھیم ہم آہنگی:", "text": "30 رنگ پیلیٹس کے ساتھ Dark Mode میں Dracula اور Light Mode میں Eclipse CodeMirror تھیم خود بخود سوئچ ہوتی ہے۔"}, {"type": "li", "label": "فوری ڈراور اور ایکشن بار:", "text": "تھری لائن ڈراور مینو اور ہیڈر کے نیچے موجود چاروں VIP بٹنز بغیر کسی تعطل کے فوراً کھلتے ہیں۔"}, {"type": "li", "label": "چیک لسٹ 2.1:", "text": "دن کی روشنی میں کوڈنگ کرنے کے لیے Dark Mode Off کریں تاکہ Light Mode اور Eclipse ایڈیٹر تھیم فعال ہو جائے۔"}, {"type": "li", "label": "چیک لسٹ 2.2:", "text": "تھری لائن ڈراور مینو سے آپ سیدھا Code History، Recovery Trash Bin یا Backup Manager پر جا سکتے ہیں۔"}, {"type": "bq", "label": "UI مشورہ:", "text": "رات میں طویل کوڈنگ کے لیے Dark Mode On رکھیں اور اپنی پسندیدہ ایکسنٹ تھیم منتخب کرنے کے لیے Theme (1/30) بٹن دبائیں۔"}, {"type": "h3", "text": "3. ملٹی پراکسی URL HTML فیچر، کوڈ سرچ نیویگیٹر اور کوئیک ٹول بار"}, {"type": "hr"}, {"type": "p", "text": "کئی بار ڈویلپرز اور بلاگرز کو کسی لائیو ویب پیج کا HTML ڈھانچہ دیکھنا ہوتا ہے، لیکن براؤزر کی CORS پابندیوں کے باعث عام فیچ ناکام ہو جاتا ہے۔ Advance HTML Viewer PRO میں Multi-Proxy HTML Fetcher دیا گیا ہے جو AllOrigins، CodeTabs، ThingProxy اور Corsproxy فال بیکس کے ذریعے کسی بھی URL کا HTML کوڈ فیچ کر کے سیدھا ایڈیٹر میں لوڈ کر دیتا ہے۔ فیچ کرتے وقت بٹن کے اندر ایک گول رنگ لوڈر فیصد کاؤنٹر کے ساتھ چلتا ہے۔"}, {"type": "p", "text": "اس کے ٹھیک نیچے ایک مخصوص Code Search Navigator بار دیا گیا ہے۔ جیسے ہی آپ سرچ باکس میں کوئی ٹیگ، کلاس یا لفظ لکھتے ہیں، پورے ایڈیٹر میں ملتے جلتے الفاظ ہائی لائٹ ہو جاتے ہیں، کل میچز کی تعداد دکھائی دیتی ہے اور بائیں/دائیں تیر والے بٹنز سے آپ ہر میچ پر جا سکتے ہیں۔ ساتھ ہی Clear، Undo، Redo، Copy، Paste اور Download بٹنز ایک منظم گرڈ میں ملتے ہیں۔"}, {"type": "p", "text": "ورک فلو 3.1 کے مطابق جب آپ کسی ویب سائٹ کا URL درج کر کے Fetch HTML دباتے ہیں، تو فیچ شدہ کوڈ ایڈیٹر میں لوڈ ہونے کے ساتھ ساتھ خود بخود Code History میں بھی محفوظ ہو جاتا ہے۔"}, {"type": "p", "text": "ورک فلو 3.2 کے مطابق اگر آپ غلطی سے Clear بٹن دبا دیں تو Undo بٹن آپ کے تمام کلیئر کیے گئے کوڈ کو ایک کلک میں واپس ایڈیٹر میں لے آتا ہے۔"}, {"type": "li", "label": "4 پراکسی فال بیک HTML فیچر:", "text": "CORS رکاوٹوں کو عبور کر کے کسی بھی عوامی ویب پیج کا سورس کوڈ سیکنڈز میں فیچ کریں۔"}, {"type": "li", "label": "لائیو کوڈ سرچ اور میچ جمپ:", "text": "بڑی HTML فائلوں میں کسی بھی ٹیگ یا ID کو ہائی لائٹ کر کے prev/next بٹنز سے فوراً نیویگیٹ کریں۔"}, {"type": "li", "label": "6 بٹن ایڈیٹنگ ٹول بار:", "text": "Clear، Undo، Redo، Copy، Paste اور Download بٹنز سے کوڈنگ ورک فلو نہایت تیز رہتا ہے۔"}, {"type": "li", "label": "چیک لسٹ 3.1:", "text": "URL فیچ کرنے سے پہلے درست ویب ایڈریس لکھیں اور Fetch HTML دبا کر لوڈر مکمل ہونے دیں۔"}, {"type": "li", "label": "چیک لسٹ 3.2:", "text": "بڑے HTML ٹیمپلیٹ میں کسی حصے کو تلاش کرنے کے لیے Search باکس اور ایرو نیویگیشن بٹنز استعمال کریں۔"}, {"type": "bq", "label": "بہترین طریقہ:", "text": "کسی بھی لائیو پیج کا HTML فیچ کرنے کے بعد اس کے CSS اور اسکرپٹ ٹیگز کا ایڈیٹر میں معائنہ کر کے اپنے پروجیکٹ کے مطابق ڈھالیں۔"}, {"type": "h3", "text": "4. Code History، ہائی لائٹ سرچ، 30 روزہ Recovery (4 بٹنز) اور کسٹم Backup"}, {"type": "hr"}, {"type": "p", "text": "ہر بار جب آپ ایڈیٹر میں کوڈ لکھتے یا فیچ کرتے ہیں، تو وہ خود بخود نیچے موجود Code History باکس میں محفوظ ہو جاتا ہے (200 تازہ ترین ریکارڈز تک)۔ ہر ہسٹری کارڈ پر کوڈ کا اقتباس، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار کارآمد بٹنز ملتے ہیں: Code Copy، Download، Share اور Delete۔ کسی بھی ہسٹری کارڈ کے متن پر کلک کرنے سے اس کا مکمل HTML کوڈ واپس اوپر CodeMirror ایڈیٹر میں لوڈ ہو جاتا ہے۔"}, {"type": "p", "text": "ہسٹری باکس کے اوپر ایک بڑا سرچ بار اور اس کے ساتھ برابر اونچائی کا All Delete بٹن دیا گیا ہے۔ حذف کیے گئے تمام ریکارڈز Recovery Manager میں چلے جاتے ہیں جہاں وہ 30 دن تک محفوظ رہتے ہیں۔ Recovery اسکرین پر ایک ہی قطار میں چار برابر سائز کے بٹنز — Back، Mark، All Delete اور Restore — ملتے ہیں۔ Mark دبانے پر گول ٹک (●) کا آپشن آتا ہے جس سے آپ منتخب آئٹمز کو Confirm Delete یا Restore کر سکتے ہیں۔"}, {"type": "p", "text": "ورک فلو 4.1 کے مطابق جب آپ All Delete پر کلک کرتے ہیں تو آپ کی موجودہ تھیم کے رنگوں سے ہم آہنگ ایک کسٹم کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز محفوظ طریقے سے حذف ہوتے ہیں۔"}, {"type": "p", "text": "ورک فلو 4.2 کے مطابق Backup Manager میں ایک Backup File Name (.json) باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے — آپ چاہیں تو اپنی مرضی کا کوئی بھی نام لکھ کر صرف اپنے Code History باکس کا JSON بیک اپ محفوظ اور بحال کر سکتے ہیں۔"}, {"type": "li", "label": "اسمارٹ گرین سرچ ہائی لائٹ:", "text": "Code History سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ بیج کے ساتھ فوراً دکھائی دیتا ہے۔"}, {"type": "li", "label": "4 بٹن Recovery کنٹرول:", "text": "ایک ہی قطار میں Back، Mark (گول ٹک ● کے ساتھ)، All Delete (تھیمڈ پاپ اپ) اور Restore بٹنز ملتے ہیں۔"}, {"type": "li", "label": "کسٹم فائل نیم JSON بیک اپ:", "text": "اپنی مرضی کا فائل نام دے کر صرف Code History ریکارڈز کا صاف JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"}, {"type": "li", "label": "چیک لسٹ 4.1:", "text": "اہم HTML ٹیمپلیٹس کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"}, {"type": "li", "label": "چیک لسٹ 4.2:", "text": "غلطی سے حذف شدہ کوڈ کو 30 دن کے اندر Recovery Manager سے انفرادی یا اجتماعی طور پر Restore کریں۔"}, {"type": "bq", "label": "ڈیٹا سیفٹی اصول:", "text": "چونکہ Code History براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا کلیئر کرنے سے پہلے Backup بٹن سے اپنی JSON فائل ضرور محفوظ کریں۔"}, {"type": "h3", "text": "5. Related Tools کارڈز، سوشل آئیکنز، فوٹر اور زیرو رائٹ سائیڈ ڈرفٹ"}, {"type": "hr"}, {"type": "p", "text": "ہسٹری باکس کے نیچے Explore More Free Tools سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ویب یوٹیلیٹیز کے انٹرایکٹو کارڈز دکھائی دیتے ہیں۔ یہاں سرچ بار، حالیہ سرچ تجاویز پاپ اپ، سارٹنگ بٹنز (Recent، Top، Ranking، Activity) اور پیجینیشن بٹنز دیے گئے ہیں۔ اس سے ایک ہی صفحہ پر رہتے ہوئے آپ Paste Link PRO، VIP URL Shortener PRO، امیج کمپریسرز، کیلکولیٹرز، SEO ٹولز اور کوڈ بلڈرز کو آسانی سے دیکھ سکتے ہیں۔"}, {"type": "p", "text": "صفحہ کے سب سے نیچے ایک مکمل چوڑائی والا ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور www.technoisrar.in کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں۔ پورے لے آؤٹ میں box-sizing: border-box، min-width: 0 اور overflow-x: hidden شامل کیا گیا ہے تاکہ طویل HTML کوڈ لائنز کے باوجود موبائل یا ڈیسک ٹاپ پر صفحہ کبھی دائیں جانب نہ کھسکے۔"}, {"type": "p", "text": "ورک فلو 5.1 کے مطابق Related Tools سرچ باکس میں کسی بھی ٹول کا نام لکھ کر آپ فوراً کارڈز فلٹر کر سکتے ہیں اور Activity ٹیب میں اپنی حالیہ ٹول سرگرمی بھی دیکھ سکتے ہیں۔"}, {"type": "p", "text": "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں یکساں SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے جس سے Light Mode اور Dark Mode دونوں میں کاپی رائٹ اور کریڈٹ لائنز صاف پڑھی جا سکتی ہیں۔"}, {"type": "li", "label": "لائیو Related Tools ہب:", "text": "سرچ، سارٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی کارڈ گرڈ میں دستیاب ہیں۔"}, {"type": "li", "label": "یکساں SVG سوشل آئیکنز:", "text": "ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"}, {"type": "li", "label": "لاکڈ ریسپانسیو الائنمنٹ:", "text": "طویل HTML کوڈ سنپٹس کے باوجود اسکرین افقی اسکرول یا دائیں جانب ڈرفٹ نہیں کرتی۔"}, {"type": "li", "label": "چیک لسٹ 5.1:", "text": "موبائل ویو میں ہر بٹن گرڈ، CodeMirror ایڈیٹر اور پینل ویو پورٹ چوڑائی کے اندر وسط میں الائن رہتا ہے۔"}, {"type": "li", "label": "چیک لسٹ 5.2:", "text": "نئے ویب ٹولز اور اپ ڈیٹس حاصل کرنے کے لیے فوٹر سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"}, {"type": "bq", "label": "موبائل تجربہ:", "text": "ریسپانسیو CSS گارڈز اور فکسڈ ایڈیٹر کنٹینر کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"}, {"type": "h3", "text": "6. 5 زبانی فوری آرٹیکل سوئچر اور حتمی نتیجہ"}, {"type": "hr"}, {"type": "p", "text": "اس صارف رہنما کے بالکل اوپر ایک کسٹم Language ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: Roman، Roman Hindi، Only Hindi، English اور Urdu۔ جیسے ہی آپ ڈراپ ڈاؤن کھول کر کوئی دوسری زبان منتخب کرتے ہیں، بغیر صفحہ ری لوڈ کیے پورا رہنما فوراً اسی زبان میں تبدیل ہو جاتا ہے اور Urdu منتخب کرتے ہی تحریر کی سمت خود بخود RTL سیٹ ہو جاتی ہے۔"}, {"type": "p", "text": "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے ڈیفالٹ ہیڈر، سائیڈ بار اور فوٹر کو چھپا کر ایک صاف فل اسکرین ویب ایپ کی طرح چلتا ہے، جس سے ہر ڈیوائس پر زیرو لیگ اور فوری بٹن ریسپانس ملتا ہے۔"}, {"type": "p", "text": "ورک فلو 6.1 کے مطابق آپ اپنی ویب سائٹ یا بلاگ کے قارئین کو جس زبان میں رہنما پڑھانا چاہیں، وہ ڈراپ ڈاؤن سے ایک کلک میں منتخب کر سکتے ہیں اور مکمل 2,500+ الفاظ پر مشتمل رہنما فوراً اسی زبان میں اپ ڈیٹ ہو جاتا ہے۔"}, {"type": "p", "text": "ورک فلو 6.2 کے مطابق آخر میں Israr Tool Zone Advance HTML Viewer PRO ہر ویب ڈویلپر، بلاگر ڈیزائنر، طالب علم اور تخلیق کار کے لیے ایک قابلِ اعتماد روزمرہ کوڈنگ اسٹوڈیو ہے۔ اپنا HTML کوڈ لکھیں یا URL سے فیچ کریں، Editor اور Result ٹیبز سے لائیو آؤٹ پٹ دیکھیں اور اپنا کام محفوظ یا شیئر کریں۔"}, {"type": "li", "label": "فوری 5 زبانی تبدیلی:", "text": "Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک ٹیپ میں فوراً سوئچ کریں۔"}, {"type": "li", "label": "اسٹینڈ الون فل اسکرین بلاگر مطابقت:", "text": "بلاگر تھیم کے غیر ضروری عناصر کو چھپا کر خالص ایپ جیسا تجربہ فراہم کرتا ہے۔"}, {"type": "li", "label": "آل ان ون HTML پروڈکٹیوٹی سوٹ:", "text": "CodeMirror ایڈیٹر، ملٹی پراکسی HTML فیچر، 200 ریکارڈز کوڈ ہسٹری، 30 روزہ ریکوری اور کسٹم JSON بیک اپ ایک ہی فائل میں۔"}, {"type": "li", "label": "چیک لسٹ 6.1:", "text": "ہمیشہ اپنا HTML کوڈ ایڈٹ کرنے کے بعد Result ٹیب پر ٹیپ کر کے لائیو آؤٹ پٹ کی تصدیق کریں۔"}, {"type": "li", "label": "چیک لسٹ 6.2:", "text": "اہم HTML ٹیمپلیٹس اور سنپٹس کا JSON بیک اپ کسٹم فائل نام کے ساتھ ایکسپورٹ کر کے محفوظ رکھیں۔"}, {"type": "bq", "label": "آخری نوٹ:", "text": "ہمیشہ کوڈ لکھنے یا فیچ کرنے کے بعد Result ٹیب پر ٹیپ کر کے لائیو پریویو چیک کریں اور اپنے اہم HTML سنپٹس کا JSON بیک اپ محفوظ رکھیں۔"}]}};

  var LANGS = [
    { id: "roman", name: "Roman", label: "Language:", title: "Israr Tool Zone Advance HTML Viewer PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", label: ARTICLE_TRANSLATIONS.roman_hindi.langLabel, title: ARTICLE_TRANSLATIONS.roman_hindi.title, dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", label: ARTICLE_TRANSLATIONS.only_hindi.langLabel, title: ARTICLE_TRANSLATIONS.only_hindi.title, dir: "ltr" },
    { id: "en", name: "English", label: ARTICLE_TRANSLATIONS.en.langLabel, title: ARTICLE_TRANSLATIONS.en.title, dir: "ltr" },
    { id: "ur", name: "Urdu", label: ARTICLE_TRANSLATIONS.ur.langLabel, title: ARTICLE_TRANSLATIONS.ur.title, dir: "rtl" }
  ];

  var articleBody = document.getElementById("vgArticleBody");
  var articleTitle = document.getElementById("vgArticleTitle");
  var langLabelEl = document.querySelector(".vg-lang-label");
  var langButton = document.getElementById("vgLangBtn");
  var langList = document.getElementById("vgLangList");
  var langDropdown = document.getElementById("vgLangDd");
  if (!articleBody || !langButton || !langList) return;

  var originalBodyHTML = articleBody.innerHTML;
  var originalTitle = articleTitle ? articleTitle.textContent : LANGS[0].title;
  var originalLabel = langLabelEl ? langLabelEl.textContent : "Language:";

  function escText(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTranslatedArticle(langId) {
    var pack = ARTICLE_TRANSLATIONS[langId];
    if (!pack || !Array.isArray(pack.blocks)) return originalBodyHTML;

    var out = [];
    var inList = false;

    function closeListIfOpen() {
      if (inList) {
        out.push("</ul>");
        inList = false;
      }
    }

    for (var i = 0; i < pack.blocks.length; i++) {
      var b = pack.blocks[i];
      if (!b || !b.type) continue;

      if (b.type === "li") {
        if (!inList) {
          out.push("<ul>");
          inList = true;
        }
        if (b.label) {
          out.push("<li><strong>" + escText(b.label) + "</strong> " + escText(b.text) + "</li>");
        } else {
          out.push("<li>" + escText(b.text) + "</li>");
        }
      } else {
        closeListIfOpen();
        if (b.type === "h3") {
          out.push("<h3>" + escText(b.text) + "</h3>");
        } else if (b.type === "hr") {
          out.push("<hr />");
        } else if (b.type === "p") {
          out.push("<p>" + escText(b.text) + "</p>");
        } else if (b.type === "img") {
          out.push(b.html || "");
        } else if (b.type === "bq") {
          if (b.label) {
            out.push("<blockquote><strong>" + escText(b.label) + "</strong> " + escText(b.text) + "</blockquote>");
          } else {
            out.push("<blockquote>" + escText(b.text) + "</blockquote>");
          }
        }
      }
    }
    closeListIfOpen();
    return out.join("\n");
  }

  function updateActiveLanguage(id) {
    document.querySelectorAll(".vg-lang-item").forEach(function(element) {
      element.classList.toggle("active", element.getAttribute("data-id") === id);
    });
  }

  function applyLanguage(id) {
    var language = LANGS.find(function(item) { return item.id === id; }) || LANGS[0];
    articleBody.setAttribute("dir", language.dir);

    if (langLabelEl) {
      langLabelEl.textContent = (language.id === "roman") ? originalLabel : (language.label || "Language:");
    }

    if (language.id === "roman") {
      articleBody.innerHTML = originalBodyHTML;
      if (articleTitle) articleTitle.textContent = originalTitle;
    } else {
      articleBody.innerHTML = renderTranslatedArticle(language.id);
      if (articleTitle) articleTitle.textContent = language.title || originalTitle;
    }

    langButton.textContent = language.name;
    langButton.title = "Selected language: " + language.name;
    updateActiveLanguage(language.id);
  }

  LANGS.forEach(function(language) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "vg-lang-item";
    button.setAttribute("data-id", language.id);
    button.textContent = language.name;
    button.onclick = function(event) {
      event.preventDefault();
      event.stopPropagation();
      applyLanguage(language.id);
      langList.classList.remove("open");
      langButton.classList.remove("open");
      langButton.setAttribute("aria-expanded", "false");
    };
    langList.appendChild(button);
  });

  langButton.onclick = function(event) {
    event.preventDefault();
    event.stopPropagation();
    var open = langList.classList.toggle("open");
    langButton.classList.toggle("open", open);
    langButton.setAttribute("aria-expanded", String(open));
  };

  document.addEventListener("click", function(event) {
    if (langDropdown && !langDropdown.contains(event.target)) {
      langList.classList.remove("open");
      langButton.classList.remove("open");
      langButton.setAttribute("aria-expanded", "false");
    }
  });

  applyLanguage("roman");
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
      try { return JSON.parse(localStorage.getItem("israr_htmlviewer_history") || "[]") || []; } catch (e) { return []; }
    }
    function writeHistSafe(arr) {
      try { localStorage.setItem("israr_htmlviewer_history", JSON.stringify(arr || [])); } catch (e) {}
    }
    function readRecSafe() {
      try { return JSON.parse(localStorage.getItem("israr_htmlviewer_recovery") || "[]") || []; } catch (e) { return []; }
    }
    function writeRecSafe(arr) {
      try { localStorage.setItem("israr_htmlviewer_recovery", JSON.stringify(arr || [])); } catch (e) {}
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
              '<button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.text || "") + '">Code Copy</button>' +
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
      subPageTitle.innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Manager (30 Days Auto-Delete)';
      renderRecList();
      showSubOverlay();
    }

    function openBackupView() {
      var defName = "IsrarToolZone_HTMLViewer_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML =
        '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">← Back</button>' +
        '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' +
        '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';

      subPageContentBody.innerHTML =
        '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
          '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Code History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' +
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
        if (!raw) raw = "IsrarToolZone_HTMLViewer_History_" + new Date().toISOString().slice(0, 10);
        var fname = raw.replace(/[\/:*?"<>|]+/g, "_");
        if (!/\.json$/i.test(fname)) fname += ".json";
        var payload = {
          app: "Israr Tool Zone Advance HTML Viewer PRO",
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


/* Israr Tool Zone Article Divider - app.js */


/* ===== Script Block 1 ===== */

/* Three-line Drawer Menu Controller */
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

  function toggleDrawer(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!drawer) return;
    if (drawer.classList.contains("open")) closeDrawer();
    else openDrawer();
  }

  if (menuToggle) menuToggle.addEventListener("click", toggleDrawer);
  if (drawerClose) drawerClose.addEventListener("click", function(e) { e.preventDefault(); closeDrawer(); });
  if (overlay) overlay.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") closeDrawer();
  });

  var menuHistory = document.getElementById("vg-menu-history");
  if (menuHistory) {
    menuHistory.addEventListener("click", function(e) {
      e.preventDefault();
      closeDrawer();
      var sec = document.getElementById("historyListBox");
      if (sec) {
        sec.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

  var menuRec = document.getElementById("vg-menu-recovery");
  if (menuRec) {
    menuRec.addEventListener("click", function(e) {
      e.preventDefault();
      closeDrawer();
      if (typeof window.openRecoveryFullPage === "function") window.openRecoveryFullPage();
    });
  }

  var menuBak = document.getElementById("vg-menu-backup");
  if (menuBak) {
    menuBak.addEventListener("click", function(e) {
      e.preventDefault();
      closeDrawer();
      if (typeof window.openBackupFullPage === "function") window.openBackupFullPage();
    });
  }
})();



/* ===== Script Block 2 ===== */

/* Upper 30 Themes + Dark Mode Sync (Default Theme 13 + Full Component Sync) */
(function() {
  var upperThemes = [
    { name: "Electric Indigo", accent: "#a5b4fc", border: "rgba(99, 102, 241, 0.38)", bg: "#0a0a1a", panel: "linear-gradient(145deg, #171738, #0a0a1a)", card: "linear-gradient(145deg, #252554, #0f0f26)", btn: "linear-gradient(135deg, #343473, #151536)", header: "linear-gradient(115deg, #4f46e5 0%, #6366f1 50%, #a5b4fc 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(99, 102, 241, 0.2), transparent 42%), linear-gradient(135deg, #0a0a1a 0%, #171738 100%)" },
    { name: "Cyberpunk Neon", accent: "#c084fc", border: "rgba(147, 51, 234, 0.38)", bg: "#050508", panel: "linear-gradient(145deg, #18122b, #090614)", card: "linear-gradient(145deg, #23193a, #100b1e)", btn: "linear-gradient(135deg, #2e1a47, #130922)", header: "linear-gradient(115deg, #9333ea 0%, #c084fc 50%, #f43f5e 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(147, 51, 234, 0.2), transparent 42%), linear-gradient(135deg, #0f081c 0%, #1a0b2e 100%)" },
    { name: "Emerald Matrix", accent: "#34d399", border: "rgba(16, 185, 129, 0.38)", bg: "#02120a", panel: "linear-gradient(145deg, #062816, #02120a)", card: "linear-gradient(145deg, #0b3820, #041a0e)", btn: "linear-gradient(135deg, #0f4a29, #052112)", header: "linear-gradient(115deg, #059669 0%, #10b981 50%, #34d399 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(16, 185, 129, 0.2), transparent 42%), linear-gradient(135deg, #02120a 0%, #062816 100%)" },
    { name: "Royal Purple", accent: "#c084fc", border: "rgba(147, 51, 234, 0.38)", bg: "#10071a", panel: "linear-gradient(145deg, #241038, #10071a)", card: "linear-gradient(145deg, #381856, #1b0c2b)", btn: "linear-gradient(135deg, #4b2075, #220e36)", header: "linear-gradient(115deg, #6b21a8 0%, #9333ea 50%, #c084fc 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(147, 51, 234, 0.2), transparent 42%), linear-gradient(135deg, #10071a 0%, #241038 100%)" },
    { name: "Crimson Spark", accent: "#fca5a5", border: "rgba(239, 68, 68, 0.38)", bg: "#140505", panel: "linear-gradient(145deg, #2b0f0f, #140505)", card: "linear-gradient(145deg, #451717, #1f0808)", btn: "linear-gradient(135deg, #5c2020, #260a0a)", header: "linear-gradient(115deg, #dc2626 0%, #ef4444 50%, #fca5a5 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(239, 68, 68, 0.2), transparent 42%), linear-gradient(135deg, #140505 0%, #2b0f0f 100%)" },
    { name: "Deep Ocean", accent: "#38bdf8", border: "rgba(14, 165, 233, 0.38)", bg: "#02101a", panel: "linear-gradient(145deg, #0a2538, #02101a)", card: "linear-gradient(145deg, #0f3754, #051b2b)", btn: "linear-gradient(135deg, #164a70, #082236)", header: "linear-gradient(115deg, #0284c7 0%, #0ea5e9 50%, #38bdf8 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(14, 165, 233, 0.2), transparent 42%), linear-gradient(135deg, #02101a 0%, #0a2538 100%)" },
    { name: "Golden Sunset", accent: "#fcd34d", border: "rgba(245, 158, 11, 0.38)", bg: "#171203", panel: "linear-gradient(145deg, #332706, #171203)", card: "linear-gradient(145deg, #52400a, #211904)", btn: "linear-gradient(135deg, #6e550d, #2d2306)", header: "linear-gradient(115deg, #d97706 0%, #f59e0b 50%, #fcd34d 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(245, 158, 11, 0.2), transparent 42%), linear-gradient(135deg, #171203 0%, #332706 100%)" },
    { name: "Midnight Charcoal", accent: "#9ca3af", border: "rgba(156, 163, 175, 0.35)", bg: "#111111", panel: "linear-gradient(145deg, #222222, #111111)", card: "linear-gradient(145deg, #333333, #1a1a1a)", btn: "linear-gradient(135deg, #444444, #222222)", header: "linear-gradient(115deg, #374151 0%, #4b5563 50%, #9ca3af 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(107, 114, 128, 0.2), transparent 42%), linear-gradient(135deg, #111111 0%, #222222 100%)" },
    { name: "Neon Turquoise", accent: "#5eead4", border: "rgba(20, 184, 166, 0.38)", bg: "#011616", panel: "linear-gradient(145deg, #032d2d, #011616)", card: "linear-gradient(145deg, #064545, #021f1f)", btn: "linear-gradient(135deg, #095c5c, #032d2d)", header: "linear-gradient(115deg, #0d9488 0%, #14b8a6 50%, #5eead4 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(20, 184, 166, 0.2), transparent 42%), linear-gradient(135deg, #011616 0%, #032d2d 100%)" },
    { name: "Amethyst Glow", accent: "#e879f9", border: "rgba(192, 132, 252, 0.38)", bg: "#16061a", panel: "linear-gradient(145deg, #2e0d36, #16061a)", card: "linear-gradient(145deg, #471454, #210826)", btn: "linear-gradient(135deg, #5e1c6e, #2c0b33)", header: "linear-gradient(115deg, #a21caf 0%, #c084fc 50%, #e879f9 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(192, 132, 252, 0.2), transparent 42%), linear-gradient(135deg, #16061a 0%, #2e0d36 100%)" },
    { name: "Neon Lime", accent: "#bef264", border: "rgba(132, 204, 22, 0.38)", bg: "#081404", panel: "linear-gradient(145deg, #132e09, #081404)", card: "linear-gradient(145deg, #1f470e, #0d2106)", btn: "linear-gradient(135deg, #2b6114, #122b08)", header: "linear-gradient(115deg, #65a30d 0%, #84cc16 50%, #bef264 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(132, 204, 22, 0.2), transparent 42%), linear-gradient(135deg, #081404 0%, #132e09 100%)" },
    { name: "Sunset Coral", accent: "#fdba74", border: "rgba(249, 115, 22, 0.38)", bg: "#1a0808", panel: "linear-gradient(145deg, #381212, #1a0808)", card: "linear-gradient(145deg, #591d1d, #260c0c)", btn: "linear-gradient(135deg, #752626, #331010)", header: "linear-gradient(115deg, #ea580c 0%, #f97316 50%, #fdba74 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(249, 115, 22, 0.2), transparent 42%), linear-gradient(135deg, #1a0808 0%, #381212 100%)" },
    { name: "Default Navy Orange", accent: "#ffb347", border: "rgba(255, 147, 40, 0.28)", bg: "#090d16", panel: "linear-gradient(145deg, #151b2a, #0c111d)", card: "linear-gradient(145deg, #211e1b, #121722)", btn: "linear-gradient(135deg, #1f293d, #111827)", header: "linear-gradient(115deg, #e95a00 0%, #ff8500 45%, #ffb347 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(255, 133, 0, 0.16), transparent 42%), radial-gradient(circle at 100% 100%, rgba(119, 75, 190, 0.18), transparent 45%), linear-gradient(135deg, #101827 0%, #17152b 48%, #101827 100%)" },
    { name: "Deep Ruby", accent: "#f472b6", border: "rgba(219, 39, 119, 0.38)", bg: "#1c040d", panel: "linear-gradient(145deg, #3d091d, #1c040d)", card: "linear-gradient(145deg, #5e0e2d, #2a0614)", btn: "linear-gradient(135deg, #7d133c, #38081b)", header: "linear-gradient(115deg, #be185d 0%, #db2777 50%, #f472b6 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(219, 39, 119, 0.2), transparent 42%), linear-gradient(135deg, #1c040d 0%, #3d091d 100%)" },
    { name: "Nordic Frost", accent: "#7dd3fc", border: "rgba(2, 132, 199, 0.38)", bg: "#0a1118", panel: "linear-gradient(145deg, #132232, #0a1118)", card: "linear-gradient(145deg, #1d364f, #0f1b26)", btn: "linear-gradient(135deg, #284c6e, #142536)", header: "linear-gradient(115deg, #0369a1 0%, #0284c7 50%, #7dd3fc 100%)", footer: "radial-gradient(circle at 0% 0%, rgba(2, 132, 199, 0.2), transparent 42%), linear-gradient(135deg, #0a1118 0%, #132232 100%)" },
    { name: "Obsidian Gold", accent: "#fbbf24", border: "rgba(251, 191, 36, 0.38)", bg: "#100b04", panel: "linear-gradient(145deg, #2a1c08, #100b04)", card: "linear-gradient(145deg, #49300b, #2a1c08)", btn: "linear-gradient(135deg, #60420d, #2a1c08)", header: "linear-gradient(115deg, #b77908 0%, #fbbf24 100%)", footer: "radial-gradient(circle at 0% 0%, #b7790833, transparent 48%), linear-gradient(135deg, #100b04, #2a1c08)" },
    { name: "Ice Crystal", accent: "#bae6fd", border: "rgba(56, 189, 248, 0.38)", bg: "#07131f", panel: "linear-gradient(145deg, #102a40, #07131f)", card: "linear-gradient(145deg, #183d59, #102a40)", btn: "linear-gradient(135deg, #205578, #102a40)", header: "linear-gradient(115deg, #0284c7 0%, #bae6fd 100%)", footer: "radial-gradient(circle at 0% 0%, #0284c733, transparent 48%), linear-gradient(135deg, #07131f, #102a40)" },
    { name: "Rose Quartz", accent: "#f9a8d4", border: "rgba(244, 114, 182, 0.38)", bg: "#1b0912", panel: "linear-gradient(145deg, #351324, #1b0912)", card: "linear-gradient(145deg, #4a1b31, #351324)", btn: "linear-gradient(135deg, #642342, #351324)", header: "linear-gradient(115deg, #db2777 0%, #f9a8d4 100%)", footer: "radial-gradient(circle at 0% 0%, #db277733, transparent 48%), linear-gradient(135deg, #1b0912, #351324)" },
    { name: "Arctic Aurora", accent: "#99f6e4", border: "rgba(20, 184, 166, 0.38)", bg: "#04191b", panel: "linear-gradient(145deg, #073235, #04191b)", card: "linear-gradient(145deg, #0b4546, #073235)", btn: "linear-gradient(135deg, #12615c, #073235)", header: "linear-gradient(115deg, #14b8a6 0%, #99f6e4 100%)", footer: "radial-gradient(circle at 0% 0%, #14b8a633, transparent 48%), linear-gradient(135deg, #04191b, #073235)" },
    { name: "Royal Sapphire", accent: "#93c5fd", border: "rgba(59, 130, 246, 0.38)", bg: "#050c27", panel: "linear-gradient(145deg, #101c48, #050c27)", card: "linear-gradient(145deg, #192b63, #101c48)", btn: "linear-gradient(135deg, #253d86, #101c48)", header: "linear-gradient(115deg, #3b82f6 0%, #93c5fd 100%)", footer: "radial-gradient(circle at 0% 0%, #3b82f633, transparent 48%), linear-gradient(135deg, #050c27, #101c48)" },
    { name: "Copper Luxe", accent: "#fdba74", border: "rgba(251, 146, 60, 0.38)", bg: "#190d08", panel: "linear-gradient(145deg, #32190e, #190d08)", card: "linear-gradient(145deg, #4c2515, #32190e)", btn: "linear-gradient(135deg, #68351b, #32190e)", header: "linear-gradient(115deg, #c26932 0%, #fdba74 100%)", footer: "radial-gradient(circle at 0% 0%, #c2693233, transparent 48%), linear-gradient(135deg, #190d08, #32190e)" },
    { name: "Phantom Violet", accent: "#c4b5fd", border: "rgba(139, 92, 246, 0.38)", bg: "#10091e", panel: "linear-gradient(145deg, #201039, #10091e)", card: "linear-gradient(145deg, #301653, #201039)", btn: "linear-gradient(135deg, #432070, #201039)", header: "linear-gradient(115deg, #8b5cf6 0%, #c4b5fd 100%)", footer: "radial-gradient(circle at 0% 0%, #8b5cf633, transparent 48%), linear-gradient(135deg, #10091e, #201039)" },
    { name: "Jade Empire", accent: "#a7f3d0", border: "rgba(16, 185, 129, 0.38)", bg: "#04130e", panel: "linear-gradient(145deg, #09271b, #04130e)", card: "linear-gradient(145deg, #103c29, #09271b)", btn: "linear-gradient(135deg, #185338, #09271b)", header: "linear-gradient(115deg, #059669 0%, #a7f3d0 100%)", footer: "radial-gradient(circle at 0% 0%, #05966933, transparent 48%), linear-gradient(135deg, #04130e, #09271b)" },
    { name: "Ruby Diamond", accent: "#fda4af", border: "rgba(225, 29, 72, 0.38)", bg: "#1a0610", panel: "linear-gradient(145deg, #340b20, #1a0610)", card: "linear-gradient(145deg, #4b102d, #340b20)", btn: "linear-gradient(135deg, #67153e, #340b20)", header: "linear-gradient(115deg, #e11d48 0%, #fda4af 100%)", footer: "radial-gradient(circle at 0% 0%, #e11d4833, transparent 48%), linear-gradient(135deg, #1a0610, #340b20)" },
    { name: "Solar Flare", accent: "#fde68a", border: "rgba(245, 158, 11, 0.38)", bg: "#1a1002", panel: "linear-gradient(145deg, #332006, #1a1002)", card: "linear-gradient(145deg, #4b2d08, #332006)", btn: "linear-gradient(135deg, #68400a, #332006)", header: "linear-gradient(115deg, #f59e0b 0%, #fde68a 100%)", footer: "radial-gradient(circle at 0% 0%, #f59e0b33, transparent 48%), linear-gradient(135deg, #1a1002, #332006)" },
    { name: "Blue Steel", accent: "#cbd5e1", border: "rgba(148, 163, 184, 0.35)", bg: "#0a111a", panel: "linear-gradient(145deg, #172331, #0a111a)", card: "linear-gradient(145deg, #223548, #172331)", btn: "linear-gradient(135deg, #2e465d, #172331)", header: "linear-gradient(115deg, #64748b 0%, #cbd5e1 100%)", footer: "radial-gradient(circle at 0% 0%, #64748b33, transparent 48%), linear-gradient(135deg, #0a111a, #172331)" },
    { name: "Toxic Neon", accent: "#d9f99d", border: "rgba(132, 204, 22, 0.38)", bg: "#091303", panel: "linear-gradient(145deg, #172b08, #091303)", card: "linear-gradient(145deg, #25420c, #172b08)", btn: "linear-gradient(135deg, #365e11, #172b08)", header: "linear-gradient(115deg, #84cc16 0%, #d9f99d 100%)", footer: "radial-gradient(circle at 0% 0%, #84cc1633, transparent 48%), linear-gradient(135deg, #091303, #172b08)" },
    { name: "Berry Champagne", accent: "#f5d0fe", border: "rgba(192, 132, 252, 0.38)", bg: "#190b17", panel: "linear-gradient(145deg, #30152b, #190b17)", card: "linear-gradient(145deg, #48203f, #30152b)", btn: "linear-gradient(135deg, #612b53, #30152b)", header: "linear-gradient(115deg, #c084fc 0%, #f5d0fe 100%)", footer: "radial-gradient(circle at 0% 0%, #c084fc33, transparent 48%), linear-gradient(135deg, #190b17, #30152b)" },
    { name: "Volcanic Ember", accent: "#fdba74", border: "rgba(249, 115, 22, 0.38)", bg: "#190805", panel: "linear-gradient(145deg, #35110a, #190805)", card: "linear-gradient(145deg, #4e190d, #35110a)", btn: "linear-gradient(135deg, #6d2412, #35110a)", header: "linear-gradient(115deg, #f97316 0%, #fdba74 100%)", footer: "radial-gradient(circle at 0% 0%, #f9731633, transparent 48%), linear-gradient(135deg, #190805, #35110a)" },
    { name: "Moonlight Teal", accent: "#a5f3fc", border: "rgba(6, 182, 212, 0.38)", bg: "#041317", panel: "linear-gradient(145deg, #09272d, #041317)", card: "linear-gradient(145deg, #10383f, #09272d)", btn: "linear-gradient(135deg, #174c55, #09272d)", header: "linear-gradient(115deg, #06b6d4 0%, #a5f3fc 100%)", footer: "radial-gradient(circle at 0% 0%, #06b6d433, transparent 48%), linear-gradient(135deg, #041317, #09272d)" }
  ];

  var idx = parseInt(localStorage.getItem("bst_theme_idx_v2") || "13", 10);
  if (!Number.isFinite(idx) || idx < 1 || idx > 30) idx = 13;
  var darkOn = localStorage.getItem("bst_dark_mode") !== "false";

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    localStorage.setItem("bst_theme_idx_v2", idx);
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = idx;
    var st = document.getElementById("darkmodeStatus");
    if (st) st.textContent = darkOn ? "On" : "Off";

    var lightLinkColors = [
      "#4f46e5", "#9333ea", "#059669", "#7e22ce", "#dc2626",
      "#0284c7", "#d97706", "#374151", "#0d9488", "#a21caf",
      "#4d7c0f", "#ea580c", "#e95a00", "#be185d", "#0369a1",
      "#b45309", "#0284c7", "#db2777", "#0f766e", "#2563eb",
      "#c2410c", "#7c3aed", "#047857", "#e11d48", "#d97706",
      "#475569", "#65a30d", "#9333ea", "#ea580c", "#0891b2"
    ];
    document.documentElement.style.setProperty("--link-light-accent", lightLinkColors[idx - 1] || "#4f46e5");

    if (!darkOn) {
      document.body.classList.add("light-mode");
      ["--bg", "--panel-bg", "--card-bg", "--btn-bg", "--header-bg", "--footer-bg", "--accent", "--border"].forEach(function(v) {
        document.documentElement.style.removeProperty(v);
      });
      return;
    }
    document.body.classList.remove("light-mode");
    var t = upperThemes[idx - 1] || upperThemes[12];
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
    localStorage.setItem("bst_dark_mode", darkOn);
    syncUpperTheme(idx);
  };

  syncUpperTheme(idx);
})();



/* ===== Script Block 3 ===== */

/* 1) Circle Counter Loader (1 to 100) + LocalStorage History + 4 Buttons (Download | Info | Share | Delete) */
(function() {
  var divTimer = null;
  var AD_HISTORY_KEY = "israr_article_divider_history_v1";
  var AD_TRASH_KEY = "israr_article_divider_trash_v1";
  var MAX_AD_HISTORY = 200;

  window.vgShowToast = function(msg, kind) {
    if (!msg) return;
    try {
      var errEl = document.getElementById("errorMessageContainer");
      if (errEl && kind === "err") {
        errEl.innerHTML = '<div style="font-size:11.5px;font-weight:700;color:var(--red);margin-top:6px;">' + String(msg).replace(/</g, "&lt;") + '</div>';
      }
    } catch (e) {}
    try {
      var host = document.getElementById("vgToastHost");
      if (!host) {
        host = document.createElement("div");
        host.id = "vgToastHost";
        document.body.appendChild(host);
      }
      host.className = kind === "err" ? "vg-toast-err" : "vg-toast-ok";
      host.textContent = msg;
      host.classList.add("vg-toast-show");
      clearTimeout(window.__vgToastTimer);
      window.__vgToastTimer = setTimeout(function() { host.classList.remove("vg-toast-show"); }, 2600);
    } catch (e2) {}
  };

  function getWordsCount(str) {
    if (!str) return 0;
    var t = String(str).trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }

  function getSentencesCount(str) {
    if (!str) return 0;
    var matches = String(str).trim().split(/[.!?&#2404;\n]+/).map(function(s) { return s.trim(); }).filter(Boolean);
    return matches.length;
  }

  function getParagraphsCount(str) {
    if (!str) return 0;
    var paras = String(str).trim().split(/\n\s*\n/).map(function(p) { return p.trim(); }).filter(Boolean);
    return paras.length || (String(str).trim() ? 1 : 0);
  }

  function getCurrentPageShareUrl() {
    var candidates = [];
    try {
      if (window.top && window.top.location && window.top.location.href && window.top.location.href.indexOf("http") === 0) {
        candidates.push(window.top.location.href);
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window && window.parent.location && window.parent.location.href && window.parent.location.href.indexOf("http") === 0) {
        candidates.push(window.parent.location.href);
      }
    } catch (e) {}
    try {
      if (window.location && window.location.href && window.location.href.indexOf("http") === 0) {
        candidates.push(window.location.href);
      }
    } catch (e) {}
    try {
      if (document.referrer && document.referrer.indexOf("http") === 0) {
        candidates.push(document.referrer);
      }
    } catch (e) {}

    for (var i = 0; i < candidates.length; i++) {
      var u = candidates[i];
      if (u && u.indexOf("srcdoc") === -1) {
        return u.split("#")[0];
      }
    }
    return "https://isrartoolzone.blogspot.com/p/article-divider-split-text-into-200.html";
  }

  function collectDividedPartsFromDom() {
    var parts = [];
    var boxes = document.querySelectorAll("#resultBox .article-box");
    for (var i = 0; i < boxes.length; i++) {
      var p = boxes[i].querySelector("p");
      if (p && p.textContent.trim()) {
        parts.push(p.textContent.trim());
      }
    }
    return parts;
  }

  function getHistoryList() {
    try {
      var list = JSON.parse(localStorage.getItem(AD_HISTORY_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function setHistoryList(list) {
    try {
      localStorage.setItem(AD_HISTORY_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function saveResultToLocalHistory(rawText, numParts) {
    try {
      var parts = collectDividedPartsFromDom();
      if (!parts.length && rawText) {
        var words = rawText.trim().split(/\s+/);
        var count = Math.max(1, Math.min(200, parseInt(numParts, 10) || 1));
        var perBox = Math.ceil(words.length / count);
        for (var i = 0; i < words.length; i += perBox) {
          parts.push(words.slice(i, i + perBox).join(" "));
        }
      }
      if (!parts.length) return;

      var list = getHistoryList();
      var titlePreview = rawText.trim().slice(0, 48).replace(/\s+/g, " ");
      if (rawText.trim().length > 48) titlePreview += "...";

      var entry = {
        id: "ad_" + Date.now(),
        title: titlePreview || "Divided Article",
        fullText: rawText,
        partsCount: parts.length,
        wordsCount: getWordsCount(rawText),
        charsCount: rawText.length,
        sentencesCount: getSentencesCount(rawText),
        paragraphsCount: getParagraphsCount(rawText),
        parts: parts,
        time: new Date().toLocaleString()
      };

      if (list.length === 0 || list[0].fullText !== rawText || list[0].partsCount !== parts.length) {
        list.unshift(entry);
        if (list.length > MAX_AD_HISTORY) list = list.slice(0, MAX_AD_HISTORY);
        setHistoryList(list);
      }

      renderHistoryCards();
    } catch (e) {}
  }

  function renderHistoryCards() {
    var box = document.getElementById("historyListBox");
    var counter = document.getElementById("historyCounter");
    if (!box) return;

    var list = getHistoryList();
    if (counter) counter.textContent = "(" + list.length + ")";

    if (!list.length) {
      box.innerHTML = '<p style="text-align:center; color:var(--muted); font-size:11px; padding:15px;">Your recent work will be saved here.</p>';
      return;
    }

    var out = "";
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var safeTitle = String(it.title || "Divided Article").replace(/</g, "&lt;");
      var safeTime = String(it.time || "").replace(/</g, "&lt;");
      var wordsNum = it.wordsCount || getWordsCount(it.fullText || "");
      out += '<div class="history-item-card" data-ad-local="1" onclick="adLoadHistoryToWorkspace(' + i + ')">' +
        '<div class="history-item-top">' +
          '<span class="history-item-title">#' + (list.length - i) + ' ' + safeTitle + ' (' + wordsNum + ' Words)</span>' +
          '<span>' + safeTime + '</span>' +
        '</div>' +
        '<div class="history-item-buttons" onclick="event.stopPropagation()">' +
          '<button type="button" class="h-btn" onclick="adDownloadHistoryText(' + i + ')"><i class="fas fa-download"></i> Download</button>' +
          '<button type="button" class="h-btn info" onclick="adOpenHistoryInfoPage(' + i + ')"><i class="fas fa-circle-info"></i> Info</button>' +
          '<button type="button" class="h-btn" onclick="adShareHistoryPageLink(' + i + ')"><i class="fas fa-share-nodes"></i> Share</button>' +
          '<button type="button" class="h-btn del" onclick="adDeleteHistoryItem(' + i + ')"><i class="fas fa-trash"></i> Delete</button>' +
        '</div>' +
      '</div>';
    }
    box.innerHTML = out;
  }

  window.renderHistory = renderHistoryCards;

  /* Load saved item back into editor if user taps the card */
  window.adLoadHistoryToWorkspace = function(idx) {
    try {
      var list = getHistoryList();
      var item = list[idx];
      if (!item) return;
      var ta = document.getElementById("articleInput");
      var numInp = document.getElementById("numBoxesInput");
      if (ta && item.fullText) {
        ta.value = item.fullText;
        if (typeof window.updateWordCount === "function") window.updateWordCount();
      }
      if (numInp && item.partsCount) {
        numInp.value = item.partsCount;
      }
      var resBox = document.getElementById("resultBox");
      if (resBox && Array.isArray(item.parts) && item.parts.length) {
        var htmlParts = '<div class="grid-container">';
        for (var i = 0; i < item.parts.length; i++) {
          var pt = String(item.parts[i]);
          var wc = getWordsCount(pt);
          htmlParts += '<div class="article-box">' +
            '<h4>Part ' + (i + 1) + ' of ' + item.parts.length + '</h4>' +
            '<button type="button" class="copy-box-btn" onclick="adCopySingleBox(this)"><i class="fas fa-copy"></i> Copy</button>' +
            '<p>' + pt.replace(/</g, "&lt;") + '</p>' +
            '<div class="article-box-meta"><span>Words: ' + wc + '</span><span>Chars: ' + pt.length + '</span></div>' +
          '</div>';
        }
        htmlParts += '</div>';
        resBox.innerHTML = htmlParts;
      }
    } catch (e) {}
  };

  window.adCopySingleBox = function(btn) {
    var box = btn ? btn.closest(".article-box") : null;
    var p = box ? box.querySelector("p") : null;
    if (!p) return;
    var txt = p.textContent || "";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function() {
        btn.innerHTML = '<i class="fas fa-check"></i> Copied';
        setTimeout(function() { btn.innerHTML = '<i class="fas fa-copy"></i> Copy'; }, 1400);
      });
    }
  };

  /* 1) DOWNLOAD BUTTON: Downloads the entire original full text as a .txt file */
  window.adDownloadHistoryText = function(idx) {
    try {
      var list = getHistoryList();
      var item = list[idx];
      if (!item) return;
      var fullArticle = item.fullText ? String(item.fullText) : (Array.isArray(item.parts) ? item.parts.join("\n\n") : "");
      if (!fullArticle.trim()) {
        window.vgShowToast("No text found to download!", "err");
        return;
      }
      var blob = new Blob([fullArticle], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "article-full-text-" + (list.length - idx) + ".txt";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function() {
        try { URL.revokeObjectURL(url); } catch (e) {}
      }, 20000);
      window.vgShowToast("Full text downloaded!", "ok");
    } catch (e) {
      window.vgShowToast("Download failed!", "err");
    }
  };

  /* 2) INFO BUTTON: Opens full page showing ONLY complete details of the full original article (NO divided parts) */
  window.adOpenHistoryInfoPage = function(idx) {
    try {
      var list = getHistoryList();
      var item = list[idx];
      if (!item) return;

      var fullArticle = item.fullText ? String(item.fullText) : "";
      var totalWords = item.wordsCount || getWordsCount(fullArticle);
      var totalChars = item.charsCount || fullArticle.length;
      var charsNoSpace = fullArticle.replace(/\s+/g, "").length;
      var totalSentences = item.sentencesCount || getSentencesCount(fullArticle);
      var totalParagraphs = item.paragraphsCount || getParagraphsCount(fullArticle);
      var readMinutes = Math.max(1, Math.ceil(totalWords / 200));
      var savedTime = item.time || new Date().toLocaleString();

      var sp = document.getElementById("subPageView");
      var st = document.getElementById("subPageTitle");
      var sa = document.getElementById("subPageActionButtons");
      var sb = document.getElementById("subPageContentBody");

      if (!sp || !sb) return;

      if (st) st.innerHTML = '<i class="fas fa-circle-info"></i> Article Complete Details';
      if (sa) {
        sa.className = "sec-actions ad-three-btn-row";
        sa.innerHTML =
          '<button type="button" class="sec-btn" onclick="adDownloadHistoryText(' + idx + ')"><i class="fas fa-download"></i> Download Text</button>' +
          '<button type="button" class="sec-btn" onclick="adCopyFullInfoArticle(' + idx + ')"><i class="fas fa-copy"></i> Copy Full Text</button>' +
          '<button type="button" class="sec-btn danger" onclick="document.getElementById(\'subPageView\').style.display=\'none\';"><i class="fas fa-arrow-left"></i> Back</button>';
      }

      sb.innerHTML =
        '<div class="ad-info-stats-grid">' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Total Words</div><div class="ad-info-stat-val">' + totalWords + '</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Characters (With Spaces)</div><div class="ad-info-stat-val">' + totalChars + '</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Characters (No Spaces)</div><div class="ad-info-stat-val">' + charsNoSpace + '</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Sentences</div><div class="ad-info-stat-val">' + totalSentences + '</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Paragraphs</div><div class="ad-info-stat-val">' + totalParagraphs + '</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Est. Reading Time</div><div class="ad-info-stat-val">~' + readMinutes + ' Min</div></div>' +
          '<div class="ad-info-stat-card"><div class="ad-info-stat-label">Saved Date &amp; Time</div><div class="ad-info-stat-val" style="font-size:12px;">' + String(savedTime).replace(/</g, "&lt;") + '</div></div>' +
        '</div>' +
        '<div class="box">' +
          '<label style="margin-bottom:8px;font-size:13px;color:var(--accent, var(--orange-light));"><i class="fas fa-file-lines"></i> Complete Original Article Text</label>' +
          '<div class="ad-info-full-article-box">' + fullArticle.replace(/</g, "&lt;") + '</div>' +
        '</div>';

      sp.style.display = "flex";
      sp.scrollTop = 0;
    } catch (e) {}
  };

  window.adCopyFullInfoArticle = function(idx) {
    try {
      var list = getHistoryList();
      var item = list[idx];
      if (!item || !item.fullText) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.fullText).then(function() {
          window.vgShowToast("Full article text copied!", "ok");
        });
      }
    } catch (e) {}
  };

  /* 3) SHARE BUTTON: Directly triggers native mobile share with ONLY the current page URL (no extra popup, no extra text) */
  window.adShareHistoryPageLink = function(idx) {
    var pageUrl = getCurrentPageShareUrl();
    if (navigator.share) {
      navigator.share({
        url: pageUrl
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pageUrl).then(function() {
            window.vgShowToast("Page link copied!", "ok");
          });
        }
      });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pageUrl).then(function() {
        window.vgShowToast("Page link copied!", "ok");
      });
    }
  };

  /* 4) DELETE BUTTON: Moves deleted item to Recovery Trash Bin and removes from History */
  window.adDeleteHistoryItem = function(idx) {
    try {
      var list = getHistoryList();
      var removed = list.splice(idx, 1);
      setHistoryList(list);
      if (removed && removed[0]) {
        try {
          var trash = JSON.parse(localStorage.getItem(AD_TRASH_KEY) || "[]");
          if (!Array.isArray(trash)) trash = [];
          removed[0].deletedAt = new Date().toLocaleString();
          trash.unshift(removed[0]);
          localStorage.setItem(AD_TRASH_KEY, JSON.stringify(trash));
        } catch (e) {}
      }
      renderHistoryCards();
      window.vgShowToast("Moved to Recovery Trash Bin!", "ok");
    } catch (e) {}
  };

  /* Recovery Page Handler so deleted items can be restored */
  window.openRecoveryFullPage = function() {
    var sp = document.getElementById("subPageView");
    var st = document.getElementById("subPageTitle");
    var sa = document.getElementById("subPageActionButtons");
    var sb = document.getElementById("subPageContentBody");
    if (!sp || !sb) return;

    var trash = [];
    try {
      trash = JSON.parse(localStorage.getItem(AD_TRASH_KEY) || "[]");
      if (!Array.isArray(trash)) trash = [];
    } catch (e) { trash = []; }

    if (st) st.innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Trash Bin (' + trash.length + ')';
    if (sa) {
      sa.className = "sec-actions";
      sa.innerHTML =
        '<button type="button" class="sec-btn danger" style="padding:0 12px;" onclick="adEmptyTrashBin()"><i class="fas fa-trash"></i> Empty Trash</button>' +
        '<button type="button" class="sec-btn" style="padding:0 12px;" onclick="document.getElementById(\'subPageView\').style.display=\'none\';"><i class="fas fa-arrow-left"></i> Back</button>';
    }

    if (!trash.length) {
      sb.innerHTML = '<div class="box" style="text-align:center;color:var(--muted);padding:30px;">Recovery Trash Bin is empty.</div>';
    } else {
      var rows = '<div class="history-list-box" style="max-height:none;">';
      for (var i = 0; i < trash.length; i++) {
        var it = trash[i];
        var safeTitle = String(it.title || "Deleted Article").replace(/</g, "&lt;");
        var safeDel = String(it.deletedAt || it.time || "").replace(/</g, "&lt;");
        rows += '<div class="history-item-card">' +
          '<div class="history-item-top">' +
            '<span class="history-item-title">' + safeTitle + ' (' + (it.wordsCount || 0) + ' Words)</span>' +
            '<span>' + safeDel + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button type="button" class="h-btn info" onclick="adRestoreTrashItem(' + i + ')"><i class="fas fa-rotate-left"></i> Restore</button>' +
            '<button type="button" class="h-btn del" onclick="adPermanentDeleteTrashItem(' + i + ')"><i class="fas fa-xmark"></i> Permanent Delete</button>' +
          '</div>' +
        '</div>';
      }
      rows += '</div>';
      sb.innerHTML = rows;
    }

    sp.style.display = "flex";
  };

  window.adRestoreTrashItem = function(idx) {
    try {
      var trash = JSON.parse(localStorage.getItem(AD_TRASH_KEY) || "[]");
      var item = trash.splice(idx, 1)[0];
      localStorage.setItem(AD_TRASH_KEY, JSON.stringify(trash));
      if (item) {
        delete item.deletedAt;
        var list = getHistoryList();
        list.unshift(item);
        setHistoryList(list);
      }
      renderHistoryCards();
      window.openRecoveryFullPage();
      window.vgShowToast("Article restored to History!", "ok");
    } catch (e) {}
  };

  window.adPermanentDeleteTrashItem = function(idx) {
    try {
      var trash = JSON.parse(localStorage.getItem(AD_TRASH_KEY) || "[]");
      trash.splice(idx, 1);
      localStorage.setItem(AD_TRASH_KEY, JSON.stringify(trash));
      window.openRecoveryFullPage();
    } catch (e) {}
  };

  window.adEmptyTrashBin = function() {
    try { localStorage.setItem(AD_TRASH_KEY, "[]"); } catch (e) {}
    window.openRecoveryFullPage();
  };

  /* Clear All History moves all items to Trash Bin */
  window.clearAllHistory = function() {
    var list = getHistoryList();
    if (list.length) {
      try {
        var trash = JSON.parse(localStorage.getItem(AD_TRASH_KEY) || "[]");
        if (!Array.isArray(trash)) trash = [];
        var nowStr = new Date().toLocaleString();
        for (var i = 0; i < list.length; i++) {
          list[i].deletedAt = nowStr;
          trash.unshift(list[i]);
        }
        localStorage.setItem(AD_TRASH_KEY, JSON.stringify(trash));
      } catch (e) {}
    }
    setHistoryList([]);
    renderHistoryCards();
    window.vgShowToast("All history moved to Recovery!", "ok");
  };

  window.adRunDivideWithCounter = function() {
    var btn = document.getElementById("processBtn");
    var loader = document.getElementById("btnLoader");
    var numEl = document.getElementById("vgLoaderPercent");
    var textEl = btn ? btn.querySelector(".btn-text") : null;
    var errEl = document.getElementById("errorMessageContainer");

    var ta = document.getElementById("articleInput");
    var rawText = ta ? String(ta.value || "").trim() : "";
    var numInp = document.getElementById("numBoxesInput");
    var numVal = numInp ? parseInt(numInp.value, 10) : 0;

    if (!rawText) {
      window.vgShowToast("Please paste or write your article first!", "err");
      return;
    }
    if (!Number.isFinite(numVal) || numVal < 1 || numVal > 200) {
      window.vgShowToast("Please enter parts between 1 and 200!", "err");
      return;
    }
    if (errEl) errEl.innerHTML = "";

    if (divTimer) {
      clearInterval(divTimer);
      divTimer = null;
    }

    if (btn) btn.disabled = true;
    if (textEl) textEl.style.display = "none";
    if (loader) {
      loader.style.display = "inline-flex";
      loader.classList.add("active");
    }
    if (numEl) numEl.textContent = "1";

    var duration = 1200;
    var startTime = performance.now();

    divTimer = setInterval(function() {
      var elapsed = performance.now() - startTime;
      var pct = Math.min(100, Math.max(1, Math.floor((elapsed / duration) * 100)));
      if (numEl) numEl.textContent = String(pct);

      if (elapsed >= duration) {
        clearInterval(divTimer);
        divTimer = null;
        if (numEl) numEl.textContent = "100";

        if (typeof window.handleDivideClick === "function") {
          try { window.handleDivideClick(); } catch (e) {}
        }

        setTimeout(function() {
          saveResultToLocalHistory(rawText, numVal);
          if (loader) {
            loader.classList.remove("active");
            loader.style.display = "none";
          }
          if (textEl) textEl.style.display = "";
          if (btn) btn.disabled = false;
        }, 120);
      }
    }, 20);
  };

  /* Keep History Box locked to our 4-button layout even after divider.js loads */
  function initHistoryObserver() {
    renderHistoryCards();
    var box = document.getElementById("historyListBox");
    if (box) {
      var obs = new MutationObserver(function() {
        var foreign = box.querySelector(".history-item-card:not([data-ad-local])");
        if (foreign) {
          renderHistoryCards();
        }
      });
      obs.observe(box, { childList: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHistoryObserver);
  } else {
    initHistoryObserver();
  }
  setTimeout(renderHistoryCards, 400);
  setTimeout(renderHistoryCards, 1200);
})();



/* ===== Script Block 4 ===== */

/* 2) Backup & Restore Manager with Custom File Name (Article Divider History) */
(function() {
  var FALLBACK_KEY = "israr_article_divider_history_v1";

  function detectDividerHistoryStore() {
    var candidates = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === "bst_theme_idx_v2" || k === "bst_dark_mode") continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.charAt(0) !== "[") continue;
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && parsed[0] !== null) {
          var lk = k.toLowerCase();
          var score = 0;
          if (lk.indexOf("divid") !== -1 || lk.indexOf("article") !== -1 || lk.indexOf("history") !== -1) score += 10;
          if (k !== FALLBACK_KEY) score += 5;
          candidates.push({ key: k, list: parsed, score: score });
        }
      }
    } catch (e) {}

    if (candidates.length > 0) {
      candidates.sort(function(a, b) { return b.score - a.score; });
      return { key: candidates[0].key, list: candidates[0].list };
    }

    try {
      var fb = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      return { key: FALLBACK_KEY, list: Array.isArray(fb) ? fb : [] };
    } catch (e) {
      return { key: FALLBACK_KEY, list: [] };
    }
  }

  function getDefaultBackupFilename() {
    var d = new Date();
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return "israr-article-divider-history-" + yyyy + "-" + mm + "-" + dd;
  }

  function sanitizeFilename(name) {
    var clean = String(name || "").trim();
    clean = clean.replace(/\.json$/i, "");
    clean = clean.replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (!clean) clean = getDefaultBackupFilename();
    return clean + ".json";
  }

  window.vgDownloadHistoryBackup = function() {
    var store = detectDividerHistoryStore();
    var historyArray = Array.isArray(store.list) ? store.list : [];

    var nameInput = document.getElementById("vgBackupFileNameInput");
    var rawName = nameInput ? nameInput.value : getDefaultBackupFilename();
    var fileName = sanitizeFilename(rawName);

    var backupPayload = {
      app: "Israr Tool Zone Article Divider",
      type: "history_box_backup",
      exportedAt: new Date().toISOString(),
      storageKey: store.key,
      totalItems: historyArray.length,
      history: historyArray
    };

    var jsonStr = JSON.stringify(backupPayload, null, 2);
    try {
      var blob = new Blob([jsonStr], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function() {
        try { URL.revokeObjectURL(url); } catch (e) {}
      }, 30000);
      if (typeof window.vgShowToast === "function") {
        window.vgShowToast("Backup saved: " + fileName + " (" + historyArray.length + " items)", "ok");
      }
    } catch (e) {
      if (typeof window.vgShowToast === "function") {
        window.vgShowToast("Backup download failed!", "err");
      }
    }
  };

  window.vgRestoreHistoryBackup = function(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(ev) {
      try {
        var text = String(ev.target.result || "");
        var parsed = JSON.parse(text);
        var importedList = null;
        var targetKey = null;

        if (Array.isArray(parsed)) {
          importedList = parsed;
        } else if (parsed && typeof parsed === "object") {
          if (Array.isArray(parsed.history)) {
            importedList = parsed.history;
            if (typeof parsed.storageKey === "string" && parsed.storageKey.trim()) {
              targetKey = parsed.storageKey.trim();
            }
          } else if (Array.isArray(parsed.historyLogs)) {
            importedList = parsed.historyLogs;
          } else if (Array.isArray(parsed.items)) {
            importedList = parsed.items;
          }
        }

        if (!Array.isArray(importedList)) {
          if (typeof window.vgShowToast === "function") {
            window.vgShowToast("Invalid backup JSON file!", "err");
          }
          return;
        }

        var currentStore = detectDividerHistoryStore();
        var saveKey = targetKey || currentStore.key || FALLBACK_KEY;

        localStorage.setItem(saveKey, JSON.stringify(importedList));
        localStorage.setItem(FALLBACK_KEY, JSON.stringify(importedList));

        if (typeof window.renderHistory === "function") {
          try { window.renderHistory(); } catch (e) {}
        }

        var countBadge = document.getElementById("vgBackupHistoryCount");
        if (countBadge) countBadge.textContent = String(importedList.length);

        if (typeof window.vgShowToast === "function") {
          window.vgShowToast("History restored (" + importedList.length + " items)!", "ok");
        }
      } catch (err) {
        if (typeof window.vgShowToast === "function") {
          window.vgShowToast("Error reading JSON file!", "err");
        }
      }
    };
    reader.readAsText(file);
  };

  function injectCustomBackupUI() {
    var bodyEl = document.getElementById("subPageContentBody");
    var titleEl = document.getElementById("subPageTitle");
    if (!bodyEl || !titleEl) return;
    var titleTxt = (titleEl.textContent || "").toLowerCase();
    if (titleTxt.indexOf("backup") === -1) return;

    var store = detectDividerHistoryStore();
    var totalCount = Array.isArray(store.list) ? store.list.length : 0;
    var defaultName = getDefaultBackupFilename();

    bodyEl.innerHTML =
      '<div class="box" style="max-width:560px;margin:0 auto;">' +
        '<p style="margin:0 0 12px 0;font-size:13px;color:var(--text);font-weight:700;">' +
          'Keep a safe JSON backup of your History Box (Total History: <span id="vgBackupHistoryCount" style="color:var(--orange-light);">' + totalCount + '</span>):' +
        '</p>' +
        '<div class="input-group" style="margin-bottom:12px;">' +
          '<label for="vgBackupFileNameInput" style="font-size:12px;margin-bottom:5px;color:var(--muted);">Backup File Name (You can customize the file name):</label>' +
          '<div style="display:flex;align-items:center;gap:6px;">' +
            '<input type="text" id="vgBackupFileNameInput" value="' + defaultName + '" placeholder="Enter backup file name..." style="flex:1;" />' +
            '<span style="font-size:12px;font-weight:700;color:var(--orange-light);padding:0 6px;">.json</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
          '<button type="button" id="vgCustomSaveBackupBtn" style="flex:1;min-width:140px;height:40px;border:none;border-radius:9px;background:linear-gradient(120deg,#ff5e00,#ffad33);color:#fff;font-size:12.5px;font-weight:800;cursor:pointer;">Save JSON Backup</button>' +
          '<button type="button" id="vgCustomImportBackupBtn" style="flex:1;min-width:140px;height:40px;border:none;border-radius:9px;background:#0d9488;color:#fff;font-size:12.5px;font-weight:800;cursor:pointer;">Import JSON File</button>' +
          '<input type="file" id="vgCustomImportFileInput" accept=".json,application/json" style="display:none;" />' +
        '</div>' +
      '</div>';

    var saveBtn = document.getElementById("vgCustomSaveBackupBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", function(e) {
        e.preventDefault();
        window.vgDownloadHistoryBackup();
      });
    }

    var importBtn = document.getElementById("vgCustomImportBackupBtn");
    var fileInp = document.getElementById("vgCustomImportFileInput");
    if (importBtn && fileInp) {
      importBtn.addEventListener("click", function(e) {
        e.preventDefault();
        fileInp.value = "";
        fileInp.click();
      });
      fileInp.addEventListener("change", function() {
        if (fileInp.files && fileInp.files[0]) {
          window.vgRestoreHistoryBackup(fileInp.files[0]);
        }
      });
    }
  }

  function hookOpenBackup() {
    var origOpenBackup = window.openBackupFullPage;
    if (typeof origOpenBackup === "function" && !origOpenBackup.__vgWrapped) {
      var wrapped = function() {
        var res = origOpenBackup.apply(this, arguments);
        injectCustomBackupUI();
        setTimeout(injectCustomBackupUI, 60);
        return res;
      };
      wrapped.__vgWrapped = true;
      window.openBackupFullPage = wrapped;
    } else if (typeof origOpenBackup !== "function") {
      window.openBackupFullPage = function() {
        var sp = document.getElementById("subPageView");
        var st = document.getElementById("subPageTitle");
        var sa = document.getElementById("subPageActionButtons");
        if (st) st.textContent = "Backup & Restore";
        if (sa) { sa.className = "sec-actions"; sa.innerHTML = '<button type="button" class="sec-btn" style="padding:0 12px;" onclick="document.getElementById(\'subPageView\').style.display=\'none\';">Close</button>'; }
        if (sp) sp.style.display = "flex";
        injectCustomBackupUI();
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hookOpenBackup);
  } else {
    hookOpenBackup();
  }
  setTimeout(hookOpenBackup, 300);
  setTimeout(hookOpenBackup, 1000);
})();



/* ===== Language (5 only) ===== */


/* Language Dropdown - Only 5 languages, instant switch */
(function(){
  var LANGS = [
    {id:"ur", name:"Urdu"},
    {id:"hi", name:"Hindi"},
    {id:"hi_roman", name:"Roman Hindi"},
    {id:"roman", name:"Roman"},
    {id:"en", name:"English"}
  ];
  var TITLES = {
    roman:"Israr Tool Zone Article Divider – Complete User Guide",
    hi_roman:"Israr Tool Zone Article Divider – Poora Guide (Roman Hindi)",
    hi:"इसरार टूल ज़ोन आर्टिकल डिवाइडर – पूर्ण उपयोगकर्ता गाइड",
    en:"Israr Tool Zone Article Divider – Complete User Guide",
    ur:"اصرار ٹول زون آرٹیکل ڈیوائیڈر – مکمل یوزر گائیڈ"
  };
  var BODIES = {
    en:"<p>Managing long articles, video scripts, captions and social media posts is an everyday challenge for content creators. When a single draft runs into thousands of words, publishing it as one block can feel heavy for readers and platforms. <strong>Israr Tool Zone Article Divider</strong> is a free, browser-based solution that splits long text into balanced, readable parts with clear word counts—without uploading your content to any server.</p>\n<p>This complete guide explains what the tool does, how every feature works, best practices for high-quality splits, history and backup tips, and answers to common questions. Whether you write blogs, YouTube descriptions, Telegram posts or study notes, you can use the same workflow end to end.</p>\n\n<h3>1. What Is the Article Divider Tool?</h3>\n<hr />\n<p>Article Divider is a client-side text splitter. You paste your full article or script, choose how many parts you need (or a target words-per-part), and the tool divides the content into ordered sections. Each part shows its own word count so you can keep chapters, episodes or carousel slides consistent.</p>\n<p>Unlike online paste bins or cloud editors, processing stays inside your browser. That means private drafts, client documents and unpublished scripts never leave your device. The interface is mobile-friendly, works offline after the first load of scripts, and saves a local history of recent splits for quick reuse.</p>\n<ul>\n  <li><strong>Balanced parts:</strong> Smart splitting tries to break near sentence or paragraph boundaries so parts do not cut mid-sentence when possible.</li>\n  <li><strong>Word counters:</strong> Every generated part displays approximate word count so you can match platform limits or editorial guidelines.</li>\n  <li><strong>History vault:</strong> Successful splits can be stored locally with title, date and size for later copy or re-export.</li>\n  <li><strong>No account required:</strong> Open the page, paste text, generate parts—no login, no API key, no paid plan.</li>\n</ul>\n<blockquote><strong>Quick tip:</strong> For social carousels, aim for 80–150 words per part. For blog series, 400–800 words per part usually reads well on mobile.</blockquote>\n\n<h3>2. How to Split Your First Article</h3>\n<hr />\n<p>Open the generator panel and paste your full text into the main input box. You can type directly or paste from Google Docs, Word, Notion or a notes app. Remove any unwanted headers or footers before splitting if you want clean parts only.</p>\n<p>Next, set the number of parts or the preferred words per part, depending on which control the current version exposes. Click the main generate or divide button. The tool processes the text locally and lists each part with a short label (Part 1, Part 2, …) and word count. Use Copy on any part to place it on the clipboard, or copy all parts in sequence if you are publishing a series.</p>\n<ul>\n  <li><strong>Clean source text:</strong> Extra blank lines and markdown noise can create uneven parts. A quick trim before generate improves results.</li>\n  <li><strong>Preview on mobile:</strong> After split, check one or two parts on your phone to confirm line breaks and readability.</li>\n  <li><strong>Name your session:</strong> If history is enabled, give a short title (for example “YouTube Script – Episode 12”) so you can find it later.</li>\n  <li><strong>Export when needed:</strong> For long projects, copy parts into a doc or use backup features so a browser clear does not wipe work.</li>\n</ul>\n<blockquote><strong>Validation habit:</strong> Always skim the last lines of Part N and the first lines of Part N+1 to ensure the story still flows after the cut.</blockquote>\n\n<h3>3. Word Count, Limits and Platform Fit</h3>\n<hr />\n<p>Different platforms reward different lengths. Instagram carousels prefer short slides. LinkedIn posts sit in the middle. Long-form blogs and newsletters can hold more words per section. Article Divider helps you hit those targets without manual counting in a spreadsheet.</p>\n<p>Use total word count of the source as a guide: a 2,000-word draft into 5 parts is about 400 words each; into 10 parts is about 200 words each. Adjust after the first generate if one part looks too short or too long because of dense paragraphs.</p>\n<ul>\n  <li><strong>YouTube descriptions:</strong> Split chapters or timestamps-related blocks so each description section stays scannable.</li>\n  <li><strong>Telegram / WhatsApp channels:</strong> Shorter parts reduce scroll fatigue and improve engagement on mobile.</li>\n  <li><strong>Study notes:</strong> Divide chapters into revision-sized chunks with clear part numbers.</li>\n  <li><strong>Client deliveries:</strong> Send part-wise drafts for review instead of one overwhelming document.</li>\n</ul>\n<blockquote><strong>Remember:</strong> Word count is a guide, not a hard law. Prefer natural sentence breaks over forcing an exact number.</blockquote>\n\n<h3>4. History, Recovery and Backup</h3>\n<hr />\n<p>Regular creators run many splits in a week. The local History Vault (when enabled on this tool) keeps recent jobs with title, timestamp and size. Search or scroll to find an older split, copy a single part again, or delete items you no longer need.</p>\n<p>If the UI offers Recovery or Trash, deleted items can sit there until permanent removal. JSON backup/export is the safest way to move history to another phone or laptop or to survive a browser data clear. Always export before wiping site data.</p>\n<ul>\n  <li><strong>Search history:</strong> Filter by title keywords when the list grows long.</li>\n  <li><strong>Copy actions:</strong> Prefer part-level copy for publishing; use full export for archival.</li>\n  <li><strong>Backup routine:</strong> Weekly JSON backup is enough for most solo creators.</li>\n  <li><strong>Privacy:</strong> History lives in localStorage on your device—not on Israr Tool Zone servers.</li>\n</ul>\n<blockquote><strong>Data safety:</strong> Browser “Clear site data” removes local history. Download backup first if the work matters.</blockquote>\n\n<h3>5. Themes, Dark Mode and Comfortable Editing</h3>\n<hr />\n<p>Long editing sessions are easier when colours do not strain the eyes. This tool follows the Israr Tool Zone dark-first palette with optional light mode and theme accents. The language dropdown, cards and buttons follow the same purple–violet accent family so the UI stays consistent.</p>\n<p>Switch dark/light from the top controls if available. Theme choice is typically stored in localStorage so it returns after refresh. Generated text parts themselves stay plain so you can paste them anywhere without carrying UI styles.</p>\n<ul>\n  <li><strong>Dark mode:</strong> Best for night writing and low-light rooms.</li>\n  <li><strong>Light mode:</strong> Better under bright daylight or projectors.</li>\n  <li><strong>Touch targets:</strong> Buttons and inputs are sized for mobile thumbs.</li>\n  <li><strong>Related tools:</strong> After the divider, explore other free utilities in the same ecosystem via the cards grid.</li>\n</ul>\n<blockquote><strong>UX note:</strong> Theme changes affect the tool chrome only—not the wording of your split parts.</blockquote>\n\n<h3>6. Best Practices for Clean, High-Value Splits</h3>\n<hr />\n<p>Great splits feel intentional. Readers should not notice an awkward cut. Start from a well-structured source: short paragraphs, clear headings, and one idea per section. Then let the divider enforce length while you keep narrative flow.</p>\n<p>After generate, read the junction between parts. If a sentence is broken, move a line manually or re-generate with a slightly different part count. For multi-language drafts (Hindi, Hinglish, English, Urdu), the counter still works because it tokenises on whitespace and common punctuation.</p>\n<ul>\n  <li><strong>1 idea per part:</strong> Especially for carousels and micro-posts.</li>\n  <li><strong>Keep hooks:</strong> End a part with a reason to open the next one when publishing as a series.</li>\n  <li><strong>Strip junk:</strong> Remove double spaces, empty headings and tracker URLs before split.</li>\n  <li><strong>Label clearly:</strong> When pasting to CMS, keep “Part 3 of 8” in the title or subtitle.</li>\n</ul>\n<blockquote><strong>Publish checklist:</strong> (1) Source cleaned (2) Part count chosen (3) Junctions reviewed (4) Word counts acceptable (5) History or backup saved.</blockquote>\n\n<h3>7. Frequently Asked Questions</h3>\n<hr />\n<p><strong>Is Article Divider free?</strong><br />Yes. You can split unlimited drafts without registration or payment. Core logic runs in the browser.</p>\n<p><strong>Does my text go to a server?</strong><br />No. Splitting and history stay on your device unless you deliberately export or paste elsewhere.</p>\n<p><strong>Can I use Hindi, Hinglish, English and Urdu?</strong><br />Yes. The divider counts words across these scripts. Use the language menu on this guide to read instructions in your preferred language.</p>\n<p><strong>Why is one part much shorter?</strong><br />Dense headings or short final paragraphs can create a small last part. Merge it manually or reduce total parts by one and generate again.</p>\n<ul>\n  <li><strong>Does it work offline?</strong> After scripts load once, basic splitting can work offline; CDN scripts need network on first visit.</li>\n  <li><strong>Mobile friendly?</strong> Yes—layout is responsive; test copy actions on your phone before bulk publishing.</li>\n  <li><strong>How is this different from Word’s split?</strong> This is optimised for quick web and social workflows with part labels, local history and zero install.</li>\n  <li><strong>Can I automate publishing?</strong> The tool focuses on clean splits; publishing remains your CMS, scheduler or manual paste.</li>\n</ul>\n<blockquote><strong>Support mindset:</strong> If a split looks wrong, check source formatting first—most issues come from irregular line breaks, not the algorithm.</blockquote>\n\n<h3>8. Final Conclusion</h3>\n<hr />\n<p><strong>Israr Tool Zone Article Divider</strong> gives bloggers, YouTubers, teachers and social teams a fast way to turn long drafts into balanced, countable parts. Client-side processing protects privacy; history and backup protect your time; clear word counts protect readability on every platform.</p>\n<p>Paste your next long draft, choose a sensible part count, review the junctions, and publish with confidence. For more free browser tools and updates, stay connected with Israr Tool Zone and Techno Israr. Israr Tool Zone © 2024-2026.</p>\n<h3>9. Advanced Workflows for Power Users</h3>\n<hr />\n<p>Once you are comfortable with basic splits, build a repeatable workflow. Keep a master document for the full draft, run Article Divider for platform-specific cuts, and store each output set with a clear title in history. For a weekly newsletter, split once into email-sized sections; for the same research into Instagram, split again with fewer words per part.</p>\n<p>Teams can standardise part counts: for example always 6 parts for a carousel template, or always 3 parts for a LinkedIn series. Consistency trains your audience and speeds up design work because layouts stay predictable. When collaborating, export JSON backups so every teammate can restore the same history on their browser.</p>\n<ul>\n  <li><strong>Template lengths:</strong> Save preferred part counts as notes next to each content type.</li>\n  <li><strong>Double pass:</strong> First split for structure, second pass for fine word-count tuning.</li>\n  <li><strong>Archive monthly:</strong> Download history backup at month end before clearing old items.</li>\n  <li><strong>Quality gate:</strong> One teammate reviews junctions before anything goes live.</li>\n</ul>\n<blockquote><strong>Team tip:</strong> Agree on naming like “BrandX – Launch Thread – 8 parts” so search in history stays useful.</blockquote>\n\n<h3>10. Troubleshooting Common Split Issues</h3>\n<hr />\n<p>If parts look uneven, inspect the source for long single paragraphs without line breaks—the algorithm has fewer safe cut points. Add blank lines between logical sections before generating. If Hindi or Urdu words seem under-counted, ensure spaces separate words; some pasted text from PDFs joins tokens.</p>\n<p>Copy buttons not working usually means the browser blocked clipboard permission—allow it for the site or select text manually. History not saving can mean private mode or storage quota; try normal window and free some site data for other origins if needed.</p>\n<ul>\n  <li><strong>Empty parts:</strong> Caused by trailing newlines—trim the source end.</li>\n  <li><strong>Broken characters:</strong> Re-paste from a clean editor if characters look corrupted.</li>\n  <li><strong>Slow phone:</strong> Very large pastes (50k+ words) may lag; split the master doc in two batches.</li>\n  <li><strong>Lost work:</strong> Restore from JSON backup; enable regular exports as habit.</li>\n</ul>\n<blockquote><strong>Rule of thumb:</strong> Clean structure in equals clean parts out. Spend one minute formatting before you click generate.</blockquote>\n\n",
roman:"<p>Lambi articles, video scripts, captions aur social posts manage karna aaj ke creators ke liye roz ka challenge hai. Jab ek draft hazaron words ka ho jata hai, use ek hi block mein publish karna readers aur platforms dono ke liye heavy lagta hai. <strong>Israr Tool Zone Article Divider</strong> ek free, browser-based solution hai jo long text ko balanced, readable parts mein split karta hai—clear word count ke saath, bina content server par bheje.</p>\n<p>Is complete guide mein aap seekhenge tool kya karta hai, har feature kaise kaam karta hai, high-quality split ke best practices, history aur backup tips, aur common questions ke jawab. Blog, YouTube description, Telegram post ya study notes—same workflow se end-to-end use kar sakte ho.</p>\n\n<h3>1. Article Divider Tool Kya Hai?</h3>\n<hr />\n<p>Article Divider ek client-side text splitter hai. Aap full article ya script paste karte ho, parts ki sankhya (ya words-per-part) choose karte ho, aur tool content ko ordered sections mein baant deta hai. Har part apna word count dikhata hai taaki chapters, episodes ya carousel slides consistent rahein.</p>\n<p>Online paste bins ya cloud editors se alag, processing aapke browser ke andar rehti hai. Private drafts, client documents aur unpublished scripts device se bahar nahi jate. Interface mobile-friendly hai, pehli load ke baad basic kaam offline bhi chal sakta hai, aur recent splits ki local history save ho sakti hai.</p>\n<ul>\n  <li><strong>Balanced parts:</strong> Smart splitting sentence/paragraph ke paas break karne ki koshish karti hai taaki beech sentence cut na ho.</li>\n  <li><strong>Word counters:</strong> Har generated part approximate word count dikhata hai—platform limits match karne mein madad.</li>\n  <li><strong>History vault:</strong> Successful splits title, date aur size ke saath local save ho sakte hain.</li>\n  <li><strong>No account:</strong> Page kholo, text paste karo, generate karo—login, API key ya paid plan nahi.</li>\n</ul>\n<blockquote><strong>Quick tip:</strong> Social carousel ke liye 80–150 words per part. Blog series ke liye 400–800 words per part mobile par accha read hota hai.</blockquote>\n\n<h3>2. Pehla Article Kaise Split Karein</h3>\n<hr />\n<p>Generator panel kholo aur full text main input box mein paste karo. Google Docs, Word, Notion ya notes se seedha paste chalega. Agar sirf clean parts chahiye to pehle extra headers/footers hata lo.</p>\n<p>Phir parts ki number ya preferred words-per-part set karo. Main generate/divide button dabao. Tool text locally process karke har part list karta hai—Part 1, Part 2… label aur word count ke saath. Kisi bhi part par Copy se clipboard, ya series publish karte waqt sequence mein copy.</p>\n<ul>\n  <li><strong>Clean source:</strong> Extra blank lines aur markdown noise uneven parts bana sakte hain. Generate se pehle trim better result deta hai.</li>\n  <li><strong>Mobile preview:</strong> Split ke baad ek-do parts phone par check karo.</li>\n  <li><strong>Session name:</strong> History on ho to short title do (jaise “YouTube Script – Episode 12”).</li>\n  <li><strong>Export:</strong> Lamba project ho to parts doc mein copy karo ya backup use karo.</li>\n</ul>\n<blockquote><strong>Validation habit:</strong> Part N ki last lines aur Part N+1 ki first lines hamesha skim karo taaki story flow toot na sake.</blockquote>\n\n<h3>3. Word Count, Limits aur Platform Fit</h3>\n<hr />\n<p>Har platform alag length prefer karta hai. Instagram carousel short slides, LinkedIn mid-length, long-form blog zyada words per section. Article Divider bina spreadsheet ke ye targets hit karne mein madad karta hai.</p>\n<p>Source ke total words se guide lo: 2,000-word draft → 5 parts ≈ 400 words; 10 parts ≈ 200 words. Pehle generate ke baad agar koi part bahut chhota/bada lage to adjust karke dobara chalao.</p>\n<ul>\n  <li><strong>YouTube descriptions:</strong> Chapters/timestamp blocks alag parts mein rakho.</li>\n  <li><strong>Telegram / WhatsApp:</strong> Short parts se scroll fatigue kam, engagement better.</li>\n  <li><strong>Study notes:</strong> Chapters ko revision-size chunks mein baanto.</li>\n  <li><strong>Client work:</strong> Ek bhaari doc ki jagah part-wise review bhejo.</li>\n</ul>\n<blockquote><strong>Yaad rakho:</strong> Word count guide hai, kanoon nahi. Natural sentence break ko force exact number se upar rakho.</blockquote>\n\n<h3>4. History, Recovery aur Backup</h3>\n<hr />\n<p>Regular creators hafte mein kai splits chalate hain. Local History Vault recent jobs title, time aur size ke saath rakh sakta hai. Search/scroll se purana split dhundo, ek part dubara copy karo, ya delete karo.</p>\n<p>Recovery/Trash ho to deleted items permanent delete se pehle wahan reh sakte hain. JSON backup history ko doosre phone/laptop par le jane ya browser clear se bachane ka sabse safe tareeka hai.</p>\n<ul>\n  <li><strong>Search:</strong> List lambi ho to title keywords se filter karo.</li>\n  <li><strong>Copy:</strong> Publish ke liye part-level copy; archive ke liye full export.</li>\n  <li><strong>Backup routine:</strong> Solo creators ke liye weekly JSON kaafi.</li>\n  <li><strong>Privacy:</strong> History localStorage mein—Israr servers par nahi.</li>\n</ul>\n<blockquote><strong>Data safety:</strong> “Clear site data” local history hata deta hai. Zaroori kaam ho to pehle backup download karo.</blockquote>\n\n<h3>5. Themes, Dark Mode aur Comfortable Editing</h3>\n<hr />\n<p>Lamba session tab comfortable hota hai jab colours aankhon par pressure na daalein. Ye tool Israr Tool Zone dark-first palette follow karta hai—optional light mode aur purple–violet accents ke saath. Language dropdown, cards aur buttons same family follow karte hain.</p>\n<p>Top controls se dark/light switch karo agar available ho. Choice aksar localStorage mein save rehti hai. Generated parts plain text rehte hain taaki kahin bhi paste ho saken bina UI styles ke.</p>\n<ul>\n  <li><strong>Dark mode:</strong> Raat aur low-light ke liye best.</li>\n  <li><strong>Light mode:</strong> Din ki roshni / projector ke liye better.</li>\n  <li><strong>Touch targets:</strong> Mobile thumbs ke hisaab se sized.</li>\n  <li><strong>Related tools:</strong> Divider ke baad cards grid se ecosystem explore karo.</li>\n</ul>\n<blockquote><strong>UX note:</strong> Theme sirf tool chrome badalti hai—aapse split text ka wording nahi.</blockquote>\n\n<h3>6. Clean, High-Value Splits ke Best Practices</h3>\n<hr />\n<p>Accha split intentional lagta hai. Reader ko awkward cut feel nahi hona chahiye. Pehle source structure theek karo: short paragraphs, clear headings, ek idea per section. Phir divider length control kare, aap flow control karo.</p>\n<p>Generate ke baad parts ke junction padho. Sentence toot gaya ho to line move karo ya part count thoda badal kar dubara generate karo. Hindi, Hinglish, English, Urdu—counter whitespace aur common punctuation par kaam karta hai.</p>\n<ul>\n  <li><strong>1 idea per part:</strong> Carousel aur micro-posts ke liye zaroori.</li>\n  <li><strong>Hooks rakho:</strong> Series mein agla part kholne ki wajah do.</li>\n  <li><strong>Junk hatao:</strong> Double spaces, empty headings, tracker URLs pehle saaf karo.</li>\n  <li><strong>Label clear:</strong> CMS mein “Part 3 of 8” title/subtitle mein rakho.</li>\n</ul>\n<blockquote><strong>Publish checklist:</strong> (1) Source clean (2) Part count set (3) Junctions review (4) Word counts OK (5) History/backup saved.</blockquote>\n\n<h3>7. Aksar Puche Jane Wale Sawal</h3>\n<hr />\n<p><strong>Kya Article Divider free hai?</strong><br />Haan. Unlimited drafts, bina registration/payment. Logic browser mein chalti hai.</p>\n<p><strong>Kya mera text server par jata hai?</strong><br />Nahi. Split aur history device par rehte hain jab tak aap khud export/paste na karo.</p>\n<p><strong>Hindi, Hinglish, English, Urdu?</strong><br />Haan. Guide ke language menu se instructions apni bhasha mein padho.</p>\n<p><strong>Ek part bahut chhota kyun?</strong><br />Short final paragraph ya dense headings se last part chhota ho sakta hai. Merge karo ya total parts kam karke dubara chalao.</p>\n<ul>\n  <li><strong>Offline?</strong> Scripts ek baar load ke baad basic split offline chal sakta hai.</li>\n  <li><strong>Mobile?</strong> Haan—responsive layout; bulk se pehle phone par copy test karo.</li>\n  <li><strong>Word se farq?</strong> Ye web/social workflow ke liye optimised hai—labels, local history, zero install.</li>\n  <li><strong>Auto publish?</strong> Tool clean split deta hai; publish CMS/scheduler/manual paste se hota hai.</li>\n</ul>\n<blockquote><strong>Support mindset:</strong> Split galat lage to pehle source formatting check karo—aksar irregular line breaks hi issue hote hain.</blockquote>\n\n<h3>8. Final Conclusion</h3>\n<hr />\n<p><strong>Israr Tool Zone Article Divider</strong> bloggers, YouTubers, teachers aur social teams ko long drafts ko balanced, countable parts mein badalne ka fast tareeka deta hai. Client-side processing privacy protect karti hai; history/backup time bachata hai; clear word counts har platform par readability rakhti hain.</p>\n<p>Apna agla lamba draft paste karo, sensible part count choose karo, junctions review karo, aur confidently publish karo. Free tools aur updates ke liye Israr Tool Zone aur Techno Israr se connected raho. Israr Tool Zone © 2024-2026.</p>\n<h3>9. Power Users ke Advanced Workflows</h3>\n<hr />\n<p>Basic split comfortable ho jaye to repeatable workflow banao. Keep a master document for the full draft, platform-specific cuts ke liye Article Divider chalao, aur har output set history mein clear title ke saath save karo. Weekly newsletter ke liye email-size sections; same research Instagram ke liye kam words-per-part ke saath dobara split.</p>\n<p>Teams part counts standard kar sakti hain: carousel template ke liye hamesha 6 parts, LinkedIn series ke liye 3. Consistency audience train karti hai. Collaborate karte waqt JSON backup export karo taaki har teammate same history restore kar sake.</p>\n<ul>\n  <li><strong>Template lengths:</strong> Har content type ke saath preferred part count notes mein likho.</li>\n  <li><strong>Double pass:</strong> Pehle structure, phir fine word-count tuning.</li>\n  <li><strong>Monthly archive:</strong> Mahine ke end par history backup download karo.</li>\n  <li><strong>Quality gate:</strong> Live se pehle ek teammate junctions review kare.</li>\n</ul>\n<blockquote><strong>Team tip:</strong> Naming agree karo jaise “BrandX – Launch Thread – 8 parts” taaki history search useful rahe.</blockquote>\n\n<h3>10. Common Split Issues ka Troubleshooting</h3>\n<hr />\n<p>Parts uneven lagen to source mein long single paragraphs check karo—safe cut points kam hote hain. Generate se pehle logical sections ke beech blank lines add karo. Hindi/Urdu under-count lagen to spaces ensure karo; PDF paste kabhi tokens jod deta hai.</p>\n<p>Copy button na chale to clipboard permission allow karo. History save na ho to private mode ya storage quota check karo.</p>\n<ul>\n  <li><strong>Empty parts:</strong> Trailing newlines—source end trim karo.</li>\n  <li><strong>Broken characters:</strong> Clean editor se dubara paste.</li>\n  <li><strong>Slow phone:</strong> 50k+ words lag kar sakte hain—master doc do batches mein baanto.</li>\n  <li><strong>Lost work:</strong> JSON backup se restore; regular export habit banao.</li>\n</ul>\n<blockquote><strong>Rule:</strong> Clean structure in = clean parts out. Generate se pehle ek minute formatting worth it hai.</blockquote>\n\n",
hi_roman:"<p>Lambi articles, video scripts, captions aur social posts manage karna aaj ke creators ke liye roz ka challenge hai. Jab ek draft hazaron words ka ho jata hai, use ek hi block mein publish karna readers aur platforms dono ke liye heavy lagta hai. <strong>Israr Tool Zone Article Divider</strong> ek free, browser-based solution hai jo long text ko balanced, readable parts mein split karta hai—clear word count ke saath, bina content server par bheje.</p>\n<p>Is complete guide mein aap seekhenge tool kya karta hai, har feature kaise kaam karta hai, high-quality split ke best practices, history aur backup tips, aur common questions ke jawab. Blog, YouTube description, Telegram post ya study notes—same workflow se end-to-end use kar sakte ho.</p>\n\n<h3>1. Article Divider Tool Kya Hai?</h3>\n<hr />\n<p>Article Divider ek client-side text splitter hai. Aap full article ya script paste karte ho, parts ki sankhya (ya words-per-part) choose karte ho, aur tool content ko ordered sections mein baant deta hai. Har part apna word count dikhata hai taaki chapters, episodes ya carousel slides consistent rahein.</p>\n<p>Online paste bins ya cloud editors se alag, processing aapke browser ke andar rehti hai. Private drafts, client documents aur unpublished scripts device se bahar nahi jate. Interface mobile-friendly hai, pehli load ke baad basic kaam offline bhi chal sakta hai, aur recent splits ki local history save ho sakti hai.</p>\n<ul>\n  <li><strong>Balanced parts:</strong> Smart splitting sentence/paragraph ke paas break karne ki koshish karti hai taaki beech sentence cut na ho.</li>\n  <li><strong>Word counters:</strong> Har generated part approximate word count dikhata hai—platform limits match karne mein madad.</li>\n  <li><strong>History vault:</strong> Successful splits title, date aur size ke saath local save ho sakte hain.</li>\n  <li><strong>No account:</strong> Page kholo, text paste karo, generate karo—login, API key ya paid plan nahi.</li>\n</ul>\n<blockquote><strong>Quick tip:</strong> Social carousel ke liye 80–150 words per part. Blog series ke liye 400–800 words per part mobile par accha read hota hai.</blockquote>\n\n<h3>2. Pehla Article Kaise Split Karein</h3>\n<hr />\n<p>Generator panel kholo aur full text main input box mein paste karo. Google Docs, Word, Notion ya notes se seedha paste chalega. Agar sirf clean parts chahiye to pehle extra headers/footers hata lo.</p>\n<p>Phir parts ki number ya preferred words-per-part set karo. Main generate/divide button dabao. Tool text locally process karke har part list karta hai—Part 1, Part 2… label aur word count ke saath. Kisi bhi part par Copy se clipboard, ya series publish karte waqt sequence mein copy.</p>\n<ul>\n  <li><strong>Clean source:</strong> Extra blank lines aur markdown noise uneven parts bana sakte hain. Generate se pehle trim better result deta hai.</li>\n  <li><strong>Mobile preview:</strong> Split ke baad ek-do parts phone par check karo.</li>\n  <li><strong>Session name:</strong> History on ho to short title do (jaise “YouTube Script – Episode 12”).</li>\n  <li><strong>Export:</strong> Lamba project ho to parts doc mein copy karo ya backup use karo.</li>\n</ul>\n<blockquote><strong>Validation habit:</strong> Part N ki last lines aur Part N+1 ki first lines hamesha skim karo taaki story flow toot na sake.</blockquote>\n\n<h3>3. Word Count, Limits aur Platform Fit</h3>\n<hr />\n<p>Har platform alag length prefer karta hai. Instagram carousel short slides, LinkedIn mid-length, long-form blog zyada words per section. Article Divider bina spreadsheet ke ye targets hit karne mein madad karta hai.</p>\n<p>Source ke total words se guide lo: 2,000-word draft → 5 parts ≈ 400 words; 10 parts ≈ 200 words. Pehle generate ke baad agar koi part bahut chhota/bada lage to adjust karke dobara chalao.</p>\n<ul>\n  <li><strong>YouTube descriptions:</strong> Chapters/timestamp blocks alag parts mein rakho.</li>\n  <li><strong>Telegram / WhatsApp:</strong> Short parts se scroll fatigue kam, engagement better.</li>\n  <li><strong>Study notes:</strong> Chapters ko revision-size chunks mein baanto.</li>\n  <li><strong>Client work:</strong> Ek bhaari doc ki jagah part-wise review bhejo.</li>\n</ul>\n<blockquote><strong>Yaad rakho:</strong> Word count guide hai, kanoon nahi. Natural sentence break ko force exact number se upar rakho.</blockquote>\n\n<h3>4. History, Recovery aur Backup</h3>\n<hr />\n<p>Regular creators hafte mein kai splits chalate hain. Local History Vault recent jobs title, time aur size ke saath rakh sakta hai. Search/scroll se purana split dhundo, ek part dubara copy karo, ya delete karo.</p>\n<p>Recovery/Trash ho to deleted items permanent delete se pehle wahan reh sakte hain. JSON backup history ko doosre phone/laptop par le jane ya browser clear se bachane ka sabse safe tareeka hai.</p>\n<ul>\n  <li><strong>Search:</strong> List lambi ho to title keywords se filter karo.</li>\n  <li><strong>Copy:</strong> Publish ke liye part-level copy; archive ke liye full export.</li>\n  <li><strong>Backup routine:</strong> Solo creators ke liye weekly JSON kaafi.</li>\n  <li><strong>Privacy:</strong> History localStorage mein—Israr servers par nahi.</li>\n</ul>\n<blockquote><strong>Data safety:</strong> “Clear site data” local history hata deta hai. Zaroori kaam ho to pehle backup download karo.</blockquote>\n\n<h3>5. Themes, Dark Mode aur Comfortable Editing</h3>\n<hr />\n<p>Lamba session tab comfortable hota hai jab colours aankhon par pressure na daalein. Ye tool Israr Tool Zone dark-first palette follow karta hai—optional light mode aur purple–violet accents ke saath. Language dropdown, cards aur buttons same family follow karte hain.</p>\n<p>Top controls se dark/light switch karo agar available ho. Choice aksar localStorage mein save rehti hai. Generated parts plain text rehte hain taaki kahin bhi paste ho saken bina UI styles ke.</p>\n<ul>\n  <li><strong>Dark mode:</strong> Raat aur low-light ke liye best.</li>\n  <li><strong>Light mode:</strong> Din ki roshni / projector ke liye better.</li>\n  <li><strong>Touch targets:</strong> Mobile thumbs ke hisaab se sized.</li>\n  <li><strong>Related tools:</strong> Divider ke baad cards grid se ecosystem explore karo.</li>\n</ul>\n<blockquote><strong>UX note:</strong> Theme sirf tool chrome badalti hai—aapse split text ka wording nahi.</blockquote>\n\n<h3>6. Clean, High-Value Splits ke Best Practices</h3>\n<hr />\n<p>Accha split intentional lagta hai. Reader ko awkward cut feel nahi hona chahiye. Pehle source structure theek karo: short paragraphs, clear headings, ek idea per section. Phir divider length control kare, aap flow control karo.</p>\n<p>Generate ke baad parts ke junction padho. Sentence toot gaya ho to line move karo ya part count thoda badal kar dubara generate karo. Hindi, Hinglish, English, Urdu—counter whitespace aur common punctuation par kaam karta hai.</p>\n<ul>\n  <li><strong>1 idea per part:</strong> Carousel aur micro-posts ke liye zaroori.</li>\n  <li><strong>Hooks rakho:</strong> Series mein agla part kholne ki wajah do.</li>\n  <li><strong>Junk hatao:</strong> Double spaces, empty headings, tracker URLs pehle saaf karo.</li>\n  <li><strong>Label clear:</strong> CMS mein “Part 3 of 8” title/subtitle mein rakho.</li>\n</ul>\n<blockquote><strong>Publish checklist:</strong> (1) Source clean (2) Part count set (3) Junctions review (4) Word counts OK (5) History/backup saved.</blockquote>\n\n<h3>7. Aksar Puche Jane Wale Sawal</h3>\n<hr />\n<p><strong>Kya Article Divider free hai?</strong><br />Haan. Unlimited drafts, bina registration/payment. Logic browser mein chalti hai.</p>\n<p><strong>Kya mera text server par jata hai?</strong><br />Nahi. Split aur history device par rehte hain jab tak aap khud export/paste na karo.</p>\n<p><strong>Hindi, Hinglish, English, Urdu?</strong><br />Haan. Guide ke language menu se instructions apni bhasha mein padho.</p>\n<p><strong>Ek part bahut chhota kyun?</strong><br />Short final paragraph ya dense headings se last part chhota ho sakta hai. Merge karo ya total parts kam karke dubara chalao.</p>\n<ul>\n  <li><strong>Offline?</strong> Scripts ek baar load ke baad basic split offline chal sakta hai.</li>\n  <li><strong>Mobile?</strong> Haan—responsive layout; bulk se pehle phone par copy test karo.</li>\n  <li><strong>Word se farq?</strong> Ye web/social workflow ke liye optimised hai—labels, local history, zero install.</li>\n  <li><strong>Auto publish?</strong> Tool clean split deta hai; publish CMS/scheduler/manual paste se hota hai.</li>\n</ul>\n<blockquote><strong>Support mindset:</strong> Split galat lage to pehle source formatting check karo—aksar irregular line breaks hi issue hote hain.</blockquote>\n\n<h3>8. Final Conclusion</h3>\n<hr />\n<p><strong>Israr Tool Zone Article Divider</strong> bloggers, YouTubers, teachers aur social teams ko long drafts ko balanced, countable parts mein badalne ka fast tareeka deta hai. Client-side processing privacy protect karti hai; history/backup time bachata hai; clear word counts har platform par readability rakhti hain.</p>\n<p>Apna agla lamba draft paste karo, sensible part count choose karo, junctions review karo, aur confidently publish karo. Free tools aur updates ke liye Israr Tool Zone aur Techno Israr se connected raho. Israr Tool Zone © 2024-2026.</p>\n<h3>9. Power Users ke Advanced Workflows</h3>\n<hr />\n<p>Basic split comfortable ho jaye to repeatable workflow banao. Keep a master document for the full draft, platform-specific cuts ke liye Article Divider chalao, aur har output set history mein clear title ke saath save karo. Weekly newsletter ke liye email-size sections; same research Instagram ke liye kam words-per-part ke saath dobara split.</p>\n<p>Teams part counts standard kar sakti hain: carousel template ke liye hamesha 6 parts, LinkedIn series ke liye 3. Consistency audience train karti hai. Collaborate karte waqt JSON backup export karo taaki har teammate same history restore kar sake.</p>\n<ul>\n  <li><strong>Template lengths:</strong> Har content type ke saath preferred part count notes mein likho.</li>\n  <li><strong>Double pass:</strong> Pehle structure, phir fine word-count tuning.</li>\n  <li><strong>Monthly archive:</strong> Mahine ke end par history backup download karo.</li>\n  <li><strong>Quality gate:</strong> Live se pehle ek teammate junctions review kare.</li>\n</ul>\n<blockquote><strong>Team tip:</strong> Naming agree karo jaise “BrandX – Launch Thread – 8 parts” taaki history search useful rahe.</blockquote>\n\n<h3>10. Common Split Issues ka Troubleshooting</h3>\n<hr />\n<p>Parts uneven lagen to source mein long single paragraphs check karo—safe cut points kam hote hain. Generate se pehle logical sections ke beech blank lines add karo. Hindi/Urdu under-count lagen to spaces ensure karo; PDF paste kabhi tokens jod deta hai.</p>\n<p>Copy button na chale to clipboard permission allow karo. History save na ho to private mode ya storage quota check karo.</p>\n<ul>\n  <li><strong>Empty parts:</strong> Trailing newlines—source end trim karo.</li>\n  <li><strong>Broken characters:</strong> Clean editor se dubara paste.</li>\n  <li><strong>Slow phone:</strong> 50k+ words lag kar sakte hain—master doc do batches mein baanto.</li>\n  <li><strong>Lost work:</strong> JSON backup se restore; regular export habit banao.</li>\n</ul>\n<blockquote><strong>Rule:</strong> Clean structure in = clean parts out. Generate se pehle ek minute formatting worth it hai.</blockquote>\n\n",
hi:"<p>लंबे लेख, वीडियो स्क्रिप्ट, कैप्शन और सोशल पोस्ट संभालना आज के क्रिएटर्स के लिए रोज़ की चुनौती है। जब एक ड्राफ्ट हज़ारों शब्दों का हो जाए, तो उसे एक ही ब्लॉक में प्रकाशित करना पाठकों और प्लेटफ़ॉर्म दोनों के लिए भारी लगता है। <strong>इसरार टूल ज़ोन आर्टिकल डिवाइडर</strong> एक मुफ़्त, ब्राउज़र-आधारित समाधान है जो लंबे टेक्स्ट को संतुलित, पढ़ने योग्य भागों में बाँटता है—स्पष्ट शब्द संख्या के साथ, बिना आपकी सामग्री किसी सर्वर पर भेजे।</p>\n<p>इस पूरी गाइड में आप जानेंगे कि टूल क्या करता है, हर सुविधा कैसे काम करती है, उच्च गुणवत्ता वाले विभाजन के सर्वोत्तम तरीके, इतिहास और बैकअप सुझाव, तथा आम प्रश्नों के उत्तर। ब्लॉग, यूट्यूब विवरण, टेलीग्राम पोस्ट या अध्ययन नोट्स—एक ही वर्कफ़्लो से पूरा उपयोग कर सकते हैं।</p>\n\n<h3>1. आर्टिकल डिवाइडर टूल क्या है?</h3>\n<hr />\n<p>आर्टिकल डिवाइडर एक क्लाइंट-साइड टेक्स्ट स्प्लिटर है। आप पूरा लेख या स्क्रिप्ट चिपकाते हैं, भागों की संख्या (या प्रति भाग शब्द) चुनते हैं, और टूल सामग्री को क्रमित खंडों में बाँट देता है। हर भाग अपनी शब्द संख्या दिखाता है ताकि अध्याय, एपिसोड या कैरोसेल स्लाइड सुसंगत रहें।</p>\n<p>ऑनलाइन पेस्ट बिन या क्लाउड संपादकों से अलग, प्रोसेसिंग आपके ब्राउज़र के अंदर रहती है। निजी ड्राफ्ट, क्लाइंट दस्तावेज़ और अप्रकाशित स्क्रिप्ट डिवाइस से बाहर नहीं जाते। इंटरफ़ेस मोबाइल-अनुकूल है, पहली लोड के बाद बुनियादी काम ऑफ़लाइन भी चल सकता है, और हाल के विभाजनों का स्थानीय इतिहास सहेजा जा सकता है।</p>\n<ul>\n  <li><strong>संतुलित भाग:</strong> स्मार्ट विभाजन वाक्य/अनुच्छेद के पास काटने का प्रयास करता है ताकि वाक्य बीच में न टूटे।</li>\n  <li><strong>शब्द गिनती:</strong> हर भाग अनुमानित शब्द संख्या दिखाता है—प्लेटफ़ॉर्म सीमाओं से मिलान आसान।</li>\n  <li><strong>इतिहास वॉल्ट:</strong> सफल विभाजन शीर्षक, तिथि और आकार के साथ स्थानीय रूप से सहेजे जा सकते हैं।</li>\n  <li><strong>खाता आवश्यक नहीं:</strong> पेज खोलें, टेक्स्ट चिपकाएँ, जनरेट करें—लॉगिन या भुगतान नहीं।</li>\n</ul>\n<blockquote><strong>त्वरित सुझाव:</strong> सोशल कैरोसेल के लिए 80–150 शब्द प्रति भाग। ब्लॉग श्रृंखला के लिए 400–800 शब्द प्रति भाग मोबाइल पर अच्छा पढ़ा जाता है।</blockquote>\n\n<h3>2. अपना पहला लेख कैसे विभाजित करें</h3>\n<hr />\n<p>जनरेटर पैनल खोलें और पूरा टेक्स्ट मुख्य इनपुट बॉक्स में चिपकाएँ। गूगल डॉक्स, वर्ड, नोशन या नोट्स से सीधा पेस्ट चलता है। यदि केवल साफ़ भाग चाहिए तो पहले अतिरिक्त हेडर/फ़ुटर हटा दें।</p>\n<p>फिर भागों की संख्या या पसंदीदा शब्द-प्रति-भाग सेट करें। मुख्य जनरेट/डिवाइड बटन दबाएँ। टूल टेक्स्ट को स्थानीय रूप से संसाधित कर प्रत्येक भाग सूचीबद्ध करता है—भाग 1, भाग 2… लेबल और शब्द संख्या के साथ। किसी भी भाग पर कॉपी से क्लिपबोर्ड, या श्रृंखला प्रकाशित करते समय क्रम में कॉपी करें।</p>\n<ul>\n  <li><strong>साफ़ स्रोत:</strong> अतिरिक्त खाली पंक्तियाँ असमान भाग बना सकती हैं। जनरेट से पहले ट्रिम बेहतर परिणाम देता है।</li>\n  <li><strong>मोबाइल पूर्वावलोकन:</strong> विभाजन के बाद एक-दो भाग फ़ोन पर जाँचें।</li>\n  <li><strong>सत्र नाम:</strong> इतिहास चालू हो तो छोटा शीर्षक दें।</li>\n  <li><strong>निर्यात:</strong> लंबे प्रोजेक्ट में भागों को डॉक में कॉपी करें या बैकअप लें।</li>\n</ul>\n<blockquote><strong>सत्यापन आदत:</strong> भाग N की अंतिम पंक्तियाँ और भाग N+1 की पहली पंक्तियाँ हमेशा देखें ताकि कहानी का प्रवाह न टूटे।</blockquote>\n\n<h3>3. शब्द संख्या, सीमाएँ और प्लेटफ़ॉर्म</h3>\n<hr />\n<p>हर प्लेटफ़ॉर्म अलग लंबाई पसंद करता है। इंस्टाग्राम कैरोसेल छोटी स्लाइड, लिंक्डइन मध्यम, लंबा ब्लॉग अधिक शब्द प्रति खंड। आर्टिकल डिवाइडर बिना स्प्रेडशीट के इन लक्ष्यों को पूरा करने में मदद करता है।</p>\n<p>स्रोत के कुल शब्दों से मार्गदर्शन लें: 2,000 शब्द का ड्राफ्ट → 5 भाग ≈ 400 शब्द; 10 भाग ≈ 200 शब्द। पहले जनरेट के बाद यदि कोई भाग बहुत छोटा/बड़ा लगे तो समायोजित कर फिर चलाएँ।</p>\n<ul>\n  <li><strong>यूट्यूब विवरण:</strong> अध्याय/टाइमस्टैम्प ब्लॉक अलग भागों में रखें।</li>\n  <li><strong>टेलीग्राम / व्हाट्सऐप:</strong> छोटे भाग से स्क्रॉल थकान कम।</li>\n  <li><strong>अध्ययन नोट्स:</strong> अध्यायों को संशोधन-आकार खंडों में बाँटें।</li>\n  <li><strong>क्लाइंट कार्य:</strong> एक भारी दस्तावेज़ की जगह भाग-वार समीक्षा भेजें।</li>\n</ul>\n<blockquote><strong>याद रखें:</strong> शब्द संख्या मार्गदर्शिका है, कानून नहीं। प्राकृतिक वाक्य विराम को प्राथमिकता दें।</blockquote>\n\n<h3>4. इतिहास, रिकवरी और बैकअप</h3>\n<hr />\n<p>नियमित क्रिएटर सप्ताह में कई विभाजन चलाते हैं। स्थानीय इतिहास वॉल्ट हाल के कार्यों को शीर्षक, समय और आकार के साथ रख सकता है। खोज/स्क्रॉल से पुराना विभाजन ढूँढें, एक भाग फिर कॉपी करें, या हटाएँ।</p>\n<p>रिकवरी/ट्रैश हो तो हटाई गई वस्तुएँ स्थायी हटाने से पहले वहाँ रह सकती हैं। JSON बैकअप इतिहास को दूसरे फ़ोन/लैपटॉप पर ले जाने या ब्राउज़र साफ़ होने से बचाने का सबसे सुरक्षित तरीका है।</p>\n<ul>\n  <li><strong>खोज:</strong> सूची लंबी हो तो शीर्षक शब्दों से फ़िल्टर करें।</li>\n  <li><strong>कॉपी:</strong> प्रकाशन के लिए भाग-स्तरीय कॉपी; संग्रह के लिए पूर्ण निर्यात।</li>\n  <li><strong>बैकअप दिनचर्या:</strong> अकेले क्रिएटर्स के लिए साप्ताहिक JSON पर्याप्त।</li>\n  <li><strong>गोपनीयता:</strong> इतिहास localStorage में—इसरार सर्वर पर नहीं।</li>\n</ul>\n<blockquote><strong>डेटा सुरक्षा:</strong> “Clear site data” स्थानीय इतिहास हटा देता है। ज़रूरी काम हो तो पहले बैकअप डाउनलोड करें।</blockquote>\n\n<h3>5. थीम, डार्क मोड और आरामदायक संपादन</h3>\n<hr />\n<p>लंबा सत्र तब आरामदायक होता है जब रंग आँखों पर दबाव न डालें। यह टूल इसरार टूल ज़ोन की डार्क-फर्स्ट पैलेट का पालन करता है—वैकल्पिक लाइट मोड और बैंगनी उच्चारण के साथ। भाषा ड्रॉपडाउन, कार्ड और बटन उसी परिवार का पालन करते हैं।</p>\n<p>शीर्ष नियंत्रण से डार्क/लाइट स्विच करें यदि उपलब्ध हो। पसंद अक्सर localStorage में सहेजी जाती है। जनरेटेड भाग सादे टेक्स्ट रहते हैं ताकि कहीं भी चिपकाए जा सकें।</p>\n<ul>\n  <li><strong>डार्क मोड:</strong> रात और कम रोशनी के लिए सर्वोत्तम।</li>\n  <li><strong>लाइट मोड:</strong> दिन की रोशनी / प्रोजेक्टर के लिए बेहतर।</li>\n  <li><strong>टच लक्ष्य:</strong> मोबाइल अंगूठे के अनुसार आकार।</li>\n  <li><strong>संबंधित टूल:</strong> डिवाइडर के बाद कार्ड ग्रिड से पारिस्थितिकी तंत्र देखें।</li>\n</ul>\n<blockquote><strong>यूएक्स नोट:</strong> थीम केवल टूल का बाहरी रूप बदलती है—आपके विभाजित टेक्स्ट का शब्द नहीं।</blockquote>\n\n<h3>6. स्वच्छ, उच्च मूल्य विभाजन की सर्वोत्तम प्रथाएँ</h3>\n<hr />\n<p>अच्छा विभाजन जानबूझकर लगता है। पाठक को अजीब कट महसूस नहीं होना चाहिए। पहले स्रोत संरचना ठीक करें: छोटे अनुच्छेद, स्पष्ट शीर्षक, प्रति खंड एक विचार। फिर डिवाइडर लंबाई नियंत्रित करे, आप प्रवाह नियंत्रित करें।</p>\n<p>जनरेट के बाद भागों के जोड़ पढ़ें। वाक्य टूटा हो तो पंक्ति स्थानांतरित करें या भाग संख्या थोड़ी बदलकर फिर जनरेट करें। हिंदी, हिंग्लिश, अंग्रेज़ी, उर्दू—गिनती रिक्त स्थान और सामान्य विराम चिह्नों पर काम करती है।</p>\n<ul>\n  <li><strong>प्रति भाग एक विचार:</strong> कैरोसेल और सूक्ष्म पोस्ट के लिए आवश्यक।</li>\n  <li><strong>हुक रखें:</strong> श्रृंखला में अगला भाग खोलने का कारण दें।</li>\n  <li><strong>कचरा हटाएँ:</strong> दोहरे स्थान, खाली शीर्षक, ट्रैकर URL पहले साफ़ करें।</li>\n  <li><strong>लेबल स्पष्ट:</strong> CMS में “भाग 3 / 8” शीर्षक में रखें।</li>\n</ul>\n<blockquote><strong>प्रकाशन जाँच सूची:</strong> (1) स्रोत साफ़ (2) भाग संख्या सेट (3) जोड़ समीक्षा (4) शब्द संख्या ठीक (5) इतिहास/बैकअप सहेजा।</blockquote>\n\n<h3>7. अक्सर पूछे जाने वाले प्रश्न</h3>\n<hr />\n<p><strong>क्या आर्टिकल डिवाइडर मुफ़्त है?</strong><br />हाँ। असीमित ड्राफ्ट, बिना पंजीकरण/भुगतान। तर्क ब्राउज़र में चलता है।</p>\n<p><strong>क्या मेरा टेक्स्ट सर्वर पर जाता है?</strong><br />नहीं। विभाजन और इतिहास डिवाइस पर रहते हैं जब तक आप स्वयं निर्यात/पेस्ट न करें।</p>\n<p><strong>हिंदी, हिंग्लिश, अंग्रेज़ी, उर्दू?</strong><br />हाँ। गाइड के भाषा मेनू से निर्देश अपनी भाषा में पढ़ें।</p>\n<p><strong>एक भाग बहुत छोटा क्यों?</strong><br />छोटा अंतिम अनुच्छेद या घने शीर्षक से अंतिम भाग छोटा हो सकता है। मिलाएँ या कुल भाग कम कर फिर चलाएँ।</p>\n<ul>\n  <li><strong>ऑफ़लाइन?</strong> स्क्रिप्ट एक बार लोड के बाद बुनियादी विभाजन ऑफ़लाइन चल सकता है।</li>\n  <li><strong>मोबाइल?</strong> हाँ—अनुक्रियाशील लेआउट; बड़े पैमाने से पहले फ़ोन पर कॉपी जाँचें।</li>\n  <li><strong>वर्ड से अंतर?</strong> यह वेब/सोशल वर्कफ़्लो के लिए अनुकूलित है—लेबल, स्थानीय इतिहास, शून्य इंस्टॉल।</li>\n  <li><strong>स्वचालित प्रकाशन?</strong> टूल स्वच्छ विभाजन देता है; प्रकाशन CMS/शेड्यूलर/मैनुअल पेस्ट से होता है।</li>\n</ul>\n<blockquote><strong>सहायता मानसिकता:</strong> विभाजन गलत लगे तो पहले स्रोत स्वरूप जाँचें—अक्सर अनियमित पंक्ति विराम ही समस्या होते हैं।</blockquote>\n\n<h3>8. अंतिम निष्कर्ष</h3>\n<hr />\n<p><strong>इसरार टूल ज़ोन आर्टिकल डिवाइडर</strong> ब्लॉगर्स, यूट्यूबर्स, शिक्षकों और सोशल टीमों को लंबे ड्राफ्ट को संतुलित, गणनीय भागों में बदलने का तेज़ तरीका देता है। क्लाइंट-साइड प्रोसेसिंग गोपनीयता सुरक्षित रखती है; इतिहास/बैकअप समय बचाता है; स्पष्ट शब्द संख्या हर प्लेटफ़ॉर्म पर पठनीयता रखती है।</p>\n<p>अपना अगला लंबा ड्राफ्ट चिपकाएँ, समझदार भाग संख्या चुनें, जोड़ समीक्षा करें, और आत्मविश्वास से प्रकाशित करें। मुफ़्त टूल और अपडेट के लिए इसरार टूल ज़ोन और टेक्नो इसरार से जुड़े रहें। इसरार टूल ज़ोन © 2024-2026।</p>\n<h3>9. पावर उपयोगकर्ताओं के लिए उन्नत वर्कफ़्लो</h3>\n<hr />\n<p>बुनियादी विभाजन सहज हो जाए तो दोहराए जाने योग्य वर्कफ़्लो बनाएँ। पूरे ड्राफ्ट का मास्टर दस्तावेज़ रखें, प्लेटफ़ॉर्म-विशिष्ट कट के लिए आर्टिकल डिवाइडर चलाएँ, और प्रत्येक आउटपुट सेट इतिहास में स्पष्ट शीर्षक के साथ सहेजें।</p>\n<ul>\n  <li><strong>टेम्पलेट लंबाई:</strong> प्रत्येक सामग्री प्रकार के साथ पसंदीदा भाग संख्या नोट करें।</li>\n  <li><strong>दो पास:</strong> पहले संरचना, फिर शब्द संख्या सूक्ष्म समायोजन।</li>\n  <li><strong>मासिक संग्रह:</strong> महीने के अंत में इतिहास बैकअप डाउनलोड करें।</li>\n  <li><strong>गुणवत्ता द्वार:</strong> लाइव से पहले एक साथी जोड़ की समीक्षा करे।</li>\n</ul>\n<blockquote><strong>टीम सुझाव:</strong> नामकरण पर सहमत हों जैसे “BrandX – Launch Thread – 8 parts”।</blockquote>\n\n<h3>10. सामान्य विभाजन समस्याओं का निवारण</h3>\n<hr />\n<p>भाग असमान लगें तो स्रोत में लंबे एकल अनुच्छेद जाँचें। जनरेट से पहले तार्किक खंडों के बीच खाली पंक्तियाँ जोड़ें। कॉपी बटन न चले तो क्लिपबोर्ड अनुमति दें।</p>\n<ul>\n  <li><strong>खाली भाग:</strong> अंतिम नई पंक्तियाँ—स्रोत अंत ट्रिम करें।</li>\n  <li><strong>टूटे अक्षर:</strong> साफ़ संपादक से फिर चिपकाएँ।</li>\n  <li><strong>धीमा फ़ोन:</strong> बहुत बड़े पेस्ट बैच में बाँटें।</li>\n  <li><strong>खोया काम:</strong> JSON बैकअप से पुनर्स्थापित करें।</li>\n</ul>\n<blockquote><strong>नियम:</strong> साफ़ संरचना अंदर = साफ़ भाग बाहर।</blockquote>\n\n",
ur:"<p>طویل مضامین، ویڈیو اسکرپٹس، کیپشنز اور سوشل پوسٹس سنبھالنا آج کے کریئیٹرز کے لیے روزمرہ کا چیلنج ہے۔ جب ایک ڈرافٹ ہزاروں الفاظ کا ہو جائے تو اسے ایک ہی بلاک میں شائع کرنا قارئین اور پلیٹ فارمز دونوں کے لیے بھاری لگتا ہے۔ <strong>اصرار ٹول زون آرٹیکل ڈیوائیڈر</strong> ایک مفت، براؤزر پر مبنی حل ہے جو طویل متن کو متوازن، پڑھنے کے قابل حصوں میں تقسیم کرتا ہے—واضح لفظ شمار کے ساتھ، بغیر آپ کا مواد کسی سرور پر بھیجے۔</p>\n<p>اس مکمل گائیڈ میں آپ سیکھیں گے کہ ٹول کیا کرتا ہے، ہر فیچر کیسے کام کرتا ہے، اعلی معیار کی تقسیم کے بہترین طریقے، ہسٹری اور بیک اپ تجاویز، اور عام سوالات کے جوابات۔ بلاگ، یوٹیوب تفصیل، ٹیلیگرام پوسٹ یا مطالعہ نوٹس—ایک ہی ورک فلو سے مکمل استعمال کر سکتے ہیں۔</p>\n\n<h3>1. آرٹیکل ڈیوائیڈر ٹول کیا ہے؟</h3>\n<hr />\n<p>آرٹیکل ڈیوائیڈر ایک کلائنٹ سائیڈ ٹیکسٹ اسپلٹر ہے۔ آپ پورا مضمون یا اسکرپٹ چسپاں کرتے ہیں، حصوں کی تعداد (یا فی حصہ الفاظ) منتخب کرتے ہیں، اور ٹول مواد کو ترتیب شدہ حصوں میں تقسیم کر دیتا ہے۔ ہر حصہ اپنا لفظ شمار دکھاتا ہے تاکہ ابواب، اقساط یا کیروسل سلائڈز ہم آہنگ رہیں۔</p>\n<p>آن لائن پیسٹ بن یا کلاؤڈ ایڈیٹرز سے مختلف، پروسیسنگ آپ کے براؤزر کے اندر رہتی ہے۔ نجی ڈرافٹس، کلائنٹ دستاویزات اور غیر شائع شدہ اسکرپٹس ڈیوائس سے باہر نہیں جاتے۔ انٹرفیس موبائل دوستانہ ہے، پہلی لوڈ کے بعد بنیادی کام آف لائن بھی چل سکتا ہے، اور حالیہ تقسیمات کی مقامی ہسٹری محفوظ ہو سکتی ہے۔</p>\n<ul>\n  <li><strong>متوازن حصے:</strong> اسمارٹ تقسیم جملے/پیراگراف کے قریب کاٹنے کی کوشش کرتی ہے تاکہ جملہ بیچ میں نہ ٹوٹے۔</li>\n  <li><strong>لفظ شمار:</strong> ہر حصہ تخمینی لفظ شمار دکھاتا ہے—پلیٹ فارم حدود سے میل آسان۔</li>\n  <li><strong>ہسٹری والٹ:</strong> کامیاب تقسیمات عنوان، تاریخ اور سائز کے ساتھ مقامی طور پر محفوظ ہو سکتی ہیں۔</li>\n  <li><strong>اکاؤنٹ ضروری نہیں:</strong> صفحہ کھولیں، متن چسپاں کریں، جنریٹ کریں—لاگ اِن یا ادائیگی نہیں۔</li>\n</ul>\n<blockquote><strong>فوری مشورہ:</strong> سوشل کیروسل کے لیے 80–150 الفاظ فی حصہ۔ بلاگ سیریز کے لیے 400–800 الفاظ فی حصہ موبائل پر اچھا پڑھا جاتا ہے۔</blockquote>\n\n<h3>2. اپنا پہلا مضمون کیسے تقسیم کریں</h3>\n<hr />\n<p>جنریٹر پینل کھولیں اور پورا متن مرکزی اِن پٹ باکس میں چسپاں کریں۔ گوگل ڈاکس، ورڈ، نوشن یا نوٹس سے سیدھا پیسٹ چلتا ہے۔ اگر صرف صاف حصے چاہییں تو پہلے اضافی ہیڈر/فوٹر ہٹا دیں۔</p>\n<p>پھر حصوں کی تعداد یا پسندیدہ الفاظ فی حصہ سیٹ کریں۔ مرکزی جنریٹ/ڈیوائیڈ بٹن دبائیں۔ ٹول متن کو مقامی طور پر پروسیس کر کے ہر حصہ فہرست کرتا ہے—حصہ 1، حصہ 2… لیبل اور لفظ شمار کے ساتھ۔</p>\n<ul>\n  <li><strong>صاف ماخذ:</strong> اضافی خالی سطریں غیر متوازن حصے بنا سکتی ہیں۔ جنریٹ سے پہلے ٹرم بہتر نتیجہ دیتا ہے۔</li>\n  <li><strong>موبائل پیش نظارہ:</strong> تقسیم کے بعد ایک دو حصے فون پر چیک کریں۔</li>\n  <li><strong>سیشن نام:</strong> ہسٹری آن ہو تو چھوٹا عنوان دیں۔</li>\n  <li><strong>ایکسپورٹ:</strong> طویل پروجیکٹ میں حصے ڈاک میں کاپی کریں یا بیک اپ لیں۔</li>\n</ul>\n<blockquote><strong>تصدیقی عادت:</strong> حصہ N کی آخری سطریں اور حصہ N+1 کی پہلی سطریں ہمیشہ دیکھیں تاکہ کہانی کا بہاؤ نہ ٹوٹے۔</blockquote>\n\n<h3>3. لفظ شمار، حدود اور پلیٹ فارم</h3>\n<hr />\n<p>ہر پلیٹ فارم الگ لمبائی پسند کرتا ہے۔ انسٹاگرام کیروسل مختصر سلائڈز، لنکڈ اِن درمیانی، طویل بلاگ زیادہ الفاظ فی سیکشن۔ آرٹیکل ڈیوائیڈر بغیر اسپریڈشیٹ کے ان اہداف کو پورا کرنے میں مدد کرتا ہے۔</p>\n<ul>\n  <li><strong>یوٹیوب تفصیل:</strong> ابواب/ٹائم اسٹیمپ بلاکس الگ حصوں میں رکھیں۔</li>\n  <li><strong>ٹیلیگرام / واٹس ایپ:</strong> مختصر حصوں سے اسکرول تھکاوٹ کم۔</li>\n  <li><strong>مطالعہ نوٹس:</strong> ابواب کو نظرثانی سائز کے ٹکڑوں میں تقسیم کریں۔</li>\n  <li><strong>کلائنٹ کام:</strong> ایک بھاری دستاویز کی بجائے حصہ وار جائزہ بھیجیں۔</li>\n</ul>\n<blockquote><strong>یاد رکھیں:</strong> لفظ شمار رہنما ہے، قانون نہیں۔ قدرتی جملے کے وقفے کو ترجیح دیں۔</blockquote>\n\n<h3>4. ہسٹری، ریکوری اور بیک اپ</h3>\n<hr />\n<p>باقاعدہ کریئیٹرز ہفتے میں کئی تقسیمات چلاتے ہیں۔ مقامی ہسٹری والٹ حالیہ کام عنوان، وقت اور سائز کے ساتھ رکھ سکتا ہے۔ JSON بیک اپ ہسٹری کو دوسرے فون/لیپ ٹاپ پر لے جانے یا براؤزر صاف ہونے سے بچانے کا محفوظ ترین طریقہ ہے۔</p>\n<ul>\n  <li><strong>تلاش:</strong> فہرست لمبی ہو تو عنوان کے الفاظ سے فلٹر کریں۔</li>\n  <li><strong>کاپی:</strong> اشاعت کے لیے حصہ سطحی کاپی؛ آرکائیو کے لیے مکمل ایکسپورٹ۔</li>\n  <li><strong>بیک اپ معمول:</strong> تنہا کریئیٹرز کے لیے ہفتہ وار JSON کافی۔</li>\n  <li><strong>پرائیویسی:</strong> ہسٹری localStorage میں—اصرار سرورز پر نہیں۔</li>\n</ul>\n<blockquote><strong>ڈیٹا سیفٹی:</strong> “Clear site data” مقامی ہسٹری ہٹا دیتا ہے۔ ضروری کام ہو تو پہلے بیک اپ ڈاؤن لوڈ کریں۔</blockquote>\n\n<h3>5. تھیم، ڈارک موڈ اور آرام دہ ایڈیٹنگ</h3>\n<hr />\n<p>طویل سیشن تب آرام دہ ہوتا ہے جب رنگ آنکھوں پر دباؤ نہ ڈالیں۔ یہ ٹول اصرار ٹول زون کی ڈارک فرسٹ پیلیٹ کی پیروی کرتا ہے—اختیاری لائٹ موڈ اور جامنی لہجے کے ساتھ۔ زبان ڈراپ ڈاؤن، کارڈز اور بٹن اسی خاندان کی پیروی کرتے ہیں۔</p>\n<ul>\n  <li><strong>ڈارک موڈ:</strong> رات اور کم روشنی کے لیے بہترین۔</li>\n  <li><strong>لائٹ موڈ:</strong> دن کی روشنی / پروجیکٹر کے لیے بہتر۔</li>\n  <li><strong>ٹچ ہدف:</strong> موبائل انگوٹھے کے مطابق سائز۔</li>\n  <li><strong>متعلقہ ٹولز:</strong> ڈیوائیڈر کے بعد کارڈ گرڈ سے ایکو سسٹم دیکھیں۔</li>\n</ul>\n<blockquote><strong>یو ایکس نوٹ:</strong> تھیم صرف ٹول کا ظاہری روپ بدلتی ہے—آپ کے تقسیم شدہ متن کے الفاظ نہیں۔</blockquote>\n\n<h3>6. صاف، اعلی قدر تقسیم کے بہترین طریقے</h3>\n<hr />\n<p>اچھی تقسیم جان بوجھ کر لگتی ہے۔ قاری کو عجیب کٹ محسوس نہیں ہونا چاہیے۔ پہلے ماخذ کی ساخت ٹھیک کریں: چھوٹے پیراگراف، واضح عنوانات، فی سیکشن ایک خیال۔ پھر ڈیوائیڈر لمبائی کنٹرول کرے، آپ بہاؤ کنٹرول کریں۔</p>\n<ul>\n  <li><strong>فی حصہ ایک خیال:</strong> کیروسل اور مائیکرو پوسٹس کے لیے ضروری۔</li>\n  <li><strong>ہک رکھیں:</strong> سیریز میں اگلا حصہ کھولنے کی وجہ دیں۔</li>\n  <li><strong>فضول ہٹائیں:</strong> دوہرے اسپیس، خالی عنوانات، ٹریکر URL پہلے صاف کریں۔</li>\n  <li><strong>لیبل واضح:</strong> CMS میں “حصہ 3 / 8” عنوان میں رکھیں۔</li>\n</ul>\n<blockquote><strong>اشاعت چیک لسٹ:</strong> (1) ماخذ صاف (2) حصوں کی تعداد سیٹ (3) جوڑ جائزہ (4) لفظ شمار ٹھیک (5) ہسٹری/بیک اپ محفوظ۔</blockquote>\n\n<h3>7. اکثر پوچھے گئے سوالات</h3>\n<hr />\n<p><strong>کیا آرٹیکل ڈیوائیڈر مفت ہے؟</strong><br />ہاں۔ لامحدود ڈرافٹس، بغیر رجسٹریشن/ادائیگی۔ منطق براؤزر میں چلتی ہے۔</p>\n<p><strong>کیا میرا متن سرور پر جاتا ہے؟</strong><br />نہیں۔ تقسیم اور ہسٹری ڈیوائس پر رہتی ہیں جب تک آپ خود ایکسپورٹ/پیسٹ نہ کریں۔</p>\n<p><strong>ہندی، ہنگلش، انگریزی، اردو؟</strong><br />ہاں۔ گائیڈ کے زبان مینو سے ہدایات اپنی زبان میں پڑھیں۔</p>\n<p><strong>ایک حصہ بہت چھوٹا کیوں؟</strong><br />چھوٹا آخری پیراگراف یا گھنے عنوانات سے آخری حصہ چھوٹا ہو سکتا ہے۔ ملائیں یا کل حصے کم کر کے پھر چلائیں۔</p>\n<ul>\n  <li><strong>آف لائن؟</strong> اسکرپٹس ایک بار لوڈ کے بعد بنیادی تقسیم آف لائن چل سکتی ہے۔</li>\n  <li><strong>موبائل؟</strong> ہاں—ریسپانسیو لے آؤٹ؛ بڑے پیمانے سے پہلے فون پر کاپی چیک کریں۔</li>\n  <li><strong>ورڈ سے فرق؟</strong> یہ ویب/سوشل ورک فلو کے لیے موزوں ہے—لیبلز، مقامی ہسٹری، صفر اِنسٹال۔</li>\n  <li><strong>خودکار اشاعت؟</strong> ٹول صاف تقسیم دیتا ہے؛ اشاعت CMS/شیڈولر/دستی پیسٹ سے ہوتی ہے۔</li>\n</ul>\n<blockquote><strong>سپورٹ ذہنیت:</strong> تقسیم غلط لگے تو پہلے ماخذ فارمیٹنگ چیک کریں—اکثر غیر منظم لائن بریکس ہی مسئلہ ہوتے ہیں۔</blockquote>\n\n<h3>8. حتمی نتیجہ</h3>\n<hr />\n<p><strong>اصرار ٹول زون آرٹیکل ڈیوائیڈر</strong> بلاگرز، یوٹیوبرز، اساتذہ اور سوشل ٹیموں کو طویل ڈرافٹس کو متوازن، گنتی کے قابل حصوں میں بدلنے کا تیز طریقہ دیتا ہے۔ کلائنٹ سائیڈ پروسیسنگ پرائیویسی محفوظ رکھتی ہے؛ ہسٹری/بیک اپ وقت بچاتا ہے؛ واضح لفظ شمار ہر پلیٹ فارم پر پڑھنے کی صلاحیت رکھتا ہے۔</p>\n<p>اپنا اگلا طویل ڈرافٹ چسپاں کریں، سمجھدار حصوں کی تعداد منتخب کریں، جوڑ جائزہ لیں، اور اعتماد سے شائع کریں۔ مفت ٹولز اور اپڈیٹس کے لیے اصرار ٹول زون اور ٹیکنو اصرار سے جڑے رہیں۔ اصرار ٹول زون © 2024-2026۔</p>\n<h3>9. پاور صارفین کے لیے اعلیٰ ورک فلو</h3>\n<hr />\n<p>بنیادی تقسیم آسان ہو جائے تو دہرایا جانے والا ورک فلو بنائیں۔ پورے ڈرافٹ کا ماسٹر دستاویز رکھیں، پلیٹ فارم مخصوص کٹ کے لیے آرٹیکل ڈیوائیڈر چلائیں، اور ہر آؤٹ پٹ سیٹ ہسٹری میں واضح عنوان کے ساتھ محفوظ کریں۔</p>\n<ul>\n  <li><strong>ٹیمپلیٹ لمبائی:</strong> ہر مواد کی قسم کے ساتھ پسندیدہ حصوں کی تعداد نوٹ کریں۔</li>\n  <li><strong>دو پاس:</strong> پہلے ساخت، پھر لفظ شمار کی باریک ایڈجسٹمنٹ۔</li>\n  <li><strong>ماہانہ آرکائیو:</strong> مہینے کے آخر میں ہسٹری بیک اپ ڈاؤن لوڈ کریں۔</li>\n  <li><strong>معیار گیٹ:</strong> لائیو سے پہلے ایک ساتھی جوڑ کا جائزہ لے۔</li>\n</ul>\n<blockquote><strong>ٹیم مشورہ:</strong> نام رکھنے پر متفق ہوں جیسے “BrandX – Launch Thread – 8 parts”۔</blockquote>\n\n<h3>10. عام تقسیم مسائل کا حل</h3>\n<hr />\n<p>حصے غیر متوازن لگیں تو ماخذ میں لمبے اکیلے پیراگراف چیک کریں۔ جنریٹ سے پہلے منطقی سیکشنز کے درمیان خالی سطریں شامل کریں۔ کاپی بٹن نہ چلے تو کلپ بورڈ اجازت دیں۔</p>\n<ul>\n  <li><strong>خالی حصے:</strong> آخری نئی سطریں—ماخذ کا اختتام صاف کریں۔</li>\n  <li><strong>ٹوٹے حروف:</strong> صاف ایڈیٹر سے دوبارہ چسپاں کریں۔</li>\n  <li><strong>سست فون:</strong> بہت بڑے پیسٹ بیچ میں تقسیم کریں۔</li>\n  <li><strong>کھویا کام:</strong> JSON بیک اپ سے بحال کریں۔</li>\n</ul>\n<blockquote><strong>اصول:</strong> صاف ساخت اندر = صاف حصے باہر۔</blockquote>\n\n"
  };
  // Aliases so all 5 dropdown options work
  if(!BODIES.roman) BODIES.roman = BODIES.en || "";
  if(!BODIES.hi_roman) BODIES.hi_roman = BODIES.en || BODIES.roman || "";
  if(!BODIES.en) BODIES.en = BODIES.roman || "";
  if(!BODIES.hi) BODIES.hi = BODIES.en || "";
  if(!BODIES.ur) BODIES.ur = BODIES.en || "";

  function getBody(id){
    return BODIES[id] || BODIES.en || BODIES.roman || "";
  }
  function getTitle(id){
    var t = TITLES[id] || TITLES.en || TITLES.roman || "";
    if(!t){
      var map = {ur:"Urdu Guide", hi:"Hindi Guide", hi_roman:"Roman Hindi Guide", roman:"Roman Guide", en:"English Guide"};
      t = "Israr Tool Zone Article Divider – " + (map[id] || "User Guide");
    }
    return t;
  }

  function applyLang(id){
    if(!id) id = "roman";
    var body = document.getElementById("vgArticleBody");
    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    if(!body) return false;
    var html = getBody(id);
    if(!html) html = getBody("en") || getBody("roman");
    body.innerHTML = html;
    if(title) title.textContent = getTitle(id);
    var lang = null;
    for(var i=0;i<LANGS.length;i++){
      if(LANGS[i].id === id){ lang = LANGS[i]; break; }
    }
    if(btn && lang){
      btn.innerHTML = '<span class="vg-lang-az">AZ</span> ' + lang.name;
    }
    try { localStorage.setItem("ad_article_lang", id); } catch(e){}
    var items = document.querySelectorAll(".vg-lang-item");
    for(var j=0;j<items.length;j++){
      if(items[j].getAttribute("data-id") === id) items[j].classList.add("active");
      else items[j].classList.remove("active");
    }
    return true;
  }
  window.vgApplyArticleLang = applyLang;

  function closeList(){
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    if(list) list.classList.remove("open");
    if(btn){ btn.classList.remove("open"); btn.setAttribute("aria-expanded","false"); }
  }

  var inited = false;
  function init(){
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    var dd = document.getElementById("vgLangDd");
    if(!list || !btn) return false;
    if(inited) return true;
    inited = true;

    list.innerHTML = "";
    LANGS.forEach(function(l){
      var item = document.createElement("button");
      item.type = "button";
      item.className = "vg-lang-item";
      item.setAttribute("data-id", l.id);
      item.textContent = l.name;
      item.addEventListener("click", function(e){
        e.preventDefault(); e.stopPropagation();
        applyLang(l.id);
        closeList();
      });
      item.addEventListener("touchend", function(e){
        e.preventDefault(); e.stopPropagation();
        applyLang(l.id);
        closeList();
      }, {passive:false});
      list.appendChild(item);
    });

    function toggle(e){
      if(e){ e.preventDefault(); e.stopPropagation(); }
      var open = list.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", toggle);
    btn.addEventListener("touchend", function(e){ toggle(e); }, {passive:false});

    document.addEventListener("click", function(e){
      if(dd && !dd.contains(e.target)) closeList();
    });

    var saved = "roman";
    try { saved = localStorage.getItem("ad_article_lang") || "roman"; } catch(e){}
    var ok = false;
    for(var i=0;i<LANGS.length;i++){ if(LANGS[i].id===saved){ ok=true; break; } }
    if(!ok) saved = "roman";
    applyLang(saved);
    return true;
  }

  function tryInit(n){
    if(init()) return;
    if(n < 15) setTimeout(function(){ tryInit(n+1); }, 120);
  }
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", function(){ tryInit(0); });
  } else {
    tryInit(0);
  }
  window.addEventListener("load", function(){ tryInit(0); });
})();

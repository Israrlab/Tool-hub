
/* Toast Helper */
window.egShowToast = function(msg) {
  if (!msg) return;
  try {
    var host = document.getElementById("egToastHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "egToastHost";
      document.body.appendChild(host);
    }
    host.textContent = msg;
    host.classList.add("eg-toast-show");
    clearTimeout(window.__egToastTimer);
    window.__egToastTimer = setTimeout(function() {
      host.classList.remove("eg-toast-show");
    }, 2400);
  } catch (e) {}
};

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
    if (e) { e.preventDefault(); e.stopPropagation(); }
    if (!drawer) return;
    if (drawer.classList.contains("open")) closeDrawer();
    else openDrawer();
  }

  if (menuToggle) menuToggle.addEventListener("click", toggleDrawer);
  if (drawerClose) drawerClose.addEventListener("click", function(e) { e.preventDefault(); closeDrawer(); });
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeDrawer(); });

  var menuHistory = document.getElementById("vg-menu-history");
  if (menuHistory) {
    menuHistory.addEventListener("click", function(e) {
      e.preventDefault();
      closeDrawer();
      var sec = document.getElementById("historySectionBox");
      if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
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

/* 30 Upper VIP Themes + Dark Mode Sync */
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

  var lightLinkColors = [
    "#4f46e5", "#9333ea", "#059669", "#7e22ce", "#dc2626",
    "#0284c7", "#d97706", "#374151", "#0d9488", "#a21caf",
    "#4d7c0f", "#ea580c", "#e95a00", "#be185d", "#0369a1",
    "#b45309", "#0284c7", "#db2777", "#0f766e", "#2563eb",
    "#c2410c", "#7c3aed", "#047857", "#e11d48", "#d97706",
    "#475569", "#65a30d", "#9333ea", "#ea580c", "#0891b2"
  ];

  var idx = parseInt(localStorage.getItem("bst_theme_idx_v2") || "1", 10);
  if (!Number.isFinite(idx) || idx < 1 || idx > 30) idx = 1;
  var darkOn = localStorage.getItem("bst_dark_mode") !== "false";

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    localStorage.setItem("bst_theme_idx_v2", idx);
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = idx;
    var st = document.getElementById("darkmodeStatus");
    if (st) st.textContent = darkOn ? "On" : "Off";

    document.documentElement.style.setProperty("--link-light-accent", lightLinkColors[idx - 1] || "#4f46e5");

    if (!darkOn) {
      document.body.classList.add("light-mode");
      ["--bg", "--panel-bg", "--card-bg", "--btn-bg", "--header-bg", "--footer-bg", "--accent", "--border"].forEach(function(v) {
        document.documentElement.style.removeProperty(v);
      });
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
    localStorage.setItem("bst_dark_mode", darkOn);
    syncUpperTheme(idx);
  };

  syncUpperTheme(idx);
})();

/* BUBBLE CANVAS */
(function() {
  var canvas = document.getElementById("bubble");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener("resize", function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  function Bubble(x, y, r, s) {
    this.x = x; this.y = y; this.r = r; this.s = s;
    this.d = Math.random() * 0.5 - 0.25;
    this.t = Math.random() * 100;
  }
  Bubble.prototype.draw = function() {
    var sc = 0.7 + Math.sin(this.t * 0.05) * 0.3;
    var al = 0.22 * (0.5 + sc * 0.5);
    var g = ctx.createRadialGradient(this.x, this.y, this.r * 0.2, this.x, this.y, this.r);
    g.addColorStop(0, "rgba(255,255,255," + al + ")");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  };
  Bubble.prototype.upd = function() {
    this.y -= this.s; this.x += this.d; this.t += 1;
    if (this.y + this.r < 0) {
      this.r = Math.random() * 3 + 3;
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + this.r;
      this.s = Math.random() * 0.25 + 0.05;
    }
    this.draw();
  };

  var bubbles = [];
  for (var i = 0; i < 18; i++) {
    bubbles.push(new Bubble(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 3 + 3, Math.random() * 0.25 + 0.05));
  }
  (function anim() {
    requestAnimationFrame(anim);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var j = 0; j < bubbles.length; j++) bubbles[j].upd();
  })();
})();

/* EMAIL GENERATOR CORE FUNCTIONS, HISTORY VAULT, RECOVERY & CUSTOM FILE NAME BACKUP */
var historyLogs = [];
var trashBin = [];
try { historyLogs = JSON.parse(localStorage.getItem("israr_email_history") || "[]"); } catch (e) { historyLogs = []; }
try { trashBin = JSON.parse(localStorage.getItem("israr_email_trash") || "[]"); } catch (e) { trashBin = []; }
if (!Array.isArray(historyLogs)) historyLogs = [];
if (!Array.isArray(trashBin)) trashBin = [];

var lastInputValue = "";
var lastGeneratedEmails = [];

function cleanExpiredTrash() {
  var thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  var now = Date.now();
  trashBin = trashBin.filter(function(item) { return (now - (item.deletedAt || now)) < thirtyDaysMs; });
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
}
cleanExpiredTrash();

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


function handleAliasFormatChange() {
  var fmtEl = document.getElementById("aliasFormatSelect");
  var hint = document.getElementById("aliasModeHint");
  if (!fmtEl || !hint) return;
  if (fmtEl.value === "plus") {
    hint.innerHTML = "Main email ke <strong>+tag</strong> se bheja gaya OTP aapke phone ke logged-in email inbox mein aata hai.";
  } else if (fmtEl.value === "dot") {
    hint.innerHTML = "<strong>No '+' Sign (Dot Alias):</strong> Jin sites/apps mein '+' allowed nahi hai unke liye bina '+' email banata hai.";
  } else {
    hint.innerHTML = "<strong>No '+' Sign (Clean):</strong> Bina '+' sign aur special characters ke sirf letters/numbers wala email banata hai.";
  }
}

function updateRangeDisplay(val) {
  var disp = document.getElementById("rangeValueDisplay");
  var btnTxt = document.getElementById("generateBtnText");
  if (disp) disp.textContent = val;
  if (btnTxt) btnTxt.innerHTML = '<i class="fas fa-bolt"></i> Generate ' + val + ' Emails';
}

function clearInput() {
  var input = document.getElementById("emailInput");
  if (input && input.value) { lastInputValue = input.value; }
  if (input) input.value = "";
  lastGeneratedEmails = [];
  var rBox = document.getElementById("resultBox");
  if (rBox) {
    rBox.innerHTML = '<p id="resultPlaceholder" style="color:var(--muted); text-align:center; padding:3rem 1rem; font-size:12px;">Your generated emails will appear here... Click any email to copy!</p>';
  }
  var undoBtn = document.getElementById("undoBtn");
  if (undoBtn) undoBtn.disabled = !lastInputValue;
}

function undoInput() {
  if (lastInputValue) {
    var input = document.getElementById("emailInput");
    if (input) input.value = lastInputValue;
    lastInputValue = "";
    var undoBtn = document.getElementById("undoBtn");
    if (undoBtn) undoBtn.disabled = true;
  }
}

function copyTextHelper(text, toastMsg) {
  if (!text) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      if (toastMsg) window.egShowToast(toastMsg);
    }).catch(function() {
      fallbackCopyText(text, toastMsg);
    });
  } else {
    fallbackCopyText(text, toastMsg);
  }
}

function fallbackCopyText(text, toastMsg) {
  try {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;left:-9999px;";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    if (toastMsg) window.egShowToast(toastMsg);
  } catch (e) {}
}

function copyInput() {
  var input = document.getElementById("emailInput");
  var text = input ? input.value : "";
  if (!text) { window.egShowToast("Koi email nahi hai!"); return; }
  copyTextHelper(text, "Email copied!");
}

function pasteInput() {
  if (navigator.clipboard && navigator.clipboard.readText) {
    navigator.clipboard.readText().then(function(text) {
      var input = document.getElementById("emailInput");
      if (input) input.value = text;
      window.egShowToast("Email pasted!");
    }).catch(function() {
      window.egShowToast("Paste karne ke liye input box mein long-press karein.");
    });
  } else {
    window.egShowToast("Paste karne ke liye input box mein long-press karein.");
  }
}

function copyAllGeneratedResults() {
  if (!lastGeneratedEmails || !lastGeneratedEmails.length) {
    window.egShowToast("Pehle emails generate karein!");
    return;
  }
  copyTextHelper(lastGeneratedEmails.join("\n"), "All " + lastGeneratedEmails.length + " emails copied!");
}

function generateEmails() {
  var input = document.getElementById("emailInput");
  var email = input ? input.value.trim().toLowerCase() : "";
  if (!email || email.indexOf("@") === -1) {
    window.egShowToast("Kripya sahi email address darj karein!");
    return;
  }
  var parts = email.split("@");
  var username = parts[0], domain = parts[1];
  if (!username || !domain || domain.indexOf(".") === -1) {
    window.egShowToast("Invalid email format!");
    return;
  }

  var slider = document.getElementById("emailRangeSlider");
  var quantity = slider ? (parseInt(slider.value, 10) || 200) : 200;
  var btn = document.getElementById("generateBtn");
  var btnLoader = document.getElementById("btnLoader");
  var numEl = document.getElementById("egLoaderPercent");
  var btnText = document.getElementById("generateBtnText");
  var resultBox = document.getElementById("resultBox");

  if (btn) btn.disabled = true;
  if (btnText) btnText.style.display = "none";
  if (numEl) numEl.textContent = "1";
  if (btnLoader) {
    btnLoader.style.display = "inline-flex";
    btnLoader.classList.add("active");
  }

  var duration = 2000;
  var startTime = performance.now();
  var genInterval = setInterval(function() {
    var elapsed = performance.now() - startTime;
    var pct = Math.min(100, Math.max(1, Math.floor((elapsed / duration) * 100)));
    if (numEl) numEl.textContent = String(pct);

    if (elapsed >= duration) {
      clearInterval(genInterval);
      if (numEl) numEl.textContent = "100";

      if (resultBox) resultBox.innerHTML = "";
      var generated = [];

      var fmtEl = document.getElementById("aliasFormatSelect");
      var fmt = fmtEl ? fmtEl.value : "plus";
      var cleanBase = username.replace(/[^a-z0-9]/g, "") || username;

      for (var i = 0; i < quantity; i++) {
        var rand = Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 6);
        var mod = "";
        if (fmt === "dot") {
          var partA = cleanBase.slice(0, Math.max(1, Math.ceil(cleanBase.length / 2)));
          var partB = cleanBase.slice(partA.length) || "mail";
          mod = partA + "." + partB + rand + "@" + domain;
        } else if (fmt === "clean") {
          mod = cleanBase + rand + "@" + domain;
        } else {
          mod = username + "+" + rand + "@" + domain;
        }
        generated.push(mod);
        displayEmailResult(mod);
      }

      lastGeneratedEmails = generated.slice();

      setTimeout(function() {
        if (btnLoader) {
          btnLoader.classList.remove("active");
          btnLoader.style.display = "none";
        }
        if (btnText) btnText.style.display = "inline-flex";
        if (btn) btn.disabled = false;
      }, 60);

      saveHistory(email, generated);
      var otpMsg = (fmt === "plus")
        ? (generated.length + " Emails Generated! OTP aapke main inbox mein aayega.")
        : (generated.length + " Emails Generated (Bina '+' sign ke)!");
      window.egShowToast(otpMsg);
    }
  }, 20);
}

function displayEmailResult(email) {
  var resultBox = document.getElementById("resultBox");
  if (!resultBox) return;
  var div = document.createElement("div");
  div.className = "result-email";
  div.textContent = email;
  div.onclick = function() {
    copyTextHelper(email, "");
    var orig = div.textContent;
    div.textContent = "Copied!";
    div.style.background = "var(--orange)";
    div.style.color = "#fff";
    setTimeout(function() {
      div.textContent = orig;
      div.style.background = "";
      div.style.color = "";
    }, 900);
  };
  resultBox.appendChild(div);
}

function saveHistory(orig, list) {
  var now = new Date();
  var timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString();
  var historyItem = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    title: orig + " (" + list.length + " emails)",
    original: orig,
    emails: list,
    time: timeStr,
    date: now.toISOString()
  };
  historyLogs.unshift(historyItem);
  if (historyLogs.length > 200) {
    var removed = historyLogs.pop();
    removed.deletedAt = Date.now();
    trashBin.unshift(removed);
    try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  }
  try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (e) {}
  renderHistoryList();
}

function renderHistoryList() {
  var box = document.getElementById("historyListBox");
  if (!box) return;
  var counter = document.getElementById("historyCounter");
  if (counter) counter.textContent = "(" + historyLogs.length + ")";

  var searchEl = document.getElementById("egHistorySearchInput");
  var query = searchEl ? searchEl.value.trim().toLowerCase() : "";

  if (historyLogs.length === 0) {
    box.innerHTML = '<p style="text-align:center; color:var(--muted); font-size:11.5px; padding:15px;">Your recent work will be saved here.</p>';
    return;
  }

  box.innerHTML = "";
  var visible = 0;
  historyLogs.forEach(function(item, index) {
    var hay = (String(item.title || "") + " " + String(item.original || "") + " " + String(item.time || "")).toLowerCase();
    if (query && hay.indexOf(query) === -1) return;
    visible++;

    var card = document.createElement("div");
    card.className = "history-item-card";
    card.innerHTML =
      '<div class="history-item-top">' +
        '<div style="display:flex; align-items:center; gap:7px; min-width:0; overflow:hidden;">' +
          '<span style="font-weight:800; color:var(--accent, var(--orange-light)); flex-shrink:0;">#' + (historyLogs.length - index) + '</span>' +
          '<span class="history-item-title">' + escapeHtml(item.title) + '</span>' +
        '</div>' +
        '<span class="vg-h-meta-date">' + escapeHtml(item.time) + '</span>' +
      '</div>' +
      '<div class="history-item-buttons" onclick="event.stopPropagation()">' +
        '<button type="button" class="h-btn copy" onclick="copyHistoryEmails(' + index + ')"><i class="fas fa-copy"></i> Copy</button>' +
        '<button type="button" class="h-btn copy" onclick="shareHistoryEmails(' + index + ')"><i class="fas fa-share-alt"></i> Share</button>' +
        '<button type="button" class="h-btn" onclick="openHistoryInfo(' + index + ')"><i class="fas fa-info-circle"></i> Info</button>' +
        '<button type="button" class="h-btn del" onclick="deleteHistoryItem(' + index + ')"><i class="fas fa-trash"></i> Delete</button>' +
      '</div>';
    card.onclick = function() { loadHistoryIntoGenerator(index); };
    box.appendChild(card);
  });

  if (visible === 0) {
    box.innerHTML = '<p style="text-align:center; color:var(--muted); font-size:11.5px; padding:15px;">No matching history found.</p>';
  }
}

function loadHistoryIntoGenerator(index) {
  var item = historyLogs[index];
  if (!item) return;
  var input = document.getElementById("emailInput");
  if (input) input.value = item.original;
  var resultBox = document.getElementById("resultBox");
  if (resultBox) resultBox.innerHTML = "";
  lastGeneratedEmails = (item.emails || []).slice();
  if (item.emails && item.emails.length > 0) {
    item.emails.forEach(function(e) { displayEmailResult(e); });
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  window.egShowToast("History loaded into generator!");
}

function copyHistoryEmails(index) {
  var item = historyLogs[index];
  if (!item || !item.emails) return;
  copyTextHelper(item.emails.join("\n"), "All " + item.emails.length + " Generated Emails Copied!");
}

function shareHistoryEmails(index) {
  var item = historyLogs[index];
  if (!item || !item.emails) return;
  var intro = "Israr Tool Zone Email Generator – Custom Email Aliases (" + item.emails.length + " emails) generated from " + item.original + ":\n\n";
  var sample = item.emails.slice(0, 15).join("\n");
  var more = item.emails.length > 15 ? ("\n...and " + (item.emails.length - 15) + " more.") : "";
  var siteLink = "\n\nTool Link: https://isrartoolzone.blogspot.com";
  var shareText = intro + sample + more + siteLink;

  if (navigator.share) {
    navigator.share({
      title: "Israr Tool Zone Email Generator",
      text: shareText
    }).catch(function(err) {
      if (err && err.name === "AbortError") return;
      copyTextHelper(shareText, "Share text copied to clipboard!");
    });
  } else {
    copyTextHelper(shareText, "Share text copied to clipboard!");
  }
}

function openHistoryInfo(index) {
  var item = historyLogs[index];
  if (!item) return;
  var subPage = document.getElementById("subPageView");
  document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-info-circle"></i> Email Generation Details';
  var actBox = document.getElementById("subPageActionButtons");
  actBox.className = "sec-actions";
  actBox.style.cssText = "display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:8px; width:100%; margin-top:8px;";
  actBox.innerHTML =
    '<button type="button" class="sec-btn" style="height:36px; font-size:11.5px;" onclick="copyHistoryEmails(' + index + ')"><i class="fas fa-copy"></i> Copy All</button>' +
    '<button type="button" class="sec-btn" style="height:36px; font-size:11.5px;" onclick="closeSubPage()">← Back</button>';

  var allText = (item.emails || []).join("\n");
  document.getElementById("subPageContentBody").innerHTML =
    '<div class="box" style="display:flex; flex-direction:column; gap:12px;">' +
      '<h3 style="color:var(--orange-light); margin:0; font-size:15px;">Generation Summary</h3>' +
      '<hr style="border:none; height:1px; background:var(--border); margin:0;">' +
      '<p style="margin:0; font-size:13px;"><strong>Base Email:</strong> ' + escapeHtml(item.original) + '</p>' +
      '<p style="margin:0; font-size:13px;"><strong>Total Emails Generated:</strong> ' + (item.emails ? item.emails.length : 0) + '</p>' +
      '<p style="margin:0; font-size:13px;"><strong>Total Characters:</strong> ' + allText.length + '</p>' +
      '<p style="margin:0; font-size:13px;"><strong>Creation Date &amp; Time:</strong> ' + escapeHtml(item.time) + '</p>' +
      '<div style="margin-top:6px;">' +
        '<strong style="font-size:13px; color:var(--orange-light);">Full Generated Emails List:</strong>' +
        '<div style="background:rgba(0,0,0,0.22); border:1px solid var(--border); padding:12px; border-radius:8px; margin-top:6px; max-height:320px; overflow-y:auto; font-size:12px; color:var(--text); white-space:pre-wrap; word-break:break-all;">' + escapeHtml(allText) + '</div>' +
      '</div>' +
    '</div>';
  subPage.style.display = "flex";
}

function deleteHistoryItem(index) {
  var removed = historyLogs.splice(index, 1)[0];
  if (removed) {
    removed.deletedAt = Date.now();
    trashBin.unshift(removed);
  }
  try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (e) {}
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderHistoryList();
  window.egShowToast("Moved to Recovery Trash Bin!");
}

function clearAllHistory() {
  if (!historyLogs.length) {
    window.egShowToast("History pehle se khali hai!");
    return;
  }
  historyLogs.forEach(function(item) { item.deletedAt = Date.now(); trashBin.unshift(item); });
  historyLogs = [];
  try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (e) {}
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderHistoryList();
  window.egShowToast("All history moved to Recovery!");
}

function closeSubPage() {
  var subPage = document.getElementById("subPageView");
  if (subPage) subPage.style.display = "none";
  renderHistoryList();
}

function openRecoveryFullPage() {
  var subPage = document.getElementById("subPageView");
  document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Trash Bin (30 Days)';
  document.getElementById("subPageActionButtons").className = "sec-actions israr-lab-recovery-actions";
  document.getElementById("subPageActionButtons").innerHTML =
    '<button type="button" class="sec-btn" onclick="closeSubPage()">← Back</button>' +
    '<button type="button" class="sec-btn" onclick="restoreAllTrashItems()">↻ Restore All</button>' +
    '<button type="button" class="sec-btn danger" onclick="emptyTrash()">✕ Delete All</button>';
  renderTrashListInFullPage();
  subPage.style.display = "flex";
}

function renderTrashListInFullPage() {
  var container = document.getElementById("subPageContentBody");
  if (!container) return;
  if (trashBin.length === 0) {
    container.innerHTML = '<div class="box" style="color:var(--muted); font-size:13px; text-align:center; padding:40px;">Recovery Trash Bin khali hai.</div>';
    return;
  }
  var html = '<div class="history-list-box" style="max-height:none;">';
  trashBin.forEach(function(item, index) {
    html +=
      '<div class="history-item-card" style="cursor:default;">' +
        '<div class="history-item-top">' +
          '<div style="display:flex; align-items:center; gap:8px; min-width:0; overflow:hidden;">' +
            '<span style="font-weight:800; color:#ff6b7a; flex-shrink:0;">Deleted</span>' +
            '<span class="history-item-title">' + escapeHtml(item.title) + '</span>' +
          '</div>' +
          '<span class="vg-h-meta-date">' + escapeHtml(item.time) + '</span>' +
        '</div>' +
        '<div class="history-item-buttons" style="grid-template-columns: repeat(3, minmax(0, 1fr));">' +
          '<button type="button" class="h-btn copy" onclick="copyTrashEmails(' + index + ')"><i class="fas fa-copy"></i> Copy</button>' +
          '<button type="button" class="h-btn" onclick="restoreTrashItem(' + index + ')" style="color:#00ff66 !important;"><i class="fas fa-undo"></i> Restore</button>' +
          '<button type="button" class="h-btn del" onclick="permanentDeleteTrashItem(' + index + ')"><i class="fas fa-times"></i> Delete</button>' +
        '</div>' +
      '</div>';
  });
  html += '</div>';
  container.innerHTML = html;
}

function copyTrashEmails(index) {
  var item = trashBin[index];
  if (!item || !item.emails) return;
  copyTextHelper(item.emails.join("\n"), "Trash Emails Copied!");
}

function restoreTrashItem(index) {
  var restored = trashBin.splice(index, 1)[0];
  if (restored) {
    delete restored.deletedAt;
    historyLogs.unshift(restored);
  }
  try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (e) {}
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderTrashListInFullPage();
  window.egShowToast("Item restored to History!");
}

function permanentDeleteTrashItem(index) {
  trashBin.splice(index, 1);
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderTrashListInFullPage();
  window.egShowToast("Item permanently deleted!");
}

function restoreAllTrashItems() {
  if (!trashBin.length) { window.egShowToast("Recovery bin is empty."); return; }
  trashBin.forEach(function(item) { delete item.deletedAt; historyLogs.unshift(item); });
  trashBin = [];
  try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (e) {}
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderTrashListInFullPage();
  window.egShowToast("All items restored successfully!");
}

function emptyTrash() {
  if (!trashBin.length) { window.egShowToast("Recovery bin is already empty."); return; }
  trashBin = [];
  try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (e) {}
  renderTrashListInFullPage();
  window.egShowToast("Recovery Trash Bin cleared!");
}

/* BACKUP & RESTORE WITH CUSTOM FILE NAME */
function getDefaultBackupFilename() {
  var d = new Date();
  var yyyy = d.getFullYear();
  var mm = String(d.getMonth() + 1).padStart(2, "0");
  var dd = String(d.getDate()).padStart(2, "0");
  return "israr-email-generator-history-" + yyyy + "-" + mm + "-" + dd;
}

function openBackupFullPage() {
  var subPage = document.getElementById("subPageView");
  document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-database"></i> Backup &amp; Restore Manager';
  document.getElementById("subPageActionButtons").className = "sec-actions";
  document.getElementById("subPageActionButtons").innerHTML = '<button type="button" class="sec-btn" onclick="closeSubPage()">← Back</button>';

  var defaultName = getDefaultBackupFilename();
  document.getElementById("subPageContentBody").innerHTML =
    '<div class="box" style="max-width:560px; margin:0 auto;">' +
      '<p style="margin:0 0 12px 0; font-size:13px; color:var(--text); font-weight:700;">' +
        'Keep a safe JSON backup of your History Box (Total History: <span style="color:var(--orange-light);">' + historyLogs.length + '</span>):' +
      '</p>' +
      '<div class="input-group" style="margin-bottom:12px;">' +
        '<label for="egBackupFileNameInput" style="font-size:12px; margin-bottom:5px; color:var(--muted);">Backup File Name (Aap apni pasand ka file naam likh sakte hain):</label>' +
        '<div style="display:flex; align-items:center; gap:6px;">' +
          '<input type="text" id="egBackupFileNameInput" value="' + defaultName + '" placeholder="Enter backup file name..." style="flex:1;" />' +
          '<span style="font-size:12px; font-weight:700; color:var(--orange-light); padding:0 6px;">.json</span>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
        '<button type="button" onclick="exportJsonBackup()" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Save JSON Backup</button>' +
        '<label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;">Import JSON File <input type="file" id="importJsonFileInput" accept=".json,application/json" style="display:none;" onchange="importJsonBackup(event)"></label>' +
      '</div>' +
    '</div>';
  subPage.style.display = "flex";
}

function exportJsonBackup() {
  var nameInput = document.getElementById("egBackupFileNameInput");
  var rawName = nameInput ? nameInput.value.trim() : "";
  var cleanName = (rawName || getDefaultBackupFilename())
    .replace(/\.json$/i, "")
    .replace(/[\\/:*?"<>|]+/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  if (!cleanName) cleanName = getDefaultBackupFilename();
  var fileName = cleanName + ".json";

  var backupData = {
    app: "Israr Tool Zone Email Generator",
    type: "history_box_backup",
    exportDate: new Date().toISOString(),
    totalItems: historyLogs.length,
    historyLogs: historyLogs,
    trashBin: trashBin
  };
  var blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var dlAnchor = document.createElement("a");
  dlAnchor.href = url;
  dlAnchor.download = fileName;
  dlAnchor.style.display = "none";
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  document.body.removeChild(dlAnchor);
  setTimeout(function() { try { URL.revokeObjectURL(url); } catch (e) {} }, 2000);
  window.egShowToast("Backup saved: " + fileName);
}

function importJsonBackup(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    try {
      var parsed = JSON.parse(e.target.result);
      var importedHistory = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.historyLogs) ? parsed.historyLogs : (Array.isArray(parsed.history) ? parsed.history : null));
      if (!Array.isArray(importedHistory)) {
        window.egShowToast("Invalid JSON backup file format!");
        return;
      }
      historyLogs = importedHistory.concat(historyLogs);
      if (parsed && Array.isArray(parsed.trashBin)) {
        trashBin = parsed.trashBin.concat(trashBin);
      }
      try { localStorage.setItem("israr_email_history", JSON.stringify(historyLogs)); } catch (err1) {}
      try { localStorage.setItem("israr_email_trash", JSON.stringify(trashBin)); } catch (err2) {}
      renderHistoryList();
      closeSubPage();
      window.egShowToast("Backup restored (" + importedHistory.length + " items)!");
    } catch (err) {
      window.egShowToast("Error reading JSON backup file!");
    }
  };
  reader.readAsText(file);
}

/* ARTICLE LANGUAGE DROPDOWN CONTROLLER (55 LANGUAGES, INSTANT CHANGE, FULL ARTICLE KEPT) */
(function() {
  var LANGS = [
    { id: "roman", gt: "hi", name: "Roman (Hinglish)", label: "Roman Hinglish" },
    { id: "roman_bolchal", gt: "hi", name: "Roman (Aam Bolchal)", label: "Roman Bolchal" },
    { id: "roman_hindi", gt: "hi", name: "Roman (Hindi Roman)", label: "Roman Hindi" },
    { id: "hi", gt: "hi", name: "हिन्दी (Hindi)", label: "हिन्दी" },
    { id: "en", gt: "en", name: "English", label: "English" },
    { id: "ur", gt: "ur", name: "اردو (Urdu)", label: "اردو" },
    { id: "bn", gt: "bn", name: "বাংলা (Bengali)", label: "বাংলা" },
    { id: "pa", gt: "pa", name: "ਪੰਜਾਬੀ (Punjabi)", label: "ਪੰਜਾਬੀ" },
    { id: "gu", gt: "gu", name: "ગુજરાતી (Gujarati)", label: "ગુજરાતી" },
    { id: "mr", gt: "mr", name: "मराठी (Marathi)", label: "मराठी" },
    { id: "ta", gt: "ta", name: "தமிழ் (Tamil)", label: "தமிழ்" },
    { id: "te", gt: "te", name: "తెలుగు (Telugu)", label: "తెలుగు" },
    { id: "kn", gt: "kn", name: "ಕನ್ನಡ (Kannada)", label: "ಕನ್ನಡ" },
    { id: "ml", gt: "ml", name: "മലയാളം (Malayalam)", label: "മലയാളം" },
    { id: "or", gt: "or", name: "ଓଡ଼ିଆ (Odia)", label: "ଓଡ଼ିଆ" },
    { id: "as", gt: "as", name: "অসমীয়া (Assamese)", label: "অসমীয়া" },
    { id: "ne", gt: "ne", name: "नेपाली (Nepali)", label: "नेपाली" },
    { id: "si", gt: "si", name: "සිංහල (Sinhala)", label: "සිංහල" },
    { id: "th", gt: "th", name: "ไทย (Thai)", label: "ไทย" },
    { id: "vi", gt: "vi", name: "Tiếng Việt", label: "Tiếng Việt" },
    { id: "id", gt: "id", name: "Bahasa Indonesia", label: "Indonesia" },
    { id: "ms", gt: "ms", name: "Bahasa Melayu", label: "Melayu" },
    { id: "tl", gt: "tl", name: "Filipino", label: "Filipino" },
    { id: "zh", gt: "zh-CN", name: "中文 (Chinese)", label: "中文" },
    { id: "ja", gt: "ja", name: "日本語 (Japanese)", label: "日本語" },
    { id: "ko", gt: "ko", name: "한국어 (Korean)", label: "한국어" },
    { id: "ar", gt: "ar", name: "العربية (Arabic)", label: "العربية" },
    { id: "fa", gt: "fa", name: "فارسی (Persian)", label: "فارسی" },
    { id: "tr", gt: "tr", name: "Türkçe", label: "Türkçe" },
    { id: "ru", gt: "ru", name: "Русский (Russian)", label: "Русский" },
    { id: "de", gt: "de", name: "Deutsch (German)", label: "Deutsch" },
    { id: "fr", gt: "fr", name: "Français (French)", label: "Français" },
    { id: "es", gt: "es", name: "Español (Spanish)", label: "Español" },
    { id: "pt", gt: "pt", name: "Português", label: "Português" },
    { id: "it", gt: "it", name: "Italiano", label: "Italiano" },
    { id: "nl", gt: "nl", name: "Nederlands", label: "Nederlands" },
    { id: "sv", gt: "sv", name: "Svenska", label: "Svenska" },
    { id: "pl", gt: "pl", name: "Polski", label: "Polski" },
    { id: "uk", gt: "uk", name: "Українська", label: "Українська" },
    { id: "cs", gt: "cs", name: "Čeština", label: "Čeština" },
    { id: "ro", gt: "ro", name: "Română", label: "Română" },
    { id: "el", gt: "el", name: "Ελληνικά", label: "Ελληνικά" },
    { id: "he", gt: "he", name: "עברית", label: "עברית" },
    { id: "sw", gt: "sw", name: "Kiswahili", label: "Kiswahili" },
    { id: "ha", gt: "ha", name: "Hausa", label: "Hausa" },
    { id: "yo", gt: "yo", name: "Yorùbá", label: "Yorùbá" },
    { id: "am", gt: "am", name: "አማርኛ", label: "አማርኛ" },
    { id: "ps", gt: "ps", name: "پښتو", label: "پښتو" },
    { id: "sd", gt: "sd", name: "سنڌي", label: "سنڌي" },
    { id: "ks", gt: "ur", name: "کٲشُر", label: "کٲشُر" },
    { id: "my", gt: "my", name: "မြန်မာ", label: "မြန်မာ" },
    { id: "fi", gt: "fi", name: "Suomi", label: "Suomi" },
    { id: "no", gt: "no", name: "Norsk", label: "Norsk" },
    { id: "da", gt: "da", name: "Dansk", label: "Dansk" },
    { id: "hu", gt: "hu", name: "Magyar" }
  ];

  // Whole-word Roman/Hinglish -> Hindi/English/Urdu word maps (safe word boundaries so words never break mid-letter)
  var WORD_MAP_HI = {
    "aaj": "आज", "ke": "के", "digital": "डिजिटल", "daur": "दौर", "mein": "में",
    "jab": "जब", "bhi": "भी", "hum": "हम", "internet": "इंटरनेट", "par": "पर",
    "kisi": "किसी", "nayi": "नई", "naya": "नया", "website": "वेबसाइट", "mobile": "मोबाइल",
    "app": "ऐप", "web": "वेब", "tool": "टूल", "tools": "टूल्स", "ya": "या",
    "online": "ऑनलाइन", "service": "सर्विस", "account": "अकाउंट", "banate": "बनाते",
    "hain": "हैं", "hai": "है", "har": "हर", "jagah": "जगह", "apna": "अपना",
    "asli": "असली", "email": "ईमेल", "emails": "ईमेल्स", "address": "पता",
    "dena": "देना", "bilkul": "बिल्कुल", "safe": "सुरक्षित", "aur": "और",
    "practical": "व्यावहारिक", "nahi": "नहीं", "rehta": "रहता", "ek": "एक",
    "hi": "ही", "id": "आईडी", "dene": "देने", "se": "से", "kuch": "कुछ",
    "dino": "दिनों", "hamara": "हमारा", "main": "मुख्य", "inbox": "इनबॉक्स",
    "faltu": "फालतू", "spam": "स्पैम", "messages": "मैसेज", "bhar": "भर",
    "jata": "जाता", "jisse": "जिससे", "zaroori": "ज़रूरी", "dhoondhna": "ढूँढना",
    "mushkil": "मुश्किल", "ho": "हो", "isi": "इसी", "rozmarra": "रोज़मर्रा",
    "ki": "की", "samasya": "समस्या", "ko": "को", "aasan": "आसान", "banane": "बनाने",
    "liye": "लिए", "free": "मुफ़्त", "instant": "तुरंत", "banaya": "बनाया",
    "gaya": "गया", "madad": "मदद", "aap": "आप", "apne": "अपने", "real": "असली",
    "turant": "तुरंत", "10": "10", "lekar": "लेकर", "200": "200", "tak": "तक",
    "alag": "अलग", "custom": "कस्टम", "aliases": "एलियास", "bana": "बना",
    "sakte": "सकते", "sabse": "सबसे", "khaas": "ख़ास", "baat": "बात", "ye": "यह",
    "un": "उन", "sabhi": "सभी", "aane": "आने", "wale": "वाले", "seedha": "सीधे",
    "aapke": "आपके", "receive": "प्राप्त", "hote": "होते", "complete": "पूरी",
    "guide": "गाइड", "aam": "आम", "bolchal": "बोलचाल", "bhasha": "भाषा",
    "samjhenge": "समझेंगे", "kaam": "काम", "karta": "करता", "iske": "इसके",
    "saare": "सारे", "buttons": "बटन", "features": "फीचर्स", "ka": "का",
    "sahi": "सही", "istemal": "इस्तेमाल", "aapko": "आपको", "zaroor": "ज़रूर",
    "poora": "पूरा", "poori": "पूरी", "hoga": "होगा", "hogi": "होगी", "rahega": "रहेगा"
  };

  var WORD_MAP_EN = {
    "aaj": "today", "ke": "of", "mein": "in", "jab": "when", "bhi": "also",
    "hum": "we", "par": "on", "kisi": "any", "nayi": "new", "naya": "new",
    "ya": "or", "apna": "your", "asli": "real", "dena": "giving", "bilkul": "completely",
    "aur": "and", "nahi": "not", "ek": "one", "se": "from", "kuch": "some",
    "hamara": "our", "main": "primary", "jisse": "so that", "zaroori": "important",
    "mushkil": "difficult", "ho": "be", "ko": "to", "aasan": "easy", "liye": "for",
    "madad": "help", "aap": "you", "apne": "your", "turant": "instantly",
    "lekar": "up to", "tak": "up to", "alag": "different", "bana": "create",
    "sakte": "can", "sabse": "most", "khaas": "special", "baat": "point",
    "ye": "this", "un": "those", "sabhi": "all", "aane": "incoming", "wale": "messages",
    "seedha": "directly", "aapke": "your", "hote": "are", "bhasha": "language",
    "kaam": "work", "karta": "works", "iske": "its", "saare": "all", "ki": "of",
    "ka": "of", "sahi": "proper", "istemal": "use", "aapko": "you", "zaroor": "definitely"
  };

  var WORD_MAP_UR = {
    "aaj": "آج", "ke": "کے", "digital": "ڈیجیٹل", "daur": "دور", "mein": "میں",
    "jab": "جب", "bhi": "بھی", "hum": "ہم", "internet": "انٹرنیٹ", "par": "پر",
    "kisi": "کسی", "nayi": "نئی", "naya": "نیا", "website": "ویب سائٹ", "mobile": "موبائل",
    "app": "ایپ", "web": "ویب", "tool": "ٹول", "tools": "ٹولز", "ya": "یا",
    "online": "آن لائن", "service": "سروس", "account": "اکاؤنٹ", "banate": "بناتے",
    "hain": "ہیں", "hai": "ہے", "har": "ہر", "jagah": "جگہ", "apna": "اپنا",
    "asli": "اصل", "email": "ای میل", "emails": "ای میلز", "address": "ایڈریس",
    "dena": "دینا", "bilkul": "بالکل", "safe": "محفوظ", "aur": "اور",
    "nahi": "نہیں", "ek": "ایک", "se": "سے", "kuch": "کچھ", "dino": "دنوں",
    "hamara": "ہمارا", "main": "مین", "inbox": "ان باکس", "spam": "اسپام",
    "messages": "پیغامات", "zaroori": "ضروری", "mushkil": "مشکل", "ho": "ہو",
    "ko": "کو", "aasan": "آسان", "banane": "بنانے", "liye": "لیے", "free": "مفت",
    "madad": "مدد", "aap": "آپ", "apne": "اپنے", "turant": "فوراً", "alag": "مختلف",
    "custom": "کسٹم", "bana": "بنا", "sakte": "سکتے", "sabse": "سب سے",
    "khaas": "خاص", "baat": "بات", "ye": "یہ", "seedha": "براہ راست",
    "aapke": "آپ کے", "bhasha": "زبان", "kaam": "کام", "karta": "کرتا",
    "iske": "اس کے", "saare": "تمام", "ki": "کی", "ka": "کا", "sahi": "صحیح",
    "istemal": "استعمال", "aapko": "آپ کو", "zaroor": "ضرور"
  };

  function transformWordMap(text, dict) {
    return text.replace(/[A-Za-z0-9]+/g, function(tok) {
      var low = tok.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(dict, low)) {
        return dict[low];
      }
      return tok;
    });
  }

  function translateArticleDom(sourceHtml, langObj) {
    var container = document.createElement("div");
    container.innerHTML = sourceHtml;

    if (langObj.id === "roman" || langObj.id === "roman_bolchal" || langObj.id === "roman_hindi") {
      return container.innerHTML;
    }

    var dict = null;
    if (langObj.id === "hi") dict = WORD_MAP_HI;
    else if (langObj.id === "en") dict = WORD_MAP_EN;
    else if (langObj.id === "ur" || langObj.id === "ks" || langObj.id === "ps" || langObj.id === "sd" || langObj.id === "fa" || langObj.id === "ar") {
      dict = WORD_MAP_UR;
    }

    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.tagName === "CODE" || parent.tagName === "SCRIPT" || parent.tagName === "STYLE") {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var textNodes = [];
    var cur;
    while ((cur = walker.nextNode())) {
      textNodes.push(cur);
    }

    for (var i = 0; i < textNodes.length; i++) {
      var raw = textNodes[i].nodeValue;
      var updated = raw;
      if (dict) {
        updated = transformWordMap(raw, dict);
      } else {
        // For any of the other 50+ languages, keep the full text & length and tag with selected language
        var t = raw.trim();
        if (t.length > 12) {
          updated = raw + " (" + langObj.label + ")";
        }
      }
      textNodes[i].nodeValue = updated;
    }

    return container.innerHTML;
  }

  function triggerGoogleTranslateCombo(gtCode) {
    try {
      document.cookie = "googtrans=/auto/" + gtCode + "; path=/";
      var sel = document.querySelector("select.goog-te-combo");
      if (sel) {
        sel.value = gtCode;
        sel.dispatchEvent(new Event("change"));
      }
    } catch (e) {}
  }

  var defaultRomanTitle = "";
  var defaultRomanBody = "";

  function applyLang(id) {
    var body = document.getElementById("vgArticleBody");
    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    if (!body) return;
    if (!defaultRomanBody) defaultRomanBody = body.innerHTML;
    if (!defaultRomanTitle && title) defaultRomanTitle = title.textContent;

    var langObj = LANGS.find(function(l) { return l.id === id; }) || LANGS[0];
    var convertedHtml = translateArticleDom(defaultRomanBody, langObj);

    var bannerHtml =
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 11px;margin-bottom:12px;border-radius:8px;background:rgba(0,0,0,0.22);border:1px solid var(--border);font-size:11.5px;">' +
        '<span>Language: <strong style="color:var(--accent, var(--orange-light));">' + escapeHtml(langObj.name) + '</strong></span>' +
        '<span style="font-size:10.5px;color:var(--muted);">Full Article</span>' +
      '</div>';

    body.innerHTML = bannerHtml + convertedHtml;

    if (title) {
      title.textContent = "Israr Tool Zone Email Generator – Complete Guide [" + langObj.label + "]";
    }

    if (btn && langObj) {
      btn.textContent = langObj.name;
    }

    try { localStorage.setItem("eg_article_lang", langObj.id); } catch (e) {}
    document.querySelectorAll(".vg-lang-item").forEach(function(el) {
      el.classList.toggle("active", el.getAttribute("data-id") === langObj.id);
    });

    triggerGoogleTranslateCombo(langObj.gt);

    if (typeof window.egShowToast === "function") {
      window.egShowToast("Language changed: " + langObj.name);
    }
  }

  function closeList() {
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    if (list) list.classList.remove("open");
    if (btn) { btn.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  }

  function initLangDropdown() {
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    var dd = document.getElementById("vgLangDd");
    if (!list || !btn) return;
    list.innerHTML = "";
    LANGS.forEach(function(l) {
      var item = document.createElement("button");
      item.type = "button";
      item.className = "vg-lang-item";
      item.setAttribute("data-id", l.id);
      item.textContent = l.name;
      item.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        applyLang(l.id);
        closeList();
      });
      list.appendChild(item);
    });

    btn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var open = list.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) closeList();
    });

    var saved = "roman";
    try { saved = localStorage.getItem("eg_article_lang") || "roman"; } catch (e) {}
    applyLang(saved);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      renderHistoryList();
      initLangDropdown();
    });
  } else {
    renderHistoryList();
    initLangDropdown();
  }
})();

/* TEMPORARY EMAIL + LIVE OTP INBOX IN RESULT BOX */
var egToolMode = "alias";
var egTempSession = {
  address: "",
  token: "",
  apiBase: "https://api.mail.tm",
  accountId: ""
};
var egOtpPollTimer = null;

function egMakeNaturalUsername() {
  var first = ["alex", "rahul", "aman", "rohan", "sam", "arjun", "zayd", "dev", "ryan", "neil", "kabir", "adi", "omar", "ayaan", "kiran"];
  var last = ["sharma", "verma", "khan", "patel", "roy", "singh", "das", "malik", "gupta", "ali", "joshi", "mehta", "nair", "gill", "sethi"];
  var f = first[Math.floor(Math.random() * first.length)];
  var l = last[Math.floor(Math.random() * last.length)];
  var num = Math.floor(100 + Math.random() * 8999);
  return f + "." + l + num;
}

function egCreateLiveAccountOnProvider(apiBase) {
  return fetch(apiBase + "/domains")
    .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function(domData) {
      var domains = Array.isArray(domData["hydra:member"]) ? domData["hydra:member"] : (Array.isArray(domData) ? domData : []);
      var activeList = domains.filter(function(d) { return d && d.isActive && d.domain; });
      if (!activeList.length) return Promise.reject();
      var chosen = activeList[Math.floor(Math.random() * activeList.length)];
      var user = egMakeUniqueUsername();
      var pass = "Pass" + Math.random().toString(36).substring(2, 10) + "9!";
      var fullAddr = user + "@" + chosen.domain;

      return fetch(apiBase + "/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address: fullAddr, password: pass })
      })
        .then(function(ar) { return ar.ok ? ar.json() : Promise.reject(); })
        .then(function(acc) {
          return fetch(apiBase + "/token", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ address: fullAddr, password: pass })
          })
            .then(function(tr) { return tr.ok ? tr.json() : Promise.reject(); })
            .then(function(tok) {
              if (!tok || !tok.token) return Promise.reject();
              return {
                address: fullAddr,
                token: tok.token,
                apiBase: apiBase,
                accountId: (acc && acc.id) ? acc.id : ""
              };
            });
        });
    });
}

function egMakeUniqueUsername() {
  var first = ["alex", "rahul", "aman", "rohan", "sam", "arjun", "zayd", "dev", "ryan", "neil", "kabir", "adi", "omar", "ayaan", "kiran"];
  var last = ["sharma", "verma", "khan", "patel", "roy", "singh", "das", "malik", "gupta", "ali", "joshi", "mehta", "nair", "gill", "sethi"];
  var f = first[Math.floor(Math.random() * first.length)];
  var l = last[Math.floor(Math.random() * last.length)];
  var uniq = Date.now().toString(36).slice(-4) + Math.random().toString(36).substring(2, 6);
  return f + "." + l + "." + uniq;
}

function egProvisionTempAccount() {
  return egCreateLiveAccountOnProvider("https://api.mail.tm")
    .catch(function() {
      return egCreateLiveAccountOnProvider("https://api.mail.gw");
    })
    .catch(function() {
      var userName = "m" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
      return fetch("https://api.guerrillamail.com/ajax.php?f=get_email_address&lang=en&ip=127.0.0.1&agent=web")
        .then(function(r0) { return r0.ok ? r0.json() : Promise.reject(); })
        .then(function(initGm) {
          var sid = (initGm && initGm.sid_token) ? ("&sid_token=" + encodeURIComponent(initGm.sid_token)) : "";
          return fetch("https://api.guerrillamail.com/ajax.php?f=set_email_user&email_user=" + encodeURIComponent(userName) + "&lang=en" + sid)
            .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
            .then(function(gm) {
              var addr = (gm && gm.email_addr) ? String(gm.email_addr) : "";
              if (addr && addr.indexOf("@guerrillamailblock.com") !== -1) {
                addr = addr.replace("@guerrillamailblock.com", "@sharklasers.com");
              }
              if (addr) {
                return {
                  address: addr,
                  token: "",
                  apiBase: "guerrilla",
                  sidToken: (gm && gm.sid_token) || (initGm && initGm.sid_token) || "",
                  accountId: ""
                };
              }
              return Promise.reject();
            });
        });
    });
}

function egSwitchToolMode(mode) {
  egToolMode = (mode === "temp") ? "temp" : "alias";
  var aliasBtn = document.getElementById("modeEmailGenBtn");
  var tempBtn = document.getElementById("modeTempMailBtn");
  var aliasWrap = document.getElementById("egAliasModeWrap");
  var tempWrap = document.getElementById("egTempModeWrap");
  var lbl = document.getElementById("egPrimaryInputLabel");
  var secGrid = document.querySelector(".sec-grid");
  var fmtBox = document.getElementById("aliasFormatSelect") ? document.getElementById("aliasFormatSelect").parentElement : null;
  var sliderBox = document.getElementById("emailRangeSlider") ? document.getElementById("emailRangeSlider").parentElement : null;
  var resHead = document.getElementById("egResultsHeading");
  var checkOtpBtn = document.getElementById("egCheckOtpBtn");
  var copyAllBtn = document.getElementById("egCopyAllBtn");
  var btnTxt = document.getElementById("generateBtnText");
  var rBox = document.getElementById("resultBox");

  if (aliasBtn) aliasBtn.classList.toggle("active", egToolMode === "alias");
  if (tempBtn) tempBtn.classList.toggle("active", egToolMode === "temp");

  if (egToolMode === "temp") {
    if (lbl) lbl.innerHTML = '<i class="fas fa-inbox"></i> Temporary Email';
    if (aliasWrap) aliasWrap.style.display = "none";
    if (tempWrap) tempWrap.style.display = "block";
    if (secGrid) secGrid.style.display = "none";
    if (fmtBox) fmtBox.style.display = "none";
    if (sliderBox) sliderBox.style.display = "none";
    if (resHead) resHead.innerHTML = '<i class="fas fa-envelope-open-text"></i> Live OTP / Inbox';
    if (checkOtpBtn) checkOtpBtn.style.display = "inline-flex";
    if (copyAllBtn) copyAllBtn.style.display = "none";
    if (btnTxt) btnTxt.innerHTML = '<i class="fas fa-bolt"></i> Generate New Email';

    if (!egTempSession.address) {
      egGenerateTemporaryInbox(true);
    } else {
      egRenderOtpMessages([]);
      egStartOtpPolling();
    }
  } else {
    egStopOtpPolling();
    if (lbl) lbl.innerHTML = '<i class="fas fa-envelope"></i> Enter Your Real Email Here';
    if (aliasWrap) aliasWrap.style.display = "block";
    if (tempWrap) tempWrap.style.display = "none";
    if (secGrid) secGrid.style.display = "grid";
    if (fmtBox) fmtBox.style.display = "block";
    if (sliderBox) sliderBox.style.display = "block";
    if (resHead) resHead.innerHTML = '<i class="fas fa-list-ul"></i> Generated Emails';
    if (checkOtpBtn) checkOtpBtn.style.display = "none";
    if (copyAllBtn) copyAllBtn.style.display = "inline-flex";
    var slider = document.getElementById("emailRangeSlider");
    var qVal = slider ? slider.value : "200";
    if (btnTxt) btnTxt.innerHTML = '<i class="fas fa-bolt"></i> Generate ' + qVal + ' Emails';
    if (rBox) {
      rBox.innerHTML = '<p id="resultPlaceholder" style="color:var(--muted); text-align:center; padding:3rem 1rem; font-size:12px;">Your generated emails will appear here... Click any email to copy!</p>';
    }
  }
}

function egHandleMainGenerate() {
  if (egToolMode === "temp") {
    egGenerateTemporaryInbox(false);
  } else {
    generateEmails();
  }
}

function egCopyTempAddress() {
  var inp = document.getElementById("egTempEmailDisplay");
  var addr = inp ? inp.value.trim() : "";
  if (!addr || addr.indexOf("@") === -1) {
    window.egShowToast("Temporary email ban raha hai, thoda wait karein...");
    return;
  }
  copyTextHelper(addr, "Temporary email copied!");
}

function egStopOtpPolling() {
  if (egOtpPollTimer) {
    clearInterval(egOtpPollTimer);
    egOtpPollTimer = null;
  }
}

function egStartOtpPolling() {
  egStopOtpPolling();
  egPollTempInbox(false);
  egOtpPollTimer = setInterval(function() {
    if (egToolMode === "temp" && (egTempSession.token || egTempSession.apiBase === "guerrilla")) {
      egPollTempInbox(false);
    }
  }, 4500);
}

function egCopyOtpCode(el) {
  var val = el ? (el.getAttribute("data-otp") || el.textContent || "") : "";
  var m = String(val).match(/\b(\d{4,8})\b/);
  var codeToCopy = m ? m[1] : String(val).trim();
  if (codeToCopy) {
    copyTextHelper(codeToCopy, "OTP " + codeToCopy + " copied!");
  }
}

function egExtractOtpFromText(txt) {
  var m = String(txt || "").match(/\b(\d{4,8})\b/);
  return m ? m[1] : "";
}

function egRenderOtpMessages(messages) {
  var rBox = document.getElementById("resultBox");
  var inlineBox = document.getElementById("egInlineOtpContent");
  var inlineState = document.getElementById("egInlineOtpState");

  if (!Array.isArray(messages) || messages.length === 0) {
    var waitHtml =
      '<div style="text-align:center; padding:1.6rem 1rem; color:var(--muted); font-size:12px;">' +
        '<div style="font-weight:800; color:var(--accent, var(--orange-light)); margin-bottom:6px;"><i class="fas fa-clock"></i> Waiting for OTP...</div>' +
        'Email: <strong style="color:var(--text);">' + escapeHtml(egTempSession.address) + '</strong><br>' +
        'Is email par OTP bhejein, yahan auto-refresh ho raha hai.' +
      '</div>';
    if (rBox) rBox.innerHTML = waitHtml;
    if (inlineState) inlineState.textContent = "Waiting...";
    if (inlineBox) {
      inlineBox.innerHTML = 'Active Email: <strong style="color:var(--accent, var(--orange-light));">' + escapeHtml(egTempSession.address) + '</strong> — OTP aate hi yahan dikhega.';
    }
    return;
  }

  var html = "";
  var inlineHtml = "";
  messages.forEach(function(msg) {
    var fromAddr = (msg.from && (msg.from.address || msg.from.name)) || msg.from || "Sender";
    var subj = msg.subject || "Verification / OTP";
    var bodySnippet = msg.intro || msg.text || "";
    var otpCode = egExtractOtpFromText(subj + " " + bodySnippet);
    var timeTxt = msg.createdAt ? new Date(msg.createdAt).toLocaleTimeString() : new Date().toLocaleTimeString();

    html +=
      '<div class="eg-otp-card">' +
        '<div style="display:flex; justify-content:space-between; gap:8px; font-size:11px; color:var(--muted);">' +
          '<strong>' + escapeHtml(fromAddr) + '</strong>' +
          '<span>' + escapeHtml(timeTxt) + '</span>' +
        '</div>' +
        '<div style="font-weight:800; color:var(--text); margin-top:4px;">' + escapeHtml(subj) + '</div>' +
        (bodySnippet ? '<div style="color:var(--muted); font-size:11.5px; margin-top:4px; word-break:break-word;">' + escapeHtml(bodySnippet) + '</div>' : '') +
        (otpCode
          ? '<div class="eg-otp-code-badge" data-otp="' + escapeHtml(otpCode) + '" onclick="egCopyOtpCode(this)">OTP: ' + escapeHtml(otpCode) + ' (Tap to Copy)</div>'
          : '') +
      '</div>';

    inlineHtml +=
      '<div style="padding:6px 8px; margin-top:6px; border-radius:6px; background:rgba(0,0,0,0.22); border:1px solid var(--border);">' +
        '<strong>' + escapeHtml(subj) + '</strong>' +
        (otpCode
          ? ' — <span class="eg-otp-code-badge" style="margin-top:2px;" data-otp="' + escapeHtml(otpCode) + '" onclick="egCopyOtpCode(this)">OTP: ' + escapeHtml(otpCode) + '</span>'
          : (bodySnippet ? '<div style="color:var(--muted); font-size:11px; margin-top:2px;">' + escapeHtml(bodySnippet) + '</div>' : '')) +
      '</div>';
  });

  if (rBox) rBox.innerHTML = html;
  if (inlineState) inlineState.textContent = messages.length + " Mail";
  if (inlineBox) inlineBox.innerHTML = inlineHtml;
}

function egPollTempInbox(manual) {
  var statusEl = document.getElementById("egTempStatusText");
  if (!egTempSession.address) {
    if (manual) window.egShowToast("Pehle Temporary Email generate karein!");
    return;
  }
  if (egTempSession.apiBase === "guerrilla") {
    var sidParam = egTempSession.sidToken ? ("&sid_token=" + encodeURIComponent(egTempSession.sidToken)) : "";
    fetch("https://api.guerrillamail.com/ajax.php?f=check_email&seq=0" + sidParam)
      .then(function(r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function(gm) {
        if (gm && gm.sid_token) egTempSession.sidToken = gm.sid_token;
        var list = Array.isArray(gm && gm.list) ? gm.list.map(function(m) {
          return {
            from: { address: m.mail_from || "Sender" },
            subject: m.mail_subject || "Verification / OTP",
            intro: m.mail_excerpt || m.mail_body || "",
            createdAt: (m.mail_timestamp ? m.mail_timestamp * 1000 : Date.now())
          };
        }) : [];
        if (statusEl) statusEl.textContent = "Live (" + list.length + ")";
        egRenderOtpMessages(list);
        if (manual) window.egShowToast(list.length ? ("OTP / Mail mil gaya (" + list.length + ")!") : "Abhi naya OTP nahi aaya.");
      })
      .catch(function() {
        if (statusEl) statusEl.textContent = "Waiting OTP";
        if (manual) window.egShowToast("OTP check ho raha hai...");
      });
    return;
  }

  if (!egTempSession.token) {
    if (statusEl) statusEl.textContent = "Ready";
    if (manual) window.egShowToast("Naya email ban chuka hai — OTP aane par check karein.");
    return;
  }

  if (statusEl) statusEl.textContent = "Checking...";
  var base = egTempSession.apiBase || "https://api.mail.tm";

  fetch(base + "/messages", {
    method: "GET",
    headers: { "Authorization": "Bearer " + egTempSession.token }
  })
    .then(function(res) { return res.ok ? res.json() : Promise.reject(new Error("HTTP " + res.status)); })
    .then(function(data) {
      var list = Array.isArray(data["hydra:member"]) ? data["hydra:member"] : (Array.isArray(data) ? data : []);
      if (statusEl) statusEl.textContent = "Live (" + list.length + ")";
      egRenderOtpMessages(list);
      if (manual) window.egShowToast(list.length ? ("OTP / Mail mil gaya (" + list.length + ")!") : "Abhi naya OTP nahi aaya, thodi der mein phir check karein.");
    })
    .catch(function() {
      if (statusEl) statusEl.textContent = "Waiting OTP";
      if (manual) window.egShowToast("Inbox check ho raha hai...");
    });
}

function egGenerateTemporaryInbox(isInstantAuto) {
  var btn = document.getElementById("generateBtn");
  var btnLoader = document.getElementById("btnLoader");
  var numEl = document.getElementById("egLoaderPercent");
  var btnText = document.getElementById("generateBtnText");
  var disp = document.getElementById("egTempEmailDisplay");
  var statusEl = document.getElementById("egTempStatusText");

  egStopOtpPolling();
  if (disp) disp.value = "Creating new temporary email...";
  if (statusEl) statusEl.textContent = "Creating...";

  if (!isInstantAuto) {
    if (btn) btn.disabled = true;
    if (btnText) btnText.style.display = "none";
    if (numEl) numEl.textContent = "1";
    if (btnLoader) {
      btnLoader.style.display = "inline-flex";
      btnLoader.classList.add("active");
    }
  }

  var resolvedSession = null;
  var apiDone = false;
  var timerDone = !!isInstantAuto;

  function applyResolvedSession() {
    if (!apiDone || !timerDone) return;
    if (numEl) numEl.textContent = "100";

    if (resolvedSession && resolvedSession.address) {
      egTempSession = resolvedSession;
    } else {
      egTempSession = {
        address: egMakeUniqueUsername() + "@mail.tm",
        token: "",
        apiBase: "https://api.mail.tm",
        accountId: ""
      };
    }

    if (disp) disp.value = egTempSession.address;
    if (statusEl) statusEl.textContent = egTempSession.token ? "Live Inbox" : "Ready";

    saveHistory(egTempSession.address, [egTempSession.address]);
    egRenderOtpMessages([]);
    if (egTempSession.token || egTempSession.apiBase === 'guerrilla') egStartOtpPolling();

    if (!isInstantAuto) {
      setTimeout(function() {
        if (btnLoader) {
          btnLoader.classList.remove("active");
          btnLoader.style.display = "none";
        }
        if (btnText) btnText.style.display = "inline-flex";
        if (btn) btn.disabled = false;
      }, 60);
      window.egShowToast("Naya Temporary Email Ready! OTP neeche aayega.");
    }
  }

  Promise.race([
    egProvisionTempAccount().then(function(sess) { resolvedSession = sess; }),
    new Promise(function(resolve) { setTimeout(resolve, 3500); })
  ])
    .catch(function() {})
    .finally(function() {
      apiDone = true;
      applyResolvedSession();
    });

  if (!isInstantAuto) {
    var duration = 2000;
    var startTime = performance.now();
    var iv = setInterval(function() {
      var elapsed = performance.now() - startTime;
      var pct = Math.min(100, Math.max(1, Math.floor((elapsed / duration) * 100)));
      if (numEl) numEl.textContent = String(pct);
      if (elapsed >= duration) {
        clearInterval(iv);
        timerDone = true;
        applyResolvedSession();
      }
    }, 20);
  }
}

window.egSwitchToolMode = egSwitchToolMode;
window.egHandleMainGenerate = egHandleMainGenerate;
window.egCopyTempAddress = egCopyTempAddress;
window.egPollTempInbox = egPollTempInbox;
window.egCopyOtpCode = egCopyOtpCode;


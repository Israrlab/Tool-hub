
/* THREE-LINE SIDE DRAWER MENU */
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
    e.preventDefault();
    e.stopPropagation();
    if (drawer.classList.contains("open")) closeDrawer();
    else openDrawer();
  });
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeDrawer(); });

  var mHist = document.getElementById("vg-menu-history");
  if (mHist) mHist.addEventListener("click", function(e) {
    e.preventDefault();
    closeDrawer();
    var sec = document.getElementById("historySectionBox");
    if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  var mRec = document.getElementById("vg-menu-recovery");
  if (mRec) mRec.addEventListener("click", function(e) {
    e.preventDefault();
    closeDrawer();
    if (typeof window.openRecoveryFullPage === "function") window.openRecoveryFullPage();
  });
  var mBak = document.getElementById("vg-menu-backup");
  if (mBak) mBak.addEventListener("click", function(e) {
    e.preventDefault();
    closeDrawer();
    if (typeof window.openBackupFullPage === "function") window.openBackupFullPage();
  });
})();

/* 30 UPPER VIP THEMES + DARK/LIGHT MODE */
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

  var idx = 1;
  try { idx = parseInt(localStorage.getItem("bst_theme_idx_v2") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("bst_dark_mode") !== "false"; } catch (e) {}

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("bst_theme_idx_v2", String(idx)); } catch (e) {}
    var disp = document.getElementById("themeIndexDisplay");
    if (disp) disp.textContent = String(idx);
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
    try { localStorage.setItem("bst_dark_mode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  syncUpperTheme(idx);
})();

/* BACKGROUND FLOATING BUBBLES */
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
    var al = 0.25 * (0.5 + sc * 0.5);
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

/* AI ART GENERATOR CORE + HISTORY + RECOVERY + CUSTOM FILENAME BACKUP */
var historyLogs = [];
var trashBin = [];
try { historyLogs = JSON.parse(localStorage.getItem("israr_aiimg_history") || "[]"); } catch (e) { historyLogs = []; }
try { trashBin = JSON.parse(localStorage.getItem("israr_aiimg_trash") || "[]"); } catch (e) { trashBin = []; }
var lastClearedPrompt = "";

function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function cleanExpiredTrash() {
  var thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  var now = Date.now();
  trashBin = trashBin.filter(function(item) { return (now - (item.deletedAt || now)) < thirtyDaysMs; });
  try { localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin)); } catch (e) {}
}
cleanExpiredTrash();

window.saveToolState = function() {
  var state = {
    prompt: (document.getElementById("promptInput") || {}).value || "",
    category: (document.getElementById("categorySelect") || {}).value || "",
    style: (document.getElementById("artStyleSelect") || {}).value || "",
    effect: (document.getElementById("effectsSelect") || {}).value || "",
    shape: (document.getElementById("shapeSelect") || {}).value || "1024x1024",
    format: (document.getElementById("imageFormatSelect") || {}).value || "png",
    count: (document.getElementById("imageCountSelect") || {}).value || "1"
  };
  try { localStorage.setItem("israr_aiimg_tool_state", JSON.stringify(state)); } catch (e) {}
};

window.loadToolState = function() {
  try {
    var saved = localStorage.getItem("israr_aiimg_tool_state");
    if (saved) {
      var s = JSON.parse(saved);
      if (s.prompt !== undefined && document.getElementById("promptInput")) document.getElementById("promptInput").value = s.prompt;
      if (s.category !== undefined && document.getElementById("categorySelect")) document.getElementById("categorySelect").value = s.category;
      if (s.style !== undefined && document.getElementById("artStyleSelect")) document.getElementById("artStyleSelect").value = s.style;
      if (s.effect !== undefined && document.getElementById("effectsSelect")) document.getElementById("effectsSelect").value = s.effect;
      if (s.shape !== undefined && document.getElementById("shapeSelect")) document.getElementById("shapeSelect").value = s.shape;
      if (s.format !== undefined && document.getElementById("imageFormatSelect")) document.getElementById("imageFormatSelect").value = s.format;
      if (s.count !== undefined && document.getElementById("imageCountSelect")) document.getElementById("imageCountSelect").value = s.count;
    }
  } catch (e) {}
};

window.clearPrompt = function() {
  var input = document.getElementById("promptInput");
  if (!input) return;
  if (input.value) lastClearedPrompt = input.value;
  input.value = "";
  var undoBtn = document.getElementById("undoPromptBtn");
  if (undoBtn) undoBtn.disabled = false;
  window.saveToolState();
};

window.undoPrompt = function() {
  var input = document.getElementById("promptInput");
  if (!input) return;
  if (lastClearedPrompt) {
    input.value = lastClearedPrompt;
    lastClearedPrompt = "";
    var undoBtn = document.getElementById("undoPromptBtn");
    if (undoBtn) undoBtn.disabled = true;
    window.saveToolState();
  }
};

window.copyPrompt = function() {
  var input = document.getElementById("promptInput");
  var text = input ? input.value : "";
  if (!text) { alert("Koi prompt nahi likha hai!"); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() { alert("Prompt copy ho gaya!"); }).catch(function() { alert("Prompt: " + text); });
  } else {
    alert("Prompt: " + text);
  }
};

window.pastePrompt = function() {
  if (navigator.clipboard && navigator.clipboard.readText) {
    navigator.clipboard.readText().then(function(text) {
      var input = document.getElementById("promptInput");
      if (input) {
        input.value = text || "";
        window.saveToolState();
      }
    }).catch(function() {
      var manual = prompt("Paste your prompt here:");
      var input = document.getElementById("promptInput");
      if (manual !== null && input) { input.value = manual; window.saveToolState(); }
    });
  } else {
    var manual = prompt("Paste your prompt here:");
    var input = document.getElementById("promptInput");
    if (manual !== null && input) { input.value = manual; window.saveToolState(); }
  }
};

window.inspirePrompt = function() {
  var ideas = [
    "A celestial fox with fur made of nebulae, glowing stars, ultra detailed",
    "An ancient library inside a giant glowing tree, golden sunbeams, fantasy art",
    "A futuristic cyberpunk city floating on clouds at sunset, neon reflections",
    "An astronaut playing a grand piano on Mars with Earth visible in sky",
    "A majestic dragon made of crystal and ice sleeping on a snowy mountain peak"
  ];
  var input = document.getElementById("promptInput");
  if (input) {
    input.value = ideas[Math.floor(Math.random() * ideas.length)];
    window.saveToolState();
  }
};

window.generateTopicPrompt = function() {
  var catSel = document.getElementById("categorySelect");
  var topic = catSel ? catSel.value : "Mobile Phone";
  var templates = [
    "Cinematic professional photograph of a modern " + topic + " setup, clean aesthetic, studio lighting, hyperrealistic, 8k",
    "A dynamic concept art of a scene with " + topic + ", vibrant colors, dramatic lighting, masterpiece",
    "A minimalist 3D render of objects related to " + topic + ", pastel colors, soft shadows, isometric view",
    "An epic wide-angle shot of a futuristic " + topic + ", ultra detailed, unreal engine 5 style"
  ];
  var input = document.getElementById("promptInput");
  if (input) {
    input.value = templates[Math.floor(Math.random() * templates.length)];
    window.saveToolState();
  }
};

function createFallbackCanvasDataUrl(promptText, width, height, index) {
  try {
    var c = document.createElement("canvas");
    c.width = Math.min(800, Math.max(320, parseInt(width, 10) || 640));
    c.height = Math.min(800, Math.max(320, parseInt(height, 10) || 640));
    var ctx = c.getContext("2d");
    var palettes = [
      ["#1e1b4b", "#4f46e5", "#f59e0b"],
      ["#0f172a", "#0284c7", "#34d399"],
      ["#2e1065", "#c026d3", "#fb7185"],
      ["#18181b", "#ea580c", "#fde047"]
    ];
    var pal = palettes[index % palettes.length];
    var grad = ctx.createLinearGradient(0, 0, c.width, c.height);
    grad.addColorStop(0, pal[0]);
    grad.addColorStop(0.55, pal[1]);
    grad.addColorStop(1, pal[2]);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.arc(c.width * 0.75, c.height * 0.28, Math.min(c.width, c.height) * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Israr Tool Zone AI Art", c.width / 2, c.height * 0.42);

    ctx.font = "15px Inter, Arial, sans-serif";
    var shortP = String(promptText || "").slice(0, 46);
    ctx.fillText(shortP, c.width / 2, c.height * 0.54);
    ctx.font = "bold 12px Inter, Arial, sans-serif";
    ctx.fillText("Preview #" + (index + 1) + " · " + width + "x" + height, c.width / 2, c.height * 0.64);
    return c.toDataURL("image/png");
  } catch (e) {
    return "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEj8AFQdb88HRY-O_xZ0VCV6MsuEvtisjLstYFCnAjnNAgzG2A0a3hhpxbALW-sNQ9GASBc6QnC52SlBxcZX1la48Qa6e_bT0gXmX5PoAZPpmLXDSjc4Wp5D9OT1Lzhgjpi9CE9YtEFLWQVB616L7i6-WwAUpOFYkSzXUP7keKiiBsIPiDw6H_og1vgXjXA/s1672/106514.jpg";
  }
}

function loadImageWithFallback(urls, fallbackDataUrl) {
  return new Promise(function(resolve) {
    var idx = 0;
    var settled = false;
    var guardTimer = setTimeout(function() {
      if (!settled) { settled = true; resolve(fallbackDataUrl); }
    }, 5500);

    function finish(u) {
      if (!settled) {
        settled = true;
        clearTimeout(guardTimer);
        resolve(u);
      }
    }

    function tryNext() {
      if (settled) return;
      if (idx >= urls.length) {
        finish(fallbackDataUrl);
        return;
      }
      var currentUrl = urls[idx++];
      var img = new Image();
      img.onload = function() { finish(currentUrl); };
      img.onerror = function() { tryNext(); };
      img.src = currentUrl;
    }
    tryNext();
  });
}

var vgGenCountInterval = null;

window.handleGenerateClick = function(clickedBtnId) {
  var promptEl = document.getElementById("promptInput");
  var prompt = promptEl ? promptEl.value.trim() : "";
  var style = (document.getElementById("artStyleSelect") || {}).value || "";
  var effect = (document.getElementById("effectsSelect") || {}).value || "";
  var shape = (document.getElementById("shapeSelect") || {}).value || "1024x1024";
  var format = (document.getElementById("imageFormatSelect") || {}).value || "png";
  var count = parseInt((document.getElementById("imageCountSelect") || {}).value || "1", 10) || 1;
  var errorContainer = document.getElementById("errorMessageContainer");
  var imageGrid = document.getElementById("image-grid");

  if (errorContainer) errorContainer.innerHTML = "";
  if (!prompt) {
    if (errorContainer) {
      errorContainer.innerHTML = '<div style="color:var(--red); font-size:11.5px; font-weight:700; background:rgba(255,83,100,0.12); padding:8px 10px; border-radius:8px; margin-bottom:10px;">⚠️ Kripya pehle prompt likhein.</div>';
    }
    return;
  }

  var parts = shape.split("x");
  var width = parts[0] || "1024";
  var height = parts[1] || "1024";
  var isVar = clickedBtnId === "changeBtn";
  var genBtn = document.getElementById("generateBtn");
  var varBtn = document.getElementById("changeBtn");
  var activeBtn = isVar && varBtn ? varBtn : genBtn;
  var btnLoader = document.getElementById(isVar ? "changeBtnLoader" : "btnLoader");
  var numEl = document.getElementById(isVar ? "vgChangeLoaderPercent" : "vgLoaderPercent");
  var btnText = activeBtn ? activeBtn.querySelector(".btn-text") : null;

  if (vgGenCountInterval) {
    clearInterval(vgGenCountInterval);
    vgGenCountInterval = null;
  }

  if (genBtn) genBtn.disabled = true;
  if (varBtn) varBtn.disabled = true;
  if (btnText) btnText.style.display = "none";
  if (btnLoader) {
    btnLoader.style.display = "inline-flex";
    btnLoader.classList.add("active");
  }
  if (numEl) numEl.textContent = "1";

  var pct = 1;
  vgGenCountInterval = setInterval(function() {
    if (pct < 98) {
      pct += (pct < 60 ? 4 : (pct < 85 ? 2 : 1));
      if (pct > 98) pct = 98;
      if (numEl) numEl.textContent = String(pct);
    }
  }, 85);

  if (imageGrid) imageGrid.innerHTML = "";
  var generatedUrls = [];

  var tasks = [];
  for (var i = 0; i < count; i++) {
    (function(idxItem) {
      var card = document.createElement("div");
      card.className = "image-card";
      card.innerHTML = '<div class="image-placeholder"><div class="spinner"></div><p class="progress-text">Generating Image ' + (idxItem + 1) + '...</p></div>';
      if (imageGrid) imageGrid.appendChild(card);

      var seed = Math.floor(Math.random() * 1e9) + idxItem;
      var fullPrompt = prompt + style + effect;
      var enc = encodeURIComponent(fullPrompt);
      var candidateUrls = [
        "https://image.pollinations.ai/prompt/" + enc + "?width=" + width + "&height=" + height + "&seed=" + seed + "&nologo=true",
        "https://pollinations.ai/p/" + enc + "?width=" + width + "&height=" + height + "&seed=" + seed + "&nologo=true"
      ];
      var fallbackUrl = createFallbackCanvasDataUrl(prompt, width, height, idxItem);

      tasks.push(
        loadImageWithFallback(candidateUrls, fallbackUrl).then(function(workingUrl) {
          generatedUrls.push(workingUrl);
          var safeName = (prompt.substring(0, 20).replace(/[^a-zA-Z0-9_-]/g, "_") || "ai_image") + "." + format;
          card.innerHTML =
            '<img src="' + workingUrl + '" alt="' + escapeHtml(prompt) + '">' +
            '<div class="image-overlay">' +
              '<button type="button" class="download-btn-overlay" data-url="' + escapeHtml(workingUrl) + '" data-fn="' + escapeHtml(safeName) + '" onclick="downloadImage(this.dataset.url, this.dataset.fn)" title="Download Image"><i class="fas fa-download"></i></button>' +
            '</div>';
        })
      );
    })(i);
  }

  Promise.all(tasks).then(function() {
    if (vgGenCountInterval) {
      clearInterval(vgGenCountInterval);
      vgGenCountInterval = null;
    }
    if (numEl) numEl.textContent = "100";

    setTimeout(function() {
      if (btnLoader) {
        btnLoader.classList.remove("active");
        btnLoader.style.display = "none";
      }
      if (btnText) btnText.style.display = "inline-flex";
      if (genBtn) genBtn.disabled = false;
      if (varBtn) {
        varBtn.disabled = false;
        varBtn.classList.remove("hidden");
      }
    }, 150);

    if (generatedUrls.length > 0) {
      saveHistory(prompt, generatedUrls[0], width + "x" + height);
    }
  });
};

window.downloadImage = function(url, filename) {
  try {
    var link = document.createElement("a");
    link.href = url;
    link.download = filename || "israr_ai_image.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (e) {
    window.open(url, "_blank");
  }
};

function saveHistory(prompt, imageUrl, resolution) {
  var now = new Date();
  var timeStr = now.toLocaleDateString() + " " + now.toLocaleTimeString();
  var historyItem = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    prompt: prompt,
    imageUrl: imageUrl,
    resolution: resolution,
    time: timeStr,
    date: now.toISOString()
  };
  historyLogs.unshift(historyItem);
  if (historyLogs.length > 200) {
    var removed = historyLogs.pop();
    removed.deletedAt = Date.now();
    trashBin.unshift(removed);
    try { localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin)); } catch (e) {}
  }
  try { localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs)); } catch (e) {}
  window.renderHistoryList();
}

window.renderHistoryList = function() {
  var box = document.getElementById("historyListBox");
  if (!box) return;
  var counter = document.getElementById("historyCounter");
  if (counter) counter.textContent = "(" + historyLogs.length + ")";

  var qInput = document.getElementById("vgHistorySearchInput");
  var rawQuery = qInput ? qInput.value.trim() : "";
  var query = rawQuery.toLowerCase();

  function highlightMatch(text, q) {
    var safe = escapeHtml(text);
    if (!q) return safe;
    var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    try {
      return safe.replace(new RegExp("(" + escQ + ")", "ig"), '<mark class="vg-search-hl">$1</mark>');
    } catch (e) {
      return safe;
    }
  }

  var filtered = historyLogs.map(function(item, idx) {
    return { item: item, origIndex: idx };
  }).filter(function(entry) {
    if (!query) return true;
    return String(entry.item.prompt || "").toLowerCase().indexOf(query) !== -1 ||
           String(entry.item.time || "").toLowerCase().indexOf(query) !== -1;
  });

  if (filtered.length === 0) {
    box.innerHTML = '<p style="text-align:center; color:var(--muted); font-size:11.5px; padding:15px;">' + (query ? "No matching prompt found." : "Your recent work will be saved here.") + '</p>';
    return;
  }

  box.innerHTML = "";
  filtered.forEach(function(entry) {
    var item = entry.item;
    var index = entry.origIndex;
    var card = document.createElement("div");
    card.className = "history-item-card";
    card.innerHTML =
      '<div class="history-item-top">' +
        '<div style="display:flex; align-items:center; gap:8px; min-width:0;">' +
          '<span style="font-weight:800; color:var(--accent, var(--orange-light)); flex-shrink:0;">#' + (historyLogs.length - index) + '</span>' +
          '<span class="history-item-title">' + highlightMatch(item.prompt, rawQuery) + '</span>' +
        '</div>' +
        '<span style="font-size:10px; color:var(--muted); flex-shrink:0;">' + highlightMatch(item.time, rawQuery) + '</span>' +
      '</div>' +
      '<div class="history-item-buttons" onclick="event.stopPropagation()">' +
        '<button type="button" class="h-btn copy" onclick="copyHistoryPrompt(' + index + ')">Prompt Copy</button>' +
        '<button type="button" class="h-btn copy" data-url="' + escapeHtml(item.imageUrl) + '" onclick="downloadImage(this.dataset.url, \'ai_image.png\')">Download</button>' +
        '<button type="button" class="h-btn copy" onclick="shareHistoryImage(' + index + ')">Share</button>' +
        '<button type="button" class="h-btn del" onclick="deleteHistoryItem(' + index + ')">Delete</button>' +
      '</div>';
    card.onclick = function() { loadHistoryIntoGenerator(index); };
    box.appendChild(card);
  });
};

window.loadHistoryIntoGenerator = function(index) {
  var item = historyLogs[index];
  if (!item) return;
  var pInput = document.getElementById("promptInput");
  if (pInput) pInput.value = item.prompt;
  var imageGrid = document.getElementById("image-grid");
  if (imageGrid) {
    imageGrid.innerHTML =
      '<div class="image-card">' +
        '<img src="' + item.imageUrl + '" alt="' + escapeHtml(item.prompt) + '">' +
        '<div class="image-overlay">' +
          '<button type="button" class="download-btn-overlay" data-url="' + escapeHtml(item.imageUrl) + '" onclick="downloadImage(this.dataset.url, \'ai_image.png\')" title="Download Image"><i class="fas fa-download"></i></button>' +
        '</div>' +
      '</div>';
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.copyHistoryPrompt = function(index) {
  var p = historyLogs[index] ? historyLogs[index].prompt : "";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(p).then(function() { alert("Prompt Copied!"); }).catch(function() { alert(p); });
  } else {
    alert(p);
  }
};

function getDynamicWebsiteDomainUrl() {
  try {
    if (window.location && window.location.href && window.location.href.indexOf("http") === 0) {
      return window.location.href;
    }
  } catch (e) {}
  return "https://isrartoolzone.blogspot.com";
}

window.shareHistoryImage = function(index) {
  var item = historyLogs[index];
  if (!item) return;
  var siteUrl = getDynamicWebsiteDomainUrl();
  var shareText = "Prompt: " + item.prompt + "\nWebsite: " + siteUrl;
  if (navigator.share) {
    navigator.share({ title: "AI Image", text: shareText, url: siteUrl }).catch(function() {});
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareText).then(function() { alert("Prompt & link copied!"); });
  } else {
    alert(shareText);
  }
};

window.deleteHistoryItem = function(index) {
  var removed = historyLogs.splice(index, 1)[0];
  if (removed) {
    removed.deletedAt = Date.now();
    trashBin.unshift(removed);
    try {
      localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
      localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    } catch (e) {}
  }
  window.renderHistoryList();
};

window.clearAllHistory = function() {
  if (!historyLogs.length) return;
  if (confirm("Kya aap sabhi history items ko delete karna chahte hain?")) {
    historyLogs.forEach(function(item) { item.deletedAt = Date.now(); trashBin.unshift(item); });
    historyLogs = [];
    try {
      localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
      localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    } catch (e) {}
    window.renderHistoryList();
  }
};

window.openRecoveryFullPage = function() {
  var subPage = document.getElementById("subPageView");
  var actBox = document.getElementById("subPageActionButtons");
  var titleBox = document.getElementById("subPageTitle");
  if (titleBox) titleBox.innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Trash Bin (30 Days)';
  if (actBox) {
    actBox.className = "sec-actions israr-lab-recovery-actions";
    actBox.innerHTML =
      '<button type="button" class="sec-btn" onclick="closeSubFullPage()">← Back</button>' +
      '<button type="button" class="sec-btn" onclick="restoreAllTrashItems()">↻ Restore All</button>' +
      '<button type="button" class="sec-btn danger" onclick="emptyTrash()">✕ Delete All</button>';
  }
  renderTrashListInFullPage();
  if (subPage) subPage.style.display = "flex";
};

window.closeSubFullPage = function() {
  var subPage = document.getElementById("subPageView");
  if (subPage) subPage.style.display = "none";
  window.renderHistoryList();
};

function renderTrashListInFullPage() {
  var container = document.getElementById("subPageContentBody");
  if (!container) return;
  if (trashBin.length === 0) {
    container.innerHTML = '<div style="color:var(--muted); font-size:13px; text-align:center; padding:40px;">Recovery Trash Bin khali hai.</div>';
    return;
  }
  var html = '<div class="history-list-box">';
  trashBin.forEach(function(item, index) {
    html +=
      '<div class="history-item-card">' +
        '<div class="history-item-top">' +
          '<div style="display:flex; align-items:center; gap:8px;">' +
            '<span style="font-weight:700; color:var(--red);">Deleted</span>' +
            '<span class="history-item-title">' + escapeHtml(item.prompt) + '</span>' +
          '</div>' +
          '<span>' + escapeHtml(item.time) + '</span>' +
        '</div>' +
        '<div class="history-item-buttons" style="grid-template-columns: repeat(3, minmax(0, 1fr));">' +
          '<button type="button" class="h-btn copy" onclick="copyTrashPrompt(' + index + ')">Prompt Copy</button>' +
          '<button type="button" class="h-btn" onclick="restoreTrashItem(' + index + ')" style="color:#00ff66; border-color:#00ff66;">Restore</button>' +
          '<button type="button" class="h-btn del" onclick="permanentDeleteTrashItem(' + index + ')">Delete</button>' +
        '</div>' +
      '</div>';
  });
  html += '</div>';
  container.innerHTML = html;
}

window.copyTrashPrompt = function(index) {
  var p = trashBin[index] ? trashBin[index].prompt : "";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(p).then(function() { alert("Prompt Copied!"); });
  }
};
window.restoreTrashItem = function(index) {
  var restored = trashBin.splice(index, 1)[0];
  if (restored) {
    delete restored.deletedAt;
    historyLogs.unshift(restored);
    try {
      localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
      localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    } catch (e) {}
  }
  renderTrashListInFullPage();
  alert("Item successfully restore ho gaya!");
};
window.permanentDeleteTrashItem = function(index) {
  if (confirm("Kya aap ise hamesha ke liye delete karna chahte hain?")) {
    trashBin.splice(index, 1);
    try { localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin)); } catch (e) {}
    renderTrashListInFullPage();
  }
};
window.restoreAllTrashItems = function() {
  if (!trashBin.length) { alert("Recovery bin khali hai."); return; }
  trashBin.forEach(function(item) { delete item.deletedAt; historyLogs.unshift(item); });
  trashBin = [];
  try {
    localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
  } catch (e) {}
  renderTrashListInFullPage();
  alert("Sabhi items restore ho gaye!");
};
window.emptyTrash = function() {
  if (confirm("Kya aap trash ko poori tarah khali karna chahte hain?")) {
    trashBin = [];
    try { localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin)); } catch (e) {}
    renderTrashListInFullPage();
  }
};

function getDefaultBackupFilename() {
  var d = new Date();
  var yyyy = d.getFullYear();
  var mm = String(d.getMonth() + 1).padStart(2, "0");
  var dd = String(d.getDate()).padStart(2, "0");
  return "israr-ai-art-history-" + yyyy + "-" + mm + "-" + dd;
}

function sanitizeBackupFilename(name) {
  var clean = String(name || "").trim().replace(/\.json$/i, "");
  clean = clean.replace(/[\\/:*?<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!clean) clean = getDefaultBackupFilename();
  return clean + ".json";
}

window.openBackupFullPage = function() {
  var subPage = document.getElementById("subPageView");
  var actBox = document.getElementById("subPageActionButtons");
  var titleBox = document.getElementById("subPageTitle");
  if (titleBox) titleBox.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
  if (actBox) {
    actBox.className = "sec-actions";
    actBox.innerHTML = '<button type="button" class="sec-btn" style="width:auto; padding:0 14px;" onclick="closeSubFullPage()">← Back</button>';
  }
  var defaultName = getDefaultBackupFilename();
  var bodyBox = document.getElementById("subPageContentBody");
  if (bodyBox) {
    bodyBox.innerHTML =
      '<div class="box" style="max-width:560px; margin:0 auto;">' +
        '<p style="margin:0 0 12px 0; font-size:13px; color:var(--text); font-weight:700;">' +
          'Apni History Box ka safe JSON backup rakhein (Total History: <span id="vgBackupCountBadge" style="color:var(--orange-light);">' + historyLogs.length + '</span>):' +
        '</p>' +
        '<div class="input-group" style="margin-bottom:12px;">' +
          '<label for="vgBackupFileNameInput" style="font-size:12px; margin-bottom:5px; color:var(--muted);">Backup File Name (Aap apni pasand ka naam likh sakte hain):</label>' +
          '<div style="display:flex; align-items:center; gap:6px;">' +
            '<input type="text" id="vgBackupFileNameInput" value="' + defaultName + '" placeholder="Enter backup file name..." style="flex:1;" />' +
            '<span style="font-size:12px; font-weight:700; color:var(--orange-light); padding:0 6px;">.json</span>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
          '<button type="button" onclick="exportJsonBackup()" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Save JSON Backup</button>' +
          '<label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;">Import JSON File <input type="file" id="importJsonFileInput" accept=".json,application/json" style="display:none;" onchange="importJsonBackup(event)"></label>' +
        '</div>' +
      '</div>';
  }
  if (subPage) subPage.style.display = "flex";
};

window.exportJsonBackup = function() {
  var inp = document.getElementById("vgBackupFileNameInput");
  var fileName = sanitizeBackupFilename(inp ? inp.value : getDefaultBackupFilename());
  var backupData = {
    app: "Israr Tool Zone - AI Art Generator Tool",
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
  document.body.appendChild(dlAnchor);
  dlAnchor.click();
  dlAnchor.remove();
  setTimeout(function() { try { URL.revokeObjectURL(url); } catch (e) {} }, 20000);
  alert("Backup saved: " + fileName);
};

window.importJsonBackup = function(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    try {
      var parsed = JSON.parse(e.target.result);
      if (Array.isArray(parsed)) {
        historyLogs = parsed.concat(historyLogs);
      } else {
        if (parsed.historyLogs && Array.isArray(parsed.historyLogs)) historyLogs = parsed.historyLogs.concat(historyLogs);
        if (parsed.trashBin && Array.isArray(parsed.trashBin)) trashBin = parsed.trashBin.concat(trashBin);
      }
      try {
        localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
        localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
      } catch (err2) {}
      window.renderHistoryList();
      window.closeSubFullPage();
      alert("Backup successfully restore ho gaya!");
    } catch (err) {
      alert("Invalid JSON backup file!");
    }
  };
  reader.readAsText(file);
};

/* RELATED TOOLS CARD.JS LOADER */
(function() {
  if (!document.querySelector('script[src*="Tool-hub@main/Card.js"]')) {
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/gh/Israrlab/Tool-hub@main/Card.js?v=101";
    s.defer = true;
    document.body.appendChild(s);
  }
})();

/* INSTANT JAVASCRIPT ARTICLE LANGUAGE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone AI Images Generator – Complete User Guide (Aam Bolchal)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन एई इमेजेस जनरेटर – पूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन एई इमेजेस जनरेटर – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone AI Images Generator – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون اے آئی امیجز جنریٹر – مکمل یوزر گائیڈ", dir: "rtl" }
  ];
  var ITEMS = [{"r":"Aaj ke digital daur mein har blogger, YouTuber, social media creator aur marketer ko rozana naye aur unique visuals ki zaroorat padti hai. Chahe blog post ka featured image banana ho, YouTube video ke liye eye-catching thumbnail taiyar karna ho, ya Instagram aur Facebook post ke liye creative graphic chahiye ho, har jagah acchi image hi sabse pehle user ka dhyan kheenchti hai. Lekin har baar professional graphic designer hire karna ya mehange stock photo subscriptions lena har kisi ke budget mein nahi hota. Isi problem ko aasaan aur bilkul free banane ke liye <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> par yeh AI Images Generator tool taiyar kiya gaya hai. Is detailed guide mein hum aam bolchal ki bhasha mein poora samjhenge ki yeh tool kaise kaam karta hai, iske saare features kya hain, aur aap kaise studio-quality AI images bana sakte hain.","rh":"आज के डिजिटल दौर में हर ब्लॉगर, यूट्यूबर, सोशल मीडिया क्रिएटर और मार्केटर को रोज़ाना नए और यूनिक विज़ुअल्स की ज़रूरत पड़ती है. चाहे ब्लॉग पोस्ट का फ़ीचर्ड इमेज बनाना हो, यूट्यूब वीडियो के लिए आकर्षक थंबनेल तैयार करना हो, या इंस्टाग्राम और फ़ेसबुक पोस्ट के लिए क्रिएटिव ग्राफ़िक चाहिए हो, हर जगह अच्छी इमेज ही सबसे पहले यूज़र का ध्यान खींचती है. लेकिन हर बार प्रोफ़ेशनल ग्राफ़िक डिज़ाइनर हायर करना या महंगे स्टॉक फ़ोटो सब्सक्रिप्शन लेना हर किसी के बजट में नहीं होता. इसी समस्या को आसान और बिल्कुल फ़्री बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr टूल Zone</a> पर यह AI इमेजेस Generator टूल तैयार किया गया है. इस विस्तृत गाइड में हम आम बोलचाल की भाषा में पूरा समझेंगे की यह टूल कैसे काम करता है, इसके सारे फ़ीचर्स क्या हैं, और आप कैसे स्टूडियो-क्वालिटी AI इमेजेस बना सकते हैं.","h":"आज के डिजिटल दौर में हर ब्लॉगर, यूट्यूबर, सोशल मीडिया क्रिएटर और मार्केटर को रोज़ाना नए और आकर्षक विज़ुअल्स की ज़रूरत पड़ती है। चाहे ब्लॉग पोस्ट का फ़ीचर्ड इमेज बनाना हो, यूट्यूब वीडियो के लिए आकर्षक थंबनेल तैयार करना हो, या इंस्टाग्राम और फ़ेसबुक पोस्ट के लिए क्रिएटिव ग्राफ़िक चाहिए हो, हर जगह अच्छी तस्वीर ही सबसे पहले यूज़र का ध्यान खींचती है। लेकिन हर बार प्रोफ़ेशनल डिज़ाइनर हायर करना या महंगे स्टॉक फ़ोटो सब्सक्रिप्शन लेना हर किसी के बजट में नहीं होता। इसी समस्या को आसान और बिल्कुल फ़्री बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर यह AI Images Generator टूल तैयार किया गया है। इस विस्तृत गाइड में हम सरल भाषा में समझेंगे कि यह टूल कैसे काम करता है, इसके सभी फ़ीचर्स क्या हैं, और आप कैसे बेहतरीन AI इमेजेस बना सकते हैं।","e":"In today's fast-paced digital content world, every blogger, YouTuber, social media creator, and marketer needs fresh, eye-catching visuals every single day. Whether you are designing a featured image for a blog post, creating a high-CTR YouTube thumbnail, or preparing a promotional graphic for Instagram and Facebook, compelling visuals are what capture audience attention first. However, hiring a professional graphic designer for every post or paying for expensive stock photo subscriptions is rarely practical for independent creators. To solve this challenge completely free of cost, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> provides this AI Images Generator tool. In this comprehensive guide, we walk through how the tool works, every built-in feature, and proven techniques to generate studio-grade AI visuals.","u":"آج کے ڈیجیٹل دور میں ہر بلاگر، یوٹیوبر، سوشل میڈیا کریئیٹر اور مارکیٹر کو روزانہ نئے اور دلکش بصری مواد (Visuals) کی ضرورت ہوتی ہے۔ چاہے بلاگ پوسٹ کے لیے فیچرڈ امیج بنانی ہو، یوٹیوب ویڈیو کے لیے پرکشش تھمب نیل تیار کرنا ہو، یا انسٹاگرام اور فیس بک پوسٹ کے لیے تخلیقی گرافک چاہیے ہو، ہر جگہ اچھی تصویر ہی سب سے پہلے دیکھنے والے کی توجہ حاصل کرتی ہے۔ لیکن ہر بار پروفیشنل گرافک ڈیزائنر کی خدمات حاصل کرنا یا مہنگے اسٹاک فوٹو سبسکرپشن خریدنا ہر کسی کے بجٹ میں نہیں ہوتا۔ اسی مسئلے کو آسان اور بالکل مفت بنانے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر یہ AI Images Generator ٹول تیار کیا گیا ہے۔ اس تفصیلی گائیڈ میں ہم عام فہم زبان میں مکمل سمجھیں گے کہ یہ ٹول کیسے کام کرتا ہے، اس کے تمام فیچرز کیا ہیں، اور آپ کیسے بہترین معیار کی AI تصاویر بنا سکتے ہیں۔"},{"r":"Yeh tool seedha aapke mobile ya computer browser mein chalta hai aur iske liye kisi tarah ke account signup, credit card ya complex API key setup ki zaroorat nahi padti. Bas aap apne dimag ka idea simple shabdon mein likhte hain, apna pasandida art style, lighting effect, format aur aspect ratio chunte hain, aur kuch hi seconds mein high-resolution AI image aapke saamne taiyar ho jati hai. Neeche har major feature aur workflow ko step-by-step cover kiya gaya hai taaki naye aur purane dono tarah ke creators is tool ka poora fayda utha sakein.","rh":"यह टूल सीधा आपके मोबाइल या कंप्यूटर ब्राउज़र में चलता है और इसके लिए किसी तरह के अकाउंट साइनअप, क्रेडिट कार्ड या जटिल API की सेटअप की ज़रूरत नहीं पड़ती. बस आप अपने दिमाग का आइडिया सरल शब्दों में लिखते हैं, अपना पसंदीदा आर्ट स्टाइल, लाइटिंग इफ़ेक्ट, फ़ॉर्मेट और आस्पेक्ट रेशियो चुनते हैं, और कुछ ही सेकंड में हाई-रेज़ोल्यूशन AI इमेज आपके सामने तैयार हो जाती है. नीचे हर मुख्य फ़ीचर और वर्कफ़्लो को स्टेप-बाय-स्टेप कवर किया गया है ताकि नए और पुराने दोनों तरह के क्रिएटर्स इस टूल का पूरा फ़ायदा उठा सकें.","h":"यह टूल सीधा आपके मोबाइल या कंप्यूटर ब्राउज़र में चलता है और इसके लिए किसी प्रकार के अकाउंट साइनअप, क्रेडिट कार्ड या जटिल API सेटअप की ज़रूरत नहीं पड़ती। बस आप अपने दिमाग का आइडिया सरल शब्दों में लिखते हैं, अपना पसंदीदा आर्ट स्टाइल, लाइटिंग इफ़ेक्ट, फ़ॉर्मेट और आस्पेक्ट रेशियो चुनते हैं, और कुछ ही सेकंड में हाई-रेज़ोल्यूशन AI इमेज आपके सामने तैयार हो जाती है। नीचे हर प्रमुख फ़ीचर और वर्कफ़्लो को चरण-दर-चरण समझाया गया है ताकि नए और अनुभवी दोनों क्रिएटर्स इसका पूरा लाभ उठा सकें।","e":"This utility runs directly inside your mobile or desktop browser without requiring any account signup, credit card, or complex API key configuration. You simply describe your idea in plain words, choose your preferred art style, lighting effect, output format, and aspect ratio, and within seconds high-resolution AI images are rendered right on your screen. Below, every major feature and workflow is broken down step by step so both beginners and experienced digital creators can get maximum value from every session.","u":"یہ ٹول براہِ راست آپ کے موبائل یا کمپیوٹر براؤزر میں چلتا ہے اور اس کے لیے کسی اکاؤنٹ سائن اپ، کریڈٹ کارڈ یا پیچیدہ API سیٹ اپ کی ضرورت نہیں پڑتی۔ بس آپ اپنے ذہن کا خیال سادہ الفاظ میں لکھتے ہیں، اپنا پسندیدہ آرٹ اسٹائل، لائٹنگ ایفیکٹ، فارمیٹ اور سائز منتخب کرتے ہیں، اور چند ہی سیکنڈ میں ہائی ریزولوشن AI تصویر آپ کے سامنے تیار ہو جاتی ہے۔ ذیل میں ہر اہم حصے کو مرحلہ وار بیان کیا گیا ہے تاکہ نئے اور تجربہ کار دونوں کریئیٹرز اس ٹول سے بھرپور فائدہ اٹھا سکیں۔"},{"r":"1. AI Images Generator Kya Hai aur Kaise Kaam Karta Hai?","rh":"1. AI इमेजेस Generator क्या है और कैसे काम करता है?","h":"1. AI Images Generator क्या है और कैसे काम करता है?","e":"1. What Is AI Images Generator and How Does It Work?","u":"1. AI Images Generator کیا ہے اور کیسے کام کرتا ہے؟"},{"r":"Simple shabdon mein samjhein to AI Images Generator ek smart text-to-image engine hai jo aapke likhe hue text description (jise prompt kehte hain) ko padhkar bilkul nayi aur original tasveer banata hai. Jab aap likhte hain ki aapko ek futuristic city, glowing crystal fox ya cozy tech workspace chahiye, to AI model lighting, colors, shadows, texture aur composition ko samajhkar ek fresh visual render karta hai. Is process mein koi purani Google image copy nahi hoti, balki har click par ek bilkul naya artwork generate hota hai jo sirf aapke prompt par adharit hota hai.","rh":"सरल शब्दों में समझें तो AI इमेजेस Generator एक स्मार्ट टेक्स्ट-टू-इमेज इंजन है जो आपके लिखे हुए टेक्स्ट विवरण (जिसे प्रॉम्प्ट कहते हैं) को पढ़कर बिल्कुल नई और मौलिक तस्वीर बनाता है. जब आप लिखते हैं की aapko एक फ़्यूचरिस्टिक शहर, चमकती क्रिस्टल लोमड़ी या आरामदायक टेक वर्कस्पेस चाहिए, तो AI मॉडल लाइटिंग, रंगों, परछाइयों, बनावट और संरचना को समझकर एक नया विज़ुअल रेंडर करता है. इस प्रक्रिया में कोई पुरानी गूगल इमेज कॉपी नहीं होती, बल्कि हर क्लिक पर एक बिल्कुल naya आर्टवर्क जनरेट होता है जो sirf आपके प्रॉम्प्ट पर आधारित होता है.","h":"सरल शब्दों में समझें तो AI Images Generator एक स्मार्ट टेक्स्ट-टू-इमेज इंजन है जो आपके लिखे हुए टेक्स्ट विवरण (जिसे प्रॉम्प्ट कहते हैं) को पढ़कर बिल्कुल नई और मौलिक तस्वीर बनाता है। जब आप लिखते हैं कि आपको एक फ्यूचरिस्टिक शहर, चमकती क्रिस्टल लोमड़ी या आधुनिक टेक वर्कस्पेस चाहिए, तो AI मॉडल लाइटिंग, रंगों, परछाइयों, बनावट और संरचना को समझकर एक नया विज़ुअल तैयार करता है। इस प्रक्रिया में कोई पुरानी इंटरनेट इमेज कॉपी नहीं होती, बल्कि हर क्लिक पर एक बिल्कुल नया आर्टवर्क बनता है।","e":"In simple terms, the AI Images Generator is an intelligent text-to-image engine that reads your written description (known as a prompt) and renders a brand-new, original picture from scratch. When you describe a futuristic neon city, a glowing crystal fox, or a cozy minimalist desk setup, the AI model interprets lighting, color harmony, shadows, textures, and framing to produce a fresh visual. Nothing is copied from existing search engine photos; every click generates a unique piece of artwork tailored strictly to your words.","u":"سادہ الفاظ میں سمجھیں تو AI Images Generator ایک اسمارٹ ٹیکسٹ ٹو امیج انجن ہے جو آپ کے لکھے ہوئے ٹیکسٹ (جسے پرامپٹ کہا جاتا ہے) کو پڑھ کر بالکل نئی اور اوریجنل تصویر بناتا ہے۔ جب آپ لکھتے ہیں کہ آپ کو ایک جدید شہر، چمکتی ہوئی کرسٹل لومڑی یا خوبصورت ٹیک ورک اسپیس چاہیے، تو AI ماڈل روشنی، رنگوں، سایوں اور بناوٹ کو سمجھ کر ایک نیا بصری شاہکار تخلیق کرتا ہے۔ اس عمل میں کوئی پرانی انٹرنیٹ تصویر کاپی نہیں ہوتی بلکہ ہر کلک پر ایک بالکل نیا آرٹ ورک بنتا ہے۔"},{"r":"Purane zamane mein ek accha digital illustration ya thumbnail background banane mein ghanton lag jate the aur Photoshop ya Illustrator jaise heavy software seekhne padte the. Ab wahi kaam aapke phone browser se sirf 10 se 15 seconds mein ho jata hai. Agar aap AI se sirf realistic photos hi nahi balki creative digital art variants bhi explore karna chahte hain, to hamare <a href=\"https://isrartoolzone.blogspot.com/p/ai-art-generator-text-to-image-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Art Generator Free Tool</a> ko bhi zaroor check karein jo isi tarah fast aur bilkul free kaam karta hai.","rh":"पुराने ज़माने में एक अच्छा डिजिटल इलस्ट्रेशन या थंबनेल बैकग्राउंड बनाने में घंटों लग जाते थे और फ़ोटोशॉप या इलस्ट्रेटर जैसे भारी सॉफ़्टवेयर सीखने पड़ते थे. अब वही काम आपके फ़ोन ब्राउज़र से sirf 10 से 15 सेकंड में हो जाता है. अगर आप AI से sirf रियलिस्टिक फ़ोटो ही नहीं बल्कि क्रिएटिव डिजिटल आर्ट वेरिएंट्स भी एक्सप्लोर करना चाहते हैं, तो हमारे <a href=\"https://isrartoolzone.blogspot.com/p/ai-art-generator-text-to-image-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI आर्ट Generator फ़्री टूल</a> को भी ज़रूर चेक करें जो इसी तरह तेज़ और बिल्कुल फ़्री काम करता है.","h":"पहले एक अच्छा डिजिटल इलस्ट्रेशन या थंबनेल बैकग्राउंड बनाने में घंटों लग जाते थे और फ़ोटोशॉप जैसे भारी सॉफ़्टवेयर सीखने पड़ते थे। अब वही काम आपके फ़ोन ब्राउज़र से केवल 10 से 15 सेकंड में हो जाता है। यदि आप AI से केवल रियलिस्टिक फ़ोटो ही नहीं बल्कि क्रिएटिव डिजिटल आर्ट वेरिएंट्स भी बनाना चाहते हैं, तो हमारे <a href=\"https://isrartoolzone.blogspot.com/p/ai-art-generator-text-to-image-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Art Generator Free Tool</a> को भी ज़रूर देखें जो इसी तरह तेज़ और बिल्कुल फ़्री काम करता है।","e":"Previously, producing a polished digital illustration or custom thumbnail background took hours of manual effort and advanced knowledge of Photoshop or Illustrator. Today, that entire creative process happens inside your smartphone or laptop browser in 10 to 15 seconds. If you also want to experiment with artistic illustration styles and creative variations, be sure to check out our <a href=\"https://isrartoolzone.blogspot.com/p/ai-art-generator-text-to-image-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Art Generator Free Tool</a> which operates with the same speed and zero-cost simplicity.","u":"پہلے ایک اچھا ڈیجیٹل السٹریشن یا تھمب نیل بیک گراؤنڈ بنانے میں گھنٹوں لگ جاتے تھے اور فوٹوشاپ جیسے بھاری سافٹ ویئر سیکھنے پڑتے تھے۔ اب وہی کام آپ کے فون براؤزر سے صرف 10 سے 15 سیکنڈ میں ہو جاتا ہے۔ اگر آپ AI سے صرف حقیقت پسندانہ تصاویر ہی نہیں بلکہ تخلیقی آرٹ کے مختلف انداز بھی آزمانا چاہتے ہیں، تو ہمارے <a href=\"https://isrartoolzone.blogspot.com/p/ai-art-generator-text-to-image-free.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Art Generator Free Tool</a> کو بھی ضرور دیکھیں جو اسی طرح تیز اور بالکل مفت کام کرتا ہے۔"},{"r":"<strong>Bina Design Skill ke Pro Visuals:</strong> Aapko drawing, color theory ya photo editing software aane ki bilkul zaroorat nahi hai. Sirf seedhi bolchal ki bhasha mein batayein ki tasveer mein kya dikhna chahiye, aur tool khud professional framing, depth aur studio lighting ke saath image taiyar kar deta hai.","rh":"<strong>बिना डिज़ाइन स्किल के प्रो विज़ुअल्स:</strong> Aapko ड्राइंग, कलर थ्योरी या फ़ोटो एडिटिंग सॉफ़्टवेयर आने की बिल्कुल ज़रूरत नहीं है. Sirf सीधी बोलचाल की भाषा में बताएं की तस्वीर में क्या दिखना चाहिए, और टूल स्वयं प्रोफ़ेशनल फ़्रेमिंग, गहराई और studio लाइटिंग के साथ इमेज तैयार कर देता है.","h":"<strong>बिना डिज़ाइन स्किल के प्रो विज़ुअल्स:</strong> आपको ड्राइंग, कलर थ्योरी या फ़ोटो एडिटिंग सॉफ़्टवेयर आने की बिल्कुल ज़रूरत नहीं है। केवल सरल भाषा में बताएं कि तस्वीर में क्या दिखना चाहिए, और टूल स्वयं प्रोफ़ेशनल फ़्रेमिंग और लाइटिंग के साथ इमेज तैयार कर देता है।","e":"<strong>Pro-Level Visuals Without Design Skills:</strong> You do not need drawing skills, color theory training, or heavy editing software. Simply write what you want to see in everyday language, and the generator handles composition, depth, and studio lighting automatically.","u":"<strong>بغیر ڈیزائن اسکل کے پروفیشنل تصاویر:</strong> آپ کو ڈرائنگ، کلر تھیوری یا فوٹو ایڈیٹنگ سافٹ ویئر جاننے کی بالکل ضرورت نہیں ہے۔ صرف سادہ زبان میں بتائیں کہ تصویر میں کیا نظر آنا چاہیے، اور ٹول خود بہترین فریم اور روشنی کے ساتھ تصویر تیار کر دیتا ہے۔"},{"r":"<strong>Copyright-Free aur 100% Unique Output:</strong> Internet se randomly images download karke blog ya YouTube video mein lagane par copyright strike ka khatra rehta hai. Yahan generate hone wali har image aapke prompt ke hisaab se fresh banti hai, isliye aap bina kisi tension ke apne content mein use kar sakte hain.","rh":"<strong>कॉपीराइट-फ़्री और 100% यूनिक Output:</strong> इंटरनेट से अनजान इमेजेस डाउनलोड करके ब्लॉग या यूट्यूब वीडियो में लगाने पर copyright स्ट्राइक का ख़तरा रहता है. यहाँ जनरेट होने वाली हर इमेज आपके प्रॉम्प्ट के अनुसार से नया बनती है, इसलिए आप बिना किसी चिंता के अपने कंटेंट में उपयोग कर सकते हैं.","h":"<strong>कॉपीराइट-फ़्री और 100% यूनिक आउटपुट:</strong> इंटरनेट से अनजान इमेजेस डाउनलोड करके ब्लॉग या यूट्यूब वीडियो में लगाने पर कॉपीराइट स्ट्राइक का ख़तरा रहता है। यहाँ बनने वाली हर इमेज आपके प्रॉम्प्ट के अनुसार नई बनती है, इसलिए आप निश्चिंत होकर अपने कंटेंट में उपयोग कर सकते हैं।","e":"<strong>Copyright-Free and 100% Original Output:</strong> Downloading random images from search engines and using them on blogs or YouTube videos carries copyright risks. Every image generated here is freshly synthesized from your prompt, giving you clean visuals for your projects.","u":"<strong>کاپی رائٹ فری اور 100% منفرد نتائج:</strong> انٹرنیٹ سے تصاویر ڈاؤن لوڈ کر کے بلاگ یا یوٹیوب ویڈیو میں لگانے پر کاپی رائٹ اسٹرائیک کا خطرہ رہتا ہے۔ یہاں بننے والی ہر تصویر آپ کے پرامپٹ کے مطابق نئی بنتی ہے، اس لیے آپ بے فکر ہو کر اپنے مواد میں استعمال کر سکتے ہیں۔"},{"r":"<strong>Mobile aur Desktop Dono Par Smooth Experience:</strong> Chahe aap Android smartphone use kar rahe hon ya laptop browser, poora interface mobile-first aur responsive hai. Saare buttons, dropdowns, sliders aur image preview har screen size par bilkul clean aur fast kaam karte hain.","rh":"<strong>मोबाइल और डेस्कटॉप दोनों पर स्मूथ अनुभव:</strong> चाहे आप एंड्रॉइड स्मार्टफ़ोन उपयोग कर रहे हों या लैपटॉप ब्राउज़र, पूरा इंटरफ़ेस मोबाइल-फ़र्स्ट और रिस्पॉन्सिव है. सारे बटन, ड्रॉपडाउन, स्लाइडर और इमेज प्रीव्यू हर स्क्रीन साइज़ पर बिल्कुल साफ़ और तेज़ काम करते हैं.","h":"<strong>मोबाइल और डेस्कटॉप दोनों पर स्मूथ अनुभव:</strong> चाहे आप एंड्रॉइड स्मार्टफ़ोन उपयोग कर रहे हों या लैपटॉप ब्राउज़र, पूरा इंटरफ़ेस मोबाइल-फ़्रेंडली और रिस्पॉन्सिव है। सभी बटन, ड्रॉपडाउन और इमेज प्रीव्यू हर स्क्रीन साइज़ पर साफ़ और तेज़ काम करते हैं।","e":"<strong>Smooth Performance on Mobile and Desktop:</strong> Whether you work on an Android smartphone or a desktop browser, the entire layout is mobile-first and responsive. Buttons, dropdown menus, and image previews adapt cleanly to any screen width.","u":"<strong>موبائل اور ڈیسک ٹاپ دونوں پر بہترین کارکردگی:</strong> چاہے آپ اینڈرائیڈ اسمارٹ فون استعمال کر رہے ہوں یا لیپ ٹاپ براؤزر، پورا ڈیزائن موبائل فرینڈلی ہے۔ تمام بٹن، مینو اور امیج پری ویو ہر اسکرین سائز پر صاف اور تیز کام کرتے ہیں۔"},{"r":"<strong>Zero Login aur Zero Hidden Cost:</strong> Kisi tarah ka registration form bharne, OTP verify karne ya subscription lene ka jhanjhat nahi hai. Page kholte hi aap turant unlimited prompts try kar sakte hain aur apne kaam ke hisaab se best images download kar sakte hain.","rh":"<strong>ज़ीरो लॉगिन और ज़ीरो छिपा शुल्क:</strong> किसी तरह का रजिस्ट्रेशन form भरने, ओटीपी सत्यापित karne या सब्सक्रिप्शन लेने का झंझट नहीं है. पेज खोलते ही आप तुरंत असीमित प्रॉम्प्ट्स आज़मा कर सकते हैं और अपने काम के अनुसार से सर्वश्रेष्ठ इमेजेस डाउनलोड कर सकते हैं.","h":"<strong>ज़ीरो लॉगिन और ज़ीरो छिपा शुल्क:</strong> किसी प्रकार का रजिस्ट्रेशन फ़ॉर्म भरने, ओटीपी सत्यापित करने या सब्सक्रिप्शन लेने का झंझट नहीं है। पेज खोलते ही आप तुरंत असीमित प्रॉम्प्ट्स आज़मा सकते हैं और अपनी ज़रूरत की इमेजेस डाउनलोड कर सकते हैं।","e":"<strong>Zero Login and Zero Hidden Fees:</strong> There are no registration forms, email verifications, or daily credit paywalls. Open the page, enter unlimited prompts, and download your favorite results immediately.","u":"<strong>بغیر لاگ ان اور بالکل مفت:</strong> کسی رجسٹریشن فارم کو بھرنے، ای میل تصدیق کرنے یا سبسکرپشن لینے کی ضرورت نہیں ہے۔ صفحہ کھولتے ہی آپ فوری طور پر لامحدود پرامپٹس آزما سکتے ہیں اور اپنی پسند کی تصاویر ڈاؤن لوڈ کر سکتے ہیں۔"},{"r":"<strong>Pro Tip:</strong> Hamesha apne prompt mein main subject ke saath lighting aur mood zaroor likhein, jaise \"golden hour sunlight\" ya \"soft studio lighting\" — isse image ki clarity aur realism kai guna badh jata hai.","rh":"<strong>प्रो Tip:</strong> हमेशा अपने प्रॉम्प्ट में मुख्य विषय के साथ लाइटिंग और माहौल ज़रूर लिखें, जैसे \"golden hour sunlight\" या \"soft studio लाइटिंग\" — इससे इमेज की स्पष्टता और वास्तविकता कई गुना बढ़ जाता है.","h":"<strong>प्रो टिप:</strong> हमेशा अपने प्रॉम्प्ट में मुख्य विषय के साथ लाइटिंग और माहौल ज़रूर लिखें, जैसे \"golden hour sunlight\" या \"soft studio lighting\" — इससे तस्वीर की स्पष्टता और वास्तविकता कई गुना बढ़ जाती है।","e":"<strong>Pro Tip:</strong> Always pair your main subject with lighting and atmosphere cues such as \"golden hour sunlight\" or \"soft studio lighting\" — this single habit dramatically improves realism and visual depth.","u":"<strong>اہم مشورہ:</strong> ہمیشہ اپنے پرامپٹ میں مرکزی موضوع کے ساتھ روشنی اور ماحول کا ذکر ضرور کریں، جیسے \"golden hour sunlight\" یا \"soft studio lighting\" — اس سے تصویر کی صفائی اور حقیقت پسندی کئی گنا بڑھ جاتی ہے۔"},{"r":"2. Pehli AI Image Step-by-Step Kaise Banayein?","rh":"2. पहली AI इमेज स्टेप-बाय-स्टेप कैसे Banayein?","h":"2. पहली AI इमेज स्टेप-बाय-स्टेप कैसे बनाएं?","e":"2. How to Generate Your First AI Image Step by Step","u":"2. پہلی AI تصویر مرحلہ وار کیسے بنائیں؟"},{"r":"Tool ka interface do hisson mein bata hua hai: left side par saare input aur customization controls hain, aur right side par aapka live generated image result dikhta hai. Shuruat karne ke liye sabse pehle \"Enter Prompt Here\" box mein apna idea likhein. Agar aapko samajh nahi aa raha ki kya likhein, to prompt box ke upar diye gaye \"Inspire me\" button par click karein — yeh aapke liye turant ek creative aur detailed prompt bhar dega jisse aap ek click mein testing shuru kar sakte hain.","rh":"टूल का इंटरफ़ेस do हिस्सों में बँटा हुआ है: बाईं तरफ़ पर सारे इनपुट और कस्टमाइज़ेशन कंट्रोल हैं, और दाईं तरफ़ पर aapka लाइव जनरेटेड इमेज रिज़ल्ट दिखता है. शुरुआत karne के लिए सबसे पहले \"Enter प्रॉम्प्ट Here\" बॉक्स में अपना आइडिया लिखें. अगर aapko samajh नहीं aa raha की क्या लिखें, तो प्रॉम्प्ट बॉक्स के ऊपर दिए गए \"Inspire me\" बटन पर क्लिक करें — यह आपके लिए तुरंत एक क्रिएटिव और विस्तृत प्रॉम्प्ट bhar dega jisse आप एक क्लिक में testing shuru कर सकते हैं.","h":"टूल का इंटरफ़ेस दो हिस्सों में बँटा हुआ है: बाईं तरफ़ सभी इनपुट और कस्टमाइज़ेशन कंट्रोल हैं, और दाईं तरफ़ आपका लाइव जनरेटेड इमेज रिज़ल्ट दिखता है। शुरुआत करने के लिए सबसे पहले \"Enter Prompt Here\" बॉक्स में अपना आइडिया लिखें। यदि आपको समझ नहीं आ रहा कि क्या लिखें, तो प्रॉम्प्ट बॉक्स के ऊपर दिए गए \"Inspire me\" बटन पर क्लिक करें — यह आपके लिए तुरंत एक रचनात्मक प्रॉम्प्ट भर देगा जिससे आप एक क्लिक में परीक्षण शुरू कर सकते हैं।","e":"The workspace is organized into two clean panels: the left panel houses all prompt controls and customization settings, while the right panel displays your generated AI image results. To get started, type your visual idea inside the \"Enter Prompt Here\" text area. If you are unsure what to write, click the \"Inspire me\" button right above the box — it will instantly populate a rich, creative prompt so you can test generation with a single tap.","u":"ٹول کا انٹرفیس دو حصوں میں تقسیم ہے: بائیں جانب تمام ان پٹ اور کسٹمائزیشن کنٹرولز ہیں، اور دائیں جانب آپ کا لائیو امیج رزلٹ نظر آتا ہے۔ آغاز کرنے کے لیے سب سے پہلے \"Enter Prompt Here\" باکس میں اپنا خیال لکھیں۔ اگر آپ کو سمجھ نہیں آ رہا کہ کیا لکھیں، تو پرامپٹ باکس کے اوپر دیے گئے \"Inspire me\" بٹن پر کلک کریں — یہ آپ کے لیے فوری طور پر ایک تخلیقی پرامپٹ بھر دے گا۔"},{"r":"Prompt likhne ke baad neeche diye gaye dropdowns se Image Style, Image Effect, Ratio/Shape, Format aur Quantity select karein aur \"Generate Image\" button daba dein. Kuch hi seconds mein loader ghoomega aur right side ke Result box mein aapki images load ho jayengi. Image par hover ya mobile par tap karte hi download button dikhega, jis par click karke aap file seedha apne phone ya computer gallery mein save kar sakte hain.","rh":"प्रॉम्प्ट likhne के बाद नीचे दिए गए ड्रॉपडाउन से इमेज स्टाइल, इमेज इफ़ेक्ट, रेशियो/Shape, फ़ॉर्मेट और क्वांटिटी चुनें करें और \"जनरेट इमेज\" बटन दबा दें. कुछ ही सेकंड में लोडर घूमेगा और दाईं तरफ़ के रिज़ल्ट बॉक्स में aapki इमेजेस लोड हो जाएंगी. इमेज पर माउस ले जाने या मोबाइल पर टैप करते ही डाउनलोड बटन दिखेगा, jis पर क्लिक करके आप फ़ाइल सीधा अपने फ़ोन या कंप्यूटर gallery में सेव कर सकते हैं.","h":"प्रॉम्प्ट लिखने के बाद नीचे दिए गए ड्रॉपडाउन से Image Style, Image Effect, Ratio/Shape, Format और Quantity चुनें और \"Generate Image\" बटन दबा दें। कुछ ही सेकंड में लोडर घूमेगा और दाईं तरफ़ के रिज़ल्ट बॉक्स में आपकी इमेजेस लोड हो जाएंगी। इमेज पर माउस ले जाने या मोबाइल पर टैप करते ही डाउनलोड बटन दिखेगा, जिस पर क्लिक करके आप फ़ाइल सीधे अपने डिवाइस में सेव कर सकते हैं।","e":"Once your prompt is ready, select your preferred Image Style, Image Effect, Ratio/Shape, Format, and Quantity from the dropdown menus and press \"Generate Image\". Within seconds, the loader completes and your freshly rendered images appear inside the Result grid. Hovering over or tapping any image reveals the download button, allowing you to save the file directly to your device gallery.","u":"پرامپٹ لکھنے کے بعد نیچے دیے گئے مینو سے Image Style، Image Effect، Ratio/Shape، Format اور Quantity منتخب کریں اور \"Generate Image\" بٹن دبا دیں۔ چند ہی سیکنڈ میں لوڈر مکمل ہوگا اور دائیں جانب رزلٹ باکس میں آپ کی تصاویر لوڈ ہو جائیں گی۔ تصویر پر ماؤس لے جانے یا موبائل پر ٹیپ کرتے ہی ڈاؤن لوڈ بٹن ظاہر ہوگا جس سے آپ فائل محفوظ کر سکتے ہیں۔"},{"r":"<strong>Clear, Undo, Copy aur Paste Utility Buttons:</strong> Prompt box ke bilkul neeche 4 quick control buttons diye gaye hain. Agar galti se prompt clear ho jaye to Undo dabakar wapas la sakte hain, aur ek click mein prompt copy karke rakh sakte hain ya clipboard se naya prompt paste kar sakte hain.","rh":"<strong>साफ़, Undo, कॉपी और पेस्ट यूटिलिटी बटन:</strong> प्रॉम्प्ट बॉक्स के बिल्कुल नीचे 4 त्वरित कंट्रोल बटन दिए गए हैं. अगर गलती से प्रॉम्प्ट साफ़ हो जाए तो Undo दबाकर वापस ला सकते हैं, और एक क्लिक में प्रॉम्प्ट कॉपी करके rakh सकते हैं या क्लिपबोर्ड से naya प्रॉम्प्ट पेस्ट कर सकते हैं.","h":"<strong>Clear, Undo, Copy और Paste यूटिलिटी बटन:</strong> प्रॉम्प्ट बॉक्स के ठीक नीचे 4 त्वरित कंट्रोल बटन दिए गए हैं। यदि गलती से प्रॉम्प्ट साफ़ हो जाए तो Undo दबाकर वापस ला सकते हैं, और एक क्लिक में प्रॉम्प्ट कॉपी या क्लिपबोर्ड से पेस्ट कर सकते हैं।","e":"<strong>Clear, Undo, Copy, and Paste Utility Buttons:</strong> Directly beneath the prompt box are four quick action buttons. If you accidentally clear your text, press Undo to restore it immediately, or copy and paste prompts in one click.","u":"<strong>Clear، Undo، Copy اور Paste بٹن:</strong> پرامپٹ باکس کے بالکل نیچے 4 فوری کنٹرول بٹن دیے گئے ہیں۔ اگر غلطی سے پرامپٹ صاف ہو جائے تو Undo دبا کر واپس لا سکتے ہیں، اور ایک کلک میں پرامپٹ کاپی یا پیسٹ کر سکتے ہیں۔"},{"r":"<strong>Category aur Topic Prompt Generator:</strong> Agar aap Mobile Phone, Laptop, Software Engineer, Doctor, Travel, Startup Office, Cyberpunk City ya Fantasy Castle niche par kaam karte hain, to category chunein aur \"Generate Topic Prompt\" button dabayein. Yeh aapke topic ke hisaab se ready-made high-detail prompt bana dega.","rh":"<strong>कैटेगरी और टॉपिक प्रॉम्प्ट Generator:</strong> अगर आप मोबाइल फ़ोन, लैपटॉप, सॉफ़्टवेयर Engineer, Doctor, Travel, Startup Office, Cyberpunk शहर या Fantasy Castle विषय पर काम करते हैं, तो कैटेगरी चुनें और \"जनरेट टॉपिक प्रॉम्प्ट\" बटन दबाएं. यह आपके टॉपिक के अनुसार से तैयार हाई-डिटेल प्रॉम्प्ट बना dega.","h":"<strong>कैटेगरी और टॉपिक प्रॉम्प्ट जनरेटर:</strong> यदि आप मोबाइल फ़ोन, लैपटॉप, सॉफ़्टवेयर इंजीनियर, डॉक्टर, ट्रैवल, स्टार्टअप ऑफ़िस, साइबरपंक सिटी या फ़ैंटेसी कैसल विषय पर काम करते हैं, तो कैटेगरी चुनें और \"Generate Topic Prompt\" बटन दबाएं। यह आपके विषय के अनुसार तैयार प्रॉम्प्ट बना देगा।","e":"<strong>Category and Topic Prompt Generator:</strong> If you create content around Mobile Phones, Laptops, Software Engineering, Doctors, Travel, Startup Offices, Cyberpunk Cities, or Fantasy Castles, pick a category and click \"Generate Topic Prompt\" for an instant high-detail prompt template.","u":"<strong>کیٹیگری اور ٹاپک پرامپٹ جنریٹر:</strong> اگر آپ موبائل فون، لیپ ٹاپ، سافٹ ویئر انجینئر، ڈاکٹر، ٹریول، اسٹارٹ اپ آفس یا سائبرپنک سٹی کے موضوع پر کام کرتے ہیں، تو کیٹیگری منتخب کریں اور \"Generate Topic Prompt\" بٹن دبائیں۔"},{"r":"<strong>Multiple Variations Ek Saath Banayein:</strong> Quantity dropdown mein aap 1 se lekar 4 images tak ek saath generate kar sakte hain. Ek hi prompt ke alag-alag visual angles aur compositions milne se aapko best YouTube thumbnail ya blog banner chunne mein bahut aasaani hoti hai.","rh":"<strong>कई वेरिएशन एक साथ Banayein:</strong> क्वांटिटी ड्रॉपडाउन में आप 1 से लेकर 4 इमेजेस तक एक साथ जनरेट कर सकते हैं. एक ही प्रॉम्प्ट के अलग-अलग विज़ुअल एंगल और compositions मिलने से aapko सर्वश्रेष्ठ यूट्यूब थंबनेल या ब्लॉग banner chunne में bahut आसानी होती है.","h":"<strong>एक साथ कई वेरिएशन बनाएं:</strong> Quantity ड्रॉपडाउन में आप 1 से लेकर 4 इमेजेस तक एक साथ जनरेट कर सकते हैं। एक ही प्रॉम्प्ट के अलग-अलग विज़ुअल एंगल मिलने से आपको सर्वश्रेष्ठ यूट्यूब थंबनेल या ब्लॉग बैनर चुनने में आसानी होती है।","e":"<strong>Generate Multiple Variations at Once:</strong> Using the Quantity dropdown, you can render 1 to 4 images simultaneously. Comparing multiple compositions of the same prompt makes selecting the strongest YouTube thumbnail or article banner effortless.","u":"<strong>ایک ساتھ متعدد تصاویر بنائیں:</strong> Quantity مینو سے آپ 1 سے لے کر 4 تصاویر تک ایک ساتھ جنریٹ کر سکتے ہیں۔ ایک ہی پرامپٹ کے مختلف زاویے ملنے سے بہترین یوٹیوب تھمب نیل یا بلاگ بینر منتخب کرنا آسان ہو جاتا ہے۔"},{"r":"<strong>Format Choice (PNG, JPEG, JPG):</strong> Aap apni zaroorat ke hisaab se PNG, JPEG ya JPG format chun sakte hain. Blog articles aur fast website loading speed ke liye JPEG/JPG lightweight rehta hai, jabki sharp graphics aur posters ke liye PNG behtar quality deta hai.","rh":"<strong>फ़ॉर्मेट विकल्प (PNG, JPEG, JPG):</strong> आप apni ज़रूरत के अनुसार से PNG, JPEG या JPG फ़ॉर्मेट chun सकते हैं. ब्लॉग लेखों और तेज़ website लोडिंग स्पीड के लिए JPEG/JPG हल्का रहता है, जबकि शार्प ग्राफ़िक्स और पोस्टर के लिए PNG बेहतर गुणवत्ता देता है.","h":"<strong>फ़ॉर्मेट विकल्प (PNG, JPEG, JPG):</strong> आप अपनी आवश्यकता के अनुसार PNG, JPEG या JPG फ़ॉर्मेट चुन सकते हैं। ब्लॉग लेखों और तेज़ वेबसाइट लोडिंग स्पीड के लिए JPEG/JPG हल्का रहता है, जबकि शार्प ग्राफ़िक्स के लिए PNG बेहतर गुणवत्ता देता है।","e":"<strong>Flexible File Formats (PNG, JPEG, JPG):</strong> Choose between PNG, JPEG, and JPG output formats. JPEG and JPG keep file sizes lightweight for fast blog loading, while PNG preserves crisp edges for graphic overlays.","u":"<strong>فارمیٹ کا انتخاب (PNG، JPEG، JPG):</strong> آپ اپنی ضرورت کے مطابق PNG، JPEG یا JPG فارمیٹ منتخب کر سکتے ہیں۔ بلاگ پوسٹس اور تیز ویب لوڈنگ کے لیے JPEG ہلکا رہتا ہے جبکہ گرافکس کے لیے PNG بہترین ہے۔"},{"r":"<strong>Dhyan Rakhein:</strong> Prompt box khali chhodkar Generate dabane par tool aapko red warning message dikhayega. Kam se kam 3 se 5 meaningful words likhein taaki AI ko clear direction mil sake.","rh":"<strong>ध्यान रखें:</strong> प्रॉम्प्ट बॉक्स खाली छोड़कर जनरेट दबाने पर टूल aapko लाल चेतावनी संदेश दिखाएगा. कम से कम 3 से 5 अर्थपूर्ण शब्द लिखें ताकि AI को साफ़ दिशा मिल सके.","h":"<strong>ध्यान रखें:</strong> प्रॉम्प्ट बॉक्स खाली छोड़कर Generate दबाने पर टूल आपको चेतावनी संदेश दिखाएगा। कम से कम 3 से 5 अर्थपूर्ण शब्द लिखें ताकि AI को स्पष्ट दिशा मिल सके।","e":"<strong>Important Note:</strong> Clicking Generate with an empty prompt box triggers a clear warning message. Enter at least 3 to 5 descriptive words so the AI engine receives clear visual direction.","u":"<strong>یاد رکھیں:</strong> پرامپٹ باکس خالی چھوڑ کر Generate دبانے پر وارننگ پیغام نظر آئے گا۔ کم از کم 3 سے 5 بامعنی الفاظ لکھیں تاکہ AI کو واضح ہدایت مل سکے۔"},{"r":"3. Image Style, Effect aur Aspect Ratio Ka Sahi Chunav","rh":"3. इमेज स्टाइल, इफ़ेक्ट और आस्पेक्ट रेशियो का Sahi चुनाव","h":"3. इमेज स्टाइल, इफ़ेक्ट और आस्पेक्ट रेशियो का सही चुनाव","e":"3. Choosing the Right Image Style, Effect, and Aspect Ratio","u":"3. امیج اسٹائل، ایفیکٹ اور سائز (Aspect Ratio) کا درست انتخاب"},{"r":"Ek hi text prompt alag-alag art style aur aspect ratio mein bilkul alag look deta hai. Isliye har platform ke hisaab se sahi settings chunna bahut zaroori hai. Misal ke taur par, agar aap YouTube video ke liye thumbnail bana rahe hain to Landscape (16:9 - 1280x720) sabse best rehta hai, jabki Instagram Reels, YouTube Shorts ya WhatsApp Status ke liye Portrait (9:16 - 720x1280) ideal vertical size hai.","rh":"एक ही टेक्स्ट प्रॉम्प्ट अलग-अलग आर्ट स्टाइल और आस्पेक्ट रेशियो में बिल्कुल alag रूप देता है. इसलिए हर प्लेटफ़ॉर्म के अनुसार से sahi सेटिंग्स chunna bahut ज़रूरी है. उदाहरण के तौर पर, अगर आप यूट्यूब वीडियो के लिए थंबनेल बना रहे हैं तो लैंडस्केप (16:9 - 1280x720) सबसे सर्वश्रेष्ठ रहता है, जबकि इंस्टाग्राम Reels, यूट्यूब Shorts या WhatsApp Status के लिए पोर्ट्रेट (9:16 - 720x1280) आदर्श वर्टिकल साइज़ है.","h":"एक ही टेक्स्ट प्रॉम्प्ट अलग-अलग आर्ट स्टाइल और आस्पेक्ट रेशियो में बिल्कुल अलग रूप देता है। इसलिए हर प्लेटफ़ॉर्म के हिसाब से सही सेटिंग्स चुनना बहुत ज़रूरी है। उदाहरण के लिए, यदि आप यूट्यूब वीडियो के लिए थंबनेल बना रहे हैं तो Landscape (16:9 - 1280x720) सबसे उपयुक्त रहता है, जबकि इंस्टाग्राम रील्स, यूट्यूब शॉर्ट्स या व्हाट्सएप स्टेटस के लिए Portrait (9:16 - 720x1280) आदर्श वर्टिकल साइज़ है।","e":"The exact same text prompt can look completely different depending on the art style and aspect ratio you select. Matching these settings to your target platform saves editing time and improves engagement. For example, if you are designing a YouTube video thumbnail or blog hero banner, Landscape (16:9 - 1280x720) is ideal, whereas Instagram Reels, YouTube Shorts, and WhatsApp Status require Portrait (9:16 - 720x1280).","u":"ایک ہی ٹیکسٹ پرامپٹ مختلف آرٹ اسٹائل اور سائز میں بالکل مختلف انداز پیش کرتا ہے۔ اس لیے ہر پلیٹ فارم کے مطابق درست سیٹنگز منتخب کرنا نہایت ضروری ہے۔ مثال کے طور پر اگر آپ یوٹیوب ویڈیو کا تھمب نیل بنا رہے ہیں تو Landscape (16:9 - 1280x720) سب سے موزوں ہے، جبکہ انسٹاگرام ریلز، یوٹیوب شارٹس یا واٹس ایپ اسٹیٹس کے لیے Portrait (9:16 - 720x1280) بہترین ہے۔"},{"r":"Isi tarah agar aap Blog post featured image ya Instagram square feed ke liye tasveer bana rahe hain to Square (1:1 - 1024x1024) ya Classic Photo (3:2 - 1500x1000) chunein. Image generate karne ke baad agar aapko uska file size aur kam karna ho taaki website fast load ho, to aap hamare <a href=\"https://isrartoolzone.blogspot.com/p/compress-image-online-reduce-photo-size.html\" target=\"_blank\" rel=\"noopener noreferrer\">Compress Image Online Tool</a> ka istemal karke bina quality kharab kiye file size reduce kar sakte hain.","rh":"इसी तरह अगर आप ब्लॉग पोस्ट फ़ीचर्ड इमेज या इंस्टाग्राम स्क्वायर feed के लिए तस्वीर बना रहे हैं तो स्क्वायर (1:1 - 1024x1024) या क्लासिक फ़ोटो (3:2 - 1500x1000) चुनें. इमेज जनरेट karne के बाद अगर aapko uska फ़ाइल साइज़ और कम करना हो ताकि website तेज़ लोड हो, तो आप हमारे <a href=\"https://isrartoolzone.blogspot.com/p/compress-image-online-reduce-photo-size.html\" target=\"_blank\" rel=\"noopener noreferrer\">Compress इमेज Online टूल</a> का उपयोग करके बिना गुणवत्ता खराब kiye फ़ाइल साइज़ कम कर सकते हैं.","h":"इसी प्रकार यदि आप ब्लॉग पोस्ट फ़ीचर्ड इमेज या इंस्टाग्राम स्क्वायर फ़ीड के लिए तस्वीर बना रहे हैं तो Square (1:1 - 1024x1024) या Classic Photo (3:2 - 1500x1000) चुनें। इमेज जनरेट करने के बाद यदि आपको उसका फ़ाइल साइज़ और कम करना हो ताकि वेबसाइट तेज़ लोड हो, तो आप हमारे <a href=\"https://isrartoolzone.blogspot.com/p/compress-image-online-reduce-photo-size.html\" target=\"_blank\" rel=\"noopener noreferrer\">Compress Image Online Tool</a> का उपयोग करके बिना गुणवत्ता खराब किए फ़ाइल साइज़ कम कर सकते हैं।","e":"Similarly, if you are creating visuals for blog posts or square social feeds, choose Square (1:1 - 1024x1024) or Classic Photo (3:2 - 1500x1000). After downloading your generated artwork, if you want to shrink the file size further for faster Core Web Vitals on your blog, use our <a href=\"https://isrartoolzone.blogspot.com/p/compress-image-online-reduce-photo-size.html\" target=\"_blank\" rel=\"noopener noreferrer\">Compress Image Online Tool</a> to optimize weight without losing visual sharpness.","u":"اسی طرح اگر آپ بلاگ پوسٹ یا انسٹاگرام فیڈ کے لیے تصویر بنا رہے ہیں تو Square (1:1 - 1024x1024) یا Classic Photo (3:2 - 1500x1000) منتخب کریں۔ تصویر ڈاؤن لوڈ کرنے کے بعد اگر آپ اس کا فائل سائز مزید کم کرنا چاہتے ہیں تاکہ ویب سائٹ تیز کھلے، تو ہمارے <a href=\"https://isrartoolzone.blogspot.com/p/compress-image-online-reduce-photo-size.html\" target=\"_blank\" rel=\"noopener noreferrer\">Compress Image Online Tool</a> سے معیار خراب کیے بغیر سائز کم کر سکتے ہیں۔"},{"r":"<strong>Photorealistic aur Cinematic Style:</strong> Jab aapko real DSLR camera photo jaisa look chahiye — jaise modern office setup, gadget review, travel destination ya realistic portrait — tab Photorealistic ya Cinematic style sabse behtareen result deta hai.","rh":"<strong>Photorealistic और Cinematic स्टाइल:</strong> जब aapko real DSLR camera फ़ोटो jaisa रूप चाहिए — जैसे modern office सेटअप, gadget review, travel destination या रियलिस्टिक पोर्ट्रेट — tab Photorealistic या Cinematic स्टाइल सबसे behtareen रिज़ल्ट देता है.","h":"<strong>Photorealistic और Cinematic स्टाइल:</strong> जब आपको असली DSLR कैमरा फ़ोटो जैसा लुक चाहिए — जैसे आधुनिक ऑफ़िस सेटअप, गैजेट रिव्यू, यात्रा स्थल या रियलिस्टिक पोर्ट्रेट — तब Photorealistic या Cinematic स्टाइल सर्वश्रेष्ठ परिणाम देता है।","e":"<strong>Photorealistic and Cinematic Styles:</strong> Whenever you need a true DSLR camera look — such as modern workspaces, gadget showcases, travel scenes, or lifelike portraits — Photorealistic and Cinematic styles deliver the most authentic results.","u":"<strong>Photorealistic اور Cinematic اسٹائل:</strong> جب آپ کو اصلی کیمرہ فوٹو جیسا منظر چاہیے — جیسے جدید آفس سیٹ اپ، گیجٹ ریویو یا قدرتی مناظر — تو Photorealistic یا Cinematic اسٹائل بہترین نتیجہ دیتا ہے۔"},{"r":"<strong>3D Render aur Octane Render:</strong> Tech blogs, software landing pages, app icons, futuristic gadgets aur isometric illustrations ke liye 3D Render style bahut clean, smooth aur modern depth deta hai.","rh":"<strong>3D रेंडर और Octane रेंडर:</strong> टेक blogs, सॉफ़्टवेयर landing pages, app icons, फ़्यूचरिस्टिक gadgets और isometric illustrations के लिए 3D रेंडर स्टाइल bahut साफ़, स्मूथ और modern गहराई देता है.","h":"<strong>3D Render और Octane Render:</strong> टेक ब्लॉग्स, सॉफ़्टवेयर लैंडिंग पेज, ऐप आइकन, फ्यूचरिस्टिक गैजेट्स और आइसोमेट्रिक इलस्ट्रेशन के लिए 3D Render स्टाइल बहुत साफ़ और आधुनिक गहराई देता है।","e":"<strong>3D Render and Octane Render:</strong> For technology blogs, software landing pages, app icons, futuristic hardware, and isometric diagrams, 3D Render adds smooth depth and modern studio polish.","u":"<strong>3D Render اور Octane Render:</strong> ٹیک بلاگز، سافٹ ویئر لینڈنگ پیجز، ایپ آئیکنز اور جدید گیجٹس کے لیے 3D Render اسٹائل نہایت صاف اور دلکش گہرائی فراہم کرتا ہے۔"},{"r":"<strong>Anime aur Studio Ghibli Style:</strong> Storytelling videos, gaming channels, lo-fi music covers aur creative reels ke liye Anime aur Studio Ghibli style bahut popular, colorful aur eye-catching rehte hain.","rh":"<strong>Anime और Studio Ghibli स्टाइल:</strong> Storytelling videos, gaming channels, lo-fi music covers और क्रिएटिव reels के लिए Anime और Studio Ghibli स्टाइल bahut popular, colorful और आकर्षक rehte हैं.","h":"<strong>Anime और Studio Ghibli स्टाइल:</strong> स्टोरीटेलिंग वीडियो, गेमिंग चैनल, लो-फ़ाई म्यूज़िक कवर और क्रिएटिव रील्स के लिए Anime और Studio Ghibli स्टाइल बहुत लोकप्रिय और आकर्षक रहते हैं।","e":"<strong>Anime and Studio Ghibli Styles:</strong> Storytelling channels, gaming videos, lo-fi music covers, and creative short reels benefit greatly from the expressive colors of Anime and Studio Ghibli styles.","u":"<strong>Anime اور Studio Ghibli اسٹائل:</strong> کہانیوں کی ویڈیوز، گیمنگ چینلز اور تخلیقی ریلز کے لیے Anime اور Studio Ghibli اسٹائل بے حد مقبول اور پرکشش رہتے ہیں۔"},{"r":"<strong>Vibrant Colors aur Neon Glow Effects:</strong> Agar aap chahte hain ki social media feed par scroll karte waqt user ki nazar turant aapki image par ruke, to Vibrant Colors, Cinematic Light ya Neon Glow effect add karke visual punch badha sakte hain.","rh":"<strong>Vibrant रंगों और Neon Glow Effects:</strong> अगर आप चाहते हैं की सोशल मीडिया feed पर scroll करते waqt यूज़र की nazar तुरंत aapki इमेज पर ruke, तो Vibrant रंगों, Cinematic लाइट या Neon Glow इफ़ेक्ट add करके विज़ुअल punch badha सकते हैं.","h":"<strong>Vibrant Colors और Neon Glow इफ़ेक्ट्स:</strong> यदि आप चाहते हैं कि सोशल मीडिया फ़ीड पर स्क्रॉल करते समय यूज़र की नज़र तुरंत आपकी इमेज पर रुके, तो Vibrant Colors, Cinematic Light या Neon Glow इफ़ेक्ट जोड़कर कंट्रास्ट बढ़ा सकते हैं।","e":"<strong>Vibrant Colors and Neon Glow Effects:</strong> When you want viewers to stop scrolling on busy social feeds, adding Vibrant Colors, Cinematic Light, or Neon Glow enhances contrast and visual punch.","u":"<strong>Vibrant Colors اور Neon Glow ایفیکٹس:</strong> سوشل میڈیا فیڈ پر ناظرین کی توجہ فوری حاصل کرنے کے لیے Vibrant Colors یا Neon Glow ایفیکٹ شامل کر کے رنگوں کو مزید نکھارا جا سکتا ہے۔"},{"r":"<strong>Smart Workflow:</strong> Pehle standard settings par 1 image banakar prompt check karein, aur jab result pasand aa jaye tab Quantity 3 ya 4 karke Variations button se multiple options generate karein.","rh":"<strong>स्मार्ट वर्कफ़्लो:</strong> पहले standard सेटिंग्स पर 1 इमेज banakar प्रॉम्प्ट चेक करें, और जब रिज़ल्ट pasand aa जाए tab क्वांटिटी 3 या 4 करके वेरिएशन बटन से कई options जनरेट करें.","h":"<strong>स्मार्ट वर्कफ़्लो:</strong> पहले सामान्य सेटिंग्स पर 1 इमेज बनाकर प्रॉम्प्ट जांचें, और जब परिणाम पसंद आ जाए तब Quantity 3 या 4 करके Variations बटन से कई विकल्प जनरेट करें।","e":"<strong>Smart Workflow:</strong> Test your prompt with 1 image first to verify composition, then switch Quantity to 3 or 4 and click Variations to generate multiple polished options.","u":"<strong>اسمارٹ طریقہ کار:</strong> پہلے 1 تصویر بنا کر پرامپٹ کا نتیجہ دیکھیں، اور جب تصویر پسند آ جائے تو Quantity 3 یا 4 کر کے Variations بٹن سے مزید آپشنز تیار کریں۔"},{"r":"4. High-Quality Prompt Likhne Ke Pro Formulas","rh":"4. High-Quality प्रॉम्प्ट Likhne के प्रो Formulas","h":"4. हाई-क्वालिटी प्रॉम्प्ट लिखने के प्रो फ़ॉर्मूले","e":"4. Pro Formulas for Writing High-Quality Prompts","u":"4. بہترین پرامپٹ لکھنے کے پرو فارمولے"},{"r":"AI image generation mein sabse bada farq aapke likhe hue prompt ki clarity se padta hai. Bahut chhota prompt jaise sirf \"a car\" ya \"a boy\" likhne par general tasveer aati hai, lekin agar aap thoda visual detail add karein to result studio-level banta hai. Ek accha prompt likhne ke liye hamesha 4 cheezon ka formula yaad rakhein: Subject + Environment + Lighting + Quality Tags.","rh":"AI इमेज generation में सबसे bada farq आपके लिखे हुए प्रॉम्प्ट की स्पष्टता से padta है. Bahut chhota प्रॉम्प्ट जैसे sirf \"a car\" या \"a boy\" likhne पर general तस्वीर aati है, लेकिन अगर आप thoda विज़ुअल detail add करें तो रिज़ल्ट studio-level banta है. एक अच्छा प्रॉम्प्ट likhne के लिए हमेशा 4 cheezon का formula याद रखें: विषय + Environment + लाइटिंग + गुणवत्ता Tags.","h":"AI इमेज जनरेशन में सबसे बड़ा अंतर आपके लिखे हुए प्रॉम्प्ट की स्पष्टता से पड़ता है। बहुत छोटा प्रॉम्प्ट जैसे केवल \"a car\" या \"a boy\" लिखने पर सामान्य तस्वीर आती है, लेकिन यदि आप थोड़ा विज़ुअल विवरण जोड़ें तो परिणाम स्टूडियो-स्तरीय बनता है। एक अच्छा प्रॉम्प्ट लिखने के लिए हमेशा 4 चीज़ों का फ़ॉर्मूला याद रखें: Subject + Environment + Lighting + Quality Tags।","e":"The single biggest factor behind breathtaking AI artwork is how clearly you structure your prompt. A vague two-word prompt like \"a car\" produces a generic image, whereas adding descriptive context unlocks studio-level detail. Whenever you write a prompt, follow the four-part formula: Subject + Environment + Lighting + Quality Tags.","u":"AI امیج جنریشن میں سب سے بڑا فرق آپ کے لکھے ہوئے پرامپٹ کی وضاحت سے پڑتا ہے۔ بہت مختصر پرامپٹ جیسے صرف \"a car\" لکھنے سے عام سی تصویر بنتی ہے، لیکن اگر آپ تفصیل شامل کریں تو نتیجہ اسٹوڈیو کے معیار کا بنتا ہے۔ اچھا پرامپٹ لکھنے کے لیے چار حصوں کا فارمولا یاد رکھیں: Subject + Environment + Lighting + Quality Tags۔"},{"r":"Jaise agar aapko ek tech creator ka workspace banana hai, to likhein: \"A modern minimalist desk setup with dual monitors, glowing mechanical keyboard, warm ambient LED lights, cozy night room, ultra sharp focus, 8k resolution\". Aap dekhenge ki AI har chhoti detail ko kitni khoobsurti se render karta hai. Agar aap AI ke saath aur bhi creative experiments aur multi-tool workflows dekhna chahte hain to <a href=\"https://isrartoolzone.blogspot.com/p/ai-creative-suite-free-text-to-image.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Creative Suite Free Tool</a> par bhi zaroor visit karein.","rh":"जैसे अगर aapko एक टेक क्रिएटर का वर्कस्पेस बनाना है, तो लिखें: \"A modern minimalist desk सेटअप with dual monitors, चमकती mechanical keyboard, warm ambient LED lights, आरामदायक night room, ultra शार्प focus, 8k resolution\". आप dekhenge की AI हर chhoti detail को kitni khoobsurti से रेंडर करता है. अगर आप AI के साथ और भी क्रिएटिव experiments और multi-tool workflows dekhna चाहते हैं तो <a href=\"https://isrartoolzone.blogspot.com/p/ai-creative-suite-free-text-to-image.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI क्रिएटिव Suite फ़्री टूल</a> पर भी ज़रूर visit करें.","h":"जैसे यदि आपको एक टेक क्रिएटर का वर्कस्पेस बनाना है, तो लिखें: \"A modern minimalist desk setup with dual monitors, glowing mechanical keyboard, warm ambient LED lights, cozy night room, ultra sharp focus, 8k resolution\"। आप देखेंगे कि AI हर छोटी बारीकी को कितनी खूबसूरती से रेंडर करता है। यदि आप AI के साथ और भी क्रिएटिव प्रयोग और मल्टी-टूल वर्कफ़्लो देखना चाहते हैं तो <a href=\"https://isrartoolzone.blogspot.com/p/ai-creative-suite-free-text-to-image.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Creative Suite Free Tool</a> पर भी ज़रूर जाएं।","e":"For instance, if you want a modern creator desk setup, write: \"A modern minimalist desk setup with dual monitors, glowing mechanical keyboard, warm ambient LED lights, cozy night room, ultra sharp focus, 8k resolution\". You will immediately notice how accurately the AI renders reflections, textures, and depth. If you enjoy exploring multi-tool AI creation workflows, visit our <a href=\"https://isrartoolzone.blogspot.com/p/ai-creative-suite-free-text-to-image.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Creative Suite Free Tool</a> for even more creative flexibility.","u":"مثال کے طور پر اگر آپ ٹیک کریئیٹر کا ورک اسپیس بنانا چاہتے ہیں تو لکھیں: \"A modern minimalist desk setup with dual monitors, glowing mechanical keyboard, warm ambient LED lights, cozy night room, ultra sharp focus, 8k resolution\"۔ مزید تخلیقی AI تجربات کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/ai-creative-suite-free-text-to-image.html\" target=\"_blank\" rel=\"noopener noreferrer\">AI Creative Suite Free Tool</a> بھی ضرور آزمائیں۔"},{"r":"<strong>Main Subject Ko Clear Rakhein:</strong> Tasveer ka main hero kaun hai — koi character, gadget, nature scene ya architecture — use prompt ki shuruat mein hi likhein taaki AI us par sabse zyada focus aur detail lagaye.","rh":"<strong>मुख्य विषय को साफ़ रखें:</strong> तस्वीर का मुख्य hero kaun है — कोई character, gadget, nature scene या architecture — उपयोग प्रॉम्प्ट की शुरुआत में ही लिखें ताकि AI us पर सबसे zyada focus और detail lagaye.","h":"<strong>मुख्य विषय को स्पष्ट रखें:</strong> तस्वीर का मुख्य केंद्र क्या है — कोई पात्र, गैजेट, प्राकृतिक दृश्य या वास्तुकला — उसे प्रॉम्प्ट की शुरुआत में ही लिखें ताकि AI उस पर सबसे अधिक ध्यान और बारीकी लगाए।","e":"<strong>Lead With a Clear Main Subject:</strong> Place the primary focus of your image — whether a character, product, landscape, or building — right at the beginning of the prompt so the AI prioritizes its detail.","u":"<strong>مرکزی موضوع واضح رکھیں:</strong> تصویر کا اصل مرکز کیا ہے — کوئی کردار، گیجٹ، قدرتی منظر یا عمارت — اسے پرامپٹ کے شروع میں لکھیں تاکہ AI اس پر سب سے زیادہ توجہ دے۔"},{"r":"<strong>Background aur Environment Batayein:</strong> Subject kahan khada ya rakha hai, jaise \"rainy cyberpunk street\", \"peaceful mountain lake\" ya \"clean white studio background\" — yeh likhne se tasveer mein depth aur kahani aati hai.","rh":"<strong>बैकग्राउंड और Environment बताएं:</strong> विषय kahan khada या rakha है, जैसे \"rainy cyberpunk street\", \"peaceful mountain lake\" या \"साफ़ white studio बैकग्राउंड\" — यह likhne से तस्वीर में गहराई और kahani aati है.","h":"<strong>बैकग्राउंड और वातावरण बताएं:</strong> विषय कहाँ स्थित है, जैसे \"rainy cyberpunk street\", \"peaceful mountain lake\" या \"clean white studio background\" — यह लिखने से तस्वीर में गहराई और कहानी आती है।","e":"<strong>Describe the Environment and Background:</strong> Specify where the subject is located, such as \"rainy cyberpunk street\", \"peaceful mountain lake\", or \"clean white studio background\", to give the scene depth and context.","u":"<strong>پس منظر اور ماحول بیان کریں:</strong> موضوع کہاں موجود ہے، جیسے \"rainy cyberpunk street\" یا \"peaceful mountain lake\" — اس سے تصویر میں گہرائی اور کہانی پیدا ہوتی ہے۔"},{"r":"<strong>Colors aur Lighting Ka Zikr Karein:</strong> Warm sunset, neon blue and pink, soft morning light ya dramatic shadows jaise shabd tasveer ko flat dikhne se bachate hain aur professional look dete hain.","rh":"<strong>रंगों और लाइटिंग का Zikr करें:</strong> Warm sunset, neon blue and pink, soft morning लाइट या dramatic परछाइयों जैसे shabd तस्वीर को flat dikhne से bachate हैं और प्रोफ़ेशनल रूप dete हैं.","h":"<strong>रंग और लाइटिंग का उल्लेख करें:</strong> Warm sunset, neon blue and pink, soft morning light या dramatic shadows जैसे शब्द तस्वीर को सपाट दिखने से बचाते हैं और प्रोफ़ेशनल लुक देते हैं।","e":"<strong>Include Color Palette and Lighting Cues:</strong> Phrases like warm sunset, neon blue and pink, soft morning light, or dramatic rim lighting prevent flat visuals and add cinematic mood.","u":"<strong>رنگوں اور روشنی کا ذکر کریں:</strong> Warm sunset، neon blue and pink یا soft morning light جیسے الفاظ تصویر کو پروفیشنل شکل دیتے ہیں۔"},{"r":"<strong>Contradictory Words Se Bachein:</strong> Ek hi prompt mein ulte-seedhe conflicting shabd na dalein, jaise ek hi line mein \"oil painting\" aur \"real DSLR photo\" dono likhne se AI confuse ho sakta hai.","rh":"<strong>Contradictory शब्द से Bachein:</strong> एक ही प्रॉम्प्ट में ulte-seedhe conflicting shabd na dalein, जैसे एक ही line में \"oil painting\" और \"real DSLR फ़ोटो\" दोनों likhne से AI confuse हो sakta है.","h":"<strong>विरोधाभासी शब्दों से बचें:</strong> एक ही प्रॉम्प्ट में परस्पर विरोधी शब्द न डालें, जैसे एक ही पंक्ति में \"oil painting\" और \"real DSLR photo\" दोनों लिखने से AI भ्रमित हो सकता है।","e":"<strong>Avoid Contradictory Style Keywords:</strong> Do not mix conflicting instructions in one prompt, such as requesting both \"oil painting\" and \"DSLR photograph\" at the same time, which can confuse the renderer.","u":"<strong>متضاد الفاظ سے بچیں:</strong> ایک ہی پرامپٹ میں متضاد ہدایات نہ دیں، جیسے ایک ہی جملے میں \"oil painting\" اور \"DSLR photo\" دونوں لکھنے سے نتیجہ متاثر ہو سکتا ہے۔"},{"r":"<strong>Example Formula:</strong> [Main Subject] + [Action ya Pose] + [Background Scene] + [Lighting Type] + [Quality Tags jaise sharp focus, highly detailed].","rh":"<strong>Example Formula:</strong> [मुख्य विषय] + [Action या Pose] + [बैकग्राउंड Scene] + [लाइटिंग Type] + [गुणवत्ता Tags जैसे शार्प focus, highly विस्तृत].","h":"<strong>उदाहरण फ़ॉर्मूला:</strong> [मुख्य विषय] + [क्रिया या मुद्रा] + [पृष्ठभूमि दृश्य] + [लाइटिंग प्रकार] + [क्वालिटी टैग्स जैसे sharp focus, highly detailed]।","e":"<strong>Formula Template:</strong> [Main Subject] + [Action or Pose] + [Background Scene] + [Lighting Type] + [Quality Tags such as sharp focus, highly detailed].","u":"<strong>مثالی فارمولا:</strong> [مرکزی موضوع] + [انداز یا حرکت] + [پس منظر] + [روشنی کی قسم] + [معیار کے الفاظ جیسے sharp focus, detailed]۔"},{"r":"5. History Vault, Recovery Trash Bin aur Custom JSON Backup","rh":"5. हिस्ट्री वॉल्ट, Recovery ट्रैश बिन और कस्टम JSON बैकअप","h":"5. हिस्ट्री वॉल्ट, रिकवरी ट्रैश बिन और कस्टम JSON बैकअप","e":"5. History Vault, Recovery Trash Bin, and Custom JSON Backup","u":"5. ہسٹری والٹ، ریکوری بن اور کسٹم JSON بیک اپ"},{"r":"Jab aap rozana kai prompts try karte hain to purane acche prompts aur generated images ko yaad rakhna mushkil hota hai. Isi wajah se is tool mein ek smart History Box diya gaya hai jo aapke har successful generation ko date, time, prompt text aur image link ke saath locally save rakhta hai. History box ke upar diye gaye Search bar se aap koi bhi purana prompt turant keyword likhkar dhoondh sakte hain.","rh":"जब आप रोज़ाना कई प्रॉम्प्ट्स आज़मा करते हैं तो पुराने acche प्रॉम्प्ट्स और जनरेटेड इमेजेस को याद रखना कठिन होता है. इसी कारण से इस टूल में एक स्मार्ट हिस्ट्री बॉक्स diya गया है जो आपके हर successful generation को date, time, प्रॉम्प्ट टेक्स्ट और इमेज link के साथ locally सेव rakhta है. हिस्ट्री बॉक्स के ऊपर दिए गए सर्च बार से आप कोई भी पुराना प्रॉम्प्ट तुरंत कीवर्ड likhkar ढूँढ सकते हैं.","h":"जब आप रोज़ाना कई प्रॉम्प्ट्स आज़माते हैं तो पुराने अच्छे प्रॉम्प्ट्स और जनरेटेड इमेजेस को याद रखना कठिन होता है। इसी कारण इस टूल में एक स्मार्ट हिस्ट्री बॉक्स दिया गया है जो आपके हर सफल जनरेशन को तारीख़, समय, प्रॉम्प्ट टेक्स्ट और इमेज लिंक के साथ लोकली सेव रखता है। हिस्ट्री बॉक्स के ऊपर दिए गए सर्च बार से आप कोई भी पुराना प्रॉम्प्ट तुरंत कीवर्ड लिखकर ढूँढ सकते हैं।","e":"When you experiment with dozens of prompts every week, keeping track of your best prompts and generated images becomes essential. That is why this tool includes a built-in History Vault that automatically saves every successful generation locally along with its date, timestamp, prompt text, and image link. Using the search bar above the history list, you can filter past creations instantly by typing any keyword.","u":"جب آپ روزانہ کئی پرامپٹس آزماتے ہیں تو پرانے اچھے پرامپٹس اور تصاویر کو یاد رکھنا مشکل ہوتا ہے۔ اسی لیے اس ٹول میں ایک اسمارٹ ہسٹری باکس شامل کیا گیا ہے جو آپ کی ہر کامیاب جنریشن کو تاریخ، وقت، پرامپٹ ٹیکسٹ اور امیج لنک کے ساتھ محفوظ رکھتا ہے۔ ہسٹری باکس کے اوپر موجود سرچ بار سے آپ کوئی بھی پرانا پرامپٹ فوری تلاش کر سکتے ہیں۔"},{"r":"Har history card par aapko 4 buttons milte hain: Prompt Copy, Download, Share aur Delete. Agar aap kisi history card par click karte hain to wahi prompt aur image wapas generator mein load ho jati hai. Galti se koi entry delete ho jaye to ghabrane ki zaroorat nahi — upar diye gaye Recovery button se aap 30 din ke andar apni deleted history wapas restore kar sakte hain.","rh":"हर हिस्ट्री कार्ड पर aapko 4 बटन milte हैं: प्रॉम्प्ट कॉपी, डाउनलोड, शेयर और डिलीट. अगर आप किसी हिस्ट्री कार्ड पर क्लिक करते हैं तो वही प्रॉम्प्ट और इमेज वापस generator में लोड हो जाती है. गलती से कोई entry डिलीट हो जाए तो ghabrane की ज़रूरत नहीं — ऊपर दिए गए Recovery बटन से आप 30 din के भीतर apni deleted हिस्ट्री वापस रिस्टोर कर सकते हैं.","h":"प्रत्येक हिस्ट्री कार्ड पर आपको 4 बटन मिलते हैं: Prompt Copy, Download, Share और Delete। यदि आप किसी हिस्ट्री कार्ड पर क्लिक करते हैं तो वही प्रॉम्प्ट और इमेज वापस जनरेटर में लोड हो जाती है। गलती से कोई एंट्री डिलीट हो जाए तो घबराने की ज़रूरत नहीं — ऊपर दिए गए Recovery बटन से आप 30 दिनों के भीतर अपनी डिलीट की गई हिस्ट्री वापस रिस्टोर कर सकते हैं।","e":"Each history card provides four convenient buttons: Prompt Copy, Download, Share, and Delete. Clicking anywhere on a history card reloads that prompt and image right back into the workspace. If you ever delete an item by mistake, you can restore it within 30 days from the Recovery Trash Bin at the top of the page.","u":"ہر ہسٹری کارڈ پر 4 بٹن موجود ہیں: Prompt Copy، Download، Share اور Delete۔ کسی بھی کارڈ پر کلک کرنے سے وہی پرامپٹ اور تصویر واپس جنریٹر میں لوڈ ہو جاتی ہے۔ اگر غلطی سے کوئی ریکارڈ ڈیلیٹ ہو جائے تو اوپر موجود Recovery بٹن سے 30 دن کے اندر واپس بحال کیا جا سکتا ہے۔"},{"r":"<strong>Fast Search aur Filter Facility:</strong> Jab aapki history mein 50 ya 100 prompts jama ho jayein, to search box mein sirf ek shabd likhte hi matching prompts turant filter hokar saamne aa jate hain, aur All Delete se poori list clean ki ja sakti hai.","rh":"<strong>तेज़ सर्च और Filter Facility:</strong> जब aapki हिस्ट्री में 50 या 100 प्रॉम्प्ट्स jama हो jayein, तो सर्च बॉक्स में sirf एक shabd लिखते ही matching प्रॉम्प्ट्स तुरंत filter hokar सामने aa जाते हैं, और All डिलीट से poori list साफ़ की ja sakti है.","h":"<strong>तेज़ सर्च और फ़िल्टर सुविधा:</strong> जब आपकी हिस्ट्री में 50 या 100 प्रॉम्प्ट्स जमा हो जाएं, तो सर्च बॉक्स में केवल एक शब्द लिखते ही मिलते-जुलते प्रॉम्प्ट्स तुरंत फ़िल्टर होकर सामने आ जाते हैं, और All Delete से पूरी सूची साफ़ की जा सकती है।","e":"<strong>Instant Search and Bulk Cleanup:</strong> As your history grows to 50 or 100 entries, typing a single keyword filters matching prompts in real time, while All Delete clears the vault when you want a fresh start.","u":"<strong>تیز سرچ اور فلٹر سہولت:</strong> ہسٹری میں درجنوں پرامپٹس جمع ہونے پر سرچ باکس میں صرف ایک لفظ لکھنے سے متعلقہ ریکارڈ فوری سامنے آ جاتے ہیں، اور All Delete سے پوری فہرست صاف کی جا سکتی ہے۔"},{"r":"<strong>30-Day Recovery Trash Bin:</strong> Delete ki gayi entries seedha gayab hone ke bajaye Recovery Trash Bin mein 30 din tak surakshit rehti hain. Aap ek-ek karke ya \"Restore All\" dabakar sabhi items wapas History mein la sakte hain.","rh":"<strong>30-Day Recovery ट्रैश बिन:</strong> डिलीट की gayi entries सीधा gayab होने के bajaye Recovery ट्रैश बिन में 30 din तक surakshit rehti हैं. आप ek-ek करके या \"रिस्टोर All\" दबाकर sabhi items वापस हिस्ट्री में ला सकते हैं.","h":"<strong>30-दिवसीय रिकवरी ट्रैश बिन:</strong> डिलीट की गई एंट्री सीधे गायब होने के बजाय Recovery Trash Bin में 30 दिनों तक सुरक्षित रहती हैं। आप एक-एक करके या \"Restore All\" दबाकर सभी आइटम वापस हिस्ट्री में ला सकते हैं।","e":"<strong>30-Day Recovery Trash Bin:</strong> Deleted items move safely into the Recovery Trash Bin for 30 days instead of vanishing permanently. You can restore individual items or click \"Restore All\" anytime.","u":"<strong>30 دن کا ریکوری ٹریش بن:</strong> ڈیلیٹ کی گئی انٹریز 30 دن تک Recovery Trash Bin میں محفوظ رہتی ہیں جنہیں آپ ایک ایک کر کے یا \"Restore All\" دبا کر واپس لا سکتے ہیں۔"},{"r":"<strong>Custom File Name JSON Backup:</strong> Upar Backup button dabane par Backup &amp; Restore Manager khulta hai. Yahan aap apni pasand ka custom file name likhkar poori history aur trash bin ko <code>.json</code> file ke roop mein download kar sakte hain.","rh":"<strong>कस्टम फ़ाइल Name JSON बैकअप:</strong> ऊपर बैकअप बटन दबाने पर बैकअप &amp; रिस्टोर Manager khulta है. यहाँ आप apni pasand का कस्टम फ़ाइल name likhkar poori हिस्ट्री और ट्रैश बिन को <code>.json</code> फ़ाइल के roop में डाउनलोड कर सकते हैं.","h":"<strong>कस्टम फ़ाइल नाम JSON बैकअप:</strong> ऊपर Backup बटन दबाने पर Backup &amp; Restore Manager खुलता है। यहाँ आप अपनी पसंद का कस्टम फ़ाइल नाम लिखकर पूरी हिस्ट्री और ट्रैश बिन को <code>.json</code> फ़ाइल के रूप में डाउनलोड कर सकते हैं।","e":"<strong>Custom File Name JSON Backup:</strong> Clicking Backup opens the Backup &amp; Restore Manager, where you can enter your own custom file name and export your complete history and trash bin as a <code>.json</code> file.","u":"<strong>کسٹم فائل نام JSON بیک اپ:</strong> اوپر Backup بٹن دبانے پر Backup &amp; Restore Manager کھلتا ہے جہاں آپ اپنی مرضی کا فائل نام لکھ کر پورا ڈیٹا <code>.json</code> فائل میں محفوظ کر سکتے ہیں۔"},{"r":"<strong>Cross-Device Restore Support:</strong> Agar aap naya phone ya laptop lete hain ya browser cache clear karte hain, to bas \"Import JSON File\" par click karke apni purani backup file upload karein aur saari history turant wapas aa jayegi.","rh":"<strong>Cross-Device रिस्टोर Support:</strong> अगर आप naya फ़ोन या लैपटॉप lete हैं या ब्राउज़र cache साफ़ करते हैं, तो बस \"Import JSON फ़ाइल\" पर क्लिक करके apni पुरानी बैकअप फ़ाइल upload करें और saari हिस्ट्री तुरंत वापस aa jayegi.","h":"<strong>क्रॉस-डिवाइस रिस्टोर सपोर्ट:</strong> यदि आप नया फ़ोन या लैपटॉप लेते हैं या ब्राउज़र कैश साफ़ करते हैं, तो बस \"Import JSON File\" पर क्लिक करके अपनी पुरानी बैकअप फ़ाइल अपलोड करें और सारी हिस्ट्री तुरंत वापस आ जाएगी।","e":"<strong>Cross-Device Restore Capability:</strong> When switching phones or laptops or after clearing browser cache, simply click \"Import JSON File\" to upload your saved backup and restore every entry immediately.","u":"<strong>دوسرے ڈیوائس پر بحالی:</strong> نیا فون یا لیپ ٹاپ لینے یا براؤزر ڈیٹا صاف ہونے کی صورت میں \"Import JSON File\" کے ذریعے پرانی بیک اپ فائل اپ لوڈ کر کے تمام ہسٹری واپس حاصل کریں۔"},{"r":"<strong>Data Safety Advice:</strong> Kyunki history aapke browser ke localStorage mein save hoti hai, isliye har hafte ya bade kaam ke baad ek JSON backup download karke apne phone ya Google Drive mein zaroor rakhein.","rh":"<strong>Data Safety Advice:</strong> Kyunki हिस्ट्री आपके ब्राउज़र के localStorage में सेव होती है, इसलिए हर hafte या bade काम के बाद एक JSON बैकअप डाउनलोड करके अपने फ़ोन या गूगल Drive में ज़रूर रखें.","h":"<strong>डेटा सुरक्षा सलाह:</strong> चूँकि हिस्ट्री आपके ब्राउज़र के localStorage में सेव होती है, इसलिए हर सप्ताह या बड़े काम के बाद एक JSON बैकअप डाउनलोड करके अपने फ़ोन या गूगल ड्राइव में ज़रूर रखें।","e":"<strong>Data Safety Tip:</strong> Because history is stored inside your browser's localStorage, downloading a custom-named JSON backup once a week ensures your creative work is never lost.","u":"<strong>ڈیٹا حفاظت کا مشورہ:</strong> چونکہ ہسٹری آپ کے براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے ہفتہ وار JSON بیک اپ ڈاؤن لوڈ کر کے اپنے فون یا گوگل ڈرائیو میں ضرور رکھیں۔"},{"r":"6. 30 VIP Themes, Dark Mode aur Blogger/YouTube Use Cases","rh":"6. 30 VIP थीम, डार्क मोड और ब्लॉगर/यूट्यूब उपयोग Cases","h":"6. 30 VIP थीम, डार्क मोड और ब्लॉगर/यूट्यूब उपयोग","e":"6. 30 VIP Themes, Dark Mode, and Blogger/YouTube Use Cases","u":"6. 30 VIP تھیمز، ڈارک موڈ اور بلاگر/یوٹیوب استعمال"},{"r":"Is tool ko sirf functional hi nahi balki aankhon ke liye comfortable bhi banaya gaya hai. Header ke neeche diye gaye Theme (1/30) button par click karke aap 30 alag-alag VIP color themes — jaise Electric Indigo, Cyberpunk Neon, Emerald Matrix, Deep Ocean, Golden Sunset aur Moonlight Teal — ke beech switch kar sakte hain. Saath hi Dark Mode On/Off button se aap din aur raat ke hisaab se dark ya light interface chun sakte hain.","rh":"इस टूल को sirf functional ही नहीं बल्कि आँखों के लिए आरामदायक भी banaya गया है. Header के नीचे दिए गए Theme (1/30) बटन पर क्लिक करके आप 30 अलग-अलग VIP कलर थीम — जैसे Electric Indigo, Cyberpunk Neon, Emerald Matrix, Deep Ocean, Golden Sunset और Moonlight Teal — के beech स्विच कर सकते हैं. साथ ही डार्क मोड On/Off बटन से आप din और raat के अनुसार से डार्क या लाइट इंटरफ़ेस chun सकते हैं.","h":"इस टूल को केवल उपयोगी ही नहीं बल्कि आँखों के लिए आरामदायक भी बनाया गया है। हेडर के नीचे दिए गए Theme (1/30) बटन पर क्लिक करके आप 30 अलग-अलग VIP कलर थीम — जैसे Electric Indigo, Cyberpunk Neon, Emerald Matrix, Deep Ocean, Golden Sunset और Moonlight Teal — के बीच स्विच कर सकते हैं। साथ ही Dark Mode On/Off बटन से आप दिन और रात के हिसाब से डार्क या लाइट इंटरफ़ेस चुन सकते हैं।","e":"Long creative sessions are much easier on the eyes when your workspace matches your lighting environment. Clicking the Theme (1/30) button below the header cycles through 30 distinct VIP color themes — including Electric Indigo, Cyberpunk Neon, Emerald Matrix, Deep Ocean, Golden Sunset, and Moonlight Teal — while the Dark Mode toggle lets you switch cleanly between dark and light interfaces.","u":"طویل تخلیقی کام کے دوران آنکھوں کو آرام دینے کے لیے ہیڈر کے نیچے Theme (1/30) بٹن دیا گیا ہے جس سے آپ 30 مختلف VIP کلر تھیمز — جیسے Electric Indigo، Cyberpunk Neon، Emerald Matrix، Deep Ocean اور Moonlight Teal — تبدیل کر سکتے ہیں۔ ساتھ ہی Dark Mode On/Off بٹن سے دن اور رات کے مطابق ڈارک یا لائٹ انٹرفیس منتخب کیا جا سکتا ہے۔"},{"r":"Bloggers, YouTubers aur digital marketers is tool ko apne daily content workflow ka hissa bana sakte hain. YouTube thumbnails ke saath-saath agar aapko video SEO tags ya thumbnail ideas chahiye, to aap hamare <a href=\"https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Thumbnail Downloader Tool</a> aur <a href=\"https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Keyword Generator Tool</a> ka bhi saath mein istemal kar sakte hain.","rh":"Bloggers, YouTubers और डिजिटल marketers इस टूल को अपने daily कंटेंट वर्कफ़्लो का hissa बना सकते हैं. यूट्यूब thumbnails के saath-saath अगर aapko वीडियो SEO tags या थंबनेल ideas चाहिए, तो आप हमारे <a href=\"https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html\" target=\"_blank\" rel=\"noopener noreferrer\">यूट्यूब थंबनेल Downloader टूल</a> और <a href=\"https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html\" target=\"_blank\" rel=\"noopener noreferrer\">फ़्री कीवर्ड Generator टूल</a> का भी साथ में उपयोग कर सकते हैं.","h":"ब्लॉगर्स, यूट्यूबर्स और डिजिटल मार्केटर्स इस टूल को अपने दैनिक कंटेंट वर्कफ़्लो का हिस्सा बना सकते हैं। यूट्यूब थंबनेल के साथ-साथ यदि आपको वीडियो SEO टैग्स या थंबनेल आइडिया चाहिए, तो आप हमारे <a href=\"https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Thumbnail Downloader Tool</a> और <a href=\"https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Keyword Generator Tool</a> का भी साथ में उपयोग कर सकते हैं।","e":"Bloggers, YouTubers, and affiliate marketers can integrate this generator directly into their daily publishing routine. Alongside custom thumbnails, if you need thumbnail extraction or SEO keyword research tools, explore our <a href=\"https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Thumbnail Downloader Tool</a> and <a href=\"https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Keyword Generator Tool</a> on Israr Tool Zone.","u":"بلاگرز، یوٹیوبرز اور ڈیجیٹل مارکیٹرز اس ٹول کو اپنے روزمرہ کے کام میں شامل کر سکتے ہیں۔ یوٹیوب تھمب نیل کے ساتھ ساتھ اگر آپ کو تھمب نیل ڈاؤن لوڈر یا کی ورڈ ریسرچ ٹول چاہیے تو ہمارے <a href=\"https://isrartoolzone.blogspot.com/p/youtube-thumbnail-downloader-download.html\" target=\"_blank\" rel=\"noopener noreferrer\">YouTube Thumbnail Downloader Tool</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/free-keyword-generator-tool-100-working.html\" target=\"_blank\" rel=\"noopener noreferrer\">Free Keyword Generator Tool</a> کا بھی استعمال کریں۔"},{"r":"<strong>Blog Featured Images aur Infographics:</strong> Har article ke liye topic se milti-julti unique featured image banayein taaki Google Discover aur search results mein aapki post zyada clicks paaye aur bounce rate kam ho.","rh":"<strong>ब्लॉग फ़ीचर्ड इमेजेस और Infographics:</strong> हर article के लिए टॉपिक से milti-julti यूनिक फ़ीचर्ड इमेज banayein ताकि गूगल Discover और सर्च results में aapki पोस्ट zyada clicks paaye और bounce rate कम हो.","h":"<strong>ब्लॉग फ़ीचर्ड इमेजेस और इन्फ़ोग्राफ़िक्स:</strong> प्रत्येक लेख के लिए विषय से मिलती-जुलती यूनिक फ़ीचर्ड इमेज बनाएं ताकि Google Discover और सर्च रिज़ल्ट में आपकी पोस्ट को अधिक क्लिक मिलें।","e":"<strong>Blog Featured Images and Visual Breaks:</strong> Create topic-specific featured images for every post to boost click-through rates on Google Discover and organic search results.","u":"<strong>بلاگ فیچرڈ امیجز:</strong> ہر مضمون کے لیے موضوع کے مطابق منفرد تصویر بنائیں تاکہ Google Discover اور سرچ نتائج میں زیادہ کلکس حاصل ہوں۔"},{"r":"<strong>YouTube Thumbnails aur Community Posts:</strong> 16:9 landscape ratio mein dramatic aur vibrant backgrounds generate karke un par apna bold text lagayein aur high-CTR thumbnails taiyar karein.","rh":"<strong>यूट्यूब Thumbnails और Community Posts:</strong> 16:9 लैंडस्केप रेशियो में dramatic और vibrant backgrounds जनरेट करके un पर अपना bold टेक्स्ट lagayein और high-CTR thumbnails तैयार करें.","h":"<strong>यूट्यूब थंबनेल और कम्युनिटी पोस्ट:</strong> 16:9 लैंडस्केप रेशियो में आकर्षक बैकग्राउंड जनरेट करके उन पर अपना बोल्ड टेक्स्ट लगाएं और हाई-CTR थंबनेल तैयार करें।","e":"<strong>YouTube Thumbnails and Community Posts:</strong> Generate dramatic 16:9 backgrounds, overlay bold typography, and produce high-converting thumbnails without stock photo watermarks.","u":"<strong>یوٹیوب تھمب نیلز اور کمیونٹی پوسٹس:</strong> 16:9 سائز میں پرکشش بیک گراؤنڈ بنا کر ان پر اپنا متن شامل کریں اور ہائی CTR تھمب نیل تیار کریں۔"},{"r":"<strong>Social Media aur Affiliate Marketing:</strong> Product showcases, motivational quotes backgrounds aur festival greetings ke liye seconds mein fresh visuals banayein bina kisi designer par depend rahe.","rh":"<strong>सोशल मीडिया और Affiliate Marketing:</strong> Product showcases, motivational quotes backgrounds और festival greetings के लिए सेकंड में नया विज़ुअल्स banayein बिना किसी डिज़ाइनर पर depend रहे.","h":"<strong>सोशल मीडिया और एफ़िलिएट मार्केटिंग:</strong> प्रोडक्ट शोकेस, मोटिवेशनल कोट्स बैकग्राउंड और त्योहारों की शुभकामनाओं के लिए सेकंडों में नए विज़ुअल्स बनाएं।","e":"<strong>Social Media and Affiliate Marketing:</strong> Build product showcase backgrounds, motivational quote cards, and seasonal festival graphics in seconds.","u":"<strong>سوشل میڈیا اور ایفیلی ایٹ مارکیٹنگ:</strong> پروڈکٹ شوکیس، اقوالِ زریں کے بیک گراؤنڈ اور تہواروں کے کارڈز چند سیکنڈ میں تیار کریں۔"},{"r":"<strong>Three-Line Quick Navigation Menu:</strong> Upar left corner mein diye gaye three-line menu button se aap seedha Home, History Vault, Recovery Bin, Backup Manager aur website ke sabhi important pages aur social channels tak pahunch sakte hain.","rh":"<strong>Three-Line त्वरित Navigation Menu:</strong> ऊपर बाईं corner में दिए गए three-line menu बटन से आप सीधा Home, हिस्ट्री वॉल्ट, Recovery बिन, बैकअप Manager और website के sabhi important pages और सोशल channels तक pahunch सकते हैं.","h":"<strong>थ्री-लाइन क्विक नेविगेशन मेनू:</strong> ऊपर बाएं कोने में दिए गए थ्री-लाइन मेनू बटन से आप सीधे Home, History Vault, Recovery Bin, Backup Manager और वेबसाइट के सभी महत्वपूर्ण पेजों व सोशल चैनलों तक पहुँच सकते हैं।","e":"<strong>Three-Line Quick Navigation Drawer:</strong> Tap the top-left three-line menu icon anytime to jump directly to Home, History Vault, Recovery Bin, Backup Manager, policy pages, and official social channels.","u":"<strong>تھری لائن کوئیک مینو:</strong> اوپر بائیں کونے میں موجود تھری لائن مینو بٹن سے آپ براہِ راست Home، History Vault، Recovery Bin، Backup Manager اور تمام اہم صفحات تک پہنچ سکتے ہیں۔"},{"r":"<strong>Creator Tip:</strong> Blog mein image upload karne se pehle uska file name apne target keyword par rakhein aur alt text zaroor add karein taaki Google Image Search se bhi organic traffic aaye.","rh":"<strong>क्रिएटर Tip:</strong> ब्लॉग में इमेज upload karne से पहले uska फ़ाइल name अपने target कीवर्ड पर रखें और alt टेक्स्ट ज़रूर add करें ताकि गूगल इमेज सर्च से भी organic traffic aaye.","h":"<strong>क्रिएटर टिप:</strong> ब्लॉग में इमेज अपलोड करने से पहले उसका फ़ाइल नाम अपने टारगेट कीवर्ड पर रखें और alt text ज़रूर जोड़ें ताकि Google Image Search से भी ऑर्गेनिक ट्रैफ़िक आए।","e":"<strong>SEO Tip:</strong> Before uploading your downloaded AI image to Blogger or WordPress, rename the file using your target keyword and add descriptive alt text to capture extra Google Image Search traffic.","u":"<strong>کریئیٹر ٹپ:</strong> بلاگ پر تصویر اپ لوڈ کرنے سے پہلے فائل کا نام اپنے ٹارگٹ کی ورڈ پر رکھیں اور alt text ضرور شامل کریں۔"},{"r":"7. Common Mistakes Jo Naye Users Karte Hain","rh":"7. Common गलतियाँ जो नए उपयोगकर्ता करते हैं","h":"7. सामान्य गलतियाँ जिनसे बचना चाहिए","e":"7. Common Mistakes to Avoid for Better Results","u":"7. عام غلطیاں جن سے بچنا ضروری ہے"},{"r":"AI image tools use karte waqt kai baar naye users ko manchaha result nahi mil pata kyunki chhoti-chhoti settings par dhyan nahi diya jata. Sabse aam galti hai sirf 1 ya 2 shabdon ka adhoora prompt likhna, jisse AI ko background, lighting aur style khud guess karna padta hai. Dusri galti hai galat aspect ratio chunna — jaise YouTube thumbnail ke liye 1:1 square banana aur baad mein crop karke image ka main hissa kaat dena.","rh":"AI इमेज tools उपयोग करते waqt कई बार नए उपयोगकर्ता को manchaha रिज़ल्ट नहीं मिल pata kyunki chhoti-chhoti सेटिंग्स पर ध्यान नहीं diya जाता. सबसे आम गलती है sirf 1 या 2 शब्दों का adhoora प्रॉम्प्ट likhna, jisse AI को बैकग्राउंड, लाइटिंग और स्टाइल स्वयं guess करना padta है. Dusri गलती है galat आस्पेक्ट रेशियो chunna — जैसे यूट्यूब थंबनेल के लिए 1:1 स्क्वायर बनाना और बाद में crop करके इमेज का मुख्य hissa kaat dena.","h":"AI इमेज टूल्स का उपयोग करते समय कई बार नए उपयोगकर्ताओं को मनचाहा परिणाम नहीं मिल पाता क्योंकि छोटी-छोटी सेटिंग्स पर ध्यान नहीं दिया जाता। सबसे आम गलती केवल 1 या 2 शब्दों का अधूरा प्रॉम्प्ट लिखना है, जिससे AI को बैकग्राउंड, लाइटिंग और स्टाइल स्वयं अनुमान लगाना पड़ता है। दूसरी गलती गलत आस्पेक्ट रेशियो चुनना है — जैसे यूट्यूब थंबनेल के लिए 1:1 स्क्वायर बनाना और बाद में क्रॉप करके मुख्य हिस्सा काट देना।","e":"New users occasionally get average results from AI image generators simply because they overlook a few basic settings. The most common mistake is writing an overly brief 1- or 2-word prompt, forcing the AI to guess the background, lighting, and mood. Another frequent issue is choosing the wrong aspect ratio — such as generating a 1:1 square image for a YouTube thumbnail and later cropping out key elements.","u":"نئے صارفین بعض اوقات چھوٹی سیٹنگز پر توجہ نہ دینے کی وجہ سے متوقع نتیجہ حاصل نہیں کر پاتے۔ سب سے عام غلطی صرف 1 یا 2 الفاظ کا نامکمل پرامپٹ لکھنا ہے جس سے AI کو پس منظر اور روشنی خود فرض کرنی پڑتی ہے۔ دوسری غلطی غلط سائز منتخب کرنا ہے — جیسے یوٹیوب تھمب نیل کے لیے 1:1 مربع تصویر بنانا۔"},{"r":"Teesri badi galti hai apne browser ka data clear karne se pehle History ka JSON backup na lena. Agar aap in chhoti baaton ka dhyan rakhein to aapka har session fast, organized aur productive rahega.","rh":"Teesri badi गलती है अपने ब्राउज़र का data साफ़ karne से पहले हिस्ट्री का JSON बैकअप na लेना. अगर आप in chhoti baaton का ध्यान रखें तो aapka हर session तेज़, organized और productive rahega.","h":"तीसरी बड़ी गलती अपने ब्राउज़र का डेटा साफ़ करने से पहले हिस्ट्री का JSON बैकअप न लेना है। यदि आप इन छोटी बातों का ध्यान रखें तो आपका हर सेशन तेज़, व्यवस्थित और उत्पादक रहेगा।","e":"A third avoidable mistake is clearing browser site data without first exporting a JSON backup of your History Vault. Avoiding these simple pitfalls keeps every session fast, predictable, and productive.","u":"تیسری بڑی غلطی براؤزر ڈیٹا صاف کرنے سے پہلے ہسٹری کا JSON بیک اپ نہ لینا ہے۔ ان چھوٹی باتوں کا خیال رکھنے سے آپ کا ہر تجربہ بہترین رہے گا۔"},{"r":"<strong>Adhoora Prompt Likhnay Se Bachein:</strong> Hamesha subject ke saath kam se kam 2–3 descriptive words jaise lighting, background ya camera angle zaroor jodein taaki output crisp aaye.","rh":"<strong>Adhoora प्रॉम्प्ट Likhnay से Bachein:</strong> हमेशा विषय के साथ कम से कम 2–3 descriptive शब्द जैसे लाइटिंग, बैकग्राउंड या camera angle ज़रूर jodein ताकि output crisp aaye.","h":"<strong>अधूरा प्रॉम्प्ट लिखने से बचें:</strong> हमेशा विषय के साथ कम से कम 2–3 वर्णनात्मक शब्द जैसे लाइटिंग, बैकग्राउंड या कैमरा एंगल ज़रूर जोड़ें ताकि आउटपुट स्पष्ट आए।","e":"<strong>Avoid Overly Short Prompts:</strong> Always pair your main subject with at least 2 to 3 descriptive details covering lighting, background, or camera framing.","u":"<strong>نامکمل پرامپٹ سے بچیں:</strong> موضوع کے ساتھ روشنی، ماحول یا کیمرہ اینگل کے کم از کم 2 سے 3 الفاظ ضرور شامل کریں۔"},{"r":"<strong>Platform Ke Hisaab Se Ratio Chunein:</strong> Shorts/Reels ke liye 9:16, YouTube/Blog banner ke liye 16:9 aur Instagram feed ke liye 1:1 pehle hi select karein taaki baad mein cropping ki zaroorat na pade.","rh":"<strong>प्लेटफ़ॉर्म के अनुसार से रेशियो चुनें:</strong> Shorts/Reels के लिए 9:16, यूट्यूब/ब्लॉग banner के लिए 16:9 और इंस्टाग्राम feed के लिए 1:1 पहले ही चुनें करें ताकि बाद में cropping की ज़रूरत na pade.","h":"<strong>प्लेटफ़ॉर्म के अनुसार रेशियो चुनें:</strong> शॉर्ट्स/रील्स के लिए 9:16, यूट्यूब/ब्लॉग बैनर के लिए 16:9 और इंस्टाग्राम फ़ीड के लिए 1:1 पहले ही चुनें ताकि बाद में क्रॉपिंग की ज़रूरत न पड़े।","e":"<strong>Match Aspect Ratio Before Generating:</strong> Select 9:16 for Shorts/Reels, 16:9 for YouTube/blog banners, and 1:1 for square feeds before clicking Generate.","u":"<strong>پلیٹ فارم کے مطابق سائز چنیں:</strong> شارٹس/ریلز کے لیے 9:16، یوٹیوب/بلاگ کے لیے 16:9 اور انسٹاگرام کے لیے 1:1 پہلے ہی منتخب کریں۔"},{"r":"<strong>Ek Hi Prompt Par Variations Try Karein:</strong> Agar pehli image 80% acchi bani hai to prompt delete karne ke bajaye \"Variations\" button dabayein — naye random seed ke saath aur behtar angle mil sakta hai.","rh":"<strong>एक ही प्रॉम्प्ट पर वेरिएशन आज़मा करें:</strong> अगर पहली इमेज 80% अच्छी bani है तो प्रॉम्प्ट डिलीट karne के bajaye \"वेरिएशन\" बटन दबाएं — नए random seed के साथ और बेहतर angle मिल sakta है.","h":"<strong>एक ही प्रॉम्प्ट पर वेरिएशन आज़माएं:</strong> यदि पहली इमेज 80% अच्छी बनी है तो प्रॉम्प्ट डिलीट करने के बजाय \"Variations\" बटन दबाएं — नए रैंडम सीड के साथ और बेहतर एंगल मिल सकता है।","e":"<strong>Use Variations Instead of Starting Over:</strong> When an image is 80% close to what you want, press Variations to generate fresh random seeds around the same prompt.","u":"<strong>نئے سرے کے بجائے Variations آزمائیں:</strong> اگر پہلی تصویر 80 فیصد درست ہے تو پرامپٹ مٹانے کے بجائے Variations بٹن دبائیں۔"},{"r":"<strong>Regular JSON Backup Save Karein:</strong> Important prompts aur image links ko safe rakhne ke liye Backup page par custom file name daalkar JSON file zaroor export karein.","rh":"<strong>Regular JSON बैकअप सेव करें:</strong> Important प्रॉम्प्ट्स और इमेज links को safe rakhne के लिए बैकअप पेज पर कस्टम फ़ाइल name daalkar JSON फ़ाइल ज़रूर export करें.","h":"<strong>नियमित JSON बैकअप सेव करें:</strong> महत्वपूर्ण प्रॉम्प्ट्स और इमेज लिंक सुरक्षित रखने के लिए Backup पेज पर कस्टम फ़ाइल नाम डालकर JSON फ़ाइल ज़रूर एक्सपोर्ट करें।","e":"<strong>Export Regular JSON Backups:</strong> Save a custom-named JSON backup file after major sessions so your prompts and image URLs stay protected permanently.","u":"<strong>باقاعدہ JSON بیک اپ محفوظ کریں:</strong> اہم پرامپٹس اور لنکس بچانے کے لیے کسٹم نام کے ساتھ JSON بیک اپ فائل ڈاؤن لوڈ کریں۔"},{"r":"<strong>Remember:</strong> Sahi prompt + sahi aspect ratio + 2–3 variations = professional designer-level image sirf kuch seconds mein.","rh":"<strong>Remember:</strong> Sahi प्रॉम्प्ट + sahi आस्पेक्ट रेशियो + 2–3 वेरिएशन = प्रोफ़ेशनल designer-level इमेज sirf कुछ सेकंड में.","h":"<strong>याद रखें:</strong> सही प्रॉम्प्ट + सही आस्पेक्ट रेशियो + 2–3 वेरिएशन = प्रोफ़ेशनल डिज़ाइनर-स्तरीय इमेज केवल कुछ सेकंड में।","e":"<strong>Remember:</strong> Clear prompt + matching aspect ratio + 2–3 variations = designer-grade visuals in seconds.","u":"<strong>یاد رکھیں:</strong> واضح پرامپٹ + درست سائز + 2 سے 3 ویری ایشنز = پروفیشنل معیار کی تصویر چند سیکنڈ میں۔"},{"r":"8. Aksar Puche Jane Wale Sawal (FAQ) aur Final Conclusion","rh":"8. अक्सर पूछे जाने वाले सवाल (FAQ) और अंतिम निष्कर्ष","h":"8. अक्सर पूछे जाने वाले प्रश्न (FAQ) और अंतिम निष्कर्ष","e":"8. Frequently Asked Questions (FAQ) and Final Conclusion","u":"8. اکثر پوچھے جانے والے سوالات (FAQ) اور حتمی نتیجہ"},{"r":"<strong>Kya Israr Tool Zone AI Images Generator bilkul free hai?</strong><br />Haan, yeh tool 100% free hai. Iske liye aapko kisi subscription, login ya API key ki zaroorat nahi hai. Aap jitni chahein utni AI images generate aur download kar sakte hain.","rh":"<strong>क्या Israr टूल Zone AI इमेजेस Generator बिल्कुल फ़्री है?</strong><br />हाँ, यह टूल 100% फ़्री है. इसके लिए aapko किसी सब्सक्रिप्शन, लॉगिन या API की की ज़रूरत नहीं है. आप jitni chahein utni AI इमेजेस जनरेट और डाउनलोड कर सकते हैं.","h":"<strong>क्या Israr Tool Zone AI Images Generator बिल्कुल फ़्री है?</strong><br />हाँ, यह टूल 100% फ़्री है। इसके लिए आपको किसी सब्सक्रिप्शन, लॉगिन या API कुंजी की आवश्यकता नहीं है। आप जितनी चाहें उतनी AI इमेजेस जनरेट और डाउनलोड कर सकते हैं।","e":"<strong>Is Israr Tool Zone AI Images Generator completely free?</strong><br />Yes, this tool is 100% free to use. There are no subscriptions, login walls, or API keys required — you can generate and download unlimited AI images anytime.","u":"<strong>کیا Israr Tool Zone AI Images Generator بالکل مفت ہے؟</strong><br />جی ہاں، یہ ٹول 100% مفت ہے۔ اس کے لیے کسی سبسکرپشن، لاگ ان یا API کی ضرورت نہیں ہے، آپ لامحدود AI تصاویر بنا اور ڈاؤن لوڈ کر سکتے ہیں۔"},{"r":"<strong>Kya main isse bani images ko apne blog aur YouTube videos mein use kar sakta hoon?</strong><br />Bilkul. Yahan generate hone wali images unique hoti hain, jinhe aap apne blog posts, YouTube thumbnails, social media pages aur creative projects mein aasaani se istemal kar sakte hain.","rh":"<strong>क्या मुख्य इससे bani इमेजेस को अपने ब्लॉग और यूट्यूब videos में उपयोग कर sakta hoon?</strong><br />बिल्कुल. यहाँ जनरेट होने वाली इमेजेस यूनिक होती हैं, jinhe आप अपने ब्लॉग posts, यूट्यूब thumbnails, सोशल मीडिया pages और क्रिएटिव projects में आसानी से उपयोग कर सकते हैं.","h":"<strong>क्या मैं इससे बनी इमेजेस को अपने ब्लॉग और यूट्यूब वीडियो में उपयोग कर सकता हूँ?</strong><br />बिल्कुल। यहाँ जनरेट होने वाली इमेजेस यूनिक होती हैं, जिन्हें आप अपने ब्लॉग पोस्ट, यूट्यूब थंबनेल, सोशल मीडिया पेज और रचनात्मक प्रोजेक्ट्स में आसानी से इस्तेमाल कर सकते हैं।","e":"<strong>Can I use generated images on my blog and YouTube channel?</strong><br />Yes. Every image is freshly generated from your prompt, making it ideal for blog featured images, YouTube thumbnails, social media posts, and digital creative projects.","u":"<strong>کیا میں اس سے بنی تصاویر اپنے بلاگ اور یوٹیوب ویڈیوز میں استعمال کر سکتا ہوں؟</strong><br />بالکل۔ یہاں بننے والی تمام تصاویر منفرد ہوتی ہیں جنہیں آپ اپنے بلاگ، یوٹیوب تھمب نیلز اور سوشل میڈیا پوسٹس میں بلا جھجک استعمال کر سکتے ہیں۔"},{"r":"<strong>Israr Tool Zone AI Images Generator</strong> har us creator ke liye banaya gaya hai jo bina kisi technical jhanjhat aur bina paise kharch kiye high-quality AI visuals banana chahta hai. Fast text-to-image generation, multiple art styles, effects, aspect ratios, 30 VIP themes, Dark/Light mode, searchable History Vault, 30-day Recovery Bin aur custom filename JSON Backup — yeh saare features milkar ise ek complete aur reliable creative studio banate hain. Aaj hi apna pehla prompt likhein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> ke saath apni creativity ko nayi udaan dein. Israr Tool Zone © 2024-2026.","rh":"<strong>Israr टूल Zone AI इमेजेस Generator</strong> हर us क्रिएटर के लिए banaya गया है जो बिना किसी technical झंझट और बिना paise kharch kiye high-quality AI विज़ुअल्स बनाना chahta है. तेज़ टेक्स्ट-टू-इमेज generation, कई आर्ट styles, effects, आस्पेक्ट ratios, 30 VIP थीम, डार्क/लाइट मोड, searchable हिस्ट्री वॉल्ट, 30-day Recovery बिन और कस्टम filename JSON बैकअप — यह सारे फ़ीचर्स milkar ise एक complete और reliable क्रिएटिव studio banate हैं. आज ही अपना pehla प्रॉम्प्ट लिखें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के साथ apni creativity को नई udaan दें. Israr टूल Zone © 2024-2026.","h":"<strong>Israr Tool Zone AI Images Generator</strong> हर उस क्रिएटर के लिए बनाया गया है जो बिना किसी तकनीकी झंझट और बिना पैसे खर्च किए हाई-क्वालिटी AI विज़ुअल्स बनाना चाहता है। तेज़ टेक्स्ट-टू-इमेज जनरेशन, विभिन्न आर्ट स्टाइल, इफ़ेक्ट्स, आस्पेक्ट रेशियो, 30 VIP थीम, डार्क/लाइट मोड, सर्चेबल हिस्ट्री वॉल्ट, 30-दिवसीय रिकवरी बिन और कस्टम फ़ाइल नाम JSON बैकअप — ये सभी फ़ीचर्स मिलकर इसे एक संपूर्ण क्रिएटिव स्टूडियो बनाते हैं। आज ही अपना पहला प्रॉम्प्ट लिखें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के साथ अपनी रचनात्मकता को नई उड़ान दें। Israr Tool Zone © 2024-2026।","e":"<strong>Israr Tool Zone AI Images Generator</strong> is built for creators who want fast, high-quality AI visuals without technical complexity or recurring fees. With instant text-to-image rendering, versatile styles and effects, multiple aspect ratios, 30 VIP themes, Dark/Light mode, searchable History Vault, 30-day Recovery Bin, and custom-filename JSON Backup, it delivers a complete browser-based creative studio. Start typing your first prompt above and explore more free creator utilities at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Israr Tool Zone © 2024-2026.","u":"<strong>Israr Tool Zone AI Images Generator</strong> ہر اس تخلیق کار کے لیے بہترین حل ہے جو بغیر کسی تکنیکی پیچیدگی اور بغیر خرچ کے اعلیٰ معیار کی AI تصاویر بنانا چاہتا ہے۔ تیز رفتار ٹیکسٹ ٹو امیج انجن، متعدد آرٹ اسٹائلز، ایفیکٹس، 30 VIP تھیمز، ڈارک/لائٹ موڈ، سرچ ایبل ہسٹری والٹ، 30 دن کا ریکوری بن اور کسٹم فائل نام JSON بیک اپ اسے ایک مکمل اسٹوڈیو بناتے ہیں۔ آج ہی اپنا پہلا پرامپٹ لکھیں اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے ساتھ اپنی تخلیقی صلاحیتوں کو نئی بلندیوں پر لے جائیں۔ Israr Tool Zone © 2024-2026۔"},{"r":"<strong>Kya meri history aur prompts kisi external server par save hote hain?</strong> Nahi, aapki saari prompt history aur backup data aapke apne browser ke localStorage mein safe rehta hai. Koi bhi private data bahar store nahi hota.","rh":"<strong>क्या meri हिस्ट्री और प्रॉम्प्ट्स किसी external server पर सेव hote हैं?</strong> नहीं, aapki saari प्रॉम्प्ट हिस्ट्री और बैकअप data आपके अपने ब्राउज़र के localStorage में safe रहता है. कोई भी private data bahar store नहीं होता.","h":"<strong>क्या मेरी हिस्ट्री और प्रॉम्प्ट्स किसी बाहरी सर्वर पर सेव होते हैं?</strong> नहीं, आपकी सारी प्रॉम्प्ट हिस्ट्री और बैकअप डेटा आपके अपने ब्राउज़र के localStorage में सुरक्षित रहता है। कोई भी निजी डेटा बाहर स्टोर नहीं होता।","e":"<strong>Are my prompts and history stored on an external server?</strong> No. Your entire prompt history and backup records remain privately inside your own browser's localStorage.","u":"<strong>کیا میری ہسٹری اور پرامپٹس کسی بیرونی سرور پر محفوظ ہوتے ہیں؟</strong> نہیں، آپ کی تمام ہسٹری اور بیک اپ ڈیٹا آپ کے اپنے براؤزر کے localStorage میں محفوظ رہتا ہے۔"},{"r":"<strong>Dark Mode off karne par kya theme colors badalte hain?</strong> Jab Dark Mode Off hota hai to clean light interface active ho jata hai jisme text aur footer copyright bilkul saaf dikhte hain. Dark Mode On karte hi aapki chuni hui VIP theme wapas apply ho jati hai.","rh":"<strong>डार्क मोड off karne पर क्या theme रंगों badalte हैं?</strong> जब डार्क मोड Off होता है तो साफ़ लाइट इंटरफ़ेस active हो जाता है jisme टेक्स्ट और footer copyright बिल्कुल saaf dikhte हैं. डार्क मोड On करते ही aapki chuni hui VIP theme वापस apply हो जाती है.","h":"<strong>डार्क मोड ऑफ़ करने पर क्या थीम के रंग बदलते हैं?</strong> जब डार्क मोड ऑफ़ होता है तो क्लीन लाइट इंटरफ़ेस सक्रिय हो जाता है जिसमें टेक्स्ट और फ़ुटर कॉपीराइट बिल्कुल साफ़ दिखते हैं। डार्क मोड ऑन करते ही आपकी चुनी हुई VIP थीम वापस लागू हो जाती है।","e":"<strong>What happens when Dark Mode is turned off?</strong> Turning Dark Mode off switches the interface to a crisp light mode where all text and footer copyright notices remain clearly readable; turning it back on restores your selected VIP theme.","u":"<strong>ڈارک موڈ آف کرنے پر کیا رنگ تبدیل ہوتے ہیں؟</strong> ڈارک موڈ آف کرنے پر صاف لائٹ انٹرفیس فعال ہو جاتا ہے جس میں تمام تحریر اور کاپی رائٹ واضح نظر آتے ہیں، اور آن کرتے ہی آپ کی VIP تھیم واپس آ جاتی ہے۔"},{"r":"<strong>Ek baar mein kitni images generate ho sakti hain?</strong> Quantity dropdown se aap ek click mein 1 se 4 images tak generate kar sakte hain aur har image ko alag-alag download kar sakte hain.","rh":"<strong>एक बार में kitni इमेजेस जनरेट हो sakti हैं?</strong> क्वांटिटी ड्रॉपडाउन से आप एक क्लिक में 1 से 4 इमेजेस तक जनरेट कर सकते हैं और हर इमेज को अलग-अलग डाउनलोड कर सकते हैं.","h":"<strong>एक बार में कितनी इमेजेस जनरेट हो सकती हैं?</strong> Quantity ड्रॉपडाउन से आप एक क्लिक में 1 से 4 इमेजेस तक जनरेट कर सकते हैं और प्रत्येक इमेज को अलग-अलग डाउनलोड कर सकते हैं।","e":"<strong>How many images can I generate at once?</strong> You can generate between 1 and 4 images in a single batch using the Quantity selector and download each image individually.","u":"<strong>ایک وقت میں کتنی تصاویر بن سکتی ہیں؟</strong> Quantity مینو سے آپ ایک کلک میں 1 سے 4 تصاویر بنا سکتے ہیں اور ہر تصویر الگ ڈاؤن لوڈ کر سکتے ہیں۔"},{"r":"<strong>Backup file ka naam kaise badlein?</strong> Upar Backup button par click karein, wahan diye gaye input box mein apna pasandida naam likhein aur \"Save JSON Backup\" button daba dein.","rh":"<strong>बैकअप फ़ाइल का naam कैसे badlein?</strong> ऊपर बैकअप बटन पर क्लिक करें, wahan दिए गए इनपुट बॉक्स में अपना पसंदीदा naam लिखें और \"सेव JSON बैकअप\" बटन दबा दें.","h":"<strong>बैकअप फ़ाइल का नाम कैसे बदलें?</strong> ऊपर Backup बटन पर क्लिक करें, वहाँ दिए गए इनपुट बॉक्स में अपना पसंदीदा नाम लिखें और \"Save JSON Backup\" बटन दबा दें।","e":"<strong>How do I customize my backup file name?</strong> Click the Backup button in the top bar, type your preferred file name into the input box, and click \"Save JSON Backup\".","u":"<strong>بیک اپ فائل کا نام کیسے تبدیل کریں؟</strong> اوپر Backup بٹن پر کلک کریں، ان پٹ باکس میں اپنا پسندیدہ نام لکھیں اور \"Save JSON Backup\" دبائیں۔"},{"r":"<strong>Quick Help:</strong> Agar aapke paas kisi naye feature ka sujhav hai ya kisi tool mein madad chahiye, to footer ya three-line menu mein diye gaye Contact Us page ke zariye humein zaroor batayein.","rh":"<strong>त्वरित Help:</strong> अगर आपके paas किसी नए फ़ीचर का sujhav है या किसी टूल में madad चाहिए, तो footer या three-line menu में दिए गए Contact Us पेज के zariye humein ज़रूर बताएं.","h":"<strong>त्वरित सहायता:</strong> यदि आपके पास किसी नए फ़ीचर का सुझाव है या किसी टूल में मदद चाहिए, तो फ़ुटर या थ्री-लाइन मेनू में दिए गए Contact Us पेज के माध्यम से हमें ज़रूर बताएं।","e":"<strong>Need Help?</strong> If you have a feature suggestion or need assistance with any tool, reach out anytime via the Contact Us link in the footer or three-line menu.","u":"<strong>فوری مدد:</strong> اگر آپ کے پاس کسی نئے فیچر کی تجویز ہے یا کسی ٹول میں مدد درکار ہے تو فوٹر یا مینو میں موجود Contact Us صفحے کے ذریعے رابطہ کریں۔"}];
  function getKey(id) {
    if (id === "roman_hindi") return "rh";
    if (id === "only_hindi" || id === "hi") return "h";
    if (id === "en") return "e";
    if (id === "ur") return "u";
    return "r";
  }
  function applyLang(id) {
    var l = LANGS.find(function(x) { return x.id === id; }) || LANGS[0];
    var k = getKey(l.id);
    var body = document.getElementById("vgArticleBody");
    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    if (body && ITEMS.length) {
      body.setAttribute("dir", l.dir);
      var nodes = body.querySelectorAll("p, h3, li, blockquote");
      for (var i = 0; i < nodes.length && i < ITEMS.length; i++) {
        var val = ITEMS[i][k] || ITEMS[i].r;
        if (typeof val === "string") nodes[i].innerHTML = val;
      }
    }
    if (title) { title.textContent = l.title; title.setAttribute("dir", l.dir); }
    if (btn) btn.textContent = l.name;
    document.querySelectorAll(".vg-lang-item").forEach(function(el) {
      el.classList.toggle("active", el.getAttribute("data-id") === l.id);
    });
  }
  function initLang() {
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    var dd = document.getElementById("vgLangDd");
    if (!list || !btn) return;
    list.innerHTML = "";
    LANGS.forEach(function(l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "vg-lang-item";
      b.setAttribute("data-id", l.id);
      b.textContent = l.name;
      b.style.cssText = "display:block;width:100%;padding:8px 10px;border:none;border-radius:6px;background:transparent;color:var(--text);font-size:12px;font-weight:700;text-align:left;cursor:pointer;";
      b.onclick = function(e) {
        e.preventDefault(); e.stopPropagation();
        applyLang(l.id);
        closeLangDd();
      };
      list.appendChild(b);
    });
    function closeLangDd() {
      list.classList.remove("open");
      list.style.display = "none";
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }
    function openLangDd() {
      list.classList.add("open");
      list.style.display = "block";
      btn.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
    btn.onclick = function(e) {
      e.preventDefault(); e.stopPropagation();
      if (list.classList.contains("open") || list.style.display === "block") closeLangDd();
      else openLangDd();
    };
    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) closeLangDd();
    });
    applyLang("roman");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLang);
  else initLang();
})();

/* MOBILE & BROWSER BACK BUTTON HANDLER -> RETURNS TO HOME PAGE FIRST */
(function() {
  var vgTrapActive = false;
  var vgHandlingPop = false;

  function ensureHomeHistoryEntry() {
    try {
      if (!vgTrapActive) {
        history.pushState({ vgHomePage: 1 }, "", window.location.href);
        vgTrapActive = true;
      }
    } catch (e) {}
  }

  function isSubViewOpen() {
    var sub = document.getElementById("subPageView");
    var drawer = document.getElementById("vg-drawer");
    var subVisible = !!(sub && sub.style && sub.style.display && sub.style.display !== "none");
    var drawerVisible = !!(drawer && drawer.classList && drawer.classList.contains("open"));
    return subVisible || drawerVisible;
  }

  function goToHomePageCleanly() {
    vgHandlingPop = true;
    var sub = document.getElementById("subPageView");
    if (sub && sub.style.display && sub.style.display !== "none") {
      sub.style.display = "none";
      if (typeof window.renderHistoryList === "function") window.renderHistoryList();
    }
    var drawer = document.getElementById("vg-drawer");
    var overlay = document.getElementById("vg-overlay");
    var menuToggle = document.getElementById("vg-menu-toggle");
    if (drawer) drawer.classList.remove("open");
    if (overlay) overlay.classList.remove("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    try {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      window.scrollTo(0, 0);
    }
    setTimeout(function() { vgHandlingPop = false; }, 120);
  }

  window.addEventListener("load", function() {
    setTimeout(ensureHomeHistoryEntry, 250);
  });

  window.addEventListener("popstate", function() {
    if (vgHandlingPop) return;
    if (isSubViewOpen()) {
      goToHomePageCleanly();
      try {
        history.pushState({ vgHomePage: 1 }, "", window.location.href);
        vgTrapActive = true;
      } catch (e) {}
      return;
    }
    try {
      if (window.scrollY > 30) {
        goToHomePageCleanly();
        history.pushState({ vgHomePage: 1 }, "", window.location.href);
        vgTrapActive = true;
      }
    } catch (e) {}
  });
})();

/* DIRECT EVENT BINDINGS FOR ALL CONTROLS */
(function() {
  function wireControls() {
    var bindings = [
      ["vip-theme-btn", function() { if (typeof window.applyVipThemeMain === "function") window.applyVipThemeMain(); }],
      ["darkModeToggleBtn", function() { if (typeof window.toggleDarkMode === "function") window.toggleDarkMode(); }],
      ["vip-recovery-btn", function() { if (typeof window.openRecoveryFullPage === "function") window.openRecoveryFullPage(); }],
      ["vip-backup-btn", function() { if (typeof window.openBackupFullPage === "function") window.openBackupFullPage(); }],
      ["inspireBtn", function() { if (typeof window.inspirePrompt === "function") window.inspirePrompt(); }],
      ["clearPromptBtn", function() { if (typeof window.clearPrompt === "function") window.clearPrompt(); }],
      ["undoPromptBtn", function() { if (typeof window.undoPrompt === "function") window.undoPrompt(); }],
      ["copyPromptBtn", function() { if (typeof window.copyPrompt === "function") window.copyPrompt(); }],
      ["pastePromptBtn", function() { if (typeof window.pastePrompt === "function") window.pastePrompt(); }],
      ["topicPromptBtn", function() { if (typeof window.generateTopicPrompt === "function") window.generateTopicPrompt(); }],
      ["generateBtn", function() { if (typeof window.handleGenerateClick === "function") window.handleGenerateClick("generateBtn"); }],
      ["changeBtn", function() { if (typeof window.handleGenerateClick === "function") window.handleGenerateClick("changeBtn"); }],
      ["vgHistoryAllDelBtn", function() { if (typeof window.clearAllHistory === "function") window.clearAllHistory(); }]
    ];
    bindings.forEach(function(pair) {
      var el = document.getElementById(pair[0]);
      if (el && !el.dataset.boundClick) {
        el.dataset.boundClick = "1";
        el.addEventListener("click", function(e) {
          e.preventDefault();
          pair[1]();
        });
      }
    });

    ["promptInput", "categorySelect", "artStyleSelect", "effectsSelect", "shapeSelect", "imageFormatSelect", "imageCountSelect"].forEach(function(id) {
      var el = document.getElementById(id);
      if (el && !el.dataset.boundSave) {
        el.dataset.boundSave = "1";
        el.addEventListener(el.tagName === "SELECT" ? "change" : "input", function() {
          if (typeof window.saveToolState === "function") window.saveToolState();
        });
      }
    });

    var hSearch = document.getElementById("vgHistorySearchInput");
    if (hSearch && !hSearch.dataset.boundHSearch) {
      hSearch.dataset.boundHSearch = "1";
      hSearch.addEventListener("input", function() {
        if (typeof window.renderHistoryList === "function") window.renderHistoryList();
      });
    }
  }

  function bootAll() {
    wireControls();
    if (typeof window.loadToolState === "function") window.loadToolState();
    if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
  window.addEventListener("load", bootAll);
})();

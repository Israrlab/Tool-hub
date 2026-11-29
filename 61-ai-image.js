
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
    openRecoveryFullPage();
  });
  var mBak = document.getElementById("vg-menu-backup");
  if (mBak) mBak.addEventListener("click", function(e) {
    e.preventDefault();
    closeDrawer();
    openBackupFullPage();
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
    localStorage.setItem("bst_dark_mode", darkOn);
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

/* AI IMAGES GENERATOR CORE LOGIC & HISTORY + RECOVERY + CUSTOM FILENAME BACKUP */
var historyLogs = JSON.parse(localStorage.getItem("israr_aiimg_history") || "[]");
var trashBin = JSON.parse(localStorage.getItem("israr_aiimg_trash") || "[]");
var lastClearedPrompt = "";

function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

function cleanExpiredTrash() {
  var thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
  var now = Date.now();
  trashBin = trashBin.filter(function(item) { return (now - (item.deletedAt || now)) < thirtyDaysMs; });
  localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
}
cleanExpiredTrash();

function saveToolState() {
  var state = {
    prompt: document.getElementById("promptInput").value,
    category: document.getElementById("categorySelect").value,
    style: document.getElementById("artStyleSelect").value,
    effect: document.getElementById("effectsSelect").value,
    shape: document.getElementById("shapeSelect").value,
    format: document.getElementById("imageFormatSelect").value,
    count: document.getElementById("imageCountSelect").value
  };
  localStorage.setItem("israr_aiimg_tool_state", JSON.stringify(state));
}

function loadToolState() {
  try {
    var saved = localStorage.getItem("israr_aiimg_tool_state");
    if (saved) {
      var s = JSON.parse(saved);
      if (s.prompt !== undefined) document.getElementById("promptInput").value = s.prompt;
      if (s.category !== undefined) document.getElementById("categorySelect").value = s.category;
      if (s.style !== undefined) document.getElementById("artStyleSelect").value = s.style;
      if (s.effect !== undefined) document.getElementById("effectsSelect").value = s.effect;
      if (s.shape !== undefined) document.getElementById("shapeSelect").value = s.shape;
      if (s.format !== undefined) document.getElementById("imageFormatSelect").value = s.format;
      if (s.count !== undefined) document.getElementById("imageCountSelect").value = s.count;
    }
  } catch (e) {}
}

function clearPrompt() {
  var input = document.getElementById("promptInput");
  if (input.value) lastClearedPrompt = input.value;
  input.value = "";
  document.getElementById("undoPromptBtn").disabled = false;
  saveToolState();
}

function undoPrompt() {
  if (lastClearedPrompt) {
    document.getElementById("promptInput").value = lastClearedPrompt;
    lastClearedPrompt = "";
    document.getElementById("undoPromptBtn").disabled = true;
    saveToolState();
  }
}

async function copyPrompt() {
  var text = document.getElementById("promptInput").value;
  if (!text) { alert("Koi prompt nahi likha hai!"); return; }
  try {
    await navigator.clipboard.writeText(text);
    alert("Prompt copy ho gaya!");
  } catch (e) { alert("Copy karne mein dikkat aayi."); }
}

async function pastePrompt() {
  try {
    var text = await navigator.clipboard.readText();
    document.getElementById("promptInput").value = text;
    saveToolState();
  } catch (e) { alert("Paste karne mein dikkat aayi."); }
}

function inspirePrompt() {
  var ideas = [
    "A celestial fox with fur made of nebulae, glowing stars, ultra detailed",
    "An ancient library inside a giant glowing tree, golden sunbeams, fantasy art",
    "A futuristic cyberpunk city floating on clouds at sunset, neon reflections",
    "An astronaut playing a grand piano on Mars with Earth visible in sky",
    "A majestic dragon made of crystal and ice sleeping on a snowy mountain peak"
  ];
  document.getElementById("promptInput").value = ideas[Math.floor(Math.random() * ideas.length)];
  saveToolState();
}

function generateTopicPrompt() {
  var topic = document.getElementById("categorySelect").value;
  var templates = [
    "Cinematic professional photograph of a modern " + topic + " setup, clean aesthetic, studio lighting, hyperrealistic, 8k",
    "A dynamic concept art of a scene with " + topic + ", vibrant colors, dramatic lighting, masterpiece",
    "A minimalist 3D render of objects related to " + topic + ", pastel colors, soft shadows, isometric view",
    "An epic wide-angle shot of a futuristic " + topic + ", ultra detailed, unreal engine 5 style"
  ];
  document.getElementById("promptInput").value = templates[Math.floor(Math.random() * templates.length)];
  saveToolState();
}

function loadImageWithFallback(urls) {
  return new Promise(function(resolve, reject) {
    var idx = 0;
    function tryNext() {
      if (idx >= urls.length) {
        reject(new Error("All image endpoints failed"));
        return;
      }
      var currentUrl = urls[idx++];
      var img = new Image();
      img.onload = function() { resolve(currentUrl); };
      img.onerror = function() { tryNext(); };
      img.src = currentUrl;
    }
    tryNext();
  });
}

var vgGenCountInterval = null;

async function handleGenerateClick(clickedBtnId) {
  var prompt = document.getElementById("promptInput").value.trim();
  var style = document.getElementById("artStyleSelect").value;
  var effect = document.getElementById("effectsSelect").value;
  var shape = document.getElementById("shapeSelect").value;
  var format = document.getElementById("imageFormatSelect").value;
  var count = parseInt(document.getElementById("imageCountSelect").value, 10) || 1;
  var errorContainer = document.getElementById("errorMessageContainer");
  var imageGrid = document.getElementById("image-grid");

  errorContainer.innerHTML = "";
  if (!prompt) {
    errorContainer.innerHTML = '<div style="color:var(--red); font-size:11.5px; font-weight:700; background:rgba(255,83,100,0.12); padding:8px 10px; border-radius:8px; margin-bottom:10px;">⚠️ Kripya pehle prompt likhein.</div>';
    return;
  }

  var parts = shape.split("x");
  var width = parts[0];
  var height = parts[1];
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
      pct += (pct < 60 ? 3 : (pct < 85 ? 2 : 1));
      if (pct > 98) pct = 98;
      if (numEl) numEl.textContent = String(pct);
    }
  }, 90);

  imageGrid.innerHTML = "";
  var generatedUrls = [];

  for (var i = 0; i < count; i++) {
    var card = document.createElement("div");
    card.className = "image-card";
    card.innerHTML = '<div class="image-placeholder"><div class="spinner"></div><p class="progress-text">Generating Image ' + (i + 1) + '...</p></div>';
    imageGrid.appendChild(card);

    var seed = Math.floor(Math.random() * 1e9);
    var fullPrompt = prompt + style + effect;
    var enc = encodeURIComponent(fullPrompt);
    var candidateUrls = [
      "https://image.pollinations.ai/prompt/" + enc + "?width=" + width + "&height=" + height + "&seed=" + seed + "&nologo=true",
      "https://pollinations.ai/p/" + enc + "?width=" + width + "&height=" + height + "&seed=" + seed + "&nologo=true"
    ];

    try {
      var workingUrl = await loadImageWithFallback(candidateUrls);
      generatedUrls.push(workingUrl);
      var safeName = (prompt.substring(0, 20).replace(/[^a-zA-Z0-9_-]/g, "_") || "ai_image") + "." + format;
      card.innerHTML =
        '<img src="' + workingUrl + '" alt="' + escapeHtml(prompt) + '">' +
        '<div class="image-overlay">' +
          '<button type="button" class="download-btn-overlay" data-url="' + escapeHtml(workingUrl) + '" data-fn="' + escapeHtml(safeName) + '" onclick="downloadImage(this.dataset.url, this.dataset.fn)" title="Download Image"><i class="fas fa-download"></i></button>' +
        '</div>';
    } catch (e) {
      card.innerHTML = '<div class="image-placeholder"><p style="color:var(--red); font-size:11px; text-align:center;">Network busy. Click Generate again.</p></div>';
    }
  }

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
  }, 180);

  if (generatedUrls.length > 0) {
    saveHistory(prompt, generatedUrls[0], width + "x" + height);
  }
}

async function downloadImage(url, filename) {
  try {
    var res = await fetch(url);
    var blob = await res.blob();
    var link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename || "israr_ai_image.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (e) {
    window.open(url, "_blank");
  }
}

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
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
  }
  localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
  renderHistoryList();
}

function renderHistoryList() {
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
}

function loadHistoryIntoGenerator(index) {
  var item = historyLogs[index];
  if (!item) return;
  document.getElementById("promptInput").value = item.prompt;
  var imageGrid = document.getElementById("image-grid");
  imageGrid.innerHTML =
    '<div class="image-card">' +
      '<img src="' + item.imageUrl + '" alt="' + escapeHtml(item.prompt) + '">' +
      '<div class="image-overlay">' +
        '<button type="button" class="download-btn-overlay" data-url="' + escapeHtml(item.imageUrl) + '" onclick="downloadImage(this.dataset.url, \'ai_image.png\')" title="Download Image"><i class="fas fa-download"></i></button>' +
      '</div>' +
    '</div>';
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function copyHistoryPrompt(index) {
  navigator.clipboard.writeText(historyLogs[index].prompt).then(function() { alert("Prompt Copied!"); });
}

function getDynamicWebsiteDomainUrl() {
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
  try {
    var can = document.querySelector('link[rel="canonical"]');
    if (can && can.href && can.href.indexOf("http") === 0) candidates.push(can.href);
  } catch (e) {}

  for (var i = 0; i < candidates.length; i++) {
    var raw = candidates[i];
    if (!raw || raw.indexOf("srcdoc") !== -1) continue;
    try {
      var u = new URL(raw);
      if (u.origin && u.origin !== "null" && u.protocol.indexOf("http") === 0) {
        return u.origin + (u.pathname && u.pathname !== "/" ? u.pathname : "");
      }
    } catch (e) {}
  }
  return "https://isrartoolzone.blogspot.com";
}

function imageElementToFile(imageUrl, fileName) {
  return new Promise(function(resolve) {
    fetch(imageUrl, { mode: "cors" })
      .then(function(res) {
        if (!res || !res.ok) throw new Error("fetch failed");
        return res.blob();
      })
      .then(function(blob) {
        var mime = blob.type || "image/png";
        resolve(new File([blob], fileName, { type: mime }));
      })
      .catch(function() {
        try {
          var img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = function() {
            try {
              var c = document.createElement("canvas");
              c.width = img.naturalWidth || 1024;
              c.height = img.naturalHeight || 1024;
              var ctx = c.getContext("2d");
              ctx.drawImage(img, 0, 0);
              c.toBlob(function(b) {
                if (b) resolve(new File([b], fileName, { type: "image/png" }));
                else resolve(null);
              }, "image/png");
            } catch (err) {
              resolve(null);
            }
          };
          img.onerror = function() { resolve(null); };
          img.src = imageUrl;
        } catch (e2) {
          resolve(null);
        }
      });
  });
}

async function shareHistoryImage(index) {
  var item = historyLogs[index];
  if (!item) return;

  var siteUrl = getDynamicWebsiteDomainUrl();
  var siteDomain = siteUrl;
  try { siteDomain = new URL(siteUrl).hostname || siteUrl; } catch (e) {}

  var shareText =
    "Prompt: " + item.prompt + "\n\n" +
    "Website (" + siteDomain + "): " + siteUrl;

  if (navigator.share) {
    try {
      var imgFile = await imageElementToFile(item.imageUrl, "ai-image-" + (historyLogs.length - index) + ".png");
      if (imgFile && navigator.canShare && navigator.canShare({ files: [imgFile] })) {
        await navigator.share({
          title: "AI Image - " + siteDomain,
          text: shareText,
          files: [imgFile]
        });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }

    try {
      await navigator.share({
        title: "AI Image - " + siteDomain,
        text: shareText + "\nImage: " + item.imageUrl,
        url: siteUrl
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  var fallbackText = shareText + "\nImage: " + item.imageUrl;
  try {
    await navigator.clipboard.writeText(fallbackText);
    alert("Full Image link, Prompt & Website (" + siteDomain + ") copied!");
  } catch (e2) {
    alert(fallbackText);
  }
}

function deleteHistoryItem(index) {
  var removed = historyLogs.splice(index, 1)[0];
  if (removed) {
    removed.deletedAt = Date.now();
    trashBin.unshift(removed);
    localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
  }
  renderHistoryList();
}

function clearAllHistory() {
  if (!historyLogs.length) return;
  if (confirm("Kya aap sabhi history items ko delete karna chahte hain?")) {
    historyLogs.forEach(function(item) { item.deletedAt = Date.now(); trashBin.unshift(item); });
    historyLogs = [];
    localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    renderHistoryList();
  }
}

/* RECOVERY TRASH BIN FULL PAGE */
function openRecoveryFullPage() {
  var subPage = document.getElementById("subPageView");
  var actBox = document.getElementById("subPageActionButtons");
  document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Trash Bin (30 Days)';
  actBox.className = "sec-actions israr-lab-recovery-actions";
  actBox.innerHTML =
    '<button type="button" class="sec-btn" onclick="closeSubFullPage()">← Back</button>' +
    '<button type="button" class="sec-btn" onclick="restoreAllTrashItems()">↻ Restore All</button>' +
    '<button type="button" class="sec-btn danger" onclick="emptyTrash()">✕ Delete All</button>';
  renderTrashListInFullPage();
  subPage.style.display = "flex";
}

function closeSubFullPage() {
  document.getElementById("subPageView").style.display = "none";
  renderHistoryList();
}

function renderTrashListInFullPage() {
  var container = document.getElementById("subPageContentBody");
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

function copyTrashPrompt(index) {
  navigator.clipboard.writeText(trashBin[index].prompt).then(function() { alert("Prompt Copied!"); });
}
function restoreTrashItem(index) {
  var restored = trashBin.splice(index, 1)[0];
  delete restored.deletedAt;
  historyLogs.unshift(restored);
  localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
  localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
  renderTrashListInFullPage();
  alert("Item successfully restore ho gaya!");
}
function permanentDeleteTrashItem(index) {
  if (confirm("Kya aap ise hamesha ke liye delete karna chahte hain?")) {
    trashBin.splice(index, 1);
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    renderTrashListInFullPage();
  }
}
function restoreAllTrashItems() {
  if (!trashBin.length) { alert("Recovery bin khali hai."); return; }
  trashBin.forEach(function(item) { delete item.deletedAt; historyLogs.unshift(item); });
  trashBin = [];
  localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
  localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
  renderTrashListInFullPage();
  alert("Sabhi items restore ho gaye!");
}
function emptyTrash() {
  if (confirm("Kya aap trash ko poori tarah khali karna chahte hain?")) {
    trashBin = [];
    localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
    renderTrashListInFullPage();
  }
}

/* CUSTOM FILE NAME JSON BACKUP & RESTORE */
function getDefaultBackupFilename() {
  var d = new Date();
  var yyyy = d.getFullYear();
  var mm = String(d.getMonth() + 1).padStart(2, "0");
  var dd = String(d.getDate()).padStart(2, "0");
  return "israr-ai-images-history-" + yyyy + "-" + mm + "-" + dd;
}

function sanitizeBackupFilename(name) {
  var clean = String(name || "").trim().replace(/\.json$/i, "");
  clean = clean.replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (!clean) clean = getDefaultBackupFilename();
  return clean + ".json";
}

function openBackupFullPage() {
  var subPage = document.getElementById("subPageView");
  var actBox = document.getElementById("subPageActionButtons");
  actBox.className = "sec-actions";
  document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
  actBox.innerHTML = '<button type="button" class="sec-btn" style="width:auto; padding:0 14px;" onclick="closeSubFullPage()">← Back</button>';
  var defaultName = getDefaultBackupFilename();
  document.getElementById("subPageContentBody").innerHTML =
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
  subPage.style.display = "flex";
}

function exportJsonBackup() {
  var inp = document.getElementById("vgBackupFileNameInput");
  var fileName = sanitizeBackupFilename(inp ? inp.value : getDefaultBackupFilename());
  var backupData = {
    app: "Israr Tool Zone AI Images Generator",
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
}

function importJsonBackup(event) {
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
      localStorage.setItem("israr_aiimg_history", JSON.stringify(historyLogs));
      localStorage.setItem("israr_aiimg_trash", JSON.stringify(trashBin));
      renderHistoryList();
      closeSubFullPage();
      alert("Backup successfully restore ho gaya!");
    } catch (err) {
      alert("Invalid JSON backup file!");
    }
  };
  reader.readAsText(file);
}

/* ARTICLE LANGUAGE SWITCHER (NO BENGALI, FIXED HINDI + ROMAN BHASHA, HINDI ROMAN, URDU, ENGLISH) */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman Bhasha" },
    { id: "hi", name: "Hindi" },
    { id: "hindi_roman", name: "Hindi Roman" },
    { id: "ur", name: "Urdu" },
    { id: "en", name: "English" }
  ];

  var DEFAULT_LANG_ID = "roman";
  var originalTitle = "";
  var originalNodesHtml = [];
  var cacheByLang = {};
  var activeRequestToken = 0;

  function snapshotOriginalRoman() {
    var titleEl = document.getElementById("vgArticleTitle");
    if (titleEl && !originalTitle) {
      originalTitle = (titleEl.textContent || titleEl.innerText || "").trim();
    }
    var container = document.getElementById("vgRomanArticleContent");
    if (!container) return [];
    var targets = container.querySelectorAll("p, h3, li, blockquote");
    if (originalNodesHtml.length === 0) {
      targets.forEach(function(el) {
        originalNodesHtml.push({
          el: el,
          rawHtml: el.innerHTML
        });
      });
    } else {
      targets.forEach(function(el, i) {
        if (originalNodesHtml[i]) {
          originalNodesHtml[i].el = el;
        }
      });
    }
    return originalNodesHtml;
  }

  function hasDevanagari(str) {
    var s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 0x0900 && c <= 0x097F) return true;
    }
    return false;
  }

  function hasArabicScript(str) {
    var s = String(str || "");
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 0x0600 && c <= 0x06FF) return true;
    }
    return false;
  }

  function fetchJsonTimeout(url, ms) {
    return new Promise(function(resolve) {
      var done = false;
      var timer = setTimeout(function() {
        if (!done) {
          done = true;
          resolve(null);
        }
      }, ms || 3000);

      fetch(url)
        .then(function(r) {
          if (!r.ok) throw new Error("http");
          return r.json();
        })
        .then(function(d) {
          if (!done) {
            done = true;
            clearTimeout(timer);
            resolve(d);
          }
        })
        .catch(function() {
          if (!done) {
            done = true;
            clearTimeout(timer);
            resolve(null);
          }
        });
    });
  }

  function parseGtx(d) {
    if (Array.isArray(d) && Array.isArray(d[0])) {
      return d[0].map(function(seg) { return seg && seg[0] ? seg[0] : ""; }).join("").trim();
    }
    return "";
  }

  async function gtxCall(q, sl, tl) {
    var encQ = encodeURIComponent(q);
    var d1 = await fetchJsonTimeout("https://translate.googleapis.com/translate_a/single?client=gtx&sl=" + sl + "&tl=" + tl + "&dt=t&q=" + encQ, 2800);
    var r1 = parseGtx(d1);
    if (r1) return r1;

    var d2 = await fetchJsonTimeout("https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=" + sl + "&tl=" + tl + "&q=" + encQ, 2800);
    if (Array.isArray(d2)) {
      if (typeof d2[0] === "string") return d2[0].trim();
      if (Array.isArray(d2[0]) && typeof d2[0][0] === "string") return d2[0][0].trim();
    }
    return "";
  }

  async function myMemoryCall(q, sl, tl) {
    var d = await fetchJsonTimeout("https://api.mymemory.translated.net/get?q=" + encodeURIComponent(q.slice(0, 420)) + "&langpair=" + sl + "|" + tl, 2800);
    if (d && d.responseData && d.responseData.translatedText) {
      var t = String(d.responseData.translatedText).trim();
      if (t && t.toUpperCase().indexOf("MYMEMORY WARNING") === -1) return t;
    }
    return "";
  }

  async function translateToHindiComplete(q) {
    var t1 = await gtxCall(q, "auto", "hi");
    if (t1 && hasDevanagari(t1)) return t1;

    var t2 = await gtxCall(q, "hi", "hi");
    if (t2 && hasDevanagari(t2)) return t2;

    var t3 = await myMemoryCall(q, "en", "hi");
    if (t3 && hasDevanagari(t3)) return t3;

    var t4 = await myMemoryCall(q, "hi", "hi");
    if (t4 && hasDevanagari(t4)) return t4;

    return t1 || t2 || t3 || t4 || q;
  }

  async function translateChunkByLang(chunk, langId) {
    var clean = String(chunk || "").trim();
    if (!clean) return "";

    if (langId === "roman") {
      return clean;
    }

    if (langId === "hi") {
      return await translateToHindiComplete(clean);
    }

    if (langId === "hindi_roman") {
      return await translateToHindiComplete(clean);
    }

    if (langId === "ur") {
      var u1 = await gtxCall(clean, "auto", "ur");
      if (u1 && hasArabicScript(u1)) return u1;
      var u2 = await myMemoryCall(clean, "en", "ur");
      return u2 || u1 || clean;
    }

    if (langId === "en") {
      var e1 = await gtxCall(clean, "auto", "en");
      if (e1) return e1;
      var e2 = await myMemoryCall(clean, "hi", "en");
      return e2 || clean;
    }

    return clean;
  }

  function splitByWords(text, maxLen) {
    var s = String(text || "").trim();
    if (!s) return [];
    if (s.length <= maxLen) return [s];
    var words = s.split(/\s+/);
    var out = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (!cur) {
        cur = w;
      } else if ((cur.length + 1 + w.length) <= maxLen) {
        cur += " " + w;
      } else {
        out.push(cur);
        cur = w;
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  async function translateFullPlain(plainText, langId) {
    var clean = String(plainText || "").trim();
    if (!clean || langId === "roman") return clean;
    var parts = splitByWords(clean, 280);
    var results = await Promise.all(parts.map(function(p) {
      return translateChunkByLang(p, langId);
    }));
    return results.map(function(val, idx) { return val || parts[idx]; }).join(" ").replace(/\s+/g, " ").trim();
  }

  async function buildTranslatedHtml(rawHtml, langId) {
    if (langId === "roman") return rawHtml;

    var temp = document.createElement("div");
    temp.innerHTML = rawHtml;
    var anchors = Array.prototype.slice.call(temp.querySelectorAll("a"));
    var linksMeta = anchors.map(function(a) {
      return {
        href: a.getAttribute("href") || "#",
        target: a.getAttribute("target") || "_blank",
        rel: a.getAttribute("rel") || "noopener noreferrer",
        label: (a.textContent || "").trim()
      };
    });

    var noLink = document.createElement("div");
    noLink.innerHTML = rawHtml;
    noLink.querySelectorAll("a").forEach(function(a) {
      var sp = document.createElement("span");
      sp.textContent = " ";
      a.parentNode.replaceChild(sp, a);
    });
    var mainText = (noLink.textContent || noLink.innerText || "").replace(/\s+/g, " ").trim();

    var pair = await Promise.all([
      translateFullPlain(mainText, langId),
      Promise.all(linksMeta.map(function(m) {
        return translateFullPlain(m.label, langId).then(function(tLbl) {
          return {
            href: m.href,
            target: m.target,
            rel: m.rel,
            label: tLbl || m.label
          };
        });
      }))
    ]);

    var outMain = pair[0] || mainText;
    var outLinks = pair[1] || [];
    if (!outLinks.length) return outMain;

    var linkTags = outLinks.map(function(lk) {
      return ' <a href="' + lk.href.replace(/"/g, "&quot;") + '" target="' + lk.target + '" rel="' + lk.rel + '">' + lk.label + '</a>';
    }).join("");

    return outMain + linkTags;
  }

  function setStatusBar(msg) {
    var el = document.getElementById("vgArticleLangStatus");
    var guide = document.getElementById("vgDetailedGuide");
    if (!el && guide) {
      el = document.createElement("div");
      el.id = "vgArticleLangStatus";
      el.style.cssText = "font-size:11.5px;font-weight:700;color:var(--orange-light,#ffb347);margin:0 0 10px 0;";
      var hr = guide.querySelector("hr");
      if (hr && hr.parentNode) hr.parentNode.insertBefore(el, hr.nextSibling);
    }
    if (el) {
      el.textContent = msg || "";
      el.style.display = msg ? "block" : "none";
    }
  }

  function showRomanDefault(langObj) {
    snapshotOriginalRoman();
    var titleEl = document.getElementById("vgArticleTitle");
    if (titleEl && originalTitle) {
      titleEl.textContent = originalTitle;
      titleEl.setAttribute("dir", "ltr");
    }
    originalNodesHtml.forEach(function(item) {
      if (item.el) item.el.innerHTML = item.rawHtml;
    });
    var container = document.getElementById("vgRomanArticleContent");
    if (container) {
      container.setAttribute("dir", "ltr");
      container.setAttribute("data-active-lang", langObj.id);
    }
    setStatusBar("");
  }

  async function applyLang(id) {
    var langObj = LANGS.find(function(l) { return l.id === id; }) || LANGS.find(function(l) { return l.id === DEFAULT_LANG_ID; }) || LANGS[0];
    var btn = document.getElementById("vgLangBtn");
    if (btn) btn.textContent = langObj.name;

    try { localStorage.setItem("aiimg_article_lang", langObj.id); } catch (e) {}

    document.querySelectorAll(".vg-lang-item").forEach(function(item) {
      item.classList.toggle("active", item.getAttribute("data-id") === langObj.id);
    });

    var nodes = snapshotOriginalRoman();
    if (langObj.id === "roman") {
      activeRequestToken++;
      showRomanDefault(langObj);
      return;
    }

    var token = ++activeRequestToken;
    var container = document.getElementById("vgRomanArticleContent");
    var titleEl = document.getElementById("vgArticleTitle");
    var isRtl = (langObj.id === "ur");
    if (container) {
      container.setAttribute("dir", isRtl ? "rtl" : "ltr");
      container.setAttribute("data-active-lang", langObj.id);
    }
    if (titleEl) {
      titleEl.setAttribute("dir", isRtl ? "rtl" : "ltr");
    }

    if (cacheByLang[langObj.id]) {
      var cached = cacheByLang[langObj.id];
      if (titleEl && cached.title) titleEl.textContent = cached.title;
      nodes.forEach(function(item, idx) {
        if (item.el && cached.items[idx] !== undefined) {
          item.el.innerHTML = cached.items[idx];
        }
      });
      setStatusBar("");
      return;
    }

    setStatusBar("Switching article language to " + langObj.name + "...");

    var tTitle = await translateFullPlain(originalTitle, langObj.id);
    if (token !== activeRequestToken) return;
    if (titleEl && tTitle) titleEl.textContent = tTitle;

    var translatedItems = new Array(nodes.length);
    var batchSize = 5;
    for (var i = 0; i < nodes.length; i += batchSize) {
      if (token !== activeRequestToken) return;
      var slice = nodes.slice(i, i + batchSize);
      var batchRes = await Promise.all(slice.map(function(entry) {
        return buildTranslatedHtml(entry.rawHtml, langObj.id);
      }));
      if (token !== activeRequestToken) return;
      batchRes.forEach(function(htmlOut, offset) {
        var idx = i + offset;
        translatedItems[idx] = htmlOut;
        if (nodes[idx] && nodes[idx].el) {
          nodes[idx].el.innerHTML = htmlOut;
        }
      });
    }

    if (token === activeRequestToken) {
      cacheByLang[langObj.id] = {
        title: tTitle || originalTitle,
        items: translatedItems
      };
      setStatusBar("");
    }
  }

  window.switchArticleLanguage = applyLang;

  function closeList() {
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    if (list) list.classList.remove("open");
    if (btn) { btn.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
  }

  function initLangDropdown() {
    snapshotOriginalRoman();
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

    try { localStorage.setItem("aiimg_article_lang", DEFAULT_LANG_ID); } catch (e) {}
    applyLang(DEFAULT_LANG_ID);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangDropdown);
  } else {
    initLangDropdown();
  }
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
      if (typeof renderHistoryList === "function") renderHistoryList();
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

window.addEventListener("load", function() {
  loadToolState();
  renderHistoryList();
});

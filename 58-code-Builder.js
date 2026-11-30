(function() {
  var toolTitle = "Israr Tool Zone Code Builder PRO – Free AI Code Generator";
  var toolDesc = "Israr Tool Zone Code Builder PRO ek free online AI code builder aur live preview tool hai jo HTML, CSS aur JS code banane mein madad karta hai. - www.technoisrar.in";
  var toolIcon = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYYXIGxEo5Gsw3pKki1DvLF3qN0uynhFLbX5JIQzeDhV_yiRl3zIvpBXxVzOGUdxbBA4z1abYh5_p83FS3QdMtt8DkAJLsYaqbSQ0pvumTCWllYyykHkm90kgDu2DaZ6oidXUanwV4_MjYZXQsx5YoUt8oQV3tq3dvIc7n3Z7iAt1CzYeyVeZzTQCH6RU/s500/106966.jpg";
  var toolKeywords = "Israr Tool Zone Code Builder PRO, AI code builder, HTML CSS JS generator, live code preview, free web tool";

  document.title = toolTitle;

  function setMeta(name, content, isProperty) {
    var attr = isProperty ? 'property' : 'name';
    var el = document.querySelector('meta['+attr+'="'+name+'"]');
    if(!el){ el = document.createElement('meta'); el.setAttribute(attr, name); document.head.appendChild(el); }
    el.setAttribute('content', content);
  }
  setMeta('description', toolDesc, false);
  setMeta('keywords', toolKeywords, false);
  setMeta('author', 'Israr Tool Zone', false);
  setMeta('og:title', toolTitle, true);
  setMeta('og:description', toolDesc, true);
  setMeta('og:image', toolIcon, true);
  setMeta('og:site_name', 'Israr Tool Zone', true);
  setMeta('twitter:title', toolTitle, false);
  setMeta('twitter:description', toolDesc, false);
  setMeta('twitter:image', toolIcon, false);

  function setFavicon() {
    try {
      var head = document.head;
      head.querySelectorAll("link[rel*='icon'], link[rel='apple-touch-icon']").forEach(function(e){ e.remove(); });
      ["16","32","48","96","180","192","512"].forEach(function(s){
        var l = document.createElement('link');
        l.rel = (s=="180" ? "apple-touch-icon" : "icon");
        l.href = toolIcon.replace("/s500/", "/s"+s+"/");
        l.setAttribute("sizes", s+"x"+s);
        head.appendChild(l);
      });
    } catch(e){}
  }
  setFavicon();
  setTimeout(setFavicon, 1000);
})();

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
      if (s.category !== undefined && document.getElementById("categorySelect")) {
        var catEl = document.getElementById("categorySelect");
        if (Array.from(catEl.options).some(function(o){ return o.value === s.category; })) {
          catEl.value = s.category;
        } else {
          catEl.value = "Button";
        }
      }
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
  var sel = document.getElementById("categorySelect");
  var input = document.getElementById("promptInput");
  var triggerText = document.getElementById("vgCatTriggerText");
  var chosenCat = "0001 Age Calculator";
  if (sel && sel.options && sel.options.length > 0) {
    var rIdx = Math.floor(Math.random() * sel.options.length);
    sel.selectedIndex = rIdx;
    chosenCat = sel.options[rIdx].value;
    if (triggerText) triggerText.textContent = chosenCat;
  }
  var templates = [
    "Create a modern, responsive " + chosenCat + " component with clean CSS animation and interactive JavaScript.",
    "Build a VIP " + chosenCat + " UI design with smooth transitions, custom styling, and live interactive controls.",
    "Design a standalone " + chosenCat + " widget using pure HTML, CSS, and JavaScript ready for Blogger and web pages.",
    "Generate a sleek " + chosenCat + " with custom colors, responsive layout, and working interactive behavior."
  ];
  if (input) {
    input.value = templates[Math.floor(Math.random() * templates.length)];
  }
  window.saveToolState();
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
    return "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEh_5HyhvY8O1F7C6XxPh-m5gPFgsfXdqe-a3teJmwyziSfbsNqdjjqwSSu266HQqrMigfhujX6YtKKpRG4Br9XBV_xygfh4XYjF7lXTf-2ZAVxE6cKkQRbyk4Qpz3wErAVNlur5rXRLE5YzJBP2SQ1VXCF8NrkdPS7QKgyNAojl7jxPQ3hhg9d00WZxByo/s1672/106964.jpg";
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
  return "israr-ai-images-history-" + yyyy + "-" + mm + "-" + dd;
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

window.redoPrompt = function() {
  var input = document.getElementById("promptInput");
  var redoBtn = document.getElementById("redoPromptBtn");
  if (!input || !lastClearedPrompt) return;
  input.value = lastClearedPrompt;
  lastClearedPrompt = "";
  if (redoBtn) redoBtn.disabled = true;
  window.saveToolState();
};

window.generateTopicPrompt = function() {
  var catSel = document.getElementById("categorySelect");
  var topic = catSel ? catSel.value : "Stylish Button";
  var input = document.getElementById("promptInput");
  if (input) {
    input.value = "Create a responsive, modern " + topic + " component with clean CSS styles, hover effect, and working JavaScript.";
    window.saveToolState();
  }
};

window.copyGeneratedCode = function() {
  var box = document.getElementById("codeEditorBox");
  var txt = box ? box.textContent : "";
  if (!txt) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(function() { alert("Code copy ho gaya!"); }).catch(function() { alert("Code copied!"); });
  }
};

window.switchResultTab = function(mode) {
  var edBox = document.getElementById("codeEditorBox");
  var pvBox = document.getElementById("codePreviewBox");
  var edBtn = document.getElementById("editorTabBtn");
  var pvBtn = document.getElementById("previewTabBtn");
  if (mode === "preview") {
    if (edBox) edBox.style.display = "none";
    if (pvBox) {
      pvBox.style.display = "block";
      var raw = edBox ? edBox.textContent : "";
      pvBox.innerHTML = raw || "<p>No preview available.</p>";
    }
    if (edBtn) edBtn.style.borderColor = "var(--border)";
    if (pvBtn) pvBtn.style.borderColor = "var(--accent, var(--orange))";
  } else {
    if (pvBox) pvBox.style.display = "none";
    if (edBox) edBox.style.display = "block";
    if (pvBtn) pvBtn.style.borderColor = "var(--border)";
    if (edBtn) edBtn.style.borderColor = "var(--accent, var(--orange))";
  }
};

function syncPreviewWithEditor(codeStr) {
  var pvBox = document.getElementById("codePreviewBox");
  if (!pvBox) return;
  var cleanHtml = String(codeStr || "").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  pvBox.innerHTML = cleanHtml || "<p style=\"padding:14px;color:#333;\">Preview ready.</p>";
}

var vgVariantCounter = {};

/* Design FX toggles — VIP / Animation / Shadow / Glow */
var vgFxState = { vip: true, anim: true, shadow: true, glow: true, td: true, inner: true, border: true, angle: true };

function getFxState() {
  return {
    vip: !!vgFxState.vip,
    anim: !!vgFxState.anim,
    shadow: !!vgFxState.shadow,
    glow: !!vgFxState.glow,
    td: !!vgFxState.td,
    inner: !!vgFxState.inner,
    border: !!vgFxState.border,
    angle: !!vgFxState.angle
  };
}

function initFxToggles() {
  var map = {
    togVipBtn: "vip",
    togAnimBtn: "anim",
    togShadowBtn: "shadow",
    togGlowBtn: "glow",
    tog3dBtn: "td",
    togInnerAnimBtn: "inner",
    togBorderBtn: "border",
    togAngleBtn: "angle"
  };
  Object.keys(map).forEach(function(id) {
    var btn = document.getElementById(id);
    if (!btn || btn.dataset.boundFx) return;
    btn.dataset.boundFx = "1";
    var key = map[id];
    btn.classList.toggle("active", !!vgFxState[key]);
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      vgFxState[key] = !vgFxState[key];
      btn.classList.toggle("active", !!vgFxState[key]);
      try {
        localStorage.setItem("vg_fx_state", JSON.stringify(vgFxState));
      } catch (err) {}
    });
  });
  try {
    var saved = localStorage.getItem("vg_fx_state");
    if (saved) {
      var parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        ["vip", "anim", "shadow", "glow", "td", "inner", "border", "angle"].forEach(function(k) {
          if (typeof parsed[k] === "boolean") vgFxState[k] = parsed[k];
        });
        Object.keys(map).forEach(function(id) {
          var b = document.getElementById(id);
          if (b) b.classList.toggle("active", !!vgFxState[map[id]]);
        });
      }
    }
  } catch (err) {}
}

function resolveMatchingCategoryFromPrompt(promptText, fallbackCat) {
  // When user types a category name in textarea → auto-select that dropdown item.
  // Prefer longer / more specific matches (e.g. "Neon Button" over plain "Button").
  var p = String(promptText || "").trim().toLowerCase();
  var sel = document.getElementById("categorySelect");
  var trig = document.getElementById("vgCatTriggerText");
  var current = fallbackCat || (sel && sel.value) || "0001 Age Calculator";

  if (!p || !sel || !sel.options || sel.options.length === 0) {
    return current;
  }

  var opts = Array.from(sel.options);

  // 1. Exact full value match
  for (var i = 0; i < opts.length; i++) {
    if (opts[i].value.toLowerCase() === p) {
      sel.selectedIndex = i;
      if (trig) trig.textContent = opts[i].value;
      return opts[i].value;
    }
  }

  // 2. Match by category name (without number prefix) — longest match wins
  var best = null;
  var bestScore = 0;
  for (var j = 0; j < opts.length; j++) {
    var name = opts[j].value.replace(/^\d+\s+/, "").toLowerCase();
    if (name.length < 3) continue;
    if (p.indexOf(name) !== -1) {
      var score = name.length;
      if (score > bestScore) {
        bestScore = score;
        best = opts[j];
      }
    }
  }
  if (best && bestScore >= 5) {
    sel.value = best.value;
    if (trig) trig.textContent = best.value;
    return best.value;
  }

  // 3. Keyword / partial match helpers (for short typed words like "emi", "bmi", "neon", "login")
  var keywords = [
    ["age calculator", "age calculator"], ["loan", "loan calculator"], ["emi", "emi calculator"],
    ["sip", "sip calculator"], ["compound", "compound interest"], ["simple interest", "simple interest"],
    ["gst", "gst calculator"], ["discount", "discount calculator"], ["profit", "profit and loss"],
    ["percentage", "percentage calculator"], ["scientific", "scientific calculator"],
    ["bmi", "bmi calculator"], ["calorie", "calorie calculator"], ["bmr", "bmr calculator"],
    ["pregnancy", "pregnancy"], ["ovulation", "ovulation"], ["unit converter", "unit converter"],
    ["currency", "currency converter"], ["fuel", "fuel cost"], ["mileage", "mileage"],
    ["electricity", "electricity bill"], ["tip calculator", "tip calculator"], ["gpa", "gpa"],
    ["neon button", "neon button"], ["glow button", "glow button"], ["primary button", "primary button"],
    ["outline button", "outline button"], ["ghost button", "ghost button"], ["pill button", "pill button"],
    ["glass button", "glass button"], ["3d button", "3d button"], ["fab", "floating action"],
    ["loading button", "loading button"], ["reset button", "reset button"], ["submit button", "submit button"],
    ["split screen login", "split screen login"], ["glassmorphism login", "glassmorphism login"],
    ["otp login", "otp login"], ["phone number login", "phone number login"], ["saas login", "modern saas"],
    ["minimal login", "minimal login"], ["dark mode login", "dark mode login"],
    ["single-line contact", "single-line"], ["inline contact", "inline contact"],
    ["modal contact", "modal contact"], ["drawer contact", "drawer contact"],
    ["html viewer", "html code viewer"], ["live html", "live html preview"],
    ["login", "login"], ["contact", "contact"], ["button", "button"]
  ];
  for (var k = 0; k < keywords.length; k++) {
    if (p.indexOf(keywords[k][0]) !== -1) {
      for (var m = 0; m < opts.length; m++) {
        var ov = opts[m].value.toLowerCase();
        if (ov.indexOf(keywords[k][1]) !== -1) {
          sel.value = opts[m].value;
          if (trig) trig.textContent = opts[m].value;
          return opts[m].value;
        }
      }
    }
  }

  // 4. No match — keep current dropdown selection
  return current;
}

function buildDesignVariant1000(seed, vStep) {
  var fx = getFxState();
  // Expanded VIP + Light color schemes (100+ combinations via seed mixing)
  var vipColors = [
    ["#00eaff","#818cf8","#0284c7","#00eaff","#090f1d","#162447"],
    ["#c084fc","#f472b6","#7c3aed","#ec4899","#140726","#291047"],
    ["#34d399","#a3e635","#059669","#10b981","#041c12","#093824"],
    ["#fbbf24","#fb923c","#d97706","#f59e0b","#1f1103","#3d2207"],
    ["#fb7185","#f43f5e","#e11d48","#f43f5e","#240611","#470c22"],
    ["#22d3ee","#38bdf8","#0891b2","#06b6d4","#041e26","#083c4d"],
    ["#bef264","#34d399","#65a30d","#84cc16","#111a05","#24360b"],
    ["#e879f9","#818cf8","#a21caf","#6366f1","#1c0824","#381047"],
    ["#60a5fa","#22d3ee","#2563eb","#0284c7","#07152b","#0f2a54"],
    ["#fca5a5","#fbbf24","#dc2626","#f97316","#210b0b","#421515"],
    ["#a78bfa","#f0abfc","#7c3aed","#d946ef","#0f0520","#1e0b3a"],
    ["#2dd4bf","#67e8f9","#0d9488","#06b6d4","#042f2e","#0a4a48"],
    ["#f472b6","#fb923c","#db2777","#ea580c","#2a0a18","#4a1230"],
    ["#94a3b8","#cbd5e1","#64748b","#94a3b8","#0f172a","#1e293b"],
    ["#fcd34d","#fde68a","#d97706","#f59e0b","#1c1405","#3b2a0a"],
    ["#4ade80","#86efac","#16a34a","#22c55e","#052e16","#0a3d1f"],
    ["#38bdf8","#7dd3fc","#0284c7","#0ea5e9","#0c1a2e","#163a5c"],
    ["#c026d3","#e879f9","#a21caf","#d946ef","#1a0524","#350a45"],
    ["#ef4444","#f87171","#b91c1c","#dc2626","#1f0505","#3b0a0a"],
    ["#14b8a6","#5eead4","#0f766e","#14b8a6","#042f2e","#0a4a48"]
  ];
  var lightColors = [
    ["#0284c7","#4f46e5","#38bdf8","#818cf8","#f0f9ff","#e0f2fe"],
    ["#9333ea","#db2777","#c084fc","#f472b6","#fdf4ff","#fae8ff"],
    ["#059669","#0d9488","#34d399","#5eead4","#ecfdf5","#d1fae5"],
    ["#d97706","#ea580c","#fbbf24","#fdba74","#fffbeb","#fef3c7"],
    ["#e11d48","#c026d3","#fb7185","#e879f9","#fff1f2","#ffe4e6"],
    ["#2563eb","#0284c7","#60a5fa","#38bdf8","#eff6ff","#dbeafe"],
    ["#7c3aed","#a855f7","#c4b5fd","#ddd6fe","#f5f3ff","#ede9fe"],
    ["#0d9488","#14b8a6","#5eead4","#99f6e4","#f0fdfa","#ccfbf1"],
    ["#b45309","#d97706","#fcd34d","#fde68a","#fffbeb","#fef3c7"],
    ["#be123c","#e11d48","#fda4af","#fecdd3","#fff1f2","#ffe4e6"],
    ["#1d4ed8","#2563eb","#93c5fd","#bfdbfe","#eff6ff","#dbeafe"],
    ["#15803d","#16a34a","#86efac","#bbf7d0","#f0fdf4","#dcfce7"]
  ];

  // VIP toggle ON = premium VIP dark colors; OFF = normal/light friendly colors
  var useLight;
  if (fx.vip) {
    useLight = (vStep % 4 === 3); // mostly VIP, occasional light accent
  } else {
    useLight = true; // normal mode prefers cleaner light / simple colors
  }
  var cObj;
  if (useLight) {
    var lc = lightColors[Math.abs(seed + vStep * 7) % lightColors.length];
    cObj = { isLight: true, acc: lc[0], acc2: lc[1], g1: lc[2], g2: lc[3], bg: "linear-gradient(145deg," + lc[4] + "," + lc[5] + ")", fg: "#0f172a", sub: "#334155", inpBg: "#ffffff" };
  } else {
    var vc = vipColors[Math.abs(seed + vStep * 11) % vipColors.length];
    cObj = { isLight: false, acc: vc[0], acc2: vc[1], g1: vc[2], g2: vc[3], bg: "linear-gradient(145deg," + vc[4] + "," + vc[5] + ")", fg: "#ffffff", sub: "#cbd5e1", inpBg: "rgba(0,0,0,0.42)" };
  }

  // Border toggle → asymmetric / folded corners; OFF → uniform radius
  var cornersList = [
    "0px 26px 0px 26px",
    "0px 32px 6px 28px",
    "28px 0px 28px 0px",
    "4px 28px 28px 4px",
    "28px 4px 4px 28px",
    "0px 22px 22px 0px",
    "22px 0px 0px 22px",
    "2px 30px 10px 24px",
    "18px 2px 26px 6px",
    "12px 26px 4px 22px",
    "0px 18px 18px 0px",
    "24px 0px 0px 24px",
    "6px 6px 28px 28px",
    "28px 28px 6px 6px"
  ];
  var cornerVal = fx.border
    ? cornersList[Math.abs(seed + vStep * 3) % cornersList.length]
    : "12px";

  var fontsList = [
    "'Inter', Arial, sans-serif",
    "Georgia, 'Times New Roman', serif",
    "'Courier New', monospace",
    "'Trebuchet MS', sans-serif",
    "'IBM Plex Sans Condensed', Arial, sans-serif",
    "Verdana, Geneva, sans-serif",
    "'Palatino Linotype', serif",
    "Impact, Haettenschweiler, sans-serif",
    "Tahoma, sans-serif",
    "'Lucida Console', Monaco, monospace",
    "'Segoe UI', system-ui, sans-serif",
    "'Arial Black', Gadget, sans-serif",
    "'Comic Sans MS', cursive, sans-serif",
    "'Lucida Sans Unicode', 'Lucida Grande', sans-serif",
    "Garamond, serif",
    "'Franklin Gothic Medium', 'Arial Narrow', sans-serif",
    "'Century Gothic', CenturyGothic, sans-serif",
    "'Gill Sans', 'Gill Sans MT', sans-serif",
    "'Helvetica Neue', Helvetica, Arial, sans-serif",
    "Optima, Candara, sans-serif"
  ];
  var fontVal = fontsList[Math.abs(seed + vStep * 5) % fontsList.length];

  // 3D toggle
  var t3dList = [
    "perspective(700px) rotateX(6deg) rotateY(-6deg)",
    "perspective(700px) rotateX(-5deg) rotateY(7deg)",
    "perspective(700px) rotateY(8deg)",
    "perspective(700px) rotateX(7deg)",
    "perspective(800px) rotateX(4deg) rotateY(6deg) translateZ(6px)",
    "perspective(900px) rotateX(-4deg) rotateY(-5deg) translateZ(4px)",
    "perspective(600px) rotateY(-9deg) rotateX(3deg)",
    "perspective(750px) rotateX(8deg) rotateY(4deg)",
    "perspective(850px) rotateY(10deg)",
    "none"
  ];
  var t3dVal = "none";
  if (fx.td) {
    t3dVal = t3dList[Math.abs(seed + vStep) % t3dList.length];
  }

  // Angle toggle — extra Z / clock-like rotation
  var angleList = [
    "rotate(0deg)",
    "rotate(2deg)",
    "rotate(-2deg)",
    "rotate(4deg)",
    "rotate(-3deg)",
    "rotate(6deg)",
    "rotate(-5deg)",
    "rotate(1.5deg)",
    "rotate(-1deg)",
    "rotate(3.5deg)"
  ];
  var angleVal = fx.angle ? angleList[Math.abs(seed + vStep * 9) % angleList.length] : "rotate(0deg)";

  var shadowStyles = [
    "0 14px 32px " + cObj.acc + "66, 0 0 22px " + cObj.acc2 + "44",
    "0 8px 24px " + cObj.acc + "55, 4px 4px 0 " + cObj.acc2 + "33",
    "0 20px 40px " + cObj.acc + "77, 0 4px 12px " + cObj.acc2 + "55",
    "0 6px 18px rgba(0,0,0,.45), 0 0 28px " + cObj.acc + "88",
    "8px 8px 0 " + cObj.acc + "44, 0 12px 28px rgba(0,0,0,.35)",
    "0 16px 36px " + cObj.acc2 + "66, inset 0 1px 0 rgba(255,255,255,.15)",
    "0 4px 12px " + cObj.acc + "99, 0 18px 40px " + cObj.acc2 + "55",
    "0 10px 20px rgba(0,0,0,.4), 0 0 18px " + cObj.acc + "aa"
  ];
  var glowStyles = [
    "0 0 10px " + cObj.acc + "55, 0 0 20px " + cObj.acc2 + "33",
    "0 0 12px " + cObj.acc + "66, 0 0 22px " + cObj.acc + "28",
    "0 0 8px " + cObj.acc2 + "66, 0 0 18px " + cObj.acc + "40",
    "0 0 14px " + cObj.acc + "50, 0 0 6px " + cObj.acc2 + "55",
    "0 0 11px " + cObj.acc + "44, 0 0 24px " + cObj.acc2 + "30",
    "0 0 9px " + cObj.acc + "60, 0 0 16px " + cObj.acc + "35"
  ];
  var shadowVal = fx.shadow ? shadowStyles[Math.abs(seed + vStep * 2) % shadowStyles.length] : "none";
  var glowVal = fx.glow ? glowStyles[Math.abs(seed + vStep * 4) % glowStyles.length] : "none";

  var animNames = ["none", "pulse", "bounce", "floaty", "tiltWave", "glowPulse", "shakeSoft"];
  var animType = "none";
  if (fx.anim) {
    animType = animNames[Math.abs(seed + vStep * 3) % animNames.length];
    if (animType === "none" && vStep > 1) animType = "pulse";
  }

  return {
    c: cObj,
    corner: cornerVal,
    font: fontVal,
    t3d: t3dVal,
    angle: angleVal,
    shadow: shadowVal,
    glow: glowVal,
    anim: animType,
    inner: !!fx.inner,
    variantNum: ((Math.abs(seed + vStep * 17) % 1000) + 1),
    fx: fx
  };
}

window.vgLastVariantNum = 1;

function generateLocalCategoryCode(promptText, catText) {
  var rawPrompt = String(promptText || "").trim();
  // Always use the CURRENT dropdown category. Never change dropdown on re-generate.
  var currentDropdownCat = String(catText || (document.getElementById("categorySelect") || {}).value || "0001 Age Calculator");
  // Prefer exact dropdown value; only allow prompt to refine if it contains the full category name
  var activeCat = resolveMatchingCategoryFromPrompt(rawPrompt, currentDropdownCat);
  // Force low from the final active category (dropdown wins)
  var low = String(activeCat || currentDropdownCat).toLowerCase();
  var safePrompt = escapeHtml(rawPrompt || (activeCat + " — Custom HTML, CSS & JS"));
  var safeCat = escapeHtml(activeCat);
  var uid = "cb_" + Math.floor(Math.random() * 1000000);

  // Variant counter per category so every re-generate produces a new design
  var vKey = "v_" + low;
  var vStep = (vgVariantCounter[vKey] || 0) + 1;
  vgVariantCounter[vKey] = vStep;

  var h = 0;
  for (var i = 0; i < activeCat.length; i++) {
    h = ((h << 5) - h) + activeCat.charCodeAt(i);
    h |= 0;
  }
  // Always add random offset so design changes every click (even first time after page load)
  var randOffset = Math.floor(Math.random() * 9973) + 17 + (vStep * 31);
  var d = buildDesignVariant1000(Math.abs(h) + randOffset, vStep);
  window.vgLastVariantNum = d.variantNum || 1;
  var grad = "linear-gradient(120deg," + d.c.g1 + "," + d.c.g2 + ")";
  // Combined smart shadow+glow (respects toggles — none when off)
  function fxShadow(parts) {
    var list = [];
    for (var i = 0; i < parts.length; i++) {
      if (parts[i] && parts[i] !== "none") list.push(parts[i]);
    }
    return list.length ? list.join(",") : "none";
  }
  var boxFx = fxShadow([d.glow, d.shadow]);
  var softInputGlow = (d.fx && d.fx.glow) ? ("0 0 10px " + d.c.acc + "40") : "none";

  var animRule = "";
  var animApply = "";
  if (d.anim === "pulse") {
    animRule = "@keyframes " + uid + "_a{0%,100%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "scale(1)}50%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "scale(1.04)}}";
    animApply = "animation:" + uid + "_a 1.8s ease-in-out infinite;";
  } else if (d.anim === "bounce") {
    animRule = "@keyframes " + uid + "_a{0%,100%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "translateY(0)}50%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "translateY(-8px)}}";
    animApply = "animation:" + uid + "_a 1.5s ease-in-out infinite;";
  } else if (d.anim === "floaty") {
    animRule = "@keyframes " + uid + "_a{0%,100%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "translateY(0)}50%{transform:" + (d.t3d === "none" ? "" : d.t3d + " ") + "translateY(-6px)}}";
    animApply = "animation:" + uid + "_a 2.2s ease-in-out infinite;";
  } else if (d.anim === "tiltWave") {
    animRule = "@keyframes " + uid + "_a{0%,100%{transform:perspective(700px) rotateY(-6deg)}50%{transform:perspective(700px) rotateY(6deg)}}";
    animApply = "animation:" + uid + "_a 2.4s ease-in-out infinite;";
  } else if (d.anim === "glowPulse") {
    animRule = "@keyframes " + uid + "_a{0%,100%{box-shadow:" + (d.shadow !== "none" ? d.shadow : "0 0 0 transparent") + "}50%{box-shadow:" + boxFx + "}}";
    animApply = "animation:" + uid + "_a 2s ease-in-out infinite;" + (d.t3d !== "none" ? "transform:" + d.t3d + ";" : "");
  } else if (d.anim === "shakeSoft") {
    animRule = "@keyframes " + uid + "_a{0%,100%{transform:" + (d.t3d === "none" ? "translateX(0)" : d.t3d) + "}25%{transform:" + (d.t3d === "none" ? "translateX(-3px)" : d.t3d + " translateX(-3px)") + "}75%{transform:" + (d.t3d === "none" ? "translateX(3px)" : d.t3d + " translateX(3px)") + "}}";
    animApply = "animation:" + uid + "_a 2.8s ease-in-out infinite;";
  } else if (d.t3d !== "none") {
    animApply = "transform:" + d.t3d + ";";
  }
  // Apply angle rotation when Angle toggle is on
  if (d.angle && d.angle !== "rotate(0deg)") {
    if (animApply.indexOf("transform:") !== -1) {
      animApply = animApply.replace(/transform:([^;]+);/, "transform:$1 " + d.angle + ";");
    } else {
      animApply += "transform:" + d.angle + ";";
    }
  }

  // Inner bubble animation CSS (Bubble toggle)
  var innerCss = "";
  var innerHtml = "";
  if (d.inner) {
    innerCss =
      "@keyframes " + uid + "_bub{0%{transform:translateY(8px) scale(.6);opacity:0}40%{opacity:.7}100%{transform:translateY(-18px) scale(1);opacity:0}}" +
      "." + uid + "_inner{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit;}" +
      "." + uid + "_inner span{position:absolute;bottom:2px;width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.55);animation:" + uid + "_bub 2.4s ease-in-out infinite;}";
    innerHtml =
      "<span class=\"" + uid + "_inner\" aria-hidden=\"true\">" +
      "<span style=\"left:12%;animation-delay:0s;\"></span>" +
      "<span style=\"left:38%;animation-delay:.4s;width:8px;height:8px;\"></span>" +
      "<span style=\"left:62%;animation-delay:.8s;\"></span>" +
      "<span style=\"left:82%;animation-delay:1.2s;width:5px;height:5px;\"></span>" +
      "</span>";
  }

  // 1. BUTTON DESIGNS — different real styles based on name
  if (low.indexOf("button") !== -1 || low.indexOf("fab") !== -1 || low.indexOf("chip") !== -1 || low.indexOf("toggle") !== -1 || low.indexOf("switch") !== -1) {
    var btnLabel = (safeCat.replace(/^\d+\s*/, "") || "Button").replace(/ Button$/i, "");
    var isOutline = low.indexOf("outline") !== -1 || low.indexOf("ghost") !== -1;
    var isNeon = low.indexOf("neon") !== -1 || low.indexOf("glow") !== -1;
    var isPill = low.indexOf("pill") !== -1 || low.indexOf("chip") !== -1;
    var isFab = low.indexOf("floating") !== -1 || low.indexOf("fab") !== -1;
    var is3d = low.indexOf("3d") !== -1;
    var isGlass = low.indexOf("glass") !== -1;
    var isLoading = low.indexOf("loading") !== -1;
    var isDisabled = low.indexOf("disabled") !== -1;
    var isIcon = low.indexOf("icon") !== -1;
    var isSquare = low.indexOf("square") !== -1;
    var radius = isPill ? "999px" : (isSquare || isFab ? "12px" : d.corner);
    var pad = isFab ? "16px" : (isIcon ? "12px 14px" : "12px 28px");
    var bg = isOutline || low.indexOf("ghost") !== -1 || low.indexOf("text") !== -1 ? "transparent" : (isGlass ? "rgba(255,255,255,0.12)" : grad);
    var fg = isOutline || low.indexOf("ghost") !== -1 || low.indexOf("text") !== -1 ? d.c.acc : "#fff";
    var border = isOutline || low.indexOf("ghost") !== -1 ? ("1.5px solid " + d.c.acc) : (isGlass ? "1px solid rgba(255,255,255,0.25)" : "none");
    var shadow = isNeon ? ("0 0 18px " + d.c.acc + "88, 0 0 40px " + d.c.acc + "44") : (is3d ? "0 6px 0 " + d.c.acc + "99, 0 10px 20px rgba(0,0,0,0.25)" : boxFx);
    var extra = isLoading ? "opacity:0.85;pointer-events:none;" : (isDisabled ? "opacity:0.45;cursor:not-allowed;" : "");
    var iconHtml = isIcon || isFab ? "<span style=\"font-size:16px;margin-right:6px;\">★</span>" : "";
    if (isFab) { pad = "18px"; iconHtml = "<span style=\"font-size:22px;\">+</span>"; btnLabel = ""; }
    var bStyle = "position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;padding:" + pad + ";font-family:" + d.font + ";font-weight:800;font-size:14px;cursor:pointer;border:" + border + ";border-radius:" + radius + ";background:" + bg + ";color:" + fg + ";box-shadow:" + shadow + ";" + animApply + extra + (isGlass ? "backdrop-filter:blur(10px);" : "");
    var cssBlock = "\n";
    var loadSpin = isLoading ? "<span class=\"" + uid + "_ld\"></span>" : "";
    return cssBlock + "<div style=\"padding:32px 16px;text-align:center;background:transparent;\">\n  <button type=\"button\" style=\"" + bStyle + "\">" + innerHtml + loadSpin + iconHtml + "<span style=\"position:relative;z-index:1;\">" + (btnLabel || "Button") + "</span></button>\n</div>";
  }

  var cardCss =
    "\n";

  // 2. CALCULATORS & CONVERTERS — each type has its real function (all dropdown items)
  if (low.indexOf("calculator") !== -1 || low.indexOf("converter") !== -1 || rawPrompt.toLowerCase().indexOf("calcul") !== -1 || low.indexOf("bmi") !== -1 || low.indexOf("emi") !== -1 || low.indexOf("gst") !== -1 || low.indexOf("ohm") !== -1 || low.indexOf("subnet") !== -1) {
    var inpS = "width:100%;padding:9px 11px;margin-bottom:8px;border-radius:" + d.corner + ";border:1.5px solid " + d.c.acc + "88;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:" + d.font + ";font-size:13px;";
    var btnS = "width:100%;padding:11px;border:none;border-radius:" + d.corner + ";background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;cursor:pointer;box-shadow:" + boxFx + ";";
    var resS = "margin-top:10px;padding:10px;border-radius:8px;background:" + d.c.inpBg + ";border-left:3px solid " + d.c.acc + ";font-size:13px;font-weight:800;color:" + (d.c.isLight ? "#047857" : "#34d399") + ";";
    var wrap = function(inner) {
      return cardCss + "<div class=\"" + uid + "_box\" style=\"max-width:360px;margin:14px auto;\">\n" + (innerHtml || "") + inner + "\n</div>";
    };

    // AGE CALCULATOR — full style like reference (Today + DOB + Years/Months/Days + Next birthday)
    if (low.indexOf("age") !== -1) {
      return cardCss +
        "<div class=\"" + uid + "_box\" style=\"max-width:400px;margin:14px auto;\">\n" +
        "  <div style=\"font-size:15px;font-weight:800;color:" + d.c.fg + ";margin-bottom:12px;\">Age Calculator</div>\n" +
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin-bottom:4px;\">Today's date</label>\n" +
        "  <input id=\"" + uid + "_today\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin:8px 0 4px;\">Date of birth</label>\n" +
        "  <input id=\"" + uid + "_dob\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <div style=\"display:flex;gap:8px;margin-top:4px;\">\n" +
        "    <button type=\"button\" style=\"flex:1;" + btnS.replace('width:100%;','') + "\" onclick=\"(function(){var t=document.getElementById('" + uid + "_today').value||new Date().toISOString().slice(0,10);var v=document.getElementById('" + uid + "_dob').value;var o=document.getElementById('" + uid + "_age');var n=document.getElementById('" + uid + "_next');if(!v){o.innerHTML='Select DOB';return;}var b=new Date(v),now=new Date(t);if(b>now){o.innerHTML='Invalid';return;}var y=now.getFullYear()-b.getFullYear(),m=now.getMonth()-b.getMonth(),d=now.getDate()-b.getDate();if(d<0){m--;d+=new Date(now.getFullYear(),now.getMonth(),0).getDate();}if(m<0){y--;m+=12;}o.innerHTML='<div style=\\'display:flex;justify-content:space-around;text-align:center\\'><div><div style=\\'font-size:11px;opacity:.7\\'>Years</div><div style=\\'font-size:22px;font-weight:800;color:" + d.c.acc + "\\'>'+y+'</div></div><div><div style=\\'font-size:11px;opacity:.7\\'>Months</div><div style=\\'font-size:22px;font-weight:800;color:" + d.c.acc + "\\'>'+m+'</div></div><div><div style=\\'font-size:11px;opacity:.7\\'>Days</div><div style=\\'font-size:22px;font-weight:800;color:" + d.c.acc + "\\'>'+d+'</div></div></div>';var nb=new Date(now.getFullYear(),b.getMonth(),b.getDate());if(nb<=now)nb.setFullYear(nb.getFullYear()+1);var diff=Math.ceil((nb-now)/86400000);var nm=0,nd=diff;while(nd>=30){nm++;nd-=30;}n.innerHTML='<div style=\\'display:flex;justify-content:space-around;text-align:center\\'><div><div style=\\'font-size:11px;opacity:.7\\'>Years</div><div style=\\'font-size:18px;font-weight:800\\'>0</div></div><div><div style=\\'font-size:11px;opacity:.7\\'>Months</div><div style=\\'font-size:18px;font-weight:800\\'>'+nm+'</div></div><div><div style=\\'font-size:11px;opacity:.7\\'>Days</div><div style=\\'font-size:18px;font-weight:800\\'>'+nd+'</div></div></div>';})();\">CALCULATE</button>\n" +
        "    <button type=\"button\" style=\"flex:1;padding:11px;border:1.5px solid " + d.c.acc + "88;border-radius:" + d.corner + ";background:transparent;color:" + d.c.acc + ";font-family:" + d.font + ";font-weight:800;cursor:pointer;\" onclick=\"document.getElementById('" + uid + "_dob').value='';document.getElementById('" + uid + "_age').innerHTML='';document.getElementById('" + uid + "_next').innerHTML='';\">CLEAR</button>\n" +
        "  </div>\n" +
        "  <div style=\"margin-top:14px;font-size:13px;font-weight:700;color:" + d.c.fg + ";\">Age</div>\n" +
        "  <div id=\"" + uid + "_age\" style=\"margin-top:6px;padding:12px;border-radius:10px;background:" + d.c.inpBg + ";border:1px solid " + d.c.acc + "44;min-height:50px;\"></div>\n" +
        "  <div style=\"margin-top:12px;font-size:13px;font-weight:700;color:" + d.c.fg + ";\">Next birthday</div>\n" +
        "  <div id=\"" + uid + "_next\" style=\"margin-top:6px;padding:12px;border-radius:10px;background:" + d.c.inpBg + ";border:1px solid " + d.c.acc + "44;min-height:44px;\"></div>\n" +
        "  <script>(function(){var t=document.getElementById('" + uid + "_today');if(t&&!t.value)t.value=new Date().toISOString().slice(0,10);})();<\/script>\n" +
        "</div>";
    }

    // BMI CALCULATOR
    if (low.indexOf("bmi") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_h\" type=\"number\" placeholder=\"Height (cm)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_w\" type=\"number\" placeholder=\"Weight (kg)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var h=+document.getElementById('" + uid + "_h').value,w=+document.getElementById('" + uid + "_w').value,o=document.getElementById('" + uid + "_r');if(!h||!w){o.textContent='Enter height & weight';return;}var bmi=w/Math.pow(h/100,2);var t=bmi<18.5?'Underweight':bmi<25?'Normal':bmi<30?'Overweight':'Obese';o.textContent='BMI: '+bmi.toFixed(1)+' ('+t+')';})();\">Calculate BMI</button>\n" +
        "  <div id=\"" + uid + "_r\" style=\"" + resS + "\">BMI result</div>"
      );
    }

    // EMI LOAN CALCULATOR
    if (low.indexOf("emi") !== -1 || low.indexOf("loan") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_p\" type=\"number\" placeholder=\"Loan Amount (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_r\" type=\"number\" placeholder=\"Interest Rate % / year\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_n\" type=\"number\" placeholder=\"Tenure (months)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var P=+document.getElementById('" + uid + "_p').value,R=+document.getElementById('" + uid + "_r').value/12/100,N=+document.getElementById('" + uid + "_n').value,o=document.getElementById('" + uid + "_out');if(!P||!R||!N){o.textContent='Fill all fields';return;}var e=P*R*Math.pow(1+R,N)/(Math.pow(1+R,N)-1);o.textContent='EMI: ₹'+e.toFixed(2)+' | Total: ₹'+(e*N).toFixed(2);})();\">Calculate EMI</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">EMI result</div>"
      );
    }

    // GST TAX CALCULATOR
    if (low.indexOf("gst") !== -1 || low.indexOf("tax") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_amt\" type=\"number\" placeholder=\"Amount (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_rate\" type=\"number\" value=\"18\" placeholder=\"GST %\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var a=+document.getElementById('" + uid + "_amt').value,r=+document.getElementById('" + uid + "_rate').value,o=document.getElementById('" + uid + "_out');if(!a){o.textContent='Enter amount';return;}var g=a*r/100;o.textContent='GST: ₹'+g.toFixed(2)+' | Total: ₹'+(a+g).toFixed(2);})();\">Calculate GST</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">GST result</div>"
      );
    }

    // DISCOUNT CALCULATOR
    if (low.indexOf("discount") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_price\" type=\"number\" placeholder=\"Original Price\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_off\" type=\"number\" placeholder=\"Discount %\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var p=+document.getElementById('" + uid + "_price').value,f=+document.getElementById('" + uid + "_off').value,o=document.getElementById('" + uid + "_out');if(!p){o.textContent='Enter price';return;}var s=p*f/100;o.textContent='You save: ₹'+s.toFixed(2)+' | Pay: ₹'+(p-s).toFixed(2);})();\">Calculate Discount</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Discount result</div>"
      );
    }

    // PERCENTAGE CALCULATOR
    if (low.indexOf("percentage") !== -1 || low.indexOf("percent") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_val\" type=\"number\" placeholder=\"Value\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_pct\" type=\"number\" placeholder=\"Percentage %\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var v=+document.getElementById('" + uid + "_val').value,p=+document.getElementById('" + uid + "_pct').value,o=document.getElementById('" + uid + "_out');if(v===''||p===''){o.textContent='Enter values';return;}o.textContent=p+'% of '+v+' = '+(v*p/100).toFixed(2);})();\">Calculate %</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Percentage result</div>"
      );
    }

    // TIP SPLIT CALCULATOR
    if (low.indexOf("tip") !== -1 || low.indexOf("split") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_bill\" type=\"number\" placeholder=\"Bill Amount\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_tip\" type=\"number\" value=\"10\" placeholder=\"Tip %\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_people\" type=\"number\" value=\"2\" placeholder=\"People\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var b=+document.getElementById('" + uid + "_bill').value,t=+document.getElementById('" + uid + "_tip').value,p=+document.getElementById('" + uid + "_people').value||1,o=document.getElementById('" + uid + "_out');if(!b){o.textContent='Enter bill';return;}var tip=b*t/100,tot=b+tip;o.textContent='Tip: ₹'+tip.toFixed(2)+' | Total: ₹'+tot.toFixed(2)+' | Each: ₹'+(tot/p).toFixed(2);})();\">Split Bill</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Tip / split result</div>"
      );
    }

    // UNIT / MEASUREMENT CONVERTER (broader options)
    if (low.indexOf("unit") !== -1 || low.indexOf("converter") !== -1 || low.indexOf("length") !== -1 || low.indexOf("weight") !== -1 || low.indexOf("height") !== -1 || low.indexOf("temperature") !== -1 || low.indexOf("area") !== -1 || low.indexOf("volume") !== -1 || low.indexOf("speed") !== -1 || low.indexOf("distance") !== -1 || low.indexOf("pressure") !== -1 || low.indexOf("energy") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_u\" type=\"number\" placeholder=\"Value\" style=\"" + inpS + "\">\n" +
        "  <select id=\"" + uid + "_t\" style=\"" + inpS + "\">" +
        "<option value=\"cm_in\">cm → inch</option><option value=\"in_cm\">inch → cm</option>" +
        "<option value=\"kg_lb\">kg → lb</option><option value=\"lb_kg\">lb → kg</option>" +
        "<option value=\"c_f\">°C → °F</option><option value=\"f_c\">°F → °C</option>" +
        "<option value=\"m_km\">m → km</option><option value=\"km_m\">km → m</option>" +
        "<option value=\"sqm_sqft\">m² → ft²</option><option value=\"l_ml\">L → mL</option>" +
        "</select>\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var v=+document.getElementById('" + uid + "_u').value,t=document.getElementById('" + uid + "_t').value,o=document.getElementById('" + uid + "_out');if(v===''||isNaN(v)){o.textContent='Enter value';return;}var r=0,u='';if(t==='cm_in'){r=v/2.54;u='in';}else if(t==='in_cm'){r=v*2.54;u='cm';}else if(t==='kg_lb'){r=v*2.20462;u='lb';}else if(t==='lb_kg'){r=v/2.20462;u='kg';}else if(t==='c_f'){r=v*9/5+32;u='°F';}else if(t==='f_c'){r=(v-32)*5/9;u='°C';}else if(t==='m_km'){r=v/1000;u='km';}else if(t==='km_m'){r=v*1000;u='m';}else if(t==='sqm_sqft'){r=v*10.7639;u='ft²';}else{r=v*1000;u='mL';}o.textContent='Result: '+r.toFixed(4)+' '+u;})();\">Convert</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Converted value</div>"
      );
    }

    // SQUARE ROOT / CUBE ROOT
    if (low.indexOf("square root") !== -1 || low.indexOf("cube root") !== -1) {
      var isCube = low.indexOf("cube") !== -1;
      var rootFn = isCube ? "Math.cbrt(n)" : "Math.sqrt(n)";
      var rootSym = isCube ? "∛" : "√";
      var rootLabel = isCube ? "Cube Root" : "Square Root";
      var negCheck = isCube ? "false" : "(n<0)";
      return wrap(
        "  <input id=\"" + uid + "_n\" type=\"number\" placeholder=\"Enter number\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var n=+document.getElementById('" + uid + "_n').value,o=document.getElementById('" + uid + "_out');if(isNaN(n)||" + negCheck + "){o.textContent='Enter valid number';return;}var r=" + rootFn + ";o.textContent='" + rootSym + "'+n+' = '+r.toFixed(6);})();\">Calculate " + rootLabel + "</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Result</div>"
      );
    }

    // AVERAGE CALCULATOR
    if (low.indexOf("average") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_nums\" type=\"text\" placeholder=\"Numbers (comma separated) e.g. 10,20,30\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var s=document.getElementById('" + uid + "_nums').value,o=document.getElementById('" + uid + "_out');var arr=s.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});if(!arr.length){o.textContent='Enter numbers';return;}var sum=arr.reduce(function(a,b){return a+b;},0);o.textContent='Average of '+arr.length+' numbers = '+(sum/arr.length).toFixed(4);})();\">Calculate Average</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Average result</div>"
      );
    }

    // COMPOUND / SIMPLE INTEREST
    if (low.indexOf("compound interest") !== -1 || low.indexOf("simple interest") !== -1 || (low.indexOf("interest") !== -1 && low.indexOf("compound") === -1 && low.indexOf("simple") === -1)) {
      var isCompound = low.indexOf("compound") !== -1;
      return wrap(
        "  <input id=\"" + uid + "_p\" type=\"number\" placeholder=\"Principal (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_r\" type=\"number\" placeholder=\"Rate % per year\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_t\" type=\"number\" placeholder=\"Time (years)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var P=+document.getElementById('" + uid + "_p').value,R=+document.getElementById('" + uid + "_r').value,T=+document.getElementById('" + uid + "_t').value,o=document.getElementById('" + uid + "_out');if(!P||!R||!T){o.textContent='Fill all fields';return;}var intAmt,tot;" +
        (isCompound
          ? "tot=P*Math.pow(1+R/100,T);intAmt=tot-P;"
          : "intAmt=P*R*T/100;tot=P+intAmt;") +
        "o.textContent='Interest: ₹'+intAmt.toFixed(2)+' | Total: ₹'+tot.toFixed(2);})();\">Calculate Interest</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Interest result</div>"
      );
    }

    // PROFIT / LOSS
    if (low.indexOf("profit") !== -1 || low.indexOf("loss") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_cp\" type=\"number\" placeholder=\"Cost Price (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_sp\" type=\"number\" placeholder=\"Selling Price (₹)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var cp=+document.getElementById('" + uid + "_cp').value,sp=+document.getElementById('" + uid + "_sp').value,o=document.getElementById('" + uid + "_out');if(!cp||!sp){o.textContent='Enter CP & SP';return;}var d=sp-cp,pct=(d/cp*100).toFixed(2);o.textContent=(d>=0?'Profit: ₹'+d.toFixed(2):'Loss: ₹'+Math.abs(d).toFixed(2))+' ('+pct+'%)';})();\">Calculate P/L</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Profit / Loss result</div>"
      );
    }

    // RATIO / PROPORTION
    if (low.indexOf("ratio") !== -1 || low.indexOf("proportion") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_a\" type=\"number\" placeholder=\"Value A\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_b\" type=\"number\" placeholder=\"Value B\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var a=+document.getElementById('" + uid + "_a').value,b=+document.getElementById('" + uid + "_b').value,o=document.getElementById('" + uid + "_out');if(!a||!b){o.textContent='Enter both values';return;}var g=function(x,y){return y?g(y,x%y):x;};var d=g(a,b);o.textContent='Ratio '+a+':'+b+' = '+(a/d)+':'+(b/d)+'  |  A/B = '+(a/b).toFixed(4);})();\">Simplify Ratio</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Ratio result</div>"
      );
    }

    // BMR (Mifflin-St Jeor approx)
    if (low.indexOf("bmr") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_w\" type=\"number\" placeholder=\"Weight (kg)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_h\" type=\"number\" placeholder=\"Height (cm)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_a\" type=\"number\" placeholder=\"Age (years)\" style=\"" + inpS + "\">\n" +
        "  <select id=\"" + uid + "_g\" style=\"" + inpS + "\"><option value=\"m\">Male</option><option value=\"f\">Female</option></select>\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var w=+document.getElementById('" + uid + "_w').value,h=+document.getElementById('" + uid + "_h').value,a=+document.getElementById('" + uid + "_a').value,g=document.getElementById('" + uid + "_g').value,o=document.getElementById('" + uid + "_out');if(!w||!h||!a){o.textContent='Fill all';return;}var bmr=g==='m'?10*w+6.25*h-5*a+5:10*w+6.25*h-5*a-161;o.textContent='BMR ≈ '+Math.round(bmr)+' kcal/day';})();\">Calculate BMR</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">BMR result</div>"
      );
    }

    // SIP CALCULATOR (monthly investment)
    if (low.indexOf("sip") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_m\" type=\"number\" placeholder=\"Monthly Investment (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_r\" type=\"number\" placeholder=\"Expected Return % / year\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_y\" type=\"number\" placeholder=\"Years\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var m=+document.getElementById('" + uid + "_m').value,r=+document.getElementById('" + uid + "_r').value/12/100,y=+document.getElementById('" + uid + "_y').value,n=y*12,o=document.getElementById('" + uid + "_out');if(!m||!r||!y){o.textContent='Fill all fields';return;}var fv=m*((Math.pow(1+r,n)-1)/r)*(1+r);var inv=m*n;o.textContent='Invested: ₹'+inv.toFixed(0)+' | Wealth: ₹'+fv.toFixed(0)+' | Gain: ₹'+(fv-inv).toFixed(0);})();\">Calculate SIP</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">SIP result</div>"
      );
    }

    // CALORIE CALCULATOR (TDEE rough)
    if (low.indexOf("calorie") !== -1 || low.indexOf("tdee") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_w\" type=\"number\" placeholder=\"Weight (kg)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_h\" type=\"number\" placeholder=\"Height (cm)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_a\" type=\"number\" placeholder=\"Age (years)\" style=\"" + inpS + "\">\n" +
        "  <select id=\"" + uid + "_g\" style=\"" + inpS + "\"><option value=\"m\">Male</option><option value=\"f\">Female</option></select>\n" +
        "  <select id=\"" + uid + "_act\" style=\"" + inpS + "\"><option value=\"1.2\">Sedentary</option><option value=\"1.375\">Light</option><option value=\"1.55\">Moderate</option><option value=\"1.725\">Active</option><option value=\"1.9\">Very Active</option></select>\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var w=+document.getElementById('" + uid + "_w').value,h=+document.getElementById('" + uid + "_h').value,a=+document.getElementById('" + uid + "_a').value,g=document.getElementById('" + uid + "_g').value,act=+document.getElementById('" + uid + "_act').value,o=document.getElementById('" + uid + "_out');if(!w||!h||!a){o.textContent='Fill all';return;}var bmr=g==='m'?10*w+6.25*h-5*a+5:10*w+6.25*h-5*a-161;var tdee=bmr*act;o.textContent='BMR: '+Math.round(bmr)+' | Daily Calories (TDEE): '+Math.round(tdee)+' kcal';})();\">Calculate Calories</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Calorie result</div>"
      );
    }

    // PREGNANCY DUE DATE
    if (low.indexOf("pregnancy") !== -1 || low.indexOf("due date") !== -1) {
      return wrap(
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin-bottom:6px;\">Last Menstrual Period (LMP)</label>\n" +
        "  <input id=\"" + uid + "_lmp\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var v=document.getElementById('" + uid + "_lmp').value,o=document.getElementById('" + uid + "_out');if(!v){o.textContent='Select LMP date';return;}var d=new Date(v);d.setDate(d.getDate()+280);o.textContent='Estimated Due Date: '+d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});})();\">Calculate Due Date</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Due date result</div>"
      );
    }

    // OVULATION CALCULATOR
    if (low.indexOf("ovulation") !== -1) {
      return wrap(
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin-bottom:6px;\">First day of last period</label>\n" +
        "  <input id=\"" + uid + "_lmp\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_cycle\" type=\"number\" value=\"28\" placeholder=\"Cycle length (days)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var v=document.getElementById('" + uid + "_lmp').value,c=+document.getElementById('" + uid + "_cycle').value||28,o=document.getElementById('" + uid + "_out');if(!v){o.textContent='Select date';return;}var d=new Date(v);d.setDate(d.getDate()+c-14);var start=new Date(d);start.setDate(start.getDate()-2);var end=new Date(d);end.setDate(end.getDate()+2);o.textContent='Ovulation ~ '+d.toLocaleDateString('en-IN')+' | Fertile window: '+start.toLocaleDateString('en-IN')+' – '+end.toLocaleDateString('en-IN');})();\">Calculate Ovulation</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Ovulation result</div>"
      );
    }

    // CURRENCY CONVERTER (approx rates)
    if (low.indexOf("currency") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_amt\" type=\"number\" placeholder=\"Amount\" style=\"" + inpS + "\">\n" +
        "  <select id=\"" + uid + "_from\" style=\"" + inpS + "\"><option value=\"INR\">INR</option><option value=\"USD\">USD</option><option value=\"EUR\">EUR</option><option value=\"GBP\">GBP</option><option value=\"AED\">AED</option></select>\n" +
        "  <select id=\"" + uid + "_to\" style=\"" + inpS + "\"><option value=\"USD\">USD</option><option value=\"INR\">INR</option><option value=\"EUR\">EUR</option><option value=\"GBP\">GBP</option><option value=\"AED\">AED</option></select>\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var rates={INR:1,USD:0.012,EUR:0.011,GBP:0.0095,AED:0.044};var a=+document.getElementById('" + uid + "_amt').value,f=document.getElementById('" + uid + "_from').value,t=document.getElementById('" + uid + "_to').value,o=document.getElementById('" + uid + "_out');if(!a){o.textContent='Enter amount';return;}var inInr=a/rates[f];var res=inInr*rates[t];o.textContent=a+' '+f+' ≈ '+res.toFixed(2)+' '+t+' (approx)';})();\">Convert Currency</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Currency result</div>"
      );
    }

    // FUEL COST CALCULATOR
    if (low.indexOf("fuel") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_dist\" type=\"number\" placeholder=\"Distance (km)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_mil\" type=\"number\" placeholder=\"Mileage (km/L)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_price\" type=\"number\" placeholder=\"Fuel Price (₹/L)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var d=+document.getElementById('" + uid + "_dist').value,m=+document.getElementById('" + uid + "_mil').value,p=+document.getElementById('" + uid + "_price').value,o=document.getElementById('" + uid + "_out');if(!d||!m||!p){o.textContent='Fill all fields';return;}var liters=d/m;o.textContent='Fuel needed: '+liters.toFixed(2)+' L | Cost: ₹'+(liters*p).toFixed(2);})();\">Calculate Fuel Cost</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Fuel cost result</div>"
      );
    }

    // MILEAGE CALCULATOR
    if (low.indexOf("mileage") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_dist\" type=\"number\" placeholder=\"Distance travelled (km)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_fuel\" type=\"number\" placeholder=\"Fuel used (L)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var d=+document.getElementById('" + uid + "_dist').value,f=+document.getElementById('" + uid + "_fuel').value,o=document.getElementById('" + uid + "_out');if(!d||!f){o.textContent='Enter distance & fuel';return;}o.textContent='Mileage: '+(d/f).toFixed(2)+' km/L';})();\">Calculate Mileage</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Mileage result</div>"
      );
    }

    // ELECTRICITY BILL CALCULATOR
    if (low.indexOf("electricity") !== -1 || low.indexOf("bill") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_units\" type=\"number\" placeholder=\"Units consumed (kWh)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_rate\" type=\"number\" value=\"8\" placeholder=\"Rate per unit (₹)\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_fixed\" type=\"number\" value=\"50\" placeholder=\"Fixed charge (₹)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var u=+document.getElementById('" + uid + "_units').value,r=+document.getElementById('" + uid + "_rate').value,f=+document.getElementById('" + uid + "_fixed').value||0,o=document.getElementById('" + uid + "_out');if(!u){o.textContent='Enter units';return;}var bill=u*r+f;o.textContent='Energy charge: ₹'+(u*r).toFixed(2)+' | Total Bill: ₹'+bill.toFixed(2);})();\">Calculate Bill</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Bill result</div>"
      );
    }

    // TIME AND DATE DIFFERENCE
    if (low.indexOf("time and date") !== -1 || low.indexOf("date difference") !== -1 || (low.indexOf("time") !== -1 && low.indexOf("date") !== -1)) {
      return wrap(
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin-bottom:4px;\">From Date</label>\n" +
        "  <input id=\"" + uid + "_from\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <label style=\"display:block;font-size:12px;font-weight:700;color:" + d.c.sub + ";margin-bottom:4px;\">To Date</label>\n" +
        "  <input id=\"" + uid + "_to\" type=\"date\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var f=document.getElementById('" + uid + "_from').value,t=document.getElementById('" + uid + "_to').value,o=document.getElementById('" + uid + "_out');if(!f||!t){o.textContent='Select both dates';return;}var d1=new Date(f),d2=new Date(t);var diff=Math.abs(d2-d1);var days=Math.floor(diff/86400000);var months=Math.floor(days/30.44);var years=Math.floor(days/365.25);o.textContent=days+' days | ~'+months+' months | ~'+years+' years';})();\">Calculate Difference</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">Difference result</div>"
      );
    }

    // GPA / CGPA CALCULATOR
    if (low.indexOf("gpa") !== -1 || low.indexOf("cgpa") !== -1) {
      return wrap(
        "  <input id=\"" + uid + "_grades\" type=\"text\" placeholder=\"Grade points (comma) e.g. 9,8.5,7,10\" style=\"" + inpS + "\">\n" +
        "  <input id=\"" + uid + "_credits\" type=\"text\" placeholder=\"Credits (comma) e.g. 3,4,3,2 (optional)\" style=\"" + inpS + "\">\n" +
        "  <button type=\"button\" style=\"" + btnS + "\" onclick=\"(function(){var gs=document.getElementById('" + uid + "_grades').value.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});var cs=document.getElementById('" + uid + "_credits').value.split(/[,\\s]+/).map(Number).filter(function(x){return !isNaN(x);});var o=document.getElementById('" + uid + "_out');if(!gs.length){o.textContent='Enter grade points';return;}var total=0,cred=0;if(cs.length===gs.length){for(var i=0;i<gs.length;i++){total+=gs[i]*cs[i];cred+=cs[i];}o.textContent='CGPA: '+(total/cred).toFixed(2)+' (Credits: '+cred+')';}else{var sum=gs.reduce(function(a,b){return a+b;},0);o.textContent='GPA: '+(sum/gs.length).toFixed(2)+' (Subjects: '+gs.length+')';}})();\">Calculate GPA/CGPA</button>\n" +
        "  <div id=\"" + uid + "_out\" style=\"" + resS + "\">GPA / CGPA result</div>"
      );
    }

    // SCIENTIFIC + STANDARD + default → keypad calculator (only for Scientific Calculator)
    var keys = low.indexOf("scientific") !== -1
      ? ["7","8","9","+","4","5","6","-","1","2","3","*","(",")","0","/",".","C","=","%"]
      : ["7","8","9","+","4","5","6","-","1","2","3","*","C","0","=","/"];
    var cols = low.indexOf("scientific") !== -1 ? 5 : 4;
    var btnRadius = d.corner;
    var btns = keys.map(function(k) {
      var isEq = (k === "=");
      var isOp = (["+","-","*","/","C","%","(",")"].indexOf(k) !== -1);
      var bBg = isEq ? grad : (isOp ? d.c.acc + "33" : d.c.inpBg);
      var bFg = isEq ? "#fff" : (isOp ? d.c.acc : d.c.fg);
      var fnCode = (k === "C")
        ? "document.getElementById('" + uid + "_d').value='0';document.getElementById('" + uid + "_r').textContent='Result: 0';"
        : ((k === "=")
            ? "try{var ex=document.getElementById('" + uid + "_d').value;var an=Function('return ('+ex+')')();document.getElementById('" + uid + "_d').value=String(an);document.getElementById('" + uid + "_r').textContent='Result: '+an;}catch(e){document.getElementById('" + uid + "_r').textContent='Error';}"
            : "var el=document.getElementById('" + uid + "_d');if(el.value==='0')el.value='" + k + "';else el.value+='" + k + "';");
      return "<button type=\"button\" onclick=\"" + fnCode + "\" style=\"padding:11px 4px;border:1px solid " + d.c.acc + "55;border-radius:" + btnRadius + ";background:" + bBg + ";color:" + bFg + ";font-family:" + d.font + ";font-weight:800;font-size:13px;cursor:pointer;\">" + k + "</button>";
    }).join("");
    return wrap(
      "  <input id=\"" + uid + "_d\" type=\"text\" value=\"0\" style=\"width:100%;padding:10px 12px;margin-bottom:10px;border-radius:" + d.corner + ";border:1.5px solid " + d.c.acc + "88;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:monospace;font-size:16px;font-weight:800;text-align:right;\">\n" +
      "  <div style=\"display:grid;grid-template-columns:repeat(" + cols + ",1fr);gap:7px;\">" + btns + "</div>\n" +
      "  <div id=\"" + uid + "_r\" style=\"" + resS + "\">Result: 0</div>"
    );
  }

  // 3. LOGIN FORMS — polished mobile-app style (reference look)
  if (low.indexOf("login") !== -1) {
    var isOTP = low.indexOf("otp") !== -1;
    var isPhone = low.indexOf("phone") !== -1;
    var isGlass = low.indexOf("glass") !== -1;
    var isSplit = low.indexOf("split") !== -1;
    var isMinimal = low.indexOf("minimal") !== -1;
    var headerBg = grad;
    var cardBg = d.c.isLight ? "#ffffff" : d.c.bg;
    var inputBg = d.c.isLight ? "#f1f5f9" : d.c.inpBg;
    var textMain = d.c.isLight ? "#1e293b" : d.c.fg;
    var textSub = d.c.isLight ? "#64748b" : d.c.sub;
    var authField = isOTP
      ? "<label style=\"display:block;font-size:12px;font-weight:700;color:" + textSub + ";margin-bottom:4px;\">OTP Code</label><input type=\"text\" maxlength=\"6\" required placeholder=\"Enter 6-digit OTP\" style=\"width:100%;padding:11px;margin-bottom:10px;border-radius:10px;border:1px solid " + d.c.acc + "44;background:" + inputBg + ";color:" + textMain + ";text-align:center;letter-spacing:4px;font-size:16px;font-family:monospace;\">"
      : (isPhone
        ? "<label style=\"display:block;font-size:12px;font-weight:700;color:" + textSub + ";margin-bottom:4px;\">Phone Number</label><input type=\"tel\" required placeholder=\"+91 Mobile Number\" style=\"width:100%;padding:11px;margin-bottom:10px;border-radius:10px;border:1px solid " + d.c.acc + "44;background:" + inputBg + ";color:" + textMain + ";font-family:" + d.font + ";\">"
        : "<label style=\"display:block;font-size:12px;font-weight:700;color:" + textSub + ";margin-bottom:4px;\">Password</label><input type=\"password\" required placeholder=\"Enter password\" style=\"width:100%;padding:11px;margin-bottom:8px;border-radius:10px;border:1px solid " + d.c.acc + "44;background:" + inputBg + ";color:" + textMain + ";font-family:" + d.font + ";\">");
    var userField = (isOTP || isPhone) ? "" : "<label style=\"display:block;font-size:12px;font-weight:700;color:" + textSub + ";margin-bottom:4px;\">Email Or User Name</label><input type=\"text\" required placeholder=\"Enter your Email here\" style=\"width:100%;padding:11px;margin-bottom:10px;border-radius:10px;border:1px solid " + d.c.acc + "44;background:" + inputBg + ";color:" + textMain + ";font-family:" + d.font + ";\">";
    var rememberRow = (isOTP || isPhone) ? "" : "<div style=\"display:flex;justify-content:space-between;align-items:center;margin:6px 0 12px;font-size:11px;\"><label style=\"display:flex;align-items:center;gap:5px;color:" + textSub + ";cursor:pointer;\"><input type=\"checkbox\" style=\"accent-color:" + d.c.acc + ";\"> Remember me</label><a href=\"#\" style=\"color:" + d.c.acc + ";text-decoration:none;font-weight:700;\">Forgot Password?</a></div>";
    var formInner =
      userField + authField + rememberRow +
      "<button type=\"submit\" style=\"width:100%;padding:12px;border:none;border-radius:999px;background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;font-size:14px;cursor:pointer;box-shadow:0 6px 18px " + d.c.acc + "55;\">" + (isOTP ? "Verify OTP" : (isPhone ? "Continue" : "Sign in")) + "</button>";
    var registerRow = "<div style=\"margin-top:14px;text-align:center;\"><span style=\"display:inline-block;padding:8px 16px;border-radius:999px;background:" + inputBg + ";font-size:11px;color:" + textSub + ";\">Don't have an account? <a href=\"#\" style=\"color:" + d.c.acc + ";font-weight:800;text-decoration:none;\">Register Here</a></span></div>";
    if (isSplit) {
      return "<div style=\"max-width:520px;margin:14px auto;display:grid;grid-template-columns:1fr 1fr;border-radius:16px;overflow:hidden;box-shadow:" + boxFx + ";font-family:" + d.font + ";\">\n" +
        "  <div style=\"background:" + headerBg + ";padding:28px 16px;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;\"><div style=\"width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:28px;margin-bottom:10px;\">♥</div><div style=\"font-weight:800;font-size:16px;\">Welcome Back!</div></div>\n" +
        "  <div style=\"background:" + cardBg + ";padding:20px 16px;\"><form onsubmit=\"event.preventDefault();document.getElementById('" + uid + "_l').textContent='✓ Signed in';\">" + formInner + "</form><div id=\"" + uid + "_l\" style=\"margin-top:8px;font-size:12px;font-weight:700;color:#10b981;text-align:center;\"></div>" + registerRow + "</div>\n</div>";
    }
    // Default polished mobile login (reference style)
    return "<div style=\"max-width:340px;margin:14px auto;border-radius:20px;overflow:hidden;box-shadow:" + boxFx + ";font-family:" + d.font + ";background:" + cardBg + ";\">\n" +
      "  <div style=\"background:" + headerBg + ";padding:28px 20px 36px;text-align:center;color:#fff;position:relative;\">\n" +
      "    <div style=\"width:70px;height:70px;margin:0 auto 10px;border-radius:50%;background:rgba(255,255,255,0.22);display:flex;align-items:center;justify-content:center;font-size:30px;\">♥</div>\n" +
      "    <div style=\"font-size:18px;font-weight:800;\">Welcome Back!</div>\n" +
      "    <div style=\"font-size:11px;opacity:0.85;margin-top:4px;\">Sign in to continue</div>\n" +
      "  </div>\n" +
      "  <div style=\"padding:18px 16px 20px;margin-top:-18px;background:" + cardBg + ";border-radius:18px 18px 0 0;position:relative;\">\n" +
      "    <form onsubmit=\"event.preventDefault();document.getElementById('" + uid + "_l').textContent='✓ Signed in successfully';\">" + formInner + "</form>\n" +
      "    <div id=\"" + uid + "_l\" style=\"margin-top:8px;font-size:12px;font-weight:700;color:#10b981;text-align:center;\"></div>\n" +
      registerRow + "\n  </div>\n</div>";
  }

  // 4. CONTACT FORMS — variants
  if (low.indexOf("contact") !== -1 || low.indexOf("comment") !== -1) {
    var isSingle = low.indexOf("single-line") !== -1 || low.indexOf("inline") !== -1 || low.indexOf("bar") !== -1 || low.indexOf("strip") !== -1;
    var isMini = low.indexOf("mini") !== -1 || low.indexOf("slim") !== -1 || low.indexOf("2-field") !== -1 || low.indexOf("quick") !== -1 || low.indexOf("compact") !== -1;
    var isModal = low.indexOf("modal") !== -1 || low.indexOf("popup") !== -1;
    var formTitle = low.indexOf("comment") !== -1 ? "Leave a Comment" : "Contact Us";
    var btnLabel = low.indexOf("comment") !== -1 ? "Post Comment" : "Send Message";
    if (isSingle) {
      return cardCss + "<div class=\"" + uid + "_box\" style=\"max-width:560px;margin:14px auto;\">\n" +
        "  <form onsubmit=\"event.preventDefault();document.getElementById('" + uid + "_o').textContent='Sent ✓';\" style=\"display:flex;gap:8px;flex-wrap:wrap;align-items:center;\">\n" +
        "    <input type=\"text\" required placeholder=\"Name\" style=\"flex:1;min-width:100px;padding:10px;border-radius:" + d.corner + ";border:1px solid " + d.c.acc + "66;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:" + d.font + ";\">\n" +
        "    <input type=\"email\" required placeholder=\"Email\" style=\"flex:1;min-width:120px;padding:10px;border-radius:" + d.corner + ";border:1px solid " + d.c.acc + "66;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:" + d.font + ";\">\n" +
        "    <button type=\"submit\" style=\"padding:10px 18px;border:none;border-radius:" + d.corner + ";background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;cursor:pointer;white-space:nowrap;\">Send</button>\n" +
        "  </form>\n  <div id=\"" + uid + "_o\" style=\"margin-top:8px;font-size:12px;font-weight:700;color:" + (d.c.isLight ? "#047857" : "#34d399") + ";\"></div>\n</div>";
    }
    if (isMini) {
      return cardCss + "<div class=\"" + uid + "_box\" style=\"max-width:360px;margin:14px auto;\">\n" +
        "  <div style=\"font-size:14px;font-weight:800;color:" + d.c.fg + ";margin-bottom:10px;\">" + formTitle + "</div>\n" +
        "  <form onsubmit=\"event.preventDefault();document.getElementById('" + uid + "_o').textContent='Submitted ✓';\">\n" +
        "    <input type=\"text\" required placeholder=\"Name\" style=\"width:100%;padding:9px;margin-bottom:7px;border-radius:" + d.corner + ";border:1px solid " + d.c.acc + "66;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:" + d.font + ";\">\n" +
        "    <input type=\"email\" required placeholder=\"Email\" style=\"width:100%;padding:9px;margin-bottom:7px;border-radius:" + d.corner + ";border:1px solid " + d.c.acc + "66;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:" + d.font + ";\">\n" +
        "    <button type=\"submit\" style=\"width:100%;padding:10px;border:none;border-radius:" + d.corner + ";background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;cursor:pointer;\">" + btnLabel + "</button>\n" +
        "  </form>\n  <div id=\"" + uid + "_o\" style=\"margin-top:8px;font-size:12px;font-weight:700;color:" + (d.c.isLight ? "#047857" : "#34d399") + ";\"></div>\n</div>";
    }
    // Full polished contact (Contact Sales style)
    var cBg = d.c.isLight ? "#ffffff" : d.c.bg;
    var cInp = d.c.isLight ? "#f8fafc" : d.c.inpBg;
    var cText = d.c.isLight ? "#0f172a" : d.c.fg;
    var cMuted = d.c.isLight ? "#64748b" : d.c.sub;
    return "<div style=\"max-width:480px;margin:14px auto;background:" + cBg + ";border-radius:16px;padding:24px 20px;box-shadow:" + boxFx + ";font-family:" + d.font + ";border:1px solid " + d.c.acc + "22;\">\n" +
      "  <div style=\"font-size:20px;font-weight:800;color:" + cText + ";text-align:center;margin-bottom:6px;\">" + formTitle + "</div>\n" +
      "  <p style=\"text-align:center;font-size:12px;color:" + cMuted + ";margin:0 0 16px;line-height:1.5;\">Let's get this conversation started. Tell us a bit about yourself.</p>\n" +
      "  <form onsubmit=\"event.preventDefault();document.getElementById('" + uid + "_o').textContent='Message sent ✓';\">\n" +
      "    <div style=\"display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;\">\n" +
      "      <div><label style=\"display:block;font-size:11px;font-weight:700;color:" + cMuted + ";margin-bottom:4px;\">First name</label><input type=\"text\" required placeholder=\"\" style=\"width:100%;padding:10px;border-radius:8px;border:1px solid #e2e8f0;background:" + cInp + ";color:" + cText + ";font-family:" + d.font + ";\"></div>\n" +
      "      <div><label style=\"display:block;font-size:11px;font-weight:700;color:" + cMuted + ";margin-bottom:4px;\">Last name</label><input type=\"text\" placeholder=\"\" style=\"width:100%;padding:10px;border-radius:8px;border:1px solid #e2e8f0;background:" + cInp + ";color:" + cText + ";font-family:" + d.font + ";\"></div>\n" +
      "    </div>\n" +
      "    <label style=\"display:block;font-size:11px;font-weight:700;color:" + cMuted + ";margin-bottom:4px;\">Work Email</label>\n" +
      "    <input type=\"email\" required placeholder=\"\" style=\"width:100%;padding:10px;margin-bottom:10px;border-radius:8px;border:1px solid #e2e8f0;background:" + cInp + ";color:" + cText + ";font-family:" + d.font + ";\">\n" +
      "    <label style=\"display:block;font-size:11px;font-weight:700;color:" + cMuted + ";margin-bottom:4px;\">Message</label>\n" +
      "    <textarea required rows=\"4\" placeholder=\"\" style=\"width:100%;padding:10px;margin-bottom:14px;border-radius:8px;border:1px solid #e2e8f0;background:" + cInp + ";color:" + cText + ";font-family:" + d.font + ";resize:vertical;\"></textarea>\n" +
      "    <button type=\"submit\" style=\"width:100%;padding:12px;border:none;border-radius:8px;background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;font-size:14px;cursor:pointer;\">" + btnLabel + "</button>\n" +
      "  </form>\n" +
      "  <div id=\"" + uid + "_o\" style=\"margin-top:10px;font-size:12px;font-weight:700;text-align:center;color:#10b981;\"></div>\n" +
      "</div>";
  }

  // 5. HTML CODE VIEWER / LIVE PREVIEW
  if (low.indexOf("html code viewer") !== -1 || low.indexOf("live html preview") !== -1 || low.indexOf("html viewer") !== -1) {
    return cardCss +
      "<div class=\"" + uid + "_box\" style=\"max-width:640px;margin:14px auto;\">\n" +
      "  <div style=\"font-size:14px;font-weight:800;color:" + d.c.fg + ";margin-bottom:8px;\">HTML Code Viewer / Live Preview</div>\n" +
      "  <textarea id=\"" + uid + "_code\" placeholder=\"Yahan apna HTML / CSS / JS code paste karein...\" style=\"width:100%;min-height:120px;padding:10px;border-radius:" + d.corner + ";border:1.5px solid " + d.c.acc + "88;background:" + d.c.inpBg + ";color:" + d.c.fg + ";font-family:monospace;font-size:12px;resize:vertical;\"></textarea>\n" +
      "  <button type=\"button\" style=\"margin-top:8px;width:100%;padding:10px;border:none;border-radius:" + d.corner + ";background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;cursor:pointer;\" onclick=\"(function(){var c=document.getElementById('" + uid + "_code').value;var f=document.getElementById('" + uid + "_frame');if(f){f.srcdoc=c;}})();\">Run / Preview</button>\n" +
      "  <div style=\"margin-top:10px;font-size:12px;font-weight:700;color:" + d.c.sub + ";\">Preview:</div>\n" +
      "  <iframe id=\"" + uid + "_frame\" sandbox=\"allow-scripts\" style=\"width:100%;height:220px;margin-top:6px;border:1px solid " + d.c.acc + "55;border-radius:" + d.corner + ";background:#fff;\"></iframe>\n" +
      "</div>";
  }

  // 5. LOADERS / CIRCLE SPINNERS — real CSS animations (100 styles × 1000 variants)
  if (low.indexOf("loader") !== -1 || low.indexOf("spinner") !== -1 || low.indexOf("skeleton") !== -1 || low.indexOf("loading") !== -1) {
    var loaderInner = "";
    var loaderCss = "";
    var styleId = d.variantNum % 12;
    // Force style from category name keywords
    if (low.indexOf("wave") !== -1) styleId = 4;
    else if (low.indexOf("skeleton") !== -1) styleId = 5;
    else if (low.indexOf("dot orbit") !== -1 || low.indexOf("orbit") !== -1) styleId = 1;
    else if (low.indexOf("dual") !== -1 || low.indexOf("double") !== -1) styleId = 2;
    else if (low.indexOf("dash") !== -1 || low.indexOf("tick") !== -1) styleId = 3;
    else if (low.indexOf("bar ring") !== -1 || low.indexOf("segment") !== -1) styleId = 6;
    else if (low.indexOf("pulse ring") !== -1) styleId = 7;
    else if (low.indexOf("gradient arc") !== -1 || low.indexOf("arc") !== -1) styleId = 8;
    else if (low.indexOf("ripple") !== -1) styleId = 9;
    else if (low.indexOf("hourglass") !== -1) styleId = 10;
    else if (low.indexOf("bounce") !== -1 && low.indexOf("dot") !== -1) styleId = 11;

    var size = 52 + ((d.variantNum % 5) * 8);
    var thick = 3 + (d.variantNum % 4);
    var speed = (0.7 + ((d.variantNum % 6) * 0.12)).toFixed(2);

    if (styleId === 4) {
      loaderCss = "@keyframes " + uid + "_w{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}." + uid + "_wave{display:flex;align-items:flex-end;gap:5px;height:40px}." + uid + "_wave i{display:block;width:6px;height:36px;border-radius:4px;background:" + grad + ";animation:" + uid + "_w " + speed + "s ease-in-out infinite}." + uid + "_wave i:nth-child(2){animation-delay:.1s}." + uid + "_wave i:nth-child(3){animation-delay:.2s}." + uid + "_wave i:nth-child(4){animation-delay:.3s}." + uid + "_wave i:nth-child(5){animation-delay:.4s}";
      loaderInner = "<div class=\"" + uid + "_wave\"><i></i><i></i><i></i><i></i><i></i></div>";
    } else if (styleId === 5) {
      loaderCss = "@keyframes " + uid + "_sk{0%{background-position:200% 0}100%{background-position:-200% 0}}." + uid + "_sk{width:240px}." + uid + "_sk b{display:block;height:12px;border-radius:6px;margin:0 auto 10px;background:linear-gradient(90deg," + d.c.inpBg + " 25%," + d.c.acc + "55 50%," + d.c.inpBg + " 75%);background-size:200% 100%;animation:" + uid + "_sk 1.3s linear infinite}." + uid + "_sk b:nth-child(1){width:65%}." + uid + "_sk b:nth-child(2){width:100%}." + uid + "_sk b:nth-child(3){width:50%}";
      loaderInner = "<div class=\"" + uid + "_sk\"><b></b><b></b><b></b></div>";
    } else if (styleId === 1) {
      // Dot orbit circle
      var dots = "";
      for (var di = 0; di < 12; di++) {
        dots += "<i style=\"--i:" + di + "\"></i>";
      }
      loaderCss = "@keyframes " + uid + "_orb{to{transform:rotate(360deg)}}." + uid + "_orb{position:relative;width:" + size + "px;height:" + size + "px;animation:" + uid + "_orb " + speed + "s linear infinite}." + uid + "_orb i{position:absolute;left:50%;top:0;width:8px;height:8px;margin-left:-4px;border-radius:50%;background:" + d.c.acc + ";transform-origin:50% " + (size / 2) + "px;transform:rotate(calc(var(--i)*30deg));opacity:calc(0.25 + var(--i)*0.06);box-shadow:0 0 8px " + d.c.acc + "}";
      loaderInner = "<div class=\"" + uid + "_orb\">" + dots + "</div>";
    } else if (styleId === 2) {
      // Dual ring
      loaderCss = "@keyframes " + uid + "_d1{to{transform:rotate(360deg)}}@keyframes " + uid + "_d2{to{transform:rotate(-360deg)}}." + uid + "_dual{position:relative;width:" + size + "px;height:" + size + "px}." + uid + "_dual:before,." + uid + "_dual:after{content:\"\";position:absolute;inset:0;border-radius:50%;border:" + thick + "px solid transparent}." + uid + "_dual:before{border-top-color:" + d.c.acc + ";border-right-color:" + d.c.acc + ";animation:" + uid + "_d1 " + speed + "s linear infinite}." + uid + "_dual:after{inset:8px;border-bottom-color:" + d.c.acc2 + ";border-left-color:" + d.c.acc2 + ";animation:" + uid + "_d2 " + (parseFloat(speed) * 1.2).toFixed(2) + "s linear infinite}";
      loaderInner = "<div class=\"" + uid + "_dual\"></div>";
    } else if (styleId === 3) {
      // Dashed ticks around circle
      var ticks = "";
      for (var ti = 0; ti < 12; ti++) ticks += "<i style=\"--i:" + ti + "\"></i>";
      loaderCss = "@keyframes " + uid + "_tk{to{transform:rotate(360deg)}}." + uid + "_tk{position:relative;width:" + size + "px;height:" + size + "px;animation:" + uid + "_tk " + speed + "s linear infinite}." + uid + "_tk i{position:absolute;left:50%;top:2px;width:3px;height:" + (10 + (d.variantNum % 6)) + "px;margin-left:-1.5px;border-radius:2px;background:" + d.c.acc + ";transform-origin:50% " + (size / 2 - 2) + "px;transform:rotate(calc(var(--i)*30deg));opacity:calc(0.2 + var(--i)*0.07)}";
      loaderInner = "<div class=\"" + uid + "_tk\">" + ticks + "</div>";
    } else if (styleId === 6) {
      // Segment bars ring
      var segs = "";
      for (var si = 0; si < 8; si++) segs += "<i style=\"--i:" + si + "\"></i>";
      loaderCss = "@keyframes " + uid + "_sg{0%{opacity:.2}50%{opacity:1}100%{opacity:.2}}." + uid + "_sg{position:relative;width:" + size + "px;height:" + size + "px}." + uid + "_sg i{position:absolute;left:50%;top:0;width:6px;height:14px;margin-left:-3px;border-radius:3px;background:" + d.c.acc + ";transform-origin:50% " + (size / 2) + "px;transform:rotate(calc(var(--i)*45deg));animation:" + uid + "_sg 1s ease-in-out infinite;animation-delay:calc(var(--i)*0.1s)}";
      loaderInner = "<div class=\"" + uid + "_sg\">" + segs + "</div>";
    } else if (styleId === 7) {
      loaderCss = "@keyframes " + uid + "_pr{0%{transform:scale(.7);opacity:1}100%{transform:scale(1.35);opacity:0}}." + uid + "_pr{position:relative;width:" + size + "px;height:" + size + "px}." + uid + "_pr:before,." + uid + "_pr:after{content:\"\";position:absolute;inset:0;border-radius:50%;border:2px solid " + d.c.acc + ";animation:" + uid + "_pr 1.4s ease-out infinite}." + uid + "_pr:after{animation-delay:.7s}";
      loaderInner = "<div class=\"" + uid + "_pr\"></div>";
    } else if (styleId === 8) {
      loaderCss = "@keyframes " + uid + "_arc{to{transform:rotate(360deg)}}." + uid + "_arc{width:" + size + "px;height:" + size + "px;border-radius:50%;background:conic-gradient(from 0deg," + d.c.acc + ",transparent 70%);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - " + (thick + 2) + "px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - " + (thick + 2) + "px),#000 0);animation:" + uid + "_arc " + speed + "s linear infinite}";
      loaderInner = "<div class=\"" + uid + "_arc\"></div>";
    } else if (styleId === 9) {
      loaderCss = "@keyframes " + uid + "_rp{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.2);opacity:0}}." + uid + "_rp{position:relative;width:" + size + "px;height:" + size + "px}." + uid + "_rp span{position:absolute;inset:0;border-radius:50%;border:2px solid " + d.c.acc + ";animation:" + uid + "_rp 1.6s ease-out infinite}." + uid + "_rp span:nth-child(2){animation-delay:.4s}." + uid + "_rp span:nth-child(3){animation-delay:.8s}";
      loaderInner = "<div class=\"" + uid + "_rp\"><span></span><span></span><span></span></div>";
    } else if (styleId === 10) {
      loaderCss = "@keyframes " + uid + "_hg{0%{transform:rotate(0)}50%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}." + uid + "_hg{width:" + (size * 0.55) + "px;height:" + size + "px;border:" + thick + "px solid " + d.c.acc + ";border-radius:50% 50% 50% 50% / 15% 15% 85% 85%;animation:" + uid + "_hg " + (parseFloat(speed) * 1.5).toFixed(2) + "s ease-in-out infinite;box-shadow:0 0 12px " + d.c.acc + "66}";
      loaderInner = "<div class=\"" + uid + "_hg\"></div>";
    } else if (styleId === 11) {
      loaderCss = "@keyframes " + uid + "_bd{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}." + uid + "_bd{display:flex;gap:10px}." + uid + "_bd i{width:14px;height:14px;border-radius:50%;background:" + d.c.acc + ";animation:" + uid + "_bd 1.2s ease-in-out infinite}." + uid + "_bd i:nth-child(2){animation-delay:.15s}." + uid + "_bd i:nth-child(3){animation-delay:.3s}";
      loaderInner = "<div class=\"" + uid + "_bd\"><i></i><i></i><i></i></div>";
    } else {
      // Classic circle ring (default)
      loaderCss = "@keyframes " + uid + "_spin{to{transform:rotate(360deg)}}." + uid + "_spin{width:" + size + "px;height:" + size + "px;border-radius:50%;border:" + thick + "px solid " + d.c.acc + "28;border-top-color:" + d.c.acc + ";border-right-color:" + d.c.acc2 + ";animation:" + uid + "_spin " + speed + "s linear infinite;box-shadow:" + (d.glow !== "none" ? d.glow : "0 0 16px " + d.c.acc + "44") + "}";
      loaderInner = "<div class=\"" + uid + "_spin\" role=\"status\" aria-label=\"Loading\"></div>";
    }

    return "\n" +
      "<div style=\"padding:32px 16px;text-align:center;background:transparent;\">\n" +
      "  <div style=\"display:inline-flex;flex-direction:column;align-items:center;gap:14px;padding:22px 26px;border-radius:" + d.corner + ";border:1px solid " + d.c.acc + "40;background:" + d.c.bg + ";box-shadow:" + boxFx + ";" + animApply + "\">\n" +
      "    " + loaderInner + "\n" +
      "    <div style=\"font-size:11px;font-weight:700;color:" + d.c.acc + ";font-family:" + d.font + ";letter-spacing:.4px;opacity:.9;\">Loading...</div>\n" +
      "  </div>\n" +
      "</div>";
  }

  // 6. PROGRESS BARS
  if (low.indexOf("progress") !== -1 || low.indexOf("skill bar") !== -1) {
    var pct = 55 + (d.variantNum % 40);
    return cardCss +
      "<div class=\"" + uid + "_box\" style=\"max-width:360px;margin:14px auto;\">\n" +
      "  <div style=\"height:12px;border-radius:999px;background:" + d.c.inpBg + ";overflow:hidden;border:1px solid " + d.c.acc + "44;\">\n" +
      "    <div style=\"height:100%;width:" + pct + "%;border-radius:999px;background:" + grad + ";box-shadow:" + (d.glow !== "none" ? d.glow : "none") + ";\"></div>\n" +
      "  </div>\n" +
      "  <div style=\"margin-top:8px;font-size:12px;font-weight:800;color:" + d.c.fg + ";\">" + pct + "%</div>\n" +
      "</div>";
  }

  // 7b. CALENDAR
  if (low.indexOf("calendar") !== -1 || low.indexOf("date picker") !== -1) {
    var months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    var now = new Date();
    var y = now.getFullYear();
    var m = now.getMonth();
    var firstDay = new Date(y, m, 1).getDay();
    var daysInMonth = new Date(y, m + 1, 0).getDate();
    var cells = "";
    for (var i = 0; i < firstDay; i++) cells += "<div></div>";
    for (var d = 1; d <= daysInMonth; d++) {
      var isToday = (d === now.getDate());
      cells += "<div style=\"padding:8px 4px;text-align:center;border-radius:8px;font-size:12px;font-weight:" + (isToday ? "800" : "600") + ";background:" + (isToday ? grad : "transparent") + ";color:" + (isToday ? "#fff" : d.c.fg) + ";\">" + d + "</div>";
    }
    return cardCss +
      "<div class=\"" + uid + "_box\" style=\"max-width:360px;margin:14px auto;\">\n" +
      "  <div style=\"display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;\">\n" +
      "    <div style=\"font-size:15px;font-weight:800;color:" + d.c.fg + ";\">" + months[m] + " " + y + "</div>\n" +
      "    <div style=\"font-size:11px;color:" + d.c.sub + ";\">Calendar</div>\n" +
      "  </div>\n" +
      "  <div style=\"display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-bottom:6px;font-size:10px;font-weight:700;color:" + d.c.sub + ";text-align:center;\">\n" +
      "    <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>\n" +
      "  </div>\n" +
      "  <div style=\"display:grid;grid-template-columns:repeat(7,1fr);gap:4px;\">" + cells + "</div>\n" +
      "</div>";
  }

  // 7. CLOCKS / TIMERS
  if (low.indexOf("clock") !== -1 || low.indexOf("stopwatch") !== -1 || low.indexOf("countdown") !== -1 || low.indexOf("timer") !== -1) {
    return cardCss +
      "<div class=\"" + uid + "_box\" style=\"max-width:320px;margin:14px auto;text-align:center;\">\n" +
      "  <div id=\"" + uid + "_clk\" style=\"font-size:28px;font-weight:900;letter-spacing:2px;font-family:monospace;color:" + d.c.fg + ";\">--:--:--</div>\n" +
      "  <script>(function(){var el=document.getElementById('" + uid + "_clk');function t(){var n=new Date();if(el)el.textContent=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0')+':'+String(n.getSeconds()).padStart(2,'0');}t();setInterval(t,1000);})();<\/script>\n" +
      "</div>";
  }

  // 8. ALL OTHER CATEGORIES — clean themed card (no category name / design # in code)
  var shortTitle = activeCat.replace(/^\d+\s+/, "").replace(/\s+\d+$/, "") || "Component";
  if (shortTitle.length > 28) shortTitle = shortTitle.slice(0, 26) + "…";
  return cardCss +
    "<div class=\"" + uid + "_box\" style=\"max-width:440px;margin:14px auto;\">\n" +
    (innerHtml || "") +
    "  <div style=\"font-size:14px;font-weight:800;color:" + d.c.fg + ";margin-bottom:8px;position:relative;z-index:1;\">" + escapeHtml(shortTitle) + "</div>\n" +
    "  <p style=\"margin:0 0 12px;font-size:12px;color:" + d.c.sub + ";line-height:1.5;position:relative;z-index:1;\">" + safePrompt + "</p>\n" +
    "  <button type=\"button\" onclick=\"document.getElementById('" + uid + "_o').textContent='Ready ✓';\" style=\"position:relative;z-index:1;padding:10px 22px;border:none;border-radius:" + d.corner + ";background:" + grad + ";color:#fff;font-family:" + d.font + ";font-weight:800;font-size:12px;cursor:pointer;box-shadow:" + boxFx + ";\">Get Started</button>\n" +
    "  <div id=\"" + uid + "_o\" style=\"margin-top:8px;font-size:11.5px;font-weight:700;color:" + d.c.acc + ";position:relative;z-index:1;\"></div>\n" +
    "</div>";
}

window.switchResultTab = function(mode) {
  var edBox = document.getElementById("codeEditorBox");
  var pvBox = document.getElementById("codePreviewBox");
  var edBtn = document.getElementById("editorTabBtn");
  var pvBtn = document.getElementById("previewTabBtn");
  if (mode === "preview") {
    if (edBox) edBox.style.display = "none";
    if (pvBox) {
      var raw = edBox ? edBox.textContent : "";
      syncPreviewWithEditor(raw);
      pvBox.style.display = "block";
    }
    if (edBtn) edBtn.style.borderColor = "var(--border)";
    if (pvBtn) pvBtn.style.borderColor = "var(--accent, var(--orange))";
  } else {
    if (pvBox) pvBox.style.display = "none";
    if (edBox) edBox.style.display = "block";
    if (pvBtn) pvBtn.style.borderColor = "var(--border)";
    if (edBtn) edBtn.style.borderColor = "var(--accent, var(--orange))";
  }
};

window.openFullPreview = function() {
  var overlay = document.getElementById("vgFullPreview");
  var body = document.getElementById("vgFullPreviewBody");
  var title = document.getElementById("fpTitle");
  var edBox = document.getElementById("codeEditorBox");
  var catEl = document.getElementById("categorySelect");
  if (!overlay || !body) return;
  var code = edBox ? edBox.textContent : "";
  var clean = String(code || "").replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  body.innerHTML = clean || "<p style='padding:20px;color:#333;'>Generate a design first.</p>";
  if (title) title.textContent = (catEl && catEl.value) ? catEl.value : "Full Preview";
  overlay.style.display = "flex";
  try { document.body.style.overflow = "hidden"; } catch (e) {}
};

window.closeFullPreview = function() {
  var overlay = document.getElementById("vgFullPreview");
  if (overlay) overlay.style.display = "none";
  try { document.body.style.overflow = ""; } catch (e) {}
};

window.handleGenerateClick = function() {
  var pEl = document.getElementById("promptInput");
  var catEl = document.getElementById("categorySelect");
  var errEl = document.getElementById("errorMessageContainer");
  var edBox = document.getElementById("codeEditorBox");
  var catVal = catEl ? catEl.value : "0001 Age Calculator";
  var promptVal = pEl ? pEl.value.trim() : "";
  if (!promptVal) {
    var cleanName = String(catVal || "").replace(/^\d+\s+/, "");
    promptVal = "Create a complete working " + cleanName + " with full interactive functionality";
    if (pEl) pEl.value = promptVal;
  }
  if (errEl) errEl.innerHTML = "";

  var genBtn = document.getElementById("generateBtn");
  var btnLoader = document.getElementById("btnLoader");
  var numEl = document.getElementById("vgLoaderPercent");
  var btnText = genBtn ? genBtn.querySelector(".btn-text") : null;
  if (genBtn && genBtn.disabled) return;
  if (genBtn) genBtn.disabled = true;
  if (btnText) btnText.style.display = "none";
  if (btnLoader) { btnLoader.style.display = "inline-flex"; btnLoader.classList.add("active"); }

  var pct = 1;
  if (numEl) numEl.textContent = "1";
  var timer = setInterval(function() {
    if (pct < 99) {
      pct += 7;
      if (pct > 99) pct = 99;
      if (numEl) numEl.textContent = String(pct);
    }
  }, 90);

  setTimeout(function() {
    clearInterval(timer);
    pct = 100;
    if (numEl) numEl.textContent = "100";
    var generatedCode = generateLocalCategoryCode(promptVal, catVal);
    if (edBox) edBox.textContent = generatedCode;
    syncPreviewWithEditor(generatedCode);
    var finalCat = (document.getElementById("categorySelect") || {}).value || catVal;
    var meta = document.getElementById("vgDesignMeta");
    var metaName = document.getElementById("vgDesignMetaName");
    var metaNum = document.getElementById("vgDesignMetaNum");
    if (meta) meta.style.display = "flex";
    if (metaName) metaName.textContent = finalCat;
    if (metaNum) metaNum.textContent = "Design #" + (window.vgLastVariantNum || 1);
    saveHistory(promptVal, generatedCode, finalCat);
    if (typeof window.switchResultTab === "function") window.switchResultTab("preview");
    // refresh full preview body if open
    var fp = document.getElementById("vgFullPreview");
    if (fp && fp.style.display === "flex" && typeof window.openFullPreview === "function") {
      window.openFullPreview();
    }
    setTimeout(function() {
      if (btnLoader) { btnLoader.classList.remove("active"); btnLoader.style.display = "none"; }
      if (btnText) btnText.style.display = "inline-flex";
      if (genBtn) genBtn.disabled = false;
    }, 120);
  }, 1200);
};

window.loadHistoryIntoGenerator = function(index) {
  var item = historyLogs[index];
  if (!item) return;
  var pEl = document.getElementById("promptInput");
  var edBox = document.getElementById("codeEditorBox");
  var codeText = item.code || item.imageUrl || "";
  if (pEl) pEl.value = item.prompt;
  if (edBox) edBox.textContent = codeText;
  syncPreviewWithEditor(codeText);
  window.switchResultTab("editor");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.copyHistoryPrompt = function(index) {
  var item = historyLogs[index];
  var codeToCopy = (item && item.code) ? item.code : (item ? item.prompt : "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(codeToCopy).then(function() { alert("Code Copied!"); });
  }
};

/* INSTANT JAVASCRIPT ARTICLE LANGUAGE SWITCHER */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Code Builder PRO – Complete User Guide (Aam Bolchal)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन कोड बिल्डर PRO – पूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन कोड बिल्डर PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Code Builder PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون کوڈ بلڈر PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];
  var ITEMS = [{"r": "Aaj ke digital zamane mein har blogger, web developer, freelancer aur creator ko rozana naye widgets, buttons, forms, cards aur responsive landing pages ki zaroorat padti hai. Har chhoti cheez shuru se haath se likhna waqt leta hai, isliye <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> par Code Builder PRO ko ek fast aur practical browser utility ke roop mein banaya gaya hai. Aap apni zaroorat simple words mein likhte hain aur turant HTML, CSS aur JavaScript ka ready structure mil jata hai.", "rh": "आज के डिजिटल ज़माने में हर ब्लॉगर, वेब डेवलपर, फ़्रीलांसर और क्रिएटर को रोज़ाना नए widgets, बटन, फ़ॉर्म, कार्ड और रिस्पॉन्सिव लैंडिंग पेज की ज़रूरत पड़ती है. हर छोटी चीज़ शुरू से हाथ से लिखना समय लेता है, इसलिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr टूल Zone</a> पर Code Builder PRO को एक तेज़ और व्यावहारिक ब्राउज़र यूटिलिटी के रूप में बनाया गया है. आप अपनी ज़रूरत सरल शब्दों में लिखते हैं और तुरंत HTML, CSS और JavaScript का तैयार स्ट्रक्चर मिल जाता है.", "h": "आज के डिजिटल दौर में हर ब्लॉगर, वेब डेवलपर, फ़्रीलांसर और क्रिएटर को रोज़ाना नए विजेट, बटन, फ़ॉर्म, कार्ड और रिस्पॉन्सिव लैंडिंग पेज की आवश्यकता पड़ती है। हर छोटा हिस्सा शून्य से कोडिंग करने में काफी समय ले सकता है, इसलिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर Code Builder PRO को एक तेज़ और उपयोगी ब्राउज़र टूल के रूप में तैयार किया गया है। आप अपनी आवश्यकता सरल शब्दों में लिखते हैं और तुरंत HTML, CSS और JavaScript का कोड प्राप्त कर सकते हैं।", "e": "In modern web publishing and front-end development, bloggers, creators, and builders frequently need clean buttons, forms, cards, navigation bars, and interactive sections without writing boilerplate from scratch every single time. On <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a>, Code Builder PRO brings prompt-driven code generation, live preview, history storage, recovery, and backup into one responsive workspace.", "u": "آج کے ڈیجیٹل دور میں ہر بلاگر، ویب ڈویلپر اور کریئیٹر کو روزانہ نئے بٹنز، فارمز، کارڈز اور رسپانسیو پیجز کی ضرورت پڑتی ہے۔ ہر حصہ شروع سے کوڈ کرنے میں وقت لگتا ہے، اس لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر Code Builder PRO کو ایک تیز براؤزر ٹول کے طور پر تیار کیا گیا ہے۔ آپ سادہ الفاظ میں اپنی ضرورت لکھتے ہیں اور فوری طور پر HTML، CSS اور JavaScript کا کوڈ حاصل کر لیتے ہیں۔"}, {"r": "1. Code Builder PRO Kya Hai aur Kaise Kaam Karta Hai?", "rh": "1. Code Builder PRO क्या है और कैसे काम करता है?", "h": "1. Code Builder PRO क्या है और कैसे काम करता है?", "e": "1. What Is Code Builder PRO and How Does It Work?", "u": "1. Code Builder PRO کیا ہے اور کیسے کام کرتا ہے؟"}, {"r": "Is tool ki sabse badi khoobi yeh hai ki yeh seedha browser mein chalta hai, kisi bhaari desktop setup ki zaroorat nahi padti, aur left-to-right alignment ke saath bina kisi right-side overflow ya bhaagne wali layout ke smooth kaam karta hai. Chaahe aap mobile phone par Blogger template edit kar rahe hon ya desktop par naya component test kar rahe hon, aapko ek saaf aur structured workflow milta hai.", "rh": "इस टूल की सबसे बड़ी ख़ूबी यह है की यह सीधा ब्राउज़र में चलता है, किसी भारी डेस्कटॉप सेटअप की ज़रूरत नहीं पड़ती, और left-to-right अलाइनमेंट के साथ बिना किसी दाईं तरफ़ overflow या भागने वाली लेआउट के स्मूथ काम करता है. चाहे आप मोबाइल फ़ोन पर ब्लॉगर टेम्पलेट एडिट कर रहे हों या डेस्कटॉप पर नया कॉम्पोनेंट टेस्ट कर रहे हों, आपको एक साफ़ और व्यवस्थित वर्कफ़्लो मिलता है.", "h": "इस टूल की सबसे बड़ी विशेषता यह है कि यह सीधे ब्राउज़र में चलता है, किसी भारी डेस्कटॉप सेटअप की आवश्यकता नहीं पड़ती, और साफ़ लेआउट के साथ बिना किसी दाईं ओर फैलाव या खिसकने की समस्या के सहजता से काम करता है। चाहे आप मोबाइल फ़ोन पर ब्लॉगर टेम्पलेट संपादित कर रहे हों या डेस्कटॉप पर नया घटक परख रहे हों, आपको एक व्यवस्थित कार्यप्रवाह मिलता ہے۔", "e": "Because Code Builder PRO runs directly in your browser with locked container widths and clean overflow rules, the layout stays aligned without drifting or spilling off the right edge on mobile screens. Whether you are prototyping a Blogger widget on an Android phone or testing a card layout on desktop, everything remains accessible in one place.", "u": "چونکہ یہ ٹول براہِ راست براؤزر میں چلتا ہے اور اس کا لے آؤٹ مکمل طور پر کنٹرولڈ ہے، اس لیے موبائل یا ڈیسک ٹاپ کسی بھی اسکرین پر یہ دائیں جانب نہیں بھاگتا اور صاف نظر آتا ہے۔ آپ آسانی سے بلاگر وجٹس اور ویب کمپوننٹس بنا سکتے ہیں۔"}, {"r": "Point 1.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 1.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 1.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 1.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 1.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 1.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 1.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 1.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 1.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 1.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Bina API Key Ke Fast Generation:</strong> Aapko alag se paid subscription ya complex key configuration ki zaroorat nahi hai; prompt likhein aur seedha generate karein.", "rh": "<strong>बिना API Key के तेज़ Generation:</strong> आपको अलग से पेड सब्सक्रिप्शन या जटिल की कॉन्फ़िगरेशन की ज़रूरत नहीं है; प्रॉम्प्ट लिखें और सीधा जनरेट करें.", "h": "<strong>बिना API Key के तेज़ जनरेशन:</strong> आपको अलग से किसी जटिल सेटअप की आवश्यकता नहीं है; प्रॉम्प्ट लिखें और सीधे कोड तैयार करें।", "e": "<strong>Keyless Generation Workflow:</strong> Enter your request and generate standalone HTML, CSS, and JavaScript without hunting for third-party API keys.", "u": "<strong>بغیر API Key کے فوری جنریشن:</strong> پرامپٹ لکھیں اور براہِ راست HTML، CSS اور JavaScript کوڈ حاصل کریں۔"}, {"r": "<strong>Editor Aur Live Preview Dono Saath:</strong> Code tab mein markup aur styles dekhein aur Preview tab mein visual result turant check karein.", "rh": "<strong>एडिटर और लाइव प्रीव्यू दोनों साथ:</strong> कोड टैब में मार्कअप और स्टाइल देखें और प्रीव्यू टैब में विज़ुअल रिज़ल्ट तुरंत चेक करें.", "h": "<strong>एडिटर और लाइव प्रीव्यू साथ-साथ:</strong> कोड टैब में संरचना देखें और प्रीव्यू टैब में दृश्य परिणाम तुरंत जांचें।", "e": "<strong>Dual Editor and Preview Views:</strong> Inspect generated markup in the editor or switch to the visual preview to verify layout and styling right away.", "u": "<strong>ایڈیٹر اور لائیو پری ویو:</strong> کوڈ ٹیب میں ڈھانچہ دیکھیں اور پری ویو ٹیب میں فوری نتیجہ چیک کریں۔"}, {"r": "<strong>Blogger Aur Custom HTML Ke Liye Tayar:</strong> Nikalne wale code ko apne Blogger HTML gadgets, pages ya standalone files mein aasaani se paste kiya ja sakta hai.", "rh": "<strong>ब्लॉगर और कस्टम HTML के लिए तैयार:</strong> निकलने वाले कोड को अपने ब्लॉगर HTML गैजेट, पेज या स्टैंडअलोन फ़ाइल में आसानी से पेस्ट किया जा सकता है.", "h": "<strong>ब्लॉगर और कस्टम HTML के लिए उपयुक्त:</strong> प्राप्त कोड को अपने ब्लॉगर HTML गैजेट, पेज या स्वतंत्र फ़ाइल में आसानी से लगाया जा सकता है।", "e": "<strong>Blogger and Static Page Friendly:</strong> Copy generated snippets into Blogger HTML/JavaScript gadgets, custom pages, or standalone web files.", "u": "<strong>بلاگر اور ویب پیجز کے لیے موزوں:</strong> تیار شدہ کوڈ کو بلاگر HTML گیجٹس یا ویب پیجز میں آسانی سے شامل کریں۔"}, {"r": "<strong>Workflow Detail 1.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 1.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 1.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 1.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 1.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 1.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 1.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 1.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 1.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 1.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Practical Rule:</strong> Jitna clear aap batayenge ki layout kaisa hona chahiye, colors kaunse chahiye aur mobile par kaise dikhna chahiye, utna hi clean pehla draft milta hai.", "rh": "<strong>व्यावहारिक नियम:</strong> जितना साफ़ आप बताएँगे की लेआउट कैसा होना चाहिए, रंग कौनसे चाहिए और मोबाइल पर कैसे दिखना चाहिए, उतना ही साफ़ पहला ड्राफ़्ट मिलता है.", "h": "<strong>व्यावहारिक नियम:</strong> जितना स्पष्ट आप बताएँगे कि लेआउट कैसा हो, रंग कैसे हों और मोबाइल पर व्यवहार कैसा रहे, उतना ही बेहतर पहला ड्राफ़्ट प्राप्त होता है।", "e": "<strong>Practical Tip:</strong> Specify layout structure, color tone, spacing, and mobile responsiveness clearly in your prompt to get cleaner first-draft code.", "u": "<strong>اہم اصول:</strong> لے آؤٹ، رنگوں اور موبائل رسپانسیو ہونے کی وضاحت جتنی واضح ہوگی، کوڈ اتنا ہی بہتر بنے گا۔"}, {"r": "2. Header Bar, Four Action Buttons Aur Three-Line Menu Ka Istemal", "rh": "2. हेडर बार, चार एक्शन बटन और थ्री-लाइन मेनू का उपयोग", "h": "2. हेडर बार, चार एक्शन बटन और थ्री-लाइन मेनू का उपयोग", "e": "2. Using the Header Bar, Four Action Buttons, and Three-Line Menu", "u": "2. ہیڈر بار، چار بٹنز اور تھری لائن مینو کا استعمال"}, {"r": "Upar wale header bar mein animated squares aur clean heading ke saath ek chhoti single-line subtitle rakhi gayi hai jo ek hi line mein rehti hai aur doosri line mein wrap nahi hoti. Iske neeche char main action buttons diye gaye hain jinse aap turant theme badal sakte hain, dark ya light mode switch kar sakte hain, deleted items ke liye recovery khol sakte hain, aur apni history ka backup le sakte hain.", "rh": "ऊपर वाले हेडर बार में एनिमेटेड स्क्वेयर और साफ़ हेडिंग के साथ एक छोटी सिंगल-लाइन सबटाइटल रखी गई है जो एक ही लाइन में रहती है और दूसरी लाइन में रैप नहीं होती. इसके नीचे चार मुख्य एक्शन बटन दिए गए हैं जिनसे आप तुरंत थीम बदल सकते हैं, डार्क या लाइट मोड स्विच कर सकते हैं, डिलीट आइटम के लिए रिकवरी खोल सकते हैं, और अपनी हिस्ट्री का बैकअप ले सकते हैं.", "h": "ऊपरी हेडर बार में एनिमेटेड आकृतियों और साफ़ शीर्षक के साथ एक संक्षिप्त एक-पंक्ति उपशीर्षक दिया गया है जो एक ही लाइन में रहता है और अगली पंक्ति में नहीं टूटता। इसके नीचे चार मुख्य बटन दिए गए हैं जिनसे आप थीम बदल सकते हैं, डार्क या लाइट मोड चुन सकते हैं, रिकवरी खोल सकते हैं और बैकअप बना सकते हैं।", "e": "The top header panel combines subtle floating square motion, a clear heading, and a concise single-line subtitle that stays on one line without wrapping onto a second row. Right beneath it, four action buttons let you cycle color themes, toggle dark or light mode, open the recovery view, and manage JSON backups.", "u": "ہیڈر بار میں اینی میٹڈ عناصر اور واضح عنوان کے ساتھ ایک مختصر سنگل لائن سب ٹائٹل رکھا گیا ہے جو ایک ہی لائن میں رہتا ہے۔ اس کے نیچے چار بٹن دیے گئے ہیں جن سے آپ تھیم، ڈارک/لائٹ موڈ، ریکوری اور بیک اپ کنٹرول کر سکتے ہیں۔"}, {"r": "Baaye taraf three-line menu button dabane par ek slide-out drawer khulta hai jisme Home, Privacy Policy, Disclaimer, Terms of Service, About Us aur social media links aasaani se milte hain. Agar aap kisi sub-view ya menu mein hain to back navigation ya close controls ke zariye wapas main tool page par aana aasaan rehta hai.", "rh": "बाईं तरफ़ थ्री-लाइन मेनू बटन दबाने पर एक स्लाइड-आउट ड्रॉअर खुलता है जिसमें होम, प्राइवेसी पॉलिसी, डिस्क्लेमर, टर्म्स ऑफ़ सर्विस, अबाउट अस और सोशल मीडिया लिंक आसानी से मिलते हैं. अगर आप किसी सब-व्यू या मेनू में हैं तो बैक नेविगेशन या क्लोज़ कंट्रोल के ज़रिए वापस मुख्य टूल पेज पर आना आसान रहता है.", "h": "बाईं ओर थ्री-लाइन मेनू बटन दबाने पर एक स्लाइड-आउट मेनू खुलता है जिसमें Home, Privacy Policy, Disclaimer, Terms of Service, About Us और सोशल मीडिया लिंक आसानी से उपलब्ध हैं। यदि आप किसी अतिरिक्त दृश्य में हैं, तो वापस मुख्य पेज पर लौटना सरल रहता ہے۔", "e": "Opening the three-line drawer gives quick access to Home, core policy pages, about information, and social profiles. Navigating back from sub-views returns cleanly to the main workspace so you do not lose your place on the site.", "u": "تھری لائن مینو بٹن دبانے سے ایک سائیڈ مینو کھلتا ہے جس میں Home، پالیسی صفحات اور سوشل میڈیا لنکس موجود ہیں۔"}, {"r": "Point 2.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 2.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 2.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 2.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 2.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 2.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 2.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 2.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 2.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 2.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Single-Line Subtitle Layout:</strong> Chhote font aur clean spacing ke saath subtitle ek hi line mein fit rehti hai.", "rh": "<strong>सिंगल-लाइन सबटाइटल लेआउट:</strong> छोटे फ़ॉन्ट और साफ़ स्पेसिंग के साथ सबटाइटल एक ही लाइन में फ़िट रहती है.", "h": "<strong>एक-पंक्ति उपशीर्षक लेआउट:</strong> छोटे फ़ॉन्ट और संतुलित स्थान के साथ उपशीर्षक एक ही पंक्ति में बना रहता है।", "e": "<strong>Single-Line Subtitle Discipline:</strong> Compact typography keeps the subtitle on a single line without awkward line wrapping.", "u": "<strong>سنگل لائن سب ٹائٹل:</strong> مناسب فونٹ سائز کی بدولت سب ٹائٹل ایک ہی لائن میں رہتا ہے۔"}, {"r": "<strong>Theme Aur Dark Mode Switch:</strong> Alag-alag color palettes aur light/dark appearance ke beech ek tap mein badlein.", "rh": "<strong>थीम और डार्क मोड स्विच:</strong> अलग-अलग कलर पैलेट और लाइट/डार्क अपीयरेंस के बीच एक टैप में बदलें.", "h": "<strong>थीम और डार्क मोड स्विच:</strong> विभिन्न रंग संयोजनों और लाइट/डार्क मोड के बीच आसानी से बदलें।", "e": "<strong>Instant Theme and Dark Mode Controls:</strong> Cycle visual palettes and switch between dark and light surfaces whenever needed.", "u": "<strong>تھیم اور ڈارک موڈ:</strong> رنگوں کی تھیمز اور ڈارک یا لائٹ موڈ آسانی سے تبدیل کریں۔"}, {"r": "<strong>Recovery Aur Backup Access:</strong> Delete ki gayi entries ko recover karein aur apni saved history ka JSON backup download karein.", "rh": "<strong>रिकवरी और बैकअप एक्सेस:</strong> डिलीट की गई एंट्री को रिकवर करें और अपनी सेव हिस्ट्री का JSON बैकअप डाउनलोड करें.", "h": "<strong>रिकवरी और बैकअप सुविधा:</strong> हटाई गई प्रविष्टियों को पुनर्प्राप्त करें और अपनी हिस्ट्री का JSON बैकअप सहेजें।", "e": "<strong>Recovery and Backup Shortcuts:</strong> Restore removed entries from recovery or export and import JSON backups anytime.", "u": "<strong>ریکوری اور بیک اپ:</strong> حذف شدہ ریکارڈز بحال کریں اور JSON بیک اپ محفوظ کریں۔"}, {"r": "<strong>Workflow Detail 2.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 2.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 2.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 2.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 2.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 2.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 2.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 2.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 2.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 2.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Layout Check:</strong> Har section ki width container ke andar rakhi gayi hai taaki mobile ya desktop par content right side ki taraf na bhage.", "rh": "<strong>लेआउट जाँच:</strong> हर सेक्शन की चौड़ाई कंटेनर के अंदर रखी गई है ताकि मोबाइल या डेस्कटॉप पर कंटेंट दाईं तरफ़ की तरफ़ न भागे.", "h": "<strong>लेआउट जांच:</strong> प्रत्येक खंड की चौड़ाई कंटेनर के भीतर रखी गई है ताकि मोबाइल या डेस्कटॉप पर सामग्री दाईं ओर न खिसके।", "e": "<strong>Alignment Guarantee:</strong> Container sizing and overflow guards keep panels centered without horizontal drift to the right.", "u": "<strong>لے آؤٹ کی درستگی:</strong> کنٹینر کی ترتیب ایسی رکھی گئی ہے کہ مواد دائیں جانب باہر نہ نکلے۔"}, {"r": "3. Prompt Box, Category Selector Aur Live Code Preview", "rh": "3. प्रॉम्प्ट बॉक्स, कैटेगरी सिलेक्टर और लाइव कोड प्रीव्यू", "h": "3. प्रॉम्प्ट बॉक्स, कैटेगरी सिलेक्टर और लाइव कोड प्रीव्यू", "e": "3. Prompt Box, Category Picker, and Live Code Preview", "u": "3. پرامپٹ باکس، کیٹیگری اور لائیو کوڈ پری ویو"}, {"r": "Prompt box mein aap apne design ka khaka likhte hain — jaise glassmorphism profile card, pricing table, gradient button, navbar, modal ya contact form. Clear, Undo, Redo aur Copy buttons se likhne aur sudharne ka kaam tezz hota hai, jabki category dropdown aur Random button naye ideas shuru karne mein madad karte hain.", "rh": "प्रॉम्प्ट बॉक्स में आप अपने डिज़ाइन का खाका लिखते हैं — जैसे ग्लासमोर्फ़िज़्म प्रोफ़ाइल कार्ड, प्राइसिंग टेबल, ग्रेडिएंट बटन, नेवबार, मोडल या कॉन्टैक्ट फ़ॉर्म. Clear, Undo, Redo और Copy बटन से लिखने और सुधारने का काम तेज़ होता है, जबकि कैटेगरी ड्रॉपडाउन और Random बटन नए आइडिया शुरू करने में मदद करते हैं.", "h": "प्रॉम्प्ट बॉक्स में आप अपने डिज़ाइन की रूपरेखा लिखते हैं — जैसे ग्लासमोर्फ़िज़्म प्रोफ़ाइल कार्ड, प्राइसिंग टेबल, ग्रेडिएंट बटन, नेविगेशन बार, मोडल या संपर्क फ़ॉर्म। Clear, Undo, Redo और Copy बटन संपादन को आसान बनाते हैं, जबकि कैटेगरी सूची और Random बटन नए विचार देते हैं।", "e": "Describe what you want inside the prompt box — such as a profile card, pricing table, navigation bar, modal, or form layout. Clear, Undo, Redo, and Copy buttons speed up prompt editing, while the category dropdown and Random button help spark ideas quickly.", "u": "پرامپٹ باکس میں اپنے ڈیزائن کی تفصیل لکھیں، جیسے کارڈ، بٹن، مینو یا فارم۔ Clear، Undo، Redo اور Copy بٹنز ایڈیٹنگ کو آسان بناتے ہیں۔"}, {"r": "Generate hone ke baad Editor view mein code dikhta hai jise Copy Code button se clipboard mein liya ja sakta hai, aur Preview view mein output ka visual roop dekha ja sakta hai. Kisi bhi code ko live website par lagane se pehle uske selectors, colors aur responsiveness ko zaroor check karein.", "rh": "जनरेट होने के बाद एडिटर व्यू में कोड दिखता है जिसे कॉपी कोड बटन से क्लिपबोर्ड में लिया जा सकता है, और प्रीव्यू व्यू में आउटपुट का विज़ुअल रूप देखा जा सकता है. किसी भी कोड को लाइव वेबसाइट पर लगाने से पहले उसके सिलेक्टर, रंग और रिस्पॉन्सिवनेस को ज़रूर चेक करें.", "h": "कोड बनने के बाद Editor दृश्य में सोर्स कोड दिखाई देता है जिसे Copy Code बटन से कॉपी किया जा सकता है, और Preview दृश्य में उसका दृश्य रूप दिखता है। लाइव साइट पर लगाने से पहले कोड की जांच अवश्य करें।", "e": "Once code is generated, inspect the source in Editor view and copy it in one click, or switch to Preview view to check visual presentation. Always review generated code before publishing it to a live site.", "u": "کوڈ بننے کے بعد Editor میں کوڈ دیکھیں یا کاپی کریں، اور Preview میں اس کی ظاہری شکل چیک کریں۔"}, {"r": "Point 3.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 3.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 3.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 3.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 3.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 3.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 3.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 3.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 3.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 3.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Undo Aur Redo History:</strong> Prompt edit karte waqt pichhle ya agle text state par wapas jaana aasaan hai.", "rh": "<strong>Undo और Redo हिस्ट्री:</strong> प्रॉम्प्ट एडिट करते वक़्त पिछले या अगले टेक्स्ट स्टेट पर वापस जाना आसान है.", "h": "<strong>Undo और Redo नियंत्रण:</strong> प्रॉम्प्ट लिखते समय पिछले या अगले बदलाव पर आसानी से आ-जा सकते हैं।", "e": "<strong>Prompt Undo and Redo Steps:</strong> Step backward or forward through prompt edits without retyping everything.", "u": "<strong>Undo اور Redo سہولت:</strong> پرامپٹ میں کی گئی تبدیلیوں کو آسانی سے آگے پیچھے کریں۔"}, {"r": "<strong>50+ UI Categories:</strong> Buttons, menus, footers, forms, cards, sliders aur widgets ki lambi list se topic chunein.", "rh": "<strong>50+ UI कैटेगरी:</strong> बटन, मेनू, फ़ुटर, फ़ॉर्म, कार्ड, स्लाइडर और विजेट की लंबी सूची से टॉपिक चुनें.", "h": "<strong>50+ UI श्रेणियां:</strong> बटन, मेनू, फ़ुटर, फ़ॉर्म, कार्ड, स्लाइडर और विजेट की सूची से विषय चुनें।", "e": "<strong>Wide Category Selection:</strong> Pick from dozens of UI component categories including buttons, menus, cards, forms, and footers.", "u": "<strong>متعدد UI کیٹیگریز:</strong> بٹنز، مینوز، کارڈز اور فارمز کی فہرست سے موضوع منتخب کریں۔"}, {"r": "<strong>Safe Preview Rendering:</strong> Preview area generated layout ko clean tareeke se dikhata hai taaki page ka main frame na bigde.", "rh": "<strong>सेफ़ प्रीव्यू रेंडरिंग:</strong> प्रीव्यू एरिया जनरेटेड लेआउट को साफ़ तरीक़े से दिखाता है ताकि पेज का मुख्य फ़्रेम न बिगड़े.", "h": "<strong>सुरक्षित प्रीव्यू प्रदर्शन:</strong> प्रीव्यू क्षेत्र जनरेटेड लेआउट को इस तरह दिखाता है कि मुख्य पेज का ढांचा प्रभावित न हो।", "e": "<strong>Isolated Preview Container:</strong> Renders generated layouts cleanly without disrupting the surrounding tool interface.", "u": "<strong>محفوظ پری ویو:</strong> تیار شدہ ڈیزائن کو صاف انداز میں دکھاتا ہے تاکہ اصل صفحہ متاثر نہ ہو۔"}, {"r": "<strong>Workflow Detail 3.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 3.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 3.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 3.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 3.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 3.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 3.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 3.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 3.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 3.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Best Practice:</strong> Pehle ek chhota component banakar preview dekhein, phir zaroorat ke hisaab se usmein text, border ya spacing badlein.", "rh": "<strong>बेस्ट प्रैक्टिस:</strong> पहले एक छोटा कॉम्पोनेंट बनाकर प्रीव्यू देखें, फिर ज़रूरत के अनुसार से उसमें टेक्स्ट, बॉर्डर या स्पेसिंग बदलें.", "h": "<strong>उत्तम तरीका:</strong> पहले एक स्पष्ट घटक तैयार करके प्रीव्यू देखें, फिर आवश्यकता अनुसार रंग, आकार या टेक्स्ट में सुधार करें।", "e": "<strong>Workflow Tip:</strong> Start with focused, single-purpose components, inspect the preview, and refine details iteratively.", "u": "<strong>بہترین طریقہ:</strong> پہلے ایک واضح کمپوننٹ بنا کر پری ویو دیکھیں، پھر ضرورت کے مطابق اس میں ترمیم کریں۔"}, {"r": "4. History Box, Search, Delete, Recovery Aur JSON Backup", "rh": "4. हिस्ट्री बॉक्स, सर्च, डिलीट, रिकवरी और JSON बैकअप", "h": "4. हिस्ट्री बॉक्स, सर्च, डिलीट, रिकवरी और JSON बैकअप", "e": "4. History Box, Search, Delete, Recovery, and JSON Backup", "u": "4. ہسٹری باکس، سرچ، ڈیلیٹ، ریکوری اور JSON بیک اپ"}, {"r": "History Box mein aapke pehle banaye gaye prompts aur codes save hote hain. Search box mein keyword daalkar aap purana record turant dhoondh sakte hain, kisi bhi item par click karke usse wapas editor aur preview mein load kar sakte hain, ya individual/selected/all delete controls se list manage kar sakte hain.", "rh": "हिस्ट्री बॉक्स में आपके पहले बनाए गए प्रॉम्प्ट और कोड सेव होते हैं. सर्च बॉक्स में कीवर्ड डालकर आप पुराना रिकॉर्ड तुरंत ढूँढ सकते हैं, किसी भी आइटम पर क्लिक करके उससे वापस एडिटर और प्रीव्यू में लोड कर सकते हैं, या व्यक्तिगत/चुने हुए/सभी डिलीट कंट्रोल से लिस्ट मैनेज कर सकते हैं.", "h": "हिस्ट्री बॉक्स में आपके पहले बनाए गए प्रॉम्प्ट और कोड सुरक्षित रहते हैं। सर्च बॉक्स में शब्द लिखकर आप पुराना रिकॉर्ड तुरंत खोज सकते हैं, किसी आइटम पर क्लिक करके उसे वापस एडिटर में ला सकते हैं और चयनित या सभी प्रविष्टियाँ हटा सकते हैं।", "e": "The History Box stores previously generated prompts and code entries so you can revisit past work anytime. Filter records using the search input, click any entry to reload it into the editor and preview, or remove selected and bulk items when cleaning up.", "u": "ہسٹری باکس میں آپ کے پچھلے پرامپٹس اور کوڈ محفوظ رہتے ہیں۔ سرچ کے ذریعے پرانا ریکارڈ تلاش کریں، کلک کر کے دوبارہ لوڈ کریں یا ڈیلیٹ کریں۔"}, {"r": "Delete ki gayi entries recovery view mein jaati hain jahan se unhe restore ya permanently remove kiya ja sakta hai. Saath hi Backup section se aap apni history aur preferences ko JSON file mein export aur import kar sakte hain, jo <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> ke web tools aur workflows ke saath kaam aata hai.", "rh": "डिलीट की गई एंट्री रिकवरी व्यू में जाती हैं जहाँ से उन्हें रिस्टोर या स्थायी रूप से रिमूव किया जा सकता है. साथ ही बैकअप सेक्शन से आप अपनी हिस्ट्री और प्रेफ़रेंस को JSON फ़ाइल में एक्सपोर्ट और इम्पोर्ट कर सकते हैं, जो <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के वेब टूल और वर्कफ़्लो के साथ काम आता है.", "h": "हटाई गई प्रविष्टियाँ रिकवरी दृश्य में जाती हैं जहाँ से उन्हें पुनर्स्थापित या स्थायी रूप से हटाया जा सकता है। साथ ही बैकअप विकल्प से आप अपनी हिस्ट्री को JSON फ़ाइल में निर्यात और आयात कर सकते हैं, जो <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के वेब टूल्स के साथ उपयोगी है।", "e": "Deleted history items move to the recovery manager where you can restore them or clear them permanently. The backup manager lets you export a JSON file and import saved records later, complementing other utilities featured on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>.", "u": "حذف شدہ ریکارڈز ریکوری میں جاتے ہیں جہاں سے انہیں بحال کیا جا سکتا ہے، اور بیک اپ سے JSON فائل ایکسپورٹ یا امپورٹ کی جا سکتی ہے۔"}, {"r": "Point 4.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 4.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 4.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 4.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 4.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 4.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 4.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 4.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 4.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 4.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Quick Search Filter:</strong> Prompt description type karke zaroori item jaldi mil jata hai.", "rh": "<strong>क्विक सर्च फ़िल्टर:</strong> प्रॉम्प्ट विवरण टाइप करके ज़रूरी आइटम जल्दी मिल जाता है.", "h": "<strong>त्वरित खोज फ़िल्टर:</strong> प्रॉम्प्ट विवरण लिखकर आवश्यक रिकॉर्ड जल्दी खोजा जा सकता है।", "e": "<strong>Instant Search Filtering:</strong> Narrow down saved prompts by typing keywords in the history search bar.", "u": "<strong>فوری سرچ:</strong> مطلوبہ الفاظ لکھ کر پرانا پرامپٹ جلدی تلاش کریں۔"}, {"r": "<strong>One-Tap Reload:</strong> Kisi history row par tap karke uska prompt aur code wapas kholein.", "rh": "<strong>वन-टैप रीलोड:</strong> किसी हिस्ट्री रो पर टैप करके उसका प्रॉम्प्ट और कोड वापस खोलें.", "h": "<strong>एक क्लिक में पुनः लोड:</strong> किसी हिस्ट्री प्रविष्टि पर क्लिक करके उसका प्रॉम्प्ट और कोड फिर से खोलें।", "e": "<strong>One-Click History Reload:</strong> Click a saved item to restore both its prompt and generated code into the workspace.", "u": "<strong>دوبارہ لوڈ کریں:</strong> کسی بھی ریکارڈ پر کلک کر کے پرامپٹ اور کوڈ واپس لائیں۔"}, {"r": "<strong>JSON Export &amp; Import:</strong> Browser data clear hone se pehle JSON backup save karke rakhein.", "rh": "<strong>JSON एक्सपोर्ट और इम्पोर्ट:</strong> ब्राउज़र डेटा साफ़ होने से पहले JSON बैकअप सेव करके रखें.", "h": "<strong>JSON निर्यात और आयात:</strong> ब्राउज़र डेटा साफ़ करने से पहले JSON बैकअप फ़ाइल सहेजकर रखें।", "e": "<strong>JSON Backup Portability:</strong> Export JSON snapshots periodically and import them whenever you need your history back.", "u": "<strong>JSON بیک اپ:</strong> وقتاً فوقتاً JSON بیک اپ محفوظ کریں اور ضرورت پڑنے پر امپورٹ کریں۔"}, {"r": "<strong>Workflow Detail 4.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 4.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 4.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 4.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 4.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 4.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 4.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 4.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 4.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 4.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Safety Note:</strong> Kyunki history browser storage par adharit hoti hai, isliye bade kaam ke baad JSON backup file zaroor download karein.", "rh": "<strong>सुरक्षा नोट:</strong> चूँकि हिस्ट्री ब्राउज़र स्टोरेज पर आधारित होती है, इसलिए बड़े काम के बाद JSON बैकअप फ़ाइल ज़रूर डाउनलोड करें.", "h": "<strong>सुरक्षा सुझाव:</strong> चूँकि हिस्ट्री ब्राउज़र स्टोरेज पर आधारित होती है, इसलिए महत्वपूर्ण कार्य के बाद JSON बैकअप फ़ाइल अवश्य सहेजें।", "e": "<strong>Storage Reminder:</strong> Because records rely on browser storage, keep periodic JSON backups if you clear site data or switch devices.", "u": "<strong>محفوظ رکھیں:</strong> براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"}, {"r": "5. Related Tools Cards, Social Links Aur Footer Ka Sahi Istemal", "rh": "5. रिलेटेड टूल कार्ड, सोशल लिंक और फ़ुटर का सही उपयोग", "h": "5. रिलेटेड टूल कार्ड, सोशल लिंक और फ़ुटर का सही उपयोग", "e": "5. Using Related Tool Cards, Social Links, and the Footer", "u": "5. ریلیٹڈ ٹول کارڈز، سوشل لنکس اور فوٹر کا استعمال"}, {"r": "Related Tools section mein aapko alag-alag free web utilities ke cards milte hain jahan search, sorting tabs aur pagination ke zariye aap doosre tools explore kar sakte hain. Isse ek hi jagah se AI image tools, text utilities, calculators, converters aur SEO helpers tak aana aasaan ho jata hai.", "rh": "रिलेटेड टूल सेक्शन में आपको अलग-अलग फ़्री वेब यूटिलिटी के कार्ड मिलते हैं जहाँ सर्च, सॉर्टिंग टैब और पेजिनेशन के ज़रिए आप दूसरे टूल एक्सप्लोर कर सकते हैं. इससे एक ही जगह से AI इमेज टूल, टेक्स्ट यूटिलिटी, कैलकुलेटर, कन्वर्टर और SEO हेल्पर तक आना आसान हो जाता है.", "h": "Related Tools अनुभाग में आपको विभिन्न फ़्री वेब टूल्स के कार्ड मिलते हैं जहाँ खोज, क्रमबद्ध करने वाले टैब और पेजिनेशन के माध्यम से आप अन्य टूल्स देख सकते हैं। इससे एक ही स्थान से विभिन्न उपयोगी टूल्स तक पहुंचना सरल हो जाता है।", "e": "The Related Tools card section lets you browse additional free web utilities with live search filtering, sort modes, and pagination. It makes moving between complementary tools on the site fast and convenient.", "u": "Related Tools سیکشن میں سرچ، ٹیبز اور پیجینیشن کے ذریعے دیگر مفت ٹولز تک رسائی آسان ہو جاتی ہے۔"}, {"r": "Footer aur menu mein social icons aur important policy links maujood hain taaki visitors aasaani se naye updates, guides aur pages dekh sakein. Jab Dark Mode off kiya jata hai to light mode ke saath text aur footer copyright bilkul saaf aur padhne layak dikhte hain.", "rh": "फ़ुटर और मेनू में सोशल आइकन और महत्वपूर्ण पॉलिसी लिंक मौजूद हैं ताकि विज़िटर आसानी से नए अपडेट, गाइड और पेज देख सकें. जब डार्क मोड ऑफ़ किया जाता है तो लाइट मोड के साथ टेक्स्ट और फ़ुटर कॉपीराइट बिल्कुल साफ़ और पढ़ने लायक दिखते हैं.", "h": "फ़ुटर और मेनू में सोशल आइकन तथा महत्वपूर्ण नीति लिंक दिए गए हैं ताकि उपयोगकर्ता आसानी से अन्य पेजों और अपडेट्स तक जा सकें। डार्क मोड बंद होने पर भी लाइट मोड में टेक्स्ट और कॉपीराइट स्पष्ट दिखाई देते हैं।", "e": "Social icons and key policy links in the menu and footer connect visitors with updates and site information. When dark mode is switched off, the light theme keeps text and footer copyright clearly legible.", "u": "فوٹر اور مینو میں سوشل آئیکنز اور اہم لنکس موجود ہیں، اور لائٹ موڈ میں تحریر اور کاپی رائٹ واضح نظر آتے ہیں۔"}, {"r": "Point 5.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 5.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 5.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 5.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 5.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 5.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 5.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 5.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 5.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 5.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Fast Tool Search:</strong> Related tools search box mein tool ka naam likhkar turant match dekhein.", "rh": "<strong>फ़ास्ट टूल सर्च:</strong> रिलेटेड टूल सर्च बॉक्स में टूल का नाम लिखकर तुरंत मैच देखें.", "h": "<strong>त्वरित टूल खोज:</strong> Related Tools खोज बॉक्स में नाम लिखकर संबंधित टूल तुरंत देखें।", "e": "<strong>Live Card Search:</strong> Filter related tool cards immediately by typing keywords in the search box.", "u": "<strong>فوری ٹول تلاش:</strong> سرچ باکس میں نام لکھ کر متعلقہ ٹولز دیکھیں۔"}, {"r": "<strong>Clear Contrast In Light &amp; Dark Mode:</strong> Dono modes mein buttons, cards aur footer text ki readability barkarar rehti hai.", "rh": "<strong>क्लियर कॉन्ट्रास्ट लाइट और डार्क मोड में:</strong> दोनों मोड में बटन, कार्ड और फ़ुटर टेक्स्ट की रीडेबिलिटी बरक़रार रहती है.", "h": "<strong>स्पष्ट कंट्रास्ट:</strong> डार्क और लाइट दोनों मोड में बटन, कार्ड और फ़ुटर की लिखावट स्पष्ट रहती है।", "e": "<strong>Readable Contrast Across Modes:</strong> Interface elements and footer notices remain clear in both dark and light modes.", "u": "<strong>واضح تحریر:</strong> ڈارک اور لائٹ دونوں موڈز میں ٹیکسٹ اور فوٹر صاف دکھائی دیتے ہیں۔"}, {"r": "<strong>Direct Page Navigation:</strong> Home, Privacy Policy, Disclaimer, Terms aur About Us links ek click mein khulte hain.", "rh": "<strong>डायरेक्ट पेज नेविगेशन:</strong> होम, प्राइवेसी पॉलिसी, डिस्क्लेमर, टर्म्स और अबाउट अस लिंक एक क्लिक में खुलते हैं.", "h": "<strong>सीधा पेज नेविगेशन:</strong> Home, Privacy Policy, Disclaimer, Terms और About Us लिंक आसानी से उपलब्ध हैं।", "e": "<strong>Direct Navigation Links:</strong> Jump easily to Home, Privacy Policy, Disclaimer, Terms of Service, and About Us.", "u": "<strong>آسان نیویگیشن:</strong> اہم صفحات اور سوشل چینلز تک رسائی سادہ رکھی گئی ہے۔"}, {"r": "<strong>Workflow Detail 5.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 5.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 5.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 5.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 5.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 5.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 5.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 5.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 5.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 5.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Creator Tip:</strong> Naye tools aur articles ke updates ke liye official pages aur social channels ko follow rakhein.", "rh": "<strong>क्रिएटर Tip:</strong> नए टूल और लेख के अपडेट के लिए आधिकारिक पेज और सोशल चैनल को फ़ॉलो रखें.", "h": "<strong>क्रिएटर सुझाव:</strong> नए टूल्स और उपयोगी गाइड्स के लिए आधिकारिक पेजों और चैनलों से जुड़े रहें।", "e": "<strong>Stay Updated:</strong> Bookmark main tool pages and check official channels for new utilities and guides.", "u": "<strong>اپ ڈیٹ رہیں:</strong> نئے ٹولز اور گائیڈز کے لیے اہم صفحات اور لنکس محفوظ رکھیں۔"}, {"r": "6. Language Dropdown, Responsive Layout Aur Final Conclusion", "rh": "6. लैंग्वेज ड्रॉपडाउन, रिस्पॉन्सिव लेआउट और अंतिम निष्कर्ष", "h": "6. भाषा ड्रॉपडाउन, रिस्पॉन्सिव लेआउट और अंतिम निष्कर्ष", "e": "6. Language Dropdown, Responsive Layout, and Final Conclusion", "u": "6. لینگویج ڈراپ ڈاؤن، رسپانسیو لے آؤٹ اور حتمی نتیجہ"}, {"r": "Is guide ke upar diye gaye Language dropdown se aap article ki bhasha — Roman, Roman Hindi, Only Hindi, English ya Urdu — turant badal sakte hain. Dropdown mein bhasha chunte hi poora article bina page reload kiye usi bhasha mein update ho jata hai, jabki file ka structure lightweight aur clean rehta hai.", "rh": "इस गाइड के ऊपर दिए गए लैंग्वेज ड्रॉपडाउन से आप लेख की भाषा — रोमन, रोमन हिंदी, ओनली हिंदी, इंग्लिश या उर्दू — तुरंत बदल सकते हैं. ड्रॉपडाउन में भाषा चुनते ही पूरा लेख बिना पेज रीलोड किए उसी भाषा में अपडेट हो जाता है, जबकि फ़ाइल का स्ट्रक्चर हल्का और साफ़ रहता है.", "h": "इस गाइड के ऊपर दिए गए भाषा ड्रॉपडाउन से आप लेख की भाषा — Roman, Roman Hindi, Only Hindi, English या Urdu — तुरंत बदल सकते हैं। भाषा चुनते ही लेख की सामग्री बिना पेज रीलोड किए तुरंत बदल जाती है।", "e": "Using the language selector above the guide, you can switch the article between Roman, Roman Hindi, Only Hindi, English, and Urdu on the spot. Selecting a language updates the guide immediately without reloading the page or bloating file size.", "u": "اوپر موجود لینگویج ڈراپ ڈاؤن سے آپ مضمون کی زبان — Roman، Roman Hindi، Only Hindi، English یا Urdu — فوری تبدیل کر سکتے ہیں۔"}, {"r": "Aakhir mein, Code Builder PRO un creators ke liye ek kaam ka saathi hai jo kam samay mein HTML, CSS aur JavaScript components banana, preview karna, history mein sambhalna aur backup rakhna chahte hain. Apna prompt likhein, output check karein aur apne web projects ko aur behtar banayein.", "rh": "आख़िर में, Code Builder PRO उन क्रिएटर के लिए एक काम का साथी है जो कम समय में HTML, CSS और JavaScript कॉम्पोनेंट बनाना, प्रीव्यू करना, हिस्ट्री में संभालना और बैकअप रखना चाहते हैं. अपना प्रॉम्प्ट लिखें, आउटपुट चेक करें और अपने वेब प्रोजेक्ट को और बेहतर बनाएं.", "h": "अंत में, Code Builder PRO उन क्रिएटर्स के लिए एक उपयोगी टूल है जो कम समय में HTML, CSS और JavaScript घटक तैयार करना, जांचना, हिस्ट्री में सहेजना और बैकअप रखना चाहते हैं। अपना प्रॉम्प्ट लिखें, परिणाम परखें और अपने वेब प्रोजेक्ट्स को बेहतर बनाएं।", "e": "In conclusion, Code Builder PRO offers a practical browser workspace for drafting HTML, CSS, and JavaScript components, checking live previews, managing history and backups, and exploring related tools smoothly. Enter a prompt, test your output, and keep building.", "u": "آخر میں، Code Builder PRO کم وقت میں HTML، CSS اور JavaScript کمپوننٹس بنانے، پری ویو کرنے اور بیک اپ رکھنے کے لیے ایک مفید ٹول ہے۔"}, {"r": "Point 6.1 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 6.1 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 6.1 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 6.1, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 6.1 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "Point 6.2 ke hisaab se jab aap Code Builder PRO mein koi naya widget ya layout banate hain, to spacing, button alignment, mobile responsiveness aur browser compatibility par dhyan dena zaroori hota hai. Isse aapka banaya hua HTML, CSS aur JavaScript code kisi bhi device ya Blogger page par bina kisi rukawat ke chal sakta hai aur user experience behtar banta hai.", "rh": "पॉइंट 6.2 के अनुसार से जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन अलाइनमेंट, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र कम्पैटिबिलिटी पर ध्यान देना ज़रूरी होता है. इससे आपका बनाया हुआ HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर बिना किसी रुकावट के चल सकता है और यूज़र अनुभव बेहतर बनता है.", "h": "बिंदु 6.2 के अनुसार जब आप Code Builder PRO में कोई नया विजेट या लेआउट बनाते हैं, तो स्पेसिंग, बटन संरेखण, मोबाइल रिस्पॉन्सिवनेस और ब्राउज़र संगतता पर ध्यान देना आवश्यक होता है। इससे तैयार HTML, CSS और JavaScript कोड किसी भी डिवाइस या ब्लॉगर पेज पर सुचारू रूप से चलता है और उपयोगकर्ता अनुभव बेहतर बनता है।", "e": "In detail 6.2, whenever you build a new component or layout in Code Builder PRO, paying attention to spacing, button alignment, mobile responsiveness, and browser behavior ensures your HTML, CSS, and JavaScript renders reliably across devices and Blogger pages.", "u": "نقطہ 6.2 کے مطابق جب آپ Code Builder PRO میں کوئی نیا کمپوننٹ یا لے آؤٹ بناتے ہیں تو اسپیسنگ، بٹن الائنمنٹ اور موبائل رسپانسیو ہونے کا خیال رکھنا ضروری ہے تاکہ کوڈ ہر ڈیوائس اور بلاگر صفحے پر درست چلے۔"}, {"r": "<strong>Instant 5-Language Switch:</strong> Roman, Roman Hindi, Only Hindi, English aur Urdu mein turant switch karein.", "rh": "<strong>तुरंत 5-लैंग्वेज स्विच:</strong> रोमन, रोमन हिंदी, ओनली हिंदी, इंग्लिश और उर्दू में तुरंत स्विच करें.", "h": "<strong>तुरंत 5-भाषा परिवर्तन:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu में तुरंत बदलें।", "e": "<strong>Instant 5-Option Language Switcher:</strong> Switch seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu.", "u": "<strong>فوری زبان کی تبدیلی:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu میں فوری بدلیں۔"}, {"r": "<strong>No Right-Side Drift:</strong> Responsive containers aur overflow control se layout har screen par seedha rehta hai.", "rh": "<strong>नो राइट-साइड ड्रिफ़्ट:</strong> रिस्पॉन्सिव कंटेनर और ओवरफ़्लो कंट्रोल से लेआउट हर स्क्रीन पर सीधा रहता है.", "h": "<strong>दाईं ओर खिसकाव नहीं:</strong> संतुलित कंटेनर और ओवरफ़्लो नियंत्रण से लेआउट हर स्क्रीन पर व्यवस्थित रहता है।", "e": "<strong>Zero Right-Side Drift:</strong> Bounded widths and overflow rules keep the interface aligned across viewports.", "u": "<strong>دائیں جانب کوئی کھنچاؤ نہیں:</strong> لے آؤٹ ہر اسکرین پر متوازن اور درست رہتا ہے۔"}, {"r": "<strong>Ready For Blogger &amp; Web Use:</strong> Clean markup, working controls aur backup support ke saath rozana istemal ke liye tayar.", "rh": "<strong>ब्लॉगर और वेब उपयोग के लिए तैयार:</strong> साफ़ मार्कअप, वर्किंग कंट्रोल और बैकअप सपोर्ट के साथ रोज़ाना उपयोग के लिए तैयार.", "h": "<strong>ब्लॉगर और वेब उपयोग के लिए तैयार:</strong> साफ़ मार्कअप, कार्यशील नियंत्रण और बैकअप सुविधा के साथ दैनिक उपयोग के लिए उपयुक्त।", "e": "<strong>Built for Daily Creator Workflows:</strong> Practical controls, history tracking, recovery, and backup support in one file.", "u": "<strong>روزمرہ استعمال کے لیے تیار:</strong> صاف ڈھانچہ، فعال بٹنز اور بیک اپ سہولت کے ساتھ مکمل ٹول۔"}, {"r": "<strong>Workflow Detail 6.1:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 6.1:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 6.1:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 6.1:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 6.1:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Workflow Detail 6.2:</strong> Prompt ko clear rakhne, preview check karne aur history/backup ka sahi istemal karne se aapka time bachta hai aur code quality sudharti hai.", "rh": "<strong>वर्कफ़्लो विवरण 6.2:</strong> प्रॉम्प्ट को साफ़ रखने, प्रीव्यू चेक करने और हिस्ट्री/बैकअप का सही उपयोग करने से आपका समय बचता है और कोड क्वालिटी सुधरती है.", "h": "<strong>कार्यप्रवाह विवरण 6.2:</strong> प्रॉम्प्ट स्पष्ट रखने, प्रीव्यू जांचने और हिस्ट्री व बैकअप का सही उपयोग करने से समय बचता है और कोड की गुणवत्ता बेहतर होती है।", "e": "<strong>Workflow Note 6.2:</strong> Keeping prompts focused, checking live previews, and maintaining history and backups saves effort and improves code reliability.", "u": "<strong>ورک فلو تفصیل 6.2:</strong> واضح پرامپٹ، پری ویو کی جانچ اور ہسٹری و بیک اپ کے استعمال سے وقت بچتا ہے اور کوڈ بہتر بنتا ہے۔"}, {"r": "<strong>Final Note:</strong> Hamesha generated code ko test karke aur backup lekar hi live page par publish karein.", "rh": "<strong>अंतिम नोट:</strong> हमेशा जनरेटेड कोड को टेस्ट करके और बैकअप लेकर ही लाइव पेज पर पब्लिश करें.", "h": "<strong>अंतिम सुझाव:</strong> हमेशा तैयार कोड का परीक्षण करके और बैकअप सुरक्षित रखकर ही उसे लाइव पेज पर प्रकाशित करें।", "e": "<strong>Final Tip:</strong> Test generated code and keep backups handy before publishing components to production pages.", "u": "<strong>حتمی مشورہ:</strong> کوڈ کو لائیو صفحے پر لگانے سے پہلے اچھی طرح چیک کریں اور بیک اپ محفوظ رکھیں۔"}];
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
        list.style.display = "none";
      };
      list.appendChild(b);
    });
    btn.onclick = function(e) {
      e.preventDefault(); e.stopPropagation();
      list.style.display = (list.style.display === "block") ? "none" : "block";
    };
    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) list.style.display = "none";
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
      ["redoPromptBtn", function() { if (typeof window.redoPrompt === "function") window.redoPrompt(); }],
      ["editorTabBtn", function() { if (typeof window.switchResultTab === "function") window.switchResultTab("editor"); }],
      ["previewTabBtn", function() { if (typeof window.switchResultTab === "function") window.switchResultTab("preview"); }],
      ["copyCodeBtn", function() { if (typeof window.copyGeneratedCode === "function") window.copyGeneratedCode(); }],
      ["randomGenBtn", function() {
        // Same dropdown category — only design variant changes
        if (typeof window.handleGenerateClick === "function") window.handleGenerateClick();
      }],
      ["fullPreviewBtn", function() { if (typeof window.openFullPreview === "function") window.openFullPreview(); }],
      ["fpCloseBtn", function() { if (typeof window.closeFullPreview === "function") window.closeFullPreview(); }],
      ["fpRegenBtn", function() {
        if (typeof window.handleGenerateClick === "function") window.handleGenerateClick();
        setTimeout(function() { if (typeof window.openFullPreview === "function") window.openFullPreview(); }, 1300);
      }],
      ["fpRandomBtn", function() {
        // Keep same category; only new design variant
        if (typeof window.handleGenerateClick === "function") window.handleGenerateClick();
        setTimeout(function() { if (typeof window.openFullPreview === "function") window.openFullPreview(); }, 1300);
      }],
      ["fpCopyBtn", function() { if (typeof window.copyGeneratedCode === "function") window.copyGeneratedCode(); }],
      ["fpEditorBtn", function() {
        if (typeof window.closeFullPreview === "function") window.closeFullPreview();
        if (typeof window.switchResultTab === "function") window.switchResultTab("editor");
      }],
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

  function initCustomCategoryDropdown() {
    var nativeSel = document.getElementById("categorySelect");
    var triggerBtn = document.getElementById("vgCatTriggerBtn");
    var triggerText = document.getElementById("vgCatTriggerText");
    var popup = document.getElementById("vgCatPopup");
    var searchInp = document.getElementById("vgCatSearchInput");
    var listBox = document.getElementById("vgCatListBox");
    var group = document.getElementById("vgCatDropdownGroup");
    if (!nativeSel || !triggerBtn || !popup || !listBox) return;

    // Build ~2250 working categories (base types × design variants)
    if (!nativeSel.dataset.builtCats2250) {
      nativeSel.dataset.builtCats2250 = "1";
      nativeSel.innerHTML = "";
      var baseTypes = [
        "Age Calculator","Loan Calculator","EMI Calculator","SIP Calculator","Compound Interest Calculator","Simple Interest Calculator",
        "GST Calculator","Discount Calculator","Profit and Loss Calculator","Percentage Calculator","Scientific Calculator",
        "BMI Calculator","Calorie Calculator","BMR Calculator","Pregnancy Due Date Calculator","Ovulation Calculator",
        "Unit Converter","Currency Converter","Fuel Cost Calculator","Mileage Calculator","Electricity Bill Calculator",
        "Time and Date Difference Calculator","Tip Calculator","GPA / CGPA Calculator",
        "Simple Calendar","Month Calendar View","Date Picker Calendar","Event Calendar","Birthday Calendar","Holiday Calendar",
        "Simple Card Login","Centered Login Box","Split Screen Login","Minimal Login Form","Dark Mode Login Page",
        "Glassmorphism Login","OTP Login Page","Phone Number Login","Modal Popup Login","Floating Card Login",
        "Classic Form Login","Modern SaaS Login","Welcome Back Login","Gradient Header Login",
        "Single-Line Contact Bar","Inline Contact Form","Mini Contact Form","Compact Contact Form","Slim Contact Form",
        "Quick Contact Box","2-Field Contact Form","Footer Contact Strip","Popup Contact Form","Floating Contact Button Form",
        "Modal Contact Form","Slide-Down Contact Form","Drawer Contact Form","Contact Sales Form",
        "Primary Button","Secondary Button","Outline Button","Ghost Button","Text Button","Icon Button",
        "Floating Action Button","Pill Button","Rounded Button","Square Button","Gradient Button","Glow Button",
        "Neon Button","3D Button","Glass Button","Toggle Button","Switch Button","Radio Button","Checkbox Button",
        "Dropdown Button","Split Button","Loading Button","Disabled Button","Submit Button","Reset Button",
        "Download Button","Share Button","Copy Button","Close Button","Back Button","Next Button",
        "Fab Menu Button","Chip Button","Soft Shadow Button","Border Gradient Button","Pill Gradient Button",
        "Aqua Button","Coral Button","Violet Button","Lime Button","Dark Solid Button","Light Outline Button",
        "Success Button","Danger Button","Warning Button","Info Button","Link Style Button",
        "HTML Code Viewer","Live HTML Preview",
        "Progress Bar","Circle Loader","Wave Loader","Skeleton Loader","Toast Notification","Accordion Menu",
        "Tabs Design","Toggle Switch UI","Range Slider","Digital Clock","Stopwatch Timer","Countdown Timer",
        "Profile Card","Pricing Card","Hero Section","Feature Card","Modal Popup","Tooltip Box",
        "Navbar Menu","Sidebar Menu","Footer Bar","Search Bar","Pagination Bar","Breadcrumb Trail"
      ];
      var styles = ["Classic","Modern","VIP","Minimal","Glass","Neon","Soft","Bold","Gradient","Flat","3D","Rounded","Sharp","Dark","Light","Colorful","Elegant","Compact","Wide","Animated"];
      var calcList = [];
      // First: all base types once
      baseTypes.forEach(function(n) { calcList.push(n); });
      // Then expand with style variants until ~2250
      var si = 0, bi = 0;
      while (calcList.length < 2250) {
        var base = baseTypes[bi % baseTypes.length];
        var style = styles[si % styles.length];
        var variantNum = Math.floor(calcList.length / baseTypes.length) + 1;
        calcList.push(style + " " + base + " " + String(variantNum).padStart(2, "0"));
        bi++;
        if (bi % baseTypes.length === 0) si++;
      }
      var frag = document.createDocumentFragment();
      calcList.forEach(function(name, i) {
        var num = String(i + 1).padStart(4, "0");
        var label = num + " " + name;
        var opt = document.createElement("option");
        opt.value = label;
        opt.textContent = label;
        frag.appendChild(opt);
      });
      nativeSel.appendChild(frag);
      if (nativeSel.options.length > 0) {
        nativeSel.selectedIndex = 0;
        if (triggerText) triggerText.textContent = nativeSel.options[0].value;
      }
    }

    function renderCatItems(filterStr) {
      var q = String(filterStr || "").trim().toLowerCase();
      var currentVal = nativeSel.value;
      if (triggerText) triggerText.textContent = currentVal || "0001 Age Calculator";
      listBox.innerHTML = "";
      var activeEl = null;
      Array.from(nativeSel.options).forEach(function(opt) {
        if (q && opt.text.toLowerCase().indexOf(q) === -1) return;
        var itemBtn = document.createElement("button");
        itemBtn.type = "button";
        var isSel = (opt.value === currentVal);
        itemBtn.textContent = opt.text;
        itemBtn.style.cssText =
          "display:block;width:100%;padding:7px 10px;border-radius:7px;font-size:11.5px;font-weight:700;text-align:left;cursor:pointer;transition:0.15s;" +
          (isSel
            ? "background:var(--header-bg);color:#fff;border:1px solid var(--accent, var(--orange-light));"
            : "background:var(--btn-bg);color:var(--text);border:1px solid transparent;");
        itemBtn.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          nativeSel.value = opt.value;
          if (triggerText) triggerText.textContent = opt.text;
          nativeSel.dispatchEvent(new Event("change"));
          popup.style.display = "none";
          triggerBtn.classList.remove("open");
          triggerBtn.setAttribute("aria-expanded", "false");
        };
        listBox.appendChild(itemBtn);
        if (isSel) activeEl = itemBtn;
      });
      if (activeEl) {
        setTimeout(function() {
          try {
            listBox.scrollTop = Math.max(0, activeEl.offsetTop - listBox.offsetTop - 90);
          } catch (e) {}
        }, 10);
      }
    }

    triggerBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = popup.style.display === "block";
      if (isOpen) {
        popup.style.display = "none";
        triggerBtn.classList.remove("open");
        triggerBtn.setAttribute("aria-expanded", "false");
      } else {
        if (searchInp) searchInp.value = "";
        renderCatItems("");
        popup.style.display = "block";
        triggerBtn.classList.add("open");
        triggerBtn.setAttribute("aria-expanded", "true");
      }
    };

    if (searchInp) {
      searchInp.onclick = function(e) { e.stopPropagation(); };
      searchInp.oninput = function() { renderCatItems(searchInp.value); };
    }

    document.addEventListener("click", function(e) {
      if (group && !group.contains(e.target)) {
        popup.style.display = "none";
        triggerBtn.classList.remove("open");
        triggerBtn.setAttribute("aria-expanded", "false");
      }
    });

    if (triggerText && nativeSel.value) triggerText.textContent = nativeSel.value;
    else if (triggerText) triggerText.textContent = "0001 Age Calculator";
  }

  function bootAll() {
    wireControls();
    if (typeof initFxToggles === "function") initFxToggles();
    if (typeof window.loadToolState === "function") window.loadToolState();
    initCustomCategoryDropdown();
    if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAll);
  } else {
    bootAll();
  }
  window.addEventListener("load", bootAll);
})();

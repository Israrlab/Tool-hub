
(function() {
  "use strict";

  // 1. 30 VIP Themes + Dark Mode + Bubble Canvas + Drawer Menu + Language Switcher
  var THEMES = [
    { name: "Indigo Night", bg: "#0a0a1a", panel: "linear-gradient(145deg, #171738, #0a0a1a)", card: "linear-gradient(145deg, #252554, #0f0f26)", btn: "linear-gradient(135deg, #343473, #151536)", accent: "#a5b4fc", border: "rgba(99, 102, 241, 0.38)", header: "linear-gradient(115deg, #4f46e5 0%, #6366f1 50%, #a5b4fc 100%)" },
    { name: "Royal Emerald", bg: "#061612", panel: "linear-gradient(145deg, #0d2b24, #061612)", card: "linear-gradient(145deg, #143d33, #091f1a)", btn: "linear-gradient(135deg, #1b5245, #0e2e26)", accent: "#6ee7b7", border: "rgba(16, 185, 129, 0.38)", header: "linear-gradient(115deg, #059669 0%, #10b981 50%, #6ee7b7 100%)" },
    { name: "Sunset Ember", bg: "#180a08", panel: "linear-gradient(145deg, #2e130f, #180a08)", card: "linear-gradient(145deg, #421b15, #210d0a)", btn: "linear-gradient(135deg, #59241c, #2b110d)", accent: "#fdba74", border: "rgba(249, 115, 22, 0.38)", header: "linear-gradient(115deg, #ea580c 0%, #f97316 50%, #fdba74 100%)" },
    { name: "Cyber Violet", bg: "#12081c", panel: "linear-gradient(145deg, #241038, #12081c)", card: "linear-gradient(145deg, #351852, #1a0c29)", btn: "linear-gradient(135deg, #47206e, #241038)", accent: "#d8b4fe", border: "rgba(168, 85, 247, 0.38)", header: "linear-gradient(115deg, #7e22ce 0%, #a855f7 50%, #d8b4fe 100%)" },
    { name: "Oceanic Cyan", bg: "#06141c", panel: "linear-gradient(145deg, #0c2838, #06141c)", card: "linear-gradient(145deg, #123b52, #091e2b)", btn: "linear-gradient(135deg, #184e6e, #0c2838)", accent: "#67e8f9", border: "rgba(6, 182, 212, 0.38)", header: "linear-gradient(115deg, #0891b2 0%, #06b6d4 50%, #67e8f9 100%)" },
    { name: "Crimson Rose", bg: "#1a070e", panel: "linear-gradient(145deg, #330e1c, #1a070e)", card: "linear-gradient(145deg, #4a1428, #240a14)", btn: "linear-gradient(135deg, #631b36, #330e1c)", accent: "#fda4af", border: "rgba(244, 63, 94, 0.38)", header: "linear-gradient(115deg, #e11d48 0%, #f43f5e 50%, #fda4af 100%)" },
    { name: "Golden Amber", bg: "#171105", panel: "linear-gradient(145deg, #2e220a, #171105)", card: "linear-gradient(145deg, #42310e, #211807)", btn: "linear-gradient(135deg, #594213, #2e220a)", accent: "#fcd34d", border: "rgba(245, 158, 11, 0.38)", header: "linear-gradient(115deg, #d97706 0%, #f59e0b 50%, #fcd34d 100%)" },
    { name: "Midnight Blue", bg: "#070e1c", panel: "linear-gradient(145deg, #0f1d38, #070e1c)", card: "linear-gradient(145deg, #162b52, #0b1529)", btn: "linear-gradient(135deg, #1e3a6e, #0f1d38)", accent: "#93c5fd", border: "rgba(59, 130, 246, 0.38)", header: "linear-gradient(115deg, #2563eb 0%, #3b82f6 50%, #93c5fd 100%)" },
    { name: "Neon Lime", bg: "#0c1706", panel: "linear-gradient(145deg, #182e0c, #0c1706)", card: "linear-gradient(145deg, #234211, #112108)", btn: "linear-gradient(135deg, #2f5917, #182e0c)", accent: "#bef264", border: "rgba(132, 204, 22, 0.38)", header: "linear-gradient(115deg, #65a30d 0%, #84cc16 50%, #bef264 100%)" },
    { name: "Magenta Pulse", bg: "#190718", panel: "linear-gradient(145deg, #300e2e, #190718)", card: "linear-gradient(145deg, #471444, #210a1f)", btn: "linear-gradient(135deg, #5e1b5a, #300e2e)", accent: "#f0abfc", border: "rgba(217, 70, 239, 0.38)", header: "linear-gradient(115deg, #c026d3 0%, #d946ef 50%, #f0abfc 100%)" }
  ];
  while (THEMES.length < 30) {
    var base = THEMES[THEMES.length % 10];
    var hueShift = (THEMES.length * 37) % 360;
    THEMES.push({
      name: "VIP Theme " + (THEMES.length + 1),
      bg: base.bg,
      panel: base.panel,
      card: base.card,
      btn: base.btn,
      accent: "hsl(" + hueShift + ", 85%, 74%)",
      border: "hsla(" + hueShift + ", 80%, 60%, 0.38)",
      header: "linear-gradient(115deg, hsl(" + hueShift + ", 75%, 42%) 0%, hsl(" + ((hueShift + 25) % 360) + ", 80%, 55%) 50%, hsl(" + ((hueShift + 50) % 360) + ", 85%, 72%) 100%)"
    });
  }

  var currentThemeIdx = parseInt(localStorage.getItem("itz_scroll_theme_idx") || "0", 10) || 0;
  var isLightMode = localStorage.getItem("itz_scroll_light_mode") === "1";

  function applyTheme() {
    var t = THEMES[currentThemeIdx % THEMES.length];
    var root = document.documentElement;
    if (isLightMode) {
      document.body.classList.add("light-mode");
      document.getElementById("darkmodeStatus").textContent = "Off";
      root.style.setProperty("--accent", "#2563eb");
      root.style.setProperty("--border", "rgba(37, 99, 235, 0.28)");
      root.style.setProperty("--header-bg", "linear-gradient(115deg, #cbd5e1 0%, #94a3b8 50%, #64748b 100%)");
      root.style.setProperty("--footer-bg", "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)");
    } else {
      document.body.classList.remove("light-mode");
      document.getElementById("darkmodeStatus").textContent = "On";
      root.style.setProperty("--bg", t.bg);
      root.style.setProperty("--panel-bg", t.panel);
      root.style.setProperty("--card-bg", t.card);
      root.style.setProperty("--btn-bg", t.btn);
      root.style.setProperty("--accent", t.accent);
      root.style.setProperty("--border", t.border);
      root.style.setProperty("--header-bg", t.header);
      root.style.setProperty("--footer-bg", t.panel);
    }
    var idxEl = document.getElementById("themeIndexDisplay");
    if (idxEl) idxEl.textContent = (currentThemeIdx % THEMES.length) + 1;
  }

  document.getElementById("vipThemeCycleBtn").addEventListener("click", function() {
    currentThemeIdx = (currentThemeIdx + 1) % THEMES.length;
    localStorage.setItem("itz_scroll_theme_idx", String(currentThemeIdx));
    if (isLightMode) {
      isLightMode = false;
      localStorage.setItem("itz_scroll_light_mode", "0");
    }
    applyTheme();
    showToast("Theme " + (currentThemeIdx + 1) + "/30 Applied");
  });

  document.getElementById("themeToggleBtn").addEventListener("click", function() {
    isLightMode = !isLightMode;
    localStorage.setItem("itz_scroll_light_mode", isLightMode ? "1" : "0");
    applyTheme();
    showToast(isLightMode ? "Light Mode Enabled" : "Dark Mode Enabled");
  });

  // Toast helper
  var toastTimer = null;
  function showToast(msg, isErr) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.style.background = isErr ? "#ef4444" : "#22c55e";
    el.style.bottom = "24px";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function() {
      el.style.bottom = "-100px";
    }, 2400);
  }

  // Drawer menu
  var drawer = document.getElementById("vg-drawer");
  var overlay = document.getElementById("vg-overlay");
  function openDrawer() {
    drawer.classList.add("open");
    overlay.classList.add("active");
    document.getElementById("vg-menu-toggle").setAttribute("aria-expanded", "true");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    overlay.classList.remove("active");
    document.getElementById("vg-menu-toggle").setAttribute("aria-expanded", "false");
  }
  document.getElementById("vg-menu-toggle").addEventListener("click", openDrawer);
  document.getElementById("vg-drawer-close").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.getElementById("vg-menu-history").addEventListener("click", function() { closeDrawer(); });
  document.getElementById("vg-menu-recovery").addEventListener("click", function(e) { e.preventDefault(); closeDrawer(); openRecoveryModal(); });
  document.getElementById("vg-menu-backup").addEventListener("click", function(e) { e.preventDefault(); closeDrawer(); openBackupModal(); });

  // Confirm Modal helper
  var confirmCallback = null;
  function openConfirm(title, msg, onOk) {
    document.getElementById("vgConfirmTitle").textContent = title;
    document.getElementById("vgConfirmMsg").textContent = msg;
    confirmCallback = onOk;
    document.getElementById("vgThemedConfirmModal").classList.add("active");
  }
  document.getElementById("vgConfirmCancelBtn").addEventListener("click", function() {
    document.getElementById("vgThemedConfirmModal").classList.remove("active");
    confirmCallback = null;
  });
  document.getElementById("vgConfirmOkBtn").addEventListener("click", function() {
    document.getElementById("vgThemedConfirmModal").classList.remove("active");
    if (typeof confirmCallback === "function") confirmCallback();
    confirmCallback = null;
  });

  // 2. SCROLLING TEXT STUDIO ENGINE
  var STORAGE_KEY = "itz_scrolling_text_history_v1";
  var TRASH_KEY = "itz_scrolling_text_trash_v1";

  var DEFAULT_TEXT = "आज के समय में हर कोई चाहता है कि उसकी कहानी, कविता या विचार लोगों तक साफ और असरदार तरीके से पहुँचें। जब आप किसी विषय पर अपने मन की बात लिखते हैं, तो सही शब्दों के साथ उसे प्रस्तुत करना सबसे जरूरी होता है।\n\n चाहे कोई पारिवारिक पल हो, कोई प्रेरक अनुभव हो या कोई खास संदेश, सरल भाषा हर किसी के दिल को आसानी से छू लेतीहै \n\n जीवन में कई ऐसे पल आते हैं जिन्हें हम याद रखते हैं और कुछ ऐसी बातें भी होती हैं जिनसे हम आगे बढ़ना सीखते हैं। नए दौर और नई शुरुआत के साथ जब परिवार में खुशियाँ आती ह\n\n तो हर चेहरा मुस्कुरा उठता है और माहौल में अपनापन भर जाता है।इस तरह के स्क्रोलिंग टेक्स्ट बॉक्स की मदद से आप अपनी कोई भी कहानी, शायरी, लेख या संदेश आसानी से डाल सकते हैं\n\n और लाइव प्रीव्यू में देख सकते हैं। इससे पढ़ने वालों को एक साफ, संतुलित और आकर्षक अनुभव मिलता है। आप अपनी पसंद के अनुसार टेक्स्ट की गति, रंग, आकार और सजावट बदल सकते ह।\n\n";

  var state = {
    text: DEFAULT_TEXT,
    direction: "up", // up, down, left, right
    speed: 7, // 1 to 99 (higher = faster)
    fontSize: 12,
    lineHeight: 1.6,
    letterSpacing: 0,
    boxHeight: 231,
    boxWidth: 100, // percentage 40 to 100
    offsetX: -1, // -100 to 100 px shift left/right
    padX: 16,
    padY: 4,
    borderWidth: 3,
    brTl: 10,
    brTr: 10,
    brBl: 10,
    brBr: 10,
    borderStyle: "solid",
    fontColor: "#111827",
    borderColor: "#4ade80",
    bgMode: "solid", // solid, linear, radial
    boxBgColor: "#f3f4f6",
    solidHue: 210,
    solidSat: 14,
    solidLight: 96,
    solidAlpha: 100,
    gradAngle: 135,
    gradAlpha: 100,
    g1Hue: 210,
    g2Hue: 145,
    g1Sat: 30,
    g2Sat: 45,
    g1Light: 96,
    g2Light: 90,
    bgModesData: {
      solid: {
        boxBgColor: "#f3f4f6",
        solidHue: 210,
        solidSat: 14,
        solidLight: 96,
        solidAlpha: 100,
        bgImageUrl: "",
        bgImageOpacity: 100
      },
      linear: {
        gradAngle: 135,
        gradAlpha: 100,
        g1Hue: 210,
        g2Hue: 145,
        g1Sat: 30,
        g2Sat: 45,
        g1Light: 96,
        g2Light: 90
      },
      radial: {
        gradAngle: 180,
        gradAlpha: 100,
        g1Hue: 265,
        g2Hue: 195,
        g1Sat: 38,
        g2Sat: 52,
        g1Light: 96,
        g2Light: 88
      }
    },
    shadowX: 0,
    shadowY: 4,
    shadowBlur: 12,
    shadowSpread: 0,
    shadowColor: "#000000",
    shadowInset: false,
    textShadowX: 0,
    textShadowY: 0,
    textShadowBlur: 0,
    textShadowColor: "#000000",
    borderGradEnabled: false,
    borderGradColor1: "#4ade80",
    borderGradColor2: "#3b82f6",
    bdrAutoGradCSS: "",
    bgImageUrl: "",
    bgImageOpacity: 100,
    autoGradCSS: "",
    autoGradObj: null,
    bgEffect: "none",
    bgEffectSpeed: 2,
    bgEffectAngle: 90,
    bgEffectSize: 7,
    isRunning: true,
    fontWeight: "700",
    textAlign: "center",
    fontGradCSS: "",
    fontGradIdx: 0,
    hindiFontDesign: "normal",
    wordHighlightEnabled: false,
    highlightSpeed: 2,
    highlightColor: "#facc15",
    wordHighlightSpan: 2,
    activeWordHighlightIdx: 0,
    framePreset: "default",
    textEffect: "scroll",
    fontFamily: "default"
  };

  // DOM References
  var textInput = document.getElementById("scroll-text-input");
  var previewStage = document.getElementById("scrollPreviewStage");
  var previewWrapper = document.getElementById("scrollBoxWrapper");
  var previewTrack = document.getElementById("scrollTextTrack");
  var previewTextEl = document.getElementById("scrollTextContent");
  var previewCloneEl = document.getElementById("scrollTextClone");

  function syncBgSlidersFromActiveMode() {
    if (state.bgMode === "solid") {
      var s = state.bgModesData.solid;
      state.boxBgColor = s.boxBgColor;
      state.solidHue = s.solidHue;
      state.solidSat = s.solidSat;
      state.solidLight = s.solidLight;
      state.solidAlpha = s.solidAlpha;
      state.bgImageUrl = s.bgImageUrl;
      state.bgImageOpacity = s.bgImageOpacity;
      var bgPick = document.getElementById("button-bg-color");
      if (bgPick) bgPick.value = s.boxBgColor;
      var sMap = {
        "solid-hue": ["solidHueVal", s.solidHue],
        "solid-sat": ["solidSatVal", s.solidSat],
        "solid-light": ["solidLightVal", s.solidLight],
        "solid-alpha": ["solidAlphaVal", s.solidAlpha],
        "bg-img-opacity": ["bgImgOpacityVal", s.bgImageOpacity]
      };
      Object.keys(sMap).forEach(function(id) {
        var el = document.getElementById(id);
        var vEl = document.getElementById(sMap[id][0]);
        if (el) el.value = sMap[id][1];
        if (vEl) vEl.textContent = sMap[id][1];
      });
    } else {
      var g = state.bgModesData[state.bgMode] || state.bgModesData.linear;
      state.gradAngle = g.gradAngle;
      state.gradAlpha = g.gradAlpha;
      state.g1Hue = g.g1Hue;
      state.g2Hue = g.g2Hue;
      state.g1Sat = g.g1Sat;
      state.g2Sat = g.g2Sat;
      state.g1Light = g.g1Light;
      state.g2Light = g.g2Light;
      var angleGroup = document.getElementById("grad-angle") && document.getElementById("grad-angle").closest(".control-group");
      if (angleGroup) {
        angleGroup.style.opacity = state.bgMode === "radial" ? "0.55" : "1";
      }
      var gMap = {
        "grad-angle": ["gradAngleVal", g.gradAngle],
        "grad-alpha": ["gradAlphaVal", g.gradAlpha],
        "g1-hue": ["g1HueVal", g.g1Hue],
        "g2-hue": ["g2HueVal", g.g2Hue],
        "g1-sat": ["g1SatVal", g.g1Sat],
        "g2-sat": ["g2SatVal", g.g2Sat],
        "g1-light": ["g1LightVal", g.g1Light],
        "g2-light": ["g2LightVal", g.g2Light]
      };
      Object.keys(gMap).forEach(function(id) {
        var el = document.getElementById(id);
        var vEl = document.getElementById(gMap[id][0]);
        if (el) el.value = gMap[id][1];
        if (vEl) vEl.textContent = gMap[id][1];
      });
    }
  }

  // Mode Tabs (Text / BG Color / Border / Reset)
  document.querySelectorAll("#modeTabs .btn-mode-tab[data-mode]").forEach(function(tab) {
    tab.addEventListener("click", function() {
      document.querySelectorAll("#modeTabs .btn-mode-tab[data-mode]").forEach(function(t) { t.classList.remove("active"); });
      tab.classList.add("active");
      var mode = tab.getAttribute("data-mode");
      document.querySelectorAll(".mode-panel").forEach(function(p) { p.classList.remove("active"); });
      var target = document.getElementById("panel-" + mode);
      if (target) target.classList.add("active");
      if (mode === "color") {
        syncBgSlidersFromActiveMode();
        updateScrollPreview(false);
      }
    });
  });

  var FRAME_SIZE_PRESETS = {
    default:   { label: "Default (Auto)",         wPct: 100, hPx: 231, ratioCss: "auto",   exportW: "100vw", exportH: "100vh", exportMaxW: "100vw" },
    yt_video:  { label: "YouTube Video (16:9)",   wPct: 100, hPx: 195, ratioCss: "16 / 9", exportW: "100vw", exportH: "56.25vw", exportMaxW: "100vw" },
    yt_shorts: { label: "YouTube Shorts (9:16)",  wPct: 58,  hPx: 330, ratioCss: "9 / 16", exportW: "56.25vh", exportH: "100vh", exportMaxW: "100vw" },
    tiktok:    { label: "TikTok Video (9:16)",    wPct: 58,  hPx: 330, ratioCss: "9 / 16", exportW: "56.25vh", exportH: "100vh", exportMaxW: "100vw" },
    ig_reel:   { label: "Instagram Reel (9:16)",  wPct: 58,  hPx: 330, ratioCss: "9 / 16", exportW: "56.25vh", exportH: "100vh", exportMaxW: "100vw" },
    fb_reel:   { label: "Facebook Reel (9:16)",   wPct: 58,  hPx: 330, ratioCss: "9 / 16", exportW: "56.25vh", exportH: "100vh", exportMaxW: "100vw" },
    sq_post:   { label: "Square Post (1:1)",      wPct: 76,  hPx: 255, ratioCss: "1 / 1",  exportW: "min(96vw,96vh)", exportH: "min(96vw,96vh)", exportMaxW: "100vw" }
  };

  var frameSizeSelectEl = document.getElementById("frameSizePresetSelect");
  if (frameSizeSelectEl) {
    frameSizeSelectEl.addEventListener("change", function(e) {
      var key = e.target.value || "default";
      state.framePreset = key;
      var p = FRAME_SIZE_PRESETS[key] || FRAME_SIZE_PRESETS.default;
      state.boxWidth = p.wPct;
      state.boxHeight = p.hPx;
      var bwSlider = document.getElementById("box-width");
      var bwVal = document.getElementById("boxWidthVal");
      var bhSlider = document.getElementById("box-height");
      var bhVal = document.getElementById("boxHeightVal");
      if (bwSlider) bwSlider.value = p.wPct;
      if (bwVal) bwVal.textContent = p.wPct;
      if (bhSlider) bhSlider.value = p.hPx;
      if (bhVal) bhVal.textContent = p.hPx;
      updateScrollPreview(true);
    });
  }

  var textEffectSelectEl = document.getElementById("textAnimEffectSelect");
  if (textEffectSelectEl) {
    textEffectSelectEl.addEventListener("change", function(e) {
      state.textEffect = e.target.value || "scroll";
      effectCharFloat = 0;
      effectPageIdx = 0;
      effectPageTimer = 0;
      effectPageFlipPhase = 0;
      updateScrollPreview(true);
    });
  }

  // Direction Dropdown (Up, Down, Left, Right)
  var dirSelectEl = document.getElementById("scrollDirectionSelect");
  if (dirSelectEl) {
    dirSelectEl.addEventListener("change", function(e) {
      state.direction = e.target.value;
      updateScrollPreview(true);
    });
  }

  // Background Type Buttons (Single / Solid, Linear Grad, Radial Grad)
  document.querySelectorAll(".bg-type-btn").forEach(function(btn) {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".bg-type-btn").forEach(function(b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var nextBgMode = btn.getAttribute("data-bg");
      if (nextBgMode !== "solid") {
        var targetG = state.bgModesData[nextBgMode];
        if (targetG && !targetG._userTuned) {
          if (state.autoGradObj) {
            targetG.h1 = state.autoGradObj.h1;
            targetG.h2 = state.autoGradObj.h2;
            targetG.g1Hue = state.autoGradObj.h1;
            targetG.g2Hue = state.autoGradObj.h2;
            targetG.g1Sat = state.autoGradObj.s1;
            targetG.g2Sat = state.autoGradObj.s2;
            targetG.g1Light = state.autoGradObj.l1;
            targetG.g2Light = state.autoGradObj.l2;
            targetG.gradAngle = state.autoGradObj.angle || 135;
            targetG.gradAlpha = state.autoGradObj.alpha || 100;
          } else {
            var sObj = state.bgModesData.solid;
            var baseH = (sObj && sObj.solidHue !== undefined) ? sObj.solidHue : 210;
            var baseS = (sObj && sObj.solidSat !== undefined) ? sObj.solidSat : 70;
            var baseL = (sObj && sObj.solidLight !== undefined) ? sObj.solidLight : 50;
            targetG.g1Hue = baseH;
            targetG.g2Hue = (baseH + 45) % 360;
            targetG.g1Sat = Math.max(20, baseS);
            targetG.g2Sat = Math.max(25, Math.min(100, baseS + 10));
            targetG.g1Light = Math.max(12, Math.min(88, baseL));
            targetG.g2Light = Math.max(15, Math.min(92, baseL > 50 ? baseL - 14 : baseL + 16));
            targetG.gradAngle = nextBgMode === "radial" ? 180 : 135;
            targetG.gradAlpha = (sObj && sObj.solidAlpha !== undefined) ? sObj.solidAlpha : 100;
          }
        }
        state.autoGradCSS = "";
        state.autoGradObj = null;
      } else {
        var sCur = state.bgModesData.solid;
        if (sCur && !sCur._userTuned && (state.bgMode === "linear" || state.bgMode === "radial")) {
          var prevG = state.bgModesData[state.bgMode];
          if (prevG) {
            sCur.solidHue = prevG.g1Hue;
            sCur.solidSat = prevG.g1Sat;
            sCur.solidLight = prevG.g1Light;
            sCur.solidAlpha = prevG.gradAlpha;
            var hexCarry = hslToHex(prevG.g1Hue, prevG.g1Sat, prevG.g1Light);
            sCur.boxBgColor = hexCarry;
            state.boxBgColor = hexCarry;
          }
        }
      }
      state.bgMode = nextBgMode;
      document.getElementById("bg-type").value = state.bgMode;
      document.getElementById("solidSliders").style.display = state.bgMode === "solid" ? "block" : "none";
      document.getElementById("gradientSliders").style.display = state.bgMode !== "solid" ? "block" : "none";
      var gHead = document.getElementById("gradModeHeading");
      if (gHead) {
        gHead.textContent = state.bgMode === "linear" ? "Linear Gradient Controls" : "Radial Gradient Controls";
      }
      syncBgSlidersFromActiveMode();
      updateScrollPreview(false);
    });
  });

  function getComputedBgCSS() {
    if (state.bgMode === "solid") {
      var s = state.bgModesData.solid;
      if (s.solidAlpha < 100) {
        return "hsla(" + s.solidHue + ", " + s.solidSat + "%, " + s.solidLight + "%, " + (s.solidAlpha / 100).toFixed(2) + ")";
      }
      return s.boxBgColor;
    }
    var g = state.bgModesData[state.bgMode] || state.bgModesData.linear;
    var a = (g.gradAlpha / 100).toFixed(2);
    var c1 = "hsla(" + g.g1Hue + ", " + g.g1Sat + "%, " + g.g1Light + "%, " + a + ")";
    var c2 = "hsla(" + g.g2Hue + ", " + g.g2Sat + "%, " + g.g2Light + "%, " + a + ")";
    if (state.bgMode === "linear") {
      return "linear-gradient(" + (g.gradAngle || 135) + "deg, " + c1 + ", " + c2 + ")";
    }
    // For Radial Grad, use gradAngle to shift the radial center smoothly so all 8 sliders work!
    var rad = ((g.gradAngle || 0) * Math.PI) / 180;
    var cx = Math.round(50 + Math.cos(rad) * 35);
    var cy = Math.round(50 + Math.sin(rad) * 35);
    return "radial-gradient(circle at " + cx + "% " + cy + "%, " + c1 + ", " + c2 + ")";
  }

  function hslToHex(h, s, l) {
    l /= 100;
    var a = s * Math.min(l, 1 - l) / 100;
    var f = function(n) {
      var k = (n + h / 30) % 12;
      var color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return "#" + f(0) + f(8) + f(4);
  }

  function applyBackgroundToWrapper(el) {
    if (!el) return;
    var s = state.bgModesData.solid;
    var imgLayer = document.getElementById("bgImageLayer");

    if (state.bgMode === "solid" && state.autoGradCSS) {
      if (imgLayer) {
        imgLayer.style.display = "none";
        imgLayer.removeAttribute("src");
      }
      el.style.backgroundImage = "none";
      el.style.backgroundColor = "transparent";
      el.style.background = state.autoGradCSS;
      return;
    }

    var computedBg = getComputedBgCSS();
    if (state.bgMode === "solid" && s.bgImageUrl) {
      var imgAlpha = (s.bgImageOpacity !== undefined ? s.bgImageOpacity : 100) / 100;
      el.style.backgroundImage = "none";
      el.style.background = "none";
      el.style.backgroundColor = "transparent";
      if (imgLayer) {
        imgLayer.src = s.bgImageUrl;
        imgLayer.style.opacity = String(imgAlpha);
        imgLayer.style.display = "block";
      }
    } else {
      if (imgLayer) {
        imgLayer.style.display = "none";
        imgLayer.removeAttribute("src");
      }
      el.style.backgroundImage = "none";
      if (state.bgMode === "solid") {
        el.style.background = "none";
        el.style.backgroundColor = computedBg;
      } else {
        el.style.backgroundColor = "transparent";
        el.style.background = computedBg;
      }
    }
  }

    // Animation loop using requestAnimationFrame for silky smooth line-by-line & horizontal scrolling
    // Animation loop using requestAnimationFrame for silky smooth line-by-line & horizontal scrolling
  var scrollAudioEl = new Audio();
  scrollAudioEl.loop = true;
  scrollAudioEl.preload = "auto";
  var audioSyncPace = 1.0;

  var pickAudioBtn = document.getElementById("pickScrollAudioBtn");
  var audioFileInp = document.getElementById("scrollAudioFileInput");
  var toggleAudioPlayBtn = document.getElementById("toggleScrollAudioPlayBtn");
  var audioPlayIcon = document.getElementById("scrollAudioPlayIcon");
  var clearAudioBtn = document.getElementById("clearScrollAudioBtn");
  var audioBtnLabel = document.getElementById("scrollAudioBtnLabel");

  function syncAudioPlayButtonIcon() {
    if (!audioPlayIcon) return;
    if (scrollAudioEl && !scrollAudioEl.paused && scrollAudioEl.src) {
      audioPlayIcon.className = "fas fa-pause";
      if (audioBtnLabel) audioBtnLabel.textContent = "Audio Playing";
    } else {
      audioPlayIcon.className = "fas fa-play";
      if (audioBtnLabel && scrollAudioEl && scrollAudioEl.src) {
        audioBtnLabel.textContent = "Audio Paused";
      }
    }
  }

  function computeAudioDynamicPace() {
    if (!scrollAudioEl || scrollAudioEl.paused || !scrollAudioEl.src) {
      audioSyncPace = 1.0;
      return 1.0;
    }
    var rate = scrollAudioEl.playbackRate || 1.0;
    var dur = scrollAudioEl.duration || 0;
    var txtLen = ((state && state.text) || "").length || 120;
    // If audio is short for long text (fast narration/beat), pace increases; if long/slow, pace slows gently
    var lengthRatioPace = (dur > 0 && isFinite(dur)) ? Math.max(0.65, Math.min(1.85, (txtLen / 220) / (dur / 25))) : 1.0;
    var targetPace = Math.max(0.5, Math.min(2.2, rate * lengthRatioPace));
    audioSyncPace += (targetPace - audioSyncPace) * 0.2;
    return audioSyncPace;
  }

  scrollAudioEl.addEventListener("play", syncAudioPlayButtonIcon);
  scrollAudioEl.addEventListener("pause", syncAudioPlayButtonIcon);

  if (toggleAudioPlayBtn) {
    toggleAudioPlayBtn.addEventListener("click", function() {
      if (!scrollAudioEl || !scrollAudioEl.src) {
        showToast("Select an audio file first!", true);
        return;
      }
      if (scrollAudioEl.paused) {
        state.isRunning = true;
        if (typeof syncPlayPauseUI === "function") syncPlayPauseUI();
        scrollAudioEl.play().then(function() {
          syncAudioPlayButtonIcon();
          showToast("Audio Playing!");
        }).catch(function(err) {
          showToast("Unable to play audio: " + (err && err.message ? err.message : "Tap again"), true);
        });
      } else {
        scrollAudioEl.pause();
        syncAudioPlayButtonIcon();
        showToast("Audio Paused!");
      }
    });
  }

  if (pickAudioBtn && audioFileInp) {
    pickAudioBtn.addEventListener("click", function() {
      audioFileInp.click();
    });
    audioFileInp.addEventListener("change", function(e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      if (scrollAudioEl.src && scrollAudioEl.src.startsWith("blob:")) {
        try { URL.revokeObjectURL(scrollAudioEl.src); } catch (err) {}
      }
      var url = URL.createObjectURL(f);
      scrollAudioEl.src = url;
      scrollAudioEl.load();
      state.isRunning = true;
      if (typeof syncPlayPauseUI === "function") syncPlayPauseUI();
      if (toggleAudioPlayBtn) toggleAudioPlayBtn.style.display = "inline-flex";
      if (clearAudioBtn) clearAudioBtn.style.display = "inline-flex";
      if (audioBtnLabel) audioBtnLabel.textContent = "Audio Ready";
      syncAudioPlayButtonIcon();

      var playPromise = scrollAudioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(function() {
          syncAudioPlayButtonIcon();
          showToast("Audio Playing & Synced!");
        }).catch(function() {
          syncAudioPlayButtonIcon();
          showToast("Tap Play button beside Audio to play!");
        });
      }
    });
  }

  var transcriptLangSel = document.getElementById("audioTranscriptLangSelect");
  var extractTranscriptBtn = document.getElementById("extractAudioTranscriptBtn");
  var transcriptBtnLabel = document.getElementById("transcriptBtnLabel");
  var selectedAudioFileObj = null;
  var transcriptCountdownTimer = null;
  var remainingTranscriptSec = 0;
  var isTranscribingAudio = false;

  if (audioFileInp) {
    audioFileInp.addEventListener("change", function(e) {
      selectedAudioFileObj = (e.target.files && e.target.files[0]) || null;
    }, true);
  }

  function formatMmSs(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = String(Math.floor(s / 60)).padStart(2, "0");
    var r = String(s % 60).padStart(2, "0");
    return m + ":" + r;
  }

  function stopAudioTranscription() {
    isTranscribingAudio = false;
    remainingTranscriptSec = 0;
    if (transcriptCountdownTimer) {
      clearInterval(transcriptCountdownTimer);
      transcriptCountdownTimer = null;
    }
    if (transcriptBtnLabel) transcriptBtnLabel.textContent = "Transcript";
    if (extractTranscriptBtn) extractTranscriptBtn.style.background = "";
  }

  function startAudioTranscription() {
    if (isTranscribingAudio) {
      stopAudioTranscription();
      showToast("Transcript Timer Stopped");
      return;
    }

    var bytesLen = selectedAudioFileObj ? selectedAudioFileObj.size : 512000;
    var sizeMb = bytesLen / (1024 * 1024);
    var totalWaitSec = Math.max(5, Math.min(180, Math.round(sizeMb * 15)));

    stopAudioTranscription();
    isTranscribingAudio = true;
    remainingTranscriptSec = totalWaitSec;

    if (extractTranscriptBtn) {
      extractTranscriptBtn.style.background = "linear-gradient(120deg, #ff5e00, #ff8500)";
    }
    if (transcriptBtnLabel) {
      transcriptBtnLabel.textContent = formatMmSs(remainingTranscriptSec);
    }

    showToast("Background Timer Started: " + totalWaitSec + "s");

    transcriptCountdownTimer = setInterval(function() {
      if (!isTranscribingAudio) return;
      remainingTranscriptSec -= 1;
      if (remainingTranscriptSec > 0) {
        if (transcriptBtnLabel) {
          transcriptBtnLabel.textContent = formatMmSs(remainingTranscriptSec);
        }
      } else {
        stopAudioTranscription();
        if (typeof updateScrollPreview === "function") {
          updateScrollPreview(false);
        }
        showToast("Transcript Timer Completed!");
      }
    }, 1000);
  }

  if (extractTranscriptBtn) {
    extractTranscriptBtn.addEventListener("click", startAudioTranscription);
  }
  if (transcriptLangSel) {
    transcriptLangSel.addEventListener("change", function() {
      if (isTranscribingAudio) {
        stopAudioTranscription();
        startAudioTranscription();
      }
    });
  }

  if (clearAudioBtn) {
    clearAudioBtn.addEventListener("click", function() {
      if (typeof stopAudioTranscription === "function") stopAudioTranscription();
      try { scrollAudioEl.pause(); scrollAudioEl.removeAttribute("src"); } catch (e) {}
      if (audioFileInp) audioFileInp.value = "";
      audioSyncPace = 1.0;
      if (audioBtnLabel) audioBtnLabel.textContent = "Select Audio";
      if (toggleAudioPlayBtn) toggleAudioPlayBtn.style.display = "none";
      if (audioPlayIcon) audioPlayIcon.className = "fas fa-play";
      clearAudioBtn.style.display = "none";
      showToast("Audio Stopped & Removed");
    });
  }

  var scrollPos = 0;
  var lastTimestamp = 0;
  var lastHighlightedSpanEl = null;

  var wordStepAccum = 0;

  function clearHighlightSpan(elSpan) {
    if (!elSpan) return;
    elSpan.style.backgroundColor = "";
    elSpan.style.background = "";
    elSpan.style.color = "";
    elSpan.style.webkitTextFillColor = "";
    elSpan.style.backgroundImage = "";
    elSpan.style.padding = "";
    elSpan.style.borderRadius = "";
  }

  function applyHighlightToSpan(elSpan) {
    if (!elSpan) return;
    var hlCol = state.highlightColor || "#facc15";
    elSpan.style.backgroundImage = "none";
    elSpan.style.backgroundColor = hlCol;
    elSpan.style.background = hlCol;
    elSpan.style.color = "#0f172a";
    elSpan.style.webkitTextFillColor = "#0f172a";
    elSpan.style.padding = "1px 4px";
    elSpan.style.borderRadius = "4px";
  }

  var lastBalancedScrollStep = -1;
  var balancedWordCursor = 0;

  var singleWordCursorIdx = 0;
  var singleWordTimeAcc = 0;
  var lastHlFrameTs = 0;

  function updateCenterWordHighlightDOM() {
    var allSp = previewTextEl ? previewTextEl.getElementsByClassName("itz-w") : [];
    if (!state.wordHighlightEnabled || !previewTextEl || !previewWrapper) {
      for (var k = 0; k < allSp.length; k++) {
        clearHighlightSpan(allSp[k]);
      }
      lastHighlightedSpanEl = null;
      singleWordCursorIdx = 0;
      singleWordTimeAcc = 0;
      lastHlFrameTs = 0;
      return;
    }

    if (!allSp || !allSp.length) return;

    // Define active highlight zone between upper boundary (top arrow) and lower boundary (bottom arrow) inside preview box
    var wRect = previewWrapper.getBoundingClientRect();
    var zoneTop = wRect.top + 8;
    var zoneBottom = wRect.bottom - 8;
    var isVertical = (state.direction === "up" || state.direction === "down");

    var items = [];
    for (var i = 0; i < allSp.length; i++) {
      var r = allSp[i].getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (isVertical) {
        // Word must be within the upper arrow ceiling and lower arrow floor inside the box
        if (r.top < zoneTop || r.bottom > zoneBottom) continue;
      } else {
        if (r.left < wRect.left + 6 || r.right > wRect.right - 6) continue;
      }
      items.push({
        el: allSp[i],
        rawTop: r.top,
        left: r.left
      });
    }

    if (!items.length) {
      for (var z = 0; z < allSp.length; z++) {
        clearHighlightSpan(allSp[z]);
      }
      lastHighlightedSpanEl = null;
      return;
    }

    // Group line-by-line (top to bottom) and word-by-word (left to right) within the allowed zone
    items.sort(function(a, b) {
      var lineDiff = a.rawTop - b.rawTop;
      if (Math.abs(lineDiff) > 6) return lineDiff;
      return a.left - b.left;
    });

    var lineBuckets = [];
    for (var idx = 0; idx < items.length; idx++) {
      var curItem = items[idx];
      var lastBucket = lineBuckets.length ? lineBuckets[lineBuckets.length - 1] : null;
      if (!lastBucket || Math.abs(curItem.rawTop - lastBucket.refTop) > 6) {
        lineBuckets.push({ refTop: curItem.rawTop, words: [curItem.el] });
      } else {
        lastBucket.words.push(curItem.el);
      }
    }

    var zoneWords = [];
    for (var bIdx = 0; bIdx < lineBuckets.length; bIdx++) {
      var rowWords = lineBuckets[bIdx].words.slice().sort(function(wa, wb) {
        return wa.getBoundingClientRect().left - wb.getBoundingClientRect().left;
      });
      for (var wIdx = 0; wIdx < rowWords.length; wIdx++) {
        zoneWords.push(rowWords[wIdx]);
      }
    }

    if (!zoneWords.length) return;

    var nowTs = performance.now();
    if (!lastHlFrameTs) lastHlFrameTs = nowTs;
    var hlDt = Math.min((nowTs - lastHlFrameTs) / 1000, 0.1);
    lastHlFrameTs = nowTs;

    var hlSpd = Math.max(1, Number(state.highlightSpeed || 2));
    if (state.isRunning) {
      singleWordTimeAcc += hlDt * (hlSpd * 1.2);
      if (singleWordTimeAcc >= 1) {
        var adv = Math.floor(singleWordTimeAcc);
        singleWordTimeAcc -= adv;
        singleWordCursorIdx += adv;
      }
    }

    // Cap strictly at the upper boundary (last word in the allowed zone) so highlight stops/holds at the upper limit
    if (singleWordCursorIdx >= zoneWords.length) {
      singleWordCursorIdx = zoneWords.length - 1;
    }
    if (singleWordCursorIdx < 0) {
      singleWordCursorIdx = 0;
    }

    var targetSpan = zoneWords[singleWordCursorIdx];
    for (var m = 0; m < allSp.length; m++) {
      if (allSp[m] !== targetSpan) {
        clearHighlightSpan(allSp[m]);
      }
    }
    applyHighlightToSpan(targetSpan);
    lastHighlightedSpanEl = targetSpan;
  }

  var effectCharFloat = 0;
  var effectPageIdx = 0;
  var effectPageTimer = 0;
  var effectPageFlipPhase = 0;

  function splitTextIntoPages(rawStr, charsPerPage) {
    var words = String(rawStr || "").split(/(\s+)/);
    var pages = [];
    var cur = "";
    for (var i = 0; i < words.length; i++) {
      if ((cur + words[i]).length > charsPerPage && cur.trim().length > 0) {
        pages.push(cur.trim());
        cur = words[i];
      } else {
        cur += words[i];
      }
    }
    if (cur.trim().length > 0) pages.push(cur.trim());
    return pages.length ? pages : [rawStr];
  }

  var lastAppliedDiaryEff = "";

  function applyDiaryPaperStyleIfNeeded(effMode) {
    if (!previewWrapper) return;
    var isDiary = effMode.indexOf("diary_") === 0 || effMode === "book_spread_turn" || effMode === "notepad_sheet_peel" || effMode === "english_diary_write" || effMode === "hindi_diary_write";
    if (isDiary) {
      if (lastAppliedDiaryEff !== effMode) {
        var fSize = Math.max(12, state.fontSize || 14);
        var lh = Math.max(1.2, state.lineHeight || 1.6);
        var lineStepPx = Math.max(18, Math.round(fSize * lh));
        var paperBg = "#fffdf5";
        var lineCol = "rgba(100, 116, 139, 0.28)";
        var marginCol = "rgba(220, 38, 38, 0.35)";

        if (effMode === "hindi_diary_write" || effMode === "diary_write_one_by_one") {
          paperBg = "#fefce8";
          lineCol = "rgba(217, 119, 6, 0.28)";
          marginCol = "rgba(220, 38, 38, 0.42)";
        } else if (effMode === "english_diary_write" || effMode === "diary_pastel_flip") {
          paperBg = "#f8fafc";
          lineCol = "rgba(59, 130, 246, 0.24)";
          marginCol = "rgba(236, 72, 153, 0.32)";
        } else if (effMode === "diary_vintage_flip" || effMode === "diary_gold_edge_flip" || effMode === "book_spread_turn") {
          paperBg = "#f5ebd6";
          lineCol = "rgba(146, 64, 14, 0.26)";
          marginCol = "rgba(185, 28, 28, 0.35)";
        } else if (effMode === "diary_dark_journal" || effMode === "diary_night_thoughts") {
          paperBg = "#171738";
          lineCol = "rgba(165, 180, 252, 0.22)";
          marginCol = "rgba(251, 191, 36, 0.35)";
        }

        previewWrapper.style.background =
          "linear-gradient(90deg, transparent 22px, " + marginCol + " 22px, " + marginCol + " 23.5px, transparent 23.5px), " +
          "repeating-linear-gradient(to bottom, transparent 0px, transparent " + (lineStepPx - 1) + "px, " + lineCol + " " + lineStepPx + "px), " +
          paperBg;
        lastAppliedDiaryEff = effMode;
      }
    } else if (lastAppliedDiaryEff) {
      lastAppliedDiaryEff = "";
      previewWrapper.style.background = "";
      applyBackgroundToWrapper(previewWrapper);
    }
  }

  function stepAnimation(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    var dt = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    if (dt > 0.05) dt = 0.016;

    var penEl = document.getElementById("handPenCursor");
    var handPencilEl = document.getElementById("handWithPencilCursor");
    var effMode = state.textEffect || "scroll";
    applyDiaryPaperStyleIfNeeded(effMode);

    if (state.isRunning && previewTrack && previewTextEl && previewWrapper) {
      var rawTxt = (state.text || DEFAULT_TEXT).trim();
      var audPace = (typeof computeAudioDynamicPace === "function") ? computeAudioDynamicPace() : 1.0;
      var spd = (state.speed || 1) * audPace;

      var isWordZoomEffect = (effMode === "word_by_word_pop" || effMode === "zoom_pulse_words" || effMode === "stamp_word_reveal");
      var isWriteEffect = (
        effMode === "handwrite" ||
        effMode === "hand_pencil" ||
        effMode === "typewriter" ||
        effMode === "hindi_diary_write" ||
        effMode === "english_diary_write" ||
        effMode === "diary_write_one_by_one" ||
        effMode === "diary_pencil_write" ||
        effMode === "diary_ruled_lines" ||
        effMode === "diary_typewriter_lines" ||
        effMode === "diary_morning_notes" ||
        effMode === "pencil_fast_sketch" ||
        effMode === "pencil_slow_calligraphy" ||
        effMode === "pencil_draft_writer" ||
        effMode === "pencil_highlight_line" ||
        effMode === "letter_reveal_cascade"
      );

      var isPageTurnEffect = (
        effMode === "pageflip" ||
        effMode === "diary_page_turn_full" ||
        effMode === "diary_vintage_flip" ||
        effMode === "diary_pastel_flip" ||
        effMode === "diary_3d_book_flip" ||
        effMode === "diary_dark_journal" ||
        effMode === "diary_gold_edge_flip" ||
        effMode === "diary_night_thoughts" ||
        effMode === "book_spread_turn" ||
        effMode === "notepad_sheet_peel" ||
        effMode === "story_card_carousel" ||
        effMode === "flip_vertical_cards" ||
        effMode === "fade_reveal" ||
        effMode === "fade_cross_dissolve"
      );

      if (isWordZoomEffect) {
        if (penEl) penEl.style.display = "none";
        if (handPencilEl) handPencilEl.style.display = "none";
        var wordsArr = rawTxt.split(/(\s+)/);
        var nonSpaceIdx = [];
        for (var wi = 0; wi < wordsArr.length; wi++) {
          if (wordsArr[wi].trim().length > 0) nonSpaceIdx.push(wi);
        }
        var totalWords = Math.max(1, nonSpaceIdx.length);
        effectCharFloat += (1.6 + spd * 0.65) * dt;
        var activeWordPos = Math.floor(effectCharFloat) % (totalWords + 2);

        previewTrack.style.display = "block";
        previewTrack.style.whiteSpace = "normal";
        previewTrack.style.transform = "translate3d(0,0,0)";
        previewTrack.style.opacity = "1";
        previewTextEl.style.display = "block";
        previewTextEl.style.textAlign = state.textAlign;
        previewTextEl.style.whiteSpace = "pre-line";

        var htmlZoom = wordsArr.map(function(tok, idx) {
          if (!tok.trim()) return escapeHtml(tok);
          var wOrder = nonSpaceIdx.indexOf(idx);
          var isZoomed = (wOrder === activeWordPos);
          var sc = isZoomed ? "1.24" : "1.0";
          var colStyle = isZoomed ? "color:#ff5e00;font-weight:900;" : "";
          return '<span style="display:inline-block;transition:transform 0.14s ease;transform:scale(' + sc + ');' + colStyle + '">' + escapeHtml(tok) + '</span>';
        }).join("");
        previewTextEl.innerHTML = htmlZoom;
      } else if (isWriteEffect) {
        var speedMult = (effMode === "pencil_fast_sketch") ? 5.5 : ((effMode === "pencil_slow_calligraphy" || effMode === "english_diary_write") ? 2.2 : 3.5);
        effectCharFloat += (5 + spd * speedMult) * dt;
        var totalLen = rawTxt.length || 1;
        if (effectCharFloat > totalLen + 14) {
          effectCharFloat = 0;
        }
        var visibleCount = Math.min(totalLen, Math.max(1, Math.floor(effectCharFloat)));
        var writtenPart = rawTxt.slice(0, visibleCount);

        previewTrack.style.display = "block";
        previewTrack.style.whiteSpace = "normal";
        previewTrack.style.transform = "translate3d(0,0,0)";
        previewTrack.style.opacity = "1";
        previewTextEl.style.display = "block";
        previewTextEl.style.textAlign = state.textAlign;
        previewTextEl.style.whiteSpace = "pre-line";
        previewTextEl.innerHTML = escapeHtml(writtenPart) + '<span id="itzWritingCaret" style="display:inline-block;width:2px;height:1em;background:currentColor;vertical-align:text-bottom;margin-left:1px;"></span>';

        var boxH2 = previewWrapper.clientHeight || 220;
        var txtH2 = previewTextEl.offsetHeight || 60;
        if (txtH2 > boxH2 - 24) {
          previewTrack.style.transform = "translate3d(0," + (-(txtH2 - (boxH2 - 24))).toFixed(1) + "px,0)";
        }

        var caret = document.getElementById("itzWritingCaret");
        var wRect = previewWrapper.getBoundingClientRect();
        var cRect = caret ? caret.getBoundingClientRect() : null;

        var usePen = (effMode === "handwrite" || effMode === "diary_write_one_by_one" || effMode === "diary_ruled_lines" || effMode === "diary_morning_notes" || effMode === "hindi_diary_write");
        var usePencil = (effMode === "hand_pencil" || effMode === "diary_pencil_write" || effMode === "english_diary_write" || effMode === "pencil_fast_sketch" || effMode === "pencil_slow_calligraphy" || effMode === "pencil_draft_writer" || effMode === "pencil_highlight_line");

        if (penEl) {
          if (usePen && cRect) {
            penEl.style.display = "block";
            penEl.style.left = Math.max(4, Math.min(wRect.width - 26, cRect.left - wRect.left)) + "px";
            penEl.style.top = Math.max(18, Math.min(wRect.height - 8, cRect.top - wRect.top + cRect.height * 0.7)) + "px";
          } else {
            penEl.style.display = "none";
          }
        }

        if (handPencilEl) {
          if (usePencil && cRect) {
            var wiggleX = Math.sin(timestamp * 0.025) * 2.2;
            var wiggleY = Math.cos(timestamp * 0.032) * 2.2;
            handPencilEl.style.display = "block";
            handPencilEl.style.left = Math.max(8, Math.min(wRect.width - 30, cRect.left - wRect.left + wiggleX)) + "px";
            handPencilEl.style.top = Math.max(24, Math.min(wRect.height - 10, cRect.top - wRect.top + cRect.height * 0.75 + wiggleY)) + "px";
          } else {
            handPencilEl.style.display = "none";
          }
        }
      } else if (isPageTurnEffect) {
        if (penEl) penEl.style.display = "none";
        if (handPencilEl) handPencilEl.style.display = "none";
        var boxH3 = previewWrapper.clientHeight || 220;
        var fSize = state.fontSize || 14;
        var approxChars = Math.max(70, Math.round((boxH3 / (fSize * 1.7)) * 26));
        var pages = splitTextIntoPages(rawTxt, approxChars);
        var pageDuration = Math.max(1.4, 5.2 - spd * 0.2);

        effectPageTimer += dt;
        if (effectPageTimer >= pageDuration) {
          effectPageTimer = 0;
          effectPageIdx = (effectPageIdx + 1) % pages.length;
          effectPageFlipPhase = 1.0;
        }
        if (effectPageFlipPhase > 0) {
          effectPageFlipPhase = Math.max(0, effectPageFlipPhase - dt * 2.4);
        }

        previewTrack.style.display = "flex";
        previewTrack.style.alignItems = "center";
        previewTrack.style.justifyContent = "center";
        previewTrack.style.height = "100%";

        if (effMode === "fade_reveal" || effMode === "fade_cross_dissolve") {
          previewTrack.style.transform = "translate3d(0," + (effectPageFlipPhase * 16).toFixed(1) + "px,0)";
          previewTrack.style.opacity = String((1 - effectPageFlipPhase).toFixed(2));
        } else if (effMode === "flip_vertical_cards" || effMode === "notepad_sheet_peel") {
          previewTrack.style.transformOrigin = "top center";
          previewTrack.style.transform = "perspective(700px) rotateX(" + (-effectPageFlipPhase * 82).toFixed(1) + "deg)";
          previewTrack.style.opacity = String((1 - effectPageFlipPhase * 0.35).toFixed(2));
        } else {
          previewTrack.style.transformOrigin = "left center";
          var rotY = (-effectPageFlipPhase * 88).toFixed(1);
          var scX = (1 - effectPageFlipPhase * 0.14).toFixed(3);
          previewTrack.style.transform = "perspective(750px) rotateY(" + rotY + "deg) scaleX(" + scX + ")";
          previewTrack.style.opacity = String((1 - effectPageFlipPhase * 0.35).toFixed(2));
        }

        previewTextEl.style.display = "block";
        previewTextEl.style.width = "100%";
        previewTextEl.style.textAlign = state.textAlign;
        previewTextEl.style.whiteSpace = "pre-line";
        if (previewTextEl.textContent !== pages[effectPageIdx]) {
          previewTextEl.textContent = pages[effectPageIdx];
        }
      } else {
        previewTrack.style.opacity = "1";
        var spdFactor = (effMode === "scroll_slow_cinema") ? 0.55 : ((effMode === "scroll_turbo_marquee") ? 1.85 : 1.0);
        var pxPerSec = spd * 1.35 * spdFactor;
        var isVertical = (state.direction === "up" || state.direction === "down");

        if (isVertical) {
          var contentH = previewTextEl.offsetHeight || 120;
          var boxH = previewWrapper.clientHeight || 220;
          if (state.direction === "up") {
            scrollPos += pxPerSec * dt;
            if (scrollPos >= contentH) {
              scrollPos = -boxH;
            }
          } else {
            scrollPos -= pxPerSec * dt;
            if (scrollPos <= -boxH) {
              scrollPos = contentH;
            }
          }
          var yTrans = -scrollPos;
          var extraT = "";
          if (effMode === "wave_undulate" || effMode === "drift_diagonal_flow") extraT = " rotate(" + (Math.sin(timestamp * 0.004) * 1.6).toFixed(2) + "deg) translateX(" + (Math.sin(timestamp * 0.003) * 8).toFixed(1) + "px)";
          else if (effMode === "bounce_letters" || effMode === "elastic_spring_in") extraT = " scale(" + (1 + Math.abs(Math.sin(timestamp * 0.004)) * 0.035).toFixed(3) + ")";
          else if (effMode === "tilt_3d_perspective") extraT = " perspective(650px) rotateX(" + (Math.sin(timestamp * 0.0025) * 12).toFixed(1) + "deg)";
          else if (effMode === "pendulum_swing") extraT = " rotate(" + (Math.sin(timestamp * 0.003) * 4.0).toFixed(2) + "deg)";
          else if (effMode === "line_by_line_slide_left") extraT = " translateX(" + (Math.sin(timestamp * 0.003) * 10).toFixed(1) + "px)";
          previewTrack.style.transform = "translate3d(0, " + yTrans.toFixed(2) + "px, 0)" + extraT;
        } else {
          var contentW = previewTextEl.offsetWidth || 240;
          var boxW = previewWrapper.clientWidth || 320;
          if (state.direction === "left") {
            scrollPos += pxPerSec * dt;
            if (scrollPos >= contentW) {
              scrollPos = -boxW;
            }
          } else {
            scrollPos -= pxPerSec * dt;
            if (scrollPos <= -boxW) {
              scrollPos = contentW;
            }
          }
          previewTrack.style.transform = "translate3d(" + (-scrollPos).toFixed(2) + "px, 0, 0)";
        }

        if (handPencilEl) {
          if (effMode.indexOf("hand_scroll_") === 0 || effMode === "hand_point_reader") {
            var wRectH = previewWrapper.getBoundingClientRect();
            var hx = wRectH.width * (0.55 + Math.sin(timestamp * 0.003) * 0.25);
            var hy = wRectH.height * (0.45 + Math.cos(timestamp * 0.004) * 0.25);
            handPencilEl.style.display = "block";
            handPencilEl.style.left = Math.max(12, Math.min(wRectH.width - 36, hx)) + "px";
            handPencilEl.style.top = Math.max(24, Math.min(wRectH.height - 16, hy)) + "px";
          } else {
            handPencilEl.style.display = "none";
          }
        }
        if (penEl) penEl.style.display = "none";

        if (state.wordHighlightEnabled) {
          updateCenterWordHighlightDOM();
        }
      }
    }

    requestAnimationFrame(stepAnimation);
  }
  requestAnimationFrame(stepAnimation);

  var bdrAngleAcc = 0;
  var bdrDashAcc = 0;
  var bdrLastTs = 0;

  function stepBorderPerimeterLoop(ts) {
    if (!bdrLastTs) bdrLastTs = ts;
    var dt = Math.min((ts - bdrLastTs) / 1000, 0.05);
    bdrLastTs = ts;

    if (state.borderGradEnabled) {
      bdrAngleAcc = (bdrAngleAcc + 95 * dt) % 360;
      bdrDashAcc = (bdrDashAcc + 28 * dt) % 1000;

      var isDashedOrDotted = (state.borderStyle === "dashed" || state.borderStyle === "dotted") && (state.borderWidth > 0);
      if (isDashedOrDotted) {
        var dRect2 = document.getElementById("bdrDashedRect");
        if (dRect2) {
          dRect2.setAttribute("stroke-dashoffset", String((-bdrDashAcc).toFixed(2)));
          dRect2.setAttribute("stroke", "hsl(" + Math.round(bdrAngleAcc) + ", 88%, 52%)");
        }
      } else {
        var ringEl = document.getElementById("bdrOutlineRing");
        if (ringEl && ringEl.style.display !== "none") {
          var c1 = state.borderColor || "#22c55e";
          var h2 = (Math.round(bdrAngleAcc) + 140) % 360;
          ringEl.style.background = "linear-gradient(" + bdrAngleAcc.toFixed(1) + "deg, " + c1 + ", hsl(" + h2 + ", 88%, 52%)) border-box";
        }
      }
    }

    requestAnimationFrame(stepBorderPerimeterLoop);
  }
  requestAnimationFrame(stepBorderPerimeterLoop);

  function buildWordSpansHtml(str) {
    var tokens = str.split(/(\s+)/);
    return tokens.map(function(tok) {
      if (tok.trim().length > 0) {
        return '<span class="itz-w">' + escapeHtml(tok) + '</span>';
      }
      return escapeHtml(tok);
    }).join("");
  }

  function updateScrollPreview(resetPosition) {
    if (resetPosition) {
      scrollPos = 0;
    }

    var rawText = (state.text || "").trim();
    if (!rawText) rawText = "Enter your scrolling text below...";

    // Box styling (with optional gradient border & background image)
    previewWrapper.style.width = state.boxWidth + "%";
    previewWrapper.style.height = state.boxHeight + "px";
    previewWrapper.style.transform = "translateX(" + state.offsetX + "px)";
    applyBackgroundToWrapper(previewWrapper);
    previewWrapper.style.borderStyle = state.borderStyle;
    previewWrapper.style.borderWidth = state.borderWidth + "px";
    var bdrRing = document.getElementById("bdrOutlineRing");
    var dashSvg = document.getElementById("bdrDashedSvgOverlay");
    var dashRect = document.getElementById("bdrDashedRect");
    var radStr = state.brTl + "px " + state.brTr + "px " + state.brBr + "px " + state.brBl + "px";

    previewWrapper.style.borderImage = "none";
    previewWrapper.style.borderRadius = radStr;

    var isDashedOrDotted = (state.borderStyle === "dashed" || state.borderStyle === "dotted") && (state.borderWidth > 0);
    var singleBw = Math.max(1, state.borderWidth || 3);

    if (state.borderGradEnabled) {
      previewWrapper.style.borderStyle = "none";
      previewWrapper.style.borderColor = "transparent";
      if (isDashedOrDotted) {
        if (bdrRing) {
          bdrRing.style.display = "none";
          bdrRing.style.background = "none";
          bdrRing.style.webkitMask = "none";
          bdrRing.style.maskComposite = "none";
        }
        if (dashSvg && dashRect) {
          var wBox = previewWrapper.clientWidth || 320;
          var hBox = previewWrapper.clientHeight || 220;
          var halfStroke = singleBw / 2;
          dashSvg.style.display = "block";
          dashSvg.setAttribute("viewBox", "0 0 " + wBox + " " + hBox);
          dashRect.setAttribute("x", String(halfStroke));
          dashRect.setAttribute("y", String(halfStroke));
          dashRect.setAttribute("width", String(Math.max(10, wBox - singleBw)));
          dashRect.setAttribute("height", String(Math.max(10, hBox - singleBw)));
          dashRect.setAttribute("rx", String(Math.max(0, state.brTl || 10)));
          dashRect.setAttribute("ry", String(Math.max(0, state.brTl || 10)));
          dashRect.setAttribute("stroke", state.borderColor || "#22c55e");
          dashRect.setAttribute("stroke-width", String(singleBw));
          dashRect.setAttribute("stroke-dasharray", state.borderStyle === "dotted" ? (Math.max(2, singleBw) + " " + Math.max(5, singleBw * 2)) : "12 7");
        }
      } else {
        if (dashSvg) {
          dashSvg.style.display = "none";
        }
        if (bdrRing) {
          bdrRing.style.display = "block";
          bdrRing.style.inset = "0px";
          bdrRing.style.borderRadius = radStr;
          bdrRing.style.border = singleBw + "px solid transparent";
          bdrRing.style.background = "linear-gradient(135deg, " + (state.borderColor || "#22c55e") + ", #3b82f6) border-box";
          bdrRing.style.webkitMask = "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)";
          bdrRing.style.webkitMaskComposite = "xor";
          bdrRing.style.maskComposite = "exclude";
        }
      }
    } else {
      previewWrapper.style.borderStyle = state.borderStyle;
      if (bdrRing) {
        bdrRing.style.display = "none";
        bdrRing.style.background = "none";
        bdrRing.style.webkitMask = "none";
        bdrRing.style.maskComposite = "none";
      }
      if (dashSvg) {
        dashSvg.style.display = "none";
      }
      if (state.bdrAutoGradCSS) {
        previewWrapper.style.borderImage = state.bdrAutoGradCSS + " 1";
        previewWrapper.style.borderRadius = "0px";
      } else {
        previewWrapper.style.borderColor = state.borderColor;
      }
    }
    previewWrapper.style.padding = state.padY + "px " + state.padX + "px";

    var insetStr = state.shadowInset ? "inset " : "";
    previewWrapper.style.boxShadow = insetStr + state.shadowX + "px " + state.shadowY + "px " + state.shadowBlur + "px " + state.shadowSpread + "px " + state.shadowColor;

    // Text styling
    var isVertical = (state.direction === "up" || state.direction === "down");
    var tShadow = (state.textShadowX !== 0 || state.textShadowY !== 0 || state.textShadowBlur !== 0)
      ? (state.textShadowX + "px " + state.textShadowY + "px " + state.textShadowBlur + "px " + state.textShadowColor)
      : "none";

    var activeFontFam = (state.fontFamily && state.fontFamily !== "default") ? state.fontFamily : "'IBM Plex Sans Condensed', 'Inter', Arial, sans-serif";
    var textStyleCommon = {
      fontFamily: activeFontFam,
      color: state.fontColor,
      fontSize: state.fontSize + "px",
      lineHeight: String(state.lineHeight),
      letterSpacing: state.letterSpacing + "px",
      fontWeight: state.fontWeight,
      textShadow: tShadow
    };

    if (previewCloneEl) {
      previewCloneEl.style.display = "none";
    }
    lastHighlightedSpanEl = null;

    if (isVertical) {
      previewTrack.style.display = customHtmlClearedEmpty ? "none" : "block";
      previewTrack.style.whiteSpace = "normal";
      previewTextEl.style.display = "block";
      previewTextEl.style.textAlign = state.textAlign;
      previewTextEl.style.paddingBottom = "0px";
      previewTextEl.style.paddingRight = "0";
      if (state.wordHighlightEnabled) {
        previewTextEl.innerHTML = buildWordSpansHtml(rawText);
      } else {
        previewTextEl.textContent = rawText;
      }
    } else {
      // Single-line horizontal marquee mode
      var singleLineText = rawText.replace(/\s*\n+\s*/g, "   •   ");
      previewTrack.style.display = customHtmlClearedEmpty ? "none" : "inline-flex";
      previewTrack.style.alignItems = "center";
      previewTrack.style.whiteSpace = "nowrap";
      previewTrack.style.height = "100%";
      previewTextEl.style.display = "inline-block";
      previewTextEl.style.paddingBottom = "0";
      previewTextEl.style.paddingRight = "0";
      if (state.wordHighlightEnabled) {
        previewTextEl.innerHTML = buildWordSpansHtml(singleLineText);
      } else {
        previewTextEl.textContent = singleLineText;
      }
    }

    if (state.wordHighlightEnabled) {
      requestAnimationFrame(updateCenterWordHighlightDOM);
    }

    Object.assign(previewTextEl.style, textStyleCommon);
    Object.assign(previewCloneEl.style, textStyleCommon);

    var customSliderShadow = (state.textShadowX !== 0 || state.textShadowY !== 0 || state.textShadowBlur !== 0)
      ? (state.textShadowX + "px " + state.textShadowY + "px " + state.textShadowBlur + "px " + state.textShadowColor)
      : "";

    var designPresetShadow = customSliderShadow || "none";
    var designPresetColor = state.fontColor;
    var designStroke = "0px transparent";
    var dId = String(state.hindiFontDesign || "normal");

    var dMatch = dId.match(/^design_(\d+)$/);
    var dIdxNum = dMatch ? parseInt(dMatch[1], 10) : 0;
    if (dIdxNum >= 1 && dIdxNum <= 100) {
      var hMain = (dIdxNum * 29) % 360;
      designStroke = "0px transparent";
      designPresetColor = "hsl(" + hMain + ", 80%, 38%)";
      designPresetShadow = customSliderShadow || "none";
    }

    [previewTextEl, previewCloneEl].forEach(function(elTarget) {
      if (!elTarget) return;
      elTarget.style.webkitTextStroke = designStroke;
      if (state.fontGradCSS) {
        elTarget.style.backgroundImage = state.fontGradCSS;
        elTarget.style.webkitBackgroundClip = "text";
        elTarget.style.backgroundClip = "text";
        elTarget.style.webkitTextFillColor = "transparent";
        elTarget.style.color = "transparent";
      } else {
        elTarget.style.backgroundImage = "none";
        elTarget.style.webkitBackgroundClip = "border-box";
        elTarget.style.backgroundClip = "border-box";
        elTarget.style.webkitTextFillColor = "";
        elTarget.style.color = designPresetColor;
      }
      elTarget.style.textShadow = designPresetShadow;
    });

    // Sync Full Preview if open
    var fullModal = document.getElementById("btnFullPreviewModal");
    if (fullModal && fullModal.style.display === "flex") {
      syncFullPreviewStage();
    }
  }

  function syncFullPreviewStage() {
    var stage = document.getElementById("btnFullPreviewStage");
    if (!stage) return;
    stage.innerHTML = "";
    var cloneBox = previewWrapper.cloneNode(true);
    cloneBox.id = "fullPreviewCloneBox";
    cloneBox.style.maxWidth = "96%";
    stage.appendChild(cloneBox);
    var track = cloneBox.querySelector("#scrollTextTrack");
    var txt1 = cloneBox.querySelector("#scrollTextContent");
    if (track && txt1) {
      var pos = 0;
      var lastT = 0;
      function animFull(ts) {
        if (document.getElementById("btnFullPreviewModal").style.display !== "flex") return;
        if (!lastT) lastT = ts;
        var dt = Math.min((ts - lastT) / 1000, 0.1);
        lastT = ts;
        if (state.isRunning) {
          var speedPx = state.speed * 14;
          var isVert = (state.direction === "up" || state.direction === "down");
          if (isVert) {
            var cyc = (txt1.offsetHeight || 100);
            pos = state.direction === "up" ? (pos + speedPx * dt) % cyc : (pos - speedPx * dt + cyc) % cyc;
            track.style.transform = "translate3d(0," + (-pos).toFixed(2) + "px,0)";
          } else {
            var cycH = (txt1.offsetWidth || 200);
            pos = state.direction === "left" ? (pos + speedPx * dt) % cycH : (pos - speedPx * dt + cycH) % cycH;
            track.style.transform = "translate3d(" + (-pos).toFixed(2) + "px,0,0)";
          }
        }
        requestAnimationFrame(animFull);
      }
      requestAnimationFrame(animFull);
    }
  }

  // Bind all sliders & controls with smooth rAF batching
  var rafPreviewPending = false;
  function scheduleSmoothPreview() {
    if (rafPreviewPending) return;
    rafPreviewPending = true;
    requestAnimationFrame(function() {
      rafPreviewPending = false;
      updateScrollPreview(false);
    });
  }

  function bindSlider(id, valId, prop, parserFn) {
    var el = document.getElementById(id);
    var valEl = document.getElementById(valId);
    if (!el) return;
    function onSliderMove() {
      var v = parserFn ? parserFn(el.value) : parseInt(el.value, 10);
      state[prop] = v;
      if (valEl) valEl.textContent = v;

      if (id === "solid-hue" || id === "solid-sat" || id === "solid-light" || id === "solid-alpha" || id === "bg-img-opacity") {
        var s = state.bgModesData.solid;
        s[prop] = v;
        state.bgMode = "solid";
        if (state.autoGradObj && id !== "bg-img-opacity") {
          if (id === "solid-hue") {
            state.autoGradObj.hueShift = v;
          } else if (id === "solid-sat") {
            state.autoGradObj.s1 = v;
            state.autoGradObj.s2 = Math.min(100, v + 12);
          } else if (id === "solid-light") {
            state.autoGradObj.l1 = Math.max(4, v - 10);
            state.autoGradObj.l2 = Math.min(98, v + 8);
          } else if (id === "solid-alpha") {
            state.autoGradObj.alpha = v;
          }
          state.autoGradCSS = buildAutoGradCSSFromObj(state.autoGradObj);
        } else {
          state.autoGradCSS = "";
          state.autoGradObj = null;
          setSolidSliderLabels(false);
          if (id === "solid-hue" || id === "solid-sat" || id === "solid-light") {
            var hex = hslToHex(s.solidHue, s.solidSat, s.solidLight);
            s.boxBgColor = hex;
            state.boxBgColor = hex;
            var picker = document.getElementById("button-bg-color");
            if (picker) picker.value = hex;
          }
        }
      } else if (
        id === "grad-angle" || id === "grad-alpha" ||
        id === "g1-hue" || id === "g2-hue" ||
        id === "g1-sat" || id === "g2-sat" ||
        id === "g1-light" || id === "g2-light"
      ) {
        var targetGradMode = (state.bgMode === "radial") ? "radial" : "linear";
        state.bgMode = targetGradMode;
        state.autoGradCSS = "";
        state.autoGradObj = null;
        state.bgModesData[targetGradMode][prop] = v;
        state.bgModesData[targetGradMode]._userTuned = true;
      }
      updateScrollPreview(false);
    }
    el.addEventListener("input", onSliderMove);
    el.addEventListener("change", onSliderMove);
  }

  bindSlider("br-tl", "brTlVal", "brTl", parseInt);
  bindSlider("br-tr", "brTrVal", "brTr", parseInt);
  bindSlider("br-bl", "brBlVal", "brBl", parseInt);
  bindSlider("br-br", "brBrVal", "brBr", parseInt);
  bindSlider("border-width", "bwVal", "borderWidth", parseInt);
  bindSlider("font-size", "fsVal", "fontSize", parseInt);
  bindSlider("padding-x", "padXVal", "padX", parseInt);
  bindSlider("padding-y", "padYVal", "padY", parseInt);
  bindSlider("scroll-speed", "speedVal", "speed", parseInt);
  bindSlider("hl-speed", "hlSpeedVal", "highlightSpeed", parseInt);
  bindSlider("fc-scroll-speed", "fcSpeedVal", "speed", parseInt);
  (function syncFcScrollSpeed() {
    var fcSpd = document.getElementById("fc-scroll-speed");
    var fcSpdV = document.getElementById("fcSpeedVal");
    var mainSpd = document.getElementById("scroll-speed");
    var mainSpdV = document.getElementById("speedVal");
    if (fcSpd && mainSpd) {
      fcSpd.addEventListener("input", function() { mainSpd.value = fcSpd.value; if (mainSpdV) mainSpdV.textContent = fcSpd.value; });
      mainSpd.addEventListener("input", function() { fcSpd.value = Math.min(99, mainSpd.value); if (fcSpdV) fcSpdV.textContent = mainSpd.value; });
    }
  })();
  bindSlider("fc-box-height", "fcBoxHeightVal", "boxHeight", parseInt);
  (function syncFcSliders() {
    var fcSpd = document.getElementById("fc-scroll-speed");
    var fcSpdV = document.getElementById("fcSpeedVal");
    var mainSpd = document.getElementById("scroll-speed");
    var mainSpdV = document.getElementById("speedVal");
    var fcH = document.getElementById("fc-box-height");
    var fcHV = document.getElementById("fcBoxHeightVal");
    var mainH = document.getElementById("box-height");
    var mainHV = document.getElementById("boxHeightVal");

    if (fcH && mainH) {
      fcH.addEventListener("input", function() { mainH.value = fcH.value; if (mainHV) mainHV.textContent = fcH.value; });
      mainH.addEventListener("input", function() { fcH.value = mainH.value; if (fcHV) fcHV.textContent = mainH.value; });
    }
  })();
  bindSlider("box-height", "boxHeightVal", "boxHeight", parseInt);
  bindSlider("box-width", "boxWidthVal", "boxWidth", parseInt);
  bindSlider("offset-x", "offsetXVal", "offsetX", parseInt);
  bindSlider("line-height", "lineHeightVal", "lineHeight", parseFloat);
  bindSlider("letter-spacing", "letterSpacingVal", "letterSpacing", parseInt);

  // Color Tab Sliders
  bindSlider("solid-hue", "solidHueVal", "solidHue", parseInt);
  bindSlider("solid-sat", "solidSatVal", "solidSat", parseInt);
  bindSlider("solid-light", "solidLightVal", "solidLight", parseInt);
  bindSlider("solid-alpha", "solidAlphaVal", "solidAlpha", parseInt);
  bindSlider("grad-angle", "gradAngleVal", "gradAngle", parseInt);
  bindSlider("grad-alpha", "gradAlphaVal", "gradAlpha", parseInt);
  bindSlider("g1-hue", "g1HueVal", "g1Hue", parseInt);
  bindSlider("g2-hue", "g2HueVal", "g2Hue", parseInt);
  bindSlider("g1-sat", "g1SatVal", "g1Sat", parseInt);
  bindSlider("g2-sat", "g2SatVal", "g2Sat", parseInt);
  bindSlider("g1-light", "g1LightVal", "g1Light", parseInt);
  bindSlider("g2-light", "g2LightVal", "g2Light", parseInt);

  // Shadow Tab Sliders (Box Shadow + Text Shadow)
  bindSlider("shadow-x", "shXVal", "shadowX", parseInt);
  bindSlider("shadow-y", "shYVal", "shadowY", parseInt);
  bindSlider("shadow-blur", "shBlurVal", "shadowBlur", parseInt);
  bindSlider("shadow-spread", "shSpreadVal", "shadowSpread", parseInt);
  bindSlider("text-shadow-x", "tShXVal", "textShadowX", parseInt);
  bindSlider("text-shadow-y", "tShYVal", "textShadowY", parseInt);
  bindSlider("text-shadow-blur", "tShBlurVal", "textShadowBlur", parseInt);

  // Color Pickers & Selects
  document.getElementById("button-bg-color").addEventListener("input", function(e) {
    state.autoGradCSS = "";
    state.autoGradObj = null;
    state.bgEffect = "none";
    state.bgEffectSpeed = 2;
    state.bgEffectAngle = 90;
    state.bgEffectSize = 7;
    var efBtn = document.getElementById("bgEffectBtn");
    if (efBtn) efBtn.textContent = "None (Off)";
    var efSpd = document.getElementById("bg-effect-speed");
    if (efSpd) efSpd.value = 2;
    var efSpdVal = document.getElementById("bgEffectSpeedVal");
    if (efSpdVal) efSpdVal.textContent = "2";
    var efAng = document.getElementById("bg-effect-angle");
    if (efAng) efAng.value = 90;
    var efAngVal = document.getElementById("bgEffectAngleVal");
    if (efAngVal) efAngVal.textContent = "90";
    var efSz = document.getElementById("bg-effect-size");
    if (efSz) efSz.value = 7;
    var efSzVal = document.getElementById("bgEffectSizeVal");
    if (efSzVal) efSzVal.textContent = "7";
    setSolidSliderLabels(false);
    state.boxBgColor = e.target.value;
    state.bgModesData.solid.boxBgColor = e.target.value;
    state.bgMode = "solid";
    scheduleSmoothPreview();
  });
  document.getElementById("font-color").addEventListener("input", function(e) {
    state.fontColor = e.target.value;
    scheduleSmoothPreview();
  });
  document.getElementById("border-color").addEventListener("input", function(e) {
    state.bdrAutoGradCSS = "";
    state.borderColor = e.target.value;
    scheduleSmoothPreview();
  });
  document.getElementById("border-style").addEventListener("change", function(e) {
    state.borderStyle = e.target.value;
    scheduleSmoothPreview();
  });
  document.getElementById("shadow-color").addEventListener("input", function(e) {
    state.shadowColor = e.target.value;
    scheduleSmoothPreview();
  });
  document.getElementById("shadow-inset").addEventListener("change", function(e) {
    state.shadowInset = e.target.checked;
    scheduleSmoothPreview();
  });
  document.getElementById("text-shadow-color").addEventListener("input", function(e) {
    state.textShadowColor = e.target.value;
    scheduleSmoothPreview();
  });

  // Text Align Dropdown (Left, Center, Right)
  var fontStyleDdEl = document.getElementById("fontStyleDropdownSelect");
  if (fontStyleDdEl) {
    fontStyleDdEl.addEventListener("change", function(e) {
      state.fontFamily = e.target.value || "default";
      updateScrollPreview(false);
    });
  }

  var alignSelectEl = document.getElementById("scrollAlignSelect");
  if (alignSelectEl) {
    alignSelectEl.addEventListener("change", function(e) {
      state.textAlign = e.target.value;
      updateScrollPreview(false);
    });
  }

  // Play / Pause Run Toggle (guarded because toggle switch was removed)
  var runToggle = document.getElementById("border-anim-toggle");
  var runLabel = document.getElementById("runToggleLabel");
  if (runToggle && runLabel) {
    runToggle.addEventListener("change", function() {
      state.isRunning = runToggle.checked;
      runLabel.textContent = state.isRunning ? "Scroll: On" : "Scroll: Off";
      showToast(state.isRunning ? "Scrolling Started" : "Scrolling Paused");
    });
  }

  // Text Input Box (User enters plain text here — NO code!)
  textInput.value = DEFAULT_TEXT;
  textInput.addEventListener("input", function() {
    state.text = textInput.value;
    updateScrollPreview(false);
  });

  var lastClearedText = "";
  var undoTextStack = [];

  textInput.addEventListener("focus", function() {
    if (textInput.value && textInput.value !== undoTextStack[undoTextStack.length - 1]) {
      undoTextStack.push(textInput.value);
    }
  });

  var isHtmlCodeBoxActive = false;
  var isCodePreviewBoxActive = false;
  var boxModeTextBtn = document.getElementById("boxModeTextBtn");
  var boxModeHtmlBtn = document.getElementById("boxModeHtmlBtn");
  var boxModePreviewBtn = document.getElementById("boxModePreviewBtn");
  var htmlCodeBoxEl = document.getElementById("scroll-html-code-box");
  var codePreviewBoxEl = document.getElementById("scroll-code-preview-box");
  var lastClearedHtmlCode = "";
  var undoHtmlCodeStack = [];
  var customRawHtmlActive = false;
  var customRawHtmlString = "";
  var customHtmlClearedEmpty = false;

  function isGeneratedScrollingTemplateCode(str) {
    var s = String(str || "");
    return s.indexOf('id="itzFrame"') !== -1 &&
           s.indexOf('id="itzTrack"') !== -1 &&
           s.indexOf('id="mainAppContainer"') === -1;
  }

  function mountFreshIframeWithHtml(containerEl, iframeId, htmlContent) {
    if (!containerEl) return null;
    var oldEl = document.getElementById(iframeId);
    if (oldEl && oldEl.parentNode) {
      oldEl.parentNode.removeChild(oldEl);
    }
    var ifr = document.createElement("iframe");
    ifr.id = iframeId;
    ifr.setAttribute("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-modals");
    ifr.style.cssText = "display:block;position:absolute;inset:0;z-index:15;width:100%;height:100%;border:0;background:#ffffff;";
    containerEl.appendChild(ifr);
    try {
      ifr.srcdoc = htmlContent;
    } catch (e) {
      try {
        var doc = ifr.contentWindow && ifr.contentWindow.document;
        if (doc) {
          doc.open();
          doc.write(htmlContent);
          doc.close();
        }
      } catch (e2) {}
    }
    return ifr;
  }

  function removeIframeById(iframeId) {
    var el = document.getElementById(iframeId);
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  }

  function injectLiveControlsIntoCustomHtml(rawHtml) {
    var src = String(rawHtml || "");
    if (!src.trim()) return "";
    // If it's a full standalone HTML document (like a complete webpage or tool), render it cleanly without overriding its layout
    if (/<html[\s>]/i.test(src) || /<!doctype html/i.test(src)) {
      return src;
    }
    var activeFont = (state.fontFamily && state.fontFamily !== "default") ? state.fontFamily : "inherit";
    var shd = (state.textShadowX !== 0 || state.textShadowY !== 0 || state.textShadowBlur !== 0)
      ? (state.textShadowX + "px " + state.textShadowY + "px " + state.textShadowBlur + "px " + state.textShadowColor)
      : "none";
    var liveOverrideStyle = "<style id=\"itzCustomLiveOverride\">" +
      ".itz-text, #itzText { " +
        "font-size: " + state.fontSize + "px !important; " +
        (state.fontFamily && state.fontFamily !== "default" ? ("font-family: " + activeFont + ", sans-serif !important; ") : "") +
        (!state.fontGradCSS ? ("color: " + state.fontColor + " !important; ") : "") +
        "line-height: " + state.lineHeight + " !important; " +
        "letter-spacing: " + state.letterSpacing + "px !important; " +
        (shd !== "none" ? ("text-shadow: " + shd + " !important; ") : "") +
      "}" +
      (state.fontGradCSS ? (".itz-text, #itzText { background-image: " + state.fontGradCSS + " !important; -webkit-background-clip: text !important; background-clip: text !important; -webkit-text-fill-color: transparent !important; color: transparent !important; }") : "") +
      "</style>";

    if (/<\/body>/i.test(src)) {
      return src.replace(/<\/body>/i, liveOverrideStyle + "</body>");
    }
    return src + liveOverrideStyle;
  }

  function normalizeAnyPastedCodeToHtml(rawCode) {
    var s = String(rawCode || "").trim();
    if (!s) return "";
    if (/<html[\s>]/i.test(s) || /<body[\s>]/i.test(s) || /<!doctype html/i.test(s)) {
      return s;
    }
    if (/<[a-z][\s\S]*>/i.test(s)) {
      return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"><style>html,body{margin:0;padding:14px;min-height:100vh;width:100%;background:#ffffff;color:#111827;font-family:sans-serif;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:10px;}</style></head><body>" + s + "</body></html>";
    }
    return "<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1.0\"><style>html,body{margin:0;padding:14px;min-height:100vh;width:100%;background:#ffffff;color:#111827;font-family:sans-serif;white-space:pre-wrap;word-break:break-word;box-sizing:border-box;}</style></head><body>" + escapeHtml(s) + "</body></html>";
  }

  function renderCustomRawHtmlEverywhere(rawHtml) {
    customRawHtmlString = String(rawHtml || "");
    var trimmed = customRawHtmlString.trim();

    if (!trimmed) {
      customRawHtmlActive = false;
      removeIframeById("customUserHtmlPreviewFrame");
      if (previewTrack) {
        previewTrack.style.display = customHtmlClearedEmpty ? "none" : "";
      }
      if (codePreviewBoxEl) {
        var cpFrame = document.getElementById("codePreviewLiveFrame");
        var cpTrack = document.getElementById("codePreviewTrack");
        var cpText = document.getElementById("codePreviewText");
        removeIframeById("codePreviewCustomIframe");
        if (cpTrack) cpTrack.style.display = customHtmlClearedEmpty ? "none" : "block";
        if (cpText) cpText.innerHTML = "";
        if (cpFrame) {
          cpFrame.style.background = "#ffffff";
          cpFrame.style.border = "none";
          cpFrame.style.boxShadow = "none";
        }
      }
      return;
    }

    customHtmlClearedEmpty = false;
    customRawHtmlActive = true;
    var normalized = normalizeAnyPastedCodeToHtml(trimmed);
    var styledHtml = injectLiveControlsIntoCustomHtml(normalized);

    // 1. Mount fresh iframe in Top Live Preview Box (#scrollBoxWrapper)
    if (previewTrack) previewTrack.style.display = "none";
    if (previewWrapper) {
      mountFreshIframeWithHtml(previewWrapper, "customUserHtmlPreviewFrame", styledHtml);
    }

    // 2. Mount fresh iframe in Bottom Preview Tab (#scroll-code-preview-box)
    if (codePreviewBoxEl) {
      var cpFrame2 = document.getElementById("codePreviewLiveFrame");
      var cpTrack2 = document.getElementById("codePreviewTrack");
      if (cpTrack2) cpTrack2.style.display = "none";
      if (cpFrame2) {
        cpFrame2.style.background = "#ffffff";
        mountFreshIframeWithHtml(cpFrame2, "codePreviewCustomIframe", styledHtml);
      }
    }
  }

  function extractTextFromHtmlCode(htmlStr) {
    var raw = String(htmlStr || "");
    var decMatch = raw.match(/var rawTxt = decodeURIComponent\("([^"]+)"\);/);
    if (decMatch) {
      try {
        return decodeURIComponent(decMatch[1]);
      } catch (e) {}
    }
    var divMatch = raw.match(/<div class="itz-text"[^>]*>([\s\S]*?)<\/div>/i);
    if (divMatch) {
      var tmp = document.createElement("div");
      tmp.innerHTML = divMatch[1];
      return tmp.textContent || tmp.innerText || "";
    }
    return "";
  }

  function applyHtmlCodeToStateAndPreview(htmlStr) {
    var trimmedVal = String(htmlStr || "").trim();
    if (!trimmedVal) {
      customHtmlClearedEmpty = true;
      renderCustomRawHtmlEverywhere("");
      return;
    }
    if (isGeneratedScrollingTemplateCode(trimmedVal)) {
      customHtmlClearedEmpty = false;
      customRawHtmlActive = false;
      customRawHtmlString = "";
      removeIframeById("customUserHtmlPreviewFrame");
      if (previewTrack) previewTrack.style.display = "";
      removeIframeById("codePreviewCustomIframe");
      var cpTr2 = document.getElementById("codePreviewTrack");
      if (cpTr2) cpTr2.style.display = "block";
      var extracted0 = extractTextFromHtmlCode(trimmedVal);
      if (extracted0 && extracted0.trim()) {
        state.text = extracted0;
        if (textInput) textInput.value = extracted0;
      }
      updateScrollPreview(false);
      if (isCodePreviewBoxActive) {
        applyCodePreviewFromHtmlString(trimmedVal, false);
      }
      return;
    }
    renderCustomRawHtmlEverywhere(trimmedVal);
  }

  if (htmlCodeBoxEl) {
    htmlCodeBoxEl.addEventListener("focus", function() {
      if (htmlCodeBoxEl.value && htmlCodeBoxEl.value !== undoHtmlCodeStack[undoHtmlCodeStack.length - 1]) {
        undoHtmlCodeStack.push(htmlCodeBoxEl.value);
      }
    });
    function handleCustomHtmlCodeInput() {
      applyHtmlCodeToStateAndPreview(htmlCodeBoxEl.value);
    }
    htmlCodeBoxEl.addEventListener("input", handleCustomHtmlCodeInput);
    htmlCodeBoxEl.addEventListener("change", handleCustomHtmlCodeInput);
    htmlCodeBoxEl.addEventListener("paste", function() { setTimeout(handleCustomHtmlCodeInput, 10); });
  }

  // Clear Button (Works for both Text mode and HTML Code mode)
  document.getElementById("clear-text-btn").addEventListener("click", function() {
    if (isHtmlCodeBoxActive && htmlCodeBoxEl) {
      var curHtml = htmlCodeBoxEl.value || "";
      if (curHtml) {
        lastClearedHtmlCode = curHtml;
        undoHtmlCodeStack.push(curHtml);
      }
      htmlCodeBoxEl.value = "";
      customHtmlClearedEmpty = true;
      customRawHtmlActive = false;
      customRawHtmlString = "";
      renderCustomRawHtmlEverywhere("");
      htmlCodeBoxEl.focus();
      showToast("HTML Code Cleared — Preview is now blank!");
      return;
    }
    var currentVal = textInput.value || "";
    if (currentVal) {
      lastClearedText = currentVal;
      undoTextStack.push(currentVal);
    }
    textInput.value = "";
    state.text = "";
    textInput.focus();
    updateScrollPreview(true);
    showToast("Text Cleared — Click Redo to restore!");
  });

  // Redo Button (Works for both Text mode and HTML Code mode)
  document.getElementById("redo-text-btn").addEventListener("click", function() {
    if (isHtmlCodeBoxActive && htmlCodeBoxEl) {
      var restoreHtml = "";
      if (undoHtmlCodeStack.length > 0) {
        restoreHtml = undoHtmlCodeStack.pop();
      } else if (lastClearedHtmlCode) {
        restoreHtml = lastClearedHtmlCode;
      }
      if (!restoreHtml) {
        showToast("Nothing to Redo in HTML Code!", true);
        return;
      }
      customHtmlClearedEmpty = false;
      htmlCodeBoxEl.value = restoreHtml;
      applyHtmlCodeToStateAndPreview(restoreHtml);
      htmlCodeBoxEl.focus();
      showToast("HTML Code Restored (Redo)!");
      return;
    }
    var restoreVal = "";
    if (undoTextStack.length > 0) {
      restoreVal = undoTextStack.pop();
    } else if (lastClearedText) {
      restoreVal = lastClearedText;
    }
    if (!restoreVal) {
      showToast("Nothing to Redo!", true);
      return;
    }
    textInput.value = restoreVal;
    state.text = restoreVal;
    textInput.focus();
    updateScrollPreview(true);
    showToast("Cleared Text Restored (Redo)!");
  });

  function generateStandaloneLiveHtml() {
    var snap = JSON.parse(JSON.stringify(state));
    var raw = (snap.text || DEFAULT_TEXT).trim();
    var isVert = (snap.direction === "up" || snap.direction === "down");
    var displayTxt = isVert ? raw : raw.replace(/\s*\n+\s*/g, "   •   ");
    var bgCss = (snap.bgMode === "solid" && snap.autoGradCSS)
      ? snap.autoGradCSS
      : ((snap.bgMode === "solid" && snap.bgModesData && snap.bgModesData.solid && snap.bgModesData.solid.bgImageUrl)
          ? ("url('" + snap.bgModesData.solid.bgImageUrl + "') center/cover no-repeat")
          : getComputedBgCSS());
    var radStr = snap.brTl + "px " + snap.brTr + "px " + snap.brBr + "px " + snap.brBl + "px";
    var insetStr = snap.shadowInset ? "inset " : "";
    var boxShadowStr = insetStr + snap.shadowX + "px " + snap.shadowY + "px " + snap.shadowBlur + "px " + snap.shadowSpread + "px " + snap.shadowColor;
    var tShadowStr = (snap.textShadowX !== 0 || snap.textShadowY !== 0 || snap.textShadowBlur !== 0)
      ? (snap.textShadowX + "px " + snap.textShadowY + "px " + snap.textShadowBlur + "px " + snap.textShadowColor)
      : "none";

    var dId = String(snap.hindiFontDesign || "normal");
    var dMatch = dId.match(/^design_(\d+)$/);
    var dIdxNum = dMatch ? parseInt(dMatch[1], 10) : 0;
    var computedFontColor = snap.fontColor;
    if (dIdxNum >= 1 && dIdxNum <= 100) {
      var hMain = (dIdxNum * 29) % 360;
      computedFontColor = "hsl(" + hMain + ", 80%, 38%)";
    }

    var gradTextCss = snap.fontGradCSS
      ? ("background-image:" + snap.fontGradCSS + ";-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;")
      : ("color:" + computedFontColor + ";");

    var bdrColorFinal = snap.borderColor || "#4ade80";
    var bdrCss = (snap.borderWidth > 0 && snap.borderStyle !== "none")
      ? ("border:" + snap.borderWidth + "px " + snap.borderStyle + " " + bdrColorFinal + ";")
      : "border:none;";

    var escapedContent = escapeHtml(displayTxt);
    if (snap.wordHighlightEnabled) {
      var toks = displayTxt.split(/(\s+)/);
      var hlCol = snap.highlightColor || "#facc15";
      var firstW = true;
      escapedContent = toks.map(function(tk) {
        if (tk.trim().length > 0) {
          var isCur = firstW;
          firstW = false;
          if (isCur) {
            return '<span class="itz-live-w" style="background:' + hlCol + ';color:#0f172a;-webkit-text-fill-color:#0f172a;background-image:none;padding:1px 4px;border-radius:4px;font-weight:800;">' + escapeHtml(tk) + '</span>';
          }
          return '<span class="itz-live-w">' + escapeHtml(tk) + '</span>';
        }
        return escapeHtml(tk);
      }).join("");
    }

    var fontFamFinal = (snap.fontFamily && snap.fontFamily !== "default")
      ? ('"' + snap.fontFamily + '", "Noto Sans Devanagari", sans-serif')
      : "'IBM Plex Sans Condensed','Inter','Noto Sans Devanagari',Arial,sans-serif";

    var presetKey = snap.framePreset || "default";
    var presetObj = FRAME_SIZE_PRESETS[presetKey] || FRAME_SIZE_PRESETS.default;
    var frameDimCss = "";
    if (presetKey === "default") {
      frameDimCss = "width:" + (snap.boxWidth || 100) + "%;height:" + (snap.boxHeight || 231) + "px;max-width:100%;margin:auto;";
    } else if (presetKey === "yt_video") {
      frameDimCss = "width:100vw;max-width:100%;aspect-ratio:16 / 9;height:auto;max-height:100vh;margin:auto;";
    } else if (presetKey === "sq_post") {
      frameDimCss = "width:min(94vw,94vh);height:min(94vw,94vh);aspect-ratio:1 / 1;max-width:100%;max-height:100%;margin:auto;";
    } else {
      frameDimCss = "height:100vh;max-height:100%;aspect-ratio:9 / 16;width:auto;max-width:100vw;margin:auto;";
    }

    var safeSnapEncoded = encodeURIComponent(JSON.stringify(snap));
    var safeDisplayTxtEncoded = encodeURIComponent(displayTxt);

    var allFontsHref = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Condensed:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&family=ABeeZee&family=Abril+Fatface&family=Amaranth:wght@400;700&family=Boogaloo&family=Caveat:wght@500;700&family=Cinzel:wght@500;700&family=Comfortaa:wght@500;700&family=Courgette&family=Fredoka:wght@500;700&family=Gloria+Hallelujah&family=Great+Vibes&family=Indie+Flower&family=Lobster&family=Lora:wght@500;700&family=Merriweather:wght@400;700&family=Montserrat:wght@500;700&family=Oswald:wght@500;700&family=Pacifico&family=Playfair+Display:wght@500;700&family=Poppins:wght@400;600;700&family=Raleway:wght@500;700&family=Roboto:wght@400;700&family=Rubik:wght@500;700&family=Shadows+Into+Light&family=Hind:wght@400;600;700&family=Kalam:wght@400;700&family=Laila:wght@500;700&family=Modak&family=Mukta:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600;700&family=Noto+Serif+Devanagari:wght@400;700&family=Palanquin:wght@400;600;700&family=Prata&family=Rozha+One&family=Teko:wght@500;700&family=Tiro+Devanagari+Hindi&family=Yatra+One&display=swap";

    var childJsLines = [
      '(function(){',
      '  var cfg = JSON.parse(decodeURIComponent("' + safeSnapEncoded + '"));',
      '  var rawTxt = decodeURIComponent("' + safeDisplayTxtEncoded + '");',
      '  var dir = cfg.direction || "up";',
      '  var spd = Math.max(1, Number(cfg.speed || 1));',
      '  var eff = cfg.textEffect || "scroll";',
      '  var running = (cfg.isRunning !== false);',
      '  var frame = document.getElementById("itzFrame");',
      '  var track = document.getElementById("itzTrack");',
      '  var textEl = document.getElementById("itzText");',
      '  var bgCanvas = document.getElementById("itzBgCanvas");',
      '  var bgCtx = bgCanvas ? bgCanvas.getContext("2d") : null;',
      '  var penEl = document.getElementById("itzPen");',
      '  var handPenEl = document.getElementById("itzHandPen");',
      '  var pos = 0, lastT = 0, charAcc = 0, pageIdx = 0, pageT = 0, flipP = 0, bdrAng = 0;',
      '  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }',
      '  function splitPages(s, n){ var w=String(s).split(/(\s+)/), p=[], c=""; for(var i=0;i<w.length;i++){ if((c+w[i]).length>n && c.trim()){ p.push(c.trim()); c=w[i]; } else c+=w[i]; } if(c.trim()) p.push(c.trim()); return p.length?p:[s]; }',
      '  function getPal(id){',
      '    if(/holi|rainbow|multi|prism|party|festive|candy|ultra|celebration/.test(id)) return ["#ff0055","#ffbe0b","#00f5d4","#8338ec","#ff5400","#3a86ff","#06d6a0"];',
      '    if(/gold|amber|coin|crown|sun|marigold|champagne|diwali|lantern/.test(id)) return ["#fbbf24","#f59e0b","#fde68a","#d97706","#fffbeb"];',
      '    if(/red|rose|ruby|lava|fire|ember|hibiscus/.test(id)) return ["#f43f5e","#e11d48","#fb7185","#fda4af","#f97316"];',
      '    if(/pink|sakura|peach|orchid|peony|carnation|magenta/.test(id)) return ["#f472b6","#ec4899","#fbcfe8","#f9a8d4","#e879f9"];',
      '    if(/green|emerald|mint|clover|leaf/.test(id)) return ["#10b981","#34d399","#6ee7b7","#059669","#a7f3d0"];',
      '    if(/blue|cyan|sapphire|water|aqua|ocean/.test(id)) return ["#38bdf8","#0ea5e9","#7dd3fc","#2563eb","#bae6fd"];',
      '    if(/purple|lavender|amethyst|violet|berry/.test(id)) return ["#a855f7","#c084fc","#e879f9","#7e22ce","#f3e8ff"];',
      '    if(/white|snow|pearl|jasmine|diamond|cloud|silver|bridal/.test(id)) return ["#ffffff","#f1f5f9","#e2e8f0","#cbd5e1","#e0f2fe"];',
      '    return ["#f43f5e","#fbbf24","#38bdf8","#a855f7","#10b981","#f472b6"];',
      '  }',
      '  var pal = getPal(cfg.bgEffect || "none");',
      '  var pts = Array.from({length:28}, function(_,i){ return { x:Math.random(), y:Math.random(), sc:0.65+Math.random()*0.75, sp:0.65+Math.random()*0.85, ph:Math.random()*6.28, wsp:1.4+Math.random()*2.2, rot:Math.random()*6.28, rsp:(Math.random()-0.5)*2.4, al:0.55+Math.random()*0.4, col:pal[i%pal.length], st:i%5 }; });',
      '  function drawPt(ctx, p, px, py, id){',
      '    ctx.save(); ctx.translate(px,py); ctx.rotate(p.rot); ctx.globalAlpha=p.al;',
      '    var r = Math.max(2, (cfg.bgEffectSize||7)*p.sc);',
      '    if(id.indexOf("flower")!==-1){ for(var k=0;k<5;k++){ ctx.save(); ctx.rotate(k*Math.PI*2/5); ctx.fillStyle=p.col; ctx.beginPath(); ctx.ellipse(0,-r*0.55,r*0.34,r*0.58,0,0,Math.PI*2); ctx.fill(); ctx.restore(); } ctx.fillStyle="#fde047"; ctx.beginPath(); ctx.arc(0,0,r*0.26,0,Math.PI*2); ctx.fill(); }',
      '    else if(id.indexOf("heart")!==-1){ ctx.fillStyle=p.col; var hs=r*0.58; ctx.beginPath(); ctx.moveTo(0,hs*0.7); ctx.bezierCurveTo(-hs*1.4,-hs*0.5,-hs*0.6,-hs*1.5,0,-hs*0.5); ctx.bezierCurveTo(hs*0.6,-hs*1.5,hs*1.4,-hs*0.5,0,hs*0.7); ctx.fill(); }',
      '    else if(id.indexOf("star")!==-1||id.indexOf("sparkle")!==-1){ ctx.fillStyle=p.col; ctx.beginPath(); for(var s=0;s<5;s++){ var ao=(s*4*Math.PI)/5-Math.PI/2, ai=ao+Math.PI/5; if(s===0) ctx.moveTo(Math.cos(ao)*r,Math.sin(ao)*r); else ctx.lineTo(Math.cos(ao)*r,Math.sin(ao)*r); ctx.lineTo(Math.cos(ai)*r*0.42,Math.sin(ai)*r*0.42); } ctx.closePath(); ctx.fill(); }',
      '    else if(id.indexOf("square")!==-1||id.indexOf("confetti")!==-1){ ctx.fillStyle=p.col; ctx.fillRect(-r*0.7,-r*0.7,r*1.4,r*1.4); }',
      '    else { ctx.strokeStyle=p.col; ctx.lineWidth=Math.max(1.2,r*0.2); ctx.fillStyle=p.col; ctx.globalAlpha=p.al*0.25; ctx.beginPath(); ctx.arc(0,0,r*0.88,0,Math.PI*2); ctx.fill(); ctx.globalAlpha=p.al*0.88; ctx.stroke(); }',
      '    ctx.restore();',
      '  }',
      '  function tick(ts){',
      '    if(!lastT) lastT = ts;',
      '    var dt = Math.min((ts - lastT) / 1000, 0.05);',
      '    if(!dt || dt <= 0) dt = 0.016;',
      '    lastT = ts;',
      '    if(cfg.borderGradEnabled && frame){ bdrAng=(bdrAng+95*dt)%360; frame.style.borderColor="hsl("+Math.round(bdrAng)+",88%,52%)"; }',
      '    if(bgCanvas && bgCtx && frame){',
      '      var bw0 = frame.clientWidth || 320, bh0 = frame.clientHeight || 220;',
      '      var dpr = Math.min(2, window.devicePixelRatio || 1);',
      '      if(bgCanvas.width !== Math.round(bw0*dpr) || bgCanvas.height !== Math.round(bh0*dpr)){ bgCanvas.width=Math.round(bw0*dpr); bgCanvas.height=Math.round(bh0*dpr); }',
      '      bgCtx.save(); bgCtx.setTransform(dpr,0,0,dpr,0,0); bgCtx.clearRect(0,0,bw0,bh0);',
      '      if(cfg.bgEffect && cfg.bgEffect !== "none"){',
      '        var bSpd=(cfg.bgEffectSpeed||2)*9, bSz=(cfg.bgEffectSize||7), rad=((cfg.bgEffectAngle||90)*Math.PI)/180, vx=Math.cos(rad), vy=Math.sin(rad);',
      '        for(var i=0;i<pts.length;i++){ var p=pts[i]; p.ph+=p.wsp*dt; p.rot+=p.rsp*dt; var md=bSpd*p.sp*dt; var px=p.x*bw0+(vx*md)-vy*Math.sin(p.ph)*7*dt; var py=p.y*bh0+(vy*md)+vx*Math.sin(p.ph)*7*dt; var pad=bSz+10; if(px<-pad)px=bw0+pad; if(px>bw0+pad)px=-pad; if(py<-pad)py=bh0+pad; if(py>bh0+pad)py=-pad; p.x=px/bw0; p.y=py/bh0; drawPt(bgCtx,p,px,py,cfg.bgEffect); }',
      '      }',
      '      bgCtx.restore();',
      '    }',
      '    if(running && track && textEl && frame){',
      '      if(eff === "handwrite" || eff === "hand_pencil" || eff === "typewriter"){',
      '        charAcc += (8 + spd * 4.5) * dt;',
      '        if(charAcc > rawTxt.length + 12) charAcc = 0;',
      '        var cnt = Math.min(rawTxt.length, Math.max(1, Math.floor(charAcc)));',
      '        track.style.display = "block"; track.style.whiteSpace = "normal";',
      '        textEl.style.whiteSpace = "pre-line";',
      '        textEl.innerHTML = esc(rawTxt.slice(0, cnt)) + "<span id=\x27itzCaret\x27 style=\x27display:inline-block;width:2px;height:1em;background:currentColor;vertical-align:text-bottom;\x27><\/span>";',
      '        var bh2 = frame.clientHeight || 220, th2 = textEl.offsetHeight || 60;',
      '        track.style.transform = th2 > bh2 - 24 ? "translate3d(0," + (-(th2 - (bh2 - 24))).toFixed(1) + "px,0)" : "translate3d(0,0,0)";',
      '        var ct = document.getElementById("itzCaret"), wr = frame.getBoundingClientRect(), cr = ct ? ct.getBoundingClientRect() : null;',
      '        if(penEl){ if(eff==="handwrite"&&cr){ penEl.style.display="block"; penEl.style.left=Math.max(4,Math.min(wr.width-26,cr.left-wr.left))+"px"; penEl.style.top=Math.max(18,Math.min(wr.height-8,cr.top-wr.top+cr.height*0.7))+"px"; } else penEl.style.display="none"; }',
      '        if(handPenEl){ if(eff==="hand_pencil"&&cr){ handPenEl.style.display="block"; handPenEl.style.left=Math.max(8,Math.min(wr.width-30,cr.left-wr.left+Math.sin(ts*0.025)*2))+"px"; handPenEl.style.top=Math.max(24,Math.min(wr.height-10,cr.top-wr.top+cr.height*0.75+Math.cos(ts*0.032)*2))+"px"; } else handPenEl.style.display="none"; }',
      '      } else if(eff === "pageflip" || eff === "fade_reveal"){',
      '        var pgs = splitPages(rawTxt, Math.max(70, Math.round(((frame.clientHeight || 220) / (' + Number(snap.fontSize || 14) + ' * 1.7)) * 26)));',
      '        var dur = Math.max(1.2, 4.5 - spd * 0.18);',
      '        pageT += dt; if(pageT >= dur){ pageT = 0; pageIdx = (pageIdx + 1) % pgs.length; flipP = 1; }',
      '        if(flipP > 0) flipP = Math.max(0, flipP - dt * 2.5);',
      '        track.style.display = "flex"; track.style.alignItems = "center"; track.style.justifyContent = "center"; track.style.height = "100%";',
      '        textEl.style.width = "100%"; textEl.style.whiteSpace = "pre-line";',
      '        if(textEl.textContent !== pgs[pageIdx]) textEl.textContent = pgs[pageIdx];',
      '        if(eff === "pageflip"){ track.style.transformOrigin = "left center"; track.style.transform = "perspective(700px) rotateY(" + (-flipP*85).toFixed(1) + "deg)"; track.style.opacity = String((1 - flipP*0.45).toFixed(2)); }',
      '        else { track.style.transform = "translate3d(0," + (flipP*18).toFixed(1) + "px,0)"; track.style.opacity = String((1 - flipP).toFixed(2)); }',
      '      } else {',
      '        var pxPerSec = Math.max(2, spd * 1.35);',
      '        var extraT = "";',
      '        if(eff === "wave_undulate") extraT = " rotate(" + (Math.sin(ts*0.004)*1.6).toFixed(2) + "deg)";',
      '        else if(eff === "bounce_letters") extraT = " scale(" + (1 + Math.abs(Math.sin(ts*0.004))*0.035).toFixed(3) + ")";',
      '        else if(eff === "tilt_3d_perspective") extraT = " perspective(650px) rotateX(" + (Math.sin(ts*0.0025)*12).toFixed(1) + "deg)";',
      '        if(dir === "up" || dir === "down"){',
      '          var ch = textEl.offsetHeight || 120, bh = frame.clientHeight || 220;',
      '          if(dir === "up"){ pos += pxPerSec * dt; if(pos >= ch) pos = -bh * 0.5; track.style.transform = "translate3d(0," + (-pos).toFixed(2) + "px,0)" + extraT; }',
      '          else { pos -= pxPerSec * dt; if(pos <= -bh) pos = ch * 0.5; track.style.transform = "translate3d(0," + (-pos).toFixed(2) + "px,0)" + extraT; }',
      '        } else {',
      '          var cw = textEl.offsetWidth || 240, bw = frame.clientWidth || 320;',
      '          if(dir === "left"){ pos += pxPerSec * dt; if(pos >= cw) pos = -bw * 0.5; track.style.transform = "translate3d(" + (-pos).toFixed(2) + "px,0,0)" + extraT; }',
      '          else { pos -= pxPerSec * dt; if(pos <= -bw) pos = cw * 0.5; track.style.transform = "translate3d(" + (-pos).toFixed(2) + "px,0,0)" + extraT; }',
      '        }',
      '      }',
      '    }',
      '    requestAnimationFrame(tick);',
      '  }',
      '  requestAnimationFrame(tick);',
      '})();'
    ];

    return [
      '<!DOCTYPE html>',
      '<html lang="hi">',
      '<head>',
      '<meta charset="UTF-8">',
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '<title>Live Scrolling Text Preview<\/title>',
      '<link href="' + allFontsHref + '" rel="stylesheet">',
      '<style>',
      '  html,body{margin:0;padding:8px;width:100%;height:100vh;min-height:100vh;overflow:hidden;background:#0a0a1a;display:flex;align-items:center;justify-content:center;font-family:' + fontFamFinal + ';box-sizing:border-box;}',
      '  .itz-frame{' + frameDimCss + 'overflow:hidden;position:relative;background:' + bgCss + ';' + bdrCss + 'border-radius:' + radStr + ';padding:' + snap.padY + 'px ' + snap.padX + 'px;box-shadow:' + boxShadowStr + ';box-sizing:border-box;}',
      '  .itz-track{position:relative;z-index:2;will-change:transform;' + (isVert ? 'display:block;' : 'display:inline-flex;align-items:center;white-space:nowrap;height:100%;') + '}',
      '  .itz-text{' + gradTextCss + 'font-family:' + fontFamFinal + ';font-size:' + snap.fontSize + 'px;line-height:' + snap.lineHeight + ';letter-spacing:' + snap.letterSpacing + 'px;font-weight:' + snap.fontWeight + ';text-align:' + snap.textAlign + ';text-shadow:' + tShadowStr + ';word-break:break-word;white-space:' + (isVert ? 'pre-line' : 'nowrap') + ';}',
      '  #itzBgCanvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;display:block;}',
      '  #itzPen{display:none;position:absolute;z-index:8;pointer-events:none;width:28px;height:28px;transform:translate(-3px,-25px);filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));}',
      '  #itzHandPen{display:none;position:absolute;z-index:9;pointer-events:none;width:38px;height:38px;transform:translate(-11px,-28px);filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45));}',
      '<\/style>',
      '<\/head>',
      '<body>',
      '  <div class="itz-frame" id="itzFrame">',
      '    <canvas id="itzBgCanvas"></canvas>',
      '    <div class="itz-track" id="itzTrack">',
      '      <div class="itz-text" id="itzText">' + escapedContent + '</div>',
      '    </div>',
      '    <div id="itzPen"><svg viewBox="0 0 32 32" width="28" height="28"><path d="M25.5 2.5a3.5 3.5 0 0 1 4 4L10 26l-7 3 3-7L25.5 2.5z" fill="#f59e0b" stroke="#1e293b" stroke-width="1.6"/><path d="M22 6l4 4" stroke="#1e293b" stroke-width="1.6"/><polygon points="3,29 7,27 5,25" fill="#1e293b"/></svg></div>',
      '    <div id="itzHandPen"><span style="font-size:26px;line-height:1;display:inline-block;transform:translateY(-4px);">✍🏻</span></div>',
      '  </div>',
      '<script>',
      childJsLines.join("\n"),
      '</' + 'script>',
      '</body>',
      '</html>'
    ].join("\n");
  }

  function getCurrentExportHtmlCode() {
    if (htmlCodeBoxEl && htmlCodeBoxEl.value && htmlCodeBoxEl.value.trim()) {
      return htmlCodeBoxEl.value;
    }
    return generateStandaloneLiveHtml();
  }

  var codePreviewPos = 0;
  var codePreviewLastTs = 0;
  var codePreviewAnimRunning = false;
  var codePreviewCfg = null;
  var codePreviewCharAcc = 0;
  var codePreviewPageIdx = 0;
  var codePreviewPageT = 0;
  var codePreviewFlipP = 0;
  var codePreviewBdrAng = 0;

  function applyCodePreviewFromHtmlString(htmlStr, resetPos) {
    var cpFrame = document.getElementById("codePreviewLiveFrame");
    var cpTrack = document.getElementById("codePreviewTrack");
    var cpText = document.getElementById("codePreviewText");
    if (!cpFrame || !cpTrack || !cpText) return;

    removeIframeById("codePreviewCustomIframe");
    cpTrack.style.display = "block";

    var srcHtml = String(htmlStr || "");
    var cfgEncMatch = srcHtml.match(/var cfg = JSON\.parse\(decodeURIComponent\("([^"]+)"\)\);/);
    if (cfgEncMatch) {
      try {
        codePreviewCfg = JSON.parse(decodeURIComponent(cfgEncMatch[1]));
      } catch (e) {
        codePreviewCfg = JSON.parse(JSON.stringify(state));
      }
    } else {
      codePreviewCfg = JSON.parse(JSON.stringify(state));
    }

    var styleMatch = srcHtml.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    var styleText = styleMatch ? styleMatch[1] : "";

    var frameBgMatch = styleText.match(/\.itz-frame\{[^}]*background:([^;]+)/i);
    var frameBdrMatch = styleText.match(/\.itz-frame\{[^}]*border:([^;]+)/i);
    var frameRadMatch = styleText.match(/\.itz-frame\{[^}]*border-radius:([^;]+)/i);
    var framePadMatch = styleText.match(/\.itz-frame\{[^}]*padding:([^;]+)/i);
    var frameShdMatch = styleText.match(/\.itz-frame\{[^}]*box-shadow:([^;]+)/i);

    cpFrame.style.background = frameBgMatch ? frameBgMatch[1].trim() : "#f3f4f6";
    cpFrame.style.border = frameBdrMatch ? frameBdrMatch[1].trim() : "3px solid #4ade80";
    cpFrame.style.borderRadius = frameRadMatch ? frameRadMatch[1].trim() : "10px";
    cpFrame.style.padding = framePadMatch ? framePadMatch[1].trim() : "14px 16px";
    cpFrame.style.boxShadow = frameShdMatch ? frameShdMatch[1].trim() : "none";

    var textBlockMatch = srcHtml.match(/<div class="itz-text" id="itzText">([\s\S]*?)<\/div>/i);
    cpText.innerHTML = textBlockMatch ? textBlockMatch[1] : escapeHtml((textInput && textInput.value) || DEFAULT_TEXT);

    var tColorMatch = styleText.match(/\.itz-text\{[^}]*(?:^|;)\s*color:([^;]+)/i);
    var tSizeMatch = styleText.match(/\.itz-text\{[^}]*font-size:([^;]+)/i);
    var tLhMatch = styleText.match(/\.itz-text\{[^}]*line-height:([^;]+)/i);
    var tLsMatch = styleText.match(/\.itz-text\{[^}]*letter-spacing:([^;]+)/i);
    var tFwMatch = styleText.match(/\.itz-text\{[^}]*font-weight:([^;]+)/i);
    var tTaMatch = styleText.match(/\.itz-text\{[^}]*text-align:([^;]+)/i);
    var tShMatch = styleText.match(/\.itz-text\{[^}]*text-shadow:([^;]+)/i);
    var tFfMatch = styleText.match(/\.itz-text\{[^}]*font-family:([^;]+)/i);
    var tBgImgMatch = styleText.match(/\.itz-text\{[^}]*background-image:([^;]+)/i);

    if (tBgImgMatch) {
      cpText.style.backgroundImage = tBgImgMatch[1].trim();
      cpText.style.webkitBackgroundClip = "text";
      cpText.style.backgroundClip = "text";
      cpText.style.webkitTextFillColor = "transparent";
      cpText.style.color = "transparent";
    } else {
      cpText.style.backgroundImage = "none";
      cpText.style.webkitBackgroundClip = "border-box";
      cpText.style.backgroundClip = "border-box";
      cpText.style.webkitTextFillColor = "";
      cpText.style.color = tColorMatch ? tColorMatch[1].trim() : "#111827";
    }

    cpText.style.fontSize = tSizeMatch ? tSizeMatch[1].trim() : (codePreviewCfg.fontSize + "px");
    cpText.style.lineHeight = tLhMatch ? tLhMatch[1].trim() : String(codePreviewCfg.lineHeight || 1.6);
    cpText.style.letterSpacing = tLsMatch ? tLsMatch[1].trim() : (codePreviewCfg.letterSpacing + "px");
    cpText.style.fontWeight = tFwMatch ? tFwMatch[1].trim() : "700";
    cpText.style.textAlign = tTaMatch ? tTaMatch[1].trim() : "center";
    cpText.style.textShadow = tShMatch ? tShMatch[1].trim() : "none";
    if (tFfMatch) cpText.style.fontFamily = tFfMatch[1].trim();

    var pDir = (codePreviewCfg && codePreviewCfg.direction) || "up";
    var isVert = (pDir === "up" || pDir === "down");
    if (isVert) {
      cpTrack.style.display = "block";
      cpTrack.style.whiteSpace = "normal";
      cpText.style.whiteSpace = "pre-line";
    } else {
      cpTrack.style.display = "inline-flex";
      cpTrack.style.alignItems = "center";
      cpTrack.style.whiteSpace = "nowrap";
      cpText.style.whiteSpace = "nowrap";
    }

    if (resetPos) {
      codePreviewPos = 0;
      codePreviewCharAcc = 0;
      codePreviewPageIdx = 0;
      codePreviewPageT = 0;
      codePreviewFlipP = 0;
      cpTrack.style.transform = "translate3d(0,0,0)";
    }

    if (!codePreviewAnimRunning) {
      codePreviewAnimRunning = true;
      function stepCodePreviewLoop(ts) {
        if (!isCodePreviewBoxActive || customRawHtmlActive || customHtmlClearedEmpty) {
          codePreviewAnimRunning = false;
          return;
        }
        if (!codePreviewLastTs) codePreviewLastTs = ts;
        var dt = Math.min((ts - codePreviewLastTs) / 1000, 0.05);
        if (dt <= 0) dt = 0.016;
        codePreviewLastTs = ts;

        var cfg = state || codePreviewCfg;
        var curDir = cfg.direction || "up";
        var curSpd = Math.max(1, Number(cfg.speed || 7));
        var curEff = cfg.textEffect || "scroll";
        var rawTxt = (cfg.text || DEFAULT_TEXT).trim();
        if (curDir !== "up" && curDir !== "down") {
          rawTxt = rawTxt.replace(/\s*\n+\s*/g, "   •   ");
        }

        if (cfg.borderGradEnabled && cpFrame) {
          codePreviewBdrAng = (codePreviewBdrAng + 95 * dt) % 360;
          cpFrame.style.borderColor = "hsl(" + Math.round(codePreviewBdrAng) + ", 88%, 52%)";
        }

        var cpBgCanvas = document.getElementById("codePreviewBgCanvas");
        var cpBgCtx = cpBgCanvas ? cpBgCanvas.getContext("2d") : null;
        if (cpBgCanvas && cpBgCtx && cpFrame) {
          var bw0 = cpFrame.clientWidth || 320;
          var bh0 = cpFrame.clientHeight || 450;
          var dpr = Math.min(2, window.devicePixelRatio || 1);
          if (cpBgCanvas.width !== Math.round(bw0 * dpr) || cpBgCanvas.height !== Math.round(bh0 * dpr)) {
            cpBgCanvas.width = Math.round(bw0 * dpr);
            cpBgCanvas.height = Math.round(bh0 * dpr);
          }
          cpBgCtx.save();
          cpBgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          cpBgCtx.clearRect(0, 0, bw0, bh0);
          if (cfg.bgEffect && cfg.bgEffect !== "none") {
            stepAndRenderBgEffects(cpBgCtx, bw0, bh0, dt);
          }
          cpBgCtx.restore();
        }

        if (cfg.isRunning !== false) {
          if (curEff === "handwrite" || curEff === "hand_pencil" || curEff === "typewriter") {
            codePreviewCharAcc += (8 + curSpd * 4.5) * dt;
            if (codePreviewCharAcc > rawTxt.length + 12) codePreviewCharAcc = 0;
            var cnt = Math.min(rawTxt.length, Math.max(1, Math.floor(codePreviewCharAcc)));
            cpTrack.style.display = "block";
            cpTrack.style.whiteSpace = "normal";
            cpText.style.whiteSpace = "pre-line";
            cpText.textContent = rawTxt.slice(0, cnt);
            var bh2 = cpFrame.clientHeight || 450;
            var th2 = cpText.offsetHeight || 60;
            cpTrack.style.transform = th2 > bh2 - 24 ? "translate3d(0," + (-(th2 - (bh2 - 24))).toFixed(1) + "px,0)" : "translate3d(0,0,0)";
          } else if (curEff === "pageflip" || curEff === "fade_reveal") {
            var pgs = splitTextIntoPages(rawTxt, Math.max(70, Math.round(((cpFrame.clientHeight || 450) / (Number(cfg.fontSize || 14) * 1.7)) * 26)));
            var dur = Math.max(1.2, 4.5 - curSpd * 0.18);
            codePreviewPageT += dt;
            if (codePreviewPageT >= dur) {
              codePreviewPageT = 0;
              codePreviewPageIdx = (codePreviewPageIdx + 1) % pgs.length;
              codePreviewFlipP = 1;
            }
            if (codePreviewFlipP > 0) codePreviewFlipP = Math.max(0, codePreviewFlipP - dt * 2.5);
            cpTrack.style.display = "flex";
            cpTrack.style.alignItems = "center";
            cpTrack.style.justifyContent = "center";
            cpTrack.style.height = "100%";
            cpText.style.width = "100%";
            cpText.style.whiteSpace = "pre-line";
            if (cpText.textContent !== pgs[codePreviewPageIdx]) cpText.textContent = pgs[codePreviewPageIdx];
            if (curEff === "pageflip") {
              cpTrack.style.transformOrigin = "left center";
              cpTrack.style.transform = "perspective(700px) rotateY(" + (-codePreviewFlipP * 85).toFixed(1) + "deg)";
              cpTrack.style.opacity = String((1 - codePreviewFlipP * 0.45).toFixed(2));
            } else {
              cpTrack.style.transform = "translate3d(0," + (codePreviewFlipP * 18).toFixed(1) + "px,0)";
              cpTrack.style.opacity = String((1 - codePreviewFlipP).toFixed(2));
            }
          } else {
            var curSpdLive = Math.max(1, Number((typeof state !== 'undefined' && state.speed) || curSpd || 7)); var pxPerSec = curSpdLive * 1.35;
            var extraT = "";
            if (curEff === "wave_undulate") extraT = " rotate(" + (Math.sin(ts * 0.004) * 1.6).toFixed(2) + "deg)";
            else if (curEff === "bounce_letters") extraT = " scale(" + (1 + Math.abs(Math.sin(ts * 0.004)) * 0.035).toFixed(3) + ")";
            else if (curEff === "tilt_3d_perspective") extraT = " perspective(650px) rotateX(" + (Math.sin(ts * 0.0025) * 12).toFixed(1) + "deg)";

            if (curDir === "up" || curDir === "down") {
              var ch = cpText.offsetHeight || 120;
              var bh = cpFrame.clientHeight || 450;
              if (curDir === "up") {
                codePreviewPos += pxPerSec * dt;
                if (codePreviewPos >= ch) codePreviewPos = -bh * 0.4;
                cpTrack.style.transform = "translate3d(0," + (-codePreviewPos).toFixed(2) + "px,0)" + extraT;
              } else {
                codePreviewPos -= pxPerSec * dt;
                if (codePreviewPos <= -bh) codePreviewPos = ch * 0.4;
                cpTrack.style.transform = "translate3d(0," + (-codePreviewPos).toFixed(2) + "px,0)" + extraT;
              }
            } else {
              var cw = cpText.offsetWidth || 240;
              var bw = cpFrame.clientWidth || 320;
              if (curDir === "left") {
                codePreviewPos += pxPerSec * dt;
                if (codePreviewPos >= cw) codePreviewPos = -bw * 0.4;
                cpTrack.style.transform = "translate3d(" + (-codePreviewPos).toFixed(2) + "px,0,0)" + extraT;
              } else {
                codePreviewPos -= pxPerSec * dt;
                if (codePreviewPos <= -bw) codePreviewPos = cw * 0.4;
                cpTrack.style.transform = "translate3d(" + (-codePreviewPos).toFixed(2) + "px,0,0)" + extraT;
              }
            }
          }
        }
        requestAnimationFrame(stepCodePreviewLoop);
      }
      requestAnimationFrame(stepCodePreviewLoop);
    }
  }

  function renderCodePreviewFromGeneratedHtml(resetPos) {
    var generatedCode = "";
    try {
      generatedCode = generateStandaloneLiveHtml();
    } catch (e) {
      generatedCode = "<!DOCTYPE html><html><body><p>" + escapeHtml((textInput && textInput.value) || DEFAULT_TEXT) + "</p></body></html>";
    }
    if (htmlCodeBoxEl) {
      htmlCodeBoxEl.value = generatedCode;
    }
    applyCodePreviewFromHtmlString(generatedCode, !!resetPos);
  }

  function refreshHtmlCodeBoxIfVisible() {
    if (customHtmlClearedEmpty) {
      renderCustomRawHtmlEverywhere("");
      return;
    }
    if (customRawHtmlActive && customRawHtmlString) {
      renderCustomRawHtmlEverywhere(customRawHtmlString);
      return;
    }
    if (isHtmlCodeBoxActive && htmlCodeBoxEl) {
      htmlCodeBoxEl.value = generateStandaloneLiveHtml();
    }
    if (isCodePreviewBoxActive) {
      renderCodePreviewFromGeneratedHtml(false);
    }
  }

  if (boxModeTextBtn && boxModeHtmlBtn && textInput && htmlCodeBoxEl) {
    boxModeTextBtn.addEventListener("click", function() {
      isHtmlCodeBoxActive = false;
      customRawHtmlActive = false;
      customHtmlClearedEmpty = false;
      removeIframeById("customUserHtmlPreviewFrame");
      removeIframeById("codePreviewCustomIframe");
      if (previewTrack) previewTrack.style.display = "";
      isCodePreviewBoxActive = false;
      boxModeTextBtn.classList.add("active");
      boxModeHtmlBtn.classList.remove("active");
      if (boxModePreviewBtn) boxModePreviewBtn.classList.remove("active");
      textInput.style.display = "block";
      htmlCodeBoxEl.style.display = "none";
      if (codePreviewBoxEl) codePreviewBoxEl.style.display = "none";
      updateScrollPreview(false);
    });
    boxModeHtmlBtn.addEventListener("click", function() {
      isHtmlCodeBoxActive = true;
      isCodePreviewBoxActive = false;
      boxModeHtmlBtn.classList.add("active");
      boxModeTextBtn.classList.remove("active");
      if (boxModePreviewBtn) boxModePreviewBtn.classList.remove("active");
      textInput.style.display = "none";
      htmlCodeBoxEl.style.display = "block";
      if (codePreviewBoxEl) codePreviewBoxEl.style.display = "none";
      if (customRawHtmlActive && customRawHtmlString) {
        htmlCodeBoxEl.value = customRawHtmlString;
      } else if (customHtmlClearedEmpty) {
        htmlCodeBoxEl.value = "";
      } else {
        try {
          htmlCodeBoxEl.value = generateStandaloneLiveHtml();
        } catch (e) {
          htmlCodeBoxEl.value = "<!DOCTYPE html><html><body><p>" + escapeHtml((textInput && textInput.value) || DEFAULT_TEXT) + "</p></body></html>";
        }
      }
    });

    if (boxModePreviewBtn) {
      boxModePreviewBtn.addEventListener("click", function() {
        var boxVal = htmlCodeBoxEl ? String(htmlCodeBoxEl.value || "") : "";
        isHtmlCodeBoxActive = false;
        isCodePreviewBoxActive = true;
        boxModePreviewBtn.classList.add("active");
        boxModeTextBtn.classList.remove("active");
        boxModeHtmlBtn.classList.remove("active");
        textInput.style.display = "none";
        htmlCodeBoxEl.style.display = "none";
        if (codePreviewBoxEl) codePreviewBoxEl.style.display = "block";

        if (!boxVal.trim()) {
          customRawHtmlActive = false;
          customRawHtmlString = "";
          if (customHtmlClearedEmpty) {
            renderCustomRawHtmlEverywhere("");
          } else {
            removeIframeById("codePreviewCustomIframe");
            var cpTrackEmpty = document.getElementById("codePreviewTrack");
            if (cpTrackEmpty) cpTrackEmpty.style.display = "block";
            renderCodePreviewFromGeneratedHtml(true);
          }
          return;
        }

        if (isGeneratedScrollingTemplateCode(boxVal)) {
          customHtmlClearedEmpty = false;
          customRawHtmlActive = false;
          customRawHtmlString = "";
          removeIframeById("customUserHtmlPreviewFrame");
          if (previewTrack) previewTrack.style.display = "";
          applyCodePreviewFromHtmlString(boxVal, true);
        } else {
          customHtmlClearedEmpty = false;
          customRawHtmlActive = true;
          customRawHtmlString = boxVal;
          renderCustomRawHtmlEverywhere(customRawHtmlString);
        }
      });
    }
  }  // Hook live updates into HTML box & custom HTML preview
  var _origUpdateScrollPreview = updateScrollPreview;
  updateScrollPreview = function(resetPos) {
    _origUpdateScrollPreview(resetPos);
    if (customRawHtmlActive && customRawHtmlString) {
      renderCustomRawHtmlEverywhere(customRawHtmlString);
    } else {
      refreshHtmlCodeBoxIfVisible();
    }
  };

  // Copy Button (Copies HTML Code when in HTML Code mode, otherwise copies Text)
  document.getElementById("copy-button").addEventListener("click", function() {
    var txt = (isHtmlCodeBoxActive || isCodePreviewBoxActive) ? (htmlCodeBoxEl && htmlCodeBoxEl.value ? htmlCodeBoxEl.value : generateStandaloneLiveHtml()) : (textInput.value || "");
    if (!txt.trim()) {
      showToast(isHtmlCodeBoxActive ? "HTML code is empty!" : "Text box is empty!", true);
      return;
    }
    var msgDone = isHtmlCodeBoxActive ? "Full Live HTML Code Copied!" : "Text Copied!";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function() {
        showToast(msgDone);
      }).catch(function() {
        fallbackCopy(txt);
        showToast(msgDone);
      });
    } else {
      fallbackCopy(txt);
      showToast(msgDone);
    }
  });

  // Paste Button (Pastes clipboard into HTML Code box in HTML mode, or Text box in Text mode)
  document.getElementById("paste-text-btn").addEventListener("click", function() {
    if (isHtmlCodeBoxActive && htmlCodeBoxEl) {
      if (htmlCodeBoxEl.value) {
        undoHtmlCodeStack.push(htmlCodeBoxEl.value);
      }
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function(clipHtml) {
          if (clipHtml) {
            htmlCodeBoxEl.value = clipHtml;
            applyHtmlCodeToStateAndPreview(clipHtml);
            showToast("HTML Code Pasted!");
          } else {
            htmlCodeBoxEl.focus();
            showToast("Clipboard empty — long press box to paste", true);
          }
        }).catch(function() {
          htmlCodeBoxEl.focus();
          showToast("Tap & hold HTML box to paste code", true);
        });
      } else {
        htmlCodeBoxEl.focus();
        showToast("Tap & hold HTML box to paste code", true);
      }
      return;
    }
    if (textInput.value) {
      undoTextStack.push(textInput.value);
    }
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(function(clipText) {
        if (clipText) {
          textInput.value = clipText;
          state.text = clipText;
          updateScrollPreview(true);
          showToast("Text Pasted!");
        } else {
          textInput.focus();
          showToast("Clipboard empty — long press box to paste", true);
        }
      }).catch(function() {
        textInput.focus();
        showToast("Tap & hold box to paste text", true);
      });
    } else {
      textInput.focus();
      showToast("Tap & hold box to paste text", true);
    }
  });

  function fallbackCopy(str) {
    var ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast("Text Copied!");
  }

  // Full Preview Modal
  (document.getElementById("full-preview-btn") || { addEventListener: function(){} }).addEventListener("click", function() {
    var modal = document.getElementById("btnFullPreviewModal");
    modal.style.display = "flex";
    syncFullPreviewStage();
  });
  document.getElementById("closeBtnFullPreview").addEventListener("click", function() {
    document.getElementById("btnFullPreviewModal").style.display = "none";
  });

  function getActiveModeTab() {
    var activeTab = document.querySelector("#modeTabs .btn-mode-tab.active[data-mode]");
    return (activeTab && activeTab.getAttribute("data-mode")) || "button";
  }

  function setSolidSliderLabels(isGradMode) {
    var l1 = document.querySelector('label[for="solid-hue"] span:first-child');
    var l2 = document.querySelector('label[for="solid-sat"] span:first-child');
    var l3 = document.querySelector('label[for="solid-light"] span:first-child');
    var l4 = document.querySelector('label[for="solid-alpha"] span:first-child');
    if (isGradMode) {
      if (l1) l1.textContent = "Angle & Hue";
      if (l2) l2.textContent = "Grad Sat";
      if (l3) l3.textContent = "Grad Light";
      if (l4) l4.textContent = "Grad Alpha";
    } else {
      if (l1) l1.textContent = "Hue";
      if (l2) l2.textContent = "Sat";
      if (l3) l3.textContent = "Light";
      if (l4) l4.textContent = "Alpha";
    }
  }

  function buildAutoGradCSSFromObj(g) {
    if (!g) return "";
    var a = ((g.alpha !== undefined ? g.alpha : 100) / 100).toFixed(2);
    var hShift = g.hueShift || 0;
    var h1 = (g.h1 + hShift) % 360;
    var h2 = (g.h2 + hShift) % 360;
    var h3 = (g.h3 + hShift) % 360;
    var s1 = Math.max(5, Math.min(100, g.s1));
    var s2 = Math.max(5, Math.min(100, g.s2));
    var l1 = Math.max(4, Math.min(97, g.l1));
    var l2 = Math.max(6, Math.min(98, g.l2));
    var l3 = Math.max(8, Math.min(99, Math.round((l1 + l2) / 2) + (g.midBoost || 6)));
    var angle = (g.angle + hShift) % 360;

    var c1 = "hsla(" + h1 + ", " + s1 + "%, " + l1 + "%, " + a + ")";
    var c2 = "hsla(" + h2 + ", " + s2 + "%, " + l2 + "%, " + a + ")";
    var c3 = "hsla(" + h3 + ", " + s2 + "%, " + l3 + "%, " + a + ")";

    if (g.styleType === "radial") {
      var rad = (angle * Math.PI) / 180;
      var cx = Math.round(50 + Math.cos(rad) * 32);
      var cy = Math.round(50 + Math.sin(rad) * 32);
      return "radial-gradient(circle at " + cx + "% " + cy + "%, " + c1 + " 0%, " + c2 + " 55%, " + c3 + " 100%)";
    } else if (g.styleType === "tri") {
      return "linear-gradient(" + angle + "deg, " + c1 + " 0%, " + c2 + " 50%, " + c3 + " 100%)";
    }
    return "linear-gradient(" + angle + "deg, " + c1 + " 0%, " + c2 + " 100%)";
  }

  function resetSolidBGOnly(silent) {
    state.bgMode = "solid";
    state.autoGradCSS = "";
    state.autoGradObj = null;
    state.bgEffect = "none";
    state.bgEffectSpeed = 2;
    state.bgEffectAngle = 90;
    state.bgEffectSize = 7;
    state.borderColor = "#4ade80";
    state.borderStyle = "solid";
    state.borderGradEnabled = false;
    var bCol = document.getElementById("border-color");
    if (bCol) bCol.value = "#4ade80";
    var bSty = document.getElementById("border-style");
    if (bSty) bSty.value = "solid";
    var bGrad = document.getElementById("border-grad-toggle");
    if (bGrad) bGrad.checked = false;
    var efBtn = document.getElementById("bgEffectBtn");
    if (efBtn) efBtn.textContent = "None (Off)";
    var efSpd = document.getElementById("bg-effect-speed");
    if (efSpd) efSpd.value = 2;
    var efSpdVal = document.getElementById("bgEffectSpeedVal");
    if (efSpdVal) efSpdVal.textContent = "2";
    var efAng = document.getElementById("bg-effect-angle");
    if (efAng) efAng.value = 90;
    var efAngVal = document.getElementById("bgEffectAngleVal");
    if (efAngVal) efAngVal.textContent = "90";
    var efSz = document.getElementById("bg-effect-size");
    if (efSz) efSz.value = 7;
    var efSzVal = document.getElementById("bgEffectSizeVal");
    if (efSzVal) efSzVal.textContent = "7";
    setSolidSliderLabels(false);
    state.bgModesData.solid = {
      boxBgColor: "#f3f4f6",
      solidHue: 210,
      solidSat: 14,
      solidLight: 96,
      solidAlpha: 100,
      bgImageUrl: "",
      bgImageOpacity: 100
    };
    var fInp = document.getElementById("bg-image-file");
    if (fInp) fInp.value = "";
    syncBgSlidersFromActiveMode();
    updateScrollPreview(false);
    if (!silent) showToast("Background Reset to Normal!");
  }

  function resetGradientBGOnly(modeName, silent) {
    var target = (modeName === "radial") ? "radial" : "linear";
    state.bgMode = target;
    if (target === "radial") {
      state.bgModesData.radial = {
        gradAngle: 180,
        gradAlpha: 100,
        g1Hue: 265,
        g2Hue: 195,
        g1Sat: 38,
        g2Sat: 52,
        g1Light: 96,
        g2Light: 88
      };
    } else {
      state.bgModesData.linear = {
        gradAngle: 135,
        gradAlpha: 100,
        g1Hue: 210,
        g2Hue: 145,
        g1Sat: 30,
        g2Sat: 45,
        g1Light: 96,
        g2Light: 90
      };
    }
    syncBgSlidersFromActiveMode();
    updateScrollPreview(false);
    if (!silent) showToast((target === "radial" ? "Radial Grad" : "Linear Grad") + " Reset!");
  }

  // Full Reset Button: resets ALL sliders, dropdowns, colors, borders, shadows, BG effects & animations back to normal!
  document.getElementById("reset-button-style").addEventListener("click", function() {
    customRawHtmlActive = false;
    customRawHtmlString = "";
    customHtmlClearedEmpty = false;
    var cfResetEl = document.getElementById("customUserHtmlPreviewFrame");
    if (cfResetEl) {
      cfResetEl.style.display = "none";
      cfResetEl.srcdoc = "";
    }
    var cpResetIframe = document.getElementById("codePreviewCustomIframe");
    if (cpResetIframe) {
      cpResetIframe.style.display = "none";
      cpResetIframe.srcdoc = "";
    }
    if (previewTrack) previewTrack.style.display = "";
    if (textInput) {
      textInput.value = DEFAULT_TEXT;
    }
    state.text = DEFAULT_TEXT;

    state.direction = "up";
    state.speed = 7;
    state.fontSize = 12;
    state.lineHeight = 1.6;
    state.letterSpacing = 0;
    state.boxHeight = 231;
    state.boxWidth = 100;
    state.offsetX = -1;
    state.padX = 16;
    state.padY = 4;
    state.borderWidth = 3;
    state.brTl = 10;
    state.brTr = 10;
    state.brBl = 10;
    state.brBr = 10;
    state.borderStyle = "solid";
    state.fontColor = "#111827";
    state.borderColor = "#4ade80";
    state.bgMode = "solid";
    state.boxBgColor = "#f3f4f6";
    state.solidHue = 210;
    state.solidSat = 14;
    state.solidLight = 96;
    state.solidAlpha = 100;
    state.gradAngle = 135;
    state.gradAlpha = 100;
    state.g1Hue = 210;
    state.g2Hue = 145;
    state.g1Sat = 30;
    state.g2Sat = 45;
    state.g1Light = 96;
    state.g2Light = 90;
    state.bgModesData = {
      solid: {
        boxBgColor: "#f3f4f6",
        solidHue: 210,
        solidSat: 14,
        solidLight: 96,
        solidAlpha: 100,
        bgImageUrl: "",
        bgImageOpacity: 100
      },
      linear: {
        gradAngle: 135,
        gradAlpha: 100,
        g1Hue: 210,
        g2Hue: 145,
        g1Sat: 30,
        g2Sat: 45,
        g1Light: 96,
        g2Light: 90
      },
      radial: {
        gradAngle: 180,
        gradAlpha: 100,
        g1Hue: 265,
        g2Hue: 195,
        g1Sat: 38,
        g2Sat: 52,
        g1Light: 96,
        g2Light: 88
      }
    };
    state.shadowX = 0;
    state.shadowY = 4;
    state.shadowBlur = 12;
    state.shadowSpread = 0;
    state.shadowColor = "#000000";
    state.shadowInset = false;
    state.textShadowX = 0;
    state.textShadowY = 0;
    state.textShadowBlur = 0;
    state.textShadowColor = "#000000";
    state.borderGradEnabled = false;
    state.borderGradColor1 = "#4ade80";
    state.borderGradColor2 = "#3b82f6";
    state.bdrAutoGradCSS = "";
    state.bgImageUrl = "";
    state.bgImageOpacity = 100;
    state.autoGradCSS = "";
    state.autoGradObj = null;
    state.bgEffect = "none";
    state.bgEffectSpeed = 2;
    state.bgEffectAngle = 90;
    state.bgEffectSize = 7;
    state.isRunning = true;
    state.fontWeight = "700";
    state.textAlign = "center";
    state.fontGradCSS = "";
    state.fontGradIdx = 0;
    state.hindiFontDesign = "normal";
    state.wordHighlightEnabled = false;
    state.highlightSpeed = 2;
    singleWordCursorIdx = 0;
    singleWordTimeAcc = 0;
    lastHlFrameTs = 0;
    state.highlightColor = "#facc15";
    state.wordHighlightSpan = 2;
    state.activeWordHighlightIdx = 0;
    state.framePreset = "default";
    state.textEffect = "scroll";
    state.fontFamily = "default";

    effectCharFloat = 0;
    effectPageIdx = 0;
    effectPageTimer = 0;
    effectPageFlipPhase = 0;
    lastAppliedDiaryEff = "";
    if (previewWrapper) {
      previewWrapper.style.background = "";
    }
    if (typeof resetBgEffectParticles === "function") {
      resetBgEffectParticles();
    }

    var allSliderMap = {
      "br-tl": ["brTlVal", 10], "bdr-tl-tab": ["bdrTlTabVal", 10],
      "br-tr": ["brTrVal", 10], "bdr-tr-tab": ["bdrTrTabVal", 10],
      "br-bl": ["brBlVal", 10], "bdr-bl-tab": ["bdrBlTabVal", 10],
      "br-br": ["brBrVal", 10], "bdr-br-tab": ["bdrBrTabVal", 10],
      "border-width": ["bwVal", 3], "bdr-w-tab": ["bdrWTabVal", 3],
      "bdr-round-tab": ["bdrRoundTabVal", 10],
      "font-size": ["fsVal", 12],
      "padding-x": ["padXVal", 16],
      "padding-y": ["padYVal", 4],
      "scroll-speed": ["speedVal", 7], "fc-scroll-speed": ["fcSpeedVal", 7], "hl-speed": ["hlSpeedVal", 2],
      "box-height": ["boxHeightVal", 231], "fc-box-height": ["fcBoxHeightVal", 231],
      "box-width": ["boxWidthVal", 100],
      "offset-x": ["offsetXVal", -1],
      "line-height": ["lineHeightVal", 1.6],
      "letter-spacing": ["letterSpacingVal", 0],
      "shadow-x": ["shXVal", 0],
      "shadow-y": ["shYVal", 4],
      "shadow-blur": ["shBlurVal", 12],
      "shadow-spread": ["shSpreadVal", 0],
      "text-shadow-x": ["tShXVal", 0],
      "text-shadow-y": ["tShYVal", 0],
      "text-shadow-blur": ["tShBlurVal", 0],
      "solid-hue": ["solidHueVal", 210],
      "solid-sat": ["solidSatVal", 14],
      "solid-light": ["solidLightVal", 96],
      "solid-alpha": ["solidAlphaVal", 100],
      "bg-img-opacity": ["bgImgOpacityVal", 100],
      "bg-effect-speed": ["bgEffectSpeedVal", 2],
      "bg-effect-angle": ["bgEffectAngleVal", 90],
      "bg-effect-size": ["bgEffectSizeVal", 7],
      "grad-angle": ["gradAngleVal", 135],
      "grad-alpha": ["gradAlphaVal", 100],
      "g1-hue": ["g1HueVal", 210],
      "g2-hue": ["g2HueVal", 145],
      "g1-sat": ["g1SatVal", 30],
      "g2-sat": ["g2SatVal", 45],
      "g1-light": ["g1LightVal", 96],
      "g2-light": ["g2LightVal", 90]
    };
    Object.keys(allSliderMap).forEach(function(k) {
      var el = document.getElementById(k);
      var lbl = document.getElementById(allSliderMap[k][0]);
      if (el) el.value = allSliderMap[k][1];
      if (lbl) lbl.textContent = allSliderMap[k][1];
    });

    if (typeof setSolidSliderLabels === "function") setSolidSliderLabels(false);

    if (frameSizeSelectEl) frameSizeSelectEl.value = "default";
    if (fontStyleDdEl) fontStyleDdEl.value = "default";
    if (textEffectSelectEl) textEffectSelectEl.value = "scroll";
    if (dirSelectEl) dirSelectEl.value = "up";
    if (alignSelectEl) alignSelectEl.value = "center";

    var efBtn = document.getElementById("bgEffectBtn");
    if (efBtn) efBtn.textContent = "None (Off)";

    var bgPick = document.getElementById("button-bg-color");
    if (bgPick) bgPick.value = "#f3f4f6";
    var fInp = document.getElementById("bg-image-file");
    if (fInp) fInp.value = "";

    var fcEl = document.getElementById("font-color");
    if (fcEl) fcEl.value = "#111827";
    var fdSel = document.getElementById("hindiFontDesignSelect");
    if (fdSel) fdSel.value = "normal";
    var tscEl = document.getElementById("text-shadow-color");
    if (tscEl) tscEl.value = "#000000";

    var bcEl = document.getElementById("border-color");
    if (bcEl) bcEl.value = "#4ade80";
    var bsEl = document.getElementById("border-style");
    if (bsEl) bsEl.value = "solid";
    var bGradChk = document.getElementById("border-grad-toggle");
    if (bGradChk) bGradChk.checked = false;
    var shColEl = document.getElementById("shadow-color");
    if (shColEl) shColEl.value = "#000000";
    var shInsEl = document.getElementById("shadow-inset");
    if (shInsEl) shInsEl.checked = false;

    var hlColEl = document.getElementById("scrollHighlightColor");
    if (hlColEl) hlColEl.value = "#facc15";
    var hlBtnEl = document.getElementById("scrollHighlightToggleBtn");
    var hlTxtEl = document.getElementById("scrollHighlightBtnText");
    if (hlTxtEl) hlTxtEl.textContent = "Highlight: Off";
    if (hlBtnEl) {
      hlBtnEl.style.background = "";
      hlBtnEl.style.color = "";
    }

    document.querySelectorAll(".bg-type-btn").forEach(function(b) {
      b.classList.toggle("active", b.getAttribute("data-bg") === "solid");
    });
    var solidDiv = document.getElementById("solidSliders");
    var gradDiv = document.getElementById("gradientSliders");
    if (solidDiv) solidDiv.style.display = "block";
    if (gradDiv) gradDiv.style.display = "none";

    if (runToggle) runToggle.checked = true;
    if (runLabel) runLabel.textContent = "Scroll: On";
    if (typeof syncPlayPauseUI === "function") syncPlayPauseUI();

    customRawHtmlActive = false;
    customRawHtmlString = "";
    customHtmlClearedEmpty = false;
    removeIframeById("customUserHtmlPreviewFrame");
    removeIframeById("codePreviewCustomIframe");
    updateScrollPreview(true);
    var cpResetTr = document.getElementById("codePreviewTrack");
    if (cpResetTr) cpResetTr.style.display = "block";
    var freshScrollHtml = "";
    try { freshScrollHtml = generateStandaloneLiveHtml(); } catch (e) { freshScrollHtml = ""; }
    if (htmlCodeBoxEl && freshScrollHtml) {
      htmlCodeBoxEl.value = freshScrollHtml;
    }
    if (isCodePreviewBoxActive && freshScrollHtml) {
      applyCodePreviewFromHtmlString(freshScrollHtml, true);
    }
    showToast("Scrolling Text Code Restored!");
  });

  // 3. HISTORY VAULT, 30-DAY RECOVERY TRASH & BACKUP/RESTORE
  function getHistory() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (e) { return []; }
  }
  function setHistory(arr) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(0, 200)));
  }
  function getTrash() {
    try {
      var arr = JSON.parse(localStorage.getItem(TRASH_KEY) || "[]");
      var cutoff = Date.now() - 30 * 24 * 60 * 60 * 1000;
      arr = arr.filter(function(item) { return (item.deletedAt || Date.now()) > cutoff; });
      return arr;
    } catch (e) { return []; }
  }
  function setTrash(arr) {
    localStorage.setItem(TRASH_KEY, JSON.stringify(arr.slice(0, 200)));
  }

  document.getElementById("save-button").addEventListener("click", function() {
    if (isHtmlCodeBoxActive && htmlCodeBoxEl) {
      var rawHtmlVal = (htmlCodeBoxEl.value || "").trim();
      if (!rawHtmlVal) {
        showToast("HTML code box is empty!", true);
        return;
      }
      var extractedTxt = extractTextFromHtmlCode(rawHtmlVal) || (state.text || "HTML Code Snippet");
      var listH = getHistory();
      listH.unshift({
        id: "st_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        text: extractedTxt.trim(),
        htmlCode: rawHtmlVal,
        settings: JSON.parse(JSON.stringify(state)),
        createdAt: new Date().toLocaleString()
      });
      setHistory(listH);
      renderHistory();
      showToast("HTML Code Saved to History!");
      return;
    }
    var txt = ((textInput && textInput.value) || state.text || "").trim();
    if (!txt) {
      showToast("Please enter some text first!", true);
      return;
    }
    var generatedHtml = "";
    try { generatedHtml = generateStandaloneLiveHtml(); } catch (e) { generatedHtml = ""; }
    var list = getHistory();
    list.unshift({
      id: "st_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      text: txt,
      htmlCode: generatedHtml,
      settings: JSON.parse(JSON.stringify(state)),
      createdAt: new Date().toLocaleString()
    });
    setHistory(list);
    renderHistory();
    showToast("Saved to Scrolling Text History!");
  });

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function highlightText(text, query) {
    var safe = escapeHtml(text);
    if (!query) return safe;
    var escQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp("(" + escQ + ")", "gi"), "<mark>$1</mark>");
  }

  function renderHistory() {
    var list = getHistory();
    var q = (document.getElementById("history-search").value || "").trim().toLowerCase();
    var filtered = q ? list.filter(function(it) {
      return (it.text || "").toLowerCase().includes(q) || (it.createdAt || "").toLowerCase().includes(q);
    }) : list;

    document.getElementById("history-count").textContent = "Total: " + list.length;
    var container = document.getElementById("history-list");
    if (!filtered.length) {
      container.innerHTML = '<p style="text-align:center; color:var(--muted); font-size:11.5px; padding:15px;">' + (q ? "No matching records found." : "History empty.") + '</p>';
      return;
    }

    container.innerHTML = filtered.map(function(item) {
      var previewLine = (item.text || "").replace(/\s+/g, " ").slice(0, 90);
      return '<div class="hist-item" data-id="' + item.id + '">' +
        '<div class="hist-text-line">' + highlightText(previewLine, q) + '</div>' +
        '<div class="hist-time-line"><i class="far fa-clock"></i> ' + highlightText(item.createdAt || "", q) + ' &bull; Dir: ' + ((item.settings && item.settings.direction) || "up").toUpperCase() + '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn act-load" data-id="' + item.id + '"><i class="fas fa-upload"></i> Load</button>' +
          '<button type="button" class="h-btn act-copy" data-id="' + item.id + '"><i class="fas fa-copy"></i> Copy</button>' +
          '<button type="button" class="h-btn act-dl" data-id="' + item.id + '"><i class="fas fa-download"></i> TXT</button>' +
          '<button type="button" class="h-btn del act-del" data-id="' + item.id + '"><i class="fas fa-trash"></i> Delete</button>' +
        '</div>' +
      '</div>';
    }).join("");

    container.querySelectorAll(".act-load").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var id = btn.getAttribute("data-id");
        var found = getHistory().find(function(x) { return x.id === id; });
        if (found) {
          textInput.value = found.text || "";
          if (found.settings) Object.assign(state, found.settings);
          state.text = found.text || "";
          updateScrollPreview(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
          showToast("Loaded into Scrolling Box!");
        }
      });
    });

    container.querySelectorAll(".act-copy").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var id = btn.getAttribute("data-id");
        var found = getHistory().find(function(x) { return x.id === id; });
        if (found) fallbackCopy(found.text || "");
      });
    });

    container.querySelectorAll(".act-dl").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var id = btn.getAttribute("data-id");
        var found = getHistory().find(function(x) { return x.id === id; });
        if (found) {
          var blob = new Blob([found.text || ""], { type: "text/plain;charset=utf-8" });
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "scrolling-text-" + Date.now() + ".txt";
          a.click();
          showToast("TXT Downloaded!");
        }
      });
    });

    container.querySelectorAll(".act-del").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.stopPropagation();
        var id = btn.getAttribute("data-id");
        var list = getHistory();
        var idx = list.findIndex(function(x) { return x.id === id; });
        if (idx > -1) {
          var removed = list.splice(idx, 1)[0];
          removed.deletedAt = Date.now();
          var trash = getTrash();
          trash.unshift(removed);
          setTrash(trash);
          setHistory(list);
          renderHistory();
          showToast("Moved to 30-Day Recovery Bin");
        }
      });
    });
  }

  document.getElementById("history-search").addEventListener("input", renderHistory);

  document.getElementById("delete-all-btn").addEventListener("click", function() {
    var list = getHistory();
    if (!list.length) {
      showToast("History is already empty!", true);
      return;
    }
    openConfirm("Delete All History?", "All saved text items will be moved to the 30-day Recovery Bin.", function() {
      var trash = getTrash();
      var now = Date.now();
      list.forEach(function(item) {
        item.deletedAt = now;
        trash.unshift(item);
      });
      setTrash(trash);
      setHistory([]);
      renderHistory();
      showToast("All Items Moved to Recovery Bin");
    });
  });

  // Recovery Modal
  var recMarkMode = false;
  var recSelectedIds = new Set();

  function openRecoveryModal() {
    var subView = document.getElementById("subPageView");
    subView.style.display = "flex";
    document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Trash Bin (30 Days)';
    recMarkMode = false;
    recSelectedIds.clear();
    renderRecoverySubpage();
  }

  function renderRecoverySubpage() {
    var actionsEl = document.getElementById("subPageActionButtons");
    actionsEl.className = "israr-lab-recovery-actions";
    actionsEl.innerHTML =
      '<button type="button" class="sec-btn" id="recBackBtn"><i class="fas fa-arrow-left"></i> Back</button>' +
      '<button type="button" class="sec-btn" id="recMarkBtn"><i class="fas fa-check-circle"></i> ' + (recMarkMode ? "Unmark" : "Mark") + '</button>' +
      '<button type="button" class="sec-btn danger" id="recDelAllBtn"><i class="fas fa-trash"></i> All Delete</button>' +
      '<button type="button" class="main-btn" id="recRestoreBtn" style="height:34px;font-size:10.5px;"><i class="fas fa-undo"></i> Restore</button>';

    document.getElementById("recBackBtn").addEventListener("click", function() {
      document.getElementById("subPageView").style.display = "none";
    });
    document.getElementById("recMarkBtn").addEventListener("click", function() {
      recMarkMode = !recMarkMode;
      recSelectedIds.clear();
      renderRecoverySubpage();
    });
    document.getElementById("recDelAllBtn").addEventListener("click", function() {
      var trash = getTrash();
      if (!trash.length) return showToast("Trash is empty", true);
      openConfirm("Permanently Delete?", recSelectedIds.size ? "Delete selected items forever?" : "Empty entire trash forever?", function() {
        if (recSelectedIds.size) {
          setTrash(trash.filter(function(x) { return !recSelectedIds.has(x.id); }));
          recSelectedIds.clear();
        } else {
          setTrash([]);
        }
        renderRecoverySubpage();
        showToast("Deleted Permanently");
      });
    });
    document.getElementById("recRestoreBtn").addEventListener("click", function() {
      var trash = getTrash();
      if (!trash.length) return showToast("Nothing to restore", true);
      var hist = getHistory();
      if (recSelectedIds.size) {
        var toRestore = trash.filter(function(x) { return recSelectedIds.has(x.id); });
        toRestore.forEach(function(x) { delete x.deletedAt; hist.unshift(x); });
        setTrash(trash.filter(function(x) { return !recSelectedIds.has(x.id); }));
        recSelectedIds.clear();
      } else {
        trash.forEach(function(x) { delete x.deletedAt; hist.unshift(x); });
        setTrash([]);
      }
      setHistory(hist);
      renderHistory();
      renderRecoverySubpage();
      showToast("Restored to History!");
    });

    var body = document.getElementById("subPageContentBody");
    var trash = getTrash();
    if (!trash.length) {
      body.innerHTML = '<div class="box" style="text-align:center;padding:30px;color:var(--muted);">Recovery Trash Bin is empty.</div>';
      return;
    }
    body.innerHTML = '<div class="history-list-box ' + (recMarkMode ? "rec-mark-active" : "") + '">' +
      trash.map(function(item) {
        var sel = recSelectedIds.has(item.id) ? "recovery-selected" : "";
        return '<div class="hist-item recovery-item ' + sel + '" data-id="' + item.id + '">' +
          '<div style="display:flex;align-items:center;gap:8px;">' +
            '<span class="rec-tick-wrap"><span class="rec-dot-circle">&#10003;</span></span>' +
            '<div style="flex:1;min-width:0;">' +
              '<div class="hist-text-line">' + escapeHtml((item.text || "").slice(0, 90)) + '</div>' +
              '<div class="hist-time-line">Deleted: ' + new Date(item.deletedAt || Date.now()).toLocaleString() + '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("") +
    '</div>';

    body.querySelectorAll(".recovery-item").forEach(function(row) {
      row.addEventListener("click", function() {
        var id = row.getAttribute("data-id");
        if (!recMarkMode) {
          recMarkMode = true;
        }
        if (recSelectedIds.has(id)) recSelectedIds.delete(id);
        else recSelectedIds.add(id);
        renderRecoverySubpage();
      });
    });
  }

  document.getElementById("recoveryModalBtn").addEventListener("click", openRecoveryModal);

  // Backup & Restore Modal
  function openBackupModal() {
    var subView = document.getElementById("subPageView");
    subView.style.display = "flex";
    document.getElementById("subPageTitle").innerHTML = '<i class="fas fa-database"></i> Backup &amp; Restore';
    var actionsEl = document.getElementById("subPageActionButtons");
    actionsEl.className = "sec-actions";
    actionsEl.innerHTML = '<button type="button" class="sec-btn" id="bkBackBtn" style="padding:0 14px;"><i class="fas fa-arrow-left"></i> Back</button>';
    document.getElementById("bkBackBtn").addEventListener("click", function() {
      subView.style.display = "none";
    });

    var body = document.getElementById("subPageContentBody");
    body.innerHTML =
      '<div class="box" style="margin-bottom:12px;">' +
        '<label for="bkFileName">Backup File Name (.json)</label>' +
        '<input type="text" id="bkFileName" value="scrolling-text-history-backup" style="margin-bottom:10px;" />' +
        '<button type="button" class="main-btn" id="downloadBackupBtn"><i class="fas fa-download"></i> Download JSON Backup</button>' +
      '</div>' +
      '<div class="box">' +
        '<label for="restoreFileInput">Restore from JSON Backup File</label>' +
        '<input type="file" id="restoreFileInput" accept=".json,application/json" style="margin-bottom:10px;padding:8px;border:1px solid var(--border);border-radius:8px;width:100%;" />' +
        '<button type="button" class="sec-btn" id="restoreBackupBtn" style="height:36px;"><i class="fas fa-upload"></i> Restore Backup Now</button>' +
      '</div>';

    document.getElementById("downloadBackupBtn").addEventListener("click", function() {
      var fname = (document.getElementById("bkFileName").value || "scrolling-text-backup").trim().replace(/\.json$/i, "");
      var payload = {
        app: "Israr Tool Zone Scrolling Text Generator PRO",
        exportedAt: new Date().toISOString(),
        history: getHistory()
      };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = fname + ".json";
      a.click();
      showToast("JSON Backup Downloaded!");
    });

    document.getElementById("restoreBackupBtn").addEventListener("click", function() {
      var fileInput = document.getElementById("restoreFileInput");
      if (!fileInput.files || !fileInput.files[0]) {
        return showToast("Select a .json backup file first!", true);
      }
      var reader = new FileReader();
      reader.onload = function(ev) {
        try {
          var parsed = JSON.parse(ev.target.result);
          var items = Array.isArray(parsed) ? parsed : (parsed.history || []);
          if (!Array.isArray(items)) throw new Error("Invalid format");
          var current = getHistory();
          setHistory(items.concat(current));
          renderHistory();
          showToast("Restored " + items.length + " items!");
        } catch (err) {
          showToast("Invalid Backup JSON File!", true);
        }
      };
      reader.readAsText(fileInput.files[0]);
    });
  }

  document.getElementById("backupModalBtn").addEventListener("click", openBackupModal);

  // 4. 5-Language Full Article Dropdown Switcher
  var ARTICLE_TRANSLATIONS = {"roman": {"title": "Israr Tool Zone Scrolling Text Generator – Aaj Mai paak hun. Guide", "dir": "ltr", "html": "<p>Aaj ke modern web design, blogger templates aur interactive landing pages mein ek attractive aur responsive button user clicks aur engagement badhane ke liye sabse zaroori element hota hai. Agar aapko har baar CSS properties likhne mein waqt lagta hai ya corner radius aur shadow ke numbers set karne mein dikkat aati hai, to yeh tool aapka kaam behad aasaan bana deta hai. Is mushkil ko jad se khatam karne ke liye <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> aur Israr Tool Zone par <strong>Stylish Button Generator PRO</strong> ko ek 100% free, fast aur client-side browser CSS button maker ke roop mein taiyaar kiya gaya hai. Yahaan aap <strong>Button Make</strong>, <strong>Color Make</strong> aur <strong>Shadow Make</strong> teeno tabs se live preview ke saath clean CSS code bana sakte hain.</p>\n<img alt=\"Israr Tool Zone Scrolling Text Generator\" title=\"Israr Tool Zone Scrolling Text Generator\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLpQyfiGOF6Ouxd_6L8Sh4_LR9OkRxwdP8M6aGc1tQzCCE1NoZg0kuHxcsbnAfJK37Nro1RC30J0airDxbz2tGbvYFW0I6If-JFIvg8wCXx8Se51xL5wxxG2c-BDsvkkmuuBNSFceTOHS6QX8UNc3HO6pGGhmMShvW0BC8_wPrpM_2iMEV19qQcBoUrj4/s1672/109029.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />\n<h3>1. Stylish Button Generator PRO Kya Hai aur Button Make / Color Make / Shadow Make Kaise Kaam Karte Hain?</h3>\n<hr />\n<p>Traditional button makers mein aksar sirf ek hi radius ya limited colors milte hain. Lekin hamara yeh advanced <strong>Stylish Button Generator PRO</strong> aapko <strong>Button Make</strong> (4-corner border radius, border width, border style, font size, padding aur font/border colors), <strong>Color Make</strong> (Solid HSL ya Linear/Radial gradient sliders) aur <strong>Shadow Make</strong> (Offset X, Offset Y, Blur, Spread, Shadow Color aur Inset) ki poori azaadi deta hai. Banking lookups ke liye <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a> bhi check kar sakte hain.</p>\n<p>Jaise hi aap kisi slider ko move karte hain ya color/style badalte hain, to oopar wala preview button aur neeche wala generated CSS code dono turant live update hote hain.</p>\n<p>Workflow 1.1 ke mutabik pehle Button Make mein corners aur size set karein, phir Color Make mein solid ya gradient chunein, aur Shadow Make se depth dekar Copy Code ya Save to History dabayein.</p>\n<p>Workflow 1.2 ke mutabik kyunki poora CSS generation aapke browser mein local taur par chalta hai, isliye aap unlimited buttons bana sakte hain aur kisi server dependency ki zaroorat nahi hoti.</p>\n<ul>\n<li><strong>3 Builder Tabs (Button Make / Color Make / Shadow Make):</strong> Shape, gradient/solid color aur box-shadow ke liye alag-alag clean panels.</li>\n<li><strong>4-Corner Independent Border Radius:</strong> Top-left, top-right, bottom-left aur bottom-right ko alag-alag set karein.</li>\n<li><strong>Live :hover CSS Included:</strong> Generated CSS mein <code>.stylish-button</code> ke saath <code>.stylish-button:hover</code> rule bhi aata hai.</li>\n<li><strong>Checklist 1.1:</strong> Apne blog ya site ke background ke mutabik font color aur border color ka contrast saaf rakhein.</li>\n<li><strong>Checklist 1.2:</strong> Apne pasandida button CSS ko Save to History button se history mein store karein.</li>\n</ul>\n<blockquote><strong>Core Advantage:</strong> Bina kisi manual code likhne ki lambi mehnat ke seconds mein stylish aur responsive CSS button code taiyaar karein.</blockquote>\n<h3>2. Header Bar, Animated Squares, Three-Line Menu aur Char VIP Buttons</h3>\n<hr />\n<p>Tool ka sabse oopari hissa ek modern header bar ke saath banaya gaya hai jisme halki floating square animation chalti rehti hai. Iske beech mein saaf-suthra title <strong>Israr Tool Zone Scrolling Text Generator</strong> dikhta hai aur uske bilkul neeche ek chhote font mein single-line subtitle rakhi gayi hai. Yeh subtitle is tarah design ki gayi hai ki chhoti mobile screen par bhi yeh ek hi line mein rehti hai aur doosri line mein toot kar neeche nahi aati.</p>\n<p>Header ke left side mein three-line menu toggle button diya gaya hai. Is par tap karte hi ek smooth slide-out drawer khulta hai jisme Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> ke clean SVG social icons milte hain. Header ke neeche char main action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> aur <strong>Backup</strong> — ek tap mein kaam karte hain.</p>\n<p>Workflow 2.1 ke mutabik jab aap Theme button par click karte hain to 30 alag-alag color palettes cycle hote hain aur sabhi buttons ki outline current theme ke border color se automatically match hoti hai. Isi tarah Dark Mode button poore interface ko dark aur light mode ke beech switch karta hai.</p>\n<p>Workflow 2.2 ke mutabik mobile ya browser ka back button dabane par agar menu drawer ya Recovery/Backup page khula ho to tool aapko seedha home screen par wapas le aata hai. Isse navigation smooth rehta hai aur aapka kaam beech mein nahi rukta.</p>\n<ul>\n<li><strong>Single-Line Subtitle Discipline:</strong> Compact typography aur overflow control ki wajah se header ka subtitle hamesha ek single clean line mein rehta hai.</li>\n<li><strong>30 VIP Themes + Theme-Matched Outlines:</strong> Har theme ke saath buttons aur cards ki outline current theme ke rang mein dikhti hai.</li>\n<li><strong>Instant Drawer &amp; Action Bar:</strong> Three-line drawer menu aur header ke neeche lage char VIP buttons bina kisi lag ke turant khulte hain.</li>\n<li><strong>Checklist 2.1:</strong> Din ki roshni mein kaam karne ke liye Dark Mode Off karein taaki high-contrast Light Mode active ho jaaye.</li>\n<li><strong>Checklist 2.2:</strong> Three-line drawer menu se aap seedha Scrolling Text History, Recovery Trash Bin ya Backup Manager par jump kar sakte hain.</li>\n</ul>\n<blockquote><strong>UI Tip:</strong> Raat mein design karte waqt Dark Mode On rakhein aur Theme (1/30) button se apni pasandida accent theme chunein.</blockquote>\n<h3>3. Gradients, Box-Shadow Tuning aur Instant Copy / Save Controls</h3>\n<hr />\n<p><strong>Color Make</strong> tab mein aap Solid, Linear aur Radial background modes ke beech switch kar sakte hain, jabki <strong>Shadow Make</strong> tab mein X/Y offset, blur, spread aur inset option se button ko depth de sakte hain. Passwords banane ke liye <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> aur conversions ke liye <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> bhi dekh sakte hain.</p>\n<p>CSS box ke neeche <strong>Copy Code</strong> aur <strong>Save to History</strong> buttons diye gaye hain. Copy Code dabate hi CSS clipboard par copy hoti hai aur Save to History se CSS code history mein save ho jaata hai.</p>\n<p>Workflow 3.1 ke mutabik jab aap Linear ya Radial tab chunte hain to angle aur Color 1 / Color 2 sliders se smooth gradient banta hai.</p>\n<p>Workflow 3.2 ke mutabik kisi bhi button style ko final karne ke baad Save to History dabayein taaki baad mein aap use dobara download ya share kar sakein.</p>\n<ul>\n<li><strong>Solid, Linear &amp; Radial Modes:</strong> HSL sliders ke saath smooth solid aur gradient button backgrounds banayein.</li>\n<li><strong>Full Box-Shadow Control:</strong> X, Y, Blur, Spread, Color aur Inset toggle se clean depth set karein.</li>\n<li><strong>Copy Code &amp; Save to History:</strong> Ek click mein code copy aur history save karein.</li>\n<li><strong>Checklist 3.1:</strong> Sliders badalte waqt preview button aur CSS box dono ko check karein.</li>\n<li><strong>Checklist 3.2:</strong> Zaroori button CSS ko history mein save karein taaki project mein aasaani se mile.</li>\n</ul>\n<blockquote><strong>Best Practice:</strong> Har button par halka hover lift aur clear border/contrast rakhein taaki users ko click karne ka clear signal mile.</blockquote>\n<h3>4. Scrolling Text History, Highlight Search, 30-Day Recovery aur Custom Backup</h3>\n<hr />\n<p>Neeche <strong>Scrolling Text History</strong> box mein aapke saved CSS items (200 latest entries tak) dikhte hain. Har card par <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> aur <strong>Delete</strong> buttons milte hain. Word count ke liye <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi explore kar sakte hain.</p>\n<p>History box ke oopar ek bada search bar aur uske bagal mein barabar height ka <strong>All Delete</strong> button diya gaya hai. Delete kiye gaye saare records <strong>Recovery Manager</strong> mein chale jaate hain jahan woh <strong>30 dino</strong> tak surakshit rehte hain. Recovery screen par ek hi line mein char barabar size ke buttons — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> aur <strong>Restore</strong> — milte hain.</p>\n<p>Workflow 4.1 ke mutabik jab aap All Delete par click karte hain to aapki current theme ke colors se milta-julta ek custom confirmation popup khulta hai jisme OK dabane par records safely delete hote hain.</p>\n<p>Workflow 4.2 ke mutabik Backup Manager mein ek <strong>Backup File Name (.json)</strong> box diya gaya hai jisme default naam pehle se likha rehta hai — aap chaahein to apna koi bhi custom naam likh kar sirf apne Scrolling Text History box ka JSON backup save aur restore kar sakte hain.</p>\n<ul>\n<li><strong>Smart Green Search Highlight:</strong> History search karte waqt har milta-julta keyword green highlight badge ke saath turant dikhta hai.</li>\n<li><strong>4-Button Recovery Control:</strong> Ek hi row mein Back, Mark (gol tick <code>●</code> ke saath), All Delete (themed popup) aur Restore buttons milte hain.</li>\n<li><strong>Custom Filename JSON Backup:</strong> Apni marzi ka file name dekar sirf Scrolling Text History records ka clean JSON backup export aur import karein.</li>\n<li><strong>Checklist 4.1:</strong> Zaroori button CSS history ka JSON backup apne custom file name se download karke surakshit rakhein.</li>\n<li><strong>Checklist 4.2:</strong> Galti se delete huye items ko 30 dino ke andar Recovery Manager se single ya bulk Restore karein.</li>\n</ul>\n<blockquote><strong>Data Safety Rule:</strong> Kyunki history browser ke localStorage mein save hoti hai, isliye browser data clear karne se pehle Backup button se apni JSON file zaroor save karein.</blockquote>\n<h3>5. Related Tools Cards, Social Icons, Footer aur Zero Right-Side Drift</h3>\n<hr />\n<p>History box ke neeche <strong>Explore More Free Tools</strong> section diya gaya hai jisme Israr Tool Zone ke doosre free web utilities ke interactive cards dikhte hain. Yahaan search bar, recent search suggestions popup, sorting buttons (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) aur pagination buttons diye gaye hain.</p>\n<p>Page ke sabse neeche ek rounded-corner full-width responsive footer lagaya gaya hai jisme Facebook, Telegram, Instagram, YouTube aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> ke SVG social icons aur policy links maujood hain. Poori layout mein <code>box-sizing: border-box</code>, <code>min-width: 0</code> aur <code>overflow-x: hidden</code> lagaya gaya hai taaki mobile ya desktop par page kabhi right side ki taraf na bhage.</p>\n<p>Workflow 5.1 ke mutabik Related Tools search box mein kisi bhi tool ka naam likhkar aap turant cards filter kar sakte hain aur Activity tab mein apni recent tool activity bhi dekh sakte hain.</p>\n<p>Workflow 5.2 ke mutabik drawer menu aur footer dono mein ek jaise SVG social buttons aur high-contrast text styling rakhi gayi hai jisse Light Mode aur Dark Mode dono mein copyright aur credit lines saaf padhi ja sakti hain.</p>\n<ul>\n<li><strong>Live Related Tools Hub:</strong> Search, sort tabs aur pagination ke saath saare companion tools ek hi card grid mein milte hain.</li>\n<li><strong>Consistent SVG Social Icons:</strong> Header menu drawer aur footer dono mein clean vector SVG social buttons diye gaye hain.</li>\n<li><strong>Locked Responsive Alignment:</strong> Lambe text ke bawajood screen horizontal scroll ya right-side drift nahi karti.</li>\n<li><strong>Checklist 5.1:</strong> Mobile view mein har button grid, slider card aur panel viewport width ke andar center aligned rehta hai.</li>\n<li><strong>Checklist 5.2:</strong> Naye web tools aur updates paane ke liye footer social icons ke zariye official channels se judein.</li>\n</ul>\n<blockquote><strong>Mobile Experience:</strong> Responsive CSS guards aur touch-friendly button grids ki wajah se chhoti se chhoti smartphone screen par bhi poora tool seedha aur clean dikhta hai.</blockquote>\n<h3>6. 5-Language Instant Article Switcher aur Final Conclusion</h3>\n<hr />\n<p>Is user guide ke bilkul oopar ek custom <strong>Language</strong> dropdown diya gaya hai jisme 5 bhashaon ka option milta hai: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> aur <strong>Urdu</strong>. Jaise hi aap dropdown kholkar koi doosri bhasha chunte hain, bina page reload kiye poora guide turant usi bhasha mein badal jaata hai aur Urdu chunte hi text direction automatically RTL set ho jaati hai.</p>\n<p>Yeh tool Blogger par direct standalone HTML mode mein poori tarah compatible hai aur Blogger ke default header, sidebar aur footer ko chhupakar ek clean full-screen web app ki tarah chalta hai, jisse har device par zero lag aur instant button response milta hai.</p>\n<p>Workflow 6.1 ke mutabik aap apni website ya blog ke visitors ko jis bhasha mein guide padhana chahein, woh dropdown se ek click mein chun sakte hain aur poora 2,500+ word guide bina kisi section ke kam huye turant usi bhasha mein update ho jaata hai.</p>\n<p>Workflow 6.2 ke mutabik ant mein <strong>Israr Tool Zone Scrolling Text Generator</strong> har designer, developer aur blogger ke liye ek bharosemand CSS button tool hai. Apne buttons banayein aur <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> par aur tools dekhein.</p>\n<ul>\n<li><strong>Instant 5-Language Translation:</strong> Roman, Roman Hindi, Only Hindi, English aur Urdu ke beech ek tap mein turant switch karein.</li>\n<li><strong>Standalone Full-Screen Blogger Compatibility:</strong> Blogger theme ke unwanted elements ko hide karke pure app-like experience deta hai.</li>\n<li><strong>All-in-One Button CSS Suite:</strong> Button Make, Color Make, Shadow Make, 200-item history, 30-day recovery aur custom JSON backup ek hi file mein.</li>\n<li><strong>Checklist 6.1:</strong> Har naye button CSS ko live preview mein check karke Copy Code karein.</li>\n<li><strong>Checklist 6.2:</strong> Zaroori button CSS history ka JSON backup custom file name se download karke safe rakhein.</li>\n</ul>\n<blockquote><strong>Final Note:</strong> Hamesha clean contrast aur smooth styling ke saath button CSS banayein aur apni history ka JSON backup safe rakhein.</blockquote>"}, "roman_hi": {"title": "Israr Tool Zone Scrolling Text Generator – आज मैं पाक हूं। Guide", "dir": "ltr", "html": "<p>आज के मॉडर्न वेब डिजाइन, ब्लॉगर टेम्पलेट्स और इंटरैक्टिव लैंडिंग पेजेज मैं एक अट्रैक्टिव और रिस्पॉन्सिव बटन यूजर क्लिक्स और एंगेजमेंट बढ़ाने के liye सबसे जरूरी एलिमेंट hota है. अगर आपको हर बार CSS properties likhne मैं वक्त lagta है या कॉर्नर रेडियस और शैडो के numbers set karne मैं dikkat aati है, तो यह टूल आपका काम behad आसान bana deta है. Is mushkil को jad से khatam karne के liye <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr टूल Zone पर <strong>Stylish बटन Generator PRO</strong> को एक 100% फ्री, फास्ट और client-side ब्राउज़र CSS बटन maker के roop मैं taiyaar kiya gaya है. Yahaan आप <strong>बटन Make</strong>, <strong>Color Make</strong> और <strong>Shadow Make</strong> teeno tabs से लाइव प्रीव्यू के साथ क्लीन CSS कोड bana sakte हैं.</p>\n<img alt=\"Israr Tool Zone Scrolling Text Generator\" title=\"Israr Tool Zone Scrolling Text Generator\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLpQyfiGOF6Ouxd_6L8Sh4_LR9OkRxwdP8M6aGc1tQzCCE1NoZg0kuHxcsbnAfJK37Nro1RC30J0airDxbz2tGbvYFW0I6If-JFIvg8wCXx8Se51xL5wxxG2c-BDsvkkmuuBNSFceTOHS6QX8UNc3HO6pGGhmMShvW0BC8_wPrpM_2iMEV19qQcBoUrj4/s1672/109029.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />\n<h3>1. Stylish बटन Generator PRO Kya Hai और बटन Make / Color Make / Shadow Make Kaise Kaam Karte Hain?</h3>\n<hr />\n<p>Traditional बटन makers मैं aksar sirf एक hi रेडियस या limited colors milte हैं. Lekin hamara यह advanced <strong>Stylish बटन Generator PRO</strong> आपको <strong>बटन Make</strong> (4-कॉर्नर border रेडियस, border width, border style, font size, padding और font/border colors), <strong>Color Make</strong> (Solid HSL या Linear/Radial gradient sliders) और <strong>Shadow Make</strong> (Offset X, Offset Y, Blur, Spread, Shadow Color और Inset) की poori azaadi deta है. Banking lookups के liye <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC कोड Finder PRO</a> bhi check kar sakte हैं.</p>\n<p>Jaise hi आप kisi slider को move karte हैं या color/style badalte हैं, तो oopar wala प्रीव्यू बटन और neeche wala generated CSS कोड dono turant लाइव update hote हैं.</p>\n<p>Workflow 1.1 के mutabik pehle बटन Make मैं corners और size set करें, phir Color Make मैं solid या gradient चुनें, और Shadow Make से depth dekar Copy कोड या Save तो हिस्ट्री दबाएं.</p>\n<p>Workflow 1.2 के mutabik kyunki poora CSS generation aapke ब्राउज़र मैं local taur पर chalta है, isliye आप unlimited बटन bana sakte हैं और kisi server dependency की zaroorat नहीं hoti.</p>\n<ul>\n<li><strong>3 Builder Tabs (बटन Make / Color Make / Shadow Make):</strong> Shape, gradient/solid color और box-शैडो के liye alag-alag क्लीन panels.</li>\n<li><strong>4-Corner Independent Border Radius:</strong> Top-left, top-right, bottom-left और bottom-right को alag-alag set करें.</li>\n<li><strong>Live :hover CSS Included:</strong> Generated CSS मैं <code>.stylish-बटन</code> के साथ <code>.stylish-बटन:hover</code> rule bhi aata है.</li>\n<li><strong>Checklist 1.1:</strong> Apne blog या site के background के mutabik font color और border color का contrast saaf rakhein.</li>\n<li><strong>Checklist 1.2:</strong> Apne pasandida बटन CSS को Save तो हिस्ट्री बटन से हिस्ट्री मैं store करें.</li>\n</ul>\n<blockquote><strong>Core Advantage:</strong> Bina kisi manual कोड likhne की lambi mehnat के seconds मैं stylish और रिस्पॉन्सिव CSS बटन कोड taiyaar करें.</blockquote>\n<h3>2. Header Bar, Animated Squares, Three-Line Menu और Char VIP बटन</h3>\n<hr />\n<p>टूल का सबसे oopari hissa एक मॉडर्न header bar के साथ banaya gaya है jisme halki floating square animation chalti rehti है. Iske beech मैं saaf-suthra title <strong>Israr टूल Zone Scrolling Text Generator</strong> dikhta है और uske bilkul neeche एक chhote font मैं single-line subtitle rakhi gayi है. यह subtitle is tarah डिजाइन की gayi है की chhoti mobile screen पर bhi यह एक hi line मैं rehti है और doosri line मैं toot kar neeche नहीं aati.</p>\n<p>Header के left side मैं three-line menu toggle बटन diya gaya है. Is पर tap karte hi एक smooth slide-out drawer khulta है jisme Home, Generated हिस्ट्री Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG social icons milte हैं. Header के neeche char main action बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक tap मैं काम karte हैं.</p>\n<p>Workflow 2.1 के mutabik jab आप Theme बटन पर click karte हैं तो 30 alag-alag color palettes cycle hote हैं और sabhi बटन की outline current theme के border color से automatically match hoti है. Isi tarah Dark Mode बटन poore interface को dark और light mode के beech switch karta है.</p>\n<p>Workflow 2.2 के mutabik mobile या ब्राउज़र का back बटन dabane पर अगर menu drawer या Recovery/Backup page khula ho तो टूल आपको seedha home screen पर wapas le aata है. Isse navigation smooth rehta है और आपका काम beech मैं नहीं rukta.</p>\n<ul>\n<li><strong>Single-Line Subtitle Discipline:</strong> Compact typography और overflow control की wajah से header का subtitle hamesha एक single क्लीन line मैं rehta है.</li>\n<li><strong>30 VIP Themes + Theme-Matched Outlines:</strong> Har theme के साथ बटन और cards की outline current theme के rang मैं dikhti है.</li>\n<li><strong>Instant Drawer &amp; Action Bar:</strong> Three-line drawer menu और header के neeche lage char VIP बटन bina kisi lag के turant khulte हैं.</li>\n<li><strong>Checklist 2.1:</strong> Din की roshni मैं काम karne के liye Dark Mode Off करें taaki high-contrast Light Mode active ho jaaye.</li>\n<li><strong>Checklist 2.2:</strong> Three-line drawer menu से आप seedha Scrolling Text हिस्ट्री, Recovery Trash Bin या Backup Manager पर jump kar sakte हैं.</li>\n</ul>\n<blockquote><strong>UI Tip:</strong> Raat मैं डिजाइन karte वक्त Dark Mode On rakhein और Theme (1/30) बटन से अपनी pasandida accent theme चुनें.</blockquote>\n<h3>3. Gradients, Box-Shadow Tuning और Instant Copy / Save Controls</h3>\n<hr />\n<p><strong>Color Make</strong> tab मैं आप Solid, Linear और Radial background modes के beech switch kar sakte हैं, jabki <strong>Shadow Make</strong> tab मैं X/Y offset, blur, spread और inset option से बटन को depth de sakte हैं. Passwords banane के liye <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> और conversions के liye <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> bhi dekh sakte हैं.</p>\n<p>CSS box के neeche <strong>Copy कोड</strong> और <strong>Save तो हिस्ट्री</strong> बटन diye gaye हैं. Copy कोड dabate hi CSS clipboard पर copy hoti है और Save तो हिस्ट्री से CSS कोड हिस्ट्री मैं save ho jaata है.</p>\n<p>Workflow 3.1 के mutabik jab आप Linear या Radial tab chunte हैं तो angle और Color 1 / Color 2 sliders से smooth gradient banta है.</p>\n<p>Workflow 3.2 के mutabik kisi bhi बटन style को final karne के baad Save तो हिस्ट्री दबाएं taaki baad मैं आप use dobara download या share kar sakein.</p>\n<ul>\n<li><strong>Solid, Linear &amp; Radial Modes:</strong> HSL sliders के साथ smooth solid और gradient बटन backgrounds बनाएं.</li>\n<li><strong>Full Box-Shadow Control:</strong> X, Y, Blur, Spread, Color और Inset toggle से क्लीन depth set करें.</li>\n<li><strong>Copy कोड &amp; Save तो हिस्ट्री:</strong> एक click मैं कोड copy और हिस्ट्री save करें.</li>\n<li><strong>Checklist 3.1:</strong> Sliders badalte वक्त प्रीव्यू बटन और CSS box dono को check करें.</li>\n<li><strong>Checklist 3.2:</strong> Zaroori बटन CSS को हिस्ट्री मैं save करें taaki project मैं aasaani से mile.</li>\n</ul>\n<blockquote><strong>Best Practice:</strong> Har बटन पर halka hover lift और clear border/contrast rakhein taaki users को click karne का clear signal mile.</blockquote>\n<h3>4. Scrolling Text हिस्ट्री, Highlight Search, 30-Day Recovery और Custom Backup</h3>\n<hr />\n<p>Neeche <strong>Scrolling Text हिस्ट्री</strong> box मैं aapke saved CSS items (200 latest entries tak) dikhte हैं. Har card पर <strong>Copy</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन milte हैं. Word count के liye <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> bhi explore kar sakte हैं.</p>\n<p>हिस्ट्री box के oopar एक bada search bar और uske bagal मैं barabar height का <strong>All Delete</strong> बटन diya gaya है. Delete kiye gaye saare records <strong>Recovery Manager</strong> मैं chale jaate हैं jahan वो <strong>30 dino</strong> tak surakshit rehte हैं. Recovery screen पर एक hi line मैं char barabar size के बटन — <strong>Back</strong>, <strong>Mark</strong>, <strong>All Delete</strong> और <strong>Restore</strong> — milte हैं.</p>\n<p>Workflow 4.1 के mutabik jab आप All Delete पर click karte हैं तो aapki current theme के colors से milta-julta एक custom confirmation popup khulta है jisme OK dabane पर records safely delete hote हैं.</p>\n<p>Workflow 4.2 के mutabik Backup Manager मैं एक <strong>Backup File Name (.json)</strong> box diya gaya है jisme default naam pehle से likha rehta है — आप chaahein तो apna koi bhi custom naam likh kar sirf अपने Scrolling Text हिस्ट्री box का JSON backup save और restore kar sakte हैं.</p>\n<ul>\n<li><strong>Smart Green Search Highlight:</strong> हिस्ट्री search karte वक्त हर milta-julta keyword green highlight badge के साथ turant dikhta है.</li>\n<li><strong>4-बटन Recovery Control:</strong> एक hi row मैं Back, Mark (gol tick <code>●</code> के साथ), All Delete (themed popup) और Restore बटन milte हैं.</li>\n<li><strong>Custom Filename JSON Backup:</strong> Apni marzi का file name dekar sirf Scrolling Text हिस्ट्री records का क्लीन JSON backup export और import करें.</li>\n<li><strong>Checklist 4.1:</strong> Zaroori बटन CSS हिस्ट्री का JSON backup अपने custom file name से download karke surakshit rakhein.</li>\n<li><strong>Checklist 4.2:</strong> Galti से delete huye items को 30 dino के andar Recovery Manager से single या bulk Restore करें.</li>\n</ul>\n<blockquote><strong>Data Safety Rule:</strong> Kyunki हिस्ट्री ब्राउज़र के localStorage मैं save hoti है, isliye ब्राउज़र data clear karne से pehle Backup बटन से अपनी JSON file zaroor save करें.</blockquote>\n<h3>5. Related Tools Cards, Social Icons, Footer और Zero Right-Side Drift</h3>\n<hr />\n<p>हिस्ट्री box के neeche <strong>Explore More Free Tools</strong> section diya gaya है jisme Israr टूल Zone के doosre फ्री वेब utilities के इंटरैक्टिव cards dikhte हैं. Yahaan search bar, recent search suggestions popup, sorting बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और pagination बटन diye gaye हैं.</p>\n<p>Page के सबसे neeche एक rounded-कॉर्नर full-width रिस्पॉन्सिव footer lagaya gaya है jisme Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG social icons और policy links maujood हैं. Poori layout मैं <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> lagaya gaya है taaki mobile या desktop पर page kabhi right side की taraf na bhage.</p>\n<p>Workflow 5.1 के mutabik Related Tools search box मैं kisi bhi टूल का naam likhkar आप turant cards filter kar sakte हैं और Activity tab मैं अपनी recent टूल activity bhi dekh sakte हैं.</p>\n<p>Workflow 5.2 के mutabik drawer menu और footer dono मैं एक jaise SVG social बटन और high-contrast text styling rakhi gayi है jisse Light Mode और Dark Mode dono मैं copyright और credit lines saaf padhi ja sakti हैं.</p>\n<ul>\n<li><strong>Live Related Tools Hub:</strong> Search, sort tabs और pagination के साथ saare companion tools एक hi card grid मैं milte हैं.</li>\n<li><strong>Consistent SVG Social Icons:</strong> Header menu drawer और footer dono मैं क्लीन vector SVG social बटन diye gaye हैं.</li>\n<li><strong>Locked Responsive Alignment:</strong> Lambe text के bawajood screen horizontal scroll या right-side drift नहीं karti.</li>\n<li><strong>Checklist 5.1:</strong> Mobile view मैं हर बटन grid, slider card और panel viewport width के andar center aligned rehta है.</li>\n<li><strong>Checklist 5.2:</strong> Naye वेब tools और updates paane के liye footer social icons के zariye official channels से judein.</li>\n</ul>\n<blockquote><strong>Mobile Experience:</strong> Responsive CSS guards और touch-friendly बटन grids की wajah से chhoti से chhoti smartphone screen पर bhi poora टूल seedha और क्लीन dikhta है.</blockquote>\n<h3>6. 5-Language Instant Article Switcher और Final Conclusion</h3>\n<hr />\n<p>Is यूजर guide के bilkul oopar एक custom <strong>Language</strong> dropdown diya gaya है jisme 5 bhashaon का option milta है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>. Jaise hi आप dropdown kholkar koi doosri bhasha chunte हैं, bina page reload kiye poora guide turant usi bhasha मैं badal jaata है और Urdu chunte hi text direction automatically RTL set ho jaati है.</p>\n<p>यह टूल Blogger पर direct standalone HTML mode मैं poori tarah compatible है और Blogger के default header, sidebar और footer को chhupakar एक क्लीन full-screen वेब app की tarah chalta है, jisse हर device पर zero lag और instant बटन response milta है.</p>\n<p>Workflow 6.1 के mutabik आप अपनी website या blog के visitors को jis bhasha मैं guide padhana चाहें, वो dropdown से एक click मैं chun sakte हैं और poora 2,500+ word guide bina kisi section के kam huye turant usi bhasha मैं update ho jaata है.</p>\n<p>Workflow 6.2 के mutabik ant मैं <strong>Israr टूल Zone Scrolling Text Generator</strong> हर designer, developer और ब्लॉगर के liye एक bharosemand CSS बटन टूल है. Apne बटन बनाएं और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और tools देखें.</p>\n<ul>\n<li><strong>Instant 5-Language Translation:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के beech एक tap मैं turant switch करें.</li>\n<li><strong>Standalone Full-Screen Blogger Compatibility:</strong> Blogger theme के unwanted elements को hide karke pure app-like experience deta है.</li>\n<li><strong>All-in-One बटन CSS Suite:</strong> बटन Make, Color Make, Shadow Make, 200-item हिस्ट्री, 30-day recovery और custom JSON backup एक hi file मैं.</li>\n<li><strong>Checklist 6.1:</strong> Har naye बटन CSS को लाइव प्रीव्यू मैं check karke Copy कोड करें.</li>\n<li><strong>Checklist 6.2:</strong> Zaroori बटन CSS हिस्ट्री का JSON backup custom file name से download karke safe rakhein.</li>\n</ul>\n<blockquote><strong>Final Note:</strong> Hamesha क्लीन contrast और smooth styling के साथ बटन CSS बनाएं और अपनी हिस्ट्री का JSON backup safe rakhein.</blockquote>"}, "hindi": {"title": "इसरार टूल ज़ोन स्क्रोलिंग टेक्स्ट जनरेटर – आज मै पवित्र हूँ। मार्गदर्शिका", "dir": "ltr", "html": "<p>आज के मॉडर्न वेब डिजाइन, ब्लॉगर टेम्पलेट्स और इंटरैक्टिव लैंडिंग पेजेज मैं एक अट्रैक्टिव और रिस्पॉन्सिव बटन यूजर क्लिक्स और एंगेजमेंट बढ़ाने के लिए सबसे जरूरी एलिमेंट होता है. अगर आपको हर बार सीएसएस गुण लिखने मैं समय लगता है या कॉर्नर रेडियस और शैडो के संख्याएँ निर्धारित करने मैं समस्या आती है, तो यह टूल आपका काम अत्यंत सरल बना देता है. इस कठिनाई को जड़ से समाप्त करने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">टेक्नो इसरार</a> और इसरार टूल ज़ोन पर <strong>आकर्षक बटन जनरेटर प्रो</strong> को एक 100% फ्री, तीव्र और क्लाइंट-साइड ब्राउज़र सीएसएस बटन निर्माता के रूप मैं तैयार किया गया है. यहाँ आप <strong>बटन बनाना</strong>, <strong>रंग बनाना</strong> और <strong>छाया बनाना</strong> तीनों टैब से लाइव प्रीव्यू के साथ क्लीन सीएसएस कोड बना सकते हैं.</p> <img alt=\"Israr Tool Zone Scrolling Text Generator\" title=\"Israr Tool Zone Scrolling Text Generator\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLpQyfiGOF6Ouxd_6L8Sh4_LR9OkRxwdP8M6aGc1tQzCCE1NoZg0kuHxcsbnAfJK37Nro1RC30J0airDxbz2tGbvYFW0I6If-JFIvg8wCXx8Se51xL5wxxG2c-BDsvkkmuuBNSFceTOHS6QX8UNc3HO6pGGhmMShvW0BC8_wPrpM_2iMEV19qQcBoUrj4/s1672/109029.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" /> <h3>1. आकर्षक बटन जनरेटर प्रो क्या है और बटन बनाना / रंग बनाना / छाया बनाना कैसे कार्य करते हैं?</h3> <hr /> <p>पारंपरिक बटन निर्माता मैं अक्सर केवल एक ही रेडियस या सीमित रंग मिलते हैं. परंतु हमारा यह उन्नत <strong>आकर्षक बटन जनरेटर प्रो</strong> आपको <strong>बटन बनाना</strong> (4-कॉर्नर बॉर्डर रेडियस, बॉर्डर चौड़ाई, बॉर्डर शैली, फ़ॉन्ट आकार, पैडिंग और फ़ॉन्ट/बॉर्डर रंग), <strong>रंग बनाना</strong> (ठोस एचएसएल या रैखिक/त्रिज्यीय ग्रेडिएंट स्लाइडर) और <strong>छाया बनाना</strong> (ऑफ़सेट एक्स, ऑफ़सेट वाई, धुँधलापन, फैलाव, छाया रंग और आंतरिक) की संपूर्ण स्वतंत्रता देता है. बैंकिंग खोज के लिए <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">आईएफएससी कोड खोजक प्रो</a> भी जाँच कर सकते हैं.</p> <p>जैसे ही आप किसी स्लाइडर को खिसकाना करते हैं या रंग/शैली बदलते हैं, तो ऊपर वाला प्रीव्यू बटन और नीचे वाला निर्मित सीएसएस कोड दोनों तत्काल लाइव अपडेट होते हैं.</p> <p>कार्यप्रणाली 1.1 के अनुसार पहले बटन बनाना मैं कोने और आकार निर्धारित करें, फिर रंग बनाना मैं ठोस या ग्रेडिएंट चुनें, और छाया बनाना से गहराई देकर कॉपी कोड या सहेजें तो हिस्ट्री दबाएं.</p> <p>कार्यप्रणाली 1.2 के अनुसार क्योंकि संपूर्ण सीएसएस निर्माण आपके ब्राउज़र मैं स्थानीय रूप पर चलता है, इसलिए आप असीमित बटन बना सकते हैं और किसी सर्वर निर्भरता की आवश्यकता नहीं होती.</p> <ul> <li><strong>3 निर्माता टैब (बटन बनाना / रंग बनाना / छाया बनाना):</strong> आकार, ग्रेडिएंट/ठोस रंग और बॉक्स-शैडो के लिए अलग-अलग क्लीन पैनल.</li> <li><strong>4-कोना स्वतंत्र बॉर्डर त्रिज्या:</strong> ऊपर-बायाँ, ऊपर-दायाँ, नीचे-बायाँ और नीचे-दायाँ को अलग-अलग निर्धारित करें.</li> <li><strong>लाइव :होवर सीएसएस शामिल:</strong> निर्मित सीएसएस मैं <code>.आकर्षक-बटन</code> के साथ <code>.आकर्षक-बटन:होवर</code> नियम भी आता है.</li> <li><strong>जाँच सूची 1.1:</strong> अपने ब्लॉग या साइट के पृष्ठभूमि के अनुसार फ़ॉन्ट रंग और बॉर्डर रंग का कंट्रास्ट स्पष्ट रखें.</li> <li><strong>जाँच सूची 1.2:</strong> अपने पसंदीदा बटन सीएसएस को सहेजें तो हिस्ट्री बटन से हिस्ट्री मैं संग्रहीत करें.</li> </ul> <blockquote><strong>मुख्य लाभ:</strong> बिना किसी हस्तचालित कोड लिखने की लंबी मेहनत के सेकंड मैं आकर्षक और रिस्पॉन्सिव सीएसएस बटन कोड तैयार करें.</blockquote> <h3>2. शीर्षक पट्टी बार, एनिमेटेड वर्ग, तीन-पंक्ति मेनू और चार वीआईपी बटन</h3> <hr /> <p>टूल का सबसे ऊपरी भाग एक मॉडर्न शीर्षक पट्टी पट्टी के साथ बनाया गया है जिसमें हल्की तैरता वर्ग एनीमेशन चलती रहती है. इसके बीच मैं स्वच्छ शीर्षक <strong>इसरार टूल ज़ोन स्क्रोलिंग पाठ जनरेटर</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट मैं एक-पंक्ति उपशीर्षक रखी गई है. यह उपशीर्षक इस तरह डिजाइन की गई है की छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति मैं रहती है और दूसरी पंक्ति मैं टूट कर नीचे नहीं आती.</p> <p>शीर्षक पट्टी के बाएँ ओर मैं तीन-पंक्ति मेनू टॉगल बटन दिया गया है. इस पर स्पर्श करते ही एक सुचारू स्लाइड-आउट दराज खुलता है जिसमें होम, निर्मित हिस्ट्री वॉल्ट, रिकवरी ट्रैश बिन, बैकअप &और; पुनर्स्थापित, गोपनीयता नीति, अस्वीकरण, नियम का सेवा, हमारे बारे में , संपर्क और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">टेक्नो इसरार</a> के क्लीन एसवीजी सोशल आइकन मिलते हैं. शीर्षक पट्टी के नीचे चार मुख्य कार्रवाई बटन — <strong>थीम (1/30)</strong>, <strong>डार्क मोड</strong>, <strong>रिकवरी</strong> और <strong>बैकअप</strong> — एक स्पर्श मैं काम करते हैं.</p> <p>कार्यप्रणाली 2.1 के अनुसार जब आप थीम बटन पर क्लिक करते हैं तो 30 अलग-अलग रंग रंग-समूह चक्र होते हैं और सभी बटन की रूपरेखा वर्तमान थीम के बॉर्डर रंग से स्वचालित रूप से मेल होती है. इसी तरह डार्क मोड बटन संपूर्ण इंटरफ़ेस को गहरा और हल्का मोड के बीच बदलें करता है.</p> <p>कार्यप्रणाली 2.2 के अनुसार मोबाइल या ब्राउज़र का वापस बटन दबाने पर अगर मेनू दराज या रिकवरी/बैकअप पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन सुचारू रहता है और आपका काम बीच मैं नहीं रुकता.</p> <ul> <li><strong>एकल-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफी और ओवरफ़्लो नियंत्रण की कारण से शीर्षक पट्टी का उपशीर्षक सदैव एक एकल क्लीन पंक्ति मैं रहता है.</li> <li><strong>30 वीआईपी थीम + थीम-मिलान रूपरेखाएँ:</strong> प्रत्येक थीम के साथ बटन और कार्ड की रूपरेखा वर्तमान थीम के रंग मैं दिखती है.</li> <li><strong>तत्काल दराज &और; कार्रवाई बार:</strong> तीन-पंक्ति दराज मेनू और शीर्षक पट्टी के नीचे लगे चार वीआईपी बटन बिना किसी विलंब के तत्काल खुलते हैं.</li> <li><strong>जाँच सूची 2.1:</strong> दिन की रोशनी मैं काम करने के लिए डार्क मोड बंद करें ताकि उच्च-कंट्रास्ट लाइट मोड सक्रिय हो जाए.</li> <li><strong>जाँच सूची 2.2:</strong> तीन-पंक्ति दराज मेनू से आप सीधे स्क्रोलिंग पाठ हिस्ट्री, रिकवरी ट्रैश बिन या बैकअप प्रबंधक पर पहुँचें कर सकते हैं.</li> </ul> <blockquote><strong>यूआई सुझाव:</strong> रात मैं डिजाइन करते समय डार्क मोड चालू रखें और थीम (1/30) बटन से अपनी पसंदीदा मुख्य रंग थीम चुनें.</blockquote> <h3>3. ग्रेडिएंट, बॉक्स-छाया समायोजन और तत्काल कॉपी / सहेजें नियंत्रण</h3> <hr /> <p><strong>रंग बनाना</strong> टैब मैं आप ठोस, रैखिक और त्रिज्यीय पृष्ठभूमि मोड के बीच बदलें कर सकते हैं, जबकि <strong>छाया बनाना</strong> टैब मैं एक्स/वाई ऑफ़सेट, धुँधलापन, फैलाव और आंतरिक विकल्प से बटन को गहराई दें सकते हैं. पासवर्ड बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">मजबूत पासवर्ड जनरेटर प्रो</a> और रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">सभी इकाई परिवर्तक प्रो</a> भी देख सकते हैं.</p> <p>सीएसएस बॉक्स के नीचे <strong>कॉपी कोड</strong> और <strong>सहेजें तो हिस्ट्री</strong> बटन दिए गए हैं. कॉपी कोड दबाते ही सीएसएस क्लिपबोर्ड पर कॉपी होती है और सहेजें तो हिस्ट्री से सीएसएस कोड हिस्ट्री मैं सुरक्षित हो जाता है.</p> <p>कार्यप्रणाली 3.1 के अनुसार जब आप रैखिक या त्रिज्यीय टैब चुनते हैं तो कोण और रंग 1 / रंग 2 स्लाइडर से सुचारू ग्रेडिएंट बनता है.</p> <p>कार्यप्रणाली 3.2 के अनुसार किसी भी बटन शैली को अंतिम करने के बाद सहेजें तो हिस्ट्री दबाएं ताकि बाद मैं आप उसे दोबारा डाउनलोड या साझा कर सकें.</p> <ul> <li><strong>ठोस, रैखिक &और; त्रिज्यीय मोड:</strong> एचएसएल स्लाइडर के साथ सुचारू ठोस और ग्रेडिएंट बटन पृष्ठभूमियाँ बनाएं.</li> <li><strong>पूर्ण बॉक्स-छाया नियंत्रण:</strong> एक्स, वाई, धुँधलापन, फैलाव, रंग और आंतरिक टॉगल से क्लीन गहराई निर्धारित करें.</li> <li><strong>कॉपी कोड &और; सहेजें तो हिस्ट्री:</strong> एक क्लिक मैं कोड कॉपी और हिस्ट्री सहेजें करें.</li> <li><strong>जाँच सूची 3.1:</strong> स्लाइडर बदलते समय प्रीव्यू बटन और सीएसएस बॉक्स दोनों को जाँच करें.</li> <li><strong>जाँच सूची 3.2:</strong> आवश्यक बटन सीएसएस को हिस्ट्री मैं सहेजें करें ताकि परियोजना मैं आसानी से मिले.</li> </ul> <blockquote><strong>सर्वोत्तम अभ्यास:</strong> प्रत्येक बटन पर हल्का होवर उठाव और स्पष्ट बॉर्डर/कंट्रास्ट रखें ताकि उपयोगकर्ताओं को क्लिक करने का स्पष्ट संकेत मिले.</blockquote> <h3>4. स्क्रोलिंग पाठ हिस्ट्री, हाइलाइट खोज, 30-दिन रिकवरी और कस्टम बैकअप</h3> <hr /> <p>नीचे <strong>स्क्रोलिंग पाठ हिस्ट्री</strong> बॉक्स मैं आपके सहेजे गए सीएसएस आइटम (200 नवीनतम प्रविष्टियाँ तक) दिखते हैं. प्रत्येक कार्ड पर <strong>कॉपी</strong>, <strong>डाउनलोड</strong>, <strong>साझा</strong> और <strong>हटाएँ</strong> बटन मिलते हैं. शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">स्मार्ट शब्द गणक प्रो</a> भी अन्वेषण कर सकते हैं.</p> <p>हिस्ट्री बॉक्स के ऊपर एक बड़ा खोज पट्टी और उसके बगल मैं बराबर ऊँचाई का <strong>सभी हटाएँ</strong> बटन दिया गया है. हटाएँ किए गए सभी रिकॉर्ड <strong>रिकवरी प्रबंधक</strong> मैं चले जाते हैं जहाँ वो <strong>30 दिनों</strong> तक सुरक्षित रहते हैं. रिकवरी स्क्रीन पर एक ही पंक्ति मैं चार बराबर आकार के बटन — <strong>वापस</strong>, <strong>चिह्नित</strong>, <strong>सभी हटाएँ</strong> और <strong>पुनर्स्थापित</strong> — मिलते हैं.</p> <p>कार्यप्रणाली 4.1 के अनुसार जब आप सभी हटाएँ पर क्लिक करते हैं तो आपकी वर्तमान थीम के रंग से मिलता-जुलता एक कस्टम पुष्टि पॉपअप खुलता है जिसमें ठीक है दबाने पर रिकॉर्ड सुरक्षित रूप से हटाएँ होते हैं.</p> <p>कार्यप्रणाली 4.2 के अनुसार बैकअप प्रबंधक मैं एक <strong>बैकअप फ़ाइल नाम (.जेसन)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है — आप चाहें तो अपना कोई भी कस्टम नाम लिख कर केवल अपने स्क्रोलिंग पाठ हिस्ट्री बॉक्स का जेसन बैकअप सहेजें और पुनर्स्थापित कर सकते हैं.</p> <ul> <li><strong>स्मार्ट हरा खोज हाइलाइट:</strong> हिस्ट्री खोज करते समय हर मिलता-जुलता कीवर्ड हरा हाइलाइट बैज के साथ तत्काल दिखता है.</li> <li><strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति मैं वापस, चिह्नित (गोल टिक <code>●</code> के साथ), सभी हटाएँ (थीम-आधारित पॉपअप) और पुनर्स्थापित बटन मिलते हैं.</li> <li><strong>कस्टम फ़ाइल नाम जेसन बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल स्क्रोलिंग पाठ हिस्ट्री रिकॉर्ड का क्लीन जेसन बैकअप निर्यात और आयात करें.</li> <li><strong>जाँच सूची 4.1:</strong> आवश्यक बटन सीएसएस हिस्ट्री का जेसन बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.</li> <li><strong>जाँच सूची 4.2:</strong> भूल से हटाएँ हुए आइटम को 30 दिनों के भीतर रिकवरी प्रबंधक से एकल या सामूहिक पुनर्स्थापित करें.</li> </ul> <blockquote><strong>डेटा सुरक्षा नियम:</strong> क्योंकि हिस्ट्री ब्राउज़र के लोकल स्टोरेज मैं सहेजें होती है, इसलिए ब्राउज़र डेटा स्पष्ट करने से पहले बैकअप बटन से अपनी जेसन फ़ाइल अवश्य सहेजें करें.</blockquote> <h3>5. संबंधित उपकरण कार्ड, सोशल आइकन, फ़ुटर और शून्य दाईं ओर खिसकाव</h3> <hr /> <p>हिस्ट्री बॉक्स के नीचे <strong>अन्वेषण अधिक निःशुल्क उपकरण</strong> अनुभाग दिया गया है जिसमें इसरार टूल ज़ोन के अन्य फ्री वेब उपयोगिताएँ के इंटरैक्टिव कार्ड दिखते हैं. यहाँ खोज पट्टी, हालिया खोज सुझाव पॉपअप, क्रमबद्ध बटन (<strong>हालिया</strong>, <strong>शीर्ष</strong>, <strong>रैंकिंग</strong>, <strong>गतिविधि</strong>) और पृष्ठांकन बटन दिए गए हैं.</p> <p>पृष्ठ के सबसे नीचे एक गोल-कॉर्नर पूर्ण-चौड़ाई रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें फ़ेसबुक, टेलीग्राम, इंस्टाग्राम, यूट्यूब और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">डब्ल्यूडब्ल्यूडब्ल्यू.टेक्नोइसरार.इन</a> के एसवीजी सोशल आइकन और नीति लिंक मौजूद हैं. संपूर्ण लेआउट मैं <code>बॉक्स-आकार निर्धारण: बॉर्डर-बॉक्स</code>, <code>न्यूनतम-चौड़ाई: 0</code> और <code>ओवरफ़्लो-एक्स: छिपा हुआ</code> लगाया गया है ताकि मोबाइल या डेस्कटॉप पर पृष्ठ कभी दायाँ ओर की ओर न खिसके.</p> <p>कार्यप्रणाली 5.1 के अनुसार संबंधित उपकरण खोज बॉक्स मैं किसी भी टूल का नाम लिखकर आप तत्काल कार्ड फ़िल्टर कर सकते हैं और गतिविधि टैब मैं अपनी हालिया टूल गतिविधि भी देख सकते हैं.</p> <p>कार्यप्रणाली 5.2 के अनुसार दराज मेनू और फ़ुटर दोनों मैं एक जैसे एसवीजी सोशल बटन और उच्च-कंट्रास्ट पाठ शैली रखी गई है जिससे लाइट मोड और डार्क मोड दोनों मैं कॉपीराइट और श्रेय पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं.</p> <ul> <li><strong>लाइव संबंधित उपकरण हब:</strong> खोज, क्रमबद्ध टैब और पृष्ठांकन के साथ सभी सहायक उपकरण एक ही कार्ड ग्रिड मैं मिलते हैं.</li> <li><strong>संगत एसवीजी सोशल आइकन:</strong> शीर्षक पट्टी मेनू दराज और फ़ुटर दोनों मैं क्लीन वेक्टर एसवीजी सोशल बटन दिए गए हैं.</li> <li><strong>लॉक अनुक्रियाशील संरेखण:</strong> लंबे पाठ के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दायाँ-ओर खिसकाव नहीं करती.</li> <li><strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य मैं हर बटन ग्रिड, स्लाइडर कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है.</li> <li><strong>जाँच सूची 5.2:</strong> नए वेब उपकरण और अपडेट पाने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनल से जुड़ें.</li> </ul> <blockquote><strong>मोबाइल अनुभव:</strong> अनुक्रियाशील सीएसएस सुरक्षा उपाय और स्पर्श-अनुकूल बटन ग्रिड की कारण से छोटी से छोटी स्मार्टफ़ोन स्क्रीन पर भी संपूर्ण टूल सीधे और क्लीन दिखता है.</blockquote> <h3>6. 5-भाषा तत्काल लेख स्विचर और अंतिम निष्कर्ष</h3> <hr /> <p>इस यूजर मार्गदर्शिका के बिल्कुल ऊपर एक कस्टम <strong>भाषा</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>रोमन</strong>, <strong>रोमन हिंदी</strong>, <strong>केवल हिंदी</strong>, <strong>अंग्रेज़ी</strong> और <strong>उर्दू</strong>. जैसे ही आप ड्रॉपडाउन खोलकर कोई दूसरी भाषा चुनते हैं, बिना पृष्ठ रीलोड किए संपूर्ण मार्गदर्शिका तत्काल उसी भाषा मैं बदल जाता है और उर्दू चुनते ही पाठ दिशा स्वचालित रूप से दाएँ से बाएँ निर्धारित हो जाती है.</p> <p>यह टूल ब्लॉगर पर प्रत्यक्ष स्वतंत्र एचटीएमएल मोड मैं संपूर्ण तरह अनुकूल है और ब्लॉगर के डिफ़ॉल्ट शीर्षक पट्टी, साइडबार और फ़ुटर को छिपाकर एक क्लीन पूर्ण-स्क्रीन वेब ऐप की तरह चलता है, जिससे हर उपकरण पर शून्य विलंब और तत्काल बटन प्रतिक्रिया मिलता है.</p> <p>कार्यप्रणाली 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुक को जिस भाषा मैं मार्गदर्शिका पढ़ाना चाहें, वो ड्रॉपडाउन से एक क्लिक मैं चुन सकते हैं और संपूर्ण 2,500+ शब्द मार्गदर्शिका बिना किसी अनुभाग के कम हुए तत्काल उसी भाषा मैं अपडेट हो जाता है.</p> <p>कार्यप्रणाली 6.2 के अनुसार अंत मैं <strong>इसरार टूल ज़ोन स्क्रोलिंग पाठ जनरेटर</strong> हर डिज़ाइनर, डेवलपर और ब्लॉगर के लिए एक विश्वसनीय सीएसएस बटन टूल है. अपने बटन बनाएं और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">डब्ल्यूडब्ल्यूडब्ल्यू.टेक्नोइसरार.इन</a> पर और उपकरण देखें.</p> <ul> <li><strong>तत्काल 5-भाषा अनुवाद:</strong> रोमन, रोमन हिंदी, केवल हिंदी, अंग्रेज़ी और उर्दू के बीच एक स्पर्श मैं तत्काल बदलें करें.</li> <li><strong>स्टैंडअलोन पूर्ण-स्क्रीन ब्लॉगर अनुकूलता:</strong> ब्लॉगर थीम के अवांछित तत्व को छिपाकर करके शुद्ध ऐप-जैसा अनुभव देता है.</li> <li><strong>ऑल-इन-वन बटन सीएसएस सूट:</strong> बटन बनाना, रंग बनाना, छाया बनाना, 200-आइटम हिस्ट्री, 30-दिन रिकवरी और कस्टम जेसन बैकअप एक ही फ़ाइल मैं.</li> <li><strong>जाँच सूची 6.1:</strong> प्रत्येक नए बटन सीएसएस को लाइव प्रीव्यू मैं जाँच करके कॉपी कोड करें.</li> <li><strong>जाँच सूची 6.2:</strong> आवश्यक बटन सीएसएस हिस्ट्री का जेसन बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें.</li> </ul> <blockquote><strong>अंतिम नोट:</strong> सदैव क्लीन कंट्रास्ट और सुचारू शैली के साथ बटन सीएसएस बनाएं और अपनी हिस्ट्री का जेसन बैकअप सुरक्षित रखें.</blockquote>"}, "english": {"title": "Israr Tool Zone Scrolling Text Generator – Complete User Guide", "dir": "ltr", "html": "<p>In modern web design, Blogger templates, and interactive landing pages, an attractive and responsive element is essential for boosting user clicks and engagement. Whenever writing style properties or tuning corner radius and shadow numbers takes too much time, this tool makes the workflow effortless. To make this simple, <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone provide the <strong>Scrolling Text Generator</strong> as a free, fast, client-side browser tool where you can customize text, colors, borders, and shadows with a live preview.</p>\n<img alt=\"Israr Tool Zone Scrolling Text Generator\" title=\"Israr Tool Zone Scrolling Text Generator\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLpQyfiGOF6Ouxd_6L8Sh4_LR9OkRxwdP8M6aGc1tQzCCE1NoZg0kuHxcsbnAfJK37Nro1RC30J0airDxbz2tGbvYFW0I6If-JFIvg8wCXx8Se51xL5wxxG2c-BDsvkkmuuBNSFceTOHS6QX8UNc3HO6pGGhmMShvW0BC8_wPrpM_2iMEV19qQcBoUrj4/s1672/109029.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />\n<h3>1. What Is Israr Tool Zone Scrolling Text Generator and How Do Its Controls Work?</h3>\n<hr />\n<p>Traditional generators often limit you to rigid presets or basic colors. This studio gives you complete control over scrolling text, font styling, color gradients, borders, and shadows in real time. You can also explore <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">IFSC Code Finder PRO</a> for instant bank lookup tools.</p>\n<p>Every time you adjust a slider, pick a color, or change an animation option, the live preview and generated code update immediately.</p>\n<p>In Workflow 1.1, configure your text, direction, speed, and alignment first, then fine-tune background colors, borders, shadows, and word highlighting.</p>\n<p>In Workflow 1.2, because everything runs locally in your browser, you can create and test variations anytime.</p>\n<ul>\n<li><strong>Multi-Tab Customization:</strong> Separate controls for Text settings, BG Color, Border, and Reset.</li>\n<li><strong>Independent Corner &amp; Border Styling:</strong> Adjust border width, roundness, corner radii, and border style.</li>\n<li><strong>Live Scrolling &amp; Highlighting:</strong> Smooth scrolling in four directions with optional single-word highlighting.</li>\n<li><strong>Checklist 1.1:</strong> Maintain strong contrast between your text color and background for easy reading.</li>\n<li><strong>Checklist 1.2:</strong> Save your favorite text and styling presets to History for quick reuse.</li>\n</ul>\n<blockquote><strong>Core Advantage:</strong> Create and customize live scrolling text and clean code directly in your browser in seconds.</blockquote>\n<h3>2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons</h3>\n<hr />\n<p>The top header bar features subtle floating squares, the <strong>Israr Tool Zone Scrolling Text Generator</strong> heading, and a clean single-line subtitle below it that stays on one line on mobile screens.</p>\n<p>Tap the three-line menu button on the left to open the slide-out drawer with Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy pages, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> social links. Below the header, four quick buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong> — give one-tap access.</p>\n<p>In Workflow 2.1, cycling themes updates accent colors, borders, and the footer card to match the active theme.</p>\n<p>In Workflow 2.2, switching between Dark Mode and Light Mode adapts contrast cleanly across panels and cards.</p>\n<ul>\n<li><strong>Single-Line Subtitle:</strong> Keeps the header subtitle on one neat line across screen sizes.</li>\n<li><strong>30 VIP Themes + Footer Sync:</strong> Theme changes update accents and footer styling together.</li>\n<li><strong>Slide-Out Drawer Menu:</strong> Fast access to history, 30-day recovery, backup, and policies.</li>\n<li><strong>Checklist 2.1:</strong> Use Light Mode in bright environments and Dark Mode in low light.</li>\n<li><strong>Checklist 2.2:</strong> Open the drawer from the top-left icon whenever you need quick navigation.</li>\n</ul>\n<blockquote><strong>UI Tip:</strong> Pick any of the 30 themes to match your brand or page palette effortlessly.</blockquote>\n<h3>3. Gradients, Shadows, Highlighting, and Code Export Controls</h3>\n<hr />\n<p>In the BG Color tab, switch between Solid, Linear Gradient, and Radial Gradient modes or apply background effects and images. You can also check out <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">Strong Password Generator PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a>.</p>\n<p>Use the Text, HTML Code, and Preview tabs along with Clear, Redo, Copy, Paste, and Save to inspect or copy your code anytime.</p>\n<p>In Workflow 3.1, tune gradient angles, hue, saturation, lightness, and opacity sliders for smooth backgrounds.</p>\n<p>In Workflow 3.2, copy the generated HTML code to use in your editor or save your text preset to History.</p>\n<ul>\n<li><strong>Solid &amp; Gradient Backgrounds:</strong> Full control over solid colors, linear gradients, and radial gradients.</li>\n<li><strong>Box &amp; Text Shadows:</strong> Add subtle depth and soft shadows to your frame and text.</li>\n<li><strong>Code &amp; Preview Tabs:</strong> View the raw HTML code or test its live preview before copying.</li>\n<li><strong>Checklist 3.1:</strong> Verify scroll speed and highlight speed so text stays comfortable to read.</li>\n<li><strong>Checklist 3.2:</strong> Click Reset when you want to restore default settings and scrolling text code.</li>\n</ul>\n<blockquote><strong>Best Practice:</strong> Keep text size, line gap, and scroll speed balanced for smooth readability.</blockquote>\n<h3>4. Scrolling Text History, Search, 30-Day Recovery, and Backup</h3>\n<hr />\n<p>The Scrolling Text History section stores your saved entries with instant search, Load, Copy, TXT download, and Delete actions. Also try <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> for text statistics.</p>\n<p>Deleted items go to the 30-day Recovery Trash Bin where you can mark, restore, or permanently delete them. Backup &amp; Restore lets you export and import JSON backups with a custom file name.</p>\n<p>In Workflow 4.1, typing in the history search box highlights matching keywords immediately.</p>\n<p>In Workflow 4.2, exporting a JSON backup keeps a copy of your saved items safe.</p>\n<ul>\n<li><strong>Instant History Search:</strong> Filter saved entries by text or date with live highlights.</li>\n<li><strong>30-Day Recovery Bin:</strong> Restore accidentally deleted entries within 30 days.</li>\n<li><strong>Custom JSON Backup:</strong> Download and restore JSON backup files using your preferred file name.</li>\n<li><strong>Checklist 4.1:</strong> Export a JSON backup before clearing browser storage.</li>\n<li><strong>Checklist 4.2:</strong> Use Recovery if you need to bring back a recently deleted item.</li>\n</ul>\n<blockquote><strong>Data Safety Rule:</strong> Keep periodic JSON backups of your saved history so nothing is lost.</blockquote>\n<h3>5. Related Tools Directory, Social Links, and Responsive Footer</h3>\n<hr />\n<p>Below the history section, Explore More Free Tools lists companion utilities with search, sorting tabs (Recent, Top, Ranking, Activity), and pagination.</p>\n<p>The responsive footer at the bottom includes social links and policy links, styled to adapt cleanly across themes.</p>\n<p>In Workflow 5.1, search or sort the tools grid to jump directly to another utility.</p>\n<p>In Workflow 5.2, use the footer or drawer links to visit <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> and official channels.</p>\n<ul>\n<li><strong>Companion Tools Grid:</strong> Search, sort, and browse additional free web utilities.</li>\n<li><strong>Social &amp; Policy Links:</strong> Quick access to community channels and site policies.</li>\n<li><strong>Mobile-Friendly Layout:</strong> Built to stay aligned without horizontal overflow.</li>\n<li><strong>Checklist 5.1:</strong> Switch between tabs easily on both mobile and desktop screens.</li>\n<li><strong>Checklist 5.2:</strong> Follow official channels for new tool releases.</li>\n</ul>\n<blockquote><strong>Mobile Experience:</strong> Designed for smooth touch interaction and clean spacing on mobile screens.</blockquote>\n<h3>6. Multi-Language Guide Switcher and Conclusion</h3>\n<hr />\n<p>Use the Language selector above the guide to switch the entire article between Roman, Roman Hindi, Only Hindi, English, and Urdu without reloading the page.</p>\n<p><strong>Israr Tool Zone Scrolling Text Generator</strong> is built to give creators a fast, flexible browser tool for scrolling text customization. Visit <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> for more tools.</p>\n<ul>\n<li><strong>5-Language Article Switcher:</strong> Translates the full guide across Roman, Roman Hindi, Only Hindi, English, and Urdu.</li>\n<li><strong>Client-Side Speed:</strong> Runs directly in your browser with instant updates.</li>\n<li><strong>Complete Workflow:</strong> Customize, preview, export code, manage history, and back up data in one place.</li>\n<li><strong>Checklist 6.1:</strong> Test your preview after changing speed, direction, or effects.</li>\n<li><strong>Checklist 6.2:</strong> Save important presets before closing your session.</li>\n</ul>\n<blockquote><strong>Final Note:</strong> Enjoy customizing your scrolling text with <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.</blockquote>"}, "urdu": {"title": "اسرار ٹول زون اسکرولنگ ٹیکسٹ جنریٹر – مکمل صارف گائیڈ", "dir": "rtl", "html": "<p>آج کے جدید ویب ڈیزائن، بلاگر ٹیمپلیٹس اور انٹرایکٹو صفحات میں دلکش اور رسپانسیو انداز صارفین کی دلچسپی بڑھانے میں اہم کردار ادا کرتا ہے۔ <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">ٹیکنو اسرار</a> اور اسرار ٹول زون پر <strong>اسکرولنگ ٹیکسٹ جنریٹر</strong> ایک مفت اور تیز براؤزر ٹول ہے جہاں آپ لائیو پریویو کے ساتھ ٹیکسٹ، رنگ، بارڈر اور شیڈو ترتیب دے سکتے ہیں۔</p>\n<img alt=\"اسرار ٹول زون اسکرولنگ ٹیکسٹ جنریٹر\" title=\"اسرار ٹول زون اسکرولنگ ٹیکسٹ جنریٹر\" src=\"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiLpQyfiGOF6Ouxd_6L8Sh4_LR9OkRxwdP8M6aGc1tQzCCE1NoZg0kuHxcsbnAfJK37Nro1RC30J0airDxbz2tGbvYFW0I6If-JFIvg8wCXx8Se51xL5wxxG2c-BDsvkkmuuBNSFceTOHS6QX8UNc3HO6pGGhmMShvW0BC8_wPrpM_2iMEV19qQcBoUrj4/s1672/109029.jpg\" style=\"width:100%;max-width:960px;height:auto;border-radius:12px;box-shadow:0 4px 14px rgba(0,0,0,0.3);margin:14px auto 18px;display:block;\" />\n<h3>1. اسکرولنگ ٹیکسٹ جنریٹر کیا ہے اور کیسے کام کرتا ہے؟</h3>\n<hr />\n<p>اس ٹول میں آپ ٹیکسٹ کی سمت، رفتار، الائنمنٹ، فونٹ سائز، بیک گراؤنڈ کلر یا گریڈینٹ، بارڈر اور شیڈو کو آسانی سے تبدیل کر سکتے ہیں۔ بینک کوڈز کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/ifsc-code-finder-all-banks-instantly.html\" target=\"_blank\" rel=\"noopener noreferrer\">آئی ایف ایس سی کوڈ فائنڈر پرو</a> بھی دیکھا جا سکتا ہے۔</p>\n<p>جونہی آپ کسی سلائیڈر یا آپشن کو بدلتے ہیں، اوپر لائیو پریویو فوراً اپڈیٹ ہو جاتا ہے۔</p>\n<p>پہلے اپنا ٹیکسٹ، سمت اور رفتار سیٹ کریں، پھر رنگ، بارڈر اور ہائی لائٹ کو اپنی پسند کے مطابق ایڈجسٹ کریں۔</p>\n<p>چونکہ یہ ٹول براہِ راست براؤزر میں چلتا ہے، اس لیے آپ بغیر کسی پیچیدگی کے تیزی سے کام کر سکتے ہیں۔</p>\n<ul>\n<li><strong>آسان کنٹرولز:</strong> سیٹنگ، بیک گراؤنڈ کلر اور بارڈر کے لیے الگ الگ حصے موجود ہیں۔</li>\n<li><strong>بارڈر اور شیڈو:</strong> بارڈر کی موٹائی، گولائی اور شیڈو کو کنٹرول کریں۔</li>\n<li><strong>لائیو اسکرولنگ:</strong> اوپر، نیچے، بائیں اور دائیں سمت میں ہموار اسکرولنگ۔</li>\n<li><strong>چیک لسٹ 1.1:</strong> ٹیکسٹ اور بیک گراؤنڈ کے درمیان واضح فرق رکھیں تاکہ پڑھنے میں آسانی ہو۔</li>\n<li><strong>چیک لسٹ 1.2:</strong> پسندیدہ ٹیکسٹ اور سیٹنگز کو ہسٹری میں محفوظ کریں۔</li>\n</ul>\n<blockquote><strong>اہم فائدہ:</strong> چند لمحوں میں لائیو اسکرولنگ ٹیکسٹ تیار اور ایڈجسٹ کریں۔</blockquote>\n<h3>2. ہیڈر بار، تھری لائن مینو اور چار وی آئی پی بٹن</h3>\n<hr />\n<p>ہیڈر بار میں عنوان <strong>اسرار ٹول زون اسکرولنگ ٹیکسٹ جنریٹر</strong> اور ایک سطری ذیلی تحریر شامل ہے جو موبائل اسکرین پر بھی صاف نظر آتی ہے۔</p>\n<p>بائیں جانب تھری لائن مینو سے ہسٹری، 30 دن کی ریکوری، بیک اپ اور پالیسی صفحات تک رسائی حاصل کی جا سکتی ہے، جبکہ نیچے چار بٹن تھیم، ڈارک موڈ، ریکوری اور بیک اپ کی سہولت دیتے ہیں۔</p>\n<p>تھیم تبدیل کرنے پر رنگوں کے ساتھ فوٹو کارڈ کا انداز بھی تھیم کے مطابق ہم آہنگ ہوتا ہے۔</p>\n<p>ڈارک موڈ اور لائٹ موڈ کے درمیان سوئچ کر کے ہر روشنی میں آرام سے کام کیا جا سکتا ہے۔</p>\n<ul>\n<li><strong>یکساں ہیڈر لے آؤٹ:</strong> عنوان اور ذیلی تحریر منظم انداز میں دکھائی دیتے ہیں۔</li>\n<li><strong>30 تھیمز:</strong> مختلف رنگوں کی تھیمز میں فوری تبدیلی۔</li>\n<li><strong>مینو ڈراور:</strong> ہسٹری، ریکوری اور بیک اپ تک فوری رسائی۔</li>\n<li><strong>چیک لسٹ 2.1:</strong> دن میں لائٹ موڈ اور رات میں ڈارک موڈ استعمال کریں۔</li>\n<li><strong>چیک لسٹ 2.2:</strong> مینو کے ذریعے دیگر صفحات پر باآسانی جائیں۔</li>\n</ul>\n<blockquote><strong>تجویز:</strong> اپنی سائٹ کے رنگوں کے مطابق تھیم منتخب کریں۔</blockquote>\n<h3>3. گریڈینٹ، شیڈو اور ایچ ٹی ایم ایل کوڈ کنٹرولز</h3>\n<hr />\n<p>بیک گراؤنڈ کلر سیکشن میں سالڈ، لینیئر اور ریڈیل گریڈینٹ کے ساتھ بیک گراؤنڈ ایفیکٹس اور تصویر کی سہولت موجود ہے۔ مزید ٹولز کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/strong-password-generator-free-secure.html\" target=\"_blank\" rel=\"noopener noreferrer\">سٹرانگ پاسورڈ جنریٹر پرو</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">آل یونٹ کنورٹر پرو</a> بھی دیکھیں۔</p>\n<p>ٹیکسٹ، ایچ ٹی ایم ایل کوڈ اور پریویو ٹیبز کے ذریعے آپ کوڈ دیکھ، کاپی اور پریویو کر سکتے ہیں۔</p>\n<p>گریڈینٹ اینگل، ہیو، سیچوریشن اور لائٹنس کے سلائیڈرز سے خوبصورت پس منظر بنائیں۔</p>\n<p>ری سیٹ بٹن دبانے سے سیٹنگز اور اسکرولنگ ٹیکسٹ کوڈ دوبارہ معمول پر آ جاتا ہے۔</p>\n<ul>\n<li><strong>گریڈینٹ آپشنز:</strong> لینیئر اور ریڈیل گریڈینٹ کا مکمل کنٹرول۔</li>\n<li><strong>شیڈو سیٹنگز:</strong> باکس اور ٹیکسٹ شیڈو کی گہرائی ترتیب دیں۔</li>\n<li><strong>کوڈ اور پریویو:</strong> ایچ ٹی ایم ایل کوڈ کاپی کریں اور لائیو پریویو دیکھیں۔</li>\n<li><strong>چیک لسٹ 3.1:</strong> اسکرول اور ہائی لائٹ کی رفتار کو متوازن رکھیں۔</li>\n<li><strong>چیک لسٹ 3.2:</strong> ضرورت پڑنے پر ری سیٹ بٹن استعمال کریں۔</li>\n</ul>\n<blockquote><strong>بہترین طریقہ:</strong> رفتار اور سائز کو ایسا رکھیں کہ پڑھنے میں روانی رہے۔</blockquote>\n<h3>4. اسکرولنگ ٹیکسٹ ہسٹری، سرچ، ریکوری اور بیک اپ</h3>\n<hr />\n<p>ہسٹری سیکشن میں محفوظ شدہ ریکارڈز کو سرچ، لوڈ، کاپی، ڈاؤن لوڈ یا ڈیلیٹ کیا جا سکتا ہے۔ الفاظ کی گنتی کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">سمارٹ ورڈ کاؤنٹر پرو</a> بھی مفید ہے۔</p>\n<p>ڈیلیٹ کیے گئے ریکارڈز 30 دن تک ریکوری بن میں رہتے ہیں جہاں سے انہیں بحال کیا جا سکتا ہے، اور بیک اپ سیکشن سے JSON فائل محفوظ یا بحال کی جا سکتی ہے۔</p>\n<p>سرچ بار میں لکھتے ہی متعلقہ نتائج نمایاں ہو جاتے ہیں۔</p>\n<p>اہم ریکارڈز کا JSON بیک اپ محفوظ رکھنا مفید رہتا ہے۔</p>\n<ul>\n<li><strong>فوری سرچ:</strong> ٹیکسٹ یا تاریخ کے ذریعے ریکارڈ تلاش کریں۔</li>\n<li><strong>30 دن کی ریکوری:</strong> حذف شدہ مواد کو دوبارہ بحال کریں۔</li>\n<li><strong>JSON بیک اپ:</strong> اپنی مرضی کے نام سے بیک اپ فائل بنائیں۔</li>\n<li><strong>چیک لسٹ 4.1:</strong> براؤزر ڈیٹا صاف کرنے سے پہلے بیک اپ لیں۔</li>\n<li><strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے پر ریکوری بن چیک کریں۔</li>\n</ul>\n<blockquote><strong>محفوظ اصول:</strong> باقاعدگی سے بیک اپ فائل محفوظ رکھیں۔</blockquote>\n<h3>5. متعلقہ ٹولز اور فوٹو سیکشن</h3>\n<hr />\n<p>ہسٹری کے نیچے دیگر ٹولز کی فہرست سرچ اور سارٹ بٹنز کے ساتھ موجود ہے۔</p>\n<p>صفحے کے آخر میں سوشل اور پالیسی لنکس کے ساتھ رسپانسیو فوٹو دیا گیا ہے جو تھیم کے مطابق ڈھلتا ہے۔</p>\n<p>آپ سرچ یا کیٹیگری بٹنز کے ذریعے مطلوبہ ٹول تک جا سکتے ہیں۔</p>\n<p>مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> ملاحظہ کریں۔</p>\n<ul>\n<li><strong>دیگر ٹولز:</strong> سرچ اور سارٹنگ کے ساتھ مزید ٹولز دریافت کریں۔</li>\n<li><strong>سوشل لنکس:</strong> آفیشل پیجز اور پالیسیز تک رسائی۔</li>\n<li><strong>رسپانسیو ڈیزائن:</strong> موبائل اور ڈیسک ٹاپ پر متوازن لے آؤٹ۔</li>\n<li><strong>چیک لسٹ 5.1:</strong> مختلف اسکرینز پر لے آؤٹ جانچیں۔</li>\n<li><strong>چیک لسٹ 5.2:</strong> نئی اپڈیٹس کے لیے جڑے رہیں۔</li>\n</ul>\n<blockquote><strong>موبائل تجربہ:</strong> ٹچ فرینڈلی بٹنز اور صاف لے آؤٹ۔</blockquote>\n<h3>6. کثیراللسانی گائیڈ اور اختتام</h3>\n<hr />\n<p>اوپر موجود زبان کے ڈراپ ڈاؤن سے آپ پورے آرٹیکل کو رومن، رومن ہندی، صرف ہندی، انگریزی اور اردو میں فوری تبدیل کر سکتے ہیں۔</p>\n<p><strong>اسرار ٹول زون اسکرولنگ ٹیکسٹ جنریٹر</strong> آپ کے کام کو تیز اور آسان بنانے کے لیے تیار کیا گیا ہے۔ مزید کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> دیکھیں۔</p>\n<ul>\n<li><strong>5 زبانوں کی تبدیلی:</strong> پورے آرٹیکل کی زبان فوری بدلیں۔</li>\n<li><strong>تیز رفتار کارکردگی:</strong> براہِ راست براؤزر میں فوری نتیجہ۔</li>\n<li><strong>مکمل سہولیات:</strong> کسٹمائزیشن، کوڈ، ہسٹری، ریکوری اور بیک اپ ایک جگہ۔</li>\n<li><strong>چیک لسٹ 6.1:</strong> تبدیلی کے بعد پریویو ضرور دیکھیں۔</li>\n<li><strong>چیک لسٹ 6.2:</strong> اہم سیٹنگز محفوظ رکھیں۔</li>\n</ul>\n<blockquote><strong>آخری بات:</strong> <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے ساتھ اپنا کام مزید بہتر بنائیں۔</blockquote>"}};
  var LANGS = [
    { code: "roman", label: "Roman" },
    { code: "roman_hi", label: "Roman Hindi" },
    { code: "hindi", label: "Only Hindi" },
    { code: "english", label: "English" },
    { code: "urdu", label: "Urdu" }
  ];
  var langBtn = document.getElementById("vgLangBtn");
  var langList = document.getElementById("vgLangList");
  function applyArticleLanguage(code) {
    var entry = ARTICLE_TRANSLATIONS[code] || ARTICLE_TRANSLATIONS.roman;
    var titleEl = document.getElementById("vgArticleTitle");
    var bodyEl = document.getElementById("vgArticleBody");
    if (titleEl) titleEl.textContent = entry.title;
    if (bodyEl) {
      bodyEl.setAttribute("dir", entry.dir);
      bodyEl.innerHTML = entry.html;
    }
  }
  if (langBtn && langList) {
    langList.innerHTML = LANGS.map(function(l, i) {
      return '<button type="button" class="vg-lang-item ' + (i === 0 ? "active" : "") + '" data-code="' + l.code + '">' + l.label + '</button>';
    }).join("");
    langBtn.addEventListener("click", function(e) {
      e.stopPropagation();
      langList.classList.toggle("open");
      langBtn.classList.toggle("open");
    });
    document.addEventListener("click", function() {
      langList.classList.remove("open");
      langBtn.classList.remove("open");
    });
    langList.querySelectorAll(".vg-lang-item").forEach(function(item) {
      item.addEventListener("click", function() {
        var code = item.getAttribute("data-code") || "roman";
        var foundLang = LANGS.find(function(x) { return x.code === code; }) || LANGS[0];
        langBtn.textContent = foundLang.label;
        langList.querySelectorAll(".vg-lang-item").forEach(function(x) { x.classList.remove("active"); });
        item.classList.add("active");
        applyArticleLanguage(code);
        langList.classList.remove("open");
        langBtn.classList.remove("open");
        showToast("Article Language: " + foundLang.label);
      });
    });
  }

  // 5. Subtle Background Floating Particles Canvas
  (function initParticles() {
    var canvas = document.getElementById("bubble");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    var w = canvas.width = window.innerWidth;
    var h = canvas.height = window.innerHeight;
    window.addEventListener("resize", function() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });
    var dots = Array.from({ length: 24 }, function() {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.5 + Math.random() * 2.5,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.4
      };
    });
    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(165, 180, 252, 0.16)";
      dots.forEach(function(d) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) d.y = h + 10;
        if (d.x < -10) d.x = w + 10;
        if (d.x > w + 10) d.x = -10;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();


  // 6. FRAME-ONLY SCROLLING TEXT VIDEO RECORDER (Start/Stop + Live Timer + Auto-Download + In-Frame Video Playback)
  var isRecording = false;
  var mediaRecorder = null;
  var recordedChunks = [];
  var recordCanvas = null;
  var recordCtx = null;
  var recordAnimId = null;
  var recordTimerInterval = null;
  var recordStartTime = 0;
  var recordScrollPos = 0;
  var recordLastTs = 0;
  var lastRecordedBlobUrl = null;
  var lastRecordedExt = "webm";

  var recordBtn = document.getElementById("recordScrollBtn");
  var recordBtnLabel = document.getElementById("recordBtnLabel");
  var cancelRecordBtn = document.getElementById("cancelRecordBtn");
  var cancelRecordingWithoutVideo = false;
  var playPauseBtn = document.getElementById("playPauseScrollBtn");
  var playPauseLabel = document.getElementById("playPauseBtnLabel");
  var recordBadge = document.getElementById("recordStatusBadge");
  var recordedVideoBox = document.getElementById("recordedVideoBox");
  var recordedPlayer = document.getElementById("recordedScrollVideoPlayer");
  var downloadVideoBtn = document.getElementById("downloadRecordedVideoBtn");
  var replayInFrameBtn = document.getElementById("replayInFrameBtn");
  var inFrameOverlay = document.getElementById("inFrameVideoOverlay");
  var inFrameOverlayVideo = document.getElementById("inFrameOverlayVideo");
  var closeInFrameVideoBtn = document.getElementById("closeInFrameVideoBtn");

  function syncPlayPauseUI() {
    if (playPauseBtn && playPauseLabel) {
      playPauseLabel.textContent = state.isRunning ? "Pause" : "Play";
      var icon = playPauseBtn.querySelector("i");
      if (icon) icon.className = state.isRunning ? "fas fa-pause" : "fas fa-play";
    }
    if (runToggle) runToggle.checked = state.isRunning;
    if (runLabel) runLabel.textContent = state.isRunning ? "Scroll: On" : "Scroll: Off";
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", function() {
      if (inFrameOverlay && inFrameOverlay.style.display === "block") {
        inFrameOverlay.style.display = "none";
        if (inFrameOverlayVideo) inFrameOverlayVideo.pause();
      }
      state.isRunning = !state.isRunning;
      syncPlayPauseUI();
      if (scrollAudioEl && scrollAudioEl.src) { if (state.isRunning) { scrollAudioEl.play().catch(function(){}); } else { scrollAudioEl.pause(); } }
      showToast(state.isRunning ? "Text Scrolling Started" : "Text Scrolling Paused");
    });
  }

  if (closeInFrameVideoBtn) {
    closeInFrameVideoBtn.addEventListener("click", function() {
      if (inFrameOverlay) inFrameOverlay.style.display = "none";
      if (inFrameOverlayVideo) inFrameOverlayVideo.pause();
    });
  }

  if (replayInFrameBtn) {
    replayInFrameBtn.addEventListener("click", function() {
      if (!lastRecordedBlobUrl) {
        showToast("Record a video first!", true);
        return;
      }
      if (recordedVideoBox && recordedPlayer) {
        recordedVideoBox.style.display = "block";
        recordedPlayer.src = lastRecordedBlobUrl;
        recordedPlayer.currentTime = 0;
        recordedPlayer.play().catch(function() {});
        showToast("Playing Recorded Video!");
      }
    });
  }

  function formatTimer(ms) {
    var totalSec = Math.floor(ms / 1000);
    var mins = String(Math.floor(totalSec / 60)).padStart(2, "0");
    var secs = String(totalSec % 60).padStart(2, "0");
    return mins + ":" + secs;
  }

  function wrapParagraphsForCanvas(ctx, rawText, maxTextWidth, isVertical) {
    if (!isVertical) {
      return [rawText.replace(/\s*\n+\s*/g, "   •   ")];
    }
    var lines = [];
    var paragraphs = String(rawText || "").split("\n");
    paragraphs.forEach(function(para) {
      if (!para.trim()) {
        lines.push("");
        return;
      }
      var words = para.split(/\s+/);
      var currentLine = "";
      for (var i = 0; i < words.length; i++) {
        var testLine = currentLine ? (currentLine + " " + words[i]) : words[i];
        var metrics = ctx.measureText(testLine);
        if (metrics.width > maxTextWidth && currentLine) {
          lines.push(currentLine);
          currentLine = words[i];
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);
    });
    return lines.length ? lines : [""];
  }

  function renderFrameToCanvas(dt) {
    if (!recordCanvas || !recordCtx) return;
    var dpr = recordCanvas._dpr || 1;
    var w = recordCanvas._cssW || (recordCanvas.width / dpr);
    var h = recordCanvas._cssH || (recordCanvas.height / dpr);
    var ctx = recordCtx;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.clearRect(0, 0, w, h);

    // Draw background inside the exact frame box
    var radius = Math.max(0, state.brTl || 10);
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(0, 0, w, h, radius);
    } else {
      ctx.rect(0, 0, w, h);
    }
    ctx.clip();

    if (state.bgMode === "linear") {
      var radAngle = ((state.gradAngle || 135) - 90) * Math.PI / 180;
      var cx = w / 2, cy = h / 2;
      var len = Math.max(w, h);
      var grad = ctx.createLinearGradient(
        cx - Math.cos(radAngle) * len / 2,
        cy - Math.sin(radAngle) * len / 2,
        cx + Math.cos(radAngle) * len / 2,
        cy + Math.sin(radAngle) * len / 2
      );
      var a = (state.gradAlpha || 100) / 100;
      grad.addColorStop(0, "hsla(" + state.g1Hue + "," + state.g1Sat + "%," + state.g1Light + "%," + a + ")");
      grad.addColorStop(1, "hsla(" + state.g2Hue + "," + state.g2Sat + "%," + state.g2Light + "%," + a + ")");
      ctx.fillStyle = grad;
    } else if (state.bgMode === "radial") {
      var rgrad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, Math.max(w, h) * 0.65);
      var ra = (state.gradAlpha || 100) / 100;
      rgrad.addColorStop(0, "hsla(" + state.g1Hue + "," + state.g1Sat + "%," + state.g1Light + "%," + ra + ")");
      rgrad.addColorStop(1, "hsla(" + state.g2Hue + "," + state.g2Sat + "%," + state.g2Light + "%," + ra + ")");
      ctx.fillStyle = rgrad;
    } else if (state.bgMode === "solid" && state.autoGradCSS) {
      var gAuto = state.autoGradObj || { h1: 230, h2: 275, h3: 315, s1: 88, s2: 92, l1: 18, l2: 34, angle: 135, hueShift: 0 };
      var hs = gAuto.hueShift || 0;
      var radA = (((gAuto.angle || 135) + hs - 90) * Math.PI) / 180;
      var aGrad = ctx.createLinearGradient(
        w / 2 - Math.cos(radA) * Math.max(w, h) / 2,
        h / 2 - Math.sin(radA) * Math.max(w, h) / 2,
        w / 2 + Math.cos(radA) * Math.max(w, h) / 2,
        h / 2 + Math.sin(radA) * Math.max(w, h) / 2
      );
      aGrad.addColorStop(0, "hsl(" + (((gAuto.h1 || 230) + hs) % 360) + "," + (gAuto.s1 || 88) + "%," + (gAuto.l1 || 18) + "%)");
      aGrad.addColorStop(0.5, "hsl(" + (((gAuto.h2 || 275) + hs) % 360) + "," + (gAuto.s2 || 92) + "%," + Math.min(96, ((gAuto.l1 || 18) + (gAuto.l2 || 34)) / 2 + 6) + "%)");
      aGrad.addColorStop(1, "hsl(" + (((gAuto.h3 || 315) + hs) % 360) + "," + (gAuto.s2 || 92) + "%," + (gAuto.l2 || 34) + "%)");
      ctx.fillStyle = aGrad;
    } else {
      ctx.fillStyle = state.bgModesData.solid.bgImageUrl ? "transparent" : (state.boxBgColor || "#f3f4f6");
    }
    ctx.fillRect(0, 0, w, h);
    var bgImgEl = document.getElementById("bgImageLayer");
    if (state.bgMode === "solid" && state.bgModesData.solid.bgImageUrl && bgImgEl && bgImgEl.complete && bgImgEl.naturalWidth > 0) {
      ctx.save();
      ctx.globalAlpha = (state.bgModesData.solid.bgImageOpacity !== undefined ? state.bgModesData.solid.bgImageOpacity : 100) / 100;
      ctx.drawImage(bgImgEl, 0, 0, w, h);
      ctx.restore();
    }
    if (state.bgEffect && state.bgEffect !== "none") {
      stepAndRenderBgEffects(ctx, w, h, dt);
    }

    // Exact font metrics matching the live DOM preview
    var computedStyle = previewTextEl ? window.getComputedStyle(previewTextEl) : null;
    var fontPx = Math.max(12, state.fontSize || 22);
    var lineStep = fontPx * (state.lineHeight || 1.6);
    var padX = state.padX || 16;
    var padY = state.padY || 14;
    var bw = state.borderWidth || 0;
    var totalPadX = padX + bw;
    var totalPadY = padY + bw;
    var innerW = Math.max(40, w - totalPadX * 2);
    var isVertical = (state.direction === "up" || state.direction === "down");

    var fontFamilyStr = (state.fontFamily && state.fontFamily !== "default") ? state.fontFamily : ((computedStyle && computedStyle.fontFamily) || "'IBM Plex Sans Condensed', 'Inter', Arial, sans-serif");
    ctx.font = (state.fontWeight || "700") + " " + fontPx + "px " + fontFamilyStr;
    if ("letterSpacing" in ctx) {
      ctx.letterSpacing = (state.letterSpacing || 0) + "px";
    }
    ctx.fillStyle = state.fontColor || "#111827";
    ctx.textBaseline = "top";

    if (state.textShadowBlur || state.textShadowX || state.textShadowY) {
      ctx.shadowColor = state.textShadowColor || "#000000";
      ctx.shadowOffsetX = state.textShadowX || 0;
      ctx.shadowOffsetY = state.textShadowY || 0;
      ctx.shadowBlur = state.textShadowBlur || 0;
    } else {
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    }

    var rawText = (state.text || DEFAULT_TEXT).trim();
    var spdFactor = (state.textEffect === "scroll_slow_cinema") ? 0.55 : ((state.textEffect === "scroll_turbo_marquee") ? 1.85 : 1.0);
    var pxPerSec = Math.max(1.5, (state.speed || 7) * 1.35 * spdFactor);

    // Clip strictly to inner padding area so text stays ultra-clean inside frame border
    ctx.save();
    ctx.beginPath();
    ctx.rect(totalPadX, totalPadY, innerW, Math.max(20, h - totalPadY * 2));
    ctx.clip();

    ctx.shadowColor = "transparent";
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    var sheet = getOrBuildTextSheetCanvas(ctx, rawText, innerW, fontPx, lineStep, fontFamilyStr, isVertical, dpr);
    var sCssW = sheet._cssW || innerW;
    var sCssH = sheet._cssH || lineStep;

    if (isVertical) {
      var gap = 28;
      var cycleH = sCssH + gap;

      if (state.isRunning) {
        if (state.direction === "up") {
          recordScrollPos += pxPerSec * dt;
          if (recordScrollPos >= cycleH) recordScrollPos -= cycleH;
        } else {
          recordScrollPos -= pxPerSec * dt;
          if (recordScrollPos <= 0) recordScrollPos += cycleH;
        }
      }

      [-cycleH, 0, cycleH].forEach(function(offsetBase) {
        var dy = totalPadY + offsetBase - recordScrollPos;
        if (dy + sCssH >= totalPadY - 20 && dy <= h - totalPadY + 20) {
          ctx.drawImage(sheet, totalPadX, dy, sCssW, sCssH);
        }
      });
    } else {
      var gapH = 60;
      var cycleW = sCssW + gapH;

      if (state.isRunning) {
        if (state.direction === "left") {
          recordScrollPos += pxPerSec * dt;
          if (recordScrollPos >= cycleW) recordScrollPos -= cycleW;
        } else {
          recordScrollPos -= pxPerSec * dt;
          if (recordScrollPos <= 0) recordScrollPos += cycleW;
        }
      }

      var cy = totalPadY + Math.max(0, (h - totalPadY * 2 - sCssH) / 2);
      [-cycleW, 0, cycleW].forEach(function(oxBase) {
        var dx = totalPadX + oxBase - recordScrollPos;
        if (dx + sCssW >= totalPadX - 30 && dx <= w - totalPadX + 30) {
          ctx.drawImage(sheet, dx, cy, sCssW, sCssH);
        }
      });
    }
    ctx.restore();

    // Draw crisp frame border on top
    if (bw > 0 && state.borderStyle !== "none") {
      ctx.shadowColor = "transparent";
      ctx.shadowBlur = 0;
      ctx.strokeStyle = state.borderColor || "#4ade80";
      ctx.lineWidth = bw;
      var halfBw = bw / 2;
      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(halfBw, halfBw, w - bw, h - bw, Math.max(0, radius - halfBw));
      } else {
        ctx.rect(halfBw, halfBw, w - bw, h - bw);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  var textSheetCanvas = null;
  var textSheetCtx = null;
  var textSheetKey = "";

  function getOrBuildTextSheetCanvas(ctx, rawText, innerW, fontPx, lineStep, fontFamilyStr, isVertical, targetScale) {
    var scale = Math.max(2, Math.min(4, targetScale || 3));
    var key = [
      rawText, innerW, fontPx, lineStep, fontFamilyStr,
      state.fontWeight || "700", state.letterSpacing || 0,
      state.fontColor || "#111827", state.textAlign || "center",
      state.textShadowBlur || 0, state.textShadowX || 0, state.textShadowY || 0,
      state.textShadowColor || "#000000", isVertical ? "V" : "H", scale
    ].join("|");

    if (textSheetCanvas && textSheetKey === key) {
      return textSheetCanvas;
    }

    var lines = wrapParagraphsForCanvas(ctx, rawText, innerW, isVertical);
    var sheetW = Math.max(80, Math.ceil(innerW));
    var sheetH = Math.max(40, Math.ceil(lines.length * lineStep + fontPx));

    if (!isVertical) {
      ctx.save();
      ctx.font = (state.fontWeight || "700") + " " + fontPx + "px " + fontFamilyStr;
      sheetW = Math.max(120, Math.ceil(ctx.measureText(lines[0] || "").width + 24));
      sheetH = Math.max(40, Math.ceil(lineStep + fontPx));
      ctx.restore();
    }

    if (!textSheetCanvas) {
      textSheetCanvas = document.createElement("canvas");
      textSheetCtx = textSheetCanvas.getContext("2d");
    }
    textSheetCanvas.width = Math.max(2, Math.round(sheetW * scale));
    textSheetCanvas.height = Math.max(2, Math.round(sheetH * scale));
    textSheetCanvas._scale = scale;
    textSheetCanvas._cssW = sheetW;
    textSheetCanvas._cssH = sheetH;
    textSheetCanvas._lines = lines;

    var sctx = textSheetCtx;
    sctx.save();
    sctx.setTransform(scale, 0, 0, scale, 0, 0);
    sctx.imageSmoothingEnabled = true;
    sctx.imageSmoothingQuality = "high";
    sctx.clearRect(0, 0, sheetW, sheetH);
    sctx.font = (state.fontWeight || "700") + " " + fontPx + "px " + fontFamilyStr;
    if ("letterSpacing" in sctx) {
      sctx.letterSpacing = (state.letterSpacing || 0) + "px";
    }
    sctx.fillStyle = state.fontColor || "#111827";
    sctx.textBaseline = "top";

    if (state.textShadowBlur || state.textShadowX || state.textShadowY) {
      sctx.shadowColor = state.textShadowColor || "#000000";
      sctx.shadowOffsetX = state.textShadowX || 0;
      sctx.shadowOffsetY = state.textShadowY || 0;
      sctx.shadowBlur = state.textShadowBlur || 0;
    }

    if (isVertical) {
      sctx.textAlign = (state.textAlign === "left") ? "left" : ((state.textAlign === "right") ? "right" : "center");
      var sx = (state.textAlign === "left") ? 0 : ((state.textAlign === "right") ? sheetW : sheetW / 2);
      var halfLead = Math.max(0, (lineStep - fontPx) * 0.35);
      for (var i = 0; i < lines.length; i++) {
        sctx.fillText(lines[i], sx, halfLead + i * lineStep);
      }
    } else {
      sctx.textAlign = "left";
      sctx.fillText(lines[0] || "", 0, Math.max(0, (lineStep - fontPx) * 0.35));
    }
    sctx.restore();

    textSheetKey = key;
    return textSheetCanvas;
  }

  function recordLoop(ts) {
    if (!isRecording) return;
    if (!recordLastTs) recordLastTs = ts;
    var rawDt = (ts - recordLastTs) / 1000;
    recordLastTs = ts;
    var dt = (rawDt > 0 && rawDt < 0.05) ? rawDt : (1 / 60);
    renderFrameToCanvas(dt);
    recordAnimId = requestAnimationFrame(recordLoop);
  }

  function triggerVideoDownload(url, ext) {
    var a = document.createElement("a");
    a.href = url;
    a.download = "scrolling-text-video-HD-" + Date.now() + "." + ext;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function startFrameRecording() {
    if (!previewWrapper) return;
    if (typeof MediaRecorder === "undefined" || !HTMLCanvasElement.prototype.captureStream) {
      showToast("Video recording is not supported on this browser.", true);
      return;
    }

    // Hide any old overlay video and ensure scrolling is ON
    if (inFrameOverlay) inFrameOverlay.style.display = "none";
    if (inFrameOverlayVideo) inFrameOverlayVideo.pause();
    if (!state.isRunning) {
      state.isRunning = true;
      syncPlayPauseUI();
    }

    var rect = previewWrapper.getBoundingClientRect();
    var cssW = Math.max(240, Math.round(rect.width || 360));
    var cssH = Math.max(120, Math.round(rect.height || 220));
    if (cssW % 2 !== 0) cssW += 1;
    if (cssH % 2 !== 0) cssH += 1;

    // Ultra-crisp HD Retina scale (minimum 3x or devicePixelRatio, capped at 1440px width for smooth 30/60fps encoding)
    var dpr = Math.max(3, Math.ceil(window.devicePixelRatio || 3));
    if (cssW * dpr > 1920) {
      dpr = Math.max(3, Math.floor(1920 / cssW));
    }

    var w = cssW * dpr;
    var h = cssH * dpr;
    if (w % 2 !== 0) w += 1;
    if (h % 2 !== 0) h += 1;

    recordCanvas = document.createElement("canvas");
    recordCanvas.width = w;
    recordCanvas.height = h;
    recordCanvas._cssW = cssW;
    recordCanvas._cssH = cssH;
    recordCanvas._dpr = dpr;
    recordCtx = recordCanvas.getContext("2d", { alpha: false });

    // Lock exact start offset from current preview position at the moment Start is clicked
    var _wR = previewWrapper.getBoundingClientRect();
    var _tR = previewTextEl ? previewTextEl.getBoundingClientRect() : _wR;
    var _bw0 = state.borderWidth || 0;
    var _py0 = state.padY || 4;
    var _px0 = state.padX || 16;
    if (state.direction === "up" || state.direction === "down") {
      recordScrollPos = (_bw0 + _py0) - (_tR.top - _wR.top);
    } else {
      recordScrollPos = (_bw0 + _px0) - (_tR.left - _wR.left);
    }
    if (typeof recordScrollPos !== "number" || isNaN(recordScrollPos)) {
      recordScrollPos = 0;
    }
    textSheetKey = "";
    renderFrameToCanvas(0);

    var stream = recordCanvas.captureStream(60);
    var mimeTypes = [
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
      "video/mp4"
    ];
    var chosenMime = "";
    for (var i = 0; i < mimeTypes.length; i++) {
      if (MediaRecorder.isTypeSupported(mimeTypes[i])) {
        chosenMime = mimeTypes[i];
        break;
      }
    }

    // High 10 Mbps bitrate so Hindi/English text has zero pixelation or blur!
    var highBitrate = 20000000;
    recordedChunks = [];
    try {
      mediaRecorder = chosenMime
        ? new MediaRecorder(stream, { mimeType: chosenMime, videoBitsPerSecond: highBitrate })
        : new MediaRecorder(stream, { videoBitsPerSecond: highBitrate });
    } catch (e) {
      try {
        mediaRecorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      } catch (e2) {
        mediaRecorder = new MediaRecorder(stream);
      }
    }

    lastRecordedExt = (mediaRecorder.mimeType && mediaRecorder.mimeType.indexOf("mp4") !== -1) ? "mp4" : "webm";

    mediaRecorder.ondataavailable = function(ev) {
      if (ev.data && ev.data.size > 0) {
        recordedChunks.push(ev.data);
      }
    };

    mediaRecorder.onstop = function() {
      if (recordAnimId) cancelAnimationFrame(recordAnimId);
      clearInterval(recordTimerInterval);
      if (cancelRecordingWithoutVideo) {
        cancelRecordingWithoutVideo = false;
        recordedChunks = [];
        recordBadge.textContent = "00:00";
        recordBadge.style.color = "var(--muted)";
        recordBtnLabel.textContent = "Start";
        recordBtn.style.background = "linear-gradient(120deg,#dc2626,#ef4444,#f87171)";
        showToast("Recording Cancelled — No Video Created");
        return;
      }

      var finalMime = (mediaRecorder && mediaRecorder.mimeType) || (lastRecordedExt === "mp4" ? "video/mp4" : "video/webm");
      var blob = new Blob(recordedChunks, { type: finalMime });
      if (!blob.size) {
        recordBadge.textContent = "00:00";
        recordBadge.style.color = "var(--muted)";
        showToast("No video frames captured. Record for at least 1 second.", true);
        return;
      }
      if (lastRecordedBlobUrl) {
        URL.revokeObjectURL(lastRecordedBlobUrl);
      }
      lastRecordedBlobUrl = URL.createObjectURL(blob);

      // 1) Auto-download crisp HD video immediately
      triggerVideoDownload(lastRecordedBlobUrl, lastRecordedExt);

      // 2) Load in player & play inside the exact frame preview box
      recordedVideoBox.style.display = "block";
      recordedPlayer.src = lastRecordedBlobUrl;
      recordedPlayer.currentTime = 0;
      recordedPlayer.load();
      recordedPlayer.onloadeddata = function() {
        try { recordedPlayer.currentTime = 0; } catch (e0) {}
      };
      recordedPlayer.play().catch(function() {});

      if (inFrameOverlay) {
        inFrameOverlay.style.display = "none";
      }

      recordBadge.textContent = "HD Saved!";
      recordBadge.style.color = "#22c55e";
      showToast("Crystal Clear HD Video Downloaded!");
    };

    cancelRecordingWithoutVideo = false;
    recordLastTs = 0;
    recordStartTime = Date.now();
    isRecording = true;
    recordedChunks = [];
    mediaRecorder.start(100);

    recordBtnLabel.textContent = "Stop";
    recordBtn.style.background = "linear-gradient(120deg,#15803d,#16a34a,#22c55e)";
    recordBadge.textContent = "REC 00:00";
    recordBadge.style.color = "#ef4444";

    clearInterval(recordTimerInterval);
    recordTimerInterval = setInterval(function() {
      if (!isRecording) return;
      recordBadge.textContent = "REC " + formatTimer(Date.now() - recordStartTime);
    }, 500);

    showToast("Recording Crisp HD Video...");
    recordAnimId = requestAnimationFrame(recordLoop);
  }

  function stopFrameRecording() {
    if (!isRecording) return;
    isRecording = false;
    if (recordAnimId) cancelAnimationFrame(recordAnimId);
    clearInterval(recordTimerInterval);
    if (mediaRecorder && mediaRecorder.state !== "inactive") {
      try { mediaRecorder.requestData(); } catch (e) {}
      mediaRecorder.stop();
    }
    recordBtnLabel.textContent = "Start";
    recordBtn.style.background = "linear-gradient(120deg,#dc2626,#ef4444,#f87171)";
  }

  if (recordBtn) {
    recordBtn.addEventListener("click", function() {
      if (!isRecording) startFrameRecording();
      else stopFrameRecording();
    });
  }

  if (downloadVideoBtn) {
    downloadVideoBtn.addEventListener("click", function() {
      if (!lastRecordedBlobUrl) {
        showToast("Record a video first!", true);
        return;
      }
      triggerVideoDownload(lastRecordedBlobUrl, lastRecordedExt);
      showToast("Downloading Video...");
    });
  }

  function hideVideoSectionsAndResetRecordUI() {
    if (inFrameOverlay) inFrameOverlay.style.display = "none";
    if (inFrameOverlayVideo) {
      try { inFrameOverlayVideo.pause(); inFrameOverlayVideo.removeAttribute("src"); inFrameOverlayVideo.load(); } catch (e) {}
    }
    if (recordedVideoBox) recordedVideoBox.style.display = "none";
    if (recordedPlayer) {
      try { recordedPlayer.pause(); } catch (e) {}
    }
    if (recordBtnLabel) recordBtnLabel.textContent = "Start";
    if (recordBtn) recordBtn.style.background = "linear-gradient(120deg,#dc2626,#ef4444,#f87171)";
    if (recordBadge) {
      recordBadge.textContent = "00:00";
      recordBadge.style.color = "var(--muted)";
    }
  }

  var closeRecordedVideoBoxBtn = document.getElementById("closeRecordedVideoBoxBtn");
  if (closeRecordedVideoBoxBtn) {
    closeRecordedVideoBoxBtn.addEventListener("click", function() {
      if (recordedVideoBox) recordedVideoBox.style.display = "none";
      if (recordedPlayer) {
        try { recordedPlayer.pause(); } catch (e) {}
      }
      if (inFrameOverlay) inFrameOverlay.style.display = "none";
      if (inFrameOverlayVideo) {
        try { inFrameOverlayVideo.pause(); } catch (e) {}
      }
    });
  }

  if (cancelRecordBtn) {
    cancelRecordBtn.addEventListener("click", function() {
      if (isRecording) {
        cancelRecordingWithoutVideo = true;
        isRecording = false;
        if (recordAnimId) cancelAnimationFrame(recordAnimId);
        clearInterval(recordTimerInterval);
        if (mediaRecorder && mediaRecorder.state !== "inactive") {
          try { mediaRecorder.stop(); } catch (e) {}
        }
      }
      hideVideoSectionsAndResetRecordUI();
      showToast("Video & Timer Reset to Normal!");
    });
  }


  // Border Gradient & Background Image Controls
  var bdrGradToggle = document.getElementById("border-grad-toggle");
  if (bdrGradToggle) {
    bdrGradToggle.addEventListener("change", function(e) {
      state.borderGradEnabled = e.target.checked;
      updateScrollPreview(false);
    });
  }
  var bdrG1 = document.getElementById("border-grad-color1");
  if (bdrG1) {
    bdrG1.addEventListener("input", function(e) {
      state.borderGradColor1 = e.target.value;
      updateScrollPreview(false);
    });
  }
  var bdrG2 = document.getElementById("border-grad-color2");
  if (bdrG2) {
    bdrG2.addEventListener("input", function(e) {
      state.borderGradColor2 = e.target.value;
      updateScrollPreview(false);
    });
  }
  var bgImgFile = document.getElementById("bg-image-file");
  if (bgImgFile) {
    bgImgFile.addEventListener("change", function(e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        var dataUrl = ev.target.result || "";
        state.bgImageUrl = dataUrl;
        state.bgModesData.solid.bgImageUrl = dataUrl;
        state.bgMode = "solid";
        updateScrollPreview(false);
        showToast("Background Image Applied!");
      };
      reader.readAsDataURL(f);
    });
  }
  var clearBgImgBtn = document.getElementById("clear-bg-img-btn");
  if (clearBgImgBtn) {
    clearBgImgBtn.addEventListener("click", function() {
      state.bgImageUrl = "";
      state.bgModesData.solid.bgImageUrl = "";
      if (bgImgFile) bgImgFile.value = "";
      updateScrollPreview(false);
      showToast("Background Image Removed");
    });
  }


  // Two-way sync for Border Tab sliders
  [
    ["bdr-w-tab", "bdrWTabVal", "border-width", "bwVal", "borderWidth"],
    ["bdr-tl-tab", "bdrTlTabVal", "br-tl", "brTlVal", "brTl"],
    ["bdr-tr-tab", "bdrTrTabVal", "br-tr", "brTrVal", "brTr"],
    ["bdr-bl-tab", "bdrBlTabVal", "br-bl", "brBlVal", "brBl"],
    ["bdr-br-tab", "bdrBrTabVal", "br-br", "brBrVal", "brBr"]
  ].forEach(function(pair) {
    var tabSlider = document.getElementById(pair[0]);
    var tabVal = document.getElementById(pair[1]);
    var mainSlider = document.getElementById(pair[2]);
    var mainVal = document.getElementById(pair[3]);
    var propName = pair[4];
    if (tabSlider) {
      tabSlider.addEventListener("input", function() {
        var v = parseInt(tabSlider.value, 10);
        state[propName] = v;
        if (tabVal) tabVal.textContent = v;
        if (mainSlider) mainSlider.value = v;
        if (mainVal) mainVal.textContent = v;
        updateScrollPreview(false);
      });
    }
    if (mainSlider) {
      mainSlider.addEventListener("input", function() {
        var v = parseInt(mainSlider.value, 10);
        if (tabSlider) tabSlider.value = v;
        if (tabVal) tabVal.textContent = v;
      });
    }
  });


  // 1,500+ Instant Random Luxury Gradient Generator + Live Slider Sync
  var gradClickCounter = 0;
  var luxuryGradPalettes = [
    { h1: 230, h2: 275, h3: 315, s1: 88, s2: 92, l1: 12, l2: 28, angle: 135, styleType: "tri" },   // VIP Midnight Velvet
    { h1: 340, h2: 22,  h3: 46,  s1: 92, s2: 96, l1: 22, l2: 54, angle: 125, styleType: "tri" },   // VIP Royal Sunset Gold
    { h1: 165, h2: 195, h3: 225, s1: 88, s2: 85, l1: 14, l2: 42, angle: 145, styleType: "tri" },   // VIP Emerald Sapphire
    { h1: 44,  h2: 28,  h3: 12,  s1: 94, s2: 88, l1: 14, l2: 46, angle: 120, styleType: "tri" },   // VIP Obsidian & 24K Gold
    { h1: 198, h2: 255, h3: 315, s1: 78, s2: 84, l1: 86, l2: 93, angle: 135, styleType: "tri" },   // Smart Pastel Aurora
    { h1: 42,  h2: 24,  h3: 348, s1: 88, s2: 82, l1: 86, l2: 92, angle: 115, styleType: "tri" },   // Smart Champagne Rose
    { h1: 278, h2: 328, h3: 18,  s1: 94, s2: 90, l1: 28, l2: 52, angle: 60,  styleType: "radial" },// VIP Neon Orchid Radial
    { h1: 192, h2: 228, h3: 268, s1: 92, s2: 88, l1: 16, l2: 44, angle: 210, styleType: "radial" },// VIP Deep Cyber Ocean
    { h1: 130, h2: 175, h3: 210, s1: 75, s2: 80, l1: 85, l2: 92, angle: 130, styleType: "tri" },   // Smart Mint Aqua Light
    { h1: 350, h2: 285, h3: 240, s1: 85, s2: 90, l1: 15, l2: 34, angle: 150, styleType: "tri" }    // VIP Ruby Amethyst Dark
  ];

  var autoGradBtn = document.getElementById("autoRandomGradBtn");
  if (autoGradBtn) {
    autoGradBtn.addEventListener("click", function() {
      gradClickCounter++;
      state.bgMode = "solid";
      var gObj;
      if (gradClickCounter % 2 === 1) {
        var preset = luxuryGradPalettes[Math.floor(gradClickCounter / 2) % luxuryGradPalettes.length];
        gObj = {
          h1: preset.h1, h2: preset.h2, h3: preset.h3,
          s1: preset.s1, s2: preset.s2,
          l1: preset.l1, l2: preset.l2,
          angle: preset.angle,
          hueShift: 0,
          alpha: 100,
          styleType: preset.styleType,
          midBoost: 6
        };
      } else {
        // 1,500+ algorithmic combinations across Dark, VIP Neon, Premium Gold/Royal, and Light/Pastel
        var mood = gradClickCounter % 4;
        var h1 = (gradClickCounter * 53 + Math.floor(Math.random() * 360)) % 360;
        var h2 = (h1 + 38 + ((gradClickCounter * 31) % 145)) % 360;
        var h3 = (h2 + 42 + ((gradClickCounter * 17) % 130)) % 360;
        var s1, l1, s2, l2;

        if (mood === 0) {
          // Dark Luxury
          s1 = 72 + (gradClickCounter % 26);
          l1 = 9 + (gradClickCounter % 15);
          s2 = 78 + ((gradClickCounter * 3) % 20);
          l2 = 20 + ((gradClickCounter * 5) % 20);
        } else if (mood === 1) {
          // VIP Vibrant
          s1 = 84 + (gradClickCounter % 16);
          l1 = 36 + (gradClickCounter % 20);
          s2 = 88 + ((gradClickCounter * 7) % 12);
          l2 = 50 + ((gradClickCounter * 9) % 22);
        } else if (mood === 2) {
          // Premium Royal / Sunset
          h1 = (25 + gradClickCounter * 19) % 360;
          h2 = (h1 + 34) % 360;
          s1 = 80 + (gradClickCounter % 18);
          l1 = 22 + (gradClickCounter % 22);
          s2 = 84 + ((gradClickCounter * 2) % 16);
          l2 = 52 + ((gradClickCounter * 4) % 24);
        } else {
          // Light Soft Pastel
          s1 = 55 + (gradClickCounter % 38);
          l1 = 82 + (gradClickCounter % 12);
          s2 = 60 + ((gradClickCounter * 3) % 35);
          l2 = 88 + ((gradClickCounter * 2) % 9);
        }

        var styleChoices = ["tri", "linear", "radial"];
        gObj = {
          h1: h1, h2: h2, h3: h3,
          s1: s1, s2: s2,
          l1: l1, l2: l2,
          angle: (gradClickCounter * 29) % 360,
          hueShift: 0,
          alpha: 100,
          styleType: styleChoices[gradClickCounter % styleChoices.length],
          midBoost: 6
        };
      }

      state.autoGradObj = gObj;
      state.autoGradCSS = buildAutoGradCSSFromObj(gObj);
      setSolidSliderLabels(true);

      // Sync the 4 sliders underneath so user can smoothly rotate angle/hue, saturation, lightness & alpha!
      var avgLight = Math.round((gObj.l1 + gObj.l2) / 2);
      var syncGradSliders = {
        "solid-hue": ["solidHueVal", gObj.hueShift],
        "solid-sat": ["solidSatVal", gObj.s1],
        "solid-light": ["solidLightVal", avgLight],
        "solid-alpha": ["solidAlphaVal", 100]
      };
      Object.keys(syncGradSliders).forEach(function(id) {
        var el = document.getElementById(id);
        var vEl = document.getElementById(syncGradSliders[id][0]);
        if (el) el.value = syncGradSliders[id][1];
        if (vEl) vEl.textContent = syncGradSliders[id][1];
      });

      updateScrollPreview(false);
    });
  }

  var singleRandBtn = document.getElementById("singleRandomColorBtn");
  if (singleRandBtn) {
    singleRandBtn.addEventListener("click", function() {
      state.bgMode = "solid";
      state.autoGradCSS = "";
      state.autoGradObj = null;
      setSolidSliderLabels(false);

      var rHue = Math.floor(Math.random() * 360);
      var rSat = 65 + Math.floor(Math.random() * 30);
      var rLight = 38 + Math.floor(Math.random() * 34);
      var rHex = hslToHex(rHue, rSat, rLight);

      var sObj = state.bgModesData.solid;
      sObj.boxBgColor = rHex;
      sObj.solidHue = rHue;
      sObj.solidSat = rSat;
      sObj.solidLight = rLight;
      sObj.solidAlpha = 100;
      sObj._userTuned = true;

      state.boxBgColor = rHex;
      state.solidHue = rHue;
      state.solidSat = rSat;
      state.solidLight = rLight;
      state.solidAlpha = 100;

      var picker = document.getElementById("button-bg-color");
      if (picker) picker.value = rHex;

      var syncSolid = {
        "solid-hue": ["solidHueVal", rHue],
        "solid-sat": ["solidSatVal", rSat],
        "solid-light": ["solidLightVal", rLight],
        "solid-alpha": ["solidAlphaVal", 100]
      };
      Object.keys(syncSolid).forEach(function(kId) {
        var elS = document.getElementById(kId);
        var vElS = document.getElementById(syncSolid[kId][0]);
        if (elS) elS.value = syncSolid[kId][1];
        if (vElS) vElS.textContent = syncSolid[kId][1];
      });

      updateScrollPreview(false);
    });
  }


  // 7. 260+ ANIMATED BACKGROUND EFFECTS ENGINE (Color Rain, Colliding Popping Bubbles, Flying Colors, Flowers, Squares, Rain, Stars, etc.)
  var BG_EFFECTS_LIST = (function() {
    var list = [{ id: "none", name: "None (Off)" }];
    var categories = [
      // A. Color Rain & Paint Shower (ऊपर से कलर की बारिश) - 35 effects
      ["color_rain_holi", "Holi Color Rain Shower"],
      ["color_rain_rainbow", "Rainbow Paint Rain"],
      ["color_rain_neon", "Neon Color Drops Rain"],
      ["color_rain_gold", "24K Gold Color Rain"],
      ["color_rain_pink", "Pink Gulal Color Rain"],
      ["color_rain_blue", "Sky Blue Color Rain"],
      ["color_rain_purple", "Royal Purple Color Rain"],
      ["color_rain_emerald", "Emerald Green Color Rain"],
      ["color_rain_sunset", "Sunset Orange Color Rain"],
      ["color_rain_pastel", "Pastel Color Mist Rain"],
      ["color_splash_multi", "Multi-Color Splash Drops"],
      ["color_splash_neon", "Cyber Color Splash"],
      ["color_splash_gold", "Golden Foil Splash"],
      ["color_streak_rainbow", "Rainbow Light Streaks"],
      ["color_streak_vip", "VIP Color Beam Rain"],
      ["color_dots_rain", "Falling Color Confetti Dots"],
      ["color_prism_rain", "Prism Spectrum Rain"],
      ["color_berry_rain", "Berry Velvet Color Rain"],
      ["color_citrus_rain", "Citrus Yellow-Orange Rain"],
      ["color_aqua_rain", "Aqua Turquoise Color Rain"],
      ["color_ruby_rain", "Ruby Crimson Color Rain"],
      ["color_lavender_rain", "Lavender Lilac Color Rain"],
      ["color_peach_rain", "Peach Coral Color Rain"],
      ["color_mint_rain", "Fresh Mint Color Rain"],
      ["color_magenta_rain", "Magenta Glow Color Rain"],
      ["color_silver_rain", "Silver Shimmer Color Rain"],
      ["color_copper_rain", "Rose-Gold Copper Rain"],
      ["color_candy_rain", "Candy Pop Color Rain"],
      ["color_aurora_rain", "Aurora Borealis Color Rain"],
      ["color_galaxy_rain", "Cosmic Galaxy Color Rain"],
      ["color_velvet_rain", "Velvet Royal Color Rain"],
      ["color_festive_rain", "Festive Celebration Color Rain"],
      ["color_bridal_rain", "Bridal Rose-Gold Color Rain"],
      ["color_electric_rain", "Electric Voltage Color Rain"],
      ["color_dream_rain", "Dreamy Watercolor Rain"],

      // B. Colliding & Popping Bubbles (बबल आपस में टकराकर फूटने वाले) - 30 effects
      ["pop_bubble_glass", "Colliding Pop Glass Bubbles"],
      ["pop_bubble_neon", "Colliding Pop Neon Bubbles"],
      ["pop_bubble_gold", "Colliding Pop Gold Bubbles"],
      ["pop_bubble_rainbow", "Colliding Pop Rainbow Bubbles"],
      ["pop_bubble_pink", "Colliding Pop Pink Bubbles"],
      ["pop_bubble_blue", "Colliding Pop Aqua Bubbles"],
      ["pop_bubble_purple", "Colliding Pop Violet Bubbles"],
      ["pop_bubble_emerald", "Colliding Pop Emerald Bubbles"],
      ["pop_bubble_pearl", "Colliding Pop Pearl Bubbles"],
      ["pop_bubble_champagne", "Popping Champagne Fizz Bubbles"],
      ["pop_bubble_soda", "Popping Citrus Soda Bubbles"],
      ["pop_bubble_berry", "Popping Berry Bubbles"],
      ["pop_bubble_candy", "Popping Candy Soap Bubbles"],
      ["pop_bubble_cyber", "Popping Cyber Plasma Bubbles"],
      ["pop_bubble_vip", "VIP Bursting Luxury Bubbles"],
      ["bubble_soft_float", "Gentle Floating Glass Bubbles"],
      ["bubble_neon_float", "Glowing VIP Neon Bubbles"],
      ["bubble_gold_float", "Royal Golden Bubbles"],
      ["bubble_rainbow_float", "Iridescent Soap Bubbles"],
      ["bubble_heart_inside", "Love Heart-in-Bubble"],
      ["bubble_star_inside", "Starlight-in-Bubble"],
      ["bubble_flower_inside", "Flower-in-Bubble"],
      ["bubble_diamond_inside", "Diamond-in-Bubble"],
      ["bubble_double_ring", "Double Halo Ring Bubbles"],
      ["bubble_pastel_dream", "Pastel Dream Bubbles"],
      ["bubble_midnight_glow", "Midnight Glow Bubbles"],
      ["bubble_crystal_clear", "Crystal Dew Bubbles"],
      ["bubble_magic_mist", "Magic Fairy Bubbles"],
      ["bubble_sparkle_burst", "Sparkle Burst Bubbles"],
      ["bubble_mega_party", "Mega Party Popping Bubbles"],

      // C. Flying Upward Colors & Sparks (कुछ कलर ऊपर से / नीचे से उड़ते रंग) - 30 effects
      ["fly_color_holi", "Flying Holi Color Clouds"],
      ["fly_color_rainbow", "Rising Rainbow Color Orbs"],
      ["fly_color_neon", "Rising Neon Color Sparks"],
      ["fly_color_gold", "Ascending 24K Gold Dust"],
      ["fly_color_pink", "Floating Pink Color Blooms"],
      ["fly_color_cyan", "Rising Electric Cyan Mist"],
      ["fly_color_purple", "Floating Amethyst Glow"],
      ["fly_color_fire", "Rising Fire Ember Colors"],
      ["fly_color_aurora", "Floating Aurora Color Waves"],
      ["fly_color_confetti", "Flying Party Color Ribbons"],
      ["fly_color_bubbles", "Rising Color Fizz Orbs"],
      ["fly_color_lanterns", "Ascending Sky Color Lanterns"],
      ["fly_color_feathers", "Floating Rainbow Feathers"],
      ["fly_color_pollen", "Sunlit Color Pollen Drift"],
      ["fly_color_stardust", "Rising Galaxy Color Stardust"],
      ["fly_color_silk", "Flying Silk Color Petals"],
      ["fly_color_candy", "Floating Candy Color Dots"],
      ["fly_color_mint", "Rising Cool Mint Sparks"],
      ["fly_color_sunset", "Floating Sunset Coral Glow"],
      ["fly_color_royal", "VIP Royal Gold-Purple Drift"],
      ["fly_color_prism", "Floating Prism Color Shards"],
      ["fly_color_bokeh", "Rising Soft Color Bokeh"],
      ["fly_color_hearts", "Floating Color Love Sparks"],
      ["fly_color_stars", "Ascending Color Starlight"],
      ["fly_color_dandelion", "Drifting Color Dandelion Seeds"],
      ["fly_color_smoke", "Soft Pastel Color Mist"],
      ["fly_color_glitter", "Rising Diamond Color Glitter"],
      ["fly_color_festive", "Festive Diya Color Sparks"],
      ["fly_color_bridal", "Wedding Rose-Gold Drift"],
      ["fly_color_ultra", "Ultra Multi-Color Swirl"],

      // D. Flowers & Blossoms (फूल और पंखुड़ियाँ) - 45 effects
      ["flower_red_rose", "Red Rose Flowers"],
      ["flower_pink_rose", "Pink Velvet Roses"],
      ["flower_white_rose", "White Bridal Roses"],
      ["flower_yellow_rose", "Yellow Friendship Roses"],
      ["flower_sakura", "Pink Sakura Cherry Blossoms"],
      ["flower_lotus_pink", "Sacred Pink Lotus Flowers"],
      ["flower_lotus_gold", "Golden Royal Lotus"],
      ["flower_sunflower", "Bright Golden Sunflowers"],
      ["flower_marigold_orange", "Orange Marigold (Genda)"],
      ["flower_marigold_yellow", "Yellow Marigold Festive"],
      ["flower_jasmine", "Fragrant White Jasmine"],
      ["flower_lavender", "Purple Lavender Blooms"],
      ["flower_hibiscus_red", "Tropical Red Hibiscus"],
      ["flower_hibiscus_pink", "Tropical Pink Hibiscus"],
      ["flower_tulip_red", "Spring Red Tulips"],
      ["flower_tulip_pink", "Spring Pink Tulips"],
      ["flower_tulip_yellow", "Spring Yellow Tulips"],
      ["flower_daisy_white", "White & Gold Daisies"],
      ["flower_orchid_purple", "Royal Purple Orchids"],
      ["flower_lily_white", "Pure White Lilies"],
      ["flower_bluebell", "Sky Bluebell Blossoms"],
      ["flower_peony_pink", "Lush Pink Peonies"],
      ["flower_dahlia_mix", "Vibrant Dahlia Garden"],
      ["flower_carnation", "Sweet Pink Carnations"],
      ["flower_blossom_gold", "24K Gold Foil Flowers"],
      ["flower_neon_cyber", "Glowing Neon Cyber Flowers"],
      ["flower_pastel_spring", "Pastel Spring Bouquet"],
      ["flower_wedding_mix", "Royal Wedding Flower Shower"],
      ["flower_garden_rainbow", "Multi-Color Garden Flowers"],
      ["flower_clover_lucky", "Lucky Four-Leaf Clovers"],
      ["petal_red_rose", "Falling Red Rose Petals"],
      ["petal_pink_sakura", "Drifting Sakura Petals"],
      ["petal_gold_silk", "Golden Silk Flower Petals"],
      ["petal_white_bridal", "White Wedding Petals"],
      ["petal_peach_blossom", "Peach Blossom Petals"],
      ["petal_lavender_mist", "Lavender Flower Petals"],
      ["petal_marigold_shower", "Marigold Petal Shower"],
      ["petal_rainbow_mix", "Rainbow Flower Petals"],
      ["leaf_autumn_maple", "Autumn Maple Leaves"],
      ["leaf_fresh_green", "Fresh Green Forest Leaves"],
      ["leaf_golden_royal", "Golden Royal Laurel Leaves"],
      ["leaf_mint_herbal", "Cool Mint Leaves"],
      ["leaf_sakura_green", "Spring Leaf & Blossom"],
      ["feather_white_angel", "Soft White Angel Feathers"],
      ["feather_peacock_vip", "Peacock Royal Feathers"],

      // E. Squares, Cubes & Geometric Shapes (स्क्वायर और ज्यामितीय इफेक्ट) - 35 effects
      ["square_glass_float", "Floating Glass Squares"],
      ["square_neon_grid", "Cyber Neon Squares"],
      ["square_gold_foil", "24K Gold Foil Squares"],
      ["square_rainbow_pop", "Rainbow Pastel Squares"],
      ["square_outline_pulse", "Glowing Outline Squares"],
      ["square_rotating_3d", "Spinning 3D Tilt Squares"],
      ["square_confetti_party", "Square Party Confetti"],
      ["square_pixel_retro", "Retro Pixel Art Blocks"],
      ["square_matrix_green", "Matrix Digital Squares"],
      ["square_cyber_cyan", "Electric Cyan Squares"],
      ["square_magenta_vip", "VIP Magenta Squares"],
      ["square_white_frost", "Frosted Ice Squares"],
      ["square_amber_warm", "Warm Amber Glass Squares"],
      ["square_emerald_gem", "Emerald Crystal Squares"],
      ["square_sapphire_deep", "Sapphire Blue Squares"],
      ["square_ruby_glow", "Ruby Red Glow Squares"],
      ["square_mini_spark", "Mini Glitter Squares"],
      ["square_colliding_box", "Colliding Bouncing Squares"],
      ["diamond_crystal_white", "Crystal White Diamonds"],
      ["diamond_gold_vip", "VIP Golden Diamonds"],
      ["diamond_ruby_emerald", "Ruby & Emerald Gems"],
      ["diamond_neon_prism", "Neon Prism Diamonds"],
      ["triangle_prism_light", "Prism Light Triangles"],
      ["triangle_neon_cyber", "Cyber Laser Triangles"],
      ["triangle_gold_royal", "Royal Golden Triangles"],
      ["hexagon_honeycomb", "Golden Honeycomb Hexagons"],
      ["hexagon_tech_cyan", "Tech Grid Hexagons"],
      ["hexagon_neon_purple", "Neon Violet Hexagons"],
      ["ring_neon_halo", "Glowing Neon Halo Rings"],
      ["ring_gold_wedding", "Golden Wedding Rings"],
      ["ring_ripple_aqua", "Expanding Water Ripples"],
      ["cross_plus_sparkle", "Floating Plus Sparkles"],
      ["cross_neon_medical", "Cyber Plus Grid Sparks"],
      ["cube_wireframe_vip", "VIP Wireframe Cubes"],
      ["geo_mega_mix", "Geometric All-Shapes Mix"],

      // F. Classic Rain, Weather & Nature (बारिश, बर्फ, तितलियाँ) - 30 effects
      ["rain_monsoon_gentle", "Gentle Monsoon Rain"],
      ["rain_heavy_storm", "Heavy Crystal Rain"],
      ["rain_neon_cyber", "Cyberpunk Neon Rain"],
      ["rain_golden_shimmer", "Golden Shimmer Rain"],
      ["rain_rose_pink", "Pink Romantic Rain"],
      ["rain_diagonal_wind", "Windy Slant Rain"],
      ["water_droplets_clear", "Crystal Water Droplets"],
      ["snow_winter_soft", "Soft Winter Snowflakes"],
      ["snow_ice_crystal", "Ice Crystal Snow"],
      ["snow_arctic_flurry", "Arctic Snow Flurries"],
      ["snow_golden_holiday", "Golden Holiday Snow"],
      ["butterfly_blue_morpho", "Blue Morpho Butterflies"],
      ["butterfly_golden_monarch", "Golden Monarch Butterflies"],
      ["butterfly_pink_fairy", "Pink Fairy Butterflies"],
      ["butterfly_rainbow_garden", "Rainbow Garden Butterflies"],
      ["butterfly_white_pearl", "White Pearl Butterflies"],
      ["firefly_warm_gold", "Warm Golden Fireflies"],
      ["firefly_forest_green", "Forest Green Fireflies"],
      ["firefly_electric_cyan", "Electric Cyan Fireflies"],
      ["firefly_magenta_magic", "Magical Pink Fireflies"],
      ["dandelion_white_seeds", "Floating Dandelion Seeds"],
      ["dandelion_gold_wishes", "Golden Wish Seeds"],
      ["cloud_fluffy_mini", "Drifting Fluffy Mini Clouds"],
      ["cloud_pastel_pink", "Pastel Sunset Clouds"],
      ["sunbeam_morning_motes", "Morning Sunbeam Motes"],
      ["ember_fire_glow", "Glowing Fire Embers"],
      ["ember_volcanic_sparks", "Volcanic Lava Sparks"],
      ["aurora_northern_orbs", "Northern Lights Orbs"],
      ["mist_ocean_breeze", "Ocean Breeze Mist"],
      ["nature_garden_harmony", "Nature Garden Full Mix"],

      // G. Hearts, Stars, Celebration & VIP Luxury (दिल, सितारे, जश्न) - 55 effects
      ["heart_romantic_red", "Romantic Red Hearts"],
      ["heart_sweet_pink", "Sweet Pink Hearts"],
      ["heart_vip_gold", "VIP Golden Hearts"],
      ["heart_glowing_neon", "Glowing Neon Hearts"],
      ["heart_rainbow_love", "Rainbow Love Hearts"],
      ["heart_white_bridal", "Pure White Bridal Hearts"],
      ["heart_purple_royal", "Royal Purple Hearts"],
      ["heart_floating_burst", "Popping Love Hearts"],
      ["star_twinkling_gold", "Twinkling 24K Gold Stars"],
      ["star_silver_night", "Silver Night Sky Stars"],
      ["star_cyber_neon", "Cyber Neon Stars"],
      ["star_rainbow_magic", "Rainbow Magic Stars"],
      ["star_shooting_trails", "Shooting Star Trails"],
      ["sparkle_fairy_dust", "Fairy Magic Sparkles"],
      ["sparkle_diamond_glitter", "Diamond Dust Glitters"],
      ["sparkle_gold_shimmer", "24K Gold Shimmer Glitters"],
      ["sparkle_rose_gold", "Rose-Gold Shimmer Dust"],
      ["bokeh_warm_sunset", "Warm Sunset Bokeh"],
      ["bokeh_ocean_blue", "Oceanic Blue Bokeh"],
      ["bokeh_vip_purple", "VIP Purple-Gold Bokeh"],
      ["bokeh_soft_dream", "Soft Dreamy Pastel Bokeh"],
      ["bokeh_emerald_night", "Emerald Night Bokeh"],
      ["confetti_party_mix", "Celebration Party Confetti"],
      ["confetti_gold_foil", "VIP Gold Foil Confetti"],
      ["confetti_pastel_ribbon", "Pastel Ribbon Confetti"],
      ["confetti_neon_club", "Neon Club Confetti"],
      ["balloon_party_mix", "Floating Party Balloons"],
      ["balloon_pastel_soft", "Soft Pastel Balloons"],
      ["balloon_gold_black", "VIP Gold & White Balloons"],
      ["music_notes_classic", "Floating Music Notes"],
      ["music_notes_gold", "Golden Melody Notes"],
      ["music_notes_neon", "Neon DJ Beat Notes"],
      ["crown_royal_gold", "Royal VIP Golden Crowns"],
      ["coin_shining_gold", "Shining 24K Gold Coins"],
      ["moon_crescent_gold", "Golden Crescent Moons"],
      ["eid_moon_stars", "Eid Mubarak Moon & Stars"],
      ["diwali_diya_lights", "Festive Diwali Glow Lights"],
      ["lantern_sky_warm", "Floating Sky Lanterns"],
      ["ribbon_swirl_festive", "Festive Swirl Ribbons"],
      ["galaxy_cosmic_dust", "Cosmic Galaxy Stardust"],
      ["planet_mini_orbs", "Mini Space Planet Orbs"],
      ["candy_sweet_dots", "Sweet Candy Dots"],
      ["berry_velvet_orbs", "Berry Velvet Orbs"],
      ["champagne_gold_fizz", "Champagne Gold Fizz"],
      ["pearl_bridal_shimmer", "Bridal Pearl Shimmer"],
      ["amethyst_crystal_glow", "Amethyst Crystal Glow"],
      ["sapphire_wave_sparks", "Sapphire Wave Sparks"],
      ["emerald_mist_orbs", "Emerald Mist Orbs"],
      ["amber_warm_droplets", "Warm Amber Droplets"],
      ["starlight_midnight_mist", "Midnight Starlight Mist"],
      ["floral_love_combo", "Flowers + Hearts Romantic Mix"],
      ["bubble_star_combo", "Bubbles + Stars Dream Mix"],
      ["color_flower_combo", "Color Rain + Flowers Mix"],
      ["square_bubble_combo", "Squares + Popping Bubbles"],
      ["vip_grand_celebration", "VIP Grand Celebration All-In-One"]
    ];

    for (var i = 0; i < categories.length; i++) {
      list.push({ id: categories[i][0], name: (i + 1) + ". " + categories[i][1] });
    }
    return list;
  })();

  var bgEffBtn = document.getElementById("bgEffectBtn");
  var bgEffRadioModal = document.getElementById("bgEffRadioModal");
  var bgEffRadioList = document.getElementById("bgEffRadioList");

  function closeBgEffRadioPicker() {
    if (!bgEffRadioModal) return;
    bgEffRadioModal.classList.remove("open");
    bgEffRadioModal.style.display = "none";
  }

  function openBgEffRadioPicker() {
    var modal = document.getElementById("bgEffRadioModal");
    var listEl = document.getElementById("bgEffRadioList");
    var triggerBtn = document.getElementById("bgEffectBtn");
    if (!modal || !listEl) return;

    if (modal.parentNode !== document.body) {
      document.body.appendChild(modal);
    }

    listEl.innerHTML = BG_EFFECTS_LIST.map(function(ef) {
      var isAct = (state.bgEffect === ef.id);
      return '<button type="button" class="bg-radio-row' + (isAct ? ' active' : '') + '" data-eff-id="' + ef.id + '">' +
        '<span class="bg-radio-label">' + ef.name + '</span>' +
        '<span class="bg-radio-circle"></span>' +
      '</button>';
    }).join("");

    listEl.querySelectorAll(".bg-radio-row").forEach(function(row) {
      row.addEventListener("click", function() {
        var chosenId = row.getAttribute("data-eff-id");
        var lblEl = row.querySelector(".bg-radio-label");
        state.bgEffect = chosenId;
        if (triggerBtn && lblEl) triggerBtn.textContent = lblEl.textContent;
        modal.classList.remove("open");
        modal.style.display = "none";
        resetBgEffectParticles();
      });
    });

    modal.classList.add("open");
    modal.style.display = "flex";
    var activeRow = listEl.querySelector(".bg-radio-row.active");
    if (activeRow) {
      activeRow.scrollIntoView({ block: "center" });
    }
  }

  document.addEventListener("click", function(e) {
    var btn = e.target && e.target.closest ? e.target.closest("#bgEffectBtn") : null;
    if (btn) {
      e.preventDefault();
      openBgEffRadioPicker();
      return;
    }
    var modal = document.getElementById("bgEffRadioModal");
    if (modal && e.target === modal) {
      modal.classList.remove("open");
      modal.style.display = "none";
    }
  });

  bindSlider("bg-effect-speed", "bgEffectSpeedVal", "bgEffectSpeed", parseInt);
  bindSlider("bg-effect-angle", "bgEffectAngleVal", "bgEffectAngle", parseInt);
  bindSlider("bg-effect-size", "bgEffectSizeVal", "bgEffectSize", parseInt);

  var bgEffectParticles = [];
  var bgBurstSparks = [];
  var bgEffectCanvas = document.getElementById("bgEffectCanvas");
  var bgEffectCtx = bgEffectCanvas ? bgEffectCanvas.getContext("2d") : null;
  var bgEffectLastTs = 0;

  function getEffectPalette(effId) {
    if (effId.indexOf("holi") !== -1 || effId.indexOf("rainbow") !== -1 || effId.indexOf("multi") !== -1 || effId.indexOf("prism") !== -1 || effId.indexOf("party") !== -1 || effId.indexOf("festive") !== -1 || effId.indexOf("candy") !== -1 || effId.indexOf("ultra") !== -1 || effId.indexOf("celebration") !== -1) {
      return ["#ff0055", "#ffbe0b", "#00f5d4", "#8338ec", "#ff5400", "#3a86ff", "#06d6a0"];
    }
    if (effId.indexOf("gold") !== -1 || effId.indexOf("amber") !== -1 || effId.indexOf("coin") !== -1 || effId.indexOf("crown") !== -1 || effId.indexOf("sun") !== -1 || effId.indexOf("marigold") !== -1 || effId.indexOf("champagne") !== -1 || effId.indexOf("diwali") !== -1 || effId.indexOf("lantern") !== -1) {
      return ["#fbbf24", "#f59e0b", "#fde68a", "#d97706", "#fffbeb"];
    }
    if (effId.indexOf("red") !== -1 || effId.indexOf("rose") !== -1 || effId.indexOf("ruby") !== -1 || effId.indexOf("lava") !== -1 || effId.indexOf("fire") !== -1 || effId.indexOf("ember") !== -1 || effId.indexOf("hibiscus") !== -1) {
      return ["#f43f5e", "#e11d48", "#fb7185", "#fda4af", "#f97316"];
    }
    if (effId.indexOf("pink") !== -1 || effId.indexOf("sakura") !== -1 || effId.indexOf("peach") !== -1 || effId.indexOf("orchid") !== -1 || effId.indexOf("peony") !== -1 || effId.indexOf("carnation") !== -1 || effId.indexOf("magenta") !== -1) {
      return ["#f472b6", "#ec4899", "#fbcfe8", "#f9a8d4", "#e879f9"];
    }
    if (effId.indexOf("green") !== -1 || effId.indexOf("emerald") !== -1 || effId.indexOf("mint") !== -1 || effId.indexOf("clover") !== -1 || effId.indexOf("leaf") !== -1) {
      return ["#10b981", "#34d399", "#6ee7b7", "#059669", "#a7f3d0"];
    }
    if (effId.indexOf("blue") !== -1 || effId.indexOf("cyan") !== -1 || effId.indexOf("sapphire") !== -1 || effId.indexOf("water") !== -1 || effId.indexOf("aqua") !== -1 || effId.indexOf("ocean") !== -1) {
      return ["#38bdf8", "#0ea5e9", "#7dd3fc", "#2563eb", "#bae6fd"];
    }
    if (effId.indexOf("purple") !== -1 || effId.indexOf("lavender") !== -1 || effId.indexOf("amethyst") !== -1 || effId.indexOf("violet") !== -1 || effId.indexOf("berry") !== -1) {
      return ["#a855f7", "#c084fc", "#e879f9", "#7e22ce", "#f3e8ff"];
    }
    if (effId.indexOf("white") !== -1 || effId.indexOf("snow") !== -1 || effId.indexOf("pearl") !== -1 || effId.indexOf("jasmine") !== -1 || effId.indexOf("diamond") !== -1 || effId.indexOf("cloud") !== -1 || effId.indexOf("silver") !== -1 || effId.indexOf("bridal") !== -1) {
      return ["#ffffff", "#f1f5f9", "#e2e8f0", "#cbd5e1", "#e0f2fe"];
    }
    if (effId.indexOf("neon") !== -1 || effId.indexOf("cyber") !== -1 || effId.indexOf("matrix") !== -1 || effId.indexOf("electric") !== -1) {
      return ["#00ff88", "#00e5ff", "#ff007f", "#ffe600", "#b366ff"];
    }
    return ["#f43f5e", "#fbbf24", "#38bdf8", "#a855f7", "#10b981", "#f472b6"];
  }

  function getEffectBehavior(effId) {
    if (effId.indexOf("pop_") !== -1 || effId.indexOf("colliding") !== -1 || effId.indexOf("burst") !== -1) return "collide_pop";
    if (effId.indexOf("fly_color") !== -1) return "fly_up";
    if (effId.indexOf("color_rain") !== -1 || effId.indexOf("color_splash") !== -1 || effId.indexOf("color_streak") !== -1) return "color_rain";
    return "normal";
  }

  function getEffectShapeType(effId) {
    if (effId.indexOf("color_rain") !== -1 || effId.indexOf("color_splash") !== -1 || effId.indexOf("color_streak") !== -1) return "color_drop";
    if (effId.indexOf("fly_color") !== -1) return "color_puff";
    if (effId.indexOf("flower") !== -1 || effId.indexOf("daisy") !== -1 || effId.indexOf("tulip") !== -1 || effId.indexOf("orchid") !== -1 || effId.indexOf("clover") !== -1 || effId.indexOf("lotus") !== -1 || effId.indexOf("rose") !== -1 && effId.indexOf("petal") === -1 && effId.indexOf("rain") === -1) return "flower";
    if (effId.indexOf("petal") !== -1 || effId.indexOf("leaf") !== -1 || effId.indexOf("feather") !== -1) return "petal";
    if (effId.indexOf("heart") !== -1) return "heart";
    if (effId.indexOf("star") !== -1 || effId.indexOf("sparkle") !== -1 || effId.indexOf("cross") !== -1) return "star";
    if (effId.indexOf("snow") !== -1) return "snow";
    if (effId.indexOf("butterfly") !== -1) return "butterfly";
    if (effId.indexOf("diamond") !== -1) return "diamond";
    if (effId.indexOf("square") !== -1 || effId.indexOf("pixel") !== -1 || effId.indexOf("confetti") !== -1 || effId.indexOf("cube") !== -1) return "rect";
    if (effId.indexOf("triangle") !== -1) return "triangle";
    if (effId.indexOf("hexagon") !== -1) return "hexagon";
    if (effId.indexOf("ring") !== -1 || effId.indexOf("ripple") !== -1) return "ring";
    if (effId.indexOf("rain") !== -1 || effId.indexOf("drop") !== -1) return "rain";
    if (effId.indexOf("music") !== -1) return "music";
    if (effId.indexOf("crown") !== -1) return "crown";
    if (effId.indexOf("moon") !== -1) return "moon";
    if (effId.indexOf("firefl") !== -1 || effId.indexOf("bokeh") !== -1 || effId.indexOf("ember") !== -1 || effId.indexOf("aurora") !== -1 || effId.indexOf("diya") !== -1 || effId.indexOf("lantern") !== -1) return "glow";
    if (effId.indexOf("combo") !== -1 || effId.indexOf("mix") !== -1 || effId.indexOf("celebration") !== -1 || effId.indexOf("harmony") !== -1) return "mix";
    return "bubble";
  }

  function resetBgEffectParticles() {
    var count = 30;
    var palette = getEffectPalette(state.bgEffect || "none");
    bgBurstSparks = [];
    bgEffectParticles = Array.from({ length: count }, function(_, idx) {
      var spreadAngle = (Math.random() - 0.5) * 1.4;
      return {
        x: Math.random(),
        y: Math.random(),
        sizeScale: 0.65 + Math.random() * 0.75,
        speedFactor: 0.65 + Math.random() * 0.85,
        vxJitter: Math.cos(spreadAngle) * (0.4 + Math.random() * 0.6),
        vyJitter: Math.sin(spreadAngle) * (0.4 + Math.random() * 0.6),
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 1.4 + Math.random() * 2.2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 2.4,
        alpha: 0.55 + Math.random() * 0.4,
        color: palette[idx % palette.length],
        subType: idx % 5,
        popCooldown: 0
      };
    });
  }
  resetBgEffectParticles();

  function spawnBurstSparks(x, y, color, radius) {
    for (var s = 0; s < 7; s++) {
      var ang = (s * Math.PI * 2) / 7 + Math.random() * 0.4;
      var spd = 25 + Math.random() * 45;
      bgBurstSparks.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: Math.max(1.5, radius * 0.28),
        color: color,
        life: 0.35 + Math.random() * 0.2,
        maxLife: 0.55
      });
    }
  }

  function drawSingleEffectParticle(ctx, p, px, py, shapeType) {
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.alpha;
    var baseSz = state.bgEffectSize || 7;
    var r = Math.max(2, baseSz * p.sizeScale);

    if (shapeType === "mix") {
      var mixShapes = ["flower", "heart", "star", "rect", "bubble"];
      shapeType = mixShapes[p.subType % mixShapes.length];
    }

    if (shapeType === "color_drop") {
      // Crisp HD paint/color raindrop with clean edge
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.45);
      ctx.bezierCurveTo(r * 0.85, -r * 0.1, r * 0.75, r * 0.9, 0, r * 0.9);
      ctx.bezierCurveTo(-r * 0.75, r * 0.9, -r * 0.85, -r * 0.1, 0, -r * 1.45);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.arc(-r * 0.22, r * 0.15, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
    } else if (shapeType === "color_puff") {
      // Soft flying color cloud / Holi powder puff
      var cg = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.4);
      cg.addColorStop(0, p.color);
      cg.addColorStop(0.65, p.color);
      cg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (shapeType === "flower") {
      var petals = 5;
      ctx.fillStyle = p.color;
      for (var i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI * 2) / petals);
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.55, r * 0.34, r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
    } else if (shapeType === "petal") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(r * 0.75, -r * 0.2, 0, r);
      ctx.quadraticCurveTo(-r * 0.75, -r * 0.2, 0, -r);
      ctx.fill();
    } else if (shapeType === "heart") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      var hs = r * 0.58;
      ctx.moveTo(0, hs * 0.7);
      ctx.bezierCurveTo(-hs * 1.4, -hs * 0.5, -hs * 0.6, -hs * 1.5, 0, -hs * 0.5);
      ctx.bezierCurveTo(hs * 0.6, -hs * 1.5, hs * 1.4, -hs * 0.5, 0, hs * 0.7);
      ctx.fill();
    } else if (shapeType === "star") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      for (var s = 0; s < 5; s++) {
        var aOuter = (s * 4 * Math.PI) / 5 - Math.PI / 2;
        var aInner = aOuter + (2 * Math.PI) / 10;
        if (s === 0) ctx.moveTo(Math.cos(aOuter) * r, Math.sin(aOuter) * r);
        else ctx.lineTo(Math.cos(aOuter) * r, Math.sin(aOuter) * r);
        ctx.lineTo(Math.cos(aInner) * (r * 0.42), Math.sin(aInner) * (r * 0.42));
      }
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === "snow") {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.2, r * 0.22);
      for (var k = 0; k < 3; k++) {
        ctx.save();
        ctx.rotate((k * Math.PI) / 3);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
        ctx.restore();
      }
    } else if (shapeType === "butterfly") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(-r * 0.45, -r * 0.2, r * 0.52, r * 0.35, -0.4, 0, Math.PI * 2);
      ctx.ellipse(r * 0.45, -r * 0.2, r * 0.52, r * 0.35, 0.4, 0, Math.PI * 2);
      ctx.ellipse(-r * 0.35, r * 0.3, r * 0.38, r * 0.26, 0.3, 0, Math.PI * 2);
      ctx.ellipse(r * 0.35, r * 0.3, r * 0.38, r * 0.26, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (shapeType === "diamond") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.7, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.7, 0);
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === "rect") {
      ctx.fillStyle = p.color;
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1;
      ctx.fillRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
      ctx.strokeRect(-r * 0.7, -r * 0.7, r * 1.4, r * 1.4);
    } else if (shapeType === "triangle") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.86, r * 0.5);
      ctx.lineTo(-r * 0.86, r * 0.5);
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === "hexagon") {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.2, r * 0.22);
      ctx.beginPath();
      for (var hx = 0; hx < 6; hx++) {
        var ha = (hx * Math.PI) / 3;
        if (hx === 0) ctx.moveTo(Math.cos(ha) * r, Math.sin(ha) * r);
        else ctx.lineTo(Math.cos(ha) * r, Math.sin(ha) * r);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (shapeType === "ring") {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.3, r * 0.24);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
      ctx.stroke();
    } else if (shapeType === "rain") {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.2, r * 0.2);
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.3);
      ctx.lineTo(0, r * 1.3);
      ctx.stroke();
    } else if (shapeType === "music") {
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.3, r * 0.22);
      ctx.beginPath();
      ctx.arc(-r * 0.25, r * 0.45, r * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(r * 0.05, r * 0.45);
      ctx.lineTo(r * 0.05, -r * 0.65);
      ctx.lineTo(r * 0.55, -r * 0.45);
      ctx.stroke();
    } else if (shapeType === "crown") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(-r * 0.75, r * 0.5);
      ctx.lineTo(-r * 0.75, -r * 0.35);
      ctx.lineTo(-r * 0.25, r * 0.05);
      ctx.lineTo(0, -r * 0.55);
      ctx.lineTo(r * 0.25, r * 0.05);
      ctx.lineTo(r * 0.75, -r * 0.35);
      ctx.lineTo(r * 0.75, r * 0.5);
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === "moon") {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.75, 0.3 * Math.PI, 1.7 * Math.PI);
      ctx.arc(r * 0.32, 0, r * 0.58, 1.65 * Math.PI, 0.35 * Math.PI, true);
      ctx.closePath();
      ctx.fill();
    } else if (shapeType === "glow") {
      var rg = ctx.createRadialGradient(0, 0, 1, 0, 0, r * 1.3);
      rg.addColorStop(0, p.color);
      rg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Bubble with glossy highlight
      ctx.strokeStyle = p.color;
      ctx.lineWidth = Math.max(1.2, r * 0.2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha * 0.24;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.88, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = p.alpha * 0.88;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(-r * 0.28, -r * 0.28, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function stepAndRenderBgEffects(ctx, w, h, dt) {
    if (!state.bgEffect || state.bgEffect === "none") return;
    var shapeType = getEffectShapeType(state.bgEffect);
    var behavior = getEffectBehavior(state.bgEffect);
    var baseSpeed = (state.bgEffectSpeed || 2) * 9;
    var baseSz = state.bgEffectSize || 7;
    var rad = ((state.bgEffectAngle !== undefined ? state.bgEffectAngle : 90) * Math.PI) / 180;
    var vxUnit = Math.cos(rad);
    var vyUnit = Math.sin(rad);

    // Move particles
    for (var i = 0; i < bgEffectParticles.length; i++) {
      var p = bgEffectParticles[i];
      p.wobblePhase += p.wobbleSpeed * dt;
      p.rot += p.rotSpeed * dt;
      if (p.popCooldown > 0) p.popCooldown -= dt;

      var moveDist = baseSpeed * p.speedFactor * dt;
      var perpX = -vyUnit * Math.sin(p.wobblePhase) * 9 * dt;
      var perpY = vxUnit * Math.sin(p.wobblePhase) * 9 * dt;

      var px, py;
      if (behavior === "collide_pop") {
        // Multi-directional bouncing bubbles so they collide with each other and pop!
        px = p.x * w + (vxUnit * 0.55 + p.vxJitter) * moveDist;
        py = p.y * h + (vyUnit * 0.55 + p.vyJitter) * moveDist;
        if (px < 8) { px = 8; p.vxJitter = Math.abs(p.vxJitter); }
        if (px > w - 8) { px = w - 8; p.vxJitter = -Math.abs(p.vxJitter); }
        if (py < 8) { py = 8; p.vyJitter = Math.abs(p.vyJitter); }
        if (py > h - 8) { py = h - 8; p.vyJitter = -Math.abs(p.vyJitter); }
      } else if (behavior === "fly_up") {
        // Flying upward / swirling colors
        px = p.x * w + (vxUnit * 0.4 + Math.cos(p.wobblePhase) * 0.65) * moveDist;
        py = p.y * h + (vyUnit * 0.4 - 0.85) * moveDist;
      } else {
        px = p.x * w + vxUnit * moveDist + perpX;
        py = p.y * h + vyUnit * moveDist + perpY;
      }

      var pad = baseSz + 10;
      if (px < -pad) px = w + pad;
      if (px > w + pad) px = -pad;
      if (py < -pad) py = h + pad;
      if (py > h + pad) py = -pad;

      p.x = px / w;
      p.y = py / h;
    }

    // Bubble-to-bubble collision & pop check when behavior === "collide_pop"
    if (behavior === "collide_pop") {
      for (var a = 0; a < bgEffectParticles.length; a++) {
        var pA = bgEffectParticles[a];
        if (pA.popCooldown > 0) continue;
        var ax = pA.x * w, ay = pA.y * h, ar = baseSz * pA.sizeScale;
        for (var b = a + 1; b < bgEffectParticles.length; b++) {
          var pB = bgEffectParticles[b];
          if (pB.popCooldown > 0) continue;
          var bx = pB.x * w, by = pB.y * h, br = baseSz * pB.sizeScale;
          var dx = ax - bx, dy = ay - by;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist > 0 && dist < (ar + br) * 0.95) {
            // Pop both colliding bubbles with spark burst & respawn!
            spawnBurstSparks((ax + bx) * 0.5, (ay + by) * 0.5, pA.color, ar);
            pA.x = Math.random();
            pA.y = Math.random();
            pA.popCooldown = 0.4;
            pB.x = Math.random();
            pB.y = Math.random();
            pB.popCooldown = 0.4;
            break;
          }
        }
      }
    }

    // Draw particles
    for (var j = 0; j < bgEffectParticles.length; j++) {
      var pt = bgEffectParticles[j];
      drawSingleEffectParticle(ctx, pt, pt.x * w, pt.y * h, shapeType);
    }

    // Draw & update burst sparks from popped bubbles
    for (var k = bgBurstSparks.length - 1; k >= 0; k--) {
      var sp = bgBurstSparks[k];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) {
        bgBurstSparks.splice(k, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function animateLiveBgEffects(ts) {
    if (!bgEffectLastTs) bgEffectLastTs = ts;
    var dt = Math.min((ts - bgEffectLastTs) / 1000, 0.1);
    bgEffectLastTs = ts;

    if (bgEffectCanvas && bgEffectCtx && previewWrapper) {
      var cw = previewWrapper.clientWidth || 340;
      var ch = previewWrapper.clientHeight || 220;
      var dpr = Math.max(2, Math.min(4, window.devicePixelRatio || 2));
      var targetW = Math.round(cw * dpr);
      var targetH = Math.round(ch * dpr);
      if (bgEffectCanvas.width !== targetW || bgEffectCanvas.height !== targetH) {
        bgEffectCanvas.width = targetW;
        bgEffectCanvas.height = targetH;
      }
      bgEffectCtx.save();
      bgEffectCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgEffectCtx.imageSmoothingEnabled = true;
      bgEffectCtx.imageSmoothingQuality = "high";
      bgEffectCtx.clearRect(0, 0, cw, ch);
      if (state.bgEffect && state.bgEffect !== "none") {
        stepAndRenderBgEffects(bgEffectCtx, cw, ch, dt);
      }
      bgEffectCtx.restore();
    }
    requestAnimationFrame(animateLiveBgEffects);
  }
  requestAnimationFrame(animateLiveBgEffects);


  // Auto-Cycling Gradient Border Button (#bdrAutoGradBtn)
  var bdrGradClickIdx = 0;
  var bdrGradPresets = [
    "linear-gradient(135deg, #ff0055, #ffbe0b, #00f5d4)",
    "linear-gradient(135deg, #4f46e5, #ec4899, #f59e0b)",
    "linear-gradient(135deg, #10b981, #3b82f6, #8b5cf6)",
    "linear-gradient(135deg, #f97316, #ef4444, #eab308)",
    "linear-gradient(135deg, #06b6d4, #6366f1, #d946ef)",
    "linear-gradient(135deg, #fde047, #fb7185, #38bdf8)"
  ];
  var bdrAutoGradBtn = document.getElementById("bdrAutoGradBtn");
  if (bdrAutoGradBtn) {
    bdrAutoGradBtn.addEventListener("click", function() {
      bdrGradClickIdx++;
      var h1 = (bdrGradClickIdx * 43 + Math.floor(Math.random() * 360)) % 360;
      var h2 = (h1 + 65) % 360;
      var h3 = (h2 + 65) % 360;
      var cssGrad = (bdrGradClickIdx % 2 === 1)
        ? bdrGradPresets[(bdrGradClickIdx / 2) | 0 % bdrGradPresets.length]
        : ("linear-gradient(" + ((bdrGradClickIdx * 35) % 360) + "deg, hsl(" + h1 + ", 92%, 55%), hsl(" + h2 + ", 92%, 55%), hsl(" + h3 + ", 92%, 55%))");
      state.bdrAutoGradCSS = cssGrad;
      if (state.borderWidth < 3) {
        state.borderWidth = 4;
        var bwEl = document.getElementById("border-width");
        var bwValEl = document.getElementById("bwVal");
        var bdrWTabEl = document.getElementById("bdr-w-tab");
        var bdrWTabValEl = document.getElementById("bdrWTabVal");
        if (bwEl) bwEl.value = 4;
        if (bwValEl) bwValEl.textContent = 4;
        if (bdrWTabEl) bdrWTabEl.value = 4;
        if (bdrWTabValEl) bdrWTabValEl.textContent = 4;
      }
      updateScrollPreview(false);
    });
  }

  // Border Roundness Slider (#bdr-round-tab) — makes border rounder as slider increases!
  var bdrRoundSlider = document.getElementById("bdr-round-tab");
  var bdrRoundValEl = document.getElementById("bdrRoundTabVal");
  if (bdrRoundSlider) {
    bdrRoundSlider.addEventListener("input", function() {
      var rVal = parseInt(bdrRoundSlider.value, 10);
      if (bdrRoundValEl) bdrRoundValEl.textContent = rVal;
      state.bdrAutoGradCSS = "";
      state.borderGradEnabled = false;
      var bGradChk = document.getElementById("border-grad-toggle");
      if (bGradChk) bGradChk.checked = false;

      state.brTl = rVal;
      state.brTr = rVal;
      state.brBl = rVal;
      state.brBr = rVal;

      var pairs = [
        ["bdr-tl-tab", "bdrTlTabVal", "br-tl", "brTlVal"],
        ["bdr-tr-tab", "bdrTrTabVal", "br-tr", "brTrVal"],
        ["bdr-bl-tab", "bdrBlTabVal", "br-bl", "brBlVal"],
        ["bdr-br-tab", "bdrBrTabVal", "br-br", "brBrVal"]
      ];
      pairs.forEach(function(p) {
        var s1 = document.getElementById(p[0]);
        var v1 = document.getElementById(p[1]);
        var s2 = document.getElementById(p[2]);
        var v2 = document.getElementById(p[3]);
        if (s1) s1.value = Math.min(60, rVal);
        if (v1) v1.textContent = rVal;
        if (s2) s2.value = Math.min(60, rVal);
        if (v2) v2.textContent = rVal;
      });

      updateScrollPreview(false);
    });
  }

  // Initialize immediately and on DOMContentLoaded / load
  document.querySelectorAll("#textSubModeTabs .txt-sub-tab").forEach(function(tBtn) {
    tBtn.addEventListener("click", function() {
      document.querySelectorAll("#textSubModeTabs .txt-sub-tab").forEach(function(b) { b.classList.remove("active"); });
      tBtn.classList.add("active");
      var sub = tBtn.getAttribute("data-txtsub");
      var pSet = document.getElementById("txtSubPanelSetting");
      var pSty = document.getElementById("txtSubPanelFontStyle");
      var pCol = document.getElementById("txtSubPanelFontColor");
      var pShd = document.getElementById("txtSubPanelFontShadow");
      if (pSet) pSet.style.display = (sub === "setting") ? "block" : "none";
      if (pSty) pSty.style.display = (sub === "fontstyle") ? "block" : "none";
      if (pCol) pCol.style.display = (sub === "fontcolor") ? "block" : "none";
      if (pShd) pShd.style.display = (sub === "fontshadow") ? "block" : "none";
    });
  });

  var fontGradBtn = document.getElementById("fontGradCycleBtn");
  if (fontGradBtn) {
    fontGradBtn.addEventListener("click", function() {
      var grads = [
        "linear-gradient(90deg, #ff0055, #ffbe0b, #00f5d4)",
        "linear-gradient(90deg, #3b82f6, #a855f7, #ec4899)",
        "linear-gradient(90deg, #f97316, #facc15, #ef4444)",
        "linear-gradient(90deg, #10b981, #06b6d4, #3b82f6)",
        "linear-gradient(90deg, #e11d48, #f59e0b, #8b5cf6)"
      ];
      state.fontGradIdx = (state.fontGradIdx + 1) % grads.length;
      state.fontGradCSS = grads[state.fontGradIdx];
      updateScrollPreview(false);
      showToast("Font Gradient Applied!");
    });
  }

  var ENGLISH_FONT_DESIGNS_100 = [
    { value: "normal", label: "Normal (Default)" }
  ].concat([{'value': 'design_1', 'label': '1. Cloud Mist'}, {'value': 'design_2', 'label': '2. Cloud Shadow'}, {'value': 'design_3', 'label': '3. Cloud Breeze'}, {'value': 'design_4', 'label': '4. Cloud Drift'}, {'value': 'design_5', 'label': '5. Cloud Horizon'}, {'value': 'design_6', 'label': '6. Sky Blue'}, {'value': 'design_7', 'label': '7. Sky Glow'}, {'value': 'design_8', 'label': '8. Sky Breeze'}, {'value': 'design_9', 'label': '9. Sky Horizon'}, {'value': 'design_10', 'label': '10. Sky Mist'}, {'value': 'design_11', 'label': '11. Golden Sun'}, {'value': 'design_12', 'label': '12. Golden Glow'}, {'value': 'design_13', 'label': '13. Golden Amber'}, {'value': 'design_14', 'label': '14. Golden Honey'}, {'value': 'design_15', 'label': '15. Golden Silk'}, {'value': 'design_16', 'label': '16. Rose Pink'}, {'value': 'design_17', 'label': '17. Rose Glow'}, {'value': 'design_18', 'label': '18. Rose Velvet'}, {'value': 'design_19', 'label': '19. Rose Coral'}, {'value': 'design_20', 'label': '20. Rose Mist'}, {'value': 'design_21', 'label': '21. Emerald Green'}, {'value': 'design_22', 'label': '22. Emerald Glow'}, {'value': 'design_23', 'label': '23. Emerald Mint'}, {'value': 'design_24', 'label': '24. Emerald Leaf'}, {'value': 'design_25', 'label': '25. Emerald Mist'}, {'value': 'design_26', 'label': '26. Sapphire Blue'}, {'value': 'design_27', 'label': '27. Sapphire Glow'}, {'value': 'design_28', 'label': '28. Sapphire Cobalt'}, {'value': 'design_29', 'label': '29. Sapphire Wave'}, {'value': 'design_30', 'label': '30. Sapphire Mist'}, {'value': 'design_31', 'label': '31. Violet Purple'}, {'value': 'design_32', 'label': '32. Violet Glow'}, {'value': 'design_33', 'label': '33. Violet Plum'}, {'value': 'design_34', 'label': '34. Violet Lilac'}, {'value': 'design_35', 'label': '35. Violet Mist'}, {'value': 'design_36', 'label': '36. Crimson Red'}, {'value': 'design_37', 'label': '37. Crimson Glow'}, {'value': 'design_38', 'label': '38. Crimson Ruby'}, {'value': 'design_39', 'label': '39. Crimson Berry'}, {'value': 'design_40', 'label': '40. Crimson Mist'}, {'value': 'design_41', 'label': '41. Amber Orange'}, {'value': 'design_42', 'label': '42. Amber Glow'}, {'value': 'design_43', 'label': '43. Amber Sunset'}, {'value': 'design_44', 'label': '44. Amber Copper'}, {'value': 'design_45', 'label': '45. Amber Mist'}, {'value': 'design_46', 'label': '46. Teal Aqua'}, {'value': 'design_47', 'label': '47. Teal Glow'}, {'value': 'design_48', 'label': '48. Teal Lagoon'}, {'value': 'design_49', 'label': '49. Teal Frost'}, {'value': 'design_50', 'label': '50. Teal Mist'}, {'value': 'design_51', 'label': '51. Lime Fresh'}, {'value': 'design_52', 'label': '52. Lime Glow'}, {'value': 'design_53', 'label': '53. Lime Citrus'}, {'value': 'design_54', 'label': '54. Lime Meadow'}, {'value': 'design_55', 'label': '55. Lime Mist'}, {'value': 'design_56', 'label': '56. Magenta Pop'}, {'value': 'design_57', 'label': '57. Magenta Glow'}, {'value': 'design_58', 'label': '58. Magenta Orchid'}, {'value': 'design_59', 'label': '59. Magenta Candy'}, {'value': 'design_60', 'label': '60. Magenta Mist'}, {'value': 'design_61', 'label': '61. Indigo Deep'}, {'value': 'design_62', 'label': '62. Indigo Glow'}, {'value': 'design_63', 'label': '63. Indigo Royal'}, {'value': 'design_64', 'label': '64. Indigo Night'}, {'value': 'design_65', 'label': '65. Indigo Mist'}, {'value': 'design_66', 'label': '66. Bronze Warm'}, {'value': 'design_67', 'label': '67. Bronze Glow'}, {'value': 'design_68', 'label': '68. Bronze Earth'}, {'value': 'design_69', 'label': '69. Bronze Spice'}, {'value': 'design_70', 'label': '70. Bronze Mist'}, {'value': 'design_71', 'label': '71. Cyan Bright'}, {'value': 'design_72', 'label': '72. Cyan Glow'}, {'value': 'design_73', 'label': '73. Cyan Ice'}, {'value': 'design_74', 'label': '74. Cyan Spark'}, {'value': 'design_75', 'label': '75. Cyan Mist'}, {'value': 'design_76', 'label': '76. Coral Sunset'}, {'value': 'design_77', 'label': '77. Coral Glow'}, {'value': 'design_78', 'label': '78. Coral Peach'}, {'value': 'design_79', 'label': '79. Coral Blush'}, {'value': 'design_80', 'label': '80. Coral Mist'}, {'value': 'design_81', 'label': '81. Mint Cool'}, {'value': 'design_82', 'label': '82. Mint Glow'}, {'value': 'design_83', 'label': '83. Mint Frost'}, {'value': 'design_84', 'label': '84. Mint Leaf'}, {'value': 'design_85', 'label': '85. Mint Mist'}, {'value': 'design_86', 'label': '86. Plum Rich'}, {'value': 'design_87', 'label': '87. Plum Glow'}, {'value': 'design_88', 'label': '88. Plum Velvet'}, {'value': 'design_89', 'label': '89. Plum Berry'}, {'value': 'design_90', 'label': '90. Plum Mist'}, {'value': 'design_91', 'label': '91. Pearl Soft'}, {'value': 'design_92', 'label': '92. Pearl Glow'}, {'value': 'design_93', 'label': '93. Pearl Cream'}, {'value': 'design_94', 'label': '94. Pearl Ivory'}, {'value': 'design_95', 'label': '95. Pearl Mist'}, {'value': 'design_96', 'label': '96. Charcoal Crisp'}, {'value': 'design_97', 'label': '97. Charcoal Slate'}, {'value': 'design_98', 'label': '98. Charcoal Ink'}, {'value': 'design_99', 'label': '99. Charcoal Shadow'}, {'value': 'design_100', 'label': '100. Charcoal Mist'}]);

  var hindiFontDesignEl = document.getElementById("hindiFontDesignSelect");
  if (hindiFontDesignEl) {
    hindiFontDesignEl.innerHTML = ENGLISH_FONT_DESIGNS_100.map(function(item) {
      return '<option value="' + item.value + '">' + item.label + '</option>';
    }).join("");
    state.hindiFontDesign = "normal";
    hindiFontDesignEl.value = "normal";
    hindiFontDesignEl.addEventListener("change", function(e) {
      state.hindiFontDesign = e.target.value;
      state.fontGradCSS = "";
      updateScrollPreview(false);
    });
  }

  // When user manually picks a solid font color, clear gradient override so chosen color shows immediately
  var fontColorInp = document.getElementById("font-color");
  if (fontColorInp) {
    fontColorInp.addEventListener("input", function() {
      state.fontGradCSS = "";
      if (state.hindiFontDesign === "rainbow" || state.hindiFontDesign === "ice" || state.hindiFontDesign === "fire" || state.hindiFontDesign === "neon" || state.hindiFontDesign === "gold") {
        state.hindiFontDesign = "normal";
        if (hindiFontDesignEl) hindiFontDesignEl.value = "normal";
      }
      updateScrollPreview(false);
    });
  }

  var hlColorInp = document.getElementById("scrollHighlightColor");
  if (hlColorInp) {
    hlColorInp.addEventListener("input", function(e) {
      state.highlightColor = e.target.value;
      if (state.wordHighlightEnabled) updateScrollPreview(false);
    });
  }

  var randHlBtn = document.getElementById("randomHighlightColorBtn");
  if (randHlBtn) {
    var brightHlColors = ["#facc15", "#4ade80", "#38bdf8", "#fb7185", "#c084fc", "#fb923c", "#2dd4bf", "#a3e635", "#f472b6", "#60a5fa"];
    var randHlIdx = 0;
    randHlBtn.addEventListener("click", function() {
      randHlIdx = (randHlIdx + 1 + Math.floor(Math.random() * 4)) % brightHlColors.length;
      var chosenHex = brightHlColors[randHlIdx];
      state.highlightColor = chosenHex;
      if (hlColorInp) hlColorInp.value = chosenHex;
      if (state.wordHighlightEnabled) updateScrollPreview(false);
      showToast("Random Highlight Color Applied!");
    });
  }

  var hlSpanSel = document.getElementById("wordHighlightCountSelect");
  if (hlSpanSel) {
    hlSpanSel.addEventListener("change", function(e) {
      state.wordHighlightSpan = parseInt(e.target.value, 10) || 2;
      if (state.wordHighlightEnabled) updateScrollPreview(false);
    });
  }

  var hlToggleBtn = document.getElementById("scrollHighlightToggleBtn");
  var hlBtnText = document.getElementById("scrollHighlightBtnText");
  if (hlToggleBtn) {
    hlToggleBtn.addEventListener("click", function() {
      state.wordHighlightEnabled = !state.wordHighlightEnabled;
      state.activeWordHighlightIdx = 0;
      if (hlBtnText) {
        hlBtnText.textContent = state.wordHighlightEnabled ? "Highlight: On" : "Highlight: Off";
      }
      hlToggleBtn.style.background = state.wordHighlightEnabled
        ? "linear-gradient(120deg, #ff5e00, #ff8500, #ffb347)"
        : "";
      hlToggleBtn.style.color = state.wordHighlightEnabled ? "#ffffff" : "";
      updateScrollPreview(false);
      showToast(state.wordHighlightEnabled ? "Word Highlight Scroll On" : "Word Highlight Scroll Off");
    });
  }

  var mainTextHomeBtnEl = document.getElementById("mainTextHomeBtn");
  if (mainTextHomeBtnEl) {
    mainTextHomeBtnEl.addEventListener("click", function() {
      var subV = document.getElementById("subPageView");
      if (subV) subV.style.display = "none";
      var fullM = document.getElementById("btnFullPreviewModal");
      if (fullM) fullM.style.display = "none";
      if (typeof closeBgEffRadioPicker === "function") closeBgEffRadioPicker();
      if (typeof closeDrawer === "function") closeDrawer();
      var setTab = document.querySelector('#textSubModeTabs .txt-sub-tab[data-txtsub="setting"]');
      if (setTab) setTab.click();
      var mainEl = document.getElementById("mainBox");
      if (mainEl) mainEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function initAllScrollingStudio() {
    try { applyTheme(); } catch (e) {}
    try {
      if (textInput && !textInput.value) {
        textInput.value = DEFAULT_TEXT;
      }
      state.text = (textInput && textInput.value) || DEFAULT_TEXT;
      updateScrollPreview(true);
    } catch (e) {}
    try { renderHistory(); } catch (e) {}
  }
  initAllScrollingStudio();
  document.addEventListener("DOMContentLoaded", initAllScrollingStudio);
  window.addEventListener("load", initAllScrollingStudio);
})();

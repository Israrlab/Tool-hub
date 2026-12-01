
(function() {
  var h = window.location.hash || "";
  if (h.length > 1 && h !== "#recovery" && h !== "#backup" && h !== "#historySectionBox") {
    window.__OUTER_HASH_ACTIVE__ = true;
    var token = h.substring(1);
    var origSetTimeout = window.setTimeout;
    var origSetInterval = window.setInterval;

    function killHostRedirects() {
      try {
        var maxId = origSetTimeout(function() {}, 0);
        for (var i = 1; i <= maxId + 600; i++) {
          try { clearTimeout(i); } catch (e1) {}
          try { clearInterval(i); } catch (e2) {}
        }
      } catch (e) {}
      try {
        window.setTimeout = function(fn, delay) {
          if (typeof fn === "string") return 0;
          var codeStr = Function.prototype.toString.call(fn);
          if (/pikitemplates|location\.href|location\.replace|location\.assign|redirect/i.test(codeStr)) return 0;
          return origSetTimeout.apply(window, arguments);
        };
        window.setInterval = function(fn, delay) {
          if (typeof fn === "string") return 0;
          var codeStr = Function.prototype.toString.call(fn);
          if (/pikitemplates|location\.href|location\.replace|location\.assign|redirect/i.test(codeStr)) return 0;
          return origSetInterval.apply(window, arguments);
        };
      } catch (e) {}
      try {
        Object.defineProperty(window, "onbeforeunload", { value: null, writable: false });
      } catch (e) {}
    }

    function renderOuterSnippet(content) {
      killHostRedirects();
      document.documentElement.style.cssText = "background:#0f172a !important;color:#f8fafc !important;margin:0;padding:0;overflow:auto !important;";
      document.body.style.cssText = "background:#0f172a !important;color:#f8fafc !important;margin:0;padding:0;min-height:100vh;overflow:auto !important;font-family:'Inter',system-ui,-apple-system,Arial,sans-serif;";
      document.title = "Shared Snippet - Israr Tool Zone";
      document.body.innerHTML = "";

      var bar = document.createElement("div");
      bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#1e293b;border-bottom:1px solid #334155;font-family:'Inter',system-ui,Arial,sans-serif;position:sticky;top:0;z-index:999999;";
      var titleEl = document.createElement("strong");
      titleEl.style.cssText = "font-size:13.5px;color:#f8fafc;font-weight:700;";
      titleEl.textContent = "Shared Snippet - Israr Tool Zone";

      var btnWrap = document.createElement("div");
      btnWrap.style.cssText = "display:flex;gap:8px;";

      var copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.textContent = "Copy Code";
      copyBtn.style.cssText = "padding:7px 14px;border-radius:7px;border:1px solid #475569;background:#334155;color:#f8fafc;font-size:12px;font-weight:700;cursor:pointer;";
      copyBtn.onclick = function() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(content).then(function() {
            copyBtn.textContent = "Copied!";
            origSetTimeout(function() { copyBtn.textContent = "Copy Code"; }, 1600);
          }).catch(fallbackCopy);
        } else { fallbackCopy(); }
        function fallbackCopy() {
          var ta = document.createElement("textarea");
          ta.value = content; document.body.appendChild(ta); ta.select();
          document.execCommand("copy"); ta.remove();
          copyBtn.textContent = "Copied!";
          origSetTimeout(function() { copyBtn.textContent = "Copy Code"; }, 1600);
        }
      };

      var homeBtn = document.createElement("button");
      homeBtn.type = "button";
      homeBtn.textContent = "Open Tool";
      homeBtn.style.cssText = "padding:7px 14px;border-radius:7px;border:none;background:#16a34a;color:#ffffff;font-size:12px;font-weight:700;cursor:pointer;";
      homeBtn.onclick = function() {
        var cleanUrl = window.location.pathname + window.location.search;
        try { history.replaceState(null, "", cleanUrl); } catch (e) {}
        window.location.href = cleanUrl;
      };

      btnWrap.appendChild(copyBtn);
      btnWrap.appendChild(homeBtn);
      bar.appendChild(titleEl);
      bar.appendChild(btnWrap);

      var pre = document.createElement("pre");
      pre.style.cssText = "white-space:pre-wrap;word-wrap:break-word;font-size:14.5px;font-weight:500;line-height:1.7;margin:0;padding:16px 16px 28px 16px;background:#0f172a;color:#f1f5f9;font-family:'Inter',system-ui,-apple-system,Arial,sans-serif;";
      pre.textContent = content;

      var creditBar = document.createElement("div");
      creditBar.style.cssText = "text-align:center;padding:14px 12px 24px;border-top:1px solid #1e293b;color:#94a3b8;font-size:12px;font-weight:600;font-family:'Inter',system-ui,Arial,sans-serif;";
      creditBar.innerHTML = 'Israr Tool Zone &copy; 2024-2026 · Powered by <a href="https://www.technoisrar.in/" target="_blank" rel="noopener noreferrer" style="color:#93c5fd;text-decoration:none;font-weight:700;">www.technoisrar.in</a>';

      document.body.appendChild(bar);
      document.body.appendChild(pre);
      document.body.appendChild(creditBar);
      origSetTimeout(killHostRedirects, 300);
      origSetTimeout(killHostRedirects, 1200);
      origSetTimeout(killHostRedirects, 3000);
    }

    function loadScriptOnce(src, cb) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = cb;
      s.onerror = cb;
      document.head.appendChild(s);
    }

    function lookupShortSnippet(tok) {
      try {
        var sm = JSON.parse(localStorage.getItem("israr_short_snippets_v1") || "{}") || {};
        if (sm[tok] && typeof sm[tok].c === "string") return sm[tok].c;
      } catch (e1) {}
      try {
        var ss = JSON.parse(sessionStorage.getItem("israr_short_snippets_v1") || "{}") || {};
        if (ss[tok] && typeof ss[tok].c === "string") return ss[tok].c;
      } catch (e1b) {}
      try {
        if (window.name && window.name.indexOf("__ISRAR_SNIPPETS__:") === 0) {
          var wn = JSON.parse(window.name.slice(19)) || {};
          if (typeof wn[tok] === "string") return wn[tok];
        }
      } catch (e1c) {}
      try {
        var hist = JSON.parse(localStorage.getItem("israr_paste_history") || "[]") || [];
        for (var i = 0; i < hist.length; i++) {
          if (hist[i] && hist[i].url && hist[i].url.indexOf("#" + tok) !== -1 && typeof hist[i].text === "string") {
            return hist[i].text;
          }
        }
      } catch (e2) {}
      return null;
    }

    var scriptLoadAttempts = 0;

    function tryOuterDecode() {
      try {
        var shortFound = lookupShortSnippet(token);
        if (shortFound !== null) {
          renderOuterSnippet(shortFound);
          return;
        }
        if (token.indexOf("r.") === 0) {
          renderOuterSnippet(decodeURIComponent(token.slice(2)));
          return;
        }
        if (token.indexOf("z.") === 0) {
          if (typeof window.fflate === "undefined") {
            if (scriptLoadAttempts < 2) {
              scriptLoadAttempts++;
              loadScriptOnce("https://cdn.jsdelivr.net/npm/fflate@0.8.2/umd/index.min.js", tryOuterDecode);
              return;
            }
          } else {
            var b64 = token.slice(2).replace(/-/g, "+").replace(/_/g, "/");
            while (b64.length % 4) b64 += "=";
            var binStr = atob(b64);
            var bytes = new Uint8Array(binStr.length);
            for (var i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
            var uncomp = window.fflate.inflateSync(bytes);
            renderOuterSnippet(window.fflate.strFromU8(uncomp));
            return;
          }
        }
        if (typeof window.LZString === "undefined") {
          if (scriptLoadAttempts < 3) {
            scriptLoadAttempts++;
            loadScriptOnce("https://cdnjs.cloudflare.com/ajax/libs/lz-string/1.4.4/lz-string.min.js", tryOuterDecode);
            return;
          }
        } else {
          var lzTok = token.indexOf("l.") === 0 ? token.slice(2) : token;
          var dec = window.LZString.decompressFromEncodedURIComponent(lzTok);
          if (dec !== null && dec !== "") {
            renderOuterSnippet(dec);
            return;
          }
        }
        renderOuterSnippet("Shared Code Link (" + token + "): Please open this link on the same browser where it was generated or click Open Tool.");
      } catch (err) {
        renderOuterSnippet("Shared Code Link (" + token + "): Please open this link on the same browser where it was generated or click Open Tool.");
      }
    }

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", tryOuterDecode);
    } else {
      tryOuterDecode();
    }
  }
})();

/* 1. HASH VIEW MODE (DECOMPRESS SHARED SNIPPET DIRECTLY IN CLEAN BACKGROUND) */
(function() {
  var hostLocation = window.location;
  try {
    if (window.parent && window.parent !== window && window.parent.location) hostLocation = window.parent.location;
  } catch (e) {}
  var hash = hostLocation.hash || window.location.hash || "";
  if (hash.startsWith("#") && hash.length > 1 && hash !== "#recovery" && hash !== "#backup" && hash !== "#historySectionBox") {
    window.__IS_HASH_VIEW__ = true;
    function decodeInnerToken(rawHash) {
      var token = rawHash.substring(1);
      if (token.indexOf("r.") === 0) return decodeURIComponent(token.slice(2));
      if (token.indexOf("z.") === 0) {
        if (typeof fflate === "undefined") return undefined;
        var b64 = token.slice(2).replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        var binStr = atob(b64);
        var bytes = new Uint8Array(binStr.length);
        for (var i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
        return fflate.strFromU8(fflate.inflateSync(bytes));
      }
      if (typeof LZString === "undefined") return undefined;
      var lzTok = token.indexOf("l.") === 0 ? token.slice(2) : token;
      return LZString.decompressFromEncodedURIComponent(lzTok);
    }

    var checkHash = function() {
      try {
        var content = decodeInnerToken(hash);
        if (content === undefined) { setTimeout(checkHash, 40); return; }
        if (content === null) throw new Error("Invalid");
        {
          document.head.innerHTML = "";
          document.body.innerHTML = "";
          document.title = "Shared Snippet - Israr Tool Zone";
          var style = document.createElement("style");
          style.textContent = "body{background:#0d1117;color:#e6edf3;font-family:Consolas,'Courier New',monospace;margin:0;padding:1.5em}pre{white-space:pre-wrap;word-wrap:break-word;font-size:15px}";
          document.head.appendChild(style);
          try { window.stop(); } catch (stErr) {}
          var pre = document.createElement("pre");
          pre.textContent = content;
          document.body.appendChild(pre);
        }
      } catch (e) {
        document.body.innerHTML = '<h1 style="font-family:sans-serif;color:red;text-align:center">ERROR: Could not load content from URL.</h1>';
      }
    };
    checkHash();
  }
})();

/* 2. THREE-LINE DRAWER MENU */
(function() {
  if (window.__IS_HASH_VIEW__) return;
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

/* 3. 30 VIP THEMES & DARK/LIGHT MODE */
(function() {
  if (window.__IS_HASH_VIEW__) return;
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
  try { idx = parseInt(localStorage.getItem("bst_paste_theme_idx") || "1", 10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("bst_paste_dark_mode") !== "false"; } catch (e) {}

  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
    if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
    if (typeof newDark === "boolean") darkOn = newDark;
    try { localStorage.setItem("bst_paste_theme_idx", String(idx)); localStorage.setItem("bst_paste_dark_mode", String(darkOn)); } catch (e) {}
    syncUpperTheme(idx);
  };

  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("bst_paste_theme_idx", String(idx)); } catch (e) {}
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
  window.toggleDarkMode = function() { darkOn = !darkOn; try { localStorage.setItem("bst_paste_dark_mode", String(darkOn)); } catch (e) {} syncUpperTheme(idx); };

  var themeBtn = document.getElementById("vipThemeCycleBtn");
  if (themeBtn) themeBtn.addEventListener("click", window.applyVipThemeMain);
  var darkBtn = document.getElementById("themeToggleBtn");
  if (darkBtn) darkBtn.addEventListener("click", window.toggleDarkMode);

  syncUpperTheme(idx);
})();

/* 4. BACKGROUND BUBBLE CANVAS */
(function() {
  if (window.__IS_HASH_VIEW__) return;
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

/* 5. EXACT PASTE LINK TOOL CORE LOGIC FROM USER'S TOOL (UNCHANGED BEHAVIOR) */
document.addEventListener("DOMContentLoaded", function() {
  if (window.__IS_HASH_VIEW__) return;

  var recoveryModalBtn = document.getElementById("recoveryModalBtn");
  var backupModalBtn = document.getElementById("backupModalBtn");
  var codeInput = document.getElementById("codeInput");
  var generateBtn = document.getElementById("generate-btn");
  var clearBtn = document.getElementById("clear-btn");
  var undoBtn = document.getElementById("undo-btn");
  var copyBtn = document.getElementById("copy-btn");
  var pasteBtn = document.getElementById("paste-btn");
  var originalUrlOutput = document.getElementById("originalUrlOutput");
  var copyUrlBtn = document.getElementById("copy-url-btn");
  var openUrlBtn = document.getElementById("open-url-btn");
  var historyList = document.getElementById("history-list");
  var historyCount = document.getElementById("history-count");
  var historySearch = document.getElementById("history-search");
  var deleteAllBtn = document.getElementById("delete-all-btn");

  function safeCopyText(text, onSuccess) {
    var val = String(text || "");
    if (!val) return;
    var copiedSync = false;
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "0";
      ta.style.top = "0";
      ta.style.width = "2em";
      ta.style.height = "2em";
      ta.style.padding = "0";
      ta.style.border = "none";
      ta.style.outline = "none";
      ta.style.boxShadow = "none";
      ta.style.background = "transparent";
      ta.style.opacity = "0.01";
      ta.style.fontSize = "16px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, val.length);
      copiedSync = document.execCommand("copy");
      ta.remove();
    } catch (e) {}

    if (copiedSync) {
      if (typeof onSuccess === "function") onSuccess();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try { navigator.clipboard.writeText(val).catch(function() {}); } catch (e) {}
      }
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).then(function() {
        if (typeof onSuccess === "function") onSuccess();
      }).catch(function() {});
    }
  }

  var history = [];
  var recoveryTrash = [];
  var progressInterval = null;
  var lastClearedText = "";
  var promptHistory = [codeInput ? codeInput.value : ""];
  var historyIndex = 0;

  try {
    var savedHist = localStorage.getItem("israr_paste_history");
    if (savedHist) history = JSON.parse(savedHist);
    var savedTrash = localStorage.getItem("israr_paste_recovery");
    if (savedTrash) recoveryTrash = JSON.parse(savedTrash);
  } catch (e) { history = []; recoveryTrash = []; }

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

  clearBtn.addEventListener("click", function() {
    if (codeInput.value) lastClearedText = codeInput.value;
    codeInput.value = "";
    originalUrlOutput.value = "";
    openUrlBtn.href = "#";
    undoBtn.disabled = false;
    codeInput.dispatchEvent(new Event("input"));
  });

  var updUndoRedo = function() { undoBtn.disabled = !lastClearedText && historyIndex <= 0; };
  var saveTimeout;
  codeInput.addEventListener("input", function() {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(function() {
      if (historyIndex < promptHistory.length - 1) { promptHistory = promptHistory.slice(0, historyIndex + 1); }
      if (promptHistory[historyIndex] !== codeInput.value) { promptHistory.push(codeInput.value); historyIndex++; }
      updUndoRedo();
    }, 300);
  });

  undoBtn.addEventListener("click", function() {
    if (lastClearedText) { codeInput.value = lastClearedText; lastClearedText = ""; undoBtn.disabled = true; codeInput.dispatchEvent(new Event("input")); return; }
    if (historyIndex > 0) { historyIndex--; codeInput.value = promptHistory[historyIndex]; updUndoRedo(); }
  });

  copyBtn.addEventListener("click", function() {
    if (!codeInput.value) return;
    navigator.clipboard.writeText(codeInput.value).then(function() {
      var o = copyBtn.innerHTML; copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied'; setTimeout(function() { copyBtn.innerHTML = o; }, 2000);
    });
  });

  pasteBtn.addEventListener("click", function() {
    navigator.clipboard.readText().then(function(t) { codeInput.value = t; codeInput.focus(); codeInput.dispatchEvent(new Event("input")); }).catch(function() { alert("Paste permission not available."); });
  });

  function encodeCompactPayload(codeText) {
    var candidates = [];
    try {
      candidates.push("r." + encodeURIComponent(codeText));
    } catch (e) {}
    try {
      if (typeof fflate !== "undefined") {
        var rawBytes = fflate.strToU8(codeText);
        var deflated = fflate.deflateSync(rawBytes, { level: 9 });
        var bin = "";
        for (var i = 0; i < deflated.length; i++) bin += String.fromCharCode(deflated[i]);
        var b64url = btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
        candidates.push("z." + b64url);
      }
    } catch (e) {}
    try {
      if (typeof LZString !== "undefined") {
        candidates.push("l." + LZString.compressToEncodedURIComponent(codeText));
      }
    } catch (e) {}
    candidates.sort(function(a, b) { return a.length - b.length; });
    return candidates[0] || "";
  }

  function decodeCompactPayload(hashPart) {
    if (!hashPart) return "";
    try {
      if (hashPart.indexOf("r.") === 0) return decodeURIComponent(hashPart.slice(2));
      if (hashPart.indexOf("z.") === 0 && typeof fflate !== "undefined") {
        var b64 = hashPart.slice(2).replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        var binStr = atob(b64);
        var bytes = new Uint8Array(binStr.length);
        for (var i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
        return fflate.strFromU8(fflate.inflateSync(bytes));
      }
      if (typeof LZString !== "undefined") {
        var lzTok = hashPart.indexOf("l.") === 0 ? hashPart.slice(2) : hashPart;
        return LZString.decompressFromEncodedURIComponent(lzTok) || "";
      }
    } catch (e) {}
    return "";
  }

  function getHostPageBaseUrl() {
    var shareBase = window.location.href;
    try {
      if (window.parent && window.parent !== window && window.parent.location && window.parent.location.href) {
        shareBase = window.parent.location.href;
      }
    } catch (e) {
      if (document.referrer) shareBase = document.referrer;
    }
    try {
      var sp = new URL(shareBase);
      sp.hash = "";
      sp.search = "";
      if (sp.protocol === "http:" || sp.protocol === "https:") return sp.href;
    } catch (e) {}
    return "https://isrartoolzone.blogspot.com/";
  }

  var SHORT_STORE_KEY = "israr_short_snippets_v1";
  var shortSnippetMap = {};
  try { shortSnippetMap = JSON.parse(localStorage.getItem(SHORT_STORE_KEY) || "{}") || {}; } catch (e0) {}

  function hashString32(str) {
    var h1 = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) {
      h1 ^= str.charCodeAt(i);
      h1 = Math.imul(h1, 0x01000193);
    }
    return (h1 >>> 0).toString(36);
  }

  function createShortCodeKey(codeText) {
    var baseKey = "s" + hashString32(codeText) + codeText.length.toString(36);
    shortSnippetMap[baseKey] = { c: codeText, t: Date.now() };
    try { localStorage.setItem(SHORT_STORE_KEY, JSON.stringify(shortSnippetMap)); } catch (e1) {}
    try {
      var ss = JSON.parse(sessionStorage.getItem("israr_short_snippets_v1") || "{}") || {};
      ss[baseKey] = { c: codeText, t: Date.now() };
      sessionStorage.setItem("israr_short_snippets_v1", JSON.stringify(ss));
    } catch (e2) {}
    try {
      var wn = window.name && window.name.indexOf("__ISRAR_SNIPPETS__:") === 0 ? JSON.parse(window.name.slice(19)) : {};
      wn[baseKey] = codeText;
      window.name = "__ISRAR_SNIPPETS__:" + JSON.stringify(wn);
    } catch (e3) {}
    try {
      if (window.parent && window.parent !== window && window.parent.localStorage) {
        var pMap = JSON.parse(window.parent.localStorage.getItem(SHORT_STORE_KEY) || "{}") || {};
        pMap[baseKey] = { c: codeText, t: Date.now() };
        window.parent.localStorage.setItem(SHORT_STORE_KEY, JSON.stringify(pMap));
      }
    } catch (e4) {}
    return baseKey;
  }

  function buildCompactShareUrl(codeText) {
    var shortKey = createShortCodeKey(codeText);
    var hashFragment = "#" + shortKey;
    var shareBase = window.location.href;
    try {
      if (window.parent && window.parent !== window && window.parent.location && window.parent.location.href) {
        shareBase = window.parent.location.href;
      }
    } catch (e) {
      if (document.referrer) shareBase = document.referrer;
    }
    try {
      var sharePage = new URL(shareBase);
      sharePage.search = "";
      sharePage.hash = hashFragment;
      if (sharePage.protocol === "http:" || sharePage.protocol === "https:") return sharePage.href;
    } catch (e) {}
    return hashFragment;
  }

  openUrlBtn.addEventListener("click", function(e) {
    var href = openUrlBtn.getAttribute("href") || "";
    if (!href || href === "#") {
      e.preventDefault();
      alert("Please generate a URL first.");
      return;
    }
    if (href.indexOf("http://") !== 0 && href.indexOf("https://") !== 0) {
      e.preventDefault();
      var hashPart = href.split("#")[1] || "";
      var decoded = hashPart ? (decodeCompactPayload(hashPart) || codeInput.value) : codeInput.value;
      var safeHtml = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Shared Snippet - Israr Tool Zone</title><style>body{background:#0d1117;color:#e6edf3;font-family:Consolas,"Courier New",monospace;margin:0;padding:1.5em}pre{white-space:pre-wrap;word-wrap:break-word;font-size:15px}</style></head><body><pre>' + escapeHtml(decoded) + '</pre></body></html>';
      var blob = new Blob([safeHtml], { type: "text/html;charset=utf-8" });
      var blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, "_blank", "noopener,noreferrer");
    }
  });

  copyUrlBtn.addEventListener("click", function() {
    var val = originalUrlOutput.value.trim();
    if (!val) {
      alert("Please generate a URL first.");
      return;
    }
    safeCopyText(val, function() {
      var o = copyUrlBtn.innerHTML; copyUrlBtn.innerHTML = '<i class="fas fa-check"></i> Copied'; setTimeout(function() { copyUrlBtn.innerHTML = o; }, 2000);
    });
  });

  async function createRemotePaste(codeText) {
    var bytes = new TextEncoder().encode(codeText).length;
    if (bytes > 1024 * 1024) {
      throw new Error("Code size 1 MiB se zyada hai. FreePastebin ki maximum limit 1 MiB hai.");
    }
    var response = await fetch("https://freepastebin.com/api/pastes", {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ content: codeText, title: "Israr Tool Zone Paste", language: "text" })
    });
    var bodyText = await response.text();
    var data;
    try { data = JSON.parse(bodyText); } catch (e) { data = {}; }
    if (!response.ok) {
      var apiMessage = data && data.error && data.error.message ? data.error.message : (bodyText || "HTTP " + response.status);
      throw new Error("Paste create nahi hua: " + apiMessage);
    }
    var rawUrl = data.raw_url || data.rawUrl || data.raw;
    var pasteId = data.id || (data.paste && data.paste.id);
    if (!rawUrl && data.url) {
      var match = String(data.url).match(/freepastebin\.com\/(?:p\/)?([A-Za-z0-9_-]+)/);
      if (match) pasteId = pasteId || match[1];
    }
    if (!rawUrl && pasteId) rawUrl = "https://freepastebin.com/raw/" + encodeURIComponent(pasteId);
    if (!rawUrl) throw new Error("Paste save ho gaya ho sakta hai, lekin API response mein raw link nahi mila. Dobara generate karne se pehle history check karein.");
    var parsedRaw = new URL(rawUrl);
    if (parsedRaw.protocol !== "https:" || parsedRaw.hostname !== "freepastebin.com" || parsedRaw.pathname.indexOf("/raw/") !== 0) {
      throw new Error("API ne valid raw share link return nahi kiya.");
    }
    return parsedRaw.href;
  }

  generateBtn.addEventListener("click", async function() {
    if (generateBtn.disabled) return;
    var code = codeInput.value;
    if (!code.trim()) { alert("Please enter some text or code first."); return; }

    setLoad(true);
    var wordCount = code.split(/\s+/).filter(Boolean).length;
    var charCount = code.length;
    try {
      var remoteRawUrl = await createRemotePaste(code);
      originalUrlOutput.value = remoteRawUrl;
      openUrlBtn.href = remoteRawUrl;
      saveHist(code, remoteRawUrl, wordCount, charCount);
      addUserActivity("Generate Link", code.substring(0, 40) + "...", remoteRawUrl);
    } catch (err) {
      alert(err && err.message ? err.message : "Link generate nahi ho saka. Internet connection check karke dobara koshish karein.");
    } finally {
      setLoad(false);
    }
  });

  function setLoad(isLoad) {
    generateBtn.disabled = isLoad;
    [clearBtn, undoBtn, copyBtn, pasteBtn, codeInput].forEach(function(el) { el.disabled = !!isLoad; });
    if (isLoad) {
      generateBtn.innerHTML = '<div class="loader-cont"><div class="loader"></div><span class="loader-num">0</span></div><span>Generating...</span>';
      var p = 0;
      var ln = generateBtn.querySelector(".loader-num");
      progressInterval = setInterval(function() {
        if (p < 99) { p += Math.floor(Math.random() * 6) + 2; p = Math.min(p, 99); if (ln) ln.textContent = p; }
        else { clearInterval(progressInterval); progressInterval = null; }
      }, 10);
    } else {
      if (progressInterval) clearInterval(progressInterval);
      progressInterval = null;
      generateBtn.innerHTML = '<i class="fas fa-bolt"></i> URL Banayein';
    }
  }

  function saveHist(text, url, words, chars) {
    var e = { id: Date.now(), text: text, url: url, words: words, chars: chars, timestamp: new Date().toISOString() };
    history.unshift(e);
    if (history.length > 200) history.pop();
    localStorage.setItem("israr_paste_history", JSON.stringify(history));
    renderHist();
  }

  function loadHist() { renderHist(); }
  window.renderHistoryList = renderHist;

  function highlightSearchTerm(text, term) {
    if (!term) return escapeHtml(text);
    var safeText = escapeHtml(text);
    var escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var regex = new RegExp("(" + escapedTerm + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  }

  var isSharingLock = false;

  function resolveRawCode(item) {
    if (!item) return "";
    var raw = String(item.text || "");
    if ((!raw || raw === String(item.url || "")) && item.url && String(item.url).indexOf("#") !== -1) {
      var dec = decodeCompactPayload(String(item.url).split("#")[1] || "");
      if (dec) {
        item.text = dec;
        raw = dec;
      }
    }
    return raw;
  }

  function renderHist() {
    historyList.innerHTML = "";
    historyCount.textContent = "Total: " + history.length;
    var searchTerm = (historySearch.value || "").toLowerCase().trim();

    var filtered = history.filter(function(item) {
      var codeStr = resolveRawCode(item);
      if (!searchTerm) return true;
      return codeStr.toLowerCase().includes(searchTerm) || String(item.url || "").toLowerCase().includes(searchTerm);
    });

    if (filtered.length === 0) {
      historyList.innerHTML = '<p style="text-align:center;opacity:.6;font-size:11.5px;padding:15px;">History empty.</p>';
      updDelAll();
      return;
    }

    filtered.forEach(function(item) {
      var rawCode = resolveRawCode(item);
      var div = document.createElement("div");
      div.className = "hist-item";
      div.dataset.id = item.id;
      var dateStr = new Date(item.timestamp).toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
      var highlightedText = highlightSearchTerm(rawCode, searchTerm);

      div.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
          '<div style="flex-grow:1;overflow:hidden;cursor:pointer;" class="hist-click-area">' +
            '<div class="hist-text-line">' + highlightedText + '</div>' +
            '<div class="hist-time-line">' + dateStr + ' | Words: ' + item.words + ', Chars: ' + item.chars + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="hist-btn-row">' +
          '<button type="button" class="h-btn" data-copy-code>Code Copy</button>' +
          '<button type="button" class="h-btn" data-copy-url>URL Copy</button>' +
          '<button type="button" class="h-btn" data-share>Share</button>' +
          '<button type="button" class="h-btn del" data-del>Delete</button>' +
        '</div>';

      div.querySelector(".hist-click-area").addEventListener("click", function() {
        var directCodeUrl = String(item.url || "");
        codeInput.value = rawCode;
        originalUrlOutput.value = directCodeUrl;
        openUrlBtn.href = directCodeUrl;
        window.scrollTo({ top: 0, behavior: "smooth" });
        codeInput.dispatchEvent(new Event("input"));
      });

      div.querySelector("[data-copy-code]").addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        var btn = e.currentTarget;
        var fullCode = resolveRawCode(item);
        safeCopyText(fullCode, function() {
          btn.textContent = "OK";
          setTimeout(function() { btn.textContent = "Code Copy"; }, 1500);
        });
      });

      div.querySelector("[data-copy-url]").addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        var btn = e.currentTarget;
        var fullCode = resolveRawCode(item);
        var directCodeUrl = String(item.url || "");
        safeCopyText(directCodeUrl, function() {
          btn.textContent = "OK";
          setTimeout(function() { btn.textContent = "URL Copy"; }, 1500);
        });
      });

      div.querySelector("[data-share]").addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (isSharingLock) return;
        isSharingLock = true;
        setTimeout(function() { isSharingLock = false; }, 1000);

        var fullCode = resolveRawCode(item);
        var mainSiteUrl = getHostPageBaseUrl();
        var directCodeUrl = String(item.url || "");

        var sharePayload =
          "1. Main Website:\n" + mainSiteUrl + "\n\n" +
          "2. Code Link (Click to view full code):\n" + directCodeUrl;

        var shareObj = {
          title: "Israr Tool Zone Paste Link PRO",
          text: sharePayload
        };

        if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
          navigator.share(shareObj).catch(function(err) {
            if (err && err.name === "AbortError") return;
            try {
              if (window.parent && window.parent !== window && window.parent.navigator && typeof window.parent.navigator.share === "function") {
                window.parent.navigator.share(shareObj).catch(function() {});
              }
            } catch (e2) {}
          }).finally(function() {
            setTimeout(function() { isSharingLock = false; }, 400);
          });
          return;
        }

        try {
          if (window.parent && window.parent !== window && window.parent.navigator && typeof window.parent.navigator.share === "function") {
            window.parent.navigator.share(shareObj).catch(function() {}).finally(function() {
              setTimeout(function() { isSharingLock = false; }, 400);
            });
            return;
          }
        } catch (e3) {}

        safeCopyText(sharePayload, function() {
          alert("Both links copied to clipboard for sharing!");
        });
      });

      div.querySelector("[data-del]").addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        if (confirm("Delete this item?")) {
          var rem = history.find(function(h) { return h.id === item.id; });
          if (rem) {
            recoveryTrash.unshift(rem);
            localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
          }
          history = history.filter(function(h) { return h.id !== item.id; });
          localStorage.setItem("israr_paste_history", JSON.stringify(history));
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

  deleteAllBtn.addEventListener("click", function() {
    if (history.length === 0 || !confirm("Delete ALL history records?")) return;
    recoveryTrash = history.concat(recoveryTrash);
    localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
    history = [];
    localStorage.removeItem("israr_paste_history");
    renderHist();
  });

  function updDelAll() { if (deleteAllBtn) deleteAllBtn.disabled = history.length === 0; }
  loadHist();

  // FULL PAGE SUBVIEWS (RECOVERY & BACKUP MODALS)
  var subPage = document.getElementById("subPageView");
  var subPageTitle = document.getElementById("subPageTitle");
  var subPageActionButtons = document.getElementById("subPageActionButtons");
  var subPageContentBody = document.getElementById("subPageContentBody");

  recoveryModalBtn.addEventListener("click", function() {
    subPageTitle.innerHTML = '<i class="fas fa-trash-restore"></i> Recovery Manager (30 Days Auto-Delete)';
    subPageActionButtons.className = "sec-actions israr-lab-recovery-actions";
    subPageActionButtons.innerHTML =
      '<button type="button" class="sec-btn" onclick="closeSubPage()">← Back</button>' +
      '<button type="button" class="sec-btn" onclick="markAllRecovery()">✓ Mark</button>' +
      '<button type="button" class="sec-btn danger" onclick="deleteMarkedRecovery()">Delete</button>' +
      '<button type="button" class="sec-btn danger" onclick="clearAllRecoveryModal()">All Delete</button>' +
      '<button type="button" class="sec-btn" onclick="restoreAllRecovery()">↻ Restore</button>';
    renderRecoveryModalContent();
    subPage.style.display = "flex";
  });

  backupModalBtn.addEventListener("click", function() {
    subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
    subPageActionButtons.className = "sec-actions";
    subPageActionButtons.innerHTML =
      '<button type="button" class="sec-btn" style="width:auto; padding:0 14px;" onclick="closeSubPage()">← Back</button>' +
      '<button type="button" class="sec-btn" style="width:auto; padding:0 14px;" onclick="exportJsonBackup()">Backup</button>' +
      '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="importJsonFileInput" accept=".json" style="display:none;" onchange="importJsonBackup(event)"></label>';
    subPageContentBody.innerHTML =
      '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' +
        '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne sabhi generated link history aur settings ka backup JSON file ke roop me surakshit rakhein ya restore karein:</p>' +
        '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
          '<button type="button" onclick="exportJsonBackup()" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Backup (Save JSON)</button>' +
          '<label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;"><i class="fas fa-upload" style="margin-right:6px;"></i> Import Backup <input type="file" accept=".json" style="display:none;" onchange="importJsonBackup(event)"></label>' +
        '</div>' +
      '</div>';
    subPage.style.display = "flex";
  });

  window.closeSubPage = function() {
    subPage.style.display = "none";
    loadHist();
  };

  function cleanOldRecovery() {
    try {
      var now = Date.now();
      var thirtyDays = 30 * 24 * 60 * 60 * 1000;
      recoveryTrash = recoveryTrash.filter(function(item) {
        var t = new Date(item.timestamp).getTime();
        return (now - t) < thirtyDays;
      });
      localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
    } catch (e) {}
  }
  cleanOldRecovery();

  function getRemainingDays(timestamp) {
    var t = new Date(timestamp).getTime();
    var thirtyDays = 30 * 24 * 60 * 60 * 1000;
    var diff = thirtyDays - (Date.now() - t);
    var days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  }

  function renderRecoveryModalContent() {
    cleanOldRecovery();
    if (recoveryTrash.length === 0) {
      subPageContentBody.innerHTML = '<p style="text-align:center; color:var(--muted); padding:40px;">No deleted items in recovery.</p>';
      return;
    }
    var html = '<div class="history-list-box" style="max-height:none;">';
    recoveryTrash.forEach(function(item) {
      var remDays = getRemainingDays(item.timestamp);
      var dateStr = new Date(item.timestamp).toLocaleString();
      html +=
        '<div class="recovery-item hist-item" data-recovery-id="' + Number(item.id) + '" style="cursor:pointer;" onclick="toggleRecoverySelect(this)">' +
          '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
            '<div style="flex-grow:1;overflow:hidden;">' +
              '<div class="hist-text-line">' + escapeHtml(item.text) + '</div>' +
              '<div class="hist-time-line">' + dateStr + ' | Permanent delete in: <strong>' + remDays + ' days</strong></div>' +
            '</div>' +
          '</div>' +
          '<div class="hist-btn-row" onclick="event.stopPropagation()">' +
            '<button type="button" class="h-btn" onclick="restoreSingleRecovery(' + Number(item.id) + ')" style="color:#00ff66 !important; border-color:#00ff66;">Restore</button>' +
            '<button type="button" class="h-btn" onclick="copyRecoveryCode(this, `' + encodeURIComponent(item.text) + '`)">Code Copy</button>' +
            '<button type="button" class="h-btn" onclick="copyRecoveryUrl(this, `' + encodeURIComponent(item.url) + '`)">URL Copy</button>' +
            '<button type="button" class="h-btn del" onclick="permanentDeleteSingleRecovery(' + Number(item.id) + ')">Delete</button>' +
          '</div>' +
        '</div>';
    });
    html += "</div>";
    subPageContentBody.innerHTML = html;
  }

  window.toggleRecoverySelect = function(el) { el.classList.toggle("recovery-selected"); };

  window.markAllRecovery = function() {
    var items = subPageContentBody.querySelectorAll(".recovery-item");
    if (!items.length) { alert("No items to mark."); return; }
    var allMarked = Array.from(items).every(function(el) { return el.classList.contains("recovery-selected"); });
    items.forEach(function(el) { el.classList.toggle("recovery-selected", !allMarked); });
  };

  window.deleteMarkedRecovery = function() {
    var sel = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
    if (!sel.length) { alert("No items marked for deletion."); return; }
    if (confirm("Permanently delete " + sel.length + " marked recovery items?")) {
      var ids = Array.from(sel).map(function(el) { return Number(el.getAttribute("data-recovery-id")); });
      recoveryTrash = recoveryTrash.filter(function(h) { return !ids.includes(Number(h.id)); });
      localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
      renderRecoveryModalContent();
    }
  };

  window.restoreSingleRecovery = function(id) {
    id = Number(id);
    var item = recoveryTrash.find(function(h) { return Number(h.id) === id; });
    if (item) {
      history.unshift(item);
      localStorage.setItem("israr_paste_history", JSON.stringify(history));
      recoveryTrash = recoveryTrash.filter(function(h) { return Number(h.id) !== id; });
      localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
      renderRecoveryModalContent();
      loadHist();
    }
  };

  window.copyRecoveryCode = function(btn, encodedText) {
    var decoded = decodeURIComponent(encodedText);
    navigator.clipboard.writeText(decoded).then(function() {
      btn.textContent = "OK"; setTimeout(function() { btn.textContent = "Code Copy"; }, 1500);
    });
  };

  window.copyRecoveryUrl = function(btn, encodedUrl) {
    var decoded = decodeURIComponent(encodedUrl);
    navigator.clipboard.writeText(decoded).then(function() {
      btn.textContent = "OK"; setTimeout(function() { btn.textContent = "URL Copy"; }, 1500);
    });
  };

  window.permanentDeleteSingleRecovery = function(id) {
    id = Number(id);
    if (confirm("Permanently delete this item?")) {
      recoveryTrash = recoveryTrash.filter(function(h) { return h.id !== id; });
      localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
      renderRecoveryModalContent();
    }
  };

  window.clearAllRecoveryModal = function() {
    if (!recoveryTrash.length) { alert("Recovery is already empty."); return; }
    if (confirm("Permanently delete ALL recovery trash records?")) {
      recoveryTrash = [];
      localStorage.removeItem("israr_paste_recovery");
      renderRecoveryModalContent();
    }
  };

  window.restoreAllRecovery = function() {
    if (recoveryTrash.length === 0) { alert("No items to restore."); return; }
    history = recoveryTrash.concat(history).filter(Boolean);
    localStorage.setItem("israr_paste_history", JSON.stringify(history));
    recoveryTrash = [];
    localStorage.removeItem("israr_paste_recovery");
    renderRecoveryModalContent();
    loadHist();
    alert("All items restored successfully!");
  };

  window.exportJsonBackup = function() {
    try {
      var ts = typeof window.getCurrentThemeState === "function" ? window.getCurrentThemeState() : { idx: 1, darkOn: true };
      var backupData = {
        app: "Israr Tool Zone Paste Link PRO",
        exportDate: new Date().toISOString(),
        themeIndex: ts.idx,
        darkMode: ts.darkOn,
        history: history,
        recoveryTrash: recoveryTrash
      };
      var blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var dlAnchor = document.createElement("a");
      dlAnchor.href = url;
      dlAnchor.download = "IsrarToolZone_PasteLink_Backup_" + Date.now() + ".json";
      dlAnchor.style.display = "none";
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      dlAnchor.remove();
      setTimeout(function() { URL.revokeObjectURL(url); }, 1500);
    } catch (err) {
      alert("Backup download failed.");
    }
  };

  window.importJsonBackup = function(event) {
    var file = event.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(e) {
      try {
        var parsed = JSON.parse(e.target.result);
        if (parsed.history && Array.isArray(parsed.history)) {
          var seen = new Set(history.map(function(item) { return String(item.id); }));
          var imported = parsed.history.filter(function(item) { return item && typeof item === "object" && item.text != null && item.url != null && !seen.has(String(item.id)); });
          history = imported.concat(history);
          localStorage.setItem("israr_paste_history", JSON.stringify(history));
          if (parsed.recoveryTrash && Array.isArray(parsed.recoveryTrash)) {
            recoveryTrash = parsed.recoveryTrash.concat(recoveryTrash);
            localStorage.setItem("israr_paste_recovery", JSON.stringify(recoveryTrash));
          }
          if (typeof window.setThemeStateFromBackup === "function") {
            window.setThemeStateFromBackup(parsed.themeIndex, parsed.darkMode);
          }
          loadHist();
          alert("Backup successfully imported and restored!");
          window.closeSubPage();
        } else {
          alert("Invalid backup format.");
        }
      } catch (err) { alert("Invalid JSON file!"); }
    };
    reader.readAsText(file);
  };
});

/* 6. INSTANT 5-LANGUAGE ARTICLE SWITCHER */
(function() {
  if (window.__IS_HASH_VIEW__) return;
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone Paste Link PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "इसरार टूल ज़ोन पेस्ट लिंक PRO – संपूर्ण गाइड (रोमन हिंदी)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन पेस्ट लिंक PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone Paste Link PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون پیسٹ لنک PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [
  [
    "आज के तेज़ डिजिटल दौर में वेब डेवलपर्स, ब्लॉगर्स, स्टूडेंट्स, टीचर्स और फ़्रीलांसर्स को रोज़ाना अपना HTML, CSS, JavaScript कोड, एरर लॉग्स, नोट्स या प्लेन टेक्स्ट दूसरों के साथ शेयर करना पड़ता है. जब आप लंबा कोड मैसेजिंग ऐप्स या ईमेल पर भेजते हैं तो अक्सर फ़ॉर्मेटिंग टूट जाती है, स्पेसिंग ख़राब हो जाती है या कैरेक्टर लिमिट की वजह से कोड अधूरे रह जाते हैं. इस मुश्किल को आसान banane के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Paste Link PRO</strong> को एक 100% फ़्री, फ़ास्ट और क्लाइंट-साइड ब्राउज़र यूटिलिटी के रूप में तैयार किया गया है. यहाँ आप अपना कोई भी कोड या टेक्स्ट पेस्ट करके तुरंत एक शेयरेबल URL बना सकते हैं, बिना किसी सर्वर पर डेटा अपलोड किए और बिना किसी एक्सपायरी टेंशन के. जब भी कोई यूज़र Open URL पर क्लिक करता है, तो उसका पूरा कोड एक साफ़-सुथरी स्क्रीन पर बिल्कुल ओरिजिनल फ़ॉर्मेटिंग के साथ खुल जाता है.",
    "आज के तेज़ डिजिटल युग में वेब डेवलपर्स, ब्लॉगर्स, छात्रों, शिक्षकों और फ़्रीलांसरों को प्रतिदिन अपना HTML, CSS, JavaScript कोड, त्रुटि लॉग, नोट्स या सामान्य टेक्स्ट दूसरों के साथ साझा करना पड़ता है। जब आप लंबा कोड मैसेजिंग ऐप्स या ईमेल पर भेजते हैं तो अक्सर फ़ॉर्मेटिंग टूट जाती है, रिक्ति खराब हो जाती है या अक्षर सीमा के कारण कोड अधूरे रह जाते हैं। इस समस्या को सरल बनाने के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> पर <strong>Paste Link PRO</strong> को एक 100% निःशुल्क, तीव्र और क्लाइंट-साइड ब्राउज़र उपयोगिता के रूप में तैयार किया गया है। यहाँ आप अपना कोई भी कोड या टेक्स्ट पेस्ट करके तुरंत एक साझा करने योग्य URL बना सकते हैं, बिना किसी सर्वर पर डेटा अपलोड किए और बिना किसी समाप्ति चिंता के। जब भी कोई उपयोगकर्ता Open URL पर क्लिक करता है, तो उसका पूरा कोड एक स्वच्छ स्क्रीन पर बिल्कुल वास्तविक फ़ॉर्मेटिंग के साथ खुल जाता है।",
    "In today's fast-paced digital era, web developers, bloggers, students, teachers, and freelancers need to share HTML, CSS, JavaScript code, error logs, study notes, and plain text every single day. When you send long code snippets over messaging apps or email, formatting frequently breaks, indentation gets corrupted, or character limits truncate your work. To solve this problem effortlessly, <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> created <strong>Paste Link PRO</strong> as a 100% free, ultra-fast, client-side browser utility. Here you can paste any code or text and immediately generate a compact shareable URL without uploading your data to any external server and without any link expiration worries. Whenever anyone clicks Open URL or opens your shared link in any browser, the full code opens cleanly with its exact original formatting preserved.",
    "آج کے تیز رفتار ڈیجیٹل دور میں ویب ڈویلپرز، بلاگرز، طلبہ، اساتذہ اور فری لانسرز کو روزانہ اپنا HTML، CSS، JavaScript کوڈ، ایرر لاگز، نوٹس یا سادہ ٹیکسٹ دوسروں کے ساتھ شیئر کرنا پڑتا ہے۔ جب آپ لمبا کوڈ میسجنگ ایپس یا ای میل پر بھیجتے ہیں تو اکثر فارمیٹنگ ٹوٹ جاتی ہے، اسپیسنگ خراب ہو جاتی ہے یا حروف کی حد کی وجہ سے کوڈ ادھورا رہ جاتا ہے۔ اس مشکل کو آسان بنانے کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> پر <strong>Paste Link PRO</strong> کو ایک 100% مفت، تیز رفتار اور کلائنٹ سائیڈ براؤزر یوٹیلیٹی کے طور پر تیار کیا گیا ہے۔ یہاں آپ اپنا کوئی بھی کوڈ یا ٹیکسٹ پیسٹ کر کے فوری طور پر ایک شیئر ایبل URL بنا سکتے ہیں، بغیر کسی سرور پر ڈیٹا اپ لوڈ کیے اور بغیر کسی ایکسپائری ٹینشن کے۔ جب بھی کوئی صارف Open URL پر کلک کرتا ہے یا لنک براؤزر میں کھولتا ہے تو پورا کوڈ صاف اسکرین پر اصل فارمیٹنگ کے ساتھ کھل جاتا ہے۔"
  ],
  [
    "1. Paste Link PRO क्या है और क्लाइंट-साइड कम्प्रेशन कैसे काम करता है?",
    "1. Paste Link PRO क्या है और क्लाइंट-साइड कम्प्रेशन कैसे काम करता है?",
    "1. What Is Paste Link PRO and How Does Client-Side Compression Work?",
    "1. Paste Link PRO کیا ہے اور کلائنٹ سائیڈ کمپریشن کیسے کام کرتا ہے؟"
  ],
  [
    "पारंपरिक पेस्टबिन वेबसाइट्स आपके टेक्स्ट को किसी रिमोट डेटाबेस में स्टोर करती हैं जिससे प्राइवेसी का ख़तरा और लिंक एक्सपायरी की समस्या बनी रहती है. Paste Link PRO इससे बिल्कुल अलग आर्किटेक्चर पर चलता है. यह सीधा आपके ब्राउज़र के अंदर आधुनिक कम्प्रेशन एल्गोरिदम का इस्तेमाल करके आपके टेक्स्ट या कोड को एक कॉम्पैक्ट URL-सेफ़ स्ट्रिंग में बदल देता है और उसे सीधे URL के हैश फ़्रैगमेंट (<code>#</code>) में जोड़ देता है.",
    "पारंपरिक पेस्टबिन वेबसाइट्स आपके टेक्स्ट को किसी दूरस्थ डेटाबेस में संग्रहीत करती हैं जिससे गोपनीयता का जोखिम और लिंक समाप्ति की समस्या बनी रहती है। Paste Link PRO इससे बिल्कुल भिन्न संरचना पर कार्य करता है। यह सीधे आपके ब्राउज़र के भीतर आधुनिक संपीड़न एल्गोरिदम का उपयोग करके आपके टेक्स्ट या कोड को एक संक्षिप्त URL-सुरक्षित स्ट्रिंग में परिवर्तित कर देता है और उसे सीधे URL के हैश भाग (<code>#</code>) में जोड़ देता है।",
    "Traditional pastebin websites store your text inside remote databases, which introduces privacy risks and unexpected link expiration. Paste Link PRO operates on a completely different zero-server architecture. Directly inside your browser, it uses LZ-String compression algorithms to pack your text or code into a compact, URL-safe string and attaches it directly to the URL hash fragment (<code>#</code>).",
    "روایتی پیسٹ بن ویب سائٹس آپ کے ٹیکسٹ کو ریموٹ ڈیٹا بیس میں محفوظ کرتی ہیں جس سے پرائیویسی کا خطرہ اور لنک ایکسپائر ہونے کا مسئلہ رہتا ہے۔ Paste Link PRO اس سے بالکل مختلف زیرو سرور آرکیٹیکچر پر کام کرتا ہے۔ یہ براہِ راست آپ کے براؤزر کے اندر جدید کمپریشن الگورتھم استعمال کر کے آپ کے کوڈ یا ٹیکسٹ کو مختصر URL محفوظ اسٹرنگ میں بدل دیتا ہے اور اسے سیدھا URL کے ہیش حصے (<code>#</code>) میں شامل کر دیتا ہے۔"
  ],
  [
    "चूँकि पूरा डेटा ख़ुद लिंक के अंदर कम्प्रेस्ड फ़ॉर्मेट में मौजूद होता है, इसलिए किसी बैकएंड सर्वर, लॉगिन अकाउंट या डेटाबेस स्टोरेज की बिल्कुल ज़रूरत नहीं पड़ती. जब आप यह लिंक किसी दोस्त, क्लाइंट या टीम मेंबर को भेजते हैं और वह ब्राउज़र में उसे खोलते हैं, तो क्लाइंट-साइड स्क्रिप्ट हैश को तुरंत डीकम्प्रेस करके ओरिजिनल टेक्स्ट वापस स्क्रीन पर दिखा देती है. इसमें इंडेंटेशन, टैब्स, लाइन ब्रेक्स और स्पेशल सिंबल्स बिल्कुल वैसे ही रहते हैं जैसे आपने पेस्ट किए थे.",
    "चूँकि संपूर्ण डेटा स्वयं लिंक के भीतर संपीड़ित प्रारूप में उपस्थित होता है, इसलिए किसी बैकएंड सर्वर, लॉगिन खाते या डेटाबेस भंडारण की बिल्कुल आवश्यकता नहीं पड़ती। जब आप यह लिंक किसी मित्र, ग्राहक या टीम सदस्य को भेजते हैं और वे ब्राउज़र में इसे खोलते हैं, तो क्लाइंट-साइड स्क्रिप्ट हैश को तुरंत डीकम्प्रेस करके मूल टेक्स्ट पुनः स्क्रीन पर प्रदर्शित कर देती है। इसमें इंडेंटेशन, टैब, पंक्ति विराम और विशेष चिह्न बिल्कुल वैसे ही रहते हैं जैसे आपने पेस्ट किए थे।",
    "Because the entire payload lives inside the link itself in compressed form, there is zero need for a backend server, user login account, or cloud database storage. When you send this link to a friend, client, or team member and they open it in any browser, the client-side decoder immediately decompresses the hash and renders the original text on screen. Every space, tab, line break, and special character remains identical to what you pasted.",
    "چونکہ مکمل ڈیٹا خود لنک کے اندر کمپریسڈ حالت میں موجود ہوتا ہے، اس لیے کسی بیک اینڈ سرور، لاگ ان اکاؤنٹ یا ڈیٹا بیس اسٹوریج کی بالکل ضرورت نہیں پڑتی۔ جب آپ یہ لنک کسی دوست، کلائنٹ یا ٹیم ممبر کو بھیجتے ہیں اور وہ براؤزر میں اسے کھولتا ہے تو کلائنٹ سائیڈ اسکرپٹ فوراً ڈیٹا کو ڈی کمپریس کر کے اصل تحریر اسکرین پر دکھا دیتی ہے۔ اس میں انڈینٹیشن، ٹیبز، لائن بریکس اور خاص علامات بالکل ویسی ہی رہتی ہیں جیسی آپ نے پیسٹ کی تھیں۔"
  ],
  [
    "वर्कफ़्लो 1.1 के मुताबिक़ जब आप Paste Link PRO में अपना HTML, CSS, JavaScript या प्लेन टेक्स्ट पेस्ट करते हैं, तो प्रॉपर फ़ॉर्मेटिंग और स्पेसिंग का ध्यान रखना बहुत फ़ायदेमंद होता है. क्लाइंट-साइड कम्प्रेशन की वजह से हर कैरेक्टर बिना किसी सर्वर देरी के कॉम्पैक्ट URL में एनकोड हो जाता है और किसी भी डिवाइस पर Open URL दबाते ही क्लीन स्क्रीन पर बिना एरर के खुलता है.",
    "कार्यप्रवाह 1.1 के अनुसार जब आप Paste Link PRO में अपना HTML, CSS, JavaScript या सामान्य टेक्स्ट पेस्ट करते हैं, तो उचित फ़ॉर्मेटिंग और रिक्ति का ध्यान रखना अत्यंत लाभदायक होता है। क्लाइंट-साइड कम्प्रेशन के कारण प्रत्येक अक्षर बिना किसी सर्वर विलंब के संक्षिप्त URL में एनकोड हो जाता है और किसी भी डिवाइस पर Open URL दबाते ही स्वच्छ स्क्रीन पर बिना त्रुटि के खुलता है।",
    "Following workflow 1.1, when you paste your HTML, CSS, JavaScript, or plain text into Paste Link PRO, keeping clean formatting and spacing ensures optimal compression. Because encoding happens locally in memory without server latency, every character is packed into a compact URL and opens cleanly across mobile and desktop browsers.",
    "ورک فلو 1.1 کے مطابق جب آپ Paste Link PRO میں اپنا HTML، CSS، JavaScript یا سادہ ٹیکسٹ پیسٹ کرتے ہیں تو درست فارمیٹنگ اور اسپیسنگ رکھنا نہایت مفید ہوتا ہے۔ کلائنٹ سائیڈ کمپریشن کی وجہ سے ہر حرف بغیر کسی سرور تاخیر کے مختصر URL میں تبدیل ہو جاتا ہے اور کسی بھی ڈیوائس پر Open URL دباتے ہی صاف اسکرین پر بغیر کسی خرابی کے کھلتا ہے۔"
  ],
  [
    "वर्कफ़्लो 1.2 के मुताबिक़ चूँकि कोई थर्ड-पार्टी डेटाबेस बीच में नहीं होता, इसलिए सर्वर डाउन होने या पुराने लिंक डिलीट होने का ख़तरा बिल्कुल ख़त्म हो जाता है. आप चाहें तो ब्लॉगर विजेट्स, पायथन स्क्रिप्ट्स, JSON कॉन्फ़िग्स या स्टडी नोट्स को कभी भी लिंक फ़ॉर्मेट में बदल कर लाइफ़टाइम के लिए सुरक्षित रख सकते हैं.",
    "कार्यप्रवाह 1.2 के अनुसार चूँकि कोई तृतीय-पक्ष डेटाबेस मध्य में नहीं होता, इसलिए सर्वर बंद होने या पुराने लिंक हटने का जोखिम पूर्णतः समाप्त हो जाता है। आप चाहें तो ब्लॉगर विजेट्स, पायथन स्क्रिप्ट्स, JSON विन्यास या अध्ययन नोट्स को कभी भी लिंक प्रारूप में परिवर्तित करके आजीवन सुरक्षित रख सकते हैं।",
    "Following workflow 1.2, since no third-party database sits in the middle, the risk of server downtime or deleted pastebin entries is completely eliminated. You can convert Blogger widgets, Python scripts, JSON configurations, or study notes into self-contained links and keep them valid indefinitely.",
    "ورک فلو 1.2 کے مطابق چونکہ درمیان میں کوئی تھرڈ پارٹی ڈیٹا بیس نہیں ہوتا، اس لیے سرور بند ہونے یا پرانے لنکس ڈیلیٹ ہونے کا خطرہ بالکل ختم ہو جاتا ہے۔ آپ بلاگر وجٹس، پائتھن اسکرپٹس، JSON کنفیگریشن یا اسٹڈی نوٹس کو کسی بھی وقت لنک فارمیٹ میں بدل کر ہمیشہ کے لیے محفوظ رکھ سکتے ہیں۔"
  ],
  [
    "<strong>ज़ीरो सर्वर अपलोड प्राइवेसी:</strong> आपका लिखा या पेस्ट किया गया टेक्स्ट कभी भी किसी थर्ड-पार्टी सर्वर पर सेव नहीं होता; सब कुछ आपके ब्राउज़र के अंदर ही प्रोसेस होता है.",
    "<strong>शून्य सर्वर अपलोड गोपनीयता:</strong> आपका लिखा या पेस्ट किया गया टेक्स्ट कभी भी किसी बाहरी सर्वर पर सहेजा नहीं जाता; संपूर्ण प्रक्रिया आपके ब्राउज़र के भीतर ही होती है।",
    "<strong>Zero Server Upload Privacy:</strong> The text or code you paste is never transmitted to or stored on any external server; everything runs locally inside your browser.",
    "<strong>زیرو سرور اپ لوڈ پرائیویسی:</strong> آپ کا لکھا یا پیسٹ کیا گیا ٹیکسٹ کبھی کسی بیرونی سرور پر محفوظ نہیں ہوتا؛ تمام عمل آپ کے براؤزر کے اندر ہی مکمل ہوتا ہے۔"
  ],
  [
    "<strong>लाइफ़टाइम वैलिड कॉम्पैक्ट लिंक्स:</strong> जब तक आपके पास जनरेटेड URL सेफ़ है, तब तक आपका डेटा उसमें मौजूद रहता है और लिंक एक्सपायर होने की कोई समस्या नहीं आती.",
    "<strong>आजीवन मान्य संक्षिप्त लिंक:</strong> जब तक आपके पास जनरेट किया गया URL सुरक्षित है, तब तक आपका डेटा उसमें विद्यमान रहता है और लिंक समाप्त होने की कोई समस्या नहीं आती।",
    "<strong>Lifetime Valid Compact Links:</strong> As long as you keep the generated URL, your compressed data stays intact inside it with zero expiration limits.",
    "<strong>لائف ٹائم مختصر لنکس:</strong> جب تک آپ کے پاس جنریٹ کیا گیا URL محفوظ ہے، آپ کا ڈیٹا اس میں برقرار رہتا ہے اور لنک ایکسپائر ہونے کا کوئی مسئلہ نہیں آتا۔"
  ],
  [
    "<strong>ओरिजिनल इंडेंटेशन प्रिजर्वेशन:</strong> स्पेस, टैब्स, ब्रैकेट्स और मल्टी-लाइन फ़ॉर्मेटिंग बिल्कुल सही सलामत रहती है, जो डेवलपर्स और ब्लॉगर्स के लिए बहुत ज़रूरी है.",
    "<strong>मूल इंडेंटेशन संरक्षण:</strong> रिक्त स्थान, टैब, कोष्ठक और बहु-पंक्ति फ़ॉर्मेटिंग बिल्कुल सुरक्षित रहती है, जो डेवलपर्स और ब्लॉगर्स के लिए अत्यंत आवश्यक है।",
    "<strong>Original Indentation Preservation:</strong> Spaces, tabs, brackets, and multi-line code structures remain completely intact, essential for developers and bloggers.",
    "<strong>اصل انڈینٹیشن کی حفاظت:</strong> اسپیس، ٹیبز، بریکٹس اور ملٹی لائن فارمیٹنگ بالکل درست رہتی ہے، جو ڈویلپرز اور بلاگرز کے لیے نہایت ضروری ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 1.1:</strong> अपना टेक्स्ट पेस्ट करने के बाद URL Banayein दबाकर लिंक बनाएं और Open URL से प्रीव्यू वेरिफ़ाई करें.",
    "<strong>जाँच सूची 1.1:</strong> अपना टेक्स्ट पेस्ट करने के बाद URL Banayein दबाकर लिंक बनाएँ और Open URL से पूर्वावलोकन सत्यापित करें।",
    "<strong>Checklist 1.1:</strong> After pasting your text, generate your URL and verify the output via Open URL.",
    "<strong>چیک لسٹ 1.1:</strong> ٹیکسٹ پیسٹ کرنے کے بعد URL Banayein دبا کر لنک بنائیں اور Open URL سے نتیجہ چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 1.2:</strong> ज़रूरी और बड़े कोड स्निपेट्स का लिंक बनाते ही उन्हें हिस्ट्री बॉक्स से JSON बैकअप में एक्सपोर्ट करके सेफ़ रखें.",
    "<strong>जाँच सूची 1.2:</strong> महत्वपूर्ण और बड़े कोड स्निपेट्स का लिंक बनाते ही उन्हें हिस्ट्री बॉक्स से JSON बैकअप में निर्यात करके सुरक्षित रखें।",
    "<strong>Checklist 1.2:</strong> Export important generated links from the History section into a downloadable JSON backup file for long-term safekeeping.",
    "<strong>چیک لسٹ 1.2:</strong> اہم اور بڑے کوڈ اسنیپٹس کا لنک بناتے ہی انہیں ہسٹری سیکشن سے JSON بیک اپ میں ایکسپورٹ کر کے محفوظ رکھیں۔"
  ],
  [
    "<strong>मुख्य लाभ:</strong> बिना रजिस्ट्रेशन, बिना API कुंजी और बिना सर्वर स्टोरेज के अपना कोड एक कॉम्पैक्ट शेयरेबल URL में बदलना इस टूल की सबसे बड़ी ताक़त है.",
    "<strong>मुख्य लाभ:</strong> बिना पंजीकरण, बिना API कुंजी और बिना सर्वर भंडारण के अपने कोड को एक संक्षिप्त साझा करने योग्य URL में बदलना इस टूल की सबसे बड़ी विशेषता है।",
    "<strong>Core Advantage:</strong> Converting your code into a compact, shareable URL without registration, API keys, or cloud databases is the core strength of this tool.",
    "<strong>بنیادی فائدہ:</strong> بغیر رجسٹریشن، بغیر API کی اور بغیر سرور اسٹوریج کے اپنے کوڈ کو مختصر شیئر ایبل URL میں بدلنا اس ٹول کی سب سے بڑی طاقت ہے۔"
  ],
  [
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन",
    "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons",
    "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"
  ],
  [
    "टूल का सबसे ऊपरी हिस्सा एक मॉडर्न हेडर बार के साथ बनाया गया है जिसमें हल्की फ़्लोटिंग स्क्वेयर एनिमेशन चलती रहती है. इसके बीच में साफ़-सुथरा टाइटल <strong>Israr Tool Zone Paste Link PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे फ़ॉन्ट में सिंगल-लाइन सबटाइटल रखी गई है. यह सबटाइटल इस तरह सेट की गई है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही लाइन में रहती है और दूसरी लाइन में टूट कर नीचे नहीं आती.",
    "टूल का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone Paste Link PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है। यह उपशीर्षक इस प्रकार व्यवस्थित है कि छोटी मोबाइल स्क्रीन पर भी यह एक ही पंक्ति में रहता है और दूसरी पंक्ति में नहीं टूटता।",
    "The top section of the tool features a modern animated header bar with subtle floating square particles. Centered inside is the bold title <strong>Israr Tool Zone Paste Link PRO</strong> paired with a crisp, compact single-line subtitle engineered to stay cleanly on a single line even on narrow smartphone screens.",
    "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے۔ اس کے درمیان میں واضح عنوان <strong>Israr Tool Zone Paste Link PRO</strong> نظر آتا ہے اور اس کے بالکل نیچے چھوٹے فونٹ میں سنگل لائن سب ٹائٹل رکھا گیا ہے جو چھوٹی موبائل اسکرین پر بھی ایک ہی لائن میں رہتا ہے۔"
  ],
  [
    "हेडर के लेफ़्ट साइड में थ्री-लाइन मेनू टॉगल बटन दिया गया है. इस पर टैप करते ही एक स्मूद स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के क्लीन SVG सोशल आइकन मिलते हैं. हेडर के नीचे चार मेन एक्शन बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक टैप में काम करते हैं.",
    "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर टैप करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> — एक क्लिक में कार्य करते हैं।",
    "On the left side of the header sits a three-line hamburger toggle button. Tapping it opens a smooth slide-out navigation drawer containing Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us, and crisp SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below the header, four instant action buttons — <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong> — operate with a single tap.",
    "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے۔ اس پر کلک کرتے ہی ایک ہموار سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے صاف SVG سوشل آئیکنز ملتے ہیں۔ ہیڈر کے نیچے چار اہم بٹنز — <strong>Theme (1/30)</strong>، <strong>Dark Mode</strong>، <strong>Recovery</strong> اور <strong>Backup</strong> — ایک کلک میں کام کرتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 2.1 के मुताबिक़ जब आप Theme बटन पर क्लिक करते हैं तो 30 अलग-अलग कलर पैलेट्स साइकिल होते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सेव रहती है. इसी तरह Dark Mode बटन पूरे इंटरफ़ेस को डार्क और लाइट मोड के बीच स्विच करता है ताकि आप दिन और रात दोनों वक़्त बिना आँखों पर ज़ोर डाले काम कर सकें.",
    "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और आपकी पसंद ब्राउज़र स्टोरेज में सहेजी रहती है। इसी प्रकार Dark Mode बटन संपूर्ण इंटरफ़ेस को डार्क और लाइट मोड के मध्य परिवर्तित करता है ताकि आप दिन और रात दोनों समय बिना आँखों पर दबाव डाले कार्य कर सकें।",
    "Following workflow 2.1, tapping the Theme button cycles through 30 curated color palettes and automatically persists your choice in browser storage. Likewise, the Dark Mode button toggles the entire workspace between dark and light themes so you can work comfortably day or night.",
    "ورک فلو 2.1 کے مطابق جب آپ Theme بٹن پر کلک کرتے ہیں تو 30 مختلف کلر پیلیٹس بدلتے ہیں اور آپ کی پسند براؤزر اسٹوریج میں محفوظ رہتی ہے۔ اسی طرح Dark Mode بٹن پورے انٹرفیس کو ڈارک اور لائٹ موڈ کے درمیان تبدیل کرتا ہے تاکہ آپ دن اور رات دونوں وقت آرام سے کام کر سکیں۔"
  ],
  [
    "वर्कफ़्लो 2.2 के मुताबिक़ मोबाइल या ब्राउज़र का बैक बटन दबाने पर अगर मेनू ड्रॉअर या Recovery/Backup पेज खुला हो तो टूल आपको सीधा होम स्क्रीन पर वापस ले आता है. इससे नेविगेशन स्मूद रहता है और यूज़र का काम बीच में नहीं रुकता.",
    "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो टूल आपको सीधे होम स्क्रीन पर वापस ले आता है। इससे नेविगेशन सुगम रहता है और उपयोगकर्ता का कार्य बाधित नहीं होता।",
    "Following workflow 2.2, pressing your device or browser back button while the navigation drawer or Recovery/Backup view is open returns you directly to the main workspace without accidentally exiting the page.",
    "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے جس سے نیویگیشن ہموار رہتا ہے۔"
  ],
  [
    "<strong>सिंगल-लाइन सबटाइटल डिसिप्लिन:</strong> कॉम्पैक्ट टाइपोग्राफ़ी और ओवरफ़्लो कंट्रोल की वजह से हेडर का सबटाइटल हमेशा एक सिंगल क्लीन लाइन में रहता है.",
    "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी और ओवरफ़्लो नियंत्रण के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।",
    "<strong>Single-Line Subtitle Discipline:</strong> Compact typography and overflow protection keep the header subtitle neatly aligned on a single line.",
    "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی اور اوور فلو کنٹرول کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"
  ],
  [
    "<strong>30 VIP थीम्स इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 अलग थीम्स एक क्लिक में बदली जा सकती हैं.",
    "<strong>30 VIP थीम इंजन:</strong> Electric Indigo से लेकर Cyberpunk Neon, Emerald Matrix और Royal Sapphire तक 30 विभिन्न थीम्स एक क्लिक में बदली जा सकती हैं।",
    "<strong>30 VIP Themes Engine:</strong> Switch instantly across 30 distinct themes ranging from Electric Indigo to Emerald Matrix and Royal Sapphire.",
    "<strong>30 VIP تھیمز انجن:</strong> Electric Indigo سے لے کر Emerald Matrix اور Royal Sapphire تک 30 مختلف تھیمز ایک کلک میں تبدیل کی جا سکتی ہیں۔"
  ],
  [
    "<strong>लाइट और डार्क मोड सपोर्ट:</strong> दिन और रात दोनों वक़्त आराम से काम करने के लिए हाई-कॉन्ट्रास्ट Light Mode और Dark Mode दोनों दिए गए हैं.",
    "<strong>लाइट और डार्क मोड समर्थन:</strong> दिन और रात दोनों समय सुविधाजनक कार्य करने के लिए उच्च-कंट्रास्ट Light Mode और Dark Mode दोनों उपलब्ध हैं।",
    "<strong>Light and Dark Mode Support:</strong> High-contrast Light Mode and Dark Mode surfaces ensure effortless visibility in any lighting environment.",
    "<strong>لائٹ اور ڈارک موڈ سپورٹ:</strong> دن اور رات دونوں وقت آرام سے کام کرنے کے لیے ہائی کنٹراسٹ Light Mode اور Dark Mode دونوں دیے گئے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.1:</strong> Light Mode ऑन करने पर सारे बटन, आर्टिकल लिंक और फ़ुटर कॉपीराइट बिल्कुल क्रिस्प और पढ़ने लायक़ दिखते हैं.",
    "<strong>जाँच सूची 2.1:</strong> Light Mode चालू करने पर सभी बटन, लेख लिंक और फ़ुटर कॉपीराइट बिल्कुल स्पष्ट और पठनीय दिखाई देते हैं।",
    "<strong>Checklist 2.1:</strong> Enabling Light Mode keeps all buttons, guide links, and footer credits crisp and easy to read.",
    "<strong>چیک لسٹ 2.1:</strong> Light Mode آن کرنے پر تمام بٹنز، آرٹیکل لنکس اور فوٹر کاپی رائٹ بالکل واضح اور پڑھنے کے قابل نظر آتے ہیں۔"
  ],
  [
    "<strong>चेकलिस्ट 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधा History Vault, Recovery Trash Bin या Backup Manager पर जंप कर सकते हैं.",
    "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे History Vault, Recovery Trash Bin या Backup Manager पर जा सकते हैं।",
    "<strong>Checklist 2.2:</strong> Use the three-line drawer menu to jump directly to your History Vault, Recovery Trash Bin, or Backup Manager.",
    "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے آپ براہِ راست History Vault، Recovery Trash Bin یا Backup Manager پر جا سکتے ہیں۔"
  ],
  [
    "<strong>UI टिप:</strong> अगर आप तेज़ रोशनी में काम कर रहे हैं तो Dark Mode Off करके Light Mode चुनें; सारे कंट्रोल्स बिल्कुल साफ़ दिखाई देते हैं.",
    "<strong>UI सुझाव:</strong> यदि आप तीव्र प्रकाश में कार्य कर रहे हैं तो Dark Mode Off करके Light Mode चुनें; सभी नियंत्रण बिल्कुल स्पष्ट दिखाई देते हैं।",
    "<strong>UI Tip:</strong> If you are working outdoors or in bright lighting, switch Dark Mode Off to use Light Mode for maximum clarity.",
    "<strong>UI ٹپ:</strong> اگر آپ تیز روشنی میں کام کر رہے ہیں تو Dark Mode Off کر کے Light Mode منتخب کریں؛ تمام کنٹرولز بالکل صاف نظر آتے ہیں۔"
  ],
  [
    "3. कोड इनपुट बॉक्स, सर्कल लोडर और Open URL स्निपेट व्यूअर",
    "3. कोड इनपुट बॉक्स, सर्कल लोडर और Open URL स्निपेट व्यूअर",
    "3. Code Input Box, Circle Loader, and Open URL Snippet Viewer",
    "3. کوڈ ان پٹ باکس، سرکل لوڈر اور Open URL اسنیپٹ ویوئر"
  ],
  [
    "वर्कस्पेस के लेफ़्ट पैनल में एक बड़ा मोनोस्पेस टेक्स्टएरिया दिया गया है जहाँ आप अपना HTML, CSS, JavaScript या कोई भी प्लेन टेक्स्ट लिख या पेस्ट कर सकते हैं. इसके नीचे चार क्विक कंट्रोल बटन — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong> और <strong>Paste</strong> — दिए गए हैं. जब आप <strong>URL Banayein</strong> बटन पर क्लिक करते हैं, तो बटन के अंदर एक सर्कुलर रिंग लोडर घूमना शुरू होता है और परसेंटेज काउंटर चलता है.",
    "कार्यक्षेत्र के बाएँ पैनल में एक बड़ा मोनोस्पेस टेक्स्टएरिया दिया गया है जहाँ आप अपना HTML, CSS, JavaScript या कोई भी सामान्य टेक्स्ट लिख या पेस्ट कर सकते हैं। इसके नीचे चार त्वरित नियंत्रण बटन — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong> और <strong>Paste</strong> — दिए गए हैं। जब आप <strong>URL Banayein</strong> बटन पर क्लिक करते हैं, तो बटन के भीतर वृत्ताकार लोडर घूमना प्रारंभ करता है और प्रतिशत काउंटर चलता है।",
    "In the left workspace panel sits a large monospace textarea where you can write or paste your HTML, CSS, JavaScript, or any plain text. Below it sit four quick buttons — <strong>Clear</strong>, <strong>Undo</strong>, <strong>Copy</strong>, and <strong>Paste</strong>. Clicking <strong>URL Banayein</strong> runs a circular ring spinner with a live progress counter.",
    "ورک اسپیس کے بائیں پینل میں ایک بڑا مونو اسپیس ٹیکسٹ ایریا دیا گیا ہے جہاں آپ اپنا HTML، CSS، JavaScript یا کوئی بھی سادہ ٹیکسٹ لکھ یا پیسٹ کر سکتے ہیں۔ اس کے نیچے چار فوری کنٹرول بٹنز — <strong>Clear</strong>، <strong>Undo</strong>، <strong>Copy</strong> اور <strong>Paste</strong> — دیے گئے ہیں۔ <strong>URL Banayein</strong> دبانے پر سرکل لوڈر چلتا ہے۔"
  ],
  [
    "राइट पैनल में आपको साफ़-सुथरा <strong>Shareable Link (URL)</strong> बॉक्स, <strong>URL Copy</strong> बटन और <strong>Open URL</strong> बटन मिलता है. जब यूज़र <strong>Open URL</strong> पर क्लिक करता है, तो पूरा टूल इंटरफ़ेस हट जाता है और आपका टेक्स्ट एक बिल्कुल साफ़ फ़ुल-स्क्रीन स्निपेट व्यूअर पर क्रिस्प मोनोस्पेस अक्षरों में खुल जाता है जिसे कोई भी आसानी से पढ़ और कॉपी कर सकता है.",
    "दाएँ पैनल में आपको स्वच्छ <strong>Shareable Link (URL)</strong> बॉक्स, <strong>URL Copy</strong> बटन और <strong>Open URL</strong> बटन मिलता है। जब उपयोगकर्ता <strong>Open URL</strong> पर क्लिक करता है, तो संपूर्ण टूल इंटरफ़ेस हट जाता है और आपका टेक्स्ट एक बिल्कुल साफ़ फ़ुल-स्क्रीन स्निपेट व्यूअर पर स्पष्ट मोनोस्पेस अक्षरों में खुल जाता है।",
    "The right panel keeps things clean and distraction-free with the <strong>Shareable Link (URL)</strong> field, <strong>URL Copy</strong> button, and <strong>Open URL</strong> button. When you click <strong>Open URL</strong>, the tool UI clears and your full code opens in a clean snippet viewer.",
    "دائیں پینل میں آپ کو صاف ستھرا <strong>Shareable Link (URL)</strong> باکس، <strong>URL Copy</strong> بٹن اور <strong>Open URL</strong> بٹن ملتا ہے۔ جیسے ہی آپ <strong>Open URL</strong> پر کلک کرتے ہیں تو پورا انٹرفیس ہٹ جاتا ہے اور آپ کا کوڈ صاف اسنیپٹ ویوئر میں کھل جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.1 के मुताबिक़ यह सर्कल लोडर यूज़र को विज़ुअल क्लैरिटी देता है कि कम्प्रेशन पूरा हो रहा है, और Undo बटन क्लियर किए गए टेक्स्ट और टाइपिंग हिस्ट्री दोनों को वापस लाने में मदद करता है.",
    "कार्यप्रवाह 3.1 के अनुसार यह सर्कल लोडर उपयोगकर्ता को दृश्य स्पष्टता देता है कि संपीड़न पूर्ण हो रहा है, और Undo बटन साफ़ किए गए टेक्स्ट और टाइपिंग इतिहास दोनों को वापस लाने में सहायता करता है।",
    "Following workflow 3.1, the circle loader provides clear visual feedback while compression completes, and the Undo button restores both cleared text and incremental typing steps.",
    "ورک فلو 3.1 کے مطابق یہ سرکل لوڈر صارف کو واضح فیڈ بیک دیتا ہے کہ کمپریشن مکمل ہو رہا ہے، اور Undo بٹن صاف کیے گئے ٹیکسٹ اور ٹائپنگ ہسٹری دونوں کو واپس لانے میں مدد دیتا ہے۔"
  ],
  [
    "वर्कफ़्लो 3.2 के मुताबिक़ जनरेटेड URL को आप WhatsApp, Telegram, Email या किसी भी ब्राउज़र के एड्रेस बार में पेस्ट करके खोल सकते हैं.",
    "कार्यप्रवाह 3.2 के अनुसार जनरेट किए गए URL को आप WhatsApp, Telegram, Email या किसी भी ब्राउज़र के पता बार में पेस्ट करके खोल सकते हैं।",
    "Following workflow 3.2, you can paste the generated URL into WhatsApp, Telegram, Email, or any browser address bar.",
    "ورک فلو 3.2 کے مطابق جنریٹ کیے گئے URL کو آپ WhatsApp، Telegram، Email یا کسی بھی براؤزر کے ایڈریس بار میں پیسٹ کر کے کھول سکتے ہیں۔"
  ],
  [
    "<strong>फ़ास्ट सर्कल लोडर:</strong> हर जनरेशन पर स्पिनिंग रिंग के साथ स्मूद प्रोग्रेस एनिमेशन चलती है.",
    "<strong>तीव्र सर्कल लोडर:</strong> प्रत्येक जनरेशन पर घूमती हुई रिंग के साथ सहज प्रगति एनिमेशन चलती है।",
    "<strong>Fast Circle Loader:</strong> Every URL generation displays a smooth spinning ring progress animation.",
    "<strong>تیز سرکل لوڈر:</strong> ہر بار لنک بناتے وقت گھومتی ہوئی رنگ کے ساتھ ہموار اینی میشن چلتی ہے۔"
  ],
  [
    "<strong>क्लीन स्निपेट व्यूअर आउटपुट:</strong> शेयर्ड लिंक या Open URL खोलने पर बिना किसी डिस्ट्रैक्शन के ओरिजिनल कोड डिस्प्ले होता है.",
    "<strong>स्वच्छ स्निपेट व्यूअर आउटपुट:</strong> साझा लिंक या Open URL खोलने पर बिना किसी व्यवधान के मूल कोड प्रदर्शित होता है।",
    "<strong>Clean Snippet Viewer Output:</strong> Opening the generated link or clicking Open URL displays the full code on a distraction-free page.",
    "<strong>صاف اسنیپٹ ویوئر آؤٹ پٹ:</strong> شیئر کردہ لنک یا Open URL کھولنے پر بغیر کسی رکاوٹ کے پورا کوڈ نظر آتا ہے۔"
  ],
  [
    "<strong>क्विक इनपुट कंट्रोल्स:</strong> Clear, Undo, Copy और Paste बटन से टेक्स्ट एडिटिंग बेहद तेज़ और एरर-फ़्री रहती है.",
    "<strong>त्वरित इनपुट नियंत्रण:</strong> Clear, Undo, Copy और Paste बटन से टेक्स्ट संपादन अत्यंत तेज़ और त्रुटि-मुक्त रहता है।",
    "<strong>Quick Input Controls:</strong> Clear, Undo, Copy, and Paste buttons keep text editing fast and error-free.",
    "<strong>فوری ان پٹ کنٹرولز:</strong> Clear، Undo، Copy اور Paste بٹنز سے ٹیکسٹ ایڈیٹنگ نہایت تیز اور آسان رہتی ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 3.1:</strong> लिंक शेयर करने से पहले एक बार Open URL पर क्लिक करके स्निपेट प्रीव्यू ज़रूर वेरिफ़ाई कर लें.",
    "<strong>जाँच सूची 3.1:</strong> लिंक साझा करने से पहले एक बार Open URL पर क्लिक करके स्निपेट पूर्वावलोकन अवश्य सत्यापित करें।",
    "<strong>Checklist 3.1:</strong> Click Open URL after generating to confirm your code renders cleanly.",
    "<strong>چیک لسٹ 3.1:</strong> لنک شیئر کرنے سے پہلے ایک بار Open URL پر کلک کر کے رزلٹ ضرور چیک کر لیں۔"
  ],
  [
    "<strong>चेकलिस्ट 3.2:</strong> अगर ग़लती से Clear दब जाए तो तुरंत Undo पर क्लिक करके अपना पूरा कोड वापस पाएं.",
    "<strong>जाँच सूची 3.2:</strong> यदि गलती से Clear दब जाए तो तुरंत Undo पर क्लिक करके अपना पूरा कोड वापस पाएँ।",
    "<strong>Checklist 3.2:</strong> If you accidentally click Clear, press Undo immediately to recover your entire text.",
    "<strong>چیک لسٹ 3.2:</strong> اگر غلطی سے Clear دب جائے تو فوراً Undo پر کلک کر کے اپنا پورا کوڈ واپس حاصل کریں۔"
  ],
  [
    "<strong>बेस्ट प्रैक्टिस:</strong> हमेशा बड़े कोड का URL बनाने के बाद Open URL दबाकर फ़ॉर्मेटिंग ज़रूर वेरिफ़ाई करें.",
    "<strong>सर्वोत्तम अभ्यास:</strong> सदैव बड़े कोड का URL बनाने के बाद Open URL दबाकर फ़ॉर्मेटिंग अवश्य सत्यापित करें।",
    "<strong>Best Practice:</strong> Always click Open URL after generating your link to inspect the formatting.",
    "<strong>بہترین طریقہ:</strong> ہمیشہ بڑے کوڈ کا URL بنانے کے بعد Open URL دبا کر فارمیٹنگ ضرور چیک کریں۔"
  ],
  [
    "4. जनरेशन हिस्ट्री, ग्रीन हाईलाइट सर्च, 30-दिन रिकवरी और JSON बैकअप",
    "4. जनरेशन इतिहास, ग्रीन हाईलाइट खोज, 30-दिन रिकवरी और JSON बैकअप",
    "4. Generation History, Highlight Search, 30-Day Recovery, and JSON Backup",
    "4. جنریشن ہسٹری، ہائی لائٹ سرچ، 30 دن ریکوری اور JSON بیک اپ"
  ],
  [
    "हर बार जब आप नया लिंक बनाते हैं, तो वह ऑटोमैटिकली नीचे मौजूद <strong>Generation History</strong> बॉक्स में सेव हो जाता है (200 लेटेस्ट रिकॉर्ड्स तक). हर हिस्ट्री कार्ड पर सिलेक्शन सर्कल, कोड का प्रीव्यू टाइटल, डेट-टाइम, वर्ड/कैरेक्टर काउंट और चार काम के बटन मिलते हैं: <strong>Code Copy</strong>, <strong>URL Copy</strong>, <strong>Share</strong> और <strong>Delete</strong>. किसी भी हिस्ट्री कार्ड पर क्लिक करने से उसका कोड और URL वापस ऊपर एडिटर में लोड हो जाते हैं.",
    "प्रत्येक बार जब आप नया लिंक बनाते हैं, तो वह स्वतः नीचे स्थित <strong>Generation History</strong> बॉक्स में सहेजा जाता है (200 नवीनतम रिकॉर्ड्स तक)। प्रत्येक इतिहास कार्ड पर चयन सर्कल, कोड का पूर्वावलोकन शीर्षक, दिनांक-समय, शब्द/अक्षर गणना और चार उपयोगी बटन मिलते हैं: <strong>Code Copy</strong>, <strong>URL Copy</strong>, <strong>Share</strong> और <strong>Delete</strong>। किसी भी इतिहास कार्ड पर क्लिक करने से उसका कोड और URL पुनः ऊपर संपादक में लोड हो जाते हैं।",
    "Every time you generate a link, it is automatically saved in the <strong>Generation History</strong> box below (up to 200 recent records). Each history card includes a selection circle, snippet preview, timestamp, word/character counts, and four dedicated action buttons: <strong>Code Copy</strong>, <strong>URL Copy</strong>, <strong>Share</strong>, and <strong>Delete</strong>. Tapping any card reloads its code and URL back into the top editor.",
    "ہر بار جب آپ نیا لنک بناتے ہیں تو وہ خود بخود نیچے موجود <strong>Generation History</strong> باکس میں محفوظ ہو جاتا ہے (200 تازہ ریکارڈز تک)۔ ہر ہسٹری کارڈ پر سلیکشن سرکل، کوڈ کا عنوان، تاریخ و وقت، الفاظ/حروف کی گنتی اور چار اہم بٹنز ملتے ہیں: <strong>Code Copy</strong>، <strong>URL Copy</strong>، <strong>Share</strong> اور <strong>Delete</strong>۔ کسی بھی کارڈ پر کلک کرنے سے اس کا کوڈ اور URL واپس اوپر ایڈیٹر میں لوڈ ہو جاتے ہیں۔"
  ],
  [
    "हिस्ट्री बॉक्स के ऊपर एक सर्च इनपुट दिया गया है. जैसे ही आप उसमें कोई वर्ड टाइप करते हैं, लिस्ट तुरंत फ़िल्टर हो जाती है और मैचिंग कीवर्ड्स ग्रीन हाईलाइट बॉक्स के अंदर चमकने लगते हैं. डिलीट किए गए सारे रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वह <strong>30 दिनों</strong> तक सुरक्षित रहते हैं और <strong>Backup</strong> सेक्शन से आप JSON बैकअप एक्सपोर्ट और इम्पोर्ट कर सकते हैं.",
    "इतिहास बॉक्स के ऊपर एक खोज इनपुट दिया गया है। जैसे ही आप उसमें कोई शब्द टाइप करते हैं, सूची तुरंत फ़िल्टर हो जाती है और मेल खाने वाले शब्द हरे हाईलाइट बॉक्स के भीतर चमकने लगते हैं। हटाए गए सभी रिकॉर्ड्स <strong>Recovery Manager</strong> में चले जाते हैं जहाँ वे <strong>30 दिनों</strong> तक सुरक्षित रहते हैं और <strong>Backup</strong> अनुभाग से आप JSON बैकअप निर्यात और आयात कर सकते हैं।",
    "Above the history list sits a real-time search input. Typing any keyword filters the list immediately and highlights matching phrases inside bright green highlight badges. Deleted records move safely into the <strong>Recovery Manager</strong> for <strong>30 days</strong>, while the <strong>Backup</strong> manager exports and imports your complete history as a JSON file.",
    "ہسٹری باکس کے اوپر ایک سرچ ان پٹ دیا گیا ہے۔ جیسے ہی آپ اس میں کوئی لفظ ٹائپ کرتے ہیں، فہرست فوری فلٹر ہو جاتی ہے اور ملتے جلتے الفاظ سبز ہائی لائٹ باکس میں نمایاں ہو جاتے ہیں۔ ڈیلیٹ کیے گئے تمام ریکارڈز <strong>Recovery Manager</strong> میں چلے جاتے ہیں جہاں وہ <strong>30 دن</strong> تک محفوظ رہتے ہیں اور <strong>Backup</strong> سیکشن سے آپ JSON بیک اپ ایکسپورٹ اور امپورٹ کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.1 के मुताबिक़ अगर आप एक साथ कई पुराने रिकॉर्ड्स हटाना चाहते हैं तो हर कार्ड के लेफ़्ट साइड में दिए सर्कल आइकन से आइटम्स मार्क करके <strong>Delete Selected</strong> दबा सकते हैं, या सारी लिस्ट एक साथ साफ़ करने के लिए <strong>Delete All</strong> यूज़ कर सकते हैं.",
    "कार्यप्रवाह 4.1 के अनुसार यदि आप एक साथ कई पुराने रिकॉर्ड्स हटाना चाहते हैं तो प्रत्येक कार्ड के बाईं ओर दिए गए सर्कल आइकन से आइटम्स चिह्नित करके <strong>Delete Selected</strong> दबा सकते हैं, या पूरी सूची एक साथ साफ़ करने के लिए <strong>Delete All</strong> का उपयोग कर सकते हैं।",
    "Following workflow 4.1, if you want to remove multiple entries at once, tap the circle selection icon on the left of each card and press <strong>Delete Selected</strong>, or clear the entire list with <strong>Delete All</strong>.",
    "ورک فلو 4.1 کے مطابق اگر آپ ایک ساتھ کئی پرانے ریکارڈز ہٹانا چاہتے ہیں تو ہر کارڈ کے بائیں جانب دیے گئے سرکل آئیکن سے آئٹمز منتخب کر کے <strong>Delete Selected</strong> دبا سکتے ہیں، یا پوری فہرست ایک ساتھ صاف کرنے کے لیے <strong>Delete All</strong> استعمال کر سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 4.2 के मुताबिक़ Recovery Manager में हर डिलीटेड आइटम के साथ रिमेनिंग डेज़ काउंटडाउन दिखता है. आप वहाँ से सिंगल आइटम रिस्टोर कर सकते हैं, Code Copy या URL Copy कर सकते हैं, या एक क्लिक में <strong>Restore</strong> से सारी हिस्ट्री वापस ला सकते हैं.",
    "कार्यप्रवाह 4.2 के अनुसार Recovery Manager में प्रत्येक हटाए गए आइटम के साथ शेष दिनों की उलटी गिनती दिखाई देती है। आप वहाँ से एकल आइटम पुनर्स्थापित कर सकते हैं, Code Copy या URL Copy कर सकते हैं, या एक क्लिक में <strong>Restore</strong> से संपूर्ण इतिहास वापस ला सकते हैं।",
    "Following workflow 4.2, the Recovery Manager displays a remaining-days countdown on every deleted item. From there you can restore individual entries, use Code Copy or URL Copy, or recover everything at once via <strong>Restore</strong>.",
    "ورک فلو 4.2 کے مطابق Recovery Manager میں ہر ڈیلیٹ شدہ آئٹم کے ساتھ باقی دنوں کا کاؤنٹ ڈاؤن نظر آتا ہے۔ آپ وہاں سے سنگل آئٹم بحال کر سکتے ہیں، Code Copy یا URL Copy کر سکتے ہیں، یا ایک کلک میں <strong>Restore</strong> سے پوری ہسٹری واپس لا سکتے ہیں۔"
  ],
  [
    "<strong>स्मार्ट ग्रीन सर्च हाईलाइट:</strong> हिस्ट्री सर्च करते वक़्त हर मिलता-जुलता वर्ड ग्रीन हाईलाइट मार्क के साथ तुरंत नज़र आता है.",
    "<strong>स्मार्ट ग्रीन खोज हाईलाइट:</strong> इतिहास खोजते समय प्रत्येक मेल खाता शब्द हरे हाईलाइट चिह्न के साथ तुरंत दिखाई देता है।",
    "<strong>Smart Green Search Highlight:</strong> Searching your history highlights every matching word with a high-visibility green badge.",
    "<strong>اسمارٹ گرین سرچ ہائی لائٹ:</strong> ہسٹری سرچ کرتے وقت ہر ملتا جلتا لفظ سبز ہائی لائٹ کے ساتھ فوری نظر آتا ہے۔"
  ],
  [
    "<strong>फ़ोर-एक्शन हिस्ट्री कार्ड:</strong> हर एंट्री पर Code Copy, URL Copy, Share और Delete बटन सीधे काम करते हैं.",
    "<strong>चार-क्रिया इतिहास कार्ड:</strong> प्रत्येक प्रविष्टि पर Code Copy, URL Copy, Share और Delete बटन सीधे कार्य करते हैं।",
    "<strong>Four-Action History Card:</strong> Every card provides instant Code Copy, URL Copy, Share, and Delete.",
    "<strong>چار بٹنز والا ہسٹری کارڈ:</strong> ہر ریکارڈ پر Code Copy، URL Copy، Share اور Delete بٹنز براہِ راست کام کرتے ہیں۔"
  ],
  [
    "<strong>30-दिन सेफ़ रिकवरी बिन:</strong> ग़लती से डिलीट हुई लिंक्स को 30 दिनों के अंदर कभी भी रिस्टोर किया जा सकता है.",
    "<strong>30-दिवसीय सुरक्षित रिकवरी बिन:</strong> गलती से हटाए गए लिंक्स को 30 दिनों के भीतर कभी भी पुनर्स्थापित किया जा सकता है।",
    "<strong>30-Day Safe Recovery Bin:</strong> Accidentally deleted links stay recoverable for 30 days before automatic cleanup.",
    "<strong>30 دن کا محفوظ ریکوری بن:</strong> غلطی سے ڈیلیٹ ہونے والے لنکس کو 30 دن کے اندر کسی بھی وقت بحال کیا جا سکتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 4.1:</strong> ब्राउज़र कैश साफ़ करने या डिवाइस बदलने से पहले Backup बटन से अपनी JSON फ़ाइल डाउनलोड कर लें.",
    "<strong>जाँच सूची 4.1:</strong> ब्राउज़र कैश साफ़ करने या डिवाइस बदलने से पहले Backup बटन से अपनी JSON फ़ाइल डाउनलोड कर लें।",
    "<strong>Checklist 4.1:</strong> Download your JSON backup file via the Backup button before clearing browser cache or switching devices.",
    "<strong>چیک لسٹ 4.1:</strong> براؤزر کیش صاف کرنے یا ڈیوائس تبدیل کرنے سے پہلے Backup بٹن سے اپنی JSON فائل ڈاؤن لوڈ کر لیں۔"
  ],
  [
    "<strong>चेकलिस्ट 4.2:</strong> JSON बैकअप इम्पोर्ट करने पर आपकी हिस्ट्री, रिकवरी बिन और थीम सेटिंग्स तुरंत रिस्टोर हो जाती हैं.",
    "<strong>जाँच सूची 4.2:</strong> JSON बैकअप आयात करने पर आपका इतिहास, रिकवरी बिन और थीम सेटिंग्स तुरंत पुनर्स्थापित हो जाती हैं।",
    "<strong>Checklist 4.2:</strong> Importing a JSON backup restores your history items, recovery bin, and saved theme preferences immediately.",
    "<strong>چیک لسٹ 4.2:</strong> JSON بیک اپ امپورٹ کرنے پر آپ کی ہسٹری، ریکوری بن اور تھیم سیٹنگز فوری طور پر بحال ہو جاتی ہیں۔"
  ],
  [
    "<strong>डेटा सेफ़्टी रूल:</strong> चूँकि हिस्ट्री ब्राउज़र के localStorage में सेव होती है, इसलिए बड़े काम के बाद JSON बैकअप ज़रूर एक्सपोर्ट करें.",
    "<strong>डेटा सुरक्षा नियम:</strong> चूँकि इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए बड़े कार्य के बाद JSON बैकअप अवश्य निर्यात करें।",
    "<strong>Data Safety Rule:</strong> Because history is stored locally in your browser's localStorage, export a JSON backup after important work sessions.",
    "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے اہم کام کے بعد JSON بیک اپ ضرور ایکسپورٹ کریں۔"
  ],
  [
    "5. रिलेटेड टूल्स कार्ड्स, सोशल आइकन्स, फ़ुटर और ज़ीरो राइट-साइड ड्रिफ़्ट",
    "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव",
    "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift",
    "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"
  ],
  [
    "हिस्ट्री बॉक्स के नीचे <strong>Related Tools</strong> सेक्शन दिया गया है जिसमें Israr Tool Zone के दूसरे फ़्री वेब यूटिलिटीज़ के इंटरैक्टिव कार्ड्स दिखते हैं. यहाँ सर्च बार, रीसेंट सर्च सजेशंस पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं. इससे एक ही पेज पर रहकर आप AI जनरेटर्स, कन्वर्टर्स, कैलकुलेटर्स, SEO टूल्स और HTML व्यूअर्स को आसानी से एक्सप्लोर कर सकते हैं.",
    "इतिहास बॉक्स के नीचे <strong>Related Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं। इससे एक ही पृष्ठ पर रहकर आप AI जनरेटर, कन्वर्टर, कैलकुलेटर, SEO टूल्स और HTML व्यूअर को सरलता से देख सकते हैं।",
    "Below the history section sits the <strong>Related Tools</strong> hub showcasing interactive cards for companion free utilities on Israr Tool Zone. Equipped with live search, recent search suggestions, sort modes (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination, it lets you explore AI generators, converters, calculators, SEO utilities, and HTML viewers without leaving the page.",
    "ہسٹری باکس کے نیچے <strong>Related Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ویب ٹولز کے انٹرایکٹو کارڈز نظر آتے ہیں۔ یہاں سرچ بار، حالیہ سرچ تجاویز، سورٹنگ بٹنز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن دی گئی ہے جس سے آپ ایک ہی صفحے پر دیگر ٹولز آسانی سے دیکھ سکتے ہیں۔"
  ],
  [
    "पेज के सबसे नीचे एक फ़ुल-विड्थ रिस्पॉन्सिव फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और पॉलिसी लिंक मौजूद हैं. पूरी लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे URLs के बावजूद मोबाइल या डेस्कटॉप पर पेज कभी राइट साइड की तरफ़ न भागे.",
    "पृष्ठ के सबसे नीचे एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं। संपूर्ण लेआउट में <code>box-sizing: border-box</code>, <code>min-width: 0</code> और <code>overflow-x: hidden</code> लगाया गया है ताकि लंबे URLs के बावजूद मोबाइल या डेस्कटॉप पर पृष्ठ कभी दाईं ओर न खिसके।",
    "At the bottom of the page sits a full-width responsive footer featuring SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> alongside policy links. Strict layout rules including <code>box-sizing: border-box</code>, <code>min-width: 0</code>, and <code>overflow-x: hidden</code> prevent any horizontal overflow or rightward drift on mobile and desktop viewports.",
    "صفحے کے سب سے نیچے ایک فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں۔ پورے لے آؤٹ میں سخت حفاظتی اصول لگائے گئے ہیں تاکہ لمبے لنکس کے باوجود موبائل یا ڈیسک ٹاپ پر صفحہ کبھی دائیں جانب باہر نہ نکلے۔"
  ],
  [
    "वर्कफ़्लो 5.1 के मुताबिक़ Related Tools सर्च बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और एक्टिविटी टैब में अपनी रीसेंट टूल एक्टिविटी भी देख सकते हैं.",
    "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और एक्टिविटी टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।",
    "Following workflow 5.1, typing any tool name into the Related Tools search box filters cards instantaneously, and the Activity tab tracks your recent tool interactions.",
    "ورک فلو 5.1 کے مطابق Related Tools سرچ باکس میں کسی بھی ٹول کا نام لکھ کر آپ فوری طور پر کارڈز فلٹر کر سکتے ہیں اور Activity ٹیب میں اپنی حالیہ سرگرمی بھی دیکھ سکتے ہیں۔"
  ],
  [
    "वर्कफ़्लो 5.2 के मुताबिक़ ड्रॉअर मेनू और फ़ुटर दोनों में एक जैसे SVG सोशल बटन और हाई-कॉन्ट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट लाइन्स साफ़ पढ़ी जा सकती हैं.",
    "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है जिससे Light Mode और Dark Mode दोनों में कॉपीराइट और क्रेडिट पंक्तियाँ स्पष्ट पढ़ी जा सकती हैं।",
    "Following workflow 5.2, both the drawer menu and footer use matching vector SVG social buttons and high-contrast typography so copyright and credit lines stay legible in both Light Mode and Dark Mode.",
    "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے جس سے Light Mode اور Dark Mode دونوں میں کاپی رائٹ اور کریڈٹ لائنز صاف پڑھی جا سکتی ہیں۔"
  ],
  [
    "<strong>लाइव रिलेटेड टूल्स हब:</strong> सर्च, सॉर्ट टैब्स और पेजिनेशन के साथ सारे कम्पेनियन टूल्स एक ही कार्ड ग्रिड में मिलते हैं.",
    "<strong>लाइव संबंधित टूल्स हब:</strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।",
    "<strong>Live Related Tools Hub:</strong> Browse all companion tools with instant search, sort tabs, and pagination inside a unified card grid.",
    "<strong>لائیو ریلیٹڈ ٹولز حب:</strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی کارڈ گرڈ میں ملتے ہیں۔"
  ],
  [
    "<strong>कंसिस्टेंट SVG सोशल आइकन्स:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में क्लीन वेक्टर SVG सोशल बटन दिए गए हैं.",
    "<strong>समान SVG सोशल आइकन:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में स्वच्छ वेक्टर SVG सोशल बटन दिए गए हैं।",
    "<strong>Consistent SVG Social Icons:</strong> Clean vector SVG social buttons appear in both the navigation drawer and footer.",
    "<strong>یکساں SVG سوشل آئیکنز:</strong> ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"
  ],
  [
    "<strong>लॉक्ड रिस्पॉन्सिव अलाइनमेंट:</strong> लंबे कम्प्रेस्ड URLs या कोड स्निपेट्स के बावजूद स्क्रीन हॉरिज़ॉन्टल स्क्रॉल या राइट-साइड ड्रिफ़्ट नहीं करती.",
    "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे संपीड़ित URLs या कोड स्निपेट्स के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।",
    "<strong>Locked Responsive Alignment:</strong> Even with long compressed URLs or wide code lines, the page never horizontally scrolls or drifts to the right.",
    "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے کمپریسڈ URLs یا کوڈ اسنیپٹس کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"
  ],
  [
    "<strong>चेकलिस्ट 5.1:</strong> मोबाइल व्यू में हर बटन ग्रिड और पैनल व्यूपोर्ट विड्थ के अंदर सेंटर अलाइन्ड रहता है.",
    "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।",
    "<strong>Checklist 5.1:</strong> On mobile screens, every button grid and panel remains centered cleanly within the viewport width.",
    "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ اور پینل اسکرین کی چوڑائی کے اندر بالکل درمیان میں رہتا ہے۔"
  ],
  [
    "<strong>चेकलिस्ट 5.2:</strong> नए अपडेट्स और टूल्स पाने के लिए फ़ुटर सोशल आइकन्स के ज़रिए ऑफ़िशियल चैनल्स से जुड़ें.",
    "<strong>जाँच सूची 5.2:</strong> नए अपडेट और टूल्स प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।",
    "<strong>Checklist 5.2:</strong> Connect via the footer social icons to receive updates whenever new tools are released.",
    "<strong>چیک لسٹ 5.2:</strong> نئی اپ ڈیٹس اور ٹولز حاصل کرنے کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"
  ],
  [
    "<strong>मोबाइल एक्सपीरियंस:</strong> रिस्पॉन्सिव CSS गार्ड्स की वजह से छोटी से छोटी स्क्रीन पर भी पूरा टूल सीधा और क्लीन दिखता है.",
    "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा के कारण छोटी से छोटी स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।",
    "<strong>Mobile Experience:</strong> Responsive CSS containment ensures the entire workspace renders straight and clean on any screen size.",
    "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز کی وجہ سے چھوٹی سے چھوٹی اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"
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
    "Directly above this user guide sits a custom <strong>Language</strong> dropdown offering five complete languages: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. As soon as you select any language from the dropdown, the entire full-length guide translates instantaneously without reloading the page, and choosing Urdu automatically switches layout direction to RTL.",
    "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ جیسے ہی آپ ڈراپ ڈاؤن کھول کر کوئی بھی زبان منتخب کرتے ہیں، بغیر صفحہ ری لوڈ کیے پورا مکمل گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو منتخب کرتے ہی تحریر کی سمت خود بخود RTL ہو جاتی ہے۔"
  ],
  [
    "यह टूल ब्लॉगर पर एम्बेडेड फ़ुल-स्क्रीन iframe आर्किटेक्चर के साथ भी पूरी तरह कम्पैटिबल है. इसका मतलब है कि जब आप इस कोड को अपने ब्लॉगर पेज में लगाते हैं, तो यह ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छुपाकर एक क्लीन फ़ुल-स्क्रीन वेब ऐप की तरह चलता है और पेरेंट विंडो के URL हैश को पढ़ कर शेयरेबल लिंक्स बिल्कुल सही बनाता और ओपन करता है.",
    "यह टूल ब्लॉगर पर एम्बेडेड फ़ुल-स्क्रीन iframe संरचना के साथ भी पूर्णतः संगत है। इसका अर्थ है कि जब आप इस कोड को अपने ब्लॉगर पृष्ठ में लगाते हैं, तो यह ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है और पैरेंट विंडो के URL हैश को पढ़ कर साझा करने योग्य लिंक बिल्कुल सही बनाता और खोलता है।",
    "This tool is also engineered for full-screen embedded iframe compatibility on Blogger. When placed inside a Blogger page, it hides default Blogger headers, sidebars, and footers to deliver a clean full-screen web app experience while seamlessly reading and writing parent window URL hashes so every shared link opens cleanly.",
    "یہ ٹول بلاگر پر ایمبیڈڈ فل اسکرین iframe آرکیٹیکچر کے ساتھ بھی مکمل طور پر ہم آہنگ ہے۔ اس کا مطلب ہے کہ جب آپ اس کوڈ کو اپنے بلاگر صفحے میں لگاتے ہیں تو یہ بلاگر کے ڈیفالٹ ہیڈر، سائیڈ بار اور فوٹر کو چھپا کر ایک صاف فل اسکرین ویب ایپ کی طرح چلتا ہے اور پیرنٹ ونڈو کے URL ہیش کو پڑھ کر شیئر ایبل لنکس بالکل درست بناتا اور کھولتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.1 के मुताबिक़ आप अपनी वेबसाइट या ब्लॉग के विज़िटर्स को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ वर्ड गाइड तुरंत उसी भाषा में अपडेट हो जाता है.",
    "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं और पूरा 2,500+ शब्दों का गाइड तुरंत उसी भाषा में अपडेट हो जाता है।",
    "Following workflow 6.1, readers can switch the entire 2,500+ word guide into their preferred language with a single tap from the dropdown menu without losing a single section.",
    "ورک فلو 6.1 کے مطابق آپ اپنی ویب سائٹ یا بلاگ کے قارئین کو جس زبان میں گائیڈ پڑھانا چاہیں، وہ ڈراپ ڈاؤن سے ایک کلک میں منتخب کر سکتے ہیں اور پورا مکمل گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے۔"
  ],
  [
    "वर्कफ़्लो 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone Paste Link PRO</strong> हर डेवलपर, ब्लॉगर, स्टूडेंट और क्रिएटर के लिए एक भरोसेमंद डेली यूटिलिटी है. अपना टेक्स्ट या कोड पेस्ट करें, सर्कल लोडर के साथ URL बनाएं, आउटपुट देखें और बिना किसी झंझट के अपना काम शेयर करें.",
    "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone Paste Link PRO</strong> प्रत्येक डेवलपर, ब्लॉगर, छात्र और क्रिएटर के लिए एक विश्वसनीय दैनिक उपयोगिता है। अपना टेक्स्ट या कोड पेस्ट करें, सर्कल लोडर के साथ URL बनाएँ, आउटपुट देखें और बिना किसी कठिनाई के अपना कार्य साझा करें।",
    "Following workflow 6.2, <strong>Israr Tool Zone Paste Link PRO</strong> is built to be a reliable everyday utility for developers, bloggers, students, and creators. Paste your text or code, generate a URL with the circle loader, inspect the output, and share effortlessly.",
    "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone Paste Link PRO</strong> ہر ڈویلپر، بلاگر، طالب علم اور کریئیٹر کے لیے ایک قابلِ اعتماد روزمرہ یوٹیلیٹی ہے۔ اپنا ٹیکسٹ یا کوڈ پیسٹ کریں، سرکل لوڈر کے ساتھ URL بنائیں، رزلٹ دیکھیں اور بغیر کسی پریشانی کے اپنا کام شیئر کریں۔"
  ],
  [
    "<strong>5-लैंग्वेज इंस्टेंट ट्रांसलेशन:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद पाएं.",
    "<strong>5-भाषा त्वरित अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत पूर्ण अनुवाद प्राप्त करें।",
    "<strong>Instant 5-Language Translation:</strong> Switch the entire guide seamlessly between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.",
    "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری مکمل ترجمہ حاصل کریں۔"
  ],
  [
    "<strong>फ़ुल-स्क्रीन ब्लॉगर कम्पैटिबिलिटी:</strong> ब्लॉगर थीम के अनवांटेड एलिमेंट्स को हाइड करके प्योर ऐप-लाइक एक्सपीरियंस देता है.",
    "<strong>फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।",
    "<strong>Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements to provide a clean, full-screen web app experience.",
    "<strong>فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"
  ],
  [
    "<strong>ऑल-इन-वन प्रोडक्टिविटी सूट:</strong> कॉम्पैक्ट कम्प्रेशन, स्निपेट रीडर, 200-रिकॉर्ड हिस्ट्री, 30-दिन रिकवरी और JSON बैकअप एक ही फ़ाइल में.",
    "<strong>ऑल-इन-वन उत्पादकता सूट:</strong> संक्षिप्त संपीड़न, स्निपेट रीडर, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और JSON बैकअप एक ही फ़ाइल में।",
    "<strong>All-in-One Productivity Suite:</strong> Compact URL compression, snippet viewer, 200-item history, 30-day recovery, and JSON backup in one file.",
    "<strong>آل ان ون پروڈکٹیوٹی سوٹ:</strong> مختصر کمپریشن، اسنیپٹ ویوئر، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور JSON بیک اپ سب ایک ہی فائل میں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.1:</strong> हमेशा जनरेटेड कोड या टेक्स्ट को Open URL पर टैप करके वेरिफ़ाई करें.",
    "<strong>जाँच सूची 6.1:</strong> सदैव जनरेट किए गए कोड या टेक्स्ट को Open URL पर टैप करके सत्यापित करें।",
    "<strong>Checklist 6.1:</strong> Always verify your generated code or text by tapping Open URL.",
    "<strong>چیک لسٹ 6.1:</strong> ہمیشہ جنریٹ کیے گئے کوڈ یا ٹیکسٹ کو Open URL پر کلک کر کے ضرور چیک کریں۔"
  ],
  [
    "<strong>चेकलिस्ट 6.2:</strong> रोज़ाना के काम में आने वाले स्निपेट्स का JSON बैकअप समय-समय पर एक्सपोर्ट करते रहें.",
    "<strong>जाँच सूची 6.2:</strong> दैनिक कार्य में आने वाले स्निपेट्स का JSON बैकअप समय-समय पर निर्यात करते रहें।",
    "<strong>Checklist 6.2:</strong> Export JSON backups regularly to keep your daily snippets safe across browsers and devices.",
    "<strong>چیک لسٹ 6.2:</strong> روزمرہ کام میں آنے والے کوڈ اسنیپٹس کا JSON بیک اپ وقتاً فوقتاً ایکسپورٹ کرتے رہیں۔"
  ],
  [
    "<strong>फ़ाइनल नोट:</strong> हमेशा बड़ा कोड शेयर करने के बाद एक बार Open URL पर टैप करके आउटपुट वेरिफ़ाई करें और ज़रूरी लिंक्स का JSON बैकअप सेव रखें.",
    "<strong>अंतिम नोट:</strong> सदैव बड़ा कोड साझा करने के बाद एक बार Open URL पर टैप करके आउटपुट सत्यापित करें और महत्वपूर्ण लिंक का JSON बैकअप सहेज रखें।",
    "<strong>Final Note:</strong> Always verify the output via Open URL after generating your link, and keep a JSON backup of your important snippets.",
    "<strong>حتمی نوٹ:</strong> ہمیشہ بڑا کوڈ شیئر کرنے کے بعد ایک بار Open URL پر کلک کر کے نتیجہ ضرور چیک کریں اور اہم لنکس کا JSON بیک اپ محفوظ رکھیں۔"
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

/* 7. MOBILE & BROWSER BACK BUTTON HANDLER */
(function() {
  if (window.__IS_HASH_VIEW__) return;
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
    if (sub && sub.style.display && sub.style.display !== "none") { sub.style.display = "none"; if (typeof window.renderHistoryList === "function") window.renderHistoryList(); }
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

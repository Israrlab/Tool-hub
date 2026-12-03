/* Israr Tool Zone Verification Gateway - Combined JS */
/* Extracted from original single-file HTML while preserving order & behavior */


/* ===== Inline Script Block 1 ===== */
/* Three-line Drawer Menu Controller (Isolated IDs so Index.js never double-toggles it) */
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
      var sec = document.getElementById("historySectionBox");
      if (sec) {
        sec.style.display = "block";
        sec.scrollIntoView({ behavior: "smooth", block: "start" });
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

/* ===== Inline Script Block 2 ===== */
/* ============================================================
   HARD OVERRIDE of Index.js copyHistoryUrl / openHistoryUrl
   Index.js copies blob: URLs → useless when pasted in browser.
   We replace with:
     Open URL  = Access Gateway HTML in new tab (blob) — works
     URL Copy  = https://YOUR-POST-URL#vgopen=1
                 page stores HTML in localStorage; opening link
                 shows the same Access Gateway as Open URL
   ============================================================ */
(function () {
  function getCodeByIndex(index) {
    try {
      if (typeof historyLogs !== "undefined" && historyLogs && historyLogs[index] && historyLogs[index].code) {
        return String(historyLogs[index].code);
      }
    } catch (e) {}
    try {
      var a = JSON.parse(localStorage.getItem("israr_vg_history") || "[]");
      if (a[index] && a[index].code) return String(a[index].code);
    } catch (e) {}
    try {
      var b = JSON.parse(localStorage.getItem("vg_gateway_history_v1") || "[]");
      if (b[index] && b[index].code) return String(b[index].code);
    } catch (e) {}
    try {
      var ta = document.getElementById("generatedCode");
      if (ta && ta.value) return String(ta.value);
    } catch (e) {}
    return "";
  }

  function getBaseUrl() {
    // Prefer live isrartoolzone page; never foreign hosts
    if (typeof getHostedPageBaseUrl === "function") {
      try {
        var u = getHostedPageBaseUrl();
        if (u && u.indexOf("http") === 0) return u;
      } catch (e) {}
    }
    var candidates = [];
    try {
      if (window.top && window.top.location && window.top.location.href && window.top.location.href.indexOf("http") === 0) {
        candidates.push(window.top.location.href);
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent.location && window.parent.location.href && window.parent.location.href.indexOf("http") === 0) {
        candidates.push(window.parent.location.href);
      }
    } catch (e) {}
    try {
      if (window.location && window.location.href && window.location.href.indexOf("http") === 0) {
        candidates.push(window.location.href);
      }
    } catch (e) {}
    for (var i = 0; i < candidates.length; i++) {
      var u = candidates[i];
      try {
        var host = (new URL(u).hostname || "").toLowerCase();
        if (host.indexOf("isrartoolzone") !== -1 || (host.indexOf("blogspot") !== -1 && host.indexOf("israr") !== -1) || host.indexOf("technoisrar") !== -1) {
          return u.split("#")[0].split("?")[0];
        }
      } catch (e) {}
    }
    return "https://isrartoolzone.blogspot.com";
  }

  function storeGateway(code) {
    if (!code) return false;
    var ok = false;
    try {
      localStorage.setItem("vg_last_opened_gw_html", code);
      localStorage.setItem("vg_share_preview", code);
      ok = true;
    } catch (e) {
      try {
        // free space
        for (var k = 0; k < localStorage.length; k++) {
          var key = localStorage.key(k);
          if (key && key.indexOf("vg_share_s") === 0) {
            try { localStorage.removeItem(key); } catch (e2) {}
          }
        }
        localStorage.setItem("vg_last_opened_gw_html", code);
        localStorage.setItem("vg_share_preview", code);
        ok = true;
      } catch (e3) {}
    }
    try {
      sessionStorage.setItem("vg_last_opened_gw_html", code);
      sessionStorage.setItem("vg_share_preview", code);
      ok = true;
    } catch (e) {}
    return ok;
  }


  window.vgShowToast = function (msg, kind) {
    if (!msg) return;
    try {
      var m = document.getElementById("message");
      if (m) {
        m.textContent = msg;
        setTimeout(function () { if (m.textContent === msg) m.textContent = ""; }, 2500);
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
      window.__vgToastTimer = setTimeout(function () { host.classList.remove("vg-toast-show"); }, 2600);
    } catch (e2) {}
  };
  try { window.alert = function (msg) { window.vgShowToast(String(msg || ""), "ok"); }; } catch (e) {}

  function copyText(str, msg) {
    function done() {
      window.vgShowToast(msg || "Access Gateway URL copied!", "ok");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(done).catch(function () {
        try {
          var ta = document.createElement("textarea");
          ta.value = str;
          ta.style.cssText = "position:fixed;left:-9999px";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) {}
        done();
      });
    } else {
      try {
        var ta2 = document.createElement("textarea");
        ta2.value = str;
        ta2.style.cssText = "position:fixed;left:-9999px";
        document.body.appendChild(ta2);
        ta2.select();
        document.execCommand("copy");
        document.body.removeChild(ta2);
      } catch (e) {
        
      }
      done();
    }
  }

  /* Shared Blob URL cache so Open URL and URL Copy always have the exact same URL */
  var vgBlobUrlCache = {};
  function getOrCreateGatewayBlobUrl(code) {
    if (!code || !String(code).trim()) return "";
    if (vgBlobUrlCache[code]) return vgBlobUrlCache[code];
    try {
      var blob = new Blob([code], { type: "text/html;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      vgBlobUrlCache[code] = url;
      return url;
    } catch (e) {
      return "";
    }
  }
  window.vgGetGatewayBlobUrl = getOrCreateGatewayBlobUrl;

  /* URL Copy → copies a clean short share link for the Access Gateway */
  window.copyHistoryUrl = function (index) {
    var code = getCodeByIndex(index);
    if (!code || !code.trim()) {
      window.vgShowToast("No Access Gateway code found!", "err");
      return;
    }
    var shortUrl = (typeof window.buildDomainPreviewUrl === "function")
      ? window.buildDomainPreviewUrl(code)
      : "";
    if (!shortUrl) {
      window.vgShowToast("Could not create Access Gateway URL!", "err");
      return;
    }
    copyText(shortUrl, "Access Gateway URL copied!");
  };

  /* Share → Native mobile share sheet with intro + main site + Access Gateway preview link */
  window.openHistoryUrl = function (index) {
    var code = getCodeByIndex(index);
    if (!code || !code.trim()) {
      window.vgShowToast("No Access Gateway code found!", "err");
      return;
    }
    storeGateway(code);
    if (typeof window.vgShareGatewayItem === "function") {
      window.vgShareGatewayItem(code, "Israr Tool Zone Verification Gateway");
      return;
    }
    var url = getOrCreateGatewayBlobUrl(code);
    if (url) {
      try {
        var a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
      } catch (e) {}
    }
    try {
      var w = window.open("about:blank", "_blank");
      if (w) {
        w.document.open();
        w.document.write(code);
        w.document.close();
      }
    } catch (e2) {}
  };

  // Re-apply in case Index.js redefines later
  setTimeout(function () {
    window.copyHistoryUrl = window.copyHistoryUrl;
    window.openHistoryUrl = window.openHistoryUrl;
  }, 0);
  [300, 800, 2000, 4000].forEach(function (ms) {
    setTimeout(function () {
      // re-bind same functions (prevent Index.js from winning if it reloads)
      var c = window.copyHistoryUrl;
      var o = window.openHistoryUrl;
      window.copyHistoryUrl = c;
      window.openHistoryUrl = o;
    }, ms);
  });
})();

/* ===== Inline Script Block 3 ===== */
(function() {
  var FALLBACK_KEY = "vg_gateway_history_v1";
  var MAX_ITEMS = 200;
  var isEnhancing = false;
  var currentPreviewCode = "";
  var silentClipCapture = null;

  /* Intercept clipboard writes ONLY during silent internal code extraction */
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      var origWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
      navigator.clipboard.writeText = function(txt) {
        if (silentClipCapture !== null) {
          silentClipCapture = String(txt || "");
          return Promise.resolve();
        }
        return origWriteText(txt);
      };
    }
  } catch (e) {}

  function countWords(text) {
    if (!text) return 0;
    var cleaned = String(text).replace(/<[^>]*>/g, " ").trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }

  function countChars(text) {
    return text ? String(text).length : 0;
  }

  function isPasteLinkProCode(str) {
    if (!str) return false;
    var s = String(str);
    return s.indexOf("PASTE LINK PRO") !== -1 || s.indexOf("URL Banayein") !== -1;
  }

  function extractHtmlFromObject(obj) {
    if (!obj || typeof obj !== "object") return "";
    var priorityKeys = ["code", "html", "htmlCode", "generatedCode", "gatewayCode", "content", "output", "pageCode", "template"];
    for (var i = 0; i < priorityKeys.length; i++) {
      var k = priorityKeys[i];
      if (typeof obj[k] === "string" && obj[k].trim().length > 40) {
        if (!isPasteLinkProCode(obj[k])) return obj[k];
      }
    }
    var keys = Object.keys(obj);
    for (var j = 0; j < keys.length; j++) {
      var val = obj[keys[j]];
      if (typeof val === "string" && val.trim().length > 80) {
        if ((val.indexOf("<") !== -1 && val.indexOf(">") !== -1) && !isPasteLinkProCode(val)) {
          return val;
        }
      }
    }
    return "";
  }

  /* Detect ONLY Verification Gateway history array in localStorage (ignore Paste Link Pro & unrelated keys) */
  function findHistoryStore() {
    var candidates = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === "bst_theme_idx_v2" || k === "bst_dark_mode") continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.charAt(0) !== "[") continue;
        if (isPasteLinkProCode(raw)) continue;
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && parsed[0] !== null) {
          var sampleCode = extractHtmlFromObject(parsed[0]);
          if (sampleCode) {
            var score = 0;
            var lk = k.toLowerCase();
            if (lk.indexOf("gateway") !== -1 || lk.indexOf("vg") !== -1 || lk.indexOf("verify") !== -1 || lk.indexOf("locker") !== -1) score += 10;
            if (k !== FALLBACK_KEY) score += 5;
            if (sampleCode.indexOf("wrapper") !== -1 || sampleCode.indexOf("verify") !== -1 || sampleCode.indexOf("Unlock") !== -1) score += 5;
            candidates.push({ key: k, list: parsed, score: score });
          }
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

  /* Silently extract code via card's own Code Copy button if not yet cached on DOM */
  function extractCodeViaCardCopyButton(card) {
    if (!card) return "";
    if (card.dataset.vgCachedCode && !isPasteLinkProCode(card.dataset.vgCachedCode)) {
      return card.dataset.vgCachedCode;
    }
    var btns = card.querySelectorAll("button");
    var copyBtn = null;
    for (var i = 0; i < btns.length; i++) {
      var txt = (btns[i].textContent || "").trim().toLowerCase();
      if (txt.indexOf("code copy") !== -1) {
        copyBtn = btns[i];
        break;
      }
    }
    if (!copyBtn) return "";

    var origExec = document.execCommand;
    silentClipCapture = "";
    try {
      document.execCommand = function(cmd) {
        if (String(cmd).toLowerCase() === "copy") {
          var active = document.activeElement;
          if (active && typeof active.value === "string") {
            silentClipCapture = active.value;
          }
          return true;
        }
        return origExec.apply(document, arguments);
      };
      copyBtn.click();
    } catch (e) {
    } finally {
      document.execCommand = origExec;
    }

    var captured = silentClipCapture || "";
    silentClipCapture = null;
    if (captured && !isPasteLinkProCode(captured)) {
      card.dataset.vgCachedCode = captured;
      return captured;
    }
    return "";
  }

  function getItemCode(item, cardIndex, cardEl) {
    if (cardEl && cardEl.dataset.vgCachedCode && !isPasteLinkProCode(cardEl.dataset.vgCachedCode)) {
      return cardEl.dataset.vgCachedCode;
    }
    if (item) {
      var c = extractHtmlFromObject(item);
      if (c && c.trim() && !isPasteLinkProCode(c)) {
        if (cardEl) cardEl.dataset.vgCachedCode = c;
        return c;
      }
    }
    if (cardEl) {
      var viaBtn = extractCodeViaCardCopyButton(cardEl);
      if (viaBtn && viaBtn.trim()) return viaBtn;
    }
    if (cardIndex === 0) {
      var ta = document.getElementById("generatedCode");
      if (ta && ta.value && ta.value.trim() && !isPasteLinkProCode(ta.value)) {
        if (cardEl) cardEl.dataset.vgCachedCode = ta.value;
        return ta.value;
      }
    }
    return "";
  }

  function encodeCodeForDomainUrl(code) {
    try {
      var bytes = new TextEncoder().encode(String(code || ""));
      var bin = "";
      for (var i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
      }
      return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) {
      return "";
    }
  }

  function decodeCodeFromDomainUrl(hashStr) {
    try {
      var h = String(hashStr || "");
      var idxS = h.indexOf("#gws=");
      if (idxS !== -1) {
        var sid = h.slice(idxS + 5).split("&")[0].split("#")[0];
        var fromShare = (typeof loadGatewayShare === "function") ? loadGatewayShare(sid) : "";
        if (fromShare) return fromShare;
        return "";
      }
      var idx = h.indexOf("#gw=");
      if (idx === -1) return "";
      var enc = h.slice(idx + 4).split("&")[0];
      if (!enc) return "";
      if (enc.length < 80 && /^[A-Za-z0-9_-]+$/.test(enc)) {
        var fromShare2 = (typeof loadGatewayShare === "function") ? loadGatewayShare(enc) : "";
        if (fromShare2) return fromShare2;
      }
      var b64 = enc.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      return new TextDecoder().decode(bytes);
    } catch (e) {
      return "";
    }
  }

  /* Save full Access Gateway HTML under a short id so URL stays small (mobile-safe) */
  function saveGatewayShare(code) {
    if (!code || !String(code).trim()) return "";
    var id = "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    var payload = String(code);

    function writeTo(store) {
      if (!store) return false;
      try {
        store.setItem("vg_share_" + id, payload);
        store.setItem("vg_last_opened_gw_html", payload);
        store.setItem("vg_last_share_id", id);
        var indexKey = "vg_share_index_v1";
        var idxList = [];
        try { idxList = JSON.parse(store.getItem(indexKey) || "[]"); } catch (e) { idxList = []; }
        if (!Array.isArray(idxList)) idxList = [];
        idxList.unshift(id);
        while (idxList.length > 25) {
          var old = idxList.pop();
          try { store.removeItem("vg_share_" + old); } catch (e) {}
        }
        store.setItem(indexKey, JSON.stringify(idxList));
        return true;
      } catch (e) {
        // Quota exceeded — purge old shares and retry once
        try {
          var idxList2 = [];
          try { idxList2 = JSON.parse(store.getItem("vg_share_index_v1") || "[]"); } catch (e2) { idxList2 = []; }
          if (!Array.isArray(idxList2)) idxList2 = [];
          while (idxList2.length > 5) {
            var o = idxList2.pop();
            try { store.removeItem("vg_share_" + o); } catch (e3) {}
          }
          store.setItem("vg_share_index_v1", JSON.stringify(idxList2));
          store.setItem("vg_share_" + id, payload);
          store.setItem("vg_last_opened_gw_html", payload);
          store.setItem("vg_last_share_id", id);
          return true;
        } catch (e4) {
          return false;
        }
      }
    }

    var okLs = writeTo(window.localStorage);
    var okSs = false;
    try { okSs = writeTo(window.sessionStorage); } catch (e) {}
    if (okLs || okSs) return id;
    return "";
  }

  function loadGatewayShare(sid) {
    if (!sid) return "";
    var keys = ["vg_share_" + sid];
    var stores = [];
    try { stores.push(window.localStorage); } catch (e) {}
    try { stores.push(window.sessionStorage); } catch (e) {}
    for (var s = 0; s < stores.length; s++) {
      try {
        var v = stores[s].getItem("vg_share_" + sid);
        if (v && v.trim()) return v;
      } catch (e) {}
    }
    // Fallback: last opened gateway on this device
    for (var s2 = 0; s2 < stores.length; s2++) {
      try {
        var lastId = stores[s2].getItem("vg_last_share_id");
        if (lastId && lastId === sid) {
          var last = stores[s2].getItem("vg_last_opened_gw_html");
          if (last && last.trim()) return last;
        }
      } catch (e) {}
    }
    for (var s3 = 0; s3 < stores.length; s3++) {
      try {
        var last2 = stores[s3].getItem("vg_last_opened_gw_html");
        if (last2 && last2.trim()) return last2;
      } catch (e) {}
    }
    return "";
  }


  function extractCompactGatewayConfigFromHtml(htmlStr) {
    try {
      var doc = new DOMParser().parseFromString(String(htmlStr || ""), "text/html");
      var steps = [];
      var stepEls = doc.querySelectorAll(".step");
      var timerSec = 10;
      var hasCaptcha = false;
      var password = "";
      var unlockType = "key";
      var secretVal = "";

      // Extract from inline scripts inside generated gateway HTML
      var scripts = doc.querySelectorAll("script");
      var fullScript = "";
      for (var s = 0; s < scripts.length; s++) {
        fullScript += "\n" + (scripts[s].textContent || "");
      }

      var mTimer = fullScript.match(/(?:timer|countdown|seconds|waitTime|requiredSeconds)\s*[:=]\s*(\d+)/i);
      if (mTimer) timerSec = parseInt(mTimer[1], 10) || 10;

      var mPw = fullScript.match(/(?:correctPassword|password|requiredPassword|pass)\s*[:=]\s*["']([^"']+)["']/i);
      if (mPw) password = mPw[1];

      var mKey = fullScript.match(/(?:accessKey|secretKey|finalKey|unlockKey|targetValue|destinationValue)\s*[:=]\s*["']([^"']+)["']/i);
      if (mKey) secretVal = mKey[1];

      var mUrl = fullScript.match(/(?:redirectUrl|targetUrl|finalUrl|destinationUrl|unlockUrl)\s*[:=]\s*["']([^"']+)["']/i);
      if (mUrl && mUrl[1]) {
        unlockType = "url";
        secretVal = mUrl[1];
      }

      // Extract steps from DOM or script
      var urlMatches = [];
      var reStepObj = /\{\s*(?:name|label|title)\s*:\s*["']([^"']+)["']\s*,\s*url\s*:\s*["']([^"']+)["']/gi;
      var sm;
      while ((sm = reStepObj.exec(fullScript)) !== null) {
        urlMatches.push({ l: sm[1], u: sm[2] });
      }

      if (urlMatches.length > 0) {
        steps = urlMatches;
      } else {
        for (var i = 0; i < stepEls.length; i++) {
          var stEl = stepEls[i];
          var h2 = stEl.querySelector("h2");
          var title = h2 ? h2.textContent.trim() : "";
          var low = title.toLowerCase();
          if (low.indexOf("captcha") !== -1) {
            hasCaptcha = true;
            continue;
          }
          if (low.indexOf("password") !== -1) {
            continue;
          }
          var a = stEl.querySelector("a[href]");
          var btn = stEl.querySelector("button[onclick]");
          var u = "";
          if (a) u = a.getAttribute("href") || "";
          else if (btn) {
            var oc = btn.getAttribute("onclick") || "";
            var mu = oc.match(/https?:\/\/[^'"\s)]+/);
            if (mu) u = mu[0];
          }
          if (u) steps.push({ l: title || "Action", u: u });
        }
      }

      if (!hasCaptcha && (fullScript.indexOf("captcha") !== -1 || doc.body.textContent.toLowerCase().indexOf("captcha") !== -1)) {
        hasCaptcha = true;
      }

      // Fallback to live inputs if generated HTML matched current inputs
      if (steps.length === 0) {
        var cards = document.querySelectorAll("#dynamicSocialList .url-card");
        for (var c = 0; c < cards.length; c++) {
          var tag = cards[c].querySelector(".platform-tag span");
          var inp = cards[c].querySelector("input");
          if (inp && inp.value.trim()) {
            steps.push({ l: tag ? tag.textContent.trim() : "Action", u: inp.value.trim() });
          }
        }
      }
      if (!secretVal) {
        var ak = document.getElementById("customAccessKey");
        if (ak && ak.value.trim()) secretVal = ak.value.trim();
        var urlBtn = document.getElementById("unlockTypeUrlBtn");
        if (urlBtn && urlBtn.classList.contains("active")) unlockType = "url";
      }
      if (!password) {
        var pwt = document.getElementById("enablePasswordToggle");
        var pwi = document.getElementById("verificationPassword");
        if (pwt && pwt.checked && pwi && pwi.value.trim()) password = pwi.value.trim();
      }

      if (steps.length === 0 && !secretVal) return null;
      return {
        s: steps,
        t: timerSec,
        c: hasCaptcha ? 1 : 0,
        p: password,
        u: unlockType,
        k: secretVal
      };
    } catch (e) {
      return null;
    }
  }

  function getHostedPageBaseUrl() {
    var FORCED_HOST_FALLBACK = "https://isrartoolzone.blogspot.com";

    function isBlockedUrl(u) {
      if (!u || typeof u !== "string" || u.indexOf("http") !== 0) return true;
      var l = u.toLowerCase();
      if (l.indexOf("pikitemplates") !== -1) return true;
      if (l.indexOf("blogger.com/blog/post/preview") !== -1 || l.indexOf("draft.blogger.com") !== -1) return true;
      if (l.indexOf("srcdoc") !== -1) return true;
      return false;
    }

    function cleanUrl(u) {
      if (!u || u.indexOf("http") !== 0) return "";
      return u.split("#")[0].split("?")[0];
    }

    var candidates = [];
    try {
      if (window.parent && window.parent.__VG_EXACT_PAGE_URL__) {
        candidates.push(window.parent.__VG_EXACT_PAGE_URL__);
      }
    } catch (e) {}
    try {
      if (window.top && window.top.location && window.top.location.href) {
        candidates.push(window.top.location.href);
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window && window.parent.location && window.parent.location.href) {
        candidates.push(window.parent.location.href);
      }
    } catch (e) {}
    try {
      if (window.parent && window.parent.document) {
        var can = window.parent.document.querySelector('link[rel="canonical"]');
        if (can && can.href) candidates.push(can.href);
        var og = window.parent.document.querySelector('meta[property="og:url"]');
        if (og && og.content) candidates.push(og.content);
        var pLink = window.parent.document.querySelector('.post-title a, h1.post-title a, h2.post-title a, .entry-title a, a[href*="verification-gateway"]');
        if (pLink && pLink.href) candidates.push(pLink.href);
      }
    } catch (e) {}
    try {
      if (document.referrer) candidates.push(document.referrer);
    } catch (e) {}
    try {
      var savedSelfUrl = localStorage.getItem("vg_tool_exact_page_url");
      if (savedSelfUrl) candidates.push(savedSelfUrl);
    } catch (e) {}

    for (var i = 0; i < candidates.length; i++) {
      var u = candidates[i];
      if (isBlockedUrl(u)) continue;
      try {
        var parsed = new URL(u);
        var host = (parsed.hostname || "").toLowerCase();
        if ((host.indexOf("isrartoolzone") !== -1 || host.indexOf("blogspot.com") !== -1 || host.indexOf("technoisrar") !== -1) && parsed.pathname && parsed.pathname.length > 1) {
          var cleaned = cleanUrl(u);
          try { localStorage.setItem("vg_tool_exact_page_url", cleaned); } catch (e2) {}
          return cleaned;
        }
      } catch (e) {}
    }

    for (var j = 0; j < candidates.length; j++) {
      var u2 = candidates[j];
      if (isBlockedUrl(u2)) continue;
      try {
        var parsed2 = new URL(u2);
        if (parsed2.pathname && parsed2.pathname.length > 1) {
          var cleaned2 = cleanUrl(u2);
          try { localStorage.setItem("vg_tool_exact_page_url", cleaned2); } catch (e3) {}
          return cleaned2;
        }
      } catch (e) {}
    }

    return FORCED_HOST_FALLBACK;
  }

  function buildDomainPreviewUrl(code) {
    if (!code || !String(code).trim()) return "";
    var baseUrl = getHostedPageBaseUrl() || "https://isrartoolzone.blogspot.com";
    saveGatewayShare(code);
    var compactCfg = extractCompactGatewayConfigFromHtml(code);
    if (compactCfg) {
      try {
        var jsonStr = JSON.stringify(compactCfg);
        var encoded = encodeURIComponent(btoa(encodeURIComponent(jsonStr)));
        return baseUrl + "?gateway=" + encoded;
      } catch (e) {}
    }
    var sid = saveGatewayShare(code);
    if (sid) {
      return baseUrl + "?gws=" + sid;
    }
    return baseUrl + "?vgopen=1";
  }

  function copyTextToClipboard(text, successMsg) {
    if (!text) return;
    function notify() {
      var m = document.getElementById("message");
      if (m && successMsg) {
        m.textContent = successMsg;
        setTimeout(function() { if (m.textContent === successMsg) m.textContent = ""; }, 2200);
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(notify).catch(function() {
        legacyCopyStr(text, notify);
      });
    } else {
      legacyCopyStr(text, notify);
    }
  }

  function legacyCopyStr(text, cb) {
    var aux = document.createElement("textarea");
    aux.value = text;
    aux.style.position = "fixed";
    aux.style.left = "-9999px";
    document.body.appendChild(aux);
    aux.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(aux);
    if (cb) cb();
  }

  function openTargetInNewBrowserTab(targetUrl) {
    if (!targetUrl) return false;
    // Prefer anchor click (works better on mobile / popup blockers)
    try {
      var a = document.createElement("a");
      a.href = targetUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return true;
    } catch (e) {}
    try {
      var w = window.open(targetUrl, "_blank", "noopener,noreferrer");
      if (w) return true;
    } catch (e) {}
    return false;
  }

  function makeSafePreviewCode(rawCode) {
    if (!rawCode) return "";
    var code = String(rawCode);
    code = code.replace(/(?:window\.)?location\.href\s*=\s*([^;\n}]+)/g, 'window.open($1, "_blank", "noopener,noreferrer")');
    code = code.replace(/(?:window\.)?location\.(?:assign|replace)\s*\(/g, 'window.open(');
    if (code.indexOf("<head>") !== -1 && code.indexOf("<base ") === -1) {
      code = code.replace("<head>", '<head><base target="_blank">');
    }
    if (code.indexOf("vg-safe-target-guard") === -1) {
      var guard = '<script id="vg-safe-target-guard">(function(){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a){var h=a.getAttribute("href")||"";if(h&&h.charAt(0)!=="#"){a.setAttribute("target","_blank");a.setAttribute("rel","noopener noreferrer");}}},true);var origOpen=window.open;window.open=function(u,t,f){return origOpen?origOpen.call(window,u,"_blank",f||"noopener,noreferrer"):null;};})();<\/script>';
      code = code.indexOf("</body>") !== -1 ? code.replace("</body>", guard + "</body>") : (code + guard);
    }
    return code;
  }

  function copyGatewayDomainUrl(code) {
    if (!code || !String(code).trim() || isPasteLinkProCode(code)) {
      var ta = document.getElementById("generatedCode");
      code = (ta && !isPasteLinkProCode(ta.value)) ? ta.value : "";
    }

    if (!code || !String(code).trim()) {
      window.vgShowToast("Access Gateway code not found!", "err");
      return;
    }

    var previewHtml = makeSafePreviewCode(code);
    var shortUrl = buildDomainPreviewUrl(previewHtml);

    if (shortUrl) {
      copyTextToClipboard(shortUrl, "Access Gateway URL Copied Successfully!");
      return;
    }

    var m2 = document.getElementById("message");
    if (m2) {
      m2.textContent = "Could not build Access Gateway URL!";
      setTimeout(function() { if (m2.textContent === "Could not build Access Gateway URL!") m2.textContent = ""; }, 2200);
    }
  }

  function buildStandalonePreviewHtml(rawCode) {
    var safeHtml = makeSafePreviewCode(rawCode);
    var backBtnHtml = '<button type="button" onclick="try{if(window.parent&&window.parent!==window){window.parent.location.hash=\'\';}else{window.close();}}catch(e){window.close();}" style="position:fixed;top:10px;left:10px;z-index:2147483647;height:32px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,255,255,0.35);background:rgba(15,23,42,0.78);color:#fff;font-family:Arial,sans-serif;font-size:11.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;box-shadow:0 2px 10px rgba(0,0,0,0.4);">&#8592; Back</button>';
    if (safeHtml.indexOf("</body>") !== -1) {
      return safeHtml.replace("</body>", backBtnHtml + "</body>");
    }
    return safeHtml + backBtnHtml;
  }


  /* Build ~50-word website intro + Main Website Link + Access Gateway Preview Link and trigger native mobile share */
  window.vgShareGatewayItem = function(code, titleText) {
    if (!code || !String(code).trim() || isPasteLinkProCode(code)) {
      var ta = document.getElementById("generatedCode");
      code = (ta && !isPasteLinkProCode(ta.value)) ? ta.value : "";
    }
    if (!code || !String(code).trim()) {
      window.vgShowToast("No Access Gateway code found!", "err");
      return;
    }

    var safeHtml = makeSafePreviewCode(code);
    try { localStorage.setItem("vg_last_opened_gw_html", safeHtml); } catch (e) {}
    try { localStorage.setItem("vg_share_preview", safeHtml); } catch (e) {}
    try { sessionStorage.setItem("vg_last_opened_gw_html", safeHtml); } catch (e) {}
    try { sessionStorage.setItem("vg_share_preview", safeHtml); } catch (e) {}

    var mainWebsiteUrl = getHostedPageBaseUrl() || "https://isrartoolzone.blogspot.com";
    var previewUrl = buildDomainPreviewUrl(safeHtml);
    if (!previewUrl || previewUrl.charAt(0) === "#") {
      var sid = saveGatewayShare(safeHtml);
      previewUrl = sid ? (mainWebsiteUrl + "#gws=" + sid) : (mainWebsiteUrl + "#vgopen=1");
    }

    var intro50Words = "Israr Tool Zone Verification Gateway is a free online link locker tool that helps creators protect VIP links, files, and social profiles with multi-step verification, custom timers, password security, and math captcha. Genuine visitors unlock your final key or destination URL smoothly on mobile and desktop without external server storage.";

    var shareTitle = (titleText && String(titleText).trim()) ? String(titleText).trim() : "Israr Tool Zone Verification Gateway";
    var shareText =
      intro50Words + "\n\n" +
      "Main Website:\n" + mainWebsiteUrl + "\n\n" +
      "Access Gateway Preview:\n" + previewUrl;

    if (navigator.share) {
      navigator.share({
        title: shareTitle,
        text: shareText
      }).catch(function(err) {
        if (err && err.name === "AbortError") return;
        copyTextToClipboard(shareText, "Share details copied to clipboard!");
      });
    } else {
      copyTextToClipboard(shareText, "Share details copied to clipboard!");
    }
  };

  /* Open Access Gateway page in NEW browser tab (exact same Blob URL as URL Copy) */
  function openGatewayBrowserPreview(code) {
    if (!code || !String(code).trim() || isPasteLinkProCode(code)) {
      var ta = document.getElementById("generatedCode");
      code = (ta && !isPasteLinkProCode(ta.value)) ? ta.value : "";
    }
    if (!code || !String(code).trim()) {
      var m0 = document.getElementById("message");
      if (m0) {
        m0.textContent = "Please generate code first!";
        setTimeout(function() { if (m0.textContent === "Please generate code first!") m0.textContent = ""; }, 2200);
      }
      return;
    }
    currentPreviewCode = code;

    try { localStorage.setItem("vg_last_opened_gw_html", code); } catch (e) {}
    try { localStorage.setItem("vg_share_preview", code); } catch (e) {}
    try { sessionStorage.setItem("vg_last_opened_gw_html", code); } catch (e) {}
    try { sessionStorage.setItem("vg_share_preview", code); } catch (e) {}

    var previewHtml = makeSafePreviewCode(code);
    var blobUrl = (typeof window.vgGetGatewayBlobUrl === "function")
      ? window.vgGetGatewayBlobUrl(previewHtml)
      : "";

    if (!blobUrl) {
      try {
        var blob = new Blob([previewHtml], { type: "text/html;charset=utf-8" });
        blobUrl = URL.createObjectURL(blob);
      } catch (e) {}
    }

    if (blobUrl && openTargetInNewBrowserTab(blobUrl)) {
      return;
    }

    try {
      var w = window.open("about:blank", "_blank");
      if (w) {
        w.document.open();
        w.document.write(previewHtml);
        w.document.close();
        return;
      }
    } catch (e) {}

    if (typeof window.vgOpenFullPreviewWithCode === "function") {
      window.vgOpenFullPreviewWithCode(code);
    }
  }

  /* Direct iframe check if hosted standalone without outer wrapper */
  (function checkDirectHashPreview() {
    try {
      var rawHash = window.location.hash || "";
      if (rawHash.indexOf("#gws=") !== -1 || rawHash.indexOf("#gw=") !== -1) {
        var decoded = decodeCodeFromDomainUrl(rawHash);
        if (decoded && decoded.trim()) {
          document.open();
          document.write(makeSafePreviewCode(decoded));
          document.close();
        }
      }
    } catch (e) {}
  })();

  function highlightTextInNode(rootEl, query) {
    if (!rootEl) return;
    var oldMarks = rootEl.querySelectorAll("mark.vg-search-hl");
    for (var m = 0; m < oldMarks.length; m++) {
      var mk = oldMarks[m];
      var parent = mk.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(mk.textContent), mk);
        parent.normalize();
      }
    }
    if (!query) return;

    var lowerQ = query.toLowerCase();
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var p = node.parentElement;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.tagName;
        if (tag === "BUTTON" || tag === "SCRIPT" || tag === "STYLE" || tag === "MARK" || tag === "INPUT") {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);

    for (var i = 0; i < nodes.length; i++) {
      var textNode = nodes[i];
      var text = textNode.nodeValue;
      var lowerText = text.toLowerCase();
      var idx = lowerText.indexOf(lowerQ);
      if (idx === -1) continue;

      var frag = document.createDocumentFragment();
      var lastIdx = 0;
      while (idx !== -1) {
        if (idx > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, idx)));
        }
        var mark = document.createElement("mark");
        mark.className = "vg-search-hl";
        mark.textContent = text.slice(idx, idx + query.length);
        frag.appendChild(mark);
        lastIdx = idx + query.length;
        idx = lowerText.indexOf(lowerQ, lastIdx);
      }
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      if (textNode.parentNode) {
        textNode.parentNode.replaceChild(frag, textNode);
      }
    }
  }

  function enhanceHistoryCards() {
    if (isEnhancing) return;
    var box = document.getElementById("historyListBox");
    if (!box) return;

    isEnhancing = true;
    try {
      var store = findHistoryStore();
      var list = store.list || [];
      var qInput = document.getElementById("vgHistorySearchInput");
      var query = qInput ? qInput.value.trim() : "";
      var lowerQ = query.toLowerCase();

      var cards = Array.prototype.slice.call(box.children).filter(function(el) {
        return el.tagName === "DIV" && !el.classList.contains("vg-empty-msg");
      });

      var visibleCount = 0;

      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        card.classList.add("history-item-card");

        var itemData = list[i] || null;
        var itemCode = getItemCode(itemData, i, card);
        var words = itemCode ? countWords(itemCode) : (itemData && itemData.wordsCount ? itemData.wordsCount : 0);
        var chars = itemCode ? countChars(itemCode) : 0;

        var wcLine = card.querySelector(".vg-history-word-line");
        if (!wcLine) {
          wcLine = document.createElement("div");
          wcLine.className = "vg-history-word-line";
          var btnRow = card.querySelector(".history-item-buttons") || (card.querySelector("button") ? card.querySelector("button").parentElement : null);
          if (btnRow && btnRow !== card && btnRow.parentElement === card) {
            card.insertBefore(wcLine, btnRow);
          } else {
            card.appendChild(wcLine);
          }
        }
        wcLine.innerHTML = '<span>Code Words: <span class="vg-wc-badge">' + words + '</span></span>' +
                           '<span>Chars: <span class="vg-wc-badge">' + chars + '</span></span>';

        var btns = card.querySelectorAll("button");
        for (var b = 0; b < btns.length; b++) {
          var btn = btns[b];
          var label = (btn.textContent || "").trim().toLowerCase();
          if (label.indexOf("url copy") !== -1) {
            if (!btn.dataset.vgUrlCopyHooked) {
              btn.dataset.vgUrlCopyHooked = "1";
              (function(capturedCard, capturedIndex) {
                btn.addEventListener("click", function(ev) {
                  ev.preventDefault();
                  ev.stopImmediatePropagation();
                  var freshStore = findHistoryStore();
                  var freshCode = getItemCode(freshStore.list[capturedIndex], capturedIndex, capturedCard);
                  copyGatewayDomainUrl(freshCode);
                }, true);
              })(card, i);
            }
          } else if (label.indexOf("open url") !== -1 || label === "browse" || label === "share") {
            btn.classList.add("vg-open-url-btn");
            if (label !== "share") {
              btn.innerHTML = '<i class="fas fa-share-nodes"></i> Share';
            }
            if (!btn.dataset.vgOpenHooked) {
              btn.dataset.vgOpenHooked = "1";
              (function(capturedCard, capturedIndex) {
                btn.addEventListener("click", function(ev) {
                  ev.preventDefault();
                  ev.stopImmediatePropagation();
                  var freshStore = findHistoryStore();
                  var itemObj = freshStore.list[capturedIndex];
                  var freshCode = getItemCode(itemObj, capturedIndex, capturedCard);
                  var itemTitle = (itemObj && itemObj.title) ? itemObj.title : "Israr Tool Zone Verification Gateway";
                  window.vgShareGatewayItem(freshCode, itemTitle);
                }, true);
              })(card, i);
            }
          }
        }

        var cardText = (card.textContent || "").toLowerCase();
        var codeText = itemCode ? itemCode.toLowerCase() : "";
        var isMatch = !lowerQ || cardText.indexOf(lowerQ) !== -1 || codeText.indexOf(lowerQ) !== -1;

        if (isMatch) {
          card.style.display = "flex";
          visibleCount++;
          highlightTextInNode(card, query);
        } else {
          card.style.display = "none";
        }
      }

      var emptyMsg = box.querySelector(".vg-empty-msg");
      if (cards.length > 0 && visibleCount === 0) {
        if (!emptyMsg) {
          emptyMsg = document.createElement("div");
          emptyMsg.className = "vg-empty-msg";
          emptyMsg.style.cssText = "font-size:11.5px;color:var(--muted);padding:10px 4px;text-align:center;";
          emptyMsg.textContent = "No matching history found";
          box.appendChild(emptyMsg);
        }
        emptyMsg.style.display = "block";
      } else if (emptyMsg) {
        emptyMsg.style.display = "none";
      }
    } finally {
      isEnhancing = false;
    }
  }

  function renderFallbackIfEmpty() {
    var box = document.getElementById("historyListBox");
    if (!box) return;
    var existingCards = Array.prototype.slice.call(box.children).filter(function(el) {
      return el.tagName === "DIV" && !el.classList.contains("vg-empty-msg");
    });
    if (existingCards.length > 0) return;

    var list = [];
    try {
      list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      if (!Array.isArray(list)) list = [];
    } catch (e) { list = []; }

    if (!list.length) return;

    var out = "";
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var num = list.length - i;
      var title = it.title || "Verification Gateway";
      var time = it.time || "";
      out += '<div class="history-item-card" data-vg-fb-idx="' + i + '">' +
        '<div class="history-item-top">' +
          '<span>#' + num + ' ' + String(title).replace(/</g, "&lt;") + '</span>' +
          '<span class="vg-h-meta-date">' + String(time).replace(/</g, "&lt;") + '</span>' +
        '</div>' +
        '<div class="history-item-buttons">' +
          '<button type="button" class="h-btn" onclick="vgCopyFallbackItem(' + i + ')">Code Copy</button>' +
          '<button type="button" class="h-btn" onclick="vgCopyFallbackUrl(' + i + ')">URL Copy</button>' +
          '<button type="button" class="h-btn vg-open-url-btn" onclick="vgOpenFallbackItem(' + i + ')"><i class="fas fa-share-nodes"></i> Share</button>' +
          '<button type="button" class="h-btn del" onclick="vgDeleteFallbackItem(' + i + ')">Delete</button>' +
        '</div>' +
      '</div>';
    }
    box.innerHTML = out;
  }

  window.vgCopyFallbackItem = function(idx) {
    try {
      var list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      if (list[idx] && list[idx].code) {
        copyTextToClipboard(list[idx].code, "Code copied!");
      }
    } catch (e) {}
  };

  window.vgCopyFallbackUrl = function(idx) {
    try {
      var list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      if (list[idx] && list[idx].code) {
        copyGatewayDomainUrl(list[idx].code);
      }
    } catch (e) {}
  };

  window.vgOpenFallbackItem = function(idx) {
    try {
      var list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      if (list[idx] && list[idx].code) {
        window.vgShareGatewayItem(list[idx].code, list[idx].title || "Israr Tool Zone Verification Gateway");
      }
    } catch (e) {}
  };

  window.vgDeleteFallbackItem = function(idx) {
    try {
      var list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
      list.splice(idx, 1);
      localStorage.setItem(FALLBACK_KEY, JSON.stringify(list));
      var box = document.getElementById("historyListBox");
      if (box) box.innerHTML = "";
      renderFallbackIfEmpty();
      enhanceHistoryCards();
    } catch (e) {}
  };

  function saveFallbackOnGenerate() {
    setTimeout(function() {
      var ta = document.getElementById("generatedCode");
      var code = ta ? ta.value : "";
      if (!code || !code.trim() || isPasteLinkProCode(code)) return;
      try {
        var list = JSON.parse(localStorage.getItem(FALLBACK_KEY) || "[]");
        if (!Array.isArray(list)) list = [];
        if (list.length === 0 || list[0].code !== code) {
          var sel = document.getElementById("platformSelect");
          var platName = (sel && sel.options && sel.selectedIndex >= 0) ? sel.options[sel.selectedIndex].text + " Gateway" : "Verification Gateway";
          var d = new Date();
          list.unshift({
            id: "gw_" + Date.now(),
            title: platName,
            time: d.toLocaleString(),
            wordsCount: countWords(code),
            code: code
          });
          if (list.length > MAX_ITEMS) list = list.slice(0, MAX_ITEMS);
          localStorage.setItem(FALLBACK_KEY, JSON.stringify(list));
        }
      } catch (e) {}
      renderFallbackIfEmpty();
      enhanceHistoryCards();
    }, 180);
  }

  window.vgRenderHistory = function() {
    enhanceHistoryCards();
  };


  /* Bottom 2 Buttons under Code Box: URL Copy (matches History Box URL Copy) & New Tab (opens Access Gateway in new browser tab) */
  window.vgBottomCopyCurrentUrl = function() {
    var ta = document.getElementById("generatedCode");
    var code = (ta && !isPasteLinkProCode(ta.value)) ? ta.value : "";
    if (!code || !code.trim()) {
      var store = findHistoryStore();
      if (store.list && store.list[0]) {
        code = getItemCode(store.list[0], 0, null);
      }
    }
    if (!code || !code.trim()) {
      window.vgShowToast("Please generate code first!", "err");
      return;
    }
    copyGatewayDomainUrl(code);
  };

  window.vgBottomOpenInNewTab = function() {
    var ta = document.getElementById("generatedCode");
    var code = (ta && !isPasteLinkProCode(ta.value)) ? ta.value : "";
    if (!code || !code.trim()) {
      var store = findHistoryStore();
      if (store.list && store.list[0]) {
        code = getItemCode(store.list[0], 0, null);
      }
    }
    if (!code || !code.trim()) {
      window.vgShowToast("Please generate code first!", "err");
      return;
    }

    var previewHtml = makeSafePreviewCode(code);
    try { localStorage.setItem("vg_last_opened_gw_html", previewHtml); } catch (e) {}
    try { localStorage.setItem("vg_share_preview", previewHtml); } catch (e) {}
    try { sessionStorage.setItem("vg_last_opened_gw_html", previewHtml); } catch (e) {}
    try { sessionStorage.setItem("vg_share_preview", previewHtml); } catch (e) {}

    var targetUrl = buildDomainPreviewUrl(previewHtml);
    if (targetUrl && openTargetInNewBrowserTab(targetUrl)) {
      return;
    }

    var blobUrl = (typeof window.vgGetGatewayBlobUrl === "function")
      ? window.vgGetGatewayBlobUrl(previewHtml)
      : "";
    if (blobUrl && openTargetInNewBrowserTab(blobUrl)) {
      return;
    }

    try {
      var w = window.open("about:blank", "_blank");
      if (w) {
        w.document.open();
        w.document.write(previewHtml);
        w.document.close();
      }
    } catch (e) {}
  };

  // Expose for Index.js override + history button onclick
  window.copyGatewayDomainUrl = copyGatewayDomainUrl;
  window.openGatewayBrowserPreview = openGatewayBrowserPreview;
  window.buildDomainPreviewUrl = buildDomainPreviewUrl;
  window.saveGatewayShare = saveGatewayShare;


  window.vgClearAllHistory = function() {
    try {
      var store = findHistoryStore();
      if (store.key) localStorage.setItem(store.key, "[]");
      localStorage.setItem(FALLBACK_KEY, "[]");
    } catch (e) {}
    if (typeof window.deleteAllHistory === "function") {
      try { window.deleteAllHistory(); } catch (e) {}
    }
    var box = document.getElementById("historyListBox");
    if (box) {
      box.innerHTML = '<div class="vg-empty-msg" style="font-size:11.5px;color:var(--muted);padding:10px 4px;text-align:center;">No history found</div>';
    }
  };

  function closePreviewModal() {
    var modal = document.getElementById("vgBrowserPreviewModal");
    var frame = document.getElementById("vgBrowserPreviewFrame");
    if (modal) {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
    }
    if (frame) frame.srcdoc = "";
  }

  function initHistoryObserver() {
    var box = document.getElementById("historyListBox");
    if (!box) return;
    var observer = new MutationObserver(function() {
      if (!isEnhancing) enhanceHistoryCards();
    });
    observer.observe(box, { childList: true });
    renderFallbackIfEmpty();
    enhanceHistoryCards();

    var genBtn = document.getElementById("generateBtn");
    if (genBtn && !genBtn.dataset.vgHooked) {
      genBtn.dataset.vgHooked = "1";
      genBtn.addEventListener("click", saveFallbackOnGenerate);
    }

    var searchInput = document.getElementById("vgHistorySearchInput");
    if (searchInput && !searchInput.dataset.vgSearchHooked) {
      searchInput.dataset.vgSearchHooked = "1";
      searchInput.addEventListener("input", enhanceHistoryCards);
      searchInput.addEventListener("search", enhanceHistoryCards);
    }

    var closeModalBtn = document.getElementById("vgBpmCloseBtn");
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closePreviewModal);
    }

    var newTabModalBtn = document.getElementById("vgBpmNewTabBtn");
    if (newTabModalBtn) {
      newTabModalBtn.addEventListener("click", function() {
        if (!currentPreviewCode) return;
        var shareUrl = buildDomainPreviewUrl(currentPreviewCode);
        if (shareUrl && openTargetInNewBrowserTab(shareUrl)) return;
        try {
          var blob = new Blob([makeSafePreviewCode(currentPreviewCode)], { type: "text/html;charset=utf-8" });
          var url = URL.createObjectURL(blob);
          openTargetInNewBrowserTab(url);
        } catch (e) {}
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHistoryObserver);
  } else {
    initHistoryObserver();
  }
  setTimeout(enhanceHistoryCards, 450);
  setTimeout(enhanceHistoryCards, 1300);
})();

/* ===== Inline Script Block 4 ===== */
/* Generated Output 4-Button Controller: Code | Preview | Full Preview | Copy */
(function() {
  var fullPreviewOpen = false;

  function setActiveOutputTab(activeId) {
    ["codeTab", "previewTab", "fullPreviewTab", "copyOutputBtn"].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) {
        if (id === activeId) el.classList.add("active");
        else el.classList.remove("active");
      }
    });
  }

  function keepCodeBoxEditable() {
    var ta = document.getElementById("generatedCode");
    if (!ta) return;
    ta.removeAttribute("readonly");
    ta.readOnly = false;
  }

  window.vgShowCodeBox = function() {
    var codeView = document.getElementById("codeView");
    var previewView = document.getElementById("previewView");
    if (codeView) codeView.style.display = "block";
    if (previewView) previewView.style.display = "none";
    keepCodeBoxEditable();
    setActiveOutputTab("codeTab");
  };

  function preparePreviewHtml(rawCode) {
    if (!rawCode) return "";
    var code = String(rawCode);
    /* Prevent preview iframe from navigating itself away when action buttons use location.href / assign / replace */
    code = code.replace(/(?:window\.)?location\.href\s*=\s*([^;\n}]+)/g, 'window.open($1, "_blank", "noopener,noreferrer")');
    code = code.replace(/(?:window\.)?location\.(?:assign|replace)\s*\(/g, 'window.open(');
    if (code.indexOf("<head>") !== -1 && code.indexOf("<base ") === -1) {
      code = code.replace("<head>", '<head><base target="_blank">');
    }
    if (code.indexOf("vg-safe-target-guard") === -1) {
      var guard = '<script id="vg-safe-target-guard">(function(){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a){var h=a.getAttribute("href")||"";if(h&&h.charAt(0)!=="#"){a.setAttribute("target","_blank");a.setAttribute("rel","noopener noreferrer");}}},true);var origOpen=window.open;window.open=function(u,t,f){return origOpen?origOpen.call(window,u,"_blank",f||"noopener,noreferrer"):null;};})();<\/script>';
      code = code.indexOf("</body>") !== -1 ? code.replace("</body>", guard + "</body>") : (code + guard);
    }
    return code;
  }

  window.vgShowInlinePreview = function() {
    var ta = document.getElementById("generatedCode");
    var code = ta ? ta.value : "";
    var codeView = document.getElementById("codeView");
    var previewView = document.getElementById("previewView");
    var frame = document.getElementById("previewFrame");
    if (codeView) codeView.style.display = "none";
    if (previewView) previewView.style.display = "block";
    if (frame) {
      frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-modals");
      frame.srcdoc = code ? preparePreviewHtml(code) : "<div style='color:#fff;font-family:sans-serif;padding:20px;text-align:center;'>No code generated yet.</div>";
    }
    setActiveOutputTab("previewTab");
  };

  window.vgOpenFullPreviewWithCode = function(customCode) {
    var code = customCode;
    if (!code || !String(code).trim()) {
      var ta = document.getElementById("generatedCode");
      code = ta ? ta.value : "";
    }
    if (!code || !String(code).trim()) {
      var m = document.getElementById("message");
      if (m) {
        m.textContent = "Please generate code first!";
        setTimeout(function() { if (m.textContent === "Please generate code first!") m.textContent = ""; }, 2200);
      }
      return;
    }

    var page = document.getElementById("vgFullPreviewPage");
    var frame = document.getElementById("vgFullPreviewFrame");
    if (!page || !frame) return;

    frame.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-modals");
    frame.srcdoc = preparePreviewHtml(code);
    page.classList.add("active");
    page.setAttribute("aria-hidden", "false");
    if (!customCode) setActiveOutputTab("fullPreviewTab");

    if (!fullPreviewOpen) {
      fullPreviewOpen = true;
      try {
        history.pushState({ vgFullPreview: true }, "", "#full-preview");
      } catch (e) {}
      try {
        if (window.parent && typeof window.parent.bstPushAppTrap === "function") {
          window.parent.bstPushAppTrap();
        }
      } catch (e) {}
    }
  };

  window.vgOpenFullPreview = function() {
    window.vgOpenFullPreviewWithCode("");
  };

  window.vgCloseFullPreview = function(fromButton) {
    var page = document.getElementById("vgFullPreviewPage");
    var frame = document.getElementById("vgFullPreviewFrame");
    if (page) {
      page.classList.remove("active");
      page.setAttribute("aria-hidden", "true");
    }
    if (frame) frame.srcdoc = "";

    var wasOpen = fullPreviewOpen;
    fullPreviewOpen = false;

    /* Restore active tab based on whether inline preview or code box is visible */
    var previewView = document.getElementById("previewView");
    if (previewView && previewView.style.display === "block") {
      setActiveOutputTab("previewTab");
    } else {
      setActiveOutputTab("codeTab");
    }

    if (fromButton && wasOpen) {
      try {
        if (window.location.hash === "#full-preview") {
          history.back();
        }
      } catch (e) {}
    }
  };

  window.vgCopyGeneratedCode = function() {
    var ta = document.getElementById("generatedCode");
    var code = ta ? ta.value : "";
    var copyBtn = document.getElementById("copyOutputBtn");
    if (!code || !code.trim()) return;

    function onCopied() {
      if (copyBtn) {
        var origHtml = '<i class="fas fa-copy"></i> Copy';
        copyBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyBtn.classList.add("active");
        setTimeout(function() {
          copyBtn.innerHTML = origHtml;
          var previewView = document.getElementById("previewView");
          if (previewView && previewView.style.display === "block") {
            setActiveOutputTab("previewTab");
          } else {
            setActiveOutputTab("codeTab");
          }
        }, 1500);
      }
      var m = document.getElementById("message");
      if (m) {
        m.textContent = "Code copied to clipboard!";
        setTimeout(function() { if (m.textContent === "Code copied to clipboard!") m.textContent = ""; }, 2000);
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(onCopied).catch(function() {
        fallbackCopy(code, onCopied);
      });
    } else {
      fallbackCopy(code, onCopied);
    }
  };

  function fallbackCopy(text, cb) {
    var aux = document.createElement("textarea");
    aux.value = text;
    aux.style.position = "fixed";
    aux.style.left = "-9999px";
    document.body.appendChild(aux);
    aux.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(aux);
    if (cb) cb();
  }

  /* Handle Mobile Hardware / System Back Button */
  window.addEventListener("popstate", function() {
    if (fullPreviewOpen) {
      vgCloseFullPreview(false);
    }
  });

  window.addEventListener("message", function(e) {
    if (e && e.data && e.data.type === "bst-go-home" && fullPreviewOpen) {
      vgCloseFullPreview(false);
    }
  });

  window.bstForceHome = function() {
    if (fullPreviewOpen) {
      vgCloseFullPreview(false);
    }
  };

  /* Keep compatibility with Index.js calls */
  window.showCode = window.vgShowCodeBox;
  window.showPreview = window.vgShowInlinePreview;
  window.copyCode = window.vgCopyGeneratedCode;
  window.openTestInNewTab = window.vgOpenFullPreview;

  function initOutputEditableWatcher() {
    keepCodeBoxEditable();
    var ta = document.getElementById("generatedCode");
    if (ta) {
      var attrObs = new MutationObserver(function() {
        if (ta.hasAttribute("readonly")) keepCodeBoxEditable();
      });
      attrObs.observe(ta, { attributes: true, attributeFilter: ["readonly"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOutputEditableWatcher);
  } else {
    initOutputEditableWatcher();
  }
  setTimeout(keepCodeBoxEditable, 500);
})();

/* ===== Inline Script Block 5 ===== */
/* Neutralize Related Tools functions & keep Upper 30 Themes + Dark Mode unified across entire UI & History Box */
(function() {
  window.filterRelatedTools = function() {};
  window.setRelatedMode = function() {};
  window.showSearchSuggestions = function() {};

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

/* ===== Inline Script Block 6 ===== */
/* 1) 2-Second Circle Loader (1 to 100) + Safe Gateway Link Sandbox + Open URL in New Browser Tab */
(function() {
  var genTimer = null;

  window.vgRunGenerateWithCounter = function() {
    var btn = document.getElementById("generateBtn");
    var loader = document.getElementById("btnLoader");
    var numEl = document.getElementById("vgLoaderPercent");
    var textEl = btn ? btn.querySelector(".btn-text") : null;
    var message = document.getElementById("message");

    /* Validate BEFORE loader — no social URL / no Key → do not generate */
    var hasSocialUrl = false;
    try {
      var inputs = document.querySelectorAll("#dynamicSocialList input[data-platform-key], #dynamicSocialList input[type='url'], #dynamicSocialList input[type='text']");
      inputs.forEach(function(input) {
        if (input && String(input.value || "").trim()) hasSocialUrl = true;
      });
    } catch (e) {}
    var accessKeyEl = document.getElementById("customAccessKey");
    var accessKeyVal = accessKeyEl ? String(accessKeyEl.value || "").trim() : "";
    var enablePassword = false;
    var passwordVal = "";
    try {
      var pwToggle = document.getElementById("enablePasswordToggle");
      enablePassword = !!(pwToggle && pwToggle.checked);
      var pwInput = document.getElementById("verificationPassword");
      passwordVal = pwInput ? String(pwInput.value || "").trim() : "";
    } catch (e) {}

    if (!hasSocialUrl) {
      if (message) message.textContent = "⚠️ Please enter your URL in at least one social media link.";
      return;
    }
    if (enablePassword && !passwordVal) {
      if (message) message.textContent = "⚠️ Please enter a Verification Password or turn off the password toggle.";
      return;
    }
    if (!accessKeyVal) {
      if (message) message.textContent = "⚠️ Please enter a Secret Key or Redirect URL.";
      return;
    }
    if (message) message.textContent = "";

    if (genTimer) {
      clearInterval(genTimer);
      genTimer = null;
    }

    if (btn) btn.disabled = true;
    if (textEl) textEl.style.display = "none";
    if (loader) {
      loader.style.display = "inline-flex";
      loader.classList.add("active");
    }
    if (numEl) numEl.textContent = "1";

    var duration = 2000;
    var startTime = performance.now();

    genTimer = setInterval(function() {
      var elapsed = performance.now() - startTime;
      var pct = Math.min(100, Math.max(1, Math.floor((elapsed / duration) * 100)));
      if (numEl) numEl.textContent = String(pct);

      if (elapsed >= duration) {
        clearInterval(genTimer);
        genTimer = null;
        if (numEl) numEl.textContent = "100";

        if (typeof window.generateGateway === "function") {
          try { window.generateGateway(); } catch (e) {}
        }

        setTimeout(function() {
          sanitizeGeneratedGatewayLinks();
          if (loader) {
            loader.classList.remove("active");
            loader.style.display = "none";
          }
          if (textEl) textEl.style.display = "";
          if (btn) btn.disabled = false;
        }, 60);
      }
    }, 20);
  };

  /* Ensure generated gateway links always open in a new tab (_blank) and never replace the gateway frame itself */
  function sanitizeGeneratedGatewayLinks() {
    var ta = document.getElementById("generatedCode");
    if (!ta || !ta.value) return;
    var code = ta.value;
    if (code.indexOf("vg-safe-target-guard") === -1) {
      var guardScript = '<script id="vg-safe-target-guard">(function(){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a){var h=a.getAttribute("href")||"";if(h&&h.charAt(0)!=="#"){a.setAttribute("target","_blank");a.setAttribute("rel","noopener noreferrer");}}},true);var origOpen=window.open;window.open=function(u,t,f){return origOpen?origOpen.call(window,u,"_blank",f||"noopener"):null;};})();<\/script>';
      if (code.indexOf("</body>") !== -1) {
        code = code.replace("</body>", guardScript + "</body>");
      } else {
        code += guardScript;
      }
      ta.value = code;
    }
  }

  /* Patch iframe sandbox on previewFrame & vgFullPreviewFrame so links inside preview cannot top-navigate the preview frame */
  function hardenPreviewFrames() {
    ["previewFrame", "vgFullPreviewFrame"].forEach(function(id) {
      var fr = document.getElementById(id);
      if (fr) {
        fr.setAttribute("sandbox", "allow-scripts allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-modals");
      }
    });
  }

  /* Open generated gateway HTML directly in a real NEW BROWSER TAB when clicking Open URL */
  window.vgOpenHistoryInNewBrowserTab = function(code) {
    if (!code || !String(code).trim()) return;
    try {
      var blob = new Blob([code], { type: "text/html;charset=utf-8" });
      var blobUrl = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = blobUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function() {
        try { URL.revokeObjectURL(blobUrl); } catch (e) {}
      }, 60000);
      return;
    } catch (e) {}
    try {
      var w = window.open("", "_blank");
      if (w) {
        w.document.open();
        w.document.write(code);
        w.document.close();
      }
    } catch (e) {}
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hardenPreviewFrames);
  } else {
    hardenPreviewFrames();
  }
})();

/* ===== Inline Script Block 7 ===== */
(function(){
  var LANGS=[
    {id:"roman",name:"Roman (Hinglish)"},{id:"hi",name:"हिन्दी (Hindi)"},{id:"hi_roman",name:"Hindi Roman"},
    {id:"colloquial",name:"Aam Bolchal (Spoken)"},{id:"en",name:"English"},{id:"ur",name:"اردو (Urdu)"},
    {id:"bn",name:"বাংলা (Bengali)"},{id:"pa",name:"ਪੰਜਾਬੀ (Punjabi)"},{id:"gu",name:"ગુજરાતી (Gujarati)"},
    {id:"mr",name:"मराठी (Marathi)"},{id:"ta",name:"தமிழ் (Tamil)"},{id:"te",name:"తెలుగు (Telugu)"},
    {id:"kn",name:"ಕನ್ನಡ (Kannada)"},{id:"ml",name:"മലയാളം (Malayalam)"},{id:"or",name:"ଓଡ଼ିଆ (Odia)"},
    {id:"as",name:"অসমীয়া (Assamese)"},{id:"ne",name:"नेपाली (Nepali)"},{id:"si",name:"සිංහල (Sinhala)"},
    {id:"th",name:"ไทย (Thai)"},{id:"vi",name:"Tiếng Việt"},{id:"id",name:"Bahasa Indonesia"},
    {id:"ms",name:"Bahasa Melayu"},{id:"tl",name:"Filipino"},{id:"zh",name:"中文 (Chinese)"},
    {id:"ja",name:"日本語 (Japanese)"},{id:"ko",name:"한국어 (Korean)"},{id:"ar",name:"العربية (Arabic)"},
    {id:"fa",name:"فارسی (Persian)"},{id:"tr",name:"Türkçe"},{id:"ru",name:"Русский (Russian)"},
    {id:"de",name:"Deutsch (German)"},{id:"fr",name:"Français (French)"},{id:"es",name:"Español (Spanish)"},
    {id:"pt",name:"Português"},{id:"it",name:"Italiano"},{id:"nl",name:"Nederlands"},
    {id:"sv",name:"Svenska"},{id:"pl",name:"Polski"},{id:"tr2",name:"Türkçe"},{id:"uk",name:"Українська"},
    {id:"cs",name:"Čeština"},{id:"ro",name:"Română"},{id:"el",name:"Ελληνικά"},{id:"he",name:"עברית"},
    {id:"sw",name:"Kiswahili"},{id:"ha",name:"Hausa"},{id:"yo",name:"Yorùbá"},{id:"am",name:"አማርኛ"},
    {id:"ps",name:"پښتو"},{id:"sd",name:"سنڌي"},{id:"ks",name:"کٲشُر"},{id:"my",name:"မြန်မာ"},
    {id:"fi",name:"Suomi"},{id:"no",name:"Norsk"},{id:"da",name:"Dansk"},{id:"hu",name:"Magyar"}
  ];
  var TITLES={
    roman:"Israr Tool Zone Verification Gateway – Complete User Guide",
    hi:"इसरार टूल ज़ोन वेरिफिकेशन गेटवे – पूर्ण उपयोगकर्ता गाइड",
    hi_roman:"Israr Tool Zone Verification Gateway – Complete User Guide",
    colloquial:"Israr Tool Zone Verification Gateway – Poora Guide (Aam Bolchal)",
    en:"Israr Tool Zone Verification Gateway – Complete User Guide",
    ur:"اصرار ٹول زون ویریفیکیشن گیٹ وے – مکمل یوزر گائیڈ"
  };
  var BODIES={
    roman:"<p>Digital content share karna aaj ke creators ke liye roz ka kaam hai, lekin direct link dena hamesha safe nahi hota. Bots, spam crawlers aur casual visitors seedha resource open kar lete hain bina community join kiye. <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> ka Verification Gateway is problem ka free, browser-based solution hai. Is long guide mein aap seekhenge ki tool kaise kaam karta hai, har feature ka practical use kya hai, aur high-conversion gateway kaise design karein.</p>\n<p>Ye tool client-side HTML generate karta hai — koi server, login ya API key nahi chahiye. Generated code Blogger, WordPress Custom HTML, GitHub Pages ya kisi static host par paste karke turant live ho jata hai. Neeche har major section ko step-by-step cover kiya gaya hai taaki naya user bhi aasani se samajh sake.</p>\n\n<h3>1. Verification Gateway Kya Hai aur Kaise Kaam Karta Hai?</h3>\n<hr />\n<p>Verification Gateway ek intermediate security aur engagement page hai jo visitor aur final destination ke beech lagta hai. User pehle social steps, countdown timer, optional password aur math captcha complete karta hai, uske baad hi Secret Key ya Redirect URL unlock hoti hai. Isse aap audience engagement badhate hain aur automated bot abuse kam karte hain.</p>\n<p>Third-party link shorteners aksar intrusive pop-up ads, slow redirects aur trust issues late hain. Apna khud ka gateway aapko 100% control deta hai: steps, timer duration, password protection, math captcha aur final unlock type — sab kuch aap decide karte hain. Hamare platform ke mission aur free utilities ke baare mein padhne ke liye <a href=\"https://isrartoolzone.blogspot.com/p/about-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone About Page</a> zaroor dekhein.</p>\n<ul>\n  <li><strong>Audience growth focus:</strong> YouTube video watch, YouTube channel subscribe, Telegram channel join aur Instagram follow jaise steps se genuine users aapke official channels se judte hain. Har successful unlock ek potential long-term follower ban sakta hai, isliye steps clear aur realistic rakhna zaroori hai taaki completion rate high rahe.</li>\n  <li><strong>Bot aur spam protection:</strong> Countdown timer aur final math captcha automated scripts aur scrapers ko rokne mein madad karte hain. Sirf human visitors jo instructions follow karte hain unhi tak final resource pahunchta hai, jisse fake traffic aur server load dono control mein rehte hain.</li>\n  <li><strong>Privacy-first client-side generation:</strong> Aapke links, passwords aur secret keys aapke browser ke andar hi process hote hain. Koi external database mein aapka data store nahi hota, isliye sensitive VIP resources share karte waqt bhi poora control aapke haath mein rehta hai.</li>\n  <li><strong>Flexible unlock types (Key vs URL):</strong> Aap final output mein Secret Access Key dikha sakte hain ya direct Redirect URL set kar sakte hain. Course keys, software license keys, download links aur private group invites — sab same workflow se protect ho sakte hain.</li>\n</ul>\n<blockquote><strong>Quick tip:</strong> Gateway tab sabse effective hota hai jab social steps 1–3 tak limited hon, timer 10–30 seconds realistic ho, aur final destination clearly bata diya jaye ki unlock ke baad user ko kya milega.</blockquote>\n\n<h3>2. Apna Pehla Verification Gateway Kaise Banayein</h3>\n<hr />\n<p>Generator panel left side par saare controls deta hai aur right side par live generated code aur interactive preview dikhata hai. Sabse pehle dropdown se social platform select karke <code>+ Add Link</code> dabayein, phir har card mein valid HTTPS URL dalein. Bina kam se kam ek social URL ke generate nahi hoga — ye intentional safety check hai taaki blank page na bane.</p>\n<p>Uske baad Verification Timer choose karein, Math Captcha aur Password toggles on/off karein, aur Final Destination mein Key ya URL mode select karke value bharen. Generate button tabhi counter start karega jab URL aur Key/URL dono filled hon; empty fields par warning message dikhega aur process ruk jayega. Blogger par custom tools aur HTML widgets lagane ke tarike seekhne ke liye <a href=\"https://www.technoisrar.in/search/label/Blogger\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Blogger Tutorials</a> check kar sakte hain.</p>\n<ul>\n  <li><strong>Social links correctly add karein:</strong> Har platform card mein working public URL hi dalein. Private ya broken links se visitor error dekhega aur aapki credibility gir sakti hai. YouTube video, channel, Telegram invite, Instagram profile, Facebook page aur WhatsApp channel — sab supported hain.</li>\n  <li><strong>Timer aur security balance:</strong> Standard 10 seconds majority cases ke liye kaafi hai. Lamba timer (30–60 seconds) tab use karein jab video watch ya detailed instruction step ho. Password on rakhein to simple memorable string choose karein; captcha on rakhne se last step human verification strong ho jati hai.</li>\n  <li><strong>Key vs URL unlock mode:</strong> Key mode mein secret text unlock hota hai jise user ek click mein copy karke use karta hai. URL mode mein successful verification ke baad redirect button open hota hai. Dono modes mein field empty chhodne par generate block ho jata hai.</li>\n  <li><strong>Publish se pehle Preview test karein:</strong> Code tab, Inline Preview aur Full Preview se mobile aur desktop behavior check karein. Buttons, timer countdown aur unlock flow confirm karne ke baad hi site par paste karein taaki live users ko koi dikkat na aaye.</li>\n</ul>\n<blockquote><strong>Validation rule:</strong> Tool generate karne se pehle check karta hai — kam se kam ek social URL aur Secret Key/Redirect URL dono required hain. Agar Password toggle on hai to password field bharna bhi zaroori hai.</blockquote>\n\n<h3>3. Timer, Math Captcha aur Password Best Practices</h3>\n<hr />\n<p>Security features tabhi useful hote hain jab user experience kharab na ho. Bahut strict ya lambi settings completion rate gira deti hain; bahut soft settings bots ko pass kar deti hain. Sahi balance banana hi pro creator workflow hai.</p>\n<p>Timer duration platform aur action ke hisaab se choose karein. Short promo links ke liye 5–15 seconds, video watch ya tutorial-style gateways ke liye 20–45 seconds practical rehta hai. Creator growth aur digital tech guides ke liye aap <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a> par bhi useful articles padh sakte hain.</p>\n<ul>\n  <li><strong>Password hygiene:</strong> Confusing characters (jaise capital I vs small l, ya 0 vs O) avoid karein. Uppercase words + numbers jaise <code>VIP2026</code> ya <code>TECH99</code> clear rehte hain. Password ko apni video ya Telegram post mein clearly mention karein warna genuine users stuck ho jayenge.</li>\n  <li><strong>Captcha placement:</strong> Final step par math captcha rakhne se pehle ke social actions complete ho chuke hote hain. Isse intentional users filter hote hain aur automated bots final unlock button tak nahi pahunch paate.</li>\n  <li><strong>Multi-step clarity:</strong> Har social card ka label edit kiya ja sakta hai — short aur clear names use karein jaise “Watch Video” ya “Join Telegram Channel”. Visitor ko screen dekhte hi samajh aa jana chahiye ki agla step kya hai.</li>\n  <li><strong>Mobile testing:</strong> Zyada tar visitors Android ya iPhone browser se links open karte hain. Publish se pehle phone par Full Preview chala kar timer animation, input focus aur unlock button verify kar lein.</li>\n</ul>\n<blockquote><strong>Remember:</strong> Goal security aur conversion dono ko saath rakhna hai. Extra friction sirf wahan add karein jahan abuse ka real risk ho; baaki jagah flow smooth rakhein.</blockquote>\n\n<h3>4. History Vault, Recovery Trash Bin aur Backup System</h3>\n<hr />\n<p>Regular creators roz kai gateways banate hain. Is tool mein built-in local History Vault har successful generate ko title, date-time, code word count, character count aur full HTML code ke saath save karta hai. Top search bar se purani entries green keyword highlight ke saath turant filter ho sakti hain; All Delete se vault clean hota hai.</p>\n<p>Galti se koi entry delete hone par Recovery Trash Bin se restore karna possible hai. JSON Backup/Restore feature se aap apna poora history data kisi dusre mobile/laptop par transfer kar sakte hain ya browser cache clear karne ke baad wapas la sakte hain. Data safety aur local storage rules ke baare mein <a href=\"https://isrartoolzone.blogspot.com/p/privacy-policy-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Privacy Policy</a> par detail mein padha ja sakta hai.</p>\n<ul>\n  <li><strong>History card actions:</strong> Har saved gateway card par Code Copy, URL Copy, Share aur Delete options milte hain. Code Copy poora HTML clipboard par copy karta hai, jabki URL Copy shareable Access Gateway link banata hai.</li>\n  <li><strong>Fast search aur word count:</strong> Title ya code keywords se history search karke purane YouTube ya Telegram gateways seconds mein dhoondhein. Har card par Code Words aur Chars count dikhne se code size ka turant andaza lagta hai.</li>\n  <li><strong>Recovery Trash Bin safety:</strong> Deleted items Recovery section mein safe rehte hain jab tak aap unhe permanently delete na karein. Important VIP gateways ke liye pehle JSON backup download karein, phir list clean karein.</li>\n  <li><strong>Custom file name backup:</strong> Backup page par aap apni pasand ka file name likhkar <code>.json</code> file export kar sakte hain aur kisi bhi waqt Import JSON File button se wapas restore kar sakte hain.</li>\n</ul>\n<blockquote><strong>Data safety tip:</strong> History aapke browser ke localStorage mein save hoti hai. Browser data clear karne se pehle JSON backup download karna aapki sabse zaroori habit honi chahiye.</blockquote>\n\n<h3>5. 30 VIP Themes, Dark Mode aur Responsive Layout</h3>\n<hr />\n<p>Lamba kaam comfortable tab hota hai jab screen ke colors aankhon ko sukoon dein. Tool mein 30 VIP themes di gayi hain — Electric Indigo, Cyberpunk Neon, Emerald Matrix se lekar Default Navy Orange aur Moonlight Teal tak — aur Dark Mode toggle se aap ek click mein light aur dark interface switch kar sakte hain.</p>\n<p>Design poori tarah mobile-first aur responsive hai: chhoti screens par single-column edge-to-edge layout aur badi screens par two-column workspace. Header bar, side drawer menu, history cards aur related tools grid sab selected theme ke colors ko follow karte hain.</p>\n<ul>\n  <li><strong>30 Theme cycling:</strong> Header ke neeche Theme button dabane par agla color palette apply hota hai aur aapki choice localStorage mein save ho jati hai taaki page reload par bhi wahi theme rahe.</li>\n  <li><strong>Dark vs Light mode:</strong> Raat mein kaam karne ke liye Dark Mode aur din ki roshni mein Light Mode behtar readability deta hai. Button par On/Off status hamesha visible rehta hai.</li>\n  <li><strong>Touch-friendly controls:</strong> Saare buttons, switches, dropdowns aur inputs mobile tap targets ke hisaab se design kiye gaye hain taaki phone par typing aur navigation fast rahe.</li>\n  <li><strong>More online utilities:</strong> Is gateway ke alawa agar aapko image compressor, SEO tools ya anya browser utilities chahiye to <a href=\"https://www.technoisrar.in/search/label/Tools\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Online Tools</a> section zaroor explore karein.</li>\n</ul>\n<blockquote><strong>Design note:</strong> Theme aur Dark Mode change sirf generator tool interface par apply hota hai; aapka generated Access Gateway HTML apne clean dark VIP design ke saath independent rehta hai.</blockquote>\n\n<h3>6. Publishing, SEO Sharing aur Common Mistakes Se Bachein</h3>\n<hr />\n<p>Code generate hone ke baad aap ise Blogger ke HTML view mein ya WordPress ke Custom HTML block mein paste kar sakte hain. Agar aap standalone full-screen gateway page chahte hain to GitHub Pages ya kisi static hosting par <code>index.html</code> banakar upload kar sakte hain. Tool ke proper usage guidelines ke liye <a href=\"https://isrartoolzone.blogspot.com/p/terms-and-conditions-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Terms of Service</a> zaroor padhein.</p>\n<p>Aksar naye users kuch chhoti galtiyan karte hain: social URL field khaali chhod dena, bina <code>https://</code> ke adhoora link dalna, Password toggle on rakhkar password blank chhodna, ya publish karne se pehle Preview check na karna. Tool ka built-in validation ab in mistakes ko pehle hi rok deta hai.</p>\n<ul>\n  <li><strong>Hamesha HTTPS URLs use karein:</strong> Browser security warnings aur broken redirects se bachne ke liye har social link aur destination URL <code>https://</code> se shuru karein.</li>\n  <li><strong>Steps ko limited rakhein:</strong> Ek hi gateway mein 8–10 social links lagane se visitors beech mein hi page chhod dete hain. 1–3 high-priority steps rakhein taaki maximum log unlock tak pahunchein.</li>\n  <li><strong>Post description mein clear guide dein:</strong> Apne YouTube description ya Telegram channel mein clearly batayein ki gateway unlock karne ke baad kya milega aur agar password laga hai to password kya hai.</li>\n  <li><strong>Preview verification:</strong> Publish karne se pehle Full Preview chala kar har step aur unlock button ko mobile screen par test karna sabse acchi practice hai.</li>\n</ul>\n<blockquote><strong>Publish checklist:</strong> (1) Kam se kam 1 valid HTTPS social URL (2) Secret Key ya Redirect URL filled (3) Password toggle check (4) Full Preview test OK (5) JSON Backup saved.</blockquote>\n\n<h3>7. Frequently Asked Questions (FAQ)</h3>\n<hr />\n<p><strong>Kya Israr Tool Zone Verification Gateway bilkul free hai?</strong><br />Haan, ye tool 100% free hai. Bina kisi registration, login ya hidden charges ke aap unlimited verification gateways generate kar sakte hain.</p>\n<p><strong>Kya mere links aur passwords kisi server par save hote hain?</strong><br />Nahi. Saari processing aur history storage aapke apne browser ke andar hoti hai. Koi external server aapka private data collect nahi karta.</p>\n<p><strong>Kya generated code Blogger aur WordPress dono par chalta hai?</strong><br />Bilkul. Output pure HTML, CSS aur JavaScript mein hota hai jo Blogger post/page, WordPress Custom HTML block aur GitHub Pages par smoothly kaam karta hai.</p>\n<p><strong>Agar visitor galat password ya galat captcha dale to kya hoga?</strong><br />Gateway tab tak final Key ya Redirect URL unlock nahi karega jab tak sahi password aur sahi math answer enter na kiya jaye. Visitor dubara try kar sakta hai.</p>\n<ul>\n  <li><strong>Generate button dabane par warning kyun aati hai?</strong> Jab tak aap kam se kam ek social media URL aur final Secret Key/Redirect URL nahi bharte, tool incomplete page banne se rokne ke liye warning dikhata hai.</li>\n  <li><strong>Language dropdown ka kya kaam hai?</strong> Article ke upar diye gaye Language dropdown se aap is poori user guide ko apni pasand ki bhasha (Hinglish, Hindi, English, Urdu aur anya bhashaon) mein padh sakte hain.</li>\n  <li><strong>History box mein search kaise kaam karta hai?</strong> Search box mein koi bhi platform naam ya keyword likhte hi matching history cards filter ho jate hain aur matching shabd green highlight mein dikhte hain.</li>\n  <li><strong>Dusre device par history kaise le jayein?</strong> Upar Backup button par click karke JSON file download karein, phir naye device par Backup page kholkar Import JSON File se restore kar lein.</li>\n</ul>\n<blockquote><strong>Pro tip:</strong> Kisi bhi gateway ko public share karne se pehle ek baar Full Preview mein khud saare steps complete karke zaroor test karein.</blockquote>\n\n<h3>8. Final Conclusion</h3>\n<hr />\n<p><strong>Israr Tool Zone Verification Gateway</strong> bloggers, YouTubers, Telegram admins aur digital creators ke liye ek fast, secure aur bilkul free solution hai. Multi-step social verification, custom timer, password lock, math captcha, Key/URL unlock, Access Gateway style History Vault, Recovery Trash Bin, JSON Backup aur 30 themes — ye sab milkar ek complete creator toolkit banate hain.</p>\n<p>Ab left panel mein apna social link aur destination Key ya URL dalein, apna gateway generate karein, preview test karein aur apni audience ko safely grow karein. Agar aapko kisi tool ke baare mein koi sujhav dena ho ya madad chahiye ho to <a href=\"https://isrartoolzone.blogspot.com/p/contact-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Contact Page</a> ke zariye seedha sampark kar sakte hain. Israr Tool Zone © 2024-2026.</p>",
    colloquial:"<p>Bhai digital content share karna aaj kal creators ke liye roz ka kaam hai, lekin seedha link de dena hamesha safe nahi hota. Bots, spam crawlers aur random visitors bina community join kiye seedha resource khol lete hain. Israr Tool Zone Verification Gateway is problem ka free browser solution hai. Is guide me samjhenge tool kaise chalta hai, har feature ka use kya hai, aur high-conversion gateway kaise banate hain.</p>\n          <p>Ye tool client-side HTML banata hai — server, login ya API key kuch nahi chahiye. Generated code Blogger, WordPress Custom HTML, GitHub Pages ya kisi static host pe paste karo to turant live. Neeche har major section step-by-step cover hai taaki naya user bhi easily samajh jaye.</p>\n\n          <h3>1. Gateway kya hota hai?</h3>\n          <hr />\n          <p>Verification Gateway ek beech wala page hai jo visitor aur final destination ke beech lagta hai. User pehle social steps, timer, optional password aur math captcha complete karta hai, uske baad hi Key ya Redirect URL unlock hoti hai. Isse engagement badhta hai aur automated abuse kam hota hai.</p>\n          <p>Bahar ke shorteners aksar ads, slow redirects aur trust issues late hain. Apna gateway me poora control aapka: steps, timer, password, captcha aur final unlock type — sab aap decide. Result ek clean, mobile-friendly HTML page hota hai jo aapke brand jaisa dikhe.</p>\n          <ul>\n            <li><strong>Audience growth focus:</strong> YouTube watch/subscribe, Telegram join, Instagram follow jaise steps se genuine users aapke channels se judte hain. Har successful unlock ek potential long-term follower ban sakta hai, isliye steps clear aur realistic rakhna zaroori hai taaki completion rate high rahe.</li>\n            <li><strong>Bot aur spam protection:</strong> Countdown timer aur final math captcha automated scripts ko rokne mein madad karte hain. Sirf human visitors jo instructions follow karte hain unhi tak final resource pahunchta hai, jisse fake traffic aur server load dono control mein rehte hain.</li>\n            <li><strong>Privacy-first generation:</strong> Links, passwords aur keys aapke browser ke andar hi process hote hain. Koi external database mein aapka data nahi jata, isliye sensitive VIP resources share karte waqt bhi control aapke haath mein rehta hai.</li>\n            <li><strong>Flexible unlock types:</strong> Aap final output mein Secret Key dikha sakte hain ya direct Redirect URL set kar sakte hain. Course keys, download links, private group invites — sab same workflow se protect ho sakte hain.</li>\n          </ul>\n          <blockquote><strong>Quick tip:</strong> Gateway tab sabse effective hota hai jab steps 1–3 tak limited hon, timer 10–30 seconds realistic ho, aur final destination clearly bata diya jaye ki unlock ke baad user ko kya milega.</blockquote>\n\n          <h3>2. Pehla gateway kaise banaye</h3>\n          <hr />\n          <p>Generator panel left side par controls deta hai aur right side par live code/preview. Pehle platform select karke Add Link dabayein, phir har card mein valid HTTPS URL dalein. Bina kam se kam ek social URL ke generate nahi hoga — ye intentional safety check hai.</p>\n          <p>Uske baad Verification Timer choose karein, Math Captcha aur Password toggles on/off karein, aur Final Destination mein Key ya URL mode select karke value bharen. Generate button tabhi counter start karega jab URL aur Key/URL dono filled hon; empty fields par Hindi warning dikhegi aur process ruk jayega.</p>\n          <ul>\n            <li><strong>Social links correctly add karein:</strong> Har platform card mein working public URL hi dalein. Private ya broken links se visitor error dekhega aur aapki credibility gir sakti hai. YouTube video, channel, Telegram invite, Instagram profile — sab supported patterns follow karein.</li>\n            <li><strong>Timer aur security balance:</strong> Standard 10 seconds majority cases ke liye kaafi hai. Lamba timer tab use karein jab video watch ya detailed instruction step ho. Password on rakhein to simple memorable string choose karein; captcha on rakhne se last step human verification strong ho jati hai.</li>\n            <li><strong>Key vs URL unlock:</strong> Key mode mein secret text unlock hota hai jo user manually use karta hai. URL mode mein successful verification ke baad redirect target open hota hai. Dono modes mein field empty chhodne par generate block ho jata hai.</li>\n            <li><strong>Preview before publish:</strong> Code tab, Inline Preview aur Full Preview se mobile/desktop behavior check karein. Buttons, timer aur unlock flow confirm karne ke baad hi site par paste karein taaki live users ko koi surprise na mile.</li>\n          </ul>\n          <blockquote><strong>Validation rule:</strong> Tool ab generate se pehle check karta hai — kam se kam ek social URL aur Secret Key/Redirect URL dono required hain. Password toggle on ho to password bhi zaroori hai.</blockquote>\n\n          <h3>3. Timer, Captcha aur Password Best practices / Tips</h3>\n          <hr />\n          <p>Security features tab useful hote hain jab user experience kharab na ho. Bahut strict settings completion rate gira dete hain; bahut soft settings bots ko pass kar dete hain. Balance banana hi pro workflow hai.</p>\n          <p>Timer duration platform ke hisaab se choose karein. Short promo links ke liye 5–15 seconds, tutorial-style gateways ke liye 30–60 seconds practical rehta hai. Math captcha simple addition/subtraction style rakhein taaki mobile users easily solve kar saken.</p>\n          <ul>\n            <li><strong>Password hygiene:</strong> Confusing characters (I vs l, 0 vs O) avoid karein. Uppercase words + numbers jaise TECH99 clear rehte hain. Password ko post/caption mein clearly mention karein warna genuine users stuck ho jayenge.</li>\n            <li><strong>Captcha placement:</strong> Final step par captcha rakhne se pehle ke social actions complete ho chuke hote hain. Isse intentional users filter hote hain aur accidental clicks final unlock tak nahi pahuchte.</li>\n            <li><strong>Multi-step clarity:</strong> Har social card ka label editable hai — short clear names use karein jaise “Watch Video” ya “Join Telegram”. Visitor ko exactly pata hona chahiye ki next action kya hai.</li>\n            <li><strong>Mobile testing:</strong> Zyada traffic mobile se aata hai. Publish se pehle phone par full preview chala kar timer animation, input focus aur unlock button verify kar lein.</li>\n          </ul>\n          <blockquote><strong>Remember:</strong> Goal security + conversion dono hai. Extra friction sirf wahan add karein jahan abuse real risk ho; baaki jagah flow smooth rakhein.</blockquote>\n\n          <h3>4. History Vault, Recovery aur Backup</h3>\n          <hr />\n          <p>Regular creators kai gateways banate hain. Is tool mein local History Vault har successful generate ko title, time, word count aur full code ke saath save karta hai. Search bar se purani entries filter ho sakti hain; All Delete se vault clean hota hai.</p>\n          <p>Galti se delete hone par Recovery Trash Bin se restore possible hai. JSON Backup/Restore se aap data dusre device ya browser clear ke baad wapas la sakte hain. Kyunki storage local hai, site data clear se pehle backup download karna strongly recommended hai.</p>\n          <ul>\n            <li><strong>History actions:</strong> Har card par Code Copy, URL Copy, Open/Preview aur Delete options milte hain. URL Copy shareable gateway link banane mein madad karta hai jab aap same browser context mein open karte hain.</li>\n            <li><strong>Search aur organize:</strong> Title ya keywords se history filter karke purane YouTube ya Telegram gateways turant dhoondhein. Word/char counts se aapko code size ka idea milta hai.</li>\n            <li><strong>Trash safety window:</strong> Deleted items recovery flow se wapas aa sakte hain jab tak permanent delete na kiya ho. Important VIP gateways ke liye pehle backup lo, phir clean karo.</li>\n            <li><strong>Cross-device move:</strong> Naye phone/laptop par shift karte waqt Backup JSON export karke Restore se poora vault migrate kar sakte hain bina codes dubara generate kiye.</li>\n          </ul>\n          <blockquote><strong>Data safety:</strong> History browser localStorage par depend karti hai. Regular JSON backup aapki single most important habit honi chahiye.</blockquote>\n\n          <h3>5. Themes, Dark Mode aur Mobile Layout</h3>\n          <hr />\n          <p>Lamba session comfortable tab hota hai jab colors aankhon ke hisaab se hon. Tool 30 VIP themes offer karta hai — Electric Indigo se Volcanic Ember tak — aur Dark Mode toggle se light/dark switch hota hai. Choice localStorage mein save rehti hai.</p>\n          <p>Layout mobile-first hai: small screens par single column, larger screens par generator + results side-by-side. Header, drawer menu, history cards aur related tools grid sab theme variables follow karte hain taaki UI consistent rahe.</p>\n          <ul>\n            <li><strong>Theme cycling:</strong> Theme button se next palette apply hoti hai. Accent, border, header aur footer gradients sync rehte hain taaki cards aur buttons ek jaisa look dein.</li>\n            <li><strong>Dark vs light:</strong> Raat ke kaam ke liye dark, din ki roshni mein light mode better readability deta hai. Status label On/Off clearly dikhata hai current state.</li>\n            <li><strong>Touch-friendly controls:</strong> Buttons, toggles aur inputs mobile tap targets ke hisaab se sized hain. Edge-to-edge mobile CSS se small phones par bhi panel full width use hota hai.</li>\n            <li><strong>Related tools cards:</strong> History ke baad short overview, phir Related Tools grid, phir ye detailed guide — is order se aap related utilities explore karke wapas long guide padh sakte hain.</li>\n          </ul>\n          <blockquote><strong>UX note:</strong> Theme change sirf tool chrome ko affect karta hai; generated gateway HTML apne embedded styles ke saath independent rehta hai.</blockquote>\n\n          <h3>6. Publishing, SEO-Friendly Sharing aur Common Mistakes</h3>\n          <hr />\n          <p>Generate ke baad code ko Blogger HTML view ya WordPress Custom HTML block mein paste karein. Agar aap pure page chahte hain to standalone HTML file host karein. Share karte waqt clear CTA likhein: kaunse steps complete karne hain aur unlock ke baad kya milega.</p>\n          <p>Common mistakes: empty social fields, invalid URLs, password on but blank, Key field empty, aur publish se pehle preview skip karna. Naya validation layer in cases mein generate rok deta hai taaki incomplete gateway publish na ho.</p>\n          <ul>\n            <li><strong>HTTPS only links:</strong> Mixed content aur browser blocks se bachne ke liye hamesha https:// URLs use karein. Relative ya incomplete links visitor ko confuse karte hain.</li>\n            <li><strong>Step overload avoid:</strong> 8–10 social steps completion rate gira dete hain. 1–3 high-value actions choose karein jo aapke growth goal se directly linked hon.</li>\n            <li><strong>Clear post caption:</strong> Social post mein password (agar hai), expected wait time aur final reward clearly likhein. Transparent communication trust badhati hai.</li>\n            <li><strong>Re-test after edits:</strong> History se code reload karke edit ke baad dubara preview lein. Chhote text changes bhi mobile layout affect kar sakte hain.</li>\n          </ul>\n          <blockquote><strong>Publish checklist:</strong> (1) Social URL filled (2) Key/URL filled (3) Password consistent with caption (4) Mobile full preview OK (5) Backup saved.</blockquote>\n\n          <h3>7. Aksar puche jane wale sawal (FAQ)</h3>\n          <hr />\n          <p><strong>Kya tool bilkul free hai?</strong><br />Haan. Registration, login ya payment ke bina unlimited gateways generate kar sakte hain. Features client-side chalte hain isliye koi usage quota nahi hai.</p>\n          <p><strong>Kya mera data server par jata hai?</strong><br />Nahi. Generation aur history aapke device ke browser storage mein rehti hai. Share links bhi tabhi kaam karte hain jab same browser context mein HTML available ho.</p>\n          <p><strong>Blogger aur WordPress dono support?</strong><br />Haan. Output standard HTML/CSS/JS hai. Blogger HTML view, WordPress Custom HTML, static hosts — sab par same code chal sakta hai.</p>\n          <p><strong>Galat password ya captcha par kya hota hai?</strong><br />Gateway final Key/URL tab tak unlock nahi karta jab tak sahi values na di jayein. User ko retry ka option rehta hai; silent fail nahi hota.</p>\n          <ul>\n            <li><strong>Empty generate block kyun hota hai?</strong> Bina social URL aur bina Key/URL ke generate intentionally disabled hai. Warning message Hindi mein clearly batati hai ki kya missing hai, taaki incomplete page na bane.</li>\n            <li><strong>Related Tools kahan se aate hain?</strong> Card system aapke Israr Tool Zone ecosystem ke dusre free tools dikhata hai — search, sort (Recent/Top/Ranking/Activity) aur pagination ke saath, taaki aap related utilities ek jagah explore kar saken.</li>\n            <li><strong>Theme reset kaise karein?</strong> Theme button cycle karke wapas preferred index par laayein; Dark Mode toggle se light/dark alag control hota hai. Settings local save rehti hain.</li>\n            <li><strong>Share link dusre device par nahi khulta?</strong> Short share IDs local/session storage par depend karti hain. Cross-device ke liye full HTML download/host karein ya JSON backup se restore karke dubara share banayein.</li>\n          </ul>\n          <blockquote><strong>Support mindset:</strong> Agar koi step confuse kare to pehle Preview mein flow test karein, phir History se previous working gateway compare karein — aksar issue missing URL/Key hi hota hai.</blockquote>\n\n          <h3>8. Final baat / Conclusion</h3>\n          <hr />\n          <p><strong>Israr Tool Zone Verification Gateway</strong> bloggers, YouTubers, Telegram admins aur digital creators ke liye practical, free aur privacy-friendly solution hai. Social verification steps, timer, password, math captcha, Key/URL unlock, History Vault, Recovery, Backup aur 30 themes — ye sab milkar ek complete workflow banate hain.</p>\n          <p>Ab generator mein valid social URL aur destination Key/URL bhar kar apna gateway banayein, preview se test karein, Related Tools se ecosystem explore karein, aur is detailed guide ko reference ke tor par use karein. Regular backup rakhna na bhoolen. Naye free tools aur updates ke liye <a href=\"https://www.technoisrar.in\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> aur Israr Tool Zone par connected rahein. Israr Tool Zone © 2024-2026.</p>",
    en:"<p>Sharing digital content is everyday work for today's creators, but giving a direct link is not always safe. Bots, spam crawlers and casual visitors can open the resource without joining your community. <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone</a> Verification Gateway is a free, browser-based solution for this problem. In this guide you will learn how the tool works, the practical use of every feature, and how to design a high-conversion gateway.</p>\n<p>This tool generates client-side HTML — no server, login or API key is required. The generated code can be pasted on Blogger, WordPress Custom HTML, GitHub Pages or any static host and goes live immediately. Every major section is covered in a structured way so even a new user can follow step by step.</p>\n\n<h3>1. What Is a Verification Gateway?</h3>\n<hr />\n<p>A Verification Gateway is an intermediate page between the visitor and the final destination. The user first completes social steps, a timer, optional password and math captcha; only then is the Key or Redirect URL unlocked. This increases engagement and reduces automated abuse.</p>\n<p>Third-party shorteners often bring ads, slow redirects and trust issues. Your own gateway gives you full control: steps, timer, password, captcha and unlock type — you decide everything. Learn more about our mission and free web tools on the <a href=\"https://isrartoolzone.blogspot.com/p/about-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone About Page</a>.</p>\n<ul>\n<li><strong>Audience growth focus:</strong> Steps such as YouTube watch/subscribe, Telegram join and Instagram follow connect genuine users to your channels. Every successful unlock can become a long-term follower, so keep steps clear and realistic for a high completion rate.</li>\n<li><strong>Bot and spam protection:</strong> Countdown timer and final math captcha help stop automated scripts. Only human visitors who follow the instructions reach the final resource, controlling both fake traffic and server load.</li>\n<li><strong>Privacy-first generation:</strong> Links, passwords and keys are processed inside your browser. No data goes to an external database, so you keep control even when sharing sensitive VIP resources.</li>\n<li><strong>Flexible unlock types:</strong> You can show a Secret Key or set a direct Redirect URL. Course keys, download links, private group invites — all can be protected with the same workflow.</li>\n</ul>\n<blockquote><strong>Quick tip:</strong> A gateway works best when steps are limited to 1–3, the timer is a realistic 10–30 seconds, and the final destination clearly tells the user what they will get after unlock.</blockquote>\n\n<h3>2. How to Generate Your First Gateway</h3>\n<hr />\n<p>The generator panel gives controls on the left and live code/preview on the right. First select a platform and click Add Link, then enter a valid HTTPS URL in each card. Generation will not run without at least one social URL — this is an intentional safety check.</p>\n<p>Then choose the Verification Timer, turn Math Captcha and Password toggles on/off, and fill the Final Destination in Key or URL mode. For step-by-step blogging and widget setup tutorials, explore <a href=\"https://www.technoisrar.in/search/label/Blogger\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Blogger Guides</a>.</p>\n<ul>\n<li><strong>Add social links correctly:</strong> Use only working public URLs in each platform card. Private or broken links will show an error to the visitor and can hurt your credibility. Follow supported patterns for YouTube video/channel, Telegram invite and Instagram profile.</li>\n<li><strong>Balance timer and security:</strong> Standard 10 seconds is enough for most cases. Use a longer timer when there is a video watch or detailed instruction step. If password is on, choose a simple memorable string; keeping captcha on strengthens the last human verification step.</li>\n<li><strong>Key vs URL unlock:</strong> Key mode unlocks a secret text that the user uses manually. URL mode opens the redirect target after successful verification. Leaving either field empty blocks generate.</li>\n</ul>\n\n<h3>3. Timer, Password and Math Captcha</h3>\n<hr />\n<p>Timer, password and captcha form the security layer of the gateway. The timer forces a short wait so users read instructions. Password adds a shared secret for closed groups. Math captcha is a simple human check that stops basic bots.</p>\n<p>Use them according to your audience. For public growth funnels, timer + captcha is usually enough. For private VIP content, enable password as well. You can also read creator growth resources on <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Official Website</a>.</p>\n<ul>\n<li><strong>Timer tips:</strong> 10–15 seconds for simple social steps; 20–30 seconds when a short video must be watched. Very long timers reduce completion rate.</li>\n<li><strong>Password tips:</strong> Share the password only in your community (Telegram/WhatsApp). Avoid complex symbols that are hard to type on mobile.</li>\n<li><strong>Captcha tips:</strong> Keep it on for public links. A simple two-number sum is enough to block most automated tools.</li>\n</ul>\n\n<h3>4. History Vault, Recovery and Backup</h3>\n<hr />\n<p>Every successful generation is saved in the History Vault on the same device. You can search, copy code, copy share URL, open in a new tab, or delete entries. Recovery and JSON backup help restore work if the browser storage is cleared.</p>\n<p>Share links depend on local/session storage, so they work best on the same browser. Read full details on local browser storage and user data safety in the <a href=\"https://isrartoolzone.blogspot.com/p/privacy-policy-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Privacy Policy</a>.</p>\n<ul>\n<li><strong>Search history:</strong> Filter by title or code words when the vault grows large.</li>\n<li><strong>Code Copy / URL Copy / Share:</strong> Code Copy puts full HTML on the clipboard; URL Copy and Share create a clean gateway preview link.</li>\n<li><strong>All Delete:</strong> Clears the vault after confirmation — use only when you have a backup.</li>\n</ul>\n\n<h3>5. Themes and Dark Mode</h3>\n<hr />\n<p>The tool includes 30 upper themes and a Dark Mode toggle. Theme choice is stored in localStorage so your preferred look stays after refresh. Dark Mode can be switched independently of the colour theme.</p>\n<p>Pick a theme that matches your brand colours when the gateway will be embedded on your site. You can also discover more browser utilities in the <a href=\"https://www.technoisrar.in/search/label/Tools\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr Online Tools</a> directory.</p>\n\n<h3>6. Best Practices for High Conversion</h3>\n<hr />\n<p>Keep steps short, labels clear, and the unlock reward obvious. Test the full flow in Preview before publishing. Avoid too many social steps or a very long timer — both reduce completion. Please review the <a href=\"https://isrartoolzone.blogspot.com/p/terms-and-conditions-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Terms of Service</a> before deploying gateways on public sites.</p>\n<ul>\n<li><strong>1–3 social steps max:</strong> More steps look heavy and users drop off.</li>\n<li><strong>Clear reward text:</strong> Tell users exactly what they get after unlock (key, file, group link).</li>\n<li><strong>Preview every time:</strong> Catch broken URLs and wrong password settings before you share the page.</li>\n<li><strong>Backup after big sessions:</strong> Export JSON so a storage clear does not wipe your work.</li>\n</ul>\n\n<h3>7. Frequently Asked Questions</h3>\n<hr />\n<p><strong>Is the tool completely free?</strong><br />Yes. You can generate unlimited gateways without registration, login or payment. Features run client-side so there is no usage quota.</p>\n<p><strong>Does my data go to a server?</strong><br />No. Generation and history stay in your device browser storage. Share links only work when the HTML is available in the same browser context.</p>\n<p><strong>Do Blogger and WordPress both work?</strong><br />Yes. Output is standard HTML/CSS/JS. It runs the same on Blogger HTML view, WordPress Custom HTML and static hosts.</p>\n<p><strong>What happens on wrong password or captcha?</strong><br />The gateway does not unlock the final Key/URL until the correct values are given. The user can retry; it does not fail silently.</p>\n<ul>\n<li><strong>Why is empty generate blocked?</strong> Generate is intentionally disabled without a social URL and without Key/URL. The warning message clearly states what is missing so an incomplete page is not created.</li>\n<li><strong>Where do Related Tools come from?</strong> The card system shows other free tools from your Israr Tool Zone ecosystem — with search, sort (Recent/Top/Ranking/Activity) and pagination so you can explore related utilities in one place.</li>\n<li><strong>How do I reset the theme?</strong> Cycle the Theme button back to your preferred index; Dark Mode is controlled separately. Settings remain saved locally.</li>\n<li><strong>Share link does not open on another device?</strong> Short share IDs depend on local/session storage. For cross-device use, download/host the full HTML or restore from JSON backup and create the share again.</li>\n</ul>\n<blockquote><strong>Support mindset:</strong> If any step confuses you, first test the flow in Preview, then compare with a previous working gateway from History — most issues are a missing URL or Key.</blockquote>\n\n<h3>8. Final Conclusion</h3>\n<hr />\n<p><strong>Israr Tool Zone Verification Gateway</strong> is a practical, free and privacy-friendly solution for bloggers, YouTubers, Telegram admins and digital creators. Social verification steps, timer, password, math captcha, Key/URL unlock, History Vault, Recovery, Backup and 30 themes together form a complete workflow.</p>\n<p>Now fill a valid social URL and destination Key/URL in the generator, test with Preview, and use this detailed guide as a reference. For feedback or support, reach out anytime via the <a href=\"https://isrartoolzone.blogspot.com/p/contact-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">Israr Tool Zone Contact Page</a>. Israr Tool Zone © 2024-2026.</p>",
    hi:"<p>डिजिटल कंटेंट शेयर करना आज के क्रिएटर्स के लिए रोज़ का काम है, लेकिन डायरेक्ट लिंक देना हमेशा सुरक्षित नहीं होता। बॉट्स, स्पैम क्रॉलर्स और सामान्य विज़िटर्स बिना कम्युनिटी जॉइन किए सीधे रिसोर्स खोल लेते हैं। इसरार टूल ज़ोन वेरिफिकेशन गेटवे इस समस्या का फ्री, ब्राउज़र-आधारित समाधान है। इस गाइड में आप सीखेंगे कि टूल कैसे काम करता है, हर फीचर का प्रैक्टिकल उपयोग क्या है, और हाई-कन्वर्जन गेटवे कैसे डिज़ाइन करें।</p>\n<p>यह टूल क्लाइंट-साइड HTML जनरेट करता है — कोई सर्वर, लॉगिन या API कुंजी नहीं चाहिए। जनरेटेड कोड ब्लॉगर, वर्डप्रेस कस्टम HTML, गिटहब पेजेस या किसी भी स्टैटिक होस्ट पर पेस्ट करके तुरंत लाइव हो जाता है। नीचे हर प्रमुख सेक्शन को संरचित तरीके से कवर किया गया है ताकि नया यूज़र भी स्टेप-बाय-स्टेप समझ सके।</p>\n\n<h3>1. वेरिफिकेशन गेटवे क्या है?</h3>\n<hr />\n<p>वेरिफिकेशन गेटवे एक मध्यवर्ती पेज है जो विज़िटर और अंतिम गंतव्य के बीच लगता है। यूज़र पहले सोशल स्टेप्स, टाइमर, वैकल्पिक पासवर्ड और मैथ कैप्चा पूरा करता है, उसके बाद ही कुंजी या रीडायरेक्ट URL अनलॉक होती है। इससे एंगेजमेंट बढ़ता है और स्वचालित दुरुपयोग कम होता है।</p>\n<p>थर्ड-पार्टी शॉर्टनर्स अक्सर विज्ञापन, धीमे रीडायरेक्ट और भरोसे के मुद्दे लाते हैं। अपना गेटवे आपको पूरा नियंत्रण देता है: स्टेप्स, टाइमर, पासवर्ड, कैप्चा और अनलॉक प्रकार — सब आप तय करते हैं। परिणाम एक साफ, मोबाइल-फ्रेंडली HTML पेज होता है जो आपके ब्रांड के अनुसार दिखता है।</p>\n<ul>\n<li><strong>ऑडियंस ग्रोथ फोकस:</strong> यूट्यूब वॉच/सब्सक्राइब, टेलीग्राम जॉइन, इंस्टाग्राम फॉलो जैसे स्टेप्स से असली यूज़र्स आपके चैनल्स से जुड़ते हैं। हर सफल अनलॉक एक संभावित दीर्घकालिक फॉलोअर बन सकता है, इसलिए स्टेप्स स्पष्ट और यथार्थवादी रखें ताकि कम्प्लीशन रेट ऊँचा रहे।</li>\n<li><strong>बॉट और स्पैम सुरक्षा:</strong> काउंटडाउन टाइमर और अंतिम मैथ कैप्चा स्वचालित स्क्रिप्ट्स को रोकने में मदद करते हैं। केवल वे मानव विज़िटर्स जो निर्देशों का पालन करते हैं, उन्हीं तक अंतिम रिसोर्स पहुँचता है।</li>\n<li><strong>प्राइवेसी-फर्स्ट जनरेशन:</strong> लिंक, पासवर्ड और कुंजियाँ आपके ब्राउज़र के अंदर ही प्रोसेस होती हैं। कोई बाहरी डेटाबेस में आपका डेटा नहीं जाता।</li>\n<li><strong>लचीले अनलॉक प्रकार:</strong> आप अंतिम आउटपुट में सीक्रेट की दिखा सकते हैं या डायरेक्ट रीडायरेक्ट URL सेट कर सकते हैं। कोर्स कीज़, डाउनलोड लिंक, प्राइवेट ग्रुप इनवाइट — सब एक ही वर्कफ़्लो से सुरक्षित हो सकते हैं।</li>\n</ul>\n<blockquote><strong>त्वरित सुझाव:</strong> गेटवे तब सबसे प्रभावी होता है जब स्टेप्स 1–3 तक सीमित हों, टाइमर 10–30 सेकंड यथार्थवादी हो, और अंतिम गंतव्य स्पष्ट रूप से बता दे कि अनलॉक के बाद यूज़र को क्या मिलेगा।</blockquote>\n\n<h3>2. अपना पहला गेटवे कैसे जनरेट करें</h3>\n<hr />\n<p>जनरेटर पैनल बाईं ओर नियंत्रण और दाईं ओर लाइव कोड/प्रीव्यू देता है। पहले प्लेटफ़ॉर्म चुनकर Add Link दबाएँ, फिर हर कार्ड में वैध HTTPS URL डालें। कम से कम एक सोशल URL के बिना जनरेट नहीं होगा — यह जानबूझकर सुरक्षा जाँच है।</p>\n<p>उसके बाद वेरिफिकेशन टाइमर चुनें, मैथ कैप्चा और पासवर्ड टॉगल ऑन/ऑफ करें, और फाइनल डेस्टिनेशन में Key या URL मोड चुनकर वैल्यू भरें। Generate बटन तभी काउंटर शुरू करेगा जब URL और Key/URL दोनों भरे हों; खाली फ़ील्ड पर हिंदी वार्निंग दिखेगी और प्रक्रिया रुक जाएगी।</p>\n<ul>\n<li><strong>सोशल लिंक सही जोड़ें:</strong> हर प्लेटफ़ॉर्म कार्ड में केवल काम करने वाले पब्लिक URL डालें। प्राइवेट या टूटे लिंक से विज़िटर को एरर दिखेगा और आपकी विश्वसनीयता गिर सकती है।</li>\n<li><strong>टाइमर और सुरक्षा संतुलन:</strong> सामान्य 10 सेकंड ज़्यादातर मामलों के लिए काफी है। लंबा टाइमर तब रखें जब वीडियो वॉच या विस्तृत निर्देश हो। पासवर्ड ऑन हो तो सरल याद रखने वाला स्ट्रिंग चुनें; कैप्चा ऑन रखने से अंतिम मानव जाँच मज़बूत होती है।</li>\n<li><strong>Key बनाम URL अनलॉक:</strong> Key मोड में सीक्रेट टेक्स्ट अनलॉक होता है जिसे यूज़र मैन्युअली इस्तेमाल करता है। URL मोड में सफल वेरिफिकेशन के बाद रीडायरेक्ट टारगेट खुलता है। कोई भी फ़ील्ड खाली छोड़ने पर जनरेट ब्लॉक हो जाता है।</li>\n</ul>\n\n<h3>3. टाइमर, पासवर्ड और मैथ कैप्चा</h3>\n<hr />\n<p>टाइमर, पासवर्ड और कैप्चा गेटवे की सुरक्षा परत बनाते हैं। टाइमर थोड़ी प्रतीक्षा लागू करता है ताकि यूज़र निर्देश पढ़े। पासवर्ड बंद समूहों के लिए साझा गुप्त शब्द जोड़ता है। मैथ कैप्चा एक सरल मानव जाँच है जो बुनियादी बॉट्स को रोकती है।</p>\n<p>इन्हें अपनी ऑडियंस के अनुसार इस्तेमाल करें। पब्लिक ग्रोथ फ़नल के लिए टाइमर + कैप्चा आमतौर पर काफी है। प्राइवेट VIP कंटेंट के लिए पासवर्ड भी ऑन रखें। मैथ समस्या सरल रखें (जोड़/घटाव) ताकि असली यूज़र ड्रॉप न करें।</p>\n<ul>\n<li><strong>टाइमर टिप्स:</strong> सरल सोशल स्टेप्स के लिए 10–15 सेकंड; छोटा वीडियो देखने पर 20–30 सेकंड। बहुत लंबा टाइमर कम्प्लीशन रेट घटाता है।</li>\n<li><strong>पासवर्ड टिप्स:</strong> पासवर्ड केवल अपनी कम्युनिटी (टेलीग्राम/व्हाट्सऐप) में शेयर करें। मोबाइल पर टाइप करने में मुश्किल सिंबल से बचें।</li>\n<li><strong>कैप्चा टिप्स:</strong> पब्लिक लिंक पर ऑन रखें। दो नंबरों का सरल योग ज़्यादातर ऑटोमेटेड टूल्स को रोकने के लिए काफी है।</li>\n</ul>\n\n<h3>4. हिस्ट्री वॉल्ट, रिकवरी और बैकअप</h3>\n<hr />\n<p>हर सफल जनरेशन उसी डिवाइस पर हिस्ट्री वॉल्ट में सेव होती है। आप सर्च, कोड कॉपी, शेयर URL कॉपी, नए टैब में खोलने या एंट्री डिलीट कर सकते हैं। रिकवरी और JSON बैकअप ब्राउज़र स्टोरेज साफ होने पर काम बहाल करने में मदद करते हैं।</p>\n<p>शेयर लिंक लोकल/सेशन स्टोरेज पर निर्भर करते हैं, इसलिए एक ही ब्राउज़र पर सबसे अच्छा काम करते हैं। दूसरे डिवाइस के लिए HTML डाउनलोड करें या जनरेटेड पेज खुद होस्ट करें। कई गेटवे बनाने वाले पावर यूज़र्स के लिए नियमित बैकअप ज़रूरी है।</p>\n<ul>\n<li><strong>हिस्ट्री सर्च:</strong> वॉल्ट बड़ा होने पर टाइटल या कोड वर्ड्स से फ़िल्टर करें।</li>\n<li><strong>Code Copy / URL Copy / Open URL:</strong> Code Copy पूरा HTML क्लिपबोर्ड पर रखता है; URL Copy और Open URL एक ही ब्लॉब URL इस्तेमाल करते हैं ताकि प्रीव्यू और शेयर एक जैसे रहें।</li>\n<li><strong>All Delete:</strong> पुष्टि के बाद वॉल्ट साफ करता है — केवल बैकअप होने पर इस्तेमाल करें।</li>\n</ul>\n\n<h3>5. थीम और डार्क मोड</h3>\n<hr />\n<p>टूल में 30 अपर थीम और डार्क मोड टॉगल है। थीम पसंद localStorage में सेव रहती है ताकि रिफ्रेश के बाद भी आपकी पसंद बनी रहे। डार्क मोड रंग थीम से स्वतंत्र रूप से स्विच किया जा सकता है।</p>\n<p>जब गेटवे आपकी साइट पर एम्बेड होगा तो ब्रांड रंगों से मिलती थीम चुनें। रात के लंबे एडिटिंग सेशन के लिए डार्क मोड आरामदायक है।</p>\n\n<h3>6. हाई कन्वर्जन के लिए सर्वोत्तम अभ्यास</h3>\n<hr />\n<p>स्टेप्स छोटे, लेबल स्पष्ट और अनलॉक रिवॉर्ड स्पष्ट रखें। प्रकाशित करने से पहले प्रीव्यू में पूरा फ्लो टेस्ट करें। बहुत अधिक सोशल स्टेप्स या बहुत लंबा टाइमर दोनों कम्प्लीशन कम करते हैं। मोबाइल लेआउट पहले से ऑप्टिमाइज़ है; फिर भी असली फोन पर चेक करें।</p>\n<ul>\n<li><strong>अधिकतम 1–3 सोशल स्टेप्स:</strong> ज़्यादा स्टेप्स भारी लगते हैं और यूज़र छोड़ देते हैं।</li>\n<li><strong>स्पष्ट रिवॉर्ड टेक्स्ट:</strong> अनलॉक के बाद क्या मिलेगा स्पष्ट बताएँ (की, फ़ाइल, ग्रुप लिंक)।</li>\n<li><strong>हर बार प्रीव्यू:</strong> शेयर करने से पहले टूटे URL और गलत पासवर्ड सेटिंग पकड़ें।</li>\n<li><strong>बड़े सेशन के बाद बैकअप:</strong> JSON एक्सपोर्ट करें ताकि स्टोरेज साफ होने पर काम न मिटे।</li>\n</ul>\n\n<h3>7. अक्सर पूछे जाने वाले प्रश्न</h3>\n<hr />\n<p><strong>क्या टूल बिल्कुल फ्री है?</strong><br />हाँ। रजिस्ट्रेशन, लॉगिन या भुगतान के बिना असीमित गेटवे जनरेट कर सकते हैं। फीचर्स क्लाइंट-साइड चलते हैं इसलिए कोई उपयोग कोटा नहीं है।</p>\n<p><strong>क्या मेरा डेटा सर्वर पर जाता है?</strong><br />नहीं। जनरेशन और हिस्ट्री आपके डिवाइस के ब्राउज़र स्टोरेज में रहती है। शेयर लिंक तभी काम करते हैं जब उसी ब्राउज़र कॉन्टेक्स्ट में HTML उपलब्ध हो।</p>\n<p><strong>ब्लॉगर और वर्डप्रेस दोनों सपोर्ट?</strong><br />हाँ। आउटपुट स्टैंडर्ड HTML/CSS/JS है। ब्लॉगर HTML व्यू, वर्डप्रेस कस्टम HTML और स्टैटिक होस्ट पर एक जैसा चलता है।</p>\n<p><strong>गलत पासवर्ड या कैप्चा पर क्या होता है?</strong><br />गेटवे अंतिम Key/URL तब तक अनलॉक नहीं करता जब तक सही वैल्यू न दी जाए। यूज़र रिट्राई कर सकता है; साइलेंट फेल नहीं होता।</p>\n<ul>\n<li><strong>खाली जनरेट ब्लॉक क्यों होता है?</strong> बिना सोशल URL और बिना Key/URL के जनरेट जानबूझकर डिसेबल है। हिंदी वार्निंग स्पष्ट बताती है क्या मिसिंग है, ताकि अधूरा पेज न बने।</li>\n<li><strong>Related Tools कहाँ से आते हैं?</strong> कार्ड सिस्टम आपके इसरार टूल ज़ोन इकोसिस्टम के अन्य फ्री टूल्स दिखाता है — सर्च, सॉर्ट (Recent/Top/Ranking/Activity) और पेजिनेशन के साथ।</li>\n<li><strong>थीम रीसेट कैसे करें?</strong> Theme बटन साइकल करके अपनी पसंदीदा इंडेक्स पर लाएँ; डार्क मोड अलग कंट्रोल होता है। सेटिंग्स लोकल सेव रहती हैं।</li>\n<li><strong>शेयर लिंक दूसरे डिवाइस पर नहीं खुलता?</strong> शॉर्ट शेयर ID लोकल/सेशन स्टोरेज पर निर्भर करते हैं। क्रॉस-डिवाइस के लिए पूरा HTML डाउनलोड/होस्ट करें या JSON बैकअप से रिस्टोर करके फिर शेयर बनाएँ।</li>\n</ul>\n<blockquote><strong>सपोर्ट माइंडसेट:</strong> अगर कोई स्टेप कन्फ्यूज़ करे तो पहले प्रीव्यू में फ्लो टेस्ट करें, फिर हिस्ट्री से पिछले काम करने वाले गेटवे से तुलना करें — अक्सर समस्या मिसिंग URL/Key ही होती है।</blockquote>\n\n<h3>8. अंतिम निष्कर्ष</h3>\n<hr />\n<p><strong>इसरार टूल ज़ोन वेरिफिकेशन गेटवे</strong> ब्लॉगर्स, यूट्यूबर्स, टेलीग्राम एडमिन और डिजिटल क्रिएटर्स के लिए प्रैक्टिकल, फ्री और प्राइवेसी-फ्रेंडली समाधान है। सोशल वेरिफिकेशन स्टेप्स, टाइमर, पासवर्ड, मैथ कैप्चा, Key/URL अनलॉक, हिस्ट्री वॉल्ट, रिकवरी, बैकअप और 30 थीम — ये सब मिलकर एक पूरा वर्कफ़्लो बनाते हैं।</p>\n<p>अब जनरेटर में वैध सोशल URL और डेस्टिनेशन Key/URL भरकर अपना गेटवे बनाएँ, प्रीव्यू से टेस्ट करें, Related Tools से इकोसिस्टम एक्सप्लोर करें, और इस विस्तृत गाइड को रेफरेंस के तौर पर इस्तेमाल करें। नियमित बैकअप रखना न भूलें। नए फ्री टूल्स और अपडेट के लिए <a href=\"https://www.technoisrar.in\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> और इसरार टूल ज़ोन पर जुड़े रहें। इसरार टूल ज़ोन © 2024-2026।</p><p>अधिक फ्री वेब टूल्स के लिए <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">इसरार टूल ज़ोन</a> पर जाएँ, हमारे <a href=\"https://isrartoolzone.blogspot.com/p/about-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">हमारे बारे में</a>, <a href=\"https://isrartoolzone.blogspot.com/p/privacy-policy-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">प्राइवेसी पॉलिसी</a>, <a href=\"https://isrartoolzone.blogspot.com/p/terms-and-conditions-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">सेवा की शर्तें</a> और <a href=\"https://isrartoolzone.blogspot.com/p/contact-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">संपर्क करें</a> पेज देखें, या <a href=\"https://www.technoisrar.in/search/label/Tools\" target=\"_blank\" rel=\"noopener noreferrer\">टेक्नो इसरार टूल्स</a> और <a href=\"https://www.technoisrar.in/search/label/Blogger\" target=\"_blank\" rel=\"noopener noreferrer\">टेक्नो इसरार ब्लॉगर गाइड्स</a> पढ़ें।</p>",
    ur:"<p>ڈیجیٹل مواد شیئر کرنا آج کے کریئیٹرز کے لیے روزمرہ کا کام ہے، لیکن براہ راست لنک دینا ہمیشہ محفوظ نہیں ہوتا۔ بوٹس، اسپام کرالرز اور عام وزٹرز بغیر کمیونٹی جوائن کیے براہ راست وسائل کھول لیتے ہیں۔ اصرار ٹول زون ویریفیکیشن گیٹ وے اس مسئلے کا مفت، براؤزر پر مبنی حل ہے۔ اس گائیڈ میں آپ سیکھیں گے کہ ٹول کیسے کام کرتا ہے، ہر فیچر کا عملی استعمال کیا ہے، اور ہائی کنورژن گیٹ وے کیسے ڈیزائن کریں۔</p>\n<p>یہ ٹول کلائنٹ سائیڈ HTML تیار کرتا ہے — کوئی سرور، لاگ اِن یا API کلید نہیں چاہیے۔ تیار کردہ کوڈ بلاگر، ورڈپریس کسٹم HTML، گٹ ہب پیجز یا کسی بھی سٹیٹک ہوسٹ پر چسپاں کر کے فوراً لائیو ہو جاتا ہے۔ نیچے ہر اہم سیکشن کو منظم طریقے سے کور کیا گیا ہے تاکہ نیا صارف بھی قدم بہ قدم سمجھ سکے۔</p>\n\n<h3>1. ویریفیکیشن گیٹ وے کیا ہے؟</h3>\n<hr />\n<p>ویریفیکیشن گیٹ وے ایک درمیانی صفحہ ہے جو وزٹر اور حتمی منزل کے درمیان آتا ہے۔ صارف پہلے سوشل مراحل، ٹائمر، اختیاری پاس ورڈ اور ریاضی کیپچا مکمل کرتا ہے، اس کے بعد ہی کلید یا ری ڈائریکٹ URL کھلتی ہے۔ اس سے انگیجمنٹ بڑھتی ہے اور خودکار غلط استعمال کم ہوتا ہے۔</p>\n<p>تھلڈ پارٹی شارٹنرز اکثر اشتہارات، سست ری ڈائریکٹس اور اعتماد کے مسائل لاتے ہیں۔ اپنا گیٹ وے آپ کو مکمل کنٹرول دیتا ہے: مراحل، ٹائمر، پاس ورڈ، کیپچا اور انلاک قسم — سب آپ فیصلہ کرتے ہیں۔ نتیجہ ایک صاف، موبائل دوستانہ HTML صفحہ ہوتا ہے جو آپ کے برانڈ کے مطابق دکھتا ہے۔</p>\n<ul>\n<li><strong>آڈینس نمو:</strong> یوٹیوب واچ/سبسکرائب، ٹیلیگرام جوائن، انسٹاگرام فالو جیسے مراحل حقیقی صارفین کو آپ کے چینلز سے جوڑتے ہیں۔ ہر کامیاب انلاک ایک ممکنہ طویل مدتی فالوور بن سکتا ہے، اس لیے مراحل واضح اور حقیقت پسندانہ رکھیں تاکہ تکمیل کی شرح اونچی رہے۔</li>\n<li><strong>بوٹ اور اسپام تحفظ:</strong> کاؤنٹ ڈاؤن ٹائمر اور آخری ریاضی کیپچا خودکار اسکرپٹس کو روکنے میں مدد کرتے ہیں۔ صرف وہ انسانی وزٹرز جو ہدایات پر عمل کرتے ہیں، انہی تک حتمی وسیلہ پہنچتا ہے۔</li>\n<li><strong>پرائیویسی فرسٹ:</strong> لنکس، پاس ورڈز اور کلیدیں آپ کے براؤزر کے اندر ہی پروسیس ہوتی ہیں۔ کوئی بیرونی ڈیٹا بیس میں آپ کا ڈیٹا نہیں جاتا۔</li>\n<li><strong>لچکدار انلاک اقسام:</strong> آپ حتمی آؤٹ پٹ میں سیکرٹ کی دکھا سکتے ہیں یا براہ راست ری ڈائریکٹ URL سیٹ کر سکتے ہیں۔ کورس کیز، ڈاؤن لوڈ لنکس، پرائیویٹ گروپ انواٹس — سب ایک ہی ورک فلو سے محفوظ ہو سکتے ہیں۔</li>\n</ul>\n<blockquote><strong>فوری مشورہ:</strong> گیٹ وے تب سب سے مؤثر ہوتا ہے جب مراحل ۱–۳ تک محدود ہوں، ٹائمر ۱۰–۳۰ سیکنڈ حقیقت پسندانہ ہو، اور حتمی منزل واضح طور پر بتا دے کہ انلاک کے بعد صارف کو کیا ملے گا۔</blockquote>\n\n<h3>2. اپنا پہلا گیٹ وے کیسے بنائیں</h3>\n<hr />\n<p>جنریٹر پینل بائیں طرف کنٹرولز اور دائیں طرف لائیو کوڈ/پری ویو دیتا ہے۔ پہلے پلیٹ فارم منتخب کر کے Add Link دبائیں، پھر ہر کارڈ میں درست HTTPS URL ڈالیں۔ کم از کم ایک سوشل URL کے بغیر جنریٹ نہیں ہوگا — یہ جان بوجھ کر سیفٹی چیک ہے۔</p>\n<p>اس کے بعد ویریفیکیشن ٹائمر منتخب کریں، ریاضی کیپچا اور پاس ورڈ ٹوگل آن/آف کریں، اور فائنل ڈیسٹینیشن میں Key یا URL موڈ منتخب کر کے ویلیو بھریں۔ Generate بٹن تبھی کاؤنٹر شروع کرے گا جب URL اور Key/URL دونوں بھری ہوں۔</p>\n<ul>\n<li><strong>سوشل لنکس صحیح شامل کریں:</strong> ہر پلیٹ فارم کارڈ میں صرف کام کرنے والے پبلک URL ڈالیں۔</li>\n<li><strong>ٹائمر اور سیکیورٹی توازن:</strong> معیاری ۱۰ سیکنڈ زیادہ تر کیسز کے لیے کافی ہے۔ لمبا ٹائمر تب رکھیں جب ویڈیو واچ یا تفصیلی ہدایت ہو۔</li>\n<li><strong>Key بمقابلہ URL انلاک:</strong> Key موڈ میں سیکرٹ ٹیکسٹ انلاک ہوتا ہے۔ URL موڈ میں کامیاب ویریفیکیشن کے بعد ری ڈائریکٹ ٹارگٹ کھلتا ہے۔</li>\n</ul>\n\n<h3>3. ٹائمر، پاس ورڈ اور ریاضی کیپچا</h3>\n<hr />\n<p>ٹائمر، پاس ورڈ اور کیپچا گیٹ وے کی سیکیورٹی پرت بناتے ہیں۔ ٹائمر مختصر انتظار لاگو کرتا ہے تاکہ صارف ہدایات پڑھے۔ پاس ورڈ بند گروپس کے لیے مشترکہ خفیہ لفظ شامل کرتا ہے۔ ریاضی کیپچا ایک سادہ انسانی تصدیق ہے جو بنیادی بوٹس کو روکتی ہے۔</p>\n<p>انہیں اپنی آڈینس کے مطابق استعمال کریں۔ پبلک گروتھ فنل کے لیے ٹائمر + کیپچا عام طور پر کافی ہے۔ پرائیویٹ VIP مواد کے لیے پاس ورڈ بھی آن رکھیں۔</p>\n\n<h3>4. ہسٹری والٹ، ریکوری اور بیک اپ</h3>\n<hr />\n<p>ہر کامیاب جنریشن اسی ڈیوائس پر ہسٹری والٹ میں محفوظ ہوتی ہے۔ آپ سرچ، کوڈ کاپی، شیئر URL کاپی، نئے ٹیب میں کھولنے یا انٹری حذف کر سکتے ہیں۔ ریکوری اور JSON بیک اپ براؤزر اسٹوریج صاف ہونے پر کام بحال کرنے میں مدد کرتے ہیں۔</p>\n<p>شیئر لنکس لوکل/سیشن اسٹوریج پر منحصر ہیں، اس لیے ایک ہی براؤزر پر بہترین کام کرتے ہیں۔ دوسرے ڈیوائس کے لیے HTML ڈاؤن لوڈ کریں یا تیار کردہ صفحہ خود ہوسٹ کریں۔</p>\n\n<h3>5. تھیمز اور ڈارک موڈ</h3>\n<hr />\n<p>ٹول میں ۳۰ اپر تھیمز اور ڈارک موڈ ٹوگل ہے۔ تھیم پسند localStorage میں محفوظ رہتی ہے۔ ڈارک موڈ رنگ تھیم سے آزادانہ طور پر سوئچ کیا جا سکتا ہے۔</p>\n\n<h3>6. ہائی کنورژن کے بہترین طریقے</h3>\n<hr />\n<p>مراحل مختصر، لیبلز واضح اور انلاک انعام واضح رکھیں۔ شائع کرنے سے پہلے پری ویو میں پورا فلو ٹیسٹ کریں۔ بہت زیادہ سوشل مراحل یا بہت لمبا ٹائمر دونوں تکمیل کم کرتے ہیں۔</p>\n<ul>\n<li><strong>زیادہ سے زیادہ ۱–۳ سوشل مراحل:</strong> زیادہ مراحل بھاری لگتے ہیں اور صارف چھوڑ دیتے ہیں۔</li>\n<li><strong>واضح انعام:</strong> انلاک کے بعد کیا ملے گا واضح بتائیں۔</li>\n<li><strong>ہر بار پری ویو:</strong> شیئر کرنے سے پہلے ٹوٹے URL اور غلط پاس ورڈ سیٹنگ پکڑیں۔</li>\n</ul>\n\n<h3>7. اکثر پوچھے گئے سوالات</h3>\n<hr />\n<p><strong>کیا ٹول بالکل مفت ہے؟</strong><br />ہاں۔ رجسٹریشن، لاگ اِن یا ادائیگی کے بغیر لامحدود گیٹ وے جنریٹ کر سکتے ہیں۔</p>\n<p><strong>کیا میرا ڈیٹا سرور پر جاتا ہے؟</strong><br />نہیں۔ جنریشن اور ہسٹری آپ کے ڈیوائس کے براؤزر اسٹوریج میں رہتی ہے۔</p>\n<p><strong>بلاگر اور ورڈپریس دونوں؟</strong><br />ہاں۔ آؤٹ پٹ معیاری HTML/CSS/JS ہے۔</p>\n<p><strong>غلط پاس ورڈ یا کیپچا پر کیا ہوتا ہے؟</strong><br />گیٹ وے حتمی Key/URL تب تک نہیں کھولتا جب تک درست ویلیوز نہ دی جائیں۔</p>\n\n<h3>8. حتمی نتیجہ</h3>\n<hr />\n<p><strong>اصرار ٹول زون ویریفیکیشن گیٹ وے</strong> بلاگرز، یوٹیوبرز، ٹیلیگرام ایڈمنز اور ڈیجیٹل کریئیٹرز کے لیے عملی، مفت اور پرائیویسی دوستانہ حل ہے۔ سوشل ویریفیکیشن مراحل، ٹائمر، پاس ورڈ، ریاضی کیپچا، Key/URL انلاک، ہسٹری والٹ، ریکوری، بیک اپ اور ۳۰ تھیمز — یہ سب مل کر ایک مکمل ورک فلو بناتے ہیں۔</p>\n<p>اب جنریٹر میں درست سوشل URL اور ڈیسٹینیشن Key/URL بھر کر اپنا گیٹ وے بنائیں، پری ویو سے ٹیسٹ کریں، Related Tools سے ایکو سسٹم ایکسپلور کریں۔ باقاعدہ بیک اپ رکھنا نہ بھولیں۔ نئے مفت ٹولز اور اپڈیٹس کے لیے <a href=\"https://www.technoisrar.in\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> اور اصرار ٹول زون سے جڑے رہیں۔ اصرار ٹول زون © 2024-2026۔</p><p>مزید مفت ویب ٹولز کے لیے <a href=\"https://isrartoolzone.blogspot.com/\" target=\"_blank\" rel=\"noopener noreferrer\">اصرار ٹول زون</a> وزٹ کریں، ہمارے <a href=\"https://isrartoolzone.blogspot.com/p/about-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">ہمارے بارے میں</a>، <a href=\"https://isrartoolzone.blogspot.com/p/privacy-policy-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">پرائیویسی پالیسی</a>، <a href=\"https://isrartoolzone.blogspot.com/p/terms-and-conditions-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">شرائط و ضوابط</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/contact-us-israr-tool-zone.html\" target=\"_blank\" rel=\"noopener noreferrer\">رابطہ کریں</a> صفحات دیکھیں، یا <a href=\"https://www.technoisrar.in/search/label/Tools\" target=\"_blank\" rel=\"noopener noreferrer\">ٹیکنو اصرار ٹولز</a> اور <a href=\"https://www.technoisrar.in/search/label/Blogger\" target=\"_blank\" rel=\"noopener noreferrer\">ٹیکنو اصرار بلاگر گائیڈز</a> ملاحظہ کریں۔</p>"
  };
  BODIES.hi_roman = BODIES.roman;
  function getBody(id){ return BODIES[id] || BODIES.en || BODIES.roman || ""; }
  function getTitle(id){ return TITLES[id] || TITLES.en || TITLES.roman || ""; }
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
    for(var i=0;i<LANGS.length;i++){ if(LANGS[i].id===id){ lang=LANGS[i]; break; } }
    if(btn && lang) btn.textContent = lang.name;
    try { localStorage.setItem("vg_article_lang", id); } catch(e){}
    var items = document.querySelectorAll(".vg-lang-item");
    for(var j=0;j<items.length;j++){
      var el = items[j];
      if(el.getAttribute("data-id")===id) el.classList.add("active");
      else el.classList.remove("active");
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
  var _vgLangInited = false;
  function init(){
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    var dd = document.getElementById("vgLangDd");
    if(!list || !btn) return false;
    if(_vgLangInited) return true;
    _vgLangInited = true;

    list.innerHTML = "";
    for(var i=0;i<LANGS.length;i++){
      (function(l){
        var item = document.createElement("button");
        item.type = "button";
        item.className = "vg-lang-item";
        item.setAttribute("data-id", l.id);
        item.textContent = l.name;
        item.addEventListener("click", function(e){
          e.preventDefault();
          e.stopPropagation();
          applyLang(l.id);
          closeList();
        });
        // touch support
        item.addEventListener("touchend", function(e){
          e.preventDefault();
          e.stopPropagation();
          applyLang(l.id);
          closeList();
        }, {passive:false});
        list.appendChild(item);
      })(LANGS[i]);
    }

    // Toggle dropdown
    function toggleDd(e){
      if(e){ e.preventDefault(); e.stopPropagation(); }
      var open = list.classList.toggle("open");
      btn.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    }
    btn.addEventListener("click", toggleDd);
    btn.addEventListener("touchend", function(e){ toggleDd(e); }, {passive:false});

    // Close on outside click
    document.addEventListener("click", function(e){
      if(dd && !dd.contains(e.target)) closeList();
    });
    document.addEventListener("touchstart", function(e){
      if(dd && !dd.contains(e.target)) closeList();
    }, {passive:true});

    var saved = "roman";
    try { saved = localStorage.getItem("vg_article_lang") || "roman"; } catch(e){}
    var found = false;
    for(var k=0;k<LANGS.length;k++){ if(LANGS[k].id===saved){ found=true; break; } }
    if(!found) saved = "roman";
    applyLang(saved);
    return true;
  }

  function tryInit(attempt){
    if(init()) return;
    if(attempt < 20) setTimeout(function(){ tryInit(attempt+1); }, 150);
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", function(){ tryInit(0); });
  } else {
    tryInit(0);
  }
  // Extra safety after full load (Card.js / Index.js may delay)
  window.addEventListener("load", function(){ tryInit(0); });
  setTimeout(function(){ tryInit(0); }, 800);
  setTimeout(function(){ tryInit(0); }, 2000);
})();

/* ===== Inline Script Block 8 ===== */
/* Backup & Restore Manager: Custom File Name + History Box Only JSON Backup & Restore */
(function() {
  var FALLBACK_KEY = "vg_gateway_history_v1";

  function isPasteLinkProStr(str) {
    if (!str) return false;
    var s = String(str);
    return s.indexOf("PASTE LINK PRO") !== -1 || s.indexOf("URL Banayein") !== -1;
  }

  function hasHtmlPayload(obj) {
    if (!obj || typeof obj !== "object") return false;
    var keys = ["code", "html", "htmlCode", "generatedCode", "gatewayCode", "content", "output", "pageCode", "template"];
    for (var i = 0; i < keys.length; i++) {
      if (typeof obj[keys[i]] === "string" && obj[keys[i]].trim().length > 40 && !isPasteLinkProStr(obj[keys[i]])) {
        return true;
      }
    }
    var allKeys = Object.keys(obj);
    for (var j = 0; j < allKeys.length; j++) {
      var v = obj[allKeys[j]];
      if (typeof v === "string" && v.trim().length > 80 && v.indexOf("<") !== -1 && v.indexOf(">") !== -1 && !isPasteLinkProStr(v)) {
        return true;
      }
    }
    return false;
  }

  function detectHistoryKeyAndList() {
    var candidates = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k === "bst_theme_idx_v2" || k === "bst_dark_mode") continue;
        var raw = localStorage.getItem(k);
        if (!raw || raw.charAt(0) !== "[") continue;
        if (isPasteLinkProStr(raw)) continue;
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0 && typeof parsed[0] === "object" && parsed[0] !== null && hasHtmlPayload(parsed[0])) {
          var score = 0;
          var lk = k.toLowerCase();
          if (lk.indexOf("gateway") !== -1 || lk.indexOf("vg") !== -1 || lk.indexOf("verify") !== -1 || lk.indexOf("locker") !== -1 || lk.indexOf("history") !== -1) score += 10;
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
      if (typeof historyLogs !== "undefined" && Array.isArray(historyLogs) && historyLogs.length > 0) {
        return { key: FALLBACK_KEY, list: historyLogs };
      }
    } catch (e) {}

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
    return "israr-gateway-history-" + yyyy + "-" + mm + "-" + dd;
  }

  function sanitizeFilename(name) {
    var clean = String(name || "").trim();
    clean = clean.replace(/\.json$/i, "");
    clean = clean.replace(/[\\/:*?"<>|]+/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
    if (!clean) clean = getDefaultBackupFilename();
    return clean + ".json";
  }

  window.vgDownloadHistoryBackup = function() {
    var store = detectHistoryKeyAndList();
    var historyArray = Array.isArray(store.list) ? store.list : [];

    var nameInput = document.getElementById("vgBackupFileNameInput");
    var rawName = nameInput ? nameInput.value : getDefaultBackupFilename();
    var fileName = sanitizeFilename(rawName);

    var backupPayload = {
      app: "Israr Tool Zone Verification Gateway",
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

        var currentStore = detectHistoryKeyAndList();
        var saveKey = targetKey || currentStore.key || FALLBACK_KEY;

        localStorage.setItem(saveKey, JSON.stringify(importedList));
        localStorage.setItem(FALLBACK_KEY, JSON.stringify(importedList));

        try {
          if (typeof historyLogs !== "undefined" && Array.isArray(historyLogs)) {
            historyLogs.length = 0;
            for (var i = 0; i < importedList.length; i++) {
              historyLogs.push(importedList[i]);
            }
          }
        } catch (e) {}

        if (typeof window.renderHistory === "function") {
          try { window.renderHistory(); } catch (e) {}
        }
        if (typeof window.vgRenderHistory === "function") {
          try { window.vgRenderHistory(); } catch (e) {}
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

    var store = detectHistoryKeyAndList();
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

/* ===== Inline Script Block 9 ===== */
(function () {
  var template = document.getElementById("builderCode");
  var frame = document.getElementById("builderFrame");

  if (!template || !frame) return;

  var html = template.innerHTML;

  var parser = new DOMParser();
  var doc = parser.parseFromString(html, "text/html");

  // Remove injected scripts that block external link clicks
  doc.querySelectorAll("script").forEach(function (script) {
    var code = script.textContent || "";

    if (
      code.includes("ecto:usercontent-link-click") ||
      code.includes("ecto:artifact-focus-request")
    ) {
      script.remove();
    }
  });


  /* === Exact Post/Page URL Resolver & Self-Contained Short Gateway Decoder === */
  function resolveExactToolPageUrl() {
    var blocked = function(u) {
      if (!u || typeof u !== "string" || u.indexOf("http") !== 0) return true;
      var l = u.toLowerCase();
      return l.indexOf("pikitemplates") !== -1 || l.indexOf("blogger.com/blog/post/preview") !== -1 || l.indexOf("draft.blogger.com") !== -1;
    };
    var clean = function(u) {
      return String(u).split("#")[0].split("?")[0];
    };
    var candidates = [];
    try { if (window.location && window.location.href) candidates.push(window.location.href); } catch (e) {}
    try {
      var can = document.querySelector('link[rel="canonical"]');
      if (can && can.href) candidates.push(can.href);
    } catch (e) {}
    try {
      var og = document.querySelector('meta[property="og:url"]');
      if (og && og.content) candidates.push(og.content);
    } catch (e) {}
    try {
      var postLink = document.querySelector('.post-title a, h1.post-title a, h2.post-title a, .entry-title a, link[rel="alternate"][type="application/atom+xml"]');
      if (postLink && postLink.href && postLink.href.indexOf("/feeds/") === -1) candidates.push(postLink.href);
    } catch (e) {}
    try {
      var stored = localStorage.getItem("vg_tool_exact_page_url");
      if (stored) candidates.push(stored);
    } catch (e) {}

    for (var i = 0; i < candidates.length; i++) {
      var u = candidates[i];
      if (blocked(u)) continue;
      try {
        var parsed = new URL(u);
        if (parsed.pathname && parsed.pathname.length > 1) {
          var c = clean(u);
          try { localStorage.setItem("vg_tool_exact_page_url", c); } catch (e2) {}
          return c;
        }
      } catch (e) {}
    }
    for (var j = 0; j < candidates.length; j++) {
      var u2 = candidates[j];
      if (!blocked(u2)) return clean(u2);
    }
    return "https://isrartoolzone.blogspot.com";
  }

  window.__VG_EXACT_PAGE_URL__ = resolveExactToolPageUrl();

  function buildGatewayHtmlFromCompactConfig(cfg) {
    var steps = Array.isArray(cfg.s) ? cfg.s : [];
    var timerSec = parseInt(cfg.t, 10) || 10;
    var hasCaptcha = !!cfg.c;
    var password = cfg.p ? String(cfg.p) : "";
    var unlockType = cfg.u === "url" ? "url" : "key";
    var secretVal = cfg.k ? String(cfg.k) : "";

    var totalSteps = steps.length + (password ? 1 : 0) + (hasCaptcha ? 1 : 0);
    var stepCardsHtml = "";
    var stepIdx = 0;

    for (var i = 0; i < steps.length; i++) {
      stepIdx++;
      var numStr = stepIdx < 10 ? ("0" + stepIdx) : String(stepIdx);
      var lbl = String(steps[i].l || "Complete Action").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      var linkUrl = String(steps[i].u || "#").replace(/"/g, "&quot;");
      var isFirst = stepIdx === 1;
      stepCardsHtml +=
        '<div class="step' + (isFirst ? ' active' : '') + '" id="vgStep_' + stepIdx + '" data-step="' + stepIdx + '">' +
          '<div class="head"><span class="num">STEP ' + numStr + '</span><span class="status" id="vgSt_' + stepIdx + '">' + (isFirst ? 'READY' : 'LOCKED') + '</span></div>' +
          '<h2>' + lbl + '</h2>' +
          '<p class="desc">Complete the official action for ' + lbl + ' to continue.</p>' +
          '<button type="button" id="vgBtn_' + stepIdx + '" ' + (isFirst ? '' : 'disabled') + ' onclick="vgDoSocialStep(' + stepIdx + ', \'' + linkUrl.replace(/'/g, "\\'") + '\')">' + lbl + '</button>' +
        '</div>';
    }

    var pwStepNum = 0;
    if (password) {
      stepIdx++;
      pwStepNum = stepIdx;
      var pwNumStr = stepIdx < 10 ? ("0" + stepIdx) : String(stepIdx);
      var isFirstPw = stepIdx === 1;
      stepCardsHtml +=
        '<div class="step' + (isFirstPw ? ' active' : '') + '" id="vgStep_' + stepIdx + '" data-step="' + stepIdx + '">' +
          '<div class="head"><span class="num">STEP ' + pwNumStr + '</span><span class="status" id="vgSt_' + stepIdx + '">' + (isFirstPw ? 'READY' : 'LOCKED') + '</span></div>' +
          '<h2>Password Verification</h2>' +
          '<p class="desc">Enter the access password to unlock the next step.</p>' +
          '<input type="text" id="vgPwInput" placeholder="Enter password" ' + (isFirstPw ? '' : 'disabled') + ' />' +
          '<button type="button" id="vgBtn_' + stepIdx + '" ' + (isFirstPw ? '' : 'disabled') + ' onclick="vgVerifyPassword(' + stepIdx + ')">Verify Password</button>' +
        '</div>';
    }

    var capStepNum = 0;
    if (hasCaptcha) {
      stepIdx++;
      capStepNum = stepIdx;
      var capNumStr = stepIdx < 10 ? ("0" + stepIdx) : String(stepIdx);
      var isFirstCap = stepIdx === 1;
      stepCardsHtml +=
        '<div class="step' + (isFirstCap ? ' active' : '') + '" id="vgStep_' + stepIdx + '" data-step="' + stepIdx + '">' +
          '<div class="head"><span class="num">STEP ' + capNumStr + '</span><span class="status" id="vgSt_' + stepIdx + '">' + (isFirstCap ? 'READY' : 'LOCKED') + '</span></div>' +
          '<h2>Human Captcha Verification</h2>' +
          '<p class="desc">Solve the arithmetic puzzle to verify you are human.</p>' +
          '<div class="math-box" id="vgMathQ">7 + 3 = ?</div>' +
          '<input type="number" id="vgCapInput" placeholder="Enter answer" ' + (isFirstCap ? '' : 'disabled') + ' />' +
          '<button type="button" id="vgBtn_' + stepIdx + '" ' + (isFirstCap ? '' : 'disabled') + ' onclick="vgVerifyCaptcha(' + stepIdx + ')">Verify Captcha</button>' +
        '</div>';
    }

    var safeSecret = JSON.stringify(secretVal);
    var safePw = JSON.stringify(password);
    var safeUnlockType = JSON.stringify(unlockType);

    return '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">' +
      '<title>Secure Verification Gateway</title>' +
      '<style>' +
      '*{margin:0;padding:0;box-sizing:border-box;}' +
      ':root{--bg:#03050b;--orange:#ff8500;--orange-light:#ffb347;--text:#f5f8ff;--muted:#7f8ca3;}' +
      'body{min-height:100vh;font-family:Inter,Arial,sans-serif;color:var(--text);background:#03050b;overflow-x:hidden;padding:20px 10px;}' +
      '.wrapper{position:relative;z-index:2;width:min(650px,100%);margin:auto;padding:24px 10px;}' +
      '.hero{text-align:center;padding-bottom:24px;}' +
      '.badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:50px;color:var(--orange-light);background:rgba(255,133,0,.1);border:1px solid rgba(255,133,0,.3);font-size:10px;font-weight:800;letter-spacing:1px;}' +
      'h1{margin-top:14px;font-size:32px;font-weight:800;color:#fff;}' +
      '.hero p{margin-top:8px;color:#718097;font-size:12px;line-height:1.6;}' +
      '.panel{padding:14px;border-radius:24px;background:rgba(12,18,30,.92);border:1px solid rgba(255,147,40,.2);box-shadow:0 30px 80px rgba(0,0,0,.6);}' +
      '.step{position:relative;padding:18px;margin-bottom:10px;border-radius:16px;background:rgba(16,24,38,.85);border:1px solid rgba(255,255,255,.06);transition:.35s ease;opacity:0.45;}' +
      '.step:last-child{margin-bottom:0;}' +
      '.step.active{opacity:1;border-color:var(--orange);box-shadow:0 0 20px rgba(255,133,0,.15);}' +
      '.step.done{opacity:0.95;border-color:rgba(0,255,102,.3);}' +
      '.head{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}' +
      '.num{color:var(--orange-light);font-size:10px;font-weight:800;letter-spacing:2px;}' +
      '.status{padding:4px 9px;border-radius:20px;color:#56647a;background:rgba(255,255,255,.03);font-size:9px;font-weight:800;}' +
      '.active .status{color:#000;background:var(--orange-light);}' +
      '.done .status{color:#000;background:#00ff66;}' +
      'h2{font-size:15px;font-weight:700;margin-bottom:4px;color:#fff;}' +
      '.desc{color:#718096;font-size:11px;line-height:1.6;margin-bottom:12px;}' +
      '.math-box{padding:12px;border-radius:10px;background:rgba(255,133,0,.08);border:1px solid rgba(255,133,0,.25);text-align:center;font-size:18px;font-weight:800;color:var(--orange-light);margin-bottom:10px;letter-spacing:2px;}' +
      'button{display:flex;align-items:center;justify-content:center;width:100%;min-height:42px;padding:0 16px;border:none;border-radius:10px;color:#fff;font-family:inherit;font-size:12px;font-weight:800;cursor:pointer;background:linear-gradient(120deg,#ff5e00,#ffad33);box-shadow:0 4px 15px rgba(255,133,0,.2);transition:.2s;}' +
      'button:hover:not(:disabled){filter:brightness(1.15);transform:translateY(-1px);}' +
      'button:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}' +
      'input{width:100%;height:44px;padding:0 12px;margin-bottom:10px;outline:none;border:1px solid rgba(255,147,40,.25);border-radius:10px;background:rgba(8,12,22,.9);color:#fff;font-size:13px;}' +
      '.unlock-box{display:none;margin-top:14px;padding:18px;border-radius:18px;background:rgba(0,255,102,.08);border:1px solid rgba(0,255,102,.35);text-align:center;}' +
      '.unlock-box.show{display:block;}' +
      '.key-display{padding:12px;margin:10px 0;border-radius:10px;background:#070b14;border:1px dashed #00ff66;color:#00ff66;font-family:monospace;font-size:14px;font-weight:800;word-break:break-all;}' +
      '</style></head><body>' +
      '<div class="wrapper">' +
        '<div class="hero"><span class="badge">SECURE VERIFICATION GATEWAY</span><h1>Access Gateway</h1><p>Complete all official actions to unlock your content.</p></div>' +
        '<div class="panel">' + stepCardsHtml +
          '<div class="unlock-box" id="vgUnlockBox">' +
            '<h2 style="color:#00ff66;margin-bottom:6px;">Verification Complete!</h2>' +
            '<p class="desc" style="margin-bottom:10px;">Your destination content is now unlocked below.</p>' +
            '<div id="vgUnlockContent"></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<script>' +
      'var TOTAL=' + totalSteps + ',TIMER=' + timerSec + ',PW=' + safePw + ',UTYPE=' + safeUnlockType + ',SECRET=' + safeSecret + ';' +
      'var n1=Math.floor(Math.random()*9)+2,n2=Math.floor(Math.random()*9)+1,ans=n1+n2;' +
      'var mq=document.getElementById("vgMathQ");if(mq)mq.textContent=n1+" + "+n2+" = ?";' +
      'function markDoneAndNext(step){' +
        'var cur=document.getElementById("vgStep_"+step),st=document.getElementById("vgSt_"+step),btn=document.getElementById("vgBtn_"+step);' +
        'if(cur){cur.classList.remove("active");cur.classList.add("done");}' +
        'if(st)st.textContent="DONE";if(btn)btn.disabled=true;' +
        'if(step<TOTAL){' +
          'var nxt=document.getElementById("vgStep_"+(step+1)),nst=document.getElementById("vgSt_"+(step+1)),nbtn=document.getElementById("vgBtn_"+(step+1));' +
          'if(nxt)nxt.classList.add("active");if(nst)nst.textContent="READY";if(nbtn)nbtn.disabled=false;' +
          'var pi=document.getElementById("vgPwInput");if(pi&&step+1===' + pwStepNum + ')pi.disabled=false;' +
          'var ci=document.getElementById("vgCapInput");if(ci&&step+1===' + capStepNum + ')ci.disabled=false;' +
        '}else{showFinalUnlock();}' +
      '}' +
      'function vgDoSocialStep(step,url){' +
        'if(url&&url!=="#")window.open(url,"_blank","noopener,noreferrer");' +
        'var btn=document.getElementById("vgBtn_"+step);if(!btn)return;' +
        'btn.disabled=true;var left=TIMER;btn.textContent="Verifying... "+left+"s";' +
        'var iv=setInterval(function(){left--;if(left>0){btn.textContent="Verifying... "+left+"s";}else{clearInterval(iv);btn.textContent="Completed";markDoneAndNext(step);}},1000);' +
      '}' +
      'function vgVerifyPassword(step){' +
        'var inp=document.getElementById("vgPwInput");if(!inp)return;' +
        'if(inp.value.trim()===PW){inp.disabled=true;markDoneAndNext(step);}else{alert("Incorrect Password!");}' +
      '}' +
      'function vgVerifyCaptcha(step){' +
        'var inp=document.getElementById("vgCapInput");if(!inp)return;' +
        'if(parseInt(inp.value,10)===ans){inp.disabled=true;markDoneAndNext(step);}else{alert("Wrong answer! Try again.");}' +
      '}' +
      'function showFinalUnlock(){' +
        'var box=document.getElementById("vgUnlockBox"),cnt=document.getElementById("vgUnlockContent");if(!box||!cnt)return;' +
        'box.classList.add("show");' +
        'if(UTYPE==="url"){' +
          'var u=SECRET.indexOf("http")===0?SECRET:("https://"+SECRET);' +
          'cnt.innerHTML=\'<button type="button" onclick="window.open(\\\'\'+u.replace(/\'/g,"\\\\\'")+\'\\\',\\\'_blank\\\',\\\'noopener,noreferrer\\\')">Open Unlocked Link</button>\';' +
        '}else{' +
          'cnt.innerHTML=\'<div class="key-display" id="vgKeyVal">\'+SECRET.replace(/</g,"&lt;")+\'</div><button type="button" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById(\\\'vgKeyVal\\\').textContent);this.textContent=\\\'Copied!\\\'">Copy Access Key</button>\';' +
        '}' +
      '}' +
      '<\/script></body></html>';
  }

  function decodeSharedGatewayHash(hashStr) {
    try {
      var searchStr = "";
      try { searchStr = window.location.search || ""; } catch (e) {}
      var params = new URLSearchParams(searchStr);
      var gwParam = params.get("gateway");
      if (gwParam) {
        try {
          var decodedJson = decodeURIComponent(atob(gwParam));
          var cfgFromParam = JSON.parse(decodedJson);
          if (cfgFromParam && typeof cfgFromParam === "object") {
            return buildGatewayHtmlFromCompactConfig(cfgFromParam);
          }
        } catch (e1) {
          try {
            var decodedJson2 = decodeURIComponent(atob(decodeURIComponent(gwParam)));
            var cfgFromParam2 = JSON.parse(decodedJson2);
            if (cfgFromParam2 && typeof cfgFromParam2 === "object") {
              return buildGatewayHtmlFromCompactConfig(cfgFromParam2);
            }
          } catch (e2) {}
        }
      }
      var gwsParam = params.get("gws");
      if (gwsParam) {
        var fromGwsParam = readShare(gwsParam);
        if (fromGwsParam) return fromGwsParam;
      }
      var h = String(hashStr || "");
      var idxGwP = h.indexOf("gateway=");
      if (idxGwP !== -1) {
        var rawGw = h.slice(idxGwP + 8).split("&")[0].split("#")[0];
        if (rawGw) {
          try {
            var cfgH = JSON.parse(decodeURIComponent(atob(decodeURIComponent(rawGw))));
            if (cfgH && typeof cfgH === "object") {
              return buildGatewayHtmlFromCompactConfig(cfgH);
            }
          } catch (e3) {}
        }
      }
      // #vgopen=1 → last Access Gateway stored by URL Copy / Open URL
      if (h.indexOf("#vgopen=") !== -1 || h.indexOf("vgopen=1") !== -1) {
        try {
          var last = localStorage.getItem("vg_last_opened_gw_html") || localStorage.getItem("vg_share_preview") || "";
          if (last && last.trim()) return last;
        } catch (e) {}
        try {
          var last2 = sessionStorage.getItem("vg_last_opened_gw_html") || sessionStorage.getItem("vg_share_preview") || "";
          if (last2 && last2.trim()) return last2;
        } catch (e) {}
        return "";
      }
      function readShare(sid) {
        if (!sid) return "";
        var stores = [];
        try { stores.push(localStorage); } catch (e) {}
        try { stores.push(sessionStorage); } catch (e) {}
        for (var i = 0; i < stores.length; i++) {
          try {
            var v = stores[i].getItem("vg_share_" + sid);
            if (v && v.trim()) return v;
          } catch (e) {}
        }
        for (var j = 0; j < stores.length; j++) {
          try {
            var last = stores[j].getItem("vg_last_opened_gw_html");
            if (last && last.trim()) return last;
          } catch (e) {}
        }
        return "";
      }
      // Compact cross-device gateway config: #vgc=BASE64_JSON
      var idxC = h.indexOf("#vgc=");
      if (idxC !== -1) {
        var encC = h.slice(idxC + 5).split("&")[0].split("#")[0];
        if (encC) {
          var b64c = encC.replace(/-/g, "+").replace(/_/g, "/");
          while (b64c.length % 4) b64c += "=";
          var binc = atob(b64c);
          var bytesc = new Uint8Array(binc.length);
          for (var ic = 0; ic < binc.length; ic++) bytesc[ic] = binc.charCodeAt(ic);
          var jsonStrC = new TextDecoder().decode(bytesc);
          var cfgObj = JSON.parse(jsonStrC);
          if (cfgObj && typeof cfgObj === "object") {
            return buildGatewayHtmlFromCompactConfig(cfgObj);
          }
        }
      }
      // Short id share: #gws=ID → load full HTML from storage
      var idxS = h.indexOf("#gws=");
      if (idxS !== -1) {
        var sid = h.slice(idxS + 5).split("&")[0].split("#")[0];
        return readShare(sid);
      }
      var idx = h.indexOf("#gw=");
      if (idx === -1) return "";
      var enc = h.slice(idx + 4).split("&")[0];
      if (!enc) return "";
      // Short id disguised as #gw=id
      if (enc.length < 80 && /^[A-Za-z0-9_-]+$/.test(enc)) {
        var fromShort = readShare(enc);
        if (fromShort) return fromShort;
      }
      var b64 = enc.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      return new TextDecoder().decode(bytes);
    } catch (e) {
      return "";
    }
  }

  function applySafeGatewayGuard(rawCode) {
    if (!rawCode) return "";
    var c = String(rawCode);
    c = c.replace(/(?:window\.)?location\.href\s*=\s*([^;\n}]+)/g, 'window.open($1, "_blank", "noopener,noreferrer")');
    c = c.replace(/(?:window\.)?location\.(?:assign|replace)\s*\(/g, 'window.open(');
    if (c.indexOf("<head>") !== -1 && c.indexOf("<base ") === -1) {
      c = c.replace("<head>", '<head><base target="_blank">');
    }
    /* Strip tool/template footers, social bars, page-nav so only Access Gateway UI remains */
    try {
      c = c.replace(/<footer[\s\S]*?<\/footer>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*bst-footer[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*bst-footer-social[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*bst-footer-links[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*bst-footer-bottom[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*israr-lab-article-section[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
      c = c.replace(/<nav[^>]*class=["'][^"']*vg-drawer[^"']*["'][^>]*>[\s\S]*?<\/nav>/gi, "");
      c = c.replace(/<div[^>]*class=["'][^"']*vg-overlay[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, "");
    } catch (e) {}
    /* Extra CSS: hide leftover template chrome inside gateway document */
    var hideCss = '<style id="vg-hide-template-chrome">footer,.bst-footer,.bst-footer-social,.bst-footer-links,.bst-footer-bottom,.bst-footer-copyright,.bst-footer-credit,.israr-lab-article-section,.vg-drawer,.vg-overlay,#main-footer,[class*="blog-pager"],[class*="footer"],[id*="footer"],[class*="social-icons"],[class*="back-to-top"],.back-to-top{display:none!important;visibility:hidden!important;height:0!important;overflow:hidden!important;}</style>';
    if (c.indexOf("vg-hide-template-chrome") === -1) {
      if (c.indexOf("</head>") !== -1) c = c.replace("</head>", hideCss + "</head>");
      else if (c.indexOf("<body") !== -1) c = c.replace(/<body([^>]*)>/i, "<body$1>" + hideCss);
      else c = hideCss + c;
    }
    if (c.indexOf("vg-safe-target-guard") === -1) {
      var g = '<script id="vg-safe-target-guard">(function(){document.addEventListener("click",function(e){var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;if(a){var h=a.getAttribute("href")||"";if(h&&h.charAt(0)!=="#"){a.setAttribute("target","_blank");a.setAttribute("rel","noopener noreferrer");}}},true);var origOpen=window.open;window.open=function(u,t,f){return origOpen?origOpen.call(window,u,"_blank",f||"noopener,noreferrer"):null;};})();<\/script>';
      c = c.indexOf("</body>") !== -1 ? c.replace("</body>", g + "</body>") : (c + g);
    }
    return c;
  }

  function wrapWithTopLeftBackButton(gatewayHtml) {
    var safeHtml = applySafeGatewayGuard(gatewayHtml);
    var backBtnHtml = '<button type="button" onclick="try{window.parent.location.hash=\'\';}catch(e){window.location.hash=\'\';}" style="position:fixed;top:10px;left:10px;z-index:2147483647;height:32px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,255,255,0.35);background:rgba(15,23,42,0.78);color:#fff;font-family:Arial,sans-serif;font-size:11.5px;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;box-shadow:0 2px 10px rgba(0,0,0,0.4);">&#8592; Back</button>';
    if (safeHtml.indexOf("</body>") !== -1) {
      return safeHtml.replace("</body>", backBtnHtml + "</body>");
    }
    return safeHtml + backBtnHtml;
  }

  function setGatewayOnlyMode(on) {
    try {
      if (on) {
        document.documentElement.classList.add("vg-gateway-only");
        document.body.classList.add("vg-gateway-only");
      } else {
        document.documentElement.classList.remove("vg-gateway-only");
        document.body.classList.remove("vg-gateway-only");
      }
    } catch (e) {}
  }

  try {
    if (window.location && window.location.href && window.location.href.indexOf("http") === 0) {
      var curClean = window.location.href.split("#")[0].split("?")[0];
      if (curClean.indexOf("pikitemplates") === -1) {
        localStorage.setItem("vg_tool_exact_page_url", curClean);
      }
    }
  } catch (e) {}

  function renderSharedOrBuilder() {
    var rawSearch = window.location.search || "";
    var rawHash = window.location.hash || "";
    var wantsGateway = (rawSearch.indexOf("gateway=") !== -1) || (rawSearch.indexOf("gws=") !== -1) || (rawSearch.indexOf("vgopen=1") !== -1) || (rawHash.indexOf("gateway=") !== -1) || (rawHash.indexOf("#vgc=") !== -1) || (rawHash.indexOf("#gws=") !== -1) || (rawHash.indexOf("#gw=") !== -1) || (rawHash.indexOf("#vgopen=") !== -1) || (rawHash.indexOf("vgopen=1") !== -1);
    var sharedHtml = decodeSharedGatewayHash(rawHash);
    if (sharedHtml && sharedHtml.trim()) {
      // Pure Access Gateway only — hide Blogger template/footer/social completely
      setGatewayOnlyMode(true);
      frame.srcdoc = applySafeGatewayGuard(sharedHtml);
      return;
    }
    if (wantsGateway) {
      setGatewayOnlyMode(true);
      frame.srcdoc = '<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Gateway</title></head><body style="margin:0;background:#0a0a1a;color:#fff;font-family:Arial,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px;text-align:center;"><div><div style="font-size:18px;font-weight:800;margin-bottom:10px;">Access Gateway not found</div><div style="font-size:13px;color:#b8c0d0;line-height:1.5;">This share link was created on another device or storage was cleared.<br>Please open it from the same browser where it was generated, or generate again.</div><button type="button" onclick="location.hash=\'\'" style="margin-top:18px;height:36px;padding:0 16px;border:none;border-radius:8px;background:linear-gradient(120deg,#ff5e00,#ffad33);color:#fff;font-weight:800;cursor:pointer;">Back to Tool</button></div></body></html>';
      return;
    }
    // Normal tool view — show full page + template is fine
    setGatewayOnlyMode(false);
    frame.srcdoc = "<!DOCTYPE html>\n" + doc.documentElement.outerHTML;
  }

  renderSharedOrBuilder();
  window.addEventListener("hashchange", function() {
    renderSharedOrBuilder();
  });

  /* ===== Mobile/Hardware Back Button Trap (APK page → Home cards, site se bahar nahi) =====
     Parent window history me extra entry push karke system Back button ko
     iframe ke home view pe le jata hai (Blogger + srcdoc ke liye).
  */
  var bstTrapActive = false;

  window.bstPushAppTrap = function () {
    try {
      // Flag only – actual history entry iframe side #apk se hoti hai (double entry avoid)
      if (bstTrapActive) return false;
      bstTrapActive = true;
      return true;
    } catch (e) { return false; }
  };

  window.bstClearAppTrap = function () {
    var was = bstTrapActive;
    bstTrapActive = false;
    return was;
  };

  window.addEventListener("popstate", function (e) {
    var isTrap = (e.state && e.state.bstAppTrap) || bstTrapActive;
    if (isTrap) {
      bstTrapActive = false;
      try {
        if (frame && frame.contentWindow) {
          if (typeof frame.contentWindow.bstForceHome === "function") {
            frame.contentWindow.bstForceHome();
          } else {
            frame.contentWindow.postMessage({ type: "bst-go-home", source: "parent-trap" }, "*");
          }
        }
      } catch (err) {
        try {
          if (frame && frame.contentWindow) {
            frame.contentWindow.postMessage({ type: "bst-go-home", source: "parent-trap" }, "*");
          }
        } catch (err2) {}
      }
    }
  });

})();

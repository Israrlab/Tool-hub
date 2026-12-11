
//<![CDATA[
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
  e.preventDefault();
  e.stopPropagation();
  if (drawer.classList.contains("open")) closeDrawer();
  else openDrawer();
  }
  );
  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function(e) { if (e.key === "Escape") closeDrawer(); });
  var mHist = document.getElementById("vg-menu-history");
  if (mHist) mHist.addEventListener("click", function(e) {
  e.preventDefault();
  closeDrawer();
  var sec = document.getElementById("historySectionBox");
  if (sec) sec.scrollIntoView({
  behavior: "smooth", block: "start" }
  );
  }
  );
  var mRec = document.getElementById("vg-menu-recovery");
  if (mRec) mRec.addEventListener("click", function(e) {
  e.preventDefault();
  closeDrawer();
  var btn = document.getElementById("recoveryModalBtn");
  if (btn) btn.click();
  }
  );
  var mBak = document.getElementById("vg-menu-backup");
  if (mBak) mBak.addEventListener("click", function(e) {
  e.preventDefault();
  closeDrawer();
  var btn = document.getElementById("backupModalBtn");
  if (btn) btn.click();
  }
  );
})();
/* 2. 30 VIP THEMES & DARK/LIGHT MODE */
(function() {
  var upperThemes = [
    {
  accent: "#a5b4fc", border: "rgba(99,102,241,0.38)", bg: "#0a0a1a",
  panel: "linear-gradient(145deg,#171738,#0a0a1a)", card: "linear-gradient(145deg,#252554,#0f0f26)",
  btn: "linear-gradient(135deg,#343473,#151536)", header: "linear-gradient(115deg,#4f46e5 0%,#6366f1 50%,#a5b4fc 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(99,102,241,0.2),transparent 42%),linear-gradient(135deg,#0a0a1a 0%,#171738 100%)" }
  ,
    {
  accent: "#c084fc", border: "rgba(147,51,234,0.38)", bg: "#050508",
  panel: "linear-gradient(145deg,#18122b,#090614)", card: "linear-gradient(145deg,#23193a,#100b1e)",
  btn: "linear-gradient(135deg,#2e1a47,#130922)", header: "linear-gradient(115deg,#9333ea 0%,#c084fc 50%,#f43f5e 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(147,51,234,0.2),transparent 42%),linear-gradient(135deg,#0f081c 0%,#1a0b2e 100%)" }
  ,
    {
  accent: "#34d399", border: "rgba(16,185,129,0.38)", bg: "#02120a",
  panel: "linear-gradient(145deg,#062816,#02120a)", card: "linear-gradient(145deg,#0b3820,#041a0e)",
  btn: "linear-gradient(135deg,#0f4a29,#052112)", header: "linear-gradient(115deg,#059669 0%,#10b981 50%,#34d399 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(16,185,129,0.2),transparent 42%),linear-gradient(135deg,#02120a 0%,#062816 100%)" }
  ,
    {
  accent: "#c084fc", border: "rgba(147,51,234,0.38)", bg: "#10071a",
  panel: "linear-gradient(145deg,#241038,#10071a)", card: "linear-gradient(145deg,#381856,#1b0c2b)",
  btn: "linear-gradient(135deg,#4b2075,#220e36)", header: "linear-gradient(115deg,#6b21a8 0%,#9333ea 50%,#c084fc 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(147,51,234,0.2),transparent 42%),linear-gradient(135deg,#10071a 0%,#241038 100%)" }
  ,
    {
  accent: "#fca5a5", border: "rgba(239,68,68,0.38)", bg: "#140505",
  panel: "linear-gradient(145deg,#2b0f0f,#140505)", card: "linear-gradient(145deg,#451717,#1f0808)",
  btn: "linear-gradient(135deg,#5c2020,#260a0a)", header: "linear-gradient(115deg,#dc2626 0%,#ef4444 50%,#fca5a5 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(239,68,68,0.2),transparent 42%),linear-gradient(135deg,#140505 0%,#2b0f0f 100%)" }
  ,
    {
  accent: "#38bdf8", border: "rgba(14,165,233,0.38)", bg: "#02101a",
  panel: "linear-gradient(145deg,#0a2538,#02101a)", card: "linear-gradient(145deg,#0f3754,#051b2b)",
  btn: "linear-gradient(135deg,#164a70,#082236)", header: "linear-gradient(115deg,#0284c7 0%,#0ea5e9 50%,#38bdf8 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(14,165,233,0.2),transparent 42%),linear-gradient(135deg,#02101a 0%,#0a2538 100%)" }
  ,
    {
  accent: "#fcd34d", border: "rgba(245,158,11,0.38)", bg: "#171203",
  panel: "linear-gradient(145deg,#332706,#171203)", card: "linear-gradient(145deg,#52400a,#211904)",
  btn: "linear-gradient(135deg,#6e550d,#2d2306)", header: "linear-gradient(115deg,#d97706 0%,#f59e0b 50%,#fcd34d 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(245,158,11,0.2),transparent 42%),linear-gradient(135deg,#171203 0%,#332706 100%)" }
  ,
    {
  accent: "#9ca3af", border: "rgba(156,163,175,0.35)", bg: "#111111",
  panel: "linear-gradient(145deg,#222222,#111111)", card: "linear-gradient(145deg,#333333,#1a1a1a)",
  btn: "linear-gradient(135deg,#444444,#222222)", header: "linear-gradient(115deg,#374151 0%,#4b5563 50%,#9ca3af 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(107,114,128,0.2),transparent 42%),linear-gradient(135deg,#111111 0%,#222222 100%)" }
  ,
    {
  accent: "#5eead4", border: "rgba(20,184,166,0.38)", bg: "#011616",
  panel: "linear-gradient(145deg,#032d2d,#011616)", card: "linear-gradient(145deg,#064545,#021f1f)",
  btn: "linear-gradient(135deg,#095c5c,#032d2d)", header: "linear-gradient(115deg,#0d9488 0%,#14b8a6 50%,#5eead4 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(20,184,166,0.2),transparent 42%),linear-gradient(135deg,#011616 0%,#032d2d 100%)" }
  ,
    {
  accent: "#e879f9", border: "rgba(192,132,252,0.38)", bg: "#16061a",
  panel: "linear-gradient(145deg,#2e0d36,#16061a)", card: "linear-gradient(145deg,#471454,#210826)",
  btn: "linear-gradient(135deg,#5e1c6e,#2c0b33)", header: "linear-gradient(115deg,#a21caf 0%,#c084fc 50%,#e879f9 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(192,132,252,0.2),transparent 42%),linear-gradient(135deg,#16061a 0%,#2e0d36 100%)" }
  ,
    {
  accent: "#bef264", border: "rgba(132,204,22,0.38)", bg: "#081404",
  panel: "linear-gradient(145deg,#132e09,#081404)", card: "linear-gradient(145deg,#1f470e,#0d2106)",
  btn: "linear-gradient(135deg,#2b6114,#122b08)", header: "linear-gradient(115deg,#65a30d 0%,#84cc16 50%,#bef264 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(132,204,22,0.2),transparent 42%),linear-gradient(135deg,#081404 0%,#132e09 100%)" }
  ,
    {
  accent: "#fdba74", border: "rgba(249,115,22,0.38)", bg: "#1a0808",
  panel: "linear-gradient(145deg,#381212,#1a0808)", card: "linear-gradient(145deg,#591d1d,#260c0c)",
  btn: "linear-gradient(135deg,#752626,#331010)", header: "linear-gradient(115deg,#ea580c 0%,#f97316 50%,#fdba74 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(249,115,22,0.2),transparent 42%),linear-gradient(135deg,#1a0808 0%,#381212 100%)" }
  ,
    {
  accent: "#ffb347", border: "rgba(255,147,40,0.28)", bg: "#090d16",
  panel: "linear-gradient(145deg,#151b2a,#0c111d)", card: "linear-gradient(145deg,#211e1b,#121722)",
  btn: "linear-gradient(135deg,#1f293d,#111827)", header: "linear-gradient(115deg,#e95a00 0%,#ff8500 45%,#ffb347 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(255,133,0,0.16),transparent 42%),linear-gradient(135deg,#101827 0%,#17152b 48%,#101827 100%)" }
  ,
    {
  accent: "#f472b6", border: "rgba(219,39,119,0.38)", bg: "#1c040d",
  panel: "linear-gradient(145deg,#3d091d,#1c040d)", card: "linear-gradient(145deg,#5e0e2d,#2a0614)",
  btn: "linear-gradient(135deg,#7d133c,#38081b)", header: "linear-gradient(115deg,#be185d 0%,#db2777 50%,#f472b6 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(219,39,119,0.2),transparent 42%),linear-gradient(135deg,#1c040d 0%,#3d091d 100%)" }
  ,
    {
  accent: "#7dd3fc", border: "rgba(2,132,199,0.38)", bg: "#0a1118",
  panel: "linear-gradient(145deg,#132232,#0a1118)", card: "linear-gradient(145deg,#1d364f,#0f1b26)",
  btn: "linear-gradient(135deg,#284c6e,#142536)", header: "linear-gradient(115deg,#0369a1 0%,#0284c7 50%,#7dd3fc 100%)",
  footer: "radial-gradient(circle at 0% 0%,rgba(2,132,199,0.2),transparent 42%),linear-gradient(135deg,#0a1118 0%,#132232 100%)" }
  ,
    {
  accent: "#fbbf24", border: "rgba(251,191,36,0.38)", bg: "#100b04",
  panel: "linear-gradient(145deg,#2a1c08,#100b04)", card: "linear-gradient(145deg,#49300b,#2a1c08)",
  btn: "linear-gradient(135deg,#60420d,#2a1c08)", header: "linear-gradient(115deg,#b77908 0%,#fbbf24 100%)",
  footer: "radial-gradient(circle at 0% 0%,#b7790833,transparent 48%),linear-gradient(135deg,#100b04,#2a1c08)" }
  ,
    {
  accent: "#bae6fd", border: "rgba(56,189,248,0.38)", bg: "#07131f",
  panel: "linear-gradient(145deg,#102a40,#07131f)", card: "linear-gradient(145deg,#183d59,#102a40)",
  btn: "linear-gradient(135deg,#205578,#102a40)", header: "linear-gradient(115deg,#0284c7 0%,#bae6fd 100%)",
  footer: "radial-gradient(circle at 0% 0%,#0284c733,transparent 48%),linear-gradient(135deg,#07131f,#102a40)" }
  ,
    {
  accent: "#f9a8d4", border: "rgba(244,114,182,0.38)", bg: "#1b0912",
  panel: "linear-gradient(145deg,#351324,#1b0912)", card: "linear-gradient(145deg,#4a1b31,#351324)",
  btn: "linear-gradient(135deg,#642342,#351324)", header: "linear-gradient(115deg,#db2777 0%,#f9a8d4 100%)",
  footer: "radial-gradient(circle at 0% 0%,#db277733,transparent 48%),linear-gradient(135deg,#1b0912,#351324)" }
  ,
    {
  accent: "#99f6e4", border: "rgba(20,184,166,0.38)", bg: "#04191b",
  panel: "linear-gradient(145deg,#073235,#04191b)", card: "linear-gradient(145deg,#0b4546,#073235)",
  btn: "linear-gradient(135deg,#12615c,#073235)", header: "linear-gradient(115deg,#14b8a6 0%,#99f6e4 100%)",
  footer: "radial-gradient(circle at 0% 0%,#14b8a633,transparent 48%),linear-gradient(135deg,#04191b,#073235)" }
  ,
    {
  accent: "#93c5fd", border: "rgba(59,130,246,0.38)", bg: "#050c27",
  panel: "linear-gradient(145deg,#101c48,#050c27)", card: "linear-gradient(145deg,#192b63,#101c48)",
  btn: "linear-gradient(135deg,#253d86,#101c48)", header: "linear-gradient(115deg,#3b82f6 0%,#93c5fd 100%)",
  footer: "radial-gradient(circle at 0% 0%,#3b82f633,transparent 48%),linear-gradient(135deg,#050c27,#101c48)" }
  ,
    {
  accent: "#fdba74", border: "rgba(251,146,60,0.38)", bg: "#190d08",
  panel: "linear-gradient(145deg,#32190e,#190d08)", card: "linear-gradient(145deg,#4c2515,#32190e)",
  btn: "linear-gradient(135deg,#68351b,#32190e)", header: "linear-gradient(115deg,#c26932 0%,#fdba74 100%)",
  footer: "radial-gradient(circle at 0% 0%,#c2693233,transparent 48%),linear-gradient(135deg,#190d08,#32190e)" }
  ,
    {
  accent: "#c4b5fd", border: "rgba(139,92,246,0.38)", bg: "#10091e",
  panel: "linear-gradient(145deg,#201039,#10091e)", card: "linear-gradient(145deg,#301653,#201039)",
  btn: "linear-gradient(135deg,#432070,#201039)", header: "linear-gradient(115deg,#8b5cf6 0%,#c4b5fd 100%)",
  footer: "radial-gradient(circle at 0% 0%,#8b5cf633,transparent 48%),linear-gradient(135deg,#10091e,#201039)" }
  ,
    {
  accent: "#a7f3d0", border: "rgba(16,185,129,0.38)", bg: "#04130e",
  panel: "linear-gradient(145deg,#09271b,#04130e)", card: "linear-gradient(145deg,#103c29,#09271b)",
  btn: "linear-gradient(135deg,#185338,#09271b)", header: "linear-gradient(115deg,#059669 0%,#a7f3d0 100%)",
  footer: "radial-gradient(circle at 0% 0%,#05966933,transparent 48%),linear-gradient(135deg,#04130e,#09271b)" }
  ,
    {
  accent: "#fda4af", border: "rgba(225,29,72,0.38)", bg: "#1a0610",
  panel: "linear-gradient(145deg,#340b20,#1a0610)", card: "linear-gradient(145deg,#4b102d,#340b20)",
  btn: "linear-gradient(135deg,#67153e,#340b20)", header: "linear-gradient(115deg,#e11d48 0%,#fda4af 100%)",
  footer: "radial-gradient(circle at 0% 0%,#e11d4833,transparent 48%),linear-gradient(135deg,#1a0610,#340b20)" }
  ,
    {
  accent: "#fde68a", border: "rgba(245,158,11,0.38)", bg: "#1a1002",
  panel: "linear-gradient(145deg,#332006,#1a1002)", card: "linear-gradient(145deg,#4b2d08,#332006)",
  btn: "linear-gradient(135deg,#68400a,#332006)", header: "linear-gradient(115deg,#f59e0b 0%,#fde68a 100%)",
  footer: "radial-gradient(circle at 0% 0%,#f59e0b33,transparent 48%),linear-gradient(135deg,#1a1002,#332006)" }
  ,
    {
  accent: "#cbd5e1", border: "rgba(148,163,184,0.35)", bg: "#0a111a",
  panel: "linear-gradient(145deg,#172331,#0a111a)", card: "linear-gradient(145deg,#223548,#172331)",
  btn: "linear-gradient(135deg,#2e465d,#172331)", header: "linear-gradient(115deg,#64748b 0%,#cbd5e1 100%)",
  footer: "radial-gradient(circle at 0% 0%,#64748b33,transparent 48%),linear-gradient(135deg,#0a111a,#172331)" }
  ,
    {
  accent: "#d9f99d", border: "rgba(132,204,22,0.38)", bg: "#091303",
  panel: "linear-gradient(145deg,#172b08,#091303)", card: "linear-gradient(145deg,#25420c,#172b08)",
  btn: "linear-gradient(135deg,#365e11,#172b08)", header: "linear-gradient(115deg,#84cc16 0%,#d9f99d 100%)",
  footer: "radial-gradient(circle at 0% 0%,#84cc1633,transparent 48%),linear-gradient(135deg,#091303,#172b08)" }
  ,
    {
  accent: "#f5d0fe", border: "rgba(192,132,252,0.38)", bg: "#190b17",
  panel: "linear-gradient(145deg,#30152b,#190b17)", card: "linear-gradient(145deg,#48203f,#30152b)",
  btn: "linear-gradient(135deg,#612b53,#30152b)", header: "linear-gradient(115deg,#c084fc 0%,#f5d0fe 100%)",
  footer: "radial-gradient(circle at 0% 0%,#c084fc33,transparent 48%),linear-gradient(135deg,#190b17,#30152b)" }
  ,
    {
  accent: "#fdba74", border: "rgba(249,115,22,0.38)", bg: "#190805",
  panel: "linear-gradient(145deg,#35110a,#190805)", card: "linear-gradient(145deg,#4e190d,#35110a)",
  btn: "linear-gradient(135deg,#6d2412,#35110a)", header: "linear-gradient(115deg,#f97316 0%,#fdba74 100%)",
  footer: "radial-gradient(circle at 0% 0%,#f9731633,transparent 48%),linear-gradient(135deg,#190805,#35110a)" }
  ,
    {
  accent: "#a5f3fc", border: "rgba(6,182,212,0.38)", bg: "#041317",
  panel: "linear-gradient(145deg,#09272d,#041317)", card: "linear-gradient(145deg,#10383f,#09272d)",
  btn: "linear-gradient(135deg,#174c55,#09272d)", header: "linear-gradient(115deg,#06b6d4 0%,#a5f3fc 100%)",
  footer: "radial-gradient(circle at 0% 0%,#06b6d433,transparent 48%),linear-gradient(135deg,#041317,#09272d)" }
  ];
  var idx = 1;
  try { idx = parseInt(localStorage.getItem("israr_tshadow_theme_idx") || "1",
  10) || 1; } catch (e) {}
  if (idx < 1 || idx > 30) idx = 1;
  var darkOn = true;
  try { darkOn = localStorage.getItem("israr_tshadow_darkmode") !== "false"; } catch (e) {}
  window.getCurrentThemeState = function() { return { idx: idx, darkOn: darkOn }; };
  window.setThemeStateFromBackup = function(newIdx, newDark) {
  if (Number.isInteger(Number(newIdx)) && Number(newIdx) >= 1 && Number(newIdx) <= 30) idx = Number(newIdx);
  if (typeof newDark === "boolean") darkOn = newDark;
  try {
  localStorage.setItem("israr_tshadow_theme_idx", String(idx));
  localStorage.setItem("israr_tshadow_darkmode", String(darkOn));
  }
  catch (e) {
  }
  syncUpperTheme(idx);
  }
  ;
  function syncUpperTheme(targetIdx) {
    if (targetIdx) idx = targetIdx;
    try { localStorage.setItem("israr_tshadow_theme_idx", String(idx)); } catch (e) {}
    var disp = document.getElementById("themeIndexDisplay"); if (disp) disp.textContent = String(idx);
    var st = document.getElementById("darkmodeStatus"); if (st) st.textContent = darkOn ? "On" : "Off";
    var lightLinkColors = ["#4f46e5","#9333ea","#059669","#7e22ce",
  "#dc2626","#0284c7","#d97706","#374151","#0d9488","#a21caf","#4d7c0f",
  "#ea580c","#e95a00","#be185d","#0369a1","#b45309","#0284c7","#db2777",
  "#0f766e","#2563eb","#c2410c","#7c3aed","#047857","#e11d48","#d97706",
  "#475569","#65a30d","#9333ea","#ea580c","#0891b2"];
    document.documentElement.style.setProperty("--link-light-accent",
  lightLinkColors[idx - 1] || "#4f46e5");
    if (!darkOn) {
  document.body.classList.add("light-mode");
  ["--bg","--panel-bg","--card-bg","--btn-bg","--header-bg","--footer-bg",
  "--accent","--border"].forEach(function(v) {
  document.documentElement.style.removeProperty(v);
  }
  );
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
  window.toggleDarkMode = function() {
  darkOn = !darkOn;
  try {
  localStorage.setItem("israr_tshadow_darkmode", String(darkOn));
  }
  catch (e) {
  }
  syncUpperTheme(idx);
  }
  ;
  var themeBtn = document.getElementById("vipThemeCycleBtn");
  if (themeBtn) themeBtn.addEventListener("click", window.applyVipThemeMain);
  var darkBtn = document.getElementById("themeToggleBtn");
  if (darkBtn) darkBtn.addEventListener("click", window.toggleDarkMode);
  syncUpperTheme(idx);
})();
/* 3. BACKGROUND BUBBLE CANVAS */
(function() {
  var canvas = document.getElementById("bubble"); if (!canvas) return;
  var ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  window.addEventListener("resize", function() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  }
  );
  function Bubble(x, y, r, s) {
  this.x = x;
  this.y = y;
  this.r = r;
  this.s = s;
  this.d = Math.random() * 0.5 - 0.25;
  this.t = Math.random() * 100;
  }
  Bubble.prototype.draw = function() {
  var sc = 0.7 + Math.sin(this.t * 0.05) * 0.3, al = 0.25 * (0.5 + sc * 0.5);
  var g = ctx.createRadialGradient(this.x, this.y, this.r * 0.2, this.x, this.y, this.r);
  g.addColorStop(0, "rgba(255,255,255," + al + ")");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.beginPath();
  ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  }
  ;
  Bubble.prototype.upd = function() {
  this.y -= this.s;
  this.x += this.d;
  this.t += 1;
  if (this.y + this.r < 0) {
  this.r = Math.random() * 3 + 3;
  this.x = Math.random() * canvas.width;
  this.y = canvas.height + this.r;
  this.s = Math.random() * 0.25 + 0.05;
  }
  this.draw();
  }
  ;
  var bubbles = [];
  for (var i = 0;
  i < 18;
  i++) bubbles.push(new Bubble(Math.random() * canvas.width, Math.random() * canvas.height,
  Math.random() * 3 + 3, Math.random() * 0.25 + 0.05));
  (function anim() {
  requestAnimationFrame(anim);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (var j = 0;
  j < bubbles.length;
  j++) bubbles[j].upd();
  }
  )();
})();
//]]>


//<![CDATA[
/* 4. HTML CODE CONVERT PRO CORE LOGIC */
(function initHtmlCodeConvertProTool() {
  if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHtmlCodeConvertProTool);
  return;
  }
  var HISTORY_KEY = "israr_html_converter_history_v2";
  var RECOVERY_KEY = "israr_html_converter_recovery_v3";
  var inputEl = document.getElementById("html-code-input");
  var outputEl = document.getElementById("result-output-box");
  var generateBtn = document.getElementById("generate-btn");
  var btnProgress = document.getElementById("btn-progress");
  var btnContent = document.getElementById("btn-content");
  var clearInputBtn = document.getElementById("clear-input-btn");
  var clearResultBtn = document.getElementById("clear-result-btn");
  var copyResultBtn = document.getElementById("copy-result-btn");
  var saveResultBtn = document.getElementById("save-result-btn");
  var historyList = document.getElementById("html-converter-historyList");
  var historyCount = document.getElementById("history-count");
  var historySearchInput = document.getElementById("historySearchInput");
  var historyAllDeleteBtn = document.getElementById("historyAllDeleteBtn");
  var toast = document.getElementById("toast");
  var historyData = [];
  var recoveryTrash = [];
  var isConverting = false;
  try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
  try {
  recoveryTrash = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || [];
  }
  catch (e) {
  recoveryTrash = [];
  }
  function showToast(msg) {
  if (!toast) return;
  toast.textContent = msg;
  toast.style.bottom = "20px";
  setTimeout(function() {
  toast.style.bottom = "-100px";
  }
  , 2200);
  }
  function escapeHtml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;"); }
  function getRelatedActivity() {
  try {
  return JSON.parse(localStorage.getItem("israr_lab_related_activity") || "[]");
  }
  catch (e) {
  return [];
  }
  }
  function addUserActivity(action, title, url) {
  try {
  var list = getRelatedActivity();
  var cleanTitle = String(title || "").trim();
  if (!cleanTitle) return;
  list.unshift({
  action: String(action || "Activity"), title: cleanTitle, url: String(url || ""),
  time: Date.now() }
  );
  if (list.length > 200) list = list.slice(0, 200);
  localStorage.setItem("israr_lab_related_activity", JSON.stringify(list));
  }
  catch (e) {
  }
  }
  var previewWrap = document.getElementById("html-live-preview-wrap");
  var previewFrame = document.getElementById("html-live-preview-frame");
  var tabCodeBtn = document.getElementById("tab-code-btn");
  var tabPreviewBtn = document.getElementById("tab-preview-btn");
  var currentOutputMode = "code";

  function decodeEntitiesForPreview(str) {
    var txt = document.createElement("textarea");
    txt.innerHTML = String(str || "");
    return txt.value;
  }

  function setOutputMode(mode) {
    currentOutputMode = mode === "preview" ? "preview" : "code";
    if (tabCodeBtn) tabCodeBtn.classList.toggle("active", currentOutputMode === "code");
    if (tabPreviewBtn) tabPreviewBtn.classList.toggle("active", currentOutputMode === "preview");
    if (currentOutputMode === "preview") {
      if (outputEl) outputEl.style.display = "none";
      if (previewWrap) previewWrap.style.display = "block";
    } else {
      if (previewWrap) previewWrap.style.display = "none";
      if (outputEl) outputEl.style.display = "block";
    }
  }

  function updateLivePreview(rawOrConverted) {
    if (!previewFrame) return;
    var codeStr = String(rawOrConverted || "").trim();
    if (!codeStr) {
      previewFrame.srcdoc = "";
      setOutputMode("code");
      return;
    }
    var htmlToRender = (inputEl && inputEl.value.trim()) ? inputEl.value : decodeEntitiesForPreview(codeStr);
    previewFrame.srcdoc = htmlToRender;
  }

  if (tabCodeBtn) {
    tabCodeBtn.addEventListener("click", function() {
      setOutputMode("code");
    });
  }

  if (tabPreviewBtn) {
    tabPreviewBtn.addEventListener("click", function() {
      var val = (outputEl && outputEl.value.trim()) ? outputEl.value.trim() : (inputEl && inputEl.value.trim() ? inputEl.value.trim() : "");
      if (!val) {
        showToast("Please paste or convert code first");
        return;
      }
      updateLivePreview(val);
      setOutputMode("preview");
    });
  }
  function copyTextReliable(text) {
    if (!text) return false;
    var copied = false;
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      ta.setSelectionRange(0, text.length);
      copied = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {}
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(function() {});
      copied = true;
    }
    return copied;
  }
  function convertHTML(text) {
  return String(text || "").replace(/[<>"'&]/g, function(m) {
    switch (m) {
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      case "'": return "&#039;";
      case "&": return "&amp;";
      default: return m;
    }
  });
}
  var redoInputBtn = document.getElementById("redo-input-btn");
  var copyInputBtn = document.getElementById("copy-input-btn");
  var pasteInputBtn = document.getElementById("paste-input-btn");
  var inputUndoStack = [];
  var inputRedoStack = [];
  var lastKnownInputVal = inputEl ? inputEl.value : "";

  if (inputEl) {
    inputEl.addEventListener("input", function() {
      if (inputEl.value !== lastKnownInputVal) {
        inputUndoStack.push(lastKnownInputVal);
        if (inputUndoStack.length > 50) inputUndoStack.shift();
        lastKnownInputVal = inputEl.value;
        inputRedoStack = [];
      }
    });
  }

  if (clearInputBtn) {
    clearInputBtn.addEventListener("click", function() {
      if (inputEl) {
        if (inputEl.value !== "") {
          inputRedoStack.push(inputEl.value);
          inputUndoStack.push(inputEl.value);
        }
        inputEl.value = "";
        lastKnownInputVal = "";
        inputEl.focus();
      }
      showToast("Input cleared");
    });
  }

  if (redoInputBtn) {
    redoInputBtn.addEventListener("click", function() {
      if (!inputEl) return;
      try {
        inputEl.focus();
        if (document.queryCommandEnabled && document.queryCommandEnabled("redo")) {
          var ok = document.execCommand("redo");
          if (ok && inputEl.value !== lastKnownInputVal) {
            lastKnownInputVal = inputEl.value;
            showToast("Redo \u2713");
            return;
          }
        }
      } catch (e) {}
      if (inputRedoStack.length > 0) {
        var nextVal = inputRedoStack.pop();
        inputUndoStack.push(inputEl.value);
        inputEl.value = nextVal;
        lastKnownInputVal = nextVal;
        showToast("Redo \u2713");
      } else if (inputUndoStack.length > 0) {
        var prevVal = inputUndoStack.pop();
        inputRedoStack.push(inputEl.value);
        inputEl.value = prevVal;
        lastKnownInputVal = prevVal;
        showToast("Restored \u2713");
      } else {
        showToast("Nothing to redo");
      }
    });
  }

  if (copyInputBtn) {
    copyInputBtn.addEventListener("click", function() {
      var val = inputEl ? inputEl.value : "";
      if (!val) { showToast("Nothing to copy"); return; }
      copyTextReliable(val);
      var orig = copyInputBtn.innerHTML;
      copyInputBtn.innerHTML = '<i class="fas fa-check"></i> Copied';
      setTimeout(function() { copyInputBtn.innerHTML = orig; }, 1400);
      showToast("Input copied \u2713");
    });
  }

  if (pasteInputBtn) {
    pasteInputBtn.addEventListener("click", function() {
      if (!inputEl) return;
      inputEl.focus();
      if (navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(function(clipText) {
          if (clipText) {
            inputUndoStack.push(inputEl.value);
            inputEl.value = clipText;
            lastKnownInputVal = clipText;
            inputRedoStack = [];
            showToast("Pasted \u2713");
          } else {
            showToast("Clipboard is empty");
          }
        }).catch(function() {
          try {
            if (document.execCommand("paste")) {
              lastKnownInputVal = inputEl.value;
              showToast("Pasted \u2713");
              return;
            }
          } catch (e) {}
          showToast("Long press box & tap Paste");
        });
      } else {
        try {
          if (document.execCommand("paste")) {
            lastKnownInputVal = inputEl.value;
            showToast("Pasted \u2713");
            return;
          }
        } catch (e) {}
        showToast("Long press box & tap Paste");
      }
    });
  }
  if (clearResultBtn) {
  clearResultBtn.addEventListener("click", function() {
  if (outputEl) outputEl.value = "";
  updateLivePreview("");
  showToast("Result cleared");
  }
  );
  }
  if (generateBtn) {
    generateBtn.addEventListener("click", function() {
      if (isConverting) return;
      var code = inputEl ? inputEl.value.trim() : "";
      if (!code) { showToast("Please paste HTML or script code first"); return; }
      isConverting = true;
      generateBtn.disabled = true;
      var originalContent = '<i class="fas fa-cogs"></i> Convert Code';
      if (btnProgress) btnProgress.style.width = "0%";
      if (btnContent) {
        btnContent.innerHTML = '<span class="loader-cont"><span class="loader"></span><span class="loader-num" id="hc-loader-num">1</span></span>';
      }
      var numEl = document.getElementById("hc-loader-num");
      var duration = 1000;
      var startTime = performance.now();
      function step(now) {
        var elapsed = now - startTime;
        var pct = Math.min(99, Math.max(1, Math.floor((elapsed / duration) * 99) + 1));
        if (elapsed >= duration) pct = 99;
        if (numEl) numEl.textContent = String(pct);
        if (btnProgress) btnProgress.style.width = pct + "%";
        if (elapsed < duration) {
          requestAnimationFrame(step);
        } else {
          var converted = convertHTML(inputEl.value);
          if (outputEl) outputEl.value = converted;
          updateLivePreview(converted);
          setOutputMode("code");
          if (btnContent) btnContent.innerHTML = originalContent;
          if (btnProgress) btnProgress.style.width = "0%";
          generateBtn.disabled = false;
          isConverting = false;
          addUserActivity("Converted HTML Code", code.slice(0, 40), "");
          showToast("Converted \u2713");
        }
      }
      requestAnimationFrame(step);
    });
  }
  if (copyResultBtn) {
    copyResultBtn.addEventListener("click", function() {
      var val = outputEl ? outputEl.value : "";
      if (!val) { showToast("Nothing to copy"); return; }
      copyTextReliable(val);
      updateLivePreview(val);
      var orig = copyResultBtn.innerHTML;
      copyResultBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
      setTimeout(function() { copyResultBtn.innerHTML = orig; }, 1600);
      showToast("Copied \u2713");
    });
  }
  function saveConvertedToHistory() {
    var converted = outputEl ? outputEl.value.trim() : "";
    var raw = inputEl ? inputEl.value.trim() : "";
    if (!converted) { showToast("Convert code first to save"); return false; }
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
    if (!Array.isArray(historyData)) historyData = [];
    var firstLine = (raw.split("\n")[0] || "").slice(0, 45) || "Converted Code Snippet";
    var MAX_STORE_CHARS = 900000; var storeRaw = raw; var storeConverted = converted; var truncated = false;
    if (raw.length + converted.length > MAX_STORE_CHARS) {
  truncated = true;
  if (converted.length > MAX_STORE_CHARS * 0.85) {
  storeConverted = converted.slice(0, Math.floor(MAX_STORE_CHARS * 0.85));
  storeRaw = raw.slice(0, Math.floor(MAX_STORE_CHARS * 0.12));
  }
  else {
  storeRaw = raw.slice(0, Math.max(0, MAX_STORE_CHARS - converted.length));
  }
  }
    var newItem = {
  id: String(Date.now()) + "-" + Math.random().toString(36).slice(2,
  7), title: firstLine + (truncated ? " (large)" : ""), rawCode: storeRaw,
  convertedCode: storeConverted, timestamp: Date.now() }
  ;
    historyData.unshift(newItem); if (historyData.length > 200) historyData = historyData.slice(0,
  200);
    try {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData));
  }
  catch (err) {
  var temp = historyData.slice();
  while (temp.length > 1) {
  temp.pop();
  try {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(temp));
  historyData = temp;
  break;
  }
  catch (e2) {
  }
  }
  }
    renderHist(); addUserActivity("Saved Converted Code", newItem.title, ""); return true;
  }
  if (saveResultBtn) {
  saveResultBtn.addEventListener("click", function() {
  if (saveConvertedToHistory()) {
  var orig = saveResultBtn.innerHTML;
  saveResultBtn.innerHTML = '<i class="fas fa-check"></i> Saved!';
  setTimeout(function() {
  saveResultBtn.innerHTML = orig;
  }
  , 1600);
  showToast("Saved to history \u2713");
  }
  }
  );
  }
  function highlightHist(text, q) {
  if (!q) return escapeHtml(text);
  var escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


  return escapeHtml(text).replace(new RegExp("(" + escQ + ")", "ig"), "<mark>$1</mark>");
  }
  function loadHistoryToControls(item) {
  if (inputEl) inputEl.value = item.rawCode || "";
  if (outputEl) outputEl.value = item.convertedCode || "";
  updateLivePreview(item.convertedCode || item.rawCode || "");
  setOutputMode("code");
  try {
  window.scrollTo({
  top: 0, behavior: "smooth" }
  );
  }
  catch (e) {
  window.scrollTo(0, 0);
  }
  showToast("Loaded into editor \u2713");
  }
  function downloadHistoryHtml(item) {
    var safeTitle = escapeHtml(item.title || "Converted Code");
    /* FIXED LINE - pehle yahan " ke andar " tha, isliye poora script fail hota tha. Ab single-quote use kiya hai. */
    var htmlContent = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + safeTitle + '</title>' + '<style>body{margin:0;padding:24px;background:#0d1117;color:#fff;font-family:sans-serif;}pre{background:#161b22;padding:16px;border-radius:8px;border:1px solid #3882F6;overflow-x:auto;white-space:pre-wrap;word-break:break-all;}</style>' + '</head><body><h1>' + safeTitle + '</h1><p>Converted by Israr Tool Zone HTML Code Convert PRO</p>' + '<h3>Raw Code:</h3><pre>' + escapeHtml(item.rawCode || "") + '</pre>' + '<h3>Parsed Converted Code:</h3><pre>' + escapeHtml(item.convertedCode || "") + '</pre></body></html>';
    var blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    var a = document.createElement("a");
  var u = URL.createObjectURL(blob);
  a.href = u;
  a.download = "converted_code_" + String(item.title || "snippet").replace(/[^a-z0-9]/gi,
  "_").toLowerCase() + ".html";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function() {
  URL.revokeObjectURL(u);
  }
  , 1500);
  showToast("HTML downloaded \u2713");
  }
  function downloadHistoryText(item) {
  var text = item.convertedCode || item.rawCode || "";
  if (!text) {
  showToast("No code to download");
  return;
  }
  var blob = new Blob([text], {
  type: "text/plain;charset=utf-8" }
  );
  var a = document.createElement("a");
  var u = URL.createObjectURL(blob);
  a.href = u;
  a.download = "converted_code_" + String(item.title || "snippet").replace(/[^a-z0-9]/gi,
  "_").toLowerCase() + ".txt";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function() {
  URL.revokeObjectURL(u);
  }
  , 1500);
  showToast("Text downloaded \u2713");
  }
  function sharePageLinkNative(item) {
    var rawUrl = "";
  try {
  rawUrl = (window.top && window.top.location && window.top.location.href) ? window.top.location.href : window.location.href;
  }
  catch (e) {
  rawUrl = window.location.href || "";
  }
    var pageUrl = (/^https?:\/\//i.test(rawUrl)) ? rawUrl : "https://isrartoolzone.blogspot.com/p/free-html-code-converter-parse-html.html";
    var titleLine = (item && item.title) ? String(item.title).trim() : "Converted HTML Code";
    if (navigator.share) {
  navigator.share({
  title: "Israr Tool Zone HTML Code Convert PRO", text: titleLine + "\n\n" + pageUrl, url: pageUrl }
  ).catch(function(err) {
  if (err && err.name === "AbortError") return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
  navigator.clipboard.writeText(pageUrl).catch(function() {
  }
  );
  showToast("Page link copied \u2713");
  }
  }
  );
  }
    else if (navigator.clipboard && navigator.clipboard.writeText) {
  navigator.clipboard.writeText(pageUrl).catch(function() {
  }
  );
  showToast("Page link copied \u2713");
  }
  }
  function deleteHistoryItemToRecovery(item) {
    if (!confirm("Delete this item? It will move to Recovery.")) return;
    try { recoveryTrash = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) {}
    recoveryTrash.unshift({
  id: item.id || String(Date.now()), title: item.title || "Converted Code Snippet",
  rawCode: item.rawCode || "", convertedCode: item.convertedCode || "",
  timestamp: new Date().toISOString() }
  );
    if (recoveryTrash.length > 200) recoveryTrash = recoveryTrash.slice(0, 200);
    try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(recoveryTrash)); } catch (e) {}
    historyData = historyData.filter(function(h) { return String(h.id) !== String(item.id); });
    try { localStorage.setItem(HISTORY_KEY, JSON.stringify(historyData)); } catch (e) {}
    renderHist(); showToast("Moved to Recovery");
  }
  function renderHist() {
    if (!historyList) return;
    try { historyData = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]") || []; } catch (e) { historyData = []; }
    if (!Array.isArray(historyData)) historyData = [];
    if (historyCount) historyCount.textContent = "Total: " + historyData.length;
    if (historyAllDeleteBtn) historyAllDeleteBtn.disabled = historyData.length === 0;
    historyList.innerHTML = "";
    var q = (historySearchInput && historySearchInput.value ? historySearchInput.value : "").toLowerCase().trim();
    var list = historyData.filter(function(item) {
  if (!q) return true;
  return String(item.title || "").toLowerCase().includes(q) || String(item.rawCode || "").toLowerCase().includes(q) || String(item.convertedCode || "").toLowerCase().includes(q);
  }
  );
    if (!list.length) {
  historyList.innerHTML = '<p style="text-align:center;color:var(--muted);font-size:11.5px;padding:15px;">History empty' + (q ? " (no match)" : "") + ".</p>";
  return;
  }
    list.forEach(function(item) {
      var div = document.createElement("div"); div.className = "hist-item";
      var preview = String(item.convertedCode || item.rawCode || "").slice(0, 120);
      var dStr = new Date(item.timestamp || Date.now()).toLocaleString("en-US", {
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit", hour12: true }
  );
      div.innerHTML = '<div class="hist-click-area"><div class="hist-text-line">' + highlightHist(item.title || "HTML Code Snippet",
  q) + "</div>" + '<div class="hist-time-line">' + escapeHtml(dStr) + "</div>" + '<div class="hc-preview-snippet" style="margin-top:5px;">' + highlightHist(preview,
  q) + "</div></div>" + '<div class="hist-btn-row"><button type="button" class="h-btn" data-html>HTML</button><button type="button" class="h-btn" data-download>Download</button><button type="button" class="h-btn" data-share>Share</button><button type="button" class="h-btn del" data-del>Delete</button></div>';
      div.querySelector(".hist-click-area").addEventListener("click",
  function() { loadHistoryToControls(item); });
      div.querySelector("[data-html]").addEventListener("click", function(e) {
  e.stopPropagation();
  downloadHistoryHtml(item);
  }
  );
      div.querySelector("[data-download]").addEventListener("click", function(e) {
  e.stopPropagation();
  downloadHistoryText(item);
  }
  );
      div.querySelector("[data-share]").addEventListener("click", function(e) {
  e.stopPropagation();
  sharePageLinkNative(item);
  }
  );
      div.querySelector("[data-del]").addEventListener("click", function(e) {
  e.stopPropagation();
  deleteHistoryItemToRecovery(item);
  }
  );
      historyList.appendChild(div);
    });
  }
  window.renderHistoryList = renderHist;
  if (historySearchInput) { historySearchInput.addEventListener("input", renderHist); }
  if (historyAllDeleteBtn) {
    historyAllDeleteBtn.addEventListener("click", function() {
      if (!historyData.length) return;
      if (!confirm("Delete ALL history? Items will move to Recovery.")) return;
      try { recoveryTrash = JSON.parse(localStorage.getItem(RECOVERY_KEY) || "[]") || []; } catch (e) {}
      var now = new Date().toISOString();
      var moved = historyData.map(function(item) {
  return {
  id: item.id || (String(Date.now()) + "-" + Math.random().toString(36).slice(2,
  6)), title: item.title || "Converted Code Snippet", rawCode: item.rawCode || "",
  convertedCode: item.convertedCode || "", timestamp: now }
  ;
  }
  );
      recoveryTrash = moved.concat(recoveryTrash).slice(0, 200);
      try { localStorage.setItem(RECOVERY_KEY, JSON.stringify(recoveryTrash)); } catch (e) {}
      historyData = []; try { localStorage.setItem(HISTORY_KEY, "[]"); } catch (e) {}
      renderHist(); showToast("All moved to Recovery");
    });
  }
  renderHist();
})();
/* 5. 5-LANGUAGE ARTICLE SWITCHER - COMPLETE 67-NODE TRANSLATION */
(function() {
  var LANGS = [
    { id: "roman", name: "Roman", title: "Israr Tool Zone HTML Code Convert PRO – Complete User Guide (2,500+ Words)", dir: "ltr" },
    { id: "roman_hindi", name: "Roman Hindi", title: "Israr Tool Zone HTML Code Convert PRO – Sampurn Guide (Roman Hindi)", dir: "ltr" },
    { id: "only_hindi", name: "Only Hindi", title: "इसरार टूल ज़ोन HTML Code Convert PRO – पूर्ण उपयोगकर्ता गाइड", dir: "ltr" },
    { id: "en", name: "English", title: "Israr Tool Zone HTML Code Convert PRO – Complete User Guide", dir: "ltr" },
    { id: "ur", name: "Urdu", title: "اصرار ٹول زون HTML Code Convert PRO – مکمل یوزر گائیڈ", dir: "rtl" }
  ];

  var T = [["ब्लॉगर टेम्पलेट या पोस्ट एडिटर में जब हम raw HTML, Google AdSense script या custom JavaScript paste करते हैं, तो XML parsing error आने का ख़तरा रहता है। Manually symbols बदलना समय बर्बाद करता है और ग़लती का डर रहता है। इसी समस्या का तेज़ और 100% safe हल देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>HTML Code Convert PRO</strong> बनाया गया है।", "ब्लॉगर टेम्पलेट या पोस्ट संपादक में जब हम कच्चा HTML, Google AdSense स्क्रिप्ट या कस्टम JavaScript पेस्ट करते हैं, तो XML पार्सिंग त्रुटि आने की संभावना रहती है। मैन्युअल रूप से चिह्न बदलना समय नष्ट करता है और त्रुटि की आशंका रहती है। इसी समस्या का त्वरित और सुरक्षित समाधान देने के लिए <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> और Israr Tool Zone पर <strong>HTML Code Convert PRO</strong> बनाया गया है।", "Pasting raw HTML, Google AdSense snippets, or custom JavaScript directly into Blogger templates or post editors often triggers XML parsing errors. Manually escaping symbols wastes time and introduces mistakes, so <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> and Israr Tool Zone built <strong>HTML Code Convert PRO</strong>.", "بلاگر ٹیمپلیٹ یا پوسٹ ایڈیٹر میں خام HTML، Google AdSense اسکرپٹ یا کسٹم JavaScript پیسٹ کرنے پر XML پارسنگ ایرر آنے کا خطرہ رہتا ہے، اور اسی مسئلے کے تیز اور محفوظ حل کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> اور Israr Tool Zone پر <strong>HTML Code Convert PRO</strong> تیار کیا گیا ہے۔"], ["1. HTML Code Convert PRO क्या है और HTML/AdSense Parsing कैसे काम करती है?", "1. HTML Code Convert PRO क्या है और HTML/AdSense पार्सिंग कैसे कार्य करती है?", "1. What Is HTML Code Convert PRO and How Does HTML/AdSense Parsing Work?", "1. HTML Code Convert PRO کیا ہے اور HTML/AdSense پارسنگ کیسے کام کرتی ہے؟"], ["हमारा यह tool raw HTML के special characters जैसे <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>, <code>&quot;</code> और <code>'</code> को safe HTML entities में बदलता है ताकि Blogger XML और widgets बिना किसी syntax break के save हो सकें। टेक्स्ट इफ़ेक्ट्स के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी चेक कर सकते हैं।", "हमारा यह उपकरण कच्चे HTML के विशेष चिह्नों जैसे <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>, <code>&quot;</code> और <code>'</code> को सुरक्षित HTML एंटिटीज़ में परिवर्तित करता है ताकि ब्लॉगर XML और विजेट बिना किसी त्रुटि के सहेजे जा सकें। टेक्स्ट प्रभावों के लिए <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> भी देखें।", "Our tool converts special HTML characters such as <code>&lt;</code>, <code>&gt;</code>, <code>&amp;</code>, <code>&quot;</code>, and <code>'</code> into safe HTML entities so Blogger XML and widgets save without syntax breaks — while <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> is available for custom text shadows.", "یہ ٹول خام HTML کی خاص علامات جیسے <code>&lt;</code>، <code>&gt;</code>، <code>&amp;</code>، <code>&quot;</code> اور <code>'</code> کو محفوظ HTML اینٹیٹیز میں بدل دیتا ہے تاکہ بلاگر XML اور ویجٹس بغیر کسی خرابی کے محفوظ رہیں، جبکہ ٹیکسٹ شیڈو کے لیے <a href=\"https://isrartoolzone.blogspot.com/p/text-shadow-generator-stylish.html\" target=\"_blank\" rel=\"noopener noreferrer\">Text Shadow Generator PRO</a> بھی دستیاب ہے۔"], ["Left panel में अपना original HTML, AdSense या script code paste करें और <strong>Convert Code</strong> button पर tap करें।", "बाएँ पैनल में अपना मूल HTML, AdSense या स्क्रिप्ट कोड पेस्ट करें और <strong>Convert Code</strong> बटन पर क्लिक करें।", "Paste your original HTML, AdSense, or script code into the left panel and tap the <strong>Convert Code</strong> button.", "بائیں پینل میں اپنا اصل HTML، AdSense یا اسکرپٹ کوڈ پیسٹ کریں اور <strong>Convert Code</strong> بٹن دبائیں۔"], ["Workflow 1.1 के मुताबिक़ progress bar 100% होते ही right panel में Blogger-ready safe code तुरंत display हो जाता है।", "कार्यप्रवाह 1.1 के अनुसार प्रगति पट्टी 100% होते ही दाएँ पैनल में ब्लॉगर-तैयार सुरक्षित कोड तुरंत प्रदर्शित हो जाता है।", "Following workflow 1.1, as soon as the progress bar reaches 100%, Blogger-ready safe code appears immediately in the right panel.", "ورک فلو 1.1 کے مطابق پروگریس بار 100% ہوتے ہی دائیں پینل میں بلاگر کے لیے تیار محفوظ کوڈ فوراً ظاہر ہو جاتا ہے۔"], ["Workflow 1.2 के मुताबिक़ पूरा conversion client-side पर चलता है, इसलिए आपका AdSense code या script किसी external server पर नहीं जाता।", "कार्यप्रवाह 1.2 के अनुसार संपूर्ण रूपांतरण आपके ब्राउज़र में ही होता है, इसलिए आपका AdSense कोड या स्क्रिप्ट किसी बाहरी सर्वर पर नहीं जाता।", "Following workflow 1.2, all conversion runs locally on the client side, so your AdSense code or script is never sent to any external server.", "ورک فلو 1.2 کے مطابق تمام تبدیلی مقامی براؤزر میں ہوتی ہے، اس لیے آپ کا AdSense کوڈ یا اسکرپٹ کسی بیرونی سرور پر نہیں جاتا۔"], ["<strong>Instant Entity Parsing:</strong> Special characters को safe entities में तेज़ी से convert करें।", "<strong>त्वरित एंटिटी पार्सिंग:</strong> विशेष चिह्नों को सुरक्षित एंटिटीज़ में तीव्रता से परिवर्तित करें।", "<strong>Instant Entity Parsing:</strong> Quickly convert special characters into safe HTML entities.", "<strong>فوری اینٹیٹی پارسنگ:</strong> خاص علامات کو تیزی سے محفوظ HTML اینٹیٹیز میں تبدیل کریں۔"], ["<strong>AdSense &amp; Script Friendly:</strong> Ad units, custom widgets और scripts को XML-safe बनाएँ।", "<strong>AdSense और स्क्रिप्ट अनुकूल:</strong> विज्ञापन इकाइयों, कस्टम विजेट्स और स्क्रिप्ट को XML-सुरक्षित बनाएँ।", "<strong>AdSense &amp; Script Friendly:</strong> Make ad units, custom widgets, and scripts XML-safe.", "<strong>AdSense اور اسکرپٹ فرینڈلی:</strong> ایڈ یونٹس، کسٹم ویجٹس اور اسکرپٹس کو XML محفوظ بنائیں۔"], ["<strong>100% Client-Side Privacy:</strong> कोई backend upload नहीं, सिर्फ़ आपके browser में instant processing।", "<strong>पूर्ण ब्राउज़र गोपनीयता:</strong> कोई सर्वर अपलोड नहीं, केवल आपके ब्राउज़र में त्वरित प्रसंस्करण।", "<strong>Client-Side Privacy:</strong> No backend upload — instant processing directly inside your browser.", "<strong>کلائنٹ سائیڈ پرائیویسی:</strong> کوئی سرور اپ لوڈ نہیں، صرف آپ کے براؤزر میں فوری پراسیسنگ۔"], ["<strong>Checklist 1.1:</strong> Left box में raw code paste करें और Convert Code पर click करें।", "<strong>जाँच सूची 1.1:</strong> बाएँ बॉक्स में कच्चा कोड पेस्ट करें और Convert Code पर क्लिक करें।", "<strong>Checklist 1.1:</strong> Paste raw code into the left box and click Convert Code.", "<strong>چیک لسٹ 1.1:</strong> بائیں باکس میں خام کوڈ پیسٹ کریں اور Convert Code پر کلک کریں۔"], ["<strong>Checklist 1.2:</strong> Right box से Copy या Save दबाकर code copy या history में store करें।", "<strong>जाँच सूची 1.2:</strong> दाएँ बॉक्स से Copy या Save दबाकर कोड कॉपी करें या इतिहास में सहेजें।", "<strong>Checklist 1.2:</strong> Tap Copy or Save from the right box to copy the code or store it in history.", "<strong>چیک لسٹ 1.2:</strong> دائیں باکس سے Copy یا Save دبا کر کوڈ کاپی یا ہسٹری میں محفوظ کریں۔"], ["<strong>Core Advantage:</strong> सही parsed code लगाने से Blogger XML parsing errors ख़त्म होते हैं और ads/widgets smoothly चलते हैं।", "<strong>मुख्य लाभ:</strong> सही पार्स किया गया कोड लगाने से ब्लॉगर XML पार्सिंग त्रुटियाँ समाप्त होती हैं और विज्ञापन व विजेट सुचारू रूप से चलते हैं।", "<strong>Core Advantage:</strong> Using properly parsed code prevents Blogger XML parsing errors and keeps ads and widgets running smoothly.", "<strong>بنیادی فائدہ:</strong> درست پارس شدہ کوڈ لگانے سے بلاگر XML ایررز ختم ہوتے ہیں اور اشتہارات اور ویجٹس آسانی سے چلتے ہیں۔"], ["2. Header Bar, Animated Squares, Three-Line Menu और चार VIP Buttons", "2. हेडर बार, एनिमेटेड स्क्वेयर, थ्री-लाइन मेनू और चार VIP बटन", "2. Header Bar, Animated Squares, Three-Line Menu, and Four VIP Buttons", "2. ہیڈر بار، اینی میٹڈ اسکوائرز، تھری لائن مینو اور چار VIP بٹنز"], ["Tool का सबसे ऊपरी हिस्सा एक modern header bar के साथ बनाया गया है जिसमें हल्की floating square animation चलती रहती है। इसके बीच में साफ़-सुथरा title <strong>Israr Tool Zone HTML Code Convert PRO</strong> दिखता है और उसके बिल्कुल नीचे एक छोटे font में single-line subtitle रखी गई है।", "उपकरण का सबसे ऊपरी भाग एक आधुनिक हेडर बार के साथ निर्मित है जिसमें हल्की तैरती हुई चौकोर एनिमेशन चलती रहती है। इसके मध्य में स्पष्ट शीर्षक <strong>Israr Tool Zone HTML Code Convert PRO</strong> दिखाई देता है और उसके ठीक नीचे छोटे फ़ॉन्ट में एक-पंक्ति उपशीर्षक रखा गया है।", "The top of the tool features a modern header bar with subtle floating square animations, displaying <strong>Israr Tool Zone HTML Code Convert PRO</strong> centered above a compact single-line subtitle.", "ٹول کا سب سے اوپری حصہ ایک جدید ہیڈر بار کے ساتھ تیار کیا گیا ہے جس میں ہلکی تیرتی ہوئی مربع اینی میشن چلتی رہتی ہے، درمیان میں <strong>Israr Tool Zone HTML Code Convert PRO</strong> اور نیچے سنگل لائن سب ٹائٹل رکھا گیا ہے۔"], ["Header के left side में three-line menu toggle button दिया गया है। इस पर tap करते ही एक smooth slide-out drawer खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, Privacy Policy, Disclaimer, Terms of Service, About Us, Contact Us और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के clean SVG social icons मिलते हैं। Header के नीचे चार main action buttons - <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> - एक tap में काम करते हैं।", "हेडर के बाईं ओर थ्री-लाइन मेनू टॉगल बटन दिया गया है। इस पर क्लिक करते ही एक सहज स्लाइड-आउट ड्रॉअर खुलता है जिसमें Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, नीति पृष्ठ और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> के स्वच्छ SVG सोशल आइकन मिलते हैं। हेडर के नीचे चार मुख्य क्रिया बटन - <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong> और <strong>Backup</strong> - एक क्लिक में कार्य करते हैं।", "On the left side of the header is a three-line menu toggle that opens a slide-out drawer containing Home, Generated History Vault, Recovery Trash Bin, Backup &amp; Restore, policy links, and SVG social icons for <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a>. Directly below sit four main action buttons: <strong>Theme (1/30)</strong>, <strong>Dark Mode</strong>, <strong>Recovery</strong>, and <strong>Backup</strong>.", "ہیڈر کے بائیں جانب تھری لائن مینو ٹوگل بٹن دیا گیا ہے جس پر کلک کرنے سے سلائیڈ آؤٹ ڈراور کھلتا ہے جس میں Home، Generated History Vault، Recovery Trash Bin، Backup &amp; Restore، پالیسی لنکس اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">Techno Israr</a> کے SVG سوشل آئیکنز ملتے ہیں، اور ہیڈر کے نیچے چار VIP بٹنز موجود ہیں۔"], ["Workflow 2.1 के मुताबिक़ जब आप Theme button पर click करते हैं तो 30 अलग-अलग color palettes cycle होते हैं और सभी buttons की outline current theme के border color से automatically match होती है।", "कार्यप्रवाह 2.1 के अनुसार जब आप Theme बटन पर क्लिक करते हैं तो 30 विभिन्न रंग पैलेट क्रमशः बदलते हैं और सभी बटनों की आउटलाइन वर्तमान थीम के बॉर्डर रंग से स्वतः मेल खाती है।", "Following workflow 2.1, clicking the Theme button cycles through 30 color palettes, automatically matching button outlines to the active theme border color.", "ورک فلو 2.1 کے مطابق Theme بٹن دبانے سے 30 مختلف کلر پیلیٹس بدلتے ہیں اور تمام بٹنز کی آؤٹ لائن موجودہ تھیم کے مطابق خود بخود بدل جاتی ہے۔"], ["Workflow 2.2 के मुताबिक़ mobile या browser का back button दबाने पर अगर menu drawer या Recovery/Backup page खुला हो तो tool आपको सीधा home screen पर वापस ले आता है।", "कार्यप्रवाह 2.2 के अनुसार मोबाइल या ब्राउज़र का बैक बटन दबाने पर यदि मेनू ड्रॉअर या Recovery/Backup पृष्ठ खुला हो तो उपकरण आपको सीधे मुख्य स्क्रीन पर वापस ले आता है।", "Following workflow 2.2, pressing the mobile or browser back button when the menu drawer or Recovery/Backup view is open returns you directly to the home screen.", "ورک فلو 2.2 کے مطابق موبائل یا براؤزر کا بیک بٹن دبانے پر اگر مینو ڈراور یا Recovery/Backup صفحہ کھلا ہو تو ٹول آپ کو سیدھا ہوم اسکرین پر واپس لے آتا ہے۔"], ["<strong>Single-Line Subtitle Discipline:</strong> Compact typography की वजह से header का subtitle हमेशा एक single clean line में रहता है।", "<strong>एक-पंक्ति उपशीर्षक अनुशासन:</strong> संक्षिप्त टाइपोग्राफ़ी के कारण हेडर का उपशीर्षक सदैव एक ही स्वच्छ पंक्ति में रहता है।", "<strong>Single-Line Subtitle Discipline:</strong> Compact typography keeps the header subtitle neatly on one single line.", "<strong>سنگل لائن سب ٹائٹل نظم:</strong> کمپیکٹ ٹائپوگرافی کی وجہ سے ہیڈر کا سب ٹائٹل ہمیشہ ایک ہی صاف لائن میں رہتا ہے۔"], ["<strong>30 VIP Themes + Theme-Matched Outlines:</strong> हर theme के साथ buttons और cards की outline current theme के रंग में दिखती है।", "<strong>30 VIP थीम + थीम-अनुरूप आउटलाइन:</strong> प्रत्येक थीम के साथ बटनों और कार्ड्स की आउटलाइन वर्तमान थीम के रंग में दिखाई देती है।", "<strong>30 VIP Themes + Theme-Matched Outlines:</strong> Button and card borders automatically match the active theme color across all 30 palettes.", "<strong>30 VIP تھیمز اور تھیم کے مطابق آؤٹ لائنز:</strong> ہر تھیم کے ساتھ بٹنز اور کارڈز کی آؤٹ لائن موجودہ تھیم کے رنگ میں نظر آتی ہے۔"], ["<strong>Instant Drawer &amp; Action Bar:</strong> Three-line drawer menu और header के नीचे लगे चार VIP buttons बिना किसी lag के तुरंत खुलते हैं।", "<strong>त्वरित ड्रॉअर और एक्शन बार:</strong> थ्री-लाइन ड्रॉअर मेनू और हेडर के नीचे लगे चार VIP बटन बिना किसी देरी के तुरंत खुलते हैं।", "<strong>Instant Drawer &amp; Action Bar:</strong> The three-line drawer menu and four header buttons open instantaneously without lag.", "<strong>فوری ڈراور اور ایکشن بار:</strong> تھری لائن ڈراور مینو اور چار VIP بٹنز بغیر کسی تاخیر کے فوری کام کرتے ہیں۔"], ["<strong>Checklist 2.1:</strong> दिन की रोशनी में काम करने के लिए Dark Mode Off करें ताकि high-contrast Light Mode active हो जाए।", "<strong>जाँच सूची 2.1:</strong> दिन के प्रकाश में कार्य करने के लिए Dark Mode Off करें ताकि उच्च-कंट्रास्ट Light Mode सक्रिय हो जाए।", "<strong>Checklist 2.1:</strong> Turn Dark Mode Off during daytime work to activate high-contrast Light Mode.", "<strong>چیک لسٹ 2.1:</strong> دن کی روشنی میں کام کرنے کے لیے Dark Mode Off کریں تاکہ واضح Light Mode فعال ہو جائے۔"], ["<strong>Checklist 2.2:</strong> Three-line drawer menu से आप सीधा Converted History, Recovery Trash Bin या Backup Manager पर jump कर सकते हैं।", "<strong>जाँच सूची 2.2:</strong> थ्री-लाइन ड्रॉअर मेनू से आप सीधे Converted History, Recovery Trash Bin या Backup Manager पर जा सकते हैं।", "<strong>Checklist 2.2:</strong> Jump directly to Converted History, Recovery Trash Bin, or Backup Manager from the three-line drawer menu.", "<strong>چیک لسٹ 2.2:</strong> تھری لائن ڈراور مینو سے براہِ راست Converted History، Recovery Trash Bin یا Backup Manager پر جائیں۔"], ["<strong>UI Tip:</strong> रात में design करते वक़्त Dark Mode On रखें और Theme (1/30) button से अपनी पसंदीदा accent theme चुनें।", "<strong>UI सुझाव:</strong> रात्रि में डिज़ाइन करते समय Dark Mode On रखें और Theme (1/30) बटन से अपनी पसंदीदा एक्सेंट थीम चुनें।", "<strong>UI Tip:</strong> Keep Dark Mode On while working at night and tap Theme (1/30) to select your preferred accent theme.", "<strong>UI ٹپ:</strong> رات میں کام کرتے وقت Dark Mode On رکھیں اور Theme (1/30) بٹن سے اپنی پسندیدہ تھیم منتخب کریں۔"], ["3. Clear Input, Copy, Save और Blogger Placement का Smart Workflow", "3. क्लियर इनपुट, कॉपी, सेव और ब्लॉगर प्लेसमेंट का स्मार्ट कार्यप्रवाह", "3. Smart Workflow for Clear Input, Copy, Save, and Blogger Placement", "3. کلیئر ان پٹ، کاپی، سیو اور بلاگر میں کوڈ لگانے کا آسان طریقہ"], ["Left panel में <strong>Clear Input</strong> और <strong>Convert Code</strong> buttons दिए गए हैं, जबकि right panel में <strong>Copy</strong>, <strong>Save</strong> और <strong>Clear</strong> buttons मिलते हैं। Unit conversions के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और word counting के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी चेक कर सकते हैं।", "बाएँ पैनल में <strong>Clear Input</strong> और <strong>Convert Code</strong> बटन दिए गए हैं, जबकि दाएँ पैनल में <strong>Copy</strong>, <strong>Save</strong> और <strong>Clear</strong> बटन मिलते हैं। इकाई रूपांतरण के लिए <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> और शब्द गणना के लिए <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> भी देखें।", "The left panel provides <strong>Clear Input</strong> and <strong>Convert Code</strong>, while the right panel includes <strong>Copy</strong>, <strong>Save</strong>, and <strong>Clear</strong> — and you can also check <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> and <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> for unit conversions or word counts.", "بائیں پینل میں <strong>Clear Input</strong> اور <strong>Convert Code</strong> بٹنز دیے گئے ہیں، جبکہ دائیں پینل میں <strong>Copy</strong>، <strong>Save</strong> اور <strong>Clear</strong> بٹنز موجود ہیں، اور <a href=\"https://isrartoolzone.blogspot.com/p/all-unit-converter-convert-online-israr.html\" target=\"_blank\" rel=\"noopener noreferrer\">All Unit Converter PRO</a> اور <a href=\"https://isrartoolzone.blogspot.com/p/word-counter-character-count-tool.html\" target=\"_blank\" rel=\"noopener noreferrer\">Smart Word Counter PRO</a> بھی دستیاب ہیں۔"], ["Converted code को आप Blogger Layout HTML/JavaScript gadget, Theme XML या HTML post view में safely paste कर सकते हैं।", "रूपांतरित कोड को आप ब्लॉगर लेआउट HTML/JavaScript गैजेट, थीम XML या HTML पोस्ट दृश्य में सुरक्षित रूप से पेस्ट कर सकते हैं।", "You can safely paste the converted code into a Blogger Layout HTML/JavaScript gadget, Theme XML, or HTML post view.", "تبدیل شدہ کوڈ کو آپ بلاگر لے آؤٹ HTML/JavaScript گیجٹ، تھیم XML یا HTML پوسٹ ویو میں محفوظ طریقے سے پیسٹ کر سکتے ہیں۔"], ["Workflow 3.1 के मुताबिक़ <strong>Copy</strong> button दबाते ही parsed code clipboard पर copy हो जाता है और button पर <code>Copied!</code> confirmation दिखता है।", "कार्यप्रवाह 3.1 के अनुसार <strong>Copy</strong> बटन दबाते ही पार्स किया गया कोड क्लिपबोर्ड पर कॉपी हो जाता है और बटन पर <code>Copied!</code> पुष्टि दिखाई देती है।", "Following workflow 3.1, tapping <strong>Copy</strong> copies the parsed code to your clipboard and displays a <code>Copied!</code> confirmation.", "ورک فلو 3.1 کے مطابق <strong>Copy</strong> بٹن دباتے ہی کوڈ کلپ بورڈ پر کاپی ہو جاتا ہے اور <code>Copied!</code> نظر آتا ہے۔"], ["Workflow 3.2 के मुताबिक़ <strong>Save</strong> button दबाकर आप original और converted दोनों codes को नीचे <strong>Converted History</strong> box में रख सकते हैं।", "कार्यप्रवाह 3.2 के अनुसार <strong>Save</strong> बटन दबाकर आप मूल और रूपांतरित दोनों कोड नीचे <strong>Converted History</strong> बॉक्स में सहेज सकते हैं।", "Following workflow 3.2, tapping <strong>Save</strong> stores both the original and converted snippets inside the <strong>Converted History</strong> box below.", "ورک فلو 3.2 کے مطابق <strong>Save</strong> بٹن دبا کر آپ اصل اور تبدیل شدہ دونوں کوڈ نیچے <strong>Converted History</strong> باکس میں محفوظ کر سکتے ہیں۔"], ["<strong>Two-Panel Clean Workspace:</strong> एक तरफ़ raw code और दूसरी तरफ़ ready-to-paste converted code।", "<strong>दो-पैनल स्वच्छ कार्यक्षेत्र:</strong> एक ओर कच्चा कोड और दूसरी ओर पेस्ट करने के लिए तैयार रूपांतरित कोड।", "<strong>Two-Panel Clean Workspace:</strong> Raw code on one side and ready-to-paste converted code on the other.", "<strong>دو پینل والا صاف ورک اسپیس:</strong> ایک طرف خام کوڈ اور دوسری طرف تیار تبدیل شدہ کوڈ۔"], ["<strong>Large Code Quota Protection:</strong> बड़े codes save करते वक़्त storage overflow को smartly handle किया जाता है।", "<strong>बड़े कोड कोटा सुरक्षा:</strong> बड़े कोड सहेजते समय स्टोरेज ओवरफ़्लो को समझदारी से नियंत्रित किया जाता है।", "<strong>Large Code Quota Protection:</strong> Storage limits are handled gracefully when saving very large code snippets.", "<strong>بڑے کوڈ کی حفاظت:</strong> بڑے کوڈ محفوظ کرتے وقت اسٹوریج اوور فلو کو بہتر طریقے سے سنبھالا جاتا ہے۔"], ["<strong>Instant Editor Reload:</strong> History card पर tap करके पुराना raw और converted code वापस boxes में load करें।", "<strong>त्वरित संपादक रीलोड:</strong> इतिहास कार्ड पर क्लिक करके पुराना मूल और रूपांतरित कोड वापस बॉक्स में लोड करें।", "<strong>Instant Editor Reload:</strong> Tap any history card to load both its raw and converted code back into the editor boxes.", "<strong>فوری ایڈیٹر ری لوڈ:</strong> ہسٹری کارڈ پر کلک کر کے پرانا اصل اور تبدیل شدہ کوڈ واپس باکسز میں لوڈ کریں۔"], ["<strong>Checklist 3.1:</strong> Code convert करने के बाद Copy या Save button ज़रूर दबाएँ।", "<strong>जाँच सूची 3.1:</strong> कोड रूपांतरित करने के बाद Copy या Save बटन अवश्य दबाएँ।", "<strong>Checklist 3.1:</strong> Always tap Copy or Save after converting your code.", "<strong>چیک لسٹ 3.1:</strong> کوڈ تبدیل کرنے کے بعد Copy یا Save بٹن ضرور دبائیں۔"], ["<strong>Checklist 3.2:</strong> ज़रूरत पड़ने पर Clear Input या Clear Result से boxes clean करें।", "<strong>जाँच सूची 3.2:</strong> आवश्यकता पड़ने पर Clear Input या Clear Result से बॉक्स साफ़ करें।", "<strong>Checklist 3.2:</strong> Use Clear Input or Clear Result whenever you want to clear the boxes.", "<strong>چیک لسٹ 3.2:</strong> ضرورت پڑنے پر Clear Input یا Clear Result سے باکسز صاف کریں۔"], ["<strong>Best Practice:</strong> Theme XML में edit करने से पहले अपनी current theme का backup ज़रूर रखें और parsed code को सही जगह paste करें।", "<strong>सर्वोत्तम अभ्यास:</strong> थीम XML में संपादन करने से पहले अपनी वर्तमान थीम का बैकअप अवश्य रखें और पार्स किए गए कोड को सही स्थान पर पेस्ट करें।", "<strong>Best Practice:</strong> Back up your current Blogger theme before editing XML and paste parsed code in the appropriate section.", "<strong>بہترین طریقہ:</strong> تھیم XML میں تبدیلی سے پہلے اپنی موجودہ تھیم کا بیک اپ ضرور رکھیں اور پارس شدہ کوڈ درست جگہ پیسٹ کریں۔"], ["4. Converted History, Native Share, 30-Day Recovery और Custom Backup", "4. कन्वर्टेड हिस्ट्री, नेटिव शेयर, 30-दिन रिकवरी और कस्टम बैकअप", "4. Converted History, Native Share, 30-Day Recovery, and Custom Backup", "4. کنورٹڈ ہسٹری، نیٹیو شیئر، 30 دن ریکوری اور کسٹم بیک اپ"], ["नीचे <strong>Converted History</strong> box में आपके saved snippets (200 latest entries तक) preview और timestamp के साथ show होते हैं। हर card पर <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> buttons मिलते हैं। Live HTML preview के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी explore कर सकते हैं।", "नीचे <strong>Converted History</strong> बॉक्स में आपके सहेजे गए स्निपेट (200 नवीनतम प्रविष्टियों तक) प्रीव्यू और समय विवरण के साथ दिखाई देते हैं। प्रत्येक कार्ड पर <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong> और <strong>Delete</strong> बटन मिलते हैं। लाइव HTML प्रीव्यू के लिए <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> भी देखें।", "Below, the <strong>Converted History</strong> box displays up to 200 saved snippets with previews, timestamps, and <strong>HTML</strong>, <strong>Download</strong>, <strong>Share</strong>, and <strong>Delete</strong> buttons — alongside live preview tools like <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a>.", "نیچے <strong>Converted History</strong> باکس میں محفوظ کوڈز پری ویو اور وقت کے ساتھ نظر آتے ہیں اور ہر کارڈ پر <strong>HTML</strong>، <strong>Download</strong>، <strong>Share</strong> اور <strong>Delete</strong> بٹنز ملتے ہیں، جبکہ <a href=\"https://isrartoolzone.blogspot.com/p/html-viewer-live-preview-tool-online.html\" target=\"_blank\" rel=\"noopener noreferrer\">HTML Viewer PRO</a> بھی دستیاب ہے۔"], ["जब आप किसी history card पर <strong>Share</strong> button दबाते हैं तो mobile का native share menu खुलता है और जहाँ भी आप paste करते हैं वहाँ इस website page का link share होता है। Delete किए गए records <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।", "जब आप किसी इतिहास कार्ड पर <strong>Share</strong> बटन दबाते हैं तो मोबाइल का नेटिव शेयर मेनू खुलता है और जहाँ भी आप पेस्ट करते हैं वहाँ इस वेबसाइट पृष्ठ का लिंक साझा होता है। हटाए गए रिकॉर्ड्स <strong>Recovery Manager</strong> में <strong>30 दिनों</strong> तक सुरक्षित रहते हैं।", "Tapping <strong>Share</strong> on a history card opens your mobile native share sheet and shares this website page link wherever you paste it, while deleted records stay safe in <strong>Recovery Manager</strong> for <strong>30 days</strong>.", "کسی بھی ہسٹری کارڈ پر <strong>Share</strong> دبانے سے موبائل کا نیٹیو شیئر مینو کھلتا ہے اور اس ویب سائٹ پیج کا لنک شیئر ہوتا ہے، جبکہ ڈیلیٹ شدہ ریکارڈز <strong>Recovery Manager</strong> میں <strong>30 دن</strong> تک محفوظ رہتے ہیں۔"], ["Workflow 4.1 के मुताबिक़ All Delete दबाने पर current theme से match करता हुआ confirmation popup खुलता है जिसमें OK दबाने पर records safely delete होते हैं।", "कार्यप्रवाह 4.1 के अनुसार All Delete दबाने पर वर्तमान थीम से मेल खाता हुआ पुष्टिकरण पॉपअप खुलता है जिसमें OK दबाने पर रिकॉर्ड्स सुरक्षित रूप से हट जाते हैं।", "Following workflow 4.1, clicking All Delete opens a theme-matched confirmation popup where pressing OK safely moves records to Recovery.", "ورک فلو 4.1 کے مطابق All Delete دبانے پر موجودہ تھیم کے رنگوں والا کنفرمیشن پاپ اپ کھلتا ہے جس میں OK دبانے پر ریکارڈز ریکوری میں منتقل ہو جاتے ہیں۔"], ["Workflow 4.2 के मुताबिक़ Backup Manager में एक <strong>Backup File Name (.json)</strong> box दिया गया है जिसमें default नाम पहले से लिखा रहता है।", "कार्यप्रवाह 4.2 के अनुसार Backup Manager में एक <strong>Backup File Name (.json)</strong> बॉक्स दिया गया है जिसमें डिफ़ॉल्ट नाम पहले से लिखा रहता है।", "Following workflow 4.2, Backup Manager includes an editable <strong>Backup File Name (.json)</strong> input prefilled with a default filename.", "ورک فلو 4.2 کے مطابق Backup Manager میں <strong>Backup File Name (.json)</strong> کا باکس دیا گیا ہے جس میں ڈیفالٹ نام پہلے سے درج ہوتا ہے۔"], ["<strong>Native Mobile Page Share:</strong> Share button mobile share sheet खोलता है और paste करने पर page का link share होता है।", "<strong>नेटिव मोबाइल पृष्ठ शेयर:</strong> Share बटन मोबाइल शेयर शीट खोलता है और पेस्ट करने पर पृष्ठ का लिंक साझा होता है।", "<strong>Native Mobile Page Share:</strong> The Share button opens the mobile share sheet and shares the page URL when pasted.", "<strong>نیٹیو موبائل پیج شیئر:</strong> Share بٹن موبائل شیئر مینو کھولتا ہے اور پیسٹ کرنے پر پیج کا لنک شیئر ہوتا ہے۔"], ["<strong>4-Button Recovery Control:</strong> एक ही row में Back, Mark, All Delete और Restore buttons मिलते हैं।", "<strong>4-बटन रिकवरी नियंत्रण:</strong> एक ही पंक्ति में Back, Mark, All Delete और Restore बटन मिलते हैं।", "<strong>4-Button Recovery Control:</strong> Back, Mark, All Delete, and Restore sit together in one clean row.", "<strong>4 بٹنز والا ریکوری کنٹرول:</strong> ایک ہی لائن میں Back، Mark، All Delete اور Restore بٹنز موجود ہیں۔"], ["<strong>Custom Filename JSON Backup:</strong> अपनी मर्ज़ी का file name देकर सिर्फ़ Converted History records का clean JSON backup export और import करें।", "<strong>कस्टम फ़ाइलनाम JSON बैकअप:</strong> अपनी इच्छा का फ़ाइल नाम देकर केवल Converted History रिकॉर्ड्स का स्वच्छ JSON बैकअप निर्यात और आयात करें।", "<strong>Custom Filename JSON Backup:</strong> Export and import clean JSON backups of your Converted History using any custom filename.", "<strong>کسٹم فائل نیم JSON بیک اپ:</strong> اپنی مرضی کا فائل نام دے کر صرف Converted History ریکارڈز کا JSON بیک اپ ایکسپورٹ اور امپورٹ کریں۔"], ["<strong>Checklist 4.1:</strong> ज़रूरी converted history का JSON backup अपने custom file name से download करके सुरक्षित रखें।", "<strong>जाँच सूची 4.1:</strong> महत्वपूर्ण रूपांतरित इतिहास का JSON बैकअप अपने कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।", "<strong>Checklist 4.1:</strong> Download a JSON backup of important converted history using a custom filename.", "<strong>چیک لسٹ 4.1:</strong> اہم ہسٹری کا JSON بیک اپ اپنے کسٹم فائل نام سے ڈاؤن لوڈ کر کے محفوظ رکھیں۔"], ["<strong>Checklist 4.2:</strong> ग़लती से delete हुए records को 30 दिनों के अंदर Recovery Manager से single या bulk Restore करें।", "<strong>जाँच सूची 4.2:</strong> गलती से हटाए गए रिकॉर्ड्स को 30 दिनों के भीतर Recovery Manager से एकल या सामूहिक रूप से पुनर्स्थापित करें।", "<strong>Checklist 4.2:</strong> Restore deleted records individually or in bulk from Recovery Manager within 30 days.", "<strong>چیک لسٹ 4.2:</strong> غلطی سے ڈیلیٹ ہونے والے ریکارڈز کو 30 دن کے اندر Recovery Manager سے بحال کریں۔"], ["<strong>Data Safety Rule:</strong> क्योंकि history browser के localStorage में save होती है, इसलिए browser data clear करने से पहले Backup button से अपनी JSON file ज़रूर save करें।", "<strong>डेटा सुरक्षा नियम:</strong> चूँकि इतिहास ब्राउज़र के localStorage में सहेजा जाता है, इसलिए ब्राउज़र डेटा साफ़ करने से पहले Backup बटन से अपनी JSON फ़ाइल अवश्य सहेजें।", "<strong>Data Safety Rule:</strong> Because history is stored in browser localStorage, save a JSON backup before clearing browser storage.", "<strong>ڈیٹا سیفٹی رول:</strong> چونکہ ہسٹری براؤزر کے localStorage میں محفوظ ہوتی ہے، اس لیے براؤزر ڈیٹا صاف کرنے سے پہلے JSON بیک اپ ضرور محفوظ کریں۔"], ["5. Related Tools Cards, Social Icons, Footer और Zero Right-Side Drift", "5. संबंधित टूल्स कार्ड्स, सोशल आइकन, फ़ुटर और शून्य दायाँ फैलाव", "5. Related Tools Cards, Social Icons, Footer, and Zero Right-Side Drift", "5. ریلیٹڈ ٹولز کارڈز، سوشل آئیکنز، فوٹر اور متوازن لے آؤٹ"], ["History box के नीचे <strong>Explore More Free Tools</strong> section दिया गया है जिसमें Israr Tool Zone के दूसरे free web utilities के interactive cards दिखते हैं। यहाँ search bar, recent search suggestions popup, sorting buttons (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और pagination buttons दिए गए हैं।", "इतिहास बॉक्स के नीचे <strong>Explore More Free Tools</strong> अनुभाग दिया गया है जिसमें Israr Tool Zone की अन्य निःशुल्क वेब उपयोगिताओं के इंटरैक्टिव कार्ड्स दिखाई देते हैं। यहाँ खोज बार, हालिया खोज सुझाव पॉपअप, सॉर्टिंग बटन (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>) और पेजिनेशन बटन दिए गए हैं।", "Below the history box sits <strong>Explore More Free Tools</strong> featuring interactive cards for companion utilities on Israr Tool Zone with a search bar, recent search popup, sort tabs (<strong>Recent</strong>, <strong>Top</strong>, <strong>Ranking</strong>, <strong>Activity</strong>), and pagination.", "ہسٹری باکس کے نیچے <strong>Explore More Free Tools</strong> سیکشن دیا گیا ہے جس میں Israr Tool Zone کے دیگر مفت ٹولز کے کارڈز، سرچ بار، سورٹنگ ٹیبز (<strong>Recent</strong>، <strong>Top</strong>، <strong>Ranking</strong>، <strong>Activity</strong>) اور پیجینیشن موجود ہیں۔"], ["Page के सबसे नीचे एक rounded-corner full-width responsive footer लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG social icons और policy links मौजूद हैं।", "पृष्ठ के सबसे नीचे गोल कोनों वाला एक पूर्ण-चौड़ाई उत्तरदायी फ़ुटर लगाया गया है जिसमें Facebook, Telegram, Instagram, YouTube और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> के SVG सोशल आइकन और नीति लिंक उपस्थित हैं।", "At the bottom of the page sits a rounded-corner full-width responsive footer with SVG social icons for Facebook, Telegram, Instagram, YouTube, and <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> alongside policy links.", "صفحے کے سب سے نیچے گول کناروں والا فل وڈتھ ریسپانسیو فوٹر لگایا گیا ہے جس میں Facebook، Telegram، Instagram، YouTube اور <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> کے SVG سوشل آئیکنز اور پالیسی لنکس موجود ہیں۔"], ["Workflow 5.1 के मुताबिक़ Related Tools search box में किसी भी tool का नाम लिखकर आप तुरंत cards filter कर सकते हैं और Activity tab में अपनी recent tool activity भी देख सकते हैं।", "कार्यप्रवाह 5.1 के अनुसार Related Tools खोज बॉक्स में किसी भी टूल का नाम लिखकर आप तुरंत कार्ड्स फ़िल्टर कर सकते हैं और Activity टैब में अपनी हालिया टूल गतिविधि भी देख सकते हैं।", "Following workflow 5.1, typing any tool name in the Related Tools search box filters matching cards immediately, while the Activity tab shows your recent tool activity.", "ورک فلو 5.1 کے مطابق سرچ باکس میں کسی بھی ٹول کا نام لکھ کر کارڈز فلٹر کریں اور Activity ٹیب میں اپنی حالیہ سرگرمی دیکھیں۔"], ["Workflow 5.2 के मुताबिक़ drawer menu और footer दोनों में एक जैसे SVG social buttons और high-contrast text styling रखी गई है।", "कार्यप्रवाह 5.2 के अनुसार ड्रॉअर मेनू और फ़ुटर दोनों में समान SVG सोशल बटन और उच्च-कंट्रास्ट टेक्स्ट स्टाइलिंग रखी गई है।", "Following workflow 5.2, both the drawer menu and footer share matching vector SVG social buttons and high-contrast text styling.", "ورک فلو 5.2 کے مطابق ڈراور مینو اور فوٹر دونوں میں ایک جیسے SVG سوشل بٹنز اور واضح ٹیکسٹ اسٹائلنگ رکھی گئی ہے۔"], ["<strong>Live Related Tools Hub:</strong> Search, sort tabs और pagination के साथ सारे companion tools एक ही card grid में मिलते हैं।", "<strong>लाइव संबंधित टूल्स हब:</strong> खोज, सॉर्ट टैब और पेजिनेशन के साथ सभी सहयोगी टूल्स एक ही कार्ड ग्रिड में मिलते हैं।", "<strong>Live Related Tools Hub:</strong> Browse all companion tools in one card grid with search, sort tabs, and pagination.", "<strong>لائیو ریلیٹڈ ٹولز حب:</strong> سرچ، سورٹ ٹیبز اور پیجینیشن کے ساتھ تمام ساتھی ٹولز ایک ہی گرڈ میں ملتے ہیں۔"], ["<strong>Consistent SVG Social Icons:</strong> Header menu drawer और footer दोनों में clean vector SVG social buttons दिए गए हैं।", "<strong>समान SVG सोशल आइकन:</strong> हेडर मेनू ड्रॉअर और फ़ुटर दोनों में स्वच्छ वेक्टर SVG सोशल बटन दिए गए हैं।", "<strong>Consistent SVG Social Icons:</strong> Clean vector SVG social buttons appear in both the drawer menu and footer.", "<strong>یکساں SVG سوشل آئیکنز:</strong> ہیڈر مینو ڈراور اور فوٹر دونوں میں صاف ویکٹر SVG سوشل بٹنز دیے گئے ہیں۔"], ["<strong>Locked Responsive Alignment:</strong> लंबे text के बावजूद screen horizontal scroll या right-side drift नहीं करती।", "<strong>लॉक्ड उत्तरदायी संरेखण:</strong> लंबे पाठ के बावजूद स्क्रीन क्षैतिज स्क्रॉल या दाईं ओर खिसकाव नहीं करती।", "<strong>Locked Responsive Alignment:</strong> Even with long code snippets or text, the screen never horizontally scrolls or drifts to the right.", "<strong>محفوظ ریسپانسیو الائنمنٹ:</strong> لمبے کوڈ یا متن کے باوجود اسکرین افقی اسکرول یا دائیں جانب کھنچاؤ نہیں کرتی۔"], ["<strong>Checklist 5.1:</strong> Mobile view में हर button grid, preview card और panel viewport width के अंदर center aligned रहता है।", "<strong>जाँच सूची 5.1:</strong> मोबाइल दृश्य में प्रत्येक बटन ग्रिड, प्रीव्यू कार्ड और पैनल व्यूपोर्ट चौड़ाई के भीतर केंद्र संरेखित रहता है।", "<strong>Checklist 5.1:</strong> Every button grid, preview card, and panel stays centered within mobile viewport widths.", "<strong>چیک لسٹ 5.1:</strong> موبائل ویو میں ہر بٹن گرڈ، پریویو کارڈ اور پینل اسکرین کی چوڑائی کے اندر درمیان میں رہتا ہے۔"], ["<strong>Checklist 5.2:</strong> नए web tools और updates पाने के लिए footer social icons के ज़रिए official channels से जुड़ें।", "<strong>जाँच सूची 5.2:</strong> नए वेब टूल्स और अपडेट प्राप्त करने के लिए फ़ुटर सोशल आइकन के माध्यम से आधिकारिक चैनलों से जुड़ें।", "<strong>Checklist 5.2:</strong> Follow official channels via the footer social icons for new web tools and updates.", "<strong>چیک لسٹ 5.2:</strong> نئے ویب ٹولز اور اپ ڈیٹس کے لیے فوٹر کے سوشل آئیکنز کے ذریعے آفیشل چینلز سے جڑیں۔"], ["<strong>Mobile Experience:</strong> Responsive CSS guards और touch-friendly button grids की वजह से छोटी से छोटी smartphone screen पर भी पूरा tool सीधा और clean दिखता है।", "<strong>मोबाइल अनुभव:</strong> उत्तरदायी CSS सुरक्षा और टच-अनुकूल बटन ग्रिड्स के कारण छोटी से छोटी स्मार्टफोन स्क्रीन पर भी संपूर्ण टूल सीधा और स्वच्छ दिखाई देता है।", "<strong>Mobile Experience:</strong> Responsive CSS guards and touch-friendly button grids keep the entire tool aligned and clean on any smartphone screen.", "<strong>موبائل تجربہ:</strong> ریسپانسیو CSS گارڈز اور ٹچ فرینڈلی بٹن گرڈز کی وجہ سے چھوٹی سے چھوٹی اسمارٹ فون اسکرین پر بھی پورا ٹول سیدھا اور صاف نظر آتا ہے۔"], ["6. 5-Language Instant Article Switcher और Final Conclusion", "6. 5-भाषा त्वरित लेख स्विचर और अंतिम निष्कर्ष", "6. 5-Language Instant Article Switcher and Final Conclusion", "6. 5 زبانوں کا فوری آرٹیکل سوئچر اور حتمی نتیجہ"], ["इस user guide के बिल्कुल ऊपर एक custom <strong>Language</strong> dropdown दिया गया है जिसमें 5 भाषाओं का option मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>। जैसे ही आप dropdown खोलकर कोई दूसरी भाषा चुनते हैं, बिना page reload किए पूरा guide तुरंत उसी भाषा में बदल जाता है और Urdu चुनते ही text direction automatically RTL set हो जाती है।", "इस उपयोगकर्ता गाइड के ठीक ऊपर एक कस्टम <strong>Language</strong> ड्रॉपडाउन दिया गया है जिसमें 5 भाषाओं का विकल्प मिलता है: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong> और <strong>Urdu</strong>। जैसे ही आप ड्रॉपडाउन खोलकर कोई अन्य भाषा चुनते हैं, बिना पृष्ठ रीलोड किए पूरा गाइड तुरंत उसी भाषा में परिवर्तित हो जाता है और उर्दू चुनते ही टेक्स्ट दिशा स्वतः RTL निर्धारित हो जाती है।", "Directly above this user guide sits a custom <strong>Language</strong> dropdown with five options: <strong>Roman</strong>, <strong>Roman Hindi</strong>, <strong>Only Hindi</strong>, <strong>English</strong>, and <strong>Urdu</strong>. Selecting any language translates the entire guide immediately without reloading, and Urdu automatically switches text alignment to RTL.", "اس یوزر گائیڈ کے بالکل اوپر ایک کسٹم <strong>Language</strong> ڈراپ ڈاؤن دیا گیا ہے جس میں 5 زبانوں کا آپشن ملتا ہے: <strong>Roman</strong>، <strong>Roman Hindi</strong>، <strong>Only Hindi</strong>، <strong>English</strong> اور <strong>Urdu</strong>۔ کسی بھی زبان کو منتخب کرتے ہی پورا گائیڈ فوری طور پر اسی زبان میں تبدیل ہو جاتا ہے اور اردو کے لیے خود بخود RTL سیٹ ہو جاتا ہے۔"], ["यह tool Blogger पर direct standalone HTML mode में पूरी तरह compatible है और Blogger के default header, sidebar और footer को छुपाकर एक clean full-screen web app की तरह चलता है।", "यह उपकरण ब्लॉगर पर सीधे स्टैंडअलोन HTML मोड में पूर्णतः संगत है और ब्लॉगर के डिफ़ॉल्ट हेडर, साइडबार और फ़ुटर को छिपाकर एक स्वच्छ फ़ुल-स्क्रीन वेब ऐप की तरह चलता है।", "This tool is fully compatible with Blogger standalone HTML mode, hiding default Blogger headers, sidebars, and footers to run as a clean full-screen web app.", "یہ ٹول بلاگر پر براہِ راست اسٹینڈ الون HTML موڈ میں مکمل طور پر ہم آہنگ ہے اور بلاگر کے غیر ضروری حصوں کو چھپا کر صاف فل اسکرین ویب ایپ کی طرح چلتا ہے۔"], ["Workflow 6.1 के मुताबिक़ आप अपनी website या blog के visitors को जिस भाषा में guide पढ़ाना चाहें, वह dropdown से एक click में चुन सकते हैं।", "कार्यप्रवाह 6.1 के अनुसार आप अपनी वेबसाइट या ब्लॉग के आगंतुकों को जिस भाषा में गाइड पढ़ाना चाहें, वह ड्रॉपडाउन से एक क्लिक में चुन सकते हैं।", "Following workflow 6.1, visitors can switch the guide to their preferred reading language with a single click from the dropdown.", "ورک فلو 6.1 کے مطابق قارئین ایک کلک میں اپنی پسندیدہ زبان منتخب کر کے پورا گائیڈ پڑھ سکتے ہیں۔"], ["Workflow 6.2 के मुताबिक़ अंत में <strong>Israr Tool Zone HTML Code Convert PRO</strong> हर creator, blogger और student के लिए एक भरोसेमंद tool है। अपने codes convert करें और <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर और tools देखें।", "कार्यप्रवाह 6.2 के अनुसार अंत में <strong>Israr Tool Zone HTML Code Convert PRO</strong> प्रत्येक क्रिएटर, ब्लॉगर और छात्र के लिए एक विश्वसनीय उपकरण है। अपने कोड रूपांतरित करें तथा <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> पर अन्य टूल्स देखें।", "Following workflow 6.2, <strong>Israr Tool Zone HTML Code Convert PRO</strong> is a dependable utility for every creator, blogger, and student — convert your snippets and explore more tools at <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a>.", "ورک فلو 6.2 کے مطابق آخر میں <strong>Israr Tool Zone HTML Code Convert PRO</strong> ہر کریئٹر اور بلاگر کے لیے ایک قابلِ اعتماد ٹول ہے، اور مزید ٹولز کے لیے <a href=\"https://www.technoisrar.in/\" target=\"_blank\" rel=\"noopener noreferrer\">www.technoisrar.in</a> وزٹ کریں۔"], ["<strong>Instant 5-Language Translation:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक tap में तुरंत switch करें।", "<strong>त्वरित 5-भाषा अनुवाद:</strong> Roman, Roman Hindi, Only Hindi, English और Urdu के बीच एक टैप में तुरंत बदलें।", "<strong>Instant 5-Language Translation:</strong> Switch instantaneously between Roman, Roman Hindi, Only Hindi, English, and Urdu in one tap.", "<strong>5 زبانوں کا فوری مکمل ترجمہ:</strong> Roman، Roman Hindi، Only Hindi، English اور Urdu کے درمیان ایک کلک میں فوری ترجمہ حاصل کریں۔"], ["<strong>Standalone Full-Screen Blogger Compatibility:</strong> Blogger theme के unwanted elements को hide करके pure app-like experience देता है।", "<strong>स्टैंडअलोन फ़ुल-स्क्रीन ब्लॉगर संगतता:</strong> ब्लॉगर थीम के अवांछित तत्वों को छिपाकर शुद्ध ऐप जैसा अनुभव प्रदान करता है।", "<strong>Standalone Full-Screen Blogger Compatibility:</strong> Hides unwanted Blogger template elements to provide a pure app-like experience.", "<strong>اسٹینڈ الون فل اسکرین بلاگر مطابقت:</strong> بلاگر تھیم کے غیر ضروری حصوں کو چھپا کر خالص ویب ایپ جیسا تجربہ فراہم کرتا ہے۔"], ["<strong>All-in-One HTML Parser Suite:</strong> Entity encoding, progress bar, Copy/Save/Clear, HTML/TXT download, 200-record history, 30-day recovery और custom JSON backup एक ही file में।", "<strong>ऑल-इन-वन HTML पार्सर सूट:</strong> एंटिटी एन्कोडिंग, प्रगति पट्टी, Copy/Save/Clear, HTML/TXT डाउनलोड, 200-रिकॉर्ड इतिहास, 30-दिन रिकवरी और कस्टम JSON बैकअप एक ही फ़ाइल में।", "<strong>All-in-One HTML Parser Suite:</strong> Entity encoding, progress bar, Copy/Save/Clear, HTML/TXT download, 200-record history, 30-day recovery, and custom JSON backup in one file.", "<strong>آل ان ون HTML پارسر سوٹ:</strong> اینٹیٹی انکوڈنگ، پروگریس بار، Copy/Save/Clear، HTML/TXT ڈاؤن لوڈ، 200 ریکارڈ ہسٹری، 30 دن ریکوری اور کسٹم JSON بیک اپ سب ایک ہی فائل میں۔"], ["<strong>Checklist 6.1:</strong> हमेशा converted code को Copy या Save करने के बाद ही template में लगाएँ।", "<strong>जाँच सूची 6.1:</strong> सदैव रूपांतरित कोड को Copy या Save करने के बाद ही टेम्पलेट में लगाएँ।", "<strong>Checklist 6.1:</strong> Always Copy or Save your converted code before pasting it into your template.", "<strong>چیک لسٹ 6.1:</strong> ہمیشہ تبدیل شدہ کوڈ کو Copy یا Save کرنے کے بعد ہی ٹیمپلیٹ میں لگائیں۔"], ["<strong>Checklist 6.2:</strong> ज़रूरी converted history का JSON backup custom file name से download करके safe रखें।", "<strong>जाँच सूची 6.2:</strong> महत्वपूर्ण रूपांतरित इतिहास का JSON बैकअप कस्टम फ़ाइल नाम से डाउनलोड करके सुरक्षित रखें।", "<strong>Checklist 6.2:</strong> Download a JSON backup of important converted history using a custom filename.", "<strong>چیک لسٹ 6.2:</strong> اہم ہسٹری کا JSON بیک اپ کسٹم فائل نام کے ساتھ ڈاؤن لوڈ کر کے محفوظ رکھیں۔"], ["<strong>Final Note:</strong> हमेशा clean और verified parsed code के साथ काम करें और अपनी history का JSON backup save रखें।", "<strong>अंतिम नोट:</strong> सदैव स्वच्छ और सत्यापित पार्स कोड के साथ कार्य करें और अपने इतिहास का JSON बैकअप सहेज रखें।", "<strong>Final Note:</strong> Always work with clean, verified parsed code and keep a JSON backup of your history.", "<strong>حتمی نوٹ:</strong> ہمیشہ صاف اور تصدیق شدہ کوڈ کے ساتھ کام کریں اور اپنی ہسٹری کا JSON بیک اپ محفوظ رکھیں۔"]];
  var romanCache = [];

  function getIdx(id) {
    if (id === "roman_hindi") return 0;
    if (id === "only_hindi") return 1;
    if (id === "en") return 2;
    if (id === "ur") return 3;
    return -1;
  }

  function applyLang(id) {
    try { localStorage.setItem("israr_html_article_lang", String(id)); } catch (e) {}
    try { localStorage.setItem("israr_hc_lang", String(id)); } catch (e) {}
    var l = null;
    for (var q = 0; q < LANGS.length; q++) {
      if (LANGS[q].id === id) { l = LANGS[q]; break; }
    }
    if (!l) l = LANGS[0];

    var title = document.getElementById("vgArticleTitle");
    var btn = document.getElementById("vgLangBtn");
    var body = document.getElementById("vgArticleBody");
    var ti = getIdx(l.id);

    if (body) {
      body.setAttribute("dir", l.dir);
      body.setAttribute("lang", l.id);
      var nodes = body.querySelectorAll("p, h3, li, blockquote");
      if (!romanCache.length) {
        for (var r = 0; r < nodes.length; r++) {
          romanCache.push(nodes[r].innerHTML);
        }
      }
      for (var i = 0; i < nodes.length; i++) {
        if (ti === -1) {
          if (romanCache[i] !== undefined) nodes[i].innerHTML = romanCache[i];
        } else if (T[i] && typeof T[i][ti] === "string") {
          nodes[i].innerHTML = T[i][ti];
        }
      }
    }

    if (title) {
      title.textContent = l.title;
      title.setAttribute("dir", l.dir);
    }
    if (btn) {
      btn.textContent = l.name;
    }
    var items = document.querySelectorAll(".vg-lang-item");
    for (var a = 0; a < items.length; a++) {
      items[a].classList.toggle("active", items[a].getAttribute("data-id") === l.id);
    }
  }

  window.vgApplyLang = applyLang;

  function initLang() {
    var list = document.getElementById("vgLangList");
    var btn = document.getElementById("vgLangBtn");
    var dd = document.getElementById("vgLangDd");
    if (!list || !btn) return;
    var bodyEl = document.getElementById("vgArticleBody");
    if (bodyEl && !romanCache.length) {
      var nn = bodyEl.querySelectorAll("p, h3, li, blockquote");
      for (var r2 = 0; r2 < nn.length; r2++) {
        romanCache.push(nn[r2].innerHTML);
      }
    }
    list.innerHTML = "";
    LANGS.forEach(function(l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "vg-lang-item";
      b.setAttribute("data-id", l.id);
      b.textContent = l.name;
      b.addEventListener("click", function(e) {
        e.preventDefault();
        e.stopPropagation();
        applyLang(l.id);
        list.classList.remove("open"); list.style.display = "none";
        btn.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
      list.appendChild(b);
    });
    btn.onclick = null;
    btn.addEventListener("click", function(e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = list.classList.toggle("open");
      list.style.display = isOpen ? "block" : "none";
      btn.classList.toggle("open", isOpen);
      btn.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape") {
        list.classList.remove("open"); list.style.display = "none";
        btn.classList.remove("open");
      }
    });
    document.addEventListener("click", function(e) {
      if (dd && !dd.contains(e.target)) {
        list.classList.remove("open"); list.style.display = "none";
        btn.classList.remove("open");
      }
    });
    var saved = null;
    try { saved = localStorage.getItem("israr_html_article_lang") || localStorage.getItem("israr_hc_lang"); } catch (e) {}
    if (saved && LANGS.some(function(x) { return x.id === saved; })) {
      applyLang(saved);
    } else {
      applyLang("roman");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLang);
  else initLang();
})();

/* 6. MOBILE & BROWSER BACK BUTTON HANDLER */
(function() {
  var vgTrapActive = false, vgHandlingPop = false;
  function ensureHomeHistoryEntry() {
  try {
  if (!vgTrapActive) {
  history.pushState({
  vgHomePage: 1 }
  , "", window.location.href);
  vgTrapActive = true;
  }
  }
  catch (e) {
  }
  }
  function isSubViewOpen() {
  var sub = document.getElementById("subPageView"), drawer = document.getElementById("vg-drawer");
  return !!(sub && sub.style.display && sub.style.display !== "none") || !!(drawer && drawer.classList.contains("open"));
  }
  function goToHomePageCleanly() {
  vgHandlingPop = true;
  var sub = document.getElementById("subPageView");
  if (sub && sub.style.display && sub.style.display !== "none") {
  sub.style.display = "none";
  var ma = document.getElementById("mainAppContainer");
  if (ma) ma.style.display = "";
  if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  }
  var drawer = document.getElementById("vg-drawer"), overlay = document.getElementById("vg-overlay"),
  menuToggle = document.getElementById("vg-menu-toggle");
  if (drawer) drawer.classList.remove("open");
  if (overlay) overlay.classList.remove("active");
  if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  try {
  window.scrollTo({
  top: 0, behavior: "smooth" }
  );
  }
  catch (e) {
  window.scrollTo(0, 0);
  }
  setTimeout(function() {
  vgHandlingPop = false;
  }
  , 120);
  }
  window.addEventListener("load", function() { setTimeout(ensureHomeHistoryEntry, 250); });
  window.addEventListener("popstate", function() {
  if (vgHandlingPop) return;
  if (isSubViewOpen() || window.scrollY > 30) {
  goToHomePageCleanly();
  try {
  history.pushState({
  vgHomePage: 1 }
  , "", window.location.href);
  vgTrapActive = true;
  }
  catch (e) {
  }
  }
  }
  );
})();
/* 4B. DIRECT RECOVERY & BACKUP SUBVIEW BINDING */
(function() {
  function bindSubViews() {
    var recBtn = document.getElementById("recoveryModalBtn"); var bakBtn = document.getElementById("backupModalBtn");
    var subPage = document.getElementById("subPageView");
  var subPageTitle = document.getElementById("subPageTitle");
  var subPageActionButtons = document.getElementById("subPageActionButtons");
  var subPageContentBody = document.getElementById("subPageContentBody");
    if (!subPage || !subPageTitle || !subPageActionButtons || !subPageContentBody) return;
    function readHistSafe() {
  try {
  return JSON.parse(localStorage.getItem("israr_html_converter_history_v2") || "[]") || [];
  }
  catch (e) {
  return [];
  }
  }
    function writeHistSafe(arr) {
  try {
  localStorage.setItem("israr_html_converter_history_v2", JSON.stringify(arr || []));
  }
  catch (e) {
  }
  }
    function readRecSafe() {
  try {
  return JSON.parse(localStorage.getItem("israr_html_converter_recovery_v3") || "[]") || [];
  }
  catch (e) {
  return [];
  }
  }
    function writeRecSafe(arr) {
  try {
  localStorage.setItem("israr_html_converter_recovery_v3", JSON.stringify(arr || []));
  }
  catch (e) {
  }
  }
    function esc(s) {
  return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }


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
      if (!modal || !tEl || !mEl || !okBtn || !cBtn) { if (confirm(msg) && typeof onOk === "function") onOk(); return; }
      tEl.textContent = title || "Confirm";
  mEl.textContent = msg || "Are you sure?";
  okBtn.textContent = okText || "OK";
  okBtn.className = isDanger ? "sec-btn danger" : "sec-btn";
  modal.classList.add("active");
      function closePop() {
  modal.classList.remove("active");
  okBtn.onclick = null;
  cBtn.onclick = null;
  modal.onclick = null;
  }
      cBtn.onclick = closePop;
  modal.onclick = function(ev) {
  if (ev.target === modal) closePop();
  }
  ;
  okBtn.onclick = function() {
  closePop();
  if (typeof onOk === "function") onOk();
  }
  ;
    }
    function syncRecBar() {
      var selCount = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected").length;
      var markLabel = (markMode && selCount > 0) ? ("Confirm Delete (" + selCount + ")") : (markMode ? "Cancel Mark" : "\u2713 Mark");
      var markCls = (markMode && selCount > 0) ? "sec-btn danger" : "sec-btn";
      var restLabel = (markMode && selCount > 0) ? ("\u21bb Restore (" + selCount + ")") : "\u21bb Restore";
      subPageActionButtons.className = "sec-actions israr-lab-recovery-actions";
      subPageActionButtons.innerHTML = '<button type="button" class="sec-btn" id="recGoBackBtn">\u2190 Back</button>' + '<button type="button" class="' + markCls + '" id="recDoMarkBtn">' + markLabel + '</button>' + '<button type="button" class="sec-btn danger" id="recDoAllDelBtn">All Delete</button>' + '<button type="button" class="sec-btn" id="recDoRestoreBtn">' + restLabel + '</button>';
      document.getElementById("recGoBackBtn").onclick = function() { markMode = false; hideSubOverlay(); };
      document.getElementById("recDoMarkBtn").onclick = function() {
  var recArr = readRecSafe();
  if (!recArr.length) {
  alert("Recovery me koi item nahi hai.");
  return;
  }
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
  var delIds = Array.from(markedEls).map(function(el) {
  return String(el.getAttribute("data-recovery-id"));
  }
  );
  var kept = recArr.filter(function(it) {
  return delIds.indexOf(String(it.id)) === -1;
  }
  );
  writeRecSafe(kept);
  markMode = false;
  renderRecList();
  }
  ;
      document.getElementById("recDoAllDelBtn").onclick = function() {
  var recArr = readRecSafe();
  if (!recArr.length) {
  alert("Recovery is already empty.");
  return;
  }
  openConfirmPopup("All Delete Confirm", "Kya aap Recovery ke sabhi " + recArr.length + " items ko permanently delete karna chahte hain?",
  "OK", true, function() {
  writeRecSafe([]);
  markMode = false;
  renderRecList();
  }
  );
  }
  ;
      document.getElementById("recDoRestoreBtn").onclick = function() {
  var recArr = readRecSafe();
  if (!recArr.length) {
  alert("No items to restore.");
  return;
  }
  var histArr = readHistSafe();
  var markedEls = subPageContentBody.querySelectorAll(".recovery-item.recovery-selected");
  if (markMode && markedEls.length > 0) {
  var restIds = Array.from(markedEls).map(function(el) {
  return String(el.getAttribute("data-recovery-id"));
  }
  );
  var toRest = recArr.filter(function(it) {
  return restIds.indexOf(String(it.id)) !== -1;
  }
  );
  var remaining = recArr.filter(function(it) {
  return restIds.indexOf(String(it.id)) === -1;
  }
  );
  writeHistSafe(toRest.concat(histArr));
  writeRecSafe(remaining);
  markMode = false;
  renderRecList();
  if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  alert(toRest.length + " marked items restored to Converted History!");
  return;
  }
  var total = recArr.length;
  writeHistSafe(recArr.concat(histArr));
  writeRecSafe([]);
  markMode = false;
  renderRecList();
  if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  alert("All " + total + " items restored to Converted History!");
  }
  ;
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
  html += '<div class="recovery-item hist-item" data-recovery-id="' + esc(item.id) + '" style="cursor:pointer;"><div style="display:flex;align-items:center;gap:8px;width:100%;"><div class="rec-tick-wrap" aria-hidden="true"><span class="rec-dot-circle">\u25cf</span></div><div style="flex-grow:1;overflow:hidden;"><div class="hist-text-line">' + esc(snip) + '</div><div class="hist-time-line">' + esc(dStr) + ' | Permanent delete in: <strong>' + remDays(item.timestamp) + ' days</strong></div></div></div><div class="hist-btn-row"><button type="button" class="h-btn" data-rec-one-restore="' + esc(item.id) + '" style="color:#00ff66 !important; border-color:#00ff66;">Restore</button><button type="button" class="h-btn" data-rec-copy-code="' + encodeURIComponent(item.title || item.text || "") + '">Text Copy</button><button type="button" class="h-btn" data-rec-dl-code="' + encodeURIComponent(item.title || item.text || "") + '" data-rec-dl-id="' + esc(item.id) + '">Download</button><button type="button" class="h-btn del" data-rec-one-del="' + esc(item.id) + '">Delete</button></div></div>';
  }
  );
      html += "</div>"; subPageContentBody.innerHTML = html; syncRecBar();
      subPageContentBody.querySelectorAll(".recovery-item").forEach(function(card) {
  card.onclick = function(ev) {
  if (ev.target && ev.target.closest(".hist-btn-row")) return;
  if (!markMode) markMode = true;
  card.classList.toggle("recovery-selected");
  var wrap = document.getElementById("recoveryItemsWrap");
  if (wrap && markMode) wrap.classList.add("rec-mark-active");
  syncRecBar();
  }
  ;
  }
  );
      subPageContentBody.querySelectorAll("[data-rec-one-restore]").forEach(function(b) {
  b.onclick = function(ev) {
  ev.stopPropagation();
  var targetId = String(b.getAttribute("data-rec-one-restore"));
  var rArr = readRecSafe();
  var hArr = readHistSafe();
  var found = rArr.find(function(x) {
  return String(x.id) === targetId;
  }
  );
  if (found) {
  writeHistSafe([found].concat(hArr));
  writeRecSafe(rArr.filter(function(x) {
  return String(x.id) !== targetId;
  }
  ));
  renderRecList();
  if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  }
  }
  ;
  }
  );
      subPageContentBody.querySelectorAll("[data-rec-copy-code]").forEach(function(b) {
  b.onclick = function(ev) {
  ev.stopPropagation();
  var val = decodeURIComponent(b.getAttribute("data-rec-copy-code") || "");
  if (navigator.clipboard && navigator.clipboard.writeText) {
  navigator.clipboard.writeText(val).catch(function() {
  }
  );
  }
  b.textContent = "OK";
  setTimeout(function() {
  b.textContent = "Text Copy";
  }
  , 1500);
  }
  ;
  }
  );
      subPageContentBody.querySelectorAll("[data-rec-dl-code]").forEach(function(b) {
  b.onclick = function(ev) {
  ev.stopPropagation();
  var val = decodeURIComponent(b.getAttribute("data-rec-dl-code") || "");
  var fid = b.getAttribute("data-rec-dl-id") || Date.now();
  var a = document.createElement("a");
  var u = URL.createObjectURL(new Blob([val], {
  type: "text/html" }
  ));
  a.href = u;
  a.download = "htmlcode_recovered_" + fid + ".html";
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function() {
  URL.revokeObjectURL(u);
  }
  , 1500);
  }
  ;
  }
  );
      subPageContentBody.querySelectorAll("[data-rec-one-del]").forEach(function(b) {
  b.onclick = function(ev) {
  ev.stopPropagation();
  var targetId = String(b.getAttribute("data-rec-one-del"));
  openConfirmPopup("Delete Item", "Kya aap is item ko permanently delete karna chahte hain?",
  "Delete", true, function() {
  var rArr = readRecSafe();
  writeRecSafe(rArr.filter(function(x) {
  return String(x.id) !== targetId;
  }
  ));
  renderRecList();
  }
  );
  }
  ;
  }
  );
    }
    var mainApp = document.getElementById("mainAppContainer");
    function showSubOverlay() {
  try {
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  }
  catch (e) {
  }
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
      var defName = "IsrarToolZone_HTMLConverter_History_" + new Date().toISOString().slice(0, 10);
      subPageTitle.innerHTML = '<i class="fas fa-database"></i> Backup & Restore Manager';
      subPageActionButtons.className = "sec-actions";
      subPageActionButtons.innerHTML = '<button type="button" class="sec-btn" id="bakGoBackBtn" style="width:auto; padding:0 14px;">\u2190 Back</button>' + '<button type="button" class="sec-btn" id="bakTopSaveBtn" style="width:auto; padding:0 14px;">Backup</button>' + '<label class="sec-btn" style="cursor:pointer; display:inline-flex; align-items:center; width:auto; padding:0 14px; margin:0;">Import <input type="file" id="bakTopImportInput" accept=".json" style="display:none;"></label>';
      subPageContentBody.innerHTML = '<div class="box" style="max-width:560px; margin:0 auto; display:flex; flex-direction:column; gap:14px;">' + '<p style="font-size:13px; color:var(--text); font-weight:700; margin:0;">Apne Converted History box ka backup file name likhein (ya default naam rehne dein) aur JSON file save ya restore karein:</p>' + '<div><label for="backupFileNameInput" style="font-size:11.5px; color:var(--muted); margin-bottom:5px;">Backup File Name (.json):</label><input type="text" id="backupFileNameInput" value="' + esc(defName) + '" placeholder="Backup file name likhein..." /></div>' + '<div style="display:flex; gap:10px; flex-wrap:wrap;"><button type="button" id="bakMainSaveBtn" style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:linear-gradient(120deg,#ff5e00,#ffad33); color:#fff; font-size:12.5px; font-weight:800; cursor:pointer;">Backup (Save JSON)</button><label style="flex:1; min-width:140px; height:40px; border:none; border-radius:9px; background:#0d9488; color:#fff; font-size:12.5px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; margin:0;"><i class="fas fa-upload" style="margin-right:6px;"></i> Import Backup <input type="file" id="bakMainImportInput" accept=".json" style="display:none;"></label></div></div>';
      showSubOverlay();
      document.getElementById("bakGoBackBtn").onclick = function() { hideSubOverlay(); };
      function doExport() {
  var inp = document.getElementById("backupFileNameInput");
  var raw = inp && inp.value ? inp.value.trim() : "";
  if (!raw) raw = "IsrarToolZone_HTMLConverter_History_" + new Date().toISOString().slice(0, 10);
  var fname = raw.replace(/[\\/:*?"<>|]+/g, "_"); if (!/\.json$/i.test(fname)) fname += ".json"; var payload = { app: "Israr Tool Zone HTML Code Convert PRO", backupType: "Converted History", exportDate: new Date().toISOString(), history: readHistSafe() }; var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" }); var u = URL.createObjectURL(blob); var a = document.createElement("a"); a.href = u; a.download = fname; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function() { URL.revokeObjectURL(u); }, 1500); }
      function doImport(ev) {
  var f = ev.target && ev.target.files && ev.target.files[0];
  if (!f) return;
  var rd = new FileReader();
  rd.onload = function(re) {
  try {
  var parsed = JSON.parse(re.target.result);
  var list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.history) ? parsed.history : null);
  if (!list) {
  alert("Invalid backup format.");
  return;
  }
  var cur = readHistSafe();
  var seen = new Set(cur.map(function(x) {
  return String(x.id);
  }
  ));
  var added = list.filter(function(x) {
  return x && typeof x === "object" && (x.title != null || x.text != null) && !seen.has(String(x.id));
  }
  );
  writeHistSafe(added.concat(cur));
  if (typeof window.renderHistoryList === "function") window.renderHistoryList();
  alert("Converted History backup successfully imported and restored!");
  hideSubOverlay();
  }
  catch (err) {
  alert("Invalid JSON file!");
  }
  }
  ;
  rd.readAsText(f);
  }
      document.getElementById("bakTopSaveBtn").onclick = doExport;
  document.getElementById("bakMainSaveBtn").onclick = doExport;
  document.getElementById("bakTopImportInput").onchange = doImport;
  document.getElementById("bakMainImportInput").onchange = doImport;
    }
    if (recBtn) recBtn.addEventListener("click", function(e) {
  e.preventDefault();
  e.stopPropagation();
  openRecoveryView();
  }
  );
    if (bakBtn) bakBtn.addEventListener("click", function(e) {
  e.preventDefault();
  e.stopPropagation();
  openBackupView();
  }
  );
  }
  if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bindSubViews);
  }
  else {
  bindSubViews();
  }
})();
//]]>

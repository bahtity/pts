/* Applies the saved theme before first paint. Classic script, loaded in <head>. */
(function () {
  'use strict';
  try {
    var saved = window.localStorage.getItem('PTC-2026:1.0:theme');
    if (saved === '"light"' || saved === '"dark"' || saved === '"sepia"' || saved === '"contrast"') {
      document.documentElement.setAttribute('data-theme', JSON.parse(saved));
    }
    var tx = window.localStorage.getItem('PTC-2026:1.0:ui.text');
    if (tx === '"strong"' || tx === '"ink"' || tx === '"soft"') document.documentElement.setAttribute('data-text', JSON.parse(tx));
    var bd = window.localStorage.getItem('PTC-2026:1.0:ui.border');
    if (bd === '"strong"' || bd === '"none"') document.documentElement.setAttribute('data-border', JSON.parse(bd));
    if (window.localStorage.getItem('PTC-2026:1.0:ui.loc') === '"off"') document.documentElement.setAttribute('data-loc', 'off');
    var scale = parseFloat(window.localStorage.getItem('PTC-2026:1.0:ui.fontScale'));
    if (scale >= 0.85 && scale <= 1.5) document.documentElement.style.fontSize = (scale * 100) + '%';
  } catch (e) { /* storage unavailable: follow the system theme */ }
  /* ?embed: the page is shown inside the slide presenter, content only */
  if (/[?&]embed\b/.test(window.location.search)) document.documentElement.classList.add('embed');
})();

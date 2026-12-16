/* Core: data registry, script loader, DOM helpers, safe HTML for course text, icons.
   Data files are loaded with classic <script> tags (never fetch), so the app works from file://. */
(function () {
  'use strict';

  var PTC = window.PTC = window.PTC || {};
  window.__CD = window.__CD || [];

  /* ---------- Registry ---------- */

  var registry = {};

  function register(kind, id, data) {
    (registry[kind] = registry[kind] || {})[id] = data;
  }

  /* PTC.data(kind) → all records of a kind; PTC.data(kind, id) → one record */
  PTC.data = function (kind, id) {
    var bucket = registry[kind];
    if (!bucket) return undefined;
    return id === undefined ? bucket : bucket[id];
  };

  /* ---------- Loader ---------- */

  /* Loads one data file and attributes the single record it pushes to kind/id.
     Files load one at a time, so the record pushed during a load belongs to that file. */
  function loadOne(entry) {
    return new Promise(function (resolve, reject) {
      var before = window.__CD.length;
      var s = document.createElement('script');
      s.src = entry.src;
      s.async = false;
      s.onload = function () {
        var pushed = window.__CD.slice(before);
        if (pushed.length !== 1) {
          reject(new Error('Bad data file: ' + entry.src));
          return;
        }
        register(entry.kind, entry.id, pushed[0]);
        resolve(pushed[0]);
      };
      s.onerror = function () {
        if (entry.optional) { resolve(null); return; }
        reject(new Error('Missing data file: ' + entry.src));
      };
      document.head.appendChild(s);
    });
  }

  /* entries: [{ src, kind, id, optional? }] loaded in order */
  PTC.loadSeq = function (entries) {
    return entries.reduce(function (chain, entry) {
      return chain.then(function () { return loadOne(entry); });
    }, Promise.resolve());
  };

  /* ---------- DOM helpers ---------- */

  /* PTC.el('a', { class: 'x', href: '#/', text: '…', html: '…', attrs: {…}, on: { click: fn } }, [children]) */
  PTC.el = function (tag, opts, children) {
    var node = document.createElement(tag);
    opts = opts || {};
    Object.keys(opts).forEach(function (key) {
      var val = opts[key];
      if (val === undefined || val === null || val === false) return;
      if (key === 'class') node.className = val;
      else if (key === 'text') node.textContent = val;
      else if (key === 'html') PTC.setHtml(node, val);
      else if (key === 'on') {
        Object.keys(val).forEach(function (ev) { node.addEventListener(ev, val[ev]); });
      } else if (key === 'attrs') {
        Object.keys(val).forEach(function (a) {
          if (val[a] !== undefined && val[a] !== null && val[a] !== false) node.setAttribute(a, val[a]);
        });
      } else node.setAttribute(key, val);
    });
    (children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  };

  PTC.clear = function (node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  };

  PTC.escapeHtml = function (s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  };

  /* ---------- Safe HTML for course text ----------
     Course text may carry a small set of inline tags (bdi, strong, em…). Anything else is unwrapped
     to its text; no attributes survive except the listed ones. */

  var ALLOWED = {
    BDI: ['dir'], STRONG: [], EM: [], B: [], I: [], BR: [], CODE: [], KBD: [], SUB: [], SUP: [],
    ABBR: ['title'], SPAN: ['lang', 'dir'], MARK: [], DFN: ['data-term'], CITE: ['data-dg', 'data-ref'],
    P: [], UL: [], OL: [], LI: [], H4: [], H5: [],
    TABLE: [], THEAD: [], TBODY: [], TR: [], TH: ['scope', 'colspan', 'rowspan'], TD: ['colspan', 'rowspan']
  };

  function cleanInto(source, target) {
    Array.prototype.forEach.call(source.childNodes, function (n) {
      if (n.nodeType === 3) {
        target.appendChild(document.createTextNode(n.nodeValue));
      } else if (n.nodeType === 1) {
        var allowed = ALLOWED[n.nodeName];
        if (allowed) {
          var copy = document.createElement(n.nodeName.toLowerCase());
          allowed.forEach(function (a) {
            if (n.hasAttribute(a)) copy.setAttribute(a, n.getAttribute(a));
          });
          cleanInto(n, copy);
          target.appendChild(copy);
        } else {
          cleanInto(n, target);
        }
      }
    });
  }

  PTC.setHtml = function (node, str) {
    var tpl = document.createElement('template');
    tpl.innerHTML = String(str);
    var frag = document.createDocumentFragment();
    cleanInto(tpl.content, frag);
    Array.prototype.forEach.call(frag.querySelectorAll('cite[data-dg], cite[data-ref]'), function (c) { // references (i18n.js)
      c.setAttribute('role', 'link');
      c.setAttribute('tabindex', '0');
      if (PTC.tt) c.setAttribute('title', PTC.tt(c.hasAttribute('data-dg') ? 'ui.dgref.go' : 'ui.pageref.go'));
    });
    PTC.clear(node).appendChild(frag);
    return node;
  };

  /* Plain text of a course-text string (for titles, aria-labels, QR captions) */
  PTC.plain = function (str) {
    var tpl = document.createElement('template');
    tpl.innerHTML = String(str);
    return tpl.content.textContent;
  };

  /* Wraps Latin IDs and terms so they keep their direction inside Arabic text */
  PTC.bdi = function (text) {
    return PTC.el('bdi', { text: String(text) });
  };

  /* ---------- Icons (inline SVG, stroke = currentColor) ---------- */

  var ICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    upload: '<path d="M12 21V9M7 14l5-5 5 5M4 4h16"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-6 6.5-6s5.9 2.4 6.5 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14c2.3.4 3.7 2.4 4 5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    play: '<path d="M7 5l12 7-12 7z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    next: '<path d="M9 6l6 6-6 6"/>',
    prev: '<path d="M15 6l-6 6 6 6"/>',
    restart: '<path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
    slides: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5"/>',
    flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
    bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
    sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
    team: '<circle cx="12" cy="7" r="3"/><path d="M6.5 20c.4-3.4 2.7-5.5 5.5-5.5s5.1 2.1 5.5 5.5"/><circle cx="5" cy="9.5" r="2.2"/><path d="M1.5 18.5c.3-2.4 1.7-3.9 3.6-4.2"/><circle cx="19" cy="9.5" r="2.2"/><path d="M22.5 18.5c-.3-2.4-1.7-3.9-3.6-4.2"/>',
    hall: '<rect x="3" y="3" width="18" height="11" rx="1"/><path d="M7 21l3-7M17 21l-3-7M12 14v2"/>',
    device: '<rect x="6" y="2.5" width="12" height="19" rx="2"/><path d="M10.5 18.5h3"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    stairs: '<path d="M3 20h5v-5h5v-5h5V5h3"/>',
    pie: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.4M12 17v.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9v.2h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    chart: '<path d="M4 20V11M10 20V5M16 20v-6M2 20h20"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c2 2 10 2 12 0v-5M22 9v6"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/>',
    display: '<path d="M3 18l4.5-12L12 18M4.6 14h5.8"/><path d="M14 18l3.5-8 3.5 8M15.1 15.5h4.8"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    building: '<path d="M4 21V5l8-3v19M12 9h8v12M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20"/>',
    locate: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.2"/><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    screens: '<rect x="2" y="5" width="11" height="8" rx="1"/><rect x="11" y="9" width="11" height="8" rx="1"/><path d="M5 17h5M16 21h3"/>'
  };

  /* Decorative art, shared by the app (CSS custom properties) and the slides (rasterised):
     "side" is a small painted landscape (sun, rolling hills, two birds) for the side box; "wash" is a soft
     watercolour-like wash of the course colours for page and slide backgrounds. Colours are translucent so
     they sit quietly on light and dark themes; text never depends on them. */
  PTC.art = {
    side: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240" width="800" height="480">' +
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B94B" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#F2B94B" stop-opacity="0.18"/></linearGradient></defs>' +
      '<rect y="60" width="400" height="180" fill="url(#sky)"/>' +
      '<circle cx="292" cy="104" r="34" fill="#F2B94B" fill-opacity="0.55"/>' +
      '<circle cx="292" cy="104" r="48" fill="#F2B94B" fill-opacity="0.14"/>' +
      '<path d="M0 168 C60 128 120 132 180 152 S300 120 400 140 V240 H0Z" fill="#7FA6E6" fill-opacity="0.42"/>' +
      '<path d="M0 190 C70 160 140 176 210 186 S330 160 400 176 V240 H0Z" fill="#4FB5A6" fill-opacity="0.45"/>' +
      '<path d="M0 214 C90 196 170 210 250 216 S360 200 400 206 V240 H0Z" fill="#8E77D6" fill-opacity="0.40"/>' +
      '<g fill="none" stroke="#5A6B85" stroke-opacity="0.55" stroke-width="2.2" stroke-linecap="round">' +
      '<path d="M120 88 q7 -7 14 0 q7 -7 14 0"/><path d="M156 70 q5 -5 10 0 q5 -5 10 0"/></g></svg>',
    wash: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" width="1600" height="1000" preserveAspectRatio="none">' +
      '<defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter></defs>' +
      '<g filter="url(#b)">' +
      '<ellipse cx="160" cy="120" rx="360" ry="220" fill="#2F6FDB" fill-opacity="0.13"/>' +
      '<ellipse cx="1480" cy="880" rx="380" ry="240" fill="#18A592" fill-opacity="0.13"/>' +
      '<ellipse cx="1420" cy="260" rx="260" ry="180" fill="#8E77D6" fill-opacity="0.10"/>' +
      '<ellipse cx="260" cy="900" rx="300" ry="170" fill="#F2B94B" fill-opacity="0.12"/>' +
      '<ellipse cx="820" cy="520" rx="320" ry="160" fill="#E0457B" fill-opacity="0.05"/>' +
      '</g></svg>',
    /* a tall ribbon (top to bottom): pale course-colour band with two crossing curved lines and small rings
       where they meet; proportioned for the 0.5 × 7.5 in strip at the left edge of content slides */
    strip: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 1500" width="100" height="1500" preserveAspectRatio="none"><defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#D6E2F8"/><stop offset="0.35" stop-color="#CDEBE6"/><stop offset="0.7" stop-color="#E2DAF6"/><stop offset="1" stop-color="#F7E3B8"/></linearGradient><linearGradient id="l" x1="0" y1="0" x2="0" y2="1500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#1747A6"/><stop offset="0.35" stop-color="#0F8B7E"/><stop offset="0.7" stop-color="#6B4FBF"/><stop offset="1" stop-color="#C98A00"/></linearGradient></defs><rect width="100" height="1500" fill="url(#r)"/><path d="M50 0 C20 62.5 20 187.5 50 250 S80 437.5 50 500 S20 687.5 50 750 S80 937.5 50 1000 S20 1187.5 50 1250 S80 1437.5 50 1500" fill="none" stroke="url(#l)" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round"/><path d="M50 0 C80 62.5 80 187.5 50 250 S20 437.5 50 500 S80 687.5 50 750 S20 937.5 50 1000 S80 1187.5 50 1250 S20 1437.5 50 1500" fill="none" stroke="url(#l)" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="250" r="7" fill="#FFFFFF" stroke="url(#l)" stroke-width="3.5"/><circle cx="50" cy="500" r="7" fill="#FFFFFF" stroke="url(#l)" stroke-width="3.5"/><circle cx="50" cy="750" r="7" fill="#FFFFFF" stroke="url(#l)" stroke-width="3.5"/><circle cx="50" cy="1000" r="7" fill="#FFFFFF" stroke="url(#l)" stroke-width="3.5"/><circle cx="50" cy="1250" r="7" fill="#FFFFFF" stroke="url(#l)" stroke-width="3.5"/></svg>',
    uri: function (name) { return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(PTC.art[name]); }
  };
  (function () {
    var st = document.documentElement.style;
    st.setProperty('--art-side', 'url("' + PTC.art.uri('side') + '")');
    st.setProperty('--art-wash', 'url("' + PTC.art.uri('wash') + '")');
  })();

  /* dir: true marks icons that should mirror in RTL (arrows) */
  PTC.icon = function (name, dir) {
    var span = document.createElement('span');
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"' +
      (dir ? ' class="icon-dir"' : '') + '>' + (ICONS[name] || '') + '</svg>';
    return span.firstChild;
  };
})();

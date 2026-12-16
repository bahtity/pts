/* In-browser presenter: #/present/<day or module>[/<slide number>][/presenter].
   The slides are the PowerPoint export's own slides: views-export.js builds the day deck on a recorder (the
   subset of the PptxGenJS API it uses) instead of PptxGenJS, and this file draws what was recorded as HTML at
   the same positions (inches × 100 px). The PowerPoint file is not affected.
   - Audience view: the slide fills the screen. «المحتوى» (C) puts the matching course page beside the slide; it
     follows every slide change (the slide's location code → its unit page and topic).
   - Presenter view (S, a second window): current and next slide, speaker notes (instructor builds), timer,
     and the matching content. The two windows stay on the same slide in both directions.
   - Keys: Space, Enter, Page Down, ↓ and the arrow pointing along the reading direction go forward; Backspace,
     Page Up, ↑ and the opposite arrow go back; a number then Enter jumps; Home/End; F full screen.
   - Two screens (D): with Chrome's window-management permission, this window goes full screen on the other
     screen (projector) and the presenter window opens full size on this one, in one click. Without it, the
     guide explains the manual steps.
   - Help (?): the presenting guide, also a page of its own (#/present-help), so a presenter can manage alone.
   - Printing gives the slides one per page (the slide size is the page size). */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;
  var PX = 100, PT = PX / 72, SW = 13.33, SH = 7.5;
  var SLIDE_W = SW * PX, SLIDE_H = SH * PX;

  /* ---------- Recorder ---------- */
  function Recorder() {
    this.slides = [];
    this.masters = {};
    this.ShapeType = { rect: 'rect', roundRect: 'roundRect', ellipse: 'ellipse', line: 'line', triangle: 'triangle' };
  }
  Recorder.prototype.defineSlideMaster = function (m) { this.masters[m.title] = m; };
  Recorder.prototype.addSlide = function (opts) {
    var s = { master: opts && opts.masterName ? this.masters[opts.masterName] : null, items: [], notes: [], background: null };
    s.addText = function (text, o) { s.items.push({ k: 'text', text: text, o: o || {} }); return s; };
    s.addShape = function (type, o) { s.items.push({ k: 'shape', type: type, o: o || {} }); return s; };
    s.addImage = function (o) { s.items.push({ k: 'image', o: o || {} }); return s; };
    s.addTable = function (rows, o) { s.items.push({ k: 'table', rows: rows, o: o || {} }); return s; };
    s.addNotes = function (t) { s.notes.push(String(t)); return s; };
    this.slides.push(s);
    return s;
  };

  /* ---------- Drawing ---------- */
  var ARABIC = /[؀-ۿ]/;
  function hex(c) { return c ? '#' + String(c).replace('#', '') : null; }
  function dataUrl(d) { return !d ? '' : /^data:/.test(d) ? d : 'data:' + d; }
  function place(node, o) {
    node.style.left = (o.x || 0) * PX + 'px';
    node.style.top = (o.y || 0) * PX + 'px';
    node.style.width = (o.w || 0) * PX + 'px';
    node.style.height = (o.h || 0) * PX + 'px';
    return node;
  }
  function div(cls) { var d = document.createElement('div'); d.className = cls; return d; }

  /* Text → paragraphs of runs, PptxGenJS style: a run with breakLine ends its paragraph; the first run sets the
     paragraph's options (bullet, alignment, direction) */
  function paragraphs(text) {
    var out = [], cur = null;
    function open(o) { cur = { o: o || {}, runs: [] }; out.push(cur); }
    if (!Array.isArray(text)) {
      String(text == null ? '' : text).split('\n').forEach(function (line) { open({}); cur.runs.push({ text: line, o: {} }); });
      return out;
    }
    text.forEach(function (r) {
      if (r == null) return;
      var ro = typeof r === 'object' ? (r.options || {}) : {};
      var t = typeof r === 'object' ? String(r.text == null ? '' : r.text) : String(r);
      if (!cur) open(ro);
      t.split('\n').forEach(function (part, i) { if (i) open(ro); cur.runs.push({ text: part, o: ro }); });
      if (ro.breakLine) cur = null;
    });
    return out;
  }

  function fillText(host, text, o) {
    paragraphs(text).forEach(function (p) {
      var po = p.o, d = div('ps-p');
      var plain = p.runs.map(function (r) { return r.text; }).join('');
      var rtl = po.rtlMode === true || o.rtlMode === true || ARABIC.test(plain);
      d.dir = rtl ? 'rtl' : 'ltr';
      var align = po.align || o.align;
      if (align) d.style.textAlign = align === 'justify' ? 'justify' : align;
      if (o.paraSpaceAfter) d.style.marginBlockEnd = o.paraSpaceAfter * PT + 'px';
      if (po.bullet) {
        var ind = ((po.bullet && po.bullet.indent) || 27) * PT;
        d.style.paddingInlineStart = ind + 'px';
        d.style.textIndent = -ind + 'px';
        var b = document.createElement('span');
        b.className = 'ps-bullet';
        b.style.width = ind + 'px';
        b.textContent = '•';
        d.appendChild(b);
      }
      p.runs.forEach(function (r) {
        var ro = r.o, s = document.createElement('span');
        s.textContent = r.text;
        if (ro.bold) s.style.fontWeight = '700';
        if (ro.italic) s.style.fontStyle = 'italic';
        if (ro.underline) s.style.textDecoration = 'underline';
        if (ro.color) s.style.color = hex(ro.color);
        if (ro.fontSize) s.style.fontSize = ro.fontSize * PT + 'px';
        if (ro.fontFace) s.style.fontFamily = ro.fontFace;
        if (ro.lang) s.lang = String(ro.lang).split('-')[0];
        d.appendChild(s);
      });
      if (!plain) d.appendChild(document.createTextNode('​'));
      host.appendChild(d);
    });
  }

  function textFont(node, o) {
    node.style.fontFamily = o.fontFace || 'Arial';
    node.style.fontSize = (o.fontSize || 18) * PT + 'px';
    node.style.color = hex(o.color) || '#000000';
    if (o.bold) node.style.fontWeight = '700';
  }

  function insets(o) {
    if (o.margin === 0) return [0, 0, 0, 0];
    if (typeof o.margin === 'number') return [o.margin * PT, o.margin * PT, o.margin * PT, o.margin * PT];
    if (Array.isArray(o.margin)) return [o.margin[3] * PT, o.margin[1] * PT, o.margin[2] * PT, o.margin[0] * PT];
    return [5, 10, 5, 10]; // PowerPoint defaults: 0.05″ top/bottom, 0.1″ left/right
  }

  function shapeLook(node, type, o) {
    var fill = o.fill || {};
    if (fill.color && fill.type !== 'none') {
      node.style.background = hex(fill.color);
      if (fill.transparency) node.style.opacity = String(1 - fill.transparency / 100);
    }
    var line = o.line || {};
    if (line.color && line.width) node.style.border = line.width * PT + 'px ' + (line.dashType === 'dash' ? 'dashed' : 'solid') + ' ' + hex(line.color);
    if (type === 'roundRect') node.style.borderRadius = (o.rectRadius || 0.1) * PX + 'px';
    if (type === 'ellipse') node.style.borderRadius = '50%';
    if (type === 'triangle') node.style.clipPath = 'polygon(50% 0, 100% 100%, 0 100%)';
    if (o.rotate) node.style.transform = 'rotate(' + o.rotate + 'deg)';
  }

  function textItem(text, o) {
    var d = place(div('ps-item ps-text'), o);
    var ins = insets(o);
    d.style.padding = ins[0] + 'px ' + ins[1] + 'px ' + ins[2] + 'px ' + ins[3] + 'px';
    d.style.justifyContent = o.valign === 'middle' ? 'center' : o.valign === 'bottom' ? 'flex-end' : 'flex-start';
    textFont(d, o);
    if (o.shape) shapeLook(d, o.shape, o);
    else if (o.fill && o.fill.color) d.style.background = hex(o.fill.color);
    var inner = div('ps-inner');
    fillText(inner, text, o);
    d.appendChild(inner);
    if (o.fit === 'shrink') d.setAttribute('data-fit', '');
    return d;
  }

  function shapeItem(type, o) {
    if (type === 'line') {
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'ps-item ps-line');
      var w = (o.w || 0) * PX, h = (o.h || 0) * PX, line = o.line || {};
      svg.setAttribute('width', String(Math.max(w, 1)));
      svg.setAttribute('height', String(Math.max(h, 1)));
      svg.style.left = (o.x || 0) * PX + 'px';
      svg.style.top = (o.y || 0) * PX + 'px';
      var l = document.createElementNS(NS, 'line');
      l.setAttribute('x1', '0'); l.setAttribute('y1', '0'); l.setAttribute('x2', String(w)); l.setAttribute('y2', String(h));
      l.setAttribute('stroke', hex(line.color) || '#000');
      l.setAttribute('stroke-width', String((line.width || 1) * PT));
      if (line.dashType === 'dash') l.setAttribute('stroke-dasharray', '6 4');
      svg.appendChild(l);
      return svg;
    }
    var d = place(div('ps-item ps-shape'), o);
    shapeLook(d, type, o);
    return d;
  }

  function imageItem(o, go) {
    if (o.hyperlink && o.hyperlink.slide) {
      var a = place(div('ps-item ps-link'), o);
      a.title = o.hyperlink.tooltip || '';
      a.setAttribute('role', 'link');
      a.addEventListener('click', function (e) { e.stopPropagation(); go(o.hyperlink.slide - 1); });
      return a;
    }
    var img = place(document.createElement('img'), o);
    img.className = 'ps-item ps-img';
    img.alt = '';
    img.src = dataUrl(o.data || o.path);
    img.style.objectFit = o.sizing && o.sizing.type === 'cover' ? 'cover' : o.sizing && o.sizing.type === 'contain' ? 'contain' : 'fill';
    return img;
  }

  function tableItem(rows, o) {
    var t = document.createElement('table');
    t.className = 'ps-item ps-table';
    t.dir = 'ltr'; // rows are already ordered for PowerPoint's left-to-right tables
    t.style.left = (o.x || 0) * PX + 'px';
    t.style.top = (o.y || 0) * PX + 'px';
    t.style.width = (o.w || 0) * PX + 'px';
    textFont(t, o);
    var cols = Array.isArray(o.colW) ? o.colW : null;
    if (cols) {
      var cg = document.createElement('colgroup');
      cols.forEach(function (w) { var c = document.createElement('col'); c.style.width = w * PX + 'px'; cg.appendChild(c); });
      t.appendChild(cg);
    }
    var border = o.border && o.border.pt ? (o.border.pt * PT) + 'px solid ' + (hex(o.border.color) || '#000') : 'none';
    var tb = document.createElement('tbody');
    (rows || []).forEach(function (row, ri) {
      var tr = document.createElement('tr');
      var rh = Array.isArray(o.rowH) ? o.rowH[ri] : o.rowH;
      if (rh) tr.style.height = rh * PX + 'px';
      (row || []).forEach(function (cell) {
        var co = (cell && typeof cell === 'object' && cell.options) || {};
        var td = document.createElement('td');
        td.style.border = border;
        td.style.verticalAlign = (co.valign || o.valign) === 'middle' ? 'middle' : (co.valign || o.valign) === 'bottom' ? 'bottom' : 'top';
        td.style.textAlign = co.align || o.align || 'left';
        if (co.fill && co.fill.color) td.style.background = hex(co.fill.color);
        if (co.color) td.style.color = hex(co.color);
        if (co.bold) td.style.fontWeight = '700';
        if (co.fontSize) td.style.fontSize = co.fontSize * PT + 'px';
        if (co.colspan) td.colSpan = co.colspan;
        if (co.rowspan) td.rowSpan = co.rowspan;
        var text = cell && typeof cell === 'object' ? cell.text : cell;
        fillText(td, text == null ? '' : text, { align: co.align || o.align, rtlMode: co.rtlMode || o.rtlMode });
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    return t;
  }

  function masterItem(obj) {
    if (obj.rect) return shapeItem('rect', obj.rect);
    if (obj.line) return shapeItem('line', obj.line);
    if (obj.text) return textItem(obj.text.text, obj.text.options || {});
    if (obj.image) return imageItem(obj.image);
    return null;
  }

  /* One slide as a 1333 × 750 px canvas */
  function drawSlide(rs, n, go) {
    var root = div('ps-slide');
    root.style.left = '0'; // the canvas is laid out in physical inches, like the PowerPoint slide
    root.style.width = SLIDE_W + 'px';
    root.style.height = SLIDE_H + 'px';
    var bg = rs.background || (rs.master && rs.master.background) || { color: 'FFFFFF' };
    if (bg.data || bg.path) { root.style.backgroundImage = 'url("' + dataUrl(bg.data || bg.path) + '")'; root.style.backgroundSize = '100% 100%'; }
    else root.style.background = hex(bg.color) || '#FFFFFF';
    if (rs.master) {
      (rs.master.objects || []).forEach(function (obj) { var node = masterItem(obj); if (node) root.appendChild(node); });
      if (rs.master.slideNumber) {
        var sn = rs.master.slideNumber;
        root.appendChild(textItem(String(n), { x: sn.x, y: sn.y, w: sn.w, h: sn.h, fontFace: sn.fontFace, fontSize: sn.fontSize, bold: sn.bold, color: sn.color, align: sn.align, valign: 'middle' }));
      }
    }
    rs.items.forEach(function (it) {
      var node = it.k === 'text' ? textItem(it.text, it.o)
        : it.k === 'shape' ? shapeItem(it.type, it.o)
        : it.k === 'image' ? imageItem(it.o, go || function () {})
        : it.k === 'table' ? tableItem(it.rows, it.o) : null;
      if (node) root.appendChild(node);
    });
    return root;
  }

  /* "Shrink text on overflow", which PowerPoint applies once the text is edited: here it is applied at once */
  function fitText(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-fit]'), function (box) {
      var inner = box.firstChild;
      var avail = box.clientHeight - parseFloat(box.style.paddingTop || 0) - parseFloat(box.style.paddingBottom || 0);
      var z = 1;
      while (inner.getBoundingClientRect().height > avail + 1 && z > 0.5) { z -= 0.05; inner.style.zoom = String(z); }
    });
  }

  /* A slide inside a frame, scaled to fit it */
  function mount(frame, rs, n, go) {
    PTC.clear(frame);
    if (!rs) return;
    var holder = div('ps-holder');
    var slide = drawSlide(rs, n, go);
    holder.appendChild(slide);
    frame.appendChild(holder);
    fitText(slide);
    scale(frame);
  }
  function scale(frame) {
    var holder = frame.firstChild;
    if (!holder) return;
    var s = Math.min(frame.clientWidth / SLIDE_W, frame.clientHeight / SLIDE_H) || 0;
    holder.style.width = SLIDE_W * s + 'px';
    holder.style.height = SLIDE_H * s + 'px';
    holder.firstChild.style.transform = 'scale(' + s + ')';
  }

  /* ---------- Slide → course page ---------- */
  function routeFor(code) {
    if (!code) return '';
    var parts = String(code).split('›');
    var m = parts[0].trim();
    var info = PTC.course.module(m);
    if (!info) return '';
    var rest = (parts[1] || '').split('·').map(function (x) { return x.trim(); });
    var key = (rest[0] || '').replace(/^s-/, '');
    var dg = rest[1] && /^(dg|an)-/.test(rest[1]) ? rest[1] : null;
    var tid = PTC.slideTopic ? PTC.slideTopic(info.module, key, dg) : null;
    return 'module/' + m + (tid ? '/' + tid : '');
  }

  /* ---------- The presenter ---------- */
  var active = null;   // the presenter shown in this window
  var peer = null;     // the other presenter window (audience ↔ presenter)
  var pageStyle = null;

  function baseUrl() { return window.location.href.split('#')[0].split('?')[0]; }

  function post(msg) {
    try { if (peer && !peer.closed) peer.postMessage(msg, '*'); } catch (e) { /* the other window is gone */ }
  }
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || !d.ptcPresent) return;
    peer = e.source;
    if (active && typeof d.n === 'number' && d.n !== active.n) active.show(d.n, true);
    if (d.hello && active) post({ ptcPresent: true, n: active.n });
  });

  function cleanup() {
    active = null;
    document.documentElement.classList.remove('presenting');
    if (pageStyle) { pageStyle.remove(); pageStyle = null; }
  }

  function Presenter(main, deck, scope, view, start) {
    var self = this;
    var slides = deck.slides, N = slides.length;
    var presenter = view === 'presenter';
    var root = el('div', { class: 'present' + (presenter ? ' present--presenter' : ''), tabindex: '-1' });
    var stage = el('div', { class: 'present__stage' });
    var nextFrame = presenter ? el('div', { class: 'present__next' }) : null;
    var notes = presenter ? el('div', { class: 'present__notes', 'aria-live': 'polite' }) : null;
    var content = el('iframe', { class: 'present__content', title: PTC.tt('ui.present.content') });
    /* divider between the slides and the course material: drag, arrow keys, double-click resets */
    var split = el('div', { class: 'present__split', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical', title: PTC.tt('ui.present.resize'), 'aria-label': PTC.tt('ui.present.resize') });
    var count = el('button', { type: 'button', class: 'present__count', title: PTC.tt('ui.present.jump') });
    var timer = el('span', { class: 'present__timer', title: PTC.tt('ui.present.timer') });
    var t0 = Date.now();
    self.n = Math.min(Math.max(0, start), N - 1);

    function btn(icon, key, fn, dir) {
      var b = el('button', { type: 'button', class: 'present__btn', title: PTC.tt(key), 'aria-label': PTC.tt(key) }, [PTC.icon(icon, dir)]);
      b.addEventListener('click', function (e) { e.stopPropagation(); fn(); });
      return b;
    }
    var contentBtn = btn('sidebar', 'ui.present.content', toggleContent);
    var bar = el('div', { class: 'present__bar' }, [
      btn('back', 'ui.present.prev', function () { go(self.n - 1); }, true),
      count,
      btn('arrow', 'ui.present.next', function () { go(self.n + 1); }, true),
      el('span', { class: 'present__sep' }),
      presenter ? null : contentBtn,
      presenter ? null : btn('display', 'ui.present.presenter', openPresenter),
      presenter ? null : btn('screens', 'ui.present.twoScreens', twoScreens),
      btn('info', 'ui.present.helpBtn', openHelp),
      btn('expand', 'ui.present.fullscreen', fullscreen),
      presenter ? timer : null,
      btn('close', 'ui.present.exit', exit)
    ]);

    if (presenter) {
      /* the course material takes most of the window; the slides column (current, next, notes) is narrow */
      root.appendChild(el('div', { class: 'present__grid' }, [
        el('div', { class: 'present__main' }, [
          stage,
          el('p', { class: 'present__label', text: PTC.tt('ui.present.nextSlide') }), nextFrame,
          notes
        ]),
        split,
        el('div', { class: 'present__side' }, [
          el('p', { class: 'present__label', text: PTC.tt('ui.present.content') }), content
        ]),
        bar
      ]));
    } else {
      root.appendChild(stage);
      root.appendChild(split);
      root.appendChild(content);
      root.appendChild(bar);
    }
    main.appendChild(root);

    /* The slides column width, as a percentage of the window; each window keeps its own */
    var SPLIT_KEY = 'present.split.' + (presenter ? 'presenter' : 'single');
    var SPLIT_DEFAULT = presenter ? 33 : 61, SPLIT_MIN = 15, SPLIT_MAX = 85;
    var splitGrid = presenter ? root.firstChild : root;
    function setSplit(pct, save) {
      pct = Math.round(Math.min(SPLIT_MAX, Math.max(SPLIT_MIN, pct)));
      splitGrid.style.setProperty('--present-split', pct + '%');
      split.setAttribute('aria-valuenow', String(pct));
      if (save) { try { PTC.store.set(SPLIT_KEY, pct); } catch (e) { /* storage off */ } }
      scale(stage); if (nextFrame) scale(nextFrame);
    }
    split.setAttribute('aria-valuemin', String(SPLIT_MIN));
    split.setAttribute('aria-valuemax', String(SPLIT_MAX));
    var savedSplit = null;
    try { savedSplit = PTC.store.get(SPLIT_KEY); } catch (e) { /* storage off */ }
    setSplit(typeof savedSplit === 'number' ? savedSplit : SPLIT_DEFAULT, false);
    split.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      split.setPointerCapture(e.pointerId);
      root.classList.add('is-resizing');
      var rtl = getComputedStyle(splitGrid).direction === 'rtl';
      function move(ev) {
        var r = splitGrid.getBoundingClientRect();
        setSplit(100 * (rtl ? r.right - ev.clientX : ev.clientX - r.left) / r.width, false);
      }
      function up() {
        root.classList.remove('is-resizing');
        split.removeEventListener('pointermove', move);
        split.removeEventListener('pointerup', up);
        split.removeEventListener('pointercancel', up);
        setSplit(+split.getAttribute('aria-valuenow'), true);
      }
      split.addEventListener('pointermove', move);
      split.addEventListener('pointerup', up);
      split.addEventListener('pointercancel', up);
    });
    split.addEventListener('dblclick', function () { setSplit(SPLIT_DEFAULT, true); });
    split.addEventListener('click', function (e) { e.stopPropagation(); });
    split.addEventListener('keydown', function (e) {
      /* keys on the divider resize it and never move the slides */
      var rtl = getComputedStyle(splitGrid).direction === 'rtl';
      var step = { ArrowLeft: rtl ? 2 : -2, ArrowRight: rtl ? -2 : 2 }[e.key];
      e.stopPropagation();
      if (step) { e.preventDefault(); setSplit(+split.getAttribute('aria-valuenow') + step, true); }
      else if (e.key === 'Home' || e.key === 'Enter') { e.preventDefault(); setSplit(SPLIT_DEFAULT, true); }
    });

    function go(i) { self.show(i, false); }
    self.show = function (i, fromPeer) {
      if (i < 0 || i >= N) return;
      self.n = i;
      mount(stage, slides[i], i + 1, go);
      if (nextFrame) mount(nextFrame, slides[i + 1], i + 2, function () {});
      count.textContent = PTC.tt('ui.present.of', { n: i + 1, total: N });
      if (notes) {
        PTC.clear(notes);
        var txt = slides[i].notes.join('\n\n').replace(/^⌖[^\n]*\n*/, '').trim();
        notes.appendChild(el('p', { class: 'present__label', text: PTC.tt('ui.present.notes') }));
        notes.appendChild(el('div', { class: 'present__notes-text', text: txt || PTC.tt('ui.present.noNotes') }));
      }
      var r = routeFor(slides[i].__loc) || '';
      var want = baseUrl() + '?embed#/' + r;
      if ((presenter || root.classList.contains('with-content')) && content.getAttribute('src') !== want) content.setAttribute('src', want);
      content.setAttribute('data-route', want);
      var hash = '#/present/' + scope + '/' + (i + 1) + (presenter ? '/presenter' : '');
      try { window.history.replaceState(null, '', hash); } catch (e) { /* file:// in some setups */ }
      if (!fromPeer) post({ ptcPresent: true, n: i });
    };

    function toggleContent() {
      if (presenter) return;
      var on = root.classList.toggle('with-content');
      contentBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on && content.getAttribute('src') !== content.getAttribute('data-route')) content.setAttribute('src', content.getAttribute('data-route'));
      try { PTC.store.set('present.content', on); } catch (e) { /* storage off */ }
      setTimeout(function () { scale(stage); }, 0);
    }
    function openPresenter() {
      peer = window.open(baseUrl() + '#/present/' + scope + '/' + (self.n + 1) + '/presenter', 'ptc-presenter', 'popup,width=1280,height=800');
    }
    /* A short message over the slides */
    var toastEl = el('div', { class: 'present__toast', role: 'status', 'aria-live': 'polite' });
    root.appendChild(toastEl);
    var toastT = null;
    function toast(key, ms) {
      toastEl.textContent = PTC.tt(key);
      toastEl.classList.add('is-on');
      clearTimeout(toastT);
      toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, ms || 6000);
    }

    /* Two screens: this window full screen on the other screen (the projector), the presenter window full
       size on this one. Needs Chrome's window-management permission, asked once.
       Full screen on another screen and a new window are allowed only straight after a click or key press.
       When Chrome has to ask for the permission, answering its prompt uses up that key press, so the move
       cannot happen by itself: a large button then asks for one more click, which does it (moveBtn). The
       same button is the fallback when the move fails for any other reason. With the permission already
       granted, D moves the slides at once. */
    var moveBtn = el('button', { type: 'button', class: 'present__move', hidden: 'hidden' }, [
      PTC.icon('screens'), el('span', { text: PTC.tt('ui.present.ts.moveBtn') })
    ]);
    root.appendChild(moveBtn);
    var pendingScreens = null;
    moveBtn.addEventListener('click', function (e) {
      e.stopPropagation(); // not a click on the slide (which would advance it)
      moveBtn.hidden = true;
      if (pendingScreens) moveTo(pendingScreens, true);
    });
    function offerMove(d) {
      pendingScreens = d;
      moveBtn.hidden = false;
      moveBtn.focus();
    }

    function screensOf(d) {
      var cur = d.currentScreen;
      var others = d.screens.filter(function (s) { return s !== cur; });
      return others.length ? { cur: cur, target: others.filter(function (s) { return !s.isPrimary; })[0] || others[0] } : null;
    }

    /* Method 1: this window full screen on the other screen, the presenter window opened on this one.
       Order matters: full screen first, then the window, in the same gesture. */
    function moveTo(d, fromButton) {
      var sc = screensOf(d);
      if (!sc) { toast('ui.present.ts.oneScreen', 12000); return; }
      if (fromButton) { openAudienceOn(sc); return; } // the button uses the window method directly
      var url = baseUrl() + '#/present/' + scope + '/' + (self.n + 1) + '/presenter';
      var fs = root.requestFullscreen ? root.requestFullscreen({ screen: sc.target }) : Promise.reject(new Error('fullscreen'));
      var win = window.open(url, 'ptc-presenter', 'popup,left=' + sc.cur.availLeft + ',top=' + sc.cur.availTop + ',width=' + sc.cur.availWidth + ',height=' + sc.cur.availHeight);
      fs.then(function () {
        if (win) peer = win;
        pendingScreens = null;
        toast(win ? 'ui.present.ts.done' : 'ui.present.ts.popupBlocked', 9000);
      }, function (err) {
        /* Chrome refused full screen on the other screen: method 2 (a new slides window on that screen,
           this window as presenter). The presenter window just opened is not needed then. */
        if (window.console) console.warn('Two screens, full screen refused:', err && (err.name + ' ' + err.message));
        if (win && !win.closed) win.close();
        if (!openAudienceOn(sc, true)) offerMove(d);
      });
    }

    /* Method 2 (no full-screen request): the slides open in a new window that fills the other screen, and
       this window becomes the presenter view. Placing a window on another screen is what the
       window-management permission allows; inside that window one F gives full screen. */
    function openAudienceOn(sc, quiet) {
      var t = sc.target;
      /* the target screen travels in the address, so the new window can place itself there (see audienceWindow) */
      var url = baseUrl() + '?screen=' + [t.availLeft, t.availTop, t.availWidth, t.availHeight].join(',') + '#/present/' + scope + '/' + (self.n + 1);
      var win = window.open(url, 'ptc-audience', 'popup,left=' + t.availLeft + ',top=' + t.availTop + ',width=' + t.availWidth + ',height=' + t.availHeight);
      if (!win) {
        if (!quiet) { toast('ui.present.ts.manual', 15000); openHelp(); }
        return false;
      }
      peer = win;
      pendingScreens = null;
      if (document.fullscreenElement) document.exitFullscreen();
      PTC.go('present/' + scope + '/' + (self.n + 1) + '/presenter'); // this window: notes, next slide, timer
      return true;
    }

    function twoScreens() {
      if (!('getScreenDetails' in window)) { toast('ui.present.ts.noApi', 9000); openHelp(); return; }
      if (window.screen.isExtended === false) { toast('ui.present.ts.oneScreen', 12000); return; }
      var ask = navigator.permissions && navigator.permissions.query
        ? navigator.permissions.query({ name: 'window-management' }).then(function (p) { return p.state; }, function () { return 'prompt'; })
        : Promise.resolve('prompt');
      ask.then(function (state) {
        if (state === 'denied') { toast('ui.present.ts.denied', 12000); openHelp(); return; }
        window.getScreenDetails().then(function (d) {
          if (state === 'granted') moveTo(d, false); // the key press is still valid
          else offerMove(d);                         // the prompt used it up: one more click
        }, function () {
          toast('ui.present.ts.denied', 12000);
          openHelp();
        });
      });
    }

    function openHelp() {
      PTC.present.helpDialog(); // a modal dialog shows above the full-screen slides
    }

    function fullscreen() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (root.requestFullscreen) root.requestFullscreen();
    }
    function exit() {
      if (document.fullscreenElement) document.exitFullscreen();
      var r = routeFor(slides[self.n].__loc);
      PTC.go(r || 'day/' + scope.split('-')[0]);
    }

    /* typed number + Enter jumps, as in PowerPoint */
    var typed = '', typedAt = 0;
    count.addEventListener('click', function () {
      var input = el('input', { type: 'text', inputmode: 'numeric', class: 'present__jump', 'aria-label': PTC.tt('ui.present.jump') });
      input.value = String(self.n + 1);
      count.replaceWith(input);
      input.focus(); input.select();
      function done(goTo) {
        var v = parseInt(String(input.value).replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); }), 10);
        input.replaceWith(count);
        if (goTo && v >= 1 && v <= N) go(v - 1);
        root.focus();
      }
      input.addEventListener('keydown', function (e) {
        e.stopPropagation();
        if (e.key === 'Enter') done(true);
        if (e.key === 'Escape') done(false);
      });
      input.addEventListener('blur', function () { if (input.isConnected) done(false); });
    });

    self.key = function (e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.target === moveBtn) return; // Enter or Space on the "move" button clicks it, not the next slide
      if (document.querySelector('dialog[open]')) return; // the guide is open
      var rtl = document.documentElement.dir === 'rtl';
      var k = e.key;
      var fwd = k === ' ' || k === 'PageDown' || k === 'ArrowDown' || k === 'n' || (k === (rtl ? 'ArrowLeft' : 'ArrowRight'));
      var back = k === 'Backspace' || k === 'PageUp' || k === 'ArrowUp' || k === 'p' || (k === (rtl ? 'ArrowRight' : 'ArrowLeft'));
      if (/^[0-9]$/.test(k)) { if (Date.now() - typedAt > 1500) typed = ''; typed += k; typedAt = Date.now(); return; }
      if (k === 'Enter') {
        if (typed) { var v = parseInt(typed, 10); typed = ''; if (v >= 1 && v <= N) go(v - 1); }
        else go(self.n + 1);
        e.preventDefault(); return;
      }
      if (fwd) { go(self.n + 1); e.preventDefault(); }
      else if (back) { go(self.n - 1); e.preventDefault(); }
      else if (k === 'Home') go(0);
      else if (k === 'End') go(N - 1);
      else if (k === 'f' || k === 'F') fullscreen();
      else if (k === 'c' || k === 'C') toggleContent();
      else if ((k === 's' || k === 'S') && !presenter) openPresenter();
      else if ((k === 'd' || k === 'D') && !presenter) twoScreens();
      else if (k === '?' || k === 'h' || k === 'H') openHelp();
    };

    /* the bar hides itself on the audience screen after a moment without the mouse */
    var hideT = null;
    function wake() {
      root.classList.remove('bar-hidden');
      clearTimeout(hideT);
      if (!presenter) hideT = setTimeout(function () { root.classList.add('bar-hidden'); }, 2500);
    }
    root.addEventListener('mousemove', wake);
    stage.addEventListener('click', function () { go(self.n + 1); });
    wake();

    if (presenter) setInterval(function () {
      if (!timer.isConnected) return;
      var s = Math.floor((Date.now() - t0) / 1000);
      timer.textContent = Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
    }, 1000);

    var ro = new ResizeObserver(function () { scale(stage); if (nextFrame) scale(nextFrame); });
    ro.observe(stage);
    if (nextFrame) ro.observe(nextFrame);

    /* the slides window opened for the second screen (method 2): the audience sees only the slides, never the
       content pane (the presenter window has it); it also places itself on that screen, because Chrome may
       open it on the presenter's screen whatever position it was asked for */
    var audienceWindow = !presenter && !!window.opener && window.name === 'ptc-audience';
    if (audienceWindow) {
      var place = /[?&]screen=(-?\d+),(-?\d+),(\d+),(\d+)/.exec(window.location.search);
      if (place) {
        try { window.moveTo(+place[1], +place[2]); window.resizeTo(+place[3], +place[4]); } catch (e) { /* the user moves it */ }
      }
    }
    var stored = false;
    try { stored = PTC.store.get('present.content') === true; } catch (e) { /* storage off */ }
    if (stored && !presenter && !audienceWindow) root.classList.add('with-content');
    contentBtn.setAttribute('aria-pressed', root.classList.contains('with-content') ? 'true' : 'false');

    /* printing: every slide, one per page */
    var printBox = el('div', { class: 'present__print', 'aria-hidden': 'true' });
    root.appendChild(printBox);
    self.printAll = function () {
      if (printBox.childNodes.length) return;
      slides.forEach(function (rs, i) {
        var page = div('ps-page');
        var s = drawSlide(rs, i + 1);
        page.appendChild(s);
        printBox.appendChild(page);
        fitText(s);
      });
    };

    self.show(self.n, false);
    /* the slides window opened on the second screen by the presenter (method 2) */
    toast(presenter ? 'ui.present.hintPresenter' : (audienceWindow ? 'ui.present.hintAudienceWindow' : 'ui.present.hint'), audienceWindow ? 15000 : 7000);
    if ((presenter || audienceWindow) && window.opener) { peer = window.opener; post({ ptcPresent: true, hello: true, n: self.n }); }
    root.focus();
  }

  document.addEventListener('keydown', function (e) { if (active && active.key) active.key(e); });
  window.addEventListener('beforeprint', function () { if (active && active.printAll) active.printAll(); });

  PTC.onNavigate(function (r) { if (r.name !== 'present') cleanup(); });

  PTC.route('present', function (main, args) {
    var scope = args[0] || (PTC.course.days()[0] || {}).id;
    var info = PTC.course.module(scope);
    var day = info ? info.day.id : (PTC.course.day(scope) ? scope : (PTC.course.days()[0] || {}).id);
    var view = args.indexOf('presenter') >= 0 ? 'presenter' : 'audience';
    var start = parseInt(args[1], 10) ? parseInt(args[1], 10) - 1 : -1;
    document.documentElement.classList.add('presenting');
    if (!pageStyle) {
      pageStyle = el('style', { text: '@page { size: ' + SW + 'in ' + SH + 'in; margin: 0; }' });
      document.head.appendChild(pageStyle);
    }
    var wait = el('p', { class: 'present__wait', text: PTC.tt('ui.present.building') });
    main.appendChild(wait);
    var deck = new Recorder();
    PTC.slideDeck(day, deck).then(function () {
      if (!wait.isConnected) return; // navigated away meanwhile
      wait.remove();
      if (start < 0) {
        /* a unit scope starts at that unit's first slide */
        start = 0;
        if (info) deck.slides.some(function (s, i) { if (s.__loc && s.__loc.split('›')[0] === info.module.id) { start = i; return true; } return false; });
      }
      active = new Presenter(main, deck, scope, view, start);
    }, function (e) {
      wait.textContent = PTC.tt('ui.export.failed') + ' ' + (e && e.message ? e.message : '');
    });
    return PTC.tt('ui.present.title');
  });

  /* ---------- Presenting guide (dialog in the presenter, page at #/present-help) ---------- */
  function guide() {
    var parts = [];
    ['start', 'two', 'manual', 'one', 'keys', 'trouble'].forEach(function (k) {
      parts.push(el('h3', { text: PTC.tt('ui.present.help.' + k + 'Title') }));
      parts.push(el('div', { class: 'prose', html: PTC.t('ui.present.help.' + k) }));
    });
    return parts;
  }
  var helpEl = null;
  function helpDialog() {
    if (!helpEl) {
      helpEl = el('dialog', { class: 'refs-dialog present-help', 'aria-labelledby': 'present-help-h' });
      helpEl.addEventListener('click', function (e) { if (e.target === helpEl) helpEl.close(); });
      document.body.appendChild(helpEl);
    }
    PTC.clear(helpEl);
    var close = el('button', { type: 'button', class: 'btn btn--primary', on: { click: function () { helpEl.close(); } } }, [PTC.tt('ui.refs.close')]);
    helpEl.appendChild(el('div', { class: 'refs-dialog__inner' }, [
      el('h2', { class: 'refs-dialog__title', id: 'present-help-h', text: PTC.tt('ui.present.help.title') })
    ].concat(guide()).concat([el('div', { class: 'btn-row refs-dialog__actions' }, [close])])));
    helpEl.showModal();
    close.focus({ preventScroll: true });
    helpEl.scrollTop = 0; // open at the top of the guide
  }

  PTC.route('present-help', function (main) {
    var page = el('div', { class: 'container' });
    main.appendChild(page);
    page.appendChild(PTC.ui.breadcrumb([{ label: PTC.t('ui.nav.home'), href: '#/' }, { label: PTC.t('ui.present.help.title') }]));
    page.appendChild(el('header', { class: 'page-head' }, [
      el('h1', { text: PTC.tt('ui.present.help.title') }),
      el('p', { class: 'page-head__lead', text: PTC.tt('ui.present.help.lead') })
    ]));
    page.appendChild(el('div', { class: 'card present-guide' }, guide()));
    return PTC.tt('ui.present.help.title');
  });

  PTC.present = { routeFor: routeFor, helpDialog: helpDialog };
})();

/* Diagram engine. Geometry lives in content/structure/diagrams.js (language-neutral); every label comes
   from the text file under diagrams.<id>.*. Types:
   - graph:     nodes, groups and edges drawn as SVG; mirrored for RTL when "mirror" is true.
   - matrix:    a table (follows the text direction; never mirrored).
   - heatmap:   a likelihood × impact grid (5×5).
   - animation: a graph (own geometry or another diagram's) stepped through with highlights;
                reduced motion gives a static stepwise version.
   Text keys:  <id>.title, <id>.caption, <id>.n.<node>, <id>.g.<group>, <id>.e.<edge>, <id>.d.<node> (detail),
               matrix: <id>.corner, <id>.r.<row>, <id>.c.<col>, <id>.v.<row>.<col>;
               heatmap: <id>.x.<n>, <id>.y.<n>, <id>.xAxis, <id>.yAxis, <id>.p.<point>;
               animation: <id>.s.<n> (step captions). */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;
  var SVGNS = 'http://www.w3.org/2000/svg';

  /* Light palette used for exports (PDF/PowerPoint), where CSS variables do not resolve */
  var LIGHT = {
    text: '#0B1B33', muted: '#46556B', line: '#AEB9CA', bg: '#FFFFFF',
    neutral: ['#EDF1F7', '#5D6B80'], accent: ['#E6EDFB', '#1747A6'], dark: ['#0B1B33', '#0B1B33'],
    flow: ['#E2F4F9', '#0E7590'], crypto: ['#EFEBFA', '#6B4FBF'], threat: ['#FBEAEA', '#B23434'],
    control: ['#E1F3F0', '#0B7065'], risk: ['#FCF2DA', '#865900']
  };

  function cssVar(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return v && v.trim() ? v.trim() : fallback;
  }

  function livePalette() {
    return {
      text: cssVar('--text', LIGHT.text), muted: cssVar('--text-muted', LIGHT.muted),
      line: cssVar('--border-strong', LIGHT.line), bg: cssVar('--bg-elev', LIGHT.bg),
      neutral: [cssVar('--bg-sunken', LIGHT.neutral[0]), cssVar('--text-faint', LIGHT.neutral[1])],
      accent: [cssVar('--accent-soft', LIGHT.accent[0]), cssVar('--accent', LIGHT.accent[1])],
      dark: [cssVar('--text', LIGHT.dark[0]), cssVar('--text', LIGHT.dark[1])],
      flow: [cssVar('--tone-flow-soft', LIGHT.flow[0]), cssVar('--tone-flow', LIGHT.flow[1])],
      crypto: [cssVar('--tone-crypto-soft', LIGHT.crypto[0]), cssVar('--tone-crypto', LIGHT.crypto[1])],
      threat: [cssVar('--tone-threat-soft', LIGHT.threat[0]), cssVar('--tone-threat', LIGHT.threat[1])],
      control: [cssVar('--tone-control-soft', LIGHT.control[0]), cssVar('--tone-control', LIGHT.control[1])],
      risk: [cssVar('--tone-risk-soft', LIGHT.risk[0]), cssVar('--tone-risk', LIGHT.risk[1])]
    };
  }

  function defs() {
    return PTC.data('structure', 'diagrams') || {};
  }

  function def(id) {
    return defs()[id] || null;
  }

  /* Text helpers: diagram labels are plain text; "|" starts a new line */
  function label(key) {
    var full = 'diagrams.' + key;
    return PTC.has(full) ? PTC.tt(full) : '';
  }
  function lines(s) {
    return s ? s.split('|') : [];
  }

  /* Rough text width for label backgrounds (px at a given font size) */
  function textWidth(s, fs) {
    return s.length * fs * 0.52 + 12;
  }

  /* ---------- Geometry ---------- */

  function geometry(d) {
    if (d.type === 'animation' && d.diagram) {
      var base = def(d.diagram);
      return { w: base.w, h: base.h, mirror: base.mirror, nodes: base.nodes || [], groups: base.groups || [], edges: base.edges || [], labelsFrom: d.diagram };
    }
    return { w: d.w, h: d.h, mirror: d.mirror, nodes: d.nodes || [], groups: d.groups || [], edges: d.edges || [], labelsFrom: null };
  }

  function mirrored(g) {
    return !!g.mirror && PTC.dir === 'rtl';
  }

  function placeRect(g, r) {
    if (!mirrored(g)) return { x: r.x, y: r.y, w: r.w, h: r.h };
    return { x: g.w - r.x - r.w, y: r.y, w: r.w, h: r.h };
  }

  function placePoint(g, p) {
    return mirrored(g) ? [g.w - p[0], p[1]] : [p[0], p[1]];
  }

  function flipSide(g, side) {
    if (!mirrored(g)) return side;
    return side === 'l' ? 'r' : side === 'r' ? 'l' : side;
  }

  function anchor(r, side) {
    if (side === 'l') return [r.x, r.y + r.h / 2];
    if (side === 'r') return [r.x + r.w, r.y + r.h / 2];
    if (side === 't') return [r.x + r.w / 2, r.y];
    return [r.x + r.w / 2, r.y + r.h];
  }

  function autoSide(a, b) {
    var dx = (b.x + b.w / 2) - (a.x + a.w / 2);
    var dy = (b.y + b.h / 2) - (a.y + a.h / 2);
    if (Math.abs(dx) * 0.8 >= Math.abs(dy)) return dx > 0 ? ['r', 'l'] : ['l', 'r'];
    return dy > 0 ? ['b', 't'] : ['t', 'b'];
  }

  function edgeId(e) {
    return e.id || (e.from + '-' + e.to);
  }

  function edgePoints(g, e, rects) {
    var a = rects[e.from], b = rects[e.to];
    if (!a || !b) return null;
    var via = (e.via || []).map(function (p) { return placePoint(g, p); });
    var sides = autoSide(a, b);
    var fs = e.fromSide ? flipSide(g, e.fromSide) : null;
    var ts = e.toSide ? flipSide(g, e.toSide) : null;
    if (via.length) {
      var first = { x: via[0][0], y: via[0][1], w: 0, h: 0 };
      var last = { x: via[via.length - 1][0], y: via[via.length - 1][1], w: 0, h: 0 };
      fs = fs || autoSide(a, first)[0];
      ts = ts || autoSide(last, b)[1];
    } else {
      fs = fs || sides[0];
      ts = ts || sides[1];
    }
    return [anchor(a, fs)].concat(via, [anchor(b, ts)]);
  }

  function midpoint(pts) {
    /* midpoint along the polyline */
    var total = 0, segs = [];
    for (var i = 1; i < pts.length; i++) {
      var len = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      segs.push(len); total += len;
    }
    var half = total / 2;
    for (var j = 0; j < segs.length; j++) {
      if (half <= segs[j]) {
        var t = segs[j] ? half / segs[j] : 0;
        return [pts[j][0] + (pts[j + 1][0] - pts[j][0]) * t, pts[j][1] + (pts[j + 1][1] - pts[j][1]) * t];
      }
      half -= segs[j];
    }
    return pts[0];
  }

  /* ---------- SVG building (string based, so the same output serves the app and exports) ---------- */

  function esc(s) {
    return PTC.escapeHtml(s);
  }

  function textBlock(x, cy, ls, fs, color, weightFirst) {
    var lh = fs * 1.35;
    var top = cy - ((ls.length - 1) * lh) / 2;
    var dir = PTC.dir === 'rtl' ? ' direction="rtl"' : '';
    return ls.map(function (line, i) {
      return '<text x="' + x.toFixed(1) + '" y="' + (top + i * lh).toFixed(1) + '" dominant-baseline="central" text-anchor="middle"' + dir +
        ' font-size="' + fs + '" fill="' + color + '"' + (i === 0 && weightFirst ? ' font-weight="700"' : ' font-weight="500"') + '>' + esc(line) + '</text>';
    }).join('');
  }

  function nodeShape(n, r, fill, stroke) {
    var sw = n.tone === 'dark' ? 0 : 1.6;
    if (n.shape === 'pill') {
      return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="' + (r.h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
    }
    if (n.shape === 'circle') {
      return '<ellipse cx="' + (r.x + r.w / 2) + '" cy="' + (r.y + r.h / 2) + '" rx="' + (r.w / 2) + '" ry="' + (r.h / 2) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
    }
    if (n.shape === 'diamond') {
      var cx = r.x + r.w / 2, cy = r.y + r.h / 2;
      return '<path d="M' + cx + ' ' + r.y + 'L' + (r.x + r.w) + ' ' + cy + 'L' + cx + ' ' + (r.y + r.h) + 'L' + r.x + ' ' + cy + 'Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
    }
    if (n.shape === 'cyl') {
      var e = Math.min(10, r.h / 5);
      return '<path d="M' + r.x + ' ' + (r.y + e) + 'v' + (r.h - 2 * e) + 'a' + (r.w / 2) + ' ' + e + ' 0 0 0 ' + r.w + ' 0v' + (-(r.h - 2 * e)) +
        'a' + (r.w / 2) + ' ' + e + ' 0 0 0 ' + (-r.w) + ' 0z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"/>' +
        '<path d="M' + r.x + ' ' + (r.y + e) + 'a' + (r.w / 2) + ' ' + e + ' 0 0 0 ' + r.w + ' 0" fill="none" stroke="' + stroke + '" stroke-width="' + sw + '"/>';
    }
    return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="10" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + (n.dashed ? ' stroke-dasharray="6 4"' : '') + '/>';
  }

  /* Builds the SVG markup of a graph. opts: { palette, id (label namespace), interactive } */
  function graphSvg(id, d, opts) {
    var g = geometry(d);
    var ns = g.labelsFrom || id;
    var P = opts.palette;
    var rects = {};
    g.nodes.forEach(function (n) { rects[n.id] = placeRect(g, n); });
    var out = [];
    out.push('<svg xmlns="' + SVGNS + '" viewBox="0 0 ' + g.w + ' ' + g.h + '" width="' + g.w + '" height="' + g.h + '" font-family="PTC Sans, Segoe UI, Tahoma, Arial, sans-serif" role="img" aria-label="' + esc(label(ns + '.title')) + '">');
    out.push('<defs>');
    ['flow', 'crypto', 'threat', 'control', 'risk', 'neutral', 'accent', 'dark'].forEach(function (tone) {
      var c = tone === 'neutral' ? P.line : P[tone][1];
      out.push('<marker id="ah-' + id + '-' + tone + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + c + '"/></marker>');
    });
    out.push('</defs>');

    /* groups (trust boundaries, zones) */
    g.groups.forEach(function (gr) {
      var r = placeRect(g, gr);
      var tone = P[gr.tone || 'neutral'] || P.neutral;
      out.push('<g class="dg-group" data-id="' + gr.id + '">');
      out.push('<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="14" fill="' + tone[0] + '" fill-opacity="0.55" stroke="' + tone[1] + '" stroke-width="1.4" stroke-dasharray="' + (gr.solid ? '0' : '7 5') + '"/>');
      var gl = label(ns + '.g.' + gr.id);
      if (gl) out.push(textBlock(r.x + r.w / 2, r.y + 15, [gl], 13.5, tone[1], true));
      out.push('</g>');
    });

    /* edges */
    g.edges.forEach(function (e) {
      var pts = edgePoints(g, e, rects);
      if (!pts) return;
      var tone = e.tone || 'neutral';
      var color = tone === 'neutral' ? P.line : P[tone][1];
      var eid = edgeId(e);
      var dAttr = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
      out.push('<g class="dg-edge" data-id="' + esc(eid) + '">');
      out.push('<path d="' + dAttr + '" fill="none" stroke="' + color + '" stroke-width="2"' + (e.dashed ? ' stroke-dasharray="6 5"' : '') +
        ' marker-end="url(#ah-' + id + '-' + tone + ')"' + (e.bi ? ' marker-start="url(#ah-' + id + '-' + tone + ')"' : '') + '/>');
      if (e.label) {
        var lt = label(ns + '.e.' + eid);
        if (lt) {
          var m = midpoint(pts);
          var ls = lines(lt);
          var fs = 13;
          var w = Math.max.apply(null, ls.map(function (l) { return textWidth(l, fs); }));
          var h = ls.length * fs * 1.35 + 6;
          var off = e.labelOffset || [0, 0];
          var mx = m[0] + (mirrored(g) ? -off[0] : off[0]), my = m[1] + off[1];
          out.push('<rect x="' + (mx - w / 2).toFixed(1) + '" y="' + (my - h / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="6" fill="' + P.bg + '" stroke="' + color + '" stroke-width="0.8" stroke-opacity="0.6"/>');
          out.push(textBlock(mx, my, ls, fs, color, false));
        }
      }
      out.push('</g>');
    });

    /* nodes */
    g.nodes.forEach(function (n) {
      var r = rects[n.id];
      var tone = P[n.tone || 'neutral'] || P.neutral;
      var fill = n.tone === 'dark' ? tone[0] : tone[0];
      var stroke = tone[1];
      var textColor = n.tone === 'dark' ? P.bg : P.text;
      var nl = lines(label(ns + '.n.' + n.id));
      var hasDetail = opts.interactive && PTC.has('diagrams.' + ns + '.d.' + n.id);
      out.push('<g class="dg-node' + (hasDetail ? ' dg-node--detail' : '') + '" data-id="' + n.id + '"' +
        (hasDetail ? ' tabindex="0" role="button" aria-label="' + esc(nl.join(' ')) + '"' : '') + '>');
      out.push(nodeShape(n, r, fill, stroke));
      out.push(textBlock(r.x + r.w / 2, r.y + r.h / 2, nl, n.fs || 15, textColor, nl.length > 1));
      if (hasDetail) {
        var bx = mirrored(g) || PTC.dir === 'rtl' ? r.x + 10 : r.x + r.w - 10;
        out.push('<circle cx="' + bx + '" cy="' + (r.y + 10) + '" r="6.5" fill="' + stroke + '"/><text x="' + bx + '" y="' + (r.y + 10.5) + '" text-anchor="middle" dominant-baseline="central" font-size="10" font-weight="700" fill="' + P.bg + '">+</text>');
      }
      out.push('</g>');
    });
    out.push('</svg>');
    return out.join('');
  }

  /* ---------- Matrix and heatmap (HTML tables) ---------- */

  var MARKS = { yes: '✓', no: '✕', partial: '◐' };

  function matrixTable(id, d) {
    var table = el('table', { class: 'dg-matrix' });
    var head = el('tr', null, [el('th', { scope: 'col', text: label(id + '.corner') })]);
    d.cols.forEach(function (c) {
      head.appendChild(el('th', { scope: 'col', text: label(id + '.c.' + c) }));
    });
    table.appendChild(el('thead', null, [head]));
    var body = el('tbody');
    d.rows.forEach(function (r) {
      var tr = el('tr', null, [el('th', { scope: 'row', text: label(id + '.r.' + r) })]);
      d.cols.forEach(function (c) {
        var v = (d.cells[r] || {})[c];
        var td = el('td');
        if (v === 'text') {
          td.textContent = label(id + '.v.' + r + '.' + c);
        } else if (MARKS[v]) {
          td.className = 'dg-mark dg-mark--' + v;
          td.appendChild(el('span', { 'aria-hidden': 'true', text: MARKS[v] }));
          td.appendChild(el('span', { class: 'visually-hidden', text: PTC.tt('ui.dg.' + v) }));
        } else if (v) {
          td.className = 'dg-tone dg-tone--' + v;
          td.textContent = PTC.tt('ui.dg.level.' + v);
        }
        tr.appendChild(td);
      });
      body.appendChild(tr);
    });
    table.appendChild(body);
    return el('div', { class: 'dg-table-wrap' }, [table]);
  }

  function level(score) {
    if (score <= 4) return 'low';
    if (score <= 9) return 'medium';
    if (score <= 16) return 'high';
    return 'critical';
  }

  function heatmapTable(id, d) {
    var n = d.size || 5;
    var points = d.points || [];
    var table = el('table', { class: 'dg-heatmap' });
    var body = el('tbody');
    for (var l = n; l >= 1; l--) {
      var tr = el('tr', null, [el('th', { scope: 'row', text: label(id + '.y.' + l) })]);
      for (var i = 1; i <= n; i++) {
        var score = l * i;
        var td = el('td', { class: 'dg-heat dg-heat--' + level(score), title: PTC.tt('ui.dg.level.' + level(score)) + ' (' + score + ')' }, [
          el('span', { class: 'dg-heat__score', text: String(score) })
        ]);
        points.filter(function (p) { return p.l === l && p.i === i; }).forEach(function (p) {
          td.appendChild(el('span', { class: 'dg-heat__point', text: label(id + '.p.' + p.id) }));
        });
        tr.appendChild(td);
      }
      body.appendChild(tr);
    }
    var foot = el('tr', null, [el('th', { text: '' })]);
    for (var k = 1; k <= n; k++) foot.appendChild(el('th', { scope: 'col', text: label(id + '.x.' + k) }));
    body.appendChild(foot);
    table.appendChild(body);
    var legend = el('div', { class: 'dg-legend' }, ['low', 'medium', 'high', 'critical'].map(function (lv) {
      return el('span', { class: 'dg-legend__item' }, [el('span', { class: 'dg-heat--' + lv + ' dg-legend__swatch' }), PTC.tt('ui.dg.level.' + lv)]);
    }));
    return el('div', { class: 'dg-heat-wrap' }, [
      el('div', { class: 'dg-axis dg-axis--y', text: label(id + '.yAxis') }),
      el('div', { class: 'dg-table-wrap' }, [table]),
      el('div', { class: 'dg-axis dg-axis--x', text: label(id + '.xAxis') }),
      legend
    ]);
  }

  /* ---------- Interactivity ---------- */

  function wireDetails(figure, ns) {
    var panel = figure.querySelector('.dg-detail');
    var nodes = figure.querySelectorAll('.dg-node--detail');
    Array.prototype.forEach.call(nodes, function (node) {
      function open() {
        var nid = node.getAttribute('data-id');
        Array.prototype.forEach.call(nodes, function (o) { o.classList.toggle('is-active', o === node); });
        PTC.clear(panel);
        panel.hidden = false;
        panel.appendChild(el('h4', { text: label(ns + '.n.' + nid).replace(/\|/g, ' ') }));
        panel.appendChild(el('div', { html: PTC.t('diagrams.' + ns + '.d.' + nid) }));
      }
      node.addEventListener('click', open);
      node.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); }
      });
    });
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function wireAnimation(figure, id, d) {
    var svg = figure.querySelector('.dg-canvas svg'); // the diagram, not an icon in the caption (location marker)
    var steps = d.steps;
    var stepList = figure.querySelector('.dg-steps');
    var captionBox = figure.querySelector('.dg-step-caption');
    var counter = figure.querySelector('.dg-step-counter');
    var playBtn = figure.querySelector('[data-act="play"]');
    var current = -1, timer = null, raf = null;
    var reduce = reducedMotion();
    var token = document.createElementNS(SVGNS, 'circle');
    token.setAttribute('r', '7');
    token.setAttribute('class', 'dg-token');
    token.style.display = 'none';
    svg.appendChild(token);

    function setActive(sel, ids) {
      Array.prototype.forEach.call(svg.querySelectorAll(sel), function (n) {
        var on = !ids || ids.indexOf(n.getAttribute('data-id')) >= 0;
        n.classList.toggle('is-dim', !on);
        n.classList.toggle('is-hot', !!ids && on);
      });
    }

    function moveToken(edgeIdValue, reverse) {
      if (raf) cancelAnimationFrame(raf);
      token.style.display = 'none';
      if (!edgeIdValue || reduce) return;
      var g = svg.querySelector('.dg-edge[data-id="' + edgeIdValue + '"] path');
      if (!g || !g.getTotalLength) return;
      var len = g.getTotalLength();
      var t0 = null;
      token.style.display = '';
      function frame(ts) {
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / 1100);
        var p = g.getPointAtLength(len * (reverse ? 1 - k : k));
        token.setAttribute('cx', p.x);
        token.setAttribute('cy', p.y);
        if (k < 1) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
    }

    function show(i) {
      current = Math.max(0, Math.min(steps.length - 1, i));
      var s = steps[current];
      setActive('.dg-node', s.nodes || []);
      setActive('.dg-edge', s.edges || []);
      setActive('.dg-group', s.groups || null);
      svg.classList.toggle('is-threat', s.tone === 'threat');
      moveToken(s.token || null, !!s.reverse);
      PTC.setHtml(captionBox, PTC.t('diagrams.' + id + '.s.' + (current + 1)));
      counter.textContent = PTC.tt('ui.dg.step', { n: current + 1, total: steps.length });
      Array.prototype.forEach.call(stepList.children, function (li, k) { li.classList.toggle('is-current', k === current); });
    }

    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
      PTC.clear(playBtn).appendChild(PTC.icon('play'));
      playBtn.setAttribute('aria-label', PTC.tt('ui.dg.play'));
    }

    function play() {
      if (current >= steps.length - 1) show(0);
      PTC.clear(playBtn).appendChild(PTC.icon('pause'));
      playBtn.setAttribute('aria-label', PTC.tt('ui.dg.pause'));
      timer = setInterval(function () {
        if (current >= steps.length - 1) { stop(); return; }
        show(current + 1);
      }, 2600);
    }

    figure.querySelector('[data-act="prev"]').addEventListener('click', function () { stop(); show(current - 1); });
    figure.querySelector('[data-act="next"]').addEventListener('click', function () { stop(); show(current + 1); });
    figure.querySelector('[data-act="restart"]').addEventListener('click', function () { stop(); show(0); });
    playBtn.addEventListener('click', function () { if (timer) stop(); else play(); });
    Array.prototype.forEach.call(stepList.children, function (li, k) {
      li.addEventListener('click', function () { stop(); show(k); });
    });
    show(0);
  }

  /* ---------- Public API ---------- */

  PTC.diagram = {
    exists: function (id) { return !!def(id); },

    /* Live diagrams carry the theme's colours resolved at render time; after a theme change, redraw the
       diagrams on screen (matrix and heatmap tables follow CSS by themselves). */
    refresh: function () {
      Array.prototype.forEach.call(document.querySelectorAll('figure.dg--graph, figure.dg--animation'), function (f) {
        var id = f.id.replace(/^fig-/, '');
        var fresh = PTC.diagram.render(id);
        if (!fresh) return;
        f.parentNode.replaceChild(fresh, f);
        if (PTC.abbr) PTC.abbr.mark(fresh);
      });
    },

    /* SVG markup with the light export palette (for PowerPoint and standalone files); null for tables */
    svgMarkup: function (id) {
      var d = def(id);
      if (!d || d.type === 'matrix' || d.type === 'heatmap') return null;
      return graphSvg(id, d, { palette: LIGHT, interactive: false });
    },

    render: function (id) {
      var d = def(id);
      if (!d) return null;
      var ns = d.type === 'animation' && d.diagram ? d.diagram : id;
      var figure = el('figure', { class: 'dg dg--' + d.type, id: 'fig-' + id });
      figure.appendChild(el('figcaption', { class: 'dg-title' }, [
        PTC.loc ? PTC.loc.diagram(id) : el('span', { class: 'chip' }, [PTC.bdi(id)]),
        el('span', { text: label(id + '.title') })
      ]));

      if (d.type === 'matrix') figure.appendChild(matrixTable(id, d));
      else if (d.type === 'heatmap') figure.appendChild(heatmapTable(id, d));
      else {
        var box = el('div', { class: 'dg-canvas' });
        box.innerHTML = graphSvg(id, d, { palette: livePalette(), interactive: d.type !== 'animation' });
        figure.appendChild(box);
      }

      if (PTC.has('diagrams.' + id + '.caption')) {
        figure.appendChild(el('p', { class: 'dg-caption', html: PTC.t('diagrams.' + id + '.caption') }));
      }

      if (d.type === 'graph') {
        if (figure.querySelector('.dg-node--detail')) {
          figure.insertBefore(el('p', { class: 'dg-hint', text: PTC.tt('ui.dg.hint') }), figure.querySelector('.dg-canvas'));
        }
        figure.appendChild(el('div', { class: 'dg-detail', hidden: 'hidden', 'aria-live': 'polite' }));
        wireDetails(figure, ns);
      }

      if (d.type === 'animation') {
        var ol = el('ol', { class: 'dg-steps' });
        d.steps.forEach(function (s, i) { ol.appendChild(el('li', { html: PTC.t('diagrams.' + id + '.s.' + (i + 1)) })); });
        var controls = el('div', { class: 'dg-controls' }, [
          el('button', { type: 'button', class: 'icon-btn icon-btn--light', 'data-act': 'prev', 'aria-label': PTC.tt('ui.dg.prev') }, [PTC.icon('prev', true)]),
          el('button', { type: 'button', class: 'icon-btn icon-btn--light', 'data-act': 'play', 'aria-label': PTC.tt('ui.dg.play') }, [PTC.icon('play')]),
          el('button', { type: 'button', class: 'icon-btn icon-btn--light', 'data-act': 'next', 'aria-label': PTC.tt('ui.dg.next') }, [PTC.icon('next', true)]),
          el('button', { type: 'button', class: 'icon-btn icon-btn--light', 'data-act': 'restart', 'aria-label': PTC.tt('ui.dg.restart') }, [PTC.icon('restart')]),
          el('span', { class: 'dg-step-counter', 'aria-live': 'polite' })
        ]);
        figure.appendChild(controls);
        figure.appendChild(el('div', { class: 'dg-step-caption', 'aria-live': 'polite' }));
        var details = el('details', { class: 'dg-steps-wrap' }, [el('summary', { text: PTC.tt('ui.dg.allSteps') }), ol]);
        if (reducedMotion()) details.setAttribute('open', 'open');
        figure.appendChild(details);
        wireAnimation(figure, id, d);
      }
      return figure;
    }
  };
})();

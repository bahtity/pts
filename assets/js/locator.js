/* Location markers: a small target icon + a short code on pages, topics, diagrams, questions (app and PDF) and
   on every slide (PowerPoint), so any spot can be named exactly. The same codes are used in all three:
     page      d3-m1 · d3 · cs-04 · fs-03 · d1-ex1 · glossary …
     topic     d3-m1›pci-family
     diagram   dg-10
     question  <question id>
     slide     d3-m1›s-fintech
   In the app the marker is an icon only: the code is its tooltip, and a click copies the code to the
   clipboard (nothing else). Print/PDF and PowerPoint show the code as text.
   Hidden from the Display panel (data-loc="off" on <html>); hidden markers are also left out of PDFs and slides. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  function enabled() { return document.documentElement.getAttribute('data-loc') !== 'off'; }

  function toast(msg) {
    var t = el('div', { class: 'loc-toast', role: 'status', text: msg });
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 1600);
  }
  function copy(text) {
    var done = function () { toast(PTC.tt('ui.loc.copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = el('textarea', { class: 'visually-hidden' }); ta.value = text;
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    ta.remove();
  }

  /* The marker: an icon in the app (the code is its tooltip; a click copies the code); the code prints as text */
  function chip(code) {
    var b = el('button', {
      type: 'button', class: 'loc no-abbr',
      title: code + ' — ' + PTC.tt('ui.loc.hint'),
      'aria-label': PTC.tt('ui.loc.label') + ' ' + code
    }, [PTC.icon('locate'), el('bdi', { class: 'loc__code', dir: 'ltr', text: code })]);
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); copy(code); });
    return b;
  }

  /* Page code and location from the route */
  function pageCode(r) {
    var a = r.args || [];
    if (r.name === 'print') return 'print-' + a.join('-');
    if (r.name === 'test') return 'test-' + (a[0] || '');
    return ['module', 'day', 'case', 'scenario', 'exercise'].indexOf(r.name) >= 0 ? a[0] : r.name;
  }

  /* Page marker: on the breadcrumb line, else at the top of the page */
  PTC.onNavigate(function (r) {
    var main = document.getElementById('main');
    if (!main || main.querySelector('.loc--page')) return;
    var c = chip(pageCode(r));
    c.classList.add('loc--page');
    var meta = main.querySelector('.crumb-bar__meta');
    var crumbs = main.querySelector('.breadcrumb');
    var head = main.querySelector('.page-head, .print-doc');
    if (meta) meta.appendChild(c);
    else if (crumbs) crumbs.parentNode.insertBefore(c, crumbs.nextSibling);
    else if (head) head.insertBefore(c, head.firstChild);
    else if (main.firstElementChild) { c.classList.add('loc--top'); main.firstElementChild.insertBefore(c, main.firstElementChild.firstChild); }
  });

  /* Diagram references in course text (<cite data-dg>, made by PTC.t): show the figure, on this page when it is
     here, otherwise on the unit page (and topic) that holds it. */
  function diagramHome(id) {
    var home = null;
    PTC.course.modules().some(function (x) {
      var has = function (o) { return (o.diagrams || []).concat(o.animations || []).indexOf(id) >= 0; };
      var t = (x.module.topics || []).filter(has)[0];
      if (t || has(x.module)) home = 'module/' + x.module.id + (t ? '/' + t.id : '');
      return !!home;
    });
    return home;
  }
  function showFigure(fig) {
    for (var p = fig.parentNode; p; p = p.parentNode) if (p.nodeName === 'DETAILS') p.open = true;
    fig.scrollIntoView({ block: 'start' });
    fig.classList.add('is-target');
    setTimeout(function () { fig.classList.remove('is-target'); }, 2500);
  }
  function followDiagram(id) {
    var fig = document.getElementById('fig-' + id);
    if (fig) return showFigure(fig);
    var home = diagramHome(id);
    if (!home) return;
    PTC.go(home);
    var tries = 0;
    (function wait() {
      var f = document.getElementById('fig-' + id);
      if (f) showFigure(f); else if (tries++ < 40) setTimeout(wait, 50);
    })();
  }
  function follow(c) {
    if (c.hasAttribute('data-dg')) followDiagram(c.getAttribute('data-dg'));
    else PTC.go(c.getAttribute('data-ref')); // case, scenario or exercise page
  }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('cite[data-dg], cite[data-ref]');
    if (c) { e.preventDefault(); follow(c); }
  });
  document.addEventListener('keydown', function (e) {
    var c = e.target.closest && e.target.closest('cite[data-dg], cite[data-ref]');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); follow(c); }
  });

  PTC.loc = {
    enabled: enabled,
    chip: chip,
    topic: function (m, t) { return chip(m + '›' + t); },
    diagram: function (id) { return chip(id); },
    question: function (qid) { return chip(qid); },
    module: function (id) { return chip(id); },
    slideCode: function (moduleId, slideKey) { return moduleId + '›' + slideKey; }
  };
})();

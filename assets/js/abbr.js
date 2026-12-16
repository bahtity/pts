/* Abbreviations explain themselves: after each page renders, every known abbreviation in the page text
   (library.abbreviations; Arabic meaning in glossary "abbr.<CODE>") is marked. Hover shows the full form
   and meaning as a tooltip; click, Enter or Space opens a small card with the glossary definition and a
   link to the glossary. Links, buttons, form fields (and radio-option labels, where a click must select), diagrams and the header are left alone. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  var TOKEN = /[A-Za-z][A-Za-z0-9]*(?:[-.][A-Za-z0-9]+)*/g;
  var SKIP = 'a, button, abbr, dfn, input, textarea, select, label.radio-opt, svg, script, style, code, .no-abbr, .app-header, .refs-dialog, .abbr-pop';
  var dict = null;
  var pop = null;

  function load() {
    if (dict) return dict;
    var lib = PTC.data('structure', 'library') || {};
    dict = lib.abbreviations || {};
    return dict;
  }

  /* Exact code first, then shorter forms: "X9.24-1" → "X9.24", "SHA-256" → "SHA" */
  function lookup(token) {
    var d = load();
    var t = token.replace(/[.:\-_\/@+]+$/, ''); // "DUKPT:" → "DUKPT"
    while (t) {
      if (Object.prototype.hasOwnProperty.call(d, t)) return t;
      var cut = Math.max(t.lastIndexOf('-'), t.lastIndexOf('.'));
      if (cut <= 0) return null;
      t = t.slice(0, cut);
    }
    return null;
  }

  function meaning(code) {
    return PTC.has('glossary.abbr.' + code) ? PTC.tt('glossary.abbr.' + code) : '';
  }

  function mark(root) {
    if (!root) return;
    var d = load();
    if (!Object.keys(d).length) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (!/[A-Za-z]{2}/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        return p && !p.closest(SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var text = n.nodeValue;
      var frag = null, last = 0, m;
      TOKEN.lastIndex = 0;
      while ((m = TOKEN.exec(text))) {
        var code = lookup(m[0]);
        if (!code) continue;
        frag = frag || document.createDocumentFragment();
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var info = d[code];
        frag.appendChild(el('abbr', {
          class: 'abbr', tabindex: '0', role: 'button', 'data-abbr': code,
          title: info.full + (meaning(code) ? ' — ' + meaning(code) : '')
        }, [m[0]]));
        last = m.index + m[0].length;
      }
      if (!frag) return;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      n.parentNode.replaceChild(frag, n);
    });
  }

  /* ---------- Card on click ---------- */
  function card() {
    if (pop) return pop;
    pop = el('div', { class: 'abbr-pop', popover: 'auto', role: 'dialog' });
    document.body.appendChild(pop);
    return pop;
  }

  function open(abbr) {
    var code = abbr.getAttribute('data-abbr');
    var info = load()[code];
    if (!info) return;
    var p = card();
    PTC.clear(p);
    var term = info.term;
    p.setAttribute('aria-label', code);
    p.appendChild(el('p', { class: 'abbr-pop__code' }, [PTC.bdi(code)]));
    p.appendChild(el('p', { class: 'abbr-pop__full', dir: 'ltr', lang: 'en', text: info.full }));
    if (meaning(code)) p.appendChild(el('p', { class: 'abbr-pop__ar', text: meaning(code) }));
    if (term && PTC.has('glossary.' + term + '.def')) {
      p.appendChild(el('p', { class: 'abbr-pop__def', text: PTC.tt('glossary.' + term + '.def') }));
      p.appendChild(el('a', {
        class: 'abbr-pop__link', href: '#/glossary/' + term,
        on: { click: function () { p.hidePopover(); } }
      }, [PTC.icon('book'), PTC.tt('ui.abbr.glossary')]));
    }
    place(p, abbr);
  }

  /* ---------- Glossary terms marked in the text: <dfn data-term="id"> ----------
     The card shows the local term, the source term (source language), the kind, the definition and the wording
     note (PTC.terms, views-glossary.js), and links to the glossary entry, which lists the sources. */
  function markTerms(root) {
    if (!root) return;
    root.querySelectorAll('dfn[data-term]').forEach(function (d) {
      var id = d.getAttribute('data-term');
      d.classList.add('term');
      if (!PTC.has('glossary.' + id + '.term')) { d.classList.add('term--unknown'); return; }
      d.setAttribute('tabindex', '0');
      d.setAttribute('role', 'button');
      var src = PTC.terms ? PTC.terms.sourceTerm(id) : '';
      d.setAttribute('title', PTC.tt('glossary.' + id + '.term') + (src ? ' — ' + src : '') + ': ' + PTC.tt('glossary.' + id + '.def'));
    });
  }
  function openTerm(d) {
    var id = d.getAttribute('data-term');
    if (!PTC.has('glossary.' + id + '.term')) return;
    var p = card();
    PTC.clear(p);
    var close = function () { p.hidePopover(); };
    p.setAttribute('aria-label', PTC.tt('glossary.' + id + '.term'));
    var src = PTC.terms ? PTC.terms.sourceTerm(id) : '';
    p.appendChild(el('p', { class: 'abbr-pop__code' }, [
      el('span', { html: PTC.t('glossary.' + id + '.term') }),
      src ? document.createTextNode(' — ') : null,
      src ? el('bdi', { dir: 'ltr', lang: (PTC.terms.record(id) || {}).sourceLang || 'en', class: 'term-pop__src', text: src }) : null
    ]));
    if (PTC.terms) { var chip = PTC.terms.kindChip(id); if (chip) p.appendChild(el('p', null, [chip])); }
    p.appendChild(el('p', { class: 'abbr-pop__def', html: PTC.t('glossary.' + id + '.def') }));
    /* the sources are listed on the glossary page only (the link below); the card stays short */
    if (PTC.terms) p.appendChild(PTC.terms.note(id) || document.createTextNode(''));
    p.appendChild(el('a', { class: 'abbr-pop__link', href: '#/glossary/' + id, on: { click: close } }, [PTC.icon('book'), PTC.tt('ui.abbr.glossary')]));
    place(p, d);
  }

  function place(p, abbr) {
    p.showPopover();
    /* Place it under the marked word, kept inside the window */
    var r = abbr.getBoundingClientRect();
    var w = p.offsetWidth, h = p.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    var top = r.bottom + 6;
    if (top + h > window.innerHeight - 8) top = Math.max(8, r.top - h - 6);
    p.style.left = left + 'px';
    p.style.top = top + 'px';
  }

  function activate(e) {
    var t = e.target.closest && e.target.closest('dfn.term[role="button"]');
    if (t) { e.preventDefault(); openTerm(t); return true; }
    var a = e.target.closest && e.target.closest('abbr.abbr');
    if (a) { e.preventDefault(); open(a); return true; }
    return false;
  }
  document.addEventListener('click', activate);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') activate(e);
  });

  /* Mark after every render (views render synchronously before listeners run) */
  PTC.onNavigate(function () {
    if (pop && pop.matches(':popover-open')) pop.hidePopover();
    var main = document.getElementById('main');
    markTerms(main);
    mark(main);
  });
  PTC.abbr = { mark: mark, markTerms: markTerms };
})();

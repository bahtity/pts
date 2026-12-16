/* Glossary page (#/glossary, #/glossary/<key>) and the header "more" menu. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  /* ---------- Header menu: other views register their entries ---------- */

  var entries = [];
  PTC.menu = {
    add: function (item) { entries.push(item); }
  };

  PTC.ui.headerMenu = function () {
    var list = el('ul', { class: 'menu__list' });
    var menu = el('details', { class: 'menu' }, [
      el('summary', { class: 'icon-btn', 'aria-label': PTC.tt('ui.nav.more'), title: PTC.tt('ui.nav.more') }, [PTC.icon('book')]),
      list
    ]);
    function fill() {
      PTC.clear(list);
      var items = [];
      entries.forEach(function (it) { items = items.concat(it.expand ? it.expand() : [it]); });
      items.forEach(function (it) {
        if (it.when && !it.when()) return;
        var a;
        if (it.href) a = el('a', { class: 'menu__item', href: it.href }, [PTC.icon(it.icon || 'info'), it.text || PTC.tt(it.label)]);
        else a = el('button', { type: 'button', class: 'menu__item', 'aria-pressed': it.pressed ? String(!!it.pressed()) : null, on: { click: function () { menu.removeAttribute('open'); it.action(); } } },
          [PTC.icon(it.icon || 'info'), it.text || PTC.tt(typeof it.label === 'function' ? it.label() : it.label)]);
        list.appendChild(el('li', null, [a]));
      });
    }
    menu.addEventListener('toggle', function () { if (menu.open) fill(); });
    PTC.onNavigate(function () { menu.removeAttribute('open'); });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.removeAttribute('open'); });
    return menu;
  };

  PTC.menu.add({ href: '#/glossary', label: 'ui.nav.glossary', icon: 'book' });
  PTC.menu.add({ href: '#/search/', label: 'ui.nav.search', icon: 'search' });

  /* Language switch: one entry per other language (built when the menu opens, after the index has loaded), named in its own language (content/text/index.js "name").
     The choice is saved and the page reloads, so every text file and view is built in the new language. */
  PTC.menu.add({
    expand: function () {
      return PTC.languages().filter(function (l) { return l.code !== PTC.lang; }).map(function (l) {
        return { icon: 'globe', text: l.name || l.code, action: function () { PTC.store.set('lang', l.code); window.location.reload(); } };
      });
    }
  });

  /* ---------- Glossary ---------- */

  function order() {
    var lib = PTC.data('structure', 'library') || {};
    return lib.glossaryOrder || [];
  }

  /* ---------- Source-anchored terms (library.terms, keyed by glossary id) ----------
     A record gives the term's source language and source term, its kind (defined in a standard, derived
     from defined terms, or the course's own wording) and its sources: a reference ID with a clause or
     section (locator), or a scope when a whole standard is applied (devices, software). A source marked
     status "unverified" shows that its clause number has not been checked. */
  function termRecord(id) {
    var lib = PTC.data('structure', 'library') || {};
    return (lib.terms || {})[id] || null;
  }
  /* Source term: from the record, else the text file's ".en" entry */
  function sourceTerm(id) {
    var rec = termRecord(id);
    if (rec && rec.sourceTerm) return rec.sourceTerm;
    return PTC.has('glossary.' + id + '.en') ? PTC.tt('glossary.' + id + '.en') : '';
  }
  function kindChip(id) {
    var rec = termRecord(id);
    if (!rec || !rec.kind) return null;
    var course = rec.kind === 'course';
    return el('span', {
      class: 'chip term-kind' + (course ? ' term-kind--course' : ''),
      title: course ? PTC.tt('ui.glossary.kind.courseHint') : null,
      text: PTC.tt('ui.glossary.kind.' + rec.kind)
    });
  }
  /* "Source: <title> §<locator> [Rxx]", one line per source; each links to the reference in the library */
  function sourceLines(id, onFollow) {
    var rec = termRecord(id);
    if (!rec || !(rec.sources || []).length) return null;
    var refs = (PTC.data('structure', 'library') || {}).references || {};
    return el('ul', { class: 'term-sources' }, rec.sources.map(function (s) {
      var r = refs[s.ref] || {};
      var cite = [r.short || r.title || s.ref, s.locator ? '§ ' + s.locator : null].filter(Boolean).join(' ');
      return el('li', null, [
        el('span', { class: 'term-sources__label', text: s.scope ? PTC.tt('ui.glossary.scope.' + s.scope) + ' ' : PTC.tt('ui.glossary.source') + ' ' }),
        el('a', { href: '#/library/' + s.ref, class: 'term-sources__link', on: onFollow ? { click: onFollow } : null }, [
          el('bdi', { dir: 'ltr', text: cite + ' [' + s.ref + ']' })
        ]),
        s.status === 'unverified' ? el('span', { class: 'chip chip--warn term-sources__flag', text: PTC.tt('ui.glossary.unverified') }) : null
      ]);
    }));
  }
  function noteLine(id) {
    return PTC.has('glossary.' + id + '.note')
      ? el('p', { class: 'term-note' }, [el('strong', { text: PTC.tt('ui.glossary.note') + ' ' }), el('span', { html: PTC.t('glossary.' + id + '.note') })])
      : null;
  }
  PTC.terms = { record: termRecord, sourceTerm: sourceTerm, kindChip: kindChip, sources: sourceLines, note: noteLine };

  /* Search provider: glossary terms */
  PTC.searchProvider(function (add) {
    order().forEach(function (k) {
      if (!PTC.has('glossary.' + k + '.term')) return;
      add(PTC.t('glossary.' + k + '.term') + ' (' + sourceTerm(k) + ')', PTC.t('glossary.' + k + '.def'), '#/glossary/' + k, 'glossary');
    });
  });

  PTC.route('glossary', function (main, args) {
    var page = el('div', { class: 'container' });
    main.appendChild(page);
    page.appendChild(PTC.ui.breadcrumb([{ label: PTC.t('ui.nav.home'), href: '#/' }, { label: PTC.t('ui.glossary.title') }]));
    page.appendChild(el('header', { class: 'page-head' }, [
      el('h1', { text: PTC.tt('ui.glossary.title') }),
      el('p', { class: 'page-head__lead', text: PTC.tt('ui.glossary.intro') })
    ]));

    var keys = order().filter(function (k) { return PTC.has('glossary.' + k + '.term'); });
    keys.sort(function (a, b) {
      return PTC.normalize(PTC.tt('glossary.' + a + '.term')).localeCompare(PTC.normalize(PTC.tt('glossary.' + b + '.term')), PTC.lang);
    });

    var filter = el('input', { type: 'search', class: 'search-page__input', placeholder: PTC.tt('ui.glossary.filter'), 'aria-label': PTC.tt('ui.glossary.filter') });
    var count = el('p', { class: 'note', 'aria-live': 'polite' });
    var list = el('ul', { class: 'glossary-list' });
    var empty = el('p', { class: 'empty-state', hidden: 'hidden', text: PTC.tt('ui.glossary.empty') });

    var rows = keys.map(function (k) {
      var li = el('li', { id: 'term-' + k }, [
        el('div', { class: 'glossary-list__term' }, [
          el('span', { html: PTC.t('glossary.' + k + '.term') }),
          sourceTerm(k).toLowerCase() === PTC.tt('glossary.' + k + '.term').toLowerCase() ? null : el('bdi', { class: 'glossary-list__en', dir: 'ltr', lang: (termRecord(k) || {}).sourceLang || 'en', text: sourceTerm(k) }),
          kindChip(k)
        ]),
        el('div', null, [el('div', { html: PTC.t('glossary.' + k + '.def') }), noteLine(k), sourceLines(k)])
      ]);
      li._hay = PTC.normalize(PTC.tt('glossary.' + k + '.term') + ' ' + PTC.tt('glossary.' + k + '.en') + ' ' + PTC.tt('glossary.' + k + '.def'));
      list.appendChild(li);
      return li;
    });

    function apply() {
      var q = PTC.normalize(filter.value);
      var shown = 0;
      rows.forEach(function (li) {
        var on = !q || li._hay.indexOf(q) >= 0;
        li.hidden = !on;
        if (on) shown++;
      });
      count.textContent = PTC.tt('ui.glossary.count', { n: shown });
      empty.hidden = shown > 0;
    }
    filter.addEventListener('input', apply);
    apply();

    page.appendChild(el('div', { class: 'search-page' }, [filter]));
    page.appendChild(count);
    page.appendChild(list);
    page.appendChild(empty);

    if (args[0]) {
      setTimeout(function () {
        var t = document.getElementById('term-' + args[0]);
        if (t) { t.scrollIntoView({ block: 'center' }); t.classList.add('is-target'); }
      }, 0);
    }
    return PTC.tt('ui.glossary.title');
  });
})();

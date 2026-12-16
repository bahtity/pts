/* Boot: load data in a fixed order, apply language and direction, build header and footer, start the router. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  /* ---------- Header ---------- */

  /* ---------- Display settings: theme and text size ----------
     Themes: auto (follows the system), light, dark, sepia, high contrast. Text size scales the root font
     (every size is in rem). Both are kept per viewer and applied before first paint by theme-init.js. */
  var THEMES = ['auto', 'light', 'dark', 'sepia', 'contrast'];
  var SCALES = [0.9, 1, 1.1, 1.2, 1.3, 1.4];
  var TEXTS = ['default', 'strong', 'ink', 'soft'];
  var BORDERS = ['default', 'strong', 'none'];
  var LOCS = ['default', 'off'];

  /* Text colour and borders: an attribute on <html> (absent = default), kept per viewer */
  function currentAttr(attr) { return document.documentElement.getAttribute(attr) || 'default'; }
  function setAttr(attr, key, v) {
    if (v === 'default') { document.documentElement.removeAttribute(attr); PTC.store.remove(key); }
    else { document.documentElement.setAttribute(attr, v); PTC.store.set(key, v); }
    if (attr === 'data-text' && PTC.diagram && PTC.diagram.refresh) PTC.diagram.refresh(); // diagram labels use the text colour
  }

  function currentTheme() { return document.documentElement.getAttribute('data-theme') || 'auto'; }
  function setTheme(t) {
    if (t === 'auto') { document.documentElement.removeAttribute('data-theme'); PTC.store.remove('theme'); }
    else { document.documentElement.setAttribute('data-theme', t); PTC.store.set('theme', t); }
    if (PTC.diagram && PTC.diagram.refresh) PTC.diagram.refresh(); // diagrams resolve colours when drawn
  }
  /* Auto mode follows the system: redraw diagrams when the system switches between light and dark */
  if (window.matchMedia) {
    var sys = window.matchMedia('(prefers-color-scheme: dark)');
    var onSys = function () { if (currentTheme() === 'auto' && PTC.diagram && PTC.diagram.refresh) PTC.diagram.refresh(); };
    if (sys.addEventListener) sys.addEventListener('change', onSys);
  }
  function currentScale() {
    var s = parseFloat(PTC.store.get('ui.fontScale', 1));
    return SCALES.indexOf(s) >= 0 ? s : 1;
  }
  function setScale(s) {
    document.documentElement.style.fontSize = s === 1 ? '' : (s * 100) + '%';
    if (s === 1) PTC.store.remove('ui.fontScale'); else PTC.store.set('ui.fontScale', s);
  }

  function displayButton() {
    var btn = el('button', {
      type: 'button', class: 'icon-btn', 'aria-haspopup': 'dialog', 'aria-expanded': 'false',
      'aria-label': PTC.tt('ui.display.open'), title: PTC.tt('ui.display.open')
    }, [PTC.icon('display')]);
    var panel = el('div', { class: 'display-panel', popover: 'auto', role: 'dialog', 'aria-label': PTC.tt('ui.display.title') });
    document.body.appendChild(panel);

    function paint() {
      PTC.clear(panel);
      var theme = currentTheme(), scale = currentScale();
      var themes = el('div', { class: 'display-panel__themes', role: 'group', 'aria-label': PTC.tt('ui.display.theme') },
        THEMES.map(function (t) {
          return el('button', {
            type: 'button', class: 'theme-opt', 'aria-pressed': t === theme ? 'true' : 'false',
            on: { click: function () { setTheme(t); paint(); } }
          }, [el('span', { class: 'theme-opt__swatch theme-swatch--' + t, 'aria-hidden': 'true' }), PTC.tt('ui.display.theme.' + t)]);
        }));
      var i = SCALES.indexOf(scale);
      function step(d) { var n = SCALES[Math.min(SCALES.length - 1, Math.max(0, i + d))]; setScale(n); paint(); }
      var size = el('div', { class: 'display-panel__size', role: 'group', 'aria-label': PTC.tt('ui.display.size') }, [
        el('button', { type: 'button', class: 'size-btn', disabled: i === 0 ? 'disabled' : null, 'aria-label': PTC.tt('ui.display.smaller'), title: PTC.tt('ui.display.smaller'), on: { click: function () { step(-1); } } }, ['A−']),
        el('button', { type: 'button', class: 'size-btn size-btn--value', title: PTC.tt('ui.display.reset'), 'aria-label': PTC.tt('ui.display.reset'), on: { click: function () { setScale(1); paint(); } } }, [PTC.bdi(Math.round(scale * 100) + '%')]),
        el('button', { type: 'button', class: 'size-btn size-btn--big', disabled: i === SCALES.length - 1 ? 'disabled' : null, 'aria-label': PTC.tt('ui.display.larger'), title: PTC.tt('ui.display.larger'), on: { click: function () { step(1); } } }, ['A+'])
      ]);
      panel.appendChild(el('p', { class: 'display-panel__title', text: PTC.tt('ui.display.title') }));
      panel.appendChild(el('p', { class: 'display-panel__label', text: PTC.tt('ui.display.theme') }));
      panel.appendChild(themes);
      panel.appendChild(el('p', { class: 'display-panel__label', text: PTC.tt('ui.display.size') }));
      panel.appendChild(size);
      function options(list, attr, key, labelKey, cls) {
        var cur = currentAttr(attr);
        return el('div', { class: 'display-panel__opts ' + cls, role: 'group', 'aria-label': PTC.tt(labelKey) }, list.map(function (v) {
          return el('button', {
            type: 'button', class: 'opt-btn opt-btn--' + attr.replace('data-', '') + '-' + v, 'aria-pressed': v === cur ? 'true' : 'false',
            on: { click: function () { setAttr(attr, key, v); paint(); } }
          }, [el('span', { class: 'opt-btn__sample', 'aria-hidden': 'true' }, [attr === 'data-text' ? PTC.tt('ui.display.textSample') : '']), PTC.tt(labelKey + '.' + v)]);
        }));
      }
      panel.appendChild(el('p', { class: 'display-panel__label', text: PTC.tt('ui.display.text') }));
      panel.appendChild(options(TEXTS, 'data-text', 'ui.text', 'ui.display.text', 'display-panel__opts--2'));
      panel.appendChild(el('p', { class: 'display-panel__label', text: PTC.tt('ui.display.border') }));
      panel.appendChild(options(BORDERS, 'data-border', 'ui.border', 'ui.display.border', 'display-panel__opts--3'));
      panel.appendChild(el('p', { class: 'display-panel__label', text: PTC.tt('ui.display.loc') }));
      panel.appendChild(options(LOCS, 'data-loc', 'ui.loc', 'ui.display.loc', 'display-panel__opts--2'));
    }

    btn.addEventListener('click', function () {
      if (panel.matches(':popover-open')) { panel.hidePopover(); return; }
      paint();
      panel.showPopover();
      var r = btn.getBoundingClientRect();
      var w = panel.offsetWidth;
      var left = Math.min(Math.max(8, r.left), window.innerWidth - w - 8);
      panel.style.left = left + 'px';
      panel.style.top = (r.bottom + 6) + 'px';
      var first = panel.querySelector('[aria-pressed="true"]');
      if (first) first.focus();
    });
    var focusInside = false; // read before closing: by the 'toggle' event focus has already left the panel
    panel.addEventListener('beforetoggle', function (e) {
      if (e.newState === 'closed') focusInside = panel.contains(document.activeElement);
    });
    panel.addEventListener('toggle', function (e) {
      btn.setAttribute('aria-expanded', e.newState === 'open' ? 'true' : 'false');
      if (e.newState === 'closed' && focusInside) btn.focus();
    });
    return btn;
  }

  /* ---------- Course navigation in the header ----------
     Days: tabs on wide screens; on narrower screens two adjacent prev/next day buttons around the day name
     (no horizontal scrolling). Units: prev/next within the context day only, plus a box to type the unit
     number (1–n, Arabic-Indic digits accepted, or a module id) and go. Shown on every page; the context
     day is the current day or module, otherwise the last one visited (initially the last module worked on). */

  function navBtn(cls, icon) {
    return el('a', { class: 'icon-btn ' + cls }, [PTC.icon(icon, true)]);
  }

  function setLink(a, href, label, fallbackLabel) {
    if (href) {
      a.setAttribute('href', href);
      a.setAttribute('aria-label', label);
      a.setAttribute('title', label);
      a.removeAttribute('aria-disabled');
    } else {
      a.removeAttribute('href');
      a.setAttribute('aria-disabled', 'true');
      a.setAttribute('aria-label', fallbackLabel);
      a.removeAttribute('title');
    }
  }

  /* Unit code shown in the navigation: «U» + number within the day, the same in every language */
  function unitCode(n) { return 'U' + n; }

  function toLatinDigits(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); });
  }

  function courseNav() {
    var days = PTC.course.days();
    var dayById = {};
    days.forEach(function (d) { dayById[d.id] = d; });
    var last = PTC.progress.last && PTC.progress.last();
    var lastInfo = last ? PTC.course.module(last) : null;
    var ctxDay = lastInfo ? lastInfo.day : days[0];

    /* Day tabs (wide screens) */
    var tabs = el('div', { class: 'day-nav' });
    days.forEach(function (d) {
      tabs.appendChild(el('a', {
        class: 'day-nav__link', href: '#/day/' + d.id, 'data-day': d.id,
        title: PTC.plain(PTC.t(d.id + '.title')), text: PTC.tt('ui.nav.day', { n: d.n })
      }));
    });

    /* Day stepper (narrower screens) */
    var dPrev = navBtn('day-step__btn', 'back');
    var dNext = navBtn('day-step__btn', 'arrow');
    var dLabel = el('a', { class: 'day-step__label' });
    var stepper = el('div', { class: 'day-step' }, [dPrev, dLabel, dNext]);

    /* Unit navigator (context day only) */
    var uPrev = navBtn('unit-nav__btn', 'back');
    var uNext = navBtn('unit-nav__btn', 'arrow');
    var input = el('input', {
      class: 'unit-nav__input', type: 'text', inputmode: 'numeric', autocomplete: 'off', size: '2',
      'aria-label': PTC.tt('ui.unit.input'), title: PTC.tt('ui.unit.input')
    });
    var go = el('button', { type: 'submit', class: 'unit-nav__go', text: PTC.tt('ui.unit.go') });
    var form = el('form', { class: 'unit-nav__form', novalidate: 'novalidate', hidden: 'hidden' }, [input, go]); // goTo() validates
    /* Looks like the day stepper's label; clicking it swaps in the number box (same slot width, so nothing moves). */
    var uLabel = el('button', { type: 'button', class: 'day-step__label unit-nav__label', title: PTC.tt('ui.unit.edit') });
    var slot = el('span', { class: 'unit-nav__slot' }, [uLabel, form]);
    var units = el('div', { class: 'unit-nav', role: 'group', 'aria-label': PTC.tt('ui.module.pager') }, [uPrev, slot, uNext]);
    /* Unit tabs (wide screens, like the day tabs): the units of the context day */
    var unitTabs = el('div', { class: 'day-nav unit-tabs', role: 'group', 'aria-label': PTC.tt('ui.module.pager') });

    function editOpen() {
      uLabel.hidden = true;
      form.hidden = false;
      input.focus();
    }
    function editClose(restoreFocus) {
      if (form.hidden) return;
      form.hidden = true;
      uLabel.hidden = false;
      input.setCustomValidity('');
      if (restoreFocus) uLabel.focus();
    }
    uLabel.addEventListener('click', editOpen);
    form.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); editClose(true); } });
    form.addEventListener('focusout', function (e) { if (!form.contains(e.relatedTarget)) editClose(false); });

    function goTo() {
      var mods = ctxDay.data.modules;
      var v = toLatinDigits(input.value).trim().toLowerCase();
      var target = null;
      if (/^\d+$/.test(v)) target = mods[parseInt(v, 10) - 1] || null;
      else if (PTC.course.module(v)) target = PTC.course.module(v).module;
      if (!target) {
        input.setCustomValidity(PTC.tt('ui.unit.invalid', { n: mods.length }));
        input.reportValidity();
        input.select();
        return;
      }
      input.setCustomValidity('');
      editClose(false);
      location.hash = '#/module/' + target.id;
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); goTo(); });
    input.addEventListener('input', function () { input.setCustomValidity(''); });
    input.addEventListener('focus', function () { input.select(); });

    function paint(currentDay, moduleId) {
      Array.prototype.forEach.call(tabs.querySelectorAll('.day-nav__link'), function (a) {
        if (a.getAttribute('data-day') === currentDay) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      var di = days.indexOf(ctxDay);
      var pd = days[di - 1], nd = days[di + 1];
      setLink(dPrev, pd ? '#/day/' + pd.id : null, pd ? PTC.tt('ui.nav.prevDay') + ': ' + PTC.tt('ui.nav.day', { n: pd.n }) : '', PTC.tt('ui.nav.prevDay'));
      setLink(dNext, nd ? '#/day/' + nd.id : null, nd ? PTC.tt('ui.nav.nextDay') + ': ' + PTC.tt('ui.nav.day', { n: nd.n }) : '', PTC.tt('ui.nav.nextDay'));
      dLabel.setAttribute('href', '#/day/' + ctxDay.id);
      dLabel.setAttribute('title', PTC.plain(PTC.t(ctxDay.id + '.title')));
      if (currentDay === ctxDay.id) dLabel.setAttribute('aria-current', 'page'); else dLabel.removeAttribute('aria-current');
      dLabel.textContent = PTC.tt('ui.nav.day', { n: ctxDay.n });

      var mods = ctxDay.data.modules;
      var idx = -1;
      mods.forEach(function (m, i) { if (m.id === moduleId) idx = i; });
      var title = function (m) { return PTC.plain(PTC.course.moduleTitle(m.id)); };
      var p = idx > 0 ? mods[idx - 1] : null;
      var n = idx < mods.length - 1 ? mods[idx + 1] : null; // from the day overview (idx -1) this is unit 1
      if (p) setLink(uPrev, '#/module/' + p.id, PTC.tt('ui.module.prev') + ': ' + title(p), PTC.tt('ui.module.prev'));
      else if (idx === 0) setLink(uPrev, '#/day/' + ctxDay.id, PTC.tt('ui.unit.dayOverview'), PTC.tt('ui.module.prev'));
      else setLink(uPrev, null, '', PTC.tt('ui.module.prev'));
      setLink(uNext, n ? '#/module/' + n.id : null, n ? PTC.tt('ui.module.next') + ': ' + title(n) : '', PTC.tt('ui.module.next'));
      input.value = idx >= 0 ? String(idx + 1) : '';
      input.placeholder = '–';
      editClose(false);
      /* «U1» in every language; the full wording is the accessible name */
      PTC.clear(uLabel).appendChild(PTC.bdi(unitCode(idx >= 0 ? idx + 1 : '–')));
      uLabel.setAttribute('aria-label', (idx >= 0 ? PTC.tt('ui.unit.position', { n: idx + 1, total: mods.length, day: ctxDay.n }) + ' — ' : '') + PTC.tt('ui.unit.edit'));
      if (idx >= 0) uLabel.setAttribute('aria-current', 'page'); else uLabel.removeAttribute('aria-current');
      PTC.clear(unitTabs);
      mods.forEach(function (m, i) {
        unitTabs.appendChild(el('a', {
          class: 'day-nav__link', href: '#/module/' + m.id, title: title(m),
          'aria-label': PTC.tt('ui.unit.tab', { n: i + 1 }) + ': ' + title(m),
          'aria-current': i === idx ? 'page' : null
        }, [PTC.bdi(unitCode(i + 1))]));
      });
      units.setAttribute('title', idx >= 0 ? PTC.tt('ui.unit.position', { n: idx + 1, total: mods.length, day: ctxDay.n }) : PTC.tt('ui.nav.day', { n: ctxDay.n }));
    }

    PTC.onNavigate(function (r) {
      var currentDay = null, moduleId = null;
      if (r.name === 'day' && dayById[r.args[0]]) currentDay = r.args[0];
      if (r.name === 'module') {
        var info = PTC.course.module(r.args[0]);
        if (info) { currentDay = info.day.id; moduleId = info.module.id; }
      }
      if (currentDay) ctxDay = dayById[currentDay];
      paint(currentDay, moduleId);
    });

    return el('nav', { class: 'header-nav', 'aria-label': PTC.tt('ui.nav.days') }, [tabs, stepper, unitTabs, units]);
  }

  function buildHeader() {
    var header = document.getElementById('app-header');
    PTC.clear(header).appendChild(el('div', { class: 'container app-header__inner' }, [
      el('a', { class: 'brand', href: '#/', 'aria-label': PTC.tt('ui.nav.home') + ': ' + PTC.identity.shortTitle() }, [
        PTC.renderLogo('brand__logo', 'mark'),
        el('span', { class: 'brand__name', text: PTC.identity.shortTitle() })
      ]),
      courseNav(),
      el('div', { class: 'header-tools' }, [PTC.ui.presentLink(), PTC.ui.asideToggle(), PTC.searchBox(), PTC.ui.headerMenu ? PTC.ui.headerMenu() : null, displayButton()])
    ]));
  }

  /* ---------- Footer ---------- */

  function buildFooter() {
    var footer = document.getElementById('app-footer');
    var id = PTC.identity.get();
    var meta = el('div', { class: 'app-footer__meta' }, [
      el('span', { html: PTC.identity.copyrightHtml() }),
      el('span', null, [PTC.tt('identity.version') + ' ', PTC.bdi(id.version)]),
      el('span', null, [PTC.tt('identity.courseId') + ' ', PTC.bdi(id.courseId)]),
      el('span', { text: PTC.identity.licence() })
    ]);
    PTC.clear(footer).appendChild(el('div', { class: 'container app-footer__inner' }, [
      meta,
      PTC.renderQr('app-footer__qr')
    ]));
  }

  /* ---------- Skip link ---------- */

  function wireSkipLink() {
    var link = document.getElementById('skip-link');
    link.textContent = PTC.tt('ui.nav.skip');
    link.addEventListener('click', function (e) {
      e.preventDefault();
      (document.querySelector('.pane--content') || document.getElementById('main')).focus();
    });
  }

  /* ---------- Boot ---------- */

  function fail(err) {
    var main = document.getElementById('main');
    main.removeAttribute('aria-busy');
    PTC.clear(main).appendChild(el('div', { class: 'container' }, [
      el('p', { class: 'notice notice--error', lang: 'en', dir: 'ltr', text: 'The course could not be loaded. ' + (err && err.message ? err.message : '') }),
      el('p', { class: 'notice notice--error', text: 'تعذّر تحميل الدورة. تأكّد من أن جميع ملفات مجلد app موجودة.' })
    ]));
    if (window.console) console.error(err);
  }

  function boot() {
    PTC.loadSeq([
      { src: 'content/text/index.js', kind: 'index', id: 'languages' },
      { src: 'content/structure/course.js', kind: 'structure', id: 'course' },
      { src: 'data/package.js', kind: 'package', id: 'package' },
      { src: 'data/identity.js', kind: 'identity', id: 'identity' },
      { src: 'data/people/index.js', kind: 'index', id: 'people' },
      { src: 'data/organizations/index.js', kind: 'index', id: 'organizations' },
      { src: 'data/offerings/index.js', kind: 'index', id: 'offerings' }
    ]).then(function () {
      var course = PTC.data('structure', 'course');
      var langs = PTC.data('index', 'languages');
      var lang = PTC.pickLang(langs);
      var langEntry = langs.languages.filter(function (l) { return l.code === lang; })[0];
      var list = course.days.map(function (d) {
        return { src: d.file, kind: 'structure', id: d.id };
      }).concat(course.collections.map(function (c) {
        return { src: c.file, kind: 'structure', id: c.id };
      }));
      list.push({ src: langEntry.file, kind: 'text', id: lang });
      PTC.data('index', 'people').people.forEach(function (slug) {
        list.push({ src: 'data/people/' + slug + '.js', kind: 'person', id: slug });
      });
      PTC.data('index', 'organizations').organizations.forEach(function (slug) {
        list.push({ src: 'data/organizations/' + slug + '.js', kind: 'organization', id: slug });
      });
      return PTC.loadSeq(list).then(function () { return PTC.offering.loadSelected(); }).then(function () { return lang; });
    }).then(function (lang) {
      PTC.useText(lang);
      wireSkipLink();
      buildHeader();
      buildFooter();
      PTC.startRouter();
    }).catch(fail);
  }

  /* Unknown routes */
  PTC.route('notfound', function (main) {
    main.appendChild(el('div', { class: 'container empty-state' }, [
      el('h1', { text: PTC.tt('ui.notFound.title') }),
      el('a', { class: 'btn', href: '#/', text: PTC.tt('ui.notFound.back') })
    ]));
    return PTC.tt('ui.notFound.title');
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

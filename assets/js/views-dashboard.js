/* Dashboard: hero; the course overview (cards) beside the identity, offering and progress cards; the course plan last. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  /* Decorative network motif for the hero (geometry only; no text) */
  var HERO_ART =
    '<svg viewBox="0 0 560 360" fill="none" aria-hidden="true" focusable="false">' +
    '<g stroke="#17A2C4" stroke-width="1.2" opacity="0.9">' +
    '<path d="M60 300L180 210L300 250L420 120L520 170"/><path d="M180 210L240 90L420 120"/>' +
    '<path d="M300 250L360 330"/><path d="M240 90L330 40"/></g>' +
    '<g fill="#0B1B33" stroke="#17A2C4" stroke-width="2">' +
    '<circle cx="60" cy="300" r="7"/><circle cx="180" cy="210" r="9"/><circle cx="300" cy="250" r="7"/>' +
    '<circle cx="420" cy="120" r="10"/><circle cx="520" cy="170" r="6"/><circle cx="240" cy="90" r="7"/>' +
    '<circle cx="360" cy="330" r="5"/><circle cx="330" cy="40" r="5"/></g>' +
    '<g stroke="#6B4FBF" stroke-width="2"><rect x="405" y="105" width="30" height="30" rx="6" fill="none"/></g>' +
    '</svg>';

  function hero() {
    var parts = PTC.identity.titleParts();
    var course = PTC.course.structure();
    var ids = PTC.course.moduleIds();
    var done = PTC.progress.count(ids);
    var last = PTC.progress.last();
    var lastInfo = last ? PTC.course.module(last) : null;

    var cta = lastInfo
      ? el('a', { class: 'btn btn--primary', href: '#/module/' + last }, [
          el('span', { html: PTC.t('ui.dash.continue', { module: PTC.raw(PTC.course.moduleTitle(last)) }) })
        ])
      : el('a', { class: 'btn btn--primary', href: '#/day/d1' }, [el('span', { text: PTC.tt('ui.dash.start') })]);
    cta.appendChild(PTC.icon('arrow', true));

    var art = el('div', { class: 'hero__art' });
    art.innerHTML = HERO_ART;

    return el('section', { class: 'hero' }, [
      art,
      el('div', { class: 'hero__grid' }, [
        el('div', null, [
          el('p', { class: 'hero__eyebrow', text: PTC.tt('ui.dash.eyebrow') }),
          el('h1', { class: 'hero__title', text: parts.main }),
          parts.sub ? el('p', { class: 'hero__subtitle', text: parts.sub }) : null,
          el('p', { class: 'hero__intro', html: PTC.t('course.intro') }),
          el('ul', { class: 'hero__facts' }, [
            el('li', { text: PTC.tt('ui.dash.facts.days', { n: course.days.length }) }),
            el('li', { text: PTC.tt('ui.dash.facts.hours', { n: course.contactHours }) }),
            el('li', { text: PTC.tt('ui.dash.facts.sessions', { n: course.sessionsPerDay, min: course.sessionMinutes }) }),
            el('li', { text: PTC.tt('ui.dash.facts.modules', { n: ids.length }) })
          ])
        ]),
        el('div', { class: 'hero__panel' }, [
          PTC.ui.progressBar(done, ids.length, PTC.t('ui.dash.progress')),
          el('p', { class: 'note', text: PTC.tt('ui.dash.progressValue', { done: done, total: ids.length }) }),
          cta
        ])
      ])
    ]);
  }

  /* Course overview: the whole course in one chapter. Every part is optional and shows only when the course
     has its text (course.overview.*, d<n>.question); the materials counts come from the structure files. */
  function overviewIdeas() {
    var list = el('ol', { class: 'overview-ideas' });
    for (var n = 1; PTC.has('course.overview.idea.' + n); n++) list.appendChild(el('li', { html: PTC.t('course.overview.idea.' + n) }));
    return n > 1 ? list : null;
  }

  function overviewArc() {
    var days = PTC.course.days().filter(function (d) { return PTC.has(d.id + '.question'); });
    if (!days.length) return null;
    return el('ol', { class: 'overview-arc' }, days.map(function (d) {
      var cap = PTC.course.capstoneSection(d.id);
      return el('li', null, [
        el('a', { class: 'overview-arc__step', href: '#/day/' + d.id }, [
          el('span', { class: 'day-num', text: String(d.n), 'aria-hidden': 'true' }),
          el('span', { class: 'visually-hidden', text: PTC.tt('ui.day.label', { n: d.n }) + ': ' }),
          el('span', { class: 'overview-arc__q', html: PTC.t(d.id + '.question') }),
          el('span', { class: 'overview-arc__title', html: PTC.t(d.id + '.title') }),
          cap ? el('span', { class: 'chip', text: PTC.tt('ui.dash.overview.capstone', { code: cap.id }) }) : null
        ])
      ]);
    }));
  }

  function materialCounts() {
    var lib = PTC.data('structure', 'library') || {};
    var dg = Object.keys(PTC.data('structure', 'diagrams') || {});
    var items = (PTC.data('structure', 'assessment') || {}).items || {};
    var size = function (x) { return !x ? 0 : Array.isArray(x) ? x.length : Object.keys(x).length; };
    var mods = PTC.course.modules();
    var exercises = 0;
    PTC.course.days().forEach(function (d) { exercises += (d.data.exercises || []).length; });
    var cap = (PTC.course.structure().capstone || {}).sections || [];
    return [
      { key: 'modules', n: mods.length },
      { key: 'topics', n: mods.reduce(function (s, x) { return s + (x.module.topics || []).length; }, 0) },
      { key: 'diagrams', n: dg.filter(function (id) { return !/^an-/.test(id); }).length },
      { key: 'animations', n: dg.filter(function (id) { return /^an-/.test(id); }).length },
      { key: 'cases', n: size(lib.cases), href: '#/library' },
      { key: 'scenarios', n: size(lib.scenarios), href: '#/library' },
      { key: 'exercises', n: exercises },
      { key: 'capstone', n: cap.length, href: '#/capstone' },
      { key: 'questions', n: size(items), href: '#/test/pre' },
      { key: 'glossary', n: size(lib.glossaryOrder), href: '#/glossary' },
      { key: 'references', n: size(lib.references), href: '#/library' }
    ].filter(function (c) { return c.n > 0; });
  }
  PTC.materialCounts = materialCounts; // also used by the printed handbook

  function overviewMaterials() {
    return el('ul', { class: 'overview-stats' }, materialCounts().map(function (c) {
      var inner = [el('span', { class: 'overview-stats__n', text: String(c.n) }), el('span', { class: 'overview-stats__label', text: PTC.tt('ui.dash.mat.' + c.key) })];
      return el('li', null, [c.href ? el('a', { class: 'overview-stats__item', href: c.href }, inner) : el('span', { class: 'overview-stats__item' }, inner)]);
    }));
  }

  /* Location codes of the home page parts: home›<part> (S05 location markers) */
  function homeLoc(part) { return PTC.loc ? PTC.loc.chip('home›' + part) : null; }
  function cornerLoc(card, part) {
    var c = homeLoc(part);
    if (c) { c.classList.add('loc--corner'); card.classList.add('has-corner-loc'); card.insertBefore(c, card.firstChild); }
    return card;
  }

  function overviewCard(titleKey, body, extra, part) {
    if (!body) return null;
    return el('div', { class: 'card overview-card' }, [
      el('div', { class: 'overview-card__head' }, [PTC.ui.cardTitle(titleKey, 'h3'), el('span', { class: 'overview-card__tools' }, [extra || null, homeLoc(part)])]),
      body
    ]);
  }

  /* Long running text: indented paragraphs (prose--long). The opening text of the page also reads as an
     article (prose--article): full width, justified, and a large coloured first word on its first paragraph. A first word, not a first letter: styling one Arabic letter
     on its own breaks the joining of the word (the letter is drawn in its isolated form, cut off from the rest). */
  var LONG_OPENING = 150;
  function initialWord(box) {
    var p = box.firstElementChild;
    if (!p || p.tagName !== 'P' || p.textContent.trim().length < LONG_OPENING) return;
    var node = p.firstChild;
    while (node && node.nodeType === 3 && !node.nodeValue.trim()) node = node.nextSibling;
    if (!node || node.nodeType !== 3) return; // starts with markup: leave it as written
    var m = /^(\s*)(\S+)/.exec(node.nodeValue);
    if (!m) return;
    node.nodeValue = node.nodeValue.slice(m[0].length);
    p.insertBefore(el('span', { class: 'initial-word', text: m[2] }), node);
    p.classList.add('has-initial');
  }
  function prose(key, cls) {
    if (!PTC.has(key)) return null;
    var box = el('div', { class: 'prose' + (cls ? ' ' + cls : ''), html: PTC.t(key) });
    if ((' ' + (cls || '') + ' ').indexOf(' prose--article ') >= 0) initialWord(box);
    return box;
  }

  /* The overview cards, in reading order; the levels, competencies and outcomes card closes the list */
  function overviewCards(withLevels) {
    var has = PTC.has('course.overview.lead');
    var pair = has ? [
      overviewCard('ui.dash.overview.audience', prose('course.overview.audience', 'prose--long'), null, 'audience'),
      overviewCard('ui.dash.overview.world', prose('course.overview.world', 'prose--long'),
        el('span', { class: 'chip chip--fictional', title: PTC.tt('ui.label.fictionalHint'), text: PTC.tt('ui.label.fictional') }), 'world')
    ].filter(Boolean) : [];
    return [
      has ? overviewCard('ui.dash.about', prose('course.overview.lead', 'prose--long prose--article overview-lead'), null, 'about') : null,
      has ? overviewCard('ui.dash.overview.arc', overviewArc(), null, 'arc') : null,
      has ? overviewCard('ui.dash.overview.ideas', overviewIdeas(), null, 'ideas') : null,
      overviewCard('ui.dash.overview.materials', overviewMaterials(), null, 'materials'),
      pair.length ? el('div', { class: 'overview-pair' }, pair) : null,
      has ? overviewCard('ui.dash.overview.howto', prose('course.overview.howto'), null, 'howto') : null,
      withLevels ? overviewCard('ui.dash.levels', el('div', null, competencies()), null, 'levels') : null
    ].filter(Boolean);
  }

  /* The printed handbook opens with the same chapter (no identity, offering or progress cards) */
  function overview() {
    if (!PTC.has('course.overview.lead')) return null;
    return PTC.ui.section('ui.dash.overview', [el('div', { class: 'overview-main' }, overviewCards(true))], homeLoc('overview'));
  }

  PTC.courseOverview = overview; // the printed handbook opens with the same chapter

  function dayCard(day) {
    var key = day.id;
    var ids = day.data.modules.map(function (m) { return m.id; });
    var done = PTC.progress.count(ids);

    var list = el('ol', { class: 'day-card__modules' });
    day.data.modules.forEach(function (m) {
      list.appendChild(el('li', null, [
        PTC.ui.mark(m.id, m.session),
        el('span', { html: PTC.course.moduleTitle(m.id) })
      ]));
    });

    return el('a', { class: 'card day-card', href: '#/day/' + day.id }, [
      el('div', { class: 'day-card__top' }, [
        el('span', { class: 'day-num', text: String(day.n), 'aria-hidden': 'true' }),
        PTC.ui.bandChip(day.band)
      ]),
      el('h3', { class: 'day-card__title' }, [
        el('span', { class: 'visually-hidden', text: PTC.tt('ui.day.label', { n: day.n }) + ': ' }),
        el('span', { html: PTC.t(key + '.title') })
      ]),
      el('p', { class: 'day-card__summary', html: PTC.t(key + '.summary') }),
      list,
      el('div', { class: 'day-card__foot' }, [PTC.ui.progressBar(done, ids.length, null)])
    ]);
  }

  function identityCard() {
    var dl = el('dl', { class: 'identity__list' });
    function row(labelKey, valueNode) {
      dl.appendChild(el('dt', { text: PTC.tt(labelKey) }));
      dl.appendChild(el('dd', null, [valueNode]));
    }
    var id = PTC.identity.get();

    var authors = el('span');
    PTC.identity.authors().forEach(function (a, i) {
      if (i) authors.appendChild(document.createTextNode(PTC.tt('ui.list.separator')));
      authors.appendChild(PTC.markedValue(a.name, a.placeholder));
    });
    var holder = PTC.identity.holder();

    row('identity.courseId', PTC.bdi(id.courseId));
    row('identity.version', PTC.bdi(id.version));
    row('identity.authors', authors);
    row('identity.holder', PTC.markedValue(holder.name, false));
    row('identity.licence', el('span', { text: PTC.identity.licence() }));
    var contact = PTC.identity.printableContact();
    row('identity.contact', contact.length
      ? el('span', { class: 'chip-row' }, contact.map(function (c) { return el('bdi', { text: c.value }); }))
      : PTC.markedValue('', false));

    var logo = PTC.identity.logo();
    var qr = PTC.renderQr('qr-box__code');
    var payload = PTC.identity.qrPayload();

    return el('div', { class: 'card identity' }, [
      el('div', { class: 'identity__top' }, [
        logo.none ? null : el('div', { class: 'identity__logo-wrap' }, [
          PTC.renderLogo('identity__logo'),
          logo.placeholder ? el('span', { class: 'chip chip--placeholder', text: PTC.tt('identity.placeholder') }) : null
        ]),
        qr ? el('div', { class: 'qr-box' }, [
          qr,
          el('span', { class: 'qr-box__caption', text: PTC.tt('identity.qrTitle') }),
          el('bdi', { class: 'qr-box__caption mono', text: payload })
        ]) : null
      ]),
      dl
    ]);
  }

  function competencies() {
    var course = PTC.course.structure();
    var compList = el('ul', { class: 'def-list' });
    course.competencies.forEach(function (c) {
      compList.appendChild(el('li', null, [
        el('span', { class: 'def-list__key' }, [PTC.bdi(c)]),
        el('span', { html: PTC.t('course.competency.' + c) })
      ]));
    });
    var outList = el('ul', { class: 'def-list' });
    course.outcomes.forEach(function (o) {
      outList.appendChild(el('li', null, [
        el('span', { class: 'def-list__key', text: String(o.n) }),
        el('span', null, [
          el('span', { html: PTC.t('course.outcome.' + o.n) + ' ' }),
          el('span', { class: 'chip-row' }, [PTC.ui.bloomChip(o.bloom)].concat(o.competencies.map(PTC.ui.competencyChip)))
        ])
      ]));
    });
    var bands = el('ul', { class: 'def-list def-list--auto' });
    course.bands.forEach(function (b) {
      bands.appendChild(el('li', null, [
        el('span', null, [PTC.ui.bandChip(b)]),
        el('span', { html: PTC.t('course.band.' + b) })
      ]));
    });

    return [
      bands,
      el('details', { class: 'disclosure disclosure--spaced' }, [
        el('summary', { text: PTC.tt('ui.dash.competencies') }),
        el('div', { class: 'disclosure__body' }, [compList])
      ]),
      el('details', { class: 'disclosure' }, [
        el('summary', { text: PTC.tt('ui.dash.outcomes') }),
        el('div', { class: 'disclosure__body' }, [outList])
      ])
    ];
  }

  function progressTools() {
    var status = el('div', { 'aria-live': 'polite' });
    function show(kind, key) {
      PTC.clear(status).appendChild(el('p', { class: 'notice' + (kind ? ' notice--' + kind : ''), text: PTC.tt(key) }));
    }
    var exportBtn = el('button', { type: 'button', class: 'btn', on: {
      click: function () { PTC.downloadJson('ptc-2026-progress.json', PTC.store.exportAll()); }
    } }, [PTC.icon('download'), PTC.tt('ui.progress.export')]);
    var importBtn = el('button', { type: 'button', class: 'btn', on: {
      click: function () {
        PTC.pickJsonFile(function (obj) {
          if (PTC.store.importAll(obj)) { PTC.render(); }
          else show('error', 'ui.progress.importError');
        });
      }
    } }, [PTC.icon('upload'), PTC.tt('ui.progress.import')]);

    /* clears every saved answer (unit checks, pre-test, final test); completed units are kept */
    var resetBtn = el('button', { type: 'button', class: 'btn', on: {
      click: function () {
        if (!window.confirm(PTC.tt('ui.progress.resetAnswersConfirm'))) return;
        var n = 0;
        PTC.store.keys().forEach(function (k) { if (/^(check|test)\./.test(k)) { PTC.store.remove(k); n++; } });
        show('ok', 'ui.progress.resetAnswersDone');
      }
    } }, [PTC.icon('restart'), PTC.tt('ui.progress.resetAnswers')]);

    var card = el('div', { class: 'card' }, [
      el('h3', { class: 'card__title', text: PTC.tt('ui.dash.progressTools') }),
      el('p', { class: 'section__intro', text: PTC.tt('ui.dash.progressToolsIntro') }),
      el('div', { class: 'btn-row' }, [exportBtn, importBtn, resetBtn]),
      status
    ]);
    if (!PTC.store.available) {
      card.insertBefore(el('p', { class: 'notice' }, [PTC.tt('ui.progress.storageOff')]), card.children[2]);
    }
    return card;
  }

  PTC.route('home', function (main) {
    var grid = el('div', { class: 'grid-days' }, PTC.course.days().map(dayCard));
    var page = el('div', { class: 'container' }, [
      hero(),
      PTC.ui.section('ui.dash.overview', [
        el('div', { class: 'split split--wide-aside' }, [
          el('div', { class: 'overview-main' }, overviewCards(true)),
          el('div', { class: 'split__aside' }, [
            cornerLoc(identityCard(), 'identity'), cornerLoc(PTC.ui.offeringCard(), 'offering'), cornerLoc(progressTools(), 'progress')
          ])
        ])
      ], homeLoc('overview')),
      PTC.ui.section('ui.dash.days', [el('p', { class: 'section__intro', text: PTC.tt('ui.dash.daysIntro') }), grid], homeLoc('plan'))
    ]);
    main.appendChild(page);
    return '';
  });
})();

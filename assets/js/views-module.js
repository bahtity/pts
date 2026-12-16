/* Module page: intro, objectives, prior knowledge, topics with full depth (expandable sections, diagrams,
   examples, business context, security implications, mistakes, labelled recommendations, terms, references),
   related cases and scenarios, exercise, knowledge check, instructor notes, agenda, completion, prev/next.
   Sections render only when their text exists. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  /* Appends only real nodes (section builders return null when their text is absent) */
  function add(parent, child) {
    if (child) parent.appendChild(child);
    return parent;
  }

  /* ---------- Instructor mode (not available in participant packages) ---------- */

  PTC.instructor = {
    available: function () {
      var pkg = PTC.data('package', 'package');
      return !pkg || pkg.audience !== 'participant';
    },
    on: function () {
      return PTC.instructor.available() && !!PTC.store.get('instructor', false);
    },
    toggle: function () {
      PTC.store.set('instructor', !PTC.instructor.on());
      document.documentElement.classList.toggle('is-instructor', PTC.instructor.on());
      PTC.render();
    }
  };

  PTC.menu.add({
    icon: 'flag',
    label: function () { return PTC.instructor.on() ? 'ui.instructor.turnOff' : 'ui.instructor.turnOn'; },
    when: function () { return PTC.instructor.available(); },
    pressed: function () { return PTC.instructor.on(); },
    action: function () { PTC.instructor.toggle(); }
  });

  /* Instructor-only note block (rendered only in instructor mode) */
  PTC.ui.instructorNote = function (key, titleKey) {
    if (!PTC.instructor.on() || !PTC.has(key)) return null;
    return el('aside', { class: 'instructor-note' }, [
      el('h4', null, [PTC.icon('flag'), PTC.tt(titleKey || 'ui.instructor.notes')]),
      el('div', { class: 'prose', html: PTC.t(key) })
    ]);
  };

  /* ---------- Small builders ---------- */

  function objectives(m, key) {
    var ol = el('ol', { class: 'objective-list' });
    m.objectives.forEach(function (o) {
      /* One grid row per objective: number | text (wraps) | competency chips (same line) */
      ol.appendChild(el('li', null, [
        el('span', { class: 'objective-list__n', text: String(o.n), 'aria-hidden': 'true' }),
        el('span', { class: 'objective-list__text', html: PTC.t(key + '.obj.' + o.n) }),
        el('span', { class: 'chip-row objective-list__chips' }, [PTC.ui.bloomChip(o.bloom)].concat(o.competencies.map(PTC.ui.competencyChip)))
      ]));
    });
    return ol;
  }

  /* "Apply this recommendation": an optional activity (goal, steps, worked example, output) with its Bloom
     level, complexity, time and group size; the instructor decides whether to use it */
  var MODE_ICON = { individual: 'user', pair: 'users', team: 'team' };
  function complexityChip(level) {
    var n = ['low', 'medium', 'high'].indexOf(level) + 1;
    if (!n) return null;
    var dots = el('span', { class: 'cx-dots', 'aria-hidden': 'true' }, [1, 2, 3].map(function (i) { return el('span', { class: i <= n ? 'on' : null }); }));
    return el('span', { class: 'chip chip--cx cx-' + n, title: PTC.tt('ui.complexity.tip', { level: PTC.tt('ui.complexity.' + level) }) }, [dots, PTC.tt('ui.complexity.' + level)]);
  }
  PTC.ui.complexityChip = complexityChip;
  function recTask(task, k) {
    var meta = el('span', { class: 'chip-row rec-task__meta' }, [
      PTC.ui.bloomChip(task.bloom),
      complexityChip(task.complexity),
      task.min ? el('span', { class: 'chip', title: PTC.tt('ui.rec.task.min', { n: task.min }) }, [PTC.icon('clock'), el('bdi', { text: String(task.min) })]) : null,
      task.mode ? el('span', { class: 'chip', title: PTC.tt('ui.mode.' + task.mode) }, [PTC.icon(MODE_ICON[task.mode] || 'users'), PTC.tt('ui.mode.' + task.mode)]) : null
    ]);
    var part = function (key, html, extra) {
      return PTC.has(k + '.task.' + html) ? [el('h5', { class: 'rec-task__h', text: PTC.tt('ui.rec.task.' + key) }), extra || null, el('div', { class: 'prose rec-task__body', html: PTC.t(k + '.task.' + html) })] : [];
    };
    return el('details', { class: 'rec-task' }, [
      el('summary', null, [el('span', { class: 'rec-task__open' }, [PTC.icon('edit'), PTC.tt('ui.rec.task.open')]), meta]),
      el('div', { class: 'rec-task__inner' }, [el('p', { class: 'note', text: PTC.tt('ui.rec.task.note') })]
        .concat(part('goal', 'goal'))
        .concat(part('steps', 'steps'))
        .concat(part('example', 'example', task.exampleFictional ? el('p', { class: 'chip-row' }, [el('span', { class: 'chip chip--fictional', title: PTC.tt('ui.label.fictionalHint'), text: PTC.tt('ui.label.fictional') })]) : null))
        .concat(part('output', 'output')))
    ]);
  }

  PTC.ui.recList = function (recs, baseKey) {
    var ul = el('ul', { class: 'rec-list' });
    recs.forEach(function (r, i) {
      var k = baseKey + '.rec.' + (i + 1);
      if (!PTC.has(k)) return;
      ul.appendChild(el('li', { class: 'rec rec--' + r.label }, [
        el('span', { class: 'rec__label' }, [
          PTC.tt('ui.rec.' + r.label),
          r.ref ? el('bdi', { class: 'rec__ref', text: r.ref }) : null
        ]),
        el('span', { class: 'rec__text', html: PTC.t(k) }),
        r.task ? recTask(r.task, k) : null
      ]));
    });
    return ul;
  };

  PTC.ui.termChips = function (terms) {
    return el('div', { class: 'chip-row' }, terms.map(function (t) {
      var term = PTC.has('glossary.' + t + '.term') ? PTC.tt('glossary.' + t + '.term') : t;
      var def = PTC.has('glossary.' + t + '.def') ? PTC.tt('glossary.' + t + '.def') : '';
      return el('a', { class: 'chip chip--term', href: '#/glossary/' + t, title: def }, [term]);
    }));
  };

  /* "Title — version (issuer, date)" */
  PTC.ui.refTitle = function (ref) {
    return ref.title + (ref.version ? ' — ' + ref.version : '') + (ref.issuer ? ' (' + ref.issuer + (ref.date ? ', ' + ref.date : '') + ')' : '');
  };

  PTC.ui.refList = function (refs) {
    var lib = PTC.data('structure', 'library') || {};
    var all = lib.references || {};
    var ul = el('ul', { class: 'ref-list' });
    refs.forEach(function (r) {
      var ref = all[r];
      if (!ref) return;
      ul.appendChild(el('li', null, [
        el('span', { class: 'chip' }, [PTC.bdi(r)]),
        el('bdi', { class: 'ref-list__title', text: PTC.ui.refTitle(ref) }),
        ref.url ? el('a', { class: 'ref-list__link', href: ref.url, target: '_blank', rel: 'noopener', dir: 'ltr' }, [ref.url]) : null
      ]));
    });
    return ul;
  };

  /* Print documents gather every reference into one numbered section at the end of the file (built by the
     print route, which sets PTC.printRefs while it renders). A topic then shows only its citation numbers,
     each linked to its entry in that section; in the PDF they become internal links. */
  PTC.ui.refCites = function (refs) {
    var reg = PTC.printRefs;
    var all = (PTC.data('structure', 'library') || {}).references || {};
    var out = el('p', { class: 'ref-cites' });
    refs.forEach(function (r) {
      if (!all[r]) return;
      if (!reg.index[r]) { reg.order.push(r); reg.index[r] = reg.order.length; }
      var n = reg.index[r];
      out.appendChild(el('a', {
        class: 'ref-cite', href: '#ref-' + n, title: PTC.ui.refTitle(all[r]),
        on: { click: function (e) { // the app uses hash routes: scroll instead of navigating
          e.preventDefault();
          var target = document.getElementById('ref-' + n);
          if (target) target.scrollIntoView({ block: 'start' });
        } }
      }, [el('bdi', { text: '[' + n + ']' })]));
      out.appendChild(document.createTextNode(' '));
    });
    return out;
  };

  /* References open in a dialog instead of taking room in the page; print documents keep them inline
     (see topicCard). One dialog element is reused for every topic. */
  var refsDialogEl = null;

  PTC.ui.refsDialog = function (refs, titleHtml) {
    if (!refsDialogEl) {
      refsDialogEl = el('dialog', { class: 'refs-dialog', 'aria-labelledby': 'refs-dialog-h' });
      refsDialogEl.addEventListener('click', function (e) { if (e.target === refsDialogEl) refsDialogEl.close(); });
      document.body.appendChild(refsDialogEl);
    }
    PTC.clear(refsDialogEl);
    var close = el('button', { type: 'button', class: 'btn btn--primary', on: { click: function () { refsDialogEl.close(); } } }, [PTC.tt('ui.refs.close')]);
    refsDialogEl.appendChild(el('div', { class: 'refs-dialog__inner' }, [
      el('h2', { class: 'refs-dialog__title', id: 'refs-dialog-h' }, [PTC.tt('ui.module.refs')]),
      titleHtml ? el('p', { class: 'refs-dialog__sub', html: titleHtml }) : null,
      PTC.ui.refList(refs),
      el('div', { class: 'btn-row refs-dialog__actions' }, [
        el('a', { class: 'btn', href: '#/library', on: { click: function () { refsDialogEl.close(); } } }, [PTC.tt('ui.refs.all')]),
        close
      ])
    ]));
    refsDialogEl.showModal();
    close.focus();
  };

  function refsButton(refs, titleHtml) {
    return el('button', {
      type: 'button', class: 'refs-btn no-print', title: PTC.tt('ui.refs.open', { n: refs.length }),
      on: { click: function () { PTC.ui.refsDialog(refs, titleHtml); } },
      'aria-label': PTC.tt('ui.refs.open', { n: refs.length })
    }, [PTC.icon('book'), el('bdi', { 'aria-hidden': 'true', text: String(refs.length) })]);
  }

  /* Illustration (picture-like image, library.illustrations): lazy-loaded, alt text from the language file.
     Hidden if the file cannot be loaded, so a missing image never shows a broken icon. */
  PTC.ui.illustration = function (id) {
    var lib = PTC.data('structure', 'library') || {};
    var info = (lib.illustrations || {})[id];
    if (!info) return null;
    var alt = PTC.has('illus.' + id + '.alt') ? PTC.tt('illus.' + id + '.alt') : ''; // content section: no prefix
    var img = el('img', { src: 'assets/images/illustrations/' + info.file, alt: alt, loading: 'lazy', decoding: 'async', width: '1600', height: '900' });
    var fig = el('figure', { class: 'illus', id: 'illus-' + id }, [img, alt ? el('figcaption', { class: 'illus__caption', text: alt }) : null]);
    img.addEventListener('error', function () { fig.hidden = true; });
    return fig;
  };

  function sectionBlock(titleKey, content, open, extraClass) {
    if (!content) return null;
    var d = el('details', { class: 'topic-sec' + (extraClass ? ' ' + extraClass : '') }, [
      el('summary', { text: PTC.tt(titleKey) }),
      el('div', { class: 'topic-sec__body' }, Array.isArray(content) ? content : [content])
    ]);
    if (open) d.setAttribute('open', 'open');
    return d;
  }

  function prose(key) {
    return PTC.has(key) ? el('div', { class: 'prose', html: PTC.t(key) }) : null;
  }

  function topicCard(m, t, key) {
    var tk = key + '.t.' + t.id;
    var card = el('section', { class: 'topic card', id: 'topic-' + t.id, 'aria-labelledby': 'topic-h-' + t.id });
    add(card, el('div', { class: 'topic__head' }, [
      el('h3', { class: 'topic__title', id: 'topic-h-' + t.id, html: PTC.t(key + '.topic.' + t.id) }),
      el('span', { class: 'chip-row' }, [
        el('span', { class: 'chip chip--icon chip--' + t.level }, [PTC.ui.iconMark(t.level === 'core' ? 'hall' : 'device', PTC.tt('ui.level.' + t.level))]),
        t.localRegulatorySlot ? el('span', { class: 'chip chip--fictional', text: PTC.tt('ui.label.localSlot') }) : null,
        t.refs && t.refs.length ? refsButton(t.refs, PTC.t(key + '.topic.' + t.id)) : null,
        PTC.loc ? PTC.loc.topic(m.id, t.id) : null
      ])
    ]));
    if (PTC.has(tk + '.lead')) add(card, el('p', { class: 'topic__lead', html: PTC.t(tk + '.lead') }));

    var bodyParts = [prose(tk + '.body')];
    (t.illustrations || []).forEach(function (id) { bodyParts.push(PTC.ui.illustration(id)); });
    (t.diagrams || []).forEach(function (dg) {
      if (PTC.diagram.exists(dg)) bodyParts.push(PTC.diagram.render(dg));
    });
    bodyParts = bodyParts.filter(Boolean);
    add(card, sectionBlock('ui.module.body', bodyParts.length ? bodyParts : null, true));

    if (PTC.has(tk + '.example')) {
      add(card, sectionBlock('ui.module.example', [
        t.exampleFictional ? el('p', { class: 'chip-row' }, [el('span', { class: 'chip chip--fictional', title: PTC.tt('ui.label.fictionalHint'), text: PTC.tt('ui.label.fictional') })]) : null,
        prose(tk + '.example')
      ].filter(Boolean)));
    }
    add(card, sectionBlock('ui.module.business', prose(tk + '.business')));
    add(card, sectionBlock('ui.module.security', prose(tk + '.security')));
    add(card, sectionBlock('ui.module.mistakes', prose(tk + '.mistakes'), false, 'topic-sec--warn'));
    if (t.recs && t.recs.length) {
      add(card, sectionBlock('ui.module.recs', [PTC.ui.recList(t.recs, tk), el('p', { class: 'note', text: PTC.tt('ui.rec.legend') })]));
    }
    var foot = [];
    if (t.terms && t.terms.length) foot.push(el('div', { class: 'topic__terms' }, [el('span', { class: 'topic__foot-label', text: PTC.tt('ui.module.terms') }), PTC.ui.termChips(t.terms)]));
    if (t.refs && t.refs.length) foot.push(sectionBlock('ui.module.refs', PTC.printRefs ? PTC.ui.refCites(t.refs) : PTC.ui.refList(t.refs), true, 'topic-sec--print-only'));
    foot.forEach(function (f) { if (f) add(card, f); });
    if (t.localRegulatorySlot) {
      var o = PTC.offering.current();
      if (o && PTC.field(o.localRegulatory)) {
        add(card, el('div', { class: 'notice notice--ok' }, [
          el('strong', { text: PTC.tt('ui.offering.localNote') }), el('p', { text: PTC.field(o.localRegulatory) })
        ]));
      }
    }
    add(card, PTC.ui.instructorNote(tk + '.instructor', 'ui.instructor.topicNotes'));
    return card;
  }

  /* Links to cases and scenarios used in this module (pages provided by views-library.js) */
  function related(m) {
    var lib = PTC.data('structure', 'library') || {};
    var items = [];
    (m.cases || []).forEach(function (id) {
      if ((lib.cases || {})[id]) items.push({ id: id, href: '#/case/' + id, title: PTC.t(id + '.title'), kind: 'case' });
    });
    (m.scenarios || []).forEach(function (id) {
      if ((lib.scenarios || {})[id]) items.push({ id: id, href: '#/scenario/' + id, title: PTC.t(id + '.title'), kind: 'scenario' });
    });
    if (!items.length) return null;
    return PTC.ui.section('ui.module.related', [el('ul', { class: 'link-cards' }, items.map(function (it) {
      return el('li', null, [el('a', { class: 'card link-card', href: it.href }, [
        el('span', { class: 'chip-row' }, [
          el('span', { class: 'chip' }, [PTC.bdi(it.id)]),
          it.kind === 'scenario'
            ? el('span', { class: 'chip chip--fictional', text: PTC.tt('ui.label.fictional') })
            : el('span', { class: 'chip chip--case', text: PTC.tt('ui.case.real') })
        ]),
        el('span', { class: 'link-card__title', html: it.title })
      ])]);
    }))]);
  }

  /* Shared with the print views (views-export.js) */
  PTC.ui.topicCard = topicCard;
  PTC.ui.objectivesList = objectives;

  /* ---------- Route ---------- */

  /* Topic links inside the open module (side-pane topic list, #/module/<id>/<topic>) only move the
     content pane: the side pane is not rebuilt and keeps its scroll position. */
  function markToc(topicId) {
    Array.prototype.forEach.call(document.querySelectorAll('.toc a[data-topic]'), function (a) {
      if (a.getAttribute('data-topic') === topicId) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  function focusTopic(topicId) {
    Array.prototype.forEach.call(document.querySelectorAll('.topic.is-target'), function (t) { t.classList.remove('is-target'); });
    var target = topicId ? document.getElementById('topic-' + topicId) : null;
    var pane = document.querySelector('.pane--content');
    if (target) {
      target.scrollIntoView({ block: 'start' });
      target.classList.add('is-target');
    } else if (pane) {
      pane.scrollTop = 0;
    } else {
      window.scrollTo(0, 0);
    }
    markToc(target ? topicId : null);
    return true;
  }
  PTC.route.update('module', function (args) { return focusTopic(args[1] || null); });

  PTC.route('module', function (main, args) {
    var info = PTC.course.module(args[0]);
    var page = el('div', { class: 'container' });
    main.appendChild(page);
    if (!info) {
      page.appendChild(el('div', { class: 'empty-state' }, [
        el('p', { text: PTC.tt('ui.module.notFound') }),
        el('a', { class: 'btn', href: '#/', text: PTC.tt('ui.notFound.back') })
      ]));
      return PTC.tt('ui.notFound.title');
    }

    var m = info.module;
    var day = info.day;
    var key = PTC.course.textKey(m.id);
    PTC.progress.setLast(m.id);

    var crumbs = PTC.ui.breadcrumb([
      { label: PTC.t('ui.nav.home'), href: '#/' },
      { label: PTC.t('ui.day.label', { n: day.n }), href: '#/day/' + day.id },
      { label: PTC.t(key + '.title') }
    ]);

    var headTools = el('div', { class: 'btn-row' }, [
      PTC.ui.bookmarkButton ? PTC.ui.bookmarkButton('module', m.id) : null,
      PTC.route.has && PTC.route.has('slides') ? el('a', { class: 'btn', href: '#/slides/' + m.id }, [PTC.icon('slides'), PTC.tt('ui.module.slides')]) : null
    ]);

    /* Module facts on the breadcrumb line */
    crumbs = PTC.ui.crumbBar(crumbs, [
      PTC.ui.metaItem(el('span', { html: PTC.t('ui.module.label', { id: PTC.raw(PTC.bdiHtml(m.id)) }) })),
      PTC.ui.metaItem(PTC.tt('ui.module.session', { n: m.session })),
      PTC.ui.metaItem(PTC.ui.duration(PTC.course.totalMinutes(m))),
      PTC.ui.bandMeta(day.band)
    ]);
    var head = el('header', { class: 'page-head' }, [
      el('h1', { html: PTC.t(key + '.title') }),
      PTC.has(key + '.intro') ? el('p', { class: 'page-head__lead', html: PTC.t(key + '.intro') }) : null,
      headTools
    ]);

    var mainCol = el('div', { class: 'module-main' });
    var top = el('section', { class: 'card' }, [
      PTC.ui.cardTitle('ui.module.objectives'),
      objectives(m, key)
    ]);
    add(mainCol, top);
    /* Prerequisites: their own block, collapsed by default */
    if (PTC.has(key + '.prior')) {
      add(mainCol, el('details', { class: 'card fold-card' }, [
        el('summary', { class: 'fold-card__summary' }, [el('span', { class: 'fold-card__icon' }, [PTC.icon('next', true)]), PTC.ui.cardTitle('ui.module.prior')]),
        el('div', { class: 'prose fold-card__body', html: PTC.t(key + '.prior') })
      ]));
    }
    add(mainCol, PTC.ui.instructorNote(key + '.instructor.overview', 'ui.instructor.overview'));

    if (m.topics.length) {
      var topicsWrap = el('div', { class: 'topic-stack' }, m.topics.map(function (t) { return topicCard(m, t, key); }));
      add(mainCol, PTC.ui.section('ui.module.topics', [topicsWrap]));
    }

    /* Module-level diagrams not attached to a topic */
    var used = {};
    m.topics.forEach(function (t) { (t.diagrams || []).forEach(function (d) { used[d] = true; }); });
    var loose = (m.diagrams || []).concat(m.animations || []).filter(function (d) { return !used[d] && PTC.diagram.exists(d); });
    if (loose.length) add(mainCol, el('div', null, loose.map(PTC.diagram.render)));

    if (PTC.has(key + '.body')) add(mainCol, el('section', { class: 'card prose-card' }, [el('div', { class: 'prose', html: PTC.t(key + '.body') })]));

    add(mainCol, related(m));

    var exercises = (day.data.exercises || []).filter(function (x) { return x.module === m.id; });
    if (exercises.length) {
      add(mainCol, PTC.ui.section('ui.module.exercises', exercises.map(PTC.ui.exerciseCard)));
    }

    /* The final test runs in the module whose agenda has a test block */
    if (m.blocks.some(function (b) { return b.kind === 'test'; }) && PTC.route.has('test')) {
      add(mainCol, el('div', { class: 'card' }, [el('a', { class: 'btn btn--primary', href: '#/test/final' }, [PTC.icon('check'), PTC.tt('ui.test.final.open')])]));
    }

    if (PTC.has(key + '.summary')) {
      add(mainCol, el('section', { class: 'card key-points' }, [
        PTC.ui.cardTitle('ui.module.keyPoints'),
        el('div', { class: 'prose', html: PTC.t(key + '.summary') })
      ]));
    }

    if (PTC.ui.moduleCheck) {
      var check = PTC.ui.moduleCheck(m.id);
      if (check) add(mainCol, PTC.ui.section('ui.module.check', [check]));
    }

    if (PTC.instructor.on()) {
      var notes = m.blocks.map(function (b) {
        var k = key + '.instructor.' + b.id;
        if (!PTC.has(k)) return null;
        return el('div', { class: 'instructor-block' }, [
          el('h4', null, [el('span', { class: 'chip', text: PTC.ui.minutes(b.min) }), ' ', el('span', { html: PTC.t(key + '.block.' + b.id) })]),
          el('div', { class: 'prose', html: PTC.t(k) })
        ]);
      }).filter(Boolean);
      ['misconceptions', 'short'].forEach(function (f) {
        if (PTC.has(key + '.instructor.' + f)) {
          notes.push(el('div', { class: 'instructor-block' }, [
            el('h4', { text: PTC.tt('ui.instructor.' + f) }),
            el('div', { class: 'prose', html: PTC.t(key + '.instructor.' + f) })
          ]));
        }
      });
      if (notes.length) {
        add(mainCol, el('section', { class: 'instructor-note instructor-note--module' }, [
          el('h2', null, [PTC.icon('flag'), PTC.tt('ui.instructor.module')])
        ].concat(notes)));
      }
    }

    /* Completion toggle */
    var doneBtn = el('button', { type: 'button', class: 'btn btn--mark' });
    function paintDone() {
      var done = PTC.progress.isDone(m.id);
      PTC.clear(doneBtn);
      doneBtn.className = 'btn btn--mark' + (done ? ' btn--done' : ' btn--primary');
      doneBtn.setAttribute('aria-pressed', done ? 'true' : 'false');
      if (done) doneBtn.appendChild(PTC.icon('check'));
      doneBtn.appendChild(document.createTextNode(PTC.tt(done ? 'ui.module.markUndone' : 'ui.module.markDone')));
    }
    doneBtn.addEventListener('click', function () {
      PTC.progress.setDone(m.id, !PTC.progress.isDone(m.id));
      paintDone();
    });
    paintDone();

    /* In-page topic navigation */
    var toc = null;
    if (m.topics.length) {
      toc = el('nav', { class: 'card toc', 'aria-label': PTC.tt('ui.module.topics') }, [
        PTC.ui.cardTitle('ui.module.topics'),
        el('ol', null, m.topics.map(function (t) {
          var a = el('a', { href: '#/module/' + m.id + '/' + t.id, 'data-topic': t.id, html: PTC.t(key + '.topic.' + t.id) });
          return el('li', { class: 'toc__' + t.level }, [a]);
        }))
      ]);
    }

    var aside = el('aside', { class: 'split__aside' }, [
      el('div', { class: 'card' }, [
        PTC.ui.cardTitle('ui.module.agenda'),
        PTC.ui.agendaBar(m),
        PTC.ui.agendaList(m)
      ]),
      toc,
      el('div', { class: 'card card--mark' }, [doneBtn])
    ]);

    /* Previous / next module: in the header (app.js unitNav) */
    PTC.ui.panes(page, [crumbs, head, mainCol], aside, {
      content: PTC.plain(PTC.t(key + '.title')),
      aside: PTC.tt('ui.module.agenda')
    });

    /* Deep link to a topic: #/module/<id>/<topic> */
    if (args[1]) setTimeout(function () { focusTopic(args[1]); }, 0);
    else markToc(null);

    return PTC.plain(PTC.t(key + '.title'));
  });
})();

/* Shared view components: breadcrumb, chips, agenda, schedule, progress, module status mark. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  PTC.ui = {};

  /* Two-pane page (module, day, case and scenario pages): the content and the side navigation scroll independently,
     separated by a draggable divider; the side pane can be hidden from the header (PTC.ui.asideToggle).
     each with its own always-visible scrollbar on its right in RTL and on its left in LTR (CSS in layout.css).
     Below the wide breakpoint the panes stack and the window scrolls as usual.
     contentNodes: everything that scrolls with the content (breadcrumb, head, main column).
     The site footer is moved into the content pane while the wide layout is active (see PTC.panesFooter). */
  var WIDE = '(min-width: 960px)';
  var ASIDE_DEFAULT = 380, ASIDE_MIN = 280, ASIDE_STEP = 16;

  function isWide() { return !!(window.matchMedia && window.matchMedia(WIDE).matches); }
  function isRtl() { return document.documentElement.getAttribute('dir') === 'rtl'; }
  function asideMax() { return Math.max(ASIDE_MIN, Math.min(720, Math.round(window.innerWidth * 0.6))); }
  function clampWidth(w) { return Math.max(ASIDE_MIN, Math.min(asideMax(), Math.round(w))); }

  /* Side pane width (wide layout only), kept per viewer like the theme. */
  function applyAsideWidth(w) {
    document.documentElement.style.setProperty('--aside-w', clampWidth(w) + 'px');
    var sep = document.querySelector('.pane-resizer');
    if (sep) {
      sep.setAttribute('aria-valuenow', String(clampWidth(w)));
      sep.setAttribute('aria-valuemax', String(asideMax()));
    }
  }
  function currentAsideWidth() {
    var side = document.querySelector('.pane--aside');
    return side ? side.getBoundingClientRect().width : ASIDE_DEFAULT;
  }

  /* Draggable divider between the content and the side pane; arrow keys resize, double-click resets. */
  function resizer(labels) {
    var sep = el('div', {
      class: 'pane-resizer', role: 'separator', tabindex: '0', 'aria-orientation': 'vertical',
      'aria-controls': 'side-pane', 'aria-valuemin': String(ASIDE_MIN), 'aria-label': labels.resize, title: labels.resize
    });
    function widthAt(x) {
      var r = document.querySelector('.pane--aside').getBoundingClientRect();
      return isRtl() ? x - r.left : r.right - x; // the side pane is on the left in RTL, on the right in LTR
    }
    sep.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      e.preventDefault();
      sep.setPointerCapture(e.pointerId);
      document.documentElement.classList.add('is-resizing');
      function move(ev) { applyAsideWidth(widthAt(ev.clientX)); }
      function up(ev) {
        sep.releasePointerCapture(ev.pointerId);
        sep.removeEventListener('pointermove', move);
        sep.removeEventListener('pointerup', up);
        sep.removeEventListener('pointercancel', up);
        document.documentElement.classList.remove('is-resizing');
        PTC.store.set('ui.asideWidth', clampWidth(currentAsideWidth()));
      }
      sep.addEventListener('pointermove', move);
      sep.addEventListener('pointerup', up);
      sep.addEventListener('pointercancel', up);
    });
    sep.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      var towardsContent = (e.key === 'ArrowRight') === isRtl(); // moving the divider into the content widens the pane
      var w = clampWidth(currentAsideWidth() + (towardsContent ? ASIDE_STEP : -ASIDE_STEP));
      applyAsideWidth(w);
      PTC.store.set('ui.asideWidth', w);
    });
    sep.addEventListener('dblclick', function () {
      applyAsideWidth(ASIDE_DEFAULT);
      PTC.store.remove('ui.asideWidth');
    });
    return sep;
  }

  PTC.ui.panes = function (page, contentNodes, aside, labels) {
    var content = el('div', { class: 'pane pane--content', tabindex: '0', 'aria-label': labels.content },
      [el('div', { class: 'pane__body' }, contentNodes)]);
    var side = el('div', { class: 'pane pane--aside', id: 'side-pane', tabindex: '0', 'aria-label': labels.aside },
      [el('div', { class: 'pane__body' }, [aside])]);
    page.classList.add('panes-page');
    page.appendChild(el('div', { class: 'split split--panes' }, [content, resizer({ resize: PTC.tt('ui.aside.resize') }), side]));
    document.documentElement.classList.add('has-panes');
    applyAsideWidth(PTC.store.get('ui.asideWidth', ASIDE_DEFAULT));
    /* On narrow screens the side pane is a drawer over the page; following a link in it closes it. */
    side.addEventListener('click', function (e) {
      if (!isWide() && e.target.closest && e.target.closest('a[href]')) PTC.asideDrawer(false);
    });
    PTC.panesFooter();
    PTC.asideSync();
    return content;
  };

  /* ---------- Side pane toggle (header button) ----------
     Wide layout: shows or hides the side pane; the choice is kept per viewer.
     Narrow layout: opens or closes the side pane as a drawer over the page; not kept. */
  var asideButton = null;

  function asideOpen() {
    var root = document.documentElement;
    return isWide() ? !root.classList.contains('aside-hidden') : root.classList.contains('aside-drawer');
  }

  PTC.asideSync = function () {
    document.documentElement.classList.toggle('aside-hidden', PTC.store.get('ui.aside', 'open') === 'closed');
    if (!asideButton) return;
    var open = asideOpen();
    var label = PTC.tt(open ? 'ui.aside.hide' : 'ui.aside.show');
    asideButton.setAttribute('aria-expanded', open ? 'true' : 'false');
    asideButton.setAttribute('aria-label', label);
    asideButton.setAttribute('title', label);
  };

  PTC.asideDrawer = function (open) {
    document.documentElement.classList.toggle('aside-drawer', !!open);
    PTC.asideSync();
  };

  /* Header button that opens the in-browser slide presenter for the day or unit on screen */
  PTC.ui.presentLink = function () {
    var a = el('a', { class: 'icon-btn present-link', title: PTC.tt('ui.present.open'), 'aria-label': PTC.tt('ui.present.open'), hidden: 'hidden' }, [PTC.icon('slides')]);
    PTC.onNavigate(function (r) {
      var scope = (r.name === 'module' || r.name === 'day') && r.args[0] ? r.args[0] : null;
      if (scope) { a.setAttribute('href', '#/present/' + scope); a.removeAttribute('hidden'); }
      else a.setAttribute('hidden', 'hidden');
    });
    return a;
  };

  PTC.ui.asideToggle = function () {
    asideButton = el('button', { type: 'button', class: 'icon-btn aside-toggle', 'aria-controls': 'side-pane' },
      [PTC.icon('sidebar', true)]);
    asideButton.addEventListener('click', function () {
      if (isWide()) {
        PTC.store.set('ui.aside', asideOpen() ? 'closed' : 'open');
        PTC.asideSync();
      } else {
        PTC.asideDrawer(!asideOpen());
      }
    });
    PTC.asideSync();
    return asideButton;
  };

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.documentElement.classList.contains('aside-drawer')) {
      PTC.asideDrawer(false);
      if (asideButton) asideButton.focus();
    }
  });

  /* Keeps the footer at the end of the content pane in the wide layout, and after <main> otherwise. */
  PTC.panesFooter = function () {
    var footer = document.getElementById('app-footer');
    var main = document.getElementById('main');
    if (!footer || !main) return;
    var body = document.querySelector('.pane--content > .pane__body');
    var wide = window.matchMedia && window.matchMedia(WIDE).matches;
    if (body && wide && document.documentElement.classList.contains('has-panes')) {
      if (footer.parentNode !== body) body.appendChild(footer);
    } else if (footer.previousElementSibling !== main) {
      main.parentNode.insertBefore(footer, main.nextSibling);
    }
  };

  /* Before each route render: leave pane mode and put the footer back, so clearing <main> never removes it. */
  PTC.panesReset = function () {
    document.documentElement.classList.remove('has-panes', 'aside-drawer');
    PTC.panesFooter();
    PTC.asideSync();
  };

  /* In the wide layout the side margins do not scroll; send wheel turns there to the content pane. */
  document.addEventListener('wheel', function (e) {
    if (!document.documentElement.classList.contains('has-panes')) return;
    if (e.target.closest && e.target.closest('.pane, .app-header, .menu__list')) return;
    var content = document.querySelector('.pane--content');
    var dy = e.deltaMode === 1 ? e.deltaY * 40 : (e.deltaMode === 2 ? e.deltaY * content.clientHeight : e.deltaY);
    if (content && content.scrollHeight > content.clientHeight) content.scrollTop += dy;
  }, { passive: true });

  if (window.matchMedia) {
    var mq = window.matchMedia(WIDE);
    var onBreakpoint = function () {
      document.documentElement.classList.remove('aside-drawer');
      PTC.panesFooter();
      PTC.asideSync();
    };
    if (mq.addEventListener) mq.addEventListener('change', onBreakpoint);
    else if (mq.addListener) mq.addListener(onBreakpoint);
  }

  /* items: [{ label (markup), href? }]; the last item is the current page */
  PTC.ui.breadcrumb = function (items) {
    var ol = el('ol');
    items.forEach(function (item, i) {
      var last = i === items.length - 1;
      var li = el('li');
      if (item.href && !last) li.appendChild(el('a', { href: item.href, html: item.label }));
      else li.appendChild(el('span', { html: item.label, 'aria-current': last ? 'page' : null }));
      ol.appendChild(li);
    });
    return el('nav', { class: 'breadcrumb', 'aria-label': PTC.tt('ui.nav.breadcrumb') }, [ol]);
  };

  PTC.ui.bandChip = function (band) {
    return el('span', { class: 'chip chip--band-' + band, text: PTC.tt('ui.band.' + band) });
  };

  /* Bloom level (revised taxonomy) as a chip: a six-step meter filled to the level, then its name; the tooltip
     gives "level (n of 6)". The meter rises along the reading direction. */
  PTC.ui.BLOOM = ['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create'];
  PTC.ui.bloomChip = function (level) {
    var n = PTC.ui.BLOOM.indexOf(level) + 1;
    if (!n) return null;
    var NS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'bloom-meter');
    svg.setAttribute('viewBox', '0 0 23 12');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    for (var i = 0; i < 6; i++) {
      var r = document.createElementNS(NS, 'rect'), h = 3 + i * 1.8;
      r.setAttribute('x', String(i * 4)); r.setAttribute('y', String(12 - h));
      r.setAttribute('width', '3'); r.setAttribute('height', String(h)); r.setAttribute('rx', '0.8');
      r.setAttribute('class', i < n ? 'on' : 'off');
      svg.appendChild(r);
    }
    var name = PTC.tt('ui.bloom.' + level);
    return el('span', { class: 'chip chip--bloom bloom-' + n, title: PTC.tt('ui.bloom.tip', { level: name, n: n }) }, [svg, name]);
  };

  /* Competency chip: the code, with the competency statement as a tooltip */
  PTC.ui.competencyChip = function (code) {
    return el('span', {
      class: 'chip chip--comp comp-' + String(code).replace(/\D/g, ''),
      title: PTC.tt('course.competency.' + code)
    }, [PTC.bdi(code)]);
  };

  PTC.ui.minutes = function (n) {
    return PTC.tt('ui.minutes', { n: n });
  };

  /* Duration on screen: clock icon + number. The full wording («60 دقيقة») is the tooltip and is read by
     screen readers. Print documents keep PTC.ui.minutes (words, no icons). */
  PTC.ui.duration = function (n, className, lead) {
    var full = PTC.ui.minutes(n);
    var num = el('bdi', { class: 'dur__n', 'aria-hidden': 'true', text: String(n) });
    /* lead: number first, then the icon (list columns: the number sits at the row's start in a fixed
       3-digit width so the units line up down the column) */
    return el('span', { class: 'dur' + (lead ? ' dur--lead' : '') + (className ? ' ' + className : ''), title: full },
      (lead ? [num, PTC.icon('clock')] : [PTC.icon('clock'), num]).concat([el('span', { class: 'visually-hidden', text: full })]));
  };

  /* Icon-only marker with a tooltip and an accessible name; the label prints (print documents have no tooltips). */
  PTC.ui.iconMark = function (icon, label, className) {
    return el('span', { class: 'icon-mark' + (className ? ' ' + className : ''), title: label }, [
      PTC.icon(icon),
      el('span', { class: 'icon-mark__label', text: label })
    ]);
  };

  /* Page facts on the breadcrumb line, styled like the session-area items (colour dot + plain text). */
  PTC.ui.metaItem = function (content, dotClass, title) {
    return el('span', { class: 'meta-item', title: title || null }, [
      dotClass ? el('span', { class: 'meta-item__dot ' + dotClass, 'aria-hidden': 'true' }) : null
    ].concat(Array.isArray(content) ? content : [content]));
  };
  PTC.ui.bandMeta = function (band) {
    return PTC.ui.metaItem(PTC.tt('ui.band.' + band), 'band-' + band);
  };
  PTC.ui.crumbBar = function (crumbs, metaNodes) {
    return el('div', { class: 'crumb-bar' }, [
      crumbs,
      el('div', { class: 'crumb-bar__meta' }, metaNodes.filter(Boolean))
    ]);
  };

  PTC.ui.progressBar = function (done, total, labelHtml) {
    var pct = total ? Math.round((done / total) * 100) : 0;
    var bar = el('div', { class: 'progress__bar' });
    bar.style.inlineSize = pct + '%';
    var wrap = el('div');
    if (labelHtml) {
      wrap.appendChild(el('div', { class: 'progress-label' }, [
        el('span', { html: labelHtml }),
        el('span', { text: pct + '%' })
      ]));
    }
    wrap.appendChild(el('div', {
      class: 'progress',
      role: 'progressbar',
      'aria-valuemin': '0',
      'aria-valuemax': String(total),
      'aria-valuenow': String(done),
      'aria-valuetext': PTC.tt('ui.dash.progressValue', { done: done, total: total })
    }, [bar]));
    return wrap;
  };

  /* Status mark for a module: check when done, otherwise the session number */
  PTC.ui.mark = function (moduleId, session) {
    var done = PTC.progress.isDone(moduleId);
    var m = el('span', { class: 'mark' + (done ? ' mark--done' : ''), 'aria-hidden': 'true' });
    if (done) m.appendChild(PTC.icon('check'));
    else m.textContent = String(session);
    return m;
  };

  /* Proportional bar of a module's blocks (decorative; the list carries the information) */
  PTC.ui.agendaBar = function (module) {
    var bar = el('div', { class: 'agenda-bar', 'aria-hidden': 'true' });
    module.blocks.forEach(function (b) {
      var seg = el('span', { class: 'agenda-bar__seg k-' + b.kind });
      seg.style.flexGrow = String(b.min);
      seg.style.flexBasis = '0';
      bar.appendChild(seg);
    });
    return bar;
  };

  /* Total row: the sum sits under the duration column, «المجموع» across the label and text columns */
  function totalRow(min) {
    return el('li', { class: 'agenda-list__total' }, [
      PTC.ui.duration(min, 'agenda-list__min', true),
      el('span', { 'aria-hidden': 'true' }),
      el('span', { class: 'agenda-list__total-label', text: PTC.tt('ui.module.total') })
    ]);
  }

  PTC.ui.agendaList = function (module) {
    var key = PTC.course.textKey(module.id);
    var ol = el('ol', { class: 'agenda-list' });
    module.blocks.forEach(function (b) {
      ol.appendChild(el('li', null, [
        /* One grid row per block: minutes + clock | colour | kind | text (wraps); only the text wraps */
        PTC.ui.duration(b.min, 'agenda-list__min', true),
        el('span', { class: 'agenda-list__dot k-' + b.kind, 'aria-hidden': 'true' }),
        el('span', { class: 'agenda-list__kind', text: PTC.tt('ui.block.' + b.kind) }),
        el('span', { class: 'agenda-list__text', html: PTC.t(key + '.block.' + b.id) })
      ]));
    });
    ol.appendChild(totalRow(PTC.course.totalMinutes(module)));
    return ol;
  };

  /* The relative day schedule: sessions with their module titles, and default breaks */
  /* The relative day schedule, in the same one-line grid as the session activities (agenda-list):
     colour | session number | module title (wraps) | duration (or clock times once an offering is set).
     The word «الجلسة» is only for screen readers and the tooltip; breaks sit in the same grid. */
  PTC.ui.schedule = function (day) {
    var ol = el('ol', { class: 'agenda-list schedule-list' });
    var times = PTC.offering ? PTC.offering.slotTimes(day.id) : null;
    var idx = -1;
    function minLabel(slot) {
      idx++;
      if (!times) return PTC.ui.duration(slot.min, 'agenda-list__min', true);
      return el('bdi', { class: 'agenda-list__min', text: times[idx].from + '–' + times[idx].to });
    }
    var bySession = {};
    day.data.modules.forEach(function (m) { bySession[m.session] = m; });
    PTC.course.structure().schedule.forEach(function (slot) {
      if (slot.kind === 'break') {
        ol.appendChild(el('li', { class: 'schedule-list__break' }, [
          minLabel(slot),
          el('span', { class: 'agenda-list__dot k-break', 'aria-hidden': 'true' }),
          el('span', { class: 'agenda-list__kind' }),
          el('span', { class: 'agenda-list__text', text: PTC.tt('ui.schedule.break') })
        ]));
        return;
      }
      var m = bySession[slot.n];
      var label = PTC.tt('ui.schedule.session', { n: slot.n });
      ol.appendChild(el('li', null, [
        minLabel(slot),
        el('span', { class: 'agenda-list__dot k-topics', 'aria-hidden': 'true' }),
        el('span', { class: 'agenda-list__kind schedule-list__n', title: label }, [
          el('span', { class: 'visually-hidden', text: label }),
          el('bdi', { 'aria-hidden': 'true', text: String(slot.n) })
        ]),
        m ? el('a', { class: 'agenda-list__text', href: '#/module/' + m.id, html: PTC.course.moduleTitle(m.id) })
          : el('span', { class: 'agenda-list__text' })
      ]));
    });
    ol.appendChild(totalRow(PTC.course.structure().schedule.reduce(function (a, s) { return a + (s.min || 0); }, 0)));
    return ol;
  };

  /* Heading icons: one map for every section heading and card title */
  var HEADING_ICONS = {
    'ui.module.objectives': 'target', 'ui.module.prior': 'stairs', 'ui.module.agenda': 'pie',
    'ui.module.topics': 'list', 'ui.module.check': 'quiz', 'ui.module.keyPoints': 'bulb',
    'ui.module.exercises': 'edit', 'ui.module.related': 'link',
    'ui.day.schedule': 'calendar', 'ui.day.modules': 'grid', 'ui.day.exercises': 'edit', 'ui.day.capstone': 'flag',
    'ui.dash.days': 'calendar', 'ui.dash.about': 'info', 'ui.dash.overview': 'book',
    'ui.dash.overview.arc': 'stairs', 'ui.dash.overview.ideas': 'bulb', 'ui.dash.overview.audience': 'users',
    'ui.dash.overview.world': 'building', 'ui.dash.overview.materials': 'grid', 'ui.dash.overview.howto': 'list', 'ui.dash.levels': 'target',
    'ui.dash.progressTools': 'download', 'ui.offering.title': 'users',
    'ui.library.cases': 'briefcase', 'ui.library.scenarios': 'file', 'ui.library.refs': 'book',
    'ui.case.sources': 'file', 'ui.case.taughtIn': 'cap', 'ui.scenario.usedIn': 'cap',
    'ui.test.result': 'star', 'ui.test.prePost': 'chart', 'ui.test.byDay': 'chart', 'ui.test.revisit': 'restart',
    'ui.test.review': 'quiz', 'ui.workspace.rubric': 'star'
  };
  function headingContent(titleKey) {
    var icon = HEADING_ICONS[titleKey];
    return [icon ? el('span', { class: 'heading-icon', 'aria-hidden': 'true' }, [PTC.icon(icon)]) : null, el('span', { html: PTC.t(titleKey) })];
  }
  PTC.ui.cardTitle = function (titleKey, tag) {
    return el(tag || 'h2', { class: 'card__title has-icon' }, headingContent(titleKey));
  };
  PTC.ui.heading = function (titleKey, tag) {
    return el(tag || 'h2', { class: 'has-icon' }, headingContent(titleKey));
  };

  PTC.ui.section = function (titleKey, children, extraHead) {
    var head = el('div', { class: 'section__head' }, [PTC.ui.heading(titleKey), extraHead || null]);
    return el('section', { class: 'section' }, [head].concat(children));
  };
})();

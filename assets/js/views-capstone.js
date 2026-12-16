/* Capstone workspace (#/capstone): one page per team, sections S1–S5 filled day by day.
   Each section shows its brief, the exercises that feed it, the rubric weight, and guided fields
   (capstone.<S>.q.<n>). Answers are kept per viewer (capstone.team, capstone.<S>.<n>) and go out with
   the progress export; the page prints to PDF through the browser (print.css). */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  PTC.menu.add({ href: '#/capstone', label: 'ui.workspace.title', icon: 'users' });

  function structure() { return (PTC.course.structure() || {}).capstone || { sections: [] }; }

  function prompts(sid) {
    var out = [];
    for (var n = 1; PTC.has('capstone.' + sid + '.q.' + n); n++) out.push(n);
    return out;
  }

  /* Text area bound to a store key, saved on input with a short delay */
  function field(sid, n) {
    var key = 'capstone.' + sid + '.' + n;
    var id = 'cap-' + sid + '-' + n;
    var area = el('textarea', { id: id, class: 'capstone-field__input', rows: '5', dir: 'auto' });
    area.value = PTC.store.get(key, '') || '';
    var status = el('span', { class: 'note capstone-field__status', 'aria-live': 'polite' });
    var printCopy = el('div', { class: 'capstone-field__print', 'aria-hidden': 'true', text: area.value });
    var timer = null;
    area.addEventListener('input', function () {
      printCopy.textContent = area.value;
      clearTimeout(timer);
      timer = setTimeout(function () {
        PTC.store.set(key, area.value);
        status.textContent = PTC.tt('ui.workspace.saved');
      }, 400);
    });
    return el('div', { class: 'capstone-field' }, [
      el('label', { for: id, class: 'capstone-field__label', html: PTC.t('capstone.' + sid + '.q.' + n) }),
      area,
      printCopy,
      status
    ]);
  }

  function filled(sid) {
    return prompts(sid).filter(function (n) { return (PTC.store.get('capstone.' + sid + '.' + n, '') || '').trim(); }).length;
  }

  PTC.route('capstone', function (main) {
    var cap = structure();
    var page = el('div', { class: 'container capstone' });
    main.appendChild(page);

    page.appendChild(PTC.ui.breadcrumb([{ label: PTC.t('ui.nav.home'), href: '#/' }, { label: PTC.t('ui.workspace.title') }]));

    var team = el('input', { type: 'text', id: 'cap-team', class: 'search-page__input', dir: 'auto', placeholder: PTC.tt('ui.workspace.teamPlaceholder') });
    team.value = PTC.store.get('capstone.team', '') || '';
    team.addEventListener('change', function () { PTC.store.set('capstone.team', team.value); });

    page.appendChild(el('header', { class: 'page-head' }, [
      el('h1', { html: PTC.t('capstone.title') }),
      el('p', { class: 'page-head__lead', html: PTC.t('capstone.brief') }),
      el('div', { class: 'capstone-team' }, [el('label', { for: 'cap-team', text: PTC.tt('ui.workspace.team') }), team]),
      el('div', { class: 'btn-row no-print' }, [
        el('button', { type: 'button', class: 'btn', on: { click: function () { window.print(); } } }, [PTC.icon('print'), PTC.tt('ui.workspace.print')])
      ]),
      el('p', { class: 'note no-print', text: PTC.tt('ui.workspace.storageNote') })
    ]));

    /* Progress overview */
    page.appendChild(el('ol', { class: 'capstone-overview no-print' }, cap.sections.map(function (s) {
      var total = prompts(s.id).length;
      var done = filled(s.id);
      return el('li', null, [
        el('a', { href: '#/capstone', on: { click: function (e) { e.preventDefault(); var t = document.getElementById('sec-' + s.id); if (t) t.scrollIntoView({ block: 'start' }); } } }, [
          el('span', { class: 'chip' }, [PTC.bdi(s.id)]), ' ', el('span', { html: PTC.t('capstone.' + s.id + '.title') })
        ]),
        el('span', { class: 'chip' + (done === total && total ? ' chip--done' : ''), text: done + ' / ' + total })
      ]);
    })));

    cap.sections.forEach(function (s) {
      var day = PTC.course.day(s.day);
      var exLinks = (s.exercises || []).map(function (xid) {
        return el('a', { class: 'chip', href: '#/exercise/' + xid }, [PTC.bdi(xid)]);
      });
      page.appendChild(el('section', { class: 'card capstone-sec', id: 'sec-' + s.id }, [
        el('div', { class: 'chip-row' }, [
          el('span', { class: 'chip' }, [PTC.bdi(s.id)]),
          day ? el('span', { class: 'chip', text: PTC.tt('ui.day.label', { n: day.n }) }) : null,
          el('span', { class: 'chip', text: PTC.tt('ui.capstone.weight', { n: s.weight }) })
        ].concat(exLinks)),
        el('h2', { class: 'card__title', html: PTC.t('capstone.' + s.id + '.title') }),
        el('p', { class: 'note', html: PTC.t('capstone.' + s.id + '.content') })
      ].concat(prompts(s.id).map(function (n) { return field(s.id, n); }))));
    });

    /* Rubric */
    var rows = cap.sections.map(function (s) {
      return el('tr', null, [el('td', null, [PTC.bdi(s.id), ' ', el('span', { html: PTC.t('capstone.' + s.id + '.title') })]), el('td', { text: s.weight + '%' })]);
    });
    rows.push(el('tr', null, [el('td', { text: PTC.tt('ui.workspace.presentation') }), el('td', { text: (cap.presentationWeight || 0) + '%' })]));
    page.appendChild(PTC.ui.section('ui.workspace.rubric', [
      el('p', { class: 'note', text: PTC.tt('ui.workspace.rubricNote', { min: (cap.scale || {}).min || 0, max: (cap.scale || {}).max || 4 }) }),
      el('div', { class: 'prose table-scroll' }, [el('table', null, [
        el('thead', null, [el('tr', null, [el('th', { text: PTC.tt('ui.workspace.criterion') }), el('th', { text: PTC.tt('ui.workspace.weightCol') })])]),
        el('tbody', null, rows)
      ])])
    ]));

    return PTC.plain(PTC.t('capstone.title'));
  });
})();

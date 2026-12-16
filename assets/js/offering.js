/* Offering binding. Course files hold only relative days and sessions; an offering (Stage 3) supplies
   dates, times, venue, instructors, group, teams, break overrides and the local regulatory note.
   With no offering selected the app runs in generic mode. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  function list() {
    var idx = PTC.data('index', 'offerings');
    return idx ? idx.offerings : [];
  }

  PTC.offering = {
    list: list,

    /* Currently bound offering record, or null in generic mode */
    current: function () {
      var id = PTC.store.get('offering', null);
      if (!id || list().indexOf(id) < 0) return null;
      return PTC.data('offering', id) || null;
    },

    participants: function () {
      var o = PTC.offering.current();
      return o ? (PTC.data('participants', o.id) || null) : null;
    },

    /* Loads the stored offering (and its instructors and private participants file if present) */
    loadSelected: function () {
      var id = PTC.store.get('offering', null);
      if (!id || list().indexOf(id) < 0) return Promise.resolve(null);
      var base = 'data/offerings/' + id + '/';
      return PTC.loadSeq([{ src: base + 'offering.js', kind: 'offering', id: id }]).then(function () {
        var o = PTC.data('offering', id);
        var entries = (o.instructors || []).filter(function (slug) { return !PTC.data('person', slug); }).map(function (slug) {
          return { src: 'data/people/' + slug + '.js', kind: 'person', id: slug };
        });
        entries.push({ src: base + 'participants.js', kind: 'participants', id: id, optional: true });
        return PTC.loadSeq(entries);
      }).then(function () { return PTC.data('offering', id); });
    },

    select: function (id) {
      if (id) PTC.store.set('offering', id);
      else PTC.store.remove('offering');
      /* Reload so every view and export binds to the new offering */
      window.location.reload();
    },

    /* Calendar date for a course day ("d1"…), or null */
    dateOf: function (dayId) {
      var o = PTC.offering.current();
      if (!o || !o.days) return null;
      var match = o.days.filter(function (d) { return d.day === dayId; })[0];
      return match ? match.date : null;
    },

    /* Clock times for each schedule slot, using the offering's start time and break overrides */
    slotTimes: function (dayId) {
      var o = PTC.offering.current();
      if (!o) return null;
      var match = (o.days || []).filter(function (d) { return d.day === dayId; })[0] || {};
      var start = match.start || o.startTime;
      if (!start) return null;
      var breaks = match.breaks || o.breaks || null;
      var parts = start.split(':');
      var t = parseInt(parts[0], 10) * 60 + parseInt(parts[1], 10);
      var b = 0;
      return PTC.course.structure().schedule.map(function (slot) {
        var len = slot.min;
        if (slot.kind === 'break' && breaks && breaks[b] !== undefined) len = breaks[b];
        if (slot.kind === 'break') b++;
        var from = t;
        t += len;
        return { from: fmt(from), to: fmt(t), min: len };
      });
    },

    instructors: function () {
      var o = PTC.offering.current();
      if (!o) return [];
      return (o.instructors || []).map(function (slug) { return PTC.data('person', slug); }).filter(Boolean);
    },

    qrPayload: function () {
      var o = PTC.offering.current();
      return o ? PTC.identity.get().courseId + ' | ' + o.id : null;
    },

    formatDate: function (iso) {
      if (!iso) return '';
      try {
        var d = new Date(iso + 'T00:00:00');
        return d.toLocaleDateString(PTC.lang === 'ar' ? 'ar-u-nu-latn' : 'en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
      } catch (e) {
        return iso;
      }
    }
  };

  function fmt(mins) {
    var h = Math.floor(mins / 60) % 24, m = mins % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  /* ---------- Offering card (dashboard) ---------- */

  PTC.ui.offeringCard = function () {
    var o = PTC.offering.current();
    var card = el('div', { class: 'card' }, [el('h3', { class: 'card__title', text: PTC.tt('ui.offering.title') })]);
    var ids = list();

    if (!o) {
      card.appendChild(el('p', { class: 'section__intro', text: PTC.tt('ui.offering.generic') }));
    } else {
      var dl = el('dl', { class: 'identity__list' });
      function row(k, v) { if (v) { dl.appendChild(el('dt', { text: PTC.tt(k) })); dl.appendChild(el('dd', { text: v })); } }
      row('ui.offering.name', PTC.field(o.title));
      var first = (o.days || [])[0], last = (o.days || [])[(o.days || []).length - 1];
      if (first) row('ui.offering.dates', PTC.offering.formatDate(first.date) + (last && last !== first ? ' – ' + PTC.offering.formatDate(last.date) : ''));
      row('ui.offering.timeZone', o.timeZone || '');
      row('ui.offering.venue', PTC.field(o.venue));
      row('ui.offering.format', PTC.field(o.format));
      row('ui.offering.group', PTC.field(o.group));
      card.appendChild(dl);
      PTC.offering.instructors().forEach(function (p) {
        card.appendChild(el('div', { class: 'person' }, [
          p.photo ? el('img', { class: 'person__photo', src: p.photo, alt: '' }) : el('span', { class: 'person__photo person__photo--empty', 'aria-hidden': 'true' }, [PTC.icon('user')]),
          el('div', null, [
            el('strong', { text: PTC.field(p.name) }),
            PTC.field(p.title) ? el('p', { class: 'note', text: PTC.field(p.title) }) : null,
            PTC.field(p.bio) ? el('p', { class: 'person__bio', text: PTC.field(p.bio) }) : null
          ])
        ]));
      });
    }

    if (ids.length) {
      var sel = el('select', { class: 'select', 'aria-label': PTC.tt('ui.offering.choose') }, [
        el('option', { value: '', text: PTC.tt('ui.offering.none') })
      ].concat(ids.map(function (id) {
        return el('option', { value: id, text: id, selected: o && o.id === id ? 'selected' : null });
      })));
      sel.addEventListener('change', function () { PTC.offering.select(sel.value || null); });
      card.appendChild(el('label', { class: 'field' }, [el('span', { text: PTC.tt('ui.offering.choose') }), sel]));
    } else {
      card.appendChild(el('p', { class: 'note', text: PTC.tt('ui.offering.noneAvailable') }));
    }
    return card;
  };
})();

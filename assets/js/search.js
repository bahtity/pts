/* Search across all course text. Arabic-aware: ignores diacritics and tatweel, and treats alef/hamza
   forms, alef maqsura/yaa and taa marbuta/haa as equal. Latin is case-insensitive. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  var DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/;
  var MAP = {
    'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', /* أ إ آ ٱ → ا */
    'ى': 'ي', /* ى → ي */
    'ة': 'ه', /* ة → ه */
    'ؤ': 'و', /* ؤ → و */
    'ئ': 'ي'  /* ئ → ي */
  };

  /* Returns { text, map } where map[i] is the index in the original string of normalised char i */
  function normalizeWithMap(s) {
    var out = [], map = [];
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (DIACRITICS.test(ch)) continue;
      ch = MAP[ch] || ch.toLowerCase();
      out.push(ch);
      map.push(i);
    }
    return { text: out.join(''), map: map };
  }

  PTC.normalize = function (s) {
    return normalizeWithMap(String(s || '')).text.replace(/\s+/g, ' ').trim();
  };

  var index = null;

  function add(title, body, href, kind) {
    var plainTitle = PTC.plain(title);
    var plainBody = PTC.plain(body || '');
    index.push({
      title: plainTitle, body: plainBody, href: href, kind: kind,
      nTitle: PTC.normalize(plainTitle), nBody: normalizeWithMap(plainBody)
    });
  }

  function textOr(key) {
    return PTC.has(key) ? PTC.t(key) : '';
  }

  /* Index is built on first search from structure + text; providers registered by other views add more */
  var providers = [];
  PTC.searchProvider = function (fn) { providers.push(fn); index = null; };

  function build() {
    index = [];
    PTC.course.modules().forEach(function (x) {
      var m = x.module, key = PTC.course.textKey(m.id);
      var objs = m.objectives.map(function (o) { return textOr(key + '.obj.' + o.n); }).join(' ');
      add(PTC.t(key + '.title'), objs + ' ' + textOr(key + '.prior'), '#/module/' + m.id, 'module');
      m.topics.forEach(function (t) {
        var tk = key + '.t.' + t.id;
        var body = ['lead', 'body', 'example', 'business', 'security', 'mistakes'].map(function (f) { return textOr(tk + '.' + f); }).join(' ');
        add(PTC.t(key + '.topic.' + t.id), body, '#/module/' + m.id + '/' + t.id, 'topic');
      });
    });
    providers.forEach(function (fn) { fn(add); });
  }

  PTC.search = function (q) {
    if (!index) build();
    var nq = PTC.normalize(q);
    if (nq.length < 2) return [];
    var terms = nq.split(' ');
    var results = [];
    index.forEach(function (item) {
      var hay = item.nTitle + ' ' + item.nBody.text;
      if (!terms.every(function (t) { return hay.indexOf(t) >= 0; })) return;
      var score = (item.nTitle.indexOf(nq) >= 0 ? 10 : 0) + terms.filter(function (t) { return item.nTitle.indexOf(t) >= 0; }).length * 3 + (item.kind === 'glossary' ? 2 : 0);
      results.push({ item: item, score: score, snippet: snippet(item, terms[0]) });
    });
    results.sort(function (a, b) { return b.score - a.score; });
    return results.slice(0, 60);
  };

  function snippet(item, term) {
    var pos = item.nBody.text.indexOf(term);
    if (pos < 0) return item.body.slice(0, 160);
    var start = item.nBody.map[pos];
    var end = item.nBody.map[Math.min(pos + term.length, item.nBody.map.length) - 1] + 1;
    var from = Math.max(0, start - 70), to = Math.min(item.body.length, end + 90);
    return { before: (from > 0 ? '…' : '') + item.body.slice(from, start), hit: item.body.slice(start, end), after: item.body.slice(end, to) + (to < item.body.length ? '…' : '') };
  }

  /* ---------- Header search box ---------- */

  PTC.searchBox = function () {
    var input = el('input', {
      type: 'search', class: 'search-box__input', name: 'q', autocomplete: 'off',
      placeholder: PTC.tt('ui.search.placeholder'), 'aria-label': PTC.tt('ui.search.label')
    });
    var form = el('form', { class: 'search-box', role: 'search' }, [
      input,
      el('button', { type: 'submit', class: 'icon-btn', 'aria-label': PTC.tt('ui.search.submit') }, [PTC.icon('search')])
    ]);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      PTC.go('search/' + encodeURIComponent(q));
    });
    PTC.onNavigate(function (r) {
      if (r.name === 'search') input.value = r.args[0] || '';
    });
    return form;
  };

  /* ---------- Results page ---------- */

  PTC.route('search', function (main, args) {
    var q = args[0] || '';
    var page = el('div', { class: 'container' });
    main.appendChild(page);
    page.appendChild(el('header', { class: 'page-head' }, [el('h1', { text: PTC.tt('ui.search.title') })]));

    var input = el('input', { type: 'search', class: 'search-page__input', value: q, 'aria-label': PTC.tt('ui.search.label'), placeholder: PTC.tt('ui.search.placeholder') });
    var form = el('form', { class: 'search-page', role: 'search' }, [
      input, el('button', { type: 'submit', class: 'btn btn--primary' }, [PTC.icon('search'), PTC.tt('ui.search.submit')])
    ]);
    form.addEventListener('submit', function (e) { e.preventDefault(); PTC.go('search/' + encodeURIComponent(input.value.trim())); });
    page.appendChild(form);

    if (q) {
      var results = PTC.search(q);
      page.appendChild(el('p', { class: 'section__intro', 'aria-live': 'polite', text: PTC.tt('ui.search.count', { n: results.length }) }));
      var list = el('ol', { class: 'result-list' });
      results.forEach(function (r) {
        var snip = typeof r.snippet === 'string' ? el('p', { text: r.snippet }) :
          el('p', null, [r.snippet.before, el('mark', { text: r.snippet.hit }), r.snippet.after]);
        list.appendChild(el('li', null, [
          el('a', { href: r.item.href, class: 'result' }, [
            el('span', { class: 'chip', text: PTC.tt('ui.search.kind.' + r.item.kind) }),
            el('span', { class: 'result__title', text: r.item.title }),
            snip
          ])
        ]));
      });
      page.appendChild(list);
    }
    setTimeout(function () { input.focus(); }, 0);
    return PTC.tt('ui.search.title');
  });
})();

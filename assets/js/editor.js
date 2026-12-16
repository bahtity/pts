/* Wording and translation editor (editor.html). Author or instructor only; excluded from participant packages.
   Wording mode while only Arabic exists (side-by-side once an en.js text file is listed).
   Edits: the text file (all sections: ui, content, slides, assessment text, diagram labels, glossary) and the
   Arabic fields of identity and people records. Never edits structure, answers or scoring.
   Saving: (1) "Save to folder" with the File System Access API (Chrome/Edge), writing <file>.bak first;
   (2) download of each changed file (every browser, read-only or hosted contexts); (3) automatic draft in
   browser storage until saved. Files are written in the data format: header line, JSON (2-space), ");". */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;
  var LANG = 'ar';
  var DRAFT_KEY = 'editor.draft.' + LANG;
  var ALLOWED = ['bdi', 'strong', 'em', 'b', 'i', 'br', 'code', 'sub', 'sup', 'abbr', 'span', 'mark', 'p', 'ul', 'ol', 'li', 'h4', 'h5', 'table', 'thead', 'tbody', 'tr', 'th', 'td'];

  /* Arabic-aware normalisation for the filter (same rules as search.js, which the editor does not load) */
  var DIACRITICS = /[ؐ-ًؚ-ٰٟۖ-ۭـ]/g;
  var FOLD = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه', 'ؤ': 'و', 'ئ': 'ي' };
  function norm(s) {
    return String(s || '').replace(DIACRITICS, '').replace(/[أإآٱىةؤئ]/g, function (c) { return FOLD[c]; }).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  var state = {
    files: {},      // path → { header, footer, data, original (JSON string), dirty }
    entries: [],    // { id, file, path: [...], group, label, original }
    edits: {},      // entry id → new value
    current: null,
    filter: 'all',
    query: ''
  };

  /* ---------- Data files ---------- */

  function header(kind, id, lang) {
    return '/*@course-data kind=' + kind + ' id=' + id + ' lang=' + (lang || '-') + ' */ (window.__CD = window.__CD || []).push(';
  }

  function register(path, kind, id, lang) {
    var data = PTC.data(kind, id);
    state.files[path] = { path: path, header: header(kind, id, lang), data: data, original: JSON.stringify(data, null, 2), dirty: false };
  }

  function serialise(f) {
    return f.header + '\n' + JSON.stringify(f.data, null, 2) + '\n);\n';
  }

  /* ---------- Entries ---------- */

  function groupOf(section, key) {
    var m;
    if (section === 'content' || section === 'slides') {
      if ((m = /^(d\d+)\.(m\d+)\./.exec(key))) return m[1] + '-' + m[2];
      if ((m = /^(d\d+)\.(ex\d+)\./.exec(key))) return m[1] + '-' + m[2];
      if ((m = /^(d\d+)\./.exec(key))) return m[1];
      if ((m = /^(cs-\d+|fs-\d+)\./.exec(key))) return m[1];
      return key.split('.')[0];
    }
    if (section === 'assessment') return (m = /^q-(d\d+-m\d+|pre|final)-/.exec(key)) ? 'q ' + m[1] : 'q';
    if (section === 'diagrams') return key.split('.')[0];
    if (section === 'glossary') return 'glossary';
    return section;
  }

  function collectText(path) {
    var f = state.files[path];
    Object.keys(f.data).forEach(function (section) {
      if (section === '_source' || section === 'meta') return;
      var sec = f.data[section];
      if (!sec || typeof sec !== 'object') return;
      Object.keys(sec).forEach(function (key) {
        if (typeof sec[key] !== 'string') return;
        state.entries.push({ id: path + '|' + section + '|' + key, file: path, path: [section, key], group: section + ' · ' + groupOf(section, key), label: key, original: sec[key] });
      });
    });
  }

  /* Arabic fields of bilingual objects ({ en, ar }) in identity and people records */
  function collectFields(path, title) {
    var f = state.files[path];
    (function walk(obj, trail) {
      Object.keys(obj).forEach(function (k) {
        var v = obj[k];
        if (v && typeof v === 'object' && !Array.isArray(v)) {
          if (typeof v[LANG] === 'string' && ('en' in v)) {
            state.entries.push({ id: path + '|' + trail.concat([k, LANG]).join('|'), file: path, path: trail.concat([k, LANG]), group: title, label: trail.concat([k]).join('.'), original: v[LANG] });
          } else walk(v, trail.concat([k]));
        }
      });
    })(f.data, []);
  }

  function getAt(data, p) { return p.reduce(function (o, k) { return o[k]; }, data); }
  function setAt(data, p, value) { var o = p.slice(0, -1).reduce(function (x, k) { return x[k]; }, data); o[p[p.length - 1]] = value; }

  function valueOf(e) { return Object.prototype.hasOwnProperty.call(state.edits, e.id) ? state.edits[e.id] : e.original; }

  function applyEdits() {
    Object.keys(state.files).forEach(function (p) { state.files[p].dirty = false; });
    state.entries.forEach(function (e) {
      var f = state.files[e.file];
      setAt(f.data, e.path, valueOf(e));
    });
    Object.keys(state.files).forEach(function (p) {
      var f = state.files[p];
      f.dirty = JSON.stringify(f.data, null, 2) !== f.original;
    });
  }

  /* ---------- Checks ---------- */

  function placeholders(s) { return (s.match(/\{[a-zA-Z]+\}/g) || []).sort().join(','); }

  function checks(e, value) {
    var out = [];
    if (placeholders(value) !== placeholders(e.original)) out.push(PTC.tt('ui.editor.warnPlaceholders'));
    var tpl = document.createElement('template');
    tpl.innerHTML = value;
    var bad = [];
    Array.prototype.forEach.call(tpl.content.querySelectorAll('*'), function (n) {
      var name = n.nodeName.toLowerCase();
      if (ALLOWED.indexOf(name) < 0 && bad.indexOf(name) < 0) bad.push(name);
    });
    if (bad.length) out.push(PTC.tt('ui.editor.warnTags', { tags: bad.join(', ') }));
    var opens = (value.match(/<bdi>/g) || []).length, closes = (value.match(/<\/bdi>/g) || []).length;
    if (opens !== closes) out.push(PTC.tt('ui.editor.warnBdi'));
    if (/\b[A-Za-z][A-Za-z0-9.\-]{2,}\b/.test(value.replace(/<bdi>[\s\S]*?<\/bdi>/g, '').replace(/<[^>]+>/g, '')) && e.path[0] !== 'glossary' && /[؀-ۿ]/.test(value)) {
      out.push(PTC.tt('ui.editor.warnLatin'));
    }
    if (e.label.slice(-2) === '.b' && e.path[0] === 'slides' && value.split('|').length !== e.original.split('|').length) out.push(PTC.tt('ui.editor.warnBullets'));
    return out;
  }

  function glossaryHits(value) {
    var g = (state.files[textPath()].data.glossary) || {};
    var plain = value.replace(/<[^>]+>/g, '');
    return Object.keys(g).filter(function (k) { return /\.term$/.test(k); }).map(function (k) {
      var term = g[k].replace(/\s*\(.*\)\s*$/, '');
      return term && plain.indexOf(term) >= 0 ? term : null;
    }).filter(Boolean).slice(0, 12);
  }

  function textPath() { return Object.keys(state.files).filter(function (p) { return /content\/text\//.test(p); })[0]; }

  /* ---------- Draft ---------- */

  var draftTimer = null;
  function saveDraft() {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () { PTC.store.set(DRAFT_KEY, state.edits); }, 300);
  }

  /* ---------- Saving ---------- */

  function changedFiles() { applyEdits(); return Object.keys(state.files).filter(function (p) { return state.files[p].dirty; }); }

  function download(path) {
    var blob = new Blob([serialise(state.files[path])], { type: 'text/javascript;charset=utf-8' });
    var a = el('a', { href: URL.createObjectURL(blob), download: path.split('/').pop() });
    document.body.appendChild(a); a.click(); a.remove();
  }

  function writeFile(dir, path, text) {
    var parts = path.split('/');
    var name = parts.pop();
    return parts.reduce(function (p, seg) { return p.then(function (d) { return d.getDirectoryHandle(seg); }); }, Promise.resolve(dir))
      .then(function (d) {
        return d.getFileHandle(name).then(function (h) { return h.getFile().then(function (file) { return file.text(); }); })
          .then(function (old) { return d.getFileHandle(name + '.bak', { create: true }).then(function (b) { return b.createWritable().then(function (w) { return w.write(old).then(function () { return w.close(); }); }); }); })
          .then(function () { return d.getFileHandle(name).then(function (h) { return h.createWritable().then(function (w) { return w.write(text).then(function () { return w.close(); }); }); }); });
      });
  }

  function saveToFolder(status) {
    var files = changedFiles();
    if (!files.length) { status.textContent = PTC.tt('ui.editor.nothing'); return; }
    window.showDirectoryPicker({ mode: 'readwrite' }).then(function (dir) {
      return dir.getFileHandle('index.html').then(function () { return dir; }, function () { throw new Error(PTC.tt('ui.editor.wrongFolder')); });
    }).then(function (dir) {
      return files.reduce(function (p, path) { return p.then(function () { return writeFile(dir, path, serialise(state.files[path])); }); }, Promise.resolve());
    }).then(function () {
      files.forEach(function (p) { state.files[p].original = JSON.stringify(state.files[p].data, null, 2); });
      state.entries.forEach(function (e) { e.original = valueOf(e); });
      state.edits = {};
      PTC.store.remove(DRAFT_KEY);
      status.textContent = PTC.tt('ui.editor.saved', { n: files.length });
      render();
    }, function (err) { status.textContent = PTC.tt('ui.editor.saveFailed') + ' ' + (err && err.message ? err.message : ''); });
  }

  /* ---------- UI ---------- */

  var root, listEl, paneEl, countEl, statusEl;

  function visible() {
    var q = norm(state.query);
    return state.entries.filter(function (e) {
      var v = valueOf(e);
      if (state.filter === 'changed' && v === e.original) return false;
      if (state.filter === 'warnings' && !checks(e, v).length) return false;
      if (!q) return true;
      return norm(e.label + ' ' + v.replace(/<[^>]+>/g, '')).indexOf(q) >= 0;
    });
  }

  function renderList() {
    PTC.clear(listEl);
    var items = visible();
    countEl.textContent = PTC.tt('ui.editor.count', { n: items.length, total: state.entries.length });
    var lastGroup = null;
    items.slice(0, 600).forEach(function (e) {
      if (e.group !== lastGroup) { listEl.appendChild(el('li', { class: 'editor-list__group', text: e.group })); lastGroup = e.group; }
      var v = valueOf(e);
      var li = el('li', { class: 'editor-list__item' + (state.current === e ? ' is-current' : '') + (v !== e.original ? ' is-changed' : '') }, [
        el('button', { type: 'button', on: { click: function () { state.current = e; render(); } } }, [
          el('bdi', { class: 'editor-list__key', dir: 'ltr', text: e.label }),
          el('span', { class: 'editor-list__text', text: v.replace(/<[^>]+>/g, '').slice(0, 90) })
        ])
      ]);
      listEl.appendChild(li);
    });
    if (items.length > 600) listEl.appendChild(el('li', { class: 'note', text: PTC.tt('ui.editor.more', { n: items.length - 600 }) }));
  }

  function renderPane() {
    PTC.clear(paneEl);
    var e = state.current;
    if (!e) { paneEl.appendChild(el('p', { class: 'note', text: PTC.tt('ui.editor.pick') })); return; }
    var area = el('textarea', { class: 'editor-pane__input', dir: 'rtl', rows: '10' });
    area.value = valueOf(e);
    var preview = el('div', { class: 'prose editor-pane__preview', dir: 'rtl' });
    var warns = el('ul', { class: 'editor-pane__warns' });
    var gloss = el('p', { class: 'note' });

    function refresh() {
      var v = area.value;
      PTC.setHtml(preview, v);
      PTC.clear(warns);
      checks(e, v).forEach(function (w) { warns.appendChild(el('li', { text: w })); });
      var hits = glossaryHits(v);
      gloss.textContent = hits.length ? PTC.tt('ui.editor.glossary') + ' ' + hits.join('، ') : '';
    }
    area.addEventListener('input', function () {
      if (area.value === e.original) delete state.edits[e.id]; else state.edits[e.id] = area.value;
      saveDraft();
      refresh();
      renderList();
    });

    function wrapBdi() {
      var s = area.selectionStart, t = area.selectionEnd;
      if (s === t) return;
      area.value = area.value.slice(0, s) + '<bdi>' + area.value.slice(s, t) + '</bdi>' + area.value.slice(t);
      area.dispatchEvent(new Event('input'));
    }

    paneEl.appendChild(el('div', { class: 'editor-pane__head' }, [
      el('bdi', { class: 'editor-pane__key', dir: 'ltr', text: e.file + ' · ' + e.path.join('.') }),
      el('div', { class: 'btn-row' }, [
        el('button', { type: 'button', class: 'btn', on: { click: wrapBdi } }, [PTC.tt('ui.editor.bdi')]),
        el('button', { type: 'button', class: 'btn', on: { click: function () { area.value = e.original; area.dispatchEvent(new Event('input')); } } }, [PTC.icon('restart'), PTC.tt('ui.editor.revert')])
      ])
    ]));
    paneEl.appendChild(el('label', { class: 'editor-pane__label', text: PTC.tt('ui.editor.text') }));
    paneEl.appendChild(area);
    paneEl.appendChild(warns);
    paneEl.appendChild(gloss);
    paneEl.appendChild(el('h3', { text: PTC.tt('ui.editor.preview') }));
    paneEl.appendChild(preview);
    if (area.value !== e.original) {
      paneEl.appendChild(el('h3', { text: PTC.tt('ui.editor.originalTitle') }));
      paneEl.appendChild(el('div', { class: 'prose editor-pane__original', html: e.original }));
    }
    refresh();
  }

  function render() { renderList(); renderPane(); }

  function build() {
    var main = document.getElementById('main');
    main.removeAttribute('aria-busy');
    PTC.clear(main);
    var canFolder = typeof window.showDirectoryPicker === 'function' && window.isSecureContext !== false;
    statusEl = el('p', { class: 'note', 'aria-live': 'polite' });
    var search = el('input', { type: 'search', class: 'search-page__input', placeholder: PTC.tt('ui.editor.search'), 'aria-label': PTC.tt('ui.editor.search') });
    search.addEventListener('input', function () { state.query = search.value; renderList(); });
    var filter = el('select', { class: 'search-page__input', 'aria-label': PTC.tt('ui.editor.filter') }, ['all', 'changed', 'warnings'].map(function (f) {
      return el('option', { value: f, text: PTC.tt('ui.editor.filter.' + f) });
    }));
    filter.addEventListener('change', function () { state.filter = filter.value; renderList(); });

    var saveBtn = el('button', { type: 'button', class: 'btn btn--primary', disabled: canFolder ? null : 'disabled', on: { click: function () { saveToFolder(statusEl); } } }, [PTC.icon('download'), PTC.tt('ui.editor.saveFolder')]);
    var exportBtn = el('button', { type: 'button', class: 'btn', on: { click: function () {
      var files = changedFiles();
      if (!files.length) { statusEl.textContent = PTC.tt('ui.editor.nothing'); return; }
      files.forEach(download);
      statusEl.textContent = PTC.tt('ui.editor.exported', { n: files.length });
    } } }, [PTC.icon('download'), PTC.tt('ui.editor.exportFiles')]);

    countEl = el('p', { class: 'note' });
    listEl = el('ul', { class: 'editor-list' });
    paneEl = el('section', { class: 'card editor-pane' });

    root = el('div', { class: 'editor-wrap' }, [
      el('header', { class: 'editor-head' }, [
        el('h1', { text: PTC.tt('ui.editor.title') }),
        el('p', { class: 'note', text: PTC.tt('ui.editor.mode') }),
        el('div', { class: 'editor-tools' }, [search, filter, saveBtn, exportBtn]),
        canFolder ? null : el('p', { class: 'notice', text: PTC.tt('ui.editor.exportOnly') }),
        statusEl
      ]),
      el('div', { class: 'editor-body' }, [el('div', { class: 'editor-side' }, [countEl, listEl]), paneEl])
    ]);
    main.appendChild(root);
    render();
  }

  function boot() {
    PTC.loadSeq([
      { src: 'content/text/index.js', kind: 'index', id: 'languages' },
      { src: 'data/identity.js', kind: 'identity', id: 'identity' },
      { src: 'data/people/index.js', kind: 'index', id: 'people' }
    ]).then(function () {
      var langs = PTC.data('index', 'languages');
      var entry = langs.languages.filter(function (l) { return l.code === LANG; })[0];
      var list = [{ src: entry.file, kind: 'text', id: LANG }];
      PTC.data('index', 'people').people.forEach(function (slug) { list.push({ src: 'data/people/' + slug + '.js', kind: 'person', id: slug }); });
      return PTC.loadSeq(list).then(function () { return entry; });
    }).then(function (entry) {
      PTC.useText(LANG);
      register(entry.file, 'text', LANG, LANG);
      register('data/identity.js', 'identity', 'identity');
      collectText(entry.file);
      collectFields('data/identity.js', PTC.tt('ui.editor.groupIdentity'));
      PTC.data('index', 'people').people.forEach(function (slug) {
        var p = 'data/people/' + slug + '.js';
        register(p, 'person', slug);
        collectFields(p, PTC.tt('ui.editor.groupPerson', { slug: slug }));
      });
      var draft = PTC.store.get(DRAFT_KEY, null);
      if (draft && Object.keys(draft).length && window.confirm(PTC.tt('ui.editor.restoreDraft', { n: Object.keys(draft).length }))) {
        var ids = {};
        state.entries.forEach(function (e) { ids[e.id] = true; });
        Object.keys(draft).forEach(function (k) { if (ids[k]) state.edits[k] = draft[k]; });
      }
      document.title = PTC.tt('ui.editor.title');
      build();
    }).catch(function (err) {
      var main = document.getElementById('main');
      main.removeAttribute('aria-busy');
      PTC.clear(main).appendChild(el('p', { class: 'notice notice--error', text: 'Editor could not load: ' + (err && err.message ? err.message : '') }));
    });
  }

  boot();
})();

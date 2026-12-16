/* Text lookup and language/direction handling.
   Keys: "ui.*", "identity.*", "slides.*", "assessment.*", "diagrams.*", "glossary.*" read their section;
   any other key (e.g. "d3.m3.title") reads the "content" section. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var SECTIONS = { ui: 1, identity: 1, slides: 1, assessment: 1, diagrams: 1, glossary: 1 };
  var text = null;
  var reported = {};

  PTC.lang = 'ar';
  PTC.dir = 'rtl';

  /* Chooses the language: saved choice if available, else the default */
  PTC.pickLang = function (index) {
    var codes = index.languages.map(function (l) { return l.code; });
    var saved = PTC.store.get('lang', null);
    return codes.indexOf(saved) >= 0 ? saved : index['default'];
  };

  PTC.languages = function () {
    var index = PTC.data('index', 'languages');
    return index ? index.languages : [];
  };

  PTC.useText = function (lang) {
    text = PTC.data('text', lang);
    PTC.lang = lang;
    PTC.dir = text && text.meta && text.meta.dir ? text.meta.dir : 'ltr';
    var root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', PTC.dir);
  };

  function lookup(key) {
    if (!text) return undefined;
    var dot = key.indexOf('.');
    var section = dot > 0 ? key.slice(0, dot) : '';
    if (SECTIONS[section]) return (text[section] || {})[key.slice(dot + 1)];
    return (text.content || {})[key];
  }

  PTC.has = function (key) {
    var v = lookup(key);
    return typeof v === 'string' && v !== '';
  };

  /* Diagram references: course text names a diagram by its code (dg-10, an-04, bare or in <bdi>). Codes are
     not shown on screen (location markers are icons), so a reader could not find "dg-10". The code becomes the
     diagram's title, «…», in <cite data-dg> (a link in the app, plain text in print and PowerPoint). Instructor
     text (".instructor." keys and slide notes) keeps the code after the title, to match the markers. */
  /* The same for cases (cs-05), scenarios (fs-05) and exercises (d1-ex1): the title, a link to its page. */
  var DG_REF = /(?:<bdi>)?\b((?:dg|an)-\d{2}|cs-\d{2}|fs-\d{2}|d\d-ex\d)\b(?:<\/bdi>)?/g;
  var PAGE_ROUTE = { cs: 'case', fs: 'scenario' };
  function diagramRefs(key, v) {
    if (key.indexOf('diagrams.') === 0 || !/(?:dg|an|cs|fs)-\d|d\d-ex\d/.test(v)) return v;
    var defs = PTC.data('structure', 'diagrams') || {};
    var staff = /\.instructor\.|\.notes$/.test(key);
    return v.replace(DG_REF, function (m, id) {
      var kind = id.slice(0, 2), title, attr;
      if (kind === 'dg' || kind === 'an') {
        title = defs[id] ? lookup('diagrams.' + id + '.title') : null;
        attr = 'data-dg="' + id + '"';
      } else {
        title = lookup(id.replace('-ex', '.ex') + '.title');
        attr = 'data-ref="' + (PAGE_ROUTE[kind] || 'exercise') + '/' + id + '"';
      }
      if (typeof title !== 'string' || !title || key.indexOf(id.replace('-ex', '.ex') + '.') === 0) return m;
      var q = PTC.dir === 'rtl' ? ['«', '»'] : ['“', '”'];
      return '<cite ' + attr + '>' + q[0] + title + q[1] + '</cite>' + (staff ? ' (<bdi>' + id + '</bdi>)' : '');
    });
  }
  PTC.diagramRefs = diagramRefs;

  /* Returns course text (may contain allowed inline markup). Params are escaped and substituted
     into {name} placeholders. A missing key is shown visibly and reported once. */
  PTC.t = function (key, params) {
    var v = lookup(key);
    if (typeof v !== 'string' || v === '') {
      if (!reported[key]) {
        reported[key] = true;
        if (window.console) console.warn('[PTC] missing text: ' + key);
      }
      return '⟦' + key + '⟧';
    }
    v = diagramRefs(key, v);
    if (!params) return v;
    return v.replace(/\{(\w+)\}/g, function (m, name) {
      if (!Object.prototype.hasOwnProperty.call(params, name)) return m;
      var p = params[name];
      return p && p.__html ? p.__html : PTC.escapeHtml(p);
    });
  };

  /* Plain-text version (no markup) for attributes and document.title */
  PTC.tt = function (key, params) {
    return PTC.plain(PTC.t(key, params));
  };

  /* Marks a param as trusted markup (for example a <bdi> wrapped ID) */
  PTC.raw = function (html) {
    return { __html: html };
  };

  PTC.bdiHtml = function (s) {
    return '<bdi>' + PTC.escapeHtml(s) + '</bdi>';
  };

  /* Picks a value from a per-language field { ar: …, en: … } */
  PTC.field = function (obj) {
    if (!obj) return '';
    return obj[PTC.lang] || '';
  };
})();

/* Content validation shared by the editor (browser) and tools/check.js (Node).
   Input: { source: 'ar', texts: { ar: {...}, en: {...} }, structure: { course, d1..d5, diagrams, library, assessment } }
   Output: { errors: [ {code, msg} ], warnings: [ {code, msg} ] } */
(function (root) {
  'use strict';

  var SECTIONS = ['meta', 'identity', 'ui', 'content', 'slides', 'assessment', 'diagrams', 'glossary', '_source'];
  var TEXT_SECTIONS = ['identity', 'ui', 'content', 'slides', 'assessment', 'diagrams', 'glossary'];

  /* Short stable hash used for translation staleness (_source map) */
  function hash(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function placeholders(s) {
    var m = String(s).match(/\{\w+\}/g) || [];
    return m.slice().sort().join(',');
  }

  function flatKeys(text) {
    var out = {};
    TEXT_SECTIONS.forEach(function (sec) {
      var o = text[sec] || {};
      Object.keys(o).forEach(function (k) { out[sec + ':' + k] = o[k]; });
    });
    return out;
  }

  function run(input) {
    var errors = [], warnings = [];
    function err(code, msg) { errors.push({ code: code, msg: msg }); }
    function warn(code, msg) { warnings.push({ code: code, msg: msg }); }

    var src = input.source || 'ar';
    var texts = input.texts || {};
    var S = input.structure || {};
    var T = texts[src];
    if (!T) { err('text-missing', 'Source text file missing: ' + src); return { errors: errors, warnings: warnings }; }

    /* ---------- Text file shape ---------- */
    Object.keys(texts).forEach(function (lang) {
      var t = texts[lang];
      var keys = Object.keys(t);
      SECTIONS.forEach(function (s, i) {
        if (keys[i] !== s) err('text-sections', lang + ': sections must be in order ' + SECTIONS.join(', '));
      });
    });

    function has(section, key) {
      var v = (T[section] || {})[key];
      return typeof v === 'string' && v.trim() !== '';
    }
    function need(section, key, where) {
      if (!has(section, key)) err('text-missing', 'Missing ' + section + ' text "' + key + '"' + (where ? ' (' + where + ')' : ''));
    }

    /* ---------- Empty entries ---------- */
    var srcFlat = flatKeys(T);
    Object.keys(srcFlat).forEach(function (k) {
      var v = srcFlat[k];
      if (typeof v !== 'string') err('text-type', 'Non-string text entry ' + k);
      else if (v.trim() === '') err('text-empty', 'Empty text entry ' + k);
    });

    /* ---------- Language parity, placeholders, staleness ---------- */
    Object.keys(texts).forEach(function (lang) {
      if (lang === src) return;
      var tr = flatKeys(texts[lang]);
      var sourceMap = texts[lang]._source || {};
      Object.keys(srcFlat).forEach(function (k) {
        if (!(k in tr) || tr[k] === '') { warn('translation-missing', lang + ': missing ' + k); return; }
        if (placeholders(tr[k]) !== placeholders(srcFlat[k])) err('placeholder-mismatch', lang + ': placeholders differ in ' + k);
        if (sourceMap[k] && sourceMap[k] !== hash(srcFlat[k])) warn('translation-stale', lang + ': out of date ' + k);
      });
      Object.keys(tr).forEach(function (k) {
        if (!(k in srcFlat)) warn('translation-orphan', lang + ': key not in source ' + k);
      });
    });

    /* ---------- Course structure ---------- */
    var course = S.course;
    if (!course) { err('structure-missing', 'course.js missing'); return { errors: errors, warnings: warnings }; }
    /* Bloom levels (revised taxonomy), lowest to highest */
    var BLOOM = ['remember', 'understand', 'apply', 'analyze', 'evaluate', 'create'];
    var notes = [];
    BLOOM.forEach(function (l) { need('ui', 'bloom.' + l, 'Bloom level'); });
    (course.outcomes || []).forEach(function (o) {
      if (BLOOM.indexOf(o.bloom) < 0) err('bloom', 'Course outcome ' + o.n + ': missing or unknown Bloom level "' + (o.bloom || '') + '"');
    });
    var lib = S.library || {};
    var refs = lib.references || {};
    var glossaryOrder = lib.glossaryOrder || [];
    var diagrams = S.diagrams || {};
    var moduleIds = {}, exerciseIds = {}, total = 0;
    var usedKeys = {};
    function use(key) { usedKeys[key] = true; }

    glossaryOrder.forEach(function (g) {
      ['term', 'en', 'def'].forEach(function (f) { need('glossary', g + '.' + f, 'glossary'); });
    });

    course.days.forEach(function (d) {
      var day = S[d.id];
      if (!day) { err('structure-missing', 'Missing structure for ' + d.id); return; }
      need('content', d.id + '.title'); need('content', d.id + '.summary');
      day.modules.forEach(function (m) {
        moduleIds[m.id] = m;
        var k = m.id.replace('-', '.');
        var sum = m.blocks.reduce(function (a, b) { return a + b.min; }, 0);
        total += sum;
        if (sum !== course.sessionMinutes) err('minutes', m.id + ': blocks sum to ' + sum + ', not ' + course.sessionMinutes);
        need('content', k + '.title', m.id);
        (m.slides || []).forEach(function (s) {
          if (s.topic && !m.topics.some(function (t) { return t.id === s.topic; })) err('slide-topic', m.id + ' ' + s.key + ': unknown topic ' + s.topic);
        });
        /* optional activity cards on recommendations */
        m.topics.forEach(function (t) {
          (t.recs || []).forEach(function (r, ri) {
            if (!r.task) return;
            var rk = k + '.t.' + t.id + '.rec.' + (ri + 1);
            ['goal', 'steps', 'example', 'output'].forEach(function (p) { need('content', rk + '.task.' + p, m.id + ' activity'); });
            if (BLOOM.indexOf(r.task.bloom) < 0) err('bloom', rk + ': activity has no valid Bloom level');
            if (['low', 'medium', 'high'].indexOf(r.task.complexity) < 0) err('task', rk + ': complexity must be low, medium or high');
            if (!(r.task.min > 0)) err('task', rk + ': activity needs a duration in minutes');
            if (['individual', 'pair', 'team'].indexOf(r.task.mode) < 0) err('task', rk + ': mode must be individual, pair or team');
          });
        });
        m.objectives.forEach(function (o) {
          need('content', k + '.obj.' + o.n, m.id);
          if (BLOOM.indexOf(o.bloom) < 0) err('bloom', m.id + ' objective ' + o.n + ': missing or unknown Bloom level "' + (o.bloom || '') + '"');
        });
        m.blocks.forEach(function (b) { need('content', k + '.block.' + b.id, m.id); });
        (m.diagrams || []).concat(m.animations || []).forEach(function (dg) {
          if (!diagrams[dg]) err('diagram-missing', m.id + ' references missing diagram ' + dg);
        });
        m.topics.forEach(function (t) {
          need('content', k + '.topic.' + t.id, m.id);
          var tk = k + '.t.' + t.id;
          need('content', tk + '.lead', m.id + ' topic ' + t.id);
          need('content', tk + '.body', m.id + ' topic ' + t.id);
          (t.recs || []).forEach(function (r, i) {
            need('content', tk + '.rec.' + (i + 1), m.id + ' topic ' + t.id);
            if (['mandatory', 'recommended', 'design', 'optional'].indexOf(r.label) < 0) err('rec-label', tk + ' rec ' + (i + 1) + ' has invalid label ' + r.label);
            if (r.label === 'mandatory' && !r.ref) err('rec-ref', tk + ' rec ' + (i + 1) + ' is Mandatory without a requirement ID');
          });
          (t.terms || []).forEach(function (g) {
            if (glossaryOrder.indexOf(g) < 0) err('term-missing', tk + ' uses unknown glossary term ' + g);
          });
          (t.refs || []).forEach(function (r) {
            if (!refs[r]) err('ref-missing', tk + ' cites unknown reference ' + r);
          });
          (t.diagrams || []).forEach(function (dg) {
            if (!diagrams[dg]) err('diagram-missing', tk + ' references missing diagram ' + dg);
          });
          (t.illustrations || []).forEach(function (im) {
            if (!(lib.illustrations || {})[im]) err('illustration-missing', tk + ' references unknown illustration ' + im);
            need('content', 'illus.' + im + '.alt', 'illustration alt text');
          });
        });
        (m.slides || []).forEach(function (s, i) {
          if (s.layout === 'bullets') { need('slides', k + '.' + s.key + '.title', m.id + ' slide ' + (i + 1)); need('slides', k + '.' + s.key + '.b', m.id + ' slide ' + (i + 1)); }
          if (s.diagram && !diagrams[s.diagram]) err('diagram-missing', m.id + ' slide ' + (i + 1) + ' uses missing diagram ' + s.diagram);
          /* Layouts the PowerPoint export draws; any other layout needs bullet text ("b") or it renders empty */
          if (['title', 'objectives', 'agenda', 'bullets', 'diagram', 'summary', 'check'].indexOf(s.layout) < 0 && !has('slides', k + '.' + s.key + '.b')) {
            warn('slide-layout', m.id + ' slide ' + (i + 1) + ': layout "' + s.layout + '" has no bullet text and is not drawn by the PowerPoint export');
          }
        });
      });
      (day.exercises || []).forEach(function (x) {
        exerciseIds[x.id] = x;
        need('content', x.id.replace('-', '.') + '.title', x.id);
        if (!moduleIds[x.module]) err('exercise-module', x.id + ' points to unknown module ' + x.module);
      });
    });
    var expected = course.days.length * course.sessionsPerDay * course.sessionMinutes;
    if (total !== expected) err('minutes-total', 'Course totals ' + total + ' minutes, expected ' + expected);

    /* ---------- Diagrams ---------- */
    Object.keys(diagrams).forEach(function (id) {
      var d = diagrams[id];
      var ns = d.type === 'animation' && d.diagram ? d.diagram : id;
      need('diagrams', id + '.title', 'diagram');
      if (d.type === 'graph' || (d.type === 'animation' && !d.diagram)) {
        (d.nodes || []).forEach(function (n) { need('diagrams', id + '.n.' + n.id, 'diagram node'); });
        (d.groups || []).forEach(function (g) { need('diagrams', id + '.g.' + g.id, 'diagram group'); });
        var nodeIds = (d.nodes || []).map(function (n) { return n.id; });
        (d.edges || []).forEach(function (e) {
          if (nodeIds.indexOf(e.from) < 0 || nodeIds.indexOf(e.to) < 0) err('diagram-edge', id + ': edge ' + e.from + '→' + e.to + ' references a missing node');
          if (e.label) need('diagrams', id + '.e.' + (e.id || e.from + '-' + e.to), 'diagram edge');
        });
      }
      if (d.type === 'animation') {
        if (d.diagram && !diagrams[d.diagram]) err('diagram-missing', id + ' animates missing diagram ' + d.diagram);
        (d.steps || []).forEach(function (s, i) { need('diagrams', id + '.s.' + (i + 1), 'animation step'); });
      }
      if (d.type === 'matrix') {
        need('diagrams', id + '.corner', 'matrix');
        d.rows.forEach(function (r) { need('diagrams', id + '.r.' + r, 'matrix row'); });
        d.cols.forEach(function (c) { need('diagrams', id + '.c.' + c, 'matrix col'); });
        d.rows.forEach(function (r) {
          d.cols.forEach(function (c) {
            if ((d.cells[r] || {})[c] === 'text') need('diagrams', id + '.v.' + r + '.' + c, 'matrix cell');
          });
        });
      }
      if (d.type === 'heatmap') {
        for (var i = 1; i <= (d.size || 5); i++) { need('diagrams', id + '.x.' + i); need('diagrams', id + '.y.' + i); }
        need('diagrams', id + '.xAxis'); need('diagrams', id + '.yAxis');
        (d.points || []).forEach(function (p) { need('diagrams', id + '.p.' + p.id); });
      }
    });

    /* ---------- Cases and scenarios ---------- */
    var cases = lib.cases || {};
    Object.keys(cases).forEach(function (id) {
      var c = cases[id];
      need('content', id + '.title', 'case');
      var dated = (c.refs || []).filter(function (r) { return r.url && r.date; });
      if (!dated.length) err('case-refs', id + ': a real case needs at least one reference with a date');
      (c.sections || []).forEach(function (s) { need('content', id + '.' + s, 'case'); });
    });
    var scenarios = lib.scenarios || {};
    Object.keys(scenarios).forEach(function (id) {
      var s = scenarios[id];
      need('content', id + '.title', 'scenario');
      if (s.label !== 'ui.label.fictional') err('scenario-label', id + ': scenario must carry the FICTIONAL label key ui.label.fictional');
      (s.sections || []).forEach(function (f) { need('content', id + '.' + f, 'scenario'); });
    });

    /* ---------- Assessment ---------- */
    var A = S.assessment || {};
    var items = A.items || {};
    var counts = { pre: { mcq: 0, tf: 0, scenario: 0 }, final: { mcq: 0, tf: 0, scenario: 0 }, check: {} };
    Object.keys(items).forEach(function (qid) {
      var q = items[qid];
      var n = q.type === 'tf' ? 2 : (q.options || 0);
      need('assessment', qid + '.stem', 'question');
      if (q.type !== 'tf') for (var i = 1; i <= n; i++) need('assessment', qid + '.o' + i, 'question option');
      for (var j = 1; j <= n; j++) need('assessment', qid + '.x' + j, 'question explanation');
      if (q.answer === undefined && !q.answerHash) err('answer-missing', qid + ': no answer');
      if (q.answer !== undefined && (q.answer < 1 || q.answer > n)) err('answer-range', qid + ': answer out of range');
      if (!moduleIds[q.module]) err('question-module', qid + ' references unknown module ' + q.module);
      if (!q.competency || course.competencies.indexOf(q.competency) < 0) err('question-competency', qid + ' has invalid competency');
      if (BLOOM.indexOf(q.bloom) < 0) err('bloom', qid + ': missing or unknown Bloom level "' + (q.bloom || '') + '"');
      /* Alignment note: a question that asks for a higher level than its module's objectives reach */
      var qm = moduleIds[q.module];
      if (qm && BLOOM.indexOf(q.bloom) >= 0) {
        var top = qm.objectives.reduce(function (a, o) { return Math.max(a, BLOOM.indexOf(o.bloom)); }, -1);
        if (BLOOM.indexOf(q.bloom) > top) notes.push(qid + ' asks for "' + q.bloom + '"; the objectives of ' + q.module + ' reach "' + (BLOOM[top] || '-') + '"');
      }
      if (q.type === 'scenario') need('assessment', qid + '.scenario', 'scenario item');
      if (/^q-pre-/.test(qid)) counts.pre[q.type] = (counts.pre[q.type] || 0) + 1;
      else if (/^q-final-/.test(qid)) counts.final[q.type] = (counts.final[q.type] || 0) + 1;
      else counts.check[q.module] = (counts.check[q.module] || 0) + 1;
    });
    if (Object.keys(items).length) {
      var bp = course.assessment;
      var preTotal = counts.pre.mcq + counts.pre.tf + (counts.pre.scenario || 0);
      if (preTotal !== bp.preTest.items) err('count-pre', 'Pre-test has ' + preTotal + ' items, expected ' + bp.preTest.items);
      if (counts.pre.mcq !== bp.preTest.mix.mcq || counts.pre.tf !== bp.preTest.mix.tf) err('mix-pre', 'Pre-test mix is ' + JSON.stringify(counts.pre));
      ['mcq', 'tf', 'scenario'].forEach(function (t) {
        if (counts.final[t] !== bp.finalTest.mix[t]) err('mix-final', 'Final test has ' + counts.final[t] + ' ' + t + ' items, expected ' + bp.finalTest.mix[t]);
      });
      bp.moduleChecks.modules.forEach(function (mid) {
        if ((counts.check[mid] || 0) !== bp.moduleChecks.perModule) err('count-check', mid + ' has ' + (counts.check[mid] || 0) + ' module-check items, expected ' + bp.moduleChecks.perModule);
      });
      (A.preTest || []).forEach(function (pid) {
        var p = items[pid];
        if (!p) { err('pre-missing', 'Pre-test lists unknown item ' + pid); return; }
        var f = items[p.maps];
        if (!f) err('pre-map', pid + ' must map to a final-test item');
        else if (f.competency !== p.competency) err('pre-map', pid + ' maps to ' + p.maps + ' with a different competency');
      });
    }

    /* ---------- Source-anchored term bank (library.terms; S04) ----------
       Errors: a record without its glossary entry, an unknown kind, a defined or derived term without sources, a source citing a missing
       reference or with neither a locator nor a scope, an unknown builtFrom id; a term marked in the text
       (<dfn data-term="id">) without a record; a marked term inside a title or a slide (titles also render
       inside navigation links). With input.strictTerms: every glossary entry needs a record.
       Warnings: a marked id with no glossary entry; one local term used for different source terms.
       Review notes (termNotes): coverage, unverified locators, sources citing a superseded edition. */
    var termBank = lib.terms;
    var termNotes = [];
    var refsAll = lib.references || {};
    var KINDS = ['defined', 'derived', 'course'];
    if (!termBank) {
      if (glossaryOrder.length) warn('term-bank-missing', 'No source-anchored term bank (library.terms) for ' + glossaryOrder.length + ' glossary entries (S04)');
    } else {
      Object.keys(termBank).forEach(function (id) {
        var rec = termBank[id];
        var at = 'terms.' + id;
        if (glossaryOrder.indexOf(id) < 0) err('term-record', at + ': no glossary entry with this id');
        if (KINDS.indexOf(rec.kind) < 0) err('term-record', at + ': kind must be one of ' + KINDS.join(', '));
        if (!rec.sourceLang || !rec.sourceTerm) err('term-record', at + ': sourceLang and sourceTerm are required');
        /* a course term is the course's own wording: sources are optional; defined and derived terms need one */
        if (rec.kind !== 'course' && !(rec.sources || []).length) err('term-record', at + ': a ' + rec.kind + ' term needs at least one source');
        var all = (rec.sources || []).map(function (s) { return { s: s, where: 'sources' }; });
        Object.keys(rec.localSources || {}).forEach(function (l) {
          (rec.localSources[l] || []).forEach(function (s) { all.push({ s: s, where: 'localSources.' + l }); });
        });
        all.forEach(function (x) {
          var s = x.s, r = refsAll[s.ref];
          if (!r) { err('term-record', at + '.' + x.where + ': reference ' + s.ref + ' does not exist'); return; }
          if (!s.locator && !s.scope) err('term-record', at + '.' + x.where + ': ' + s.ref + ' needs a locator (clause or section) or a scope');
          if (s.status === 'unverified') termNotes.push(id + ': ' + s.ref + (s.locator ? ' § ' + s.locator + ' is unverified' : ': defining clause not located'));
          if (r.supersededBy) termNotes.push(id + ': cites ' + s.ref + ' (' + (r.version || r.title) + '), superseded by ' + r.supersededBy);
        });
        (rec.builtFrom || []).forEach(function (b) {
          if (glossaryOrder.indexOf(b) < 0) err('term-record', at + '.builtFrom: unknown glossary id ' + b);
        });
        if (rec.kind === 'derived' && !(rec.builtFrom || []).length) warn('term-derived', at + ': a derived term should list builtFrom');
      });
      var withRecord = glossaryOrder.filter(function (g) { return termBank[g]; }).length;
      if (input.strictTerms) glossaryOrder.forEach(function (g) { if (!termBank[g]) err('term-record', 'glossary ' + g + ': no term bank record'); });
      termNotes.unshift('coverage: ' + withRecord + ' of ' + glossaryOrder.length + ' glossary entries have a term bank record');
    }
    Object.keys(texts).forEach(function (lang) {
      var t = texts[lang];
      var G = t.glossary || {};
      ['content', 'slides', 'assessment', 'diagrams'].forEach(function (sec) {
        Object.keys(t[sec] || {}).forEach(function (k) {
          var v = String(t[sec][k]);
          var re = /<dfn\b[^>]*\bdata-term="([^"]*)"[^>]*>/g, m;
          while ((m = re.exec(v))) {
            var id = m[1];
            if (sec === 'slides' || /\.title$/.test(k)) err('term-in-title', lang + ': ' + sec + ' "' + k + '" marks term ' + id + ' in a title or slide');
            if (!G[id + '.term']) warn('term-unknown', lang + ': ' + sec + ' "' + k + '" marks unknown glossary term ' + id);
            else if (termBank && !termBank[id]) err('term-record', lang + ': ' + sec + ' "' + k + '" marks term ' + id + ', which has no term bank record');
          }
        });
      });
      var byLocal = {};
      glossaryOrder.forEach(function (g) {
        var local = G[g + '.term'];
        if (!local) return;
        local = String(local).replace(/<[^>]+>/g, '').trim();
        var srcTerm = ((termBank || {})[g] || {}).sourceTerm || G[g + '.en'] || '';
        (byLocal[local] = byLocal[local] || []).push({ id: g, src: String(srcTerm).toLowerCase() });
      });
      Object.keys(byLocal).forEach(function (local) {
        var list = byLocal[local];
        var distinct = list.map(function (x) { return x.src; }).filter(function (x, i, a) { return a.indexOf(x) === i; });
        if (list.length > 1 && distinct.length > 1) {
          warn('term-homonym', lang + ': local term "' + local + '" is used for ' + list.map(function (x) { return x.id; }).join(', '));
        }
      });
    });

    /* ---------- Diagram references in text (shown as the diagram's title, linked to its figure) ---------- */
    var placed = {};
    Object.keys(S).forEach(function (k) {
      ((S[k] || {}).modules || []).forEach(function (m) {
        [m].concat(m.topics || []).forEach(function (o) { (o.diagrams || []).concat(o.animations || []).forEach(function (d) { placed[d] = true; }); });
      });
    });
    Object.keys(srcFlat).forEach(function (k) {
      var v = srcFlat[k];
      if (typeof v !== 'string' || k.indexOf('diagrams:') === 0) return;
      (v.match(/\b(?:cs-\d{2}|fs-\d{2}|d\d-ex\d)\b/g) || []).forEach(function (id) {
        if (!srcFlat['content:' + id.replace('-ex', '.ex') + '.title']) err('pageref-unknown', k + ' cites ' + id + ', which has no title: the reader would see the bare code');
      });
      (v.match(/\b(?:dg|an)-\d{2}\b/g) || []).forEach(function (id) {
        if (!diagrams[id]) err('dgref-unknown', k + ' cites ' + id + ', which is not in diagrams.js');
        else if (!srcFlat['diagrams:' + id + '.title']) err('dgref-title', k + ' cites ' + id + ', which has no title (diagrams.' + id + '.title): the reader would see nothing');
        else if (!placed[id]) warn('dgref-unplaced', k + ' cites ' + id + ', which is on no unit page: the link has nowhere to go');
      });
    });

    /* A topic's text table that repeats a table diagram of the same topic (the reader sees the content twice):
       two or more shared row/column labels (one label starting with the other) = warning */
    var label = function (s) { return String(s || '').replace(/<[^>]+>/g, '').replace(/\([^)]*\)/g, '').replace(/^[A-Z]\s*[—-]\s*/, '').replace(/\s+/g, ' ').trim(); };
    Object.keys(S).forEach(function (sk) {
      ((S[sk] || {}).modules || []).forEach(function (m) {
        (m.topics || []).forEach(function (t) {
          var prefix = 'content:' + m.id.replace('-', '.') + '.t.' + t.id + '.';
          (t.diagrams || []).filter(function (id) { return diagrams[id] && diagrams[id].type === 'matrix'; }).forEach(function (id) {
            var d = diagrams[id];
            var dl = [srcFlat['diagrams:' + id + '.corner']].concat(d.rows.map(function (r) { return srcFlat['diagrams:' + id + '.r.' + r]; }), d.cols.map(function (c) { return srcFlat['diagrams:' + id + '.c.' + c]; })).map(label).filter(function (x) { return x.length > 2; });
            Object.keys(srcFlat).forEach(function (key) {
              var v = srcFlat[key];
              if (key.indexOf(prefix) !== 0 || typeof v !== 'string' || v.indexOf('<table') < 0) return;
              var tl = (v.match(/<th[^>]*>[\s\S]*?<\/th>|<tr>\s*<td[^>]*>[\s\S]*?<\/td>/g) || []).map(label).filter(function (x) { return x.length > 2; });
              var shared = tl.filter(function (a) { return dl.some(function (b) { return a.indexOf(b) === 0 || b.indexOf(a) === 0; }); });
              if (shared.length >= 2) warn('table-duplicates-diagram', key.replace('content:', '') + ' has a table that repeats ' + id + ' (' + shared.length + ' shared labels): keep one, normally the diagram');
            });
          });
        });
      });
    });

    /* ---------- Compliance-claim heuristic (warning for review) ---------- */
    var claim = /(أصبح|أصبحت|يصبح|تصبح|يجعل|تجعل)\s+\S*\s*(ملتزم|ملتزمة|متوافق|متوافقة)/;
    Object.keys(srcFlat).forEach(function (k) {
      var v = srcFlat[k];
      if (typeof v === 'string' && claim.test(v) && !/لا\s+(يجعل|تجعل|يعني|تعني|يغني)|ليس|ليست|الظن|الاعتقاد|خاطئ/.test(v)) {
        warn('compliance-claim', 'Possible compliance claim, review: ' + k);
      }
    });

    return { errors: errors, warnings: warnings, termNotes: termNotes, notes: notes, hash: hash };
  }

  var api = { run: run, hash: hash, SECTIONS: SECTIONS };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.PTC_VALIDATE = api;
})(typeof window !== 'undefined' ? window : this);

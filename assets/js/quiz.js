/* Questions: rendering, answer checking and feedback. Used by module checks (immediate feedback) and by
   the pre-test and final test (views-assess.js). Answers live only in content/structure/assessment.js.
   Participant packages replace each answer with answerHash = hash("PTC-2026|<qid>|<option>"), so the
   answer is not shipped in readable form but feedback still works. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var el = PTC.el;

  function hash(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  function items() {
    var a = PTC.data('structure', 'assessment') || {};
    return a.items || {};
  }

  PTC.quiz = {
    items: items,
    item: function (qid) { return items()[qid] || null; },

    optionCount: function (q) {
      return q.type === 'tf' ? 2 : q.options;
    },

    isCorrect: function (qid, choice) {
      var q = items()[qid];
      if (!q || !choice) return false;
      if (q.answer !== undefined) return q.answer === choice;
      return q.answerHash === hash('PTC-2026|' + qid + '|' + choice);
    },

    correctChoice: function (qid) {
      var q = items()[qid];
      if (!q) return null;
      for (var i = 1; i <= PTC.quiz.optionCount(q); i++) if (PTC.quiz.isCorrect(qid, i)) return i;
      return null;
    },

    optionText: function (qid, i) {
      var q = items()[qid];
      if (q.type === 'tf') return PTC.t(i === 1 ? 'ui.quiz.true' : 'ui.quiz.false');
      return PTC.t('assessment.' + qid + '.o' + i);
    },

    forModule: function (moduleId) {
      var all = items();
      return Object.keys(all).filter(function (k) {
        return all[k].module === moduleId && !/^q-(pre|final)-/.test(k);
      }).sort();
    },

    hash: hash
  };

  /* One question card.
     opts.mode: 'practice' (check button + immediate feedback) or 'test' (no feedback until reveal())
     opts.n, opts.total: numbering; opts.storeKey: where to persist the practice answer */
  PTC.ui.question = function (qid, opts) {
    opts = opts || {};
    var q = items()[qid];
    if (!q) return null;
    var n = PTC.quiz.optionCount(q);
    var name = 'q-' + qid + '-' + Math.random().toString(36).slice(2, 7);
    var card = el('fieldset', { class: 'question card', 'data-qid': qid });
    var legend = el('legend', { class: 'question__legend' }, [
      opts.n ? el('span', { class: 'chip', text: PTC.tt('ui.quiz.question', { n: opts.n, total: opts.total }) }) : null,
      q.type === 'scenario' ? el('span', { class: 'chip chip--fictional', text: PTC.tt('ui.label.fictional') }) : null,
      PTC.ui.bloomChip ? PTC.ui.bloomChip(q.bloom) : null,
      PTC.loc ? PTC.loc.question(qid) : null
    ]);
    card.appendChild(legend);
    if (q.type === 'scenario' && PTC.has('assessment.' + qid + '.scenario')) {
      card.appendChild(el('div', { class: 'question__scenario prose', html: PTC.t('assessment.' + qid + '.scenario') }));
    }
    card.appendChild(el('div', { class: 'question__stem', html: PTC.t('assessment.' + qid + '.stem') }));

    var list = el('div', { class: 'question__options' + (q.type === 'tf' ? ' question__options--tf' : '') });
    var inputs = [];
    for (var i = 1; i <= n; i++) {
      var input = el('input', { type: 'radio', name: name, value: String(i) });
      inputs.push(input);
      list.appendChild(el('label', { class: 'option' }, [input, el('span', { class: 'option__text', html: PTC.quiz.optionText(qid, i) })]));
    }
    card.appendChild(list);
    var feedback = el('div', { class: 'question__feedback', 'aria-live': 'polite' });

    function choice() {
      for (var k = 0; k < inputs.length; k++) if (inputs[k].checked) return k + 1;
      return null;
    }

    function reveal(c) {
      var good = PTC.quiz.isCorrect(qid, c);
      var right = PTC.quiz.correctChoice(qid);
      PTC.clear(feedback);
      card.classList.toggle('is-correct', !!good);
      card.classList.toggle('is-wrong', !good);
      inputs.forEach(function (inp, k) {
        var lab = inp.parentNode;
        lab.classList.toggle('is-right', k + 1 === right);
        lab.classList.toggle('is-picked-wrong', k + 1 === c && !good);
      });
      feedback.appendChild(el('p', { class: 'question__verdict' }, [
        PTC.icon(good ? 'check' : 'info'),
        c ? PTC.tt(good ? 'ui.quiz.correct' : 'ui.quiz.incorrect') : PTC.tt('ui.quiz.chooseFirst')
      ]));
      if (c && PTC.has('assessment.' + qid + '.x' + c)) feedback.appendChild(el('div', { class: 'prose', html: PTC.t('assessment.' + qid + '.x' + c) }));
      if (c && !good && right && PTC.has('assessment.' + qid + '.x' + right)) {
        feedback.appendChild(el('div', { class: 'prose question__right' }, [
          el('strong', { html: PTC.quiz.optionText(qid, right) + ': ' }),
          el('span', { html: PTC.t('assessment.' + qid + '.x' + right) })
        ]));
      }
      return good;
    }

    /* Back to unanswered: choice, marks and feedback cleared, saved answer removed */
    function resetQuestion() {
      inputs.forEach(function (inp) {
        inp.checked = false;
        inp.parentNode.classList.remove('is-right', 'is-picked-wrong');
      });
      card.classList.remove('is-correct', 'is-wrong');
      PTC.clear(feedback);
      if (opts.storeKey) PTC.store.remove(opts.storeKey);
    }

    if (opts.mode !== 'test') {
      var btn = el('button', { type: 'button', class: 'btn' }, [PTC.icon('check'), PTC.tt('ui.quiz.check')]);
      var retry = el('button', { type: 'button', class: 'btn', hidden: 'hidden' }, [PTC.icon('restart'), PTC.tt('ui.quiz.retry')]);
      btn.addEventListener('click', function () {
        var c = choice();
        if (!c) { PTC.clear(feedback).appendChild(el('p', { class: 'note', text: PTC.tt('ui.quiz.chooseFirst') })); return; }
        var good = reveal(c);
        retry.removeAttribute('hidden');
        if (opts.storeKey) PTC.store.set(opts.storeKey, { choice: c, correct: good, at: new Date().toISOString() });
      });
      retry.addEventListener('click', function () {
        resetQuestion();
        retry.setAttribute('hidden', 'hidden');
        if (inputs[0]) inputs[0].focus();
      });
      card.appendChild(el('div', { class: 'btn-row' }, [btn, retry]));
      if (opts.storeKey) {
        var saved = PTC.store.get(opts.storeKey, null);
        if (saved && saved.choice && inputs[saved.choice - 1]) { inputs[saved.choice - 1].checked = true; reveal(saved.choice); retry.removeAttribute('hidden'); }
      }
      card.reset = function () { resetQuestion(); retry.setAttribute('hidden', 'hidden'); };
    }
    card.appendChild(feedback);

    card.getChoice = choice;
    card.setChoice = function (c) { if (inputs[c - 1]) inputs[c - 1].checked = true; };
    card.reveal = function () { return reveal(choice()); };
    card.lock = function () { inputs.forEach(function (i) { i.disabled = true; }); };
    return card;
  };

  /* Module knowledge check (practice mode, answers remembered per viewer) */
  PTC.ui.moduleCheck = function (moduleId) {
    var ids = PTC.quiz.forModule(moduleId);
    if (!ids.length) return null;
    var cards = ids.map(function (qid, i) {
      return PTC.ui.question(qid, { mode: 'practice', n: i + 1, total: ids.length, storeKey: 'check.' + qid });
    });
    /* clears every answer of this unit's check, after confirmation */
    var resetAll = el('button', { type: 'button', class: 'btn' }, [PTC.icon('restart'), PTC.tt('ui.quiz.resetModule')]);
    resetAll.addEventListener('click', function () {
      if (!window.confirm(PTC.tt('ui.quiz.resetModuleConfirm'))) return;
      cards.forEach(function (c) { if (c.reset) c.reset(); });
    });
    return el('div', { class: 'question-stack' }, cards.concat([el('div', { class: 'btn-row' }, [resetAll])]));
  };
})();

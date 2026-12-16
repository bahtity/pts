/* Browser storage, namespaced PTC-2026:1.0:. Every access is guarded; when storage is unavailable
   (private mode, blocked site data, some file:// setups) values live in memory for the session. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var PREFIX = 'PTC-2026:1.0:';
  var FORMAT = 'PTC-2026-progress';
  var memory = {};
  var ls = null;

  try {
    ls = window.localStorage;
    var probe = PREFIX + '__probe';
    ls.setItem(probe, '1');
    ls.removeItem(probe);
  } catch (e) {
    ls = null;
  }

  function readRaw(key) {
    if (ls) {
      try {
        var v = ls.getItem(PREFIX + key);
        if (v !== null) return v;
      } catch (e) { /* fall through to memory */ }
    }
    return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
  }

  function keys() {
    var out = Object.keys(memory);
    if (ls) {
      try {
        for (var i = 0; i < ls.length; i++) {
          var k = ls.key(i);
          if (k && k.indexOf(PREFIX) === 0) {
            var short = k.slice(PREFIX.length);
            if (out.indexOf(short) < 0 && short !== '__probe') out.push(short);
          }
        }
      } catch (e) { /* ignore */ }
    }
    return out;
  }

  PTC.store = {
    available: !!ls,

    get: function (key, fallback) {
      var raw = readRaw(key);
      if (raw === null) return fallback;
      try { return JSON.parse(raw); } catch (e) { return fallback; }
    },

    set: function (key, value) {
      var raw = JSON.stringify(value);
      memory[key] = raw;
      if (ls) {
        try { ls.setItem(PREFIX + key, raw); } catch (e) { /* quota or blocked: memory copy remains */ }
      }
    },

    remove: function (key) {
      delete memory[key];
      if (ls) {
        try { ls.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
      }
    },

    /* Keys stored by this course (without the prefix) */
    keys: function () { return keys(); },

    /* Snapshot of everything this course stored, for "Export my progress" */
    exportAll: function () {
      var data = {};
      keys().forEach(function (k) { data[k] = PTC.store.get(k); });
      return { format: FORMAT, courseId: 'PTC-2026', version: '1.0', exported: new Date().toISOString(), data: data };
    },

    /* Returns true when the object is a valid export and was applied */
    importAll: function (obj) {
      if (!obj || obj.format !== FORMAT || obj.courseId !== 'PTC-2026' || typeof obj.data !== 'object' || obj.data === null) {
        return false;
      }
      Object.keys(obj.data).forEach(function (k) { PTC.store.set(k, obj.data[k]); });
      return true;
    }
  };

  /* ---------- Learner progress ---------- */

  PTC.progress = {
    doneMap: function () {
      return PTC.store.get('progress.modules', {}) || {};
    },
    isDone: function (moduleId) {
      return !!PTC.progress.doneMap()[moduleId];
    },
    setDone: function (moduleId, done) {
      var map = PTC.progress.doneMap();
      if (done) map[moduleId] = new Date().toISOString();
      else delete map[moduleId];
      PTC.store.set('progress.modules', map);
    },
    count: function (moduleIds) {
      var map = PTC.progress.doneMap();
      return moduleIds.filter(function (id) { return !!map[id]; }).length;
    },
    setLast: function (moduleId) {
      PTC.store.set('progress.last', moduleId);
    },
    last: function () {
      return PTC.store.get('progress.last', null);
    }
  };

  /* ---------- File download / upload (works from file:// and from a server) ---------- */

  PTC.downloadJson = function (filename, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      URL.revokeObjectURL(url);
      a.remove();
    }, 0);
  };

  PTC.pickJsonFile = function (onLoad) {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', function () {
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var obj = null;
        try { obj = JSON.parse(reader.result); } catch (e) { obj = null; }
        onLoad(obj);
      };
      reader.onerror = function () { onLoad(null); };
      reader.readAsText(file);
    });
    input.click();
  };
})();

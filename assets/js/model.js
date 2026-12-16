/* Course model: read-only helpers over the structure files (days, modules, exercises). */
(function () {
  'use strict';

  var PTC = window.PTC;

  function structure() {
    return PTC.data('structure', 'course');
  }

  /* "d3-m3" → "d3.m3" (text key prefix); same for exercises "d1-ex1" → "d1.ex1" */
  function textKey(id) {
    return id.replace('-', '.');
  }

  PTC.course = {
    structure: structure,
    textKey: textKey,

    days: function () {
      return structure().days.map(function (d) {
        return { id: d.id, n: d.n, band: d.band, data: PTC.data('structure', d.id) };
      });
    },

    day: function (id) {
      var days = PTC.course.days();
      for (var i = 0; i < days.length; i++) if (days[i].id === id) return days[i];
      return null;
    },

    /* All modules in course order, each with its day */
    modules: function () {
      var out = [];
      PTC.course.days().forEach(function (d) {
        d.data.modules.forEach(function (m) { out.push({ day: d, module: m }); });
      });
      return out;
    },

    moduleIds: function () {
      return PTC.course.modules().map(function (x) { return x.module.id; });
    },

    module: function (id) {
      var all = PTC.course.modules();
      for (var i = 0; i < all.length; i++) {
        if (all[i].module.id === id) {
          return { day: all[i].day, module: all[i].module, index: i, prev: all[i - 1] || null, next: all[i + 1] || null };
        }
      }
      return null;
    },

    exercise: function (id) {
      var days = PTC.course.days();
      for (var i = 0; i < days.length; i++) {
        var list = days[i].data.exercises || [];
        for (var j = 0; j < list.length; j++) if (list[j].id === id) return list[j];
      }
      return null;
    },

    capstoneSection: function (dayId) {
      var list = structure().capstone.sections;
      for (var i = 0; i < list.length; i++) if (list[i].day === dayId) return list[i];
      return null;
    },

    totalMinutes: function (module) {
      return module.blocks.reduce(function (sum, b) { return sum + b.min; }, 0);
    },

    /* Module title as markup: "d1-m4" → text of "d1.m4.title" */
    moduleTitle: function (id) {
      return PTC.t(textKey(id) + '.title');
    }
  };
})();

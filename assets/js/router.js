/* Hash router: #/, #/day/d1, #/module/d1-m1. Hash routes work from file:// and from any sub-path. */
(function () {
  'use strict';

  var PTC = window.PTC;
  var routes = {};
  var updaters = {};
  var listeners = [];
  var shown = null; // the route currently rendered

  PTC.route = function (name, render) {
    routes[name] = render;
  };

  PTC.route.has = function (name) {
    return !!routes[name];
  };

  /* In-page update: when the new hash points into the page already shown (same view, same first
     argument, e.g. #/module/d1-m1/t2 while d1-m1 is open), the view updates its content instead of
     being rebuilt, so the side pane stays as it is. fn(args) returns false to ask for a full render. */
  PTC.route.update = function (name, fn) {
    updaters[name] = fn;
  };

  PTC.onNavigate = function (fn) {
    listeners.push(fn);
  };

  PTC.parseHash = function () {
    var h = (window.location.hash || '').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { name: parts[0] || 'home', args: parts.slice(1) };
  };

  PTC.go = function (path) {
    window.location.hash = '#/' + path;
  };

  PTC.render = function () {
    var r = PTC.parseHash();
    var view = routes[r.name] || routes.notfound;
    var main = document.getElementById('main');
    if (PTC.panesReset) PTC.panesReset();
    PTC.clear(main);
    main.removeAttribute('aria-busy');
    var title = view(main, r.args);
    shown = r;
    var base = PTC.field(PTC.data('identity', 'identity').shortTitle);
    document.title = title ? title + ' | ' + base : base;
    listeners.forEach(function (fn) { fn(r); });
    window.scrollTo(0, 0);
  };

  function onHashChange() {
    var r = PTC.parseHash();
    var up = updaters[r.name];
    if (up && shown && shown.name === r.name && shown.args[0] === r.args[0] && up(r.args) !== false) {
      shown = r;
      return;
    }
    PTC.render();
  }

  PTC.startRouter = function () {
    window.addEventListener('hashchange', onHashChange);
    PTC.render();
  };
})();

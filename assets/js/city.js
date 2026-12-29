// Walks into a district: zooms the map and shows only that group of projects.
// Without this script every link still jumps to the right place in the list.
(function () {
  var map = document.getElementById('city'), nav = document.querySelector('.jump');
  if (!map || !nav) return;
  var whole = map.getAttribute('viewBox'), all = nav.querySelector('[data-all]');
  var groups = [].slice.call(document.querySelectorAll('.group'));
  var places = [].slice.call(map.querySelectorAll('.place'));
  var still = matchMedia('(prefers-reduced-motion: reduce)'), frame;
  all.hidden = false;

  function zoom(to, now) {
    var from = map.getAttribute('viewBox').split(' ').map(Number), end = to.split(' ').map(Number), start;
    cancelAnimationFrame(frame);
    if (now || still.matches) return map.setAttribute('viewBox', to);
    frame = requestAnimationFrame(function step(now) {
      start = start || now;
      var t = Math.min((now - start) / 600, 1), e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
      map.setAttribute('viewBox', from.map(function (v, i) { return (v + (end[i] - v) * e).toFixed(1); }).join(' '));
      if (t < 1) frame = requestAnimationFrame(step);
    });
  }

  function show(hash, now) {
    var id = decodeURIComponent(hash.replace('#', '')), target = id && document.getElementById(id);
    var group = target && target.closest('.group'), district = group && group.id;
    var area = district && map.querySelector('.district[data-district="' + district + '"]');
    zoom(area ? area.dataset.view : whole, now);
    map.classList.toggle('inside', !!area);
    map.querySelectorAll('[data-district]').forEach(function (el) { el.classList.toggle('open', el.dataset.district === district); });
    // From above, Tab stops at the districts. Inside one, at its buildings.
    places.forEach(function (p) { p.setAttribute('tabindex', area && p.dataset.district === district ? 0 : -1); });
    groups.forEach(function (g) { g.hidden = !!group && g !== group; });
    nav.querySelectorAll('a').forEach(function (a) {
      if (a.hash === '#' + (district || 'city')) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (target && target !== group && group) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'center', behavior: now || still.matches ? 'auto' : 'smooth' });
    }
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('.jump a, .city a');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var hash = a.getAttribute('href');
    if (hash !== location.hash) history.pushState(null, '', hash === '#city' ? location.pathname : hash);
    show(hash);
  });
  addEventListener('popstate', function () { show(location.hash); });
  var nav0 = performance.getEntriesByType('navigation')[0], fresh = !nav0 || nav0.type === 'navigate';
  if (fresh && groups.some(function (g) { return '#' + g.id === location.hash; })) {
    // A shared link to one district: see the whole city first, then fly in.
    show(location.hash, true);
    if (!still.matches) map.setAttribute('viewBox', whole);
    var top = function () { scrollTo({ top: 0, behavior: 'instant' }); };
    top();
    addEventListener('load', function () { requestAnimationFrame(top); setTimeout(function () { show(location.hash); }, 900); });
  } else show(location.hash, true);
})();

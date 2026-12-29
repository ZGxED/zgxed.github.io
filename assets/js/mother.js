// The heart on her letter glows on the night of mid-Sha'ban and on 27 March, and
// the letter names the next one. Dates follow the Umm al-Qura calendar, so the sighting in
// a country can differ by a day. To see it lit on any day, add ?lit to the address.
(function () {
  var spots = document.querySelectorAll('[data-mother]'), next = document.querySelector('[data-next]');
  var hijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric' });
  if (hijri.resolvedOptions().calendar !== 'islamic-umalqura') return;
  function is(date, day) {
    var p = {};
    hijri.formatToParts(date).forEach(function (x) { p[x.type] = +x.value; });
    return p.month === 8 && p.day === day;
  }
  var now = new Date(), hour = now.getHours();
  // A Hijri night comes before its day: from sunset on the 14th until dawn on the 15th.
  var night = (is(now, 14) && hour >= 17) || (is(now, 15) && hour < 6);
  var lit = night || (now.getMonth() === 2 && now.getDate() === 27) || /[?&]lit\b/.test(location.search);
  spots.forEach(function (s) { s.classList.toggle('lit', lit); });
  if (!next) return;
  if (night) next.textContent = 'ملاحظة: الليلة ليلة النصف من شعبان، فلا تنسوها من الدعاء.';
  else {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    for (var i = 0; i < 400 && !(is(d, 14)); i++) d.setDate(d.getDate() + 1);
    next.textContent = 'ملاحظة: ليلة النصف من شعبان القادمة مساء ' + new Intl.DateTimeFormat('ar-EG-u-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d) + ' تقريبًا، بحسب رؤية الهلال. لا تنسوها من الدعاء.';
  }
  next.hidden = false;
})();

// Opening the letter, and mending the heart one ameen at a time. Nothing is
// saved: the heart is broken again for the next visitor, so they pray too.
(function () {
  var root = document.querySelector('.mother');
  if (!root) return;
  var envelope = root.querySelector('.envelope'), heart = root.querySelector('.mend .heart');
  var seams = heart.querySelectorAll('.seams path'), say = root.querySelector('.mend-say'), done = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  envelope.addEventListener('click', function () {
    if (root.classList.contains('opening')) return;
    root.classList.add('opening');
    setTimeout(function () {
      root.classList.remove('sealed', 'opening');
      root.querySelector('h1').focus({ preventScroll: true });
      root.scrollIntoView({ block: 'start' });
    }, still ? 0 : 2300);
  });
  root.querySelectorAll('.ameen').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-pressed') === 'true') return;
      b.setAttribute('aria-pressed', 'true');
      seams[done++].classList.add('gold');
      heart.style.setProperty('--gap', 1 - done / seams.length);
      if (done < seams.length) return;
      heart.classList.add('whole');
      say.innerHTML = 'جزاك الله خيرًا. سيعود القلب مكسورًا لمن يأتي بعدك، ليدعو لها هو أيضًا. <span lang="en" dir="ltr">Thank you. The heart will be broken again for the next visitor, so they can pray for her too.</span>';
    });
  });
})();

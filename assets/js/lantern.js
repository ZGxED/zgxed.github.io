// The lantern glows on the night of mid-Sha'ban and on 27 March, and her page
// names the next one. Dates follow the Umm al-Qura calendar, so the sighting in
// a country can differ by a day. To see it lit on any day, add ?lit to the address.
(function () {
  var spots = document.querySelectorAll('[data-lantern]'), next = document.querySelector('[data-next]');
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
  if (night) next.textContent = 'الليلة ليلة النصف من شعبان.';
  else {
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
    for (var i = 0; i < 400 && !(is(d, 14)); i++) d.setDate(d.getDate() + 1);
    next.textContent = 'ليلة النصف من شعبان القادمة: مساء ' + new Intl.DateTimeFormat('ar-EG-u-ca-gregory', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d) + '، وقد تختلف يومًا بحسب رؤية الهلال.';
  }
  next.hidden = false;
})();

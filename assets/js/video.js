// Loads the YouTube player only when someone presses play.
document.addEventListener('click', function (e) {
  var a = e.target.closest('[data-video]');
  if (!a || e.ctrlKey || e.metaKey) return;
  e.preventDefault();
  var f = document.createElement('iframe');
  f.className = 'media';
  f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.video + '?autoplay=1';
  f.title = a.getAttribute('aria-label').replace('Play video: ', '');
  f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  a.replaceWith(f);
  f.focus();
});

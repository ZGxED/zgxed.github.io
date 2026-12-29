// Email links do nothing on a device without a mail app, so a click also copies the address.
document.querySelectorAll('[data-copy]').forEach(function (el) {
  if (!navigator.clipboard) return;
  var label = el.textContent;
  el.hidden = false;
  el.addEventListener('click', function () {
    navigator.clipboard.writeText(el.dataset.copy).then(function () { el.textContent = el.dataset.done || 'Copied'; }, function () { el.textContent = el.dataset.copy; });
    setTimeout(function () { el.textContent = label; }, 2500);
  });
});

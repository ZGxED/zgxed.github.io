// The poster on the board: "no gain" is empty until you have been refused enough times.
(function () {
  var pin = document.querySelector('.pin.pain');
  if (!pin) return;
  var log = pin.querySelector('.pain-log'), button = pin.querySelector('.pain-try'), tries = 0;
  var no = ['Access denied.', 'Denied again.', 'Still no.', 'This is where most people stop.', 'Denied. But you learned something.', 'So close.'];
  function reset() { tries = 0; pin.classList.add('locked'); pin.classList.remove('won'); pin.style.setProperty('--got', '0%'); log.textContent = '> locked'; button.textContent = 'Log in'; }
  button.hidden = false;
  reset();
  button.addEventListener('click', function () {
    if (tries > no.length) return reset();
    log.textContent = '> ' + (no[tries] || 'Access granted.');
    tries++;
    pin.style.setProperty('--got', Math.round(tries / (no.length + 1) * 100) + '%');
    if (tries > no.length) { pin.classList.add('won'); button.textContent = 'Start over'; return; }
    button.textContent = 'Try again';
    log.classList.remove('shake'); void log.offsetWidth; log.classList.add('shake');
  });
})();

// Copy buttons: any element with data-copy="text to copy".
// data-done sets the label shown for two seconds after copying.
document.addEventListener('click', function (event) {
  var button = event.target.closest('[data-copy]');
  if (!button) return;

  var text = button.getAttribute('data-copy');
  if (!button.hasAttribute('data-label')) {
    button.setAttribute('data-label', button.textContent);
  }

  function done() {
    button.textContent = button.getAttribute('data-done') || 'Copied';
    clearTimeout(button._resetTimer);
    button._resetTimer = setTimeout(function () {
      button.textContent = button.getAttribute('data-label');
    }, 2000);
  }

  function fallback() {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      if (document.execCommand('copy')) done();
    } catch (error) {
      /* nothing else to try */
    }
    document.body.removeChild(area);
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else {
    fallback();
  }
});

// Looping project clips: do not auto-play for people who ask for reduced motion.
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('video[autoplay]').forEach(function (video) {
    video.removeAttribute('autoplay');
    video.pause();
    video.controls = true;
  });
}

// Up and down buttons for a scrolling box: data-scroll="#id" data-dir="1" (down) or "-1" (up).
document.addEventListener('click', function (event) {
  var button = event.target.closest('[data-scroll]');
  if (!button) return;
  var box = document.querySelector(button.getAttribute('data-scroll'));
  if (!box) return;
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.scrollBy({ top: Number(button.getAttribute('data-dir')) * box.clientHeight * 0.8, behavior: calm ? 'auto' : 'smooth' });
});

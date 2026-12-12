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

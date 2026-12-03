(function () {
  var b = document.querySelector('.oq-bar');
  if (!b) { return; }
  var until = Date.parse(b.getAttribute('data-until') || '');
  if (until && Date.now() > until) { b.hidden = true; return; }
  var key = 'wtm-oq-bar-closed';
  try { if (window.localStorage && localStorage.getItem(key)) { b.hidden = true; return; } } catch (e) {}
  var x = b.querySelector('.oq-bar-x');
  if (x) {
    x.addEventListener('click', function () {
      var next = document.querySelector('header.masthead a');
      b.hidden = true;
      try { localStorage.setItem(key, '1'); } catch (e) {}
      if (next) { next.focus(); }
    });
  }
})();

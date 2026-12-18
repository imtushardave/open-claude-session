// Only two link shapes are ever opened; anything else in the fragment is ignored.
(function () {
  var p = new URLSearchParams(location.hash.slice(1));
  var local = p.get('l') || '';
  var remote = p.get('r') || '';
  var okLocal = /^local_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(local);
  var okRemote = /^session_[A-Za-z0-9]{10,64}$/.test(remote);
  var app = document.getElementById('app');
  var web = document.getElementById('web');
  var msg = document.getElementById('msg');
  var title = document.getElementById('title');
  var appUrl = okLocal ? 'claude://code/continue?session=' + local : '';
  var webUrl = okRemote ? 'https://claude.ai/code/' + remote : '';
  if (!appUrl && !webUrl) { title.textContent = 'This link is not valid.'; msg.hidden = true; return; }
  if (webUrl) { web.href = webUrl; web.hidden = false; }
  var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (mobile && webUrl) { location.replace(webUrl); return; }
  if (!appUrl) { title.textContent = 'Open your Claude session'; msg.hidden = true; return; }

  app.href = appUrl;
  app.hidden = false;
  app.focus();
  // Chromium browsers open an app link only after a click or key press on the page.
  var open = function () { location.href = appUrl; };
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#web')) return;
    e.preventDefault();
    open();
  });
  open();
})();

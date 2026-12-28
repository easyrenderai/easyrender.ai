/**
 * "Connect with Easy Render" opens in a tab of its own. Each time the merchant comes back to this one, load the
 * page again until it shows the connected shop.
 */
(() => {
  var KEY = 'easyrender3dConnecting';

  function reloadOnReturn(page) {
    window.addEventListener(
      'focus',
      () => {
        if (sessionStorage.getItem(KEY)) window.location.assign(page);
      },
      { once: true },
    );
  }

  document.addEventListener('submit', (event) => {
    if (!event.target.classList.contains('easyrender-connect')) return;
    sessionStorage.setItem(KEY, event.target.action);
    reloadOnReturn(event.target.action);
  });

  // Someone who goes to the key field instead must not lose it when they come back with a key.
  document.addEventListener('focusin', (event) => {
    if (event.target.id === 'EASYRENDER3D_API_KEY') sessionStorage.removeItem(KEY);
  });

  document.addEventListener('DOMContentLoaded', () => {
    var page = sessionStorage.getItem(KEY);
    if (!page) return;
    if (document.getElementById('easyrender-run')) sessionStorage.removeItem(KEY);
    else reloadOnReturn(page);
  });
})();

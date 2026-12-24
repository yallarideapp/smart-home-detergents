// Runs before the page is drawn. The opening screen shows once per visit and only on the home
// page, so a product link from WhatsApp goes straight to its product.
try {
  var path = location.pathname.replace(/^\/en(?=\/|$)/, '');
  var home = location.protocol === 'file:' || document.documentElement.hasAttribute('data-demo') ? /^(#\/?)?$/.test(location.hash) : path === '/' || path === '';
  if (!home || location.hash.indexOf('#/') === 0 && location.hash.length > 2 || sessionStorage.getItem('smartshop:splash')) document.documentElement.classList.add('no-splash');
} catch (e) { /* storage blocked: the screen shows and leaves by itself */ }

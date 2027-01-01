/* ==========================================================================
   analytics-events.js — GA4 events for tool use. Standalone on purpose: *.js is
   cached as immutable (see _headers), so this ships under its own URL instead
   of editing modules visitors already have cached. Sends no user content.
   ========================================================================== */
(function () {
  function send(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }

  var clicks = {
    copyJson: ['schema_copy', { format: 'code' }],
    copyScript: ['schema_copy', { format: 'script_tag' }],
    downloadJson: ['schema_download']
  };

  document.addEventListener('click', function (e) {
    var node = e.target.closest ? e.target.closest('button, a') : null;
    if (!node) return;
    if (clicks[node.id]) send(clicks[node.id][0], clicks[node.id][1]);
    if (node.hasAttribute('data-tool-cta')) send('blog_tool_click', { tool: node.getAttribute('href') });
  });

  // Homepage quick generator: count the first keystroke of a page view.
  var started = false;
  document.addEventListener('input', function (e) {
    if (started || !e.target.closest || !e.target.closest('#quickForm')) return;
    started = true;
    send('home_generator_start');
  });

  // Validator: count once per page view, when the visitor enters their own
  // markup (the prefilled sample and the "sample" button don't fire "input").
  var validated = false;
  document.addEventListener('input', function (e) {
    if (validated || e.target.id !== 'vInput' || !e.target.value.trim()) return;
    validated = true;
    send('schema_validate');
  });
})();

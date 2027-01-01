// The page a shop shows inside its own product page: one 3D model that turns, and nothing else. It
// is written by hand instead of being a React page because it loads inside other people's sites: no
// cookies, no analytics, no fonts, and one script. The background is the shop's own.

const ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => ENTITIES[char]);

const EMBED_SCRIPT_PATH = '/embed/model-viewer.js';

const page = (locale: string, title: string, body: string) => `<!doctype html>
<html lang="${escapeHtml(locale)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${escapeHtml(title)}</title>
<style>
html, body { margin: 0; height: 100%; background: transparent; }
model-viewer { display: block; width: 100%; height: 100%; background: transparent; }
p { display: grid; place-content: center; box-sizing: border-box; height: 100%; margin: 0; padding: 1rem;
  text-align: center; font: 14px/1.5 system-ui, sans-serif; }
p[hidden] { display: none; }
</style>
</head>
<body>
${body}
</body>
</html>
`;

export function embedPage(input: {
  locale: string;
  name: string;
  src: string;
  errorText: string;
  noWebglText: string;
}): string {
  // The wheel scrolls the shop's page until the shopper has clicked the model, as in our own viewer.
  return page(
    input.locale,
    input.name,
    `<model-viewer src="${escapeHtml(input.src)}" alt="${escapeHtml(input.name)}" camera-controls auto-rotate auto-rotate-delay="0" interaction-prompt="none" touch-action="pan-y" shadow-intensity="1" shadow-softness="1"></model-viewer>
<p role="alert" data-no-webgl="${escapeHtml(input.noWebglText)}" hidden>${escapeHtml(input.errorText)}</p>
<script>
(function () {
  var viewer = document.querySelector('model-viewer');
  var message = document.querySelector('p');
  var armed = false;
  window.easyrenderFailed = function () {
    viewer.remove();
    message.hidden = false;
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) viewer.removeAttribute('auto-rotate');
  viewer.addEventListener('error', window.easyrenderFailed);
  // Without WebGL the element draws nothing and reports no error.
  if (!document.createElement('canvas').getContext('webgl2')) {
    message.textContent = message.dataset.noWebgl;
    window.easyrenderFailed();
  }
  viewer.addEventListener('pointerdown', function () { armed = true; });
  document.addEventListener('pointerleave', function () { armed = false; });
  document.addEventListener('wheel', function (event) {
    if (!armed && !event.ctrlKey && !event.metaKey) event.stopPropagation();
  }, { capture: true, passive: true });
})();
</script>
<script type="module" src="${EMBED_SCRIPT_PATH}" onerror="easyrenderFailed()"></script>`,
  );
}

export const embedMessagePage = (locale: string, text: string): string =>
  page(locale, text, `<p>${escapeHtml(text)}</p>`);

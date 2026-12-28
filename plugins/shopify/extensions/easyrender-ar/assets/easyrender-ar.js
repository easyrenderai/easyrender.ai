/* "View in 3D": opens the model inside the product page, and closes it again. The frame is only
 * created on the click, so the page loads nothing extra before it. One listener on the document,
 * because shops redraw this part of the page when the shopper changes an option. */
document.addEventListener('click', (event) => {
  const button = event.target instanceof Element && event.target.closest('[data-easyrender-embed]');
  if (!button) return;
  event.preventDefault();
  const open = button.parentElement.querySelector('.easyrender-ar__viewer');
  button.setAttribute('aria-expanded', String(!open));
  if (open) {
    open.remove();
    return;
  }
  const frame = document.createElement('iframe');
  frame.className = 'easyrender-ar__viewer';
  frame.title = button.textContent.trim();
  frame.src = button.dataset.easyrenderEmbed;
  button.parentElement.prepend(frame);
});

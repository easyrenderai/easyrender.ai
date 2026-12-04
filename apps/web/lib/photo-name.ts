// A name for a new render, taken from the photo's file name: "oak-side-table.jpg" becomes "oak side
// table". Camera and paste defaults ("IMG_4021.jpg", "image.png", "Screenshot 2026-12-02 at 10.12.44")
// say nothing about the product, so they give no name and the render keeps its blank title.
const GENERIC =
  /^(img|dsc|dscn|dscf|pxl|mvimg|image|photo|picture|screenshot|screen shot|capture|untitled|download)\b/i;
const LEFTOVER = /^(?:[\d\s.:()@-]|\bat\b|am|pm)*$/i;

export function nameFromPhoto(fileName: string): string | null {
  const base = fileName
    .replace(/\.[a-z0-9]{2,5}$/i, '')
    .replace(/[_\s]+/g, ' ')
    .replace(/-+/g, ' ')
    .trim();
  if (!base || /^[\d\s().]+$/.test(base)) return null;
  if (GENERIC.test(base) && LEFTOVER.test(base.replace(GENERIC, '').trim())) return null;
  return base.slice(0, 120);
}

const MAX_WORDS = 6;

// What a render is called when it has no name of its own: the first words of its prompt, up to the
// first comma or full stop, so a prompt that is a whole paragraph stays on one line. A name the
// owner set (or the photo's file name) is always used as it is.
export function renderTitle({ name, prompt }: { name: string | null; prompt: string | null }) {
  const named = name?.trim();
  if (named) return named;
  const text = prompt?.trim();
  if (!text) return '';
  const clause = text.split(/[,.;:\n]/)[0] ?? '';
  const words = (clause.trim() || text).split(/\s+/);
  const head = words.slice(0, MAX_WORDS).join(' ');
  return head;
}

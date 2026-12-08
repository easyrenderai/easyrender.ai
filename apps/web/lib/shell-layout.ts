// Panel props use pixels; react-resizable-panels persists percentages of the group width.
export const SHELL_LEFT = { initial: 288, min: 220, max: 480 };
export const SHELL_MAIN_MIN = 360;

export function readShellLayout(raw: string | null, width: number) {
  if (!raw || !Number.isFinite(width) || width <= 0) return null;
  try {
    const layout: unknown = JSON.parse(raw);
    if (!layout || typeof layout !== 'object' || Array.isArray(layout)) return null;
    if (Object.keys(layout).length !== 2 || !('left' in layout) || !('main' in layout)) return null;
    const { left, main } = layout;
    if (
      typeof left !== 'number' ||
      typeof main !== 'number' ||
      !Number.isFinite(left) ||
      !Number.isFinite(main) ||
      left < 0 ||
      main <= 0 ||
      Math.abs(left + main - 100) > 0.01
    )
      return null;
    const pixels = (left * width) / 100;
    // Keep an intentional collapse, but never restore a partly hidden, inert drawer.
    if (left !== 0 && (pixels < SHELL_LEFT.min || pixels > SHELL_LEFT.max)) return null;
    if ((main * width) / 100 < SHELL_MAIN_MIN) return null;
    return { left, main };
  } catch {
    return null;
  }
}

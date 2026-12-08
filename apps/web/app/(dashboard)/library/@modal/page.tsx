// Soft navigation to /library must clear the intercepted render, too. default.tsx only handles
// an unmatched slot on a hard load; otherwise Next retains the previous active modal route.
export default function NoRenderModal() {
  return null;
}

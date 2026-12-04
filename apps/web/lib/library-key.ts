// The Library keeps its list in the browser, seeded from the server. A render opened in its dialog
// can be renamed, built or deleted there, and the server then answers with a different list: the
// page is keyed on what that list holds, so it starts again from the new answer. Uploads in flight
// are not on the server yet and are not part of the key.
export function libraryKey(
  filter: string | undefined,
  renders: readonly { id: string; name: string | null; status: string }[],
): string {
  let hash = 5381;
  for (const render of renders) {
    const line = `${render.id}|${render.name ?? ''}|${render.status}\n`;
    for (let index = 0; index < line.length; index += 1) {
      hash = ((hash << 5) + hash + line.charCodeAt(index)) | 0;
    }
  }
  return `${filter ?? ''}:${renders.length}:${(hash >>> 0).toString(36)}`;
}

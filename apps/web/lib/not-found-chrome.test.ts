import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';

// The root 404 draws the site header and footer itself, because the root layout has none. A route
// group whose layout already draws a frame needs its own not-found without one: otherwise a missing
// page in that group answers with the root 404 inside the group's frame, two headers and two
// footers (a missing /r/{id} did exactly that).
const APP = join(__dirname, '..', 'app');
const CHROME = /<(SiteChrome|AppFrame|AppShell)\b/;

const FRAMED_GROUPS = ['(render)', '(marketing)/[lang]'];

for (const group of FRAMED_GROUPS) {
  it(`${group} answers a missing page inside its own frame, with no second header`, () => {
    expect(readFileSync(join(APP, group, 'layout.tsx'), 'utf8')).toMatch(CHROME);
    const notFound = join(APP, group, 'not-found.tsx');
    expect(existsSync(notFound), `${group}/not-found.tsx is missing`).toBe(true);
    expect(readFileSync(notFound, 'utf8')).not.toMatch(CHROME);
  });
}

it('the root 404 keeps its own frame for a path that matches no page', () => {
  expect(readFileSync(join(APP, 'not-found.tsx'), 'utf8')).toMatch(/<SiteChrome\b/);
});

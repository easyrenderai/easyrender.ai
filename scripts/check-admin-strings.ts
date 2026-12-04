// Fails when the admin carries user-visible text that is not in the message files. Every admin
// string lives in apps/web/messages/{en,es,de,fr,it,pt}.json and is read for the active language,
// so a hard-coded sentence stays English for everyone. It reads the admin source with the
// TypeScript parser and flags: text between JSX tags, string values of text-bearing attributes
// (aria-label, title, placeholder, alt, label), a string literal in metadata `title` and
// `description`, and any import of a message file (the admin reads the active locale through
// next-intl, never one language's file). The count of findings has no allowlist: fix the string.
// Usage: bun run check:admin-strings
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

const ROOT = new URL('..', import.meta.url).pathname;
const WEB = join(ROOT, 'apps/web');
const SKIP_DIRS = new Set(['node_modules', '.next', 'generated']);

// Where the admin lives: its pages, its components and the one control shared with a page of it.
const ADMIN_ROOTS = [
  'app/(admin)',
  'components/admin-analytics',
  'components/admin-gifts',
  'components/admin-shell',
  'components/admin-verification.tsx',
  'components/first-model-controls.tsx',
];

const TEXT_ATTRIBUTES = new Set(['aria-label', 'title', 'placeholder', 'alt', 'label']);
const METADATA_KEYS = new Set(['title', 'description']);
// Two letters in a row is text; a bare symbol, a number or a punctuation mark is not.
const HAS_WORDS = /\p{L}{2,}/u;
// International abbreviations that read the same in every language.
const NEUTRAL = /\b(?:UTC|USD|EUR|GLB|USDZ|API|MCP)\b/g;
const isText = (value: string) => HAS_WORDS.test(value.replace(NEUTRAL, ''));

type Finding = { line: number; text: string; kind: string };

function lineOf(source: ts.SourceFile, node: ts.Node): number {
  return source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
}

export function findHardCodedText(file: string, code: string): Finding[] {
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: Finding[] = [];
  const add = (node: ts.Node, text: string, kind: string) =>
    found.push({ line: lineOf(source, node), text: text.trim().slice(0, 60), kind });

  const visit = (node: ts.Node) => {
    if (ts.isJsxText(node) && isText(node.text)) add(node, node.text, 'JSX text');
    if (
      ts.isJsxAttribute(node) &&
      TEXT_ATTRIBUTES.has(node.name.getText(source)) &&
      node.initializer
    ) {
      const value = ts.isStringLiteral(node.initializer)
        ? node.initializer
        : ts.isJsxExpression(node.initializer) &&
            node.initializer.expression &&
            (ts.isStringLiteral(node.initializer.expression) ||
              ts.isNoSubstitutionTemplateLiteral(node.initializer.expression))
          ? node.initializer.expression
          : null;
      if (value && isText(value.text)) {
        add(node, value.text, `${node.name.getText(source)} attribute`);
      }
    }
    if (
      ts.isPropertyAssignment(node) &&
      ts.isIdentifier(node.name) &&
      METADATA_KEYS.has(node.name.text) &&
      (ts.isStringLiteral(node.initializer) ||
        ts.isNoSubstitutionTemplateLiteral(node.initializer)) &&
      isText(node.initializer.text) &&
      isMetadata(node)
    ) {
      add(node, node.initializer.text, `metadata ${node.name.text}`);
    }
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      /(?:^|\/)messages\/[a-z]{2}\.json$/.test(node.moduleSpecifier.text) &&
      !node.importClause?.isTypeOnly
    ) {
      add(node, node.moduleSpecifier.text, 'message file import');
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

// A `title:` or `description:` is page metadata when it sits inside an object typed Metadata or
// returned by generateMetadata; elsewhere (a chart series, a table column) it is plain data.
function isMetadata(node: ts.Node): boolean {
  for (let current: ts.Node | undefined = node.parent; current; current = current.parent) {
    if (ts.isVariableDeclaration(current) && current.name.getText() === 'metadata') return true;
    if (ts.isFunctionDeclaration(current) && current.name?.text === 'generateMetadata') return true;
  }
  return false;
}

function* walk(path: string): Generator<string> {
  const stat = statSync(path, { throwIfNoEntry: false });
  if (!stat) return;
  if (stat.isFile()) {
    if (/\.tsx?$/.test(path) && !/\.test\.tsx?$/.test(path)) yield path;
    return;
  }
  for (const name of readdirSync(path)) {
    if (!SKIP_DIRS.has(name)) yield* walk(join(path, name));
  }
}

if (import.meta.main) {
  const failures: string[] = [];
  for (const root of ADMIN_ROOTS) {
    for (const file of walk(join(WEB, root))) {
      for (const finding of findHardCodedText(file, readFileSync(file, 'utf8'))) {
        failures.push(
          `${relative(ROOT, file)}:${finding.line} ${finding.kind}: "${finding.text}". Move it to apps/web/messages (all six languages).`,
        );
      }
    }
  }
  if (failures.length > 0) {
    console.error(failures.join('\n'));
    process.exit(1);
  }
  console.log('admin strings: ok');
}

import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { type DomMismatch, guardDomMutations, isPageTranslated } from './dom-mutation-guard';

// The two DOM calls with the browser's rules: the node (or the reference) must be a child.
class FakeNode {
  parentNode: FakeNode | null = null;
  childNodes: FakeNode[] = [];
  constructor(readonly nodeName: string) {}

  removeChild(child: FakeNode) {
    const index = this.childNodes.indexOf(child);
    if (index === -1) throw new DOMException('The node is not a child', 'NotFoundError');
    this.childNodes.splice(index, 1);
    child.parentNode = null;
    return child;
  }

  insertBefore(node: FakeNode, reference: FakeNode | null) {
    const index = reference ? this.childNodes.indexOf(reference) : this.childNodes.length;
    if (index === -1) throw new DOMException('The node is not a child', 'NotFoundError');
    node.parentNode?.removeChild(node);
    this.childNodes.splice(index, 0, node);
    node.parentNode = this;
    return node;
  }
}

const names = (node: FakeNode) => node.childNodes.map((child) => child.nodeName);

// A button React rendered as an icon and a bare label, then translated: the label's text node is
// replaced by the translator's <font>, while React still holds the original text node.
function translatedButton() {
  const button = new FakeNode('BUTTON');
  const icon = new FakeNode('svg');
  const label = new FakeNode('#text');
  button.insertBefore(icon, null);
  button.insertBefore(label, null);
  button.insertBefore(new FakeNode('FONT'), label);
  button.removeChild(label);
  return { button, icon, label };
}

describe('without the guard', () => {
  it('throws when React swaps the icon of a translated button (the production NotFoundError)', () => {
    const { button, icon, label } = translatedButton();
    button.removeChild(icon);
    expect(() => button.insertBefore(new FakeNode('svg'), label)).toThrow(/not a child/);
    expect(() => button.removeChild(label)).toThrow(/not a child/);
  });
});

describe('guardDomMutations', () => {
  const reports: DomMismatch[] = [];

  beforeAll(() => {
    guardDomMutations(FakeNode.prototype as unknown as Node, (mismatch) => reports.push(mismatch));
  });
  beforeEach(() => {
    reports.length = 0;
  });

  it('keeps the new icon when its reference label was replaced, and reports node names only', () => {
    const { button, icon, label } = translatedButton();
    button.removeChild(icon);
    const spinner = new FakeNode('svg');
    expect(button.insertBefore(spinner, label)).toBe(spinner);
    expect(names(button)).toEqual(['FONT', 'svg']);
    expect(reports).toEqual([{ operation: 'insertBefore', parent: 'BUTTON', node: '#text' }]);
  });

  it('leaves the page as it is when React removes a node the translator already removed', () => {
    const { button, label } = translatedButton();
    expect(button.removeChild(label)).toBe(label);
    expect(names(button)).toEqual(['svg', 'FONT']);
    expect(reports).toEqual([{ operation: 'removeChild', parent: 'BUTTON', node: '#text' }]);
  });

  it('changes nothing for ordinary updates', () => {
    const list = new FakeNode('UL');
    const first = list.insertBefore(new FakeNode('LI'), null);
    list.insertBefore(new FakeNode('P'), first);
    list.removeChild(first);
    expect(names(list)).toEqual(['P']);
    expect(reports).toEqual([]);
  });

  it('installs once, so a second call does not wrap the calls again', () => {
    const extra: DomMismatch[] = [];
    guardDomMutations(FakeNode.prototype as unknown as Node, (mismatch) => extra.push(mismatch));
    const { button, label } = translatedButton();
    button.removeChild(label);
    expect(reports).toHaveLength(1);
    expect(extra).toEqual([]);
  });
});

it('recognises the page Chrome Translate has rewritten', () => {
  const root = (...classes: string[]) =>
    ({ classList: { contains: (name: string) => classes.includes(name) } }) as unknown as Element;
  expect(isPageTranslated(root('translated-ltr'))).toBe(true);
  expect(isPageTranslated(root('translated-rtl'))).toBe(true);
  expect(isPageTranslated(root('dark'))).toBe(false);
});

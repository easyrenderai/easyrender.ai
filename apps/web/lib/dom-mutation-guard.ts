// Browser translation (Chrome and Android Chrome's Translate, the most common case) swaps the page's
// text nodes for its own <font> elements. React still holds the original nodes, so its next update
// that removes one, or inserts a sibling before one, calls removeChild or insertBefore with a node
// that is no longer a child. The browser throws NotFoundError, and the whole route falls to its
// error page (facebook/react#11538). Any other script that moves React's nodes does the same.
//
// The guard turns that one DOM call into a recovery: a node that is already gone is not removed
// again, and a node whose reference sibling is gone is appended to the same parent instead. The
// page stays usable (a translated label can keep its old wording until the next navigation), and
// `report` gets the node names, never their text, so the cause can still be told apart.

export type DomMismatch = {
  operation: 'removeChild' | 'insertBefore';
  /** Node name of the parent React called, such as `BUTTON`. */
  parent: string;
  /** Node name of the node that was not a child, such as `#text`. */
  node: string;
};

type Mutable = Pick<Node, 'removeChild' | 'insertBefore'>;

const GUARDED = Symbol.for('easyrender.domMutationGuard');

/** Installs the guard on `proto` (the browser's `Node.prototype`) once. */
export function guardDomMutations(proto: Mutable, report: (mismatch: DomMismatch) => void) {
  const target = proto as Mutable & { [GUARDED]?: true };
  if (target[GUARDED]) return;
  target[GUARDED] = true;
  const removeChild = proto.removeChild;
  const insertBefore = proto.insertBefore;

  proto.removeChild = function guardedRemoveChild<T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) {
      report({ operation: 'removeChild', parent: this.nodeName, node: child.nodeName });
      return child;
    }
    return removeChild.call(this, child) as T;
  };

  proto.insertBefore = function guardedInsertBefore<T extends Node>(
    this: Node,
    node: T,
    reference: Node | null,
  ): T {
    if (reference && reference.parentNode !== this) {
      report({ operation: 'insertBefore', parent: this.nodeName, node: reference.nodeName });
      return insertBefore.call(this, node, null) as T;
    }
    return insertBefore.call(this, node, reference) as T;
  };
}

/** Whether Chrome's Translate has rewritten this page: it marks the root element while it does. */
export function isPageTranslated(root: Element): boolean {
  return root.classList.contains('translated-ltr') || root.classList.contains('translated-rtl');
}

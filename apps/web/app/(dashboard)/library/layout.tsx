import type { ReactNode } from 'react';

// `modal` is the dialog a Library tile opens over the list (an intercepting route); it draws
// nothing otherwise, and leaving the Library takes it away.
export default function LibraryLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}

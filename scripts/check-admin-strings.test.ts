import { expect, test } from 'bun:test';
import { findHardCodedText } from './check-admin-strings';

const find = (code: string) => findHardCodedText('x.tsx', code).map((f) => `${f.kind}: ${f.text}`);

test('text between tags, and text-bearing attributes, are findings', () => {
  expect(find('const A = () => <p>Gift credits</p>;')).toEqual(['JSX text: Gift credits']);
  expect(find('const A = () => <Input placeholder="Search by email" />;')).toEqual([
    'placeholder attribute: Search by email',
  ]);
  expect(find("const A = () => <Button aria-label={'Close'} />;")).toEqual([
    'aria-label attribute: Close',
  ]);
});

test('translated text, symbols, numbers and international abbreviations pass', () => {
  expect(find("const A = () => <p>{t('title')}</p>;")).toEqual([]);
  expect(find('const A = () => <span>→</span>;')).toEqual([]);
  expect(find('const A = () => <span>12 ·</span>;')).toEqual([]);
  expect(find('const A = () => <time>{value} UTC</time>;')).toEqual([]);
  expect(find("const A = () => <Link aria-label={labels.back} title={t('x')} />;")).toEqual([]);
});

test('metadata strings and message file imports are findings, other titles are data', () => {
  expect(find("export const metadata = { title: 'Admin' };")).toEqual(['metadata title: Admin']);
  expect(
    find("export async function generateMetadata() { return { description: 'Hello there' }; }"),
  ).toEqual(['metadata description: Hello there']);
  expect(find("const chart = { title: 'Revenue over time' };")).toEqual([]);
  expect(find("import en from '@/messages/en.json';")).toEqual([
    'message file import: @/messages/en.json',
  ]);
  expect(find("import type en from '@/messages/en.json';")).toEqual([]);
});

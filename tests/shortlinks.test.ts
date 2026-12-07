import { expect, test } from 'bun:test';
import { shortlinkProblems } from '../scripts/check-shortlinks';
import { getEntries, SHORTLINK_RE } from '../src/lib/content';

test('every published entry has a unique, registered short link', () => {
  expect(shortlinkProblems()).toEqual([]);
});
test('short link codes use only characters that cannot be misread', () => {
  expect(SHORTLINK_RE.test('rs-k7mq')).toBe(true);
  for (const bad of ['rs-k0mq', 'rs-kimq', 'rs-klmq', 'rs-komq', 'RS-k7mq', 'rs-k7m', 'ex-k7mq']) expect(SHORTLINK_RE.test(bad)).toBe(false);
  expect(getEntries().every(entry => SHORTLINK_RE.test(String(entry.shortlink)))).toBe(true);
});

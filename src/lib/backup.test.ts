import { makeBackup, parseBackup, restoreBackup } from './backup';

beforeEach(() => localStorage.clear());

test('backup collects only this app\'s keys', () => {
  localStorage.setItem('judo:v1:journal', '[]');
  localStorage.setItem('judo:v1:notes:o-goshi', '"hips low"');
  localStorage.setItem('other-app', 'x');
  const b = makeBackup(localStorage, new Date(2026, 11, 14));
  expect(b.app).toBe('judo-dojo');
  expect(b.version).toBe(1);
  expect(b.data).toEqual({ 'judo:v1:journal': '[]', 'judo:v1:notes:o-goshi': '"hips low"' });
});

test('parseBackup rejects non-JSON, other files and bad data', () => {
  expect(parseBackup('hello').ok).toBe(false);
  expect(parseBackup('{"app":"other","version":1,"data":{}}').ok).toBe(false);
  expect(parseBackup('{"app":"judo-dojo","version":1,"data":{"judo:v1:x":5}}').ok).toBe(false);
});

test('parseBackup ignores keys from outside the app', () => {
  const r = parseBackup(JSON.stringify({ app: 'judo-dojo', version: 1, data: { 'judo:v1:a': '1', 'evil': 'x' } }));
  expect(r.ok && r.backup.data).toEqual({ 'judo:v1:a': '1' });
});

test('restore replaces this app\'s data and leaves other keys alone', () => {
  localStorage.setItem('judo:v1:old', '"gone"');
  localStorage.setItem('other-app', 'stay');
  const r = parseBackup(JSON.stringify({ app: 'judo-dojo', version: 1, exportedAt: 'x', data: { 'judo:v1:journal': '[1]' } }));
  if (!r.ok) throw new Error(r.error);
  restoreBackup(localStorage, r.backup);
  expect(localStorage.getItem('judo:v1:old')).toBeNull();
  expect(localStorage.getItem('judo:v1:journal')).toBe('[1]');
  expect(localStorage.getItem('other-app')).toBe('stay');
});

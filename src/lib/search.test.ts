import { normalize, searchItems } from './search';
import { techniques } from '../data/techniques';

const fields = (t: (typeof techniques)[number]) => [t.name, t.id, t.meaning];
const ids = (q: string) => searchItems(techniques, q, fields).map(t => t.id);

test('normalize strips macrons, hyphens, spaces and case', () => {
  expect(normalize('Ōsoto-Gari')).toBe('osotogari');
  expect(normalize('  Jūji  ')).toBe('juji');
});

test.each(['osoto gari', 'OSOTO', 'ōsoto', 'osoto-gari'])('query %s finds osoto-gari', q => {
  expect(ids(q)).toContain('osoto-gari');
});

test('empty query returns everything', () => {
  expect(ids('').length).toBe(techniques.length);
});

test('matches English meaning', () => {
  expect(ids('major outer reap')).toContain('osoto-gari');
});

test('no match returns empty list', () => {
  expect(ids('zzzz')).toEqual([]);
});

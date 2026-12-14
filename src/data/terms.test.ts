import { terms, TERM_CATEGORIES } from './terms';

test('ids unique', () => {
  const ids = terms.map(t => t.id);
  expect(new Set(ids).size).toBe(ids.length);
});

test('contains the core vocabulary', () => {
  const ids = new Set(terms.map(t => t.id));
  for (const id of ['rei', 'hajime', 'matte', 'sono-mama', 'yoshi', 'sore-made', 'ippon', 'waza-ari', 'shido', 'hansoku-make',
    'osaekomi', 'toketa', 'ukemi', 'randori', 'uchikomi', 'kata', 'tori', 'uke', 'judogi', 'obi', 'kuzushi', 'tsukuri', 'kake'])
    expect(ids.has(id), id).toBe(true);
});

test('every category has at least one term and every term has a meaning', () => {
  for (const c of TERM_CATEGORIES) expect(terms.some(t => t.category === c), c).toBe(true);
  terms.forEach(t => expect(t.meaning.length).toBeGreaterThan(3));
});

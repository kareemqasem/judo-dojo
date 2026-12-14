import { makeQuestion, seeded } from './quiz';
import { getTechnique } from '../data/techniques';
import { GROUP_LABELS } from '../data/types';

test('name-to-meaning: 4 unique choices including the answer', () => {
  const q = makeQuestion('name-to-meaning', 'osoto-gari', seeded(1));
  expect(q.prompt).toContain('Ōsoto-gari');
  expect(q.answer).toBe('Major outer reap');
  expect(q.choices).toHaveLength(4);
  expect(new Set(q.choices).size).toBe(4);
  expect(q.choices).toContain(q.answer);
});

test('meaning-to-name answers with the technique name', () => {
  const q = makeQuestion('meaning-to-name', 'o-goshi', seeded(2));
  expect(q.answer).toBe('Ō-goshi');
  expect(q.choices).toContain('Ō-goshi');
});

test('which-group answers with the group label', () => {
  const q = makeQuestion('which-group', 'tomoe-nage', seeded(3));
  expect(q.answer).toBe(GROUP_LABELS['ma-sutemi-waza']);
  expect(new Set(q.choices).size).toBe(q.choices.length);
});

test('term mode asks for the meaning of a term', () => {
  const q = makeQuestion('term', 'matte', seeded(4));
  expect(q.answer).toMatch(/stop/i);
});

test('small pool → fewer choices, no duplicates, answer included', () => {
  const q = makeQuestion('name-to-meaning', 'o-goshi', seeded(5), ['o-goshi', 'uki-goshi']);
  expect(q.choices.sort()).toEqual([getTechnique('o-goshi')!.meaning, getTechnique('uki-goshi')!.meaning].sort());
});

test('same seed → same question', () => {
  expect(makeQuestion('name-to-meaning', 'osoto-gari', seeded(9))).toEqual(makeQuestion('name-to-meaning', 'osoto-gari', seeded(9)));
});

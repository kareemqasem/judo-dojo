import { history } from './history';
import { culture } from './culture';
import { hcItems } from '../lib/hcQuiz';
import { makeQuestion, seeded } from '../lib/quiz';

test('history is sorted by year and every event has a source', () => {
  const years = history.map(h => h.year);
  expect(years).toEqual([...years].sort((a, b) => a - b));
  history.forEach(h => expect(h.source.trim()).not.toBe(''));
});

test('key milestones are present', () => {
  const has = (year: number, word: RegExp) => history.some(h => h.year === year && word.test(h.title));
  expect(has(1860, /Kano/)).toBe(true);
  expect(has(1882, /Kodokan/)).toBe(true);
  expect(has(1938, /Kano/)).toBe(true);
  expect(has(1951, /IJF|International Judo Federation/)).toBe(true);
  expect(has(1964, /Olympic/)).toBe(true);
});

test('culture covers the core topics, each with quiz questions', () => {
  const ids = culture.map(c => c.id);
  for (const id of ['seiryoku-zenyo', 'jita-kyoei', 'etiquette-rei', 'tying-obi', 'belt-system', 'kata']) expect(ids).toContain(id);
  culture.forEach(c => expect(c.quiz.length).toBeGreaterThan(0));
});

test('history-culture quiz items produce valid questions', () => {
  const items = hcItems();
  expect(items.length).toBeGreaterThan(10);
  for (const id of items) {
    const q = makeQuestion('history-culture', id, seeded(7));
    expect(q.choices).toContain(q.answer);
    expect(new Set(q.choices).size).toBe(q.choices.length);
    expect(q.choices.length).toBeGreaterThanOrEqual(2);
  }
});

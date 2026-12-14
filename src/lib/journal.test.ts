import { addEntry, boostReview, localDate, type Entry } from './journal';
import { newCard } from './srs';

const now = 1_700_000_000_000;
const e = (id: string, date: string): Entry => ({ id, date, drilled: '', randori: '', corrections: '', techniqueIds: [] });

test('entries are kept newest date first', () => {
  let list: Entry[] = [];
  list = addEntry(list, e('a', '2026-12-01'));
  list = addEntry(list, e('b', '2026-12-10'));
  list = addEntry(list, e('c', '2026-12-05'));
  expect(list.map(x => x.id)).toEqual(['b', 'c', 'a']);
});

test('boostReview makes an existing tagged card due now', () => {
  const c = { ...newCard('o-goshi', now), due: now + 10 * 86_400_000, reps: 3, interval: 10 };
  const out = boostReview([c], ['o-goshi'], now);
  expect(out.find(x => x.id === 'o-goshi')!.due).toBe(now);
  expect(out.find(x => x.id === 'o-goshi')!.reps).toBe(3);
});

test('boostReview creates a card for a technique never studied', () => {
  const out = boostReview([], ['osoto-gari'], now);
  expect(out).toEqual([newCard('osoto-gari', now)]);
});

test('boostReview ignores unknown technique ids', () => {
  expect(() => boostReview([], ['not-a-technique'], now)).not.toThrow();
  expect(boostReview([], ['not-a-technique'], now)).toEqual([]);
});

test('localDate formats in local time as YYYY-MM-DD', () => {
  expect(localDate(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
});

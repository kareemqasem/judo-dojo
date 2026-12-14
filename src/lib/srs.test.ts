import { newCard, review, dueCards } from './srs';

const DAY = 86_400_000;
const now = 1_700_000_000_000;

test('new card graded 4 → interval 1, reps 1, ef 2.5, due tomorrow', () => {
  const c = review(newCard('x', now), 4, now);
  expect(c).toMatchObject({ interval: 1, reps: 1, ef: 2.5, due: now + DAY });
});

test('second good review → 6 days, third with grade 5 → 15 days and ef 2.6', () => {
  let c = review(newCard('x', now), 4, now);
  c = review(c, 4, now);
  expect(c.interval).toBe(6);
  c = review(c, 5, now);
  expect(c.interval).toBe(15);
  expect(c.ef).toBeCloseTo(2.6, 5);
});

test('a failed review resets reps and interval to 1', () => {
  let c = review(review(newCard('x', now), 4, now), 4, now);
  c = review(c, 1, now);
  expect(c).toMatchObject({ reps: 0, interval: 1 });
});

test('ef never drops below 1.3', () => {
  let c = newCard('x', now);
  for (let i = 0; i < 10; i++) c = review(c, 0, now);
  expect(c.ef).toBe(1.3);
});

test('dueCards excludes future cards and sorts by due', () => {
  const a = { ...newCard('a', now), due: now - 10 };
  const b = { ...newCard('b', now), due: now - 100 };
  const f = { ...newCard('f', now), due: now + DAY };
  expect(dueCards([a, f, b], now).map(c => c.id)).toEqual(['b', 'a']);
});

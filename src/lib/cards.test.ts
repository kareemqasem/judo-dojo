import { loadCards, saveCards } from './cards';

beforeEach(() => localStorage.clear());

test('garbage in storage → empty deck', () => {
  localStorage.setItem('judo:v1:cards', '"just a string"');
  expect(loadCards()).toEqual({});
});

test('invalid card entries are dropped, valid ones kept', () => {
  localStorage.setItem('judo:v1:cards', JSON.stringify({ a: { ef: 2.5, reps: 1, interval: 1, due: 5 }, b: { ef: 'x' } }));
  expect(Object.keys(loadCards())).toEqual(['a']);
});

test('round trip', () => {
  saveCards({ z: { id: 'z', ef: 2.5, reps: 0, interval: 0, due: 1 } });
  expect(loadCards().z.ef).toBe(2.5);
});

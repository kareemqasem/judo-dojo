import { load, save } from './storage';

beforeEach(() => localStorage.clear());

test('load returns fallback when key missing', () => {
  expect(load('missing', { a: 1 })).toEqual({ a: 1 });
});

test('load returns fallback when stored value is corrupted', () => {
  localStorage.setItem('judo:v1:bad', '{not json');
  expect(load('bad', [1, 2])).toEqual([1, 2]);
});

test('save then load round-trips', () => {
  save('x', { n: 5 });
  expect(load('x', null)).toEqual({ n: 5 });
  expect(localStorage.getItem('judo:v1:x')).toBe('{"n":5}');
});

test('when localStorage throws, save keeps the value in memory', () => {
  const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('quota'); });
  expect(() => save('mem', 'kept')).not.toThrow();
  expect(load('mem', 'fallback')).toBe('kept');
  spy.mockRestore();
});

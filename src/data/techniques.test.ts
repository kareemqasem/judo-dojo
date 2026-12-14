import { techniques, getTechnique } from './techniques';
import { GROUPS } from './types';

test('ids are unique kebab-case', () => {
  const ids = techniques.map(t => t.id);
  expect(new Set(ids).size).toBe(ids.length);
  ids.forEach(id => expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/));
});

test('exactly 40 gokyo techniques, 8 per set with orders 1-8', () => {
  const g = techniques.filter(t => t.gokyo);
  expect(g.length).toBe(40);
  for (const set of [1, 2, 3, 4, 5]) {
    const orders = g.filter(t => t.gokyo!.set === set).map(t => t.gokyo!.order).sort((a, b) => a - b);
    expect(orders).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  }
});

test('gokyo set 1 is in the Kodokan order', () => {
  const set1 = techniques.filter(t => t.gokyo?.set === 1).sort((a, b) => a.gokyo!.order - b.gokyo!.order).map(t => t.id);
  expect(set1).toEqual(['de-ashi-harai', 'hiza-guruma', 'sasae-tsurikomi-ashi', 'uki-goshi', 'osoto-gari', 'o-goshi', 'ouchi-gari', 'seoi-nage']);
});

test('every technique has name, meaning, valid group, key points and a mistake', () => {
  for (const t of techniques) {
    expect(t.name).not.toBe('');
    expect(t.meaning).not.toBe('');
    expect(GROUPS).toContain(t.group);
    expect(t.keyPoints.kuzushi && t.keyPoints.tsukuri && t.keyPoints.kake).toBeTruthy();
    expect(t.mistakes.length).toBeGreaterThan(0);
  }
});

test('katame-waza counts follow the Kodokan list (10 pins, 12 strangles, 10 locks)', () => {
  const count = (g: string) => techniques.filter(t => t.group === g).length;
  expect(count('osaekomi-waza')).toBe(10);
  expect(count('shime-waza')).toBe(12);
  expect(count('kansetsu-waza')).toBe(10);
});

test('getTechnique finds by id and returns undefined for unknown', () => {
  expect(getTechnique('o-goshi')?.name).toBe('Ō-goshi');
  expect(getTechnique('nope')).toBeUndefined();
});

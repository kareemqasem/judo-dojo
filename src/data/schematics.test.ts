import { schematics, PHASE_ORDER } from './schematics';
import { getTechnique } from './techniques';

const ids = Object.keys(schematics);

test('starter schematics are exactly o-goshi, ippon-seoi-nage, osoto-gari and real techniques', () => {
  expect(ids.sort()).toEqual(['ippon-seoi-nage', 'o-goshi', 'osoto-gari']);
  ids.forEach(id => expect(getTechnique(id)).toBeDefined());
});

test.each(['o-goshi', 'ippon-seoi-nage', 'osoto-gari'])('%s has 4-6 frames in phase order incl. kuzushi/tsukuri/kake', id => {
  const f = schematics[id];
  expect(f.length).toBeGreaterThanOrEqual(4);
  expect(f.length).toBeLessThanOrEqual(6);
  const idx = f.map(x => PHASE_ORDER.indexOf(x.phase));
  expect(idx).toEqual([...idx].sort((a, b) => a - b));
  for (const p of ['kuzushi', 'tsukuri', 'kake'] as const) expect(f.map(x => x.phase)).toContain(p);
});

test('every frame has a caption and exactly 3 checkpoints', () => {
  for (const id of ids) for (const fr of schematics[id]) {
    expect(fr.caption.length).toBeGreaterThan(10);
    expect(fr.checks).toHaveLength(3);
  }
});

test('all coordinates are inside the 0-200 drawing box', () => {
  const pts: number[] = [];
  for (const id of ids) for (const fr of schematics[id]) {
    for (const pose of [fr.tori, fr.uke]) Object.values(pose).forEach(p => pts.push(...p));
    fr.arrows.forEach(a => pts.push(...a.from, ...a.to));
    fr.feet.prints.forEach(p => pts.push(p.x, p.y));
  }
  pts.forEach(n => { expect(n).toBeGreaterThanOrEqual(0); expect(n).toBeLessThanOrEqual(200); });
});

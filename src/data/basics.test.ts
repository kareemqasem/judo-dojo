import { basics, getBasic, BASIC_CATEGORIES } from './basics';
import { getTechnique } from './techniques';

test('basic ids are unique, kebab-case and never clash with technique ids', () => {
  const ids = basics.map(b => b.id);
  expect(new Set(ids).size).toBe(ids.length);
  ids.forEach(id => { expect(id).toMatch(/^[a-z]+(-[a-z]+)*$/); expect(getTechnique(id)).toBeUndefined(); });
});

test('white-belt foundations are all present', () => {
  for (const id of ['rei', 'shizentai', 'jigotai', 'kumikata', 'tsugi-ashi', 'tai-sabaki', 'ushiro-ukemi', 'yoko-ukemi', 'mae-ukemi', 'zenpo-kaiten-ukemi', 'kuzushi'])
    expect(getBasic(id), id).toBeDefined();
});

test('every basic has 2-5 steps, each with a caption and exactly 3 checkpoints, and a known category', () => {
  for (const b of basics) {
    expect(BASIC_CATEGORIES).toContain(b.category);
    expect(b.steps.length).toBeGreaterThanOrEqual(2);
    expect(b.steps.length).toBeLessThanOrEqual(5);
    for (const s of b.steps) { expect(s.caption.length).toBeGreaterThan(10); expect(s.checks).toHaveLength(3); }
  }
});

test('every ukemi has a safety note', () => {
  basics.filter(b => b.category === 'ukemi').forEach(b => expect(b.safety, b.id).toBeTruthy());
});

test('every step has a picture (body or footwork) and all coordinates are inside the drawing box', () => {
  for (const b of basics) for (const s of b.steps) {
    expect(s.body || s.feet, `${b.id}: ${s.title}`).toBeTruthy();
    const pts: number[] = [];
    if (s.body) { for (const pose of [s.body.tori, s.body.uke].filter(Boolean)) Object.values(pose!).forEach(p => pts.push(...p)); s.body.arrows?.forEach(a => pts.push(...a.from, ...a.to)); }
    s.feet?.prints.forEach(p => pts.push(p.x, p.y));
    pts.forEach(n => { expect(n).toBeGreaterThanOrEqual(0); expect(n).toBeLessThanOrEqual(200); });
  }
});

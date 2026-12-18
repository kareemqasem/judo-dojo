import { defaultSyllabus } from '../data/syllabus';
import { getItem, groupBeltItems, migrateBelts, pathState, WHITE_PATH, beltOrder } from './beltPlan';

test('default syllabus starts with a white belt holding the 14 white-belt items', () => {
  expect(defaultSyllabus[0].id).toBe('white');
  expect(defaultSyllabus[0].requirements).toHaveLength(14);
  expect(defaultSyllabus[0].requirements).toEqual(WHITE_PATH.flatMap(s => s.items));
});

test('no item sits in two belts', () => {
  const all = defaultSyllabus.flatMap(b => b.requirements);
  expect(new Set(all).size).toBe(all.length);
});

test('every syllabus item resolves to a technique or a basic', () => {
  defaultSyllabus.flatMap(b => b.requirements).forEach(id => expect(getItem(id), id).toBeDefined());
});

test('getItem tells techniques and basics apart', () => {
  expect(getItem('o-goshi')?.kind).toBe('technique');
  expect(getItem('ushiro-ukemi')?.kind).toBe('basic');
  expect(getItem('nope')).toBeUndefined();
});

test('white belt groups in learning order: foundations, ukemi, principle, throws, holds', () => {
  const g = groupBeltItems(defaultSyllabus[0]);
  expect(g.map(x => x.label)).toEqual(['Foundations', 'Ukemi · breakfalls', 'Principles', 'Throws', 'Holds & groundwork']);
  expect(g[0].ids.slice(0, 3)).toEqual(['rei', 'shizentai', 'jigotai']);
});

test('unknown ids in a custom belt land in an "Other" group instead of disappearing', () => {
  const g = groupBeltItems({ id: 'x', name: 'X', color: '#fff', requirements: ['o-goshi', 'mystery'] });
  expect(g.at(-1)).toEqual({ label: 'Other', ids: ['mystery'] });
});

test('migrateBelts adds the white belt to an older saved syllabus without touching the rest', () => {
  const old = [{ id: 'yellow', name: 'Y', color: '#ff0', requirements: ['o-goshi', 'kesa-gatame', 'uki-goshi'] }];
  const m = migrateBelts(old);
  expect(m[0].id).toBe('white');
  expect(m[1].id).toBe('yellow');
  expect(m[1].requirements).toEqual(['uki-goshi']);
});

test('migrateBelts leaves a syllabus that already has white alone', () => {
  expect(migrateBelts(defaultSyllabus)).toBe(defaultSyllabus);
});

test('pathState: steps done when all their items are ticked; current is the first unfinished', () => {
  const s = pathState(new Set(['rei', 'shizentai', 'jigotai', 'kumikata', 'tsugi-ashi']));
  expect(s.steps.map(x => x.status).slice(0, 5)).toEqual(['done', 'done', 'done', 'current', 'todo']);
  expect(s.current).toBe(3);
  expect(s.pct).toBe(Math.round((5 / 14) * 100));
});

test('pathState: everything ticked → no current step, 100%', () => {
  const s = pathState(new Set(WHITE_PATH.flatMap(x => x.items)));
  expect(s.current).toBe(-1);
  expect(s.pct).toBe(100);
});

test('beltOrder puts my belt first, then the ones after it, then earlier ones', () => {
  const ids = ['white', 'yellow', 'orange', 'green', 'blue', 'brown'];
  expect(beltOrder(ids, 'orange')).toEqual(['orange', 'green', 'blue', 'brown', 'white', 'yellow']);
  expect(beltOrder(ids, 'nope')).toEqual(ids);
});

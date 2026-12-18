import { progress } from './belt';
import { defaultSyllabus } from '../data/syllabus';
import { getTechnique } from '../data/techniques';
import { getItem } from './beltPlan';

const belt = { id: 'b', name: 'Test', color: '#fff', requirements: ['o-goshi', 'osoto-gari', 'seoi-nage', 'not-a-technique'] };

test('0 with nothing done', () => expect(progress(belt, new Set())).toBe(0));
test('50 with half done', () => expect(progress(belt, new Set(['o-goshi', 'osoto-gari']))).toBe(50));
test('100 with all done', () => expect(progress(belt, new Set(belt.requirements))).toBe(100));
test('unknown requirement still counts in the denominator', () => expect(progress(belt, new Set(['o-goshi']))).toBe(25));
test('empty belt is 0, not NaN', () => expect(progress({ ...belt, requirements: [] }, new Set())).toBe(0));

test('default syllabus only references real items and covers all 40 gokyo', () => {
  const all = defaultSyllabus.flatMap(b => b.requirements);
  all.forEach(id => expect(getItem(id), id).toBeDefined());
  expect(new Set(all.filter(id => getTechnique(id)?.gokyo)).size).toBe(40);
});

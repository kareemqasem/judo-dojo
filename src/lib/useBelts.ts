import { defaultSyllabus } from '../data/syllabus';
import { useStored } from './useStored';
import { cleanBelts } from './sanitize';
import { migrateBelts } from './beltPlan';
import type { Belt } from './belt';

/** Saved syllabus (migrated to include white belt), the set of ticked items, and the user's current belt. */
export function useBelts() {
  const [belts, setBelts] = useStored<Belt[]>('belts', defaultSyllabus);
  const [doneArr, setDoneArr] = useStored<string[]>('belt-done', []);
  const [mineRaw, setMine] = useStored<string>('my-belt', 'white');
  const list = migrateBelts(cleanBelts(belts));
  const done = new Set(Array.isArray(doneArr) ? doneArr.filter(x => typeof x === 'string') : []);
  const mine = typeof mineRaw === 'string' && list.some(b => b.id === mineRaw) ? mineRaw : list[0]?.id ?? 'white';
  const toggle = (id: string) => { const s = new Set(done); s.has(id) ? s.delete(id) : s.add(id); setDoneArr([...s]); };
  return { list, setBelts, done, toggle, mine, setMine };
}

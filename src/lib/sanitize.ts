import type { Entry } from './journal';
import type { Belt } from './belt';
import type { GiColor } from '../components/Figure';
import { defaultSyllabus } from '../data/syllabus';

const isObj = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const str = (x: unknown) => typeof x === 'string';

export function cleanEntries(raw: unknown): Entry[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(isObj)
    .filter(e => ['id', 'date', 'drilled', 'randori', 'corrections'].every(k => str(e[k])) && Array.isArray(e.techniqueIds))
    .map(e => ({ ...(e as unknown as Entry), techniqueIds: (e.techniqueIds as unknown[]).filter(str) as string[] }));
}

export function cleanBelts(raw: unknown): Belt[] {
  if (!Array.isArray(raw) || raw.length === 0) return defaultSyllabus;
  const ok = raw.every(b => isObj(b) && str(b.id) && str(b.name) && str(b.color) && Array.isArray(b.requirements) && (b.requirements as unknown[]).every(str));
  return ok ? (raw as Belt[]) : defaultSyllabus;
}

export const cleanGi = (raw: unknown): GiColor => (raw === 'white' || raw === 'blue' || raw === 'black' ? raw : 'black');

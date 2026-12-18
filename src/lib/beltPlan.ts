import { getTechnique } from '../data/techniques';
import { getBasic, type Basic, type BasicCategory } from '../data/basics';
import { isGroundwork, type Technique } from '../data/types';
import type { Belt } from './belt';

export type Item =
  | { kind: 'technique'; id: string; name: string; meaning: string; technique: Technique }
  | { kind: 'basic'; id: string; name: string; meaning: string; basic: Basic };

export function getItem(id: string): Item | undefined {
  const t = getTechnique(id);
  if (t) return { kind: 'technique', id, name: t.name, meaning: t.meaning, technique: t };
  const b = getBasic(id);
  if (b) return { kind: 'basic', id, name: b.name, meaning: b.meaning, basic: b };
  return undefined;
}

export const itemHref = (id: string) => (getBasic(id) ? '#/basic/' : '#/technique/') + id;

export interface PathStep { id: string; tag: string; title: string; blurb: string; items: string[] }

/** The white-belt learning order. Each step builds on the last. */
export const WHITE_PATH: PathStep[] = [
  { id: 'etiquette', tag: 'Etiquette', title: 'Rei · bowing in', blurb: 'Bow entering the dojo, stepping on the mat and to your partner.', items: ['rei'] },
  { id: 'posture', tag: 'Posture', title: 'Shizentai & jigotai', blurb: 'Natural stance and defensive stance.', items: ['shizentai', 'jigotai'] },
  { id: 'grip', tag: 'Grip', title: 'Kumikata', blurb: 'Right hand on the lapel, left on the sleeve.', items: ['kumikata'] },
  { id: 'footwork', tag: 'Footwork', title: 'Tsugi-ashi & tai-sabaki', blurb: 'Slide your feet, never cross them. Turn your body as one unit.', items: ['tsugi-ashi', 'tai-sabaki'] },
  { id: 'falls', tag: 'Ukemi', title: 'Ushiro, yoko & mae-ukemi', blurb: 'Back, side and front breakfalls.', items: ['ushiro-ukemi', 'yoko-ukemi', 'mae-ukemi'] },
  { id: 'roll', tag: 'Ukemi', title: 'Zenpō-kaiten-ukemi', blurb: 'Forward rolling breakfall.', items: ['zenpo-kaiten-ukemi'] },
  { id: 'kuzushi', tag: 'Principle', title: 'Kuzushi', blurb: 'Breaking balance in eight directions.', items: ['kuzushi'] },
  { id: 'first', tag: 'First throws & hold', title: 'Ō-goshi · Ōsoto-gari · Kesa-gatame', blurb: 'The classic first techniques before yellow belt.', items: ['o-goshi', 'osoto-gari', 'kesa-gatame'] },
];

export const WHITE_BELT: Belt = { id: 'white', name: 'White · 6th kyu', color: '#ffffff', requirements: WHITE_PATH.flatMap(s => s.items) };

const GROUPS: { label: string; match: (it: Item) => boolean }[] = [
  { label: 'Foundations', match: it => it.kind === 'basic' && (['etiquette', 'posture', 'grip', 'footwork'] as BasicCategory[]).includes(it.basic.category) },
  { label: 'Ukemi · breakfalls', match: it => it.kind === 'basic' && it.basic.category === 'ukemi' },
  { label: 'Principles', match: it => it.kind === 'basic' && it.basic.category === 'principle' },
  { label: 'Throws', match: it => it.kind === 'technique' && !isGroundwork(it.technique.group) },
  { label: 'Holds & groundwork', match: it => it.kind === 'technique' && isGroundwork(it.technique.group) },
];

export function groupBeltItems(belt: Belt): { label: string; ids: string[] }[] {
  const out = GROUPS.map(g => ({ label: g.label, ids: belt.requirements.filter(id => { const it = getItem(id); return !!it && g.match(it); }) }));
  const other = belt.requirements.filter(id => !getItem(id));
  if (other.length) out.push({ label: 'Other', ids: other });
  return out.filter(g => g.ids.length > 0);
}

/** Older saved syllabi have no white belt: add it, and take its items out of the other belts. */
export function migrateBelts(belts: Belt[]): Belt[] {
  if (belts.some(b => b.id === 'white')) return belts;
  const white = new Set(WHITE_BELT.requirements);
  return [WHITE_BELT, ...belts.map(b => ({ ...b, requirements: b.requirements.filter(r => !white.has(r)) }))];
}

export type StepStatus = 'done' | 'current' | 'todo';
export function pathState(done: Set<string>) {
  let current = -1;
  const steps = WHITE_PATH.map((s, i) => {
    const complete = s.items.every(id => done.has(id));
    if (!complete && current === -1) current = i;
    return { ...s, status: (complete ? 'done' : current === i ? 'current' : 'todo') as StepStatus, ticked: s.items.filter(id => done.has(id)).length };
  });
  const all = WHITE_PATH.flatMap(s => s.items);
  return { steps, current, pct: Math.round((all.filter(id => done.has(id)).length / all.length) * 100) };
}

/** My belt first, then the ones after it, then the earlier ones. */
export function beltOrder(ids: string[], mine: string): string[] {
  const i = ids.indexOf(mine);
  return i < 0 ? ids : [...ids.slice(i), ...ids.slice(0, i)];
}

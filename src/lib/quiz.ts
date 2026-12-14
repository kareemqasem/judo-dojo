import { techniques, getTechnique } from '../data/techniques';
import { GROUPS, GROUP_LABELS } from '../data/types';
import { terms } from '../data/terms';

export type Mode = 'name-to-meaning' | 'meaning-to-name' | 'which-group' | 'term' | 'history-culture';
export interface Question { prompt: string; choices: string[]; answer: string; itemId: string }

export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** answer + up to 3 distinct distractors, shuffled. */
export function choicesFrom(answer: string, candidates: string[], rng: () => number): string[] {
  const others = shuffle([...new Set(candidates)].filter(c => c !== answer), rng).slice(0, 3);
  return shuffle([answer, ...others], rng);
}

type Extra = (itemId: string, rng: () => number) => Question;
const extraModes: Partial<Record<Mode, Extra>> = {};
export const registerMode = (m: Mode, f: Extra) => { extraModes[m] = f; };

export function makeQuestion(mode: Mode, itemId: string, rng: () => number, poolIds?: string[]): Question {
  if (mode === 'term') {
    const t = terms.find(x => x.id === itemId);
    if (!t) throw new Error('unknown term ' + itemId);
    const pool = poolIds ? terms.filter(x => poolIds.includes(x.id)) : terms;
    return { prompt: `What does “${t.term}” mean?`, answer: t.meaning, choices: choicesFrom(t.meaning, pool.map(x => x.meaning), rng), itemId };
  }
  const extra = extraModes[mode];
  if (extra) return extra(itemId, rng);
  const t = getTechnique(itemId);
  if (!t) throw new Error('unknown technique ' + itemId);
  const pool = poolIds ? techniques.filter(x => poolIds.includes(x.id)) : techniques;
  switch (mode) {
    case 'name-to-meaning':
      return { prompt: `What does “${t.name}” mean?`, answer: t.meaning, choices: choicesFrom(t.meaning, pool.map(x => x.meaning), rng), itemId };
    case 'meaning-to-name':
      return { prompt: `Which technique is the “${t.meaning}”?`, answer: t.name, choices: choicesFrom(t.name, pool.map(x => x.name), rng), itemId };
    case 'which-group': {
      const answer = GROUP_LABELS[t.group];
      return { prompt: `Which group does “${t.name}” belong to?`, answer, choices: choicesFrom(answer, GROUPS.map(g => GROUP_LABELS[g]), rng), itemId };
    }
    default:
      throw new Error('unsupported mode ' + mode);
  }
}

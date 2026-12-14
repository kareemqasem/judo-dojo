import { getTechnique } from '../data/techniques';
import { newCard, type Card } from './srs';

export interface Entry { id: string; date: string; drilled: string; randori: string; corrections: string; techniqueIds: string[] }

export const addEntry = (entries: Entry[], e: Entry): Entry[] =>
  [e, ...entries.filter(x => x.id !== e.id)].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

export function boostReview(cards: Card[], techniqueIds: string[], now: number): Card[] {
  const out = [...cards];
  for (const id of techniqueIds) {
    if (!getTechnique(id)) continue;
    const i = out.findIndex(c => c.id === id);
    if (i >= 0) out[i] = { ...out[i], due: now };
    else out.push(newCard(id, now));
  }
  return out;
}

export const localDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

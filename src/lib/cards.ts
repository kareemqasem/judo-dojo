import { load, save } from './storage';
import type { Card } from './srs';

export type CardMap = Record<string, Card>;

const valid = (c: unknown): c is Card =>
  !!c && typeof c === 'object' && ['ef', 'reps', 'interval', 'due'].every(k => typeof (c as Record<string, unknown>)[k] === 'number');

export function loadCards(): CardMap {
  const raw = load<unknown>('cards', {});
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const out: CardMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) if (valid(v)) out[k] = { ...v, id: k };
  return out;
}

export const saveCards = (m: CardMap) => save('cards', m);

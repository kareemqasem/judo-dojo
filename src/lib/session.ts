import { techniques } from '../data/techniques';
import { terms } from '../data/terms';
import type { Group } from '../data/types';
import { loadCards } from './cards';
import { hcItems } from './hcQuiz';
import type { Mode } from './quiz';

export type Deck = 'techniques' | 'terms' | 'history-culture';
export type Scope = 'all' | `gokyo-${1 | 2 | 3 | 4 | 5}` | Group;
export interface Item { cardId: string; itemId: string; mode: Mode }

export const TECH_MODES: Mode[] = ['name-to-meaning', 'meaning-to-name', 'which-group'];
export const SESSION = 10;

function techPool(scope: Scope): string[] {
  if (scope === 'all') return techniques.map(t => t.id);
  if (scope.startsWith('gokyo-')) { const s = Number(scope.slice(6)); return techniques.filter(t => t.gokyo?.set === s).map(t => t.id); }
  return techniques.filter(t => t.group === scope).map(t => t.id);
}

/** Due cards of this deck (any scope) first, oldest due first; then new items in scope. Max SESSION, no repeats. */
export function buildSession(deck: Deck, scope: Scope, now: number, rng: () => number): Item[] {
  const cards = loadCards();
  const pick = () => TECH_MODES[Math.floor(rng() * TECH_MODES.length)];
  let all: Item[], inScope: Set<string>;
  if (deck === 'techniques') {
    all = techniques.map(t => ({ cardId: t.id, itemId: t.id, mode: pick() }));
    inScope = new Set(techPool(scope));
  } else if (deck === 'terms') {
    all = terms.map(t => ({ cardId: 'term:' + t.id, itemId: t.id, mode: 'term' as Mode }));
    inScope = new Set(all.map(i => i.cardId));
  } else {
    all = hcItems().map(id => ({ cardId: 'hc:' + id, itemId: id, mode: 'history-culture' as Mode }));
    inScope = new Set(all.map(i => i.cardId));
  }
  const due = all.filter(i => cards[i.cardId] && cards[i.cardId].due <= now).sort((a, b) => cards[a.cardId].due - cards[b.cardId].due);
  const fresh = all.filter(i => !cards[i.cardId] && inScope.has(i.cardId));
  return [...due, ...fresh].slice(0, SESSION);
}

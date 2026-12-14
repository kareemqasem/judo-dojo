import { buildSession } from './session';
import { saveCards } from './cards';
import { newCard } from './srs';
import { seeded } from './quiz';

const now = 1_700_000_000_000;
beforeEach(() => { localStorage.clear(); saveCards({}); });

test('due cards from outside the chosen scope come first', () => {
  saveCards({ 'ude-hishigi-juji-gatame': { ...newCard('ude-hishigi-juji-gatame', now), due: now - 1 } });
  const s = buildSession('techniques', 'gokyo-1', now, seeded(1));
  expect(s[0].cardId).toBe('ude-hishigi-juji-gatame');
  expect(s.length).toBe(9);
});

test('a session never repeats a card', () => {
  const s = buildSession('techniques', 'all', now, seeded(2));
  expect(new Set(s.map(i => i.cardId)).size).toBe(s.length);
});

export interface Card { id: string; ef: number; reps: number; interval: number; due: number }
export type Grade = 0 | 1 | 2 | 3 | 4 | 5;
const DAY = 86_400_000;

export const newCard = (id: string, now: number): Card => ({ id, ef: 2.5, reps: 0, interval: 0, due: now });

/** SM-2. Interval uses the ease factor from before this review. */
export function review(card: Card, grade: Grade, now: number): Card {
  let { reps, interval } = card;
  if (grade >= 3) {
    interval = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(interval * card.ef);
    reps += 1;
  } else {
    reps = 0;
    interval = 1;
  }
  const ef = Math.max(1.3, card.ef + 0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));
  return { ...card, reps, interval, ef: Math.round(ef * 1000) / 1000, due: now + interval * DAY };
}

export const dueCards = (cards: Card[], now: number): Card[] =>
  cards.filter(c => c.due <= now).sort((a, b) => a.due - b.due);

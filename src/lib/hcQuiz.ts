import { history } from '../data/history';
import { culture } from '../data/culture';
import { choicesFrom, registerMode } from './quiz';

/** Quiz item ids: 'h:<eventId>' for history, 'c:<topicId>:<n>' for culture. */
export const hcItems = (): string[] => [
  ...history.map(h => 'h:' + h.id),
  ...culture.flatMap(c => c.quiz.map((_, n) => `c:${c.id}:${n}`)),
];

registerMode('history-culture', (itemId, rng) => {
  if (itemId.startsWith('h:')) {
    const h = history.find(x => x.id === itemId.slice(2));
    if (!h) throw new Error('unknown history item ' + itemId);
    const answer = String(h.year);
    return { prompt: `In which year: ${h.title}?`, answer, choices: choicesFrom(answer, history.map(x => String(x.year)), rng), itemId };
  }
  const [, topic, n] = itemId.split(':');
  const q = culture.find(c => c.id === topic)?.quiz[Number(n)];
  if (!q) throw new Error('unknown culture item ' + itemId);
  return { prompt: q.q, answer: q.a, choices: choicesFrom(q.a, q.wrong, rng), itemId };
});

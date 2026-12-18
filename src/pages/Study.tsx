import { useMemo, useState } from 'preact/hooks';
import { getTechnique } from '../data/techniques';
import { GROUPS, GROUP_LABELS, type Group } from '../data/types';
import { buildSession, TECH_MODES, SESSION, type Deck, type Scope, type Item } from '../lib/session';
import { makeQuestion, seeded, type Question } from '../lib/quiz';
import { newCard, review, type Grade } from '../lib/srs';
import { loadCards, saveCards } from '../lib/cards';
import '../lib/hcQuiz';
import { Header } from '../components/Layout';

export function Study({ techniqueId }: { techniqueId?: string }) {
  const [deck, setDeck] = useState<Deck>('techniques');
  const [scope, setScope] = useState<Scope>('gokyo-1');
  const [queue, setQueue] = useState<Item[] | null>(() =>
    techniqueId && getTechnique(techniqueId) ? TECH_MODES.map(mode => ({ cardId: techniqueId, itemId: techniqueId, mode })) : null);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [pending, setPending] = useState<Grade | null>(null);
  const [graded] = useState(() => new Set<string>());
  const seed = useMemo(() => Date.now() % 100000, [queue]);
  const cards = loadCards();
  const now = Date.now();
  const dueCount = Object.values(cards).filter(c => c.due <= now).length;

  if (!queue) {
    return (
      <>
        <Header crumb="Study" title="Flashcards & Quiz" sub={`${Object.keys(cards).length} cards learning · ${dueCount} due now`} />
        <div class="page">
          <div class="card">
            <h2>What do you want to drill?</h2>
            <div class="chips" style="flex-wrap:wrap">
              {([['techniques', 'Techniques'], ['terms', 'Terms'], ['history-culture', 'History & culture']] as const).map(([d, l]) =>
                <button class={'chip' + (deck === d ? ' on' : '')} aria-pressed={deck === d} onClick={() => setDeck(d)}>{l}</button>)}
            </div>
            {deck === 'techniques' && (<>
              <h3>Which techniques</h3>
              <div class="chips" style="flex-wrap:wrap">
                {(['all', 'gokyo-1', 'gokyo-2', 'gokyo-3', 'gokyo-4', 'gokyo-5', ...GROUPS] as Scope[]).map(s =>
                  <button class={'chip' + (scope === s ? ' on' : '')} aria-pressed={scope === s} onClick={() => setScope(s)}>
                    {s === 'all' ? 'All' : s.startsWith('gokyo-') ? 'Gokyo ' + s.slice(6) : GROUP_LABELS[s as Group].split(' · ')[0]}
                  </button>)}
              </div>
            </>)}
          </div>
          <button class="btn" onClick={() => {
            const q = buildSession(deck, scope, Date.now(), seeded(Date.now() % 100000));
            setQueue(q); setPos(0); setPicked(null); setRight(0);
          }}>Start session</button>
          <p class="note">Due cards come first, then new ones — up to {SESSION} per session. Cards you miss come back sooner.</p>
        </div>
      </>
    );
  }

  if (queue.length === 0 || pos >= queue.length) {
    return (
      <>
        <Header crumb="Study" title={queue.length ? 'Session done' : 'All caught up'} />
        <div class="page">
          <div class="card" style="text-align:center">
            {queue.length ? <h2>{right} / {queue.length} correct</h2> : <h2>Nothing due here right now.</h2>}
            <p>{queue.length ? 'Missed ones will come back sooner. Osu!' : 'Pick another set or come back later.'}</p>
          </div>
          <button class="btn" onClick={() => { setQueue(null); location.hash = '#/study'; }}>Back to Study</button>
        </div>
      </>
    );
  }

  const item = queue[pos];
  let q: Question | null = null;
  try { q = makeQuestion(item.mode, item.itemId, seeded(seed + pos)); } catch { q = null; }
  if (!q) return (<div class="page"><div class="empty">Couldn't build this question.</div><button class="btn" onClick={() => setPos(pos + 1)}>Skip</button></div>);
  const question = q;

  /** One review per card per session, written when the user moves on. */
  const commit = (g: Grade) => {
    if (graded.has(item.cardId)) return;
    graded.add(item.cardId);
    const all = loadCards();
    const c = all[item.cardId] ?? newCard(item.cardId, Date.now());
    all[item.cardId] = review(c, g, Date.now());
    saveCards(all);
  };
  const choose = (c: string) => {
    if (picked) return;
    setPicked(c);
    const ok = c === question.answer;
    if (ok) setRight(right + 1);
    setPending(ok ? 4 : 1);
  };
  const next = (override?: Grade) => { commit(override ?? pending ?? 1); setPending(null); setPicked(null); setPos(pos + 1); };

  return (
    <>
      <Header crumb={`Question ${pos + 1} of ${queue.length}`} title="Quiz" />
      <div class="page">
        <div class="card"><h2 class="qprompt">{question.prompt}</h2></div>
        <div class="choices">
          {question.choices.map(c => (
            <button class={'choice' + (picked ? (c === question.answer ? ' right' : c === picked ? ' wrong' : ' dim') : '')} onClick={() => choose(c)}>{c}</button>
          ))}
        </div>
        {picked && (
          <div class="row-btns">
            {picked === question.answer && <button class="btn ghost" onClick={() => next(5)}>Too easy</button>}
            <button class="btn" onClick={() => next()}>{picked === question.answer ? 'Next' : 'Got it — next'}</button>
          </div>
        )}
      </div>
    </>
  );
}

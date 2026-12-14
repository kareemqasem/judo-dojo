import { useMemo, useState } from 'preact/hooks';
import { techniques, getTechnique } from '../data/techniques';
import { terms } from '../data/terms';
import { GROUPS, GROUP_LABELS, type Group } from '../data/types';
import { makeQuestion, seeded, type Mode, type Question } from '../lib/quiz';
import { newCard, review, type Grade } from '../lib/srs';
import { loadCards, saveCards } from '../lib/cards';
import { hcItems } from '../lib/hcQuiz';
import { Header } from '../components/Layout';

type Deck = 'techniques' | 'terms' | 'history-culture';
type Scope = 'all' | `gokyo-${1 | 2 | 3 | 4 | 5}` | Group;
interface Item { cardId: string; itemId: string; mode: Mode }

const TECH_MODES: Mode[] = ['name-to-meaning', 'meaning-to-name', 'which-group'];
const SESSION = 10;

function techPool(scope: Scope): string[] {
  if (scope === 'all') return techniques.map(t => t.id);
  if (scope.startsWith('gokyo-')) { const s = Number(scope.slice(6)); return techniques.filter(t => t.gokyo?.set === s).map(t => t.id); }
  return techniques.filter(t => t.group === scope).map(t => t.id);
}

export function buildSession(deck: Deck, scope: Scope, now: number, rng: () => number): Item[] {
  const cards = loadCards();
  let items: Item[];
  if (deck === 'techniques') items = techPool(scope).map(id => ({ cardId: id, itemId: id, mode: TECH_MODES[Math.floor(rng() * 3)] }));
  else if (deck === 'terms') items = terms.map(t => ({ cardId: 'term:' + t.id, itemId: t.id, mode: 'term' as Mode }));
  else items = hcItems().map(id => ({ cardId: 'hc:' + id, itemId: id, mode: 'history-culture' as Mode }));
  const due = items.filter(i => cards[i.cardId] && cards[i.cardId].due <= now).sort((a, b) => cards[a.cardId].due - cards[b.cardId].due);
  const fresh = items.filter(i => !cards[i.cardId]);
  return [...due, ...fresh].slice(0, SESSION);
}

export function Study({ techniqueId }: { techniqueId?: string }) {
  const [deck, setDeck] = useState<Deck>('techniques');
  const [scope, setScope] = useState<Scope>('gokyo-1');
  const [queue, setQueue] = useState<Item[] | null>(() =>
    techniqueId && getTechnique(techniqueId) ? TECH_MODES.map(mode => ({ cardId: techniqueId, itemId: techniqueId, mode })) : null);
  const [pos, setPos] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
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
                <button class={'chip' + (deck === d ? ' on' : '')} onClick={() => setDeck(d)}>{l}</button>)}
            </div>
            {deck === 'techniques' && (<>
              <h3>Which techniques</h3>
              <div class="chips" style="flex-wrap:wrap">
                {(['all', 'gokyo-1', 'gokyo-2', 'gokyo-3', 'gokyo-4', 'gokyo-5', ...GROUPS] as Scope[]).map(s =>
                  <button class={'chip' + (scope === s ? ' on' : '')} onClick={() => setScope(s)}>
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
  let q: Question;
  try { q = makeQuestion(item.mode, item.itemId, seeded(seed + pos)); }
  catch { setPos(pos + 1); return null; }

  const grade = (g: Grade) => {
    const all = loadCards();
    const c = all[item.cardId] ?? newCard(item.cardId, Date.now());
    all[item.cardId] = review(c, g, Date.now());
    saveCards(all);
  };
  const choose = (c: string) => {
    if (picked) return;
    setPicked(c);
    const ok = c === q.answer;
    if (ok) setRight(right + 1);
    grade(ok ? 4 : 1);
  };
  const next = () => { setPicked(null); setPos(pos + 1); };

  return (
    <>
      <Header crumb={`Question ${pos + 1} of ${queue.length}`} title="Quiz" />
      <div class="page">
        <div class="card"><h2 class="qprompt">{q.prompt}</h2></div>
        <div class="choices">
          {q.choices.map(c => (
            <button class={'choice' + (picked ? (c === q.answer ? ' right' : c === picked ? ' wrong' : ' dim') : '')} onClick={() => choose(c)}>{c}</button>
          ))}
        </div>
        {picked && (
          <div class="row-btns">
            {picked === q.answer && <button class="btn ghost" onClick={() => { grade(5); next(); }}>Too easy</button>}
            <button class="btn" onClick={next}>{picked === q.answer ? 'Next' : 'Got it — next'}</button>
          </div>
        )}
      </div>
    </>
  );
}

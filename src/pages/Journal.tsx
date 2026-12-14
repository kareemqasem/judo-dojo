import { useState } from 'preact/hooks';
import { techniques, getTechnique } from '../data/techniques';
import { addEntry, boostReview, localDate, type Entry } from '../lib/journal';
import { loadCards, saveCards } from '../lib/cards';
import { searchItems } from '../lib/search';
import { useStored } from '../lib/useStored';
import { cleanEntries } from '../lib/sanitize';
import { Header } from '../components/Layout';

const blank = (): Entry => ({ id: String(Date.now()), date: localDate(new Date()), drilled: '', randori: '', corrections: '', techniqueIds: [] });

export function Journal() {
  const [stored, setEntries] = useStored<Entry[]>('journal', []);
  const entries = cleanEntries(stored);
  const [draft, setDraft] = useState<Entry | null>(null);
  const [find, setFind] = useState('');
  const [saved, setSaved] = useState('');

  const set = (k: keyof Entry, v: string) => setDraft(d => (d ? { ...d, [k]: v } : d));
  const save = () => {
    if (!draft) return;
    setEntries(addEntry(entries, draft));
    const cards = loadCards();
    const boosted = boostReview(Object.values(cards), draft.techniqueIds, Date.now());
    saveCards(Object.fromEntries(boosted.map(c => [c.id, c])));
    setSaved(draft.techniqueIds.length ? `Saved. ${draft.techniqueIds.length} technique(s) added to today's study.` : 'Saved.');
    setDraft(null); setFind('');
  };
  const matches = draft && find ? searchItems(techniques, find, t => [t.name, t.id, t.meaning]).filter(t => !draft.techniqueIds.includes(t.id)).slice(0, 6) : [];

  return (
    <>
      <Header crumb="Train" title="Training Journal" sub="Log it while it's fresh" />
      <div class="page">
        <a class="card linkcard" href="#/belts"><b>🥋 Belt Tracker</b><small>See what's left for your next grading ›</small></a>
        {!draft && <button class="btn" onClick={() => { setDraft(blank()); setSaved(''); }}>+ Log today's session</button>}
        {saved && <p class="note" role="status">{saved}</p>}
        {draft && (
          <div class="card">
            <h2>Session</h2>
            <label class="fl" for="j-date">Date</label>
            <input id="j-date" type="date" value={draft.date} onInput={e => set('date', (e.target as HTMLInputElement).value)} />
            <label class="fl" for="j-drilled">What did you drill?</label>
            <textarea id="j-drilled" value={draft.drilled} placeholder="e.g. 3×10 uchikomi o-goshi, nagekomi osoto-gari" onInput={e => set('drilled', (e.target as HTMLTextAreaElement).value)} />
            <label class="fl" for="j-randori">Randori — what worked, what didn't?</label>
            <textarea id="j-randori" value={draft.randori} onInput={e => set('randori', (e.target as HTMLTextAreaElement).value)} />
            <label class="fl" for="j-corr">Coach corrections</label>
            <textarea id="j-corr" value={draft.corrections} placeholder="e.g. hips lower on seoi-nage" onInput={e => set('corrections', (e.target as HTMLTextAreaElement).value)} />
            <label class="fl" for="j-tech">Techniques you worked on</label>
            <div class="chips" style="flex-wrap:wrap">
              {draft.techniqueIds.map(id => (
                <button class="chip on" onClick={() => setDraft({ ...draft, techniqueIds: draft.techniqueIds.filter(x => x !== id) })}>{getTechnique(id)?.name ?? id} ✕</button>
              ))}
            </div>
            <input id="j-tech" type="text" placeholder="Search to add: osoto, seoi…" value={find} onInput={e => setFind((e.target as HTMLInputElement).value)} style="margin-top:6px" />
            <div class="chips" style="flex-wrap:wrap;margin-top:6px">
              {matches.map(t => <button class="chip" onClick={() => { setDraft({ ...draft, techniqueIds: [...draft.techniqueIds, t.id] }); setFind(''); }}>+ {t.name}</button>)}
            </div>
            <p class="note" style="margin-top:8px">Tagged techniques jump to the front of your study queue.</p>
            <div class="row-btns" style="margin-top:12px">
              <button class="btn ghost" onClick={() => setDraft(null)}>Cancel</button>
              <button class="btn" onClick={save}>Save session</button>
            </div>
          </div>
        )}
        {entries.length === 0 && !draft && <div class="empty">No sessions logged yet.</div>}
        {entries.map(en => (
          <div class="card entry">
            <div class="entry-head"><b>{new Date(en.date + 'T12:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</b>
              <button class="x" aria-label="Delete entry" onClick={() => { if (confirm('Delete this session?')) setEntries(entries.filter(x => x.id !== en.id)); }}>✕</button></div>
            {en.drilled && <><h3>Drilled</h3><p>{en.drilled}</p></>}
            {en.randori && <><h3>Randori</h3><p>{en.randori}</p></>}
            {en.corrections && <><h3>Coach said</h3><p>{en.corrections}</p></>}
            {en.techniqueIds.length > 0 && <div class="chips" style="flex-wrap:wrap;margin-top:8px">
              {en.techniqueIds.filter(id => getTechnique(id)).map(id => <a class="chip" href={'#/technique/' + id}>{getTechnique(id)!.name}</a>)}
            </div>}
          </div>
        ))}
      </div>
    </>
  );
}

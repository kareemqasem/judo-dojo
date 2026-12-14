import { useState } from 'preact/hooks';
import { defaultSyllabus } from '../data/syllabus';
import { getTechnique, techniques } from '../data/techniques';
import { progress, type Belt } from '../lib/belt';
import { useStored } from '../lib/useStored';
import { searchItems } from '../lib/search';
import { Header } from '../components/Layout';
import { cleanBelts } from '../lib/sanitize';

export function Belts() {
  const [belts, setBelts] = useStored<Belt[]>('belts', defaultSyllabus);
  const [doneArr, setDoneArr] = useStored<string[]>('belt-done', []);
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState('');
  const list = cleanBelts(belts);
  const done = new Set(Array.isArray(doneArr) ? doneArr.filter(x => typeof x === 'string') : []);
  const toggle = (id: string) => { const s = new Set(done); s.has(id) ? s.delete(id) : s.add(id); setDoneArr([...s]); };
  const update = (b: Belt) => setBelts(list.map(x => (x.id === b.id ? b : x)));
  return (
    <>
      <Header back="train" crumb="Train" title="Belt Tracker" sub="Tick off techniques as your coach signs them off" />
      <div class="page">
        <p class="note">This is a standard Gokyo-based syllabus. Clubs differ — add or remove techniques to match yours.</p>
        {list.map(b => {
          const pct = progress(b, done);
          const isOpen = open === b.id;
          const matches = adding && isOpen ? searchItems(techniques, adding, t => [t.name, t.id, t.meaning]).filter(t => !b.requirements.includes(t.id)).slice(0, 5) : [];
          return (
            <div class="card belt">
              <button class="belt-head" onClick={() => { setOpen(isOpen ? null : b.id); setAdding(''); }} aria-expanded={isOpen}>
                <span class="belt-swatch" style={{ background: b.color }} />
                <span class="belt-name">{b.name}</span>
                <span class="belt-pct">{pct}%</span>
              </button>
              <div class="bar"><i style={{ width: pct + '%', background: b.color }} /></div>
              {isOpen && (
                <div class="belt-body">
                  {b.requirements.map(id => {
                    const t = getTechnique(id);
                    return (
                      <div class="req">
                        <label><input type="checkbox" checked={done.has(id)} onChange={() => toggle(id)} />
                          {t ? <a href={'#/technique/' + id}>{t.name}</a> : <span>{id} <small>(not in library)</small></span>}</label>
                        <button class="x" aria-label={'Remove ' + (t?.name ?? id)} onClick={() => update({ ...b, requirements: b.requirements.filter(r => r !== id) })}>✕</button>
                      </div>
                    );
                  })}
                  <input type="text" placeholder="+ Add a technique…" value={adding} onInput={e => setAdding((e.target as HTMLInputElement).value)} />
                  {matches.map(t => <button class="chip" style="margin:6px 6px 0 0" onClick={() => { update({ ...b, requirements: [...b.requirements, t.id] }); setAdding(''); }}>+ {t.name}</button>)}
                </div>
              )}
            </div>
          );
        })}
        <button class="btn ghost" onClick={() => { if (confirm('Reset the syllabus to the default list? Your ticks stay.')) setBelts(defaultSyllabus); }}>Reset syllabus to default</button>
      </div>
    </>
  );
}

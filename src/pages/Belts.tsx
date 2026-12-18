import { useState } from 'preact/hooks';
import { defaultSyllabus } from '../data/syllabus';
import { techniques } from '../data/techniques';
import { basics } from '../data/basics';
import { progress, type Belt } from '../lib/belt';
import { searchItems } from '../lib/search';
import { Header } from '../components/Layout';
import { useBelts } from '../lib/useBelts';
import { getItem, itemHref } from '../lib/beltPlan';

const ALL_IDS = [...basics.map(b => b.id), ...techniques.map(t => t.id)];

export function Belts() {
  const { list, setBelts, done, toggle } = useBelts();
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState('');
  const update = (b: Belt) => setBelts(list.map(x => (x.id === b.id ? b : x)));
  return (
    <>
      <Header back="train" crumb="Train" title="Belt Tracker" sub="Tick off basics and techniques as your coach signs them off" />
      <div class="page">
        <p class="note">This is a standard Gokyo-based syllabus. Clubs differ — add or remove techniques to match yours.</p>
        {list.map(b => {
          const pct = progress(b, done);
          const isOpen = open === b.id;
          const matches = adding && isOpen ? searchItems(ALL_IDS, adding, id => { const it = getItem(id)!; return [it.name, id, it.meaning]; }).filter(id => !b.requirements.includes(id)).slice(0, 5) : [];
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
                    const t = getItem(id);
                    return (
                      <div class="req">
                        <label><input type="checkbox" checked={done.has(id)} onChange={() => toggle(id)} />
                          {t ? <a href={itemHref(id)}>{t.name}</a> : <span>{id} <small>(not in library)</small></span>}</label>
                        <button class="x" aria-label={'Remove ' + (t?.name ?? id)} onClick={() => update({ ...b, requirements: b.requirements.filter(r => r !== id) })}>✕</button>
                      </div>
                    );
                  })}
                  <input type="text" aria-label={'Add to ' + b.name} placeholder="+ Add a technique or basic…" value={adding} onInput={e => setAdding((e.target as HTMLInputElement).value)} />
                  {matches.map(id => <button class="chip" style="margin:6px 6px 0 0" onClick={() => { update({ ...b, requirements: [...b.requirements, id] }); setAdding(''); }}>+ {getItem(id)!.name}</button>)}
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

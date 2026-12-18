import { useState } from 'preact/hooks';
import { techniques } from '../data/techniques';
import { basics } from '../data/basics';
import { GROUPS, GROUP_LABELS, type Group } from '../data/types';
import { searchItems } from '../lib/search';
import { Header } from '../components/Layout';
import { useBelts } from '../lib/useBelts';
import { beltOrder, getItem, groupBeltItems, itemHref, pathState } from '../lib/beltPlan';
import { progress } from '../lib/belt';

type View = 'belts' | 'all' | 'gokyo' | Group;

function itemTag(id: string): string {
  const it = getItem(id);
  if (!it) return '';
  if (it.kind === 'basic') return it.basic.kanji;
  const t = it.technique;
  return t.gokyo ? `Gokyo ${t.gokyo.set}·${t.gokyo.order}` : GROUP_LABELS[t.group].split(' · ')[0];
}

export function Library() {
  const [q, setQ] = useState('');
  const [view, setView] = useState<View>('belts');
  const { list, done, mine, setMine } = useBelts();
  const [openRaw, setOpen] = useState<string | null>(null);
  const open = openRaw ?? mine;
  const byId = new Map(list.map(b => [b.id, b]));
  const ordered = beltOrder(list.map(b => b.id), mine).map(id => byId.get(id)!);

  const search = q.trim()
    ? searchItems([...basics.map(b => b.id), ...techniques.map(t => t.id)], q, id => { const it = getItem(id)!; return [it.name, id, it.meaning]; })
    : null;
  let flat = techniques;
  if (view === 'gokyo') flat = techniques.filter(t => t.gokyo).sort((a, b) => a.gokyo!.set - b.gokyo!.set || a.gokyo!.order - b.gokyo!.order);
  else if (view !== 'all' && view !== 'belts') flat = techniques.filter(t => t.group === view);
  const path = pathState(done);

  const Row = ({ id }: { id: string }) => {
    const it = getItem(id);
    return (
      <a class={'row' + (done.has(id) ? ' done' : '')} href={itemHref(id)}>
        <div><b>{done.has(id) && <span class="tick" aria-label="practised">✓ </span>}{it?.name ?? id}</b><small>{it?.meaning ?? 'not in library'}</small></div>
        <span class="tag">{itemTag(id)}</span>
      </a>
    );
  };

  return (
    <>
      <Header back="home" crumb="Learn" title="Technique Library" sub={`${basics.length} basics · ${techniques.length} techniques`} />
      <div class="page">
        <input class="search" type="search" aria-label="Search techniques and basics" placeholder="Search: osoto, ukemi, 背負…" value={q} onInput={e => setQ((e.target as HTMLInputElement).value)} />
        {search ? (
          search.length === 0 ? <div class="empty">Nothing matches “{q}”.</div> : <div class="list">{search.map(id => <Row id={id} />)}</div>
        ) : (<>
          <div class="chips">
            {(['belts', 'all', 'gokyo', ...GROUPS] as const).map(g => (
              <button class={'chip' + (view === g ? ' on' : '')} aria-pressed={view === g} onClick={() => setView(g)}>
                {g === 'belts' ? 'By belt' : g === 'all' ? 'All' : g === 'gokyo' ? 'Gokyo (40)' : GROUP_LABELS[g].split(' · ')[0]}
              </button>
            ))}
          </div>
          {view === 'belts' ? (<>
            <label class="mybelt">My belt:
              <select value={mine} onChange={e => { const v = (e.target as HTMLSelectElement).value; setMine(v); setOpen(v); }}>
                {list.map(b => <option value={b.id}>{b.name}</option>)}
              </select>
            </label>
            {mine === 'white' && (
              <a class="card linkcard path-cta" href="#/path">
                <b>🥋 White belt path — {path.current === -1 ? 'complete!' : `step ${path.current + 1} of ${path.steps.length}`}</b>
                <small>{path.current === -1 ? 'Every basic ticked. On to yellow ›' : `Next: ${path.steps[path.current].title} ›`}</small>
              </a>
            )}
            {ordered.map(b => {
              const isOpen = open === b.id;
              const pct = progress(b, done);
              return (
                <div class={'card belt' + (b.id === mine ? ' mine' : '')}>
                  <button class="belt-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? '' : b.id)}>
                    <span class="belt-swatch" style={{ background: b.color }} />
                    <span class="belt-name">{b.name}{b.id === mine && <small class="you"> · you are here</small>}</span>
                    <span class="belt-pct">{pct}%</span>
                  </button>
                  <div class="bar"><i style={{ width: pct + '%', background: b.color === '#ffffff' ? 'var(--red)' : b.color }} /></div>
                  {isOpen && groupBeltItems(b).map(g => (
                    <div class="belt-group">
                      <h2 class="group-h">{g.label}</h2>
                      <div class="list">{g.ids.map(id => <Row id={id} />)}</div>
                    </div>
                  ))}
                </div>
              );
            })}
          </>) : <div class="list">{flat.map(t => <Row id={t.id} />)}</div>}
        </>)}
      </div>
    </>
  );
}

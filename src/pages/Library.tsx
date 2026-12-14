import { useState } from 'preact/hooks';
import { techniques } from '../data/techniques';
import { GROUPS, GROUP_LABELS, type Group } from '../data/types';
import { searchItems } from '../lib/search';
import { Header } from '../components/Layout';

export function Library() {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<Group | 'gokyo' | 'all'>('all');
  let items = searchItems(techniques, q, t => [t.name, t.id, t.meaning, t.kanji]);
  if (group === 'gokyo') items = items.filter(t => t.gokyo).sort((a, b) => a.gokyo!.set - b.gokyo!.set || a.gokyo!.order - b.gokyo!.order);
  else if (group !== 'all') items = items.filter(t => t.group === group);
  return (
    <>
      <Header back="home" crumb="Learn" title="Technique Library" sub={`${techniques.length} techniques`} />
      <div class="page">
        <input class="search" type="search" placeholder="Search: osoto, shoulder throw, 背負…" value={q} onInput={e => setQ((e.target as HTMLInputElement).value)} />
        <div class="chips">
          {(['all', 'gokyo', ...GROUPS] as const).map(g => (
            <button class={'chip' + (group === g ? ' on' : '')} onClick={() => setGroup(g)}>
              {g === 'all' ? 'All' : g === 'gokyo' ? 'Gokyo (40)' : GROUP_LABELS[g].split(' · ')[0]}
            </button>
          ))}
        </div>
        {items.length === 0 ? <div class="empty">No technique matches “{q}”.</div> : (
          <div class="list">
            {items.map(t => (
              <a class="row" href={'#/technique/' + t.id}>
                <div><b>{t.name}</b><small>{t.meaning}</small></div>
                <span class="tag">{t.gokyo ? `Gokyo ${t.gokyo.set}·${t.gokyo.order}` : GROUP_LABELS[t.group].split(' · ')[0]}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

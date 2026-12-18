import { useState } from 'preact/hooks';
import { terms, TERM_CATEGORIES, TERM_CATEGORY_LABEL, type TermCategory } from '../data/terms';
import { searchItems } from '../lib/search';
import { Header } from '../components/Layout';

export function Terms() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<TermCategory | 'all'>('all');
  let items = searchItems(terms, q, t => [t.term, t.id, t.meaning, t.kanji ?? '']);
  if (cat !== 'all') items = items.filter(t => t.category === cat);
  return (
    <>
      <Header back="home" crumb="Learn" title="Terms Dictionary" sub={`${terms.length} words every judoka should know`} />
      <div class="page">
        <input class="search" type="search" aria-label="Search terms" placeholder="Search: matte, bow, ippon…" value={q} onInput={e => setQ((e.target as HTMLInputElement).value)} />
        <div class="chips">
          {(['all', ...TERM_CATEGORIES] as const).map(c => (
            <button class={'chip' + (cat === c ? ' on' : '')} aria-pressed={cat === c} onClick={() => setCat(c)}>{c === 'all' ? 'All' : TERM_CATEGORY_LABEL[c]}</button>
          ))}
        </div>
        {items.length === 0 ? <div class="empty">No term matches “{q}”.</div> : (
          <div class="list">
            {items.map(t => (
              <div class="row"><div><b>{t.term} {t.kanji && <span style="font-weight:400;color:var(--muted);font-size:14px">{t.kanji}</span>}</b><small>{t.meaning}</small></div></div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

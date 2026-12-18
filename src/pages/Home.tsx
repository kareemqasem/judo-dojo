import { loadCards } from '../lib/cards';
import { techniques } from '../data/techniques';
import { terms } from '../data/terms';

const TILES = [
  { href: '#/library', icon: '🥋', title: 'Technique Library', sub: `Basics first, grouped by belt · ${techniques.length} techniques` },
  { href: '#/terms', icon: '📜', title: 'Terms Dictionary', sub: `${terms.length} words: dojo, referee, etiquette` },
  { href: '#/study', icon: '🧠', title: 'Flashcards & Quiz', sub: 'Spaced repetition — learn it for good' },
  { href: '#/belts', icon: '🎌', title: 'Belt Tracker', sub: 'What you need for your next grading' },
  { href: '#/train', icon: '📓', title: 'Training Journal', sub: 'Log sessions and coach corrections' },
  { href: '#/history', icon: '⏳', title: 'History & Culture', sub: 'Kano, the Kodokan, the Olympics' },
];

export function Home() {
  const now = Date.now();
  const due = Object.values(loadCards()).filter(c => c.due <= now).length;
  return (
    <>
      <header class="hdr home-hdr">
        <div class="crumb">柔道 · the gentle way</div>
        <h1>Judo Dojo</h1>
        <div class="hsub">Osu, consigliere.</div>
      </header>
      <div class="page">
        {due > 0 && <a class="card linkcard due" href="#/study"><b>🔔 {due} card{due === 1 ? '' : 's'} due for review</b><small>Keep your streak — tap to study ›</small></a>}
        <div class="tiles">
          {TILES.map(t => (
            <a class="tile" href={t.href}><span class="ti">{t.icon}</span><b>{t.title}</b><small>{t.sub}</small></a>
          ))}
        </div>
        <a class="card linkcard" href="#/settings"><b>💾 Backup & Restore</b><small>Save a copy of your journal and progress ›</small></a>
      </div>
    </>
  );
}

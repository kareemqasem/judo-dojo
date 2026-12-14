import { useState } from 'preact/hooks';
import { history } from '../data/history';
import { Header } from '../components/Layout';

export function History() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <>
      <Header crumb="History" title="The Way of Judo" sub="From Kano's dojo to the Olympic tatami" />
      <div class="page">
        <a class="card linkcard" href="#/culture"><b>⛩ Culture & etiquette</b><small>Kano's principles, the bow, the belt, kata ›</small></a>
        <ol class="timeline">
          {history.map(h => {
            const isOpen = open === h.id;
            return (
              <li>
                <span class="yr">{h.year}</span>
                <button class="tl-card" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : h.id)}>
                  <b>{h.title}</b>
                  {isOpen ? (<>
                    <p>{h.story}</p>
                    <p class="why"><b>Why it matters:</b> {h.whyItMatters}</p>
                    <p class="src">Source: {h.source}</p>
                  </>) : <small>Tap to read</small>}
                </button>
              </li>
            );
          })}
        </ol>
        <a class="btn" href="#/study">Quiz me on history</a>
      </div>
    </>
  );
}

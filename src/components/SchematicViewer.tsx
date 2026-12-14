import { useRef, useState } from 'preact/hooks';
import { schematics, PHASE_LABEL } from '../data/schematics';
import { Body, ArrowMark, FeetView, ukeGi, type GiColor } from './Figure';
import { useStored } from '../lib/useStored';
import { cleanGi } from '../lib/sanitize';

export function SchematicViewer({ techniqueId }: { techniqueId: string }) {
  const frames = schematics[techniqueId];
  const [i, setI] = useState(0);
  const [giRaw, setGi] = useStored<GiColor>('gi', 'black');
  const gi = cleanGi(giRaw);
  const track = useRef<HTMLDivElement>(null);
  if (!frames) return null;
  const goTo = (n: number) => {
    const el = track.current; if (!el) return;
    el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = track.current; if (!el) return;
    setI(Math.round(el.scrollLeft / el.clientWidth));
  };
  return (
    <div class="schem card">
      <div class="schem-track" ref={track} onScroll={onScroll}>
        {frames.map((f, n) => (
          <section class="schem-frame" aria-label={`Step ${n + 1} of ${frames.length}: ${PHASE_LABEL[f.phase]}`}>
            <div class="schem-ph"><span class="pill">{n + 1} · {PHASE_LABEL[f.phase]}</span><span class="count">{n + 1} / {frames.length}</span></div>
            <svg class="schem-body" viewBox="10 10 185 150" role="img" aria-label="Body position, side view">
              <rect x="0" y="0" width="200" height="170" fill="#faf6ec" />
              <rect x="0" y="150" width="200" height="20" fill="#e7d6b1" />
              <Body p={f.uke} gi={ukeGi(gi)} />
              <Body p={f.tori} gi={gi} />
              {f.grips.map(([x, y]) => <circle cx={x} cy={y} r={4} fill="#b3261e" stroke="#fff" stroke-width={1.5} />)}
              {f.arrows.map(a => <ArrowMark a={a} />)}
            </svg>
            <p class="schem-cap">{f.caption}</p>
            <div class="schem-low">
              <div class="schem-feet"><FeetView m={f.feet} gi={gi} /></div>
              <ul class="checks">{f.checks.map(c => <li>{c}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      <div class="schem-nav">
        <button aria-label="Previous step" disabled={i === 0} onClick={() => goTo(i - 1)}>‹</button>
        <div class="dots">{frames.map((_, n) => <i class={n === i ? 'on' : ''} onClick={() => goTo(n)} />)}</div>
        <button aria-label="Next step" disabled={i === frames.length - 1} onClick={() => goTo(i + 1)}>›</button>
      </div>
      <div class="gi-pick">Your gi:
        {(['black', 'white', 'blue'] as GiColor[]).map(c => <button class={'chip' + (gi === c ? ' on' : '')} onClick={() => setGi(c)}>{c}</button>)}
      </div>
    </div>
  );
}

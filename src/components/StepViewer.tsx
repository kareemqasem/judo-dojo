import { useRef, useState } from 'preact/hooks';
import type { BasicStep } from '../data/basics';
import { Body, ArrowMark, FeetView, ukeGi, type GiColor } from './Figure';
import { useStored } from '../lib/useStored';
import { cleanGi } from '../lib/sanitize';

/** Swipe-through coach cards for a basic: picture (body and/or feet), caption, 3 checkpoints. */
export function StepViewer({ steps }: { steps: BasicStep[] }) {
  const [i, setI] = useState(0);
  const [giRaw] = useStored<GiColor>('gi', 'black');
  const gi = cleanGi(giRaw);
  const track = useRef<HTMLDivElement>(null);
  const goTo = (n: number) => { const el = track.current; if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' }); };
  const onScroll = () => { const el = track.current; if (el) setI(Math.round(el.scrollLeft / el.clientWidth)); };
  return (
    <div class="schem card">
      <div class="schem-track" ref={track} onScroll={onScroll}>
        {steps.map((s, n) => (
          <section class="schem-frame" aria-label={`Step ${n + 1} of ${steps.length}: ${s.title}`}>
            <div class="schem-ph"><span class="pill">{n + 1} · {s.title}</span><span class="count">{n + 1} / {steps.length}</span></div>
            {s.body ? (
              <svg class="schem-body" viewBox="10 10 185 150" role="img" aria-label="Body position, side view">
                <rect x="0" y="0" width="200" height="170" fill="#faf6ec" />
                <rect x="0" y="150" width="200" height="20" fill="#e7d6b1" />
                {s.body.uke && <Body p={s.body.uke} gi={ukeGi(gi)} />}
                <Body p={s.body.tori} gi={gi} />
                {(s.body.grips ?? []).map(([x, y]) => <circle cx={x} cy={y} r={4} fill="#b3261e" stroke="#fff" stroke-width={1.5} />)}
                {(s.body.arrows ?? []).map(a => <ArrowMark a={a} />)}
              </svg>
            ) : s.feet && <div class="step-feet-big"><FeetView m={s.feet} gi={gi} /></div>}
            <p class="schem-cap">{s.caption}</p>
            <div class="schem-low">
              {s.body && s.feet && <div class="schem-feet"><FeetView m={s.feet} gi={gi} /></div>}
              <ul class="checks">{s.checks.map(c => <li>{c}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>
      {steps.length > 1 && (
        <div class="schem-nav">
          <button aria-label="Previous step" disabled={i === 0} onClick={() => goTo(i - 1)}>‹</button>
          <div class="dots">{steps.map((_, n) => <i class={n === i ? 'on' : ''} onClick={() => goTo(n)} />)}</div>
          <button aria-label="Next step" disabled={i === steps.length - 1} onClick={() => goTo(i + 1)}>›</button>
        </div>
      )}
    </div>
  );
}

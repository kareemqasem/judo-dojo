import { schematics, PHASE_LABEL } from '../data/schematics';
import { Body, ArrowMark, FeetView, ukeGi, type GiColor } from './Figure';
import { Swipe } from './Swipe';
import { useStored } from '../lib/useStored';
import { cleanGi } from '../lib/sanitize';

export function SchematicViewer({ techniqueId, name }: { techniqueId: string; name: string }) {
  const frames = schematics[techniqueId];
  const [giRaw, setGi] = useStored<GiColor>('gi', 'black');
  const gi = cleanGi(giRaw);
  if (!frames) return null;
  return (
    <div class="schem card">
      <Swipe count={frames.length} label={`${name} steps`}>
        {frames.map((f, n) => {
          const what = `${name}, step ${n + 1}: ${PHASE_LABEL[f.phase]}`;
          return (
            <section class="schem-frame" aria-label={`Step ${n + 1} of ${frames.length}: ${PHASE_LABEL[f.phase]}`}>
              <div class="schem-ph"><span class="pill">{n + 1} · {PHASE_LABEL[f.phase]}</span><span class="count">{n + 1} / {frames.length}</span></div>
              <svg class="schem-body" viewBox="10 10 185 150" role="img" aria-label={`${what}. Side view of you and your partner. ${f.caption}`}>
                <rect x="0" y="0" width="200" height="170" fill="#faf6ec" />
                <rect x="0" y="150" width="200" height="20" fill="#e7d6b1" />
                <Body p={f.uke} gi={ukeGi(gi)} />
                <Body p={f.tori} gi={gi} />
                {f.grips.map(([x, y]) => <circle cx={x} cy={y} r={4} fill="#b3261e" stroke="#fff" stroke-width={1.5} />)}
                {f.arrows.map(a => <ArrowMark a={a} />)}
              </svg>
              <p class="schem-cap">{f.caption}</p>
              <div class="schem-low">
                <div class="schem-feet"><FeetView m={f.feet} gi={gi} label={`${what}. Footwork seen from above.`} /></div>
                <ul class="checks">{f.checks.map(c => <li>{c}</li>)}</ul>
              </div>
            </section>
          );
        })}
      </Swipe>
      <div class="gi-pick" role="group" aria-label="Your gi colour">Your gi:
        {(['black', 'white', 'blue'] as GiColor[]).map(c => <button class={'chip' + (gi === c ? ' on' : '')} aria-pressed={gi === c} onClick={() => setGi(c)}>{c}</button>)}
      </div>
    </div>
  );
}

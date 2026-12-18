import { Header } from '../components/Layout';
import { useBelts } from '../lib/useBelts';
import { getItem, itemHref, pathState } from '../lib/beltPlan';

export function WhitePath() {
  const { done } = useBelts();
  const { steps, current, pct } = pathState(done);
  return (
    <>
      <Header back="library" crumb="Learn" title="White belt path" sub="Learn these in order — each step builds on the last" />
      <div class="page">
        <div class="card">
          <div class="path-top"><b>{current === -1 ? 'All done — ready for yellow!' : `Step ${current + 1} of ${steps.length}`}</b><span>{pct}%</span></div>
          <div class="bar"><i style={{ width: pct + '%', background: 'var(--red)' }} /></div>
        </div>
        <ol class="path">
          {steps.map((s, n) => (
            <li class={'path-step ' + s.status} aria-current={s.status === 'current' ? 'step' : undefined}>
              <span class="path-dot">{s.status === 'done' ? '✓' : n + 1}</span>
              <div class="path-body">
                <small class="path-tag">{s.tag}{s.status === 'current' ? ' · up next' : ''}</small>
                <b>{s.title}</b>
                <p>{s.blurb}</p>
                <div class="path-items">
                  {s.items.map(id => (
                    <a class={'chip' + (done.has(id) ? ' on' : '')} href={itemHref(id)}>{done.has(id) ? '✓ ' : ''}{getItem(id)?.name ?? id}</a>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}

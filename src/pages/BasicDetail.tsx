import { getBasic } from '../data/basics';
import { Header } from '../components/Layout';
import { StepViewer } from '../components/StepViewer';
import { useBelts } from '../lib/useBelts';
import { WHITE_PATH } from '../lib/beltPlan';

export function BasicDetail({ id }: { id: string }) {
  const b = getBasic(id);
  const { done, toggle } = useBelts();
  if (!b) return (<><Header back="library" title="Not found" /><div class="page"><div class="empty">No basic called “{id}”.</div></div></>);
  const stepNo = WHITE_PATH.findIndex(s => s.items.includes(id));
  const practised = done.has(id);
  return (
    <>
      <Header back={stepNo >= 0 ? 'path' : 'library'} crumb={stepNo >= 0 ? `White belt path · step ${stepNo + 1}` : 'Basics'} title={b.name} sub={<>{b.kanji} · {b.meaning}</>} />
      <div class="page">
        <p class="lead">{b.summary}</p>
        {b.safety && <div class="card safety"><b>⚠ Safety</b> {b.safety}</div>}
        <StepViewer name={b.name} steps={b.steps} />
        <button class={'btn' + (practised ? ' ghost' : '')} aria-pressed={practised} onClick={() => toggle(id)}>
          {practised ? '✓ Practised — tap to undo' : 'Mark as practised'}
        </button>
        {stepNo >= 0 && <a class="btn ghost" href="#/path">Back to the white belt path</a>}
      </div>
    </>
  );
}

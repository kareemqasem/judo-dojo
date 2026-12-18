import { getTechnique } from '../data/techniques';
import { GROUP_LABELS, isGroundwork } from '../data/types';
import { Header } from '../components/Layout';
import { useStored } from '../lib/useStored';
import { SchematicViewer } from '../components/SchematicViewer';

export function TechniqueDetail({ id }: { id: string }) {
  const t = getTechnique(id);
  const [notes, setNotes] = useStored('notes:' + id, '');
  const [video, setVideo] = useStored('video:' + id, '');
  if (!t) return (<><Header back="library" title="Not found" /><div class="empty">That technique isn't in the library.</div></>);
  const gw = isGroundwork(t.group);
  const labels = gw ? ['Control', 'Position', 'Finish'] : ['Kuzushi · break balance', 'Tsukuri · fit in', 'Kake · execute'];
  const safeVideo = /^https?:\/\//i.test(video) ? video : '';
  return (
    <>
      <Header back="library"
        crumb={GROUP_LABELS[t.group].split(' · ')[0] + (t.gokyo ? ` · Gokyo ${t.gokyo.set} · #${t.gokyo.order}` : '')}
        title={t.name}
        sub={<>{t.kanji} · “{t.pronunciation}”<br />{t.meaning}</>} />
      <div class="page">
        <SchematicViewer techniqueId={t.id} name={t.name} />
        <div class="card">
          <h2>How it works</h2>
          <h3>{labels[0]}</h3><p>{t.keyPoints.kuzushi}</p>
          <h3>{labels[1]}</h3><p>{t.keyPoints.tsukuri}</p>
          <h3>{labels[2]}</h3><p>{t.keyPoints.kake}</p>
        </div>
        <div class="card">
          <h2>Common mistakes</h2>
          <ul>{t.mistakes.map(m => <li>{m}</li>)}</ul>
          {t.note && <p class="note" style="margin-top:8px">{t.note}</p>}
        </div>
        <a class="btn" href={'#/study/technique/' + t.id}>Quiz me on this</a>
        <div class="card">
          <h2><label for="tech-notes">My notes</label></h2>
          <textarea id="tech-notes" placeholder="What coach told you, what works for you…" value={notes} onInput={e => setNotes((e.target as HTMLTextAreaElement).value)} />
          <label class="fl" for="tech-video">Video link</label>
          <input id="tech-video" type="url" placeholder="https://…" value={video} onInput={e => setVideo((e.target as HTMLInputElement).value)} />
          {safeVideo && <a href={safeVideo} target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;color:var(--red)">▶ Watch video</a>}
        </div>
      </div>
    </>
  );
}

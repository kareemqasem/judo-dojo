import { useState } from 'preact/hooks';
import { makeBackup, parseBackup, restoreBackup, type Backup } from '../lib/backup';
import { localDate } from '../lib/journal';
import { load, save } from '../lib/storage';
import { Header } from '../components/Layout';

export function Settings() {
  const [pending, setPending] = useState<Backup | null>(null);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const last = load<string>('last-backup', '');

  const download = () => {
    try {
      const today = localDate(new Date());
      save('last-backup', today);
      const blob = new Blob([JSON.stringify(makeBackup(localStorage, new Date()), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `judo-dojo-backup-${today}.json`;
      document.body.append(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      setMsg('Backup saved to your downloads. Keep it somewhere safe — e-mail it to yourself or put it in your cloud drive.');
    } catch { setError('Could not create the backup on this device.'); }
  };

  const pick = async (e: Event) => {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0];
    input.value = '';
    setError(''); setMsg(''); setPending(null);
    if (!f) return;
    const r = parseBackup(await f.text());
    if (r.ok) setPending(r.backup); else setError(r.error);
  };

  const restore = () => {
    if (!pending) return;
    try { restoreBackup(localStorage, pending); location.hash = '#/home'; location.reload(); }
    catch { setError('Could not restore on this device (storage is full or blocked).'); }
  };

  const count = pending ? Object.keys(pending.data).length : 0;
  return (
    <>
      <Header back="home" crumb="Settings" title="Backup & Restore" sub="Your progress lives on this phone only" />
      <div class="page">
        <div class="card">
          <h2>Save a backup</h2>
          <p>Saves your journal, notes, belt ticks, study progress and settings into one file.</p>
          <p class="note" style="margin:6px 0 10px">{last ? `Last backup: ${last}` : 'No backup yet.'}</p>
          <button class="btn" onClick={download}>⬇ Save a backup file</button>
        </div>
        <div class="card">
          <h2>Restore</h2>
          <p>Load a backup file — for example on a new phone. This replaces what's on this phone now.</p>
          <label class="fl" for="restore-file">Restore from a backup file</label>
          <input id="restore-file" type="file" accept=".json,application/json" onChange={pick} />
          {pending && (
            <div class="confirm" role="dialog" aria-label="Confirm restore">
              <p><b>Replace everything on this phone</b> with the backup from {pending.exportedAt ? new Date(pending.exportedAt).toLocaleDateString() : 'this file'} ({count} saved items)?</p>
              <div class="row-btns" style="margin-top:10px">
                <button class="btn ghost" onClick={() => setPending(null)}>Cancel</button>
                <button class="btn" onClick={restore}>Yes, replace</button>
              </div>
            </div>
          )}
        </div>
        {error && <p class="err" role="alert">{error}</p>}
        {msg && <p class="note" role="status">{msg}</p>}
      </div>
    </>
  );
}

const PREFIX = 'judo:v1:';

export interface Backup { app: 'judo-dojo'; version: 1; exportedAt: string; data: Record<string, string> }
export type Parsed = { ok: true; backup: Backup } | { ok: false; error: string };

export function makeBackup(store: Storage, now: Date): Backup {
  const data: Record<string, string> = {};
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k && k.startsWith(PREFIX)) data[k] = store.getItem(k) ?? '';
  }
  return { app: 'judo-dojo', version: 1, exportedAt: now.toString(), data };
}

export function parseBackup(text: string): Parsed {
  let raw: unknown;
  try { raw = JSON.parse(text); } catch { return { ok: false, error: 'That file isn\'t a Judo Dojo backup.' }; }
  const b = raw as Partial<Backup>;
  if (!b || b.app !== 'judo-dojo' || b.version !== 1 || !b.data || typeof b.data !== 'object')
    return { ok: false, error: 'That file isn\'t a Judo Dojo backup.' };
  const data: Record<string, string> = {};
  for (const [k, v] of Object.entries(b.data)) {
    if (!k.startsWith(PREFIX)) continue;
    if (typeof v !== 'string') return { ok: false, error: 'The backup file is damaged.' };
    data[k] = v;
  }
  return { ok: true, backup: { app: 'judo-dojo', version: 1, exportedAt: String(b.exportedAt ?? ''), data } };
}

export function restoreBackup(store: Storage, b: Backup): void {
  const old: string[] = [];
  for (let i = 0; i < store.length; i++) { const k = store.key(i); if (k && k.startsWith(PREFIX)) old.push(k); }
  old.forEach(k => store.removeItem(k));
  for (const [k, v] of Object.entries(b.data)) store.setItem(k, v);
}

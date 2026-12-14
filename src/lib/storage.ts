const PREFIX = 'judo:v1:';
const memory = new Map<string, string>();

export function load<T>(key: string, fallback: T): T {
  const k = PREFIX + key;
  let raw: string | null = memory.get(k) ?? null;
  if (raw === null) {
    try { raw = localStorage.getItem(k); } catch { raw = null; }
  }
  if (raw === null) return fallback;
  try { return JSON.parse(raw) as T; } catch { return fallback; }
}

export function save<T>(key: string, value: T): void {
  const k = PREFIX + key;
  const raw = JSON.stringify(value);
  memory.set(k, raw);
  try { localStorage.setItem(k, raw); } catch { /* private mode / quota: memory copy kept */ }
}

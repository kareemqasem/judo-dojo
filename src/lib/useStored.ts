import { useState } from 'preact/hooks';
import { load, save } from './storage';

export function useStored<T>(key: string, fallback: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => load(key, fallback));
  return [v, (nv: T) => { save(key, nv); setV(nv); }];
}

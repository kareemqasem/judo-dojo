export interface Belt { id: string; name: string; color: string; requirements: string[] }

export function progress(belt: Belt, done: Set<string>): number {
  if (belt.requirements.length === 0) return 0;
  const n = belt.requirements.filter(r => done.has(r)).length;
  return Math.round((n / belt.requirements.length) * 100);
}

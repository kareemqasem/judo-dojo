export function normalize(s: string): string {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[\s\-_'"]+/g, '');
}

export function searchItems<T>(items: T[], query: string, fields: (t: T) => string[]): T[] {
  const q = normalize(query);
  if (!q) return items;
  return items.filter(item => fields(item).some(f => normalize(f).includes(q)));
}

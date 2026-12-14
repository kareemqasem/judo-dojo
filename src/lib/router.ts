import { useEffect, useState } from 'preact/hooks';

const safeDecode = (s: string) => { try { return decodeURIComponent(s); } catch { return s; } };

export const parseHash = (hash: string): string[] =>
  (hash.replace(/^#\/?/, '') || 'home').split('/').map(safeDecode);

export function useRoute(): string[] {
  const read = () => parseHash(location.hash);
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => { setRoute(read()); window.scrollTo(0, 0); };
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return route;
}

export const go = (path: string) => { location.hash = '#/' + path; };

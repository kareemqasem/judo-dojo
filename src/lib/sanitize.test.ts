import { cleanEntries, cleanBelts, cleanGi } from './sanitize';
import { defaultSyllabus } from '../data/syllabus';

test('cleanEntries keeps only well-formed entries', () => {
  const good = { id: '1', date: '2026-12-01', drilled: 'a', randori: '', corrections: '', techniqueIds: ['o-goshi'] };
  expect(cleanEntries([null, {}, good, { ...good, id: '2', techniqueIds: 'x' }, 5])).toEqual([good]);
  expect(cleanEntries({ x: 1 })).toEqual([]);
});

test('cleanEntries drops non-string technique ids but keeps the entry', () => {
  const e = { id: '1', date: '2026-12-01', drilled: '', randori: '', corrections: '', techniqueIds: ['o-goshi', 3, null] };
  expect(cleanEntries([e])[0].techniqueIds).toEqual(['o-goshi']);
});

test('cleanBelts falls back to default when shape is wrong', () => {
  expect(cleanBelts([{}])).toEqual(defaultSyllabus);
  expect(cleanBelts('nope')).toEqual(defaultSyllabus);
  const ok = [{ id: 'y', name: 'Y', color: '#ff0', requirements: ['o-goshi'] }];
  expect(cleanBelts(ok)).toEqual(ok);
});

test('cleanGi only allows black, white, blue', () => {
  expect(cleanGi('red')).toBe('black');
  expect(cleanGi(null)).toBe('black');
  expect(cleanGi('white')).toBe('white');
});

test('cleanBelts only lets real hex colours through (no url() from a crafted backup)', () => {
  const evil = [
    { id: 'a', name: 'A', color: 'url(https://attacker.example/p)', requirements: ['o-goshi'] },
    { id: 'b', name: 'B', color: 'red; background-image: url(//x)', requirements: [] },
    { id: 'c', name: 'C', color: '#f2c200', requirements: [] },
    { id: 'd', name: 'D', color: '#FFF', requirements: [] },
  ];
  const out = cleanBelts(evil);
  expect(out.map(b => b.color)).toEqual(['#cccccc', '#cccccc', '#f2c200', '#FFF']);
  expect(out[0].requirements).toEqual(['o-goshi']); // the rest of the syllabus is kept
  expect(defaultSyllabus.every(b => /^#[0-9a-fA-F]{3,8}$/.test(b.color))).toBe(true);
});

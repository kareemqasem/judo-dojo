import { parseHash } from './router';

test('parses a normal hash', () => expect(parseHash('#/technique/o-goshi')).toEqual(['technique', 'o-goshi']));
test('empty hash goes home', () => expect(parseHash('')).toEqual(['home']));
test('malformed percent-encoding does not throw', () => expect(parseHash('#/technique/%E0')).toEqual(['technique', '%E0']));

export interface CultureTopic { id: string; title: string; body: string; quiz: { q: string; a: string; wrong: string[] }[] }

export const culture: CultureTopic[] = [
  { id: 'seiryoku-zenyo', title: 'Seiryoku-zen\'yō · maximum efficiency',
    body: 'Use your energy in the most efficient way. In a throw, that means breaking balance (kuzushi) so you don\'t need strength. Off the mat, it means using your time and effort wisely.',
    quiz: [{ q: 'What does Seiryoku-zen\'yō mean?', a: 'Maximum efficiency, minimum effort', wrong: ['Mutual welfare and benefit', 'Never give up', 'Respect your teacher'] }] },
  { id: 'jita-kyoei', title: 'Jita-kyōei · mutual welfare and benefit',
    body: 'You and your partner improve together. Uke lets you practise; you take care of uke. The same idea applies to your club and community.',
    quiz: [{ q: 'What does Jita-kyōei mean?', a: 'Mutual welfare and benefit', wrong: ['Maximum efficiency', 'The gentle way', 'Breaking balance'] }] },
  { id: 'etiquette-rei', title: 'Etiquette · rei (the bow)',
    body: 'Bow when you enter and leave the dojo, when you step on and off the tatami, and to your partner before and after practice. Keep your nails short, your gi clean, and don\'t wear jewellery on the mat.',
    quiz: [
      { q: 'When do you bow to your partner?', a: 'Before and after practising together', wrong: ['Only after you win', 'Only at gradings', 'Never — only to the sensei'] },
      { q: 'What is a kneeling bow called?', a: 'Zarei', wrong: ['Ritsurei', 'Seiza', 'Anza'] },
    ] },
  { id: 'tying-obi', title: 'Tying your obi',
    body: 'Find the middle of the belt and place it on your stomach. Wrap it around twice, cross the ends in front, tuck one end up under both layers, then tie a flat square knot. Both ends should hang the same length.',
    quiz: [{ q: 'What knot is used to tie the obi?', a: 'A flat square (reef) knot', wrong: ['A bow', 'A slip knot', 'A double granny knot'] }] },
  { id: 'belt-system', title: 'The belt system',
    body: 'Kano created the dan ranking system and the black belt for judo. Students (mudansha) hold kyu grades; graded judoka (yūdansha) hold dan grades starting at 1st dan black belt. The coloured kyu belts came later, popularised in Europe, and their colours vary by country. High dan grades may wear red-and-white (6th–8th dan) or red (9th–10th dan) belts.',
    quiz: [
      { q: 'What are the grades below black belt called?', a: 'Kyu', wrong: ['Dan', 'Gokyo', 'Kata'] },
      { q: 'Who created the dan ranking system and the black belt in judo?', a: 'Jigoro Kano', wrong: ['Anton Geesink', 'Morihei Ueshiba', 'The IJF'] },
    ] },
  { id: 'kata', title: 'Kata · the forms',
    body: 'Kata are fixed sequences done with a partner that preserve judo\'s principles. Nage-no-kata (throws) and Katame-no-kata (holds, strangles and locks) are usually the first ones learned, often required for black belt.',
    quiz: [{ q: 'Which kata shows the throws?', a: 'Nage-no-kata', wrong: ['Katame-no-kata', 'Ju-no-kata', 'Kime-no-kata'] }] },
  { id: 'ukemi', title: 'Ukemi · learning to fall',
    body: 'Before you learn to throw, you learn to fall. Good ukemi protects you and lets your partner practise fully — it\'s the foundation of safe judo.',
    quiz: [{ q: 'What is ukemi?', a: 'Breakfalling', wrong: ['Throwing practice', 'A pin', 'The judo uniform'] }] },
];

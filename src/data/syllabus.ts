import type { Belt } from '../lib/belt';
import { techniques } from './techniques';
import { WHITE_BELT } from '../lib/beltPlan';

const gokyo = (set: number) =>
  techniques.filter(t => t.gokyo?.set === set).sort((a, b) => a.gokyo!.order - b.gokyo!.order).map(t => t.id);

/** A generic Kodokan-Gokyo-based kyu progression. Syllabi differ by country and club — edit to match yours. */
export const defaultSyllabus: Belt[] = [
  WHITE_BELT,
  { id: 'yellow', name: 'Yellow · 5th kyu', color: '#e8c21c', requirements: [...gokyo(1).filter(id => !WHITE_BELT.requirements.includes(id)), 'ippon-seoi-nage', 'yoko-shiho-gatame'] },
  { id: 'orange', name: 'Orange · 4th kyu', color: '#e3802a', requirements: [...gokyo(2), 'kami-shiho-gatame', 'tate-shiho-gatame'] },
  { id: 'green', name: 'Green · 3rd kyu', color: '#3f8f4a', requirements: [...gokyo(3), 'kuzure-kesa-gatame', 'kata-gatame', 'nami-juji-jime'] },
  { id: 'blue', name: 'Blue · 2nd kyu', color: '#2f5fb0', requirements: [...gokyo(4), 'hadaka-jime', 'okuri-eri-jime', 'ude-hishigi-juji-gatame'] },
  { id: 'brown', name: 'Brown · 1st kyu', color: '#6b4226', requirements: [...gokyo(5), 'kata-ha-jime', 'ude-garami', 'ude-hishigi-ude-gatame'] },
];

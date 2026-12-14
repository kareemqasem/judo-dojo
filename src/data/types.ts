export type Group =
  | 'te-waza' | 'koshi-waza' | 'ashi-waza' | 'ma-sutemi-waza' | 'yoko-sutemi-waza'
  | 'osaekomi-waza' | 'shime-waza' | 'kansetsu-waza';

export interface Technique {
  id: string;
  name: string;
  kanji: string;
  meaning: string;
  pronunciation: string;
  group: Group;
  gokyo?: { set: 1 | 2 | 3 | 4 | 5; order: number };
  keyPoints: { kuzushi: string; tsukuri: string; kake: string };
  mistakes: string[];
  note?: string;
}

export const GROUP_LABELS: Record<Group, string> = {
  'te-waza': 'Te-waza · hand throws',
  'koshi-waza': 'Koshi-waza · hip throws',
  'ashi-waza': 'Ashi-waza · foot & leg throws',
  'ma-sutemi-waza': 'Ma-sutemi-waza · rear sacrifice',
  'yoko-sutemi-waza': 'Yoko-sutemi-waza · side sacrifice',
  'osaekomi-waza': 'Osaekomi-waza · pins',
  'shime-waza': 'Shime-waza · strangles',
  'kansetsu-waza': 'Kansetsu-waza · armlocks',
};

export const GROUPS = Object.keys(GROUP_LABELS) as Group[];
export const isGroundwork = (g: Group) => g === 'osaekomi-waza' || g === 'shime-waza' || g === 'kansetsu-waza';

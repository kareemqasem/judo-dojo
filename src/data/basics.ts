// White-belt foundations: etiquette, posture, grip, footwork, breakfalls and kuzushi.
// Same coach-card idea as the throw schematics: a picture, a caption and 3 checkpoints per step.
// Drawing box 0–200 (ground line y=150). One figure = you (tori); a second figure only where a partner matters.

import { schematics, type Arrow, type FeetMap, type Pose } from './schematics';

export type BasicCategory = 'etiquette' | 'posture' | 'grip' | 'footwork' | 'ukemi' | 'principle';
export const BASIC_CATEGORIES: BasicCategory[] = ['etiquette', 'posture', 'grip', 'footwork', 'ukemi', 'principle'];

export interface BasicStep {
  title: string;
  caption: string;
  checks: [string, string, string];
  body?: { tori: Pose; uke?: Pose; grips?: [number, number][]; arrows?: Arrow[] };
  feet?: FeetMap;
}
export interface Basic { id: string; name: string; kanji: string; meaning: string; category: BasicCategory; summary: string; safety?: string; steps: BasicStep[] }

type P = [number, number];
const pose = (head: P, neck: P, hip: P, nK: P, nF: P, fK: P, fF: P, nE: P, nH: P, fE: P, fH: P): Pose => ({ head, neck, hip, nK, nF, fK, fF, nE, nH, fE, fH });
const tori = (x: number, y: number, side: 'L' | 'R', rot = 0, ghost?: boolean) => ({ who: 'tori' as const, side, x, y, rot, ghost });

const ATTENTION = pose([100, 36], [100, 50], [100, 94], [98, 122], [97, 150], [102, 122], [103, 150], [96, 72], [95, 96], [104, 72], [105, 96]);
const BOW = pose([122, 48], [114, 58], [100, 94], [98, 122], [97, 150], [102, 122], [103, 150], [112, 76], [110, 98], [116, 76], [114, 98]);
const SHIZENTAI = pose([100, 36], [100, 50], [100, 94], [90, 122], [86, 150], [110, 122], [114, 150], [90, 74], [96, 92], [110, 74], [104, 92]);
const JIGOTAI = pose([100, 54], [100, 66], [100, 104], [80, 124], [72, 150], [120, 124], [128, 150], [86, 84], [96, 96], [114, 84], [104, 96]);

const osotoKuzushi = schematics['osoto-gari'][1];
const ogoshiKuzushi = schematics['o-goshi'][1];
const grip = schematics['osoto-gari'][0];

// shared feet maps
const stanceFeet: FeetMap = { prints: [tori(84, 120, 'L'), tori(116, 120, 'R')], paths: [], arrows: [] };

export const basics: Basic[] = [
  {
    id: 'rei', name: 'Rei', kanji: '礼', meaning: 'The bow', category: 'etiquette',
    summary: 'Respect first. You bow entering the dojo, stepping on and off the mat, and to your partner before and after practice.',
    steps: [
      { title: 'Stand at attention', caption: 'Heels together, toes slightly apart, arms straight at your sides. Look ahead.',
        checks: ['Heels together', 'Hands flat at your sides', 'Stand tall, eyes forward'], body: { tori: ATTENTION } },
      { title: 'Bow (ritsurei)', caption: 'Bend from the hips to about 30°. Let your hands slide down to the front of your thighs. Pause for a breath.',
        checks: ['Bend from the hips, back straight', 'About 30°, not a deep dive', 'Hands slide to the front of your thighs'],
        body: { tori: BOW, arrows: [{ from: [104, 34], to: [126, 38], label: 'about 30°', labelAt: [128, 32] }] } },
      { title: 'When to bow', caption: 'Bow entering and leaving the dojo, stepping on and off the tatami, and to your partner — then say “Onegaishimasu” before and “Arigatō gozaimashita” after.',
        checks: ['Dojo door: in and out', 'Edge of the mat: on and off', 'Partner: before and after'], body: { tori: ATTENTION } },
    ],
  },
  {
    id: 'shizentai', name: 'Shizentai', kanji: '自然体', meaning: 'Natural posture', category: 'posture',
    summary: 'Your base for attacking: upright, relaxed and ready to move in any direction.',
    steps: [
      { title: 'Feet and knees', caption: 'Feet about shoulder-width apart, weight evenly on the balls of both feet, knees soft — not locked.',
        checks: ['Feet shoulder-width', 'Weight on the balls of your feet', 'Knees slightly bent'], body: { tori: SHIZENTAI }, },
      { title: 'Upper body', caption: 'Back straight, shoulders relaxed, head up. From here you can step forward, back or sideways instantly.',
        checks: ['Back straight, not bent forward', 'Shoulders relaxed', 'Eyes on your partner\'s chest'], feet: stanceFeet },
    ],
  },
  {
    id: 'jigotai', name: 'Jigotai', kanji: '自護体', meaning: 'Defensive posture', category: 'posture',
    summary: 'A low, wide stance to defend. Useful for a moment — stay in it too long and you can\'t attack.',
    steps: [
      { title: 'Widen and lower', caption: 'Step your feet wide, bend your knees and drop your hips. Keep your back straight.',
        checks: ['Feet wider than your shoulders', 'Hips low, knees bent', 'Back straight'], body: { tori: JIGOTAI } },
      { title: 'Back to shizentai', caption: 'Use jigotai to stop a throw, then come back up to shizentai. Judo rewards attacking posture.',
        checks: ['Defend, then stand up again', 'Don\'t bend forward at the waist', 'Avoid staying low (it can earn a shido)'],
        body: { tori: SHIZENTAI } },
    ],
  },
  {
    id: 'kumikata', name: 'Kumikata', kanji: '組み方', meaning: 'Gripping', category: 'grip',
    summary: 'The standard right-handed grip that every throw in this app starts from.',
    steps: [
      { title: 'Lapel hand', caption: 'Your right hand takes uke\'s left lapel at about collarbone height, thumb inside.',
        checks: ['Right hand on the left lapel', 'Collarbone height', 'Grip firm, not stiff'], body: { tori: grip.tori, uke: grip.uke, grips: [[106, 58]] } },
      { title: 'Sleeve hand', caption: 'Your left hand takes uke\'s right sleeve, on the outside, just below the elbow.',
        checks: ['Left hand on the right sleeve', 'Just below the elbow', 'Pinch with little fingers'], body: { tori: grip.tori, uke: grip.uke, grips: [[104, 80]] } },
      { title: 'Ready', caption: 'Both hands on, elbows down, upright in shizentai. Your hands steer, your legs move.',
        checks: ['Elbows down, not flared', 'Upright posture', 'Relax until you attack'], body: { tori: grip.tori, uke: grip.uke, grips: [[106, 58], [104, 80]] } },
    ],
  },
  {
    id: 'tsugi-ashi', name: 'Tsugi-ashi', kanji: '継ぎ足', meaning: 'Following-foot step', category: 'footwork',
    summary: 'Judo\'s basic way of moving: one foot leads, the other follows, and your feet never cross.',
    steps: [
      { title: 'Start', caption: 'Stand in shizentai with your right foot slightly forward.',
        checks: ['Weight centred', 'Right foot slightly ahead', 'Knees soft'], feet: { prints: [tori(112, 110, 'R'), tori(88, 140, 'L')], paths: [], arrows: [] } },
      { title: 'Lead foot slides', caption: '① Slide your right foot forward, sole skimming the mat.',
        checks: ['Slide, don\'t lift high', 'Short steps', 'Stay upright'],
        feet: { prints: [tori(112, 110, 'R', 0, true), tori(112, 64, 'R'), tori(88, 140, 'L')], paths: [{ d: 'M112,96 L112,80', n: 1, at: [134, 88] }], arrows: [] } },
      { title: 'Back foot follows', caption: '② Slide your left foot up behind it. It never passes the front foot.',
        checks: ['Back foot never passes the front', 'Same distance between feet', 'Head stays level'],
        feet: { prints: [tori(112, 64, 'R'), tori(88, 140, 'L', 0, true), tori(88, 94, 'L')], paths: [{ d: 'M88,126 L88,110', n: 2, at: [64, 118] }], arrows: [] } },
    ],
  },
  {
    id: 'tai-sabaki', name: 'Tai-sabaki', kanji: '体捌き', meaning: 'Body turning', category: 'footwork',
    summary: 'Turning your whole body as one unit — the turn you use to get in for hip and shoulder throws.',
    steps: [
      { title: 'Start', caption: 'Shizentai, facing your partner.',
        checks: ['Feet shoulder-width', 'Weight centred', 'Upright'], feet: stanceFeet },
      { title: 'Pivot', caption: '① Pivot on your right foot and ② swing your left foot behind you in a half circle, turning your back toward where your partner stands.',
        checks: ['Pivot on the ball of your foot', 'Hips and shoulders turn together', 'Feet end parallel'],
        feet: { prints: [tori(84, 120, 'L', 0, true), tori(116, 120, 'R', 180), tori(84, 70, 'L', 180)], paths: [{ d: 'M84,106 C40,110 40,80 78,72', n: 2, at: [34, 96] }, { d: 'M126,108 A12 12 0 1 0 128,128', n: 1, at: [150, 120] }], arrows: [] } },
    ],
  },
  {
    id: 'ushiro-ukemi', name: 'Ushiro-ukemi', kanji: '後受身', meaning: 'Backward breakfall', category: 'ukemi',
    summary: 'Falling backward safely: round back, tucked chin and a strong slap with both arms.',
    safety: 'Start from sitting, then crouching, then standing. Never let your head touch the mat.',
    steps: [
      { title: 'Sit', caption: 'Sit with your legs out, arms forward and chin on your chest.',
        checks: ['Chin on chest — look at your belt', 'Arms forward', 'Back rounded'],
        body: { tori: pose([80, 96], [84, 108], [96, 140], [124, 132], [150, 144], [122, 136], [148, 146], [104, 104], [122, 100], [102, 108], [120, 104]) } },
      { title: 'Roll back', caption: 'Roll back onto your rounded back, keeping your chin tucked.',
        checks: ['Roll like a rocking chair', 'Chin stays tucked', 'Arms ready to slap'],
        body: { tori: pose([70, 112], [78, 122], [100, 140], [120, 118], [140, 110], [118, 122], [138, 114], [92, 110], [104, 98], [90, 114], [102, 102]), arrows: [{ from: [60, 96], to: [76, 104], label: 'chin tucked', labelAt: [18, 92] }] } },
      { title: 'Slap the mat', caption: 'As your back rounds onto the mat, slap with both arms at about 45° from your body, palms down.',
        checks: ['Arms hit at 45°, palms flat', 'Slap and rebound — don\'t keep the arms down', 'Head stays off the mat'],
        body: { tori: pose([62, 128], [74, 134], [104, 140], [120, 112], [138, 102], [116, 116], [134, 108], [80, 146], [96, 150], [76, 148], [90, 151]), arrows: [{ from: [110, 158], to: [98, 151], label: 'slap!', labelAt: [114, 162] }] } },
      { title: 'From crouching', caption: 'When it\'s easy from sitting, start from a crouch: sit back close to your heels, then roll and slap.',
        checks: ['Sit close to your heels', 'Same round back and tucked chin', 'Progress to standing with your coach'],
        body: { tori: pose([110, 74], [106, 86], [98, 118], [116, 112], [108, 150], [112, 116], [104, 150], [120, 98], [132, 92], [116, 100], [128, 96]), arrows: [{ from: [92, 124], to: [72, 140], label: 'sit back', labelAt: [40, 126] }] } },
    ],
  },
  {
    id: 'yoko-ukemi', name: 'Yoko-ukemi', kanji: '横受身', meaning: 'Side breakfall', category: 'ukemi',
    summary: 'The fall you\'ll use most — after most throws you land on your side.',
    safety: 'Learn it lying down first, then from squatting. Keep your head up off the mat.',
    steps: [
      { title: 'Swing the leg across', caption: 'Swing your right leg across in front of your left, right arm across your body.',
        checks: ['Leg swings across, not out', 'Arm across your chest', 'Bend the standing knee'],
        body: { tori: pose([100, 36], [100, 50], [100, 94], [114, 118], [128, 136], [100, 122], [98, 150], [108, 66], [94, 80], [108, 72], [110, 94]) } },
      { title: 'Sit low', caption: 'Sink down on your standing leg so you fall from low, not from full height.',
        checks: ['Sit down close to your heel', 'Chin tucked', 'Right arm ready'],
        body: { tori: pose([100, 80], [98, 92], [96, 128], [118, 128], [140, 142], [110, 130], [100, 150], [112, 96], [100, 104], [106, 100], [104, 112]) } },
      { title: 'Land and slap', caption: 'Land on your right side and slap the mat with your right arm at about 45°, palm down.',
        checks: ['Slap at 45°, palm flat', 'Land on your side, not your back', 'Head off the mat'],
        body: { tori: pose([56, 132], [68, 136], [104, 140], [126, 130], [146, 144], [122, 134], [142, 146], [84, 150], [100, 151], [76, 144], [78, 132]), arrows: [{ from: [112, 160], to: [100, 152], label: 'slap!', labelAt: [116, 164] }] } },
    ],
  },
  {
    id: 'mae-ukemi', name: 'Mae-ukemi', kanji: '前受身', meaning: 'Forward breakfall', category: 'ukemi',
    summary: 'Falling flat forward on your forearms — protects your face and chest.',
    safety: 'Start from kneeling. Turn your face to the side and keep your stomach off the mat.',
    steps: [
      { title: 'Kneel, arms up', caption: 'Kneel upright. Raise your forearms in front of your face in a triangle, palms forward.',
        checks: ['Kneel upright', 'Forearms form a triangle', 'Palms face forward'],
        body: { tori: pose([100, 64], [100, 76], [100, 114], [104, 148], [80, 150], [108, 148], [84, 150], [116, 80], [118, 62], [114, 82], [116, 64]) } },
      { title: 'Fall forward', caption: 'Fall forward as one straight piece from the knees.',
        checks: ['Body stays straight', 'Don\'t reach out with straight arms', 'Turn your face to the side'],
        body: { tori: pose([136, 92], [126, 98], [98, 118], [104, 148], [80, 150], [108, 148], [84, 150], [140, 112], [152, 120], [138, 114], [150, 124]) } },
      { title: 'Land on forearms', caption: 'Land on your forearms and palms at the same time. Your stomach and face stay off the mat.',
        checks: ['Forearms and palms land together', 'Stomach off the mat', 'Face turned to the side'],
        body: { tori: pose([148, 130], [136, 136], [96, 128], [100, 148], [76, 150], [104, 148], [80, 150], [140, 148], [160, 149], [136, 149], [156, 150]) } },
    ],
  },
  {
    id: 'zenpo-kaiten-ukemi', name: 'Zenpō-kaiten-ukemi', kanji: '前方回転受身', meaning: 'Forward rolling breakfall', category: 'ukemi',
    summary: 'Rolling over one shoulder and finishing with a side breakfall — for big throws.',
    safety: 'Roll over the shoulder, never over your head or neck. Learn it slowly from kneeling with your coach.',
    steps: [
      { title: 'Step and place hands', caption: 'Right foot forward. Place your right hand on the mat, fingers pointing back toward you, and your left hand in front.',
        checks: ['Right arm makes a curve like a wheel', 'Look under your left arm', 'Tuck your chin'],
        body: { tori: pose([110, 62], [106, 74], [94, 110], [110, 128], [118, 150], [86, 130], [76, 150], [122, 104], [132, 140], [120, 100], [136, 128]) } },
      { title: 'Roll over the shoulder', caption: 'Push off and roll diagonally from your right shoulder to your left hip, like a wheel.',
        checks: ['Shoulder to opposite hip', 'Head never touches the mat', 'Stay round'],
        body: { tori: pose([118, 128], [116, 118], [110, 92], [90, 74], [78, 92], [96, 72], [84, 90], [128, 138], [140, 146], [124, 124], [134, 120]) } },
      { title: 'Finish with a side slap', caption: 'Come out on your left side and slap with your left arm, as in yoko-ukemi.',
        checks: ['Slap at 45°', 'Legs apart, not stacked', 'Head up'],
        body: { tori: pose([56, 132], [68, 136], [104, 140], [126, 130], [146, 144], [122, 134], [142, 146], [84, 150], [100, 151], [76, 144], [78, 132]) } },
    ],
  },
  {
    id: 'kuzushi', name: 'Kuzushi', kanji: '崩し', meaning: 'Breaking balance', category: 'principle',
    summary: 'The heart of judo: move your partner\'s weight off balance first, so the throw needs little strength.',
    steps: [
      { title: 'Eight directions', caption: 'Happō-no-kuzushi: you can break uke\'s balance in eight directions — forward, back, both sides and the four corners.',
        checks: ['Forward and back', 'Left and right', 'The four corners'],
        feet: {
          prints: [{ who: 'uke', side: 'R', x: 84, y: 100, rot: 0 }, { who: 'uke', side: 'L', x: 116, y: 100, rot: 0 }],
          paths: [],
          arrows: [[100, 74, 100, 22], [100, 126, 100, 178], [70, 100, 20, 100], [130, 100, 180, 100], [76, 78, 36, 38], [124, 78, 164, 38], [76, 122, 36, 162], [124, 122, 164, 162]]
            .map(([a, b, c, d]) => ({ from: [a, b] as P, to: [c, d] as P })),
        } },
      { title: 'Backward (ōsoto-gari)', caption: 'Push uke back onto their heel — their weight can\'t move, so their leg is easy to reap.',
        checks: ['Push up and back', 'Weight onto one heel', 'Then attack that leg'],
        body: { tori: osotoKuzushi.tori, uke: osotoKuzushi.uke, grips: osotoKuzushi.grips, arrows: osotoKuzushi.arrows } },
      { title: 'Forward (ō-goshi)', caption: 'Pull uke forward onto their toes — now they fall over your hip easily.',
        checks: ['Pull forward and slightly up', 'Uke rises onto their toes', 'Then turn in'],
        body: { tori: ogoshiKuzushi.tori, uke: ogoshiKuzushi.uke, grips: ogoshiKuzushi.grips, arrows: ogoshiKuzushi.arrows } },
    ],
  },
];

const byId = new Map(basics.map(b => [b.id, b]));
export const getBasic = (id: string): Basic | undefined => byId.get(id);

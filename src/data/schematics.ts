// Coach-card schematics: side-on body view + top-down footwork map + 3 checkpoints.
// Drawing box is 0–200 × 0–170 (body) and 0–200 × 0–200 (feet). Ground line y=150.
// Tori = you (dark gi), uke = partner (white gi). Right-handed (migi) versions.

export type Phase = 'grip' | 'kuzushi' | 'tsukuri' | 'kake' | 'finish';
export const PHASE_ORDER: Phase[] = ['grip', 'kuzushi', 'tsukuri', 'kake', 'finish'];
export const PHASE_LABEL: Record<Phase, string> = {
  grip: 'Grip', kuzushi: 'Kuzushi', tsukuri: 'Tsukuri', kake: 'Kake', finish: 'Finish',
};

type P = [number, number];
/** n = near (facing the viewer), f = far. K knee, F foot, E elbow, H hand. */
export interface Pose { head: P; neck: P; hip: P; nK: P; nF: P; fK: P; fF: P; nE: P; nH: P; fE: P; fH: P }
export interface Arrow { from: P; to: P; label?: string; labelAt?: P }
export interface FootPrint { who: 'tori' | 'uke'; side: 'L' | 'R'; x: number; y: number; rot: number; ghost?: boolean }
export interface FootPath { d: string; n?: number; at?: P; solid?: boolean }
export interface FeetMap { prints: FootPrint[]; paths: FootPath[]; arrows: Arrow[] }
export interface Frame {
  phase: Phase; caption: string; checks: [string, string, string];
  tori: Pose; uke: Pose; grips: P[]; arrows: Arrow[]; feet: FeetMap;
}

// ── shared pieces
const GRIP_TORI: Pose = { head: [76, 36], neck: [78, 50], hip: [78, 94], nK: [72, 122], nF: [68, 150], fK: [84, 122], fF: [88, 150], nE: [90, 74], nH: [104, 80], fE: [92, 62], fH: [106, 58] };
const GRIP_UKE: Pose = { head: [124, 36], neck: [122, 50], hip: [122, 94], nK: [128, 122], nF: [132, 150], fK: [116, 122], fF: [112, 150], nE: [110, 74], nH: [98, 80], fE: [108, 62], fH: [96, 58] };
const start = (): FootPrint[] => [
  { who: 'uke', side: 'R', x: 72, y: 70, rot: 0 }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 },
  { who: 'tori', side: 'L', x: 72, y: 140, rot: 0 }, { who: 'tori', side: 'R', x: 128, y: 140, rot: 0 },
];
const gripFrame = (caption: string): Frame => ({
  phase: 'grip', caption,
  checks: ['Right hand on uke\'s left lapel, about collarbone height', 'Left hand on uke\'s right sleeve, at the elbow', 'Upright posture, knees soft'],
  tori: GRIP_TORI, uke: GRIP_UKE, grips: [[106, 58], [104, 80]], arrows: [],
  feet: { prints: start(), paths: [], arrows: [] },
});

// ── Ōsoto-gari
const osoto: Frame[] = [
  gripFrame('Standard right grip: right hand on uke\'s left lapel, left hand on uke\'s right sleeve. Square up.'),
  {
    phase: 'kuzushi',
    caption: 'Step your left foot beside uke\'s right foot. Pull the sleeve down, push the lapel up and back — uke\'s weight goes onto their right heel.',
    checks: ['Left foot lands beside uke\'s right foot, toes forward', 'Sleeve pulled down to your hip', 'Uke\'s weight on their right heel'],
    tori: { head: [96, 38], neck: [94, 52], hip: [88, 94], nK: [80, 122], nF: [74, 150], fK: [100, 122], fF: [106, 150], nE: [100, 84], nH: [90, 94], fE: [108, 58], fH: [120, 50] },
    uke: { head: [142, 40], neck: [136, 52], hip: [126, 94], nK: [132, 122], nF: [136, 150], fK: [122, 122], fF: [120, 150], nE: [118, 80], nH: [104, 92], fE: [124, 62], fH: [112, 58] },
    grips: [[120, 50], [92, 94]],
    arrows: [{ from: [148, 42], to: [172, 30], label: 'push back', labelAt: [150, 54] }, { from: [96, 98], to: [84, 112], label: 'pull', labelAt: [52, 110] }],
    feet: {
      prints: [{ who: 'tori', side: 'L', x: 72, y: 140, rot: 0, ghost: true }, { who: 'uke', side: 'R', x: 72, y: 70, rot: 0 }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 }, { who: 'tori', side: 'L', x: 44, y: 80, rot: -5 }, { who: 'tori', side: 'R', x: 128, y: 140, rot: 0 }],
      paths: [{ d: 'M72,126 C60,110 46,100 44,96', n: 1, at: [30, 104] }],
      arrows: [{ from: [90, 70], to: [58, 34], label: 'weight', labelAt: [94, 44] }],
    },
  },
  {
    phase: 'tsukuri',
    caption: 'Chest to chest. Lean forward and swing your right leg past uke\'s right leg, toes pointed.',
    checks: ['Chest touching uke\'s chest', 'Your head past uke\'s shoulder', 'Right leg swings past uke\'s leg, toes pointed'],
    tori: { head: [118, 44], neck: [110, 56], hip: [98, 96], nK: [116, 110], nF: [134, 118], fK: [102, 124], fF: [104, 150], nE: [106, 84], nH: [96, 94], fE: [122, 58], fH: [132, 52] },
    uke: { head: [156, 48], neck: [146, 58], hip: [132, 96], nK: [136, 124], nF: [140, 150], fK: [128, 124], fF: [124, 150], nE: [130, 80], nH: [114, 92], fE: [136, 66], fH: [124, 58] },
    grips: [[132, 52], [98, 94]],
    arrows: [{ from: [140, 110], to: [148, 100] }],
    feet: {
      prints: [{ who: 'tori', side: 'R', x: 128, y: 140, rot: 0, ghost: true }, { who: 'uke', side: 'R', x: 72, y: 70, rot: 0 }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 }, { who: 'tori', side: 'L', x: 44, y: 80, rot: -5 }, { who: 'tori', side: 'R', x: 84, y: 36, rot: 15 }],
      paths: [{ d: 'M126,126 C124,90 98,52 86,48', n: 2, at: [112, 96] }], arrows: [],
    },
  },
  {
    phase: 'kake',
    caption: 'Reap uke\'s right leg backward with the back of your thigh. Head drives down, leg sweeps up high.',
    checks: ['Reap with the back of your thigh, not your heel', 'Your head and chest drive down', 'Supporting leg stays slightly bent'],
    tori: { head: [134, 66], neck: [124, 72], hip: [104, 98], nK: [90, 104], nF: [70, 86], fK: [104, 124], fF: [104, 150], nE: [114, 92], nH: [106, 100], fE: [136, 80], fH: [148, 80] },
    uke: { head: [172, 82], neck: [162, 86], hip: [146, 110], nK: [132, 98], nF: [118, 84], fK: [146, 128], fF: [150, 150], nE: [150, 96], nH: [132, 98], fE: [160, 96], fH: [150, 84] },
    grips: [[148, 80]],
    arrows: [{ from: [86, 110], to: [64, 74], label: 'reap', labelAt: [50, 104] }],
    feet: {
      prints: [{ who: 'uke', side: 'R', x: 72, y: 70, rot: 0, ghost: true }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 }, { who: 'tori', side: 'L', x: 44, y: 80, rot: -5 }, { who: 'tori', side: 'R', x: 84, y: 36, rot: 15, ghost: true }],
      paths: [{ d: 'M86,48 C96,90 96,130 90,166', n: 3, at: [110, 120], solid: true }], arrows: [],
    },
  },
  {
    phase: 'finish',
    caption: 'Uke lands on their back. Keep hold of the sleeve so uke can breakfall safely. Stay balanced.',
    checks: ['Keep the sleeve grip — pull up, don\'t let go', 'You stay on your feet, balanced', 'Uke lands flat on their back'],
    tori: { head: [110, 46], neck: [108, 58], hip: [102, 98], nK: [96, 124], nF: [92, 150], fK: [110, 124], fF: [114, 150], nE: [122, 90], nH: [134, 112], fE: [116, 74], fH: [118, 86] },
    uke: { head: [176, 138], neck: [164, 140], hip: [132, 142], nK: [112, 128], nF: [96, 144], fK: [116, 136], fF: [100, 146], nE: [150, 126], nH: [136, 114], fE: [172, 148], fH: [188, 146] },
    grips: [[134, 112]], arrows: [],
    feet: { prints: [{ who: 'tori', side: 'L', x: 44, y: 80, rot: -5 }, { who: 'tori', side: 'R', x: 84, y: 120, rot: 0 }], paths: [], arrows: [] },
  },
];

// ── shared turn-in footwork for hip / shoulder throws
const turnFeet = (deep: boolean): { step1: FeetMap; step2: FeetMap; throw: FeetMap; finish: FeetMap } => {
  const rx = deep ? 86 : 82, lx = deep ? 114 : 118;
  return {
    step1: {
      prints: [{ who: 'uke', side: 'R', x: 72, y: 70, rot: 0 }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 }, { who: 'tori', side: 'R', x: 128, y: 140, rot: 0, ghost: true }, { who: 'tori', side: 'R', x: rx, y: 98, rot: 135 }, { who: 'tori', side: 'L', x: 72, y: 140, rot: 0 }],
      paths: [{ d: `M126,126 C120,110 ${rx + 14},104 ${rx + 8},100`, n: 1, at: [134, 112] }],
      arrows: [{ from: [72, 56], to: [50, 112], label: 'pull', labelAt: [20, 120] }],
    },
    step2: {
      prints: [{ who: 'uke', side: 'R', x: 72, y: 70, rot: 0 }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0 }, { who: 'tori', side: 'L', x: 72, y: 140, rot: 0, ghost: true }, { who: 'tori', side: 'R', x: rx, y: 98, rot: 180 }, { who: 'tori', side: 'L', x: lx, y: 98, rot: 180 }],
      paths: [{ d: `M72,126 C80,170 140,160 ${lx},112`, n: 2, at: [150, 150] }], arrows: [],
    },
    throw: {
      prints: [{ who: 'uke', side: 'R', x: 72, y: 70, rot: 0, ghost: true }, { who: 'uke', side: 'L', x: 128, y: 70, rot: 0, ghost: true }, { who: 'tori', side: 'R', x: rx, y: 98, rot: 180 }, { who: 'tori', side: 'L', x: lx, y: 98, rot: 180 }],
      paths: [{ d: 'M110,40 C150,60 150,150 60,170', n: 3, at: [160, 110], solid: true }], arrows: [],
    },
    finish: {
      prints: [{ who: 'tori', side: 'R', x: rx, y: 98, rot: 180 }, { who: 'tori', side: 'L', x: lx, y: 98, rot: 180 }],
      paths: [], arrows: [{ from: [100, 130], to: [100, 180], label: 'uke lands here', labelAt: [108, 170] }],
    },
  };
};

// ── Ō-goshi
const og = turnFeet(false);
const UKE_FINISH: Pose = { head: [44, 140], neck: [56, 140], hip: [88, 142], nK: [108, 128], nF: [122, 144], fK: [104, 136], fF: [118, 146], nE: [66, 124], nH: [80, 112], fE: [50, 150], fH: [36, 148] };
const TORI_FINISH: Pose = { head: [104, 48], neck: [104, 60], hip: [110, 98], nK: [106, 124], nF: [102, 150], fK: [118, 124], fF: [122, 150], nE: [94, 88], nH: [82, 110], fE: [112, 76], fH: [104, 88] };
const UKE_ON_TOES: Pose = { head: [112, 34], neck: [116, 48], hip: [126, 92], nK: [122, 122], nF: [118, 150], fK: [132, 122], fF: [134, 150], nE: [104, 62], nH: [92, 60], fE: [106, 70], fH: [96, 74] };

const ogoshi: Frame[] = [
  gripFrame('Standard right grip. Then you\'ll release the lapel to wrap your right arm around uke\'s back.'),
  {
    phase: 'kuzushi',
    caption: 'Pull uke forward onto their toes with the sleeve hand as you step your right foot in front of uke\'s right foot.',
    checks: ['Uke up on their toes, leaning forward', 'Right foot steps in, toes pointing inward', 'Sleeve hand pulls forward and slightly up'],
    tori: { head: [84, 40], neck: [84, 52], hip: [82, 94], nK: [92, 122], nF: [98, 150], fK: [74, 122], fF: [70, 150], nE: [72, 76], nH: [62, 70], fE: [98, 60], fH: [110, 56] },
    uke: UKE_ON_TOES, grips: [[62, 70]],
    arrows: [{ from: [112, 28], to: [86, 18], label: 'forward', labelAt: [118, 22] }],
    feet: og.step1,
  },
  {
    phase: 'tsukuri',
    caption: 'Turn in. Bend your knees so your hips are lower than uke\'s and fully across. Right arm wraps around uke\'s back.',
    checks: ['Hips lower than uke\'s hips', 'Hips all the way across uke\'s front', 'Right arm around uke\'s waist, not the neck'],
    tori: { head: [100, 52], neck: [104, 64], hip: [116, 104], nK: [104, 126], nF: [104, 150], fK: [124, 126], fF: [126, 150], nE: [130, 86], nH: [138, 84], fE: [90, 76], fH: [80, 84] },
    uke: { head: [100, 34], neck: [110, 44], hip: [134, 86], nK: [134, 118], nF: [132, 150], fK: [142, 118], fF: [144, 150], nE: [94, 60], nH: [82, 80], fE: [104, 58], fH: [100, 62] },
    grips: [[80, 84], [138, 84]], arrows: [],
    feet: og.step2,
  },
  {
    phase: 'kake',
    caption: 'Straighten your legs to lift uke onto your hip, then turn your head and shoulders to throw uke over the hip.',
    checks: ['Legs straighten to lift', 'Turn your head toward the sleeve hand', 'Uke rolls over your hip, not your back'],
    tori: { head: [82, 78], neck: [90, 82], hip: [112, 96], nK: [108, 122], nF: [104, 150], fK: [120, 122], fF: [122, 150], nE: [112, 76], nH: [122, 66], fE: [80, 94], fH: [72, 104] },
    uke: { head: [70, 64], neck: [82, 62], hip: [122, 66], nK: [142, 52], nF: [160, 40], fK: [146, 62], fF: [166, 56], nE: [70, 82], nH: [70, 100], fE: [84, 76], fH: [92, 80] },
    grips: [[72, 104]],
    arrows: [{ from: [150, 30], to: [176, 44] }, { from: [60, 54], to: [44, 86], label: 'turn', labelAt: [24, 54] }],
    feet: og.throw,
  },
  {
    phase: 'finish',
    caption: 'Uke lands on their back in front of you. Keep the sleeve so they can breakfall. Stay upright.',
    checks: ['Keep the sleeve grip', 'You stay on your feet', 'Uke lands in front of you, flat on the back'],
    tori: TORI_FINISH, uke: UKE_FINISH, grips: [[82, 110]], arrows: [],
    feet: og.finish,
  },
];

// ── Ippon-seoi-nage
const is = turnFeet(true);
const ippon: Frame[] = [
  gripFrame('Standard right grip. Your right hand will let go of the lapel to hook under uke\'s right arm.'),
  {
    phase: 'kuzushi',
    caption: 'Pull uke forward and up onto their toes with the sleeve. Step your right foot in and drive your right elbow toward uke\'s armpit.',
    checks: ['Sleeve hand pulls up and forward like checking a watch', 'Right elbow heads for uke\'s armpit', 'Uke on their toes'],
    tori: { head: [84, 40], neck: [84, 52], hip: [82, 94], nK: [92, 122], nF: [98, 150], fK: [74, 122], fF: [70, 150], nE: [96, 66], nH: [104, 54], fE: [72, 70], fH: [62, 62] },
    uke: UKE_ON_TOES, grips: [[62, 62]],
    arrows: [{ from: [112, 28], to: [86, 18], label: 'up & forward', labelAt: [114, 22] }],
    feet: is.step1,
  },
  {
    phase: 'tsukuri',
    caption: 'Turn in low with your back tight against uke. Trap uke\'s right arm in the crook of your right elbow, deep in the armpit.',
    checks: ['Knees well bent, hips below uke\'s belt', 'Elbow tight in uke\'s armpit', 'No gap between your back and uke'],
    tori: { head: [96, 60], neck: [100, 70], hip: [116, 106], nK: [102, 128], nF: [102, 150], fK: [126, 128], fF: [128, 150], nE: [98, 52], nH: [90, 66], fE: [82, 80], fH: [74, 90] },
    uke: { head: [100, 30], neck: [108, 42], hip: [134, 86], nK: [134, 118], nF: [130, 150], fK: [142, 118], fF: [144, 150], nE: [96, 54], nH: [80, 80], fE: [110, 58], fH: [104, 64] },
    grips: [[74, 90], [98, 52]], arrows: [],
    feet: is.step2,
  },
  {
    phase: 'kake',
    caption: 'Pull down with both hands, push up with your legs and bend forward. Uke goes over your right shoulder.',
    checks: ['Both hands pull down toward your left knee', 'Legs drive up as you bend', 'Uke goes over the shoulder, not to the side'],
    tori: { head: [76, 86], neck: [86, 88], hip: [112, 98], nK: [108, 124], nF: [104, 150], fK: [122, 124], fF: [124, 150], nE: [80, 74], nH: [72, 88], fE: [70, 96], fH: [66, 108] },
    uke: { head: [60, 84], neck: [72, 74], hip: [106, 50], nK: [130, 36], nF: [150, 28], fK: [124, 30], fF: [140, 20], nE: [66, 92], nH: [66, 106], fE: [80, 84], fH: [86, 90] },
    grips: [[66, 108]],
    arrows: [{ from: [158, 24], to: [180, 40] }, { from: [56, 100], to: [50, 126], label: 'pull down', labelAt: [18, 142] }],
    feet: is.throw,
  },
  {
    phase: 'finish',
    caption: 'Uke lands on their back in front of you. Keep the sleeve so they can breakfall. Recover your posture.',
    checks: ['Keep the sleeve grip', 'You stay on your feet', 'Uke lands flat on the back in front of you'],
    tori: TORI_FINISH, uke: UKE_FINISH, grips: [[82, 110]], arrows: [],
    feet: is.finish,
  },
];

export const schematics: Record<string, Frame[]> = {
  'osoto-gari': osoto,
  'o-goshi': ogoshi,
  'ippon-seoi-nage': ippon,
};

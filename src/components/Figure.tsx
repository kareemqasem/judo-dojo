import type { Arrow, FeetMap, Pose } from '../data/schematics';

export type GiColor = 'black' | 'blue' | 'white';
export const GI: Record<GiColor, { near: string; far: string; belt: string; text: string }> = {
  black: { near: '#1a1a1a', far: '#6b6f76', belt: '#e9e9e9', text: '#fff' },
  blue: { near: '#1f4fd1', far: '#7d97e3', belt: '#111', text: '#fff' },
  white: { near: '#ffffff', far: '#c9ccd3', belt: '#111', text: '#1b1f27' },
};
/** uke wears white, unless you do — then uke wears blue. */
export const ukeGi = (tori: GiColor): GiColor => (tori === 'white' ? 'blue' : 'white');

const OUT = '#1b1f27';
const RED = '#b3261e';
const pts = (a: [number, number][]) => 'M' + a.map(p => p.join(',')).join(' L');

function Limb({ p, fill, w }: { p: [number, number][]; fill: string; w: number }) {
  const d = pts(p);
  return (<>
    <path d={d} stroke={OUT} stroke-width={w + 3} fill="none" stroke-linecap="round" stroke-linejoin="round" />
    <path d={d} stroke={fill} stroke-width={w} fill="none" stroke-linecap="round" stroke-linejoin="round" />
  </>);
}

export function Body({ p, gi }: { p: Pose; gi: GiColor }) {
  const c = GI[gi];
  const [hx, hy] = p.head;
  return (
    <g>
      <Limb p={[p.neck, p.fE, p.fH]} fill={c.far} w={8} />
      <Limb p={[p.hip, p.fK, p.fF]} fill={c.far} w={10} />
      <Limb p={[p.neck, p.hip]} fill={c.near} w={17} />
      <line x1={p.hip[0] - 8} y1={p.hip[1] - 4} x2={p.hip[0] + 8} y2={p.hip[1] - 4} stroke={c.belt} stroke-width={4} />
      <Limb p={[p.hip, p.nK, p.nF]} fill={c.near} w={11} />
      <Limb p={[p.neck, p.nE, p.nH]} fill={c.near} w={8} />
      <circle cx={hx} cy={hy} r={10} fill="#e9c29c" stroke={OUT} stroke-width={2} />
      <path d={`M${hx - 10},${hy - 2} A10 10 0 0 1 ${hx + 10},${hy - 2} Z`} fill="#2b2118" />
    </g>
  );
}

export function ArrowMark({ a, color = RED }: { a: Arrow; color?: string }) {
  const [x1, y1] = a.from, [x2, y2] = a.to;
  const ang = Math.atan2(y2 - y1, x2 - x1), h = 8;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(ang) * 4} y2={y2 - Math.sin(ang) * 4} stroke={color} stroke-width={3.5} stroke-linecap="round" />
      <polygon fill={color} points={`${x2},${y2} ${x2 - h * Math.cos(ang - 0.5)},${y2 - h * Math.sin(ang - 0.5)} ${x2 - h * Math.cos(ang + 0.5)},${y2 - h * Math.sin(ang + 0.5)}`} />
      {a.label && a.labelAt && <text x={a.labelAt[0]} y={a.labelAt[1]} font-size={9} font-weight={700} fill={color} font-family="system-ui">{a.label}</text>}
    </g>
  );
}

export function FeetView({ m, gi, label = "Footwork map, seen from above" }: { m: FeetMap; gi: GiColor; label?: string }) {
  const tori = GI[gi], uke = GI[ukeGi(gi)];
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label}>
      <rect width="200" height="200" fill="#f3ead8" />
      {[40, 80, 120, 160].map(i => <g><line x1={i} y1={0} x2={i} y2={200} stroke="#e3d6bb" /><line x1={0} y1={i} x2={200} y2={i} stroke="#e3d6bb" /></g>)}
      <text x={100} y={13} text-anchor="middle" font-size={9} fill="#7a6650">uke's back ↑</text>
      <text x={100} y={195} text-anchor="middle" font-size={9} fill="#7a6650">your back ↓</text>
      {m.paths.map(p => <path d={p.d} fill="none" stroke={tori.near === '#ffffff' ? OUT : tori.near} stroke-width={p.solid ? 3 : 2.5} stroke-dasharray={p.solid ? undefined : '5 4'} />)}
      {m.prints.map(f => {
        const c = f.who === 'tori' ? tori : uke;
        return (
          <g transform={`translate(${f.x},${f.y}) rotate(${f.rot})`} opacity={f.ghost ? 0.3 : 1}>
            <ellipse rx={8} ry={14} fill={c.near} stroke={OUT} stroke-width={1.8} />
            <ellipse cy={-10} rx={5} ry={3} fill="none" stroke={c.text} stroke-width={1} opacity={0.6} />
            <text y={4} text-anchor="middle" font-size={9} font-weight={800} fill={c.text} transform={`rotate(${-f.rot})`}>{f.side}</text>
          </g>
        );
      })}
      {m.paths.filter(p => p.n && p.at).map(p => (
        <g><circle cx={p.at![0]} cy={p.at![1]} r={8} fill={OUT} /><text x={p.at![0]} y={p.at![1] + 3.5} text-anchor="middle" font-size={10} font-weight={800} fill="#fff">{p.n}</text></g>
      ))}
      {m.arrows.map(a => <ArrowMark a={a} />)}
    </svg>
  );
}

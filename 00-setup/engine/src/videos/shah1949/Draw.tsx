// Drawn pieces: press camera, pistol, cartridges and the staircase scene. Faceless silhouettes, labelled as a reconstruction.
import React from "react";
import { interpolate, random } from "remotion";
import { clamp, useSec } from "../../styles/dossier/kit";
import { T } from "../../styles/dossier/tokens";
import { FA } from "../tobacco-harem/parts";

const INK = "#0d0b0a", RED = T.color.red;
/** muzzle flash, origin at the barrel, pointing to -x */
export const Flash: React.FC<{ x: number; y: number; t: number; k?: number }> = ({ x, y, t, k = 1 }) => { const { s } = useSec(); const d = s - t; if (d < 0 || d > 0.16) return null; const z = k * (1 - d * 3);
  return <g transform={`translate(${x},${y}) scale(${z})`}><path d="M0,0 L-60,-70 L-70,-22 L-190,-40 L-110,0 L-190,40 L-70,22 L-60,70 Z" fill="#ffb23e" /><path d="M0,0 L-36,-30 L-120,0 L-36,30 Z" fill="#fff4cf" /></g>; };

/** 1940s press camera looking at us; out 0..1 pushes a gun barrel through the lens */
export const PressCam: React.FC<{ out: number; shot: number }> = ({ out, shot }) => { const { s } = useSec(); const d = s - shot, fl = d > 0 && d < 0.2;
  return <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M-250,-330 h150 v-70 h200 v70 h170 v560 h-520 Z" fill="#2b2420" /><rect x={-225} y={-305} width={470} height={510} fill="#3a302a" /><rect x={-85} y={-385} width={170} height={60} fill="#8fa3a6" /><rect x={-50} y={-372} width={100} height={34} fill="#1b2326" stroke="none" />
    <path d="M-190,-250 L190,-250 L150,-205 L-150,-205 Z" fill="#1c1714" /><path d="M-190,160 L190,160 L150,120 L-150,120 Z" fill="#1c1714" />
    <path d="M270,-230 h60 v-170" fill="none" strokeWidth={26} stroke="#9a9488" /><circle cx={345} cy={-440} r={135} fill="#cfc8b8" /><circle cx={345} cy={-440} r={104} fill={fl ? "#fffbe6" : "#e8e1cf"} /><circle cx={345} cy={-440} r={30} fill={fl ? "#fff" : "#f7f1de"} strokeWidth={5} />
    {[185, 165].map((r, i) => <circle key={r} cy={-40} r={r} fill={i ? "#1b1817" : "#b6ae9e"} />)}{Array.from({ length: 24 }, (_, i) => <rect key={i} x={-4} y={-222} width={8} height={18} fill="#4a4339" stroke="none" transform={`translate(0,-3) rotate(${i * 15},0,-37)`} />)}
    <circle cy={-40} r={128} fill="#2f4a55" /><circle cy={-40} r={92} fill="#101d24" /><path d="M-70,-95 Q-30,-135 40,-118 Q-20,-100 -48,-52 Z" fill="#9fc0c6" opacity={0.75} stroke="none" />
    {out > 0 ? <g transform={`translate(0,-40) scale(${0.25 + out * 0.75})`}><circle r={104} fill="#6c6a68" /><circle r={82} fill="#3a393a" /><circle r={50} fill="#020202" /><path d="M-74,-50 A90,90 0 0 1 20,-88" fill="none" stroke="#c9c6c0" strokeWidth={9} /></g> : null}
    {fl ? <g transform={`translate(0,-40) scale(${1 + d * 6})`} stroke="none"><circle r={330} fill="#ffb23e" opacity={0.55} /><path d={Array.from({ length: 24 }, (_, i) => { const a = i * Math.PI / 12, r = i % 2 ? 150 : 400; return `${i ? "L" : "M"}${Math.cos(a) * r},${Math.sin(a) * r}`; }).join(" ") + "Z"} fill="#fff0bd" /></g> : null}
  </g>; };

/** side view pistol, muzzle to the left. pull 0..1 trigger, jam shows the stuck cartridge */
export const Pistol: React.FC<{ pull?: number; jam?: number }> = ({ pull = 0, jam = 0 }) => <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
  <path d="M150,20 L345,20 L420,420 Q425,450 395,452 L262,462 Q236,462 232,436 Z" fill="#4a2f22" /><path d="M185,75 L318,70 L378,400 L262,415 Z" fill="#6b4431" strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${200 + i * 6},${105 + i * 34} L${322 + i * 6},${98 + i * 34}`} stroke="#3a241a" strokeWidth={5} />)}
  <path d="M-10,40 Q-6,190 90,190 L198,190" fill="none" strokeWidth={22} stroke="#55565a" /><path d={`M78,40 Q${40 + pull * 46},100 ${80 + pull * 46},160`} fill="none" strokeWidth={22} stroke="#8c8d90" />
  <path d="M-420,-110 H330 Q372,-110 372,-70 V40 H-60 L-90,70 H-420 Z" fill="#55565a" /><path d="M-420,-110 H330 Q372,-110 372,-70 V-28 H-420 Z" fill="#77787c" /><rect x={-448} y={-88} width={30} height={46} fill="#2c2c2f" /><path d="M-420,-28 H372" strokeWidth={6} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${250 + i * 15},-98 V-42`} strokeWidth={6} />)}<path d="M-390,-110 v-22 h26 v22" fill="#2c2c2f" /><path d="M316,-110 v-24 h32 v24" fill="#2c2c2f" />
  <rect x={-40} y={-106} width={150} height={48} fill={jam > 0 ? "#100e0d" : "#66676b"} strokeWidth={6} />
  {jam > 0 ? <g transform={`translate(40,-78) rotate(${-58 * jam}) scale(1.05)`}><Round /></g> : null}
</g>;
const Round: React.FC = () => <g stroke={INK} strokeWidth={6}><rect x={-60} y={-20} width={92} height={40} fill="#c99a3a" /><path d="M32,-18 Q82,-14 88,0 Q82,14 32,18 Z" fill="#b06a3c" /><rect x={-70} y={-23} width={12} height={46} fill="#a67c28" /></g>;

/** six cartridges; each one fires at shots[i]; the sixth turns red at jam */
export const Rounds: React.FC<{ shots: number[]; jam: number; t0?: number; k?: number }> = ({ shots, jam, t0 = -9, k = 1 }) => { const { s } = useSec();
  return <g transform={`scale(${k})`}>{[0, 1, 2, 3, 4, 5].map((i) => { const fired = i < 5 && s >= shots[i], d = s - (shots[i] ?? 1e9), bad = i === 5 && s >= jam; const p = interpolate(s, [t0 + i * 0.09, t0 + i * 0.09 + 0.18], [0, 1], clamp); if (i === 5 && jam > 1e8) return null;
    return <g key={i} transform={`translate(${i * 118},${(1 - p) * -90 + (fired && d < 0.3 ? -Math.sin(d * 10.4) * 46 : 0)}) rotate(${bad ? Math.sin(s * 46) * Math.max(0, 1 - (s - jam) * 1.6) * 9 : 0})`} opacity={p * (fired ? 0.5 : 1)} stroke={INK} strokeWidth={7}>
      {!fired ? <path d="M-32,-40 Q-30,-104 0,-116 Q30,-104 32,-40 Z" fill={bad ? RED : "#b06a3c"} /> : null}<rect x={-34} y={-42} width={68} height={140} fill={bad ? RED : fired ? "#5d4a26" : "#c99a3a"} /><rect x={-40} y={92} width={80} height={18} fill={bad ? "#7d1318" : "#a67c28"} />{fired ? <ellipse cx={0} cy={-42} rx={34} ry={10} fill="#0d0b0a" /> : null}</g>; })}</g>; };

export const SW = 2240, SH = 1260;
export const Body: React.FC<{ cap?: "shah" | "army"; fill: string }> = ({ cap, fill }) => <g fill={fill} stroke={fill}>
  <path d="M-58,-300 Q0,-330 58,-300 L50,-140 L-50,-140 Z" strokeWidth={10} strokeLinejoin="round" /><path d="M-26,-150 L-30,0" strokeWidth={40} strokeLinecap="round" /><path d="M26,-150 L30,0" strokeWidth={40} strokeLinecap="round" /><circle cy={-366} r={37} /><path d="M-12,-335 h24 v30 h-24 Z" />
  {cap ? <path d="M-50,-392 Q-58,-438 0,-440 Q58,-438 50,-392 Z M-44,-386 H44 L60,-372 L-52,-380 Z" strokeWidth={4} /> : <path d="M-38,-372 Q-38,-412 0,-412 Q38,-412 38,-372 L28,-386 L-26,-386 Z" />}</g>;

/** the steps of the faculty: officer on the left, attacker on the right. sway = [from,to]; guards arrive at guards; gone = attacker no longer standing */
export const Steps: React.FC<{ shots?: number[]; sway?: [number, number]; guards?: number; fire?: number[]; gone?: number; drop?: number }> = ({ shots = [], sway = [1e9, 1e9], guards = 1e9, fire = [], gone = 1e9, drop = 1e9 }) => {
  const { s } = useSec(); const on = s >= sway[0] && s <= sway[1]; const lean = on ? Math.sin((s - sway[0]) * 5.2) * 15 : 0; const X = 760, G = 985, AX = 1510; const out = s > drop; // neutral: gun lowered, no surrender claim
  const aim = [[-10, -425], [-40, -360], [70, -300], [-95, -270], [44, -290]];
  return <div style={{ position: "absolute", left: -SW / 2, top: -SH / 2, width: SW, height: SH, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,.7)", border: "26px solid #e9dfc8", boxSizing: "border-box" }}>
    <svg width={SW} height={SH} style={{ position: "absolute", left: -26, top: -26 }}><defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d8168" /><stop offset="1" stopColor="#c7b990" /></linearGradient></defs>
      <rect width={SW} height={SH} fill="url(#wall)" /><rect y={110} width={SW} height={70} fill="#a5977a" /><rect y={176} width={SW} height={12} fill="#5f543f" />
      {[120, 560, 1000, 1440, 1880].map((x) => <g key={x}><rect x={x} y={188} width={150} height={640} fill="#d8cba4" /><rect x={x + 112} y={188} width={38} height={640} fill="#a99b78" /></g>)}{[270, 710, 1150, 1590, 2030].map((x) => <rect key={x} x={x + 40} y={300} width={210} height={528} fill="#3d3a33" />)}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect y={826 + i * 42} width={SW} height={42} fill={["#cdbf99", "#bfb18b", "#b3a580", "#a69874", "#9a8c69"][i]} /><rect y={826 + i * 42} width={SW} height={6} fill="#ece0bd" opacity={0.6} /></g>)}<rect y={1036} width={SW} height={230} fill="#7f7357" />
      {[X, AX].map((x, i) => i && s > gone ? null : <ellipse key={x} cx={x + 30} cy={G + 8} rx={120} ry={18} fill="#000" opacity={0.25} />)}
      <g transform={`translate(${X},${G}) rotate(${lean}) scale(1.28)`}><Body cap="shah" fill="#1d2a31" /><path d="M-46,-286 L40,-150" stroke="#c9a24a" strokeWidth={9} /><path d="M-52,-172 H52" stroke="#c9a24a" strokeWidth={9} /><path d={on ? "M-54,-286 L-116,-200 M54,-286 L112,-214" : "M-54,-286 L-72,-160 M54,-286 L72,-160"} stroke="#1d2a31" strokeWidth={30} strokeLinecap="round" /></g>
      {s < gone ? <g transform={`translate(${AX},${G}) scale(1.28)`}><Body fill="#2a1513" /><path d={out ? "M-50,-284 L-84,-160 M50,-284 L72,-160" : "M-50,-284 L-178,-296"} stroke="#2a1513" strokeWidth={28} strokeLinecap="round" fill="none" />{out ? <path d="M-96,-160 l-14,66 h20 l8,-46 h22 v-20 Z" fill={INK} /> : <path d="M-178,-314 h-66 v20 h46 l-6,34 h20 Z" fill={INK} />}</g> : null}
      {shots.map((t, i) => { const d = s - t; return d >= 0 && d < 0.22 ? <path key={t} d={`M${AX - 320},${G - 395} L${X + aim[i][0] * 1.28 - (i === 1 || i === 4 ? 0 : 900)},${G + aim[i][1] * 1.28}`} stroke="#fff3cf" strokeWidth={9 - d * 30} strokeDasharray="120 26" strokeDashoffset={-d * 1600} /> : null; })}{shots.map((t) => <Flash key={t} x={AX - 320} y={G - 395} t={t} k={1.25} />)}
      {s > guards ? [0, 1, 2, 3].map((i) => { const left = i < 2; const p = Math.min(1, Math.max(0, (s - guards - i * 0.06) / 0.6)); const gx = left ? 1010 + i * 120 : 1850 + (i - 2) * 140, fx = left ? -200 - i * 160 : 2450 + i * 120; const px = fx + (gx - fx) * (1 - (1 - p) ** 2); const dir = left ? 1 : -1;
        return <g key={i} transform={`translate(${px},${G + 40 + (i % 2) * 26 - Math.abs(Math.sin(p * 12)) * 16}) scale(${dir * 1.25},1.25)`}><Body cap="army" fill="#15181a" /><path d="M-20,-262 L150,-292" stroke={INK} strokeWidth={17} /><path d="M46,-280 L104,-272" stroke="#15181a" strokeWidth={26} strokeLinecap="round" />{fire.filter((_, k) => k % 4 === i).map((t) => <g key={t} transform="scale(-1,1)"><Flash x={-150} y={-292} t={t} k={0.9} /></g>)}</g>; }) : null}
      <rect width={SW} height={SH} fill="#1a1008" opacity={0.16} />
    </svg><div style={{ position: "absolute", left: 330, bottom: 130, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 30, color: "#f6eee0" }}>بازسازی گرافیکی</div></div>; };

/** row of photographers from behind; flashes go off; the marked one is red */
export const Crowd: React.FC<{ mark: number }> = ({ mark }) => { const { s, f } = useSec(); return <g>{[-760, -510, -260, 0, 270, 520, 770].map((x, i) => { const m = i === 4; const c = m && s > mark ? RED : "#14110f"; const fl = !m && random(`fl${Math.floor(f / 3)}${i}`) > 0.86;
  return <g key={x} transform={`translate(${x},${480 + (i % 2) * 26}) scale(1.55)`}><Body fill={c} /><path d="M-52,-284 L-66,-356 L-30,-376 M52,-284 L66,-356 L30,-376" stroke={c} strokeWidth={25} fill="none" strokeLinecap="round" strokeLinejoin="round" /><rect x={-46} y={-420} width={92} height={62} fill="#3b322b" stroke={INK} strokeWidth={5} /><circle cx={62} cy={-440} r={25} fill={fl ? "#fff" : "#b9b09c"} stroke={INK} strokeWidth={5} />{fl ? <circle cx={62} cy={-440} r={110} fill="#fff3cf" opacity={0.45} /> : null}</g>; })}</g>; };
/** bust of a man without a face */
export const Unknown: React.FC = () => <g fill="#15110e"><path d="M-95,-110 Q-95,-250 0,-250 Q95,-250 95,-110 Q95,0 0,30 Q-95,0 -95,-110 Z" /><path d="M-270,330 Q-250,90 -60,60 L60,60 Q250,90 270,330 Z" /></g>;

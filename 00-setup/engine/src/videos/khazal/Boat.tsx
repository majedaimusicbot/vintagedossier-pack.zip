// Drawn night scene: the yacht on the river. Graphic reconstruction (labelled on screen), faceless figures only.
import React from "react";
import { interpolate, random } from "remotion";
import { clamp, useSec } from "../../styles/dossier/kit";
import { FA } from "../tobacco-harem/parts";

export const BW = 2240, BH = 1260;
const INK = "#0c0f13";
const Guest: React.FC<{ x: number; k?: number; robe?: boolean; i: number }> = ({ x, k = 1, robe, i }) => { const { s } = useSec();
  return <g transform={`translate(${x},${700 + Math.sin(s * 1.7 + i) * 2}) scale(${k}) rotate(${Math.sin(s * 1.3 + i * 2) * 1.5})`} fill={INK}><circle cx={0} cy={-128} r={15} />{robe ? <path d="M-19,-146 Q0,-160 19,-146 L24,-100 L-24,-100 Z" /> : <rect x={-14} y={-152} width={28} height={17} rx={3} />}<path d={robe ? "M-24,-112 L24,-112 L38,0 L-38,0 Z" : "M-22,-112 L22,-112 L18,-50 L15,0 L-15,0 L-18,-50 Z"} /></g>; };
const Soldier: React.FC<{ x: number; y?: number; dir: number; walk: number }> = ({ x, y = 700, dir, walk }) => { const a = Math.sin(walk) * 24;
  return <g transform={`translate(${x},${y - Math.abs(Math.sin(walk)) * 6}) scale(${dir * 1.12},1.12)`} stroke={INK} strokeLinecap="round" fill={INK}>
    <path d={`M0,-62 L${a},0`} strokeWidth={15} /><path d={`M0,-62 L${-a},0`} strokeWidth={15} /><path d="M-20,-118 L18,-118 L16,-56 L-16,-56 Z" strokeWidth={4} /><circle cx={2} cy={-135} r={13} /><path d="M-12,-141 L-12,-159 L14,-159 L14,-146 L27,-141 L14,-140 Z" stroke="none" />
    <path d="M12,-104 L42,-84" strokeWidth={11} /><path d="M-4,-70 L74,-112" strokeWidth={6} /></g>; };

/** storm = time the soldiers run on deck; off = time the lanterns go out */
export const Boat: React.FC<{ storm?: number; off?: number; guests?: boolean; t0?: number }> = ({ storm = 1e9, off = 1e9, guests = true, t0 = 0 }) => {
  const { s, f } = useSec(); const lit = s < off ? 1 : s < off + 0.35 ? (f % 4 < 2 ? 0.6 : 0.1) : 0; const bob = Math.sin(s * 1.1) * 5, tilt = Math.sin(s * 0.8) * 0.5; const d = s - storm;
  const lamps = Array.from({ length: 13 }, (_, i) => [560 + i * 88, 478 + Math.sin(i * 1.05) * 12 + 14]);
  return <div style={{ position: "absolute", left: -BW / 2, top: -BH / 2, width: BW, height: BH, overflow: "hidden", boxShadow: "0 30px 70px rgba(0,0,0,.7)", border: "26px solid #e9dfc8", boxSizing: "border-box" }}>
    <svg width={BW} height={BH} style={{ position: "absolute", left: -26, top: -26 }}>
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1822" /><stop offset=".7" stopColor="#27404c" /><stop offset="1" stopColor="#557072" /></linearGradient>
        <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b565c" /><stop offset="1" stopColor="#0a1218" /></linearGradient>
        <radialGradient id="glow"><stop offset="0" stopColor="#ffcf7a" stopOpacity=".85" /><stop offset=".35" stopColor="#ffa940" stopOpacity=".28" /><stop offset="1" stopColor="#ffa940" stopOpacity="0" /></radialGradient></defs>
      <rect width={BW} height={720} fill="url(#sky)" />{Array.from({ length: 70 }, (_, i) => <circle key={i} cx={random(`s${i}`) * BW} cy={random(`t${i}`) * 420} r={1 + random(`u${i}`) * 1.8} fill="#e9e3cf" opacity={0.35 + 0.35 * Math.sin(s * 2 + i)} />)}
      <circle cx={1830} cy={215} r={66} fill="#ece2c2" /><circle cx={1830} cy={215} r={160} fill="url(#glow)" opacity={0.35} />
      <g fill="#131d22">{Array.from({ length: 24 }, (_, i) => { const x = i * 98 + random(`p${i}`) * 50, h = 70 + random(`h${i}`) * 95; return <g key={i} transform={`translate(${x},690) rotate(${(random(`r${i}`) - 0.5) * 8})`}><rect x={-4} y={-h} width={8} height={h} />{[-70, -35, 0, 35, 70, 110, -110].map((a) => <path key={a} d="M-5,0 Q0,-26 0,-52 Q9,-26 5,0 Z" transform={`translate(0,${-h}) rotate(${a + Math.sin(s + i) * 2})`} />)}</g>; })}<path d={`M0,690 Q600,655 1200,684 T${BW},676 V726 H0 Z`} /></g>
      <rect y={712} width={BW} height={BH - 712} fill="url(#riv)" />
      {Array.from({ length: 46 }, (_, i) => { const y = 740 + random(`y${i}`) * 480; const near = (y - 712) / 500; return <rect key={i} x={((random(`x${i}`) * BW + s * (14 + near * 40)) % (BW + 300)) - 200} y={y} width={60 + near * 190} height={2 + near * 4} rx={2} fill={i % 4 === 0 && lit > 0.5 ? "#e9a951" : "#8fa9a6"} opacity={0.1 + 0.16 * Math.abs(Math.sin(s * 1.4 + i))} />; })}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1830 - 60 + Math.sin(s * 2 + i) * 16 - i * 5} y={735 + i * 42} width={120 + i * 10} height={7} rx={3} fill="#ece2c2" opacity={0.34 - i * 0.045} />)}
      <g fill="#1b1612"><rect x={0} y={700} width={372} height={18} /><rect x={0} y={700} width={372} height={4} fill="#5d4b38" />{[40, 150, 260, 350].map((x) => <rect key={x} x={x} y={716} width={14} height={120} />)}</g>
      <g transform={`translate(0,${bob}) rotate(${tilt},1100,760)`}>
        <ellipse cx={1100} cy={560} rx={760} ry={330} fill="url(#glow)" opacity={0.55 * lit} />
        <path d="M1230,455 V300 H1310 V455 Z" fill="#241d19" /><rect x={1230} y={322} width={80} height={22} fill="#8d2a26" />
        {[0, 1, 2, 3].map((i) => { const u = (s * 0.16 + i / 4) % 1; return <circle key={i} cx={1270 - u * 260} cy={290 - u * 130} r={18 + u * 60} fill="#8b979a" opacity={0.2 * (1 - u)} />; })}
        <path d="M430,705 V250" stroke="#191410" strokeWidth={10} /><path d="M430,258 L520,455" stroke="#191410" strokeWidth={3} />
        <rect x={960} y={540} width={420} height={165} fill="#3a2c22" />{[0, 1, 2, 3].map((i) => <rect key={i} x={990 + i * 98} y={572} width={62} height={74} rx={6} fill={lit > 0.3 ? "#f2b65c" : "#141a1e"} stroke="#1b1410" strokeWidth={6} />)}
        {guests && !(d > 1.7) ? <g>{[[610, 1, 1], [690, 1.02, 0], [800, .98, 0], [880, 1.03, 1], [1450, 1, 0], [1530, .97, 1]].map(([x, k, r], i) => <Guest key={i} i={i} x={x} k={k} robe={!!r} />)}</g> : null}
        <rect x={505} y={450} width={1160} height={26} rx={8} fill="#e2d6bb" /><path d={`M505,476 ${Array.from({ length: 29 }, (_, i) => `Q${525 + i * 40},500 ${545 + i * 40},476`).join(" ")}`} fill="#a83a32" />
        {[530, 745, 950, 1390, 1640].map((x) => <rect key={x} x={x} y={470} width={9} height={236} fill="#d8ccb0" />)}
        {lamps.map(([x, y], i) => <g key={i}><circle cx={x} cy={y + 24} r={80} fill="url(#glow)" opacity={lit} /><ellipse cx={x} cy={y + 24} rx={13} ry={17} fill={lit > 0.3 ? "#ffd68a" : "#3b342c"} /></g>)}
        {d > 0 ? Array.from({ length: 9 }, (_, i) => { const left = i % 3 !== 2, goal = left ? 1010 - i * 75 : 1290 + i * 40, from = -120 - i * 95, p = Math.min(1, Math.max(0, (d - i * 0.06) / (left ? 1.25 : 1.6))); return <Soldier key={i} x={from + (goal - from) * (1 - (1 - p) ** 1.6)} dir={1} walk={p < 1 ? s * 17 + i : 0} />; }) : null}
        <path d="M330,700 H1800 Q1860,690 1905,655 Q1880,800 1760,842 H470 Q360,800 330,700 Z" fill="#171d22" /><path d="M335,716 H1830" stroke="#d8ccb0" strokeWidth={10} /><path d="M420,812 H1795" stroke="#8d2a26" strokeWidth={14} />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={560 + i * 130} cy={764} r={17} fill={lit > 0.3 ? "#e5a54a" : "#0c1115"} stroke="#4a4236" strokeWidth={6} />)}
        <path d="M345,655 H1790" stroke="#d8ccb0" strokeWidth={5} opacity={0.8} />{Array.from({ length: 30 }, (_, i) => <rect key={i} x={350 + i * 50} y={655} width={3} height={50} fill="#d8ccb0" opacity={0.7} />)}
      </g>
      <rect width={BW} height={BH} fill="#02060a" opacity={(1 - lit) * 0.34} />
    </svg>
    <div style={{ position: "absolute", left: 330, bottom: 150, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 30, color: "rgba(246,238,224,.8)" }}>بازسازی گرافیکی</div>
  </div>; };

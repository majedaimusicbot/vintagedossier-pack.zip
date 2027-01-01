// The harem that said no to the Shah. One desk, 20 stations, the camera glides between them. Times = spoken words (timeline.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { Arrow, BurnFlash, BurstIcon, clamp, CountryFocus, Gate, K, MapBase, MapData, mapXY, MapText, NATION, PenPath, PulseMarker, StringLine, useProg, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { Cam, FA, Film, L, P, Paper, Qalyan, RollFa, Rule, Smash, StampFa, Win } from "./parts";
import TL from "./timeline.json";
import A from "./aspects.json";
import MAPJ from "../../../public/tobacco-harem/map_persia.json";

const E = TL.ev, MAP = MAPJ as unknown as MapData, FILM = 1000 / 752;
type Ev = { t: number; text: string; cps: number };
const Lb: React.FC<{ e: Ev; x: number; y: number; size?: number; red?: boolean; bare?: boolean; rot?: number; font?: string }> = ({ e, ...p }) => <L text={e.text} t={e.t} cps={e.cps} {...p} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const still = (x: number, y: number, r = 0, s = 1): K[] => [{ t: 0, x, y, r, s }];

// map sheet
const M = { x: 4200, y: 1000, s: 0.8 };
const ll = (lon: number, lat: number) => mapXY(MAP, lon, lat);
const w = (lon: number, lat: number) => { const p = ll(lon, lat); return { x: M.x + p[0] * M.s, y: M.y + p[1] * M.s }; };
const IR = w(53.6, 32.6), SHZ = ll(52.53, 29.61), TBZ = ll(46.29, 38.08), TEH = ll(51.42, 35.69), BSH = ll(50.84, 28.97);
const wS = w(52.53, 29.61), wT = w(46.29, 38.08);

const C = (t: number, x: number, y: number, z = 1, r = 0): K => ({ t, x, y, z, r });
const CAM: K[] = [
  C(0, -330, 0, 1.15), C(2.45, -300, 0, 1.2), C(3.05, 0, 0, 1, 0.4), C(7.35, 0, 0, 1.03, 0.4), C(8.2, 0, 10, 1.04, 0.4),
  C(8.85, 400, -110, 1.45, -0.6), C(13.45, 410, -120, 1.62, -0.6),
  C(14.05, 2200, 0, 1.25), C(16.0, 2210, 0, 1.3), C(16.7, 2680, 0, 1.02), C(18.7, 2680, 0, 1.06),
  C(19.2, 2640, 1400, 1.0, 0.6), C(20.6, 2640, 1400, 1.05, 0.6), C(21.5, M.x + 1536, M.y + 864, 0.61), C(24.5, M.x + 1420, M.y + 864, 0.68),
  C(25.1, 7980, 640, 1.0), C(28.2, 7980, 640, 1.06), C(28.8, 8360, 640, 0.98, 0.4), C(30.0, 8360, 640, 1.01, 0.4), C(30.6, 8370, 2050, 1), C(34.7, 8390, 2060, 1.05),
  C(35.4, 6000, 4660, 0.9, 0.5), C(39.05, 6000, 4660, 0.96, 0.5), C(39.65, 3720, 4700, 1.15, -0.5), C(40.7, 3720, 4700, 1.18, -0.5), C(41.3, 3400, 4700, 0.98, -0.5), C(43.7, 3400, 4700, 1.03, -0.5),
  C(44.25, wS.x, wS.y - 40, 0.95), C(45.6, wS.x, wS.y - 40, 1.0), C(46.15, wT.x + 90, wT.y, 0.95), C(47.3, wT.x + 90, wT.y, 1.0), C(47.9, M.x + 1470, M.y + 864, 0.62), C(50.5, M.x + 1420, M.y + 864, 0.66),
  C(51.3, 0, 4650, 0.98), C(53.8, 0, 4650, 1.04), C(54.4, -330, 6100, 1.06, 0.5), C(56.2, -320, 6100, 1.1, 0.5), C(56.8, 30, 6100, 1.0, -0.4), C(59.0, 30, 6100, 1.05, -0.4),
  C(59.5, 2600, 6100, 1.05), C(65.0, 2600, 6100, 1.14), C(65.6, 4800, 6100, 1.1), C(67.35, 4800, 6100, 1.15), C(67.85, 6500, 6080, 1), C(69.1, 6500, 6080, 1.04), C(69.7, 8200, 6100, 1.08), C(71.9, 8200, 6100, 1.16),
  C(72.5, -420, 7600, 1.15, 0.5), C(74.0, -400, 7600, 1.18, 0.5), C(74.6, 60, 7600, 1.0), C(78.7, 120, 7600, 1.07),
  C(79.25, 2620, 7600, 1.0, -0.4), C(82.7, 2620, 7600, 1.05, -0.4), C(83.3, 2250, 7590, 1.14, -0.4), C(84.6, 2250, 7590, 1.16, -0.4), C(85.2, 3000, 7600, 1.12, 0.4), C(87.9, 3010, 7600, 1.18, 0.4), C(88.6, 2300, 7600, 1.08, -0.4), C(91.5, 2300, 7600, 1.18, -0.4),
  C(92.2, 4700, 7600, 1.1), C(95.1, 4700, 7600, 1.18), C(95.7, 6000, 7600, 1.08), C(100.05, 6000, 7600, 1.16),
  C(100.7, 7850, 7600, 1.05), C(105.2, 7850, 7600, 1.1), C(105.75, 8250, 7600, 1.0), C(106.95, 8250, 7600, 1.03), C(107.6, 8200, 9000, 1), C(110.9, 8200, 9000, 1.08),
  C(111.5, 5600, 9000, 1.02, 0.5), C(113.95, 5600, 9000, 1.07, 0.5), C(114.6, 2600, 9000, 1.0), C(117.0, 2600, 9000, 1.03), C(120.8, 2600, 9000, 1.09),
];

/** the pipe stands by the Shah, is lifted away, then thrown down (Smash) */
const Lifted: React.FC<{ x: number; y: number; k: number; t: number; top: number }> = ({ x, y, k, t, top }) => { const { s, f } = useSec(); if (s >= t) return null; const u = interpolate(s, [t - 0.7, t], [0, 1], clamp);
  return <g transform={`translate(${x},${y + (top - y) * (1 - (1 - u) ** 2)}) rotate(${-10 * u}) scale(${k})`}><Qalyan f={f} /></g>; };
const Hook: React.FC = () => <>
  <P src="shah.jpg" a={A.shah} w={560} keys={still(-560, 0, -2)} t0={-0.5}><Lb e={E.shah} x={300} y={800} size={64} /></P>
  <P src="anis.jpg" a={A.anis} w={740} keys={still(540, 0, 2)} t0={2.78} from={[420, 60, 9]} zoom={0.03}>
    <Win a={0} b={8.7}><Lb e={E.anis0} x={400} y={800} size={64} red /></Win>
    <Svg><PenPath d={wobblyEllipse(395, 183, 130, 58, 2)} t={10.9} dur={0.55} width={6} /></Svg>
    <Lb e={E.why} x={0} y={430} size={104} red font={"'Lalezar'"} />
  </P>
  <Svg><Lifted x={-70} y={400} k={1.75} t={6.75} top={-200} /><Win a={6.75} b={8.9}><Smash x={-40} y={420} t={7.4} t0={6.75} k={1.75} /></Win></Svg>
</>;

const Date1890: React.FC = () => <>
  <P clip="columns" n={59} a={FILM} w={860} keys={still(2210, 0, -1.5)} t0={13.75}><L text="کمی به عقب برگردیم" t={15.0} x={460} y={640} size={60} cps={34} /></P>
  <RollFa from={E.y90.a} to={E.y90.b} t={E.y90.t} t2={E.y90.t2} x={3160} y={-30} size={370} /><Rule x={3160} y={190} w={500} t={17.5} />
</>;
const Contract: React.FC = () => <><P src="shah_hall.jpg" a={A.shah_hall} w={900} keys={still(2190, 1400, -2)} t0={18.8} /><Deed x={3130} y={1400} t0={18.95}><StampFa text="امضا شد" t={20.1} x={400} y={560} size={130} /></Deed></>;
/** drawn stand-in for the concession paper, marked as a reconstruction on screen */
const Deed: React.FC<{ x: number; y: number; t0: number; children?: React.ReactNode }> = ({ x, y, t0, children }) => <Paper x={x} y={y} w={800} h={900} t0={t0} r={1.5}>
  <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center", direction: "rtl", fontFamily: "'Lalezar'", fontSize: 92, lineHeight: 1.3, color: T.color.ink }}>قرارداد تنباکو<div style={{ fontSize: 56 }}>ایران، ۱۸۹۰</div></div>
  <svg width={800} height={900} style={{ position: "absolute" }}><path d="M90,295 H710" stroke={T.color.red} strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i === 8 ? 380 : 95 + (i * 37) % 60},${350 + i * 50} H705`} stroke="#221a12" strokeWidth={7} strokeDasharray={`${60 + (i * 29) % 50} 14 ${34 + (i * 17) % 40} 12`} opacity={0.5} />)}</svg>
  <div style={{ position: "absolute", left: 40, bottom: 22, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 30, color: T.color.ink, opacity: 0.75 }}>بازسازی گرافیکی</div>{children}</Paper>;

const MapSheet: React.FC = () => { const d = MAP.shapes["Persia"]; const { s } = useSec(); const late = s > 43;
  return <MapBase map={MAP} x={M.x} y={M.y} s={M.s} land={(n) => n === "Persia" ? "rgba(232,214,168,.8)" : "rgba(214,196,150,.42)"} svg={<>
    <CountryFocus d={d} t={21.8} rgb={NATION.ally} id="ir" />{late ? <CountryFocus d={d} t={47.5} rgb={NATION.aggressor} id="ir2" /> : null}
    <MapText x={ll(56, 42.7)[0]} y={ll(56, 42.7)[1]} text="RUSSIAN EMPIRE" size={54} /><MapText x={ll(42.5, 34)[0]} y={ll(42.5, 34)[1]} text="OTTOMAN" size={46} spacing={0.2} /><MapText x={ll(66, 33)[0]} y={ll(66, 33)[1]} text="AFGHANISTAN" size={42} spacing={0.15} />
    {late ? <><PulseMarker x={SHZ[0]} y={SHZ[1]} t={44.3} r={17} /><BurstIcon x={SHZ[0] + 130} y={SHZ[1] - 10} t={45.0} size={120} /><PulseMarker x={TBZ[0]} y={TBZ[1]} t={46.1} r={17} /><BurstIcon x={TBZ[0] + 150} y={TBZ[1] + 10} t={46.7} size={120} /><PulseMarker x={TEH[0]} y={TEH[1]} t={47.5} r={15} /></>
      : <Arrow a={[TEH[0] + 60, TEH[1] + 330]} c={[BSH[0] + 130, BSH[1] - 160]} b={[BSH[0] - 90, BSH[1] + 190]} t={24.1} dur={0.5} width={24} />}
  </>}>
    {late ? <><Lb e={E.shz} x={SHZ[0]} y={SHZ[1] - 110} size={116} /><Lb e={E.tbz} x={TBZ[0] + 60} y={TBZ[1] - 110} size={100} /><StampFa text="بازارها تعطیل" t={48.2} x={ll(53.5, 33.5)[0]} y={ll(53.5, 33.5)[1]} size={150} rot={-7} light /></>
      : <><L text="ایران" t={21.8} x={ll(53.6, 36.3)[0]} y={ll(53.6, 36.3)[1]} size={170} bare font={"'Lalezar'"} /><Lb e={E.buy} x={ll(50.6, 33.9)[0]} y={ll(50.6, 33.9)[1]} size={120} /><Lb e={E.sell} x={ll(57.2, 33.9)[0]} y={ll(57.2, 33.9)[1]} size={104} /><Lb e={E.exp} x={ll(56, 30.6)[0]} y={ll(56, 30.6)[1]} size={104} red /></>}
    <Lb e={E.no} x={ll(54.5, 27.3)[0]} y={ll(54.5, 27.3)[1]} size={96} red />
  </MapBase>; };

const Talbot: React.FC = () => <>
  <RollFa from={0} to={50} t={E.fifty.t} t2={E.fifty.t2} x={7980} y={540} size={620} color={T.color.red} /><Lb e={E.fiftyL} x={7980} y={920} size={120} bare font={"'Lalezar'"} />
  <Paper x={8850} y={640} w={740} h={880} t0={28.5} r={2}>
    <svg width={740} height={880} style={{ position: "absolute" }}><g fill="#221a12"><rect x={270} y={110} width={200} height={170} rx={10} /><rect x={212} y={266} width={316} height={26} rx={13} /><ellipse cx={370} cy={360} rx={92} ry={112} /><path d="M130,700 C140,550 250,500 325,480 L415,480 C490,500 600,550 610,700 Z" /></g><path d="M325,480 L370,600 L415,480 Z" fill="#e6dcc6" /><path d="M360,495 L380,495 L386,580 L370,600 L354,580 Z" fill={T.color.red} /><text x={370} y={395} textAnchor="middle" fontSize={130} fontFamily="'Lalezar'" fill={T.color.red}>؟</text></svg>
    <Lb e={E.tal} x={370} y={785} size={76} /></Paper>
</>;
const Money: React.FC = () => { const q = useProg(33.6, 0.6); const a = -Math.PI / 2, b = a + q * Math.PI / 2; return <>
  <Lb e={E.shareQ} x={8370} y={1680} size={92} /><RollFa from={0} to={15000} t={E.k15.t} t2={E.k15.t2} x={7980} y={2060} size={340} /><Lb e={E.k15L} x={7980} y={2330} size={100} bare font={"'Lalezar'"} />
  <Svg><g transform="translate(8900,2060)">{q > 0 ? <><circle r={200} fill="#e6dcc6" stroke="#221a12" strokeWidth={8} /><path d={`M0,0 L0,-200 A200,200 0 0 1 ${Math.cos(b) * 200},${Math.sin(b) * 200} Z`} fill={T.color.red} stroke="#221a12" strokeWidth={6} /></> : null}</g></Svg>
  <Lb e={E.q4} x={8900} y={2360} size={84} red /></>; };

const Daily: React.FC = () => <>
  <P src="family.jpg" a={A.family} w={700} keys={still(6660, 4560, 3)} t0={36.0} from={[420, 0, 12]}><Lb e={E.home} x={380} y={530} size={80} /></P>
  <P clip="bazaar" n={90} a={FILM} w={700} keys={still(5340, 4560, -3)} t0={38.15} from={[-420, 60, -10]}><Lb e={E.baz} x={360} y={530} size={80} red /></P>
  <P src="woman_qalyan.jpg" a={A.woman_qalyan} w={620} keys={still(6000, 4720, 1)} t0={35.6}><Lb e={E.cafe} x={335} y={690} size={80} /></P></>;
const Farmer: React.FC = () => <>
  <P src="shiraz.jpg" a={A.shiraz} w={880} keys={still(2960, 4700, -2)} t0={41.0} from={[-460, 60, -11]}><L text="شیراز، ۱۸۹۱" t={41.4} x={740} y={40} size={44} /><Lb e={E.comp} x={470} y={590} size={82} red /></P>
  <P clip="caravan" n={113} a={FILM} w={800} keys={still(3880, 4700, 1.5)} t0={39.35}><Lb e={E.farm} x={430} y={600} size={74} /></P></>;

const Fatwa: React.FC = () => <>
  <Lb e={E.dec} x={0} y={4360} size={130} bare font={"'Lalezar'"} /><RollFa from={E.y91.a} to={E.y91.b} t={E.y91.t} t2={E.y91.t2} x={0} y={4660} size={460} /><Rule x={0} y={4940} w={600} t={53.1} />
  <P src="fatwa.jpg" a={A.fatwa} w={570} keys={still(-420, 6100, -2)} t0={54.2} from={[-400, 0, -14]}><Lb e={E.hokm} x={308} y={790} size={78} red /></P>
  <P src={A.shirazi_file} a={A.shirazi} w={590} keys={still(470, 6100, 2)} t0={56.5}><Lb e={E.mir} x={320} y={20} size={76} /><Lb e={E.sam} x={320} y={800} size={76} red /></P></>;
const Quote: React.FC = () => <Paper x={2600} y={6100} w={1300} h={820} t0={59.35} r={-1}>
  <div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", fontFamily: FA, fontWeight: 900, fontSize: 44, color: T.color.ink }}>متن حکم، منسوب به میرزای شیرازی</div>
  {[[E.q1, 260], [E.q2, 440], [E.q3, 620]].map(([e, y], i) => <Ink key={i} e={e as Ev} y={y as number} />)}
  <svg width={1300} height={820} style={{ position: "absolute" }}><PenPath d="M940,530 C780,548 560,518 360,540" t={63.4} dur={0.5} width={10} /></svg></Paper>;
const Ink: React.FC<{ e: Ev; y: number; x?: number; size?: number; c?: string }> = ({ e, y, x = 650, size = 138, c = T.color.ink }) => { const { s } = useSec(); if (s < e.t) return null; const p = Math.min(1, (Math.floor((s - e.t) * e.cps) + 1) / e.text.length);
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", whiteSpace: "nowrap", direction: "rtl", fontFamily: "'Lalezar'", fontSize: size, color: c, clipPath: `inset(-20% 0 -20% ${(1 - p) * 100}%)` }}>{e.text}</div>; };

const Boycott: React.FC = () => { const { s, f } = useSec(); return <>
  <P clip="roofs" n={105} a={FILM} w={1060} keys={still(4800, 6100, -1.5)} t0={65.45}><StampFa text="تعطیل شد" t={67.0} x={570} y={420} size={190} light /></P>
  <Svg>{[-520, -30, 460].map((dx, i) => <g key={i} transform={`translate(${6450 + dx},${6340}) scale(1.6)`}><Qalyan f={f + i * 17} off={interpolate(s, [67.9 + i * 0.3, 68.05 + i * 0.3], [0, 1], clamp)} /></g>)}</Svg>
  <L text="قلیان‌ها خاموش شد" t={68.2} x={6500} y={6460} size={92} />
  <P clip="hall" n={54} a={FILM} w={1060} keys={still(8200, 6100, 1.5)} t0={69.6}><Lb e={E.wall} x={570} y={770} size={84} red /></P></>; };

const Harem: React.FC = () => <>
  <P src="andarun.jpg" a={A.andarun} w={900} keys={still(-430, 7600, -2)} t0={72.4}><Lb e={E.har} x={470} y={20} size={80} /></P>
  <P src="anis_andarun.jpg" a={A.anis_andarun} w={740} keys={still(560, 7600, 2)} t0={74.35} from={[460, 0, 12]}>
    <Lb e={E.anis} x={400} y={560} size={104} red font={"'Lalezar'"} /><Lb e={E.shep} x={400} y={690} size={70} /><Lb e={E.fav} x={400} y={800} size={70} /></P></>;

const Talk: React.FC = () => { const { s } = useSec(); const dim = interpolate(s, [88.8, 90.2], [0, 0.55], clamp); return <>
  <P src="anis.jpg" a={A.anis} w={740} keys={still(3160, 7600, 2)} t0={79.5} from={[420, 0, 10]} zoom={0.04}><Lb e={E.a1} x={400} y={490} size={92} font={"'Lalezar'"} /><Lb e={E.a2} x={400} y={625} size={92} font={"'Lalezar'"} /><Lb e={E.a3} x={400} y={775} size={128} red font={"'Lalezar'"} /></P>
  <P src="shah.jpg" a={A.shah} w={560} keys={[{ t: 88.6, x: 2100, y: 7600, r: -2 }, { t: 90.0, x: 2110, y: 7625, r: 6 }]} t0={79.05} dim={dim}><Win a={0} b={83.25}><Lb e={E.rev} x={300} y={50} size={66} /></Win><Win a={83.2} b={88.4}><Lb e={E.who} x={330} y={780} size={80} red /></Win></P>
  <Win a={80.5} b={83.1}><Svg><Smash x={2600} y={7960} t={81.0} t0={80.5} k={1.5} /></Svg></Win></>; };

const Tehran: React.FC = () => <>
  <P src="meidan.jpg" a={A.meidan} w={1100} keys={still(4700, 7600, -1.5)} t0={92.1} zoom={0.12}><L text="میدان شاه، تهران" t={92.9} x={590} y={730} size={84} /></P>
  <P clip="soldiers" n={105} a={FILM} w={1040} keys={still(6000, 7600, 1.5)} t0={95.2} from={[500, 0, 12]}><Lb e={E.teh} x={560} y={75} size={92} red />
    <Svg><BurstIcon x={320} y={360} t={97.1} size={270} /><BurstIcon x={780} y={260} t={97.45} size={210} /><BurstIcon x={620} y={520} t={97.75} size={230} /></Svg><Lb e={E.dead} x={560} y={770} size={84} /></P></>;
const End: React.FC = () => { const { s } = useSec(); return <>
  <Win a={100} b={108}><Lb e={E.jan} x={7820} y={7310} size={130} bare font={"'Lalezar'"} /><RollFa from={E.y92.a} to={E.y92.b} t={E.y92.t} t2={E.y92.t2} x={7820} y={7600} size={440} /><Rule x={7820} y={7840} w={560} t={102.9} /><L text="شاه عقب نشست" t={103.9} x={7820} y={7950} size={92} red />
    <Deed x={8730} y={7600} t0={105.5}><StampFa text="لغو شد" t={106.2} x={400} y={520} size={230} rot={-12} light /></Deed></Win>
  <Win a={107} b={112}><RollFa from={0} to={500000} t={E.k500.t} t2={E.k500.t2} x={8200} y={8920} size={430} color={T.color.red} /><Lb e={E.k500L} x={8200} y={9230} size={150} bare font={"'Lalezar'"} /></Win>
  <Win a={110.8} b={115}><P src="shah_hall.jpg" a={A.shah_hall} w={900} keys={still(5170, 9000, -2)} t0={111.1} /><P src="shams.jpg" a={A.shams} w={780} keys={still(6060, 9000, 2)} t0={111.4}><Lb e={E.cmd} x={-20} y={730} size={88} /></P></Win>
  {s > 113.5 ? <><P src="shah.jpg" a={A.shah} w={560} keys={still(2130, 9000, -2)} t0={114.3} />
    <Svg><g transform="translate(2980,9190) scale(1.6)"><Qalyan off={1} /></g><PenPath d="M2700,8560 C2820,8760 3020,9000 3230,9220" t={117.5} dur={0.35} width={28} /><PenPath d="M3240,8570 C3090,8780 2880,9010 2700,9210" t={118.0} dur={0.35} width={28} /></Svg><Lb e={E.end} x={2970} y={9360} size={130} red font={"'Lalezar'"} /></> : null}</>; };

export const TobaccoHarem: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [120.3, 120.8], [0, 1], clamp);
  return <AbsoluteFill style={{ background: T.color.desk }}>
    <Gate shakes={[7.4, 20.1, 48.2, 67, 81, 87.3, 97.1, 97.5, 106.2, 118.6]}><Cam keys={CAM}>
      <Win a={-1} b={14.2}><Hook /></Win><Win a={13.4} b={19.4}><Date1890 /></Win><Win a={18.8} b={21.6}><Contract /></Win>
      <Win a={20.6} b={25.2}><MapSheet /></Win><Win a={43.6} b={51.4}><MapSheet /></Win><Win a={24.5} b={30.9}><Talbot /></Win><Win a={30} b={35.5}><Money /></Win>
      <Win a={34.8} b={39.8}><Daily /></Win><Win a={39} b={44.4}><Farmer /></Win><Win a={50.5} b={59.8}><Fatwa /></Win><Win a={59} b={65.8}><Quote /></Win><Win a={65} b={72.7}><Boycott /></Win>
      <Win a={72} b={79.4}><Harem /></Win><Win a={78.8} b={92.3}><Talk /></Win><Win a={91.6} b={100.9}><Tehran /></Win><Win a={100} b={121}><End /></Win>
    </Cam></Gate>
    <BurnFlash t={13.7} dur={0.4} /><BurnFlash t={91.95} dur={0.4} /><BurnFlash t={97.1} dur={0.35} /><BurnFlash t={97.55} dur={0.25} />
    <Film />
    {[[13.9, 16.5], [38.3, 43.8], [65.6, 67.5], [69.7, 72.2], [95.3, 100.2]].map(([a, b]) => s > a && s < b ? <div key={a} style={{ position: "absolute", left: 24, top: 30, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 25, color: "rgba(246,238,224,.75)" }}>فیلم آرشیوی ایران، ۱۹۲۵</div> : null)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("tobacco-harem/mix.wav")} />
  </AbsoluteFill>; };

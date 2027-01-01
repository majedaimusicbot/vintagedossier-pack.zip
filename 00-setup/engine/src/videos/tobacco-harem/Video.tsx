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
  C(0, 0, -60, 1.12), C(2.45, 0, -40, 1.18), C(3.0, 60, 330, 0.9, 1), C(6.9, 60, 350, 0.95, 1), C(7.35, 70, 1080, 1.0), C(8.2, 70, 1080, 1.05),
  C(8.8, 190, 560, 1.75, -1), C(13.45, 190, 545, 2.0, -1),
  C(14.05, 2000, 0, 0.98), C(16.2, 2000, 0, 1.03), C(16.75, 2000, 1000, 0.95), C(18.7, 2000, 1000, 1.02),
  C(19.2, 2050, 2300, 0.95, 1.2), C(20.6, 2050, 2300, 1.0, 1.2), C(21.05, 3700, 2200, 0.6, -2), C(21.6, IR.x, IR.y - 90, 0.78), C(24.5, IR.x, IR.y - 60, 0.84),
  C(25.1, 8300, 600, 1), C(28.3, 8300, 640, 1.05), C(28.75, 8300, 1550, 0.98, -1), C(30.0, 8300, 1550, 1.02, -1), C(30.6, 8300, 3150, 1), C(34.7, 8300, 3180, 1.06),
  C(35.35, 6400, 4700, 0.72, 1.5), C(36.0, 6400, 4700, 0.78), C(39.05, 6400, 4740, 0.81), C(39.65, 4400, 4700, 0.98, -1), C(43.7, 4400, 4700, 1.05, -1),
  C(44.25, wS.x, wS.y - 20, 1.15), C(45.6, wS.x, wS.y - 20, 1.2), C(46.15, wT.x + 90, wT.y, 1.15), C(47.3, wT.x + 90, wT.y, 1.18), C(47.9, IR.x - 20, IR.y - 110, 0.78), C(50.5, IR.x - 20, IR.y - 110, 0.82),
  C(51.3, 2000, 4500, 0.95), C(53.9, 2000, 4500, 1), C(54.4, 2000, 5500, 0.92, 1), C(56.2, 2000, 5510, 0.95, 1), C(56.75, 2050, 6680, 0.95, -1), C(59.0, 2050, 6690, 1, -1),
  C(59.5, 100, 6400, 0.98), C(65.0, 100, 6420, 1.05), C(65.6, 100, 8200, 0.96), C(67.35, 100, 8200, 1.0), C(67.8, 100, 9250, 1), C(69.1, 100, 9250, 1.03), C(69.7, 100, 10300, 0.98), C(71.9, 100, 10300, 1.06),
  C(72.55, 2600, 8400, 0.95, 1), C(74.0, 2600, 8400, 1, 1), C(74.5, 2600, 9500, 0.95), C(78.7, 2600, 9480, 1.06),
  C(79.25, 4700, 8600, 0.98, -1), C(84.55, 4700, 8620, 1.04, -1), C(85.15, 6500, 8600, 0.98), C(87.9, 6500, 8560, 1.1), C(88.5, 4700, 8600, 1.0, -1), C(91.5, 4700, 8640, 1.1, -1),
  C(92.2, 8500, 7200, 0.95), C(95.1, 8500, 7200, 1), C(95.6, 8500, 8350, 0.96), C(100.05, 8500, 8360, 1.05),
  C(100.7, 8500, 9900, 0.98), C(105.2, 8500, 9900, 1.05), C(105.65, 8500, 11050, 0.95, 1), C(106.95, 8500, 11050, 0.99, 1), C(107.6, 6500, 11000, 1), C(110.9, 6500, 11000, 1.06),
  C(111.5, 4600, 11000, 0.95, 1), C(113.95, 4600, 11000, 1, 1), C(114.6, 2600, 11200, 0.95), C(117.0, 2600, 11200, 1.0), C(120.8, 2600, 11180, 1.06),
];

const Hook: React.FC = () => <>
  <P src="shah.jpg" a={A.shah} w={820} keys={[{ t: 2.3, x: 0, y: -60, r: -2 }, { t: 2.95, x: -170, y: -140, s: 0.72, r: -6 }]} t0={-0.5}><Win a={0} b={2.7}><Lb e={E.shah} x={440} y={1170} size={76} /></Win></P>
  <P src="anis.jpg" a={A.anis} w={640} keys={still(200, 690, 3)} t0={2.78} from={[420, 120, 12]} zoom={0.03}>
    <Win a={0} b={8.6}><Lb e={E.anis0} x={345} y={730} size={58} red /></Win>
    <Svg><PenPath d={wobblyEllipse(342, 158, 112, 50, 2)} t={10.9} dur={0.55} width={5} /></Svg>
    <Lb e={E.why} x={345} y={445} size={74} red font={"'Lalezar'"} />
  </P>
  <Svg><Smash x={40} y={1420} t={7.4} t0={6.75} k={2.3} /></Svg>
</>;

const Date1890: React.FC = () => <>
  <P clip="columns" n={59} a={FILM} w={900} keys={still(2000, 0, -2)} t0={13.75}><L text="کمی به عقب برگردیم" t={15.2} x={490} y={740} size={60} cps={34} /></P>
  <RollFa from={E.y90.a} to={E.y90.b} t={E.y90.t} t2={E.y90.t2} x={2000} y={960} size={440} /><Rule x={2000} y={1230} w={560} t={17.5} />
</>;
const Contract: React.FC = () => <><P src="shah_hall.jpg" a={A.shah_hall} w={900} keys={still(2050, 1830, -2)} t0={18.8} /><Deed x={2050} y={2560} t0={18.95}><StampFa text="امضا شد" t={20.1} x={400} y={560} size={130} /></Deed></>;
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
    {late ? <><Lb e={E.shz} x={SHZ[0]} y={SHZ[1] - 110} size={80} /><Lb e={E.tbz} x={TBZ[0] + 60} y={TBZ[1] - 110} size={80} /><StampFa text="بازارها تعطیل" t={48.2} x={ll(53.5, 33.5)[0]} y={ll(53.5, 33.5)[1]} size={150} rot={-7} light /></>
      : <><L text="ایران" t={21.8} x={ll(53.6, 36.3)[0]} y={ll(53.6, 36.3)[1]} size={170} bare font={"'Lalezar'"} /><Lb e={E.buy} x={ll(50.6, 33.9)[0]} y={ll(50.6, 33.9)[1]} size={92} /><Lb e={E.sell} x={ll(57.2, 33.9)[0]} y={ll(57.2, 33.9)[1]} size={92} /><Lb e={E.exp} x={ll(56, 30.6)[0]} y={ll(56, 30.6)[1]} size={92} red /></>}
    <Lb e={E.no} x={ll(54.5, 27.3)[0]} y={ll(54.5, 27.3)[1]} size={96} red />
  </MapBase>; };

const Talbot: React.FC = () => <>
  <RollFa from={0} to={50} t={E.fifty.t} t2={E.fifty.t2} x={8300} y={430} size={620} color={T.color.red} /><Lb e={E.fiftyL} x={8300} y={850} size={104} bare font={"'Lalezar'"} />
  <Paper x={8300} y={1550} w={760} h={900} t0={28.5} r={-2}>
    <svg width={760} height={900} style={{ position: "absolute" }}><g fill="#221a12"><rect x={280} y={150} width={200} height={170} rx={10} /><rect x={222} y={306} width={316} height={26} rx={13} /><ellipse cx={380} cy={400} rx={92} ry={112} /><path d="M140,740 C150,590 260,540 335,520 L425,520 C500,540 610,590 620,740 Z" /></g><path d="M335,520 L380,640 L425,520 Z" fill="#e6dcc6" /><path d="M370,535 L390,535 L396,620 L380,640 L364,620 Z" fill={T.color.red} /><text x={380} y={430} textAnchor="middle" fontSize={130} fontFamily="'Lalezar'" fill={T.color.red}>؟</text></svg>
    <Lb e={E.tal} x={380} y={815} size={72} /></Paper>
</>;
const Money: React.FC = () => { const q = useProg(33.6, 0.6); const a = -Math.PI / 2, b = a + q * Math.PI / 2; return <>
  <Lb e={E.shareQ} x={8300} y={2650} size={84} /><RollFa from={0} to={15000} t={E.k15.t} t2={E.k15.t2} x={8300} y={2930} size={330} /><Lb e={E.k15L} x={8300} y={3170} size={92} bare font={"'Lalezar'"} />
  <Svg><g transform="translate(8300,3480)">{q > 0 ? <><circle r={170} fill="#e6dcc6" stroke="#221a12" strokeWidth={8} /><path d={`M0,0 L0,-170 A170,170 0 0 1 ${Math.cos(b) * 170},${Math.sin(b) * 170} Z`} fill={T.color.red} stroke="#221a12" strokeWidth={6} /></> : null}</g></Svg>
  <Lb e={E.q4} x={8300} y={3735} size={80} red /></>; };

const Daily: React.FC = () => <>
  <P src="woman_qalyan.jpg" a={A.woman_qalyan} w={760} keys={still(6240, 4290, -4)} t0={35.95}><Lb e={E.cafe} x={270} y={690} size={74} /></P>
  <P src="family.jpg" a={A.family} w={640} keys={still(6630, 4840, 4)} t0={36.6} from={[420, 0, 12]}><Lb e={E.home} x={560} y={10} size={74} /></P>
  <P clip="bazaar" n={90} a={FILM} w={860} keys={still(6330, 5290, -2)} t0={38.15} from={[-420, 60, -10]}><Lb e={E.baz} x={450} y={690} size={74} red /></P></>;
const Farmer: React.FC = () => <><P src="shiraz.jpg" a={A.shiraz} w={900} keys={still(4430, 5140, -2)} t0={40.7} from={[460, 60, 11]}><L text="شیراز، ۱۸۹۱" t={41.2} x={700} y={50} size={46} /><Lb e={E.comp} x={470} y={600} size={78} red /></P><P clip="caravan" n={113} a={FILM} w={900} keys={still(4370, 4370, 1.5)} t0={39.35}>
  <Lb e={E.farm} x={610} y={-12} size={70} /></P></>;

const Fatwa: React.FC = () => <>
  <Lb e={E.dec} x={2000} y={4150} size={120} bare font={"'Lalezar'"} /><RollFa from={E.y91.a} to={E.y91.b} t={E.y91.t} t2={E.y91.t2} x={2000} y={4440} size={440} /><Rule x={2000} y={4710} w={560} t={53.1} />
  <P src="fatwa.jpg" a={A.fatwa} w={680} keys={still(2000, 5490, 2)} t0={54.2} from={[500, 0, 16]}><Lb e={E.hokm} x={370} y={1010} size={84} red /></P>
  <P src={A.shirazi_file} a={A.shirazi} w={620} keys={still(2050, 6660, -3)} t0={56.5}><Lb e={E.mir} x={330} y={-14} size={72} /><Lb e={E.sam} x={330} y={620 / A.shirazi + 30} size={72} red /></P></>;
const Quote: React.FC = () => <Paper x={100} y={6400} w={880} h={1000} t0={59.35}>
  <div style={{ position: "absolute", top: 90, width: "100%", textAlign: "center", fontFamily: FA, fontWeight: 900, fontSize: 44, color: T.color.ink }}>متن حکم، منسوب به میرزای شیرازی</div>
  {[[E.q1, 340], [E.q2, 530], [E.q3, 720]].map(([e, y], i) => <Ink key={i} e={e as Ev} y={y as number} />)}
  <svg width={880} height={1000} style={{ position: "absolute" }}><PenPath d="M700,612 C560,630 380,600 180,622" t={63.4} dur={0.5} width={10} /></svg></Paper>;
const Ink: React.FC<{ e: Ev; y: number; x?: number; size?: number; c?: string }> = ({ e, y, x = 440, size = 112, c = T.color.ink }) => { const { s } = useSec(); if (s < e.t) return null; const p = Math.min(1, (Math.floor((s - e.t) * e.cps) + 1) / e.text.length);
  return <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", whiteSpace: "nowrap", direction: "rtl", fontFamily: "'Lalezar'", fontSize: size, color: c, clipPath: `inset(-20% 0 -20% ${(1 - p) * 100}%)` }}>{e.text}</div>; };

const Boycott: React.FC = () => { const { s, f } = useSec(); return <>
  <P clip="roofs" n={105} a={FILM} w={960} keys={still(100, 8150, -1.5)} t0={65.45}><StampFa text="تعطیل شد" t={67.0} x={520} y={380} size={170} light /></P>
  <Svg>{[-240, 90, 420].map((dx, i) => <g key={i} transform={`translate(${-30 + dx},${9540}) scale(1.45)`}><Qalyan f={f + i * 17} off={interpolate(s, [67.9 + i * 0.3, 68.05 + i * 0.3], [0, 1], clamp)} /></g>)}</Svg>
  <L text="قلیان‌ها خاموش شد" t={68.3} x={100} y={9690} size={80} />
  <P clip="hall" n={54} a={FILM} w={960} keys={still(100, 10250, 1.5)} t0={69.6}><Lb e={E.wall} x={520} y={780} size={80} red /></P></>; };

const Harem: React.FC = () => <>
  <P src="andarun.jpg" a={A.andarun} w={920} keys={still(2600, 8330, 2)} t0={72.4}><Lb e={E.har} x={480} y={20} size={80} /></P>
  <P src="anis_andarun.jpg" a={A.anis_andarun} w={Math.min(820, 1050 * A.anis_andarun)} keys={still(2600, 9440, -2)} t0={74.35} from={[460, 0, 12]}>
    <Lb e={E.anis} x={400} y={-10} size={96} red font={"'Lalezar'"} /><Lb e={E.shep} x={400} y={Math.min(820, 1050 * A.anis_andarun) / A.anis_andarun - 70} size={66} /><Lb e={E.fav} x={400} y={Math.min(820, 1050 * A.anis_andarun) / A.anis_andarun + 45} size={66} /></P></>;

const Talk: React.FC = () => { const { s } = useSec(); const dim = interpolate(s, [88.8, 90.2], [0, 0.55], clamp); return <>
  <P src="shah.jpg" a={A.shah} w={800} keys={[{ t: 88.6, x: 4700, y: 8560, r: 2 }, { t: 90.0, x: 4700, y: 8640, r: 9 }]} t0={79.05} dim={dim}><Win a={0} b={85.2}><Win a={0} b={83.25}><Lb e={E.rev} x={420} y={50} size={70} /></Win><Lb e={E.who} x={420} y={70} size={76} red /></Win></P>
  <Svg><Smash x={4740} y={9040} t={81.0} t0={80.5} k={1.5} /></Svg>
  <P src="anis.jpg" a={A.anis} w={860} keys={still(6500, 8480, -2)} t0={84.95} zoom={0.1}><Lb e={E.a1} x={455} y={720} size={100} font={"'Lalezar'"} /><Lb e={E.a2} x={455} y={875} size={100} font={"'Lalezar'"} /><Lb e={E.a3} x={455} y={1040} size={140} red font={"'Lalezar'"} /></P></>; };

const Tehran: React.FC = () => <>
  <P src="meidan.jpg" a={A.meidan} w={960} keys={still(8500, 7160, -2)} t0={92.1} zoom={0.14}><L text="میدان شاه، تهران" t={92.9} x={520} y={700} size={80} /></P>
  <P clip="soldiers" n={105} a={FILM} w={960} keys={still(8500, 8300, 1.5)} t0={95.2} from={[500, 0, 12]}><Lb e={E.teh} x={520} y={-14} size={90} red />
    <Svg><BurstIcon x={300} y={330} t={97.1} size={260} /><BurstIcon x={690} y={230} t={97.45} size={200} /><BurstIcon x={560} y={470} t={97.75} size={220} /></Svg><Lb e={E.dead} x={520} y={800} size={80} /></P></>;
const End: React.FC = () => { const { s } = useSec(); return <>
  <Win a={100} b={108}><Lb e={E.jan} x={8500} y={9560} size={120} bare font={"'Lalezar'"} /><RollFa from={E.y92.a} to={E.y92.b} t={E.y92.t} t2={E.y92.t2} x={8500} y={9840} size={440} /><Rule x={8500} y={10110} w={560} t={102.9} /><L text="شاه عقب نشست" t={103.9} x={8500} y={10220} size={88} red />
    <Deed x={8500} y={11000} t0={105.5}><StampFa text="لغو شد" t={106.2} x={400} y={520} size={230} rot={-12} light /></Deed></Win>
  <Win a={107} b={112}><RollFa from={0} to={500000} t={E.k500.t} t2={E.k500.t2} x={6500} y={10880} size={300} color={T.color.red} /><Lb e={E.k500L} x={6500} y={11120} size={120} bare font={"'Lalezar'"} /></Win>
  <Win a={110.8} b={116}><P src="shams.jpg" a={A.shams} w={960} keys={still(4600, 10950, 2)} t0={111.2}><Lb e={E.cmd} x={520} y={990} size={84} /></P></Win>
  {s > 113.5 ? <><P src="shah.jpg" a={A.shah} w={800} keys={still(2600, 11060, -2)} t0={114.3}>
    <Svg><g transform="translate(690,1080) scale(1.4)"><Qalyan off={1} /></g><PenPath d="M500,530 C600,700 740,900 890,1080" t={117.5} dur={0.35} width={24} /><PenPath d="M890,530 C780,700 640,900 490,1080" t={118.0} dur={0.35} width={24} /></Svg><Lb e={E.end} x={430} y={1180} size={120} red font={"'Lalezar'"} /></P></> : null}</>; };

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
    {[[13.9, 16.5], [38.3, 43.8], [65.6, 67.5], [69.7, 72.2], [95.3, 100.2]].map(([a, b]) => s > a && s < b ? <div key={a} style={{ position: "absolute", left: 50, top: 90, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 28, color: "rgba(246,238,224,.75)" }}>فیلم آرشیوی ایران، ۱۹۲۵</div> : null)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("tobacco-harem/mix.wav")} />
  </AbsoluteFill>; };

// The colonel who came to dismiss Mosaddegh and was arrested, August 1953. 45 seconds. Times = spoken words (timeline.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { BurnFlash, clamp, CountryFocus, Gate, K, MapBase, MapData, mapXY, NATION, PlaneIcon, PulseMarker, RouteLine, useSec } from "../../styles/dossier/kit";
import { BIG, Cam, FA, Film, L, P as Print, Paper, RollFa, Rule, StampFa, Win } from "../tobacco-harem/parts";
import { Bars, Flags, Night, Officer, Radio } from "./Draw";
import TL from "./timeline.json";
import A from "./aspects.json";
import MAPJ from "../../../public/mosaddegh1953/map_route.json";

const E = TL.ev, FILM = 960 / 720, MAP = MAPJ as unknown as MapData;
type Ev = { t: number; text: string; cps: number };
const Lb: React.FC<{ e: Ev; x: number; y: number; size?: number; red?: boolean; bare?: boolean; rot?: number; font?: string }> = ({ e, ...p }) => <L text={e.text} t={e.t} cps={e.cps} {...p} />;
const P: React.FC<React.ComponentProps<typeof Print>> = (p) => <Print dir="mosaddegh1953" {...p} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const At: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => <div style={{ position: "absolute", left: x, top: y }}>{children}</div>;
const still = (x: number, y: number, r = 0, s = 1): K[] => [{ t: 0, x, y, r, s }];

const M = { x: 3200, y: 2200, s: 0.55 }; const ll = (lon: number, lat: number) => mapXY(MAP, lon, lat);
const RAM = ll(50.65, 36.9), BAG = ll(44.4, 33.3), ROM = ll(12.5, 41.9);
const MX = M.x + (RAM[0] + ROM[0]) / 2 * M.s, MY = M.y + (RAM[1] + ROM[1]) / 2 * M.s;

const C = (t: number, x: number, y: number, z = 1, r = 0): K => ({ t, x, y, z, r });
const CAM: K[] = [
  C(0, -240, 40, 0.98), C(2.95, 60, 40, 1.12), C(3.5, 2500, 0, 1), C(5.45, 2500, 0, 1.05), C(6.0, 60, 40, 1.05), C(7.5, 60, 40, 1.16), C(8.0, 4900, 0, 1), C(10.2, 4900, 0, 1.05),
  C(10.75, 7300, 0, 1), C(13.35, 7300, 0, 1.06), C(13.9, 9700, 0, 1), C(15.25, 9700, 0, 1.05), C(15.8, 0, 2400, 1), C(18.2, 0, 2400, 1.06), C(18.75, -2500, 2400, 1), C(21.6, -2500, 2400, 1.06),
  C(22.15, MX, MY, 1), C(25.45, MX, MY + 10, 1.04), C(26.0, 6900, 2400, 1), C(27.85, 6900, 2400, 1.05), C(28.4, 9300, 2400, 1), C(30.15, 9300, 2400, 1.07), C(30.75, 0, 4700, 1), C(31.6, 0, 4700, 1.03), C(32.15, 0, 6900, 1), C(33.4, 0, 6900, 1.04),
  C(33.95, 2400, 4700, 1), C(35.45, 2400, 4700, 1.05), C(36.0, 4800, 4700, 1), C(36.8, 4800, 4700, 1.03), C(37.35, 0, 2400, 1.02), C(38.7, 0, 2400, 1.07), C(39.25, 7200, 4700, 1), C(45, 7200, 4700, 1.09),
];

const Map: React.FC = () => { const q = (a: number[], b: number[], k: number) => `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${(a[1] + b[1]) / 2 - k} ${b[0]},${b[1]}`;
  return <MapBase map={MAP} x={M.x} y={M.y} s={M.s} land={(n) => n === "Iran" || n === "Persia" ? "rgba(232,214,168,.85)" : "rgba(214,196,150,.42)"} svg={<>
    <CountryFocus d={MAP.shapes["Iran"] ?? MAP.shapes["Persia"]} t={22.0} rgb={NATION.ally} id="irm" />
    <RouteLine d={q(RAM, BAG, 0)} t={22.5} dur={0.9} width={13} /><RouteLine d={q(BAG, ROM, 0)} t={24.1} dur={1.1} width={13} />
    <PulseMarker x={RAM[0]} y={RAM[1]} t={22.2} r={20} /><PulseMarker x={BAG[0]} y={BAG[1]} t={23.3} r={20} /><PulseMarker x={ROM[0]} y={ROM[1]} t={25.1} r={20} />
    <Win a={22.4} b={23.9}><PlaneIcon a={RAM} b={BAG} t={22.5} t2={23.4} size={230} /></Win><Win a={23.9} b={26.5}><PlaneIcon a={BAG} b={ROM} t={24.1} t2={25.3} size={230} /></Win></>}>
    <L text="ایران" t={22.25} x={RAM[0] - 60} y={RAM[1] - 190} size={130} font={BIG} /><Lb e={E.bag} x={BAG[0] - 20} y={BAG[1] + 190} size={130} red font={BIG} /><Lb e={E.rom} x={ROM[0] + 90} y={ROM[1] - 190} size={170} red font={BIG} />
  </MapBase>; };

const Cell: React.FC = () => { const { s } = useSec(); return <><Paper x={-440} y={2400} w={640} h={820} t0={15.6} r={-1.5}><svg width={640} height={820} style={{ position: "absolute" }}><g transform="translate(320,450) scale(1.05)"><Officer /></g><Bars w={640} h={820} t={17.1} /></svg></Paper>
  {s < 30 ? <><Lb e={E.night} x={430} y={2250} size={150} bare font={BIG} /><Lb e={E.arr} x={430} y={2500} size={150} red font={BIG} /></> : <><Lb e={E.who} x={430} y={2400} size={180} red font={BIG} /></>}</>; };
const Firman: React.FC = () => <><Paper x={6880} y={0} w={700} h={860} t0={10.5} r={-1.5}>
  <div style={{ position: "absolute", top: 50, width: "100%", textAlign: "center", fontFamily: BIG, fontSize: 104, color: T.color.ink }}>فرمان</div><svg width={700} height={860} style={{ position: "absolute" }}><path d="M80,235 H620" stroke={T.color.red} strokeWidth={6} />{[300, 360, 560, 620].map((y, i) => <path key={y} d={`M${100 + i * 24},${y} H610`} stroke="#221a12" strokeWidth={8} strokeDasharray="74 14 46 12" opacity={0.45} />)}<circle cx={170} cy={720} r={64} fill="#a92a2e" stroke="#7d1318" strokeWidth={8} /></svg>
  <Win a={11.6} b={14}><L text="محمد مصدق" t={11.7} x={350} y={455} size={96} font={BIG} /></Win><div style={{ position: "absolute", right: 40, bottom: 20, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 28, color: T.color.ink, opacity: 0.8 }}>بازسازی گرافیکی</div></Paper>
  <Lb e={E.fir} x={7760} y={-130} size={170} bare font={BIG} /><Lb e={E.fired} x={7760} y={110} size={150} red font={BIG} /></>;
const Mos: React.FC<{ x: number; y: number; t0: number; w?: number; children?: React.ReactNode }> = ({ x, y, t0, w = 660, children }) => <P src="mos51.jpg" a={A.mos51} w={w} keys={still(x, y, 1.5)} t0={t0} from={[400, 0, 9]}>{children}</P>;

export const Mosaddegh1953: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [44.5, 45], [0, 1], clamp);
  return <AbsoluteFill style={{ background: T.color.desk }}>
    <Gate shakes={[6.95, 7.25, 14.9, 17.3, 42.75]}><Cam keys={CAM}>
      <Win a={-1} b={3.6}><At x={0} y={0}><Night walk={3} trap={99} /></At><Lb e={E.mid} x={-330} y={-330} size={170} bare font={BIG} /><Win a={1.9} b={3.6}><Lb e={E.far} x={330} y={-310} size={110} red font={BIG} /></Win></Win>
      <Win a={3} b={6.1}><Mos x={2960} y={0} t0={3.25} /><Lb e={E.pm} x={2060} y={-110} size={170} bare font={BIG} /><Lb e={E.off} x={2060} y={130} size={150} red font={BIG} /></Win>
      <Win a={5.5} b={8.1}><At x={0} y={0}><Night walk={0.1} trap={6.5} /></At><StampFa text="خودش دستگیر شد!" t={7.2} x={60} y={300} size={160} light /></Win>
      <Win a={7.5} b={10.8}><Lb e={E.mor} x={4460} y={-300} size={170} bare font={BIG} /><RollFa from={E.y.a} to={E.y.b} t={E.y.t} t2={E.y.t2} x={4460} y={0} size={380} /><Rule x={4460} y={230} w={560} t={9.6} /><P clip="street" n={75} a={FILM} w={820} keys={still(5370, 0, 1.5)} t0={8.1} from={[420, 0, 9]}><Lb e={E.teh} x={425} y={590} size={120} red font={BIG} /></P></Win>
      <Win a={10.2} b={14}><Firman /></Win>
      <Win a={13.4} b={15.9}><Mos x={9700} y={0} t0={13.6} /><StampFa text="نپذیرفت!" t={14.85} x={9700} y={230} size={230} light /><L text="مصدق" t={14.0} x={9020} y={-60} size={150} bare font={BIG} /></Win>
      <Win a={15.3} b={18.9}><Cell /></Win><Win a={36.8} b={39.4}><Cell /></Win>
      <Win a={18.2} b={22.3}><Svg><g transform="translate(-2960,2430) scale(1.02)"><Radio on={19.1} /></g></Svg><Lb e={E.morn} x={-2020} y={2130} size={150} bare font={BIG} /><Lb e={E.coup} x={-2020} y={2430} size={102} red font={BIG} /></Win>
      <Win a={21.6} b={26.1}><Map /></Win>
      <Win a={25.5} b={28.6}><P clip="avenue" n={75} a={FILM} w={1060} keys={still(6900, 2380, -1.5)} t0={25.8} from={[-380, 0, -9]}><Lb e={E.over} x={550} y={760} size={130} red font={BIG} /></P></Win>
      <Win a={27.9} b={30.9}><Win a={28} b={29.5}><Lb e={E.three} x={9300} y={2400} size={260} bare font={BIG} /></Win><At x={9300} y={2400}><div style={{ perspective: 1800, position: "absolute", left: -640, top: -260 }}>{s > 29.45 ? <div style={{ width: 1280, height: 520, background: T.color.red, boxShadow: "0 24px 60px #000a", transform: `rotateY(${interpolate(s, [29.45, 29.85], [90, 0], clamp)}deg)` }} /> : null}</div></At><L text={E.turn.text} t={29.7} cps={60} x={9300} y={2400} size={250} bare font={BIG} /></Win>
      <Win a={30.2} b={34.1}><P src="tanks.jpg" a={A.tanks} w={1040} keys={still(0, 4710, -1.5)} t0={30.45} from={[-380, 0, -9]}><Lb e={E.d28} x={300} y={40} size={130} red font={BIG} /><L text="تهران، ۱۹۵۳" t={31.0} x={880} y={690} size={52} cps={40} /></P></Win>
      <Win a={31.6} b={34.1}><P src="coupmen.jpg" a={A.coupmen} w={590} keys={still(-420, 6900, -1.5)} t0={31.85} from={[-380, 0, -9]}><L text="زاهدی و همراهانش، ۱۳۳۲" t={32.1} x={318} y={800} size={46} cps={50} /></P><Svg><g transform="translate(170,6770) scale(1.25)"><Flags t1={32.4} t2={33.0} /></g></Svg></Win>
      <Win a={33.4} b={36.1}><P src="trial.jpg" a={A.trial} w={640} keys={still(2920, 4700, 1.5)} t0={33.65} from={[400, 0, 9]}><L text="مصدق در راه دادگاه، ۱۹۵۳" t={34.0} x={342} y={690} size={42} cps={50} /></P><P src="mos67.jpg" a={A.mos67} w={400} keys={still(2270, 4730, -2)} t0={34.35} from={[0, 380, -8]}><L text="احمدآباد، دههٔ ۱۹۶۰" t={34.7} x={215} y={585} size={36} cps={50} /></P><L text="سقوط" t={34.9} x={1785} y={4600} size={170} red font={BIG} /><L text="دولت مصدق" t={34.1} x={1785} y={4800} size={96} bare font={BIG} /></Win>
      <Win a={35.5} b={37.5}><P clip="shah" n={66} a={FILM} w={1000} keys={still(5060, 4700, 1.5)} t0={35.75} from={[400, 0, 9]}><L text="فیلم شاه، ۱۹۵۹" t={35.9} x={520} y={720} size={50} cps={60} /></P><Lb e={E.back} x={4225} y={4700} size={118} red font={BIG} /></Win>
      <Win a={38.7} b={46}>{A.nas ? <P src="nas.jpg" a={A.nas} w={690} keys={still(7720, 4700, 1.5)} t0={39.0} from={[400, 0, 9]} /> : <Paper x={7720} y={4700} w={690} h={830} t0={39.0} r={1.5}><svg width={690} height={830} style={{ position: "absolute" }}><g transform="translate(345,460) scale(1.1)"><Officer /></g></svg></Paper>}
        <Lb e={E.name} x={6820} y={4480} size={150} bare font={BIG} /><Lb e={E.later} x={6820} y={4700} size={90} /><StampFa text="رئیس ساواک" t={42.7} x={6830} y={4930} size={180} light /></Win>
    </Cam></Gate>
    <BurnFlash t={6.95} dur={0.25} /><BurnFlash t={42.75} dur={0.25} /><Film />
    {[[8.0, 10.4], [25.9, 28.0]].map(([a, b]) => s > a && s < b ? <div key={a} style={{ position: "absolute", left: 24, top: 30, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 34, color: "#f6eee0", background: "rgba(12,9,7,.72)", padding: "2px 16px" }}>فیلم آرشیوی تهران، ۱۹۴۴</div> : null)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} /><Audio src={staticFile("mosaddegh1953/mix.wav")} />
  </AbsoluteFill>; };

// The photographer who shot at the Shah, 4 Feb 1949. Under one minute. Times = spoken words (timeline.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { BurnFlash, clamp, Gate, K, PenPath, StringLine, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { BIG, Cam, FA, Film, L, P as Print, Paper, RollFa, Rule, StampFa, Win } from "../tobacco-harem/parts";
import { Crowd, Pistol, PressCam, Rounds, Steps, Unknown } from "./Draw";
import TL from "./timeline.json";
import A from "./aspects.json";

const E = TL.ev, FILM = 960 / 720, SHOTS = TL.shots, JAM = TL.jam;
type Ev = { t: number; text: string; cps: number };
const Lb: React.FC<{ e: Ev; x: number; y: number; size?: number; red?: boolean; bare?: boolean; rot?: number; font?: string }> = ({ e, ...p }) => <L text={e.text} t={e.t} cps={e.cps} {...p} />;
const P: React.FC<React.ComponentProps<typeof Print>> = (p) => <Print dir="shah1949" {...p} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const still = (x: number, y: number, r = 0, s = 1): K[] => [{ t: 0, x, y, r, s }];
const W = 590; // width of the 1958 portrait

const C = (t: number, x: number, y: number, z = 1, r = 0): K => ({ t, x, y, z, r });
const CAM: K[] = [
  C(0, 0, 0, 0.92), C(3.5, 0, -30, 1.12), C(4.0, 2200, 0, 1), C(4.7, 2200, 0, 1.02), C(5.1, 0, -40, 1.3), C(6.2, 0, -40, 1.42), C(6.65, 4400, 0, 1), C(8.7, 4400, 0, 1.06), C(9.2, 6600, 0, 1), C(10.7, 6600, 0, 1.06),
  C(11.25, 8800, 0, 1), C(13.6, 8800, 0, 1.05), C(14.15, 11000, 0, 1), C(16.45, 11000, 0, 1.05), C(17.0, 0, 2200, 1), C(19.75, 0, 2200, 1.05), C(20.3, 2600, 2200, 1), C(21.95, 2860, 2160, 1.28),
  C(22.5, 5400, 2200, 1), C(22.95, 5400, 2200, 1.04), C(23.4, 7800, 2200, 1, 0.4), C(26.4, 7800, 2200, 1.08, 0.4), C(26.95, 5250, 2200, 1.02), C(30.85, 5250, 2200, 1.12), C(31.4, 7800, 2200, 1.03, 0.4), C(32.05, 7800, 2200, 1.06, 0.4),
  C(32.65, 0, 4400, 0.95), C(35.8, 0, 4400, 1.05), C(36.0, 20, 4400, 1.1), C(36.7, 20, 4400, 1.14), C(37.3, 2700, 4400, 1), C(40.0, 2700, 4400, 1.06), C(42.0, 2760, 4420, 1.1),
  C(42.55, 5200, 4400, 1), C(44.75, 5200, 4400, 1.05), C(45.3, 7400, 4400, 1), C(47.0, 7400, 4400, 1.05), C(47.6, 9700, 4400, 1), C(50.75, 9700, 4400, 1.05), C(51.4, 9700, 4260, 1.5), C(54.6, 9700, 4240, 1.7),
];

const Hud: React.FC = () => { const { s } = useSec(); return s > 22.1 && s < 36.9 ? <svg width={1920} height={1080} style={{ position: "absolute" }}><g transform="translate(70,14)"><rect x={-40} y={0} width={440} height={138} fill="rgba(12,9,7,.72)" /><g transform="translate(20,74)"><Rounds shots={SHOTS} jam={JAM} k={0.55} /></g></g></svg> : null; };
const Shah: React.FC<{ x: number; y: number; t0: number; r?: number; children?: React.ReactNode }> = ({ x, y, t0, r = 1.5, children }) => <P src="shah58.jpg" a={A.shah58} w={W} keys={still(x, y, r)} t0={t0} from={[380, 0, 9]} zoom={0}>{children}</P>;

const Hit: React.FC = () => <Shah x={8180} y={2200} t0={23.1}>
  <Svg><PenPath d={wobblyEllipse(282, 205, 225, 165, 2)} t={23.35} dur={0.45} width={11} /><PenPath d={wobblyEllipse(232, 480, 115, 80, 3)} t={25.1} dur={0.4} width={11} /><PenPath d={wobblyEllipse(480, 705, 135, 95, 4)} t={31.25} dur={0.35} width={11} /></Svg><L text="عکس: ۱۹۵۸" t={23.3} x={130} y={870} size={34} cps={60} /></Shah>;
const Face: React.FC = () => A.fakhr ? <P src="fakhr.jpg" a={A.fakhr} w={560} keys={still(-430, 2200, -2)} t0={16.8} from={[-380, 0, -9]}>{null}</P>
  : <Paper x={-430} y={2200} w={640} h={820} t0={16.8} r={-2}><svg width={640} height={820} style={{ position: "absolute" }}><g transform="translate(320,420)"><Unknown /></g></svg></Paper>;
const Card: React.FC = () => A.card ? <P src="card.jpg" a={A.card} w={860} keys={still(450, 2380, 2)} t0={18.3} from={[420, 60, 10]}>{null}</P>
  : <Paper x={470} y={2370} w={820} h={480} t0={18.3} r={2}><div style={{ position: "absolute", top: 44, width: "100%", textAlign: "center", direction: "rtl", fontFamily: BIG, fontSize: 84, color: T.color.ink }}>کارت خبرنگاری</div><svg width={820} height={480} style={{ position: "absolute" }}><path d="M60,175 H760" stroke={T.color.red} strokeWidth={6} /><rect x={60} y={210} width={170} height={205} fill="#cdbf9c" stroke="#221a12" strokeWidth={5} /><g transform="translate(145,330) scale(.27)"><Unknown /></g>{[240, 300, 360].map((y, i) => <path key={y} d={`M${300 + i * 60},${y} H755`} stroke="#221a12" strokeWidth={7} strokeDasharray="70 14 40 12" opacity={0.5} />)}</svg><div style={{ position: "absolute", left: 250, bottom: 18, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 26, color: T.color.ink, opacity: 0.75 }}>بازسازی گرافیکی</div></Paper>;

const Night: React.FC = () => <>
  <P clip="gate" n={105} a={FILM} w={A.hospital ? 860 : 1100} keys={still(A.hospital ? 4740 : 5200, 4400, -1.5)} t0={42.35} from={[-380, 0, -9]} dim={0.18}><Lb e={E.law} x={A.hospital ? 470 : 590} y={40} size={110} red font={BIG} /></P>
  {A.hospital ? <P src="hospital.jpg" a={A.hospital} w={820} keys={still(5650, 4430, 2)} t0={42.6} from={[420, 0, 9]}><L text="شاه پس از ترور، ۱۹۴۹" t={42.9} x={425} y={640} size={54} cps={40} /></P> : null}</>;
const Who: React.FC = () => { const q: [string, number, number, number][] = [["حزب توده؟", 9020, 4170, 48.0], ["گروه مذهبی؟", 10290, 4170, 48.4], ["خود دربار؟", 9040, 4640, 48.8]]; return <>
  <Win a={0} b={51.1}><Svg>{q.map(([, x, y, t]) => <StringLine key={t} a={[9700, 4250]} b={[x, y]} t={t} dur={0.35} sag={40} />)}</Svg></Win>
  {A.fakhr ? <P src="fakhr.jpg" a={A.fakhr} w={500} keys={still(9700, 4330, 1)} t0={47.4}>{null}</P> : <Paper x={9700} y={4330} w={540} h={690} t0={47.4} r={1}><svg width={540} height={690} style={{ position: "absolute" }}><g transform="translate(270,350) scale(.9)"><Unknown /></g></svg></Paper>}
  <Win a={0} b={51.1}>{q.map(([n, x, y, t]) => <L key={n} text={n} t={t + 0.25} x={x} y={y} size={84} />)}<L text="ادعاها، نه سند قطعی" t={49.0} x={10290} y={4640} size={46} cps={40} /></Win><Win a={0} b={51.3}><Lb e={E.who} x={9700} y={4810} size={104} red font={BIG} /></Win>
  <L text="؟" t={51.1} x={9700} y={4225} size={270} red font={BIG} bare={false} /><Lb e={E.unk} x={9700} y={4500} size={82} /></>; };

export const Shah1949: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [54.0, 54.6], [0, 1], clamp);
  return <AbsoluteFill style={{ background: T.color.desk }}>
    <Gate shakes={[5.15, ...SHOTS, JAM, 41.4, 41.7, 44, 46.25]}><Cam keys={CAM}>
      <Win a={-1} b={6.8}><Svg><g transform="translate(0,90) scale(1.02)"><PressCam out={interpolate(s, [4.85, 5.1], [0, 1], clamp)} shot={5.15} /></g></Svg><Win a={0} b={4.2}><Lb e={E.pho} x={-610} y={-60} size={150} bare font={BIG} /></Win></Win>
      <Win a={3.5} b={5.3}><Shah x={2560} y={0} t0={3.7} /><L text="عکس: ۱۹۵۸" t={3.95} x={2560} y={385} size={34} cps={60} /><Lb e={E.king} x={1700} y={0} size={190} bare font={BIG} /></Win>
      <Win a={6.2} b={9.3}><Svg><g transform="translate(4080,-215)"><Rounds shots={[1e9, 1e9, 1e9, 1e9, 1e9]} jam={1e9} t0={6.55} k={1.35} /></g></Svg><Lb e={E.five} x={4400} y={140} size={220} red font={BIG} /><Lb e={E.near} x={4400} y={390} size={110} bare font={BIG} /></Win>
      <Win a={8.7} b={11.3}><P src="hospital.jpg" a={A.hospital} w={780} keys={still(7070, 0, 2)} t0={9.0} from={[380, 0, 9]}><L text="عکس واقعی، ۱۹۴۹" t={9.3} x={400} y={610} size={50} cps={40} /></P><Lb e={E.how} x={6190} y={0} size={140} red font={BIG} /></Win>
      <Win a={10.7} b={14.3}><Lb e={E.day} x={8800} y={-310} size={190} bare font={BIG} /><RollFa from={E.y.a} to={E.y.b} t={E.y.t} t2={E.y.t2} x={8800} y={10} size={470} /><Rule x={8800} y={270} w={640} t={13.1} /><Lb e={E.greg} x={8800} y={370} size={76} red /></Win>
      <Win a={13.6} b={17.1}><P clip="avenue" n={90} a={FILM} w={980} keys={still(10570, 0, -1.5)} t0={13.9} from={[-380, 0, -9]}><Lb e={E.uni} x={530} y={720} size={110} red font={BIG} /></P><P src="shah43.jpg" a={A.shah43} w={600} keys={still(11560, 10, 2)} t0={14.5} from={[420, 0, 9]}><L text="محمدرضا شاه، ۱۹۴۳" t={14.7} x={325} y={790} size={54} cps={40} /></P></Win>
      <Win a={16.4} b={20.5}><Face /><Card /><Lb e={E.name} x={470} y={1960} size={170} bare font={BIG} /></Win>
      <Win a={19.7} b={22.7}><Svg><g transform="translate(2600,2200)"><Crowd mark={20.95} /></g></Svg><Win a={20.8} b={23}><Lb e={E.wait} x={3020} y={2500} size={80} red /></Win><L text="بازسازی گرافیکی" t={20.2} x={1960} y={2660} size={30} cps={90} /></Win>
      <Win a={22.0} b={23.6}><At x={5400} y={2200}><Steps shots={SHOTS} /></At></Win><Win a={26.3} b={31.6}><At x={5400} y={2200}><Steps shots={SHOTS} sway={[26.9, 31]} /></At><Win a={28} b={30.5}><Lb e={E.sway} x={5360} y={1850} size={100} red font={BIG} /></Win></Win>
      <Win a={22.9} b={32.9}><Hit /><Win a={23} b={26.9}><Lb e={E.cap} x={7330} y={2030} size={180} red font={BIG} /><Lb e={E.face} x={7330} y={2370} size={180} red font={BIG} /></Win><Win a={31} b={33}><Lb e={E.sho} x={7330} y={2250} size={220} red font={BIG} /></Win></Win>
      <Win a={32} b={37.4}><Svg><g transform={`translate(${-10 + (s > JAM && s < JAM + 0.5 ? Math.sin(s * 90) * 9 : 0)},4330) scale(1.25)`}><Pistol pull={interpolate(s, [34.0, 34.5], [0, 1], clamp)} jam={interpolate(s, [35.9, JAM], [0, 1], clamp)} /></g></Svg><Win a={33} b={36.05}><Lb e={E.six} x={-500} y={4680} size={130} bare font={BIG} /></Win><StampFa text="گیر کرد!" t={JAM} x={-430} y={4560} size={230} light /></Win>
      <Win a={36.7} b={42.8}><At x={2700} y={4400}><Steps drop={39.3} guards={40.2} fire={TL.fire} gone={41.95} /></At><Win a={38} b={41.1}><Lb e={E.alive} x={2400} y={4010} size={130} red font={BIG} /></Win><Win a={40.9} b={43}><Lb e={E.dead} x={2760} y={4075} size={120} /></Win></Win>
      <Win a={42.1} b={45.5}><Night /></Win>
      <Win a={44.6} b={47.8}><Paper x={7400} y={4400} w={900} h={780} t0={45.1} r={-1.5}><Lb e={E.tudeh} x={450} y={250} size={190} font={BIG} /><StampFa text="غیرقانونی" t={46.25} x={450} y={520} size={190} light /></Paper></Win>
      <Win a={47} b={55}><Who /></Win>
    </Cam></Gate>
    <BurnFlash t={5.15} dur={0.4} />{SHOTS.map((t) => <BurnFlash key={t} t={t} dur={0.16} />)}<BurnFlash t={41.9} dur={0.4} />
    <Film /><Hud />
    {[[13.9, 16.8], [42.4, 45.1]].map(([a, b]) => s > a && s < b ? <div key={a} style={{ position: "absolute", left: 24, top: 30, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 34, color: "#f6eee0", background: "rgba(12,9,7,.72)", padding: "2px 16px" }}>فیلم آرشیوی تهران، ۱۹۴۴</div> : null)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("shah1949/mix.wav")} />
  </AbsoluteFill>; };
const At: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => <div style={{ position: "absolute", left: x, top: y }}>{children}</div>;

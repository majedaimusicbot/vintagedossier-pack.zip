// The night Sheikh Khazal lost everything. One desk; the camera keeps coming back to the yacht. Times = spoken words (timeline.json).
import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { Arrow, BurnFlash, clamp, CountryFocus, Gate, K, MapBase, MapData, mapXY, NATION, PenPath, PulseMarker, TroopsIcon, useSec, wobblyEllipse } from "../../styles/dossier/kit";
import { BIG, Cam, FA, Film, L, P as Print, Paper, RollFa, Rule, StampFa, Win } from "../tobacco-harem/parts";
import { Boat } from "./Boat";
import TL from "./timeline.json";
import A from "./aspects.json";
import MAPJ from "../../../public/khazal/map_persia.json";

const E = TL.ev, MAP = MAPJ as unknown as MapData, FILM = 1000 / 750;
type Ev = { t: number; text: string; cps: number };
const Lb: React.FC<{ e: Ev; x: number; y: number; size?: number; red?: boolean; bare?: boolean; rot?: number; font?: string }> = ({ e, ...p }) => <L text={e.text} t={e.t} cps={e.cps} {...p} />;
const P: React.FC<React.ComponentProps<typeof Print>> = (p) => <Print dir="khazal" {...p} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={10} height={10} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const still = (x: number, y: number, r = 0, s = 1): K[] => [{ t: 0, x, y, r, s }];
const UW = 690; // portrait width

const M = { x: 7000, y: 1900, s: 0.8 };
const ll = (lon: number, lat: number) => mapXY(MAP, lon, lat);
const MOH = ll(48.18, 30.44), TEH = ll(51.42, 35.69), AHV = ll(48.69, 31.32);
const wm = (p: number[]) => [M.x + p[0] * M.s, M.y + p[1] * M.s]; const wMoh = wm(MOH), wMid = wm([(MOH[0] + TEH[0]) / 2, (MOH[1] + TEH[1]) / 2]);

const C = (t: number, x: number, y: number, z = 1, r = 0): K => ({ t, x, y, z, r });
const CAM: K[] = [
  C(0, 0, 0, 0.95), C(3.9, 20, 10, 1.08), C(4.6, 2300, 0, 1), C(8.3, 2310, 0, 1.05), C(8.95, 0, 20, 1.0), C(11.3, 0, 30, 1.13), C(11.95, 2310, 0, 1.02), C(15.4, 2310, 0, 1.08),
  C(16.0, 4860, 0, 0.98), C(20.7, 4870, 0, 1.03), C(21.35, 7300, 0, 1), C(22.9, 7300, 0, 1.03), C(23.7, wMoh[0] + 60, wMoh[1] - 20, 1.1), C(25.9, wMoh[0] + 60, wMoh[1] - 20, 1.2),
  C(26.55, 0, 2400, 0.96, 0.4), C(28.8, 0, 2400, 1.0, 0.4), C(29.45, 2700, 2400, 1), C(31.4, 2700, 2400, 1.03), C(32.1, 3350, 2400, 1, -0.4), C(34.0, 3350, 2400, 1.03, -0.4),
  C(34.7, 0, 4400, 0.96), C(38.45, 0, 4400, 1.01), C(39.1, 3000, 4400, 1), C(41.8, 3000, 4400, 1.06), C(42.5, 5700, 4400, 0.98, 0.4), C(45.25, 5700, 4400, 1.05, 0.4),
  C(45.9, 0, 6400, 0.96), C(48.8, 0, 6400, 1.0), C(49.5, 2700, 6400, 1), C(52.85, 2700, 6400, 1.06), C(53.45, 4750, 6400, 1.05), C(54.0, 4750, 6400, 1.07), C(54.6, 6150, 6400, 1), C(55.95, 6150, 6400, 1.03),
  C(56.55, 8300, 6400, 1, -0.5), C(58.05, 8300, 6400, 1.04, -0.5), C(58.8, wMid[0] - 20, wMid[1], 1.0), C(60.95, wMid[0] - 20, wMid[1] + 20, 1.05), C(61.6, 10800, 6400, 1), C(65.75, 10800, 6400, 1.06),
  C(66.4, 0, 8400, 1), C(72.35, 0, 8400, 1.1), C(73.0, 2700, 8400, 1), C(75.4, 2700, 8400, 1.05), C(75.95, 4900, 8400, 1), C(78.15, 4900, 8400, 1.04),
  C(78.9, 0, 0, 0.95), C(81.75, 0, 20, 1.12), C(82.35, 7000, 8400, 1.02, 0.6), C(84.25, 7000, 8400, 1.06, 0.6), C(84.85, 0, 20, 0.97), C(86.75, 0, 30, 1.1), C(87.3, 9100, 8400, 1.02, -0.5), C(88.65, 9100, 8400, 1.05, -0.5),
  C(89.2, wMid[0] - 20, wMid[1], 1.0), C(90.1, wMid[0] - 20, wMid[1], 1.02), C(90.65, 0, 10400, 0.97, 0.3), C(94.45, 0, 10400, 1.02, 0.3),
  C(95.1, 2900, 10400, 1), C(101.15, 2900, 10400, 1.07), C(101.8, 5600, 10400, 1), C(103.95, 5600, 10400, 1.04), C(104.55, 7800, 10400, 1, 0.4), C(110.65, 7800, 10400, 1.06, 0.4),
  C(111.3, 10500, 10400, 1), C(115.4, 10500, 10400, 1.06), C(116.1, 0, 10, 1.1), C(122.4, 0, 0, 0.92),
];

const Hook: React.FC = () => <>
  <P src="khazal_uniform.jpg" a={A.khazal_uniform} w={UW} keys={still(2760, 0, 2)} t0={4.35} from={[420, 60, 9]}>{null}</P>
  <Win a={4} b={8.95}><Lb e={E.own} x={1800} y={-110} size={150} bare font={BIG} /><Lb e={E.pow} x={1800} y={90} size={66} red /></Win>
  <Win a={11.3} b={16}><L text="بعد از آن شب" t={12.0} x={1800} y={-110} size={110} bare font={BIG} /><Lb e={E.never} x={1800} y={80} size={120} red font={BIG} /></Win></>;
const Question: React.FC = () => <>
  <P src="steamer.jpg" a={A.steamer} w={980} keys={still(4400, 0, -2)} t0={15.85} zoom={0.1}><L text="کشتی بخار انگلیسی، ۱۸۹۱" t={16.6} x={530} y={590} size={46} cps={40} /></P>
  <Lb e={E.q1} x={5360} y={-210} size={100} bare font={BIG} /><Lb e={E.q2} x={5360} y={0} size={160} red font={BIG} /><Lb e={E.q3} x={5360} y={220} size={110} bare font={BIG} /></>;
const Name: React.FC = () => <><P src="khazal_full.jpg" a={A.khazal_full} w={UW} keys={still(7750, 0, 1.5)} t0={21.15} from={[420, 0, 9]} /><Lb e={E.name} x={6800} y={-20} size={220} bare font={BIG} /><Rule x={6800} y={150} w={560} t={22.4} /></>;

const MapSheet: React.FC = () => { const { s } = useSec(); const d = MAP.shapes["Persia"]; const p = s < 40 ? 1 : s < 70 ? 2 : 3;
  return <MapBase map={MAP} x={M.x} y={M.y} s={M.s} land={(n) => n === "Persia" ? "rgba(232,214,168,.8)" : "rgba(214,196,150,.42)"} svg={<>
    <CountryFocus d={d} t={p === 1 ? 23.0 : p === 2 ? 58.0 : 88.4} rgb={p === 1 ? NATION.ally : NATION.aggressor} id={`ir${p}`} />
    <PulseMarker x={MOH[0]} y={MOH[1]} t={p === 1 ? 23.5 : p === 2 ? 58.4 : 88.8} r={17} />
    {p > 1 ? <PulseMarker x={TEH[0]} y={TEH[1]} t={p === 2 ? 58.5 : 88.9} r={17} /> : null}
    {p === 2 ? <><Arrow a={[TEH[0] - 40, TEH[1] + 50]} c={[TEH[0] - 330, TEH[1] + 170]} b={[AHV[0] + 40, AHV[1] - 70]} t={59.1} dur={1.1} width={24} /><TroopsIcon a={[TEH[0] + 70, TEH[1] + 110]} b={[AHV[0] + 250, AHV[1] - 60]} t={59.0} t2={61.2} size={150} /></> : null}
    {p === 3 ? <Arrow a={[MOH[0] + 40, MOH[1] - 50]} c={[MOH[0] + 130, MOH[1] - 420]} b={[TEH[0] - 60, TEH[1] + 50]} t={88.95} dur={0.8} width={24} /> : null}
  </>}>
    {p === 1 ? <><Lb e={E.moh} x={MOH[0] + 210} y={MOH[1] - 110} size={120} font={BIG} /><Lb e={E.kho} x={MOH[0] + 330} y={MOH[1] + 90} size={84} red /></> : null}
    {p === 2 ? <><Lb e={E.mteh} x={TEH[0] + 90} y={TEH[1] - 90} size={100} /><Lb e={E.mkh} x={AHV[0] + 20} y={AHV[1] + 110} size={100} red /></> : null}
    {p === 3 ? <><L text="محمره" t={88.6} x={MOH[0] + 190} y={MOH[1] + 80} size={90} /><Lb e={E.mteh2} x={TEH[0] + 90} y={TEH[1] - 90} size={110} red /></> : null}
  </MapBase>; };

const Wealth: React.FC = () => <>
  <P src="palace_1909.jpg" a={A.palace_1909} w={980} keys={still(-440, 2380, -2)} t0={26.3}><Lb e={E.rich} x={530} y={20} size={90} red /><L text="کاخ خزعل، محمره، ۱۹۰۹" t={26.9} x={530} y={700} size={50} cps={40} /></P>
  <P src="ahwaz_men.jpg" a={A.ahwaz_men} w={680} keys={still(540, 2410, 2)} t0={27.25} from={[460, 0, 12]}><L text="اهواز، ۱۸۹۱" t={27.9} x={170} y={45} size={44} /><Lb e={E.men} x={365} y={760} size={90} /></P></>;
const Oil: React.FC = () => <>
  <P src="drilling.jpg" a={A.drilling} w={A.drilling > 1 ? 860 : 640} keys={still(2250, 2400, -2)} t0={29.3}><Win a={0} b={35}><L text="چاه نفت، مسجدسلیمان" t={30.9} x={A.drilling > 1 ? 470 : 345} y={30} size={48} cps={40} /></Win></P>
  <RollFa from={E.y08.a} to={E.y08.b} t={E.y08.t} t2={E.y08.t2} x={3130} y={2230} size={300} /><Lb e={E.oil} x={3130} y={2560} size={240} red font={BIG} />
  <P src="cox.jpg" a={A.cox} w={560} keys={still(3880, 2400, 2)} t0={31.8} from={[460, 0, 12]}><L text="پرسی کاکس، نمایندهٔ انگلیس" t={32.0} x={302} y={30} size={42} cps={40} /><Lb e={E.need} x={302} y={760} size={80} red /></P></>;

/** drawn stand-in for a document, marked as a reconstruction on screen */
const Doc: React.FC<{ x: number; y: number; t0: number; title: string; sub: string; r?: number; children?: React.ReactNode }> = ({ x, y, t0, title, sub, r = 1.5, children }) => <Paper x={x} y={y} w={740} h={880} t0={t0} r={r}>
  <div style={{ position: "absolute", top: 64, width: "100%", textAlign: "center", direction: "rtl", fontFamily: BIG, fontSize: 86, lineHeight: 1.3, color: T.color.ink }}>{title}<div style={{ fontSize: 50 }}>{sub}</div></div>
  <svg width={740} height={880} style={{ position: "absolute" }}><path d="M90,285 H650" stroke={T.color.red} strokeWidth={5} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i === 8 ? 380 : 95 + (i * 37) % 60},${345 + i * 50} H645`} stroke="#221a12" strokeWidth={7} strokeDasharray={`${60 + (i * 29) % 50} 14 ${34 + (i * 17) % 40} 12`} opacity={0.45} />)}</svg>
  <div style={{ position: "absolute", left: 40, bottom: 20, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 28, color: T.color.ink, opacity: 0.75 }}>بازسازی گرافیکی</div>{children}</Paper>;

const Refinery: React.FC = () => <>
  <P src="oiler.jpg" a={A.oiler} w={690} keys={still(-460, 4400, -2)} t0={34.5} zoom={0.1}><Lb e={E.ref} x={372} y={60} size={84} red /><L text="بارگیری نفت در آبادان، طراحی دونالد مکسول" t={35.9} x={372} y={830} size={38} cps={50} /></P>
  <Doc x={520} y={4400} t0={36.8} title="قرارداد زمین آبادان" sub="۱۹۰۹"><StampFa text="امضا شد" t={38.2} x={370} y={560} size={130} /></Doc></>;
const Honours: React.FC = () => <>
  <P src="khazal_uniform.jpg" a={A.khazal_uniform} w={UW} keys={still(2540, 4400, -2)} t0={38.8} zoom={0.02}><Svg><PenPath d={wobblyEllipse(UW * 0.57 + 27, UW * 0.53 + 27, 150, 135, 3)} t={39.7} dur={0.6} width={9} /></Svg><Lb e={E.med} x={370} y={800} size={90} red /></P>
  <Doc x={3480} y={4400} t0={40.6} title="قول پشتیبانی" sub="از طرف انگلیس" /></>;
const Safe: React.FC = () => <>
  <P src="mohammerah.jpg" a={A.mohammerah} w={1120} keys={still(5480, 4330, -1.5)} t0={42.2} zoom={0.1}><L text="محمره، ۱۸۹۱" t={42.8} x={200} y={40} size={48} /></P>
  <P src="people.jpg" a={A.people} w={760} keys={still(6250, 4620, 2.5)} t0={42.9} from={[460, 0, 12]}><L text="مردم محمره، ۱۸۹۱" t={43.3} x={420} y={30} size={44} /></P><Lb e={E.safe} x={5650} y={4810} size={88} red /></>;
const Tehran: React.FC = () => <>
  <P clip="tehran" n={120} a={FILM} w={900} keys={still(-470, 6380, -2)} t0={45.7}><Lb e={E.teh} x={480} y={40} size={110} red font={BIG} /></P>
  <P clip="plane" n={135} a={FILM} w={900} keys={still(490, 6440, 1.5)} t0={46.8} from={[460, 0, 12]}><Lb e={E.man} x={480} y={690} size={80} /></P></>;
const Order: React.FC = () => <>
  <P clip="march" n={180} a={FILM} w={1060} keys={still(2380, 6400, -1.5)} t0={49.2}>{null}</P>
  <L text="ایران فقط" t={49.3} x={3290} y={6110} size={100} bare font={BIG} /><Lb e={E.army} x={3290} y={6330} size={150} red font={BIG} /><Lb e={E.cmd} x={3290} y={6600} size={136} red font={BIG} /></>;
const Reza: React.FC = () => <>
  <P src="reza_pm.jpg" a={A.reza_pm} w={Math.min(760, 860 * A.reza_pm)} keys={still(4750, 6400, 1.5)} t0={53.2} from={[0, -240, 6]}><Lb e={E.reza} x={Math.min(760, 860 * A.reza_pm) / 2 + 20} y={760} size={150} red font={BIG} /></P>
  <RollFa from={E.y24.a} to={E.y24.b} t={E.y24.t} t2={E.y24.t2} x={6200} y={6380} size={480} /><Rule x={6200} y={6650} w={620} t={55.4} /></>;
const Revolt: React.FC = () => <><P src="khazal_uniform.jpg" a={A.khazal_uniform} w={UW} keys={still(7880, 6400, -2)} t0={56.3}>{null}</P><P src="reza_pm.jpg" a={A.reza_pm} w={UW} keys={still(8740, 6400, 2)} t0={56.75} from={[460, 0, 12]}>{null}</P><StampFa text="شورش" t={57.5} x={8300} y={6500} size={270} light /></>;
const Waiting: React.FC = () => <P src="mohammerah.jpg" a={A.mohammerah} w={1400} keys={still(10800, 6400, 1)} t0={61.4} zoom={0.14}><Lb e={E.wait} x={740} y={60} size={100} /><StampFa text="نرسید!" t={65.5} x={740} y={480} size={250} light /></P>;
const Meeting: React.FC = () => { const w = Math.min(1200, 850 * A.khazal); return <P src="khazal.jpg" a={A.khazal} w={w} keys={still(0, 8400, -1)} t0={66.2}><L text="دیدار خزعل و رضاخان، اهواز" t={66.4} x={w / 2 + 20} y={20} size={54} cps={40} /><Win a={0} b={71.25}><Win a={0} b={69.42}><Lb e={E.sorry} x={w / 2} y={w / A.khazal - 20} size={110} /></Win><StampFa text="بخشیده شد" t={69.45} x={w / 2} y={w / A.khazal - 60} size={130} light /></Win><Lb e={E.over} x={w / 2} y={w / A.khazal - 20} size={130} red font={BIG} /></P>; };
const Spring: React.FC<{ x: number; y: number; e: Ev; r: { a: number; b: number; t: number; t2: number } }> = ({ x, y, e, r }) => <><Lb e={e} x={x} y={y - 290} size={170} bare font={BIG} /><RollFa from={r.a} to={r.b} t={r.t} t2={r.t2} x={x} y={y + 20} size={480} /><Rule x={x} y={y + 300} w={620} t={r.t2 - 0.4} /></>;
const Zahedi: React.FC = () => <><P src="zahedi.jpg" a={A.zahedi} w={600} keys={still(5330, 8400, 2)} t0={75.7} from={[420, 0, 9]}><L text="عکس: ۱۹۵۴" t={76.1} x={130} y={780} size={36} /></P>
  <Lb e={E.zah} x={4480} y={8310} size={150} bare font={BIG} /><Lb e={E.zah2} x={4480} y={8490} size={72} red /></>;
const Secret: React.FC = () => <Doc x={7000} y={8400} t0={82.1} title="دستور نظامی" sub="بهار ۱۹۲۵" r={-2}><StampFa text="محرمانه" t={82.85} x={370} y={540} size={170} light /></Doc>;
const Arrest: React.FC = () => <P src="khazal_uniform.jpg" a={A.khazal_uniform} w={UW} keys={still(9100, 8400, -2)} t0={87.1} zoom={0.02}><Lb e={E.son} x={370} y={40} size={76} /><StampFa text="بازداشت شد" t={88.1} x={370} y={600} size={170} light /></P>;
const Shah: React.FC = () => { const w = Math.min(900, 800 * A.coronation); return <>
  <P clip="staff" n={111} a={FILM} w={900} keys={still(-480, 10380, -2)} t0={90.4}><Lb e={E.m8} x={480} y={40} size={90} /></P>
  <P src="coronation.jpg" a={A.coronation} w={w} keys={still(500, 10430, 2)} t0={92.2} from={[460, 0, 12]}><Lb e={E.king} x={w / 2 + 20} y={w / A.coronation - 40} size={130} red font={BIG} /><L text="تاج‌گذاری رضاشاه، ۱۹۲۶" t={92.7} x={w / 2 + 20} y={20} size={44} cps={40} /></P></>; };
const House: React.FC = () => <>
  <P src="khazal_uniform.jpg" a={A.khazal_uniform} w={UW} keys={still(3380, 10400, 2)} t0={94.9} zoom={0.03} dim={0.3} over={<svg width={UW} height={900} style={{ position: "absolute", left: 0, top: 0 }}>{[0, 1, 2, 3, 4].map((i) => <Bar key={i} i={i} />)}</svg>}>{null}</P>
  <L text="خانه‌ای در تهران" t={95.9} x={2380} y={10080} size={96} /><Lb e={E.pol} x={2380} y={10260} size={96} red /><RollFa from={0} to={11} t={E.n11.t} t2={E.n11.t2} x={2530} y={10560} size={380} /><Lb e={E.yrs} x={2200} y={10590} size={190} bare font={BIG} /></>;
const Bar: React.FC<{ i: number }> = ({ i }) => { const { s } = useSec(); const p = interpolate(s, [97.3 + i * 0.05, 97.55 + i * 0.05], [0, 1], clamp); return <rect x={60 + i * 138} y={-900 + 900 * p} width={22} height={900} fill="#15110d" stroke="#3b3027" strokeWidth={3} />; };
const Death: React.FC = () => <>
  <P src="khazal_uniform.jpg" a={A.khazal_uniform} w={640} keys={still(8330, 10400, 2)} t0={104.3} dim={0.15} over={<svg width={640} height={800} style={{ position: "absolute", left: 0, top: 0 }}><path d="M-20,150 L190,-60" stroke="#0b0908" strokeWidth={62} /></svg>}>{null}</P>
  <Paper x={7360} y={10400} w={820} h={880} t0={104.45} r={-1.5}><Lb e={E.off} x={410} y={130} size={74} /><Lb e={E.heart} x={410} y={290} size={150} red font={BIG} />
    <Svg><path d="M110,430 H710" stroke={T.color.red} strokeWidth={6} /></Svg><Lb e={E.doubt} x={410} y={525} size={72} red /><StampFa text="قتل؟" t={109.9} x={270} y={715} size={150} light /><L text="ثابت نشده" t={110.2} x={610} y={735} size={56} /></Paper></>;
const Promise_: React.FC = () => <><P src="khazal_full.jpg" a={A.khazal_full} w={640} keys={still(11010, 10400, 2)} t0={111.1} dim={0.1}>{null}</P>
  <Doc x={10060} y={10400} t0={112.0} title="قول پشتیبانی" sub="از طرف انگلیس" r={-2}><Lb e={E.emp} x={370} y={560} size={80} red /><Svg><PenPath d="M90,120 C280,380 460,600 660,800" t={115.0} dur={0.22} width={22} /><PenPath d="M660,110 C480,350 270,590 90,790" t={115.25} dur={0.22} width={22} /></Svg></Doc></>;

export const Khazal: React.FC = () => { const { s } = useSec(); const end = interpolate(s, [121.8, 122.4], [0, 1], clamp);
  return <AbsoluteFill style={{ background: T.color.desk }}>
    <Gate shakes={[10.0, 30.5, 38.2, 57.5, 65.5, 84.9, 88.1, 109.9, 116.8]}><Cam keys={CAM}>
      <Win a={-1} b={4.7}><Boat /><Lb e={E.party} x={-520} y={-380} size={130} bare font={BIG} /></Win><Win a={8.2} b={12}><Boat storm={9.4} off={10.95} /></Win>
      <Win a={78.1} b={82.4}><Boat /><Lb e={E.guest} x={-260} y={-330} size={90} /></Win><Win a={84.1} b={87.4}><Boat storm={84.75} off={86.4} /></Win>
      <Win a={115.3} b={123}><Boat storm={116.4} off={118.1} guests={false} /><Lb e={E.end} x={0} y={-360} size={190} red font={BIG} /></Win>
      <Win a={3.9} b={16}><Hook /></Win><Win a={15.4} b={21.4}><Question /></Win><Win a={20.7} b={23.8}><Name /></Win>
      <Win a={22.8} b={26.6}><MapSheet /></Win><Win a={57.9} b={61.7}><MapSheet /></Win><Win a={88.4} b={90.7}><MapSheet /></Win>
      <Win a={25.8} b={29.5}><Wealth /></Win><Win a={28.8} b={34.8}><Oil /></Win><Win a={34} b={39.2}><Refinery /></Win><Win a={38.4} b={42.6}><Honours /></Win><Win a={41.8} b={46}><Safe /></Win>
      <Win a={45.2} b={49.6}><Tehran /></Win><Win a={48.8} b={53.5}><Order /></Win><Win a={52.8} b={56.6}><Reza /></Win><Win a={55.9} b={58.9}><Revolt /></Win><Win a={60.9} b={66.5}><Waiting /></Win>
      <Win a={65.7} b={73.1}><Meeting /></Win><Win a={72.3} b={73.68}><L text="تا آن شب..." t={72.75} x={2700} y={8400} size={210} bare font={BIG} /></Win><Win a={72.3} b={76}><Spring x={2700} y={8400} e={E.spring} r={E.y25} /></Win><Win a={75.3} b={79}><Zahedi /></Win><Win a={81.7} b={84.9}><Secret /></Win><Win a={86.7} b={89.3}><Arrest /></Win>
      <Win a={90} b={95.2}><Shah /></Win><Win a={94.4} b={101.9}><House /></Win><Win a={101.1} b={104.7}><Spring x={5600} y={10400} e={E.spring2} r={E.y36} /></Win><Win a={103.9} b={111.4}><Death /></Win><Win a={110.6} b={116.2}><Promise_ /></Win>
    </Cam></Gate>
    <BurnFlash t={9.45} dur={0.3} /><BurnFlash t={72.7} dur={0.4} /><BurnFlash t={84.75} dur={0.3} />
    <Film />
    {[[45.9, 53.1], [90.6, 94.6]].map(([a, b]) => s > a && s < b ? <div key={a} style={{ position: "absolute", left: 24, top: 30, direction: "rtl", fontFamily: FA, fontWeight: 700, fontSize: 25, color: "rgba(246,238,224,.75)" }}>فیلم آرشیوی ایران، ۱۹۲۵</div> : null)}
    <AbsoluteFill style={{ background: "#000", opacity: end }} />
    <Audio src={staticFile("khazal/mix.wav")} />
  </AbsoluteFill>; };

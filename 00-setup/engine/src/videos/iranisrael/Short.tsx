// 35-second vertical teaser cut from the same narration; the last card sends viewers to the full video.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { clamp, useSec } from "./kit2";
import { BIG, FA, L, P, StampFa } from "../tobacco-harem/parts";
import { DRAW } from "./Draw";
import { MapBeat } from "./Video";

const IR = "38,122,92", IL = "52,104,172";
/** one full-screen scene; it slides up over the previous one */
const Scene: React.FC<{ a: number; b: number; bg?: string; children: React.ReactNode }> = ({ a, b, bg, children }) => {
  const { s } = useSec(); if (s < a || s > b + 0.35) return null; const u = a === 0 ? 1 : interpolate(s, [a, a + 0.32], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }), z = interpolate(s, [a, b], [0, 1], clamp);
  return <AbsoluteFill style={{ transform: `translateY(${(1 - u) * 1920}px)`, overflow: "hidden", boxShadow: "0 -30px 60px #000a", background: "#1a120c" }}>
    <Img src={staticFile("iranisrael/desk2.jpg")} style={{ position: "absolute", left: -1170, top: 0, width: 3414, height: 1920 }} />
    {bg ? <Img src={staticFile(`iranisrael/${bg}`)} style={{ position: "absolute", width: 1080, height: 1920, objectFit: "cover", filter: "sepia(.3) brightness(.45)", transform: `scale(${1.03 + 0.07 * z})` }} /> : null}
    <div style={{ position: "absolute", left: 540, top: 900, transform: `scale(${1 + 0.035 * z})` }}>{children}</div></AbsoluteFill>;
};
const Ph: React.FC<{ src: string; a: number; w: number; x?: number; y: number; r: number; t: number; cap?: string }> = ({ src, a, w, x = 0, y, r, t, cap }) => <P dir="iranisrael" src={src} a={a} w={w} t0={t} keys={[{ t: 0, x, y, r }]} from={[0, 160, 6]} zoom={0.08}>{cap ? <div style={{ position: "absolute", left: "50%", bottom: 4, width: 0 }}><L text={cap} t={t + 0.3} x={0} y={0} size={38} /></div> : null}</P>;
const Big: React.FC<{ text: string; t: number; y: number; size: number; red?: boolean }> = (p) => <L {...p} x={0} bare={!p.red} font={BIG} />;
const Tag: React.FC<{ t: number; y: number }> = ({ t, y }) => <L text="بازسازی گرافیکی" t={t} x={0} y={y} size={32} />;

const End: React.FC<{ a: number }> = ({ a }) => { const { s } = useSec(); const k = 1 + 0.03 * Math.sin((s - a) * 5); return <>
  <Ph src="thumb.jpg" a={16 / 9} w={930} y={-330} r={-1.5} t={a + 0.05} />
  <div style={{ position: "absolute", left: -500, width: 1000, top: 30, textAlign: "center", direction: "rtl", fontFamily: BIG, color: "#fff6e6", transform: `scale(${k})`, opacity: interpolate(s, [a + 0.35, a + 0.6], [0, 1], clamp) }}>
    <div style={{ display: "inline-block", background: "#b8262b", fontSize: 168, lineHeight: 1.35, padding: "0 46px", boxShadow: "0 16px 40px #000a" }}>ویدیو کامل</div>
    <div style={{ fontSize: 128, lineHeight: 1.5, marginTop: 14, textShadow: "0 6px 18px #000" }}>در داخل کانال</div></div>
  <L text="دیدبان  |  DidBanX@" t={a + 1.1} x={0} y={470} size={56} bare font={FA} /></>; };

export const IranIsraelShort: React.FC = () => <AbsoluteFill style={{ background: "#120d09" }}>
  <Scene a={0} b={3.7}>
    <Big text="باورش سخت است!" t={-2} y={-610} size={126} red />
    <Ph src="shah73.jpg" a={0.81} w={470} x={-245} y={-60} r={-2} t={-1.2} cap="محمدرضا شاه، ۱۹۷۳" /><Ph src="rabin94.jpg" a={0.75} w={450} x={250} y={-20} r={2} t={-1} cap="اسحاق رابین، ۱۹۹۴" />
    <Big text="ایران و اسرائیل" t={1.9} y={480} size={170} />
  </Scene>
  <Scene a={3.7} b={6.05}>
    <div style={{ position: "absolute", transform: "translateY(-60px) scale(.62)" }}>{React.createElement(DRAW.rocket, { t: [2.6, 90] })}</div>
    <Big text="با هم موشک" t={3.85} y={-580} size={200} /><Big text="می‌ساختند!" t={4.45} y={420} size={185} red /><Tag t={3.9} y={600} />
  </Scene>
  <Scene a={6.05} b={9.1}>
    <div style={{ position: "absolute", left: -500, top: -430, width: 1000, height: 1000, overflow: "hidden", border: "16px solid #e9dfc6", boxSizing: "border-box", boxShadow: "0 30px 70px #000c" }}><div style={{ position: "absolute", left: 484, top: 484 }}>
      <MapBeat m={{ base: "me60", views: [{ t: 6, lon: 44.5, lat: 29.5, z: 0.43 }], focus: [{ names: ["Iran"], rgb: IR, t: 6.1 }, { names: ["Israel"], rgb: IL, t: 6.1 }], routes: [{ pts: [[50.3, 29], [52.5, 26.5], [57, 25.5]], t: 6.4, dur: 0.7, plain: true, color: "#17130f", w: 14 }, { pts: [[43.3, 21.5], [38.3, 22.5], [34.9, 28], [34.6, 31.7]], t: 7.0, dur: 1.0, color: "#17130f", w: 14 }], marks: [{ p: [53.5, 32.5], text: "ایران", t: 6.2, dot: false, dy: 0, size: 76, big: true }, { p: [34.9, 31.4], text: "اسرائیل", t: 7.7, dx: 60, dy: -110, size: 66, red: true }] }} /></div></div>
    <Big text="نفت ایران؟" t={6.3} y={-610} size={200} /><Big text="سال‌ها به اسرائیل!" t={7.4} y={690} size={116} red />
  </Scene>
  <Scene a={9.1} b={10.35} bg="armed79.jpg"><Big text="و از همه" t={9.15} y={-190} size={180} /><Big text="عجیب‌تر" t={9.55} y={110} size={240} red /></Scene>
  <Scene a={10.35} b={15.25}>
    <Big text="بعد از انقلاب" t={10.5} y={-610} size={180} />
    <Ph src="rev79.jpg" a={1.329} w={920} y={-110} r={-1.2} t={10.4} cap="انقلاب ۱۳۵۷" />
    <Big text="شعار خیابان‌ها:" t={12.2} y={400} size={110} /><Big text="«مرگ بر اسرائیل»" t={12.7} y={580} size={130} red />
  </Scene>
  <Scene a={15.25} b={18.62}>
    <div style={{ position: "absolute", transform: "translateY(-40px) scale(.58)" }}>{React.createElement(DRAW.cargo, { t: [15.4, 15.9, 16.4], text: ["لاستیک جنگنده", "مهمات", "ضدتانک"] })}</div>
    <Big text="اما اسرائیل" t={15.3} y={-610} size={150} /><StampFa light text="محرمانه" t={15.8} x={-250} y={-330} size={120} />
    <Big text="مخفیانه برای ایران" t={15.9} y={385} size={120} /><Big text="اسلحه می‌فرستاد!" t={17.1} y={580} size={128} red /><Tag t={15.5} y={290} />
  </Scene>
  <Scene a={18.62} b={20.95} bg="shah73.jpg"><Big text="روزی" t={18.8} y={-190} size={170} /><Big text="شریک پنهان" t={19.2} y={110} size={190} red /></Scene>
  <Scene a={20.95} b={24.85}>
    <Big text="و امروز" t={21} y={-660} size={180} />
    <Ph src="batyam.jpg" a={0.8} w={470} x={-250} y={-210} r={-2} t={21.2} cap="بت‌یام، اسرائیل، ۲۰۲۵" /><Ph src="narmak.jpg" a={1.515} w={760} x={110} y={420} r={2} t={22.1} cap="نارمک، تهران، ۲۰۲۵" />
  </Scene>
  <Scene a={24.85} b={29.3} bg="t2025b.jpg"><Big text="چه شد؟" t={24.95} y={-330} size={280} /><Big text="این دشمنی" t={26.7} y={-20} size={170} /><Big text="از کجا شروع شد؟" t={27.6} y={230} size={142} red /></Scene>
  <Scene a={29.3} b={35} bg="unga47.jpg"><End a={29.3} /></Scene>
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 75% at 50% 46%, rgba(0,0,0,0) 55%, rgba(0,0,0,.5) 100%)" }} />
</AbsoluteFill>;

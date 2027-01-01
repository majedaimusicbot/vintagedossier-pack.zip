// Persian, 9:16 building blocks on top of the Dossier kit.
import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile } from "remotion";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/900.css";
import "@fontsource/lalezar/400.css";
import { T } from "../../styles/dossier/tokens";
import { clamp, K, kf, Pin, useProg, useSec } from "../../styles/dossier/kit";

export const FA = "'Vazirmatn', sans-serif", BIG = "'Lalezar', 'Vazirmatn', sans-serif";
export const fa = (n: number) => n.toLocaleString("fa-IR", { useGrouping: n >= 10000 });
const CX = 540, CY = 920; // optical centre sits above the Shorts UI

export const Cam: React.FC<{ keys: K[]; children: React.ReactNode }> = ({ keys, children }) => {
  const { s, fps } = useSec(); const d = 1 / fps;
  const x = kf(keys, s, "x"), y = kf(keys, s, "y"), z = kf(keys, s, "z", 1), r = kf(keys, s, "r");
  const v = Math.hypot((x - kf(keys, s - d, "x")) * z, (y - kf(keys, s - d, "y")) * z);
  const blur = Math.min(4, v / 34);
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${CX}px,${CY}px) rotate(${r}deg) scale(${z}) translate(${-x}px,${-y}px)`, filter: blur > 0.4 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
    <DeskTiles x={x} y={y} z={z} />{children}</div></AbsoluteFill>;
};
/** mirrored tiles: seamless desk of any size, only tiles near the camera are mounted */
const DeskTiles: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  const W = 2400, H = 1350, hw = 800 / z, hh = 1250 / z; const out: React.ReactNode[] = [];
  for (let i = Math.floor((x - hw) / W); i <= Math.floor((x + hw) / W); i++) for (let j = Math.floor((y - hh) / H); j <= Math.floor((y + hh) / H); j++)
    out.push(<Img key={`${i}_${j}`} src={staticFile("desk.jpg")} style={{ position: "absolute", left: i * W - 1, top: j * H - 1, width: W + 2, height: H + 2, transform: `scale(${i % 2 ? -1 : 1},${j % 2 ? -1 : 1})`, filter: "brightness(1.75)" }} />);
  return <>{out}</>;
};

export const Film: React.FC = () => {
  const { f } = useSec(); const fl = random(`fl${f}`) * 0.03;
  return <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 62% at 50% 46%, rgba(0,0,0,0) 45%, rgba(0,0,0,.6) 100%)" }} />
    <Img src={staticFile(`grain${f % 4}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, objectFit: "cover", objectPosition: "0 0", mixBlendMode: "overlay", opacity: 0.2 }} />
    <AbsoluteFill style={{ background: `rgba(255,236,200,${fl})` }} />
    <svg width={1080} height={1920} style={{ position: "absolute" }}>{[0, 1, 2].map((i) => random(`d${f}${i}`) > 0.72 ? <circle key={i} cx={random(`x${f}${i}`) * 1080} cy={random(`y${f}${i}`) * 1920} r={1 + random(`r${f}${i}`) * 2.5} fill="rgba(235,225,200,.35)" /> : null)}</svg>
  </AbsoluteFill>;
};

/** mounts children only in [a,b] */
export const Win: React.FC<{ a: number; b: number; children: React.ReactNode }> = ({ a, b, children }) => { const { s } = useSec(); return s >= a && s <= b ? <>{children}</> : null; };

/** archival print; media = still image or a film clip (frames at 15 fps) */
export const P: React.FC<{ src?: string; clip?: string; n?: number; a: number; w: number; keys: K[]; t0: number; from?: [number, number, number]; zoom?: number; dim?: number; children?: React.ReactNode; over?: React.ReactNode }> = ({ src, clip, n = 1, a, w, keys, t0, from = [0, -140, 8], zoom = 0.06, dim = 0, children, over }) => {
  const { f, s, fr, fps } = useSec(); if (f < fr(t0)) return null;
  const p = spring({ frame: f - fr(t0), fps, config: T.motion.printIn }); const b = w * 0.04, h = w / a, lift = 1 - p;
  const idx = Math.min(n, 1 + Math.floor((s - t0) * 15)); const z = 1 + zoom * Math.min(1, (s - t0) / 8);
  return <div style={{ position: "absolute", left: kf(keys, s, "x") + lift * from[0] - w / 2 - b, top: kf(keys, s, "y") + lift * from[1] - h / 2 - b, width: w + 2 * b, height: h + 2.3 * b, transform: `rotate(${kf(keys, s, "r") + lift * from[2]}deg) scale(${kf(keys, s, "s", 1) * (1 + 0.28 * lift)})`, opacity: Math.min(1, p * 2.5), background: T.color.paperEdge, boxShadow: `0 ${18 + 50 * lift}px ${40 + 60 * lift}px rgba(0,0,0,.6), 0 3px 8px rgba(0,0,0,.5)` }}>
    <Img src={staticFile("paper.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.55, mixBlendMode: "multiply" }} />
    <div style={{ position: "absolute", left: b, top: b, width: w, height: h, overflow: "hidden" }}>
      <Img src={staticFile(clip ? `tobacco-harem/f/${clip}/${String(idx).padStart(4, "0")}.jpg` : `tobacco-harem/${src}`)} style={{ width: w, height: h, objectFit: "cover", transform: `scale(${z})`, filter: "contrast(1.06)" }} />
      <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 50px rgba(60,40,20,.5)", background: `rgba(10,7,4,${dim})` }} />{over}
    </div>
    <Pin x={w / 2 + b} y={b * 0.5} />{children}
  </div>;
};

/** RTL label: shaped as a whole, revealed right-to-left like typing */
export const L: React.FC<{ text: string; t: number; cps?: number; size?: number; x: number; y: number; red?: boolean; bare?: boolean; rot?: number; font?: string }> = ({ text, t, cps = 22, size = 46, x, y, red, bare, rot = 0, font = FA }) => {
  const { s } = useSec(); if (s < t) return null; const p = Math.min(1, (Math.floor((s - t) * cps) + 1) / text.length);
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg)`, direction: "rtl", whiteSpace: "nowrap", fontFamily: font, fontWeight: font === BIG ? 400 : 900, fontSize: size, lineHeight: 1.5, color: bare ? T.color.title : "#f6eee0", background: bare ? undefined : red ? T.color.red : T.color.tape, padding: bare ? 0 : `${size * 0.05}px ${size * 0.42}px`, boxShadow: bare ? undefined : "0 3px 10px rgba(0,0,0,.55)", textShadow: bare ? "0 5px 24px rgba(0,0,0,.8)" : undefined, clipPath: p < 1 ? `inset(-20% 0 -20% ${(1 - p) * 100}%)` : undefined }}>{text}</div>;
};

/** big year or amount, rolls in Persian digits and lands on t2 */
export const RollFa: React.FC<{ from: number; to: number; t: number; t2: number; x: number; y: number; size?: number; color?: string }> = ({ from, to, t, t2, x, y, size = 330, color = T.color.title }) => {
  const { s } = useSec(); if (s < t) return null; const u = interpolate(s, [t, t2], [0, 1], clamp); const v = Math.round(from + (to - from) * (1 - (1 - u) ** 2));
  const land = s >= t2 ? interpolate(s, [t2, t2 + 0.25], [1.1, 1], clamp) : 1;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${land})`, fontFamily: BIG, fontSize: size, lineHeight: 1.2, color, whiteSpace: "nowrap", textShadow: "0 8px 34px rgba(0,0,0,.75)", opacity: interpolate(s, [t, t + 0.12], [0, 1], clamp) }}>{fa(v)}</div>;
};
export const Rule: React.FC<{ x: number; y: number; w: number; t: number }> = ({ x, y, w, t }) => { const p = useProg(t, 0.5); return <div style={{ position: "absolute", left: x - (w / 2) * p, top: y, width: w * p, height: 4, background: T.color.red }} />; };

export const StampFa: React.FC<{ text: string; t: number; x: number; y: number; size?: number; rot?: number; light?: boolean }> = ({ text, t, x, y, size = 110, rot = -9, light }) => {
  const { f, fr, fps } = useSec(); if (f < fr(t)) return null; const p = spring({ frame: f - fr(t), fps, config: { damping: 14, stiffness: 420, mass: 0.5 } });
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [2.2, 1])})`, opacity: interpolate(p, [0, 0.4], [0, 0.95], clamp), border: `9px solid ${T.color.red}`, outline: `3px solid ${T.color.red}`, outlineOffset: 7, color: light ? "#fff3e6" : T.color.red, background: light ? "rgba(160,26,30,.88)" : "rgba(241,233,214,.55)", fontFamily: BIG, fontSize: size, lineHeight: 1.35, padding: "0 34px", whiteSpace: "nowrap", direction: "rtl" }}>{text}</div>;
};

export const Paper: React.FC<{ x: number; y: number; w: number; h: number; t0: number; r?: number; children?: React.ReactNode }> = ({ x, y, w, h, t0, r = -1.5, children }) => {
  const { f, fr, fps } = useSec(); if (f < fr(t0)) return null; const p = spring({ frame: f - fr(t0), fps, config: T.motion.printIn });
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + (1 - p) * 220, width: w, height: h, transform: `rotate(${r + (1 - p) * 7}deg) scale(${1 + 0.2 * (1 - p)})`, opacity: Math.min(1, p * 2.5), background: T.color.paperEdge, boxShadow: "0 24px 50px rgba(0,0,0,.65)" }}>
    <Img src={staticFile("paper.jpg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", mixBlendMode: "multiply", opacity: 0.9 }} />{children}</div>;
};

/** drawn water pipe (150 x 420, origin at the base centre). off 0..1 puts the ember out */
export const Qalyan: React.FC<{ off?: number; f?: number }> = ({ off = 0, f = 0 }) => { const I = "#221a12"; return <g stroke={I} strokeWidth={5} strokeLinejoin="round">
  <path d="M-12,-210 C60,-260 120,-190 150,-120 C170,-70 190,-90 205,-130" fill="none" stroke="#6d2a24" strokeWidth={11} strokeLinecap="round" />
  <path d="M-52,0 L52,0 C78,-42 60,-92 20,-122 L20,-150 L-20,-150 L-20,-122 C-60,-92 -78,-42 -52,0 Z" fill="#87a09a" /><path d="M-62,-42 C-30,-52 30,-34 63,-46 C64,-26 58,-10 50,-3 L-50,-3 C-58,-10 -64,-28 -62,-42 Z" fill="#4e6b69" stroke="none" />
  <path d="M-15,-150 L-9,-330 L9,-330 L15,-150 Z" fill="#a9782f" />{[-175, -215, -255, -295].map((y, i) => <ellipse key={y} cx={0} cy={y} rx={22 - i * 2} ry={10} fill="#c9963f" />)}
  <path d="M-36,-382 L36,-382 L20,-330 L-20,-330 Z" fill="#9a3b2a" /><ellipse cx={0} cy={-384} rx={34} ry={11} fill={off > 0.5 ? "#3a332c" : "#f08a35"} />
  {[0, 1, 2].map((i) => { const u = ((f / 46 + i / 3) % 1); return <circle key={i} cx={Math.sin(u * 7 + i) * 18} cy={-400 - u * 130} r={10 + u * 26} fill={`rgba(220,210,190,${0.3 * (1 - u) * (1 - off)})`} stroke="none" />; })}
</g>; };
/** the pipe falls from the hand, hits the floor at t and bursts into shards */
export const Smash: React.FC<{ x: number; y: number; t: number; t0: number; k?: number }> = ({ x, y, t, t0, k = 1.5 }) => {
  const { s, f } = useSec(); if (s < t0) return null; const u = interpolate(s, [t0, t], [0, 1], clamp);
  if (s < t) return <g transform={`translate(${x},${y - 620 * (1 - u * u)}) rotate(${-10 - 62 * u}) scale(${k})`}><Qalyan f={f} /></g>;
  const d = s - t; const cols = ["#87a09a", "#4e6b69", "#a9782f", "#9a3b2a", "#c9963f", "#b9cdc8"];
  return <g>{Array.from({ length: 34 }, (_, i) => { const a = -Math.PI * (0.06 + 0.88 * random(`a${i}`)), v = 500 + random(`v${i}`) * 1100, px = x + Math.cos(a) * v * Math.min(d, 1.4) * 0.75, py = Math.min(y + 40 + random(`g${i}`) * 90, y + Math.sin(a) * v * d + 1500 * d * d); const r = (16 + random(`z${i}`) * 44) * Math.max(1, k * 0.62), q = random(`q${i}`) * 360 + (py < y ? d * 500 : 0);
    return <polygon key={i} points={`0,${-r} ${r * 0.7},${r * 0.4} ${-r * 0.5},${r * 0.7}`} fill={cols[i % 6]} stroke="#221a12" strokeWidth={4} transform={`translate(${px},${py}) rotate(${q})`} />; })}
    <ellipse cx={x} cy={y + 40} rx={interpolate(d, [0, 0.5], [40, 330], clamp)} ry={interpolate(d, [0, 0.5], [10, 62], clamp)} fill="rgba(78,107,105,.35)" /></g>;
};

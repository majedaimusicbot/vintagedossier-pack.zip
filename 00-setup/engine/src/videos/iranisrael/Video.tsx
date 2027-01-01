// 25-minute history "Iran and Israel: where did the enmity start". Every beat comes from timeline.json (written by make_timeline.py).
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile } from "remotion";
import { ArrowHead, BurnFlash, clamp, CountryFocus, FireIcon, Gate, K, MapData, MissileIcon, BurstIcon, PlaneIcon, PulseMarker, ShipIcon, useSec } from "./kit2";
import { BIG, FA, L, P, Paper, RollFa, Rule, StampFa } from "../tobacco-harem/parts";
import { K as KF, kf } from "../../styles/dossier/kit";
import { DRAW } from "./Draw";
import TL from "./timeline.json";
import me from "../../../public/iranisrael/me.json";
import me60 from "../../../public/iranisrael/me60.json";
import mid from "../../../public/iranisrael/mid.json";
import world from "../../../public/iranisrael/world.json";

const CX = 960, CY = 540;
/** same camera as the shared kit; the desk is pre-brightened (a live CSS filter on every tile is slow) */
const Cam: React.FC<{ keys: KF[]; children: React.ReactNode }> = ({ keys, children }) => {
  const { s, fps } = useSec(); const d = 1 / fps;
  const x = kf(keys, s, "x"), y = kf(keys, s, "y"), z = kf(keys, s, "z", 1), r = kf(keys, s, "r");
  const v = Math.hypot((x - kf(keys, s - d, "x")) * z, (y - kf(keys, s - d, "y")) * z);
  const blur = Math.min(4, v / 34);
  return <AbsoluteFill style={{ overflow: "hidden" }}><div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: `translate(${CX}px,${CY}px) rotate(${r}deg) scale(${z}) translate(${-x}px,${-y}px)`, filter: blur > 0.4 ? `blur(${blur.toFixed(2)}px)` : undefined }}>
    <DeskTiles x={x} y={y} z={z} />{children}</div></AbsoluteFill>;
};
/** mirrored tiles: seamless desk of any size, only tiles near the camera are mounted */
const DeskTiles: React.FC<{ x: number; y: number; z: number }> = ({ x, y, z }) => {
  const W = 2400, H = 1350, hw = 1060 / z, hh = 640 / z; const out: React.ReactNode[] = [];
  for (let i = Math.floor((x - hw) / W); i <= Math.floor((x + hw) / W); i++) for (let j = Math.floor((y - hh) / H); j <= Math.floor((y + hh) / H); j++)
    out.push(<Img key={`${i}_${j}`} src={staticFile("iranisrael/desk2.jpg")} style={{ position: "absolute", left: i * W - 1, top: j * H - 1, width: W + 2, height: H + 2, transform: `scale(${i % 2 ? -1 : 1},${j % 2 ? -1 : 1})` }} />);
  return <>{out}</>;
};

/** vignette only; grain and flicker are added by ffmpeg after the render */
const Film: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 62% at 50% 46%, rgba(0,0,0,0) 45%, rgba(0,0,0,.6) 100%)" }} />;

const MAPS: Record<string, MapData> = { me: me as any, me60: me60 as any, mid: mid as any, world: world as any };
type Item = { src?: string; clip?: string; n?: number; a: number; t: number; cap?: string; sub?: string; x: number; y: number; w: number; r: number; from: [number, number, number] };
type Beat = { i: number; a: number; b: number; x: number; y: number; type: string; items?: Item[]; labels?: any[]; stamps?: any[]; lines?: any[]; draw?: string; t?: number[]; text?: string[]; map?: any; year?: any; side?: any[]; link?: number; paper?: any; bg?: any };
const B = TL.beats as unknown as Beat[];
const PAD = 0.75;
const PT = ["West Bank", "Gaza"];

const Item1: React.FC<{ it: Item }> = ({ it }) => <P dir="iranisrael" src={it.src} clip={it.clip} n={it.n} a={it.a} w={it.w} t0={it.t} keys={[{ t: 0, x: it.x, y: it.y, r: it.r }]} from={it.from} zoom={0.07}>
  {it.cap ? <div style={{ position: "absolute", left: "50%", bottom: 6, width: 0 }}><L text={it.cap} t={it.t + 0.35} x={0} y={0} size={it.cap.length * 27 > it.w ? Math.max(34, (it.w * 1.0) / it.cap.length * 1.75) : 48} /></div> : null}</P>;

export const MapBeat: React.FC<{ m: any }> = ({ m }) => {
  const { s } = useSec(); const M = MAPS[m.base]; const pr = M.proj; const e = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  let v = m.views[0]; for (let i = 1; i < m.views.length; i++) { const w = m.views[i]; if (s >= w.t) { const u = interpolate(s, [w.t, w.t + 1.5], [0, 1], e); const p = m.views[i - 1]; v = { lon: p.lon + (w.lon - p.lon) * u, lat: p.lat + (w.lat - p.lat) * u, z: p.z * Math.pow(w.z / p.z, u) }; } }
  const px = (lon: number, lat: number): [number, number] => [(lon - pr.lon0) * pr.c * pr.k, (pr.latTop - lat) * pr.k]; const c = px(v.lon, v.lat); const at = (q: [number, number]): [number, number] => { const p = px(q[0], q[1]); return [1100 + (p[0] - c[0]) * v.z, 660 + (p[1] - c[1]) * v.z]; };
  return <div style={{ position: "absolute", left: -1100, top: -660, width: 2200, height: 1320, overflow: "hidden", background: "#7d8f8d", boxShadow: "0 30px 70px #000c", border: "22px solid #e9dfc6", boxSizing: "border-box" }}>
    <svg width={2200} height={1320} style={{ position: "absolute", left: -22, top: -22 }}>
      <g transform={`translate(${1100 - c[0] * v.z},${660 - c[1] * v.z}) scale(${v.z})`}>
        {Object.entries(M.shapes).map(([n, d]) => <path key={n} d={d as string} fillRule="evenodd" fill="#cdbd94" stroke="#4a3b27" strokeWidth={2.4 / v.z} />)}
        {(["land", "pt"] as const).map((layer) => <g key={layer}>{layer === "pt" ? PT.map((n) => <path key={n} d={M.shapes[n]} fill="#cdbd94" stroke="#4a3b27" strokeWidth={2.4 / v.z} />) : null}{(m.focus ?? []).map((f: any, i: number) => f.names.filter((n: string) => M.shapes[n] && PT.includes(n) === (layer === "pt")).map((n: string) => <path key={n + i} d={M.shapes[n]} fillRule="evenodd" fill={`rgb(${f.rgb})`} stroke="#2b1f12" strokeWidth={3.5 / v.z} opacity={interpolate(s, [f.t, f.t + 0.4, f.t2 ?? 9e8, (f.t2 ?? 9e8) + 0.4], [0, 0.88, 0.88, 0], clamp)} />))}</g>)}
      </g>
      {(m.routes ?? []).map((r: any, i: number) => { const pts = r.pts.map(at); let d = `M${pts[0]}`; if (pts.length > 2) for (let k = 0; k < pts.length - 1; k++) { const g = (q: number) => pts[Math.max(0, Math.min(pts.length - 1, q))], [a, b, c2, e2] = [g(k - 1), g(k), g(k + 1), g(k + 2)]; d += ` C${b[0] + (c2[0] - a[0]) / 6},${b[1] + (c2[1] - a[1]) / 6} ${c2[0] - (e2[0] - b[0]) / 6},${c2[1] - (e2[1] - b[1]) / 6} ${c2}`; } else for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k]; d += ` Q${(a[0] + b[0]) / 2 + (b[1] - a[1]) * (r.bend ?? 0.15)},${(a[1] + b[1]) / 2 - (b[0] - a[0]) * (r.bend ?? 0.15)} ${b}`; } const u = interpolate(s, [r.t, r.t + r.dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) }); return u <= 0 ? null : <g key={i}><path d={d} fill="none" stroke="#1b1510" strokeWidth={(r.w ?? 11) + 7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} opacity={0.55} strokeLinecap="round" /><path d={d} fill="none" stroke={r.color ?? "#c9272d"} strokeWidth={r.w ?? 11} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - u} strokeLinecap="round" />{u >= 1 && !r.plain ? <ArrowHead d={d} color={r.color ?? "#c9272d"} /> : null}</g>; })}
      {(m.missiles ?? []).map((q: any, i: number) => { const a = at(q.a), b = at(q.b); return <g key={i}><MissileIcon a={a} b={b} t={q.t} t2={q.t2} arc={q.arc ?? 0.28} size={q.size ?? 90} /><BurstIcon x={b[0]} y={b[1]} t={q.t2} size={q.bs ?? 110} /></g>; })}
      {(m.planes ?? []).map((q: any, i: number) => <PlaneIcon key={i} a={at(q.a)} b={at(q.b)} t={q.t} t2={q.t2} size={q.size ?? 130} />)}
      {(m.bursts ?? []).map((q: any, i: number) => { const p = at(q.p); return <g key={i}><BurstIcon x={p[0]} y={p[1]} t={q.t} size={q.size ?? 130} />{q.fire === false ? null : <FireIcon x={p[0]} y={p[1]} t={q.t + 0.35} size={q.size ? q.size * 0.7 : 90} />}</g>; })}
      {(m.ships ?? []).map((q: any, i: number) => { const u = interpolate(s, [q.t, q.t + q.dur], [0, 1], clamp), p = at([q.a[0] + (q.b[0] - q.a[0]) * u, q.a[1] + (q.b[1] - q.a[1]) * u]); return <ShipIcon key={i} x={p[0]} y={p[1]} t={q.t} size={130} flip={q.flip} />; })}
      {(m.marks ?? []).map((q: any, i: number) => { const p = at(q.p); return q.dot === false ? null : <PulseMarker key={i} x={p[0]} y={p[1]} t={q.t} r={13} />; })}
    </svg>
    <div style={{ position: "absolute", left: -22, top: -22 }}>{(m.marks ?? []).map((q: any, i: number) => { const p = at(q.p); return s > (q.t2 ?? 9e9) ? null : <L key={i} text={q.text} t={q.t} x={p[0] + (q.dx ?? 0)} y={p[1] + (q.dy ?? -62)} size={q.size ?? 50} red={q.red} bare={q.bare} font={q.big ? BIG : FA} />; })}</div>
  </div>;
};

/** dim real footage or photo behind a text-only beat; the clip starts as the camera arrives */
const Back: React.FC<{ q: Beat }> = ({ q }) => { const { s } = useSec(); const g = q.bg, k = Math.min(g.n ?? 1, 1 + Math.max(0, Math.floor((s - q.a + 0.3) * 15))), u = interpolate(s, [q.a, q.b], [0, 1], clamp); return <>
  <div style={{ position: "absolute", left: -1180, top: -680, width: 2360, height: 1360, overflow: "hidden", maskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)", WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 62%, transparent 100%)" }}><Img src={staticFile(g.clip ? `iranisrael/f/${g.clip}/${String(k).padStart(4, "0")}.jpg` : `iranisrael/${g.src}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: g.tall ? "50% 22%" : "50% 45%", transform: `scale(${1.02 + 0.06 * u})`, filter: "sepia(.35) brightness(.52) contrast(1.05)" }} /></div>
  {g.cap ? <div style={{ position: "absolute", left: -850, top: 425, fontFamily: FA, fontWeight: 700, fontSize: 32, color: "#f1e9d6", opacity: 0.8, direction: "rtl", whiteSpace: "nowrap", textShadow: "0 2px 6px #000" }}>{g.cap}</div> : null}</>; };
const BeatView: React.FC<{ q: Beat }> = ({ q }) => <div style={{ position: "absolute", left: q.x, top: q.y }}>
  {q.bg ? <Back q={q} /> : null}
  {q.map ? <MapBeat m={q.map} /> : null}
  {q.draw ? <div style={{ position: "absolute", left: 0, top: 0 }}>{React.createElement(DRAW[q.draw], { t: q.t, text: q.text })}</div> : null}
  {q.paper ? <><Paper x={q.paper.x ?? 0} y={q.paper.y ?? 0} w={q.paper.w ?? 980} h={q.paper.h ?? 820} t0={q.paper.t}><div style={{ position: "absolute", inset: 50, direction: "rtl", textAlign: "center", fontFamily: FA, fontWeight: 900, color: "#2a2018" }}><div style={{ fontFamily: BIG, fontSize: 78, lineHeight: 1.3, borderBottom: "6px solid #2a2018", paddingBottom: 14, fontWeight: 400 }}>{q.paper.title}</div></div>{(q.paper.rows ?? []).map((r: any, i: number) => <Row key={i} {...r} i={i} n={q.paper.rows.length} h={q.paper.h ?? 820} />)}</Paper></> : null}
  {(q.items ?? []).map((it, i) => <Item1 key={i} it={it} />)}
  {q.year ? <><RollFa from={q.year.from} to={q.year.to} t={q.year.t} t2={q.year.t2} x={q.year.x ?? 0} y={q.year.y ?? -40} size={q.year.size ?? 420} />{q.year.pre ? <L text={q.year.pre} t={q.year.t} x={q.year.x ?? 0} y={(q.year.y ?? -40) - (q.year.size ?? 420) * 0.55} size={80} bare font={BIG} /> : null}{q.year.sub ? <><Rule x={q.year.x ?? 0} y={(q.year.y ?? -40) + (q.year.size ?? 420) * 0.45} w={760} t={q.year.t2} /><L text={q.year.sub} t={q.year.ts ?? q.year.t2 + 0.1} x={q.year.x ?? 0} y={(q.year.y ?? -40) + (q.year.size ?? 420) * 0.45 + 80} size={q.year.ss ?? 74} bare /></> : null}</> : null}
  {(q.lines ?? []).map((l, i) => <L key={i} {...l} font={l.big === false ? FA : BIG} bare={!l.red && !l.tape} />)}
  {(q.stamps ?? []).map((l, i) => <StampFa key={i} light {...l} />)}
</div>;
const Row: React.FC<{ text: string; t: number; i: number; n: number; h: number; red?: boolean }> = ({ text, t, i, n, h, red }) => { const { s } = useSec(); const u = interpolate(s, [t, t + 0.4], [0, 1], clamp); return <div style={{ position: "absolute", left: 50, right: 50, top: 205 + ((h - 260) / n) * (i + 0.5), transform: "translateY(-50%)", direction: "rtl", textAlign: "center", fontFamily: FA, fontWeight: 900, fontSize: 62, lineHeight: 1.35, color: red ? "#b8262b" : "#2a2018", clipPath: `inset(-20% 0 -20% ${(1 - u) * 100}%)` }}>{text}</div>; };

/** camera: holds on a beat, then glides 0.62 s to the next one */
const useCam = (): K[] => { const { s } = useSec(); let i = 0; while (i < B.length - 1 && s >= B[i + 1].a - 0.34) i++; const q = B[i], n = B[i + 1]; const hold = (w: Beat, t: number) => { const u = interpolate(t, [w.a, w.b], [0, 1], clamp), j = w.i % 2 ? 1 : -1; return { x: w.x + (w.map ? 0 : j * 14 * u), y: w.y, z: w.map || w.draw ? 1 + 0.018 * u : 1 + 0.055 * u }; };
  const p = B[i - 1]; const h = hold(q, s); if (!p || s >= q.a + 0.3) return [{ t: 0, ...h, r: 0 }]; const u = interpolate(s, [q.a - 0.34, q.a + 0.3], [0, 1], { ...clamp, easing: Easing.bezier(0.6, 0, 0.16, 1) }); const g = hold(p, s); const dip = 1 - 0.1 * Math.sin(Math.PI * u); return [{ t: 0, x: g.x + (h.x - g.x) * u, y: g.y + (h.y - g.y) * u, z: (g.z + (h.z - g.z) * u) * dip, r: 0 }]; };
const CamView: React.FC<{ children: React.ReactNode }> = ({ children }) => <Cam keys={useCam()}>{children}</Cam>;

const Chapter: React.FC<{ t: number; text: string }> = ({ t, text }) => { const { s } = useSec(); if (s < t || s > t + 4.6) return null; const u = interpolate(s, [t, t + 0.45, t + 4.1, t + 4.6], [0, 1, 1, 0], { ...clamp, easing: Easing.out(Easing.cubic) }); return <div style={{ position: "absolute", right: 0, top: 46, transform: `translateX(${(1 - u) * 110}%)`, background: "#9c1d22", color: "#fff3e2", fontFamily: BIG, fontSize: 56, lineHeight: 1.5, padding: "2px 60px 2px 44px", direction: "rtl", boxShadow: "0 10px 26px #000a", borderLeft: "12px solid #f1e9d6" }}>{text}</div>; };

export const IranIsrael: React.FC = () => { const { s } = useSec(); return <AbsoluteFill style={{ background: "#120d09" }}><Gate shakes={TL.shakes}>
  <CamView>{B.filter((q) => s >= q.a - PAD && s <= q.b + PAD).map((q) => <BeatView key={q.i} q={q} />)}</CamView>
  <Film />
  {TL.chapters.map((c) => <Chapter key={c.t} {...c} />)}
  {TL.flashes.map((t) => <BurnFlash key={t} t={t} />)}
  {s > TL.duration - 1.2 ? <AbsoluteFill style={{ background: "#000", opacity: interpolate(s, [TL.duration - 1.1, TL.duration - 0.15], [0, 1], clamp) }} /> : null}
</Gate></AbsoluteFill>; };

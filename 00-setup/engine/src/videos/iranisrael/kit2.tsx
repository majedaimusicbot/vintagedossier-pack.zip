import React from "react";
export * from "../../styles/dossier/kit";
/** arrow head at the end of an SVG path ending in "... cx,cy ex,ey" */
export const ArrowHead: React.FC<{ d: string; color: string; size?: number }> = ({ d, color, size = 30 }) => { const n = (d.match(/-?\d+(\.\d+)?/g) ?? []).map(Number), e = n.slice(-4); const a = (Math.atan2(e[3] - e[1], e[2] - e[0]) * 180) / Math.PI; return <path d={`M${size},0 L${-size * 0.7},${-size * 0.8} L${-size * 0.7},${size * 0.8} Z`} fill={color} stroke="#1b1510" strokeWidth={4} transform={`translate(${e[2]},${e[3]}) rotate(${a})`} />; };

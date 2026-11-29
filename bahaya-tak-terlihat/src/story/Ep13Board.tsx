import "../brand";
import React from "react";
import { AbsoluteFill } from "remotion";
import { BODY, C, HEAD } from "../brand";
import type { CastExpression, CastPose } from "../Cast";
import { CAST25, Cast25Name, SiHalus25 } from "../Cast25";
import { contentShift } from "../Episode";
import { HPBar, RoleIcon, SkillCard, VictoryBanner } from "../GameUI";
import { mix, PAL25 } from "../palette25";

/* ================================================================ STORYBOARD EP13 "KOS TIGA LAJUR" (2 PART)
 * Frame still untuk moodboard klien, bukan video penuh. Palet B "Malam game".
 * Teks & fakta HANYA dari data/scripts/ep13a.txt + ep13b.txt dan catatan HUD di naskah_capcut/BERSAMBUNG_EP13-15.md.
 * Latar: dapur kos isometrik gelap. Teks di zona aman y 300–1680 (setelah geser 56 px).
 */

const P = PAL25.B;
const INK = P.ink;
const SHIFT = contentShift(13); // 56
const GAS = "#7DFF8A"; // kabut gas hijau
const TANK = "#E8663D";
const RED = "#FF4B4B";

/* ---------------------------------------------------------------- geometri ruang */
const CX = 540;
const CY = 470;
const TW = 84;
const TH = 42;
const iso = (i: number, j: number, v = 0): [number, number] => [CX + (i - j) * TW, CY + (i + j) * TH - v];
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");
/** titik di dinding kiri (j) / kanan (i) */
const wl = (j: number, v: number) => iso(0, j, v);
const wr = (i: number, v: number) => iso(i, 0, v);

const IsoBox: React.FC<{ i0: number; i1: number; j0: number; j1: number; h: number; col: string; v0?: number }> = ({ i0, i1, j0, j1, h, col, v0 = 0 }) => {
  const top = mix(col, "#FFFFFF", 0.18);
  const left = col;
  const right = mix(col, INK, 0.35);
  return (
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <polygon points={pts([iso(i0, j1, v0), iso(i1, j1, v0), iso(i1, j1, v0 + h), iso(i0, j1, v0 + h)])} fill={left} />
      <polygon points={pts([iso(i1, j0, v0), iso(i1, j1, v0), iso(i1, j1, v0 + h), iso(i1, j0, v0 + h)])} fill={right} />
      <polygon points={pts([iso(i0, j0, v0 + h), iso(i1, j0, v0 + h), iso(i1, j1, v0 + h), iso(i0, j1, v0 + h)])} fill={top} />
    </g>
  );
};

type KitchenOpt = { dark?: number; doorOpen?: boolean; note?: boolean; tank?: boolean };

const Kitchen: React.FC<KitchenOpt> = ({ dark = 0.25, doorOpen = false, note = false }) => {
  const tiles: React.ReactNode[] = [];
  for (let i = 0; i < 20; i++)
    for (let j = 0; j < 20; j++) {
      const [x, y] = iso(i + 0.5, j + 0.5);
      if (x < -TW || x > 1080 + TW || y > 1920 + TH) continue;
      tiles.push(
        <polygon
          key={`${i}-${j}`}
          points={`${x},${y - TH} ${x + TW},${y} ${x},${y + TH} ${x - TW},${y}`}
          fill={(i + j) % 2 ? P.floorA : P.floorB}
          stroke={P.grout}
          strokeOpacity={P.groutOpacity * 0.8}
          strokeWidth={2.5}
        />,
      );
    }
  const edgeL = CY + CX * 0.5;
  const rays = 14;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="e13wl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.wallTop} />
          <stop offset="1" stopColor={P.wallL} />
        </linearGradient>
        <linearGradient id="e13wr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(P.wallTop, P.wallR, 0.4)} />
          <stop offset="1" stopColor={P.wallR} />
        </linearGradient>
        <radialGradient id="e13glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#8E7BFF" stopOpacity={0.45} />
          <stop offset="1" stopColor="#8E7BFF" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="e13fade" cx="0.5" cy="0" r="1">
          <stop offset="0.5" stopColor={INK} stopOpacity={0} />
          <stop offset="1" stopColor={INK} stopOpacity={0.6} />
        </radialGradient>
      </defs>
      <polygon points={`0,0 ${CX},0 ${CX},${CY} 0,${edgeL}`} fill="url(#e13wl)" />
      <polygon points={`${CX},0 1080,0 1080,${edgeL} ${CX},${CY}`} fill="url(#e13wr)" />
      {new Array(rays).fill(0).map((_, k) => {
        const a0 = (k / rays) * Math.PI * 2;
        const a1 = a0 + Math.PI / rays;
        const R = 1700;
        const [ox, oy] = [CX, 900];
        return <polygon key={k} points={`${ox},${oy} ${ox + Math.cos(a0) * R},${oy + Math.sin(a0) * R} ${ox + Math.cos(a1) * R},${oy + Math.sin(a1) * R}`} fill={P.rays} opacity={0.08} />;
      })}
      <ellipse cx={CX} cy={880} rx={620} ry={520} fill="url(#e13glow)" />

      {/* pintu kos (dinding kiri) */}
      <polygon points={pts([wl(1.4, 0), wl(3.2, 0), wl(3.2, 300), wl(1.4, 300)])} fill={INK} />
      {doorOpen ? (
        <g>
          <polygon points={pts([wl(1.5, 0), wl(3.1, 0), wl(3.1, 290), wl(1.5, 290)])} fill="#3C5FA8" />
          <polygon points={pts([wl(1.5, 0), wl(3.1, 0), wl(3.1, 290), wl(1.5, 290)])} fill="#9FE8FF" opacity={0.35} />
          {/* daun pintu terbuka ke dalam */}
          <polygon points={pts([wl(3.1, 0), wl(3.1, 290), iso(1.5, 3.3, 290), iso(1.5, 3.3, 0)])} fill={mix(P.wallL, "#FFFFFF", 0.15)} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <polygon points={pts([wl(1.5, 0), wl(3.1, 0), wl(3.1, 290), wl(1.5, 290)])} fill={mix(P.wallL, "#FFFFFF", 0.12)} stroke={INK} strokeWidth={4} />
          <circle cx={wl(2.85, 140)[0]} cy={wl(2.85, 140)[1]} r={8} fill={C.yellow} stroke={INK} strokeWidth={3} />
        </g>
      )}
      {/* jendela + bulan (dinding kiri) */}
      <polygon points={pts([wl(4.0, 130), wl(5.9, 130), wl(5.9, 320), wl(4.0, 320)])} fill={INK} />
      <polygon points={pts([wl(4.1, 140), wl(5.8, 140), wl(5.8, 310), wl(4.1, 310)])} fill={P.window} />
      <circle cx={wl(5.1, 250)[0]} cy={wl(5.1, 250)[1]} r={24} fill="#FFF6C9" opacity={0.9} />
      <line x1={wl(4.95, 140)[0]} y1={wl(4.95, 140)[1]} x2={wl(4.95, 310)[0]} y2={wl(4.95, 310)[1]} stroke={INK} strokeWidth={8} />

      {/* rak dinding kanan */}
      <IsoBox i0={1.2} i1={4.4} j0={0} j1={0.6} h={70} v0={250} col="#3A2E7A" />

      {/* lantai */}
      <g>{tiles}</g>
      <polygon points={`0,${edgeL} ${CX},${CY} 1080,${edgeL} 1080,1920 0,1920`} fill="url(#e13fade)" />
      <polyline points={`0,${edgeL} ${CX},${CY} 1080,${edgeL}`} fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <polyline points={`0,${edgeL - 4} ${CX},${CY - 4} 1080,${edgeL - 4}`} fill="none" stroke={P.skirting} strokeWidth={5} strokeLinejoin="round" />
      <line x1={CX} y1={0} x2={CX} y2={CY} stroke={INK} strokeWidth={8} opacity={0.6} />

      {/* meja dapur + kompor (dinding kanan) */}
      <IsoBox i0={1.0} i1={4.6} j0={0} j1={1.25} h={150} col="#4B3C96" />
      {/* tombol laci */}
      {[1.8, 2.9, 4.0].map((i) => {
        const [x, y] = iso(i, 1.25, 75);
        return <line key={i} x1={x - 20} y1={y - 10} x2={x + 20} y2={y + 10} stroke={P.accent} strokeWidth={8} strokeLinecap="round" opacity={0.7} />;
      })}
      <IsoBox i0={2.0} i1={3.9} j0={0.2} j1={1.05} h={20} v0={150} col="#2B2B3A" />
      {[2.5, 3.4].map((i) => {
        const [x, y] = iso(i, 0.62, 172);
        return (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={34} ry={17} fill="#15151F" stroke="#8A93A6" strokeWidth={4} />
            <ellipse cx={x} cy={y} rx={16} ry={8} fill="none" stroke="#5C6478" strokeWidth={4} />
          </g>
        );
      })}
      {note && (
        <g>
          {/* kertas tanggal pasang dekat kompor */}
          <polygon points={pts([wr(4.0, 175), wr(4.55, 175), wr(4.55, 240), wr(4.0, 240)])} fill={C.yellow} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <line x1={wr(4.07, 215)[0]} y1={wr(4.07, 215)[1]} x2={wr(4.48, 215)[0]} y2={wr(4.48, 215)[1]} stroke={INK} strokeWidth={4} />
          <line x1={wr(4.07, 197)[0]} y1={wr(4.07, 197)[1]} x2={wr(4.38, 197)[0]} y2={wr(4.38, 197)[1]} stroke={INK} strokeWidth={4} />
        </g>
      )}
      <AbsoluteFillRect opacity={dark} />
    </svg>
  );
};
const AbsoluteFillRect: React.FC<{ opacity: number }> = ({ opacity }) => <rect x={0} y={0} width={1080} height={1920} fill={INK} opacity={opacity} />;

/* ---------------------------------------------------------------- props */
/** tabung elpiji generik + regulator; (x, feet) = tengah bawah */
const Tank: React.FC<{ x: number; feet: number; h?: number; hose?: [number, number] | false; glow?: boolean; ghost?: boolean; reg?: boolean }> = ({ x, feet, h = 290, hose = [800, 690], glow, ghost, reg = true }) => {
  const w = h * 0.6;
  const top = feet - h;
  if (ghost)
    return (
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={x} cy={feet} rx={w * 0.62} ry={w * 0.2} fill="none" stroke={P.accent} strokeWidth={5} strokeDasharray="18 12" opacity={0.8} />
      </svg>
    );
  const rx = x + w * 0.05;
  const ry = top - 20;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <ellipse cx={x} cy={feet} rx={w * 0.62} ry={w * 0.18} fill="#000" opacity={0.45} />
      {hose && (
        <g fill="none" strokeLinecap="round">
          <path d={`M${rx + 34} ${ry + 4} C ${rx + 120} ${ry - 40}, ${hose[0] + 40} ${hose[1] + 160}, ${hose[0]} ${hose[1]}`} stroke={INK} strokeWidth={20} />
          <path d={`M${rx + 34} ${ry + 4} C ${rx + 120} ${ry - 40}, ${hose[0] + 40} ${hose[1] + 160}, ${hose[0]} ${hose[1]}`} stroke="#E9E4F2" strokeWidth={10} />
        </g>
      )}
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        {glow && <rect x={x - w / 2 - 14} y={top + h * 0.22 - 14} width={w + 28} height={h * 0.74 + 20} rx={w * 0.38} fill="none" stroke={GAS} strokeWidth={10} opacity={0.5} />}
        {/* kerah atas */}
        <path d={`M${x - w * 0.34} ${top + h * 0.24} L${x - w * 0.3} ${top + 10} Q${x} ${top - 4} ${x + w * 0.3} ${top + 10} L${x + w * 0.34} ${top + h * 0.24} Z`} fill={mix(TANK, INK, 0.2)} />
        <ellipse cx={x - w * 0.12} cy={top + h * 0.12} rx={w * 0.08} ry={h * 0.04} fill={INK} />
        <ellipse cx={x + w * 0.12} cy={top + h * 0.12} rx={w * 0.08} ry={h * 0.04} fill={INK} />
        {/* badan */}
        <rect x={x - w / 2} y={top + h * 0.2} width={w} height={h * 0.72} rx={w * 0.34} fill={TANK} />
        <rect x={x - w / 2} y={top + h * 0.5} width={w} height={h * 0.09} fill={mix(TANK, INK, 0.3)} />
        <path d={`M${x - w * 0.32} ${top + h * 0.32} Q${x - w * 0.36} ${top + h * 0.6} ${x - w * 0.3} ${top + h * 0.82}`} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={10} />
        {/* kaki */}
        <rect x={x - w * 0.42} y={feet - h * 0.1} width={w * 0.84} height={h * 0.1} rx={8} fill={mix(TANK, INK, 0.35)} />
        {/* regulator */}
        {reg && <><rect x={rx - 30} y={ry - 26} width={64} height={44} rx={10} fill="#C9C3F5" />
        <circle cx={rx + 2} cy={ry - 4} r={14} fill="#FFFFFF" />
        <line x1={rx + 2} y1={ry - 4} x2={rx + 10} y2={ry - 12} stroke={INK} strokeWidth={4} />
        <rect x={rx - 10} y={ry + 16} width={22} height={16} fill="#8A93A6" /></>}
      </g>
    </svg>
  );
};

/** mangkok mi goreng (cx, cy = tengah mulut mangkok) */
const MiBowl: React.FC<{ cx: number; cy: number; s?: number; shine?: boolean }> = ({ cx, cy, s = 1, shine }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <g transform={`translate(${cx} ${cy}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {shine &&
        new Array(10).fill(0).map((_, k) => {
          const a = (k / 10) * Math.PI * 2;
          return <line key={k} x1={Math.cos(a) * 120} y1={Math.sin(a) * 90 - 10} x2={Math.cos(a) * 165} y2={Math.sin(a) * 125 - 10} stroke={C.yellow} strokeWidth={8} />;
        })}
      <path d="M-40 -46 Q-50 -80 -36 -104 M0 -50 Q-10 -86 6 -112 M40 -46 Q30 -80 44 -104" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.75} />
      <ellipse cx={0} cy={-6} rx={96} ry={30} fill="#F2B33D" />
      <path d="M-70 -14 Q-40 -34 -10 -12 Q20 -36 50 -12 Q66 -24 78 -10" fill="none" stroke="#C97E14" strokeWidth={6} />
      <circle cx={30} cy={-22} r={14} fill="#FFF3E2" />
      <circle cx={30} cy={-22} r={6} fill={C.yellow} strokeWidth={3} />
      <path d="M-100 0 Q-96 80 0 84 Q96 80 100 0 Z" fill={C.pink} />
      <path d="M-84 30 Q0 54 84 30" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
      <rect x={-34} y={80} width={68} height={16} rx={6} fill={mix(C.pink, INK, 0.3)} />
    </g>
  </svg>
);

/** kabut gas berat: ngumpul dekat lantai */
const GasFog: React.FC<{ y?: number; o?: number; x0?: number; x1?: number }> = ({ y = 1180, o = 0.55, x0 = -60, x1 = 1140 }) => {
  const blobs = [0.05, 0.18, 0.32, 0.46, 0.6, 0.74, 0.88, 1.0];
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <defs>
        <radialGradient id="e13fog">
          <stop offset="0" stopColor={GAS} stopOpacity={0.9} />
          <stop offset="0.6" stopColor={GAS} stopOpacity={0.35} />
          <stop offset="1" stopColor={GAS} stopOpacity={0} />
        </radialGradient>
      </defs>
      <g opacity={o}>
        {blobs.map((b, k) => (
          <ellipse key={k} cx={x0 + (x1 - x0) * b} cy={y + (k % 2 ? 30 : -10)} rx={170 + (k % 3) * 30} ry={70 + (k % 2) * 20} fill="url(#e13fog)" />
        ))}
      </g>
    </svg>
  );
};

/** garis bau bergelombang dari (x0,y0) ke (x1,y1) */
const Smell: React.FC<{ from: [number, number]; to: [number, number] }> = ({ from, to }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {[-30, 0, 30].map((d, k) => {
      const [x0, y0] = [from[0], from[1] + d];
      const [x1, y1] = [to[0], to[1] + d * 0.4];
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      return <path key={k} d={`M${x0} ${y0} Q${mx + 40} ${my - 60} ${mx} ${my} T${x1} ${y1}`} fill="none" stroke={GAS} strokeWidth={9} strokeLinecap="round" strokeDasharray="2 22" opacity={0.95} />;
    })}
  </svg>
);

/* ---------------------------------------------------------------- tokoh */
type Who = { id: Cast25Name; x: number; feet: number; size: number; ex: CastExpression; pose: CastPose; facing?: "left" | "right"; o?: number };
const FEET = 640 / 680;
const Person: React.FC<Who> = ({ id, x, feet, size, ex, pose, facing, o = 1 }) => {
  const Comp = CAST25[id].C;
  const w = size * (560 / 680);
  const neon = P.role[CAST25[id].role].neon;
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: o }}>
        <ellipse cx={x} cy={feet + 4} rx={size * 0.3} ry={size * 0.075} fill={neon} opacity={0.18} />
        <ellipse cx={x} cy={feet + 4} rx={size * 0.24} ry={size * 0.055} fill="none" stroke={neon} strokeWidth={4} opacity={0.6} />
      </svg>
      <div style={{ position: "absolute", left: x - w / 2, top: feet - size * FEET, opacity: o }}>
        <Comp size={size} expression={ex} pose={pose} facing={facing} seed={x} palette="B" />
      </div>
    </>
  );
};

const Halus: React.FC<{ x: number; feet: number; size: number; o?: number; hp?: number; timer?: string; mood?: "grin" | "laugh" | "scared" | "busted" | "sad" }> = ({ x, feet, size, o = 1, hp = 1, timer = "0:30", mood = "grin" }) => (
  <div style={{ position: "absolute", left: x - (size * 300) / 360 / 2, top: feet - size * 0.86, opacity: o }}>
    <SiHalus25 size={size} variant="lpg" mood={mood} creep={{ hp, timer, aura: GAS }} palette="B" />
  </div>
);

/* ---------------------------------------------------------------- HUD & teks */
const stroke = (px: number): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" });

const Header: React.FC<{ part: 1 | 2; shot: number }> = ({ part, shot }) => (
  <div style={{ position: "absolute", top: 250, left: 50, right: 50, display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontFamily: BODY, fontWeight: 800 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 20px", borderRadius: 999, background: "rgba(14,8,32,0.75)", border: `3px solid ${P.accent}`, color: P.text, fontSize: 30 }}>
      <span>👁️</span>@bahayatakterlihat
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
      <div style={{ padding: "6px 20px", borderRadius: 999, background: P.accent, color: INK, border: `3px solid ${INK}`, fontSize: 30 }}>EP13 · PART {part}/2</div>
      <div style={{ padding: "0 14px", borderRadius: 10, background: "rgba(14,8,32,0.8)", color: P.textMuted, fontSize: 22, letterSpacing: 2 }}>STORYBOARD · SHOT {String(shot).padStart(2, "0")}/10</div>
    </div>
  </div>
);

/** subtitle besar: chip nama penutur + teks warna peran */
const Sub: React.FC<{ who: Cast25Name; text: string; top?: number; size?: number }> = ({ who, text, top = 1340, size = 58 }) => {
  const c = CAST25[who];
  const neon = P.role[c.role].neon;
  return (
    <div style={{ position: "absolute", top, left: 56, right: 56 }}>
      <div style={{ position: "relative", background: "rgba(21,17,58,0.94)", border: `6px solid ${INK}`, borderRadius: 30, padding: "44px 34px 26px", boxShadow: `0 10px 0 ${INK}, 0 0 0 3px ${neon}88, 0 0 40px ${neon}44` }}>
        <div style={{ position: "absolute", top: -34, left: 26, display: "flex", alignItems: "center", gap: 8, background: neon, border: `5px solid ${INK}`, borderRadius: 16, padding: "0 20px 0 6px", boxShadow: `0 5px 0 ${INK}` }}>
          <RoleIcon role={c.role} size={50} />
          <span style={{ fontFamily: HEAD, fontSize: 38, color: INK, letterSpacing: 1 }}>{c.name}</span>
        </div>
        <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1.12, color: neon, ...stroke(10) }}>{text}</div>
      </div>
    </div>
  );
};

const Chip: React.FC<{ x: number; y: number; bg?: string; color?: string; size?: number; rot?: number; children: React.ReactNode; anchor?: "left" | "center" | "right" }> = ({ x, y, bg = P.panel, color = P.text, size = 34, rot = 0, children, anchor = "left" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: anchor === "center" ? "-50% 0" : anchor === "right" ? "-100% 0" : undefined,
      rotate: `${rot}deg`,
      background: bg,
      color,
      border: `5px solid ${INK}`,
      borderRadius: 18,
      padding: "4px 18px",
      boxShadow: `0 6px 0 ${INK}`,
      fontFamily: HEAD,
      fontSize: size,
      whiteSpace: "nowrap",
      letterSpacing: 1,
    }}
  >
    {children}
  </div>
);

/** panel misi ala HUD game (generik) */
const Quest: React.FC<{ title: string; sub?: string; x?: number; y?: number; color?: string }> = ({ title, sub, x = 50, y = 360, color = P.accent }) => (
  <div style={{ position: "absolute", left: x, top: y, background: "rgba(14,8,32,0.85)", border: `4px solid ${color}`, borderRadius: 18, padding: "10px 22px", boxShadow: `0 0 24px ${color}55` }}>
    <div style={{ fontFamily: HEAD, fontSize: 44, color, letterSpacing: 2, lineHeight: 1.05 }}>{title}</div>
    {sub && <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 24, color: P.textMuted }}>{sub}</div>}
  </div>
);

const Spawn: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => (
  <Chip x={x} y={y} bg={INK} color={GAS} size={40}>
    ⏱ SPAWN {t}
  </Chip>
);

const Big: React.FC<{ y: number; text: string; color?: string; size?: number; rot?: number; x?: number }> = ({ y, text, color = P.title, size = 150, rot = 0, x = 540 }) => (
  <div style={{ position: "absolute", top: y, left: x, translate: "-50% 0", rotate: `${rot}deg`, fontFamily: HEAD, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap", ...stroke(22), filter: `drop-shadow(0 10px 0 ${INK})` }}>{text}</div>
);

const Vignette: React.FC<{ k?: number }> = ({ k = 0.7 }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse 70% 55% at 50% 50%, transparent 40%, rgba(5,2,15,${k}) 100%)`, pointerEvents: "none" }} />;
const Scan: React.FC = () => <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, ${P.scan} 0 3px, transparent 3px 9px)`, pointerEvents: "none" }} />;

/* ================================================================ SHOT */
const Shot: React.FC<{ shot: number }> = ({ shot }) => {
  switch (shot) {
    /* ---------- PART 1 ---------- */
    case 1:
      return (
        <>
          <Kitchen dark={0.3} />
          <Tank x={900} feet={1150} />
          <Person id="rara" x={470} feet={1290} size={560} ex="happy" pose="cheer" />
          <MiBowl cx={470} cy={640} s={1.05} shine />
          <Quest title="MISI: FARMING MI" sub="tengah malam · dapur kos" />
          <Header part={1} shot={1} />
          <Sub who="rara" text="Misi tengah malam, farming mi goreng!" />
        </>
      );
    case 2:
      return (
        <>
          <Kitchen dark={0.38} />
          <GasFog y={1210} o={0.4} x0={540} />
          <Halus x={700} feet={1235} size={300} o={0.45} timer="0:01" />
          <Tank x={900} feet={1150} glow />
          <Smell from={[820, 1080]} to={[420, 880]} />
          <Person id="rara" x={300} feet={1300} size={540} ex="think" pose="think" />
          <Spawn x={560} y={560} t="0:03… 0:01" />
          <Chip x={560} y={650} bg={GAS} color={INK} size={36} rot={-3}>
            SI HALUS GAS BOCOR
          </Chip>
          <Header part={1} shot={2} />
          <Sub who="rara" text="Eh, kok dapurnya bau gas, ya?" />
        </>
      );
    case 3:
      return (
        <>
          <Kitchen dark={0.35} />
          {/* tembok depan + saklar (close) */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <polygon points="0,440 170,525 170,1330 0,1330" fill={mix(P.wallL, P.wallTop, 0.4)} stroke={INK} strokeWidth={6} />
            <polygon points="170,525 196,512 196,1318 170,1330" fill={mix(P.wallL, INK, 0.3)} stroke={INK} strokeWidth={5} />
            <rect x={44} y={760} width={92} height={130} rx={14} fill="#E9E4F2" stroke={INK} strokeWidth={6} />
            <rect x={70} y={790} width={40} height={70} rx={8} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
            {/* silang merah */}
            <g stroke={INK} strokeWidth={34} strokeLinecap="round">
              <line x1={20} y1={730} x2={160} y2={920} />
              <line x1={160} y1={730} x2={20} y2={920} />
            </g>
            <g stroke={RED} strokeWidth={20} strokeLinecap="round">
              <line x1={20} y1={730} x2={160} y2={920} />
              <line x1={160} y1={730} x2={20} y2={920} />
            </g>
          </svg>
          <Person id="bimo" x={380} feet={1300} size={540} ex="happy" pose="point" facing="left" />
          <Person id="nayla" x={800} feet={1270} size={500} ex="shocked" pose="panic" facing="left" />
          {/* freeze frame */}
          <AbsoluteFill style={{ border: `14px solid ${C.cyan}`, boxShadow: `inset 0 0 120px ${C.cyan}55`, background: "rgba(73,227,255,0.06)" }} />
          <Big y={440} x={600} text="JANGAN!" color={RED} size={170} rot={-5} />
          <Chip x={600} y={640} anchor="center" bg={INK} color={P.text} size={34}>
            lampu · kipas · colokan
          </Chip>
          <Chip x={1030} y={1230} anchor="right" bg={C.cyan} color={INK} size={30}>
            ⏸ FREEZE
          </Chip>
          <Header part={1} shot={3} />
          <Sub who="nayla" text="Bimo, stop! Jangan pencet saklar apa pun." />
        </>
      );
    case 4:
      return (
        <>
          <Kitchen dark={0.5} />
          <GasFog y={1220} o={0.45} />
          <Halus x={990} feet={1150} size={260} o={0.75} timer="?" />
          <Tank x={890} feet={1160} glow />
          <Person id="nayla" x={560} feet={1150} size={440} ex="think" pose="think" />
          <Person id="bimo" x={170} feet={1300} size={500} ex="shocked" pose="panic" />
          <Person id="rara" x={410} feet={1320} size={520} ex="shocked" pose="point" />
          <Vignette k={0.85} />
          <Big y={430} text="?!" size={170} color={GAS} x={860} rot={8} />
          <div style={{ position: "absolute", top: 400, left: 50 }}>
            <div style={{ background: C.yellow, border: `6px solid ${INK}`, borderRadius: 22, padding: "8px 26px", boxShadow: `0 8px 0 ${INK}, 0 0 40px ${C.yellow}66`, rotate: "-3deg" }}>
              <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 28, color: INK, letterSpacing: 3 }}>BERSAMBUNG</div>
              <div style={{ fontFamily: HEAD, fontSize: 64, lineHeight: 1, color: INK }}>Part 2 jam 19.00 👀</div>
            </div>
          </div>
          <Header part={1} shot={4} />
          <Sub who="rara" text="Terus bocornya dari mana? Selang, atau regulator?" />
        </>
      );
    /* ---------- PART 2 ---------- */
    case 5:
      return (
        <>
          <Kitchen dark={0.5} />
          <GasFog y={1150} o={0.7} />
          <GasFog y={1290} o={0.5} />
          <Tank x={820} feet={1170} h={320} />
          <Halus x={540} feet={1200} size={420} o={0.7} timer="?" />
          <Big y={470} text="?" size={260} color={GAS} x={300} rot={-8} />
          <Chip x={1030} y={420} anchor="right" bg={P.accent} color={INK} size={36} rot={3}>
            ⏪ RECAP PART 1
          </Chip>
          <Vignette k={0.8} />
          <Header part={2} shot={5} />
          <Sub who="rara" text="Si Halus Gas Bocor nyerang dapur, tapi sumbernya belum ketemu." />
        </>
      );
    case 6: {
      const mage = P.role.mage;
      return (
        <>
          <Kitchen dark={0.55} doorOpen />
          <Person id="gara" x={170} feet={1300} size={300} ex="normal" pose="idle" />
          <Person id="nayla" x={910} feet={1300} size={310} ex="happy" pose="point" facing="left" />
          <div style={{ position: "absolute", top: 350, left: 60, right: 60, display: "flex", flexDirection: "column", gap: 16, alignItems: "center" }}>
            <div style={{ fontFamily: HEAD, fontSize: 64, color: P.title, ...stroke(14), letterSpacing: 2 }}>CARA AMAN · SIMPAN!</div>
            <SkillCard width={835} style={{ zoom: 1.15 }} label="SKILL 1 · PART 1" color={mage.main} icon={<span style={{ fontSize: 50 }}>🚫</span>} name="Jangan pencet saklar apa pun" desc="Lampu, kipas, colokan, semuanya jangan dulu." />
            <SkillCard width={835} style={{ zoom: 1.15 }} label="SKILL 2 · PART 1" color={mage.main} icon={<span style={{ fontSize: 50 }}>🚪</span>} name="Tetap tenang, buka pintu & jendela" desc="Lebar-lebar. Gas elpiji ngumpul dekat lantai." />
            <SkillCard width={835} style={{ zoom: 1.15 }} label="SKILL 3 · SEKARANG" color={P.role.tank.main} icon={<span style={{ fontSize: 50 }}>🔧</span>} name="Lepas regulator pelan-pelan" desc="Lalu tabung dibawa ke tempat terbuka." />
          </div>
          <Header part={2} shot={6} />
          <Sub who="nayla" text="Lepas regulatornya pelan-pelan dulu, Bang." />
        </>
      );
    }
    case 7:
      return (
        <>
          <Kitchen dark={0.4} doorOpen />
          <Tank x={900} feet={1150} ghost />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {/* panah ke pintu */}
            <path d="M560 820 Q420 700 320 640" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
            <path d="M560 820 Q420 700 320 640" fill="none" stroke={P.accent} strokeWidth={16} strokeLinecap="round" strokeDasharray="30 20" />
            <path d="M282 618 L352 612 L318 676 Z" fill={P.accent} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          </svg>
          <Chip x={150} y={500} bg={P.accent} color={INK} size={34} rot={-4}>
            → TEMPAT TERBUKA
          </Chip>
          <Person id="gara" x={600} feet={1300} size={580} ex="happy" pose="idle" facing="left" />
          <Tank x={600} feet={1300} h={195} hose={false} reg={false} />
          <HPBar hp={1} width={330} name="BANG GARA" role="tank" level={13} style={{ position: "absolute", left: 435, top: 560 }} />
          <Chip x={600} y={660} anchor="center" bg={P.role.tank.neon} color={INK} size={36}>
            🛡 TANK
          </Chip>
          <Person id="nayla" x={930} feet={1250} size={380} ex="happy" pose="idle" facing="left" />
          <Header part={2} shot={7} />
          <Sub who="gara" text="Udah. Tabungnya Abang bawa ke tempat terbuka." />
        </>
      );
    case 8:
      return (
        <>
          <Kitchen dark={0.6} />
          {/* close-up sambungan regulator & selang */}
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <circle cx={540} cy={820} r={360} fill={P.panel} stroke={INK} strokeWidth={10} />
            <circle cx={540} cy={820} r={348} fill="none" stroke={P.accent} strokeWidth={5} opacity={0.6} />
            <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
              {/* katup tabung */}
              <path d="M260 1120 Q260 980 360 960 L480 960 Q560 980 560 1120 Z" fill={TANK} />
              <rect x={380} y={890} width={80} height={80} rx={10} fill="#8A93A6" />
              {/* regulator */}
              <rect x={320} y={740} width={220} height={150} rx={30} fill="#C9C3F5" />
              <circle cx={410} cy={815} r={46} fill="#FFFFFF" />
              <line x1={410} y1={815} x2={436} y2={790} strokeWidth={7} />
              {/* sambungan + selang */}
              <rect x={530} y={782} width={90} height={60} rx={10} fill="#8A93A6" />
              <path d="M620 812 C 720 812, 780 740, 860 640" fill="none" stroke={INK} strokeWidth={56} />
              <path d="M620 812 C 720 812, 780 740, 860 640" fill="none" stroke="#E9E4F2" strokeWidth={40} />
              <rect x={610} y={786} width={40} height={52} rx={6} fill="#5C6478" />
            </g>
            {/* air sabun + gelembung */}
            <ellipse cx={640} cy={812} rx={70} ry={52} fill="#BDEBFF" opacity={0.45} />
            {[
              [628, 760, 26],
              [672, 732, 18],
              [600, 718, 14],
              [700, 690, 22],
              [650, 668, 12],
              [610, 640, 17],
              [690, 620, 10],
            ].map(([x, y, r], k) => (
              <g key={k}>
                <circle cx={x} cy={y} r={r} fill="rgba(200,240,255,0.25)" stroke="#FFFFFF" strokeWidth={4} />
                <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#FFFFFF" />
              </g>
            ))}
            {/* kuas */}
            <g transform="rotate(-38 820 960)" stroke={INK} strokeWidth={7} strokeLinejoin="round">
              <rect x={790} y={900} width={60} height={70} rx={6} fill="#F7E7C6" />
              <rect x={796} y={970} width={48} height={26} fill="#8A93A6" />
              <rect x={806} y={996} width={28} height={150} rx={12} fill={C.orange} />
            </g>
          </svg>
          <Big y={400} text="BOCOR TERDETEKSI" size={92} color={RED} rot={-3} />
          <Chip x={790} y={520} bg={INK} color={P.accent} size={36}>
            ⏱ 0:30
          </Chip>
          <Chip x={110} y={560} bg="#BDEBFF" color={INK} size={32} rot={-6}>
            air sabun
          </Chip>
          <Person id="rara" x={170} feet={1310} size={360} ex="shocked" pose="point" />
          <Person id="nayla" x={930} feet={1310} size={340} ex="think" pose="think" facing="left" />
          <Header part={2} shot={8} />
          <Sub who="rara" text="Ada gelembung! Di sambungan selang!" />
        </>
      );
    case 9:
      return (
        <>
          <Kitchen dark={0.25} note />
          <Halus x={940} feet={1160} size={260} o={0.55} hp={0} timer="0:00" mood="busted" />
          <Person id="gara" x={420} feet={1300} size={460} ex="happy" pose="cheer" />
          <Person id="rara" x={700} feet={1300} size={420} ex="happy" pose="point" facing="right" />
          <div style={{ position: "absolute", top: 380, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <VictoryBanner text="MISI AMAN!" width={820} />
          </div>
          <Chip x={1030} y={590} anchor="right" bg={C.yellow} color={INK} size={34} rot={3}>
            ✨ BUFF: ANTI LUPA
          </Chip>
          <Chip x={60} y={590} bg={P.panel} color={P.role.tank.neon} size={34}>
            SELANG: ganti 2–3 th
          </Chip>
          <Chip x={60} y={665} bg={P.panel} color={P.role.tank.neon} size={34}>
            REGULATOR: 3–5 th
          </Chip>
          <Chip x={60} y={740} bg={P.panel} color={P.role.mage.neon} size={34}>
            pakai tanda SNI
          </Chip>
          <Header part={2} shot={9} />
          <Sub who="gara" text="Nah, buff anti lupa aktif." />
        </>
      );
    case 10:
      return (
        <>
          <Kitchen dark={0.3} note />
          <Person id="gara" x={170} feet={1235} size={420} ex="happy" pose="idle" />
          <Person id="nayla" x={910} feet={1235} size={420} ex="happy" pose="point" facing="left" />
          <Person id="rara" x={540} feet={1240} size={500} ex="happy" pose="cheer" />
          <MiBowl cx={540} cy={680} s={0.95} shine />
          {/* gelembung komen */}
          <div style={{ position: "absolute", top: 380, left: 90, right: 90 }}>
            <div style={{ background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 30, padding: "14px 26px", boxShadow: `0 8px 0 ${INK}`, display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ width: 70, height: 70, borderRadius: 999, background: P.accent, border: `5px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38 }}>💬</div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 26, color: "#5A4A66" }}>Tulis di komen:</span>
                <span style={{ fontFamily: HEAD, fontSize: 80, lineHeight: 1, color: INK }}>UDAH CEK ✅</span>
              </div>
            </div>
            <svg width={80} height={50} style={{ position: "absolute", left: 120, bottom: -42 }}>
              <path d="M6 0 L70 0 L20 44 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
              <rect x={0} y={-8} width={80} height={10} fill="#FFFFFF" />
            </svg>
          </div>
          <Chip x={540} y={1250} anchor="center" bg="rgba(14,8,32,0.85)" color={P.textMuted} size={24}>
            Follow @bahayatakterlihat biar bahaya nggak kelihatan jadi kelihatan
          </Chip>
          <Header part={2} shot={10} />
          <Sub who="nayla" text="Udah cek selang gas? Tulis UDAH CEK di komen." />
        </>
      );
    default:
      return null;
  }
};

export const Ep13Frame: React.FC<{ shot: number }> = ({ shot }) => (
  <AbsoluteFill style={{ background: P.wallR, overflow: "hidden" }}>
    <AbsoluteFill style={{ translate: `0px ${SHIFT}px` }}>
      <Shot shot={shot} />
    </AbsoluteFill>
    <Scan />
  </AbsoluteFill>
);

export const EP13_BOARD_SHOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

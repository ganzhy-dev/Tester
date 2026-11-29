import "./brand";
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BODY, C, HEAD } from "./brand";
import type { CastExpression, CastPose } from "./Cast";
import { CAST25, Cast25Name, SiHalus25 } from "./Cast25";
import { RoleIconG } from "./GameUI";
import { mix, PAL25, Palette25, PaletteId } from "./palette25";

/* ================================================================ LINEUP & SHEET 2.5D
 * Ruang kos isometrik ringan (sudut dua dinding + lantai ubin 2:1). Tanpa UI khas game mana pun.
 * B "Malam game" = utama (sinar radial, garis lime neon, judul kuning). A "Hangat terang" = versi sederhana.
 */

const CX = 540;
const CY = 600; // titik sudut ruangan (puncak lantai)
const TW = 90; // setengah lebar ubin
const TH = 45; // setengah tinggi ubin
const EDGE = CY + CX * 0.5; // y tepi lantai di pinggir frame

/** titik di dinding: u = jarak horizontal dari sudut (neg = kiri), v = tinggi di atas tepi lantai */
const wp = (u: number, v: number): string => `${CX + u},${CY + Math.abs(u) * 0.5 - v}`;
const wallQuad = (u0: number, u1: number, v0: number, v1: number) => [wp(u0, v0), wp(u1, v0), wp(u1, v1), wp(u0, v1)].join(" ");

const Room: React.FC<{ P: Palette25 }> = ({ P }) => {
  const t = useCurrentFrame() / 60;
  const B = P.id === "B";
  const tiles: React.ReactNode[] = [];
  for (let i = 0; i < 18; i++)
    for (let j = 0; j < 18; j++) {
      const x = CX + (i - j) * TW;
      const y = CY + (i + j) * TH + TH;
      if (x < -TW || x > 1080 + TW || y > 1920 + TH) continue;
      tiles.push(
        <polygon
          key={`${i}-${j}`}
          points={`${x},${y - TH} ${x + TW},${y} ${x},${y + TH} ${x - TW},${y}`}
          fill={(i + j) % 2 ? P.floorA : P.floorB}
          stroke={P.grout}
          strokeOpacity={P.groutOpacity}
          strokeWidth={B ? 2.5 : 3}
        />,
      );
    }
  const rays = 14;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="r25wl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.wallTop} />
          <stop offset="1" stopColor={P.wallL} />
        </linearGradient>
        <linearGradient id="r25wr" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(P.wallTop, P.wallR, 0.4)} />
          <stop offset="1" stopColor={P.wallR} />
        </linearGradient>
        <radialGradient id="r25glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={B ? "#8E7BFF" : "#FFFFFF"} stopOpacity={B ? 0.55 : 0.6} />
          <stop offset="1" stopColor={B ? "#8E7BFF" : "#FFFFFF"} stopOpacity={0} />
        </radialGradient>
        <radialGradient id="r25floorFade" cx="0.5" cy="0" r="1">
          <stop offset="0.55" stopColor={P.ink} stopOpacity={0} />
          <stop offset="1" stopColor={P.ink} stopOpacity={B ? 0.55 : 0.12} />
        </radialGradient>
      </defs>
      {/* dinding */}
      <polygon points={`0,0 ${CX},0 ${CX},${CY} 0,${EDGE}`} fill="url(#r25wl)" />
      <polygon points={`${CX},0 1080,0 1080,${EDGE} ${CX},${CY}`} fill="url(#r25wr)" />
      {/* sinar radial (utama di B) */}
      <g opacity={B ? 1 : 0.5}>
        {new Array(rays).fill(0).map((_, k) => {
          const a0 = (k / rays) * Math.PI * 2 + t * 0.05;
          const a1 = a0 + Math.PI / rays;
          const R = 1600;
          const ox = CX;
          const oy = 930;
          return (
            <polygon
              key={k}
              points={`${ox},${oy} ${ox + Math.cos(a0) * R},${oy + Math.sin(a0) * R} ${ox + Math.cos(a1) * R},${oy + Math.sin(a1) * R}`}
              fill={P.rays}
              opacity={B ? 0.1 : 0.14}
            />
          );
        })}
      </g>
      <ellipse cx={CX} cy={900} rx={620} ry={520} fill="url(#r25glow)" />
      {/* jendela kos di dinding kiri */}
      <polygon points={wallQuad(-430, -190, 110, 330)} fill={P.ink} />
      <polygon points={wallQuad(-418, -202, 122, 318)} fill={P.window} />
      <polygon points={wallQuad(-410, -330, 130, 310)} fill={P.windowGlow} opacity={B ? 0.35 : 0.6} />
      <line x1={CX - 310} y1={CY + 155 - 122} x2={CX - 310} y2={CY + 155 - 318} stroke={P.ink} strokeWidth={10} />
      {B && <circle cx={CX - 250} cy={CY + 125 - 260} r={26} fill="#FFF6C9" opacity={0.9} />}
      {/* papan / neon generik di dinding kanan */}
      {B ? (
        <g opacity={0.6 + 0.4 * Math.abs(Math.sin(t * 2))}>
          <polygon points={wallQuad(200, 380, 130, 300)} fill="none" stroke={P.accent} strokeWidth={8} strokeLinejoin="round" />
          <polygon points={wallQuad(200, 380, 130, 300)} fill="none" stroke={P.accent} strokeWidth={22} strokeOpacity={0.2} />
          <path d={`M${CX + 300} ${CY + 150 - 280} L${CX + 272} ${CY + 136 - 215} L${CX + 300} ${CY + 150 - 215} L${CX + 282} ${CY + 141 - 155}`} fill="none" stroke={C.yellow} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : (
        <g>
          <polygon points={wallQuad(200, 380, 130, 300)} fill={P.ink} />
          <polygon points={wallQuad(210, 370, 140, 290)} fill="#FFF8EE" />
          <polygon points={wallQuad(226, 300, 220, 260)} fill={P.role.support.main} opacity={0.8} />
          <polygon points={wallQuad(226, 350, 170, 196)} fill={P.role.tank.main} opacity={0.6} />
        </g>
      )}
      {/* lantai */}
      <g>{tiles}</g>
      <polygon points={`0,${EDGE} ${CX},${CY} 1080,${EDGE} 1080,1920 0,1920`} fill="url(#r25floorFade)" />
      {/* plint / garis neon */}
      <polyline points={`0,${EDGE} ${CX},${CY} 1080,${EDGE}`} fill="none" stroke={P.ink} strokeWidth={16} strokeLinejoin="round" />
      <polyline points={`0,${EDGE - 4} ${CX},${CY - 4} 1080,${EDGE - 4}`} fill="none" stroke={P.skirting} strokeWidth={B ? 6 : 10} strokeLinejoin="round" />
      {B && <polyline points={`0,${EDGE - 4} ${CX},${CY - 4} 1080,${EDGE - 4}`} fill="none" stroke={P.skirting} strokeWidth={26} strokeOpacity={0.18} strokeLinejoin="round" />}
      <line x1={CX} y1={0} x2={CX} y2={CY} stroke={P.ink} strokeWidth={8} opacity={B ? 0.6 : 0.25} />
    </svg>
  );
};

/** alas ubin bercahaya di bawah tiap tokoh */
const Pad: React.FC<{ x: number; y: number; color: string; P: Palette25; w?: number }> = ({ x, y, color, P, w = 150 }) => {
  const t = useCurrentFrame() / 60;
  const B = P.id === "B";
  const h = w / 2;
  const pulse = 0.5 + 0.5 * Math.sin(t * 3 + x);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <ellipse cx={x} cy={y} rx={w * 1.25} ry={h * 1.15} fill={color} opacity={B ? 0.16 + 0.08 * pulse : 0.14} />
      <polygon points={`${x},${y - h + 14} ${x + w},${y + 14} ${x},${y + h + 14} ${x - w},${y + 14}`} fill={P.ink} />
      <polygon points={`${x},${y - h} ${x + w},${y} ${x},${y + h} ${x - w},${y}`} fill={B ? mix(P.floorB, color, 0.25) : mix(P.panel, color, 0.18)} stroke={P.ink} strokeWidth={6} strokeLinejoin="round" />
      <polygon points={`${x},${y - h + 16} ${x + w - 32},${y} ${x},${y + h - 16} ${x - w + 32},${y}`} fill="none" stroke={color} strokeWidth={B ? 5 : 4} opacity={B ? 0.7 + 0.3 * pulse : 0.8} />
    </svg>
  );
};

const Chip: React.FC<{ x: number; y: number; id: Cast25Name; P: Palette25 }> = ({ x, y, id, P }) => {
  const c = CAST25[id];
  const neon = P.role[c.role].neon;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translateX(-50%)", display: "flex", alignItems: "center", gap: 10, background: P.panel, border: `5px solid ${P.ink}`, borderRadius: 18, padding: "2px 18px 2px 6px", boxShadow: `0 6px 0 ${P.ink}${P.id === "B" ? `, 0 0 18px ${neon}66` : ""}`, whiteSpace: "nowrap" }}>
      <svg width={44} height={44} viewBox="-26 -26 52 52">
        <RoleIconG role={c.role} r={22} />
      </svg>
      <span style={{ fontFamily: HEAD, fontSize: 32, color: P.text, letterSpacing: 1 }}>{c.name}</span>
    </div>
  );
};

type Slot = { id: Cast25Name; x: number; feet: number; size: number; ex: CastExpression; pose: CastPose; facing?: "left" | "right" };
const SLOTS: Slot[] = [
  { id: "rara", x: 225, feet: 1095, size: 470, ex: "happy", pose: "point" },
  { id: "gara", x: 540, feet: 1095, size: 480, ex: "happy", pose: "cheer" },
  { id: "nayla", x: 855, feet: 1095, size: 470, ex: "think", pose: "think", facing: "left" },
  { id: "bimo", x: 225, feet: 1612, size: 500, ex: "normal", pose: "idle" },
  { id: "sasa", x: 560, feet: 1612, size: 500, ex: "happy", pose: "cheer" },
];
/** kaki pada viewBox y≈540 dari rentang -100..580 */
const FEET = 640 / 680;

const Lineup: React.FC<{ palette: PaletteId }> = ({ palette }) => {
  const P = PAL25[palette];
  const B = palette === "B";
  const hx = 870;
  const hFeet = 1630;
  const hSize = 370;
  return (
    <AbsoluteFill style={{ background: P.wallR, overflow: "hidden" }}>
      <Room P={P} />
      {SLOTS.map((s) => (
        <Pad key={s.id} x={s.x + 8} y={s.feet + 6} color={P.role[CAST25[s.id].role].neon} P={P} w={s.size * 0.3} />
      ))}
      <Pad x={hx} y={hFeet} color={B ? P.accent : "#8A93A6"} P={P} w={120} />
      {SLOTS.map((s, k) => {
        const Comp = CAST25[s.id].C;
        const w = s.size * (560 / 680);
        return (
          <div key={s.id} style={{ position: "absolute", left: s.x - w / 2, top: s.feet - s.size * FEET }}>
            <Comp size={s.size} expression={s.ex} pose={s.pose} facing={s.facing} seed={k + 1} palette={palette} />
          </div>
        );
      })}
      <div style={{ position: "absolute", left: hx - (hSize * 300) / 360 / 2, top: hFeet - hSize * 0.86 }}>
        <SiHalus25 size={hSize} variant="gas" mood="grin" creep={{ hp: 0.8, timer: "0:30", aura: B ? P.accent : C.lime }} palette={palette} />
      </div>
      {SLOTS.map((s) => (
        <Chip key={s.id} id={s.id} x={s.x} y={s.feet + 14} P={P} />
      ))}
      {/* judul */}
      <div style={{ position: "absolute", top: 250, left: 0, right: 0, textAlign: "center" }}>
        <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 36, letterSpacing: 8, color: B ? P.accent : P.textMuted }}>PEMERAN TETAP</div>
        <div
          style={{
            fontFamily: HEAD,
            fontSize: 128,
            lineHeight: 1,
            color: P.title,
            WebkitTextStroke: `20px ${P.ink}`,
            paintOrder: "stroke fill",
            filter: B ? `drop-shadow(0 10px 0 ${P.ink}) drop-shadow(0 0 30px ${P.accent}55)` : `drop-shadow(0 10px 0 ${P.ink})`,
          }}
        >
          KOS TIGA LAJUR
        </div>
      </div>
      <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, ${P.scan} 0 3px, transparent 3px 9px)`, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

export const Cast25LineupA: React.FC = () => <Lineup palette="A" />;
export const Cast25LineupB: React.FC = () => <Lineup palette="B" />;

/** Sheet ekspresi 2.5D (palet utama B). */
const SHEET: [CastExpression, CastPose][] = [
  ["normal", "idle"],
  ["happy", "cheer"],
  ["shocked", "point"],
  ["panic", "panic"],
  ["think", "think"],
  ["sad", "idle"],
];
export const Cast25Sheet: React.FC = () => {
  const P = PAL25.B;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse 80% 60% at 50% 45%, ${P.wallTop} 0%, ${P.wallL} 55%, ${P.panel} 100%)`, padding: "40px 0" }}>
      {(Object.keys(CAST25) as Cast25Name[]).map((id, r) => {
        const Comp = CAST25[id].C;
        return (
          <div key={id} style={{ display: "flex", justifyContent: "center", height: 368, alignItems: "flex-end" }}>
            {SHEET.map(([e, p]) => (
              <div key={e} style={{ width: 176, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Comp size={250} expression={e} pose={p} seed={r} palette="B" />
                <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 20, color: P.textMuted }}>{e}</div>
              </div>
            ))}
          </div>
        );
      })}
      <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, ${P.scan} 0 3px, transparent 3px 9px)` }} />
    </AbsoluteFill>
  );
};

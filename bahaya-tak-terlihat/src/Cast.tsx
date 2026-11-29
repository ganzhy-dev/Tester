import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { C, OUTLINE } from "./brand";
import { Role, ROLE_COLOR, RoleIconG } from "./GameUI";

/* ================================================================ PEMERAN TETAP "KOS TIGA LAJUR"
 * Lima penghuni kos dengan arketipe peran game arena (tank, marksman, mage, assassin, support).
 * Desain ORISINAL: chibi flat, outline ink tebal, sama dengan keluarga Worker di Characters.tsx.
 * Tidak meniru hero/kostum/nama/aset game mana pun.
 *
 * Kerangka bersama (viewBox -80 -100 560 680, satuan internal):
 *   kepala pusat (200,200) r140 · badan y318–458 · kaki sampai y535 · bayangan y548
 */

export type CastExpression = "normal" | "happy" | "shocked" | "panic" | "think" | "sad" | "senang" | "kaget" | "panik" | "mikir" | "sedih";
export type CastPose = "idle" | "point" | "panic" | "cheer" | "think";
export type CastProps = {
  /** tinggi dalam px */
  size?: number;
  expression?: CastExpression;
  pose?: CastPose;
  /** arah hadap; default "right" (pose point menunjuk ke kanan) */
  facing?: "left" | "right";
  /** tampilkan emblem peran di dada; default true */
  emblem?: boolean;
  seed?: number;
  style?: React.CSSProperties;
};

type Expr = "normal" | "happy" | "shocked" | "panic" | "think" | "sad";
const EXPR_ALIAS: Record<CastExpression, Expr> = {
  normal: "normal",
  happy: "happy",
  shocked: "shocked",
  panic: "panic",
  think: "think",
  sad: "sad",
  senang: "happy",
  kaget: "shocked",
  panik: "panic",
  mikir: "think",
  sedih: "sad",
};

const SKIN = { warm: "#D9A06E", tan: C.skin, deep: "#A8693F", light: "#E8B98C" };

type Ctx = { t: number; ex: Expr; pose: CastPose; hR: [number, number]; hL: [number, number]; s: StrokeProps };
type StrokeProps = { stroke: string; strokeWidth: number; strokeLinecap: "round"; strokeLinejoin: "round" };

type Spec = {
  role: Role;
  skin: string;
  shirt: string;
  shirtDark: string;
  pants: string;
  shoes?: string;
  bodyW?: number;
  /** mata "keren" setengah tertutup saat normal (Bimo) */
  coolEyes?: boolean;
  /** mulut tertutup masker (Bimo) */
  masked?: boolean;
  /** wajah oval berhijab (Nayla) */
  hijab?: string;
  hijabDark?: string;
  /** sapuan alis tebal */
  thickBrow?: boolean;
  brow?: string;
  /** lapisan */
  back?: (c: Ctx) => React.ReactNode; // di belakang segalanya (tas, kuncir)
  torso?: (c: Ctx) => React.ReactNode; // di atas badan, di bawah lengan
  shoulders?: (c: Ctx) => React.ReactNode; // di atas lengan, di bawah kepala
  headBack?: (c: Ctx) => React.ReactNode; // di belakang kepala (hoodie, hijab luar)
  hair?: (c: Ctx) => React.ReactNode; // di atas kepala (rambut, helm, topi)
  face?: (c: Ctx) => React.ReactNode; // di atas wajah (kacamata, masker)
  hand?: (c: Ctx) => React.ReactNode; // benda di tangan kanan (paling depan)
};

/* ---------------------------------------------------------------- KERANGKA CHIBI */
const Chibi: React.FC<CastProps & { spec: Spec }> = ({ spec, size = 560, expression = "normal", pose = "idle", facing = "right", emblem = true, seed = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ex = EXPR_ALIAS[expression];
  const t = frame / fps + seed * 1.37;
  const bob = Math.sin(t * Math.PI * (ex === "panic" ? 4 : 1.6)) * (ex === "panic" ? 4 : 5);
  const blink = (t + 1.8 + seed * 0.7) % 3.6 < 0.12;
  const shaking = ex === "panic" || pose === "panic";
  const jx = shaking ? (random(`cjx${frame}-${seed}`) - 0.5) * 7 : 0;
  const s: StrokeProps = { stroke: C.ink, strokeWidth: OUTLINE, strokeLinecap: "round", strokeLinejoin: "round" };
  const bw = spec.bodyW ?? 166;
  const bx = 200 - bw / 2;
  const shL: [number, number] = [bx + 16, 352];
  const shR: [number, number] = [bx + bw - 16, 352];

  // lengan: [path kiri, path kanan, tangan kiri, tangan kanan, lengan kanan di depan kepala?, lengan kiri di depan kepala?]
  const A: Record<CastPose, [string, string, [number, number], [number, number], boolean, boolean]> = {
    idle: [`M${shL[0]} ${shL[1]} Q${shL[0] - 26} 404 ${shL[0] - 14} 448`, `M${shR[0]} ${shR[1]} Q${shR[0] + 26} 404 ${shR[0] + 14} 448`, [shL[0] - 14, 448], [shR[0] + 14, 448], false, false],
    point: [`M${shL[0]} ${shL[1]} Q${shL[0] - 26} 404 ${shL[0] - 14} 448`, `M${shR[0]} ${shR[1]} Q${shR[0] + 58} 360 ${shR[0] + 108} 326`, [shL[0] - 14, 448], [shR[0] + 108, 326], false, false],
    panic: [`M${shL[0]} ${shL[1]} Q${shL[0] - 74} 322 64 252`, `M${shR[0]} ${shR[1]} Q${shR[0] + 74} 322 336 252`, [64, 252], [336, 252], true, true],
    cheer: [`M${shL[0]} ${shL[1]} Q${shL[0] - 66} 300 ${shL[0] - 92} 176`, `M${shR[0]} ${shR[1]} Q${shR[0] + 66} 300 ${shR[0] + 92} 176`, [shL[0] - 92, 176], [shR[0] + 92, 176], true, true],
    think: [`M${shL[0]} ${shL[1]} Q${shL[0] + 10} 430 ${200 + 6} 412`, `M${shR[0]} ${shR[1]} Q${shR[0] + 44} 410 ${262} 332`, [206, 412], [262, 332], true, false],
  };
  const [aL, aR, hL, hR, rFront, lFront] = A[pose];
  const ctx: Ctx = { t, ex, pose, hR, hL, s };

  const arm = (d: string, key: string) => (
    <g key={key}>
      <path d={d} fill="none" stroke={C.ink} strokeWidth={44} strokeLinecap="round" />
      <path d={d} fill="none" stroke={spec.shirt} strokeWidth={30} strokeLinecap="round" />
    </g>
  );
  const handEl = (h: [number, number], key: string, open: boolean) =>
    open ? (
      <g key={key} transform={`translate(${h[0]} ${h[1]})`}>
        {[-40, -14, 12, 38].map((a) => (
          <rect key={a} x={-6} y={-36} width={12} height={22} rx={6} fill={spec.skin} {...s} strokeWidth={5} transform={`rotate(${a})`} />
        ))}
        <circle r={21} fill={spec.skin} {...s} />
      </g>
    ) : (
      <circle key={key} cx={h[0]} cy={h[1]} r={21} fill={spec.skin} {...s} />
    );
  const openHands = pose === "panic";

  /* ---------- wajah ---------- */
  const EY = spec.hijab ? 222 : 214;
  const eye = (cx: number, side: number) => {
    const cy = EY;
    switch (ex) {
      case "happy":
        return <path key={cx} d={`M${cx - 24} ${cy + 8} Q${cx} ${cy - 24} ${cx + 24} ${cy + 8}`} fill="none" {...s} />;
      case "sad":
        return (
          <g key={cx}>
            <ellipse cx={cx} cy={cy} rx={26} ry={30} fill={C.white} {...s} />
            <circle cx={cx - 3 * side} cy={cy + 12} r={12} fill={C.ink} />
            <circle cx={cx - 3 * side + 4} cy={cy + 8} r={4} fill={C.white} />
            <path d={`M${cx - 30} ${cy - 6} A30 34 0 0 1 ${cx + 30} ${cy - 6} L${cx + 30} ${cy - 36} L${cx - 30} ${cy - 36} Z`} fill={spec.skin} stroke="none" />
            <line x1={cx - 27} x2={cx + 27} y1={cy - 6} y2={cy - 6} {...s} />
          </g>
        );
      case "panic": {
        const px = Math.sin(t * 40 + side) * 3;
        return (
          <g key={cx}>
            <ellipse cx={cx} cy={cy} rx={30} ry={36} fill={C.white} {...s} />
            <circle cx={cx + px} cy={cy + 2} r={7} fill={C.ink} />
          </g>
        );
      }
      case "shocked":
        return (
          <g key={cx}>
            <ellipse cx={cx} cy={cy} rx={30} ry={38} fill={C.white} {...s} />
            <circle cx={cx} cy={cy} r={9} fill={C.ink} />
            <circle cx={cx + 4} cy={cy - 4} r={3} fill={C.white} />
          </g>
        );
      default: {
        const look = ex === "think" ? [10, -12] : [3 * side + 2, 4];
        const lid = blink ? 1 : spec.coolEyes && ex === "normal" ? 0.4 : 0;
        const rx = 25;
        const ry = 30;
        return (
          <g key={cx}>
            <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.white} {...s} />
            <circle cx={cx + look[0]} cy={cy + look[1] + (lid ? 6 : 0)} r={13} fill={C.ink} />
            <circle cx={cx + look[0] + 5} cy={cy + look[1] - 5 + (lid ? 6 : 0)} r={4.5} fill={C.white} />
            {lid > 0 && (
              <>
                <path
                  d={`M${cx - rx - 4} ${cy} A${rx + 4} ${ry + 4} 0 0 1 ${cx + rx + 4} ${cy} L${cx + rx + 4} ${cy - ry - 6 + (2 * ry + 12) * lid} L${cx - rx - 4} ${cy - ry - 6 + (2 * ry + 12) * lid}Z`}
                  fill={spec.skin}
                  stroke="none"
                />
                <line x1={cx - rx} x2={cx + rx} y1={cy - ry + 2 * ry * lid} y2={cy - ry + 2 * ry * lid} {...s} />
              </>
            )}
          </g>
        );
      }
    }
  };
  const brows = () => {
    const by = EY - 50;
    const w = spec.thickBrow ? 13 : 8;
    const col = spec.brow ?? C.ink;
    const p = { fill: "none", stroke: col, strokeWidth: w, strokeLinecap: "round" as const };
    switch (ex) {
      case "happy":
        return (
          <>
            <path d={`M122 ${by - 2} Q148 ${by - 16} 172 ${by - 4}`} {...p} />
            <path d={`M228 ${by - 4} Q252 ${by - 16} 278 ${by - 2}`} {...p} />
          </>
        );
      case "shocked":
        return (
          <>
            <path d={`M120 ${by - 14} Q148 ${by - 32} 174 ${by - 16}`} {...p} />
            <path d={`M226 ${by - 16} Q252 ${by - 32} 280 ${by - 14}`} {...p} />
          </>
        );
      case "panic":
      case "sad":
        return (
          <>
            <path d={`M124 ${by + 4} L172 ${by - 12}`} {...p} />
            <path d={`M228 ${by - 12} L276 ${by + 4}`} {...p} />
          </>
        );
      case "think":
        return (
          <>
            <path d={`M124 ${by} L172 ${by + 4}`} {...p} />
            <path d={`M228 ${by - 6} Q252 ${by - 26} 278 ${by - 14}`} {...p} />
          </>
        );
      default:
        return spec.coolEyes ? (
          <>
            <path d={`M122 ${by - 2} L172 ${by + 8}`} {...p} />
            <path d={`M228 ${by + 8} L278 ${by - 2}`} {...p} />
          </>
        ) : (
          <>
            <path d={`M124 ${by} Q148 ${by - 10} 172 ${by}`} {...p} />
            <path d={`M228 ${by} Q252 ${by - 10} 276 ${by}`} {...p} />
          </>
        );
    }
  };
  const mouth = () => {
    if (spec.masked) return null;
    const y = EY + 74;
    switch (ex) {
      case "happy":
        return (
          <g>
            <path d={`M162 ${y - 8} Q200 ${y + 46} 238 ${y - 8} Z`} fill="#7A1F3A" {...s} />
            <path d={`M178 ${y + 18} Q200 ${y + 8} 222 ${y + 18} Q200 ${y + 34} 178 ${y + 18}Z`} fill="#FF7A8A" />
          </g>
        );
      case "shocked":
        return <ellipse cx={200} cy={y + 8} rx={18} ry={24} fill="#7A1F3A" {...s} />;
      case "panic":
        return (
          <g>
            <path d={`M158 ${y - 4} Q200 ${y - 16} 242 ${y - 4} Q246 ${y + 38} 200 ${y + 40} Q154 ${y + 38} 158 ${y - 4} Z`} fill="#7A1F3A" {...s} />
            <path d={`M166 ${y + 2} Q200 ${y - 6} 234 ${y + 2} L232 ${y + 10} Q200 ${y + 2} 168 ${y + 10} Z`} fill={C.white} />
          </g>
        );
      case "think":
        return <path d={`M180 ${y + 10} Q200 ${y + 2} 224 ${y + 4}`} fill="none" {...s} />;
      case "sad":
        return <path d={`M178 ${y + 14} Q200 ${y - 2} 222 ${y + 14}`} fill="none" {...s} />;
      default:
        return <path d={`M174 ${y} Q200 ${y + 22} 226 ${y}`} fill="none" {...s} />;
    }
  };
  const fx = () => (
    <g>
      {ex === "panic" &&
        [0, 1].map((i) => {
          const p = (t * 1.6 + i * 0.5) % 1;
          return <path key={i} d={`M${i ? 330 : 80} ${110 + p * 60} q-14 20 0 30 q14 -10 0 -30 Z`} fill="#8FD3FF" stroke={C.ink} strokeWidth={4} opacity={1 - p * 0.6} />;
        })}
      {ex === "panic" && <path d="M150 104 L150 134 M178 98 L178 130 M206 98 L206 130 M234 104 L234 134" stroke="#6C8CFF" strokeWidth={6} strokeLinecap="round" opacity={0.7} />}
      {ex === "shocked" && (
        <g stroke={C.ink} strokeWidth={7} strokeLinecap="round">
          <path d="M50 70 L22 40 M350 70 L378 40 M200 28 L200 -8" />
        </g>
      )}
      {ex === "sad" && (
        <path d={`M${126} ${EY + 30 + ((t * 40) % 40)} q-10 16 0 24 q10 -8 0 -24 Z`} fill="#8FD3FF" stroke={C.ink} strokeWidth={4} />
      )}
      {ex === "think" &&
        [0, 1, 2].map((i) => (
          <circle key={i} cx={350 + i * 22} cy={110 - i * 26} r={8 + i * 4} fill={C.white} stroke={C.ink} strokeWidth={5} opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.9))} />
        ))}
    </g>
  );

  const head = (
    <g>
      {spec.headBack?.(ctx)}
      {spec.hijab ? (
        <ellipse cx={200} cy={224} rx={114} ry={122} fill={spec.skin} {...s} />
      ) : (
        <>
          <circle cx={62} cy={222} r={22} fill={spec.skin} {...s} />
          <circle cx={338} cy={222} r={22} fill={spec.skin} {...s} />
          <circle cx={200} cy={200} r={140} fill={spec.skin} {...s} />
        </>
      )}
      {spec.hair?.(ctx)}
      {!spec.masked && (
        <>
          <ellipse cx={120} cy={EY + 50} rx={22} ry={12} fill={C.pink} opacity={0.5} />
          <ellipse cx={280} cy={EY + 50} rx={22} ry={12} fill={C.pink} opacity={0.5} />
        </>
      )}
      {eye(148, -1)}
      {eye(252, 1)}
      {brows()}
      {!spec.masked && <path d={`M196 ${EY + 30} Q206 ${EY + 42} 194 ${EY + 48}`} fill="none" {...s} strokeWidth={5} />}
      {mouth()}
      {spec.face?.(ctx)}
      {fx()}
    </g>
  );

  return (
    <svg
      width={size * (560 / 680)}
      height={size}
      viewBox="-80 -100 560 680"
      style={{ overflow: "visible", translate: `${jx}px ${bob}px`, scale: facing === "left" ? "-1 1" : undefined, ...style }}
    >
      <ellipse cx={200} cy={550} rx={bw * 0.72} ry={16} fill="rgba(60,30,10,0.22)" />
      {spec.back?.(ctx)}
      {/* kaki */}
      <rect x={154} y={432} width={40} height={98} rx={18} fill={spec.pants} {...s} />
      <rect x={206} y={432} width={40} height={98} rx={18} fill={spec.pants} {...s} />
      <ellipse cx={170} cy={534} rx={32} ry={15} fill={spec.shoes ?? C.ink} {...s} strokeWidth={5} />
      <ellipse cx={230} cy={534} rx={32} ry={15} fill={spec.shoes ?? C.ink} {...s} strokeWidth={5} />
      {/* lengan kiri (belakang) */}
      {!lFront && arm(aL, "aL")}
      {!lFront && handEl(hL, "hL", false)}
      {/* badan */}
      <rect x={bx} y={318} width={bw} height={142} rx={56} fill={spec.shirt} {...s} />
      <path d={`M${bx + 18} 440 Q200 462 ${bx + bw - 18} 440`} fill="none" stroke={spec.shirtDark} strokeWidth={12} strokeLinecap="round" opacity={0.6} />
      {spec.torso?.(ctx)}
      {emblem && (
        <g transform={`translate(${200 + bw * 0.2} 392)`}>
          <RoleIconG role={spec.role} r={22} />
        </g>
      )}
      {!rFront && arm(aR, "aR")}
      {!rFront && handEl(hR, "hR", false)}
      {spec.shoulders?.(ctx)}
      {head}
      {lFront && arm(aL, "aL2")}
      {lFront && handEl(hL, "hL2", openHands)}
      {rFront && arm(aR, "aR2")}
      {spec.hand?.(ctx)}
      {rFront && handEl(hR, "hR2", openHands)}
    </svg>
  );
};

/* ================================================================ 1. BANG GARA — TANK
 * Badan besar, helm panci + pelindung bahu tutup panci. Biru baja. Protektif.
 */
const [TANK, TANK_D, TANK_L] = ROLE_COLOR.tank;
const potHelmet = ({ s }: Ctx) => (
  <g>
    {/* cambang */}
    <path d="M72 200 Q70 250 92 270 L96 214 Z M328 200 Q330 250 308 270 L304 214 Z" fill="#2A1A14" />
    {/* gagang panci */}
    <path d="M40 112 Q14 112 16 132 Q18 150 48 148" fill="none" stroke={C.ink} strokeWidth={20} strokeLinecap="round" />
    <path d="M40 112 Q14 112 16 132 Q18 150 48 148" fill="none" stroke="#56606E" strokeWidth={9} strokeLinecap="round" />
    <path d="M360 112 Q386 112 384 132 Q382 150 352 148" fill="none" stroke={C.ink} strokeWidth={20} strokeLinecap="round" />
    <path d="M360 112 Q386 112 384 132 Q382 150 352 148" fill="none" stroke="#56606E" strokeWidth={9} strokeLinecap="round" />
    {/* badan panci */}
    <path d="M58 156 L66 66 Q70 40 200 38 Q330 40 334 66 L342 156 Z" fill="#B7C4D3" {...s} />
    <path d="M74 120 L330 120" stroke={TANK} strokeWidth={18} />
    <path d="M74 120 L330 120" stroke={C.ink} strokeWidth={3} opacity={0.35} />
    <path d="M96 62 Q100 92 98 108" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.75} />
    <path d="M250 70 q12 8 4 20" fill="none" stroke="#8C9AAB" strokeWidth={5} strokeLinecap="round" />
    {/* bibir panci */}
    <rect x={40} y={146} width={320} height={28} rx={14} fill="#97A6B8" {...s} />
  </g>
);
const potLid = (x: number, y: number, rot: number, s: StrokeProps, key: string) => (
  <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M-62 8 Q-58 -30 0 -32 Q58 -30 62 8 Z" fill="#AEBCCC" {...s} />
    <path d="M-40 -14 Q-20 -24 4 -24" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
    <rect x={-14} y={-48} width={28} height={18} rx={7} fill={TANK_D} {...s} strokeWidth={5} />
    <rect x={-66} y={2} width={132} height={14} rx={7} fill="#8C9AAB" {...s} strokeWidth={5} />
  </g>
);
const GARA: Spec = {
  role: "tank",
  skin: SKIN.deep,
  shirt: TANK,
  shirtDark: TANK_D,
  pants: "#2E3550",
  bodyW: 216,
  thickBrow: true,
  torso: ({ s }) => (
    <g>
      {/* rompi pelindung */}
      <path d="M128 330 L272 330 L262 440 Q200 452 138 440 Z" fill={TANK_L} {...s} strokeWidth={6} />
      <path d="M150 360 H250 M146 392 H254" stroke={TANK} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {/* ikat pinggang */}
      <rect x={100} y={426} width={200} height={20} rx={8} fill="#5A3B26" {...s} strokeWidth={5} />
      <rect x={186} y={424} width={28} height={24} rx={5} fill={C.yellow} {...s} strokeWidth={4} />
    </g>
  ),
  shoulders: ({ s }) => (
    <g>
      {potLid(112, 342, -18, s, "l")}
      {potLid(288, 342, 18, s, "r")}
    </g>
  ),
  hair: potHelmet,
  face: ({ ex }) =>
    ex === "normal" || ex === "think" ? <path d="M150 312 Q200 330 250 312" fill="none" stroke="#5A3B26" strokeWidth={5} strokeDasharray="2 10" strokeLinecap="round" opacity={0.6} /> : null,
};

/* ================================================================ 2. RARA — MARKSMAN
 * Mahasiswi cepat & ceroboh, kuncir tinggi, ketapel + panah mainan di ransel. Oranye.
 */
const [MK, MK_D, MK_L] = ROLE_COLOR.marksman;
const RARA: Spec = {
  role: "marksman",
  skin: SKIN.warm,
  shirt: MK,
  shirtDark: MK_D,
  pants: "#3D5A9E",
  shoes: "#FFFFFF",
  bodyW: 158,
  back: ({ s, t }) => (
    <g>
      {/* ransel mengintip di kiri */}
      <rect x={84} y={322} width={70} height={110} rx={22} fill="#5B7BD6" {...s} />
      <rect x={90} y={380} width={46} height={34} rx={10} fill="#4766C2" {...s} strokeWidth={5} />
      {/* panah mainan (ujung karet hisap) */}
      <g transform={`rotate(${-24 + 2 * Math.sin(t * 3)} 112 330)`}>
        <line x1={112} y1={340} x2={112} y2={196} stroke={C.ink} strokeWidth={14} strokeLinecap="round" />
        <line x1={112} y1={340} x2={112} y2={196} stroke={C.yellow} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={112} cy={190} rx={16} ry={9} fill="#FF4F8B" {...s} strokeWidth={5} />
      </g>
      {/* ketapel mainan */}
      <g transform={`rotate(-38 122 330)`}>
        <path d="M122 336 L122 262 M122 270 L100 222 M122 270 L144 222" fill="none" stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
        <path d="M122 336 L122 262 M122 270 L100 222 M122 270 L144 222" fill="none" stroke="#B9783E" strokeWidth={8} strokeLinecap="round" />
        <path d="M100 224 Q122 250 144 224" fill="none" stroke={MK} strokeWidth={5} />
      </g>
    </g>
  ),
  headBack: ({ s, t }) => {
    const sw = 8 * Math.sin(t * 4.2);
    return (
      <g>
        {/* kuncir tinggi */}
        <path d={`M290 96 Q${370 + sw} 70 ${392 + sw} 150 Q${400 + sw} 220 ${362 + sw * 1.4} 262 Q${360 + sw} 200 ${326} 150 Z`} fill="#3A2318" {...s} />
        <path d={`M318 92 Q${360 + sw} 96 ${372 + sw} 150`} fill="none" stroke="#6B4330" strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  },
  hair: ({ s }) => (
    <g>
      <path d="M62 196 Q56 56 200 54 Q344 56 338 196 Q322 140 288 124 Q262 156 214 150 Q228 130 220 116 Q190 152 132 150 Q144 132 140 118 Q90 140 62 196 Z" fill="#3A2318" {...s} />
      <path d="M118 84 Q160 66 206 66" fill="none" stroke="#6B4330" strokeWidth={8} strokeLinecap="round" />
      {/* ikat rambut oranye */}
      <circle cx={304} cy={98} r={18} fill={MK} {...s} strokeWidth={5} />
    </g>
  ),
  torso: ({ s }) => (
    <g>
      {/* tali ransel + kaus dalam */}
      <path d="M176 322 L200 352 L224 322" fill={MK_L} {...s} strokeWidth={5} />
      <path d="M144 328 Q140 380 150 444" fill="none" stroke="#4766C2" strokeWidth={16} strokeLinecap="round" />
      <path d="M144 328 Q140 380 150 444" fill="none" stroke={C.ink} strokeWidth={3} opacity={0.4} />
      <path d="M200 354 L200 452" stroke={MK_D} strokeWidth={6} strokeLinecap="round" />
    </g>
  ),
};

/* ================================================================ 3. NAYLA — MAGE
 * Berhijab, kacamata bulat, tongkat sihir = sendok kayu bercahaya. Ungu. Paling sering kasih tips.
 */
const [MG, MG_D, MG_L] = ROLE_COLOR.mage;
const SPOON_ANGLE: Record<CastPose, number> = { idle: 18, point: 62, panic: -16, cheer: 14, think: 26 };
const NAYLA: Spec = {
  role: "mage",
  skin: SKIN.light,
  shirt: "#A884F2",
  shirtDark: MG_D,
  pants: "#4A3778",
  hijab: MG,
  hijabDark: MG_D,
  headBack: ({ s }) => <path d="M52 214 Q46 52 200 46 Q354 52 348 214 Q354 344 292 378 L108 378 Q46 344 52 214 Z" fill={MG} {...s} />,
  hair: ({ s }) => (
    <g>
      <path d="M86 196 Q90 94 200 88 Q310 94 314 196 Q290 136 200 134 Q110 136 86 196 Z" fill={MG} {...s} />
      <path d="M120 118 Q160 98 200 98" fill="none" stroke={MG_L} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      {/* bros bintang kecil */}
      <path transform="translate(300 328) scale(0.9)" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill={C.yellow} {...s} strokeWidth={4} />
    </g>
  ),
  face: ({ s }) => (
      <g fill="none" {...s} strokeWidth={6}>
        <circle cx={148} cy={222} r={38} stroke="#3B2470" />
        <circle cx={252} cy={222} r={38} stroke="#3B2470" />
        <path d="M186 218 Q200 210 214 218" stroke="#3B2470" />
        <path d="M126 196 l10 -8" stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
        <path d="M230 196 l10 -8" stroke="#FFFFFF" strokeWidth={5} opacity={0.8} />
      </g>
    ),
  torso: ({ s }) => (
    <g>
      {/* tunik: kerah & kancing */}
      <path d="M140 322 Q200 372 260 322" fill={MG_L} {...s} strokeWidth={5} />
      <path d="M200 360 L200 452" stroke={MG_D} strokeWidth={5} />
      <circle cx={200} cy={386} r={5} fill={C.ink} />
      <circle cx={200} cy={414} r={5} fill={C.ink} />
    </g>
  ),
  hand: ({ hR, pose, t, s }) => {
    const a = SPOON_ANGLE[pose];
    const glow = 0.55 + 0.25 * Math.sin(t * 5);
    return (
      <g transform={`translate(${hR[0]} ${hR[1]}) rotate(${a})`}>
        <circle cx={0} cy={-150} r={62} fill="url(#naylaGlow)" opacity={glow} />
        <defs>
          <radialGradient id="naylaGlow">
            <stop offset="0" stopColor="#FFF6C9" stopOpacity={1} />
            <stop offset="0.45" stopColor={MG_L} stopOpacity={0.8} />
            <stop offset="1" stopColor={MG} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={-9} y={-132} width={18} height={150} rx={9} fill="#C68A4E" {...s} strokeWidth={6} />
        <path d="M-4 -120 L-4 6" stroke="#E2AE74" strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={0} cy={-156} rx={28} ry={36} fill="#C68A4E" {...s} strokeWidth={6} />
        <ellipse cx={-2} cy={-152} rx={16} ry={23} fill="#FFE9A8" />
        {[0, 1, 2].map((i) => {
          const p = (t * 0.9 + i / 3) % 1;
          const ang = i * 2.1 + t;
          return (
            <path
              key={i}
              transform={`translate(${Math.cos(ang) * 46} ${-156 + Math.sin(ang) * 40 - p * 20}) scale(${0.5 + 0.6 * Math.sin(p * Math.PI)})`}
              d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
              fill="#FFF6C9"
              stroke={C.ink}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    );
  },
};

/* ================================================================ 4. BIMO — ASSASSIN
 * Hoodie hijau tua (tudung naik) + masker kain, sok keren, suka nekat jalan pintas.
 */
const [AS, AS_D, AS_L] = ROLE_COLOR.assassin;
const BIMO: Spec = {
  role: "assassin",
  skin: SKIN.tan,
  shirt: AS,
  shirtDark: AS_D,
  pants: "#22222E",
  shoes: "#E8E8EE",
  bodyW: 164,
  coolEyes: true,
  masked: true,
  headBack: ({ s }) => (
    <g>
      {/* tudung hoodie */}
      <path d="M30 236 Q20 44 200 32 Q380 44 370 236 Q372 330 318 360 L82 360 Q28 330 30 236 Z" fill={AS} {...s} />
      <path d="M96 70 Q140 48 196 46" fill="none" stroke={AS_L} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    </g>
  ),
  hair: ({ s }) => (
    <g>
      {/* bibir tudung menutup tepi kepala + poni */}
      <path d="M60 200 Q62 60 200 58 Q338 60 340 200" fill="none" stroke={AS_D} strokeWidth={30} strokeLinecap="round" />
      <path d="M86 170 Q98 92 200 82 Q302 92 314 170 L292 150 L278 176 L252 140 L230 168 L206 134 L180 166 L158 136 L136 168 L118 146 Z" fill="#1E1428" {...s} />
    </g>
  ),
  face: ({ s, ex }) => {
    // masker kain; bentuk sedikit berubah sesuai ekspresi
    const open = ex === "shocked" || ex === "panic";
    const smile = ex === "happy" || ex === "normal";
    return (
      <g>
        <path d="M82 250 Q60 236 58 222 M318 250 Q340 236 342 222" fill="none" stroke="#E8E8EE" strokeWidth={6} strokeLinecap="round" />
        <path d="M84 246 Q200 228 316 246 Q310 330 200 342 Q90 330 84 246 Z" fill="#2B3A33" {...s} />
        <path d="M104 272 Q200 258 296 272 M110 300 Q200 288 290 300" fill="none" stroke="#3E5248" strokeWidth={6} strokeLinecap="round" />
        {open && <ellipse cx={200} cy={300} rx={16} ry={20} fill="#22302A" stroke="#4E6658" strokeWidth={4} />}
        {smile && <path d="M172 298 Q200 312 230 294" fill="none" stroke="#5E7B6C" strokeWidth={6} strokeLinecap="round" />}
        {ex === "sad" && <path d="M178 306 Q200 292 222 306" fill="none" stroke="#5E7B6C" strokeWidth={6} strokeLinecap="round" />}
        {/* motif belati kecil di masker */}
        <path d="M270 262 l6 14 l-6 10 l-6 -10 Z" fill={AS_L} opacity={0.7} />
      </g>
    );
  },
  torso: ({ s }) => (
    <g>
      {/* kantong kanguru + tali hoodie */}
      <path d="M150 400 Q200 392 250 400 L258 446 Q200 456 142 446 Z" fill={AS_D} {...s} strokeWidth={5} />
      <path d="M180 330 L176 378 M220 330 L224 378" stroke="#E8E8EE" strokeWidth={6} strokeLinecap="round" />
      <circle cx={176} cy={382} r={6} fill="#E8E8EE" {...s} strokeWidth={3} />
      <circle cx={224} cy={382} r={6} fill="#E8E8EE" {...s} strokeWidth={3} />
    </g>
  ),
};

/* ================================================================ 5. MBAK SASA — SUPPORT / HEALER
 * Perawat puskesmas, kalem, tas P3K bercahaya. Pink. (Plus putih-pink generik, bukan lambang palang merah.)
 */
const [SP, SP_D, SP_L] = ROLE_COLOR.support;
const SASA: Spec = {
  role: "support",
  skin: SKIN.warm,
  shirt: SP,
  shirtDark: SP_D,
  pants: "#F7C4D8",
  shoes: "#FFFFFF",
  bodyW: 160,
  brow: "#3A2318",
  headBack: ({ s }) => <path d="M58 200 Q50 330 108 348 L292 348 Q350 330 342 200 Z" fill="#2B1A14" {...s} />,
  hair: ({ s }) => (
    <g>
      <path d="M62 210 Q52 60 200 56 Q348 60 338 210 Q330 150 300 128 Q250 150 196 130 Q150 152 100 130 Q72 150 62 210 Z" fill="#2B1A14" {...s} />
      <path d="M120 92 Q160 74 210 74" fill="none" stroke="#5A3A2C" strokeWidth={8} strokeLinecap="round" />
      {/* topi perawat */}
      <path d="M126 80 L136 26 Q200 10 264 26 L274 80 Q200 64 126 80 Z" fill="#FFFFFF" {...s} />
      <path d="M134 66 Q200 52 266 66" fill="none" stroke={SP} strokeWidth={8} />
      <path d="M192 26 H208 V36 H218 V50 H208 V60 H192 V50 H182 V36 H192 Z" fill={SP} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
    </g>
  ),
  torso: ({ s, t }) => {
    const g = 0.5 + 0.3 * Math.sin(t * 3.4);
    return (
      <g>
        {/* kerah V seragam + saku pena */}
        <path d="M166 322 L200 362 L234 322" fill={SP_L} {...s} strokeWidth={5} />
        <rect x={150} y={378} width={30} height={26} rx={5} fill={SP_D} {...s} strokeWidth={4} />
        <path d="M158 378 L158 362" stroke="#4FA8FF" strokeWidth={6} strokeLinecap="round" />
        {/* tali tas selempang */}
        <path d="M236 328 Q190 380 132 432" fill="none" stroke={C.ink} strokeWidth={16} strokeLinecap="round" />
        <path d="M236 328 Q190 380 132 432" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
        {/* tas P3K bercahaya */}
        <circle cx={124} cy={440} r={70} fill="url(#sasaGlow)" opacity={g} />
        <defs>
          <radialGradient id="sasaGlow">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
            <stop offset="0.5" stopColor={SP_L} stopOpacity={0.8} />
            <stop offset="1" stopColor={SP} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={88} y={414} width={76} height={58} rx={12} fill="#FFFFFF" {...s} />
        <rect x={110} y={406} width={32} height={12} rx={5} fill={SP_D} {...s} strokeWidth={4} />
        <path d="M120 428 H132 V437 H141 V449 H132 V458 H120 V449 H111 V437 H120 Z" fill={SP} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  },
};

/* ---------------------------------------------------------------- EKSPOR */
export const Gara: React.FC<CastProps> = (p) => <Chibi spec={GARA} {...p} />;
export const Rara: React.FC<CastProps> = (p) => <Chibi spec={RARA} {...p} />;
export const Nayla: React.FC<CastProps> = (p) => <Chibi spec={NAYLA} {...p} />;
export const Bimo: React.FC<CastProps> = (p) => <Chibi spec={BIMO} {...p} />;
export const Sasa: React.FC<CastProps> = (p) => <Chibi spec={SASA} {...p} />;

export type CastName = "gara" | "rara" | "nayla" | "bimo" | "sasa";
export const CAST: Record<CastName, { C: React.FC<CastProps>; name: string; role: Role; tag: string }> = {
  gara: { C: Gara, name: "BANG GARA", role: "tank", tag: "Pasang badan duluan" },
  rara: { C: Rara, name: "RARA", role: "marksman", tag: "Cepat, tapi ceroboh" },
  nayla: { C: Nayla, name: "NAYLA", role: "mage", tag: "Tukang kasih tips" },
  bimo: { C: Bimo, name: "BIMO", role: "assassin", tag: "Hobi jalan pintas" },
  sasa: { C: Sasa, name: "MBAK SASA", role: "support", tag: "Perawat, kalem" },
};

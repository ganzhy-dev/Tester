import React, { useId } from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { C, OUTLINE } from "./brand";
import type { CastExpression, CastPose, CastProps } from "./Cast";
import { SiHalus } from "./Characters";
import { Role, RoleIconG } from "./GameUI";
import { mix, PAL25, PaletteId, Tone, tone } from "./palette25";

/* ================================================================ PEMERAN "KOS TIGA LAJUR" — VERSI 2.5D
 * Proporsi blocky ala avatar game (kepala kotak membulat, badan & tungkai balok, sendi siku sederhana),
 * shading 3 nada per permukaan (depan / sisi gelap / atas highlight), rim light tipis, bayangan jatuh lonjong.
 * ORISINAL: tidak meniru hero, avatar, logo, aset, atau UI game mana pun. Ikon peran generik (GameUI).
 * Versi flat (Cast.tsx) tetap ada; props sama + opsional `palette`.
 *
 * Kerangka (viewBox -80 -100 560 680): kepala balok x72–328 y74–302 · badan y316–450 · kaki s.d. y538 · bayangan y552.
 * Arah ekstrusi: ke kanan-atas (terlihat sisi kanan + permukaan atas), cahaya dari kiri-atas.
 */

export type Cast25Props = CastProps & { palette?: PaletteId };

type Expr = "normal" | "happy" | "shocked" | "panic" | "think" | "sad";
const EXPR_ALIAS: Record<CastExpression, Expr> = {
  normal: "normal", happy: "happy", shocked: "shocked", panic: "panic", think: "think", sad: "sad",
  senang: "happy", kaget: "shocked", panik: "panic", mikir: "think", sedih: "sad",
};
const INK = C.ink;
const SKIN = { warm: "#E0A673", tan: "#C98B5E", deep: "#A8693F", light: "#EDBF92" };
type P2 = [number, number];
type S = { stroke: string; strokeWidth: number; strokeLinecap: "round"; strokeLinejoin: "round" };

/* ---------------------------------------------------------------- BALOK 2.5D */
const Block: React.FC<{
  x: number; y: number; w: number; h: number; r?: number; d?: number; tone: Tone;
  sw?: number; rim?: string | false; shine?: boolean; children?: React.ReactNode;
}> = ({ x, y, w, h, r = 18, d = 16, tone: [front, side, top], sw = OUTLINE, rim, shine = true, children }) => {
  const id = "b" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const dx = d;
  const dy = d * 0.62;
  const steps = d > 0 ? [0, 1, 2, 3, 4, 5, 6].map((k) => k / 6) : [0];
  const P: P2 = [x + w - r * 0.3, y + r * 0.3];
  return (
    <g>
      {d > 0 && (
        <>
          <defs>
            <clipPath id={id}>
              {steps.map((k) => <rect key={k} x={x + dx * k} y={y - dy * k} width={w} height={h} rx={r} />)}
            </clipPath>
          </defs>
          {steps.map((k) => (
            <rect key={k} x={x + dx * k} y={y - dy * k} width={w} height={h} rx={r} fill="none" stroke={INK} strokeWidth={sw * 1.7} strokeLinejoin="round" />
          ))}
          <g clipPath={`url(#${id})`}>
            <rect x={x - 10} y={y - dy - 10} width={w + dx + 20} height={h + dy + 20} fill={top} />
            <path d={`M${P[0]} ${P[1]} L${P[0] + dx * 4} ${P[1] - dy * 4} L${x + w + dx * 4} ${y + h + 40} L${x + w - r} ${y + h + 40} Z`} fill={side} />
          </g>
          <path d={`M${P[0]} ${P[1]} L${P[0] + dx} ${P[1] - dy}`} stroke={INK} strokeWidth={sw * 0.55} strokeLinecap="round" opacity={0.55} />
        </>
      )}
      <rect x={x} y={y} width={w} height={h} rx={r} fill={front} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      {shine && <rect x={x + sw / 2} y={y + sw / 2} width={w - sw} height={h - sw} rx={Math.max(0, r - sw / 2)} fill="url(#c25shade)" />}
      {rim && <path d={`M${x + sw * 1.1} ${y + Math.min(r, h / 3)} L${x + sw * 1.1} ${y + h - Math.min(r, h / 3)}`} stroke={rim} strokeWidth={sw * 0.6} strokeLinecap="round" opacity={0.85} />}
      {children}
    </g>
  );
};

/* ---------------------------------------------------------------- SPEC */
type Ctx = { t: number; ex: Expr; pose: CastPose; hR: P2; hL: P2; s: S; rim: string; neon: string; main: string; pal: PaletteId };
type Spec25 = {
  role: Role;
  skin: string;
  /** warna baju; null = pakai warna peran palet */
  shirt?: string;
  pants: string;
  shoes?: string;
  bodyW?: number;
  coolEyes?: boolean;
  masked?: boolean;
  hijab?: boolean;
  thickBrow?: boolean;
  /** bulu mata di sudut luar (Rara, Sasa, Nayla) */
  lashes?: boolean;
  brow?: string;
  back?: (c: Ctx) => React.ReactNode;
  torso?: (c: Ctx) => React.ReactNode;
  shoulders?: (c: Ctx) => React.ReactNode;
  headBack?: (c: Ctx) => React.ReactNode;
  hair?: (c: Ctx) => React.ReactNode;
  face?: (c: Ctx) => React.ReactNode;
  hand?: (c: Ctx) => React.ReactNode;
};

/* ---------------------------------------------------------------- KERANGKA BLOCKY */
const Blocky: React.FC<Cast25Props & { spec: Spec25 }> = ({ spec, size = 560, expression = "normal", pose = "idle", facing = "right", emblem = true, seed = 0, style, palette = "A" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const P = PAL25[palette];
  const ex = EXPR_ALIAS[expression];
  const t = frame / fps + seed * 1.37;
  const bob = Math.sin(t * Math.PI * (ex === "panic" ? 4 : 1.6)) * (ex === "panic" ? 4 : 5);
  const blink = (t + 1.8 + seed * 0.7) % 3.6 < 0.12;
  const shaking = ex === "panic" || pose === "panic";
  const jx = shaking ? (random(`c25jx${frame}-${seed}`) - 0.5) * 7 : 0;
  const s: S = { stroke: INK, strokeWidth: OUTLINE, strokeLinecap: "round", strokeLinejoin: "round" };
  const { main, neon } = P.role[spec.role];
  const rim = palette === "B" ? neon : P.rim;
  const shirtT = tone(spec.shirt ?? main);
  const skinT = tone(spec.skin, 0.22, 0.3);
  const pantsT = tone(spec.pants, 0.32, 0.3);
  const shoesT = tone(spec.shoes ?? "#2A2238", 0.3, 0.4);
  const bw = spec.bodyW ?? 168;
  const bx = 200 - bw / 2;
  const shL: P2 = [bx + 18, 342];
  const shR: P2 = [bx + bw - 18, 342];

  // [siku kiri, tangan kiri, siku kanan, tangan kanan, kiri di depan kepala?, kanan di depan kepala?]
  const A: Record<CastPose, [P2, P2, P2, P2, boolean, boolean]> = {
    idle: [[shL[0] - 22, 398], [shL[0] - 16, 452], [shR[0] + 22, 398], [shR[0] + 16, 452], false, false],
    point: [[shL[0] - 22, 398], [shL[0] - 16, 452], [shR[0] + 56, 332], [shR[0] + 112, 300], false, false],
    panic: [[shL[0] - 56, 316], [46, 236], [shR[0] + 56, 316], [354, 236], true, true],
    cheer: [[shL[0] - 58, 290], [shL[0] - 78, 176], [shR[0] + 58, 290], [shR[0] + 78, 176], true, true],
    think: [[shL[0] + 4, 430], [206, 414], [shR[0] + 46, 404], [262, 326], false, true],
  };
  const [eL, hL, eR, hR, lFront, rFront] = A[pose];
  const ctx: Ctx = { t, ex, pose, hR, hL, s, rim, neon, main, pal: palette };

  const arm = (sh: P2, el: P2, hd: P2, key: string) => {
    const d = `M${sh[0]} ${sh[1]} L${el[0]} ${el[1]} L${hd[0]} ${hd[1]}`;
    return (
      <g key={key}>
        <path d={d} fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} transform="translate(5 -3)" fill="none" stroke={shirtT[1]} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} fill="none" stroke={shirtT[0]} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} transform="translate(-6 -3)" fill="none" stroke={shirtT[2]} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        {/* sendi siku */}
        <rect x={el[0] - 13} y={el[1] - 13} width={26} height={26} rx={8} fill={shirtT[1]} stroke={INK} strokeWidth={4} />
      </g>
    );
  };
  const hand = (h: P2, key: string, open: boolean) => (
    <g key={key}>
      {open &&
        [-42, -14, 14, 42].map((a) => (
          <rect key={a} x={h[0] - 7} y={h[1] - 44} width={14} height={24} rx={5} fill={skinT[0]} {...s} strokeWidth={5} transform={`rotate(${a} ${h[0]} ${h[1]})`} />
        ))}
      <Block x={h[0] - 21} y={h[1] - 21} w={42} h={42} r={12} d={8} tone={skinT} sw={6} />
    </g>
  );

  /* ---------- wajah (mata kotak membulat ala avatar) ---------- */
  const EY = spec.hijab ? 214 : 196;
  const skinF = skinT[0];
  const eye = (cx: number, side: number) => {
    const cy = EY;
    switch (ex) {
      case "happy":
        return <path key={cx} d={`M${cx - 24} ${cy + 10} Q${cx} ${cy - 26} ${cx + 24} ${cy + 10}`} fill="none" {...s} strokeWidth={9} />;
      case "sad":
        return (
          <g key={cx}>
            <rect x={cx - 24} y={cy - 26} width={48} height={56} rx={18} fill={C.white} {...s} />
            <rect x={cx - 11 - 3 * side} y={cy + 2} width={22} height={24} rx={9} fill={INK} />
            <rect x={cx - 6 - 3 * side} y={cy + 5} width={7} height={7} rx={2} fill={C.white} />
            <path d={`M${cx - 30} ${cy - 30} L${cx + 30} ${cy - 30} L${cx + 30} ${cy - 2} L${cx - 30} ${cy - 2} Z`} fill={skinF} />
            <line x1={cx - 26} x2={cx + 26} y1={cy - 2} y2={cy - 2} {...s} />
          </g>
        );
      case "panic": {
        const px = Math.sin(t * 40 + side) * 3;
        return (
          <g key={cx}>
            <rect x={cx - 28} y={cy - 34} width={56} height={68} rx={22} fill={C.white} {...s} />
            <rect x={cx - 6 + px} y={cy - 5} width={12} height={12} rx={4} fill={INK} />
          </g>
        );
      }
      case "shocked":
        return (
          <g key={cx}>
            <rect x={cx - 28} y={cy - 36} width={56} height={72} rx={24} fill={C.white} {...s} />
            <rect x={cx - 9} y={cy - 9} width={18} height={18} rx={6} fill={INK} />
            <rect x={cx + 2} y={cy - 7} width={5} height={5} rx={1.5} fill={C.white} />
          </g>
        );
      default: {
        const look = ex === "think" ? [9, -12] : [3 * side + 2, 4];
        const lid = blink ? 1 : spec.coolEyes && ex === "normal" ? 0.42 : 0;
        const ry = 28;
        return (
          <g key={cx}>
            <rect x={cx - 24} y={cy - ry} width={48} height={ry * 2} rx={18} fill={C.white} {...s} />
            <rect x={cx - 12 + look[0]} y={cy - 14 + look[1]} width={24} height={30} rx={10} fill={INK} />
            <rect x={cx - 3 + look[0]} y={cy - 10 + look[1]} width={8} height={8} rx={2.5} fill={C.white} />
            {spec.lashes && !lid && <path d={`M${cx + 20 * side} ${cy - ry + 6} l${12 * side} -10 M${cx + 24 * side} ${cy - ry + 16} l${14 * side} -4`} {...s} strokeWidth={6} />}
            {lid > 0 && (
              <>
                <rect x={cx - 28} y={cy - ry - 6} width={56} height={(2 * ry + 6) * lid + 2} fill={skinF} />
                <line x1={cx - 24} x2={cx + 24} y1={cy - ry - 4 + (2 * ry + 6) * lid} y2={cy - ry - 4 + (2 * ry + 6) * lid} {...s} />
              </>
            )}
          </g>
        );
      }
    }
  };
  const brows = () => {
    const by = EY - 46;
    const w = spec.thickBrow ? 15 : 10;
    const p = { fill: "none", stroke: spec.brow ?? INK, strokeWidth: w, strokeLinecap: "round" as const };
    const pair = (l: string, r: string) => (
      <>
        <path d={l} {...p} />
        <path d={r} {...p} />
      </>
    );
    switch (ex) {
      case "happy":
        return pair(`M126 ${by - 4} L170 ${by - 12}`, `M230 ${by - 12} L274 ${by - 4}`);
      case "shocked":
        return pair(`M124 ${by - 18} L172 ${by - 26}`, `M228 ${by - 26} L276 ${by - 18}`);
      case "panic":
      case "sad":
        return pair(`M128 ${by + 2} L172 ${by - 14}`, `M228 ${by - 14} L272 ${by + 2}`);
      case "think":
        return pair(`M126 ${by} L172 ${by + 4}`, `M228 ${by - 10} L274 ${by - 22}`);
      default:
        return spec.coolEyes ? pair(`M124 ${by - 2} L172 ${by + 8}`, `M228 ${by + 8} L276 ${by - 2}`) : pair(`M126 ${by} L172 ${by - 4}`, `M228 ${by - 4} L274 ${by}`);
    }
  };
  const mouth = () => {
    if (spec.masked) return null;
    const y = EY + 66;
    switch (ex) {
      case "happy":
        return (
          <g>
            <path d={`M164 ${y - 8} L236 ${y - 8} Q234 ${y + 36} 200 ${y + 38} Q166 ${y + 36} 164 ${y - 8} Z`} fill="#7A1F3A" {...s} />
            <path d={`M180 ${y + 20} Q200 ${y + 10} 220 ${y + 20} Q200 ${y + 32} 180 ${y + 20}Z`} fill="#FF7A8A" />
            <rect x={172} y={y - 6} width={56} height={9} rx={3} fill={C.white} />
          </g>
        );
      case "shocked":
        return <rect x={182} y={y - 12} width={36} height={44} rx={16} fill="#7A1F3A" {...s} />;
      case "panic":
        return (
          <g>
            <rect x={160} y={y - 10} width={80} height={46} rx={18} fill="#7A1F3A" {...s} />
            <rect x={168} y={y - 4} width={64} height={10} rx={3} fill={C.white} />
          </g>
        );
      case "think":
        return <path d={`M180 ${y + 8} L222 ${y + 2}`} fill="none" {...s} />;
      case "sad":
        return <path d={`M178 ${y + 14} Q200 ${y - 2} 222 ${y + 14}`} fill="none" {...s} />;
      default:
        return <path d={`M174 ${y} Q200 ${y + 20} 226 ${y}`} fill="none" {...s} />;
    }
  };
  const fx = () => (
    <g>
      {ex === "panic" &&
        [0, 1].map((i) => {
          const p = (t * 1.6 + i * 0.5) % 1;
          return <path key={i} d={`M${i ? 336 : 70} ${100 + p * 60} q-14 20 0 30 q14 -10 0 -30 Z`} fill="#8FD3FF" stroke={INK} strokeWidth={4} opacity={1 - p * 0.6} />;
        })}
      {ex === "shocked" && (
        <g stroke={INK} strokeWidth={8} strokeLinecap="round">
          <path d="M44 60 L16 30 M366 50 L394 20 M210 10 L210 -26" />
        </g>
      )}
      {ex === "sad" && <path d={`M${130} ${EY + 32 + ((t * 40) % 40)} q-10 16 0 24 q10 -8 0 -24 Z`} fill="#8FD3FF" stroke={INK} strokeWidth={4} />}
      {ex === "think" &&
        [0, 1, 2].map((i) => (
          <rect key={i} x={356 + i * 24 - (8 + i * 4)} y={96 - i * 28 - (8 + i * 4)} width={(8 + i * 4) * 2} height={(8 + i * 4) * 2} rx={6 + i * 2} fill={C.white} stroke={INK} strokeWidth={5} opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i * 0.9))} />
        ))}
    </g>
  );

  const head = (
    <g>
      {spec.headBack?.(ctx)}
      {spec.hijab ? (
        <rect x={98} y={118} width={204} height={196} rx={72} fill={skinF} {...s} />
      ) : (
        <Block x={72} y={74} w={256} h={228} r={66} d={24} tone={skinT} rim={rim} />
      )}
      {spec.hijab && <rect x={102} y={122} width={196} height={188} rx={68} fill="url(#c25shade)" />}
      {spec.hair?.(ctx)}
      {!spec.masked && (
        <>
          <rect x={98} y={EY + 40} width={40} height={18} rx={9} fill={C.pink} opacity={0.5} />
          <rect x={262} y={EY + 40} width={40} height={18} rx={9} fill={C.pink} opacity={0.5} />
        </>
      )}
      {eye(150, -1)}
      {eye(250, 1)}
      {brows()}
      {!spec.masked && <path d={`M196 ${EY + 30} L206 ${EY + 44} L194 ${EY + 46}`} fill="none" {...s} strokeWidth={5} />}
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
      <defs>
        <linearGradient id="c25shade" x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.3} />
          <stop offset="0.42" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="1" stopColor={INK} stopOpacity={0.2} />
        </linearGradient>
      </defs>
      {/* bayangan jatuh lonjong (cahaya kiri-atas -> bayangan ke kanan) */}
      <ellipse cx={214} cy={552} rx={bw * 0.78} ry={20} fill={P.shadow} />
      <ellipse cx={208} cy={550} rx={bw * 0.5} ry={12} fill={P.shadow} />
      {spec.back?.(ctx)}
      {/* kaki balok */}
      <Block x={150} y={436} w={46} h={90} r={12} d={10} tone={pantsT} sw={6} />
      <Block x={204} y={436} w={46} h={90} r={12} d={10} tone={pantsT} sw={6} />
      <Block x={140} y={510} w={62} h={28} r={10} d={10} tone={shoesT} sw={6} />
      <Block x={198} y={510} w={62} h={28} r={10} d={10} tone={shoesT} sw={6} />
      {!lFront && arm(shL, eL, hL, "aL")}
      {!lFront && hand(hL, "hL", false)}
      {/* badan balok */}
      <Block x={bx} y={316} w={bw} h={134} r={30} d={18} tone={shirtT} rim={rim} />
      {spec.torso?.(ctx)}
      {emblem && (
        <g transform={`translate(${200 + bw * 0.22} 392)`}>
          <RoleIconG role={spec.role} r={21} />
        </g>
      )}
      {!rFront && arm(shR, eR, hR, "aR")}
      {!rFront && hand(hR, "hR", false)}
      {spec.shoulders?.(ctx)}
      {head}
      {lFront && arm(shL, eL, hL, "aL2")}
      {lFront && hand(hL, "hL2", shaking)}
      {rFront && arm(shR, eR, hR, "aR2")}
      {spec.hand?.(ctx)}
      {rFront && hand(hR, "hR2", shaking)}
    </svg>
  );
};

/* ================================================================ 1. BANG GARA — TANK (helm panci + bantalan tutup panci) */
const METAL = tone("#B9C6D6", 0.3, 0.45);
const potLid = (x: number, y: number, rot: number, key: string) => (
  <g key={key} transform={`translate(${x} ${y}) rotate(${rot})`}>
    <Block x={-60} y={-22} w={120} h={34} r={16} d={12} tone={METAL} sw={6} />
    <Block x={-14} y={-40} w={28} h={18} r={6} d={6} tone={tone("#56606E")} sw={5} />
  </g>
);
const GARA: Spec25 = {
  role: "tank",
  skin: SKIN.deep,
  pants: "#2E3550",
  bodyW: 220,
  thickBrow: true,
  torso: ({ s, main }) => (
    <g>
      <path d="M130 330 L270 330 L262 432 Q200 442 138 432 Z" fill={mix(main, "#FFFFFF", 0.55)} {...s} strokeWidth={6} />
      <path d="M150 358 H250 M146 388 H254" stroke={main} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
      <Block x={98} y={424} w={204} h={22} r={8} d={6} tone={tone("#5A3B26")} sw={5} />
      <rect x={186} y={421} width={28} height={28} rx={5} fill={C.yellow} {...s} strokeWidth={4} />
    </g>
  ),
  shoulders: () => (
    <g>
      {potLid(104, 340, -14, "l")}
      {potLid(296, 340, 14, "r")}
    </g>
  ),
  hair: ({ main }) => (
    <g>
      {/* cambang */}
      <rect x={80} y={150} width={16} height={86} rx={6} fill="#2A1A14" />
      <rect x={304} y={150} width={16} height={86} rx={6} fill="#2A1A14" />
      {/* gagang panci */}
      {[["M52 92 Q16 92 16 116 Q16 140 52 138", "l"], ["M366 92 Q398 92 398 116 Q398 140 366 138", "r"]].map(([d, k]) => (
        <g key={k}>
          <path d={d} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d={d} fill="none" stroke="#56606E" strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
      <Block x={58} y={34} w={284} h={96} r={24} d={24} tone={METAL} rim="#FFFFFF" />
      <rect x={61} y={84} width={278} height={18} fill={main} />
      <rect x={61} y={84} width={278} height={18} fill="none" stroke={INK} strokeWidth={3} opacity={0.4} />
      <path d="M96 46 L96 76" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.8} />
      <Block x={42} y={122} w={316} h={32} r={14} d={12} tone={tone("#9AA9BB", 0.3, 0.45)} sw={6} />
    </g>
  ),
  face: ({ ex }) =>
    ex === "normal" || ex === "think" ? <path d="M152 300 Q200 316 248 300" fill="none" stroke="#5A3B26" strokeWidth={5} strokeDasharray="2 10" strokeLinecap="round" opacity={0.6} /> : null,
};

/* ================================================================ 2. RARA — MARKSMAN (kuncir tinggi, ketapel + panah mainan, ransel) */
const HAIR_R = tone("#3A2318", 0.3, 0.25);
const RARA: Spec25 = {
  role: "marksman",
  skin: SKIN.warm,
  pants: "#3D5A9E",
  lashes: true,
  shoes: "#FFFFFF",
  bodyW: 160,
  back: ({ s, t, main }) => (
    <g>
      <g transform={`rotate(${-24 + 2 * Math.sin(t * 3)} 112 330)`}>
        <line x1={112} y1={340} x2={112} y2={196} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <line x1={112} y1={340} x2={112} y2={196} stroke={C.yellow} strokeWidth={7} strokeLinecap="round" />
        <rect x={94} y={178} width={36} height={22} rx={8} fill="#FF4F8B" {...s} strokeWidth={5} />
      </g>
      <g transform="rotate(-38 122 330)">
        <path d="M122 336 L122 266 L100 222 M122 266 L144 222" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M122 336 L122 266 L100 222 M122 266 L144 222" fill="none" stroke="#B9783E" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M100 224 Q122 250 144 224" fill="none" stroke={main} strokeWidth={5} />
      </g>
      <Block x={78} y={326} w={70} h={108} r={18} d={14} tone={tone("#5B7BD6")} sw={6} />
      <rect x={86} y={382} width={50} height={34} rx={10} fill="#4766C2" {...s} strokeWidth={5} />
    </g>
  ),
  headBack: ({ t }) => {
    const sw = 6 * Math.sin(t * 4.2);
    return (
      <g transform={`rotate(${-8 + sw} 330 70)`}>
        <Block x={330} y={40} w={78} h={92} r={30} d={12} tone={HAIR_R} sw={6} />
        <Block x={350} y={124} w={64} h={96} r={28} d={12} tone={HAIR_R} sw={6} />
        <Block x={366} y={212} w={46} h={60} r={22} d={10} tone={HAIR_R} sw={6} />
      </g>
    );
  },
  hair: ({ s, main }) => (
    <g>
      <Block x={62} y={54} w={276} h={74} r={32} d={22} tone={HAIR_R} />
      {/* poni blocky */}
      <path d="M68 116 L332 116 L332 150 L294 136 L280 160 L244 132 L222 156 L200 130 L172 156 L150 132 L128 158 L104 134 L68 160 Z" fill={HAIR_R[0]} {...s} />
      <rect x={66} y={120} width={28} height={118} rx={12} fill={HAIR_R[0]} {...s} strokeWidth={6} />
      <rect x={304} y={120} width={28} height={110} rx={12} fill={HAIR_R[0]} {...s} strokeWidth={6} />
      <path d="M96 70 L170 64" stroke={HAIR_R[2]} strokeWidth={8} strokeLinecap="round" />
      <Block x={312} y={52} w={38} h={34} r={10} d={8} tone={tone(main)} sw={5} />
      <rect x={110} y={112} width={44} height={14} rx={6} fill={C.yellow} {...s} strokeWidth={4} />
    </g>
  ),
  torso: ({ s, main }) => (
    <g>
      <path d="M176 320 L200 350 L224 320" fill={mix(main, "#FFFFFF", 0.55)} {...s} strokeWidth={5} />
      <path d="M140 326 L148 444" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M140 326 L148 444" fill="none" stroke="#4766C2" strokeWidth={13} strokeLinecap="round" />
      <path d="M200 352 L200 446" stroke={mix(main, INK, 0.3)} strokeWidth={6} strokeLinecap="round" />
    </g>
  ),
};

/* ================================================================ 3. NAYLA — MAGE (hijab, kacamata, sendok kayu sihir) */
const SPOON_ANGLE: Record<CastPose, number> = { idle: 18, point: 62, panic: -16, cheer: 14, think: 26 };
const NAYLA: Spec25 = {
  role: "mage",
  skin: SKIN.light,
  shirt: undefined,
  lashes: true,
  pants: "#4A3778",
  hijab: true,
  headBack: ({ main, rim }) => <Block x={50} y={50} w={300} h={320} r={104} d={24} tone={tone(main)} rim={rim} />,
  hair: ({ s, main }) => (
    <g>
      <path d="M96 196 Q96 104 200 100 Q304 104 304 196 Q290 144 200 142 Q110 144 96 196 Z" fill={main} {...s} />
      <path d="M126 120 Q160 106 196 106" fill="none" stroke={mix(main, "#FFFFFF", 0.5)} strokeWidth={8} strokeLinecap="round" />
      <path transform="translate(300 336) scale(0.9)" d="M0 -14 L4 -4 L14 -4 L6 3 L9 13 L0 7 L-9 13 L-6 3 L-14 -4 L-4 -4 Z" fill={C.yellow} {...s} strokeWidth={4} />
    </g>
  ),
  face: ({ s }) => (
    <g fill="none" {...s} strokeWidth={7}>
      <rect x={108} y={182} width={84} height={70} rx={22} stroke="#3B2470" />
      <rect x={208} y={182} width={84} height={70} rx={22} stroke="#3B2470" />
      <path d="M192 210 L208 210" stroke="#3B2470" />
      <path d="M120 198 l12 -8" stroke="#FFFFFF" strokeWidth={5} opacity={0.85} />
      <path d="M220 198 l12 -8" stroke="#FFFFFF" strokeWidth={5} opacity={0.85} />
    </g>
  ),
  torso: ({ s, main }) => (
    <g>
      <path d="M200 376 L200 446" stroke={mix(main, INK, 0.35)} strokeWidth={5} />
      <rect x={194} y={392} width={12} height={12} rx={3} fill={INK} />
      <rect x={194} y={420} width={12} height={12} rx={3} fill={INK} />
      <path d="M104 446 L296 446" stroke={mix(main, INK, 0.3)} strokeWidth={8} opacity={0.5} />
      {void s}
    </g>
  ),
  hand: ({ hR, pose, t, s, main, neon }) => {
    const a = SPOON_ANGLE[pose];
    const glow = 0.6 + 0.25 * Math.sin(t * 5);
    return (
      <g transform={`translate(${hR[0]} ${hR[1]}) rotate(${a})`}>
        <defs>
          <radialGradient id="nayla25Glow">
            <stop offset="0" stopColor="#FFF6C9" stopOpacity={1} />
            <stop offset="0.45" stopColor={neon} stopOpacity={0.8} />
            <stop offset="1" stopColor={main} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={0} cy={-150} r={70} fill="url(#nayla25Glow)" opacity={glow} />
        <Block x={-10} y={-130} w={20} h={148} r={8} d={6} tone={tone("#C68A4E")} sw={6} />
        <ellipse cx={0} cy={-156} rx={30} ry={38} fill="#C68A4E" {...s} strokeWidth={6} />
        <ellipse cx={4} cy={-158} rx={30} ry={38} fill="#9C6634" opacity={0.0} />
        <ellipse cx={-3} cy={-152} rx={17} ry={24} fill="#FFE9A8" />
        <ellipse cx={-10} cy={-164} rx={6} ry={9} fill="#FFFFFF" opacity={0.9} />
        {[0, 1, 2].map((i) => {
          const p = (t * 0.9 + i / 3) % 1;
          const ang = i * 2.1 + t;
          return (
            <path
              key={i}
              transform={`translate(${Math.cos(ang) * 50} ${-156 + Math.sin(ang) * 42 - p * 20}) scale(${0.5 + 0.6 * Math.sin(p * Math.PI)})`}
              d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z"
              fill="#FFF6C9"
              stroke={INK}
              strokeWidth={2.5}
            />
          );
        })}
      </g>
    );
  },
};

/* ================================================================ 4. BIMO — ASSASSIN (hoodie bertudung + masker kain) */
const BIMO: Spec25 = {
  role: "assassin",
  skin: SKIN.tan,
  pants: "#22222E",
  shoes: "#E8E8EE",
  bodyW: 166,
  coolEyes: true,
  masked: true,
  headBack: ({ main, rim }) => <Block x={44} y={40} w={312} h={300} r={100} d={26} tone={tone(main)} rim={rim} />,
  hair: ({ s, main }) => (
    <g>
      <path d="M66 210 Q66 62 200 60 Q334 62 334 210" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" />
      <path d="M66 210 Q66 62 200 60 Q334 62 334 210" fill="none" stroke={mix(main, INK, 0.3)} strokeWidth={28} strokeLinecap="round" />
      <path d="M84 150 L84 96 L316 96 L316 150 L292 128 L276 156 L250 124 L230 152 L206 120 L182 152 L160 124 L136 154 L112 126 Z" fill="#1E1428" {...s} />
    </g>
  ),
  face: ({ s, ex, neon }) => {
    const open = ex === "shocked" || ex === "panic";
    const smile = ex === "happy" || ex === "normal";
    return (
      <g>
        <path d="M84 254 L58 226 M316 254 L342 226" fill="none" stroke="#E8E8EE" strokeWidth={6} strokeLinecap="round" />
        <rect x={82} y={238} width={236} height={88} rx={32} fill="#2B3A33" {...s} />
        <rect x={88} y={244} width={224} height={24} rx={12} fill="#3E5248" opacity={0.7} />
        <path d="M110 300 L290 300" stroke="#3E5248" strokeWidth={6} strokeLinecap="round" />
        {open && <rect x={184} y={272} width={32} height={36} rx={12} fill="#22302A" stroke="#4E6658" strokeWidth={4} />}
        {smile && <path d="M172 286 Q200 298 230 282" fill="none" stroke="#5E7B6C" strokeWidth={6} strokeLinecap="round" />}
        {ex === "sad" && <path d="M178 294 Q200 280 222 294" fill="none" stroke="#5E7B6C" strokeWidth={6} strokeLinecap="round" />}
        <path d="M276 254 l7 14 l-7 10 l-7 -10 Z" fill={neon} opacity={0.85} />
      </g>
    );
  },
  torso: ({ s, main }) => (
    <g>
      <Block x={146} y={398} w={108} h={46} r={12} d={6} tone={tone(mix(main, INK, 0.25))} sw={5} shine={false} />
      <path d="M180 330 L176 378 M220 330 L224 378" stroke="#E8E8EE" strokeWidth={6} strokeLinecap="round" />
      <rect x={170} y={376} width={12} height={12} rx={3} fill="#E8E8EE" {...s} strokeWidth={3} />
      <rect x={218} y={376} width={12} height={12} rx={3} fill="#E8E8EE" {...s} strokeWidth={3} />
    </g>
  ),
};

/* ================================================================ 5. MBAK SASA — SUPPORT (topi perawat + tas P3K bercahaya; plus generik, bukan palang merah) */
const HAIR_S = tone("#2B1A14", 0.3, 0.25);
const SASA: Spec25 = {
  role: "support",
  skin: SKIN.warm,
  pants: "#F7C4D8",
  lashes: true,
  shoes: "#FFFFFF",
  bodyW: 160,
  brow: "#3A2318",
  headBack: () => <Block x={56} y={150} w={288} h={200} r={60} d={20} tone={HAIR_S} />,
  hair: ({ s, main }) => (
    <g>
      <Block x={62} y={56} w={276} h={72} r={32} d={22} tone={HAIR_S} />
      <path d="M68 120 L200 120 Q150 150 112 186 L68 214 Z" fill={HAIR_S[0]} {...s} />
      <path d="M200 120 L332 120 L332 214 Q300 160 200 120 Z" fill={HAIR_S[0]} {...s} />
      <path d="M100 72 L180 66" stroke={HAIR_S[2]} strokeWidth={8} strokeLinecap="round" />
      {/* topi perawat balok */}
      <Block x={128} y={8} w={144} h={52} r={12} d={14} tone={tone("#FFFFFF", 0.14, 0)} sw={6} />
      <rect x={131} y={42} width={138} height={10} fill={main} />
      <path d="M192 16 H208 V24 H216 V40 H208 V48 H192 V40 H184 V24 H192 Z" fill={main} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    </g>
  ),
  torso: ({ s, t, main, neon }) => {
    const g = 0.55 + 0.3 * Math.sin(t * 3.4);
    return (
      <g>
        <path d="M168 318 L200 358 L232 318" fill={mix(main, "#FFFFFF", 0.55)} {...s} strokeWidth={5} />
        <rect x={148} y={374} width={30} height={26} rx={5} fill={mix(main, INK, 0.25)} {...s} strokeWidth={4} />
        <path d="M156 374 L156 358" stroke="#4FA8FF" strokeWidth={6} strokeLinecap="round" />
        <path d="M236 326 L132 432" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
        <path d="M236 326 L132 432" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
        <defs>
          <radialGradient id="sasa25Glow">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
            <stop offset="0.5" stopColor={neon} stopOpacity={0.8} />
            <stop offset="1" stopColor={main} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={124} cy={440} r={76} fill="url(#sasa25Glow)" opacity={g} />
        <Block x={84} y={414} w={80} h={58} r={12} d={12} tone={tone("#FFFFFF", 0.16, 0)} sw={6} />
        <rect x={108} y={404} width={34} height={12} rx={4} fill={mix(main, INK, 0.25)} {...s} strokeWidth={4} />
        <path d="M118 426 H130 V435 H139 V447 H130 V456 H118 V447 H109 V435 H118 Z" fill={main} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
    );
  },
};

/* ---------------------------------------------------------------- EKSPOR */
export const Gara25: React.FC<Cast25Props> = (p) => <Blocky spec={GARA} {...p} />;
export const Rara25: React.FC<Cast25Props> = (p) => <Blocky spec={RARA} {...p} />;
export const Nayla25: React.FC<Cast25Props> = (p) => <Blocky spec={NAYLA} {...p} />;
export const Bimo25: React.FC<Cast25Props> = (p) => <Blocky spec={BIMO} {...p} />;
export const Sasa25: React.FC<Cast25Props> = (p) => <Blocky spec={SASA} {...p} />;

/** Si Halus bervolume (gradasi + highlight + rim). Props sama dengan SiHalus; mode creep tetap. */
export const SiHalus25: React.FC<React.ComponentProps<typeof SiHalus> & { palette?: PaletteId }> = ({ palette = "A", ...p }) => (
  <SiHalus {...p} volume={{ rim: palette === "B" ? "#C8FF3D" : "#FFFFFF" }} />
);

export type Cast25Name = "gara" | "rara" | "nayla" | "bimo" | "sasa";
export const CAST25: Record<Cast25Name, { C: React.FC<Cast25Props>; name: string; role: Role }> = {
  gara: { C: Gara25, name: "BANG GARA", role: "tank" },
  rara: { C: Rara25, name: "RARA", role: "marksman" },
  nayla: { C: Nayla25, name: "NAYLA", role: "mage" },
  bimo: { C: Bimo25, name: "BIMO", role: "assassin" },
  sasa: { C: Sasa25, name: "MBAK SASA", role: "support" },
};

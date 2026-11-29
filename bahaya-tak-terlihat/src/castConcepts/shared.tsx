import "../brand";
import React from "react";
import { AbsoluteFill } from "remotion";
import { BODY, C, HEAD } from "../brand";
import { SiHalus } from "../Characters";

/* ================================================================ KONSEP TOKOH PENGGANTI (Kos Tiga Lajur)
 * Aturan: maks 3 warna per tokoh (1 dominan + 1 aksen + kulit), outline ink tebal, mata besar,
 * tanpa detail kecil, bentuk dasar geometris, palet hangat tanpa neon.
 * Semua gambar tokoh memakai viewBox 0 0 300 420, tanah di y=400.
 */

export const INK = C.ink;
export const SKIN = C.skin;
/** Palet hangat per tokoh: [dominan, aksen, kulit] */
export const PAL = {
  gara: { main: "#D2553F", acc: "#9AA6AE" }, // merah bata + panci abu
  rara: { main: "#F2A33A", acc: "#5A3626" }, // kuning amber + rambut cokelat
  nayla: { main: "#8E4E9B", acc: "#F2C14E" }, // plum + kacamata emas
  bimo: { main: "#2F7D6D", acc: "#E9773E" }, // hijau teal tua + syal jingga
  sasa: { main: "#EE7B8E", acc: "#FFFFFF" }, // merah muda koral + topi putih
} as const;
export type MemberId = keyof typeof PAL;

export const S = { stroke: INK, strokeWidth: 9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Mata besar ekspresif. lid = warna kelopak (tatapan licik), look = geser pupil. */
export const Eyes: React.FC<{ x: number; y: number; gap: number; r: number; lid?: string; look?: number }> = ({ x, y, gap, r, lid, look = 0 }) => (
  <g>
    {[-1, 1].map((sd) => {
      const cx = x + sd * gap;
      const id = `lid-${Math.round(cx)}-${Math.round(y)}-${r}`;
      return (
        <g key={sd}>
          <defs>
            <clipPath id={id}>
              <ellipse cx={cx} cy={y} rx={r * 0.82} ry={r} />
            </clipPath>
          </defs>
          <ellipse cx={cx} cy={y} rx={r * 0.82} ry={r} fill="#FFFFFF" />
          <g clipPath={`url(#${id})`}>
            <circle cx={cx + look * r * 0.25} cy={y + r * 0.18} r={r * 0.52} fill={INK} />
            <circle cx={cx + look * r * 0.25 - r * 0.18} cy={y - r * 0.05} r={r * 0.2} fill="#FFFFFF" />
            {lid && <rect x={cx - r} y={y - r - 2} width={r * 2} height={r * 0.95} fill={lid} />}
            {lid && <line x1={cx - r} y1={y - r * 0.05 + (sd < 0 ? -r * 0.12 : r * 0.12) * -1} x2={cx + r} y2={y - r * 0.05 + (sd < 0 ? r * 0.12 : -r * 0.12) * -1} stroke={INK} strokeWidth={7} />}
          </g>
          <ellipse cx={cx} cy={y} rx={r * 0.82} ry={r} fill="none" stroke={INK} strokeWidth={7} />
        </g>
      );
    })}
  </g>
);

export const Smile: React.FC<{ x: number; y: number; w: number; open?: boolean }> = ({ x, y, w, open }) =>
  open ? (
    <path d={`M${x - w} ${y} Q${x} ${y + w * 1.25} ${x + w} ${y} Z`} fill={INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  ) : (
    <path d={`M${x - w} ${y} Q${x} ${y + w * 0.8} ${x + w} ${y}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
  );

export const Cheeks: React.FC<{ x: number; y: number; gap: number; color: string }> = ({ x, y, gap, color }) => (
  <g opacity={0.55}>
    <ellipse cx={x - gap} cy={y} rx={14} ry={9} fill={color} />
    <ellipse cx={x + gap} cy={y} rx={14} ry={9} fill={color} />
  </g>
);

export const Hand: React.FC<{ x: number; y: number; r?: number; fill?: string }> = ({ x, y, r = 19, fill = SKIN }) => <circle cx={x} cy={y} r={r} fill={fill} {...S} strokeWidth={8} />;
export const Foot: React.FC<{ x: number; y?: number; w?: number }> = ({ x, y = 394, w = 30 }) => <ellipse cx={x} cy={y} rx={w} ry={13} fill={INK} />;
/** Tanda plus (topi perawat) */
export const Cross: React.FC<{ x: number; y: number; s: number; color: string }> = ({ x, y, s, color }) => (
  <path d={`M${x - s * 0.33} ${y - s} h${s * 0.66} v${s * 0.67} h${s * 0.67} v${s * 0.66} h${-s * 0.67} v${s * 0.67} h${-s * 0.66} v${-s * 0.67} h${-s * 0.67} v${-s * 0.66} h${s * 0.67} Z`} fill={color} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

export type Member = { id: MemberId; name: string; role: string; icon: string; art: React.ReactNode };

const ROLE_LABEL: Record<MemberId, string> = { gara: "TANK", rara: "MARKSMAN", nayla: "MAGE", bimo: "ASSASSIN", sasa: "SUPPORT" };
const NAME: Record<MemberId, string> = { gara: "BANG GARA", rara: "RARA", nayla: "NAYLA", bimo: "BIMO", sasa: "MBAK SASA" };
export const member = (id: MemberId, icon: string, art: React.ReactNode): Member => ({ id, name: NAME[id], role: ROLE_LABEL[id], icon, art });

const BG = "#FFE7D1";
const BG2 = "#FFD9BC";
const COLS = [190, 540, 890];
const ROWS = [385, 1020];
const SW = 330;
const SH = 462;

const Slot: React.FC<{ x: number; y: number; n: number; sil: boolean; color: string; name: string; role: string; icon: string; children: React.ReactNode }> = ({ x, y, n, sil, color, name, role, icon, children }) => (
  <div style={{ position: "absolute", left: x - SW / 2, top: y, width: SW, height: SH + 150 }}>
    {/* bayangan lantai di luar filter siluet */}
    <div style={{ position: "absolute", left: SW / 2 - 110, top: SH - 26, width: 220, height: 34, borderRadius: "50%", background: "rgba(140,70,40,0.16)" }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: SW, height: SH, filter: sil ? "brightness(0)" : undefined }}>{children}</div>
    {sil ? (
      <div style={{ position: "absolute", top: SH + 18, left: SW / 2 - 40, width: 80, height: 80, borderRadius: 40, background: "#FFF6EC", border: `7px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 50, color: INK }}>
        {n}
      </div>
    ) : (
      <div style={{ position: "absolute", top: SH + 10, width: SW, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ background: color, border: `7px solid ${INK}`, borderRadius: 999, padding: "4px 26px 0", fontFamily: HEAD, fontSize: 46, color: color === "#FFFFFF" ? INK : "#FFF8EF", WebkitTextStroke: color === "#FFFFFF" ? undefined : `2px ${INK}`, boxShadow: `0 7px 0 ${INK}` }}>{name}</div>
        <div style={{ marginTop: 14, fontFamily: BODY, fontWeight: 800, fontSize: 30, color: INK, lineHeight: 1 }}>{role}</div>
        <div style={{ marginTop: 4, fontFamily: BODY, fontWeight: 700, fontSize: 24, color: "#8A5A44", lineHeight: 1.1, textAlign: "center" }}>{icon}</div>
      </div>
    )}
  </div>
);

const Swatch: React.FC<{ colors: string[] }> = ({ colors }) => (
  <div style={{ display: "flex", gap: 6 }}>
    {colors.map((c, i) => (
      <div key={i} style={{ width: 38, height: 38, borderRadius: 10, background: c, border: `5px solid ${INK}` }} />
    ))}
  </div>
);

export type PalOverride = Partial<Record<MemberId, { main: string; acc: string; skin?: string }>>;

export const ConceptLineup: React.FC<{ code: string; title: string; tagline: string; members: Member[]; silhouette?: boolean; pal?: PalOverride }> = ({ code, title, tagline, members, silhouette = false, pal = {} }) => {
  const P = (id: MemberId) => ({ ...PAL[id], skin: SKIN, ...pal[id] });
  // baris 1 = tank, marksman, mage; baris 2 = assassin, support, Si Halus
  const slots: { m: Member | null; x: number; y: number }[] = [...members, null].map((m, i) => ({ m, x: COLS[i % 3], y: ROWS[Math.floor(i / 3)] }));
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 42%, ${BG} 0%, ${BG} 55%, ${BG2} 100%)` }}>
      <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center" }}>
        <div style={{ display: "inline-block", background: INK, color: "#FFE7D1", fontFamily: BODY, fontWeight: 800, fontSize: 30, padding: "6px 22px 2px", borderRadius: 12, letterSpacing: 2 }}>
          KOS TIGA LAJUR · KONSEP {code}{silhouette ? " · UJI SILUET" : ""}
        </div>
        <div style={{ fontFamily: HEAD, fontSize: 104, color: "#FFF8EF", WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke", lineHeight: 1.05, marginTop: 14, textShadow: `0 8px 0 ${INK}` }}>{title}</div>
        <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: "#7A4A36", marginTop: 6 }}>{silhouette ? "Bisa tebak siapa saja hanya dari bayangannya?" : tagline}</div>
      </div>
      {slots.map((s, i) =>
        s.m ? (
          <Slot key={i} x={s.x} y={s.y} n={i + 1} sil={silhouette} color={P(s.m.id).main} name={s.m.name} role={s.m.role} icon={s.m.icon}>
            <svg width={SW} height={SH} viewBox="-8 -10 316 462" style={{ overflow: "visible" }}>
              {s.m.art}
            </svg>
          </Slot>
        ) : (
          <Slot key={i} x={s.x} y={s.y} n={i + 1} sil={silhouette} color="#B9A6FF" name="SI HALUS" role="BAHAYA TAK TERLIHAT" icon="tetap seperti sekarang">
            <div style={{ position: "absolute", left: 20, top: 40 }}>
              <SiHalus size={350} variant="co2" mood="grin" />
            </div>
          </Slot>
        ),
      )}
      {!silhouette && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1648, display: "flex", justifyContent: "space-between", alignItems: "center", background: "#FFF6EC", border: `7px solid ${INK}`, borderRadius: 28, padding: "20px 26px" }}>
          {members.map((m) => (
            <div key={m.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <Swatch colors={[P(m.id).main, P(m.id).acc, P(m.id).skin]} />
              <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 22, color: INK }}>{m.name.replace("BANG ", "").replace("MBAK ", "")}</div>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

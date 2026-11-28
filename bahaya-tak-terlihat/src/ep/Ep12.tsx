import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, HEAD, OUTLINE, clamp, easeInOut } from "../brand";
import { SiHalus, Worker } from "../Characters";
import { Episode, warpOldToNew } from "../Episode";
import { Pop, Scanner, Sticker } from "../Kit";
import { Scene } from "./Ep1";
import { words } from "./ep12.words";
import { warp } from "./ep12.warp";

/**
 * EP12 "Perundungan" — versi PEDULI: tanda kecil, cara minta tolong, cara jadi saksi yang aman, nomor bantuan.
 * Semua waktu = detik isi utama (data/ep12_words.json, tanpa warp). Tema HANGAT (biru-ungu lembut + kuning hangat), teks gelap.
 * ETIKA: kasus Jawa Timur hanya lewat lilin + hati + "Turut berduka" (tanpa nama/kota/tanggal/foto/berita).
 * Tidak ada gambar kekerasan / pelaku; tanda dirundung digambarkan simbolis (murung, ikon tidur/makan, plester, tas, dompet kosong).
 * endStart = jeda sesudah "…bukan salahmu." (108.39) sebelum "Follow" (108.94); revealAt = "jadi" (111.64).
 */
export const EP12 = { endStart: 108.62, revealAt: 111.64 };

const ACCENT = "#6F7FD9"; // biru-ungu lembut
const LAV = "#C9C4F2";
const SOFT = "#EEF0FC";
const DEEP = "#3B4784"; // teks sekunder indigo tua
const WARM = "#FFD86B"; // kuning hangat
const CREAM = "#FFF6DD";
const CORAL = "#EC7464";
const MINT = "#4FB477";
const GREY = "#D9D4CC";
const SH = { stroke: C.ink, strokeWidth: OUTLINE, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const KID = { shirt: "#FFFFFF", pants: "#2F3F6E" } as const; // seragam generik, tanpa logo
const ADULT = { shirt: "#F2A65A", pants: "#4A3B5C", hijab: "#8C6BB1" } as const;

const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

const pop = (t: number, at: number, fps: number, damping = 13, stiffness = 190) =>
  spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping, stiffness } });

/* ----------------------------------------------------------- label & bingkai */

const Tag: React.FC<{ children: React.ReactNode; bg?: string; size?: number; rot?: number }> = ({ children, bg = C.cream, size = 40, rot = -2 }) => (
  <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: size, color: C.ink, background: bg, padding: "8px 22px 10px", borderRadius: 20, border: `6px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, rotate: `${rot}deg`, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 12 }}>{children}</div>
);

/** Pop yang otomatis di tengah layar */
const CPop: React.FC<{ at: number; y: number; out?: number; children: React.ReactNode }> = ({ at, y, out, children }) => (
  <Pop at={at} out={out} x={0} y={y} style={{ width: 1080, display: "flex", justifyContent: "center" }}>
    {children}
  </Pop>
);

const Source: React.FC<{ children: React.ReactNode; y?: number }> = ({ children, y = 1120 }) => (
  <div style={{ position: "absolute", left: 40, right: 40, top: y, display: "flex", justifyContent: "center" }}>
    <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 28, color: DEEP, background: "rgba(248,248,255,0.94)", padding: "2px 18px 4px", borderRadius: 14 }}>{children}</div>
  </div>
);

/** Kartu putih bergaris tebal untuk ilustrasi */
const Panel: React.FC<{ y: number; h: number; at: number; out?: number; bg?: string; x?: number; w?: number; children?: React.ReactNode }> = ({ y, h, at, out, bg = "#FBFBFF", x = 60, w = 960, children }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < at - 0.05 || (out !== undefined && t > out + 0.3)) return null;
  const s = pop(t, at, fps, 14, 170);
  const o = out !== undefined ? interpolate(t, [out, out + 0.25], [1, 0], clamp) : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        boxSizing: "border-box",
        borderRadius: 40,
        overflow: "hidden",
        background: bg,
        border: `7px solid ${C.ink}`,
        boxShadow: `0 10px 0 ${C.ink}`,
        scale: String(interpolate(s, [0, 1], [0.85, 1]) * (1 - 0.1 * (1 - o))),
        opacity: interpolate(s, [0, 0.4], [0, 1], clamp) * o,
      }}
    >
      {children}
    </div>
  );
};

/** Muncul memantul di posisi absolut */
const At: React.FC<{ at: number; x: number; y: number; out?: number; children: React.ReactNode; from?: number }> = ({ at, x, y, out, children, from = 0.3 }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < at - 0.05 || (out !== undefined && t > out + 0.3)) return null;
  const s = pop(t, at, fps, 11, 200);
  const o = out !== undefined ? interpolate(t, [out, out + 0.25], [1, 0], clamp) : 1;
  return <div style={{ position: "absolute", left: x, top: y, scale: String(interpolate(s, [0, 1], [from, 1])), opacity: interpolate(s, [0, 0.3], [0, 1], clamp) * o }}>{children}</div>;
};

/** Lencana centang hijau */
const Check: React.FC<{ size?: number; bg?: string }> = ({ size = 60, bg = MINT }) => (
  <svg width={size} height={size} viewBox="0 0 60 60" style={{ display: "block", flex: "none" }}>
    <circle cx={30} cy={30} r={26} fill={bg} stroke={C.ink} strokeWidth={5} />
    <path d="M17 31 L26 40 L43 21" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Tanda silang lembut */
const Cross: React.FC<{ size?: number }> = ({ size = 80 }) => (
  <svg width={size} height={size} viewBox="0 0 80 80" style={{ display: "block", flex: "none" }}>
    <circle cx={40} cy={40} r={34} fill={CORAL} stroke={C.ink} strokeWidth={6} />
    <path d="M26 26 L54 54 M54 26 L26 54" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" />
  </svg>
);

const PopMark: React.FC<{ at: number; x: number; y: number; kind: "ok" | "no"; size?: number }> = ({ at, x, y, kind, size = 90 }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < at - 0.02) return null;
  const s = pop(t, at, fps, 9, 230);
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: String(interpolate(s, [0, 1], [2.2, 1])), opacity: interpolate(s, [0, 0.25], [0, 1], clamp), rotate: `${interpolate(s, [0, 1], [-25, 0])}deg` }}>
      {kind === "ok" ? <Check size={size} /> : <Cross size={size} />}
    </div>
  );
};

/** Kilau bintang kecil */
const Glint: React.FC<{ x: number; y: number; s?: number; at?: number; ph?: number }> = ({ x, y, s = 1, at = 0, ph = 0 }) => {
  const t = useT();
  if (t < at) return null;
  const k = 0.55 + 0.45 * Math.sin((t - at) * 5 + ph);
  const grow = interpolate(t, [at, at + 0.3], [0, 1], clamp);
  return (
    <svg width={70 * s} height={70 * s} viewBox="-35 -35 70 70" style={{ position: "absolute", left: x - 35 * s, top: y - 35 * s, scale: String(k * grow), rotate: `${(t - at) * 30}deg`, overflow: "visible" }}>
      <path d="M0 -32 Q5 -5 32 0 Q5 5 0 32 Q-5 5 -32 0 Q-5 -5 0 -32 Z" fill="#FFF3A0" stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
    </svg>
  );
};

const NumDot: React.FC<{ n: number | string; size?: number; bg?: string }> = ({ n, size = 58, bg = ACCENT }) => (
  <div style={{ flex: "none", width: size, height: size, boxSizing: "border-box", borderRadius: "50%", background: bg, border: `5px solid ${C.ink}`, display: "grid", placeItems: "center", fontFamily: HEAD, fontSize: size * 0.58, color: C.white, WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke fill", lineHeight: 1 }}>{n}</div>
);

/* ----------------------------------------------------------- latar */

/** Ruang sekolah generik yang lembut (tanpa nama/logo): dinding lavender, jendela, lantai */
const Room: React.FC<{ children?: React.ReactNode; dim?: number; glow?: number; wall?: string }> = ({ children, dim = 0, glow = 0, wall = "#EFEEFB" }) => (
  <div style={{ position: "absolute", left: 40, right: 40, top: 300, height: 880, borderRadius: 60, overflow: "hidden", border: `${OUTLINE}px solid ${C.ink}`, background: wall }}>
    {[0, 1, 2, 3].map((r) => (
      <div key={r} style={{ position: "absolute", left: 0, right: 0, top: 60 + r * 90, height: 2, background: "#DCD9F0" }} />
    ))}
    <div style={{ position: "absolute", left: 640, top: 70, width: 260, height: 200, borderRadius: 18, background: "#DDEBFA", border: `6px solid ${C.ink}` }}>
      <div style={{ position: "absolute", left: 124, top: 0, bottom: 0, width: 6, background: C.ink }} />
      <div style={{ position: "absolute", top: 94, left: 0, right: 0, height: 6, background: C.ink }} />
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 190, background: "#D8C3A8", borderTop: `${OUTLINE}px solid ${C.ink}` }} />
    {children}
    {glow > 0 && <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 45%, rgba(255,214,120,0.62), rgba(255,196,96,0) 72%)", opacity: glow }} />}
    {dim > 0 && <div style={{ position: "absolute", inset: 0, background: "#2E3150", opacity: dim }} />}
  </div>
);

/** Latar cahaya keemasan untuk bagian haru */
const Golden: React.FC<{ children?: React.ReactNode; k?: number; calm?: boolean }> = ({ children, k = 1, calm = false }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, height: 880, borderRadius: 60, overflow: "hidden", border: `${OUTLINE}px solid ${C.ink}`, background: calm ? "linear-gradient(180deg, #F1EEFF 0%, #FFF0D2 70%, #FFE3AE 100%)" : "linear-gradient(180deg, #FFF2CF 0%, #FFE6B0 60%, #FCD995 100%)" }}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} style={{ position: "absolute", left: 460, top: 380, width: 80, height: 900, transformOrigin: "40px 0px", rotate: `${i * 45 + t * 5}deg`, background: "linear-gradient(180deg, rgba(255,255,255,0.55), rgba(255,255,255,0))", opacity: 0.5 * k }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 42%, rgba(255,236,170,0.9), rgba(255,214,120,0) 70%)", opacity: k }} />
      {children}
    </div>
  );
};

/* ----------------------------------------------------------- ikon & gambar */

const Heart: React.FC<{ size?: number; fill?: string }> = ({ size = 300, fill = "#FF8FA3" }) => (
  <svg width={size} height={size * 0.9} viewBox="0 0 200 180" style={{ overflow: "visible", display: "block" }}>
    <path d="M100 170 C20 110 0 70 20 38 Q44 4 80 18 Q94 24 100 40 Q106 24 120 18 Q156 4 180 38 C200 70 180 110 100 170 Z" fill={fill} stroke={C.ink} strokeWidth={9} strokeLinejoin="round" />
    <path d="M46 46 Q56 30 74 30" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
  </svg>
);

const FloatHearts: React.FC<{ at: number; fill?: string; until?: number }> = ({ at, fill = WARM, until }) => {
  const t = useT();
  if (t < at || (until !== undefined && t > until + 0.3)) return null;
  return (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const p = ((t - at) * 0.3 + i / 6) % 1;
        return (
          <div key={i} style={{ position: "absolute", left: 90 + i * 160 + Math.sin(t * 1.3 + i) * 30, top: 1040 - p * 620, opacity: Math.sin(p * Math.PI) * 0.8 * interpolate(t, [at, at + 0.5], [0, 1], clamp) }}>
            <Heart size={40 + (i % 3) * 14} fill={i % 2 ? fill : "#FFB3C2"} />
          </div>
        );
      })}
    </>
  );
};

/** Lilin dengan nyala bergoyang lembut */
const Candle: React.FC<{ w?: number; ph?: number; lit?: number }> = ({ w = 180, ph = 0, lit = 1 }) => {
  const t = useT();
  const sy = 1 + 0.08 * Math.sin(t * 9 + ph) * lit;
  const sx = 1 - 0.05 * Math.sin(t * 7 + ph);
  return (
    <svg width={w} height={w * (330 / 180)} viewBox="0 0 180 330" style={{ overflow: "visible", display: "block" }}>
      <circle cx={90} cy={78} r={80} fill="#FFE7A0" opacity={0.35 * lit} />
      <circle cx={90} cy={80} r={50} fill="#FFF1C4" opacity={0.55 * lit} />
      <g transform={`translate(90 112) scale(${sx * lit} ${sy * lit}) translate(-90 -112)`}>
        <path d="M90 26 Q124 78 104 106 Q90 120 76 106 Q56 78 90 26 Z" fill="#FFB547" stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
        <path d="M90 60 Q104 86 96 102 Q90 108 84 102 Q76 86 90 60 Z" fill="#FFF3B0" />
      </g>
      <path d="M90 110 L90 128" stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
      <rect x={46} y={126} width={88} height={170} rx={14} fill="#FFFBF2" {...SH} />
      <path d="M58 130 Q58 162 66 166 Q74 162 72 130" fill="#FFFFFF" stroke={C.ink} strokeWidth={4} />
      <path d="M118 136 L118 250" stroke="#EDE3CF" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={90} cy={300} rx={78} ry={20} fill={LAV} {...SH} strokeWidth={6} />
    </svg>
  );
};

/** Dua telapak menangkup (tanpa wajah) */
const Palm: React.FC<{ w?: number; flip?: boolean; rot?: number; skin?: string }> = ({ w = 90, flip = false, rot = 0, skin = "#C98B5E" }) => (
  <svg width={w} height={w} viewBox="0 0 100 100" style={{ display: "block", flex: "none", scale: flip ? "-1 1" : undefined, rotate: `${rot}deg`, overflow: "visible" }}>
    <path d="M28 92 Q14 70 16 52 L18 36 Q20 28 27 30 Q32 32 32 40 L32 22 Q32 14 39 14 Q46 14 46 22 L46 14 Q46 6 53 6 Q60 6 60 14 L60 20 Q60 12 67 12 Q74 12 74 20 L74 50 L80 40 Q86 32 92 38 Q96 44 90 54 L74 82 Q66 94 52 94 Z" fill={skin} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

/** Ikon orang sederhana (tanpa wajah) */
const PersonIcon: React.FC<{ w?: number; c?: string }> = ({ w = 70, c = GREY }) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 70 91" style={{ display: "block", overflow: "visible" }}>
    <circle cx={35} cy={20} r={16} fill={c} stroke={C.ink} strokeWidth={5} />
    <path d="M8 88 Q8 44 35 44 Q62 44 62 88 Z" fill={c} stroke={C.ink} strokeWidth={5} strokeLinejoin="round" />
  </svg>
);

/** Awan mendung kecil + tetes */
const RainCloud: React.FC<{ w?: number }> = ({ w = 200 }) => {
  const t = useT();
  return (
    <svg width={w} height={w * 0.8} viewBox="0 0 200 160" style={{ overflow: "visible", display: "block" }}>
      {[0, 1, 2].map((i) => {
        const p = (t * 0.9 + i / 3) % 1;
        return <path key={i} d={`M${60 + i * 40} ${92 + p * 60} q-8 14 0 20 q8 -6 0 -20 Z`} fill="#8FB4E8" stroke={C.ink} strokeWidth={3} opacity={Math.sin(p * Math.PI)} />;
      })}
      <path d="M30 90 Q8 60 40 50 Q44 18 80 22 Q100 -2 130 18 Q168 14 166 50 Q194 62 174 90 Z" fill="#C9D3E3" {...SH} strokeWidth={6} />
      <path d="M50 50 Q56 36 74 36" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
    </svg>
  );
};

/** Kaca pembesar */
const Magnifier: React.FC<{ w?: number }> = ({ w = 220 }) => (
  <svg width={w} height={w} viewBox="0 0 220 220" style={{ overflow: "visible", display: "block" }}>
    <line x1={140} y1={140} x2={204} y2={204} stroke={C.ink} strokeWidth={40} strokeLinecap="round" />
    <line x1={140} y1={140} x2={204} y2={204} stroke={ACCENT} strokeWidth={24} strokeLinecap="round" />
    <circle cx={88} cy={88} r={74} fill="rgba(221,235,250,0.5)" stroke={C.ink} strokeWidth={14} />
    <circle cx={88} cy={88} r={74} fill="none" stroke="#C9CED6" strokeWidth={6} />
    <path d="M44 70 Q52 44 80 38" fill="none" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
  </svg>
);

/** Plester kecil (simbol, bukan luka) */
const Plaster: React.FC<{ w?: number; rot?: number }> = ({ w = 200, rot = -24 }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 200 100" style={{ overflow: "visible", display: "block", rotate: `${rot}deg` }}>
    <rect x={6} y={20} width={188} height={60} rx={30} fill="#F6C9A0" {...SH} strokeWidth={6} />
    <rect x={66} y={24} width={68} height={52} rx={10} fill="#FBE3CB" stroke={C.ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => [0, 1].map((j) => <circle key={`${i}${j}`} cx={82 + i * 18} cy={40 + j * 20} r={3.5} fill="#D9A77A" />))}
  </svg>
);

/** Bulan + bantal (tidur) */
const SleepIcon: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{ overflow: "visible", display: "block" }}>
    <path d="M120 20 A70 70 0 1 0 180 120 A56 56 0 1 1 120 20 Z" fill={WARM} {...SH} />
    <rect x={20} y={138} width={150} height={50} rx={24} fill="#FFFFFF" {...SH} strokeWidth={6} />
    <text x={150} y={70} fontFamily="LilitaOne" fontSize={40} fill={DEEP}>z</text>
    <text x={170} y={42} fontFamily="LilitaOne" fontSize={30} fill={DEEP}>z</text>
  </svg>
);

/** Piring + sendok (makan) */
const PlateIcon: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200" style={{ overflow: "visible", display: "block" }}>
    <circle cx={100} cy={104} r={76} fill="#FFFFFF" {...SH} />
    <circle cx={100} cy={104} r={48} fill="#F3F1FF" stroke={C.ink} strokeWidth={5} />
    <path d="M80 92 Q100 70 120 92 Q120 120 100 120 Q80 120 80 92 Z" fill={WARM} stroke={C.ink} strokeWidth={4} />
    <rect x={4} y={40} width={14} height={130} rx={7} fill="#C9CED6" stroke={C.ink} strokeWidth={4} />
    <rect x={182} y={40} width={14} height={130} rx={7} fill="#C9CED6" stroke={C.ink} strokeWidth={4} />
  </svg>
);

/** Panah naik-turun (berubah) */
const Swap: React.FC<{ w?: number }> = ({ w = 80 }) => (
  <svg width={w} height={w} viewBox="0 0 80 80" style={{ overflow: "visible", display: "block" }}>
    <path d="M24 66 L24 14 M10 28 L24 14 L38 28" fill="none" stroke={ACCENT} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M56 14 L56 66 M42 52 L56 66 L70 52" fill="none" stroke={CORAL} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Tas sekolah generik; `missing` = barang hilang (garis putus-putus) */
const Bag: React.FC<{ w?: number }> = ({ w = 200 }) => (
  <svg width={w} height={w * (250 / 230)} viewBox="0 0 230 250" style={{ overflow: "visible", display: "block" }}>
    <path d="M70 46 Q70 6 115 6 Q160 6 160 46" fill="none" stroke={C.ink} strokeWidth={18} strokeLinecap="round" />
    <path d="M70 46 Q70 6 115 6 Q160 6 160 46" fill="none" stroke="#5A6BC4" strokeWidth={8} strokeLinecap="round" />
    <rect x={22} y={40} width={186} height={200} rx={48} fill={ACCENT} stroke={C.ink} strokeWidth={OUTLINE} />
    <path d="M22 104 Q115 132 208 104" fill="none" stroke={C.ink} strokeWidth={6} />
    <rect x={56} y={142} width={118} height={74} rx={22} fill="#9AA6EA" stroke={C.ink} strokeWidth={6} />
    <rect x={104} y={136} width={22} height={20} rx={5} fill={WARM} stroke={C.ink} strokeWidth={5} />
  </svg>
);

/** Kotak "barang hilang" bergaris putus-putus */
const MissingBox: React.FC<{ w?: number; label?: string }> = ({ w = 130, label = "?" }) => (
  <div style={{ width: w, height: w, boxSizing: "border-box", borderRadius: 24, border: `7px dashed ${DEEP}`, display: "grid", placeItems: "center", fontFamily: HEAD, fontSize: w * 0.6, color: DEEP, background: "rgba(255,255,255,0.6)" }}>{label}</div>
);

/** Dompet terbuka yang kosong */
const Wallet: React.FC<{ w?: number }> = ({ w = 240 }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 240 180" style={{ overflow: "visible", display: "block" }}>
    <rect x={14} y={30} width={212} height={140} rx={24} fill="#B9825A" {...SH} />
    <rect x={30} y={14} width={180} height={50} rx={14} fill="#EAD9C4" stroke={C.ink} strokeWidth={5} />
    <path d="M14 70 L226 70" stroke={C.ink} strokeWidth={6} />
    <rect x={160} y={92} width={66} height={50} rx={14} fill="#D9A77A" stroke={C.ink} strokeWidth={5} />
    <circle cx={190} cy={117} r={8} fill={WARM} stroke={C.ink} strokeWidth={4} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${60 + i * 30} 106 q6 -10 12 0`} fill="none" stroke="#7A4F33" strokeWidth={4} strokeLinecap="round" opacity={0.6} />
    ))}
  </svg>
);

/** Papan klip survei */
const Clipboard: React.FC<{ w?: number; p?: number }> = ({ w = 300, p = 1 }) => (
  <svg width={w} height={w * (380 / 300)} viewBox="0 0 300 380" style={{ overflow: "visible", display: "block" }}>
    <rect x={20} y={30} width={260} height={340} rx={26} fill="#C99A6B" {...SH} />
    <rect x={44} y={60} width={212} height={290} rx={12} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
    <rect x={100} y={12} width={100} height={46} rx={14} fill="#C9CED6" {...SH} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i} opacity={interpolate(p, [i * 0.2, i * 0.2 + 0.2], [0, 1], clamp)}>
        <rect x={66} y={92 + i * 62} width={34} height={34} rx={8} fill={i % 2 ? SOFT : "#FFF3C4"} stroke={C.ink} strokeWidth={4} />
        <path d={`M72 ${110 + i * 62} L80 ${118 + i * 62} L96 ${100 + i * 62}`} fill="none" stroke={ACCENT} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        <rect x={114} y={102 + i * 62} width={120 - (i % 2) * 30} height={14} rx={7} fill="#DCD9F0" />
      </g>
    ))}
  </svg>
);

/** Kalender sebulan dengan beberapa hari ditandai */
const MonthCal: React.FC<{ w?: number; marks: number[]; markAt: number }> = ({ w = 520, marks, markAt }) => {
  const t = useT();
  return (
    <div style={{ width: w, boxSizing: "border-box", borderRadius: 30, background: "#FFFFFF", border: `7px solid ${C.ink}`, boxShadow: `0 9px 0 ${C.ink}`, overflow: "hidden" }}>
      <div style={{ height: 70, background: ACCENT, borderBottom: `6px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontSize: 44, color: C.white, WebkitTextStroke: `6px ${C.ink}`, paintOrder: "stroke fill" }}>1 BULAN</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, padding: 18 }}>
        {new Array(28).fill(0).map((_, i) => {
          const k = marks.indexOf(i);
          const on = k >= 0 && t >= markAt + k * 0.25;
          const s = on ? interpolate(t, [markAt + k * 0.25, markAt + k * 0.25 + 0.2], [1.6, 1], clamp) : 1;
          return (
            <div key={i} style={{ height: (w - 36 - 48) / 7, borderRadius: 12, background: on ? LAV : "#F4F2EC", border: `4px solid ${on ? C.ink : "#E2DDD2"}`, display: "grid", placeItems: "center", scale: String(s) }}>
              {on && <div style={{ width: 22, height: 22, borderRadius: "50%", background: DEEP }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Hati gelisah (cemas) */
const AnxiousIcon: React.FC<{ w?: number }> = ({ w = 170 }) => {
  const t = useT();
  return (
    <div style={{ position: "relative", width: w, height: w }}>
      <div style={{ position: "absolute", left: w * 0.12 + 3 * Math.sin(t * 30), top: w * 0.18 }}>
        <Heart size={w * 0.76} fill="#FFB3C2" />
      </div>
      <svg width={w} height={w} viewBox="0 0 170 170" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d="M10 60 Q0 80 10 100 M160 60 Q170 80 160 100" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
        <path d="M-4 48 Q-16 80 -4 112 M174 48 Q186 80 174 112" fill="none" stroke={C.ink} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
      </svg>
    </div>
  );
};

/** Bulan dengan mata terbuka (susah tidur) */
const AwakeMoon: React.FC<{ w?: number }> = ({ w = 170 }) => (
  <svg width={w} height={w} viewBox="0 0 170 170" style={{ overflow: "visible", display: "block" }}>
    <path d="M100 14 A70 70 0 1 0 160 110 A56 56 0 1 1 100 14 Z" fill={WARM} {...SH} />
    <circle cx={64} cy={96} r={10} fill={C.ink} />
    <circle cx={64} cy={96} r={20} fill="none" stroke={C.ink} strokeWidth={5} />
    <path d="M128 30 L140 30 L128 46 L140 46" fill="none" stroke={DEEP} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.5} />
    <path d="M118 22 L156 54" stroke={CORAL} strokeWidth={7} strokeLinecap="round" />
  </svg>
);

/** Rapor dengan panah turun (prestasi turun) */
const ReportDown: React.FC<{ w?: number }> = ({ w = 170 }) => (
  <svg width={w} height={w} viewBox="0 0 170 170" style={{ overflow: "visible", display: "block" }}>
    <rect x={14} y={10} width={110} height={150} rx={14} fill="#FFFFFF" {...SH} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={32} y={34 + i * 28} width={70 - (i % 2) * 20} height={12} rx={6} fill="#DCD9F0" />
    ))}
    <path d="M110 50 L132 96 L150 82 L162 150" fill="none" stroke={C.ink} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M110 50 L132 96 L150 82 L162 150" fill="none" stroke={CORAL} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M144 140 L162 152 L168 130" fill="none" stroke={C.ink} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Gelembung obrolan */
const Bubble: React.FC<{ w?: number; fill?: string; children?: React.ReactNode; tail?: "left" | "right" }> = ({ w = 220, fill = "#FFFFFF", children, tail = "left" }) => (
  <div style={{ position: "relative", width: w, height: w * 0.7 }}>
    <svg width={w} height={w * 0.7} viewBox="0 0 220 154" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", scale: tail === "right" ? "-1 1" : undefined }}>
      <path d="M30 10 L190 10 Q210 10 210 30 L210 100 Q210 120 190 120 L80 120 L40 148 L48 120 L30 120 Q10 120 10 100 L10 30 Q10 10 30 10 Z" fill={fill} {...SH} strokeWidth={6} />
    </svg>
    <div style={{ position: "absolute", left: 10, top: 10, width: w - 20, height: w * 0.7 * 0.72, display: "grid", placeItems: "center" }}>{children}</div>
  </div>
);

/** Ikon mata (nonton) */
const EyeIcon: React.FC<{ w?: number }> = ({ w = 160 }) => (
  <svg width={w} height={w * 0.7} viewBox="0 0 160 112" style={{ overflow: "visible", display: "block" }}>
    <path d="M8 56 Q80 -14 152 56 Q80 126 8 56 Z" fill="#FFFFFF" {...SH} strokeWidth={6} />
    <circle cx={80} cy={56} r={26} fill={ACCENT} stroke={C.ink} strokeWidth={5} />
    <circle cx={80} cy={56} r={11} fill={C.ink} />
  </svg>
);

/** Ikon toa (nyorakin) */
const Megaphone: React.FC<{ w?: number }> = ({ w = 160 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 160 128" style={{ overflow: "visible", display: "block" }}>
    <path d="M20 46 L70 46 L130 14 L130 114 L70 82 L20 82 Z" fill={WARM} {...SH} strokeWidth={6} />
    <rect x={30} y={80} width={26} height={36} rx={8} fill="#C9CED6" stroke={C.ink} strokeWidth={5} />
    <path d="M142 46 Q152 64 142 82" fill="none" stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

/** HP sedang merekam (REC) */
const PhoneRec: React.FC<{ w?: number; chat?: boolean }> = ({ w = 120, chat = false }) => {
  const t = useT();
  return (
    <svg width={w} height={w * 1.7} viewBox="0 0 120 204" style={{ overflow: "visible", display: "block" }}>
      <rect x={6} y={6} width={108} height={192} rx={20} fill="#3B3F55" {...SH} strokeWidth={6} />
      <rect x={16} y={22} width={88} height={158} rx={10} fill={chat ? "#F4F2FF" : "#DDEBFA"} />
      {chat ? (
        <>
          <rect x={24} y={36} width={54} height={22} rx={10} fill="#FFFFFF" stroke={C.ink} strokeWidth={3} />
          <rect x={42} y={68} width={54} height={22} rx={10} fill={LAV} stroke={C.ink} strokeWidth={3} />
          <rect x={24} y={100} width={60} height={22} rx={10} fill="#FFFFFF" stroke={C.ink} strokeWidth={3} />
          <rect x={46} y={132} width={50} height={22} rx={10} fill={LAV} stroke={C.ink} strokeWidth={3} />
        </>
      ) : (
        <>
          <circle cx={34} cy={42} r={8} fill={CORAL} opacity={0.5 + 0.5 * Math.sin(t * 8)} />
          <text x={48} y={50} fontFamily="LilitaOne" fontSize={22} fill={C.ink}>REC</text>
          <rect x={30} y={90} width={60} height={50} rx={8} fill="none" stroke="#9AA6EA" strokeWidth={4} strokeDasharray="8 6" />
        </>
      )}
    </svg>
  );
};

/** Kamera */
const Camera: React.FC<{ w?: number }> = ({ w = 170 }) => (
  <svg width={w} height={w * 0.75} viewBox="0 0 170 128" style={{ overflow: "visible", display: "block" }}>
    <rect x={10} y={30} width={150} height={92} rx={18} fill="#5B6275" {...SH} strokeWidth={6} />
    <rect x={50} y={12} width={60} height={26} rx={8} fill="#5B6275" stroke={C.ink} strokeWidth={5} />
    <circle cx={85} cy={76} r={30} fill="#DDEBFA" stroke={C.ink} strokeWidth={6} />
    <circle cx={85} cy={76} r={13} fill={ACCENT} stroke={C.ink} strokeWidth={4} />
    <circle cx={136} cy={48} r={7} fill={WARM} stroke={C.ink} strokeWidth={3} />
  </svg>
);

/** Kalender kecil */
const Calendar: React.FC<{ text: string; w?: number; sub?: string }> = ({ text, w = 200, sub }) => (
  <div style={{ width: w, boxSizing: "border-box", borderRadius: 24, background: "#FFFFFF", border: `7px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, overflow: "hidden", textAlign: "center" }}>
    <div style={{ height: 48, background: ACCENT, borderBottom: `6px solid ${C.ink}`, display: "flex", justifyContent: "space-around", alignItems: "center" }}>
      <div style={{ width: 14, height: 14, borderRadius: "50%", background: C.white, border: `4px solid ${C.ink}` }} />
      <div style={{ width: 14, height: 14, borderRadius: "50%", background: C.white, border: `4px solid ${C.ink}` }} />
    </div>
    <div style={{ fontFamily: HEAD, fontSize: w * 0.3, lineHeight: 1.1, color: C.ink, padding: "8px 6px 2px" }}>{text}</div>
    {sub && <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: w * 0.14, color: DEEP, paddingBottom: 8 }}>{sub}</div>}
  </div>
);

/** Gedung sekolah generik (tanpa nama) */
const School: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * (360 / 420)} viewBox="0 0 420 360" style={{ overflow: "visible", display: "block" }}>
    <path d="M210 10 L210 60" stroke={C.ink} strokeWidth={6} />
    <path d="M212 12 L262 24 L212 36 Z" fill={CORAL} stroke={C.ink} strokeWidth={4} strokeLinejoin="round" />
    <path d="M30 140 L210 60 L390 140 Z" fill={CORAL} {...SH} />
    <rect x={40} y={138} width={340} height={210} rx={10} fill="#FFF6E6" {...SH} />
    {[70, 150, 290].map((x) => (
      <rect key={x} x={x} y={170} width={60} height={56} rx={8} fill="#DDEBFA" stroke={C.ink} strokeWidth={5} />
    ))}
    <rect x={176} y={240} width={68} height={108} rx={8} fill={ACCENT} stroke={C.ink} strokeWidth={6} />
    <circle cx={210} cy={110} r={20} fill="#FFFFFF" stroke={C.ink} strokeWidth={5} />
    <path d="M210 98 L210 112 L220 118" fill="none" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

/** Perisai lembut dengan hati (keselamatan) */
const Shield: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 300 345" style={{ overflow: "visible", display: "block" }}>
    <path d="M150 12 L270 56 Q276 230 150 330 Q24 230 30 56 Z" fill={ACCENT} {...SH} strokeWidth={10} />
    <path d="M150 44 L242 78 Q244 210 150 290 Q56 210 58 78 Z" fill="#9AA6EA" stroke={C.ink} strokeWidth={5} />
    <path d="M150 230 C96 192 88 160 102 140 Q120 118 140 130 Q146 134 150 144 Q154 134 160 130 Q180 118 198 140 C212 160 204 192 150 230 Z" fill={WARM} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
  </svg>
);

/** Segitiga hati-hati */
const Warn: React.FC<{ w?: number }> = ({ w = 160 }) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 160 144" style={{ overflow: "visible", display: "block" }}>
    <path d="M80 10 L150 132 L10 132 Z" fill={WARM} {...SH} strokeWidth={8} />
    <path d="M80 50 L80 92" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
    <circle cx={80} cy={112} r={7} fill={C.ink} />
  </svg>
);

/** Puskesmas generik */
const Clinic: React.FC<{ w?: number }> = ({ w = 160 }) => (
  <svg width={w} height={w} viewBox="0 0 160 160" style={{ display: "block", overflow: "visible" }}>
    <rect x={14} y={40} width={132} height={110} rx={10} fill="#FFFFFF" stroke={C.ink} strokeWidth={6} />
    <rect x={56} y={8} width={48} height={48} rx={8} fill={MINT} stroke={C.ink} strokeWidth={5} />
    <path d="M80 18 L80 46 M66 32 L94 32" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" />
    <rect x={30} y={70} width={32} height={30} rx={5} fill="#DDEBFA" stroke={C.ink} strokeWidth={4} />
    <rect x={98} y={70} width={32} height={30} rx={5} fill="#DDEBFA" stroke={C.ink} strokeWidth={4} />
    <rect x={62} y={104} width={36} height={46} rx={5} fill="#BFD3F0" stroke={C.ink} strokeWidth={5} />
  </svg>
);

/** Gagang telepon */
const PhoneHandset: React.FC<{ w?: number; c?: string }> = ({ w = 80, c = "#FFFFFF" }) => (
  <svg width={w} height={w} viewBox="0 0 80 80" style={{ display: "block", overflow: "visible", flex: "none" }}>
    <path d="M18 8 L32 8 L36 26 L26 32 Q32 46 48 54 L54 44 L72 48 L72 62 Q72 74 58 74 Q12 66 6 22 Q6 8 18 8 Z" fill={c} stroke={C.ink} strokeWidth={6} strokeLinejoin="round" />
  </svg>
);

/** Riak air (dampak menyebar) */
const Ripples: React.FC<{ at: number; w?: number }> = ({ at, w = 900 }) => {
  const t = useT();
  if (t < at) return null;
  return (
    <svg width={w} height={w * 0.55} viewBox="-450 -248 900 496" style={{ overflow: "visible", display: "block" }}>
      {[0, 1, 2, 3].map((i) => {
        const p = ((t - at) * 0.45 + i / 4) % 1;
        return <ellipse key={i} cx={0} cy={0} rx={60 + p * 380} ry={22 + p * 150} fill="none" stroke={ACCENT} strokeWidth={8 * (1 - p) + 2} opacity={(1 - p) * interpolate(t, [at, at + 0.4], [0, 1], clamp)} />;
      })}
      <ellipse cx={0} cy={0} rx={60} ry={22} fill="#9AA6EA" stroke={C.ink} strokeWidth={5} />
    </svg>
  );
};

/* ----------------------------------------------------------- kartu */

/** Kartu langkah: nomor + ikon + judul + sub (besar, layak disimpan) */
const RuleCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  sub?: string;
  at: number;
  y: number;
  color: string;
  bg?: string;
  n?: number;
  mark?: "ok" | "no";
  markAt?: number;
  h?: number;
  titleSize?: number;
  from?: "left" | "right";
}> = ({ icon, title, sub, at, y, color, bg = SOFT, n, mark, markAt, h = 190, titleSize, from = "left" }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < at - 0.05) return null;
  const s = pop(t, at, fps);
  const mAt = markAt ?? at + 0.35;
  const ms = pop(t, mAt, fps, 9, 230);
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        width: 960,
        top: y,
        minHeight: h,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 28,
        padding: "20px 30px 20px 34px",
        borderRadius: 36,
        background: bg,
        border: `7px solid ${C.ink}`,
        boxShadow: `0 10px 0 ${C.ink}`,
        translate: `${interpolate(s, [0, 1], [from === "left" ? -1000 : 1000, 0])}px 0px`,
      }}
    >
      <div style={{ position: "relative", flex: "none", width: 124, height: 124, boxSizing: "border-box", borderRadius: 30, background: color, border: `6px solid ${C.ink}`, display: "grid", placeItems: "center" }}>
        {icon}
        {n !== undefined && (
          <div style={{ position: "absolute", left: -28, top: -28 }}>
            <NumDot n={n} />
          </div>
        )}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: HEAD, fontSize: titleSize ?? (title.length > 22 ? 48 : 56), lineHeight: 1.02, color: C.ink, whiteSpace: "pre-line" }}>{title}</div>
        {sub && <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: DEEP, marginTop: 8, lineHeight: 1.12 }}>{sub}</div>}
      </div>
      {mark && t >= mAt - 0.02 && (
        <div style={{ flex: "none", scale: String(interpolate(ms, [0, 1], [2, 1])), opacity: interpolate(ms, [0, 0.25], [0, 1], clamp) }}>{mark === "ok" ? <Check size={76} /> : <Cross size={76} />}</div>
      )}
    </div>
  );
};

/** Kartu tanda (ikon + teks) */
const SignCard: React.FC<{ at: number; x: number; y: number; w?: number; h?: number; icon: React.ReactNode; text: string; size?: number; bg?: string }> = ({ at, x, y, w = 470, h = 220, icon, text, size = 46, bg = "#FFFFFF" }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < at - 0.05) return null;
  const s = pop(t, at, fps, 11, 210);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 22, padding: "14px 26px", background: bg, border: `7px solid ${C.ink}`, borderRadius: 32, boxShadow: `0 9px 0 ${C.ink}`, scale: String(interpolate(s, [0, 1], [0.4, 1])), opacity: interpolate(s, [0, 0.3], [0, 1], clamp) }}>
      <div style={{ flex: "none", display: "grid", placeItems: "center" }}>{icon}</div>
      <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1.04, color: C.ink, whiteSpace: "pre-line" }}>{text}</div>
    </div>
  );
};

/** Kolom ikon + label (untuk panel 3 kolom) */
const IconCol: React.FC<{ at: number; x: number; y?: number; el: React.ReactNode; label: string; mark?: "ok" | "no"; markAt?: number; w?: number }> = ({ at, x, y = 70, el, label, mark, markAt, w = 280 }) => (
  <>
    <At at={at} x={x} y={y}>
      <div style={{ width: w, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ height: 210, display: "flex", alignItems: "center" }}>{el}</div>
        <div style={{ fontFamily: HEAD, fontSize: 42, color: C.ink, textAlign: "center", lineHeight: 1.02, whiteSpace: "pre-line" }}>{label}</div>
      </div>
    </At>
    {mark && <PopMark at={markAt ?? at + 0.3} x={x + w / 2 + 40} y={y - 10} kind={mark} size={84} />}
  </>
);

/** Kartu nomor bantuan — besar, lama tampil, baris aktif disorot */
const HelpCard: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const t = useT();
  const { fps } = useVideoConfig();
  if (t < from - 0.05 || t > to + 0.35) return null;
  const s = pop(t, from, fps, 14, 170);
  const o = interpolate(t, [to, to + 0.3], [1, 0], clamp);
  const rows: { at: number; hot: [number, number]; name: string; num: string; sub: string; subAt: number; color: string; chips?: { at: number; text: string }[] }[] = [
    { at: from + 0.1, hot: [from, 89.9], name: "POLISI", num: "110", sub: "kekerasan fisik / bahaya", subAt: from + 0.3, color: "#DDEBFA" },
    { at: 91.34, hot: [90.0, 95.5], name: "SAPA", num: "129", sub: "WA 08111-129-129", subAt: 93.66, color: "#E7E2FF" },
    { at: 97.48, hot: [95.9, 103.2], name: "HEALING119", num: "119 ext. 8", sub: "teman cerita", subAt: 96.34, color: "#FFF0C4", chips: [{ at: 101.24, text: "GRATIS" }, { at: 102.36, text: "24 JAM" }] },
  ];
  return (
    <div style={{ position: "absolute", left: 40, width: 1000, top: 306, height: 864, boxSizing: "border-box", borderRadius: 50, background: CREAM, border: `8px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, padding: "26px 30px", scale: String(interpolate(s, [0, 1], [0.9, 1]) * (1 - 0.08 * (1 - o))), opacity: interpolate(s, [0, 0.4], [0, 1], clamp) * o }}>
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16 }}>
        <div style={{ fontFamily: HEAD, fontSize: 66, color: C.white, background: ACCENT, padding: "4px 30px 8px", borderRadius: 26, border: `7px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, WebkitTextStroke: `8px ${C.ink}`, paintOrder: "stroke fill", rotate: "-1.5deg" }}>📌 NOMOR BANTUAN</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 22 }}>
        {rows.map((r, i) => {
          if (t < r.at - 0.05)
            return (
              <div key={i} style={{ height: 176, display: "grid", placeItems: "center" }}>
                {i === 2 && t >= 95.95 && (
                  <div style={{ scale: String(interpolate(pop(t, 96.0, fps, 11, 210), [0, 1], [0.3, 1])) }}>
                    <Tag bg={WARM} size={52} rot={-2}>
                      butuh teman cerita?
                    </Tag>
                  </div>
                )}
              </div>
            );
          const rs = pop(t, r.at, fps, 12, 200);
          const hot = t >= r.hot[0] && t < r.hot[1];
          const subO = interpolate(t, [r.subAt, r.subAt + 0.25], [0, 1], clamp);
          return (
            <div key={i} style={{ height: 176, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 24, padding: "0 26px", borderRadius: 34, background: hot ? "#FFFFFF" : "rgba(255,255,255,0.72)", border: `${hot ? 7 : 5}px solid ${C.ink}`, boxShadow: hot ? `0 9px 0 ${C.ink}` : "none", translate: `${interpolate(rs, [0, 1], [i % 2 ? 900 : -900, 0])}px 0px`, scale: hot ? String(1 + 0.012 * Math.sin(t * 5)) : "0.97" }}>
              <div style={{ flex: "none", width: 118, height: 118, boxSizing: "border-box", borderRadius: 30, background: r.color, border: `6px solid ${C.ink}`, display: "grid", placeItems: "center" }}>
                <PhoneHandset w={70} c={i === 0 ? ACCENT : i === 1 ? "#9A86E0" : WARM} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 18, flexWrap: "wrap" }}>
                  <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 38, color: DEEP, letterSpacing: 1 }}>{r.name}</div>
                  <div style={{ fontFamily: HEAD, fontSize: r.num.length > 4 ? 76 : 92, lineHeight: 1, color: C.ink, fontVariantNumeric: "tabular-nums" }}>{r.num}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
                  <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 36, color: C.ink, opacity: subO, whiteSpace: "nowrap" }}>{r.sub}</div>
                  {r.chips?.map((c) =>
                    t >= c.at - 0.05 ? (
                      <div key={c.text} style={{ fontFamily: HEAD, fontSize: 36, color: C.ink, background: WARM, padding: "0 14px 2px", borderRadius: 14, border: `5px solid ${C.ink}`, scale: String(interpolate(pop(t, c.at, fps, 9, 230), [0, 1], [1.8, 1])), whiteSpace: "nowrap" }}>{c.text}</div>
                    ) : null,
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, textAlign: "center", fontFamily: BODY, fontWeight: 700, fontSize: 28, color: DEEP, opacity: interpolate(t, [92.2, 92.6], [0, 1], clamp) }}>SAPA = layanan KemenPPPA · Healing119 = layanan Kemenkes</div>
    </div>
  );
};

/** Strip nomor bantuan ringkas di penutup */
const HelpStrip: React.FC<{ from: number; to: number; y?: number }> = ({ from, to, y = 1086 }) => {
  const t = useT();
  if (t < from || t > to + 0.3) return null;
  const o = interpolate(t, [from, from + 0.3, to, to + 0.25], [0, 1, 1, 0], clamp);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center", opacity: o }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: BODY, fontWeight: 800, fontSize: 34, color: C.ink, background: "#FFFFFF", padding: "6px 24px 8px", borderRadius: 22, border: `6px solid ${C.ink}`, boxShadow: `0 7px 0 ${C.ink}`, whiteSpace: "nowrap" }}>
        <PhoneHandset w={38} c={WARM} />
        Polisi 110 · SAPA 129 · Healing119 ext. 8
      </div>
    </div>
  );
};

/** Kid + orang dewasa yang menemani (tanpa kekerasan) */
const Comforting: React.FC<{ x: number; y: number; scale?: number; hearts?: boolean }> = ({ x, y, scale = 1, hearts = true }) => {
  const t = useT();
  return (
    <div style={{ position: "absolute", left: x, top: y, scale: String(scale), transformOrigin: "0 0" }}>
      <div style={{ position: "absolute", left: 0, top: 132 }}>
        <Worker size={520} expr="sad" pose="hugKnees" {...KID} seed={14} />
      </div>
      <div style={{ position: "absolute", left: 210, top: 0 }}>
        <Worker size={640} expr="normal" pose="comfort" {...ADULT} seed={15} flip />
      </div>
      {hearts && (
        <>
          <div style={{ position: "absolute", left: 200, top: 150 + 6 * Math.sin(t * 2) }}>
            <Heart size={60} fill="#FF8FA3" />
          </div>
          <div style={{ position: "absolute", left: 130, top: 190 + 6 * Math.sin(t * 2 + 1) }}>
            <Heart size={40} fill="#FFB3C2" />
          </div>
        </>
      )}
    </div>
  );
};

const PISA_SRC = "sumber: OECD, PISA 2018 (siswa umur 15 th, Indonesia)";

/* ----------------------------------------------------------------- adegan */
const Ep12Scenes: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();

  // 1 — lilin menyala bergiliran
  const lit = [0, 1, 2].map((i) => interpolate(t, [0.25 + i * 0.35, 0.65 + i * 0.35], [0, 1], clamp));
  // 2 — hati keemasan dalam tangkupan tangan
  const heart2 = pop(t, 3.75, fps, 10, 150);
  // 4 — kaca pembesar menyusuri tanda kecil
  const magX = interpolate(t, [8.75, 10.6], [40, 620], { ...clamp, easing: easeInOut });
  // 10 — Si Halus muncul
  const halus = pop(t, 23.4, fps, 10, 160);
  // 11 — survei tercentang
  const clip = interpolate(t, [25.3, 27.6], [0, 1], clamp);
  // 25 — perisai
  const shield = pop(t, 84.84, fps, 10, 160);
  // penutup — cahaya keemasan
  const glowEnd = interpolate(t, [103.2, 104.6], [0.3, 1], { ...clamp, easing: easeInOut });
  const heartEnd = pop(t, 106.54, fps, 10, 150);

  return (
    <AbsoluteFill>
      {/* 1 — turut berduka (tanpa nama/kota/tanggal/foto) */}
      <Scene a={0} b={3.55} zoom={false}>
        <Golden calm k={0.7}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ position: "absolute", left: 120 + i * 270, top: 150 + (i === 1 ? -30 : 20) }}>
              <Candle w={i === 1 ? 200 : 170} ph={i * 2} lit={lit[i]} />
            </div>
          ))}
          <Glint x={150} y={120} s={0.6} at={1.2} />
          <Glint x={820} y={140} s={0.7} at={1.4} ph={2} />
        </Golden>
        <Sticker at={1.44} y={850} bg="#FFFFFF" color={C.ink} size={66} rotate={-1.5}>
          {"TURUT BERDUKA 🤍"}
        </Sticker>
      </Scene>

      {/* 2 — semoga keluarganya dikuatkan */}
      <Scene a={3.55} b={6.4}>
        <Golden calm>
          <div style={{ position: "absolute", left: 140, top: 300 }}>
            <Palm w={330} rot={40} skin="#D9A27A" />
          </div>
          <div style={{ position: "absolute", left: 530, top: 300 }}>
            <Palm w={330} rot={-40} flip skin="#D9A27A" />
          </div>
          {t >= 3.7 && (
            <div style={{ position: "absolute", left: 500 - 150, top: 150, scale: String(interpolate(heart2, [0, 1], [0.3, 1]) * (1 + 0.03 * Math.sin(t * 3))), opacity: interpolate(heart2, [0, 0.3], [0, 1], clamp) }}>
              <Heart size={300} fill="#FFB347" />
            </div>
          )}
          <Glint x={260} y={170} at={4.0} />
          <Glint x={760} y={200} s={0.8} at={4.2} ph={2} />
        </Golden>
        <Sticker at={4.6} y={950} bg="#FFFFFF" color={C.ink} size={56} rotate={-1.5}>
          {"SEMOGA KELUARGANYA\nDIKUATKAN 🤍"}
        </Sticker>
      </Scene>

      {/* 3 — yuk ngobrolin perundungan */}
      <Scene a={6.4} b={8.6}>
        <Room>
          <At at={6.62} x={90} y={150}>
            <Bubble w={380} fill="#FFFFFF">
              <div style={{ fontFamily: HEAD, fontSize: 120, color: ACCENT, WebkitTextStroke: `8px ${C.ink}`, paintOrder: "stroke fill", lineHeight: 1 }}>?</div>
            </Bubble>
          </At>
          <At at={6.95} x={500} y={330}>
            <Bubble w={380} fill={CREAM} tail="right">
              <Heart size={130} fill="#FF8FA3" />
            </Bubble>
          </At>
        </Room>
        <Sticker at={7.53} y={930} bg={ACCENT} color={C.white} size={62} rotate={-2}>
          {"YUK NGOBROLIN\nPERUNDUNGAN"}
        </Sticker>
      </Scene>

      {/* 4 — tandanya kadang kecil */}
      <Scene a={8.6} b={10.95}>
        <Panel y={430} h={520} at={8.62} bg={SOFT}>
          <div style={{ position: "absolute", left: 70, top: 200, display: "flex", gap: 90, alignItems: "center" }}>
            <RainCloud w={170} />
            <Plaster w={170} />
            <Bag w={140} />
          </div>
          <div style={{ position: "absolute", left: magX, top: 120, rotate: "-8deg" }}>
            <Magnifier w={260} />
          </div>
        </Panel>
        <Sticker at={9.62} y={1000} bg="#FFFFFF" color={C.ink} size={56} rotate={-2}>
          {"TANDANYA KADANG KECIL"}
        </Sticker>
      </Scene>

      {/* 5 — murung, gampang kaget */}
      <Scene a={10.95} b={13.4}>
        <Room dim={0.06}>
          <div style={{ position: "absolute", left: 280, top: 230 }}>
            <Worker size={560} expr="sad" pose="hugKnees" {...KID} seed={14} shake={t > 12.91 && t < 13.3 ? 6 : 0} />
          </div>
          <div style={{ position: "absolute", left: 330, top: 90 + 6 * Math.sin(t * 1.5) }}>
            <RainCloud w={240} />
          </div>
          <At at={12.91} x={700} y={260}>
            <div style={{ fontFamily: HEAD, fontSize: 160, color: WARM, WebkitTextStroke: `10px ${C.ink}`, paintOrder: "stroke fill", lineHeight: 1, rotate: `${10 * Math.sin(t * 6)}deg` }}>!</div>
          </At>
        </Room>
        <Pop at={11.75} x={80} y={330}>
          <Tag bg="#FFFFFF" size={44} rot={-3}>
            jadi murung
          </Tag>
        </Pop>
        <Pop at={12.6} x={600} y={1010}>
          <Tag bg={CREAM} size={44} rot={3}>
            gampang kaget
          </Tag>
        </Pop>
      </Scene>

      {/* 6 — tidur & makan berubah */}
      <Scene a={13.4} b={15.45}>
        <SignCard at={13.52} x={60} y={420} w={960} h={250} icon={<SleepIcon w={190} />} text={"pola tidur\nberubah"} size={60} bg={SOFT} />
        <SignCard at={14.12} x={60} y={720} w={960} h={250} icon={<PlateIcon w={190} />} text={"pola makan\nberubah"} size={60} bg={CREAM} />
        <At at={14.67} x={820} y={470}>
          <Swap w={110} />
        </At>
        <At at={14.8} x={820} y={770}>
          <Swap w={110} />
        </At>
      </Scene>

      {/* 7 — memar nggak jelas (simbol plester) */}
      <Scene a={15.45} b={17.25}>
        <Panel y={430} h={520} at={15.47} bg="#FFF7EE">
          <div style={{ position: "absolute", left: 230, top: 150 }}>
            <Plaster w={420} rot={-18} />
          </div>
          <At at={16.31} x={720} y={60}>
            <div style={{ fontFamily: HEAD, fontSize: 160, color: ACCENT, WebkitTextStroke: `10px ${C.ink}`, paintOrder: "stroke fill", lineHeight: 1, rotate: `${8 * Math.sin(t * 3)}deg` }}>?</div>
          </At>
        </Panel>
        <CPop at={15.95} y={1000}>
          <Tag bg="#FFFFFF" size={46} rot={-2}>
            memar yang nggak jelas asalnya
          </Tag>
        </CPop>
      </Scene>

      {/* 8 — barang hilang, sering minta uang */}
      <Scene a={17.25} b={20.3}>
        <SignCard
          at={17.3}
          x={60}
          y={410}
          w={960}
          h={280}
          bg={SOFT}
          size={60}
          icon={
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Bag w={170} />
              <MissingBox w={110} />
            </div>
          }
          text={"barangnya\nsering hilang"}
        />
        <SignCard at={18.89} x={60} y={740} w={960} h={280} bg={CREAM} size={60} icon={<Wallet w={270} />} text={"sering\nminta uang"} />
      </Scene>

      {/* 9 — di akun ini, bahaya kayak gini… */}
      <Scene a={20.3} b={22.95}>
        <Room dim={0.12}>
          <div style={{ position: "absolute", left: 300, top: 270, opacity: 0.85 }}>
            <Worker size={540} expr="sad" pose="hugKnees" {...KID} seed={14} />
          </div>
        </Room>
        <Scanner at={21.57} dur={0.9} top={350} height={760}>
          <div style={{ position: "absolute", left: 360, top: 360, opacity: 0.85 }}>
            <RainCloud w={260} />
          </div>
          <div style={{ position: "absolute", left: 150, top: 600 }}>
            <RainCloud w={150} />
          </div>
          <div style={{ position: "absolute", left: 760, top: 560 }}>
            <RainCloud w={160} />
          </div>
        </Scanner>
        <CPop at={20.73} y={330}>
          <Tag bg="#FFFFFF" size={42} rot={-2}>
            di akun ini…
          </Tag>
        </CPop>
        <CPop at={21.57} y={1040}>
          <Tag bg={CREAM} size={40} rot={2}>
            bahaya yang nggak kelihatan ini…
          </Tag>
        </CPop>
      </Scene>

      {/* 10 — Si Halus Luka Sunyi */}
      <Scene a={22.95} b={25.0}>
        <Room dim={0.06} wall="#ECEAFB" />
        {t >= 23.35 && (
          <div style={{ position: "absolute", left: 540 - 200, top: 500, scale: String(interpolate(halus, [0, 1], [0.3, 1])), opacity: interpolate(halus, [0, 0.3], [0, 1], clamp) }}>
            <SiHalus size={480} variant="sunyi" mood="sad" />
          </div>
        )}
        <Sticker at={24.01} y={330} bg={ACCENT} color={C.white} size={64} rotate={-3}>
          {"SI HALUS: LUKA SUNYI"}
        </Sticker>
      </Scene>

      {/* 11 — survei PISA 2018 */}
      <Scene a={25.0} b={28.5}>
        <Panel y={420} h={640} at={25.05} bg={SOFT}>
          <div style={{ position: "absolute", left: 60, top: 80 }}>
            <Clipboard w={340} p={clip} />
          </div>
          <At at={25.78} x={450} y={110}>
            <div style={{ fontFamily: HEAD, fontSize: 150, lineHeight: 1, color: ACCENT, WebkitTextStroke: `12px ${C.ink}`, paintOrder: "stroke fill", textShadow: `0 10px 0 ${C.ink}` }}>PISA</div>
          </At>
          <At at={26.16} x={470} y={300}>
            <div style={{ fontFamily: HEAD, fontSize: 130, lineHeight: 1, color: WARM, WebkitTextStroke: `11px ${C.ink}`, paintOrder: "stroke fill", textShadow: `0 10px 0 ${C.ink}` }}>2018</div>
          </At>
          <At at={27.43} x={470} y={470}>
            <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 36, color: DEEP, width: 420, lineHeight: 1.1 }}>survei siswa 15 tahun dari banyak negara</div>
          </At>
        </Panel>
        <Source y={1100}>sumber: OECD, PISA 2018</Source>
      </Scene>

      {/* 12 — sekitar 4 dari 10 siswa 15 th di Indonesia */}
      <Scene a={28.5} b={33.65}>
        <Sticker at={29.29} y={310} bg="#FFFFFF" color={C.ink} size={72} rotate={-2}>
          {"±4 DARI 10 SISWA"}
        </Sticker>
        <Panel y={480} h={440} at={28.6} bg="#FBFBFF">
          <div style={{ position: "absolute", left: 40, top: 40, display: "grid", gridTemplateColumns: "repeat(5, 1fr)", width: 866, rowGap: 22, justifyItems: "center" }}>
            {new Array(10).fill(0).map((_, i) => {
              const on = t >= 28.7 + i * 0.07;
              const col = i < 4 && t >= 29.5 + i * 0.18;
              return (
                <div key={i} style={{ opacity: on ? 1 : 0, scale: col ? String(interpolate(t, [29.5 + i * 0.18, 29.7 + i * 0.18], [1.25, 1.06], clamp)) : on ? "1" : "0.4" }}>
                  <PersonIcon w={118} c={col ? ACCENT : GREY} />
                </div>
              );
            })}
          </div>
        </Panel>
        <CPop at={30.71} y={960}>
          <Tag bg={CREAM} size={40} rot={-2}>
            umur 15 tahun · di Indonesia
          </Tag>
        </CPop>
        <Source y={1110}>{PISA_SRC}</Source>
      </Scene>

      {/* 13 — pernah dirundung, minimal beberapa kali sebulan */}
      <Scene a={33.65} b={37.6}>
        <Sticker at={33.78} y={310} bg={ACCENT} color={C.white} size={62} rotate={-2}>
          {"PERNAH DIRUNDUNG"}
        </Sticker>
        <div style={{ position: "absolute", left: 540 - 270, top: 450 }}>
          <MonthCal w={540} marks={[3, 9, 16, 24]} markAt={35.94} />
        </div>
        <CPop at={35.34} y={980}>
          <Tag bg={CREAM} size={42} rot={-2}>
            minimal beberapa kali sebulan
          </Tag>
        </CPop>
        <Source y={1110}>{PISA_SRC}</Source>
      </Scene>

      {/* 14 — dampaknya: cemas, susah tidur, prestasi turun */}
      <Scene a={37.6} b={41.65}>
        <CPop at={38.14} y={330}>
          <Tag bg="#FFFFFF" size={46} rot={-2}>
            dampaknya…
          </Tag>
        </CPop>
        <Panel y={470} h={520} at={37.7} bg={SOFT}>
          <IconCol at={39.17} x={30} el={<AnxiousIcon w={180} />} label="cemas" />
          <IconCol at={39.66} x={330} el={<AwakeMoon w={180} />} label={"susah\ntidur"} />
          <IconCol at={40.79} x={630} el={<ReportDown w={190} />} label={"prestasi\nturun"} />
        </Panel>
      </Scene>

      {/* 15 — kena ke korban, pelaku, juga yang nyaksiin (riak simbolis, tanpa gambar orang) */}
      <Scene a={41.65} b={46.0}>
        <Sticker at={41.92} y={310} bg="#FFFFFF" color={C.ink} size={58} rotate={-2}>
          {"DAMPAKNYA MENYEBAR"}
        </Sticker>
        <div style={{ position: "absolute", left: 90, top: 560 }}>
          <Ripples at={41.95} w={900} />
        </div>
        <Pop at={42.79} x={70} y={520}>
          <Tag bg={LAV} size={48} rot={-4}>
            korban
          </Tag>
        </Pop>
        <Pop at={43.59} x={720} y={560}>
          <Tag bg={CREAM} size={48} rot={4}>
            pelaku
          </Tag>
        </Pop>
        <Pop at={45.11} x={330} y={900}>
          <Tag bg="#FFFFFF" size={48} rot={-2}>
            yang nyaksiin
          </Tag>
        </Pop>
      </Scene>

      {/* 16 — TIP 1: cerita ke satu orang dewasa */}
      <Scene a={46.0} b={53.6}>
        <RuleCard
          n={1}
          icon={
            <Bubble w={96} fill="#FFFFFF">
              <Heart size={34} fill="#FF8FA3" />
            </Bubble>
          }
          title={"CERITA KE 1 ORANG\nDEWASA YANG DIPERCAYA"}
          sub="kalau kamu ngalamin"
          at={46.32}
          y={310}
          color={LAV}
          titleSize={48}
          mark="ok"
          markAt={50.1}
        />
        <Panel y={590} h={500} at={46.6} bg="#FBFBFF">
          {t < 50.9 && (
            <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [50.5, 50.85], [1, 0], clamp) }}>
              <div style={{ position: "absolute", left: 90, top: 40 }}>
                <Worker size={440} expr="sad" pose="idle" {...KID} seed={14} />
              </div>
              <div style={{ position: "absolute", left: 560, top: 10 }}>
                <Worker size={470} expr="normal" pose="comfort" {...ADULT} seed={15} flip />
              </div>
              <At at={47.76} x={330} y={30}>
                <Bubble w={230} fill={CREAM}>
                  <div style={{ fontFamily: HEAD, fontSize: 64, color: DEEP, lineHeight: 1 }}>…</div>
                </Bubble>
              </At>
            </div>
          )}
          {t >= 50.6 && (
            <div style={{ position: "absolute", inset: 0, opacity: interpolate(t, [50.6, 50.9], [0, 1], clamp) }}>
              {[
                { at: 50.77, label: "orang tua", c: "#F2A65A" },
                { at: 51.62, label: "wali kelas", c: ACCENT },
                { at: 52.82, label: "guru BK", c: "#9A86E0" },
              ].map((r, i) => (
                <At key={i} at={r.at} x={50} y={36 + i * 146}>
                  <div style={{ width: 846, height: 124, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, padding: "0 28px", borderRadius: 30, background: i % 2 ? SOFT : CREAM, border: `6px solid ${C.ink}`, boxShadow: `0 7px 0 ${C.ink}` }}>
                    <PersonIcon w={64} c={r.c} />
                    <div style={{ fontFamily: HEAD, fontSize: 64, color: C.ink, lineHeight: 1 }}>{r.label}</div>
                  </div>
                </At>
              ))}
            </div>
          )}
        </Panel>
      </Scene>

      {/* 17 — itu minta tolong, bukan ngadu (hangat) */}
      <Scene a={53.6} b={55.85}>
        <Golden>
          <div style={{ position: "absolute", left: 500 - 140, top: 70, rotate: `${6 * Math.sin(t * 2)}deg` }}>
            <Palm w={280} skin="#D9A27A" />
          </div>
          <Glint x={300} y={110} at={54.2} />
          <Glint x={720} y={150} s={0.8} at={54.4} ph={2} />
        </Golden>
        <Sticker at={54.05} y={720} bg="#FFFFFF" color={C.ink} size={70} rotate={-2}>
          {"ITU MINTA TOLONG 💛"}
        </Sticker>
        <CPop at={54.94} y={930}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: HEAD, fontSize: 54, color: C.ink, background: CREAM, padding: "6px 30px 10px 14px", borderRadius: 26, border: `6px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}`, rotate: "2deg" }}>
            <Cross size={64} />
            bukan ngadu
          </div>
        </CPop>
      </Scene>

      {/* 18 — TIP 2 (saksi): jangan nonton, nyorakin, ngerekam */}
      <Scene a={55.85} b={60.4}>
        <RuleCard n={2} icon={<EyeIcon w={96} />} title={"LIHAT TEMAN\nDIRUNDUNG?"} sub="jangan ikut-ikutan" at={56.1} y={310} color="#DDEBFA" titleSize={52} from="right" />
        <Panel y={580} h={480} at={56.4} bg="#FBFBFF">
          <IconCol at={58.02} x={20} el={<EyeIcon w={200} />} label={"jangan\nnonton"} mark="no" markAt={58.3} />
          <IconCol at={58.8} x={330} el={<Megaphone w={200} />} label={"jangan\nnyorakin"} mark="no" markAt={59.05} />
          <IconCol at={59.44} x={640} el={<PhoneRec w={118} />} label={"jangan\nngerekam"} mark="no" markAt={59.69} />
        </Panel>
      </Scene>

      {/* 19 — jangan lawan sendirian */}
      <Scene a={60.4} b={62.25}>
        <Sticker at={60.66} y={320} bg={WARM} color={C.ink} size={62} rotate={-2}>
          {"JANGAN LAWAN SENDIRIAN"}
        </Sticker>
        <Panel y={480} h={520} at={60.7} bg={SOFT}>
          <At at={60.9} x={80} y={140}>
            <PersonIcon w={150} c={LAV} />
          </At>
          <PopMark at={61.48} x={200} y={110} kind="no" size={96} />
          <At at={61.6} x={360} y={200}>
            <svg width={120} height={80} viewBox="0 0 80 60">
              <path d="M6 30 L60 30 M42 12 L64 30 L42 48" fill="none" stroke={ACCENT} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </At>
          <At at={61.75} x={520} y={90}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
              <PersonIcon w={130} c="#F2A65A" />
              <PersonIcon w={100} c={LAV} />
              <PersonIcon w={130} c="#9A86E0" />
            </div>
          </At>
          <PopMark at={61.95} x={820} y={60} kind="ok" size={90} />
          <At at={61.8} x={500} y={370}>
            <div style={{ fontFamily: HEAD, fontSize: 44, color: C.ink, width: 420, textAlign: "center" }}>bareng orang dewasa</div>
          </At>
        </Panel>
      </Scene>

      {/* 20 — TIP 3: panggil orang dewasa, ajak menjauh, temani */}
      <Scene a={62.25} b={67.45}>
        <RuleCard n={3} icon={<Megaphone w={92} />} title="BANTU DENGAN AMAN" sub="nggak perlu jadi pahlawan sendirian" at={62.3} y={310} color="#FFF0C4" />
        {[
          { at: 62.52, icon: <PhoneHandset w={84} c={WARM} />, text: "panggil orang dewasa" },
          {
            at: 64.2,
            icon: (
              <svg width={96} height={80} viewBox="0 0 96 80">
                <path d="M8 40 L70 40 M50 18 L76 40 L50 62" fill="none" stroke={ACCENT} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ),
            text: "ajak dia menjauh",
          },
          { at: 65.6, icon: <Heart size={84} fill="#FF8FA3" />, text: "temani sesudahnya" },
        ].map((r, i) => (
          <At key={i} at={r.at} x={60} y={570 + i * 172}>
            <div style={{ width: 960, height: 146, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, padding: "0 30px", borderRadius: 32, background: i % 2 ? SOFT : "#FFFFFF", border: `6px solid ${C.ink}`, boxShadow: `0 8px 0 ${C.ink}` }}>
              <NumDot n={i + 1} size={66} bg={i === 2 ? WARM : ACCENT} />
              <div style={{ width: 100, display: "grid", placeItems: "center" }}>{r.icon}</div>
              <div style={{ fontFamily: HEAD, fontSize: 56, color: C.ink, lineHeight: 1 }}>{r.text}</div>
            </div>
          </At>
        ))}
      </Scene>

      {/* 21 — orang tua & guru: dengarkan, percayai dulu */}
      <Scene a={67.45} b={71.55}>
        <Room glow={0.45} wall="#F3EEFB">
          <Comforting x={150} y={140} scale={0.95} />
        </Room>
        <CPop at={67.76} y={330}>
          <Tag bg="#FFFFFF" size={44} rot={-2}>
            untuk orang tua & guru
          </Tag>
        </CPop>
        <Sticker at={69.38} y={1000} bg={WARM} color={C.ink} size={58} rotate={-2}>
          {"DENGARKAN & PERCAYAI DULU"}
        </Sticker>
      </Scene>

      {/* 22 — jangan nyalahin, jangan paksa detail, jangan labrak */}
      <Scene a={71.55} b={75.75}>
        <Sticker at={71.76} y={310} bg={CORAL} color={C.white} size={56} rotate={-2}>
          {"YANG SEBAIKNYA DIHINDARI"}
        </Sticker>
        <RuleCard
          icon={
            <Bubble w={96} fill="#FFFFFF">
              <div style={{ fontFamily: HEAD, fontSize: 40, color: CORAL, lineHeight: 1 }}>!</div>
            </Bubble>
          }
          title="NYALAHIN ANAK"
          at={71.9}
          y={470}
          color="#FFE3DE"
          bg="#FFFFFF"
          mark="no"
          markAt={72.4}
          h={170}
        />
        <RuleCard
          icon={
            <Bubble w={96} fill="#FFFFFF">
              <div style={{ fontFamily: HEAD, fontSize: 34, color: DEEP, lineHeight: 1 }}>???</div>
            </Bubble>
          }
          title="PAKSA CERITA DETAIL"
          at={72.78}
          y={670}
          color={SOFT}
          bg="#FFFFFF"
          mark="no"
          markAt={73.6}
          h={170}
          from="right"
        />
        <RuleCard icon={<Megaphone w={92} />} title="LABRAK PELAKUNYA" at={74.36} y={870} color={CREAM} bg="#FFFFFF" mark="no" markAt={74.9} h={170} />
      </Scene>

      {/* 23 — hubungi sekolah */}
      <Scene a={75.75} b={77.65}>
        <Panel y={430} h={540} at={75.8} bg="#F4F6FF">
          <div style={{ position: "absolute", left: 120, top: 90 }}>
            <School w={440} />
          </div>
          <At at={76.2} x={620} y={140}>
            <div style={{ width: 230, height: 230, borderRadius: "50%", background: WARM, border: `7px solid ${C.ink}`, display: "grid", placeItems: "center", rotate: `${8 * Math.sin(t * 6)}deg` }}>
              <PhoneHandset w={130} c="#FFFFFF" />
            </div>
          </At>
        </Panel>
        <Sticker at={75.98} y={1010} bg={ACCENT} color={C.white} size={62} rotate={-2}>
          {"HUBUNGI SEKOLAH"}
        </Sticker>
        <PopMark at={76.7} x={860} y={380} kind="ok" size={110} />
      </Scene>

      {/* 24 — TIP 4: simpan bukti */}
      <Scene a={77.65} b={82.0}>
        <RuleCard n={4} icon={<PhoneRec w={60} chat />} title="SIMPAN BUKTI" sub="buat laporan nanti" at={77.98} y={310} color={LAV} mark="ok" markAt={78.5} />
        <Panel y={580} h={480} at={78.2} bg="#FBFBFF">
          <IconCol at={78.92} x={20} el={<Calendar text="tgl" w={170} />} label={"catat\ntanggal"} />
          <IconCol at={79.92} x={330} el={<PhoneRec w={118} chat />} label={"screenshot\nchat"} />
          <IconCol at={81.03} x={640} el={<Camera w={200} />} label={"foto\nlukanya"} />
        </Panel>
      </Scene>

      {/* 25 — kekerasan fisik & bahaya: keselamatan dulu */}
      <Scene a={82.0} b={86.05}>
        <CPop at={82.28} y={330}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Warn w={84} />
            <Tag bg="#FFFFFF" size={42} rot={-2}>
              ada kekerasan fisik / bahaya?
            </Tag>
          </div>
        </CPop>
        <Golden k={0.6}>
          {t >= 82.5 && (
            <div style={{ position: "absolute", left: 500 - 170, top: 170, scale: String(interpolate(pop(t, 82.5, fps, 12, 150), [0, 1], [0.4, 1]) * (1 + 0.05 * shield * Math.sin(t * 4))) }}>
              <Shield w={340} />
            </div>
          )}
        </Golden>
        <Sticker at={84.84} y={1010} bg={WARM} color={C.ink} size={64} rotate={-2}>
          {"KESELAMATAN DULU"}
        </Sticker>
      </Scene>

      {/* 26 — ke puskesmas, lalu lapor polisi 110 */}
      <Scene a={86.05} b={89.85}>
        <Panel y={330} h={560} at={86.1} bg={SOFT}>
          <At at={86.3} x={50} y={90}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <Clinic w={250} />
              <div style={{ fontFamily: HEAD, fontSize: 48, color: C.ink }}>puskesmas</div>
            </div>
          </At>
          <At at={87.37} x={340} y={170}>
            <svg width={130} height={90} viewBox="0 0 80 60">
              <path d="M6 30 L60 30 M42 12 L64 30 L42 48" fill="none" stroke={ACCENT} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </At>
          <At at={87.68} x={500} y={60}>
            <div style={{ width: 400, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={{ width: 170, height: 170, borderRadius: "50%", background: "#DDEBFA", border: `7px solid ${C.ink}`, display: "grid", placeItems: "center" }}>
                <PhoneHandset w={100} c={ACCENT} />
              </div>
              <div style={{ fontFamily: HEAD, fontSize: 44, color: DEEP }}>lapor polisi</div>
            </div>
          </At>
        </Panel>
        {t >= 88.45 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", scale: String(interpolate(pop(t, 88.49, fps, 11, 200), [0, 1], [0.4, 1])) }}>
            <div style={{ display: "inline-block", fontFamily: HEAD, fontSize: 150, lineHeight: 1, color: C.white, background: ACCENT, padding: "6px 50px 16px", borderRadius: 40, border: `8px solid ${C.ink}`, boxShadow: `0 12px 0 ${C.ink}`, WebkitTextStroke: `12px ${C.ink}`, paintOrder: "stroke fill" }}>110</div>
          </div>
        )}
      </Scene>

      {/* 27 — kartu NOMOR BANTUAN (lama tampil): 110 · SAPA 129 (WA) · Healing119 ext. 8 */}
      <HelpCard from={89.85} to={103.15} />

      {/* 28 — kamu nggak sendirian (keemasan) */}
      <Scene a={103.15} b={106.3}>
        <Golden k={glowEnd}>
          <Comforting x={150} y={150} scale={0.92} />
          <Glint x={160} y={140} at={103.8} />
          <Glint x={820} y={170} s={0.8} at={104.0} ph={2} />
        </Golden>
        <FloatHearts at={103.6} />
        <Sticker at={105.0} y={930} bg="#FFFFFF" color={C.ink} size={60} rotate={-2}>
          {"KAMU NGGAK SENDIRIAN 💛"}
        </Sticker>
      </Scene>

      {/* 29 — itu bukan salahmu */}
      <Scene a={106.3} b={EP12.endStart}>
        <Golden>
          {t >= 106.45 && (
            <div style={{ position: "absolute", left: 500 - 170, top: 120, scale: String(interpolate(heartEnd, [0, 1], [0.3, 1]) * (1 + 0.04 * Math.sin(t * 3.5))), opacity: interpolate(heartEnd, [0, 0.3], [0, 1], clamp) }}>
              <Heart size={340} fill="#FFB347" />
            </div>
          )}
          <Glint x={220} y={170} at={106.8} />
          <Glint x={800} y={200} s={0.8} at={107.0} ph={2} />
          <Glint x={260} y={480} s={0.6} at={107.2} ph={4} />
          <Glint x={760} y={500} s={0.7} at={107.4} ph={1} />
        </Golden>
        <FloatHearts at={106.4} />
        <Sticker at={107.21} y={860} bg="#FFFFFF" color={C.ink} size={70} rotate={-2}>
          {"ITU BUKAN SALAHMU 🤍"}
        </Sticker>
      </Scene>

      {/* nomor bantuan ringkas di penutup, sebelum end card */}
      <HelpStrip from={103.4} to={EP12.endStart} />
    </AbsoluteFill>
  );
};

const W = warp.length ? warp : undefined;

export const Ep12: React.FC = () => (
  <Episode ep={12} accent={ACCENT} tint="#DCDDF4" words={words} endStart={W ? warpOldToNew(EP12.endStart, W) : EP12.endStart} revealAt={W ? warpOldToNew(EP12.revealAt, W) : EP12.revealAt} warp={W} flashes={[24.01]}>
    <Ep12Scenes />
  </Episode>
);

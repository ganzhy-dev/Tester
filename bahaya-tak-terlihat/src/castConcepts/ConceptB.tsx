import React from "react";
import { AbsoluteFill } from "remotion";
import { BODY, HEAD } from "../brand";
import { Cheeks, ConceptLineup, Eyes, Foot, Hand, INK, member, PalOverride, S, Smile } from "./shared";

/* KONSEP B "KEPALA BESAR" — VERSI FINAL (lolos audit kenyamanan penonton, lihat out/concepts/AUDIT.md)
 * kepala ±60% tinggi badan, badan mungil, kaki pendek (chibi super simpel).
 * Perubahan final: warna kulit bervariasi (rentang sawo matang Indonesia), Nayla didesain ulang
 * (wajah terbuka, hijab rapi), Bimo mata cerah + syal di leher, topi Sasa pakai hati (bukan palang merah).
 */

/** Rentang kulit Indonesia: kuning langsat -> sawo matang gelap. Dibagi acak terhadap peran, tanpa pola stereotip. */
export const SKIN_B = {
  langsat: "#E3B58C",
  terang: "#D49A6A",
  sawo: "#C98B5E",
  matang: "#AE7148",
  gelap: "#93603B",
} as const;

/** Palet final konsep B: [dominan, aksen, kulit] */
export const PAL_B = {
  gara: { main: "#D2553F", acc: "#9AA6AE", skin: SKIN_B.sawo },
  rara: { main: "#F2A33A", acc: "#5A3626", skin: SKIN_B.gelap },
  nayla: { main: "#93589F", acc: "#E8A951", skin: SKIN_B.terang },
  bimo: { main: "#2F7D6D", acc: "#E9773E", skin: SKIN_B.matang },
  sasa: { main: "#EE7B8E", acc: "#FFFFFF", skin: SKIN_B.langsat },
} satisfies PalOverride;

/** badan mungil trapesium membulat */
const Body: React.FC<{ fill: string; w?: number; top?: number }> = ({ fill, w = 92, top = 250 }) => (
  <path d={`M${150 - w / 2} ${top} L${150 + w / 2} ${top} Q${150 + w / 2 + 22} ${top + 70} ${150 + w / 2 + 14} ${top + 120} Q150 ${top + 134} ${150 - w / 2 - 14} ${top + 120} Q${150 - w / 2 - 22} ${top + 70} ${150 - w / 2} ${top} Z`} fill={fill} {...S} />
);

/** alis tebal pendek; tilt>0 = sudut dalam turun (yakin), tilt<0 = naik (ramah) */
const Brows: React.FC<{ x: number; y: number; gap: number; w?: number; tilt?: number }> = ({ x, y, gap, w = 18, tilt = 5 }) => (
  <g>
    <path d={`M${x - gap - w} ${y - tilt} Q${x - gap} ${y - tilt - 6} ${x - gap + w} ${y + tilt}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d={`M${x + gap + w} ${y - tilt} Q${x + gap} ${y - tilt - 6} ${x + gap - w} ${y + tilt}`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
  </g>
);

const Star: React.FC<{ x: number; y: number; r: number; fill: string; sw?: number }> = ({ x, y, r, fill, sw = 5 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.48 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)},${(y + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />;
};

const Heart: React.FC<{ x: number; y: number; s: number; fill: string }> = ({ x, y, s, fill }) => (
  <path d={`M${x} ${y + s * 0.9} C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.2} ${x} ${y - s * 0.45} C${x + s * 0.9} ${y - s * 1.2} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9} Z`} fill={fill} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

const Gara: React.FC = () => {
  const P = PAL_B.gara;
  return (
    <g>
      <Foot x={116} /> <Foot x={184} />
      <Body fill={P.main} w={124} />
      <Hand x={62} y={318} r={22} fill={P.skin} /> <Hand x={238} y={318} r={22} fill={P.skin} />
      <circle cx={150} cy={168} r={104} fill={P.skin} {...S} />
      {/* helm panci = "ksatria rumahan" (dipakai dengan bangga, bukan bahan ejekan) */}
      <rect x={-6} y={74} width={50} height={28} rx={14} fill={P.acc} {...S} />
      <rect x={256} y={74} width={50} height={28} rx={14} fill={P.acc} {...S} />
      <path d="M40 140 Q40 20 150 20 Q260 20 260 140 Z" fill={P.acc} {...S} />
      <path d="M78 104 Q84 58 128 44" fill="none" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
      <rect x={22} y={126} width={256} height={36} rx={18} fill={P.acc} {...S} />
      <circle cx={150} cy={14} r={15} fill={P.acc} {...S} />
      <Brows x={150} y={170} gap={40} w={17} tilt={-3} />
      <Eyes x={150} y={208} gap={40} r={28} />
      <Smile x={150} y={244} w={26} open />
    </g>
  );
};

const Rara: React.FC = () => {
  const P = PAL_B.rara;
  return (
    <g>
      <Foot x={124} w={24} /> <Foot x={176} w={24} />
      <Body fill={P.main} w={84} />
      <Hand x={88} y={316} r={18} fill={P.skin} /> <Hand x={212} y={316} r={18} fill={P.skin} />
      {/* kuncir tinggi */}
      <path d="M136 64 C116 4 166 -28 220 -12 C264 2 272 62 242 104 C234 58 208 34 180 46 C166 52 162 62 162 70 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={160} r={102} fill={P.skin} {...S} />
      <path d="M50 178 Q44 58 150 58 Q256 58 250 178 Q232 112 150 110 Q68 112 50 178 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={58} r={17} fill={P.main} {...S} />
      <Eyes x={150} y={184} gap={38} r={28} look={0.6} />
      <Smile x={150} y={226} w={16} />
    </g>
  );
};

/* ---------------------------------------------------------------- NAYLA (3 opsi) */
type NaylaPal = { main: string; acc: string; skin: string; inner?: string };

/** Hijab rapi: bingkai wajah oval terbuka, khimar menjuntai ke bahu, ujung depan meruncing di dada. */
const NaylaBase: React.FC<{ P: NaylaPal; hands?: [number, number, number, number]; children?: React.ReactNode; front?: React.ReactNode }> = ({ P, hands = [62, 332, 238, 332], children, front }) => (
  <g>
    <Foot x={120} /> <Foot x={180} />
    {/* khimar luar */}
    <path d="M150 50 C216 50 260 100 260 166 C260 214 244 244 228 266 Q254 322 246 384 Q150 400 54 384 Q46 322 72 266 C56 244 40 214 40 166 C40 100 84 50 150 50 Z" fill={P.main} {...S} />
    {/* lipatan depan (ujung runcing di dada) */}
    <path d="M78 248 Q150 296 222 248 Q204 322 150 340 Q96 322 78 248 Z" fill={P.inner ?? P.main} {...S} strokeWidth={8} />
    {children}
    <Hand x={hands[0]} y={hands[1]} r={19} fill={P.skin} /> <Hand x={hands[2]} y={hands[3]} r={19} fill={P.skin} />
    {/* ciput / dalaman: dua warna bila inner diisi */}
    <ellipse cx={150} cy={170} rx={86} ry={92} fill={P.inner ?? P.main} {...S} strokeWidth={8} />
    {/* wajah terbuka penuh */}
    <ellipse cx={150} cy={184} rx={74} ry={80} fill={P.skin} {...S} />
    {/* lipatan dagu: tanda hijab dililit rapi */}
    <path d="M86 236 Q150 286 214 236" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <Eyes x={150} y={186} gap={34} r={25} />
    <Cheeks x={150} y={224} gap={50} color="#E0607A" />
    <Smile x={150} y={226} w={15} />
    {front}
  </g>
);

/** (A) hijab warna lembut + kacamata kecil biasa + bros bintang */
export const NaylaA: React.FC<{ P?: NaylaPal }> = ({ P = { main: "#B5739F", acc: "#F2C14E", skin: SKIN_B.terang } }) => (
  <NaylaBase
    P={P}
    front={
      <g>
        {/* kacamata tipis, bening, pas di mata (tidak menutupi wajah) */}
        {[116, 184].map((x) => (
          <circle key={x} cx={x} cy={188} r={30} fill="none" stroke={INK} strokeWidth={6} />
        ))}
        <path d="M146 184 Q150 178 154 184" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <Star x={150} y={268} r={24} fill={P.acc} />
      </g>
    }
  />
);

/** (B) hijab + tongkat sendok kayu bercahaya — DEFAULT */
export const NaylaB: React.FC<{ P?: NaylaPal }> = ({ P = PAL_B.nayla }) => (
  <NaylaBase
    P={P}
    hands={[62, 332, 246, 318]}
    children={
      <g>
        {/* cahaya ujung sendok */}
        <circle cx={262} cy={96} r={54} fill="#FFE7A3" opacity={0.55} />
        <circle cx={262} cy={96} r={38} fill="#FFF3C9" opacity={0.7} />
        {/* gagang + kepala sendok kayu */}
        <path d="M244 336 L258 134" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M244 336 L258 134" stroke={P.acc} strokeWidth={11} strokeLinecap="round" />
        <ellipse cx={262} cy={98} rx={28} ry={38} fill={P.acc} {...S} />
        <ellipse cx={258} cy={92} rx={13} ry={20} fill="#FFFFFF" opacity={0.45} />
        {/* kilau kecil */}
        <path d="M212 46 l6 14 l14 6 l-14 6 l-6 14 l-6 -14 l-14 -6 l14 -6 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <path d="M300 150 l4 9 l9 4 l-9 4 l-4 9 l-4 -9 l-9 -4 l9 -4 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    }
  />
);

/** (C) hijab dua warna + buku mantra kecil */
export const NaylaC: React.FC<{ P?: NaylaPal }> = ({ P = { main: "#8E4E9B", acc: "#D9B8E6", inner: "#D9B8E6", skin: SKIN_B.terang } }) => (
  <NaylaBase
    P={P}
    hands={[104, 336, 196, 336]}
    front={
      <g transform="rotate(-6 150 318)">
        <rect x={98} y={286} width={104} height={74} rx={10} fill={P.main} {...S} strokeWidth={8} />
        <rect x={106} y={292} width={88} height={10} rx={4} fill="#FFFFFF" />
        <Star x={150} y={330} r={18} fill={P.acc} sw={4} />
        <Hand x={102} y={336} r={18} fill={P.skin} />
        <Hand x={198} y={336} r={18} fill={P.skin} />
      </g>
    }
  />
);

const Bimo: React.FC = () => {
  const P = PAL_B.bimo;
  return (
    <g>
      <Foot x={126} w={24} /> <Foot x={174} w={24} />
      <Body fill={P.main} w={80} top={256} />
      <Hand x={92} y={322} r={17} fill={P.skin} /> <Hand x={208} y={322} r={17} fill={P.skin} />
      {/* tudung hoodie: telinga kucing BULAT (bukan tanduk lancip) */}
      <path d="M64 112 Q40 24 70 10 Q100 0 140 64 Z" fill={P.main} {...S} />
      <path d="M236 112 Q260 24 230 10 Q200 0 160 64 Z" fill={P.main} {...S} />
      <path d="M78 82 Q68 40 82 32 Q96 30 112 58 Z" fill={P.acc} opacity={0.9} />
      <path d="M222 82 Q232 40 218 32 Q204 30 188 58 Z" fill={P.acc} opacity={0.9} />
      <circle cx={150} cy={158} r={106} fill={P.main} {...S} />
      <ellipse cx={150} cy={172} rx={76} ry={70} fill={P.skin} {...S} />
      {/* syal di LEHER, mulut tetap terlihat */}
      <path d="M200 236 C246 236 278 258 290 296 C266 288 240 280 206 270 Z" fill={P.acc} {...S} />
      <rect x={68} y={232} width={164} height={40} rx={20} fill={P.acc} {...S} />
      <Brows x={150} y={134} gap={34} w={16} tilt={3} />
      <Eyes x={150} y={168} gap={34} r={24} look={0.6} />
      <path d="M134 210 Q152 224 168 206" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

const Sasa: React.FC = () => {
  const P = PAL_B.sasa;
  return (
    <g>
      <Foot x={120} /> <Foot x={180} />
      <Body fill={P.main} w={100} />
      <Hand x={74} y={318} r={20} fill={P.skin} /> <Hand x={226} y={318} r={20} fill={P.skin} />
      {/* rambut bob merah muda */}
      <path d="M44 210 Q34 70 150 66 Q266 70 256 210 Q258 252 228 258 L72 258 Q42 252 44 210 Z" fill={P.main} {...S} />
      <ellipse cx={150} cy={184} rx={88} ry={82} fill={P.skin} {...S} />
      <path d="M62 160 Q90 96 150 96 Q210 96 238 160 Q196 128 150 130 Q104 128 62 160 Z" fill={P.main} {...S} />
      {/* topi perawat: lambang HATI (bukan palang merah — dilindungi UU 1/2018) */}
      <path d="M70 118 L30 2 Q150 -26 270 2 L230 118 Q150 100 70 118 Z" fill={P.acc} {...S} />
      <Heart x={150} y={56} s={30} fill={P.main} />
      <Eyes x={150} y={190} gap={36} r={26} />
      <Cheeks x={150} y={226} gap={56} color={P.main} />
      <Smile x={150} y={226} w={18} open />
    </g>
  );
};

export const CONCEPT_B = [
  member("gara", "helm panci ksatria", <Gara />),
  member("rara", "kuncir tinggi melengkung", <Rara />),
  member("nayla", "hijab rapi + sendok sakti", <NaylaB />),
  member("bimo", "tudung telinga kucing + syal", <Bimo />),
  member("sasa", "topi perawat hati + bob", <Sasa />),
];

export const ConceptB: React.FC<{ silhouette?: boolean }> = ({ silhouette }) => (
  <ConceptLineup code="B FINAL" title={"KEPALA BESAR"} tagline="Kepala 60% tinggi badan, badan mungil (chibi simpel)" members={CONCEPT_B} silhouette={silhouette} pal={PAL_B} />
);

/* ---------------------------------------------------------------- lembar opsi Nayla */
const NAYLA_OPTS = [
  { k: "A", C: NaylaA, color: "#B5739F", title: "KACAMATA KECIL", note: "hijab mauve lembut · kacamata tipis · bros bintang" },
  { k: "B", C: NaylaB, color: PAL_B.nayla.main, title: "SENDOK SAKTI", note: "hijab plum · sendok kayu bercahaya (tanpa kacamata)" },
  { k: "C", C: NaylaC, color: "#8E4E9B", title: "BUKU MANTRA", note: "hijab dua warna · buku mantra kecil" },
];

export const NaylaOptions: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #FFE7D1 0%, #FFE7D1 55%, #FFD9BC 100%)" }}>
    <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center" }}>
      <div style={{ display: "inline-block", background: INK, color: "#FFE7D1", fontFamily: BODY, fontWeight: 800, fontSize: 30, padding: "6px 22px 2px", borderRadius: 12, letterSpacing: 2 }}>KOS TIGA LAJUR · KONSEP B</div>
      <div style={{ fontFamily: HEAD, fontSize: 104, color: "#FFF8EF", WebkitTextStroke: `9px ${INK}`, paintOrder: "stroke", lineHeight: 1.05, marginTop: 14, textShadow: `0 8px 0 ${INK}` }}>OPSI NAYLA</div>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 34, color: "#7A4A36", marginTop: 6 }}>Hijab rapi, wajah terbuka, ciri ikonik di siluet</div>
    </div>
    {NAYLA_OPTS.map((o, i) => {
      const x = [190, 540, 890][i];
      const def = o.k === "B";
      return (
        <div key={o.k} style={{ position: "absolute", left: x - 165, top: 380, width: 330 }}>
          {def && (
            <div style={{ position: "absolute", top: -54, left: 0, width: 330, textAlign: "center" }}>
              <span style={{ background: "#C9F25A", border: `6px solid ${INK}`, borderRadius: 999, padding: "4px 18px 0", fontFamily: HEAD, fontSize: 32, color: INK }}>DEFAULT</span>
            </div>
          )}
          <div style={{ position: "absolute", left: 55, top: 436, width: 220, height: 34, borderRadius: "50%", background: "rgba(140,70,40,0.16)" }} />
          <svg width={330} height={462} viewBox="-8 -10 316 462" style={{ overflow: "visible", position: "relative" }}>
            <o.C />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 10 }}>
            <div style={{ background: o.color, border: `7px solid ${INK}`, borderRadius: 999, padding: "4px 26px 0", fontFamily: HEAD, fontSize: 46, color: "#FFF8EF", WebkitTextStroke: `2px ${INK}`, boxShadow: `0 7px 0 ${INK}` }}>OPSI {o.k}</div>
            <div style={{ marginTop: 14, fontFamily: BODY, fontWeight: 800, fontSize: 30, color: INK, lineHeight: 1 }}>{o.title}</div>
            <div style={{ marginTop: 6, fontFamily: BODY, fontWeight: 700, fontSize: 24, color: "#8A5A44", lineHeight: 1.15, textAlign: "center", padding: "0 6px" }}>{o.note}</div>
          </div>
          {/* uji siluet + uji layar HP (ukuran kecil) */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", gap: 26, marginTop: 56 }}>
            <svg width={196} height={274} viewBox="-8 -10 316 462" style={{ overflow: "visible", filter: "brightness(0)" }}>
              <o.C />
            </svg>
            <svg width={80} height={112} viewBox="-8 -10 316 462" style={{ overflow: "visible" }}>
              <o.C />
            </svg>
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 60, marginTop: 8, fontFamily: BODY, fontWeight: 800, fontSize: 20, color: "#8A5A44" }}>
            <span>siluet</span>
            <span>ukuran HP</span>
          </div>
        </div>
      );
    })}
    <div style={{ position: "absolute", left: 60, right: 60, top: 1700, background: "#FFF6EC", border: `7px solid ${INK}`, borderRadius: 28, padding: "18px 26px", fontFamily: BODY, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.25, textAlign: "center" }}>
      Pilihan: <b>B</b> — siluet paling unik (sendok menjulang), wajah 100% terbuka, nyambung tema dapur kos, tanpa kacamata besar ala Minion.
    </div>
  </AbsoluteFill>
);

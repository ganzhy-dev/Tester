import "../brand";
import React from "react";
import { AbsoluteFill } from "remotion";
import { BODY, C, HEAD } from "../brand";
import { CAST25, Cast25Name } from "../Cast25";
import { CastB, CASTB_VB, ExprB, HandsB, PAL_B, PoseB } from "../castConcepts/ConceptB";
import { SiHalus } from "../Characters";
import { contentShift } from "../Episode";
import { mix, PAL25 } from "../palette25";

/* ================================================================ STORYBOARD EP13 "KOS TIGA LAJUR" (2 PART) — ARAH HANGAT
 * Frame still untuk moodboard klien, bukan video penuh.
 * Revisi klien: TANPA neon/scanline. Palet A "Hangat terang" sebagai dasar (krem/peach, kayu, bayangan coklat-ungu),
 * malam hari dengan bohlam kuning hangat dari lorong kos (lampu dapur sengaja MATI: Bimo mau menyalakannya di Part 1).
 * Set sitkom 1 titik hilang: dinding belakang (jendela + bulan, rak piring, rak mi, kulkas kecil, kompor 2 tungku,
 * tabung gas di kolong), dinding kiri (pintu lorong + saklar), lantai ubin. Kamera per shot: wide / medium / close-up.
 * Tokoh: Konsep B "Kepala Besar" final (castConcepts/ConceptB), Si Halus varian lpg (flat).
 * UI game hanya aksen kecil. Teks & fakta HANYA dari data/scripts/ep13a.txt + ep13b.txt.
 * Zona teks y 300–1680 setelah geser 56 px.
 */

const P = PAL25.A;
const INK = P.ink;
const SHIFT = contentShift(13); // 56
const SHADOW = "rgba(74,38,70,0.38)"; // coklat-ungu lembut
const NIGHT = "#4A2C4E";
const BULB = "#FFC24A";
const WARM = "#FFD98A";
const GAS = "#9BD97E"; // kabut gas hijau lembut
const TANK = "#E8663D";
const WOOD = "#B9774A";
const WOOD_D = "#8A5232";
const TOP = "#F3E1C7";
const RED = "#E8443A";
const CREAM = P.panel;

/* ---------------------------------------------------------------- set dapur (koordinat dunia) */
const VX = 600;
const VY = 640; // titik hilang
const FL = 1170; // garis lantai dinding belakang
const BX = 260; // sudut dinding kiri-belakang
/** titik lantai: u = x di garis lantai belakang, y = kedalaman layar */
const fx = (u: number, y: number) => VX + ((u - VX) * (y - VY)) / (FL - VY);
/** dinding kiri: x layar → [y lantai, skala tinggi] */
const lw = (x: number): [number, number] => [FL + ((BX - x) * (FL - VY)) / (VX - BX), (VX - x) / (VX - BX)];
const lwPt = (x: number, v: number): [number, number] => {
  const [yb, k] = lw(x);
  return [x, yb - v * k];
};
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");
const S = { stroke: INK, strokeWidth: 6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** garis tebal gaya tokoh Konsep B (close-up tangan bulat) */
const SB = { ...S, strokeWidth: 12 };

const Floor: React.FC = () => {
  const rows: number[] = [FL];
  let y = FL;
  let d = 46;
  while (y < 2600) {
    y += d;
    d *= 1.22;
    rows.push(y);
  }
  const cols: number[] = [];
  for (let u = -1400; u <= 2600; u += 120) cols.push(u);
  const q: React.ReactNode[] = [];
  for (let r = 0; r < rows.length - 1; r++)
    for (let c = 0; c < cols.length - 1; c++) {
      const [y0, y1] = [rows[r], rows[r + 1]];
      const a: [number, number][] = [
        [fx(cols[c], y0), y0],
        [fx(cols[c + 1], y0), y0],
        [fx(cols[c + 1], y1), y1],
        [fx(cols[c], y1), y1],
      ];
      q.push(<polygon key={`${r}-${c}`} points={pts(a)} fill={(r + c) % 2 ? P.floorA : P.floorB} stroke={P.grout} strokeOpacity={0.35} strokeWidth={2} />);
    }
  return <g>{q}</g>;
};

/** tabung elpiji generik + regulator; (x, feet) = tengah bawah */
const TankG: React.FC<{ x: number; feet: number; h?: number; reg?: boolean; glow?: boolean; sw?: number }> = ({ x, feet, h = 170, reg = true, glow, sw }) => {
  const w = h * 0.62;
  const top = feet - h;
  return (
    <g {...S} strokeWidth={sw ?? Math.max(4, h / 36)}>
      {glow && <ellipse cx={x} cy={feet - h * 0.4} rx={w * 0.9} ry={h * 0.7} fill={GAS} opacity={0.35} stroke="none" />}
      <path d={`M${x - w * 0.34} ${top + h * 0.24} L${x - w * 0.3} ${top + 8} Q${x} ${top - 4} ${x + w * 0.3} ${top + 8} L${x + w * 0.34} ${top + h * 0.24} Z`} fill={mix(TANK, INK, 0.2)} />
      <rect x={x - w / 2} y={top + h * 0.2} width={w} height={h * 0.72} rx={w * 0.34} fill={TANK} />
      <rect x={x - w / 2} y={top + h * 0.5} width={w} height={h * 0.08} fill={mix(TANK, INK, 0.3)} />
      <path d={`M${x - w * 0.3} ${top + h * 0.32} Q${x - w * 0.35} ${top + h * 0.6} ${x - w * 0.28} ${top + h * 0.82}`} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={h / 22} />
      <rect x={x - w * 0.42} y={feet - h * 0.1} width={w * 0.84} height={h * 0.1} rx={6} fill={mix(TANK, INK, 0.35)} />
      {reg && (
        <g>
          <rect x={x - w * 0.22} y={top - h * 0.1} width={w * 0.44} height={h * 0.14} rx={8} fill="#D9D2E6" />
          <circle cx={x} cy={top - h * 0.03} r={h * 0.045} fill="#FFFFFF" strokeWidth={3} />
        </g>
      )}
    </g>
  );
};

/** mangkok mi goreng (cx, cy = tengah mulut mangkok) */
const MiBowlG: React.FC<{ cx: number; cy: number; s?: number; steam?: boolean }> = ({ cx, cy, s = 1, steam = true }) => (
  <g transform={`translate(${cx} ${cy}) scale(${s})`} {...S}>
    {steam && <path d="M-40 -46 Q-50 -80 -36 -104 M0 -50 Q-10 -86 6 -112 M40 -46 Q30 -80 44 -104" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />}
    <ellipse cx={0} cy={-6} rx={96} ry={30} fill="#F2B33D" />
    <path d="M-70 -14 Q-40 -34 -10 -12 Q20 -36 50 -12 Q66 -24 78 -10" fill="none" stroke="#C97E14" strokeWidth={6} />
    <circle cx={30} cy={-22} r={14} fill="#FFF3E2" />
    <circle cx={30} cy={-22} r={6} fill={C.yellow} strokeWidth={3} />
    <path d="M-100 0 Q-96 80 0 84 Q96 80 100 0 Z" fill="#F0606F" />
    <path d="M-84 30 Q0 54 84 30" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} />
    <rect x={-34} y={80} width={68} height={16} rx={6} fill="#B8404E" />
  </g>
);

/** bungkus mi instan generik */
const MiPack: React.FC<{ x: number; y: number; c: string; r?: number }> = ({ x, y, c, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} {...S} strokeWidth={4}>
    <path d="M-34 -50 L34 -50 L38 0 L-38 0 Z" fill={c} />
    <path d="M-34 -50 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l4 6" fill="none" strokeWidth={3} />
    <ellipse cx={0} cy={-24} rx={18} ry={10} fill="#F2B33D" strokeWidth={3} />
  </g>
);

type KitchenOpt = { lampOn?: boolean; tank?: "in" | "out"; note?: boolean; halus?: React.ReactNode; fog?: number; kitchenLight?: boolean };

const Kitchen: React.FC<KitchenOpt> = ({ tank = "in", note = false, fog = 0, kitchenLight = false }) => {
  const door: [number, number][] = [lwPt(60, 0), lwPt(200, 0), lwPt(200, 520), lwPt(60, 520)];
  const [swx, swy] = lwPt(232, 300);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="k13back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={P.wallTop} />
          <stop offset="1" stopColor={P.wallR} />
        </linearGradient>
        <linearGradient id="k13left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={P.wallL} />
          <stop offset="1" stopColor={mix(P.wallL, P.wallR, 0.6)} />
        </linearGradient>
        <linearGradient id="k13sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E2150" />
          <stop offset="1" stopColor="#4B3C7A" />
        </linearGradient>
        <radialGradient id="k13door" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFF4CF" />
          <stop offset="0.5" stopColor={WARM} />
          <stop offset="1" stopColor="#E8A04A" />
        </radialGradient>
        <linearGradient id="k13spill" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor={WARM} stopOpacity={0.55} />
          <stop offset="1" stopColor={WARM} stopOpacity={0} />
        </linearGradient>
        <linearGradient id="k13fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={GAS} stopOpacity={0} />
          <stop offset="1" stopColor={GAS} stopOpacity={0.75} />
        </linearGradient>
      </defs>
      {/* dinding belakang & kiri */}
      <rect x={BX} y={-900} width={1600} height={FL + 900} fill="url(#k13back)" />
      <polygon points={pts([[-600, -1300], [BX, -900], [BX, FL], lwPt(-600, 0)])} fill="url(#k13left)" />
      <line x1={BX} y1={-900} x2={BX} y2={FL} stroke={mix(P.wallR, INK, 0.25)} strokeWidth={5} />
      {/* plint kayu */}
      <rect x={BX} y={FL - 26} width={1600} height={26} fill={WOOD} stroke={INK} strokeWidth={4} />
      <polygon points={pts([lwPt(BX, 0), lwPt(BX, 26), lwPt(-600, 26), lwPt(-600, 0)])} fill={WOOD} stroke={INK} strokeWidth={4} />
      <Floor />

      {/* PINTU LORONG (dinding kiri) + bohlam lorong yang hangat */}
      <polygon points={pts([lwPt(48, -4), lwPt(212, -4), lwPt(212, 536), lwPt(48, 536)])} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      <polygon points={pts(door)} fill="url(#k13door)" stroke={INK} strokeWidth={4} />
      <line x1={130} y1={lwPt(130, 520)[1]} x2={130} y2={lwPt(130, 450)[1]} stroke={INK} strokeWidth={4} />
      <circle cx={130} cy={lwPt(130, 430)[1]} r={60} fill="#FFFFFF" opacity={0.45} />
      <circle cx={130} cy={lwPt(130, 430)[1]} r={20} fill={BULB} stroke={INK} strokeWidth={4} />
      {/* cahaya jatuh dari pintu */}
      <polygon points={pts([lwPt(60, 0), lwPt(200, 0), [760, 1380], [640, 1960]])} fill="url(#k13spill)" />
      {/* saklar di dinding kiri */}
      <polygon points={pts([[swx - 16, swy - 30], [swx + 16, swy - 40], [swx + 16, swy + 14], [swx - 16, swy + 24]])} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
      <polygon points={pts([[swx - 6, swy - 16], [swx + 6, swy - 20], [swx + 6, swy + 2], [swx - 6, swy + 6]])} fill="#E9E0D4" stroke={INK} strokeWidth={3} />

      {/* JENDELA MALAM + bulan */}
      <rect x={490} y={340} width={320} height={300} rx={10} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      <rect x={506} y={356} width={288} height={268} fill="url(#k13sky)" stroke={INK} strokeWidth={4} />
      <circle cx={730} cy={420} r={36} fill="#FFF3C4" />
      <circle cx={746} cy={410} r={34} fill="#2A2A5E" opacity={0.0} />
      {[
        [560, 400],
        [620, 470],
        [690, 520],
        [770, 560],
        [540, 560],
      ].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r={3.5} fill="#FFF3C4" />
      ))}
      <path d="M506 600 L560 560 L610 590 L660 548 L720 586 L794 556 L794 624 L506 624 Z" fill="#2A2350" />
      <line x1={650} y1={356} x2={650} y2={624} stroke={WOOD_D} strokeWidth={10} />
      <rect x={480} y={634} width={340} height={20} rx={6} fill={WOOD} stroke={INK} strokeWidth={4} />

      {/* rak mi instan di atas kulkas */}
      <rect x={290} y={690} width={180} height={16} rx={4} fill={WOOD} stroke={INK} strokeWidth={4} />
      <MiPack x={330} y={690} c="#F2C230" r={-4} />
      <MiPack x={400} y={690} c="#E8663D" r={3} />
      <g {...S} strokeWidth={4}>
        <rect x={436} y={640} width={30} height={50} rx={6} fill="#CFEFFF" />
        <rect x={436} y={632} width={30} height={12} rx={3} fill={RED} />
      </g>
      {/* KULKAS KECIL + magnet */}
      <g {...S}>
        <rect x={286} y={800} width={190} height={FL - 800 + 4} rx={18} fill="#F6F1EA" />
        <rect x={466} y={808} width={18} height={FL - 808} rx={6} fill="#D8CFC6" />
        <line x1={292} y1={900} x2={470} y2={900} strokeWidth={5} />
        <rect x={446} y={830} width={12} height={50} rx={5} fill="#BDB3AA" strokeWidth={4} />
        <rect x={446} y={920} width={12} height={80} rx={5} fill="#BDB3AA" strokeWidth={4} />
        <circle cx={320} cy={830} r={11} fill={RED} strokeWidth={3} />
        <rect x={350} y={940} width={58} height={70} fill="#FFF8D6" strokeWidth={3} transform="rotate(4 379 975)" />
        <circle cx={379} cy={940} r={8} fill={P.role.tank.main} strokeWidth={3} />
        <path d="M326 1040 l12 -18 l12 18 Z" fill={P.role.assassin.main} strokeWidth={3} />
        <rect x={388} y={1060} width={22} height={22} rx={4} fill={P.role.mage.main} strokeWidth={3} />
      </g>

      {/* RAK PIRING di dinding kanan atas meja */}
      <g {...S} strokeWidth={5}>
        <rect x={880} y={690} width={190} height={130} rx={10} fill="none" stroke={WOOD_D} strokeWidth={10} />
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse key={k} cx={905 + k * 34} cy={752} rx={14} ry={52} fill={k % 2 ? "#FFFFFF" : "#CFE7F5"} />
        ))}
        <rect x={874} y={812} width={202} height={14} rx={5} fill={WOOD} />
      </g>
      {/* bohlam dapur (MATI) */}
      <line x1={860} y1={-900} x2={860} y2={210} stroke={INK} strokeWidth={5} />
      <path d="M836 208 L884 208 L878 230 L842 230 Z" fill="#7A6C63" stroke={INK} strokeWidth={4} />
      <circle cx={860} cy={262} r={34} fill={kitchenLight ? BULB : "#E9E2D6"} stroke={INK} strokeWidth={5} />

      {/* MEJA DAPUR kayu */}
      <g {...S}>
        <rect x={520} y={975} width={700} height={FL - 975} fill={WOOD} />
        {/* bay terbuka di bawah kompor */}
        <rect x={640} y={1000} width={230} height={FL - 1010} rx={8} fill="#3A2230" />
        <rect x={890} y={1000} width={150} height={FL - 1010} rx={8} fill={mix(WOOD, "#FFFFFF", 0.1)} />
        <rect x={540} y={1000} width={84} height={FL - 1010} rx={8} fill={mix(WOOD, "#FFFFFF", 0.1)} />
        <circle cx={606} cy={1080} r={7} fill={WOOD_D} strokeWidth={3} />
        <circle cx={906} cy={1080} r={7} fill={WOOD_D} strokeWidth={3} />
        <rect x={505} y={944} width={730} height={34} rx={8} fill={TOP} />
        {/* lap tergantung di pengait */}
        <circle cx={1060} cy={990} r={8} fill="#8A93A6" strokeWidth={3} />
        <path d="M1040 994 L1080 994 L1086 1090 Q1062 1100 1036 1090 Z" fill="#7FB6FF" strokeWidth={4} />
        <path d="M1040 1030 L1082 1030 M1038 1060 L1084 1060" stroke="#FFFFFF" strokeWidth={5} />
      </g>
      {/* tabung di kolong + selang ke kompor */}
      {tank === "in" && (
        <g>
          <path d="M770 1016 C 820 1000, 830 990, 820 970" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d="M770 1016 C 820 1000, 830 990, 820 970" fill="none" stroke="#E9E4F2" strokeWidth={7} strokeLinecap="round" />
          <TankG x={755} feet={FL - 8} h={150} glow={fog > 0} />
        </g>
      )}
      {tank === "out" && <ellipse cx={755} cy={FL - 12} rx={56} ry={10} fill="none" stroke="#FFF3E2" strokeWidth={4} strokeDasharray="12 9" opacity={0.6} />}
      {/* KOMPOR 2 tungku + panci */}
      <g {...S}>
        <rect x={610} y={902} width={280} height={44} rx={10} fill="#3B3B4F" />
        <rect x={610} y={902} width={280} height={12} rx={6} fill="#5C6478" />
        <circle cx={660} cy={930} r={8} fill="#D9D2E6" strokeWidth={3} />
        <circle cx={840} cy={930} r={8} fill="#D9D2E6" strokeWidth={3} />
        <ellipse cx={800} cy={900} rx={48} ry={11} fill="#222230" strokeWidth={4} />
        {/* panci */}
        <path d="M630 816 L740 816 L732 896 Q685 906 638 896 Z" fill="#C9CEDA" />
        <ellipse cx={685} cy={816} rx={56} ry={13} fill="#E9ECF2" />
        <path d="M630 830 L606 824 M740 830 L764 824" strokeWidth={8} />
      </g>
      {note && (
        <g {...S} strokeWidth={4}>
          <rect x={900} y={860} width={74} height={70} fill={C.yellow} transform="rotate(-6 937 895)" />
          <path d="M912 884 L962 880 M912 902 L950 899 M912 918 L958 915" strokeWidth={3} transform="rotate(-6 937 895)" />
        </g>
      )}
      {/* kabut gas berat: ngumpul dekat lantai */}
      {fog > 0 && (
        <g opacity={fog}>
          <rect x={-600} y={FL - 60} width={2400} height={500} fill="url(#k13fog)" />
          {[180, 420, 660, 900, 1120].map((x, k) => (
            <ellipse key={k} cx={x} cy={FL + 40 + (k % 2) * 60} rx={220} ry={60} fill={GAS} opacity={0.35} />
          ))}
        </g>
      )}
    </svg>
  );
};

/* ---------------------------------------------------------------- tokoh (koordinat dunia) */
type Who = { id: Cast25Name; x: number; feet: number; size: number; ex: ExprB; pose: PoseB; facing?: "left" | "right"; o?: number; front?: React.ReactNode; hands?: HandsB };
const VB = CASTB_VB;
const Person: React.FC<Who> = ({ id, x, feet, size, ex, pose, facing, o = 1, front, hands }) => {
  const w = (size * VB.w) / VB.h;
  // cahaya dari pintu kiri → bayangan jatuh condong ke kanan
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
        <ellipse cx={x + size * 0.22} cy={feet + 6} rx={size * 0.3} ry={size * 0.055} fill={SHADOW} transform={`skewX(-30) translate(${(feet + 6) * 0.577} 0)`} />
        <ellipse cx={x} cy={feet + 4} rx={size * 0.22} ry={size * 0.05} fill={SHADOW} />
      </svg>
      <div style={{ position: "absolute", left: x - w / 2, top: feet - (size * (VB.feet - VB.y)) / VB.h, opacity: o }}>
        <CastB id={id} size={size} ex={ex} pose={pose} facing={facing} front={front} hands={hands} />
      </div>
    </>
  );
};

/** mangkok mi di depan badan, tangan memegang tepinya (koordinat tokoh) */
const BOWL_FRONT = <MiBowlG cx={150} cy={292} s={0.74} steam={false} />;
const BOWL_HANDS: HandsB = [78, 300, 222, 300];
/** tabung dibawa di depan badan (koordinat tokoh) */
const TANK_FRONT = <TankG x={150} feet={398} h={122} reg={false} sw={8} />;
const TANK_HANDS: HandsB = [104, 334, 196, 334];

const Halus: React.FC<{ x: number; feet: number; size: number; o?: number; hp?: number; timer?: string; mood?: "grin" | "laugh" | "scared" | "busted" | "sad"; creep?: boolean }> = ({ x, feet, size, o = 1, hp = 1, timer = "0:30", mood = "grin", creep = true }) => (
  <div style={{ position: "absolute", left: x - (size * 300) / 360 / 2, top: feet - size * 0.86, opacity: o }}>
    <SiHalus size={size} variant="lpg" mood={mood} creep={creep ? { hp, timer, aura: GAS } : false} />
  </div>
);

/** benda dunia di atas tokoh (mangkok mi, tabung dibawa, dsb) */
const WorldSvg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
    {children}
  </svg>
);

/** kamera: titik dunia (cx, cy) ditaruh di layar (540, 820), skala s */
const Camera: React.FC<{ s?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ s = 1, cx = 540, cy = 820, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - cx * s}px, ${820 - cy * s}px) scale(${s})` }}>{children}</div>
);

/** gelap malam + hangat dari pintu (layar) */
const NightLight: React.FC<{ lx?: number; ly?: number; k?: number }> = ({ lx = 140, ly = 900, k = 0.5 }) => (
  <>
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${lx}px ${ly}px, rgba(74,44,78,0) 0px, rgba(74,44,78,${k * 0.45}) 520px, rgba(40,20,44,${k}) 1300px)`, pointerEvents: "none" }} />
    <AbsoluteFill style={{ background: `radial-gradient(circle at ${lx}px ${ly}px, rgba(255,200,110,0.35) 0px, rgba(255,200,110,0) 640px)`, mixBlendMode: "screen", pointerEvents: "none" }} />
  </>
);

/** prop latar depan: gelap + blur (kedalaman) */
const Foreground: React.FC<{ kind: "stool" | "plant" | "kettle" | "doorframe"; side?: "left" | "right" }> = ({ kind, side = "left" }) => {
  const flip = side === "right" ? "translate(1080 0) scale(-1 1)" : undefined;
  const dark = "#2E1A2E";
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "blur(7px)", pointerEvents: "none" }}>
      <g transform={flip} fill={dark}>
        {kind === "stool" && (
          <g>
            <ellipse cx={120} cy={1560} rx={230} ry={70} />
            <rect x={-20} y={1560} width={40} height={400} />
            <rect x={220} y={1560} width={40} height={400} />
          </g>
        )}
        {kind === "plant" && (
          <g>
            <path d="M-40 1920 L-20 1700 L200 1700 L220 1920 Z" />
            <path d="M80 1710 Q-60 1500 -80 1380 Q40 1480 90 1640 Q90 1420 170 1300 Q170 1500 120 1690 Q240 1520 330 1480 Q250 1620 130 1710 Z" />
          </g>
        )}
        {kind === "kettle" && (
          <g>
            <rect x={-60} y={1640} width={360} height={60} rx={20} />
            <path d="M20 1640 Q20 1480 140 1470 Q260 1480 260 1640 Z" />
            <path d="M250 1560 Q330 1540 360 1480 L380 1500 Q350 1580 260 1600 Z" />
          </g>
        )}
        {kind === "doorframe" && <rect x={-40} y={0} width={110} height={1920} />}
      </g>
    </svg>
  );
};

/* ---------------------------------------------------------------- HUD (kecil, hangat) & teks */
const stroke = (px: number, col = INK): React.CSSProperties => ({ WebkitTextStroke: `${px}px ${col}`, paintOrder: "stroke fill" });
const roleText = (id: Cast25Name) => mix(P.role[CAST25[id].role].main, INK, 0.45); // >= 6:1 di atas krem

const Header: React.FC<{ part: 1 | 2; shot: number; cam: string }> = ({ part, shot, cam }) => (
  <div style={{ position: "absolute", top: 250, left: 50, right: 50, display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontFamily: BODY, fontWeight: 800 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "4px 20px", borderRadius: 999, background: "rgba(255,245,232,0.92)", border: `3px solid ${INK}`, color: INK, fontSize: 28 }}>
      <span>👁️</span>@bahayatakterlihat
    </div>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
      <div style={{ padding: "4px 20px", borderRadius: 999, background: P.accent, color: INK, border: `3px solid ${INK}`, fontSize: 28 }}>EP13 · PART {part}/2</div>
      <div style={{ padding: "0 12px", borderRadius: 10, background: "rgba(255,245,232,0.85)", color: P.textMuted, fontSize: 21, letterSpacing: 1.5 }}>
        SHOT {String(shot).padStart(2, "0")}/10 · {cam}
      </div>
    </div>
  </div>
);

/** subtitle besar TANPA nama: penutur ditandai warna teks peran (>= 6:1 di krem) + ekor balon ke arah tokoh.
 * tail = x layar tokoh yang bicara; null = tokoh di luar frame (tanpa ekor). */
const Sub: React.FC<{ who: Cast25Name; text: string; tail: number | null; top?: number; size?: number }> = ({ who, text, tail, top = 1345, size = 58 }) => {
  const tx = tail === null ? null : Math.max(110, Math.min(970, tail)) - 56;
  return (
    <div style={{ position: "absolute", top, left: 56, right: 56 }}>
      {tx !== null && (
        <svg width={120} height={70} viewBox="0 0 120 70" style={{ position: "absolute", left: tx - 60, top: -58, overflow: "visible", zIndex: 1 }}>
          <path d="M28 66 L60 6 L92 66" fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <rect x={20} y={64} width={80} height={14} fill={CREAM} />
        </svg>
      )}
      <div style={{ position: "relative", background: CREAM, border: `6px solid ${INK}`, borderRadius: 30, padding: "28px 34px 26px", boxShadow: `0 10px 0 ${INK}, 0 18px 40px rgba(40,20,44,0.45)` }}>
        <div style={{ fontFamily: HEAD, fontSize: size, lineHeight: 1.12, color: roleText(who) }}>{text}</div>
      </div>
    </div>
  );
};

const Chip: React.FC<{ x: number; y: number; bg?: string; color?: string; size?: number; rot?: number; children: React.ReactNode; anchor?: "left" | "center" | "right" }> = ({ x, y, bg = CREAM, color = INK, size = 30, rot = 0, children, anchor = "left" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      translate: anchor === "center" ? "-50% 0" : anchor === "right" ? "-100% 0" : undefined,
      rotate: `${rot}deg`,
      background: bg,
      color,
      border: `4px solid ${INK}`,
      borderRadius: 14,
      padding: "2px 14px",
      boxShadow: `0 5px 0 ${INK}`,
      fontFamily: HEAD,
      fontSize: size,
      whiteSpace: "nowrap",
      letterSpacing: 0.5,
    }}
  >
    {children}
  </div>
);

const Big: React.FC<{ y: number; text: string; color?: string; size?: number; rot?: number; x?: number }> = ({ y, text, color = P.title, size = 140, rot = 0, x = 540 }) => (
  <div style={{ position: "absolute", top: y, left: x, translate: "-50% 0", rotate: `${rot}deg`, fontFamily: HEAD, fontSize: size, lineHeight: 1, color, whiteSpace: "nowrap", ...stroke(20), filter: `drop-shadow(0 9px 0 ${INK})` }}>{text}</div>
);

/** kartu langkah aman (hangat, sederhana, layak simpan) */
const SafeCard: React.FC<{ title: string; steps: [string, string, string?][]; top: number }> = ({ title, steps, top }) => (
  <div style={{ position: "absolute", top, left: 60, right: 60, background: CREAM, border: `6px solid ${INK}`, borderRadius: 30, boxShadow: `0 10px 0 ${INK}, 0 20px 40px rgba(40,20,44,0.4)`, overflow: "hidden" }}>
    <div style={{ background: P.accent, borderBottom: `5px solid ${INK}`, padding: "8px 26px", fontFamily: HEAD, fontSize: 44, color: INK, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span>{title}</span>
      <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 24, background: INK, color: CREAM, borderRadius: 999, padding: "0 14px" }}>simpan 🔖</span>
    </div>
    <div style={{ padding: "14px 24px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
      {steps.map(([head, desc, tag], k) => (
        <div key={k} style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ width: 62, height: 62, flexShrink: 0, borderRadius: 18, background: k === steps.length - 1 ? P.role.tank.neon : P.role.mage.neon, border: `4px solid ${INK}`, fontFamily: HEAD, fontSize: 38, display: "flex", alignItems: "center", justifyContent: "center", color: INK }}>{k + 1}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: HEAD, fontSize: 40, lineHeight: 1.05, color: INK }}>
              {head} {tag && <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 20, color: P.textMuted, verticalAlign: "middle" }}>· {tag}</span>}
            </span>
            <span style={{ fontFamily: BODY, fontWeight: 700, fontSize: 27, lineHeight: 1.15, color: P.textMuted }}>{desc}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

/* ---------------------------------------------------------------- close-up khusus */
/** close-up saklar: tangan Bimo mau pencet, tangan Nayla menahan pergelangan */
const SwitchClose: React.FC = () => {
  const bimo = PAL_B.bimo;
  const nay = PAL_B.nayla;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="sc13wall" cx="0.1" cy="0.45" r="1.1">
          <stop offset="0" stopColor={mix(P.wallL, "#FFFFFF", 0.3)} />
          <stop offset="0.6" stopColor={P.wallL} />
          <stop offset="1" stopColor={mix(P.wallL, NIGHT, 0.55)} />
        </radialGradient>
      </defs>
      <rect x={0} y={-100} width={1080} height={2100} fill="url(#sc13wall)" />
      {/* tepi kusen pintu (foreground kiri) */}
      <rect x={-20} y={-100} width={120} height={2100} fill={WOOD_D} stroke={INK} strokeWidth={6} />
      {/* bayangan tangan di dinding */}
      <path d="M1100 560 L640 760 L560 820 L640 860 L1100 760 Z" fill={SHADOW} opacity={0.55} transform="translate(40 60)" />
      {/* pelat saklar besar */}
      <g {...S} strokeWidth={8}>
        <rect x={300} y={640} width={230} height={330} rx={30} fill="#FFFFFF" />
        <rect x={362} y={710} width={106} height={190} rx={18} fill="#EDE6DC" />
        <path d="M372 720 L458 720 L458 800 L372 800 Z" fill="#FFFFFF" strokeWidth={5} />
        <circle cx={330} cy={668} r={7} fill="#BDB3AA" strokeWidth={3} />
        <circle cx={500} cy={942} r={7} fill="#BDB3AA" strokeWidth={3} />
      </g>
      {/* tangan bulat Bimo (lengan hoodie teal + manset jingga) dari kanan, jari kecil menuju saklar */}
      <g {...SB}>
        <path d="M1160 560 Q920 640 760 712" fill="none" stroke={INK} strokeWidth={150} strokeLinecap="round" />
        <path d="M1160 560 Q920 640 760 712" fill="none" stroke={bimo.main} strokeWidth={128} strokeLinecap="round" />
        <rect x={720} y={650} width={70} height={140} rx={30} fill={bimo.acc} transform="rotate(-22 755 720)" />
        <rect x={500} y={714} width={130} height={56} rx={28} fill={bimo.skin} transform="rotate(-18 600 742)" />
        <circle cx={650} cy={740} r={88} fill={bimo.skin} />
        <path d="M612 694 Q640 680 668 690" fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.4} />
      </g>
      {/* tangan bulat Nayla (lengan plum) dari bawah menahan pergelangan Bimo */}
      <g {...SB}>
        <path d="M880 1460 L860 930" fill="none" stroke={INK} strokeWidth={156} strokeLinecap="round" />
        <path d="M880 1460 L860 930" fill="none" stroke={nay.main} strokeWidth={134} strokeLinecap="round" />
        <path d="M812 1240 Q876 1262 940 1240" fill="none" stroke={mix(nay.main, "#FFFFFF", 0.35)} strokeWidth={12} />
        <circle cx={850} cy={760} r={88} fill={nay.skin} />
        <ellipse cx={812} cy={668} rx={34} ry={26} fill={nay.skin} transform="rotate(-40 812 668)" />
      </g>
      {/* garis aksi */}
      <g stroke={INK} strokeWidth={8} strokeLinecap="round">
        <line x1={880} y1={630} x2={940} y2={580} />
        <line x1={900} y1={690} x2={980} y2={670} />
        <line x1={600} y1={980} x2={560} y2={1040} />
      </g>
    </svg>
  );
};

/** close-up tes air sabun di teras (tempat terbuka) */
const SoapClose: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="so13sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1E2150" />
        <stop offset="1" stopColor="#5B3F72" />
      </linearGradient>
      <radialGradient id="so13lamp" cx="0.8" cy="0.25" r="0.7">
        <stop offset="0" stopColor={WARM} stopOpacity={0.85} />
        <stop offset="1" stopColor={WARM} stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* latar teras kos malam (blur jauh) */}
    <g style={{ filter: "blur(5px)" }}>
      <rect x={0} y={0} width={1080} height={1100} fill="url(#so13sky)" />
      <circle cx={220} cy={420} r={50} fill="#FFF3C4" />
      <rect x={0} y={700} width={1080} height={420} fill="#7A4B4E" />
      <path d="M0 760 L1080 760" stroke="#5A3438" strokeWidth={30} />
      {[80, 260, 440, 620, 800, 980].map((x) => (
        <rect key={x} x={x} y={760} width={22} height={300} fill="#5A3438" />
      ))}
      <path d="M760 820 Q720 700 780 640 Q820 740 800 820 Z M820 820 Q860 680 940 660 Q880 760 850 830 Z" fill="#3E7A4A" />
    </g>
    <rect x={0} y={0} width={1080} height={1920} fill="url(#so13lamp)" />
    {/* lantai teras */}
    <rect x={0} y={1080} width={1080} height={900} fill="#C98A6A" />
    {[1160, 1280, 1440].map((y) => (
      <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#A86F55" strokeWidth={4} />
    ))}
    {/* bahu tabung + regulator + selang, besar */}
    <ellipse cx={460} cy={1290} rx={320} ry={50} fill={SHADOW} />
    <g {...S} strokeWidth={9}>
      <path d="M180 1300 Q180 1000 300 960 L620 960 Q740 1000 740 1300 Z" fill={TANK} />
      <path d="M230 1240 Q220 1080 290 1010" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={16} />
      <rect x={400} y={880} width={120} height={100} rx={12} fill="#8A93A6" />
      <rect x={330} y={700} width={270} height={190} rx={36} fill="#D9D2E6" />
      <circle cx={440} cy={795} r={58} fill="#FFFFFF" />
      <line x1={440} y1={795} x2={474} y2={764} strokeWidth={8} />
      <rect x={590} y={752} width={110} height={78} rx={12} fill="#8A93A6" />
      <path d="M700 790 C 820 790, 900 720, 1100 560" fill="none" stroke={INK} strokeWidth={70} />
      <path d="M700 790 C 820 790, 900 720, 1100 560" fill="none" stroke="#E9E4F2" strokeWidth={52} />
      <rect x={688} y={756} width={44} height={70} rx={8} fill="#5C6478" />
    </g>
    {/* air sabun + gelembung di sambungan selang */}
    <ellipse cx={720} cy={792} rx={90} ry={64} fill="#CFEFFF" opacity={0.5} />
    {[
      [706, 730, 30],
      [760, 700, 20],
      [676, 676, 16],
      [790, 650, 26],
      [728, 626, 14],
      [680, 600, 20],
      [770, 580, 12],
      [720, 540, 18],
    ].map(([x, y, r], k) => (
      <g key={k}>
        <circle cx={x} cy={y} r={r} fill="rgba(220,245,255,0.35)" stroke="#FFFFFF" strokeWidth={5} />
        <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} />
        <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.22} fill="#FFFFFF" />
      </g>
    ))}
    {/* tangan bulat Nayla (lengan plum) memegang kuas sabun */}
    <g {...SB}>
      <path d="M1180 1320 L960 1050" fill="none" stroke={INK} strokeWidth={150} strokeLinecap="round" />
      <path d="M1180 1320 L960 1050" fill="none" stroke={PAL_B.nayla.main} strokeWidth={128} strokeLinecap="round" />
      <g transform="rotate(-38 820 900)" strokeWidth={8}>
        <rect x={800} y={830} width={46} height={190} rx={14} fill={C.orange} />
        <rect x={792} y={800} width={62} height={40} fill="#8A93A6" />
        <path d="M792 800 L798 740 L848 740 L854 800 Z" fill="#F7E7C6" />
      </g>
      <circle cx={912} cy={1000} r={78} fill={PAL_B.nayla.skin} />
      <ellipse cx={858} cy={952} rx={30} ry={24} fill={PAL_B.nayla.skin} transform="rotate(-38 858 952)" />
    </g>
    {/* mangkok air sabun */}
    <g {...S}>
      <path d="M80 1400 Q90 1520 220 1520 Q350 1520 360 1400 Z" fill="#7FB6FF" />
      <ellipse cx={220} cy={1400} rx={140} ry={30} fill="#CFEFFF" />
      {[150, 210, 270].map((x, k) => (
        <circle key={k} cx={x} cy={1384 - (k % 2) * 16} r={14} fill="#FFFFFF" strokeWidth={3} />
      ))}
    </g>
  </svg>
);

/* ================================================================ SHOT */
const Shot: React.FC<{ shot: number }> = ({ shot }) => {
  switch (shot) {
    /* ---------- PART 1 ---------- */
    case 1: // WIDE establishing
      return (
        <>
          <Camera s={0.92} cx={600} cy={900}>
            <Kitchen fog={0.25} />
            <Person id="rara" x={560} feet={1420} size={600} ex="shocked" pose="cheer" front={BOWL_FRONT} hands={BOWL_HANDS} />
          </Camera>
          <NightLight lx={120} ly={900} k={0.55} />
          <Foreground kind="stool" side="right" />
          <Chip x={60} y={370} bg={C.yellow} size={34} rot={-3}>
            MISI: FARMING MI 🍜
          </Chip>
          <Header part={1} shot={1} cam="WIDE" />
          <Sub who="rara" tail={503} text="Misi farming mi goreng, eh, kok dapurnya bau gas?!" />
        </>
      );
    case 2: // MEDIUM, di depan kompor
      return (
        <>
          <Camera s={1.45} cx={720} cy={1000}>
            <Kitchen fog={0.95} />
            <Halus x={915} feet={1172} size={190} o={0.5} timer="0:01" />
            <Person id="rara" x={560} feet={1330} size={520} ex="think" pose="think" facing="right" />
            <WorldSvg>
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M${760} ${1080 - k * 26} q -30 -30 -60 -10 t -60 -10 t -60 -20`} fill="none" stroke={GAS} strokeWidth={7} strokeLinecap="round" opacity={0.9} />
              ))}
            </WorldSvg>
          </Camera>
          <NightLight lx={-200} ly={1000} k={0.5} />
          <Chip x={1030} y={560} anchor="right" bg="#2E1A2E" color={GAS} size={30}>
            ⏱ SPAWN 0:01
          </Chip>
          <Chip x={1030} y={612} anchor="right" bg={GAS} size={28} rot={-2}>
            SI HALUS GAS BOCOR
          </Chip>
          <Header part={1} shot={2} cam="MEDIUM" />
          <Chip x={1030} y={1150} anchor="right" bg={GAS} size={30} rot={-2}>
            ⬇ gas ngumpul dekat lantai
          </Chip>
          <Sub who="rara" tail={308} text="Udah kebuka semua! Tapi kok baunya masih nempel di bawah?" />
        </>
      );
    case 3: // CLOSE-UP tangan & saklar
      return (
        <>
          <SwitchClose />
          <NightLight lx={0} ly={800} k={0.35} />
          <Big y={420} x={600} text="JANGAN!" color={RED} size={150} rot={-5} />
          <Chip x={600} y={1080} anchor="center" size={32}>
            lampu · kipas · colokan
          </Chip>
          <Chip x={1030} y={1230} anchor="right" bg="#CFEFFF" size={24}>
            ⏸ freeze
          </Chip>
          <Header part={1} shot={3} cam="CLOSE-UP" />
          <Sub who="nayla" tail={860} text="Tangannya jauhin dari saklar. Pelan-pelan dulu." />
        </>
      );
    case 4: // MEDIUM-WIDE, semua menoleh ke kolong kompor
      return (
        <>
          <Camera s={1.05} cx={620} cy={960}>
            <Kitchen fog={0.7} />
            <Halus x={850} feet={1172} size={150} o={0.85} creep={false} />
            <Person id="nayla" x={470} feet={1270} size={420} ex="think" pose="think" facing="right" />
            <Person id="bimo" x={330} feet={1420} size={520} ex="panic" pose="panic" facing="right" />
            <Person id="rara" x={640} feet={1440} size={530} ex="shocked" pose="point" facing="right" />
          </Camera>
          <NightLight lx={60} ly={900} k={0.72} />
          <Foreground kind="plant" side="right" />
          <Big y={560} text="?" size={150} color={GAS} x={930} rot={10} />
          <div style={{ position: "absolute", top: 380, left: 60, rotate: "-3deg", background: C.yellow, border: `6px solid ${INK}`, borderRadius: 22, padding: "6px 24px", boxShadow: `0 8px 0 ${INK}` }}>
            <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 24, color: INK, letterSpacing: 3 }}>BERSAMBUNG</div>
            <div style={{ fontFamily: HEAD, fontSize: 56, lineHeight: 1, color: INK }}>Part 2 jam 19.00 👀</div>
          </div>
          <Header part={1} shot={4} cam="MEDIUM-WIDE" />
          <Sub who="rara" tail={561} size={54} text="Terus bocornya dari mana? Selang? Regulator? Spawn-nya di mana?" />
        </>
      );
    /* ---------- PART 2 ---------- */
    case 5: // RECAP close ke kolong
      return (
        <>
          <Camera s={2.3} cx={760} cy={1060}>
            <Kitchen fog={0.85} />
            <Halus x={860} feet={1172} size={150} o={0.75} timer="?" />
          </Camera>
          <NightLight lx={-400} ly={1000} k={0.75} />
          <Big y={430} text="?" size={240} color={GAS} x={300} rot={-8} />
          <Chip x={1030} y={400} anchor="right" bg={C.yellow} size={32} rot={3}>
            ⏪ recap Part 1
          </Chip>
          <Header part={2} shot={5} cam="CLOSE · RECAP" />
          <Sub who="rara" tail={null} text="Bau gas masih ada, sumbernya belum ketemu!" />
        </>
      );
    case 6: // MEDIUM, kartu aman
      return (
        <>
          <Camera s={1.25} cx={650} cy={1040}>
            <Kitchen fog={0.3} />
            <Person id="gara" x={880} feet={1360} size={470} ex="normal" pose="idle" facing="left" />
            <Person id="nayla" x={400} feet={1380} size={470} ex="happy" pose="point" facing="right" />
          </Camera>
          <NightLight lx={-100} ly={1000} k={0.5} />
          <SafeCard
            top={380}
            title="CARA AMAN: BAU GAS"
            steps={[
              ["Jangan pencet saklar", "Lampu, kipas, colokan: jangan dulu.", "Part 1"],
              ["Buka pintu & jendela", "Tetap tenang, buka lebar-lebar.", "Part 1"],
              ["Lepas regulator pelan", "Lalu tabung ke tempat terbuka."],
            ]}
          />
          <Header part={2} shot={6} cam="MEDIUM" />
          <Sub who="nayla" tail={227} text="Lepas regulatornya pelan-pelan dulu." />
        </>
      );
    case 7: // WIDE, Gara bawa tabung ke pintu
      return (
        <>
          <Camera s={0.95} cx={560} cy={940}>
            <Kitchen tank="out" />
            <Person id="nayla" x={860} feet={1330} size={430} ex="happy" pose="idle" facing="left" />
            <Person id="gara" x={420} feet={1420} size={600} ex="happy" pose="carry" facing="left" front={TANK_FRONT} hands={TANK_HANDS} />
          </Camera>
          <NightLight lx={110} ly={900} k={0.5} />
          <Foreground kind="doorframe" />
          <Chip x={130} y={520} bg={C.yellow} size={30} rot={-4}>
            ← tempat terbuka
          </Chip>
          <Chip x={540} y={600} bg={P.role.tank.neon} size={28}>
            🛡 TANK
          </Chip>
          <Header part={2} shot={7} cam="WIDE" />
          <Sub who="gara" tail={407} text="Udah. Tabungnya Abang bawa ke tempat terbuka." />
        </>
      );
    case 8: // CLOSE-UP gelembung sabun di luar
      return (
        <>
          <SoapClose />
          <NightLight lx={900} ly={500} k={0.3} />
          <Big y={400} text="BOCOR TERDETEKSI" size={84} color={RED} rot={-3} />
          <Chip x={60} y={560} bg="#CFEFFF" size={28} rot={-4}>
            air sabun · 30 detik
          </Chip>
          <Header part={2} shot={8} cam="CLOSE-UP" />
          <Sub who="rara" tail={null} text="Ada gelembung! Di sambungan selang!" />
        </>
      );
    case 9: // MEDIUM, kertas tanggal + menang
      return (
        <>
          <Camera s={1.4} cx={780} cy={1030}>
            <Kitchen tank="out" note />
            <Halus x={1010} feet={1250} size={170} o={0.5} hp={0} timer="0:00" mood="busted" />
            <Person id="gara" x={560} feet={1380} size={460} ex="happy" pose="cheer" facing="right" />
            <Person id="rara" x={860} feet={1350} size={420} ex="happy" pose="point" facing="right" />
          </Camera>
          <NightLight lx={-200} ly={900} k={0.42} />
          <div style={{ position: "absolute", top: 380, left: 60, rotate: "-3deg", background: P.accent, border: `6px solid ${INK}`, borderRadius: 22, padding: "4px 26px", boxShadow: `0 8px 0 ${INK}` }}>
            <span style={{ fontFamily: HEAD, fontSize: 64, color: INK }}>MISI AMAN! ✨</span>
          </div>
          <Chip x={1030} y={410} anchor="right" bg={C.yellow} size={28} rot={4}>
            BUFF: ANTI LUPA
          </Chip>
          <div style={{ position: "absolute", top: 510, left: 60, background: CREAM, border: `4px solid ${INK}`, borderRadius: 18, padding: "8px 18px", boxShadow: `0 6px 0 ${INK}`, fontFamily: HEAD, fontSize: 30, lineHeight: 1.25, color: INK }}>
            Selang: ganti 2–3 th
            <br />
            Regulator: 3–5 th
            <br />
            <span style={{ color: roleText("nayla") }}>Pakai tanda SNI</span>
          </div>
          <Header part={2} shot={9} cam="MEDIUM" />
          <Sub who="gara" tail={232} text="Nah. Buff anti lupa aktif." />
        </>
      );
    case 10: // WIDE, loop ke mi + CTA
      return (
        <>
          <Camera s={0.95} cx={600} cy={930}>
            <Kitchen note />
            <Person id="gara" x={250} feet={1360} size={470} ex="happy" pose="idle" facing="right" />
            <Person id="nayla" x={930} feet={1360} size={470} ex="happy" pose="point" facing="left" />
            <Person id="rara" x={600} feet={1430} size={580} ex="happy" pose="cheer" front={BOWL_FRONT} hands={BOWL_HANDS} />
          </Camera>
          <NightLight lx={110} ly={900} k={0.45} />
          <Foreground kind="kettle" side="left" />
          <div style={{ position: "absolute", top: 380, left: 100, right: 100 }}>
            <div style={{ background: "#FFFFFF", border: `6px solid ${INK}`, borderRadius: 28, padding: "10px 22px", boxShadow: `0 8px 0 ${INK}`, display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 62, height: 62, borderRadius: 999, background: P.accent, border: `4px solid ${INK}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>💬</div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 24, color: P.textMuted }}>Tulis di komen:</span>
                <span style={{ fontFamily: HEAD, fontSize: 68, lineHeight: 1, color: INK }}>UDAH CEK ✅</span>
              </div>
            </div>
          </div>
          <Chip x={540} y={1262} anchor="center" bg="rgba(255,245,232,0.92)" color={P.textMuted} size={22}>
            Follow @bahayatakterlihat biar bahaya nggak kelihatan jadi kelihatan
          </Chip>
          <Header part={2} shot={10} cam="WIDE" />
          <Sub who="nayla" tail={853} text="Udah cek selang gas di rumahmu? Tulis UDAH CEK di komen." />
        </>
      );
    default:
      return null;
  }
};

export const Ep13Frame: React.FC<{ shot: number }> = ({ shot }) => (
  <AbsoluteFill style={{ background: NIGHT, overflow: "hidden" }}>
    <AbsoluteFill style={{ translate: `0px ${SHIFT}px` }}>
      <Shot shot={shot} />
    </AbsoluteFill>
  </AbsoluteFill>
);

export const EP13_BOARD_SHOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

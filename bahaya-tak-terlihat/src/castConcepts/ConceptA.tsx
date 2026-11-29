import React from "react";
import { Cheeks, ConceptLineup, Cross, Eyes, Foot, Hand, member, PAL, S, SKIN, Smile } from "./shared";

/* KONSEP A "KAPSUL": badan kapsul/kacang tanpa leher, wajah langsung di badan, tangan bulat kecil (gaya maskot/stiker). */

const Gara: React.FC = () => {
  const P = PAL.gara;
  return (
    <g>
      <Foot x={112} /> <Foot x={188} />
      <rect x={58} y={150} width={184} height={246} rx={92} fill={P.main} {...S} />
      <Hand x={48} y={300} r={24} /> <Hand x={252} y={300} r={24} />
      <ellipse cx={150} cy={250} rx={64} ry={50} fill={SKIN} {...S} />
      {/* helm panci raksasa: kubah + bibir + gagang samping */}
      <rect x={0} y={112} width={44} height={26} rx={13} fill={P.acc} {...S} />
      <rect x={256} y={112} width={44} height={26} rx={13} fill={P.acc} {...S} />
      <path d="M44 186 Q44 66 150 66 Q256 66 256 186 Z" fill={P.acc} {...S} />
      <rect x={26} y={172} width={248} height={32} rx={16} fill={P.acc} {...S} />
      <circle cx={150} cy={58} r={15} fill={P.acc} {...S} />
      <Eyes x={150} y={246} gap={30} r={22} />
      <Smile x={150} y={274} w={20} open />
    </g>
  );
};

const Rara: React.FC = () => {
  const P = PAL.rara;
  return (
    <g>
      <Foot x={124} w={24} /> <Foot x={176} w={24} />
      {/* kuncir tinggi melengkung ke kanan */}
      <path d="M140 112 C118 40 166 -6 222 12 C266 28 270 92 238 138 C232 92 206 62 178 78 C166 86 162 98 162 112 Z" fill={P.acc} {...S} />
      <rect x={90} y={112} width={120} height={284} rx={60} fill={P.main} {...S} />
      <Hand x={84} y={296} r={18} /> <Hand x={216} y={296} r={18} />
      <ellipse cx={150} cy={206} rx={50} ry={46} fill={SKIN} {...S} />
      <path d="M90 196 Q88 104 150 104 Q212 104 210 196 Q196 152 150 152 Q104 152 90 196 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={108} r={15} fill={P.main} {...S} />
      <Eyes x={150} y={200} gap={23} r={18} look={0.6} />
      <Smile x={150} y={228} w={14} />
    </g>
  );
};

const Nayla: React.FC = () => {
  const P = PAL.nayla;
  return (
    <g>
      <Foot x={118} /> <Foot x={182} />
      {/* hijab = kapsul yang melebar jadi jubah */}
      <path d="M150 88 C210 88 230 140 230 196 C230 262 264 322 264 366 Q264 396 236 396 L64 396 Q36 396 36 366 C36 322 70 262 70 196 C70 140 90 88 150 88 Z" fill={P.main} {...S} />
      <Hand x={44} y={322} r={19} /> <Hand x={256} y={322} r={19} />
      <ellipse cx={150} cy={196} rx={56} ry={60} fill={SKIN} {...S} />
      {/* kacamata bulat besar, menonjol keluar siluet kepala */}
      <line x1={140} y1={190} x2={160} y2={190} stroke={P.acc} strokeWidth={9} />
      {[98, 202].map((x) => (
        <g key={x}>
          <circle cx={x} cy={192} r={48} fill="#FFFFFF" opacity={0.35} />
          <circle cx={x} cy={192} r={48} fill="none" stroke="#140B24" strokeWidth={20} />
          <circle cx={x} cy={192} r={48} fill="none" stroke={P.acc} strokeWidth={9} />
        </g>
      ))}
      <Eyes x={150} y={192} gap={52} r={20} />
      <Smile x={150} y={234} w={12} />
    </g>
  );
};

const Bimo: React.FC = () => {
  const P = PAL.bimo;
  return (
    <g>
      <Foot x={124} w={24} /> <Foot x={176} w={24} />
      {/* hoodie bertelinga runcing */}
      <path d="M100 178 L84 62 L148 132 Z" fill={P.main} {...S} />
      <path d="M200 178 L216 62 L152 132 Z" fill={P.main} {...S} />
      <rect x={94} y={122} width={112} height={274} rx={56} fill={P.main} {...S} />
      <Hand x={88} y={300} r={17} /> <Hand x={212} y={300} r={17} />
      <ellipse cx={150} cy={214} rx={42} ry={38} fill={SKIN} {...S} />
      {/* syal-masker jingga + ekor berkibar */}
      <path d="M196 238 C238 232 268 258 280 300 C256 290 232 282 200 270 Z" fill={P.acc} {...S} />
      <rect x={86} y={230} width={128} height={40} rx={20} fill={P.acc} {...S} />
      <Eyes x={150} y={204} gap={20} r={16} lid={SKIN} look={0.8} />
    </g>
  );
};

const Sasa: React.FC = () => {
  const P = PAL.sasa;
  return (
    <g>
      <Foot x={118} /> <Foot x={182} />
      <rect x={80} y={140} width={140} height={256} rx={70} fill={P.main} {...S} />
      <Hand x={74} y={300} r={20} /> <Hand x={226} y={300} r={20} />
      <ellipse cx={150} cy={232} rx={56} ry={50} fill={SKIN} {...S} />
      {/* topi perawat besar melebar ke atas */}
      <path d="M74 176 L34 64 Q150 36 266 64 L226 176 Q150 158 74 176 Z" fill={P.acc} {...S} />
      <Cross x={150} y={110} s={30} color={P.main} />
      <Eyes x={150} y={228} gap={26} r={20} />
      <Cheeks x={150} y={256} gap={42} color={P.main} />
      <Smile x={150} y={256} w={16} open />
    </g>
  );
};

export const CONCEPT_A = [
  member("gara", "helm panci raksasa", <Gara />),
  member("rara", "kuncir tinggi melengkung", <Rara />),
  member("nayla", "hijab jubah + kacamata bulat", <Nayla />),
  member("bimo", "hoodie bertelinga + syal", <Bimo />),
  member("sasa", "topi perawat lebar", <Sasa />),
];

export const ConceptA: React.FC<{ silhouette?: boolean }> = ({ silhouette }) => (
  <ConceptLineup code="A" title={"KAPSUL"} tagline="Badan kacang tanpa leher, gaya stiker maskot" members={CONCEPT_A} silhouette={silhouette} />
);

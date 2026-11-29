import React from "react";
import { Cheeks, ConceptLineup, Cross, Eyes, Foot, Hand, member, PAL, S, SKIN, Smile } from "./shared";

/* KONSEP B "KEPALA BESAR": kepala ±60% tinggi badan, badan mungil, kaki pendek (chibi super simpel). */

/** badan mungil trapesium membulat */
const Body: React.FC<{ fill: string; w?: number; top?: number }> = ({ fill, w = 92, top = 250 }) => (
  <path d={`M${150 - w / 2} ${top} L${150 + w / 2} ${top} Q${150 + w / 2 + 22} ${top + 70} ${150 + w / 2 + 14} ${top + 120} Q150 ${top + 134} ${150 - w / 2 - 14} ${top + 120} Q${150 - w / 2 - 22} ${top + 70} ${150 - w / 2} ${top} Z`} fill={fill} {...S} />
);

const Gara: React.FC = () => {
  const P = PAL.gara;
  return (
    <g>
      <Foot x={116} /> <Foot x={184} />
      <Body fill={P.main} w={124} />
      <Hand x={62} y={318} r={22} /> <Hand x={238} y={318} r={22} />
      <circle cx={150} cy={168} r={104} fill={SKIN} {...S} />
      {/* helm panci raksasa */}
      <rect x={-6} y={74} width={50} height={28} rx={14} fill={P.acc} {...S} />
      <rect x={256} y={74} width={50} height={28} rx={14} fill={P.acc} {...S} />
      <path d="M40 140 Q40 20 150 20 Q260 20 260 140 Z" fill={P.acc} {...S} />
      <rect x={22} y={126} width={256} height={36} rx={18} fill={P.acc} {...S} />
      <circle cx={150} cy={14} r={15} fill={P.acc} {...S} />
      <Eyes x={150} y={204} gap={40} r={30} />
      <Smile x={150} y={240} w={22} open />
    </g>
  );
};

const Rara: React.FC = () => {
  const P = PAL.rara;
  return (
    <g>
      <Foot x={124} w={24} /> <Foot x={176} w={24} />
      <Body fill={P.main} w={84} />
      <Hand x={88} y={316} r={18} /> <Hand x={212} y={316} r={18} />
      {/* kuncir tinggi */}
      <path d="M136 64 C116 4 166 -28 220 -12 C264 2 272 62 242 104 C234 58 208 34 180 46 C166 52 162 62 162 70 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={160} r={102} fill={SKIN} {...S} />
      <path d="M50 178 Q44 58 150 58 Q256 58 250 178 Q232 112 150 110 Q68 112 50 178 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={58} r={17} fill={P.main} {...S} />
      <Eyes x={150} y={184} gap={38} r={28} look={0.6} />
      <Smile x={150} y={226} w={16} />
    </g>
  );
};

const Nayla: React.FC = () => {
  const P = PAL.nayla;
  return (
    <g>
      <Foot x={120} /> <Foot x={180} />
      {/* hijab: lingkaran besar menjuntai jadi badan */}
      <path d="M150 48 C206 48 246 92 246 156 C246 206 232 238 220 262 Q246 330 236 382 Q150 398 64 382 Q54 330 80 262 C68 238 54 206 54 156 C54 92 94 48 150 48 Z" fill={P.main} {...S} />
      <Hand x={60} y={330} r={19} /> <Hand x={240} y={330} r={19} />
      <ellipse cx={150} cy={170} rx={70} ry={80} fill={SKIN} {...S} />
      <line x1={140} y1={170} x2={160} y2={170} stroke={P.acc} strokeWidth={10} />
      {[90, 210].map((x) => (
        <g key={x}>
          <circle cx={x} cy={172} r={56} fill="#FFFFFF" opacity={0.35} />
          <circle cx={x} cy={172} r={56} fill="none" stroke="#140B24" strokeWidth={22} />
          <circle cx={x} cy={172} r={56} fill="none" stroke={P.acc} strokeWidth={10} />
        </g>
      ))}
      <Eyes x={150} y={172} gap={60} r={25} />
      <Smile x={150} y={226} w={14} />
    </g>
  );
};

const Bimo: React.FC = () => {
  const P = PAL.bimo;
  return (
    <g>
      <Foot x={126} w={24} /> <Foot x={174} w={24} />
      <Body fill={P.main} w={80} top={256} />
      <Hand x={92} y={322} r={17} /> <Hand x={208} y={322} r={17} />
      {/* tudung hoodie bertelinga */}
      <path d="M66 110 L52 -6 L136 60 Z" fill={P.main} {...S} />
      <path d="M234 110 L248 -6 L164 60 Z" fill={P.main} {...S} />
      <circle cx={150} cy={158} r={106} fill={P.main} {...S} />
      <ellipse cx={150} cy={170} rx={70} ry={62} fill={SKIN} {...S} />
      <path d="M210 214 C252 210 282 236 292 278 C268 268 244 260 214 248 Z" fill={P.acc} {...S} />
      <rect x={72} y={202} width={156} height={48} rx={24} fill={P.acc} {...S} />
      <Eyes x={150} y={160} gap={34} r={24} lid={SKIN} look={0.8} />
    </g>
  );
};

const Sasa: React.FC = () => {
  const P = PAL.sasa;
  return (
    <g>
      <Foot x={120} /> <Foot x={180} />
      <Body fill={P.main} w={100} />
      <Hand x={74} y={318} r={20} /> <Hand x={226} y={318} r={20} />
      {/* rambut bob merah muda */}
      <path d="M44 210 Q34 70 150 66 Q266 70 256 210 Q258 252 228 258 L72 258 Q42 252 44 210 Z" fill={P.main} {...S} />
      <ellipse cx={150} cy={184} rx={88} ry={82} fill={SKIN} {...S} />
      <path d="M62 160 Q90 96 150 96 Q210 96 238 160 Q196 128 150 130 Q104 128 62 160 Z" fill={P.main} {...S} />
      {/* topi perawat besar */}
      <path d="M70 118 L30 2 Q150 -26 270 2 L230 118 Q150 100 70 118 Z" fill={P.acc} {...S} />
      <Cross x={150} y={52} s={30} color={P.main} />
      <Eyes x={150} y={190} gap={36} r={26} />
      <Cheeks x={150} y={226} gap={56} color={P.main} />
      <Smile x={150} y={226} w={18} open />
    </g>
  );
};

export const CONCEPT_B = [
  member("gara", "helm panci raksasa", <Gara />),
  member("rara", "kuncir tinggi melengkung", <Rara />),
  member("nayla", "hijab bulat + kacamata besar", <Nayla />),
  member("bimo", "tudung bertelinga + syal", <Bimo />),
  member("sasa", "topi perawat + rambut bob", <Sasa />),
];

export const ConceptB: React.FC<{ silhouette?: boolean }> = ({ silhouette }) => (
  <ConceptLineup code="B" title={"KEPALA BESAR"} tagline="Kepala 60% tinggi badan, badan mungil (chibi simpel)" members={CONCEPT_B} silhouette={silhouette} />
);

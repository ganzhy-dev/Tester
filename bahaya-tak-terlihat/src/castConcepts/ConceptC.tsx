import React from "react";
import { Cheeks, ConceptLineup, Cross, Eyes, Foot, Hand, member, PAL, S, SKIN, Smile } from "./shared";

/* KONSEP C "BENTUK GEOMETRIS": tiap tokoh satu bentuk dasar berbeda.
 * tank = kotak, marksman = segitiga, mage = bulat, assassin = belah ketupat, support = hati. */

const Gara: React.FC = () => {
  const P = PAL.gara;
  return (
    <g>
      <Foot x={100} w={34} /> <Foot x={200} w={34} />
      <rect x={42} y={150} width={216} height={238} rx={34} fill={P.main} {...S} />
      <Hand x={34} y={300} r={24} /> <Hand x={266} y={300} r={24} />
      <rect x={78} y={196} width={144} height={108} rx={30} fill={SKIN} {...S} />
      {/* panci kotak dengan gagang */}
      <rect x={-4} y={104} width={48} height={28} rx={14} fill={P.acc} {...S} />
      <rect x={256} y={104} width={48} height={28} rx={14} fill={P.acc} {...S} />
      <rect x={42} y={76} width={216} height={100} rx={16} fill={P.acc} {...S} />
      <rect x={24} y={160} width={252} height={32} rx={16} fill={P.acc} {...S} />
      <rect x={124} y={50} width={52} height={30} rx={12} fill={P.acc} {...S} />
      <Eyes x={150} y={238} gap={34} r={24} />
      <Smile x={150} y={272} w={22} open />
    </g>
  );
};

const Rara: React.FC = () => {
  const P = PAL.rara;
  return (
    <g>
      <Foot x={110} /> <Foot x={190} />
      {/* kuncir dari puncak */}
      <path d="M142 96 C120 30 166 -12 220 6 C262 20 268 80 238 124 C230 80 204 52 178 68 C166 76 160 88 160 98 Z" fill={P.acc} {...S} />
      <path d="M150 84 Q160 84 166 98 L274 360 Q282 386 254 388 L46 388 Q18 386 26 360 L134 98 Q140 84 150 84 Z" fill={P.main} {...S} />
      <Hand x={60} y={318} r={18} /> <Hand x={240} y={318} r={18} />
      <circle cx={150} cy={250} r={58} fill={SKIN} {...S} />
      <path d="M92 252 Q90 190 150 190 Q210 190 208 252 Q196 222 150 222 Q104 222 92 252 Z" fill={P.acc} {...S} />
      <circle cx={150} cy={94} r={15} fill={P.acc} {...S} />
      <Eyes x={150} y={258} gap={23} r={18} look={0.6} />
      <Smile x={150} y={286} w={13} />
    </g>
  );
};

const Nayla: React.FC = () => {
  const P = PAL.nayla;
  return (
    <g>
      <Foot x={112} /> <Foot x={188} />
      <circle cx={150} cy={256} r={132} fill={P.main} {...S} />
      <Hand x={22} y={300} r={19} /> <Hand x={278} y={300} r={19} />
      <circle cx={150} cy={236} r={72} fill={SKIN} {...S} />
      <line x1={136} y1={232} x2={164} y2={232} stroke={P.acc} strokeWidth={10} />
      {[100, 200].map((x) => (
        <g key={x}>
          <circle cx={x} cy={234} r={46} fill="#FFFFFF" opacity={0.35} />
          <circle cx={x} cy={234} r={46} fill="none" stroke="#140B24" strokeWidth={21} />
          <circle cx={x} cy={234} r={46} fill="none" stroke={P.acc} strokeWidth={10} />
        </g>
      ))}
      <Eyes x={150} y={234} gap={50} r={21} />
      <Smile x={150} y={282} w={13} />
    </g>
  );
};

const Bimo: React.FC = () => {
  const P = PAL.bimo;
  return (
    <g>
      <Foot x={124} w={24} /> <Foot x={176} w={24} />
      {/* telinga hoodie di bahu atas belah ketupat */}
      <path d="M94 150 L70 44 L140 104 Z" fill={P.main} {...S} />
      <path d="M206 150 L230 44 L160 104 Z" fill={P.main} {...S} />
      <path d="M150 62 Q158 62 164 72 L260 222 Q266 232 260 242 L164 378 Q150 396 136 378 L40 242 Q34 232 40 222 L136 72 Q142 62 150 62 Z" fill={P.main} {...S} />
      <Hand x={46} y={290} r={17} /> <Hand x={254} y={290} r={17} />
      <ellipse cx={150} cy={196} rx={50} ry={42} fill={SKIN} {...S} />
      <path d="M220 228 C252 228 276 252 286 290 C262 280 240 272 214 262 Z" fill={P.acc} {...S} />
      <rect x={70} y={216} width={160} height={42} rx={21} fill={P.acc} {...S} />
      <Eyes x={150} y={188} gap={23} r={18} lid={SKIN} look={0.8} />
    </g>
  );
};

const Sasa: React.FC = () => {
  const P = PAL.sasa;
  return (
    <g>
      <Foot x={112} /> <Foot x={188} />
      <path d="M150 384 C62 322 24 262 24 204 C24 144 66 112 104 112 C126 112 142 124 150 140 C158 124 174 112 196 112 C234 112 276 144 276 204 C276 262 238 322 150 384 Z" fill={P.main} {...S} />
      <Hand x={30} y={276} r={19} /> <Hand x={270} y={276} r={19} />
      <circle cx={150} cy={226} r={60} fill={SKIN} {...S} />
      {/* topi perawat besar di lekuk hati */}
      <path d="M84 150 L52 40 Q150 14 248 40 L216 150 Q150 134 84 150 Z" fill={P.acc} {...S} />
      <Cross x={150} y={88} s={28} color={P.main} />
      <Eyes x={150} y={224} gap={26} r={20} />
      <Cheeks x={150} y={254} gap={42} color={P.main} />
      <Smile x={150} y={254} w={15} open />
    </g>
  );
};

export const CONCEPT_C = [
  member("gara", "KOTAK + panci kotak", <Gara />),
  member("rara", "SEGITIGA + kuncir tinggi", <Rara />),
  member("nayla", "BULAT + kacamata besar", <Nayla />),
  member("bimo", "BELAH KETUPAT + telinga", <Bimo />),
  member("sasa", "HATI + topi perawat", <Sasa />),
];

export const ConceptC: React.FC<{ silhouette?: boolean }> = ({ silhouette }) => (
  <ConceptLineup code="C" title={"BENTUK GEOMETRIS"} tagline="Satu bentuk dasar beda untuk tiap peran" members={CONCEPT_C} silhouette={silhouette} />
);

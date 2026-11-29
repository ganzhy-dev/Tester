import "./brand";
import React from "react";
import { AbsoluteFill } from "remotion";
import { BODY, C, HEAD } from "./brand";
import { CAST, CastExpression, CastName, CastPose } from "./Cast";
import { SiHalus } from "./Characters";
import { HPBar, MiniMap, ROLE_COLOR, ROLE_LABEL, SkillCard, VictoryBanner } from "./GameUI";

const BG = "radial-gradient(ellipse 90% 70% at 50% 45%, #FFEFD9 0%, #F6CFA4 70%, #EBB27E 100%)";

const Plate: React.FC<{ id: CastName }> = ({ id }) => {
  const c = CAST[id];
  const [col] = ROLE_COLOR[c.role];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: -6 }}>
      <div
        style={{
          fontFamily: HEAD,
          fontSize: 40,
          color: C.white,
          background: col,
          border: `5px solid ${C.ink}`,
          borderRadius: 16,
          padding: "0 18px",
          boxShadow: `0 6px 0 ${C.ink}`,
          WebkitTextStroke: `7px ${C.ink}`,
          paintOrder: "stroke fill",
          whiteSpace: "nowrap",
        }}
      >
        {c.name}
      </div>
      <div style={{ marginTop: 10, fontFamily: BODY, fontWeight: 800, fontSize: 24, color: C.ink, letterSpacing: 2 }}>{ROLE_LABEL[c.role]}</div>
      <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 22, color: "#6A4A3A", marginTop: -6 }}>{c.tag}</div>
    </div>
  );
};

const Slot: React.FC<{ id: CastName; expression: CastExpression; pose: CastPose; hp: number; mana: number; facing?: "left" | "right"; size?: number }> = ({
  id,
  expression,
  pose,
  hp,
  mana,
  facing,
  size = 400,
}) => {
  const Comp = CAST[id].C;
  return (
    <div style={{ width: 340, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <HPBar hp={hp} mana={mana} width={230} level={5} style={{ position: "relative", zIndex: 2 }} />
      <div style={{ height: size, display: "flex", alignItems: "flex-end", justifyContent: "center", marginTop: -Math.round(size * 0.16) }}>
        <Comp size={size} expression={expression} pose={pose} facing={facing} seed={id.length} />
      </div>
      <Plate id={id} />
    </div>
  );
};

/** Still 1080x1920: lineup pemeran tetap + contoh UI game. */
export const CastLineup: React.FC = () => (
  <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
    <AbsoluteFill
      style={{
        background: "repeating-linear-gradient(0deg, rgba(200,255,61,0.10) 0 3px, transparent 3px 9px)",
      }}
    />
    <div style={{ position: "absolute", top: 70, left: 0, right: 0, textAlign: "center" }}>
      <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 34, color: "#8A4A2A", letterSpacing: 6 }}>PEMERAN TETAP</div>
      <div
        style={{
          fontFamily: HEAD,
          fontSize: 118,
          lineHeight: 1,
          color: C.yellow,
          WebkitTextStroke: `18px ${C.ink}`,
          paintOrder: "stroke fill",
        }}
      >
        KOS TIGA LAJUR
      </div>
    </div>
    <div style={{ position: "absolute", top: 262, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 0 }}>
      <Slot id="gara" expression="happy" pose="idle" hp={1} mana={0.6} />
      <Slot id="rara" expression="normal" pose="point" hp={0.7} mana={0.8} />
      <Slot id="nayla" expression="think" pose="think" hp={0.85} mana={1} facing="left" />
    </div>
    <div style={{ position: "absolute", top: 790, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 0 }}>
      <Slot id="bimo" expression="normal" pose="idle" hp={0.45} mana={0.5} />
      <Slot id="sasa" expression="happy" pose="cheer" hp={1} mana={0.9} />
      <div style={{ width: 340, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ height: 410, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <SiHalus size={290} variant="gas" creep={{ hp: 0.8, timer: "0:30" }} />
        </div>
        <div style={{ marginTop: 22, fontFamily: HEAD, fontSize: 40, color: C.white, background: "#5C6478", border: `5px solid ${C.ink}`, borderRadius: 16, padding: "0 18px", boxShadow: `0 6px 0 ${C.ink}`, WebkitTextStroke: `7px ${C.ink}`, paintOrder: "stroke fill" }}>
          SI HALUS
        </div>
        <div style={{ marginTop: 10, fontFamily: BODY, fontWeight: 800, fontSize: 24, color: C.ink, letterSpacing: 2 }}>MONSTER KOS</div>
      </div>
    </div>
    <div style={{ position: "absolute", top: 1490, left: 40, display: "flex", flexDirection: "column", gap: 18 }}>
      <SkillCard icon="tank" name="Tameng Panci" desc="Tahan bahaya buat teman" cooldown={8} cdLeft={0.4} width={330} />
      <SkillCard icon="mage" name="Sendok Sakti" desc="Info aman, langsung ngerti" cooldown={5} width={330} />
    </div>
    <div style={{ position: "absolute", top: 1490, left: 400, display: "flex", flexDirection: "column", gap: 18 }}>
      <SkillCard icon="support" name="Plester Kilat" desc="P3K duluan, panik belakangan" cooldown={12} cdLeft={0.75} width={330} />
      <SkillCard icon="assassin" name="Jalan Pintas" desc="Cepat... tapi aman nggak?" cooldown={3} width={330} />
    </div>
    <div style={{ position: "absolute", top: 1484, right: 34 }}>
      <MiniMap
        size={262}
        markers={[
          { x: 0.08, y: 0.5, kind: "ally", label: "G" },
          { x: 0.42, y: 0.5, kind: "ally", color: ROLE_COLOR.marksman[0], label: "R" },
          { x: 0.7, y: 0.85, kind: "ally", color: ROLE_COLOR.support[0] },
          { x: 0.5, y: 0.15, kind: "halus" },
          { x: 0.86, y: 0.5, kind: "goal" },
        ]}
      />
    </div>
    <div style={{ position: "absolute", top: 1318, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <VictoryBanner text="MISI AMAN!" width={720} />
    </div>
  </AbsoluteFill>
);

/** Still uji: semua ekspresi & pose per tokoh. */
const SHEET: [CastExpression, CastPose][] = [
  ["normal", "idle"],
  ["happy", "cheer"],
  ["shocked", "point"],
  ["panic", "panic"],
  ["think", "think"],
  ["sad", "idle"],
];
export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{ background: BG, padding: "30px 0" }}>
    {(Object.keys(CAST) as CastName[]).map((id) => {
      const Comp = CAST[id].C;
      return (
        <div key={id} style={{ display: "flex", justifyContent: "center", height: 370, alignItems: "flex-end" }}>
          {SHEET.map(([e, p]) => (
            <div key={e} style={{ width: 178, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Comp size={250} expression={e} pose={p} />
              <div style={{ fontFamily: BODY, fontWeight: 800, fontSize: 20, color: C.ink }}>
                {e}/{p}
              </div>
            </div>
          ))}
        </div>
      );
    })}
  </AbsoluteFill>
);

/** Still 1080x1080: Si Halus mode creep (beberapa varian). */
export const HalusCreep: React.FC = () => (
  <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
    <div style={{ position: "absolute", top: 40, left: 0, right: 0, textAlign: "center", fontFamily: HEAD, fontSize: 70, color: C.yellow, WebkitTextStroke: `12px ${C.ink}`, paintOrder: "stroke fill" }}>
      SI HALUS: MODE MONSTER KOS
    </div>
    <div style={{ position: "absolute", top: 260, left: 330 }}>
      <SiHalus size={470} variant="gas" creep />
    </div>
    <div style={{ position: "absolute", top: 640, left: 40 }}>
      <SiHalus size={300} variant="heat" mood="laugh" creep={{ hp: 0.4, timer: "1:15" }} />
    </div>
    <div style={{ position: "absolute", top: 640, left: 780 }}>
      <SiHalus size={300} variant="sunyi" mood="sad" creep={{ hp: 0.15, timer: "0:05", aura: "#9FC2FF" }} />
    </div>
    <div style={{ position: "absolute", top: 250, left: 40 }}>
      <SiHalus size={260} variant="load" mood="scared" creep={{ hp: 0.7, timer: "0:45", aura: C.orange }} />
    </div>
  </AbsoluteFill>
);

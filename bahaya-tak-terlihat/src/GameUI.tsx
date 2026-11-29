import "./brand";
import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, HEAD } from "./brand";

/* ================================================================ GAME UI (generik)
 * Elemen antarmuka "game arena" ORISINAL untuk seri Kos Tiga Lajur.
 * Sengaja generik: tidak memakai teks, warna khas, ikon, atau logo game tertentu.
 */

export type Role = "tank" | "marksman" | "mage" | "assassin" | "support";

/** warna peran: [utama, gelap, terang] */
export const ROLE_COLOR: Record<Role, [string, string, string]> = {
  tank: ["#4F7FB8", "#2F5684", "#BFD6F2"],
  marksman: ["#FF8A3D", "#D9621C", "#FFD3B0"],
  mage: ["#8E5BE8", "#6539C2", "#DCCBFF"],
  assassin: ["#2F6B4C", "#1D4532", "#A9D9BE"],
  support: ["#FF6FA8", "#DB4A86", "#FFD0E2"],
};

export const ROLE_LABEL: Record<Role, string> = {
  tank: "TANK",
  marksman: "MARKSMAN",
  mage: "MAGE",
  assassin: "ASSASSIN",
  support: "SUPPORT",
};

/** Ikon peran generik (perisai, panah, bintang, belati, plus) sebagai <g>, pusat (0,0), radius ±24. */
export const RoleIconG: React.FC<{ role: Role; r?: number; badge?: boolean }> = ({ role, r = 24, badge = true }) => {
  const k = r / 24;
  const ink = C.ink;
  const w = "#FFFFFF";
  const icon = (() => {
    switch (role) {
      case "tank":
        return <path d="M0 -14 L12 -9.5 L12 1 Q12 10.5 0 15.5 Q-12 10.5 -12 1 L-12 -9.5 Z" fill={w} stroke={ink} strokeWidth={3} strokeLinejoin="round" />;
      case "marksman":
        return (
          <g stroke={ink} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <line x1={-11} y1={11} x2={9} y2={-9} stroke={w} strokeWidth={4.5} />
            <path d="M12 -12 L1.5 -8.5 L8.5 -1.5 Z" fill={w} />
            <path d="M-11 11 L-13 4 M-11 11 L-4 13 M-7 7 L-9 0 M-7 7 L0 9" fill="none" stroke={w} strokeWidth={3} />
          </g>
        );
      case "mage":
        return (
          <g stroke={ink} strokeWidth={2.6} strokeLinejoin="round">
            <path d="M0 -14 L3.8 -4.6 L13.8 -4.3 L6 2 L8.8 11.8 L0 6.2 L-8.8 11.8 L-6 2 L-13.8 -4.3 L-3.8 -4.6 Z" fill={w} />
            <path d="M13 -14 l1.6 3.4 l3.4 1.6 l-3.4 1.6 l-1.6 3.4 l-1.6 -3.4 l-3.4 -1.6 l3.4 -1.6 Z" fill={w} strokeWidth={1.6} />
          </g>
        );
      case "assassin":
        return (
          <g stroke={ink} strokeWidth={2.6} strokeLinejoin="round" transform="rotate(35)">
            <path d="M0 -16 L4.5 -4 L0 6 L-4.5 -4 Z" fill={w} />
            <rect x={-8} y={5} width={16} height={4} rx={2} fill={w} />
            <rect x={-2.5} y={9} width={5} height={8} rx={2} fill={w} />
          </g>
        );
      case "support":
        return <path d="M-4.5 -13 H4.5 V-4.5 H13 V4.5 H4.5 V13 H-4.5 V4.5 H-13 V-4.5 H-4.5 Z" fill={w} stroke={ink} strokeWidth={3} strokeLinejoin="round" />;
    }
  })();
  return (
    <g transform={`scale(${k})`}>
      {badge && <circle r={23} fill={ROLE_COLOR[role][0]} stroke={ink} strokeWidth={4} />}
      {badge && <circle r={17} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={2} />}
      {icon}
    </g>
  );
};

/** Ikon peran sebagai elemen HTML. */
export const RoleIcon: React.FC<{ role: Role; size?: number; style?: React.CSSProperties }> = ({ role, size = 56, style }) => (
  <svg width={size} height={size} viewBox="-26 -26 52 52" style={{ overflow: "visible", ...style }}>
    <RoleIconG role={role} />
  </svg>
);

/* ---------------------------------------------------------------- HP / MANA */
export const HPBar: React.FC<{
  /** 0..1 */
  hp: number;
  /** 0..1, kosong = tanpa bar mana */
  mana?: number;
  width?: number;
  name?: string;
  role?: Role;
  /** warna HP (default hijau → kuning → merah otomatis) */
  color?: string;
  level?: number;
  style?: React.CSSProperties;
}> = ({ hp, mana, width = 260, name, role, color, level, style }) => {
  const v = Math.max(0, Math.min(1, hp));
  const auto = v > 0.55 ? "#5BD66B" : v > 0.25 ? "#FFC93D" : "#FF4B4B";
  const hpCol = color ?? auto;
  const seg = Math.max(4, Math.round(width / 40));
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 4, ...style }}>
      {(name || role) && (
        <div style={{ display: "flex", alignItems: "center", gap: 6, alignSelf: "center" }}>
          {role && <RoleIcon role={role} size={34} />}
          {name && (
            <span
              style={{
                fontFamily: HEAD,
                fontSize: 28,
                color: C.white,
                WebkitTextStroke: `6px ${C.ink}`,
                paintOrder: "stroke fill",
                letterSpacing: 1,
              }}
            >
              {name}
            </span>
          )}
        </div>
      )}
      <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
        {level !== undefined && (
          <div
            style={{
              minWidth: 34,
              borderRadius: "10px 0 0 10px",
              background: C.ink,
              color: C.yellow,
              fontFamily: HEAD,
              fontSize: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {level}
          </div>
        )}
        <div
          style={{
            flex: 1,
            height: 24,
            borderRadius: level !== undefined ? "0 10px 10px 0" : 10,
            background: "#3A2A44",
            border: `4px solid ${C.ink}`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ position: "absolute", inset: 0, width: `${v * 100}%`, background: `linear-gradient(${hpCol}, ${hpCol} 55%, rgba(0,0,0,0.18) 55%), ${hpCol}` }} />
          {new Array(seg - 1).fill(0).map((_, i) => (
            <div key={i} style={{ position: "absolute", top: 0, bottom: 0, left: `${((i + 1) / seg) * 100}%`, width: 3, background: "rgba(20,11,36,0.45)" }} />
          ))}
          <div style={{ position: "absolute", left: 6, right: 6, top: 3, height: 4, borderRadius: 3, background: "rgba(255,255,255,0.45)" }} />
        </div>
      </div>
      {mana !== undefined && (
        <div style={{ height: 13, borderRadius: 7, background: "#2A2140", border: `3px solid ${C.ink}`, position: "relative", overflow: "hidden", marginLeft: level !== undefined ? 34 : 0 }}>
          <div style={{ position: "absolute", inset: 0, width: `${Math.max(0, Math.min(1, mana)) * 100}%`, background: "#4FA8FF" }} />
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------------------------- KARTU SKILL */
export const SkillCard: React.FC<{
  name: string;
  /** ikon: peran (pakai ikon peran) atau elemen kustom */
  icon: Role | React.ReactNode;
  /** warna kartu; default dari peran */
  color?: string;
  /** detik cooldown yang ditampilkan, mis. 8 → "CD 8s" */
  cooldown?: number;
  /** 0..1 sisa cooldown (0 = siap). Menampilkan sapuan gelap di ikon. */
  cdLeft?: number;
  desc?: string;
  label?: string;
  width?: number;
  style?: React.CSSProperties;
}> = ({ name, icon, color, cooldown, cdLeft = 0, desc, label = "SKILL", width = 300, style }) => {
  const isRole = typeof icon === "string" && icon in ROLE_COLOR;
  const col = color ?? (isRole ? ROLE_COLOR[icon as Role][0] : C.orange);
  const ready = cdLeft <= 0.001;
  return (
    <div
      style={{
        width,
        borderRadius: 26,
        background: C.cream,
        border: `6px solid ${C.ink}`,
        boxShadow: `0 8px 0 ${C.ink}`,
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          background: col,
          borderBottom: `5px solid ${C.ink}`,
          padding: "6px 16px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: HEAD,
          fontSize: 26,
          color: C.white,
          letterSpacing: 2,
        }}
      >
        <span style={{ WebkitTextStroke: `5px ${C.ink}`, paintOrder: "stroke fill" }}>{label}</span>
        {cooldown !== undefined && (
          <span style={{ fontFamily: BODY, fontWeight: 800, fontSize: 22, background: C.ink, color: ready ? C.lime : C.cream, borderRadius: 999, padding: "0 12px" }}>
            {ready ? "SIAP" : `CD ${cooldown}s`}
          </span>
        )}
      </div>
      <div style={{ display: "flex", gap: 14, padding: "12px 14px", alignItems: "center" }}>
        <div
          style={{
            width: 84,
            height: 84,
            flexShrink: 0,
            borderRadius: 20,
            border: `5px solid ${C.ink}`,
            background: `radial-gradient(circle at 40% 35%, #FFFFFF, ${col})`,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {isRole ? <RoleIcon role={icon as Role} size={70} /> : icon}
          {!ready && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `conic-gradient(rgba(20,11,36,0.62) 0 ${cdLeft * 360}deg, transparent ${cdLeft * 360}deg)`,
              }}
            />
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
          <span style={{ fontFamily: HEAD, fontSize: 32, lineHeight: 1.05, color: C.ink }}>{name}</span>
          {desc && <span style={{ fontFamily: BODY, fontWeight: 700, fontSize: 22, lineHeight: 1.15, color: "#5A4A66" }}>{desc}</span>}
        </div>
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- BANNER KEMENANGAN */
export const VictoryBanner: React.FC<{
  /** mis. "MISI AMAN!", "DOUBLE SAFE!" */
  text?: string;
  sub?: string;
  color?: string;
  /** frame mulai animasi pop-in; undefined = langsung tampil penuh */
  delay?: number;
  width?: number;
  style?: React.CSSProperties;
}> = ({ text = "MISI AMAN!", sub, color = C.lime, delay, width = 820, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = delay === undefined ? 1 : spring({ frame: frame - delay, fps, config: { damping: 11, mass: 0.7 } });
  const shine = ((frame / fps) * 0.6) % 1;
  return (
    <div style={{ width, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", scale: `${0.4 + 0.6 * p}`, opacity: Math.min(1, p * 1.6), ...style }}>
      <svg width={width} height={190} viewBox="0 0 820 190" style={{ overflow: "visible", position: "absolute", top: 0 }}>
        {/* ekor pita */}
        <path d="M70 70 L-10 70 L28 112 L-10 154 L110 154 Z" fill="#E0A21F" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
        <path d="M750 70 L830 70 L792 112 L830 154 L710 154 Z" fill="#E0A21F" stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
        {/* badan pita */}
        <path d="M60 40 Q410 4 760 40 L760 150 Q410 114 60 150 Z" fill={color} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d="M84 56 Q410 24 736 56" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={8} strokeLinecap="round" />
        {/* bintang samping */}
        {[
          [40, 16, 1],
          [780, 16, -1],
        ].map(([x, y, k], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${k * 12}) scale(${1 + 0.12 * Math.sin(frame / 8 + i)})`}
            d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z"
            fill={C.yellow}
            stroke={C.ink}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        ))}
        <rect x={60 + shine * 700} y={40} width={26} height={110} fill="rgba(255,255,255,0.28)" transform={`skewX(-18)`} />
      </svg>
      <div
        style={{
          position: "relative",
          marginTop: 38,
          fontFamily: HEAD,
          fontSize: 92,
          lineHeight: 1,
          color: C.white,
          WebkitTextStroke: `14px ${C.ink}`,
          paintOrder: "stroke fill",
          letterSpacing: 3,
          height: 110,
          display: "flex",
          alignItems: "center",
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            position: "relative",
            marginTop: 44,
            fontFamily: BODY,
            fontWeight: 800,
            fontSize: 34,
            background: C.ink,
            color: C.cream,
            padding: "4px 24px",
            borderRadius: 999,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

/* ---------------------------------------------------------------- MINIMAP KOS */
export type MapMarker = {
  /** 0..1 koordinat dalam peta */
  x: number;
  y: number;
  kind: "ally" | "enemy" | "halus" | "goal";
  color?: string;
  label?: string;
};

/** Minimap denah "Kos Tiga Lajur": 3 lorong (atas/tengah/bawah) + kamar + dapur + jemuran. */
export const MiniMap: React.FC<{ size?: number; markers?: MapMarker[]; title?: string; style?: React.CSSProperties }> = ({
  size = 300,
  markers = [],
  title = "DENAH KOS",
  style,
}) => {
  const frame = useCurrentFrame();
  const ping = (frame % 60) / 60;
  const room = (x: number, y: number, w: number, h: number, fill: string, label?: string) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height={h} rx={6} fill={fill} stroke={C.ink} strokeWidth={3} />
      {label && (
        <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fontFamily={BODY} fontWeight={800} fontSize={11} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
  return (
    <div style={{ width: size, ...style }}>
      <svg width={size} height={size} viewBox="0 0 200 200" style={{ display: "block", overflow: "visible" }}>
        <rect x={2} y={2} width={196} height={196} rx={18} fill="#2E2340" stroke={C.ink} strokeWidth={5} />
        <rect x={10} y={10} width={180} height={180} rx={12} fill="#F6D9B8" />
        {/* tiga lorong */}
        <path d="M18 40 H182 M18 100 H182 M18 160 H182" stroke="#E9B98A" strokeWidth={16} strokeLinecap="round" />
        <path d="M18 40 Q22 100 18 160 M182 40 Q178 100 182 160" stroke="#E9B98A" strokeWidth={12} strokeLinecap="round" fill="none" />
        {/* kamar */}
        {[30, 70, 110, 150].map((x) => room(x - 14, 52, 28, 32, "#FFF3E2"))}
        {[30, 70, 110, 150].map((x) => room(x - 14, 116, 28, 32, "#FFF3E2"))}
        {room(18, 13, 50, 18, "#BFE3FF", "DAPUR")}
        {room(132, 13, 50, 18, "#D9F2C2", "JEMURAN")}
        {room(78, 172, 44, 16, "#FFD0E2", "PINTU")}
        {/* penanda */}
        {markers.map((m, i) => {
          const cx = 14 + m.x * 172;
          const cy = 14 + m.y * 172;
          const col = m.color ?? (m.kind === "ally" ? "#4FA8FF" : m.kind === "enemy" ? "#FF4B4B" : m.kind === "goal" ? C.yellow : "#9B6BFF");
          return (
            <g key={i}>
              {(m.kind === "halus" || m.kind === "enemy") && <circle cx={cx} cy={cy} r={6 + ping * 14} fill="none" stroke={col} strokeWidth={3} opacity={1 - ping} />}
              {m.kind === "goal" ? (
                <path transform={`translate(${cx} ${cy})`} d="M0 -9 L2.6 -3 L9 -3 L4 1.2 L5.8 8 L0 4 L-5.8 8 L-4 1.2 L-9 -3 L-2.6 -3 Z" fill={col} stroke={C.ink} strokeWidth={2} />
              ) : m.kind === "halus" ? (
                <path transform={`translate(${cx} ${cy})`} d="M-7 3 Q-7 -8 0 -8 Q7 -8 7 3 L7 7 L4 5 L0 8 L-4 5 L-7 7 Z" fill={col} stroke={C.ink} strokeWidth={2} />
              ) : (
                <circle cx={cx} cy={cy} r={7} fill={col} stroke={C.ink} strokeWidth={2.5} />
              )}
              {m.label && (
                <text x={cx} y={cy - 11} textAnchor="middle" fontFamily={HEAD} fontSize={13} fill={C.white} stroke={C.ink} strokeWidth={3} paintOrder="stroke">
                  {m.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {title && (
        <div style={{ textAlign: "center", marginTop: 6, fontFamily: HEAD, fontSize: 24, color: C.ink, letterSpacing: 2 }}>{title}</div>
      )}
    </div>
  );
};

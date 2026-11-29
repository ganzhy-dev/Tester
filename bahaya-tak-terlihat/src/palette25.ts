import type { Role } from "./GameUI";

/* ================================================================ PALET 2.5D "KOS TIGA LAJUR"
 * Dua opsi token untuk versi 2.5D (Cast25.tsx). Semua pasangan teks diverifikasi >= 4.5:1
 * (WCAG AA teks normal) lewat contrast() di bawah; angka hasil dicatat di komentar.
 *
 * B "Malam game" (UTAMA): navy-ungu gelap + sinar radial + aksen lime neon + judul kuning tebal, neon per peran.
 *   Dasar: data views — video teratas (1.216) & EP1–9 (122–279) semua gaya ini; versi hangat EP10–12 hanya 141–176.
 *   Tokoh tetap ekspresif & cerah (kulit/baju jenuh, rim neon) agar tetap menarik untuk audiens 69% perempuan 18–34.
 * A "Hangat terang" (cadangan, sederhana): lanjutan tema hangat EP10+, krem/peach + aksen jenuh per peran.
 */

export type PaletteId = "A" | "B";

export type Palette25 = {
  id: PaletteId;
  name: string;
  wallL: string;
  wallR: string;
  wallTop: string;
  floorA: string;
  floorB: string;
  grout: string;
  groutOpacity: number;
  skirting: string;
  window: string;
  windowGlow: string;
  ink: string;
  /** teks utama di atas dinding/lantai/panel */
  text: string;
  /** teks sekunder di atas panel */
  textMuted: string;
  panel: string;
  /** bayangan jatuh */
  shadow: string;
  /** rim light default (B memakai neon per peran) */
  rim: string;
  scan: string;
  /** aksen merek (garis neon, ring) */
  accent: string;
  /** isi judul besar (ber-outline tinta) */
  title: string;
  /** warna sinar radial latar */
  rays: string;
  /** warna baju (main) + aksen/glow (neon) per peran. Label teks: tinta di atas neon (>= 8.1:1), JANGAN teks putih di atas main (sebagian < 4.5). */
  role: Record<Role, { main: string; neon: string }>;
};

export const PAL25: Record<PaletteId, Palette25> = {
  A: {
    id: "A",
    name: "Hangat terang",
    wallL: "#FFE4CB",
    wallR: "#FFD4B2",
    wallTop: "#FFF2E4",
    floorA: "#F8C9A0",
    floorB: "#F2B98C",
    grout: "#C9784A",
    groutOpacity: 0.45,
    skirting: "#F08A5D",
    window: "#BFEFFF",
    windowGlow: "#FFFFFF",
    ink: "#140B24",
    text: "#140B24", // vs wallL 15.6:1 · wallR 13.9 · floorB 11.0 · panel 17.7
    textMuted: "#6B3418", // vs panel 9.1:1 · wallR 7.2
    panel: "#FFF5E8",
    shadow: "rgba(122,52,18,0.30)",
    rim: "#FFF8E6",
    scan: "rgba(200,255,61,0.10)",
    accent: "#F08A5D",
    title: "#FFD23F",
    rays: "#FFFFFF",
    role: {
      tank: { main: "#3E7FD6", neon: "#7FB6FF" },
      marksman: { main: "#FF7A1F", neon: "#FFB067" },
      mage: { main: "#8E4FF0", neon: "#C9A6FF" },
      assassin: { main: "#1E8A5A", neon: "#5FE3A6" },
      support: { main: "#FF4F9A", neon: "#FF9CC8" },
    },
  },
  B: {
    id: "B",
    name: "Malam game",
    wallL: "#2A2066",
    wallR: "#1F1852",
    wallTop: "#3B2D86",
    floorA: "#1C1646",
    floorB: "#241C58",
    grout: "#C8FF3D",
    groutOpacity: 0.32,
    skirting: "#C8FF3D",
    window: "#2B3F8F",
    windowGlow: "#9FE8FF",
    ink: "#0E0820",
    text: "#FFFFFF", // vs wallL 14.0:1 · floorB 15.2 · panel 17.9
    textMuted: "#C9C3F5", // vs panel 10.7:1 · wallL 8.4
    panel: "#15113A",
    shadow: "rgba(0,0,0,0.50)",
    rim: "#C8FF3D",
    scan: "rgba(200,255,61,0.07)",
    accent: "#C8FF3D", // lime neon merek; ink vs lime 16.3:1
    title: "#FFD23F",
    rays: "#6C5CFF",
    role: {
      tank: { main: "#3F86E0", neon: "#5CC8FF" },
      marksman: { main: "#FF7F2A", neon: "#FFB347" },
      mage: { main: "#8F57F5", neon: "#D18CFF" },
      assassin: { main: "#1E9463", neon: "#39FFB0" },
      support: { main: "#FF4F9F", neon: "#FF7AD9" },
    },
  },
};

/* ---------------------------------------------------------------- util warna */
const hex = (h: string): [number, number, number] => {
  const v = h.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)) as [number, number, number];
};
const toHex = (c: number[]) => "#" + c.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("");
export const mix = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  return toHex(A.map((x, i) => x + (B[i] - x) * t));
};
/** 3 nada per permukaan: [depan, sisi (lebih gelap), atas (highlight)] */
export type Tone = [string, string, string];
export const tone = (h: string, dark = 0.3, light = 0.36): Tone => [h, mix(h, "#140B24", dark), mix(h, "#FFFFFF", light)];

const lum = (h: string) => {
  const [r, g, b] = hex(h).map((x) => {
    const c = x / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** rasio kontras WCAG */
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
};

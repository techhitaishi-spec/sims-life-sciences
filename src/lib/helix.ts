import { baseColour, partner, type Base } from "./dna";

export type RGB = [number, number, number];
export const rgb = (hex: string): RGB => [1, 3, 5].map((k) => parseInt(hex.slice(k, k + 2), 16)) as RGB;
const blend = (a: RGB, b: RGB, t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t)) as RGB;
const mix = (a: RGB, b: RGB, t: number) => `rgb(${blend(a, b, t).join(" ")})`;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (from: number, to: number, value: number) => { const t = Math.min(1, Math.max(0, (value - from) / (to - from))); return t * t * (3 - 2 * t); };

const TWIST = (Math.PI * 2) / 10.5; // real DNA turns once every ten and a half pairs
const GROOVE = 0.65; // the strands are not exactly opposite, which gives the wide and narrow grooves
const WHITE: RGB = [255, 252, 240];
const bases = Object.fromEntries(Object.entries(baseColour).map(([k, v]) => [k, rgb(v)])) as Record<Base, RGB>;

export type Duplex = {
  /** Letters of the first strand. The second strand is always worked out from it. */
  seq: Base[]; gap: number; radius: number; spin: number;
  /** 0 is a full helix, 1 is a flat ladder. */
  flat?: number;
  fog: RGB; one: RGB; two: RGB; letters?: number; font?: string;
  /** Sideways shift of the whole molecule at pair t. */
  mid?: (t: number) => number;
  /** A strand that is still being built: how far pair t has arrived, from 0 to 1. */
  arriving?: { strand: 1 | 2; at: (t: number) => number };
};

/** Draws one double helix along the x axis, centred on the origin, back to front. */
export function drawDuplex(ctx: CanvasRenderingContext2D, d: Duplex) {
  const n = d.seq.length, centre = (n - 1) / 2, flat = d.flat ?? 0, R = d.radius, tube = R * 0.15, hole = R * 0.07;
  const items: { z: number; paint: () => void }[] = [];
  const come = (t: number, strand: 1 | 2) => (d.arriving?.strand === strand ? d.arriving.at(t) : 1);
  const at = (t: number, strand: 1 | 2) => {
    const angle = ((t - centre) * TWIST + d.spin) * (1 - flat) + (strand === 1 ? Math.PI : -GROOVE * (1 - flat));
    const z = Math.sin(angle);
    return { x: (t - centre) * d.gap, y: Math.cos(angle) * R * (1 + z * 0.13) + (d.mid?.(t) ?? 0), z, near: lerp((z + 1) / 2, 0.86, flat) };
  };
  const line = (x1: number, y1: number, x2: number, y2: number, width: number, style: string) => { ctx.strokeStyle = style; ctx.lineWidth = width; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
  ctx.lineCap = "round";

  for (const strand of [1, 2] as const) {
    const colour = strand === 1 ? d.one : d.two, side = strand === 1 ? -1 : 1;
    const parts = 5;
    for (let k = 0; k < (n - 1) * parts; k++) {
      const t = k / parts, q = come(t, strand);
      if (q < 0.02) continue;
      const a = at(t, strand), b = at(t + 1 / parts, strand), off = (1 - q) * R * 0.36 * side;
      items.push({ z: a.z, paint: () => {
        line(a.x, a.y + off, b.x, b.y + off, tube * (0.7 + 0.55 * a.near), mix(d.fog, colour, (0.3 + 0.7 * a.near) * q));
      } });
      // The shine sits a little nearer, so the next piece of strand never covers it.
      if (a.near > 0.35) items.push({ z: a.z + 0.14, paint: () => {
        const w = tube * (0.7 + 0.55 * a.near);
        line(a.x, a.y + off - w * 0.2, b.x, b.y + off - w * 0.2, w * 0.22, mix(d.fog, blend(colour, WHITE, 0.55 * (a.near - 0.3)), q));
      } });
    }
    for (let i = 0; i < n; i++) {
      const q = come(i, strand);
      if (q < 0.02) continue;
      const p = at(i, strand), other = at(i, strand === 1 ? 2 : 1), off = (1 - q) * R * 0.36 * side;
      const mx = (p.x + other.x) / 2, my = (p.y + other.y) / 2, long = Math.hypot(mx - p.x, my - p.y) || 1, cut = Math.max(0, 1 - hole / long);
      const base = strand === 1 ? d.seq[i] : partner[d.seq[i]], width = R * lerp(0.115, 0.23, flat);
      const ex = p.x + (mx - p.x) * cut, ey = p.y + (my - p.y) * cut - (ey0(width) * flat) * Math.sign(my - p.y);
      items.push({ z: p.z * 0.55, paint: () => {
        line(p.x, p.y + off, ex, ey + off, width, mix(d.fog, bases[base], (0.34 + 0.66 * p.near) * q));
        // Two bonds hold A and T together, three hold G and C.
        if (flat > 0.6 && strand === 1 && come(i, 2) > 0.9 && come(i, 1) > 0.9) {
          const count = base === "A" || base === "T" ? 2 : 3;
          for (let b = 0; b < count; b++) { const x = p.x + (b - (count - 1) / 2) * width * 0.34; line(x, my - hole * 0.5, x, my + hole * 0.5, 1.6, mix(d.fog, WHITE, (flat - 0.6) * 2)); }
        }
        if (d.letters) {
          ctx.globalAlpha = d.letters * q; ctx.fillStyle = "#1c110b"; ctx.font = `700 ${Math.round(width * 0.78)}px ${d.font ?? "ui-monospace, monospace"}`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
          ctx.fillText(base, p.x, (p.y + ey) / 2 + off + (my > p.y ? tube * 0.35 : -tube * 0.35) + 1); ctx.globalAlpha = 1;
        }
      } });
      items.push({ z: p.z + 0.16, paint: () => {
        const r = tube * (0.62 + 0.34 * p.near);
        ctx.fillStyle = mix(d.fog, colour, (0.34 + 0.66 * p.near) * q); ctx.beginPath(); ctx.arc(p.x, p.y + off, r, 0, 7); ctx.fill();
        if (p.near > 0.4) { ctx.fillStyle = mix(d.fog, blend(colour, WHITE, 0.75 * p.near), q); ctx.beginPath(); ctx.arc(p.x - r * 0.28, p.y + off - r * 0.3, r * 0.3, 0, 7); ctx.fill(); }
      } });
    }
  }
  items.sort((a, b) => a.z - b.z);
  for (const item of items) item.paint();
}
/** Round line ends reach past the point they are drawn to, so flat rungs stop short by half their width. */
const ey0 = (width: number) => width / 2;

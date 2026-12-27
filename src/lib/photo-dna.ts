/** Lays out a double helix built from photo squares, seen from the side. Nothing here draws. */
export type Piece = {
  /** Place along the strip and across it, from the centre line. */ u: number; v: number;
  size: number; /** -1 far side, 1 near side */ depth: number;
  /** Photo number, or a colour for the small squares. */ photo: number; tint: number;
  /** Where it flies in from, and when. */ fromU: number; fromV: number; wait: number;
};
export type Layout = { pieces: Piece[]; length: number };

const TURN = Math.PI * 2;
/** Half a turn between the strands: they cross evenly, which is the DNA shape people know at a glance. */
const GROOVE = TURN / 2;
/** The same "random" numbers every time, so the picture never jumps when the window changes size. */
function dice(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
const near = (depth: number) => 0.62 + 0.38 * ((depth + 1) / 2);

export function layOut({ span, radius, turns, tile, photos }: { span: number; radius: number; turns: number; tile: number; photos: number }): Layout {
  const roll = dice(7), k = (TURN * turns) / span, pieces: Piece[] = [];
  const add = (u: number, v: number, size: number, depth: number, photo: number, tint = 0) => {
    const side = roll() < 0.5 ? -1 : 1;
    pieces.push({ u, v, size, depth, photo, tint, fromU: (roll() - 0.5) * span * 0.5, fromV: side * radius * (1.6 + roll()), wait: roll() * 0.7 });
  };
  // Photos: walk along each strand and drop one every time the last one has been cleared.
  const STEPS = 2400, du = span / STEPS;
  [0, GROOVE].forEach((offset, strand) => {
    const walked = [0];
    for (let i = 0; i < STEPS; i++) {
      const a = k * i * du + offset;
      walked.push(walked[i] + Math.hypot(du, Math.cos(a) * radius * k * du) / near(Math.cos(a)));
    }
    const total = walked[STEPS], count = Math.min(Math.floor(total / (tile * 1.1)), Math.floor(photos / 2));
    for (let n = 0, i = 0; n < count; n++) {
      while (walked[i] < (total * n) / count) i++;
      const a = k * i * du + offset;
      add(i * du, Math.sin(a) * radius, tile * near(Math.cos(a)), Math.cos(a), n * 2 + strand);
    }
  });
  // Base pairs: rows of small squares between the strands, one colour for each half.
  const rungs = Math.round(turns * 10.5);
  for (let r = 0; r < rungs; r++) {
    const u = ((r + 0.5) * span) / rungs, a = k * u, from = Math.sin(a) * radius, to = Math.sin(a + GROOVE) * radius;
    const n = Math.max(1, Math.round(Math.abs(to - from) / (tile * 0.34)));
    for (let i = 1; i < n; i++) {
      const p = i / n, depth = Math.cos(a) * (1 - p) + Math.cos(a + GROOVE) * p;
      add(u, from + (to - from) * p, tile * 0.21 * near(depth), depth * 0.9 - 0.05, -1, (p < 0.5 ? 0 : 1) + (r % 2) * 2);
    }
  }
  // Loose squares around the strands.
  for (let i = 0; i < turns * 26; i++) {
    const u = roll() * span, a = k * u + (i % 2 ? GROOVE : 0), out = (roll() < 0.5 ? -1 : 1) * tile * (0.55 + roll() * 0.75);
    add(u, Math.sin(a) * radius + out, tile * (0.07 + roll() * 0.17), Math.cos(a) * 0.6 - 0.3, -1, Math.floor(roll() * 4));
  }
  pieces.sort((a, b) => a.depth - b.depth);
  return { pieces, length: span };
}

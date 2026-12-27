"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { layOut, type Layout } from "@/lib/photo-dna";
import { Icon } from "./Icon";

const SIDE = 10, PHOTOS = SIDE * SIDE, HOLD = 6500;
const tints = ["#8fc0a0", "#e3c680", "#b7cfa8", "#d3a878"];
const settle = (t: number) => 1 - Math.pow(1 - t, 4);

/** Rounded copies of every photo: sharp for the near strand, soft for the far one. */
function cut(sheet: HTMLImageElement, soft: boolean) {
  const cell = sheet.naturalWidth / SIDE, out = document.createElement("canvas"), ctx = out.getContext("2d")!;
  out.width = out.height = sheet.naturalWidth;
  let from: HTMLImageElement | HTMLCanvasElement = sheet;
  // Down to a tenth and back up in small steps: a smooth blur that works in every browser.
  if (soft) for (const part of [0.5, 0.25, 0.11, 0.2, 0.4, 0.7, 1]) {
    const next = document.createElement("canvas"); next.width = next.height = Math.round(sheet.naturalWidth * part);
    const n = next.getContext("2d")!; n.imageSmoothingQuality = "high"; n.drawImage(from, 0, 0, next.width, next.height); from = next;
  }
  const trim = soft ? cell * 0.09 : 0;
  for (let i = 0; i < PHOTOS; i++) {
    const x = (i % SIDE) * cell, y = Math.floor(i / SIDE) * cell;
    ctx.save(); ctx.beginPath(); ctx.roundRect(x + 1, y + 1, cell - 2, cell - 2, cell * 0.13); ctx.clip();
    ctx.drawImage(from, x + trim, y + trim, cell - trim * 2, cell - trim * 2, x, y, cell, cell); ctx.restore();
  }
  return out;
}

/** The college's own photos, flying together into a double helix that drifts past. */
function Strands() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, tall = false, frame = 0, seen = false, start = 0, gone = false, plan: Layout | null = null, sharp: HTMLCanvasElement | null = null, soft: HTMLCanvasElement | null = null;
    const lean = { x: 0, y: 0, tx: 0, ty: 0 };
    const paint = (now: number) => {
      if (!plan || !sharp || !soft) return;
      const { pieces, length } = plan, cell = sharp.width / SIDE, age = calm ? 9 : start ? (now - start) / 1000 : 0;
      const shift = calm ? 0 : now * 0.013 + scrollY * 0.12, long = tall ? h : w, edge = (length - long) / 2;
      lean.x += (lean.tx - lean.x) * 0.06; lean.y += (lean.ty - lean.y) * 0.06;
      ctx.clearRect(0, 0, w, h);
      const wrap = (u: number) => ((((u - shift) % length) + length) % length) - edge;
      for (const p of pieces) {
        const t = Math.min(1, Math.max(0, (age - p.wait) / 1.3)); if (!t) continue;
        const e = settle(t), u = wrap(p.u) + p.fromU * (1 - e), v = p.v + p.fromV * (1 - e), size = p.size * (0.35 + 0.65 * e);
        const x = (tall ? w / 2 + v : u) + lean.x * p.depth, y = (tall ? u : h / 2 + v) + lean.y * p.depth;
        if (x < -size || x > w + size || y < -size || y > h + size) continue;
        const far = p.depth < -0.2;
        if (p.photo < 0) { ctx.globalAlpha = e * (far ? 0.42 : 0.85); ctx.fillStyle = tints[p.tint]; ctx.beginPath(); ctx.roundRect(x - size / 2, y - size / 2, size, size, size * 0.24); ctx.fill(); continue; }
        ctx.globalAlpha = e * (far ? 0.6 : Math.min(1, 0.86 + p.depth * 0.3));
        ctx.drawImage(far ? soft : sharp, (p.photo % SIDE) * cell, Math.floor(p.photo / SIDE) * cell, cell, cell, x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    };
    const loop = (now: number) => { paint(now); frame = seen && !calm ? requestAnimationFrame(loop) : 0; };
    const wake = () => { if (seen && !frame) { if (calm) paint(0); else frame = requestAnimationFrame(loop); } };
    const fit = () => {
      const dpr = Math.min(2, devicePixelRatio); w = canvas.clientWidth; h = canvas.clientHeight; if (!w || !h) return;
      canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingQuality = "high";
      tall = w < 700;
      const radius = tall ? w * 0.36 : Math.min(h * 0.385, 360), tile = radius * (tall ? 0.42 : 0.33), long = (tall ? h : w) + tile * 2.4;
      const turns = Math.max(2, Math.round(long / (radius * 2.6)));
      plan = layOut({ span: Math.max(long, turns * radius * 2.4), radius, turns, tile, photos: PHOTOS }); paint(performance.now());
    };
    const load = () => {
      const sheet = new Image(); sheet.src = `/mosaic/photos-${innerWidth < 700 ? 104 : 176}.webp`;
      sheet.decode().then(() => { if (gone) return; sharp = cut(sheet, false); soft = cut(sheet, true); if (inView) begin(); wake(); }, () => {});
    };
    let inView = false;
    const begin = () => { if (!start && sharp) start = performance.now(); };
    const size = new ResizeObserver(fit); size.observe(canvas);
    const close = new IntersectionObserver(([e]) => { if (e.isIntersecting) { close.disconnect(); load(); } }, { rootMargin: "900px" }); close.observe(canvas);
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; inView = e.intersectionRatio > 0.22; if (inView) begin(); wake(); }, { threshold: [0, 0.23] }); view.observe(canvas);
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; lean.tx = (0.5 - e.clientX / innerWidth) * 34; lean.ty = (0.5 - e.clientY / innerHeight) * 22; };
    if (!calm) addEventListener("pointermove", move, { passive: true });
    return () => { gone = true; cancelAnimationFrame(frame); size.disconnect(); close.disconnect(); view.disconnect(); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="people-dna" aria-hidden="true" />;
}

export type Say = { text: string; by: string };
/** A panel of short statements in front of a DNA made of photos. Real student quotes can go in `says` later. */
export function PhotoDna({ says, children }: { says: Say[]; children: ReactNode }) {
  const [now, setNow] = useState(0), [playing, setPlaying] = useState(true), [held, setHeld] = useState(false);
  useEffect(() => { if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing || held) return;
    const timer = setTimeout(() => setNow((n) => (n + 1) % says.length), HOLD);
    return () => clearTimeout(timer);
  }, [playing, held, now, says.length]);
  return (
    <section className="people" aria-label="The people of the college">
      <Strands />
      <div className="wrap people-in">
        <div className="people-panel" data-reveal="bottom" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
          <div className="people-says">{says.map((s, i) => <figure key={s.by} data-now={i === now || undefined} aria-hidden={i !== now}><h2>{s.text}</h2><figcaption>{s.by}</figcaption></figure>)}</div>
          <div className="people-nav" role="group" aria-label="Messages">
            {says.map((s, i) => <button key={s.by} type="button" aria-label={`Show message: ${s.by}`} aria-pressed={i === now} onClick={() => setNow(i)}><i /><i /></button>)}
            <button type="button" aria-label={playing ? "Pause messages" : "Play messages"} onClick={() => setPlaying((p) => !p)}><Icon name={playing ? "pause" : "play"} size={14} /></button>
          </div>
        </div>
        <div data-reveal="bottom">{children}</div>
      </div>
    </section>
  );
}

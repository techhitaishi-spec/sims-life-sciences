"use client";
import { useEffect, useRef, useState } from "react";
import { encode } from "@/lib/dna";
import { drawDuplex, ease, rgb } from "@/lib/helix";

const steps = [
  { name: "Twisted", text: "DNA is two strands wound around each other, with about ten and a half pairs to every turn." },
  { name: "Unwound", text: "Lay it flat and you can read it. A always faces T, and G always faces C." },
  { name: "Unzipped", text: "An enzyme called helicase parts the strands and leaves every letter open." },
  { name: "Copied", text: "New letters pair up on each side. One helix becomes two, and each keeps one old strand." },
];
const fog = rgb("#24150c"), gold = rgb("#d9b45f"), green = rgb("#5fa877"), fresh = rgb("#e9dcc0");

/** Scrolling plays the real copying of DNA: unwind, unzip, pair, wind up again. */
export function Replication() {
  const section = useRef<HTMLElement>(null), ref = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState(0);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!, host = section.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = `${getComputedStyle(document.documentElement).getPropertyValue("--font-mono") || "ui-monospace"}, monospace`;
    const code = encode("SIMS LIFE SCIENCES GUNTUR");
    let frame = 0, w = 0, h = 0, seen = false;
    const paint = (now: number) => {
      const box = host.getBoundingClientRect(), p = calm ? 0.83 : Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      setStep(p < 0.16 ? 0 : p < 0.38 ? 1 : p < 0.6 ? 2 : 3);
      const R = Math.min(h * 0.17, w * 0.13, 118), flat = ease(0.08, 0.24, p) * (1 - ease(0.84, 0.98, p));
      const gap = R * 0.324 + (R * 0.5 - R * 0.324) * flat, n = Math.ceil(w / (R * 0.324)) + 3, seq = Array.from({ length: n }, (_, i) => code[i % code.length]);
      const wave = (from: number, to: number) => (t: number) => { const lag = Math.min(1, Math.max(0, 0.5 + ((t - (n - 1) / 2) * gap) / w)) * 0.5; return ease(lag, lag + 0.5, (p - from) / (to - from)); };
      const part = wave(0.36, 0.58), join = wave(0.58, 0.82), apart = R * 1.42;
      const spin = (now / 1000) * 0.3 * (1 - flat) % (Math.PI * 2);
      const base = { seq, gap, radius: R, spin: calm ? 0 : spin, flat, fog, letters: ease(0.6, 1, flat), font };
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.translate(w / 2, h / 2);
      if (p < 0.36) drawDuplex(ctx, { ...base, one: gold, two: green });
      else {
        drawDuplex(ctx, { ...base, one: gold, two: fresh, mid: (t) => -apart * part(t), arriving: { strand: 2, at: join } });
        drawDuplex(ctx, { ...base, one: fresh, two: green, mid: (t) => apart * part(t), arriving: { strand: 1, at: join } });
      }
      ctx.restore();
    };
    const loop = (now: number) => { paint(now); frame = seen && !calm ? requestAnimationFrame(loop) : 0; };
    const size = new ResizeObserver(() => { const box = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio); w = box.width; h = box.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); paint(performance.now()); });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !frame && !calm) frame = requestAnimationFrame(loop); });
    size.observe(canvas); view.observe(host);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); };
  }, []);
  return (
    <section className="copying" ref={section} aria-labelledby="copying-title"><div className="copying-view">
      <div className="wrap copying-head"><h2 id="copying-title">How life copies itself</h2><p>Every new cell in your body started with this. Keep scrolling to run it.</p></div>
      <canvas ref={ref} aria-hidden="true" />
      <ol className="wrap copying-steps">{steps.map((s, i) => <li key={s.name} data-now={i === step || undefined} data-done={i < step || undefined}><b>{s.name}</b><p>{s.text}</p></li>)}</ol>
    </div></section>
  );
}

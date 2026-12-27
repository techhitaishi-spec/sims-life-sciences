"use client";
import { useEffect, useRef } from "react";
import { encode } from "@/lib/dna";
import { drawDuplex, rgb } from "@/lib/helix";

type Props = {
  axis?: "x" | "y"; className?: string; on?: "dark" | "light" | "green"; text?: string;
  /** Turns by itself (speed), with the scroll position (roll), and by hand when drag is on. */
  speed?: number; roll?: number; drag?: boolean; fill?: number;
};
const fogs = { dark: rgb("#24150c"), light: rgb("#a9b99c"), green: rgb("#0f2b1c") };
const strands = { dark: ["#d9b45f", "#5fa877"], light: ["#b98f3a", "#2f7a4f"], green: ["#d9b45f", "#7dbb8f"] } as const;

/** A turning DNA double helix. It fills its box and only runs while it is on screen. */
export function HelixStage({ axis = "y", className = "", on = "dark", text = "SIMS LIFE SCIENCES ", speed = 0.35, roll = 0.0035, drag = false, fill = 0.76 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const code = encode(text);
    let frame = 0, w = 0, h = 0, seen = false, hand = 0, push = 0, held: number | null = null;
    const paint = (now: number) => {
      const long = axis === "y" ? h : w, R = ((axis === "y" ? w : h) / 2) * fill, gap = R * 0.324;
      if (R < 4) return;
      const n = Math.ceil(long / gap) + 3, seq = Array.from({ length: n }, (_, i) => code[i % code.length]);
      ctx.clearRect(0, 0, w, h); ctx.save(); ctx.translate(w / 2, h / 2);
      if (axis === "y") ctx.rotate(Math.PI / 2);
      if (held === null) { hand += push; push *= 0.95; }
      drawDuplex(ctx, { seq, gap, radius: R, spin: (calm ? 0.6 : (now / 1000) * speed + scrollY * roll) + hand, fog: fogs[on], one: rgb(strands[on][0]), two: rgb(strands[on][1]) });
      ctx.restore();
    };
    const loop = (now: number) => { paint(now); frame = seen && !calm ? requestAnimationFrame(loop) : 0; };
    const size = new ResizeObserver(() => {
      const box = canvas.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio);
      w = box.width; h = box.height; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(performance.now());
    });
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !frame && !calm) frame = requestAnimationFrame(loop); }, { rootMargin: "80px" });
    size.observe(canvas); view.observe(canvas);
    const down = (e: PointerEvent) => { held = e.clientX; canvas.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (held === null) return; push = (e.clientX - held) * -0.011; hand += push; held = e.clientX; if (calm) paint(0); };
    const up = () => { held = null; };
    if (drag) { canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move); canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up); }
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move); canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up); };
  }, [axis, on, text, speed, roll, drag, fill]);
  return <canvas ref={ref} className={`helix helix-${axis} ${drag ? "can-drag" : ""} ${className}`} aria-hidden="true" />;
}

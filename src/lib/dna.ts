export type Base = "A" | "T" | "G" | "C";
export const partner: Record<Base, Base> = { A: "T", T: "A", G: "C", C: "G" };
export const baseColour: Record<Base, string> = { A: "#d9b45f", T: "#63ab7b", G: "#bd7d40", C: "#f1e6cb" };

const byBits: Base[] = ["A", "C", "G", "T"];
/** Two bits per base, so every keyboard character becomes four bases. */
export const encodeLetter = (letter: string): Base[] => { const n = letter.charCodeAt(0) & 255; return [6, 4, 2, 0].map((shift) => byBits[(n >> shift) & 3]); };
export const encode = (text: string): Base[] => [...text].flatMap(encodeLetter);

/** A sequence as a strip of coloured bands. Course names use the subject's first letters, so each course has its own mark. */
export function bands(text: string, letters = 9): string {
  const seq = encode(text.replace(/^[BM]\.\w+ /, "").slice(0, letters)), step = 100 / seq.length;
  return `linear-gradient(90deg, ${seq.map((b, i) => `${baseColour[b]} ${(i * step).toFixed(2)}% ${((i + 0.62) * step).toFixed(2)}%, transparent ${((i + 0.62) * step).toFixed(2)}% ${((i + 1) * step).toFixed(2)}%`).join(", ")})`;
}

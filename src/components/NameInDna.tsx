"use client";
import { useState, type CSSProperties } from "react";
import { encodeLetter, partner } from "@/lib/dna";

/** Writes any name as base pairs. The shapes only fit A to T and G to C. */
export function NameInDna() {
  const [name, setName] = useState("SIMS");
  const letters = [...name.toUpperCase()];
  return (
    <div className="spell">
      <div className="spell-in"><label htmlFor="spell">Type your name</label><input id="spell" value={name} maxLength={12} autoComplete="off" spellCheck={false} onChange={(e) => setName(e.target.value.replace(/[^A-Za-z ]/g, ""))} /></div>
      <div className="spell-out" role="img" aria-label={letters.length ? `${name} in DNA: ${letters.map((l) => encodeLetter(l).join("")).join(" ")}` : "Type a name to see it in DNA"}>
        {letters.map((letter, i) => (
          <div className="codon" key={`${i}${letter}`}>
            <b>{letter === " " ? "\u00a0" : letter}</b>
            <div>{encodeLetter(letter).map((b, k) => <span key={k} className="pair" style={{ "--i": k } as CSSProperties}><i data-b={b}>{b}</i><i data-b={partner[b]}>{partner[b]}</i></span>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

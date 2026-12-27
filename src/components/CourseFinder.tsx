"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { courses, type Stream } from "@/data/courses";
import { Icon } from "./Icon";

const streams: { id: Stream; label: string }[] = [
  { id: "bipc", label: "Biology (Bi.P.C)" }, { id: "mpc", label: "Mathematics (M.P.C)" }, { id: "commerce", label: "Commerce or arts" }, { id: "degree", label: "I have a B.Sc" },
];
/** What did you study? Shows the courses that fit. */
export function CourseFinder() {
  const [stream, setStream] = useState<Stream>("bipc");
  const list = courses.filter((c) => c.streams.includes(stream));
  return (
    <div className="finder">
      <div className="tabs" role="group" aria-label="What you studied">{streams.map((s) => <button key={s.id} type="button" aria-pressed={stream === s.id} onClick={() => setStream(s.id)}>{s.label}</button>)}</div>
      <ul aria-live="polite" key={stream}>{list.map((c, i) => <li key={c.slug} style={{ "--i": i } as CSSProperties}><Link href={`/courses/${c.slug}`}><b>{c.name}</b><small>{c.entry}</small><Icon name="arrow" size={17} /></Link></li>)}</ul>
    </div>
  );
}

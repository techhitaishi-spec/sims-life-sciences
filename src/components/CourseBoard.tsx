"use client";
import Link from "next/link";
import { useState } from "react";
import { courses, groups, inGroup } from "@/data/courses";
import { bands } from "@/lib/dna";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

/** Every course with its own DNA strip. Pointing at one brings up its photo. */
export function CourseBoard() {
  const [now, setNow] = useState(courses[0].slug);
  return (
    <div className="board">
      <div className="board-list">{groups.map((g) => (
        <div key={g.id} data-reveal="left"><h3>{g.label}</h3><p className="soft">{g.note}</p>
          <ul>{inGroup(g.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`} data-now={c.slug === now || undefined} onPointerEnter={() => setNow(c.slug)} onFocus={() => setNow(c.slug)}><b>{c.name}</b><small>{c.line}</small><span className="bands" style={{ backgroundImage: bands(c.name) }} aria-hidden="true" /><Icon name="arrow" size={18} /></Link></li>)}</ul></div>
      ))}</div>
      <div className="board-view" data-reveal="zip" aria-hidden="true"><div>{courses.map((c) => <figure key={c.slug} data-now={c.slug === now || undefined}><Photo slug={c.photo} sizes="(max-width: 899px) 1px, 44vw" focus={c.focus} alt="" /><figcaption><b>{c.name}</b><span>{c.years}, {c.terms}</span><span>{c.entry}</span><i className="bands" style={{ backgroundImage: bands(c.name) }} /></figcaption></figure>)}</div></div>
    </div>
  );
}

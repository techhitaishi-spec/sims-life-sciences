import type { Metadata } from "next";
import Link from "next/link";
import { CourseFinder } from "@/components/CourseFinder";
import { Icon } from "@/components/Icon";
import { delay, NextStep, PageHero } from "@/components/ui";
import { groups, inGroup } from "@/data/courses";
import { bands } from "@/lib/dna";

export const metadata: Metadata = { title: "Courses", description: "B.Sc, B.Com and M.Sc courses at SIMS College of Life Sciences, Guntur: microbiology, biotechnology, biochemistry, nutrition, food technology, aquaculture, computer science, data science and more." };

export default function Courses() {
  return (
    <>
      <PageHero title="Courses" lead="Nine bachelor's degrees and two master's degrees, all on the semester system." photo="students/four-at-the-bench" focus="55% 40%" code="COURSES" />
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>What did you study?</h2><p>Pick your 10+2 group, or your degree, to see what fits. The office will confirm it against the current university rules.</p></div>
        <div data-reveal="right"><CourseFinder /></div>
      </div></section>
      {groups.map((g, k) => (
        <section key={g.id} id={g.id} className={`sec ${k % 2 ? "" : "sec-leaf"}`}><div className="wrap">
          <div className="head"><h2 data-reveal="left">{g.label}</h2><p data-reveal="right">{g.note}</p></div>
          <ul className="rows">{inGroup(g.id).map((c, i) => <li key={c.slug} data-reveal={i % 2 ? "right" : "left"} style={delay(i * 60)}><Link href={`/courses/${c.slug}`}><span className="bands" style={{ backgroundImage: bands(c.name) }} aria-hidden="true" /><b>{c.name}</b><span>{c.line}</span><small>{c.years}</small><small>{c.entry}</small><Icon name="arrow" size={18} /></Link></li>)}</ul>
        </div></section>
      ))}
      <NextStep title="Not sure which one?" text="Tell us your marks and what you enjoy. We will suggest a course." />
    </>
  );
}

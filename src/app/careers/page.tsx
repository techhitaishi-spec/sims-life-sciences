import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero, Shot } from "@/components/ui";
import { groups, inGroup } from "@/data/courses";

export const metadata: Metadata = { title: "Careers", description: "Where courses at SIMS College of Life Sciences can lead, and career registration for students and graduates." };

export default function Careers() {
  return (
    <>
      <PageHero title="Careers" lead="What each group of courses prepares you for." photo="students/four-in-blazers" focus="45% 40%" code="CAREERS" />
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">From course to work</h2><p data-reveal="right">These are the usual paths in each field. They are a guide, not a promise of a job.</p></div>
        <div className="routes">{groups.map((g, i) => <div key={g.id} data-reveal={i % 2 ? "right" : "left"}><h3>{g.label}</h3><ul>{inGroup(g.id).map((c) => <li key={c.slug}><Link href={`/courses/${c.slug}`}>{c.name}</Link><span>{c.leads.slice(0, 3).join(", ")}</span></li>)}</ul></div>)}</div>
      </div></section>
      <section className="sec sec-leaf"><div className="wrap duo">
        <Shot slug="classes/working-together" sizes="(max-width: 899px) 100vw, 46vw" focus="55% 40%" />
        <div data-reveal="right"><h2>Start before the final year</h2><p>Keep your lab records neat, because employers ask about them. Learn one piece of software well. Go on every industry visit you are offered, and ask questions when you get there.</p></div>
      </div></section>
      <section className="sec sec-brown" id="register"><div className="wrap duo">
        <div data-reveal="left"><h2>Career registration</h2><p>For our students and graduates. Leave your details so the college can reach you about openings.</p></div>
        <div data-reveal="right"><EnquiryForm kind="career" /></div>
      </div></section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { delay, NextStep, PageHero, Shot } from "@/components/ui";
import { courses, getCourse } from "@/data/courses";
import { bands } from "@/lib/dna";

type Props = { params: Promise<{ course: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).course);
  return c ? { title: c.name, description: `${c.name} at SIMS College of Life Sciences, Guntur. ${c.line} ${c.years}, ${c.terms}.` } : {};
}

export default async function CoursePage({ params }: Props) {
  const c = getCourse((await params).course);
  if (!c) notFound();
  const at = courses.indexOf(c), others = [1, 2, 3].map((k) => courses[(at + k) % courses.length]);
  return (
    <>
      <PageHero title={c.name} lead={c.line} photo={c.photo} focus={c.focus} code={c.name.replace(/^[BM]\.\w+ /, "").toUpperCase()}>
        <dl className="top-facts"><div><dt>Length</dt><dd>{c.years}, {c.terms}</dd></div><div><dt>Entry</dt><dd>{c.entry}</dd></div></dl>
      </PageHero>
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>About the course</h2><p>{c.about}</p><span className="bands is-wide" style={{ backgroundImage: bands(c.name) }} aria-hidden="true" /><p className="note">{c.name.replace(/^[BM]\.\w+ /, "")}, written in DNA.</p></div>
        <Shot slug={c.second} sizes="(max-width: 899px) 100vw, 46vw" />
      </div></section>
      <section className="sec sec-leaf"><div className="wrap">
        <div className="head"><h2 data-reveal="left">What you study</h2><p data-reveal="right">The main areas. The university syllabus sets the exact papers each semester.</p></div>
        <ul className="study">{c.study.map(([name, text], i) => <li key={name} data-reveal={i % 2 ? "right" : "left"} style={delay((i % 2) * 90)}><h3>{name}</h3><p>{text}</p></li>)}</ul>
      </div></section>
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>Where it can lead</h2><p>Some of the paths graduates in this subject take. A degree opens the door, and your marks and lab skills carry you through it.</p></div>
        <ul className="leads" data-reveal="right">{c.leads.map((l) => <li key={l}><Icon name="check" size={18} />{l}</li>)}</ul>
      </div></section>
      <section className="sec sec-brown"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Other courses</h2><p data-reveal="right"><Link href="/courses">Compare all courses</Link></p></div>
        <ul className="others">{others.map((o, i) => <li key={o.slug} data-reveal="bottom" style={delay(i * 80)}><Link href={`/courses/${o.slug}`}><span className="bands" style={{ backgroundImage: bands(o.name) }} aria-hidden="true" /><b>{o.name}</b><span>{o.line}</span></Link></li>)}</ul>
      </div></section>
      <NextStep title={`Ask about ${c.name}`} text="Seats, fees and dates change each year. We will send you the current details." topic={c.name} />
    </>
  );
}

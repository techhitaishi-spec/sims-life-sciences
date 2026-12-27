import type { Metadata } from "next";
import { delay, NextStep, PageHero, Shot, Button } from "@/components/ui";
import { bachelors, masters } from "@/data/courses";

export const metadata: Metadata = { title: "About the College", description: "SIMS College of Life Sciences opened in Guntur in 2005. It is part of the SIMS Group of Institutions and affiliated to Acharya Nagarjuna University." };

export default function About() {
  return (
    <>
      <PageHero title="About the college" lead="A science college in Guntur, open since 2005 and part of the SIMS family." photo="campus/morning-walk" focus="50% 45%" code="SIMS 2005" />
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>Built on healthcare, open to all of science</h2>
          <p>SIMS began with a nursing institute started by the late Ln. B. R. Prasad and grew into a group of colleges in nursing, pharmacy, physiotherapy, life sciences and management.</p>
          <p>The College of Life Sciences joined that family in 2005. It teaches the sciences behind health, food and water, and has added computing, data and commerce alongside them.</p></div>
        <Shot slug="classes/lecture-hall" sizes="(max-width: 899px) 100vw, 46vw" focus="40% 60%" />
      </div></section>
      <section className="sec sec-leaf"><div className="wrap">
        <div className="head"><h2 data-reveal="left">At a glance</h2></div>
        <dl className="glance">
          {[["Opened", "2005"], ["University", "Acharya Nagarjuna University, Guntur"], ["Bachelor's degrees", `${bachelors} courses, each 3 years`], ["Master's degrees", `${masters} courses, each 2 years`], ["Teaching", "Semester system"], ["Campus", "Mangaldas Nagar, Guntur"]].map(([k, v], i) => <div key={k} data-reveal={i % 2 ? "right" : "left"} style={delay(i * 50)}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div></section>
      <section className="sec"><div className="wrap duo duo-flip">
        <Shot slug="people/faculty-meeting" sizes="(max-width: 899px) 100vw, 46vw" focus="50% 50%" />
        <div data-reveal="right"><h2>The people who teach</h2><p>Teaching here stays close to the bench. A method is explained on the board first, then tried in the lab with a teacher beside you.</p><Button href="/laboratories" tone="dark">See the laboratories</Button></div>
      </div></section>
      <NextStep title="Meet us in person" text="Come during college hours and we will show you round." />
    </>
  );
}

import Link from "next/link";
import { CourseBoard } from "@/components/CourseBoard";
import { HelixStage } from "@/components/HelixStage";
import { HomeHero } from "@/components/HomeHero";
import { NameInDna } from "@/components/NameInDna";
import { Photo } from "@/components/Photo";
import { PhotoDna } from "@/components/PhotoDna";
import { Replication } from "@/components/Replication";
import { Button, delay, Shot, Tour } from "@/components/ui";
import { bachelors, masters } from "@/data/courses";

const shots = [
  { name: "Biology lab", slug: "labs/biology-lab", focus: "30% 50%" },
  { name: "Chemistry lab", slug: "students/four-at-the-bench", focus: "45% 40%" },
  { name: "Computer lab", slug: "computing/one-screen", focus: "70% 40%" },
  { name: "On campus", slug: "campus/friends-by-the-palm", focus: "45% 40%" },
];
const says = [
  { text: "Biotechnology, food science, computing and commerce, together on one campus in Guntur.", by: "Eleven courses" },
  { text: "Grow a culture, test a sample, write a program. You learn each one by doing it yourself.", by: "In the laboratories" },
  { text: "Walk through the labs and ask us anything before you apply.", by: "Visit the college" },
];
const paths = [
  ["Laboratories", "Hospitals, diagnostic centres and medicine makers need people who can run a test and trust the result."],
  ["Food and farms", "Processing plants, hatcheries and quality teams, in a state that grows and exports a great deal of both."],
  ["Software and data", "Developers, analysts and support teams, in every kind of company."],
  ["Further study", "An M.Sc here or elsewhere, then research or teaching."],
];

export default function Home() {
  return (
    <>
      <HomeHero shots={shots.map((s, i) => ({ name: s.name, photo: <Photo slug={s.slug} sizes="100vw" priority={i === 0} focus={s.focus} /> }))}>
        <h1>Life is written in four letters. Learn to read it.</h1>
        <p>Science degrees in Guntur, from microbiology to data science, taught at the bench since 2005.</p>
        <div className="row"><Button href="/courses">See the courses</Button><Button href="/admissions" tone="line">How to join</Button></div>
      </HomeHero>

      <section className="sec intro"><div className="wrap intro-in">
        <div data-reveal="left"><h2>A science college where you do the science</h2><p>Plates are poured, tubes are heated and code is run by students, not just shown to them. Our laboratories, computer lab and garden are all on one campus in Mangaldas Nagar.</p><Button href="/about" tone="dark">About the college</Button></div>
        <dl className="facts">
          <div data-reveal="right"><dt data-count="2005">2005</dt><dd>the year we opened</dd></div>
          <div data-reveal="right" style={delay(80)}><dt data-count={bachelors}>{bachelors}</dt><dd>bachelor&rsquo;s degrees</dd></div>
          <div data-reveal="right" style={delay(160)}><dt data-count={masters}>{masters}</dt><dd>master&rsquo;s degrees</dd></div>
          <div data-reveal="right" style={delay(240)}><dt>ANU</dt><dd>affiliated to Acharya Nagarjuna University</dd></div>
        </dl>
      </div></section>

      <PhotoDna says={says}><Button href="/admissions">Get started now</Button></PhotoDna>

      <Replication />

      <section className="sec courses"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Find your course</h2><p data-reveal="right">Each strip is the subject&rsquo;s own name, written in DNA.</p></div>
        <CourseBoard />
      </div></section>

      <section className="sec sec-leaf"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Where you will learn</h2><p data-reveal="right">Four places, one campus.</p></div>
        <Tour stops={[
          { title: "The flow cabinet", text: "Clean air moves over the bench so that nothing unwanted lands in your culture. This is where sterile technique becomes a habit.", photo: "labs/laminar-flow-lesson", focus: "40% 40%" },
          { title: "The teaching board", text: "Estimating protein by the Biuret method: first on the board, then with your own tubes.", photo: "classes/biuret-method", focus: "50% 40%" },
          { title: "The computer lab", text: "Long rows of machines for programming, data work and accounting software.", photo: "computing/teacher-in-the-lab", focus: "50% 30%" },
          { title: "The garden", text: "Plant science with soil on your hands. Students plant, water and collect here.", photo: "garden/smile-in-the-garden", focus: "50% 45%", more: <Button href="/laboratories" tone="dark">All laboratories</Button> },
        ]} />
      </div></section>

      <section className="sec sec-green"><HelixStage axis="x" on="green" className="spell-helix" text="YOUR NAME " speed={0.2} /><div className="wrap spell-wrap">
        <div data-reveal="left"><h2>Your name, written in DNA</h2><p>Each letter becomes four bases. Researchers use the same idea to store whole files inside DNA.</p></div>
        <NameInDna />
      </div></section>

      <section className="sec after"><div className="wrap after-in">
        <Shot slug="campus/laughing-over-notes" sizes="(max-width: 899px) 100vw, 46vw" focus="50% 40%" />
        <div><h2 data-reveal="right">Where it can take you</h2>
          <ul className="paths">{paths.map(([name, text], i) => <li key={name} data-reveal="right" style={delay(i * 70)}><b>{name}</b><span>{text}</span></li>)}</ul>
          <div data-reveal="right"><Button href="/careers" tone="dark">Careers</Button></div></div>
      </div></section>

      <section className="join">
        <div className="join-photo"><div data-parallax="-0.08"><Photo slug="campus/morning-walk" sizes="100vw" focus="50% 45%" /></div></div>
        <div className="wrap"><div className="join-copy" data-reveal="left"><h2>Come and see the labs</h2><p>Ask us about a course, or walk through the college with us in Guntur. <Link href="/gallery">See more photos</Link>.</p><div className="row"><Button href="/admissions#enquiry">Send an enquiry</Button><Button href="/contact" tone="line" icon="pin">Plan a visit</Button></div></div></div>
      </section>
    </>
  );
}

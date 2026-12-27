import type { Metadata } from "next";
import { AdmissionForm } from "@/components/AdmissionForm";
import { CourseFinder } from "@/components/CourseFinder";
import { delay, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Admissions", description: "How to join SIMS College of Life Sciences, Guntur: eligibility, documents and an enquiry form." };
const steps = [
  ["Choose a course", "Use the finder below, or ask us which course suits your 10+2 group."],
  ["Talk to the office", "We confirm seats, fees and the university's dates for this year."],
  ["Bring your papers", "The office checks your marks and certificates."],
  ["Start class", "You get your timetable and identity card."],
];
const papers = ["10th class marks memo", "10+2 marks memo and pass certificate", "Transfer and study certificates", "Aadhaar card", "Caste and income certificates, if you are applying for a scholarship", "Passport-size photographs", "Degree certificates, for M.Sc courses"];

export default function Admissions() {
  return (
    <>
      <PageHero title="Admissions" lead="Admission is based on your 10+2 marks, or your degree marks for an M.Sc." photo="campus/laughing-over-notes" focus="50% 40%" code="JOIN SIMS" />
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">Four steps</h2></div>
        <ol className="steps">{steps.map(([name, text], i) => <li key={name} data-reveal={i % 2 ? "bottom" : "top"} style={delay(i * 80)}><span aria-hidden="true">{i + 1}</span><h3>{name}</h3><p>{text}</p></li>)}</ol>
      </div></section>
      <section className="sec sec-leaf"><div className="wrap duo">
        <div data-reveal="left"><h2>Which courses fit you?</h2><p>Choose what you studied. The office will confirm it against the current university rules.</p></div>
        <div data-reveal="right"><CourseFinder /></div>
      </div></section>
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>Papers to bring</h2><p>Bring the originals and copies. The office will confirm the exact list for your course.</p></div>
        <ul className="leads" data-reveal="right">{papers.map((p) => <li key={p}>{p}</li>)}</ul>
      </div></section>
      <section className="sec sec-brown" id="enquiry"><div className="wrap duo">
        <div data-reveal="left"><h2>Send an enquiry</h2><p>Tell us the course you want and we will get back to you. To talk now, call <a href={site.phones[0].href}>{site.phones[0].label}</a>.</p></div>
        <div data-reveal="right"><AdmissionForm /></div>
      </div></section>
    </>
  );
}

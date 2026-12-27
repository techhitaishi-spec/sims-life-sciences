import type { Metadata } from "next";
import { Button, NextStep, PageHero, Shot } from "@/components/ui";

export const metadata: Metadata = { title: "Campus Life", description: "The garden, classrooms and courtyard of SIMS College of Life Sciences, Guntur." };

export default function Campus() {
  return (
    <>
      <PageHero title="Campus life" lead="White buildings, tall palms and a garden that belongs to the students." photo="garden/green-cover" focus="50% 60%" code="CAMPUS" />
      <section className="sec"><div className="wrap duo">
        <div data-reveal="left"><h2>Hands in the soil</h2><p>Plant science starts outside. Students pot, plant and water, and learn the names of what they grow.</p></div>
        <div className="twins"><Shot slug="garden/potting" sizes="(max-width: 899px) 50vw, 23vw" /><Shot slug="garden/watering-the-palm" sizes="(max-width: 899px) 50vw, 23vw" wait={120} /></div>
      </div></section>
      <section className="sec sec-leaf"><div className="wrap duo duo-flip">
        <div className="twins"><Shot slug="campus/on-the-way" sizes="(max-width: 899px) 50vw, 23vw" /><Shot slug="classes/urea-cycle" sizes="(max-width: 899px) 50vw, 23vw" wait={120} /></div>
        <div data-reveal="right"><h2>Between classes</h2><p>The courtyard fills up when the bell goes. So do the boards: this one still has the urea cycle on it.</p></div>
      </div></section>
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">In the classroom</h2><div data-reveal="right"><Button href="/gallery" tone="dark">Photo gallery</Button></div></div>
        <div className="pairup"><Shot slug="classes/at-the-blackboard" sizes="(max-width: 899px) 100vw, 46vw" /><Shot slug="classes/taking-notes" sizes="(max-width: 899px) 100vw, 46vw" wait={120} /></div>
      </div></section>
      <NextStep title="Spend a morning here" text="Call first and we will plan it around a class you would like to see." />
    </>
  );
}

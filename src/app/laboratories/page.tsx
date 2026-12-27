import type { Metadata } from "next";
import { NextStep, PageHero, Shot, Tour } from "@/components/ui";

export const metadata: Metadata = { title: "Laboratories", description: "Microbiology, chemistry, biology and computer laboratories, and a teaching garden, at SIMS College of Life Sciences, Guntur." };

export default function Laboratories() {
  return (
    <>
      <PageHero title="Laboratories" lead="Five working spaces, from a sterile cabinet to an open garden." photo="labs/microbiology-bench" focus="40% 60%" code="LABS" />
      <section className="sec sec-leaf"><div className="wrap"><Tour stops={[
        { title: "Microbiology", text: "Petri dishes, mortars, flasks and a laminar air flow cabinet. Students culture microbes on plates and learn to keep a bench sterile.", photo: "labs/petri-dishes", focus: "50% 70%" },
        { title: "Chemistry and biochemistry", text: "Long benches with a gas burner at every place. Students heat, mix and test by hand, and keep a written record of each practical.", photo: "labs/three-heating-tubes", focus: "50% 30%" },
        { title: "Biology", text: "Bones, organ models, preserved specimens and wall charts, so you can hold the thing you are reading about.", photo: "biology/skull-lesson", focus: "50% 35%" },
        { title: "Computing", text: "Rows of machines for programming, statistics and accounting software, shared by the science and commerce courses.", photo: "computing/computer-lab", focus: "40% 60%" },
        { title: "The garden", text: "A living collection beside the classrooms. Students grow plants, collect leaves and look after the beds.", photo: "garden/collecting-leaves", focus: "50% 50%" },
      ]} /></div></section>
      <section className="sec"><div className="wrap">
        <div className="head"><h2 data-reveal="left">On the bench</h2><p data-reveal="right">Some of what you will use.</p></div>
        <div className="trio">{[["labs/laminar-flow-cabinet", "Laminar air flow cabinet"], ["labs/volumetric-flasks", "Volumetric flasks"], ["biology/specimen-jars", "Preserved specimens"], ["labs/mortars", "Mortars and pestles"], ["biology/organ-models", "Organ models"]].map(([slug, name], i) => <div key={slug}><Shot slug={slug} sizes="(max-width: 899px) 50vw, 30vw" wait={i * 60} /><p>{name}</p></div>)}</div>
      </div></section>
      <NextStep title="See them for yourself" text="Call us first and we will show you round." />
    </>
  );
}

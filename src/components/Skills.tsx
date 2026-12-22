import { motion } from "motion/react";
import { skillGroups } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import SkillWeb from "./SkillWeb";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="02"
        label="skills"
        title="Tech stack"
        subtitle="Click the core to see the tools I use to build, train and ship AI systems."
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="glass hud overflow-hidden rounded-2xl"
      >
        <SkillWeb className="h-[580px] w-full md:h-[560px]" />
      </motion.div>

      {/* The web is drawn on a canvas, so screen readers get the same skills as a list */}
      <div className="sr-only">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <ul>
              {g.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

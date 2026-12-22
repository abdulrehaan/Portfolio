import { motion } from "motion/react";
import { skillGroups } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import SkillWeb from "./SkillWeb";

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        label="skills"
        title="Tech stack"
        subtitle="The tools I use to build, train and ship AI systems."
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

      {/*
        The same skills as a plain list. On phones it is shown under the web (where the web
        only lists the groups until one is tapped), so a quick skim shows everything. On larger
        screens the open web already shows every skill, so the list is kept for screen readers.
      */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 md:sr-only">
        {skillGroups.map((g) => (
          <div key={g.title} className="glass rounded-xl p-4">
            <h3 className="font-mono text-[11px] uppercase tracking-wider text-cyan-neon">{g.title}</h3>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {g.skills.map((s) => (
                <li key={s} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[13px] text-slate-300">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

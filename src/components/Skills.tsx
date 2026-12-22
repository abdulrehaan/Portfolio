import { motion } from "motion/react";
import { Brain, Code, Database, Sparkles, Terminal, type LucideIcon } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  code: Code,
  brain: Brain,
  sparkles: Sparkles,
  database: Database,
  terminal: Terminal,
};

export default function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="02"
        label="skills"
        title="Tech stack"
        subtitle="The tools I reach for when building, training and shipping AI systems."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, gi) => {
          const Icon = icons[group.icon] ?? Code;
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: gi * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`glass hud group rounded-2xl p-6 transition-colors duration-500 hover:border-violet-neon/40 ${
                gi === 1 ? "lg:row-span-2" : ""
              }`}
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-lg bg-violet-neon/10 p-2.5 text-violet-neon transition duration-500 group-hover:bg-cyan-neon/10 group-hover:text-cyan-neon">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-white">{group.title}</h3>
              </div>
              <motion.ul
                className="flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.2 + gi * 0.08 } } }}
              >
                {group.skills.map((s) => (
                  <motion.li
                    key={s}
                    variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
                    whileHover={{ y: -3, scale: 1.06 }}
                    className="cursor-default rounded-md border border-cyan-neon/20 bg-cyan-neon/5 px-3 py-1.5 font-mono text-xs text-slate-300 transition-[color,border-color,box-shadow] duration-300 hover:border-cyan-neon hover:text-cyan-neon hover:shadow-[0_0_16px_rgba(34,211,238,0.45)]"
                  >
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

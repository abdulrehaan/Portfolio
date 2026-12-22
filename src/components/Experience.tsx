import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  // The timeline line "charges up" as the section scrolls through the viewport
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading index="03" label="experience" title="Where I've worked" />

      <div ref={ref} className="relative pl-10 md:pl-0">
        {/* track + charged line */}
        <div className="absolute left-3 top-0 h-full w-px bg-white/10 md:left-1/2" />
        <motion.div
          style={{ scaleY }}
          className="absolute left-3 top-0 h-full w-px origin-top bg-gradient-to-b from-cyan-neon via-violet-neon to-pink-neon shadow-[0_0_12px_#22d3ee] md:left-1/2"
        />

        <div className="space-y-16">
          {experience.map((job, i) => {
            const left = i % 2 === 0;
            return (
              <div key={job.company} className="relative md:grid md:grid-cols-2 md:gap-16">
                {/* node */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="absolute -left-10 top-6 flex h-7 w-7 -translate-x-[1px] items-center justify-center rounded-full border border-cyan-neon bg-void shadow-[0_0_18px_#22d3ee] md:left-1/2 md:-translate-x-1/2"
                >
                  <Briefcase className="h-3.5 w-3.5 text-cyan-neon" />
                </motion.div>

                <Reveal x={left ? -60 : 60} y={0} className={left ? "md:col-start-1" : "md:col-start-2"}>
                  <div
                    data-cursor="hover"
                    className="glass hud group rounded-2xl p-7 transition duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]"
                  >
                    <p className="font-mono text-xs text-cyan-neon">{job.period}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {job.role} <span className="text-violet-neon">@ {job.company}</span>
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-cyan-neon" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

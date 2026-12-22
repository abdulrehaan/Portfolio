import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "May 2025 – Jun 2025" → "2 mo"; "Present" counts up to this month. Both end months count. */
function duration(period: string) {
  const [start, end] = period.split(/\s*[–-]\s*/);
  const parse = (s: string) => {
    if (/present/i.test(s)) {
      const now = new Date();
      return now.getFullYear() * 12 + now.getMonth();
    }
    const [mon, year] = s.trim().split(/\s+/);
    const m = MONTHS.indexOf(mon.slice(0, 3));
    return m < 0 || !year ? NaN : Number(year) * 12 + m;
  };
  const months = parse(end) - parse(start) + 1;
  if (!Number.isFinite(months) || months < 1) return null;
  if (months < 12) return `${months} mo`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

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
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className="text-cyan-neon">{job.period}</span>
                      {job.current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                          Now
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                          Past
                        </span>
                      )}
                      {duration(job.period) && <span className="text-slate-500">· {duration(job.period)}</span>}
                    </div>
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
                    {job.tech && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-400 transition group-hover:border-violet-neon/40 group-hover:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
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

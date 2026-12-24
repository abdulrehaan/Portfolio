import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "May 2025" → months since year 0; "Present" → this month. */
function monthIndex(s: string) {
  if (/present/i.test(s)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [mon, year] = s.trim().split(/\s+/);
  const m = MONTHS.indexOf(mon.slice(0, 3));
  return m < 0 || !year ? NaN : Number(year) * 12 + m;
}

/** "May 2025 – Jun 2025" → "2 months". Both end months count. */
function duration(period: string) {
  const [start, end] = period.split(/\s*[–-]\s*/);
  const months = monthIndex(end) - monthIndex(start) + 1;
  if (!Number.isFinite(months) || months < 1) return null;
  if (months < 12) return `${months} ${months === 1 ? "month" : "months"}`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} ${y === 1 ? "year" : "years"}`;
}

// On wider screens the dates sit in their own column, with the timeline line between them and the role.
const DATE_COL = "md:grid-cols-[11rem_minmax(0,1fr)]";
const RAIL_X = "left-[7px] md:left-[calc(11rem+28px)]"; // centre of the line
const NODE_X = "left-0 md:left-[calc(11rem+21px)]"; //     a 15px dot centred on it

/** A calm, editorial timeline: newest role first, a line that fills in as you scroll. */
export default function Experience() {
  const reduced = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        title="Where I've worked"
        subtitle="Newest first: computer vision at Altaric, data science at Shadowfox and machine learning at CodSoft."
      />

      <ol ref={listRef} className="relative">
        {/* the timeline line, and the part of it you've scrolled past */}
        <div aria-hidden className={`absolute bottom-3 top-3 w-px bg-white/10 ${RAIL_X}`} />
        <motion.div
          aria-hidden
          style={{ scaleY: reduced ? 1 : fill }}
          className={`absolute bottom-3 top-3 w-px origin-top bg-gradient-to-b from-cyan-neon via-blue-neon to-violet-neon ${RAIL_X}`}
        />

        {experience.map((job) => {
          const dur = duration(job.period);
          return (
            <li key={job.company} className="group relative pb-16 pl-10 last:pb-0 md:pl-0">
              <span
                aria-hidden
                className={`absolute top-3 h-[15px] w-[15px] rounded-full border-2 transition-transform duration-300 group-hover:scale-125 ${NODE_X} ${
                  job.current
                    ? "border-cyan-neon bg-cyan-neon shadow-[0_0_0_5px_rgba(52,211,153,0.12)]"
                    : "border-slate-500 bg-void"
                }`}
              />

              <Reveal className={`grid gap-x-14 ${DATE_COL}`}>
                <div className="mb-2 md:mb-0 md:pt-3 md:text-right">
                  <p className="font-mono text-xs text-slate-400">{job.period}</p>
                  {dur && <p className="mt-0.5 font-mono text-[11px] text-slate-600">{dur}</p>}
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="font-display text-3xl font-normal leading-tight text-white md:text-4xl">
                      {job.company}
                    </h3>
                    {job.current && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 text-xs text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Now
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-base text-slate-300">{job.role}</p>

                  <ul className="mt-5 max-w-2xl space-y-2.5">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {job.tech && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-400">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import JobBackdrop from "./JobBackdrop";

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

/** "May 2025 – Jun 2025" → "2 mo". Both end months count. */
function duration(period: string) {
  const [start, end] = period.split(/\s*[–-]\s*/);
  const months = monthIndex(end) - monthIndex(start) + 1;
  if (!Number.isFinite(months) || months < 1) return null;
  if (months < 12) return `${months} mo`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

const ACCENT = { vision: "52,211,153", data: "167,243,208", ml: "110,231,183" } as const;

/** Newest role first; each card shows a faint animated picture of that kind of work. */
export default function Experience() {
  const listRef = useRef<HTMLDivElement>(null);

  // The card nearest the middle of the screen is the one being read, and lights up.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  const centers = useRef(experience.map((_, i) => (i + 0.5) / experience.length));
  useEffect(() => {
    const list = listRef.current!;
    const measure = () => {
      const H = list.offsetHeight || 1;
      centers.current = [...list.children].map((c) => {
        const el = c as HTMLElement;
        return (el.offsetTop + el.offsetHeight / 2) / H;
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    let best = 0;
    centers.current.forEach((c, i) => {
      if (Math.abs(p - c) < Math.abs(p - centers.current[best])) best = i;
    });
    setActive(best);
  });

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        title="Where I've worked"
        subtitle="Newest first: computer vision at Altaric, data science at Shadowfox and machine learning at CodSoft."
      />

      <div ref={listRef} className="space-y-8">
        {experience.map((job, i) => {
          const isActive = i === active;
          const acc = ACCENT[job.visual];
          const dur = duration(job.period);
          return (
            <Reveal key={job.company}>
              <article
                className="glass group relative overflow-hidden rounded-2xl transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1"
                style={{
                  borderColor: isActive ? `rgba(${acc},0.55)` : undefined,
                  boxShadow: isActive ? `0 0 46px -10px rgba(${acc},0.5)` : undefined,
                }}
              >
                <JobBackdrop
                  kind={job.visual}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 group-hover:opacity-90 ${
                    isActive ? "opacity-75" : "opacity-45"
                  }`}
                />
                {/* keeps the text side dark enough to read */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0b0c0d]/95 via-[#0b0c0d]/85 to-[#0b0c0d]/45 md:via-[#0b0c0d]/75 md:to-[#0b0c0d]/0"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 top-0 h-px"
                  style={{ background: `linear-gradient(90deg, transparent, rgba(${acc},0.8), transparent)` }}
                />

                <div className="relative p-7 md:p-9">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="text-slate-300">{job.period}</span>
                    {dur && <span className="text-slate-500">· {dur}</span>}
                    {job.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-300">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </span>
                        Now
                      </span>
                    ) : (
                      <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                        Completed
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-white md:text-2xl">
                    {job.role}{" "}
                    <span style={{ color: `rgb(${acc})` }} className="transition-[filter] group-hover:brightness-125">
                      @ {job.company}
                    </span>
                  </h3>

                  <ul className="mt-4 space-y-3 md:max-w-[62%]">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45" style={{ background: `rgb(${acc})` }} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  {job.tech && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-void/60 px-3 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

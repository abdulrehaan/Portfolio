import { useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { experience } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import JobBackdrop from "./JobBackdrop";
import TrainingCurve, { buildCurve, type Checkpoint } from "./TrainingCurve";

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

const splitPeriod = (period: string) => period.split(/\s*[–-]\s*/);

/** "May 2025 – Jun 2025" → "2 mo". Both end months count. */
function duration(period: string) {
  const [start, end] = splitPeriod(period);
  const months = monthIndex(end) - monthIndex(start) + 1;
  if (!Number.isFinite(months) || months < 1) return null;
  if (months < 12) return `${months} mo`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

const ACCENT = { vision: "34,211,238", data: "168,85,247", ml: "244,114,182" } as const;

/** True on screens wide enough for the side-by-side layout. */
function useIsDesktop() {
  const [desktop, setDesktop] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
}

export default function Experience() {
  const reduced = useReducedMotion();
  const desktop = useIsDesktop();
  const listRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, margin: "-80px" });

  // Oldest first, so the curve is drawn left to right as you read down.
  const jobs = useMemo(() => [...experience].reverse(), []);
  const n = jobs.length;

  // Place each checkpoint on the time axis at the month the job ended (or now).
  const { geometry, checkpoints, ticks } = useMemo(() => {
    const first = monthIndex(splitPeriod(jobs[0].period)[0]) - 4;
    const ends = jobs.map((j) => monthIndex(splitPeriod(j.period)[1]));
    const last = Math.max(...ends) + 3;
    const span = last - first;
    const ts = ends.map((e) => (e - first) / span);
    const ticks: { t: number; label: string }[] = [];
    for (let y = Math.ceil(first / 12); y * 12 <= last; y++) {
      ticks.push({ t: (y * 12 - first) / span, label: String(y) });
    }
    const checkpoints: Checkpoint[] = jobs.map((j, i) => ({
      label: `epoch_${String(i + 1).padStart(2, "0")}`,
      company: j.company,
      current: j.current,
      color: `rgb(${ACCENT[j.visual]})`,
    }));
    return { geometry: buildCurve(ts), checkpoints, ticks };
  }, [jobs]);

  // Scroll through the cards → draw the curve. Each checkpoint is reached as its card crosses the middle of the screen.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 55%", "end 55%"] });
  // Where each card's middle sits in the list (0–1), measured, since cards differ in height.
  const centers = useRef(jobs.map((_, i) => (i + 0.5) / n));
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
  const mapped = useTransform(scrollYProgress, (p) => {
    // piecewise-linear: list start → 0, card i's middle → checkpoint i, list end → 1
    const xs = [0, ...centers.current, 1];
    const ys = [0, ...geometry.checkpointFracs, 1];
    if (p <= 0) return 0;
    for (let i = 1; i < xs.length; i++) {
      if (p <= xs[i]) return ys[i - 1] + ((p - xs[i - 1]) / (xs[i] - xs[i - 1] || 1)) * (ys[i] - ys[i - 1]);
    }
    return 1;
  });
  const scrollDrawn = useSpring(mapped, { stiffness: 110, damping: 28, restDelta: 0.0005 });

  // On phones the chart sits above the cards, so it simply draws itself once it comes into view.
  const viewDrawn = useMotionValue(0);
  useEffect(() => {
    if (!desktop && chartInView && !reduced) {
      const a = animate(viewDrawn, 1, { duration: 2.4, ease: [0.22, 1, 0.36, 1] });
      return () => a.stop();
    }
  }, [desktop, chartInView, reduced, viewDrawn]);
  const full = useMotionValue(1);
  const drawn = reduced ? full : desktop ? scrollDrawn : viewDrawn;

  // Which checkpoints the curve has passed, and which card is being read.
  const countReached = (f: number) => geometry.checkpointFracs.filter((c) => f >= c - 0.004).length;
  const [reached, setReached] = useState(() => countReached(drawn.get()));
  const [active, setActive] = useState(0);
  useMotionValueEvent(drawn, "change", (f) => setReached(countReached(f)));
  useEffect(() => setReached(countReached(drawn.get())), [drawn]);
  // The card being read is the one whose middle is closest to the reading line.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    let best = 0;
    centers.current.forEach((c, i) => {
      if (Math.abs(p - c) < Math.abs(p - centers.current[best])) best = i;
    });
    setActive(best);
  });

  const activeJob = jobs[active];

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        index="03"
        label="experience"
        title="Where I've worked"
        subtitle="My career as a training run: every internship is a checkpoint, and the loss keeps going down."
      />

      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
        {/* chart: sticky beside the cards on desktop, on top on phones */}
        <div className="mb-10 lg:mb-0">
          <Reveal className="lg:sticky lg:top-28">
            <div ref={chartRef} className="glass hud rounded-2xl p-5 sm:p-6">
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-slate-500">
                <span>
                  <span className="text-cyan-neon">&gt;</span> career.fit(epochs={n})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                  live
                </span>
              </div>
              <TrainingCurve
                geometry={geometry}
                checkpoints={checkpoints}
                ticks={ticks}
                drawn={drawn}
                reached={reached}
                active={desktop ? active : -1}
                compact={!desktop}
              />
              {/* training log for the card being read (desktop only, where the chart stays in view) */}
              <div className="mt-3 hidden border-t border-white/5 pt-3 font-mono text-xs leading-relaxed lg:block">
                <p className="text-slate-400">
                  epoch {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  <span className="text-slate-600"> · </span>
                  <span style={{ color: `rgb(${ACCENT[activeJob.visual]})` }}>{activeJob.company}</span>
                </p>
                <p className="text-slate-500">
                  status:{" "}
                  {activeJob.current ? (
                    <span className="text-emerald-300">
                      training<span className="caret" />
                    </span>
                  ) : (
                    <span className="text-slate-300">converged ✓</span>
                  )}
                </p>
                <p className="mt-2 text-[11px] text-slate-600">// loss = what I didn&apos;t know yet</p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* cards */}
        <div ref={listRef} className="relative space-y-8 lg:py-[14vh]">
          {jobs.map((job, i) => {
            const isActive = desktop && i === active;
            const acc = ACCENT[job.visual];
            const dur = duration(job.period);
            return (
              <Reveal key={job.company}>
                <article
                  data-cursor="hover"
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#070912]/95 via-[#070912]/85 to-[#070912]/45 md:via-[#070912]/75 md:to-[#070912]/0"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 top-0 h-px"
                    style={{ background: `linear-gradient(90deg, transparent, rgba(${acc},0.8), transparent)` }}
                  />

                  <div className="relative p-7">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span style={{ color: `rgb(${acc})` }}>epoch_{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-slate-300">{job.period}</span>
                      {dur && <span className="text-slate-500">· {dur}</span>}
                      {job.current ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-emerald-300">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          </span>
                          Now · training
                        </span>
                      ) : (
                        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-slate-500">
                          Converged ✓
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-xl font-semibold text-white">
                      {job.role}{" "}
                      <span style={{ color: `rgb(${acc})` }} className="transition-[filter] group-hover:brightness-125">
                        @ {job.company}
                      </span>
                    </h3>

                    <ul className="mt-4 space-y-3 md:max-w-[85%]">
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
      </div>
    </section>
  );
}


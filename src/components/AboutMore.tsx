import type { ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Database, Feather, Gauge, Rocket, ScanEye, Sparkles, type LucideIcon } from "lucide-react";
import { journey, pillars, principles } from "../data/portfolio";
import Reveal from "./Reveal";

const pillarIcons: Record<(typeof pillars)[number]["icon"], LucideIcon> = {
  vision: ScanEye,
  genai: Sparkles,
  data: Database,
};
const principleIcons: Record<(typeof principles)[number]["icon"], LucideIcon> = {
  data: Database,
  measure: Gauge,
  ship: Rocket,
  simple: Feather,
};

function SubHeading({ children, subtitle }: { children: ReactNode; subtitle?: string }) {
  return (
    <Reveal className="mb-10">
      <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{children}</h2>
      <div className="mt-4 h-px w-28 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
      {subtitle && <p className="mt-4 max-w-2xl text-slate-400">{subtitle}</p>}
    </Reveal>
  );
}

/** The path so far: a rail across the page on desktop, down the side on phones. */
function Journey() {
  const last = journey.length - 1;
  return (
    <div>
      <SubHeading subtitle="From the first ML course to shipping AI people can use.">My journey</SubHeading>
      {/* the rail draws itself in when the timeline comes into view (triggered here: a rail at scale 0 has no size to observe) */}
      <motion.div className="relative" initial="hidden" whileInView="shown" viewport={{ once: true, margin: "-80px" }}>
        <motion.div
          aria-hidden
          className="absolute left-[5px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-cyan-neon/70 via-violet-neon/60 to-cyan-neon/70 lg:hidden"
          variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1 } }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.div
          aria-hidden
          className="absolute left-0 right-0 top-[5px] hidden h-px origin-left bg-gradient-to-r from-cyan-neon/70 via-violet-neon/60 to-cyan-neon/70 lg:block"
          variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <ol className="grid gap-8 lg:grid-cols-6 lg:gap-6">
          {journey.map((j, i) => (
            <motion.li
              key={j.title}
              className="relative pl-8 lg:pl-0 lg:pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <span
                aria-hidden
                className={`absolute left-0 top-1.5 h-[11px] w-[11px] rounded-full border-2 lg:top-0 ${
                  i === last
                    ? "border-emerald-400 bg-emerald-400/30 shadow-[0_0_10px_rgba(52,211,153,0.6)]"
                    : "border-cyan-neon bg-void"
                }`}
              />
              <p className={`font-mono text-xs ${i === last ? "text-emerald-400" : "text-cyan-neon"}`}>{j.when}</p>
              <h3 className="mt-1.5 font-semibold leading-snug text-white">{j.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{j.text}</p>
            </motion.li>
          ))}
        </ol>
      </motion.div>
    </div>
  );
}

function Pillars() {
  return (
    <div>
      <SubHeading subtitle="Three areas I work in, each with something real to show for it.">What I bring</SubHeading>
      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p, i) => {
          const Icon = pillarIcons[p.icon];
          return (
            <Reveal key={p.title} delay={i * 0.1}>
              <div className="glass hud group flex h-full flex-col rounded-3xl p-7 transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/30">
                <div className="w-fit rounded-2xl border border-cyan-neon/20 bg-cyan-neon/5 p-3 text-cyan-neon">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{p.text}</p>
                <Link
                  to={p.proof.to}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-mono text-xs text-cyan-neon transition hover:text-white"
                >
                  See it: {p.proof.label}
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

function Principles() {
  return (
    <div>
      <SubHeading subtitle="The habits behind the projects.">How I work</SubHeading>
      <div className="grid gap-px overflow-hidden rounded-3xl border border-white/5 bg-white/5 sm:grid-cols-2">
        {principles.map((p, i) => {
          const Icon = principleIcons[p.icon];
          return (
            <Reveal key={p.title} delay={i * 0.08} className="bg-void">
              <div className="flex h-full gap-5 bg-panel/60 p-7 transition duration-500 hover:bg-panel">
                <Icon className="mt-1 h-5 w-5 shrink-0 text-violet-neon" />
                <div>
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-400">{p.text}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

/** The extra About-page sections below the bio: journey, what I bring, how I work. */
export default function AboutMore() {
  return (
    <div className="mt-28 space-y-28">
      <Journey />
      <Pillars />
      <Principles />
    </div>
  );
}

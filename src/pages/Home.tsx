import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, Award, GraduationCap, Mail } from "lucide-react";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  stats,
} from "../data/portfolio";
import Hero from "../components/Hero";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import { usePageTitle } from "./Page";

/** "See all →" link to a section's own page. */
function More({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-cyan-neon transition hover:text-white"
    >
      {children}
      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
    </Link>
  );
}

/** One overview tile on the home page. */
function Tile({
  title,
  to,
  more,
  className = "",
  delay = 0,
  children,
}: {
  title: string;
  to: string;
  more: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="glass flex h-full flex-col rounded-3xl p-6 md:p-8">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-3xl font-normal text-white">{title}</h3>
          <More to={to}>{more}</More>
        </div>
        <div className="flex flex-1 flex-col">{children}</div>
      </div>
    </Reveal>
  );
}

export default function Home() {
  usePageTitle();
  const latest = experience[0];

  return (
    <>
      <Hero />

      <section id="overview" className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <Reveal className="mb-12">
          <h2 className="font-display text-5xl font-normal tracking-[-0.01em] text-white md:text-6xl">At a glance</h2>
          <div className="mt-4 h-px w-40 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
          <p className="mt-5 max-w-2xl text-slate-400">
            A quick look at everything. Each part has its own page with the full story.
          </p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-6">
          {/* About */}
          <Tile title="About me" to="/about" more="More about me" className="lg:col-span-3">
            <p className="leading-relaxed text-slate-300">
              I'm an <span className="text-white">AI engineer</span> with a B.Tech in Artificial Intelligence. I work
              across <span className="text-cyan-neon">computer vision</span>,{" "}
              <span className="text-violet-neon">generative AI</span> and{" "}
              <span className="text-blue-neon">data analytics</span>, from cleaning messy data to shipping models people
              can use.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-400">
              <GraduationCap className="h-5 w-5 shrink-0 text-cyan-neon" />
              <span>
                {education.school} · {education.period}
              </span>
            </div>
            <dl className="mt-auto grid grid-cols-2 gap-4 pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-gradient text-2xl font-bold">
                    <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} />
                  </dd>
                  <p className="mt-1 text-xs leading-snug text-slate-500" aria-hidden>
                    {s.label}
                  </p>
                </div>
              ))}
            </dl>
          </Tile>

          {/* Experience */}
          <Tile title="Experience" to="/experience" more="Full timeline" className="lg:col-span-3" delay={0.1}>
            <ol className="space-y-5">
              {experience.map((e) => (
                <li key={e.company} className="flex gap-4">
                  <span
                    className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                      e.current ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" : "bg-slate-600"
                    }`}
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-white">
                      {e.role} <span className="text-slate-400">@ {e.company}</span>
                    </p>
                    <p className="font-mono text-xs text-slate-500">
                      {e.period}
                      {e.current && <span className="ml-2 text-emerald-400">now</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-8 text-sm leading-relaxed text-slate-400">{latest.points[0]}</p>
          </Tile>

          {/* Projects */}
          <Tile title="Projects" to="/projects" more="See projects in depth" className="lg:col-span-6" delay={0.1}>
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => {
                const preview = p.image?.src ?? p.video?.poster;
                const live = p.links?.find((l) => l.kind === "live")?.href;
                return (
                  <div
                    key={p.title}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-500 hover:-translate-y-1 hover:border-cyan-neon/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.07)]"
                  >
                    {preview && (
                      <Link to="/projects" tabIndex={-1} aria-hidden className="block aspect-[16/9] overflow-hidden">
                        <img
                          src={preview}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-[1.04]"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-baseline justify-between gap-3">
                        <h4 className="text-lg font-semibold text-white">
                          <Link to="/projects" className="hover:text-cyan-neon">
                            {p.title}
                          </Link>
                        </h4>
                      </div>
                      <p className="mt-1 text-sm text-slate-400">{p.tagline}</p>
                      <div className="mt-auto flex flex-wrap gap-2 pt-4">
                        {p.tech.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[11px] text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                        {live && (
                          <a
                            href={live}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-auto inline-flex items-center gap-1 font-mono text-xs text-cyan-neon hover:text-white"
                          >
                            Try it live <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Tile>

          {/* Skills */}
          <Tile title="Skills" to="/skills" more="All skills" className="lg:col-span-4">
            <div className="grid gap-5 sm:grid-cols-2">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <p className="text-sm font-semibold text-slate-200">{g.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{g.skills.slice(0, 4).join(" · ")}</p>
                </div>
              ))}
            </div>
          </Tile>

          {/* Certifications */}
          <Tile title="Certifications" to="/certifications" more="View all" className="lg:col-span-2" delay={0.1}>
            <ul className="space-y-3">
              {certifications.map((c) => (
                <li key={c.name} className="flex gap-3 text-sm">
                  <Award className="mt-0.5 h-4 w-4 shrink-0 text-violet-neon" />
                  <span className="text-slate-300">
                    {c.name} <span className="text-slate-500">· {c.issuer}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Tile>

          {/* Contact */}
          <Reveal className="lg:col-span-6">
            <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-6 md:flex-row md:items-center md:p-8">
              <div>
                <h3 className="font-display text-3xl font-normal text-white md:text-4xl">Let's build something intelligent</h3>
                <p className="mt-2 text-slate-400">Reach me by email, LinkedIn or GitHub.</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon px-6 py-3 font-mono text-sm font-semibold text-void shadow-[0_0_30px_rgba(34,211,238,0.17)] transition hover:shadow-[0_0_45px_rgba(168,85,247,0.3)]"
                >
                  <Mail className="h-4 w-4" /> Email me
                </a>
                <More to="/contact">All contact options</More>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

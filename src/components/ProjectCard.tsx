import { useCallback, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Car,
  Code2,
  Eye,
  FileText,
  Globe,
  Lock,
  PenTool,
  Play,
  ScanEye,
  type LucideIcon,
} from "lucide-react";
import type { Project, ProjectLink } from "../data/portfolio";
import ModelCardDialog from "./ModelCardDialog";

const icons: Record<Project["icon"], LucideIcon> = { scan: ScanEye, pen: PenTool, eye: Eye, car: Car };

const linkKinds: Record<ProjectLink["kind"], { label: string; Icon: LucideIcon }> = {
  live: { label: "Live", Icon: Globe },
  code: { label: "Code", Icon: Code2 },
  demo: { label: "Demo", Icon: Play },
  "case-study": { label: "Case study", Icon: BookOpen },
};

/** Project card with 3D tilt and a spotlight that follows the cursor. */
export default function ProjectCard({ project, index, wide = false }: { project: Project; index: number; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  // Full-width cards tilt less, so they don't swing too far at the edges
  const tilt = wide ? 4 : 10;
  const rotateX = useSpring(useTransform(py, [0, 1], [tilt, -tilt]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-tilt, tilt]), { stiffness: 180, damping: 18 });
  const mx = useTransform(px, (v) => `${v * 100}%`);
  const my = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx} ${my}, rgba(34,211,238,0.16), transparent 60%)`;
  const Icon = icons[project.icon];
  const [cardOpen, setCardOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const showVideo = Boolean(project.video);
  const showImage = !showVideo && Boolean(project.featured && project.image);
  const showMedia = showVideo || showImage;
  // A full-width card with no image or video lays Problem, Built and Impact out side by side
  const spread = wide && !showMedia;
  const liveHref = project.links?.find((l) => l.kind === "live")?.href;
  const closeCard = useCallback(() => setCardOpen(false), []);

  const onMove = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className={wide ? "md:col-span-2" : undefined}
    >
      <motion.article
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        data-cursor="hover"
        className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition-[border-color,box-shadow] duration-500 hover:border-cyan-neon/40 hover:shadow-[0_20px_60px_-15px_rgba(34,211,238,0.35)]"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        {/* animated gradient border sweep on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-neon to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <div
          style={{ transform: "translateZ(40px)" }}
          className={`relative ${showMedia ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:items-center lg:gap-10" : ""}`}
        >
          <div>
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-2xl border border-cyan-neon/20 bg-cyan-neon/5 p-3 text-cyan-neon transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.5)]">
              <Icon className="h-7 w-7" />
            </div>
            <div className="text-right">
              <p className="text-gradient text-2xl font-bold">{project.metric.value}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{project.metric.label}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="text-violet-neon">project_{String(index + 1).padStart(2, "0")}</span>
          </div>
          <h3 className="mt-1 text-2xl font-bold text-white transition-colors group-hover:text-cyan-neon">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
          <dl className={spread ? "mt-6 grid gap-6 lg:grid-cols-3" : "mt-5 space-y-3"}>
            {(
              [
                ["Problem", project.problem],
                ["Built", project.built],
                ["Impact", project.impact],
              ] as const
            ).map(([label, text]) => (
              <div key={label} className={spread ? "lg:border-l lg:border-white/5 lg:pl-5 lg:first:border-l-0 lg:first:pl-0" : "sm:grid sm:grid-cols-[4.75rem_1fr] sm:gap-3"}>
                <dt className={`font-mono text-[11px] uppercase tracking-wider text-violet-neon ${spread ? "mb-1.5" : "sm:pt-0.5"}`}>{label}</dt>
                <dd
                  className={`text-sm leading-relaxed ${label === "Impact" ? "font-medium text-slate-200" : "text-slate-400"}`}
                >
                  {text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-400 transition group-hover:border-violet-neon/40 group-hover:text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          {(project.card || project.links?.length || project.note) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.card && (
                <button
                  type="button"
                  onClick={() => setCardOpen(true)}
                  className="group/btn inline-flex items-center gap-2 rounded-lg border border-cyan-neon/30 bg-cyan-neon/5 px-4 py-2 font-mono text-xs text-cyan-neon transition hover:border-cyan-neon hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                >
                  <FileText className="h-4 w-4" />
                  View {project.card.kind === "model" ? "model" : "system"} card
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                </button>
              )}
              {project.links?.map((l) => {
                const { label, Icon: LinkIcon } = linkKinds[l.kind];
                // On the featured project, the live link is the main call to action
                const primary = project.featured && l.kind === "live";
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className={
                      primary
                        ? "inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-neon to-violet-neon px-4 py-2 font-mono text-xs font-semibold text-void shadow-[0_0_20px_rgba(34,211,238,0.35)] transition hover:shadow-[0_0_30px_rgba(168,85,247,0.55)]"
                        : "inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-violet-neon hover:text-violet-neon"
                    }
                  >
                    <LinkIcon className="h-3.5 w-3.5" />
                    {primary ? "Try it live" : label}
                    {primary && <ArrowUpRight className="h-3.5 w-3.5" />}
                  </a>
                );
              })}
              {project.note && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                  <Lock className="h-3.5 w-3.5" />
                  {project.note}
                </span>
              )}
            </div>
          )}
          </div>

          {showImage && project.image && (
            <a
              href={liveHref ?? project.image.src}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}${liveHref ? " live" : ""}`}
              className="mt-8 block overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_-20px_rgba(34,211,238,0.45)] transition duration-500 hover:border-cyan-neon/50 lg:mt-0"
            >
              <img
                src={project.image.src}
                alt={project.image.alt}
                width={project.image.width}
                height={project.image.height}
                loading="lazy"
                className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
              />
            </a>
          )}
          {showVideo && project.video && (
            <figure className="mt-8 lg:mt-0">
              <a
                href={liveHref ?? project.video.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${project.title}${liveHref ? " live" : ""}`}
                className="block overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_50px_-20px_rgba(34,211,238,0.45)] transition duration-500 hover:border-cyan-neon/50"
              >
                {reduceMotion ? (
                  <img
                    src={project.video.poster}
                    alt={project.video.alt}
                    width={project.video.width}
                    height={project.video.height}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                ) : (
                  <video
                    src={project.video.src}
                    poster={project.video.poster}
                    width={project.video.width}
                    height={project.video.height}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={project.video.alt}
                    className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
                  />
                )}
              </a>
              {project.video.caption && (
                <figcaption className="mt-2 text-center font-mono text-[11px] text-slate-500">{project.video.caption}</figcaption>
              )}
            </figure>
          )}
        </div>
      </motion.article>
      <ModelCardDialog project={project} open={cardOpen} onClose={closeCard} />
    </motion.div>
  );
}

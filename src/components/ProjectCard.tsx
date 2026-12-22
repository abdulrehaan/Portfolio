import { useCallback, useRef, useState, type MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Car, Eye, FileText, PenTool, ScanEye, type LucideIcon } from "lucide-react";
import type { Project } from "../data/portfolio";
import ModelCardDialog from "./ModelCardDialog";

const icons: Record<Project["icon"], LucideIcon> = { scan: ScanEye, pen: PenTool, eye: Eye, car: Car };

/** Project card with 3D tilt and a spotlight that follows the cursor. */
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 180, damping: 18 });
  const mx = useTransform(px, (v) => `${v * 100}%`);
  const my = useTransform(py, (v) => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx} ${my}, rgba(34,211,238,0.16), transparent 60%)`;
  const Icon = icons[project.icon];
  const [cardOpen, setCardOpen] = useState(false);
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

        <div style={{ transform: "translateZ(40px)" }} className="relative">
          <div className="flex items-start justify-between gap-4">
            <div className="rounded-2xl border border-cyan-neon/20 bg-cyan-neon/5 p-3 text-cyan-neon transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.5)]">
              <Icon className="h-7 w-7" />
            </div>
            <div className="text-right">
              <p className="text-gradient text-2xl font-bold">{project.metric.value}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">{project.metric.label}</p>
            </div>
          </div>

          <p className="mt-6 font-mono text-xs text-violet-neon">
            project_{String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-1 text-2xl font-bold text-white transition-colors group-hover:text-cyan-neon">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{project.description}</p>

          <ul className="mt-5 space-y-2">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2 text-sm text-slate-400">
                <span className="font-mono text-cyan-neon">▹</span>
                {h}
              </li>
            ))}
          </ul>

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

          {project.card && (
            <button
              type="button"
              onClick={() => setCardOpen(true)}
              className="group/btn mt-6 inline-flex items-center gap-2 rounded-lg border border-cyan-neon/30 bg-cyan-neon/5 px-4 py-2 font-mono text-xs text-cyan-neon transition hover:border-cyan-neon hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]"
            >
              <FileText className="h-4 w-4" />
              View {project.card.kind === "model" ? "model" : "system"} card
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </button>
          )}
        </div>
      </motion.article>
      <ModelCardDialog project={project} open={cardOpen} onClose={closeCard} />
    </motion.div>
  );
}

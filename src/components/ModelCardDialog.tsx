import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { CardFact, CardNote, Project } from "../data/portfolio";

// Unconfirmed ("todo") items are shown while developing and left out of the live site.
const SHOW_TODO = import.meta.env.DEV;
const keep = <T extends { todo?: boolean }>(items: T[] | undefined) =>
  (items ?? []).filter((i) => SHOW_TODO || !i.todo);

const todoClass = "rounded border border-dashed border-amber-400/50 bg-amber-400/5 px-1.5 text-amber-200/80";

function TodoTag() {
  return <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-amber-300/80">to confirm</span>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/5 pt-5">
      <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-cyan-neon">
        <span className="text-slate-600">## </span>
        {title}
      </h4>
      {children}
    </section>
  );
}

function FactTable({ facts }: { facts: CardFact[] }) {
  return (
    <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[minmax(0,11rem)_1fr]">
      {facts.map((f) => (
        <div key={f.label} className="contents">
          <dt className="text-slate-500">{f.label}</dt>
          <dd className={f.todo ? `text-slate-300 ${todoClass} justify-self-start` : "text-slate-200"}>
            {f.value}
            {f.todo && <TodoTag />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function NoteList({ notes }: { notes: CardNote[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {notes.map((n) => (
        <li key={n.text} className="flex gap-2 text-slate-300">
          <span className="font-mono text-cyan-neon">▹</span>
          <span className={n.todo ? todoClass : ""}>
            {n.text}
            {n.todo && <TodoTag />}
          </span>
        </li>
      ))}
    </ul>
  );
}

type Props = { project: Project; open: boolean; onClose: () => void };

/** A model card (or system card) for one project, shown as a modal document. */
export default function ModelCardDialog({ project, open, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const card = project.card;

  // Esc closes; lock page scroll and move focus into the dialog while it's open
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!card) return null;
  const details = keep(card.details);
  const data = keep(card.data);
  const metrics = keep(card.metrics);
  const intendedUse = keep(card.intendedUse);
  const limitations = keep(card.limitations);
  const label = card.kind === "model" ? "Model card" : "System card";

  // Rendered into <body> so the project card's 3D transforms don't trap the overlay
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-void/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="model-card-title"
            className="glass hud relative max-h-[90vh] w-full max-w-2xl overflow-x-hidden overflow-y-auto rounded-t-3xl p-6 sm:rounded-3xl sm:p-8"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-neon"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-mono text-xs uppercase tracking-widest text-violet-neon">{label}</p>
            <h3 id="model-card-title" className="mt-1 pr-10 text-2xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{card.overview}</p>

            {SHOW_TODO && [details, data, metrics, intendedUse, limitations].some((l) => l.some((i) => i.todo)) && (
              <p className={`mt-4 text-xs ${todoClass} py-1.5`}>
                Dev preview: amber items are placeholders and are hidden on the live site until you fill them in
                (src/data/portfolio.ts).
              </p>
            )}

            <div className="mt-6 space-y-5">
              {details.length > 0 && (
                <Section title={card.kind === "model" ? "Model details" : "System details"}>
                  <FactTable facts={details} />
                </Section>
              )}

              {data.length > 0 && (
                <Section title="Training data">
                  <FactTable facts={data} />
                </Section>
              )}

              {metrics.length > 0 && (
                <Section title="Evaluation">
                  <ul className="space-y-3">
                    {metrics.map((m) => (
                      <li key={m.label} className="text-sm">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-slate-400">{m.label}</span>
                          <span className={m.todo ? todoClass : "font-mono font-semibold text-white"}>
                            {m.value}
                            {m.todo && <TodoTag />}
                          </span>
                        </div>
                        {m.score !== undefined && !m.todo && (
                          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/5">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-neon to-violet-neon"
                              initial={{ width: 0 }}
                              animate={{ width: `${Math.round(m.score * 100)}%` }}
                              transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </Section>
              )}

              {intendedUse.length > 0 && (
                <Section title="Intended use">
                  <NoteList notes={intendedUse} />
                </Section>
              )}

              {limitations.length > 0 && (
                <Section title="Limitations">
                  <NoteList notes={limitations} />
                </Section>
              )}

              <Section title="Stack">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </Section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

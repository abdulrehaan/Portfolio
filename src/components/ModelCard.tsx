import type { ReactNode } from "react";
import { motion } from "motion/react";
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

/**
 * A model card (or system card) for one project: what it is, the data, how well it does,
 * what it's for and where it falls short. Shown in full on the Projects page.
 */
export default function ModelCard({ project }: { project: Project }) {
  const card = project.card;
  if (!card) return null;
  const details = keep(card.details);
  const data = keep(card.data);
  const metrics = keep(card.metrics);
  const intendedUse = keep(card.intendedUse);
  const limitations = keep(card.limitations);

  return (
    <div>
      <p className="max-w-3xl leading-relaxed text-slate-300">{card.overview}</p>

      {SHOW_TODO && [details, data, metrics, intendedUse, limitations].some((l) => l.some((i) => i.todo)) && (
        <p className={`mt-4 text-xs ${todoClass} py-1.5`}>
          Dev preview: amber items are placeholders and are hidden on the live site until you fill them in
          (src/data/portfolio.ts).
        </p>
      )}

      <div className="mt-8 grid gap-x-10 gap-y-6 lg:grid-cols-2">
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
                        whileInView={{ width: `${Math.round(m.score * 100)}%` }}
                        viewport={{ once: true }}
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
    </div>
  );
}

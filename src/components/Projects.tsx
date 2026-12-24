import { projects, slugOf } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";
import ModelCard from "./ModelCard";
import Reveal from "./Reveal";

export default function Projects() {
  // The featured project is full width; so is a card that would otherwise sit alone in the last row.
  const others = projects.filter((p) => !p.featured);
  const isWide = (p: (typeof projects)[number]) =>
    Boolean(p.featured) || (others.length % 2 === 1 && p === others[others.length - 1]);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        title="Things I've built"
        subtitle="Led by GenCopy, an AI marketing studio you can try right now, followed by computer vision for safer roads. Each project has a full model or system card further down the page."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} wide={isWide(p)} />
        ))}
      </div>

      {/* In depth: the full model / system card for each project */}
      <div className="mt-28 space-y-16">
        {projects
          .filter((p) => p.card)
          .map((p) => (
            <Reveal key={p.title}>
              <article id={`${slugOf(p.title)}-card`} className="scroll-mt-40">
                <h2 className="font-display text-4xl font-normal text-white md:text-5xl">
                  {p.title}: {p.card!.kind === "model" ? "model" : "system"} card
                </h2>
                <div className="mt-4 h-px w-28 bg-gradient-to-r from-cyan-neon via-violet-neon to-transparent" />
                <div className="glass mt-8 rounded-3xl p-6 md:p-10">
                  <ModelCard project={p} />
                </div>
              </article>
            </Reveal>
          ))}
      </div>
    </section>
  );
}

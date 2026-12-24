import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  // The featured project is full width; so is a card that would otherwise sit alone in the last row.
  const others = projects.filter((p) => !p.featured);
  const isWide = (p: (typeof projects)[number]) =>
    Boolean(p.featured) || (others.length % 2 === 1 && p === others[others.length - 1]);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        title="Things I've built"
        subtitle="Led by GenCopy, an AI marketing studio you can try right now, followed by computer vision for safer roads. Hover a card to look closer."
      />
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} wide={isWide(p)} />
        ))}
      </div>
    </section>
  );
}

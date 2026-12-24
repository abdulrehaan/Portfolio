import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28">
      <SectionHeading
        title="Things I've built"
        subtitle="Led by GenCopy, an AI marketing studio you can try right now, followed by computer vision for safer roads. Each box covers one project end to end, including its full model or system card."
      />
      <div className="space-y-10">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

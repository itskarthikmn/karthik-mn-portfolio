import { projects } from "../data/profile";
import { Section } from "../components/Section";
import { ProjectCard } from "../components/ProjectCard";

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title="Selected work"
      intro="Full-stack web, Android and deep learning projects, strongest first."
      alt
    >
      <div className="projects">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} featured={i < 2} />
        ))}
      </div>
    </Section>
  );
}

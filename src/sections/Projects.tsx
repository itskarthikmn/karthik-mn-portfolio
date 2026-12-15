import { projects } from "../data/profile";
import { Section } from "../components/Section";
import { ProjectCard } from "../components/ProjectCard";

export function Projects() {
  return (
    <Section
      id="projects"
      index={4}
      eyebrow="Case studies"
      title={<>Selected <em>work</em></>}
      intro="Five projects, strongest first. Each shows the problem, my role, what I built and the stack."
    >
      <div className="cases">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i + 1} />
        ))}
      </div>
    </Section>
  );
}

import { skillGroups } from "../data/profile";
import { Section } from "../components/Section";
import { Tags } from "../components/Tags";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Tools I build with"
      intro="Languages, frameworks and tools I use in my projects and work."
      alt
    >
      <div className="skills-grid">
        {skillGroups.map((g) => (
          <article key={g.group} className="card skill-card">
            <h3>{g.group}</h3>
            <Tags items={g.skills} label={`${g.group} skills`} />
          </article>
        ))}
      </div>
    </Section>
  );
}

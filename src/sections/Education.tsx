import { education } from "../data/profile";
import { Section } from "../components/Section";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background">
      <div className="edu-grid">
        {education.map((e) => (
          <article key={e.qualification} className="card edu reveal">
            <p className="edu__period">{e.period}</p>
            <h3>{e.qualification}</h3>
            <p className="edu__inst">{e.institution}</p>
            <p className="edu__board">{e.board}</p>
            <p className="edu__result">{e.result}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

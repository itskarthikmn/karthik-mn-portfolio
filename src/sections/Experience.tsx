import { experience } from "../data/profile";
import { Section } from "../components/Section";

export function Experience() {
  return (
    <Section id="experience" index={3} eyebrow="Experience" title={<>Where I've <em>worked</em></>}>
      <ol className="timeline">
        {experience.map((r) => (
          <li key={r.company} className="timeline__item">
            <article className="card role reveal">
              <header className="role__head">
                <div>
                  <h3>{r.title}</h3>
                  <p className="role__company">{r.company}</p>
                </div>
                <p className="role__meta">
                  <span>{r.period}</span>
                  <span>
                    {r.type ? `${r.type} · ` : ""}
                    {r.location}
                  </span>
                </p>
              </header>
              <ul className="bullets">
                {r.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

import { about, profile } from "../data/profile";
import { Section } from "../components/Section";

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Building software for real users">
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <h3 className="about__subhead">Roles I'm looking for</h3>
          <ul className="chips" aria-label="Target roles">
            {profile.targetRoles.map((r) => (
              <li key={r} className="chip">
                {r}
              </li>
            ))}
          </ul>
        </div>
        <dl className="facts card reveal">
          {about.facts.map((f) => (
            <div key={f.label} className="facts__row">
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

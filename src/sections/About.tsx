import { about, profile } from "../data/profile";
import { Section } from "../components/Section";

export function About() {
  return (
    <Section id="about" index={1} eyebrow="About" title={<>From coursework <em>to production</em></>}>
      <div className="about">
        <div className="about__text">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="about__side reveal">
          <h3 className="about__subhead">Roles I'm targeting</h3>
          <ul className="roles" aria-label="Target roles">
            {profile.targetRoles.map((r, i) => (
              <li key={r}>
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

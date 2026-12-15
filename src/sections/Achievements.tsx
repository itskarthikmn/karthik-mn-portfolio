import { achievements, volunteering } from "../data/profile";
import { Section } from "../components/Section";

export function Achievements() {
  return (
    <Section id="achievements" index={6} eyebrow="Achievements" title={<>Recognition &amp; <em>certificates</em></>} alt>
      <ul className="award-grid">
        {achievements.map((a) => (
          <li key={a.title} className="card award reveal">
            <p className="award__date">{a.date}</p>
            <h3>{a.title}</h3>
            <p className="award__org">{a.org}</p>
            <p>{a.detail}</p>
          </li>
        ))}
      </ul>

      <article className="card volunteer reveal" aria-labelledby="volunteer-title">
        <p className="eyebrow">Volunteering · {volunteering.date}</p>
        <h3 id="volunteer-title">{volunteering.title}</h3>
        <p className="award__org">
          {volunteering.org} · {volunteering.coordinator}
        </p>
        <ul className="bullets">
          {volunteering.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </article>
    </Section>
  );
}

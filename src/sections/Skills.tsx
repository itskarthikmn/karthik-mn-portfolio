import { capabilities } from "../data/profile";
import { Section } from "../components/Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index={2}
      eyebrow="Capabilities"
      title={<>Skills, <em>with evidence</em></>}
      intro="Each area lists the tools I use and where you can see them applied."
      alt
    >
      <div className="matrix reveal" role="table" aria-label="Skills matrix">
        <div className="matrix__row matrix__row--head" role="row">
          <span role="columnheader">Area</span>
          <span role="columnheader">Technologies</span>
          <span role="columnheader">Applied in</span>
        </div>
        {capabilities.map((c) => (
          <div key={c.area} className="matrix__row" role="row">
            <span className="matrix__area" role="rowheader">
              {c.area}
            </span>
            <span role="cell">
              <ul className="tags" aria-label={`${c.area} technologies`}>
                {c.skills.map((s) => (
                  <li key={s} className="tag">
                    {s}
                  </li>
                ))}
              </ul>
            </span>
            <span className="matrix__applied" role="cell">
              {c.appliedIn?.length ? c.appliedIn.join(" · ") : "—"}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}

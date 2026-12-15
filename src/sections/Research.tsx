import { research } from "../data/profile";
import { Section } from "../components/Section";
import { ExternalLink } from "../components/ExternalLink";

export function Research() {
  return (
    <Section id="research" index={7} eyebrow="Research" title={<>Research &amp; <em>publications</em></>}>
      <article className="card paper reveal" aria-labelledby="paper-title">
        <p className="paper__status">
          <span className="badge">{research.status}</span>
        </p>
        <h3 id="paper-title">{research.title}</h3>
        <p className="paper__venue">
          {research.venue} · Paper ID {research.paperId}
        </p>
        <p className="paper__authors">
          <span className="sr-only">Authors: </span>
          {research.authors.map((a, i) => (
            <span key={a}>
              {a === research.self ? <strong>{a}</strong> : a}
              {i < research.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>
        <p className="paper__note">
          Based on our final-year project on breast cancer classification from histopathology images.
        </p>
        <ExternalLink href={research.codeUrl} className="text-link">
          Project repository
        </ExternalLink>
      </article>
    </Section>
  );
}

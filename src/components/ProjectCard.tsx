import type { ReactElement } from "react";
import type { Project } from "../data/profile";
import { ExternalLink } from "./ExternalLink";
import { BrainIcon, GitHubIcon, MicIcon, PhoneDeviceIcon } from "./Icons";
import { Tags } from "./Tags";

const placeholderIcon: Record<string, ReactElement> = {
  "anthar-jala-watch": <PhoneDeviceIcon />,
  "breast-cancer-classification": <BrainIcon />,
  "personal-ai-jarvis": <MicIcon />,
};

export function ProjectCard({ project: p, featured }: { project: Project; featured: boolean }) {
  const titleId = `project-${p.id}`;
  return (
    <article className={`card project reveal${featured ? " project--featured" : ""}`} aria-labelledby={titleId}>
      <div className="project__inner">
        <div className="project__media">
          {p.liveUrl && <span className="live-pill">Live</span>}
          {p.image ? (
            <img src={p.image.src} alt={p.image.alt} width={1200} height={750} loading="lazy" decoding="async" />
          ) : (
            <div className="project__placeholder" aria-hidden="true">
              {placeholderIcon[p.id]}
              <span>{p.subtitle}</span>
            </div>
          )}
        </div>
        <div className="project__body">
          <p className="project__meta">
            {p.period}
            {p.context ? ` · ${p.context}` : ""}
          </p>
          <h3 id={titleId}>
            {p.title}
            <span className="project__subtitle">{p.subtitle}</span>
          </h3>
          <p className="project__summary">{p.summary}</p>
          <ul className="bullets">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
          {p.facts && (
            <details className="project__facts">
              <summary>2026 season at a glance</summary>
              <dl>
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
          <Tags items={p.stack} label={`${p.title} technologies`} />
          {(p.liveUrl || p.codeUrl || p.extraLinks?.length) && (
            <div className="project__links">
              {p.liveUrl && (
                <ExternalLink href={p.liveUrl} className="btn btn--primary btn--sm">
                  Live site
                </ExternalLink>
              )}
              {p.codeUrl && (
                <ExternalLink href={p.codeUrl} className="btn btn--ghost btn--sm" icon={false}>
                  <GitHubIcon /> Source code
                </ExternalLink>
              )}
              {p.extraLinks?.map((l) => (
                <ExternalLink key={l.href} href={l.href} className="btn btn--ghost btn--sm">
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

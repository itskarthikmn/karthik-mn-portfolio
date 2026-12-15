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

/** A compact engineering case study: small thumbnail, problem, role, build notes, stack, links. */
export function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const titleId = `project-${p.id}`;
  return (
    <article className="case reveal" aria-labelledby={titleId}>
      <div className="case__aside">
        <p className="case__num" aria-hidden="true">
          {String(index).padStart(2, "0")}
        </p>
        <div className="case__thumb">
          {p.image ? (
            <img src={p.image.src} alt={p.image.alt} width={1200} height={750} loading="lazy" decoding="async" />
          ) : (
            <div className="case__placeholder" aria-hidden="true">
              {placeholderIcon[p.id]}
            </div>
          )}
          {p.liveUrl && <span className="live-pill">Live</span>}
        </div>
        <dl className="case__meta">
          <div>
            <dt>Year</dt>
            <dd>{p.period}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
          {p.context && (
            <div>
              <dt>Context</dt>
              <dd>{p.context}</dd>
            </div>
          )}
        </dl>
      </div>

      <div className="case__body">
        <h3 id={titleId}>
          {p.title}
          <span className="case__subtitle">{p.subtitle}</span>
        </h3>
        <div className="case__problem">
          <p className="case__label">Problem</p>
          <p>{p.problem}</p>
        </div>
        <div>
          <p className="case__label">What I built</p>
          <ul className="bullets">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        {p.facts && (
          <details className="case__facts">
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
        <div className="case__foot">
          <Tags items={p.stack} label={`${p.title} technologies`} />
          {(p.liveUrl || p.codeUrl || p.extraLinks?.length) && (
            <div className="case__links">
              {p.liveUrl && (
                <ExternalLink href={p.liveUrl} className="btn btn--primary btn--sm">
                  Live site
                </ExternalLink>
              )}
              {p.codeUrl && (
                <ExternalLink href={p.codeUrl} className="btn btn--ghost btn--sm" icon={false}>
                  <GitHubIcon /> Code
                </ExternalLink>
              )}
              {p.extraLinks?.map((l) => (
                <ExternalLink key={l.href} href={l.href} className="btn btn--ghost btn--sm">
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          )}
          {p.note && <p className="case__note">{p.note}</p>}
        </div>
      </div>
    </article>
  );
}

import { profile } from "../data/profile";
import { ExternalLink } from "../components/ExternalLink";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";

/**
 * Recruiter-first hero: the statement answers "who is this", the snapshot card
 * answers "what are the facts", and the proof wall answers "can they build".
 * Every proof item is backed by a certificate, letter, the live site or the
 * test runs recorded in the profile audit.
 */
const proof = [
  {
    big: "Live",
    title: "Tournament platform in production",
    text: "Bandhavya Trophy ran a 12-team season and publishes all 22 match results.",
    href: "https://bandhavya-trophy.vercel.app/#/matches?season=2026",
    linkLabel: "See the 2026 results",
    wide: true,
  },
  { big: "33", title: "Automated tests", text: "14 in Bandhavya Trophy and 19 in Fresh Fruits, all passing." },
  { big: "Excellent", title: "Internship rating", text: "MindMatrix · Android App Development using Generative AI." },
  { big: "1st", title: "Star Pitch 2023", text: "First place for a team product pitch at Sir MVIT." },
  { big: "IJIRT", title: "Research paper", text: "Deep learning for breast cancer histopathology. Accepted, awaiting publication." },
  { big: "5", title: "Case studies", text: "Full-stack web, Android and machine learning, each with problem, role and stack." },
];

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="home-title">
      <div className="container">
        <div className="hero__top">
          <div className="hero__text">
            <p className="hero__kicker">
              <span className="dot" aria-hidden="true" />
              {profile.role} at {profile.company}
            </p>
            <h1 id="home-title">
              <span className="hero__name">{profile.name}</span>
              <span className="hero__statement">
                Information Science engineer building <em>dependable software</em> across the web, mobile and machine
                learning.
              </span>
            </h1>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                See the case studies
              </a>
              <a className="btn btn--ghost" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <aside className="snapshot" aria-label="Recruiter snapshot">
            <div className="snapshot__head">
              <img src={profile.photo.src} alt={profile.photo.alt} width={88} height={102} fetchPriority="high" />
              <div>
                <p className="snapshot__name">{profile.name}</p>
                <p className="snapshot__role">{profile.title}</p>
                <p className="snapshot__status">
                  <span className="dot" aria-hidden="true" /> Open to software engineering roles
                </p>
              </div>
            </div>
            <dl className="snapshot__facts">
              <div>
                <dt>Now</dt>
                <dd>
                  {profile.role}, {profile.company}
                </dd>
              </div>
              <div>
                <dt>Degree</dt>
                <dd>B.E. Information Science &amp; Engineering, VTU · 2026</dd>
              </div>
              <div>
                <dt>Result</dt>
                <dd>First Class with Distinction · CGPA 8.51</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>Speaks</dt>
                <dd>{profile.languages.join(", ")}</dd>
              </div>
            </dl>
            <ul className="snapshot__links" aria-label="Profiles">
              <li>
                <a href={`mailto:${profile.email}`}>
                  <MailIcon /> Email
                </a>
              </li>
              <li>
                <ExternalLink href={profile.linkedin} icon={false}>
                  <LinkedInIcon /> LinkedIn
                </ExternalLink>
              </li>
              <li>
                <ExternalLink href={profile.github} icon={false}>
                  <GitHubIcon /> GitHub
                </ExternalLink>
              </li>
            </ul>
          </aside>
        </div>

        <ul className="proof" aria-label="Evidence at a glance">
          {proof.map((p) => (
            <li key={p.title} className={`proof__item${p.wide ? " proof__item--wide" : ""}`}>
              <p className="proof__big">{p.big}</p>
              <p className="proof__title">{p.title}</p>
              <p className="proof__text">{p.text}</p>
              {p.href && (
                <ExternalLink href={p.href} className="proof__link">
                  {p.linkLabel}
                </ExternalLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

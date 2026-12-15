import { profile } from "../data/profile";
import { ExternalLink } from "../components/ExternalLink";
import { GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "../components/Icons";

// Every figure here is backed by a certificate, letter or the live site (see profile.ts sources).
const highlights = [
  { value: "8.51", label: "CGPA · First Class with Distinction" },
  { value: "Excellent", label: "MindMatrix internship rating" },
  { value: "1st place", label: "Star Pitch 2023" },
  { value: "22", label: "match results live on Bandhavya Trophy" },
];

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="home-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="hero__grid" />
      </div>
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__badge">
            <span className="dot" aria-hidden="true" />
            {profile.role} at {profile.company}
          </p>
          <h1 id="home-title">
            Hi, I'm <span className="grad-text">{profile.name}</span>
          </h1>
          <p className="hero__lead">{profile.tagline}</p>
          <p className="hero__meta">
            <PinIcon /> {profile.location}
          </p>
          <div className="hero__actions">
            <a className="btn btn--light" href="#projects">
              View my work
            </a>
            <a className="btn btn--outline-light" href="#contact">
              Contact me
            </a>
          </div>
          <ul className="hero__social" aria-label="Profiles">
            <li>
              <ExternalLink href={profile.github} icon={false} className="social">
                <GitHubIcon /> <span className="sr-only">GitHub</span>
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.linkedin} icon={false} className="social">
                <LinkedInIcon /> <span className="sr-only">LinkedIn</span>
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="social">
                <MailIcon /> <span className="sr-only">Email</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="hero__photo">
          <div className="hero__ring">
            <img src={profile.photo.src} alt={profile.photo.alt} width={480} height={560} fetchPriority="high" />
          </div>
        </div>
      </div>
      <div className="container">
        <ul className="highlights" aria-label="Highlights">
          {highlights.map((h) => (
            <li key={h.label}>
              <strong>{h.value}</strong>
              <span>{h.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

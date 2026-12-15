import { profile } from "../data/profile";
import { ExternalLink } from "../components/ExternalLink";
import { GitHubIcon, LinkedInIcon, MailIcon, PinIcon } from "../components/Icons";

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="home-title">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__status">
            <span className="dot" aria-hidden="true" />
            {profile.role} at {profile.company}
          </p>
          <h1 id="home-title">{profile.name}</h1>
          <p className="hero__lead">{profile.tagline}</p>
          <p className="hero__meta">
            <PinIcon /> {profile.location}
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View projects
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
          <ul className="hero__social" aria-label="Profiles">
            <li>
              <ExternalLink href={profile.github} icon={false} className="social">
                <GitHubIcon /> GitHub
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={profile.linkedin} icon={false} className="social">
                <LinkedInIcon /> LinkedIn
              </ExternalLink>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="social">
                <MailIcon /> Email
              </a>
            </li>
          </ul>
        </div>
        <div className="hero__photo">
          <img src={profile.photo.src} alt={profile.photo.alt} width={480} height={560} fetchPriority="high" />
        </div>
      </div>
    </section>
  );
}

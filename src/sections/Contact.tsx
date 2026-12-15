import { useState } from "react";
import { profile, SHOW_PHONE } from "../data/profile";
import { Section } from "../components/Section";
import { ExternalLink } from "../components/ExternalLink";
import { CopyIcon, GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon, PinIcon } from "../components/Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <Section
      id="contact"
      index={8}
      eyebrow="Contact"
      title={<>Let's <em>talk</em></>}
      intro="I'm open to software engineering, full-stack and backend roles. Email is the best way to reach me."
      alt
    >
      <div className="contact">
        <div className="card contact__primary reveal">
          <MailIcon width={28} height={28} />
          <a className="contact__email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <div className="contact__actions">
            <a className="btn btn--primary" href={`mailto:${profile.email}?subject=Opportunity%20for%20Karthik%20M%20N`}>
              Send an email
            </a>
            <button type="button" className="btn btn--ghost" onClick={copy}>
              <CopyIcon /> {copied ? "Copied" : "Copy address"}
            </button>
          </div>
          <p className="sr-only" role="status" aria-live="polite">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
        </div>
        <ul className="contact__list">
          <li className="card">
            <LinkedInIcon />
            <ExternalLink href={profile.linkedin}>{profile.linkedinLabel}</ExternalLink>
          </li>
          <li className="card">
            <GitHubIcon />
            <ExternalLink href={profile.github}>github.com/itskarthikmn</ExternalLink>
          </li>
          {SHOW_PHONE && profile.phone && (
            <li className="card">
              <PhoneIcon />
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
          )}
          <li className="card">
            <PinIcon />
            <span>{profile.location}</span>
          </li>
        </ul>
      </div>
    </Section>
  );
}

import type { ReactNode } from "react";

interface Props {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  alt?: boolean;
}

/** Page section with a consistent heading block; `aria-labelledby` ties the region to its title. */
export function Section({ id, eyebrow, title, intro, children, alt }: Props) {
  return (
    <section id={id} className={`section${alt ? " section--alt" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__head">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className="section__intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

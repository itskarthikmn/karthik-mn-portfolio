import type { ReactNode } from "react";

interface Props {
  id: string;
  index: number;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children: ReactNode;
  alt?: boolean;
}

/** Numbered page section; `aria-labelledby` ties the region to its title. */
export function Section({ id, index, eyebrow, title, intro, children, alt }: Props) {
  return (
    <section id={id} className={`section${alt ? " section--alt" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <header className="section__head reveal">
          <p className="section__label">
            <span className="section__num" aria-hidden="true">
              {String(index).padStart(2, "0")}
            </span>
            <span className="eyebrow">{eyebrow}</span>
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className="section__intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

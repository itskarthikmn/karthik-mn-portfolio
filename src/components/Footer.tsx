import { profile } from "../data/profile";
import { ArrowUpIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript and Vite.
        </p>
        <a href="#home" className="text-link">
          <ArrowUpIcon /> Back to top
        </a>
      </div>
    </footer>
  );
}

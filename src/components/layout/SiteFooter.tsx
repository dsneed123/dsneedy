import { site } from "@content/site";
import { FooterTars } from "./FooterTars";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink bg-surface">
      <div className="wrap flex flex-col items-start gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <FooterTars />
          <p className="text-ink-2">
            © {new Date().getFullYear()} {site.name} · {site.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a className="link" href={`mailto:${site.email}`}>Email</a>
          </li>
          <li>
            <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </li>
          <li>
            <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
          <li>
            <a className="link" href="#top">Back to top ↑</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

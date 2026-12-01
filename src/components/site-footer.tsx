import Link from "next/link";
import { GitBranch, Mail } from "lucide-react";
import { BrandMark } from "./site-nav";

const columns = [
  {
    title: "Product",
    links: [
      ["Components", "/components"],
      ["Design tokens", "/tokens"],
      ["CLI", "/cli"],
      ["Templates", "/design-systems"],
      ["Roadmap", "/changelog"],
    ],
  },
  {
    title: "Frameworks",
    links: [
      ["Next.js", "/docs"],
      ["React", "/docs"],
      ["Vite", "/docs"],
      ["Astro", "/docs"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Docs", "/docs"],
      ["Guides", "/docs"],
      ["Changelog", "/changelog"],
      ["Accessibility", "/accessibility"],
      ["Support", "mailto:apreezofficial@gmail.com"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/community"],
      ["X (@exdeveloper__)", "https://x.com/exdeveloper__"],
      ["Privacy", "#footer"],
      ["Contact", "mailto:apreezofficial@gmail.com"],
      ["GitHub", "https://github.com/adedo-web/ap-uicomponents"],
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer id="footer" className="ft">
      <div className="ft-frame">
        <div className="ft-top">
          <div className="ft-brand">
            <Link href="/" aria-label="AP UI home">
              <BrandMark id="ft-orb" />
              <span>AP UI</span>
            </Link>
            <p>Interface parts, ready to ship.</p>
          </div>
          <div className="ft-cols">
            {columns.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2>{c.title}</h2>
                <ul>
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <a href={href}>{label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="ft-bottom">
          <p>&copy; {new Date().getFullYear()} AP UI</p>
          <div className="ft-legal">
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms</a>
            <span className="ft-social">
              <a
                href="https://github.com/adedo-web/ap-uicomponents"
                aria-label="Source on GitHub"
              >
                <GitBranch size={20} aria-hidden="true" />
              </a>
              <a href="mailto:apreezofficial@gmail.com" aria-label="Email us">
                <Mail size={20} aria-hidden="true" />
              </a>
              <a
                href="https://x.com/exdeveloper__"
                aria-label="Message me on X"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

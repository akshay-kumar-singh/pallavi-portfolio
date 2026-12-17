import Icon from "./Icon";
import { site } from "../data/site";

const links = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "Email", href: site.email ? `mailto:${site.email}` : "", icon: "mail" },
].filter((l) => l.href);

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col items-center gap-4 py-9 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-mono text-[0.78rem] text-faint">
          Designed &amp; built by {site.name} · © {new Date().getFullYear()}
        </p>
        <ul className="flex gap-2">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target={l.icon === "mail" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={l.label}
                className="icon-btn"
              >
                <Icon name={l.icon} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

"use client";
import { useState } from "react";
import Icon from "./Icon";
import { site } from "../data/site";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="nav-bar sticky top-0 z-50 border-b border-line">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 rounded-lg font-display text-[1rem] font-bold tracking-tight text-fg">
          <span className="brand-tile" aria-hidden="true">
            {site.initials}
          </span>
          {site.name}
        </a>

        <div className="flex items-center gap-4">
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Wrapped, because .btn's own display would override `hidden` on the link. */}
          <span className="hidden md:inline-flex">
            <a href="#contact" className="btn btn-primary btn-sm">
              Get in touch
            </a>
          </span>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="icon-btn md:hidden"
          >
            <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <ul className="shell py-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-full px-4 py-3 text-sm font-medium text-muted hover:bg-accent-soft hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

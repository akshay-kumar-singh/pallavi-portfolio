"use client";
import { useRef } from "react";
import Icon from "./Icon";
import ProjectCover from "./ProjectCover";

/* A wide row: the cover on one side, the short pitch on the other (sides swap every row).
   The full write-up opens in a dialog from "Read case study". */
export default function ProjectRow({ project, flip }) {
  const { id, title, kicker, problem, description, highlights, stack, links } = project;
  const dialog = useRef(null);
  const linkList = [
    links.live && { label: "Live demo", href: links.live, icon: "external" },
    links.source && { label: "Source code", href: links.source, icon: "github" },
  ].filter(Boolean);

  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Open the ${title} case study`}
        className={`cover card-hover block w-full md:col-span-7 ${flip ? "md:order-last" : ""}`}
      >
        <ProjectCover id={id} />
      </button>

      <div className="md:col-span-5">
        <p className="eyebrow">{kicker}</p>
        <h3 className="mt-2 text-2xl font-bold text-fg md:text-[1.75rem]">{title}</h3>
        <p className="card mt-5 p-5 text-[0.93rem] leading-relaxed text-muted">{problem}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.slice(0, 6).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" className="btn btn-primary btn-sm">
            Read case study
            <Icon name="arrow" className="h-4 w-4" />
          </button>
          {linkList.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              title={link.label}
              className="icon-btn"
            >
              <Icon name={link.icon} className="h-[1.1rem] w-[1.1rem]" />
            </a>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={`${id}-title`}
        className="project-dialog"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="eyebrow">{kicker}</p>
              <h3 id={`${id}-title`} className="mt-1.5 text-2xl font-bold text-fg md:text-3xl">
                {title}
              </h3>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="icon-btn shrink-0">
              <Icon name="x" className="h-5 w-5" />
            </button>
          </div>

          <p className="quote mt-6">{problem}</p>
          <p className="lede mt-4 text-[0.95rem]">{description}</p>

          <p className="label-sm mt-7">What I built</p>
          <ul className="mt-3 space-y-3">
            {highlights.map((point) => (
              <li key={point} className="flex gap-3 text-[0.93rem] leading-relaxed text-muted">
                <span className="marker" aria-hidden="true">
                  <Icon name="check" className="h-3 w-3" strokeWidth={2.6} />
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-7 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li key={tech} className="chip chip-accent">
                {tech}
              </li>
            ))}
          </ul>

          {linkList.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3 border-t border-line pt-6">
              {linkList.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                  <Icon name={link.icon} className="h-4 w-4" />
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}

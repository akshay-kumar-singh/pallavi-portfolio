"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { experiences } from "../data/experience";
import { emphasize } from "../lib/emphasize";

/* One job at a time: company tabs on the left (on top on phones), details on the right. */
export default function Experience() {
  const [active, setActive] = useState(0);
  const job = experiences[active];

  return (
    <section id="experience" className="section">
      <div className="shell">
        <SectionHeader
          label="experience"
          title="Where I've worked"
          description="Production frontends for client platforms and a fintech payments product."
        />

        <Reveal>
          <div className="grid gap-8 md:grid-cols-[13rem_1fr] md:gap-12">
            <div role="tablist" aria-label="Companies" className="tab-list md:self-start">
              {experiences.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={active === i}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setActive(i)}
                  className="tab"
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <div role="tabpanel" id={`panel-${job.id}`} aria-labelledby={`tab-${job.id}`} className="min-h-[24rem]">
              <h3 className="text-xl font-semibold text-fg md:text-2xl">
                {job.position} <span className="text-accent">@ {job.company}</span>
              </h3>
              <p className="mt-2 font-mono text-[0.78rem] text-faint">
                {job.duration} · {job.type} · {job.context}
              </p>

              <ul className="mt-6 space-y-3.5">
                {job.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.95rem] leading-relaxed text-muted">
                    <span className="marker" aria-hidden="true">
                      ▹
                    </span>
                    <span>{emphasize(point, "font-semibold text-fg")}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-7 flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { education } from "../data/site";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="shell">
        <SectionHeader label="Education" title="My" accent="education" />

        <Reveal>
          <ul className="card divide-y divide-[var(--border)] px-6">
            {education.map((item) => (
              <li key={item.degree} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4">
                  <span className="icon-tile">
                    <Icon name="cap" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-fg md:text-lg">{item.degree}</h3>
                    <p className="mt-1 text-sm text-muted">{item.school}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pl-[3.6rem] sm:pl-0">
                  {item.score && <span className="chip chip-accent">{item.score}</span>}
                  <span className="chip">{item.years}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

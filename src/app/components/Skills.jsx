import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { skills } from "../data/site";

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="shell">
        <SectionHeader label="Skills" title="My" accent="toolkit" description="What I use day to day, grouped by where it fits." />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <Reveal key={group.title} delay={i * 0.04}>
              <div className="card h-full p-6">
                <h3 className="text-base font-semibold text-fg">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="chip chip-accent">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

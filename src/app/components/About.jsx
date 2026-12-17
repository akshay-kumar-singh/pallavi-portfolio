import Reveal from "./Reveal";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { about } from "../data/site";

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="shell">
        <SectionHeader label="about me" title="Frontend engineer who sweats the details" />

        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <Reveal className="space-y-5">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="lede text-[1rem]">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="card px-6 py-3">
              <p className="mono-label pt-3">At a glance</p>
              <dl className="mt-2">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="fact-row">
                    <dt className="text-sm text-faint">{fact.label}</dt>
                    <dd className="text-right text-sm font-semibold text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mono-label mt-14">What I focus on</p>
          <ul className="mt-4 grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-2 lg:grid-cols-4">
            {about.focus.map((item, i) => (
              <li
                key={item.title}
                className={`p-6 ${i > 0 ? "border-t border-line" : ""} ${i === 1 ? "sm:border-l sm:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:border-t-0" : ""
                } ${i === 3 ? "sm:border-l lg:border-t-0" : ""}`}
              >
                <span className="icon-tile">
                  <Icon name={item.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-fg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { impact } from "../data/experience";

export default function Impact() {
  return (
    <section id="impact" className="section section-alt">
      <div className="shell">
        <SectionHeader
          label="impact"
          title="Results, and how I got them"
          description="Measured changes on production apps — each one backed by a specific fix."
        />

        <Reveal>
          <ul className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-2 lg:grid-cols-4">
            {impact.map((item, i) => (
              <li
                key={item.label}
                className={`flex flex-col p-6 md:p-7 ${i > 0 ? "border-t border-line" : ""} ${i === 1 ? "sm:border-l sm:border-t-0" : ""} ${
                  i === 2 ? "lg:border-l lg:border-t-0" : ""
                } ${i === 3 ? "sm:border-l lg:border-t-0" : ""}`}
              >
                <p className="impact-value">{item.value}</p>
                <h3 className="mt-4 text-base font-semibold text-fg">{item.label}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.how}</p>
                <p className="mono-label mt-5">{item.where}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

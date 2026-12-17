import Image from "next/image";
import Reveal from "./Reveal";
import Icon from "./Icon";
import { site } from "../data/site";

const socials = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", href: site.github, icon: "github" },
  { label: "Email", href: site.email ? `mailto:${site.email}` : "", icon: "mail" },
].filter((s) => s.href);

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-grid" aria-hidden="true" />

      <div className="shell relative pb-16 pt-14 md:pb-20 md:pt-24">
        <div className="grid items-center gap-14 md:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="status">
                <span className="status-dot" aria-hidden="true" />
                Open to new opportunities
              </span>
              <p className="eyebrow mt-7">Hi, my name is</p>
              <h1 className="hero-title mt-3">{site.name}.</h1>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-muted md:text-[1.9rem]">
                {site.tagline} <span className="text-accent">{site.taglineAccent}</span>
              </p>
              <p className="lede mt-6 max-w-xl text-[0.98rem]">{site.summary}</p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn btn-primary">
                  View my work
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
                <a href={site.resume} download className="btn btn-ghost">
                  <Icon name="download" className="h-4 w-4" />
                  Resume
                </a>
                <ul className="flex gap-2 sm:ml-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target={s.icon === "mail" ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="icon-btn"
                      >
                        <Icon name={s.icon} className="h-[1.1rem] w-[1.1rem]" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="px-4 pb-4 md:px-0">
            <div className="portrait">
              <div className="portrait-img">
                <Image
                  src={site.photo}
                  alt={`Profile picture of ${site.name}`}
                  fill
                  priority
                  sizes="(min-width: 768px) 352px, 80vw"
                  className="object-cover"
                />
              </div>
              <span className="float-chip -left-4 top-8 md:-left-8">{site.stack[0]}</span>
              <span className="float-chip -right-3 top-1/2 md:-right-6">{site.stack[1]}</span>
              <span className="float-chip bottom-10 -left-2 md:-left-6">{site.stack[2]}</span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <dl className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-surface md:mt-20 md:grid-cols-4">
            {site.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`p-5 md:p-6 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""} ${
                  i === 2 ? "md:border-l" : ""
                }`}
              >
                <dt className="stat-value">{stat.value}</dt>
                <dd className="stat-label">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

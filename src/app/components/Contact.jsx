"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import Reveal from "./Reveal";
import Icon from "./Icon";
import Sparkle from "./Sparkle";
import { site } from "../data/site";

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: "mail" },
  { label: "LinkedIn", value: "Connect on LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "GitHub", value: "See my code", href: site.github, icon: "github" },
  { label: "Location", value: site.location, href: "", icon: "pin" },
].filter((c) => c.value && (c.href || c.icon === "pin"));

export default function Contact() {
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    const id = toast.loading("Sending…");

    try {
      // Netlify Forms: public/__forms.html registers this form when the site deploys.
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      toast.success("Thank you! I'll get back to you soon.", { id });
      form.reset();
    } catch {
      toast.error(`Could not send right now. Please email ${site.email}.`, { id });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="pill">
            <Sparkle className="h-3 w-3" />
            What&apos;s next?
          </span>
          <h2 className="section-title">
            Let&apos;s work <span className="accent-serif">together</span>
          </h2>
          <p className="lede mt-4">
            I&apos;m looking for software engineering roles where I can build fast, dependable web apps with a good team.
            Whether it&apos;s a role, a project or a quick question, my inbox is open.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {channels.map((c) => {
              const inner = (
                <>
                  <Icon name={c.icon} className="h-4 w-4 text-accent" />
                  <span>{c.value}</span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.icon === "mail" ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      aria-label={c.label}
                      className="btn btn-secondary btn-sm font-sans font-medium"
                    >
                      {inner}
                    </a>
                  ) : (
                    <span className="btn btn-sm cursor-default bg-surface font-sans font-medium text-muted shadow-[inset_0_0_0_1.5px_var(--border)]">
                      {inner}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form name="contact" onSubmit={handleSubmit} className="card mx-auto mt-10 max-w-2xl space-y-4 rounded-[1.75rem] p-6 shadow-[var(--shadow-lift)] md:p-8">
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden">
              <label>
                Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label">
                  Name
                </label>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className="field" />
              </div>
              <div>
                <label htmlFor="email" className="label">
                  Email
                </label>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" className="field" />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="label">
                Subject
              </label>
              <input id="subject" name="subject" type="text" required placeholder="What is this about?" className="field" />
            </div>

            <div>
              <label htmlFor="message" className="label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me a little about the role or project."
                className="field resize-y"
              />
            </div>

            <button type="submit" disabled={sending} className="btn btn-primary w-full">
              {sending ? "Sending…" : "Send message"}
              <Icon name="send" className="h-4 w-4" />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

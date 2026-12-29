
import { useState } from "react";
import Section from "./Section";

const email = "shankruganganahalli003@gmail.com";

const links = [
  {
    icon: "✉️",
    name: "Email",
    value: email,
    href: `mailto:${email}`,
    description: "Let's discuss opportunities",
  },
  {
    icon: "💼",
    name: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/shankru-ganganahalli-558838360/",
    description: "Connect with me",
  },
  {
    icon: "💻",
    name: "GitHub",
    value: "Explore my projects",
    href: "https://github.com/shankruganganahalli003-cpu",
    description: "Check out my code",
  },
];

export default function Contact() {
  const [label, setLabel] = useState("Copy Email");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied ✓");
      setTimeout(() => setLabel("Copy Email"), 2000);
    } catch {
      setLabel(email);
    }
  };

  return (
    <Section id="contact" title="Let's Talk">
      <div className="relative overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.08] via-slate-950 to-cyan-500/[0.06] p-6 shadow-2xl shadow-blue-950/20 sm:p-10 lg:p-12">

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-500/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative">

          {/* Heading */}
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
              Get in touch
            </span>

            <h3 className="mt-6 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Have a project in
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                mind?
              </span>
            </h3>

            <p className="mt-5 text-sm leading-8 text-slate-400 sm:text-base">
              I'm always interested in learning, collaborating and exploring
              new opportunities. Whether you have a project, internship
              opportunity or just want to connect, feel free to reach out.
            </p>
          </div>

          {/* Contact cards */}
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.name === "Email" ? undefined : "_blank"}
                rel={item.name === "Email" ? undefined : "noreferrer"}
                className="group rounded-2xl border border-blue-400/15 bg-slate-900/60 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-blue-500/[0.08] hover:shadow-xl hover:shadow-blue-950/30"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-2xl transition group-hover:scale-110 group-hover:border-cyan-400/40">
                    {item.icon}
                  </div>

                  <span className="text-lg text-blue-400 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                    ↗
                  </span>
                </div>

                <h4 className="mt-5 text-lg font-bold text-white group-hover:text-cyan-300">
                  {item.name}
                </h4>

                <p className="mt-2 break-all text-sm text-slate-400">
                  {item.value}
                </p>

                <p className="mt-4 text-xs font-semibold text-blue-400">
                  {item.description}
                </p>
              </a>
            ))}
          </div>

          {/* Email CTA */}
          <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-cyan-400/15 bg-black/30 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
                Prefer email?
              </p>
              <p className="mt-2 break-all text-sm font-semibold text-white sm:text-base">
                {email}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copy}
                className="rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-blue-500/20 active:scale-95"
              >
                {label}
              </button>

              <a
                href={`mailto:${email}`}
                className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-cyan-500/20 active:scale-95"
              >
                Send Message ↗
              </a>
            </div>
          </div>

          {/* Footer message */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-6">
            <p className="text-xs text-slate-500">
              Thanks for visiting my portfolio!
            </p>

            <p className="text-xs font-semibold text-cyan-400">
              Let's build something great. ✨
            </p>
          </div>

        </div>
      </div>
    </Section>
  );
}

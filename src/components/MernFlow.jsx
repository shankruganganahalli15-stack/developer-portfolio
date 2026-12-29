
import { useState } from "react";
import Section from "./Section";

const steps = [
  {
    name: "React.js",
    short: "Frontend",
    icon: "⚛️",
    color: "text-cyan-300",
    description:
      "The user interacts with the application. React handles the UI, manages component state and sends an API request using Axios or Fetch.",
    example: "axios.get('/api/users')",
    detail: "User Interface & API Request",
  },
  {
    name: "Express.js",
    short: "API Layer",
    icon: "🚀",
    color: "text-blue-300",
    description:
      "Express receives the HTTP request, matches the API route, runs middleware, validates authentication and forwards the request to the controller.",
    example: "router.get('/users', auth, getUsers)",
    detail: "Routes & Middleware",
  },
  {
    name: "Node.js",
    short: "Backend",
    icon: "🟢",
    color: "text-green-300",
    description:
      "Node.js executes the server-side JavaScript. The controller handles application logic, processes the request and prepares the response.",
    example: "const users = await User.find()",
    detail: "Server-side Application Logic",
  },
  {
    name: "MongoDB",
    short: "Database",
    icon: "🍃",
    color: "text-emerald-300",
    description:
      "Mongoose communicates with MongoDB to retrieve, create, update or delete data. The database returns the requested information.",
    example: "await User.findById(userId)",
    detail: "Database & Data Storage",
  },
  {
    name: "React Update",
    short: "Response",
    icon: "🔄",
    color: "text-cyan-300",
    description:
      "The backend sends a JSON response to React. React updates its state and automatically re-renders the relevant part of the interface.",
    example: "setUsers(response.data)",
    detail: "API Response & UI Update",
  },
];

export default function MernFlow() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % steps.length);
  const previous = () =>
    setActive((prev) => (prev - 1 + steps.length) % steps.length);

  const current = steps[active];

  return (
    <Section title="How MERN Works">
      <div className="relative overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.07] via-slate-950 to-cyan-500/[0.05] p-5 shadow-2xl shadow-blue-950/20 sm:p-8 lg:p-10">

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

        <div className="relative">

          {/* Intro */}
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              Interactive Architecture
            </span>

            <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
              Follow the journey of a
              <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                MERN API request.
              </span>
            </h3>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
              Explore how React, Express, Node.js and MongoDB communicate
              with each other to power a full-stack web application.
              Select each step to understand what happens behind the scenes.
            </p>
          </div>

          {/* Progress */}
          <div className="mb-8 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Request journey
            </p>
            <p className="text-sm font-bold text-cyan-300">
              Step {active + 1} / {steps.length}
            </p>
          </div>

          <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Flow buttons */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {steps.map((step, index) => (
              <button
                key={step.name}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={active === index}
                className={`group relative rounded-2xl border p-4 text-left transition-all duration-300 ${
                  active === index
                    ? "border-cyan-400/60 bg-blue-500/15 shadow-lg shadow-blue-500/10"
                    : "border-white/10 bg-slate-900/60 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-500/[0.07]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">
                    0{index + 1}
                  </span>
                  <span className="text-xl">{step.icon}</span>
                </div>

                <h4
                  className={`mt-4 text-sm font-bold ${
                    active === index ? "text-cyan-300" : "text-white"
                  }`}
                >
                  {step.name}
                </h4>

                <p className="mt-1 text-[11px] text-slate-500">
                  {step.short}
                </p>

                {active === index && (
                  <div className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-cyan-400" />
                )}
              </button>
            ))}
          </div>

          {/* Active details */}
          <div
            key={active}
            className="mt-8 animate-rise rounded-2xl border border-blue-400/20 bg-[#071326]/80 p-5 shadow-xl shadow-black/20 sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-blue-500/10 text-3xl">
                {current.icon}
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  Step 0{active + 1}
                </p>
                <h4 className="mt-1 text-xl font-black text-white sm:text-2xl">
                  {current.name}
                </h4>
              </div>

              <span className="ml-auto rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-xs font-bold text-blue-300">
                {current.short}
              </span>
            </div>

            <p className="mt-6 text-sm leading-8 text-slate-300 sm:text-base">
              {current.description}
            </p>

            <div className="mt-6 rounded-xl border border-cyan-400/15 bg-black/40 p-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Example
              </p>

              <code className="break-all text-xs font-semibold text-cyan-300 sm:text-sm">
                {current.example}
              </code>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_rgba(34,211,238,0.5)]" />
              {current.detail}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={previous}
              className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-sm font-bold text-blue-300 transition hover:border-cyan-400/50 hover:bg-blue-500/20 active:scale-95"
            >
              ← Previous
            </button>

            <button
              type="button"
              onClick={next}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-cyan-500/20 active:scale-95"
            >
              Next Step →
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 border-t border-white/[0.07] pt-5 text-center">
            <p className="text-xs leading-6 text-slate-500">
              React → Express → Node.js → MongoDB → React
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

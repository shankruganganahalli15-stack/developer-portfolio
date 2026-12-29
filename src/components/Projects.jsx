
import Section from "./Section";
import TaskBoard from "./TaskBoard";

const repo = "https://github.com/shankruganganahalli003-cpu/";

const projects = [
  {
    number: "01",
    title: "Hotel Room Booking System",
    category: "Full Stack Web Application",
    icon: "🏨",
    description:
      "A full-stack hotel booking platform where users can explore rooms, check availability and make reservations. Includes an admin dashboard for managing rooms and bookings.",
    link: "HotelBooking",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    points: [
      "Room search and booking management",
      "JWT authentication and role-based authorization",
      "REST APIs with MVC architecture",
      "Admin dashboard for rooms, bookings and customers",
      "Booking date validation and overlap prevention",
    ],
  },
  {
    number: "02",
    title: "IA Management System",
    category: "Academic Management Application",
    icon: "🎓",
    description:
      "A college internal assessment management application designed to organize student assessments, academic records and management workflows.",
    link: "IA-management",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    points: [
      "Student, teacher and admin role management",
      "Internal assessment record management",
      "CRUD operations and REST API integration",
      "Semester-wise academic organization",
      "Responsive user interface",
    ],
  },
];

export default function Projects() {
  return (
    <Section id="projects" title="Things I've Built">
      <div className="relative">

        {/* Background glow */}
        <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

        {/* Introduction */}
        <div className="relative mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              My development journey
            </p>
            <h3 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Projects & Experiments
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
              A collection of applications I've developed to strengthen my
              full-stack development skills and solve practical problems.
            </p>
          </div>

          <a
            href="https://github.com/shankruganganahalli003-cpu"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-blue-400/20 bg-blue-500/10 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-blue-500/20"
          >
            GitHub Profile ↗
          </a>
        </div>

        {/* Project Cards */}
        <div className="relative grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.07] via-slate-950 to-cyan-500/[0.04] p-6 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-blue-950/30 sm:p-8"
            >
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-500/10 blur-[80px] transition group-hover:bg-cyan-500/15" />

              <div className="relative flex flex-col">

                {/* Top section */}
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{project.icon}</span>
                  <span className="text-4xl font-black text-blue-400/20">
                    {project.number}
                  </span>
                </div>

                {/* Category */}
                <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
                  {project.category}
                </p>

                {/* Title */}
                <h3 className="mt-2 text-xl font-black text-white transition group-hover:text-cyan-300 sm:text-2xl">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mt-7">
                  <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-300">
                    Key Features
                  </h4>

                  <ul className="space-y-3">
                    {project.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                      >
                        <span className="mt-1 text-cyan-400">✦</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mt-7">
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                    Technologies
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-blue-400/15 bg-blue-500/[0.07] px-3 py-2 text-[11px] font-semibold text-blue-200 transition hover:border-cyan-400/40 hover:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Existing TaskBoard */}
                {project.link === "IA-management" && (
                  <div className="mt-7 overflow-hidden rounded-2xl border border-blue-400/15 bg-black/30 p-3">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400">
                      Interactive Preview
                    </p>
                    <TaskBoard />
                  </div>
                )}

                {/* GitHub button */}
                <div className="mt-8 border-t border-white/[0.07] pt-6">
                  <a
                    href={repo + project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group/btn inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-500/15 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/20"
                  >
                    <span>View Source Code</span>
                    <span className="transition-transform group-hover/btn:translate-x-1">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-blue-400/15 bg-blue-500/[0.05] p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-bold text-white">
              More projects coming soon!
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Continuously learning, building and improving my skills.
            </p>
          </div>

          <a
            href="#contact"
            className="rounded-xl border border-cyan-400/30 px-5 py-3 text-sm font-bold text-cyan-300 transition hover:bg-cyan-400/10"
          >
            Let's Connect →
          </a>
        </div>
      </div>
    </Section>
  );
}

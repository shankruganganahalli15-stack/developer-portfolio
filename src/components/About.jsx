
import Section from "./Section";

const cards = [
  {
    icon: "💻",
    title: "Development",
    description:
      "Building modern full-stack web applications using React, Node.js, Express.js and MongoDB with clean, maintainable code.",
    tag: "MERN Stack",
  },
  {
    icon: "🎓",
    title: "Education",
    description:
      "Pursuing BCA at Manorama College of BCA, BBA & BCom, Gadag. Currently in 5th semester.",
    tag: "Graduating 2027",
  },
  {
    icon: "🚀",
    title: "Career Goal",
    description:
      "Aspiring to become a skilled Full Stack Developer by working on real-world projects and learning industry practices.",
    tag: "Open to Internships",
  },
  {
    icon: "⚡",
    title: "My Approach",
    description:
      "I believe in continuous learning, solving problems, exploring new technologies and improving through practical experience.",
    tag: "Always Learning",
  },
];

const interests = [
  "Frontend Development",
  "Backend Development",
  "REST API Integration",
  "Database Management",
  "Problem Solving",
  "Responsive UI Design",
];

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="relative">

        {/* Background glow */}
        <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-64 w-64 rounded-full bg-cyan-500/10 blur-[100px]" />

        {/* Introduction */}
        <div className="relative max-w-4xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
            Get to know me
          </p>

          <h3 className="text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            Passionate about building
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {" "}modern web experiences.
            </span>
          </h3>

          <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
            I'm a BCA student and aspiring MERN Stack Developer who enjoys
            transforming ideas into functional and user-friendly web
            applications. I work with React.js, JavaScript, Tailwind CSS,
            Node.js, Express.js and MongoDB to develop responsive frontend
            interfaces and full-stack applications.
          </p>

          <p className="mt-4 text-sm leading-8 text-slate-400 sm:text-base">
            Through hands-on projects, I've explored authentication,
            role-based access, REST APIs, CRUD operations, admin dashboards
            and database integration. I enjoy debugging problems, exploring
            new technologies and continuously improving my development skills.
          </p>
        </div>

        {/* Information cards */}
        <div className="relative mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <div
              key={card.title}
              style={{ animationDelay: `${index * 100}ms` }}
              className="group relative overflow-hidden rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.07] to-slate-950/90 p-5 shadow-xl shadow-black/10 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-blue-500/10"
            >
              {/* Card glow */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/10 blur-3xl transition group-hover:bg-cyan-400/20" />

              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-2xl transition duration-300 group-hover:scale-110 group-hover:border-cyan-400/40">
                  {card.icon}
                </div>

                <h4 className="text-lg font-bold text-white transition group-hover:text-cyan-300">
                  {card.title}
                </h4>

                <p className="mt-3 min-h-[110px] text-sm leading-7 text-slate-400">
                  {card.description}
                </p>

                <div className="mt-5 inline-flex rounded-full border border-cyan-400/15 bg-cyan-400/[0.07] px-3 py-1.5 text-[11px] font-bold tracking-wide text-cyan-300">
                  {card.tag}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* What I enjoy */}
        <div className="relative mt-12 rounded-2xl border border-blue-400/15 bg-gradient-to-br from-blue-500/[0.07] via-slate-900/60 to-cyan-500/[0.04] p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
                My interests
              </p>

              <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">
                What I love working on
              </h3>

              <p className="mt-2 max-w-lg text-sm leading-7 text-slate-400">
                Areas of development I'm passionate about and continuously
                exploring.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {interests.map((interest) => (
                <div
                  key={interest}
                  className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-3 text-xs font-medium text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300 sm:text-sm"
                >
                  <span className="text-cyan-400">✦</span>
                  {interest}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom message */}
        <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/[0.04] px-6 py-5">
          <div>
            <p className="font-bold text-white">
              Ready for the next opportunity?
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Looking forward to learning, contributing and growing.
            </p>
          </div>

          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-1 hover:shadow-cyan-500/20"
          >
            Let's Connect ↗
          </a>
        </div>
      </div>
    </Section>
  );
}

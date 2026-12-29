
import photo from "../assets/shankru.jpg";

const skills = [
  "React.js",
  "JavaScript",
  "Tailwind CSS",
  "Node.js",
  "MongoDB",
];

const social = [
  ["GitHub ↗", "https://github.com/shankruganganahalli003-cpu"],
  ["LinkedIn ↗", "https://www.linkedin.com/in/shankru-ganganahalli-558838360/"],
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden bg-[#030712] py-12 sm:py-16 lg:py-8"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[140px]" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/10 blur-[120px]" />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 90%)",
          }}
        />

        {/* Floating dots */}
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 animate-pulse rounded-full bg-blue-400/70"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              animationDelay: `${i * 0.25}s`,
              animationDuration: `${2 + (i % 4)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-10">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* Availability */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2.5 shadow-lg shadow-blue-500/5 backdrop-blur-xl">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-blue-200 sm:text-sm">
              Available for Remote Internships
            </span>
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-blue-400 sm:text-sm">
            Hello, I'm
          </p>

          <h1 className="text-[clamp(2.7rem,6vw,5.4rem)] font-black leading-[1.05] tracking-tight text-white">
            Shankrappa S
            <span className="mt-2 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Ganganahalli.
            </span>
          </h1>

          {/* Role */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-2 text-sm font-bold text-blue-300">
              React Developer
            </span>
            <span className="h-1 w-1 rounded-full bg-cyan-400" />
            <span className="text-sm font-semibold text-zinc-300 sm:text-base">
              MERN Stack Developer
            </span>
          </div>

          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            I build modern, responsive and user-friendly web applications.
            Passionate about React development, creating elegant interfaces
            and turning ideas into real-world digital solutions.
          </p>

          {/* Skills */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
              Technologies I work with
            </p>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="animate-rise rounded-xl border border-blue-400/15 bg-slate-900/70 px-3.5 py-2.5 text-xs font-semibold text-slate-300 shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-blue-500/10 hover:text-cyan-300 sm:text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 active:scale-95"
            >
              Explore My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/25 bg-white/[0.03] px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-blue-500/10 hover:text-cyan-300 active:scale-95"
            >
              Contact Me
              <span>→</span>
            </a>
          </div>

          {/* Social links */}
          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.07] pt-6">
            <span className="text-xs font-medium text-slate-500">
              CONNECT WITH ME
            </span>

            {social.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-slate-300 transition-colors duration-300 hover:text-cyan-400"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT PROFILE IMAGE */}
        <div className="relative mx-auto flex w-full max-w-[390px] items-center justify-center py-8 sm:max-w-[430px] lg:max-w-[480px]">

          {/* Outer glow */}
          <div className="absolute h-[85%] w-[85%] rounded-full bg-blue-600/20 blur-[90px]" />

          {/* Orbit rings */}
          <div className="absolute h-[95%] w-[95%] animate-[spin_30s_linear_infinite] rounded-full border border-blue-400/10" />
          <div className="absolute h-[78%] w-[78%] animate-[spin_25s_linear_infinite_reverse] rounded-full border border-cyan-400/15" />

          {/* Orbit dots */}
          <span className="absolute right-[5%] top-[18%] h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_20px_5px_rgba(34,211,238,0.5)]" />
          <span className="absolute bottom-[15%] left-[5%] h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_20px_5px_rgba(59,130,246,0.5)]" />

          {/* Profile card */}
          <div className="group relative w-[82%] rounded-[2rem] border border-blue-400/20 bg-gradient-to-br from-blue-500/10 via-slate-900/90 to-cyan-500/10 p-3 shadow-2xl shadow-blue-950/50 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 sm:p-4">

            {/* Image */}
            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10">
              <img
                src={photo}
                alt="Portrait of Shankru Ganganahalli"
                className="aspect-[4/4.5] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-blue-500/10" />

              {/* Name on image */}
              <div className="absolute bottom-5 left-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Developer
                </p>
                <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">
                  Shankru.
                </h2>
              </div>
            </div>

            {/* Bottom card info */}
            <div className="flex items-center justify-between gap-3 px-2 py-4">
              <div>
                <p className="text-xs font-bold text-white">
                  MERN Stack
                </p>
                <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                  Building digital experiences
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-lg text-cyan-300">
                {"</>"}
              </div>
            </div>
          </div>

          {/* Floating technology card */}
          <div className="absolute -left-1 top-[18%] rounded-xl border border-blue-400/20 bg-[#0b1427]/90 px-3 py-2.5 shadow-xl shadow-blue-950/40 backdrop-blur-xl sm:-left-3">
            <p className="text-[10px] font-bold text-blue-300">FRONTEND</p>
            <p className="mt-1 text-xs font-semibold text-white">React.js</p>
          </div>

          <div className="absolute -right-1 bottom-[18%] rounded-xl border border-cyan-400/20 bg-[#0b1427]/90 px-3 py-2.5 shadow-xl shadow-cyan-950/30 backdrop-blur-xl sm:-right-3">
            <p className="text-[10px] font-bold text-cyan-300">BACKEND</p>
            <p className="mt-1 text-xs font-semibold text-white">Node.js</p>
          </div>
        </div>
      </div>
    </section>
  );
}

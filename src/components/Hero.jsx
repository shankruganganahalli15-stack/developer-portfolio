
const skills = [
  'React.js',
  'JavaScript',
  'Tailwind CSS',
  'Node.js',
  'MongoDB',
]

const social = [
  ['GitHub ↗', 'https://github.com/shankruganganahalli003-cpu'],
  ['LinkedIn ↗', 'https://www.linkedin.com/in/shankru-ganganahalli-558838360/'],
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-72px)] w-full items-start overflow-hidden bg-[#030712] px-4 pt-5 pb-6 sm:px-8 sm:pt-6 lg:h-[calc(100svh-72px)] lg:min-h-0 lg:pt-4 lg:pb-3"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[140px]" />
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 bg-indigo-600/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(96,165,250,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(96,165,250,0.5) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
            maskImage: 'linear-gradient(to bottom, black, transparent 90%)',
          }}
        />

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

      {/* Main content */}
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="mx-auto w-full max-w-4xl text-center">

          {/* Availability */}
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-3.5 py-2 shadow-lg shadow-blue-500/5 backdrop-blur-xl sm:mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span className="text-[11px] font-semibold tracking-wide text-blue-200 sm:text-xs">
              Available for Remote Internships
            </span>
          </div>

          <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.3em] text-blue-400 sm:text-xs">
            Hello, I'm
          </p>

          {/* Name */}
          <h1 className="text-[clamp(2.5rem,6vw,5.2rem)] font-black leading-[1.02] tracking-tight text-white">
            Shankrappa S
            <span className="mt-1 block bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Ganganahalli.
            </span>
          </h1>

          {/* Role */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-300 sm:text-sm">
              React Developer
            </span>
            <span className="h-1 w-1 rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold text-zinc-300 sm:text-sm">
              MERN Stack Developer
            </span>
          </div>

          {/* Introduction */}
          <p className="mx-auto mt-3 max-w-2xl text-xs leading-6 text-slate-400 sm:text-sm sm:leading-7">
            I build modern, responsive and user-friendly web applications.
            Passionate about React development, creating elegant interfaces
            and turning ideas into real-world digital solutions.
          </p>

          {/* Skills */}
          <div className="mt-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
              Technologies I work with
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {skills.map((skill, index) => (
                <span
                  key={skill}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="animate-rise rounded-lg border border-blue-400/15 bg-slate-900/70 px-3 py-2 text-[11px] font-semibold text-slate-300 shadow-lg shadow-black/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-blue-500/10 hover:text-cyan-300 sm:text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-xs font-bold text-white shadow-xl shadow-blue-600/25 transition-all duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30 active:scale-95 sm:text-sm"
            >
              Explore My Work
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                ↗
              </span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-blue-400/25 bg-white/[0.03] px-5 py-3 text-xs font-bold text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-blue-500/10 hover:text-cyan-300 active:scale-95 sm:text-sm"
            >
              Contact Me →
            </a>
          </div>

          {/* Social links */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-white/[0.07] pt-3">
            <span className="text-[10px] font-medium tracking-wide text-slate-500">
              CONNECT WITH ME
            </span>

            {social.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-slate-300 transition-colors duration-300 hover:text-cyan-400 sm:text-sm"
              >
                {name}
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

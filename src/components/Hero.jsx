
import photo from '../assets/shankru.jpg'

const skills = ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'MongoDB']

const social = [
  ['GitHub ↗', 'https://github.com/shankruganganahalli003-cpu'],
  ['LinkedIn ↗', 'https://www.linkedin.com/in/shankru-ganganahalli-558838360/'],
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden py-10 sm:py-12 lg:py-6"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-8 px-5 sm:gap-10 md:grid-cols-2 md:gap-10 lg:gap-16 lg:px-8">

        {/* LEFT CONTENT */}
        <div className="relative z-10 animate-rise">

          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-3 py-2 text-xs font-medium text-green-400 sm:text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Available for Remote Internships
          </p>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500 sm:text-sm">
            Hello, I'm
          </p>

          <h1 className="text-[clamp(2.2rem,7vw,5.5rem)] font-black leading-[1.08] tracking-tight text-white">
            Shankrappa S
            <span className="mt-1 block text-accent">
              Ganganahalli.
            </span>
          </h1>

          <p className="mt-3 text-base font-semibold text-zinc-200 sm:text-lg">
            React Developer <span className="text-accent">•</span> MERN Stack
          </p>

          <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
            I build modern, responsive and user-friendly web applications.
            Passionate about React development, creating elegant interfaces
            and turning ideas into real-world digital solutions.
          </p>

          {/* Skills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:-translate-y-1 hover:border-accent hover:text-accent"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-accent px-5 py-3 text-center text-xs font-bold text-white shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-1 active:scale-95 sm:px-7 sm:text-sm"
            >
              Explore My Work ↗
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/15 px-5 py-3 text-center text-xs font-semibold text-white transition duration-300 hover:border-accent hover:bg-accent/10 active:scale-95 sm:px-7 sm:text-sm"
            >
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-xs text-zinc-500 sm:text-sm">
            <span>Find me:</span>

            {social.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="font-semibold transition hover:text-accent"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mx-auto w-full max-w-[230px] animate-rise sm:max-w-[300px] md:max-w-[min(25rem,calc((100svh-9rem)*0.85))] lg:max-w-[27rem] [animation-delay:200ms]">

          <div className="absolute inset-0 scale-90 rounded-full bg-accent/20 blur-[90px]" />

          <div className="relative rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-2 shadow-2xl shadow-black/40 transition duration-500 hover:-translate-y-2 hover:border-accent sm:rounded-[2rem] sm:p-3">

            <img
              src={photo}
              alt="Portrait of Shankru Ganganahalli"
              className="aspect-[4/4.5] w-full rounded-[1.1rem] object-cover object-center sm:rounded-[1.5rem]"
            />

          </div>
        </div>

      </div>
    </section>
  )
}

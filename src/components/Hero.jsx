import photo from '../assets/shankru.jpg'

const skills = ['React.js', 'JavaScript', 'Tailwind CSS', 'Node.js', 'MongoDB']
const social = [
  ['GitHub ↗︎', 'https://github.com/shankruganganahalli003-cpu'],
  ['LinkedIn ↗︎', 'https://www.linkedin.com/in/shankru-ganganahalli-558838360/'],
]

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[calc(100svh-4.5rem)] w-full items-center overflow-hidden py-6">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 md:grid-cols-2 lg:gap-16">
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-accent/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/10 blur-[110px]" />

      <div className="relative z-10 animate-rise">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-sm font-medium text-green-400">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Available for Remote Internships
        </p>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-zinc-500">Hello, I'm</p>
        <h1 className="text-[clamp(2.25rem,10vh,6rem)] font-black leading-[1.05] tracking-tight text-white">
          Shankrappa
          <span className="mt-2 block text-accent">Ganganahalli.</span>
        </h1>
        <p className="mt-3 text-lg font-semibold text-zinc-200">
          React Developer <span className="text-accent">•</span> MERN Stack
        </p>
        <p className="mt-2 max-w-lg text-base leading-7 text-zinc-400">
          I build modern, responsive and user-friendly web applications. Passionate about React development,
          creating elegant interfaces and turning ideas into real-world digital solutions.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:-translate-y-1 hover:border-accent hover:text-accent">
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-1 active:scale-95">
            Explore My Work ↗︎
          </a>
          <a href="#contact" className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:border-accent hover:bg-accent/10 active:scale-95">
            Contact Me
          </a>
        </div>

        <div className="mt-4 flex items-center gap-5 text-sm text-zinc-500">
          <span>Find me:</span>
          {social.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noreferrer" className="font-semibold transition hover:text-white">{name}</a>
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-sm animate-rise [animation-delay:200ms] md:max-w-[min(30rem,calc((100svh-9rem)*0.85))]">
        <div className="absolute inset-0 scale-90 rounded-full bg-accent/20 blur-[90px]" />
        <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.03] p-3 shadow-2xl shadow-black/40 transition duration-500 hover:-translate-y-2 hover:border-accent">
          <img src={photo} alt="Portrait of Shankru Ganganahalli" className="aspect-[4/4.5] w-full rounded-[1.5rem] object-cover object-center" />
        
        </div>
        
      </div>
      </div>
    </section>
  )
}

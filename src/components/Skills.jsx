
import Section from './Section'

import mongodb from '../assets/icons/mongodb.svg'
import express from '../assets/icons/express.svg'
import react from '../assets/icons/react.svg'
import nodejs from '../assets/icons/nodejs.svg'
import tailwindcss from '../assets/icons/tailwindcss.svg'
import html5 from '../assets/icons/html5.svg'
import css3 from '../assets/icons/css3.svg'
import javascript from '../assets/icons/javascript.svg'
import git from '../assets/icons/git.svg'
import github from '../assets/icons/github.svg'

const icons = [
  ['MongoDB', mongodb],
  ['Express.js', express],
  ['React', react],
  ['Node.js', nodejs],
  ['Tailwind CSS', tailwindcss],
  ['HTML5', html5],
  ['CSS3', css3],
  ['JavaScript', javascript],
  ['Git', git],
  ['GitHub', github],
]

const groups = {
  Frontend: [
    'HTML5',
    'CSS3',
    'JavaScript ES6+',
    'React.js',
    'Redux',
    'Context API',
    'Tailwind CSS',
    'Responsive Design',
  ],
  Backend: [
    'Node.js',
    'Express.js',
    'REST APIs',
    'JWT Authentication',
    'MVC Architecture',
  ],
  Database: [
    'MongoDB',
    'Mongoose',
    'Database Modeling',
    'CRUD Operations',
  ],
  Tools: [
    'Git',
    'GitHub',
    'VS Code',
    'Postman',
    'npm',
  ],
  'Core Strengths': [
    'Full Stack Development',
    'API Integration',
    'Authorization',
    'Agile',
    'Problem Solving',
    'SDLC',
  ],
}

const descriptions = {
  Frontend: 'Creating responsive, interactive, and user-friendly interfaces.',
  Backend: 'Building server-side applications, APIs, and authentication systems.',
  Database: 'Managing application data and designing database structures.',
  Tools: 'Using development tools for coding, testing, and version control.',
  'Core Strengths': 'Applying development practices to build reliable applications.',
}

export default function Skills() {
  return (
    <Section id="skills" title="My Toolkit">

      {/* Intro */}
      <div className="mb-8 max-w-2xl">
        <p className="text-sm leading-7 text-slate-400 sm:text-base">
          Technologies and tools I use to build responsive web applications,
          develop backend services, and create complete MERN stack projects.
        </p>
      </div>

      {/* Technology icons */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {icons.map(([name, src], index) => (
          <div
            key={name}
            className="group relative flex min-h-32 flex-col items-center justify-center overflow-hidden rounded-2xl border border-blue-400/10 bg-[#0b1220]/80 p-4 text-center shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-blue-950/40 hover:shadow-xl hover:shadow-blue-500/10"
            style={{ transitionDelay: `${index * 30}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-cyan-400/0 transition-all duration-300 group-hover:from-blue-500/10 group-hover:to-cyan-400/5" />

            <div className="relative mb-3 flex size-14 items-center justify-center rounded-xl border border-white/10 bg-white p-2 shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <img
                src={src}
                alt={name}
                loading="lazy"
                className="size-full object-contain"
              />
            </div>

            <span className="relative text-sm font-semibold text-slate-300 transition-colors group-hover:text-cyan-300">
              {name}
            </span>

            <div className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 transition-all duration-300 group-hover:w-1/2" />
          </div>
        ))}
      </div>

      {/* Skill categories */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([title, skills], index) => (
          <article
            key={title}
            className="group relative overflow-hidden rounded-2xl border border-blue-400/10 bg-[#0b1220]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-blue-950/30"
          >
            <div className="absolute -right-12 -top-12 size-28 rounded-full bg-blue-500/5 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/10" />

            <div className="relative">
              <div className="mb-3 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-sm font-bold text-cyan-300">
                  0{index + 1}
                </span>

                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-cyan-300">
                  {title}
                </h3>
              </div>

              <p className="mb-5 text-sm leading-6 text-slate-400">
                {descriptions[title]}
              </p>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/5 bg-white/[0.04] px-3 py-2 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-cyan-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom message */}
      <div className="mt-8 rounded-2xl border border-blue-400/15 bg-gradient-to-r from-blue-950/40 via-[#0b1220] to-cyan-950/20 p-5 sm:p-6">
        <p className="text-center text-sm leading-7 text-slate-300 sm:text-base">
          <span className="font-bold text-cyan-300">Always learning.</span>{' '}
          Continuously improving my development skills by building projects,
          exploring new technologies, and solving real-world problems.
        </p>
      </div>

    </Section>
  )
}

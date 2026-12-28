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
  ['MongoDB', mongodb], ['Express.js', express], ['React', react], ['Node.js', nodejs], ['Tailwind', tailwindcss],
  ['HTML5', html5], ['CSS3', css3], ['JavaScript', javascript], ['Git', git], ['GitHub', github],
]

const groups = {
  Frontend: 'HTML5, CSS3, JavaScript ES6+, React.js, Redux, Context API, Tailwind CSS, Responsive Design',
  Backend: 'Node.js, Express.js, REST APIs, JWT Authentication, MVC Architecture',
  Database: 'MongoDB, Mongoose, Database Modeling, CRUD',
  Tools: 'Git, GitHub, VS Code, Postman, npm',
  'Core strengths': 'Full Stack Development, API Integration, Authorization, Agile, Problem Solving, SDLC',
}

export default function Skills() {
  return (
    <Section id="skills" title="My toolkit">
      <div className="mb-6 grid grid-cols-3 gap-3 sm:grid-cols-5">
        {icons.map(([name, src]) => (
          <div key={name} className="group rounded-2xl bg-zinc-950 p-4 text-center text-xs">
            <img src={src} alt="" className="mx-auto mb-2 size-12 rounded-xl bg-white p-1.5 transition group-hover:-translate-y-2 group-hover:rotate-6" />
            {name}
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(groups).map(([title, list]) => (
          <div key={title} className="rounded-2xl border border-white/10 p-5">
            <h3 className="mb-3 font-semibold text-accent">{title}</h3>
            <div className="flex flex-wrap gap-2">
              {list.split(', ').map((s) => <span key={s} className="rounded-lg bg-white/5 px-3 py-1 text-xs">{s}</span>)}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

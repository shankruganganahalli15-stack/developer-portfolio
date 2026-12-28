import Section from './Section'
import TaskBoard from './TaskBoard'

const repo = 'https://github.com/shankruganganahalli003-cpu/'
const projects = [
  { title: 'Hotel Room Booking System', link: 'HotelBooking', points: ['Booking flow from room search to confirmation', 'JWT authentication and role-based authorization', 'REST APIs with MVC architecture', 'Admin dashboard for rooms, bookings and customers'] },
  { title: 'IA Management', link: 'IA-management', demo: true, points: ['MERN task and project tracker with full CRUD', 'Deadline tracking and status management', 'Responsive React and Tailwind CSS frontend'] },
]

export default function Projects() {
  return (
    <Section id="projects" title="Things I’ve built">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="flex flex-col items-start rounded-3xl border border-white/10 bg-zinc-950 p-6 transition duration-300 hover:-translate-y-2 hover:border-accent">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <ul className="my-4 list-disc space-y-1 pl-5 text-zinc-400">
              {p.points.map((x) => <li key={x}>{x}</li>)}
            </ul>
            {p.demo && <TaskBoard />}
            <a href={repo + p.link} target="_blank" rel="noreferrer" className="mt-auto rounded-full border border-accent px-5 py-2 transition hover:bg-accent">View code</a>
          </article>
        ))}
      </div>
    </Section>
  )
}

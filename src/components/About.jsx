import Section from './Section'

const cards = [
  ['Development', 'Building MERN apps.'],
  ['Education', 'BCA, Manorama College. 5th semester, graduating 2027.'],
  ['Goal', 'A Full Stack or Web Developer role.'],
  ['Approach', 'Learn, build, improve.'],
]

export default function About() {
  return (
    <Section id="about" title="About me">
      <p className="max-w-3xl text-zinc-400">Full Stack Developer and BCA student with hands-on experience building responsive web applications with React.js, Node.js, Express.js and MongoDB, including JWT authentication, admin dashboards and role-based systems.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-white/10 bg-zinc-950 p-5 transition hover:-translate-y-2 hover:border-accent">
            <h3 className="font-semibold">{t}</h3>
            <p className="mt-1 text-sm text-zinc-400">{d}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

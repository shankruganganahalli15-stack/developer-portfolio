import { useEffect, useState } from 'react'
import Section from './Section'

const answers = {
  'about me': 'BCA student at Manorama College, 5th semester.',
  'what I do': 'React frontends, REST APIs, JWT login and admin dashboards.',
  'my goal': 'A Full Stack or Web Developer role.',
}

export default function Terminal() {
  const [cmd, setCmd] = useState('about me')
  const [length, setLength] = useState(0)
  const text = `> ${cmd}\n${answers[cmd]}`

  useEffect(() => {
    setLength(0)
    const id = setInterval(() => setLength((n) => n + 1), 25)
    return () => clearInterval(id)
  }, [cmd])

  return (
    <Section title="Ask my terminal">
      <div className="flex flex-wrap gap-2">
        {Object.keys(answers).map((k) => (
          <button key={k} onClick={() => setCmd(k)} className="rounded-full border border-accent px-4 py-2 transition hover:-translate-y-1">{k}</button>
        ))}
      </div>
      <pre className="mt-4 min-h-28 whitespace-pre-wrap rounded-xl border border-white/10 bg-zinc-950 p-4 text-green-400">{text.slice(0, length)}▌</pre>
    </Section>
  )
}

import { useState } from 'react'
import Section from './Section'

const steps = [
  ['React', 'You click a button and React sends a request.'],
  ['Express', 'Express matches the route and checks your JWT.'],
  ['Node.js', 'Node runs the controller logic.'],
  ['MongoDB', 'Mongoose reads or saves the data.'],
  ['Back to React', 'The response returns and the screen updates.'],
]

export default function MernFlow() {
  const [active, setActive] = useState(0)
  return (
    <Section title="How a MERN request travels">
      <div className="flex flex-wrap gap-2">
        {steps.map(([name], i) => (
          <button key={name} onClick={() => setActive(i)}
            className={`rounded-full border border-accent px-4 py-2 transition ${i === active ? '-translate-y-1 bg-accent' : ''}`}>
            {name}
          </button>
        ))}
      </div>
      <p key={active} className="mt-4 animate-rise text-zinc-300">{steps[active][1]}</p>
    </Section>
  )
}

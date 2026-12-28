import { useState } from 'react'
import Section from './Section'

const email = 'shankruganganahalli003@gmail.com'
const links = [
  ['Email me', `mailto:${email}`],
  ['LinkedIn', 'https://www.linkedin.com/in/shankru-ganganahalli-558838360/'],
  ['GitHub', 'https://github.com/shankruganganahalli003-cpu'],
]

export default function Contact() {
  const [label, setLabel] = useState('Copy email')
  const copy = () =>
    navigator.clipboard.writeText(email).then(() => setLabel('Copied ✓')).catch(() => setLabel(email))
  const style = 'break-all rounded-full border border-accent px-5 py-3 transition hover:-translate-y-1 hover:bg-accent'

  return (
    <Section id="contact" title="Let’s talk">
      <div className="flex flex-wrap gap-3">
        {links.map(([name, href]) => (
          <a key={name} href={href} target="_blank" rel="noreferrer" className={style}>{name}</a>
        ))}
    
      </div>
    </Section>
  )
}

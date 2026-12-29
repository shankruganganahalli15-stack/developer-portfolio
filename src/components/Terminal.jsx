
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

  const text = `visitor@shankru:~$ ${cmd}\n\n${answers[cmd]}`

  useEffect(() => {
    setLength(0)

    const id = setInterval(() => {
      setLength((n) => {
        if (n >= text.length) {
          clearInterval(id)
          return text.length
        }
        return n + 1
      })
    }, 25)

    return () => clearInterval(id)
  }, [cmd, text])

  return (
    <Section id="terminal" title="Ask My Terminal">

      <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-[#030712] shadow-2xl shadow-blue-950/30">

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-blue-500/10 blur-[90px]" />

        {/* Terminal top bar */}
        <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="size-3 rounded-full bg-red-400" />
            <span className="size-3 rounded-full bg-yellow-400" />
            <span className="size-3 rounded-full bg-green-400" />
          </div>

          <span className="text-xs font-medium tracking-wide text-slate-400">
            shankru@portfolio — terminal
          </span>

          <span className="text-xs text-cyan-400">● Online</span>
        </div>

        {/* Terminal content */}
        <div className="relative p-4 sm:p-6">

          <div className="mb-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
              Available commands
            </p>

            <div className="flex flex-wrap gap-2">
              {Object.keys(answers).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCmd(key)}
                  className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-all duration-300 hover:-translate-y-1 ${
                    cmd === key
                      ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-lg shadow-cyan-500/10'
                      : 'border-blue-400/15 bg-blue-500/5 text-slate-400 hover:border-cyan-400/30 hover:text-cyan-300'
                  }`}
                >
                  <span className="mr-2 text-blue-400">$</span>
                  {key}
                </button>
              ))}
            </div>
          </div>

          {/* Output */}
          <div className="min-h-36 rounded-xl border border-blue-400/10 bg-[#060d19] p-4 sm:p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="size-2 rounded-full bg-cyan-400 shadow-md shadow-cyan-400/50" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                Terminal Output
              </span>
            </div>

            <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-7 text-cyan-300 sm:text-sm">
              {text.slice(0, length)}
              <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />
            </pre>
          </div>

          {/* Footer */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500 sm:text-xs">
            <span>Interactive portfolio terminal</span>
            <span className="font-mono text-blue-400">React.js / JavaScript</span>
          </div>

        </div>
      </div>
    </Section>
  )
}

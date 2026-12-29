
import { useEffect, useRef, useState } from 'react'

export default function Section({ id, title, children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12 }
    )

    io.observe(element)

    return () => io.disconnect()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className={`relative scroll-mt-24 overflow-hidden py-14 transition-all duration-700 ease-out sm:py-16 lg:py-20 ${
        seen
          ? 'translate-y-0 opacity-100'
          : 'translate-y-8 opacity-0'
      }`}
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-48 w-48 rounded-full bg-blue-600/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-48 w-48 rounded-full bg-cyan-400/10 blur-[100px]" />

      <div className="relative z-10">
        {/* Section heading */}
        <div className="mb-8 sm:mb-10">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              .
            </span>
          </h2>

          <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-blue-500 to-cyan-300 shadow-lg shadow-blue-500/30" />
        </div>

        {/* Section content */}
        <div className="w-full">
          {children}
        </div>
      </div>
    </section>
  )
}

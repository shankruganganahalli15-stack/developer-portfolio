import { useEffect, useRef, useState } from 'react'

export default function Section({ id, title, children }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section id={id} ref={ref}
      className={`scroll-mt-20 py-12 transition-all duration-700 ${seen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
      <h2 className="mb-6 text-3xl font-bold md:text-5xl">{title}<span className="text-accent">.</span></h2>
      {children}
    </section>
  )
}

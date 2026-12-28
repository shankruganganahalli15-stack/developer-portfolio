import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import MernFlow from './components/MernFlow'
import Projects from './components/Projects'
import Terminal from './components/Terminal'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <main className="mx-auto max-w-7xl px-5">
        <About />
        <Skills />
        <MernFlow />
        <Projects />
        <Terminal />
        <Contact />
      </main>
      <footer className="py-8 text-center text-sm text-zinc-500">© 2026 Shankru Ganganahalli</footer>
    </>
  )
}

import BackgroundEffects from './components/BackgroundEffects'
import CyberSection from './components/CyberSection'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-slate-100 selection:bg-cyan-400/30">
      <BackgroundEffects />
      <Navbar />
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pb-20 pt-28 md:px-10">
        <Hero />
        <Skills />
        <CyberSection />
        <Projects />
      </main>
    </div>
  )
}

export default App

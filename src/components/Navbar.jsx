import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'cyber', label: 'Cyber Lab' },
  { id: 'projects', label: 'Projects' },
]

function Navbar() {
  const [active, setActive] = useState('home')

  const sectionIds = useMemo(() => links.map((link) => link.id), [])

  useEffect(() => {
    const updateActive = () => {
      const threshold = window.scrollY + window.innerHeight * 0.35
      let current = sectionIds[0]

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.offsetTop <= threshold) {
          current = id
        }
      })

      setActive(current)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)

    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [sectionIds])

  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    if (!section) return
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="text-sm font-semibold tracking-[0.2em] text-cyan-300 transition hover:text-cyan-200"
        >
          EMON.PORTFOLIO
        </button>

        <ul className="flex items-center gap-2 md:gap-3">
          {links.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id} className="relative">
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition md:text-sm ${
                    isActive ? 'text-cyan-200' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-link"
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-300/40 bg-cyan-400/10"
                      transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                    />
                  )}
                  {link.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </motion.header>
  )
}

export default Navbar

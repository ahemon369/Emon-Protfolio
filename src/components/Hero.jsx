import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const titles = ['Software Engineer', 'Android Developer', 'Cybersecurity Enthusiast']

function Hero() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentTitle = titles[titleIndex]
    const doneTyping = typed === currentTitle
    const doneDeleting = typed.length === 0

    let timeout = 130

    if (deleting) {
      timeout = 70
      if (!doneDeleting) {
        const timer = setTimeout(() => {
          setTyped(currentTitle.slice(0, typed.length - 1))
        }, timeout)
        return () => clearTimeout(timer)
      }

      const timer = setTimeout(() => {
        setDeleting(false)
        setTitleIndex((prev) => (prev + 1) % titles.length)
      }, 280)
      return () => clearTimeout(timer)
    }

    if (!doneTyping) {
      const timer = setTimeout(() => {
        setTyped(currentTitle.slice(0, typed.length + 1))
      }, timeout)
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(() => {
      setDeleting(true)
    }, 1100)
    return () => clearTimeout(timer)
  }, [typed, deleting, titleIndex])

  return (
    <section id="home" className="scroll-mt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-7">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-cyan-300/35 bg-cyan-300/10 px-4 py-1 text-xs font-medium tracking-[0.18em] text-cyan-200"
          >
            BUILDING SECURE DIGITAL EXPERIENCES
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            Hi, I’m Emon.
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
              {typed}
              <motion.span
                aria-hidden
                className="ml-1 inline-block text-cyan-200"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
              >
                |
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg"
          >
            I craft performant applications, clean Android experiences, and security-first tooling with
            a deep focus on reliability, user trust, and modern engineering standards.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-500/10"
        >
          <div className="absolute -right-16 -top-12 h-44 w-44 rounded-full bg-cyan-400/25 blur-3xl" />
          <div className="absolute -bottom-16 left-0 h-52 w-52 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative space-y-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">LIVE SNAPSHOT</p>
            <div className="space-y-4 text-sm">
              {[
                'Developing scalable frontend apps with React + Vite',
                'Building Android-first experiences and APIs',
                'Executing secure analysis workflows for mobile binaries',
              ].map((item) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45 }}
                  className="rounded-xl border border-white/10 bg-slate-800/70 px-4 py-3 text-slate-200"
                >
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

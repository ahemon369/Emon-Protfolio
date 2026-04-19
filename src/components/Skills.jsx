import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Frontend',
    skills: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Mobile',
    skills: ['Android (Kotlin)', 'Jetpack Compose', 'REST Integration', 'Performance Profiling'],
  },
  {
    title: 'Security',
    skills: ['Reverse Engineering', 'Dynamic Analysis', 'Frida Instrumentation', 'Threat Modeling'],
  },
]

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold text-white md:text-4xl"
      >
        Skills & Expertise
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
          >
            <h3 className="text-lg font-semibold text-cyan-200">{group.title}</h3>
            <ul className="mt-4 space-y-3">
              {group.skills.map((skill) => (
                <li key={skill} className="rounded-lg bg-white/5 px-3 py-2 text-sm text-slate-200">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Skills

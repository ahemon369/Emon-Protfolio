import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Secure Mobile Vault',
    description:
      'Encrypted Android data vault with biometric unlock, secure sync, and real-time anomaly alerts.',
    stack: ['Kotlin', 'Compose', 'Firebase', 'AES-256'],
    gradient: 'from-cyan-500/30 via-blue-500/25 to-indigo-500/30',
    glow: 'bg-cyan-400/20',
  },
  {
    title: 'Frida Workflow Studio',
    description:
      'Interactive toolkit for automating runtime hooks, memory snapshots, and script orchestration.',
    stack: ['React', 'Node.js', 'Frida', 'WebSocket'],
    gradient: 'from-fuchsia-500/30 via-purple-500/25 to-pink-500/30',
    glow: 'bg-fuchsia-400/20',
  },
  {
    title: 'Threat Lens Dashboard',
    description:
      'Security telemetry dashboard for incident prioritization, CVE trend visualization, and response tracking.',
    stack: ['React', 'TypeScript', 'D3', 'PostgreSQL'],
    gradient: 'from-emerald-500/30 via-teal-500/25 to-cyan-500/30',
    glow: 'bg-emerald-400/20',
  },
]

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-semibold text-white md:text-4xl"
      >
        Featured Projects
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${project.gradient} p-6 shadow-xl`}
          >
            <div className={`absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl ${project.glow}`} />
            <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
              <div className="h-full w-full bg-gradient-to-tr from-white/10 via-white/5 to-transparent" />
            </div>

            <div className="relative z-10 space-y-4">
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="text-sm leading-relaxed text-slate-100">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-black/25 px-3 py-1 text-xs font-medium text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects

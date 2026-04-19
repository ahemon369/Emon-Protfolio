import { motion } from 'framer-motion'

const circles = [
  {
    className: 'left-[-8rem] top-[-6rem] h-72 w-72 bg-cyan-400/20',
    x: [0, 40, 0],
    y: [0, 30, 0],
    duration: 13,
  },
  {
    className: 'right-[-5rem] top-[22%] h-80 w-80 bg-fuchsia-500/18',
    x: [0, -30, 0],
    y: [0, -40, 0],
    duration: 15,
  },
  {
    className: 'left-[28%] bottom-[-8rem] h-72 w-72 bg-indigo-500/20',
    x: [0, 22, 0],
    y: [0, -26, 0],
    duration: 12,
  },
]

function BackgroundEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black"
        animate={{ opacity: [0.92, 1, 0.95] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {circles.map((circle) => (
        <motion.div
          key={circle.className}
          className={`absolute rounded-full blur-3xl ${circle.className}`}
          animate={{ x: circle.x, y: circle.y }}
          transition={{
            duration: circle.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(56,189,248,0.16),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(217,70,239,0.14),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.16),transparent_35%)]"
        animate={{ opacity: [0.6, 0.9, 0.65] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

export default BackgroundEffects

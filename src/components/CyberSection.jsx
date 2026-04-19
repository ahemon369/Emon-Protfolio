import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

const terminalSequence = [
  'initializing analysis...',
  'loading target.apk...',
  'decompiling with jadx...',
  'bypassing security...',
  'injecting hooks using frida...',
  'runtime memory mapped...',
  'vulnerabilities detected ✔',
]

const workflowSteps = [
  'Target APK Intake',
  'Decompilation (jadx)',
  'Security Bypass',
  'Hook Injection (Frida)',
  'Runtime Memory Analysis',
]

const lineToWorkflowMap = [0, 0, 1, 2, 3, 4, 4]

const waitingStatus = [{ icon: '•', text: 'Waiting...', tone: 'text-slate-300' }]

const completeStatus = [
  { icon: '✔', text: 'APK Loaded', tone: 'text-emerald-300' },
  { icon: '✔', text: 'Hooks Injected', tone: 'text-emerald-300' },
  { icon: '✔', text: 'Memory Access Granted', tone: 'text-emerald-300' },
  { icon: '⚠', text: 'Vulnerability Found', tone: 'text-amber-300' },
]

function CyberSection() {
  const [runId, setRunId] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [terminalLines, setTerminalLines] = useState([])
  const [activeStep, setActiveStep] = useState(-1)
  const [statusItems, setStatusItems] = useState(waitingStatus)

  useEffect(() => {
    if (runId === 0) return

    let cancelled = false

    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

    const runAnalysis = async () => {
      setIsRunning(true)
      setTerminalLines([])
      setActiveStep(0)
      setStatusItems(waitingStatus)

      for (let i = 0; i < terminalSequence.length; i += 1) {
        await delay(520)
        if (cancelled) return

        setTerminalLines((prev) => [...prev, terminalSequence[i]])
        setActiveStep(lineToWorkflowMap[i])
      }

      await delay(260)
      if (cancelled) return
      setStatusItems(completeStatus)
      setIsRunning(false)
    }

    runAnalysis()

    return () => {
      cancelled = true
    }
  }, [runId])

  return (
    <section id="cyber" className="scroll-mt-24 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-white md:text-4xl"
        >
          Cyber Analysis Lab
        </motion.h2>

        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setRunId((prev) => prev + 1)}
          className="rounded-xl border border-cyan-300/45 bg-cyan-400/15 px-5 py-2 text-sm font-semibold tracking-wide text-cyan-100 transition hover:bg-cyan-400/25"
        >
          {isRunning ? 'Running Analysis...' : 'Run Analysis'}
        </motion.button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl border border-white/10 bg-slate-900/80 p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold tracking-[0.18em] text-cyan-300">TERMINAL</p>
            <p className="text-xs text-slate-400">analysis.sh</p>
          </div>

          <div className="min-h-72 rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-sm text-emerald-300">
            {terminalLines.length === 0 && !isRunning && (
              <p className="text-slate-500">$ awaiting command...</p>
            )}

            {terminalLines.map((line) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24 }}
                className="whitespace-pre-wrap break-words"
              >
                $ {line}
              </motion.p>
            ))}

            <div className="mt-1 inline-flex items-center">
              <span className="text-cyan-300">$</span>
              <motion.span
                className="ml-2 inline-block h-4 w-2 bg-cyan-200"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>

        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="rounded-2xl border border-white/10 bg-slate-900/80 p-5"
          >
            <p className="text-sm font-semibold tracking-[0.18em] text-cyan-300">WORKFLOW TIMELINE</p>
            <div className="mt-4 space-y-3">
              {workflowSteps.map((step, index) => {
                const isActive = index === activeStep && isRunning
                const isCompleted = index < activeStep || (!isRunning && runId > 0)

                return (
                  <motion.div
                    key={step}
                    animate={{
                      scale: isActive ? 1.02 : 1,
                      borderColor: isActive
                        ? 'rgba(34, 211, 238, 0.75)'
                        : isCompleted
                          ? 'rgba(16, 185, 129, 0.55)'
                          : 'rgba(148, 163, 184, 0.2)',
                      backgroundColor: isActive
                        ? 'rgba(34, 211, 238, 0.12)'
                        : isCompleted
                          ? 'rgba(16, 185, 129, 0.12)'
                          : 'rgba(15, 23, 42, 0.65)',
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-3 rounded-xl border px-3 py-3"
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isCompleted
                          ? 'bg-emerald-400/20 text-emerald-200'
                          : isActive
                            ? 'bg-cyan-400/20 text-cyan-200'
                            : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {isCompleted ? '✔' : index + 1}
                    </span>
                    <p className="text-sm text-slate-200">{step}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-2xl border border-white/10 bg-slate-900/80 p-5"
          >
            <p className="text-sm font-semibold tracking-[0.18em] text-cyan-300">[ SYSTEM STATUS ]</p>
            <div className="mt-4 space-y-3">
              {statusItems.map((item) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-center gap-2 text-sm ${item.tone}`}
                >
                  <span className="font-semibold">{item.icon}</span>
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CyberSection

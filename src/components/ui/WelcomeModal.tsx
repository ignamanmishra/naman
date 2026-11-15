import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Rocket, Code2, Monitor, Zap } from 'lucide-react'

export const WelcomeModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(false)
    }, 5000)
    return () => clearTimeout(timer)
  }, [])

  const features = [
    { icon: <Sparkles size={24} />, label: 'AI Automation' },
    { icon: <Rocket size={24} />, label: 'Business Growth' },
    { icon: <Code2 size={24} />, label: 'Full Stack Development' },
    { icon: <Monitor size={24} />, label: 'Healthcare IT' },
    { icon: <Zap size={24} />, label: 'IT Infrastructure' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isOpen ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className={`fixed inset-0 z-[1000] flex items-center justify-center ${
        isOpen ? 'block' : 'hidden'
      }`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={isOpen ? { opacity: 1 } : { opacity: 0 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      />
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={isOpen ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ delay: 0.2 }}
        className="relative w-full max-w-md rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-navy/80 via-midnight/80 to-purple-900/80 shadow-2xl p-8 text-center"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-500 flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
          <Zap size={32} className="text-white" />
        </div>
        <h2 className="text-2xl font-display font-bold text-white mb-3 tracking-tight">
          Welcome to Naman Mishra
        </h2>
        <p className="text-muted mb-8 text-sm leading-relaxed">
          IT &amp; Software Head | Full Stack Developer | AI Automation Specialist<br />
          Building intelligent businesses through technology, software &amp; AI.
        </p>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">{f.icon}</div>
              <span className="text-xs font-medium text-cyan-300">{f.label}</span>
            </motion.div>
          ))}
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold hover:from-cyan-400 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)]"
        >
          Enter Website
        </button>
        <p className="text-xs text-muted mt-4">
          Auto-closes in 5 seconds
        </p>
      </motion.div>
    </motion.div>
  )
}
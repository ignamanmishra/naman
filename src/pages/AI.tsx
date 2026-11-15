import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { aiSolutions } from '../data/aiSolutions'
import { SectionHeading } from '../components/ui/SectionHeading'

export const AI: React.FC = () => {
  const location = useLocation()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      key={location.pathname}
      className="min-h-screen relative overflow-hidden"
    >
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative pt-20 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <SectionHeading
          label="AI AUTOMATION"
          title="Your Business. Your AI. Your Automated Future."
          subtitle="I design and implement AI-powered business systems that connect your existing software, communication channels, marketing platforms, databases and operational workflows."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {aiSolutions.map((solution, i) => (
            <motion.div
              key={solution.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${solution.color.replace('text-', 'bg-')}/20 border ${solution.color.replace('text-', 'border-')}/30`}>
                  <span className="text-lg">{solution.icon}</span>
                </div>
                <div>
                  <h4 className="text-white font-bold">{solution.title}</h4>
                  <p className="text-xs text-cyan-300 font-medium">{solution.subtitle}</p>
                </div>
              </div>
              <p className="text-muted text-sm mb-4 leading-relaxed">{solution.description}</p>
              <div className="space-y-3 mb-4">
                <h5 className="text-cyan-400 text-xs font-bold uppercase tracking-wider">Use Cases</h5>
                <ul className="space-y-1">
                  {solution.useCases.slice(0, 4).map((uc, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-muted">
                      <span className="w-1 h-1 rounded-full bg-cyan-400/50 shrink-0" />
                      {uc}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h5 className="text-purple-400 text-xs font-bold uppercase tracking-wider">Benefits</h5>
                <ul className="space-y-1">
                  {solution.benefits.slice(0, 3).map((b, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-muted">
                      <span className="w-1 h-1 rounded-full bg-purple-400/50 shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              {solution.warning && (
                <div className="mt-4 p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 text-xs text-orange-200">
                  ⚠️ {solution.warning}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { businessSolutions } from '../data/businessSolutions'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Business: React.FC = () => {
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
          label="BUSINESS SOLUTIONS"
          title="From Manual Operations to Intelligent Business Systems"
          subtitle="I analyze your workflow, design the software architecture, develop systems, integrate APIs and automate operations."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {businessSolutions.map((sol, i) => (
            <motion.div
              key={sol.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-6">
                <span className="text-xl">{i + 1}</span>
              </div>
              <h4 className="text-white font-bold text-lg mb-3">{sol.title}</h4>
              <div className="space-y-3">
                <div>
                  <p className="text-cyan-400 text-xs font-bold mb-1">Business Problem</p>
                  <p className="text-muted text-sm">{sol.problem}</p>
                </div>
                <div>
                  <p className="text-purple-400 text-xs font-bold mb-1">Proposed Technology</p>
                  <p className="text-muted text-sm">{sol.technology}</p>
                </div>
                <div>
                  <p className="text-blue-400 text-xs font-bold mb-1">Automation Workflow</p>
                  <p className="text-muted text-sm">{sol.workflow}</p>
                </div>
                <div>
                  <p className="text-green-400 text-xs font-bold mb-1">Business Benefits</p>
                  <ul className="space-y-1">
                    {sol.benefits.slice(0, 3).map((b, j) => (
                      <li key={j} className="flex items-center gap-2 text-xs text-muted">
                        <span className="w-1 h-1 rounded-full bg-green-400/50 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
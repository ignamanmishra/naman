import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { skillCategories } from '../data/skills'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Skills: React.FC = () => {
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
          label="03 / SKILLS & TECHNOLOGY"
          title="Complete Technical Stack"
          subtitle="Development, data, infrastructure, hospital systems and digital automation skills I bring to every project."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <span className="text-xl">{cat.icon}</span>
                </div>
                <h4 className="text-white font-bold">{cat.title}</h4>
              </div>
              <p className="text-muted text-sm mb-4">{cat.description}</p>
              <div className="space-y-2">
                {cat.skills.map((skill, j) => (
                  <div key={j} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                    {skill}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
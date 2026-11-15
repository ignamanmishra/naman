import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { projects } from '../data/projects'
import { SectionHeading } from '../components/ui/SectionHeading'

export const Projects: React.FC = () => {
  const location = useLocation()

  const categories = [...new Set(projects.map(p => p.category))]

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
          label="SOFTWARE & PROJECTS"
          title="Project Portfolio"
          subtitle="Selected project areas based on my professional experience in healthcare IT, business systems and AI automation."
        />

        <div className="flex flex-wrap gap-2 mb-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-4 py-2 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-xs font-medium hover:bg-cyan-500/30 transition-all"
          >
            All Categories
          </motion.button>
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-muted text-xs font-medium hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -8 }}
              className="p-6 rounded-2xl glass-card"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-cyan-400 text-xs font-bold">{project.category}</span>
                <span className="text-purple-400 text-xs font-bold">{project.status}</span>
              </div>
              <h4 className="text-white font-bold text-lg mb-2">{project.title}</h4>
              <p className="text-muted text-sm mb-4 leading-relaxed">{project.overview}</p>
              <div className="space-y-2 mb-4">
                <h5 className="text-cyan-300 text-xs font-bold uppercase tracking-wider">Key Features</h5>
                <ul className="space-y-1">
                  {project.features.slice(0, 3).map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs text-muted">
                      <span className="w-1 h-1 rounded-full bg-blue-400/50 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((tech, j) => (
                  <span key={j} className="px-2 py-1 rounded bg-white/5 border border-white/10 text-xs text-cyan-300">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}